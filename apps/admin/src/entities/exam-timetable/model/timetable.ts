import axios from "axios";
import { adminApi } from "../../../shared/api/instance";

export const periods = [1, 2, 3, 4];

// 서버는 시험 종류를 MIDTERM · FINAL로 받는다. 나이스 일정 이름에서 바꿔 쓴다.
export type ExamType = "MIDTERM" | "FINAL";
const examTypeByName: Record<string, ExamType> = { 중간고사: "MIDTERM", 기말고사: "FINAL" };
export const examTypeLabel: Record<ExamType, string> = { MIDTERM: "중간고사", FINAL: "기말고사" };
const endpoint = "/api/admin/exam-timetables";

export interface ExamFilter {
  schoolYear: number;
  semester: number;
  type: string;
  grade: number;
}
export interface Slot {
  date: string;
  period: number;
  subjectId: number | null;
}
export interface Entry extends Slot {
  classNumber: number;
  subjectName: string;
}

export async function getTimetable(filter: ExamFilter, classNumber: number | undefined, signal: AbortSignal) {
  const { data } = await adminApi.get<Entry[]>(endpoint, { params: { ...filter, classNumber }, signal });
  return data;
}

export function saveTimetable(filter: ExamFilter, classNumbers: number[], slots: Slot[]) {
  return adminApi.put(endpoint, { ...filter, classNumbers, slots });
}

// classNumber를 비우면 그 학년의 모든 반 시간표를 지운다.
export function deleteTimetable(filter: ExamFilter, classNumber: number | undefined) {
  return adminApi.delete<void>(endpoint, { params: { ...filter, classNumber } });
}

export interface ExamDay {
  date: string;
  type: ExamType;
  semester: number;
  grades: number[];
}
interface Metadata {
  classes: Record<number, number[]>;
  days: ExamDay[];
}

type NeisRow = Record<string, string>;
type NeisPage = { head?: { list_total_count?: number }[]; row?: NeisRow[] };

export async function getMetadata(atpt: string, school: string, year: number, signal: AbortSignal): Promise<Metadata> {
  const key = `moaskkyo.exam-metadata.v2.${atpt}.${school}.${year}`;
  try {
    const cached = JSON.parse(localStorage.getItem(key) ?? "null");
    if (cached?.expires > Date.now() && Array.isArray(cached.data?.days) && cached.data.classes) return cached.data;
  } catch { /* Fetch again if storage is unavailable. */ }

  async function rows(service: string, params: Record<string, string | number>) {
    const result: NeisRow[] = [];
    const apiKey = import.meta.env.VITE_NEIS_KEY;
    if (!apiKey) throw new Error("나이스 인증키가 설정되지 않았습니다.");
    for (let page = 1; ; page++) {
      const { data } = await axios.get(`https://open.neis.go.kr/hub/${service}`, {
        signal, params: { KEY: apiKey, Type: "json", pIndex: page, pSize: 1000,
          ATPT_OFCDC_SC_CODE: atpt, SD_SCHUL_CODE: school, ...params },
      });
      if (data.RESULT?.CODE === "INFO-200") return result;
      const parts: NeisPage[] | undefined = data[service];
      const batch = parts?.find(part => part.row)?.row;
      if (!batch) throw new Error("나이스 정보를 불러오지 못했습니다.");
      result.push(...batch);
      if (batch.length < 1000 || result.length >= Number(parts?.[0].head?.[0].list_total_count)) return result;
    }
  }

  const [classRows, schedules] = await Promise.all([
    rows("classInfo", { AY: year }),
    rows("SchoolSchedule", { AA_FROM_YMD: year + "0301", AA_TO_YMD: (year + 1) + "02" + new Date(year + 1, 2, 0).getDate() }),
  ]);
  const classes: Metadata["classes"] = {};
  for (const row of classRows) {
    const grade = Number(row.GRADE), number = Number(row.CLASS_NM);
    if (!Number.isInteger(grade) || grade < 1 || !Number.isInteger(number) || number < 1) continue;
    const numbers = classes[grade] ??= [];
    if (!numbers.includes(number)) numbers.push(number);
  }
  Object.values(classes).forEach(numbers => numbers.sort((a, b) => a - b));
  const gradeFields = ["ONE", "TW", "THREE", "FR", "FIV", "SIX"];
  const days: ExamDay[] = [];
  for (const row of schedules) {
    const name = row.EVENT_NM.replace(/\s/g, "");
    const type = examTypeByName[name.match(/중간고사|기말고사/)?.[0] ?? ""];
    if (!type) continue;
    const date = row.AA_YMD.replace(/^(\d{4})(\d{2})(\d{2})$/, "$1-$2-$3");
    const month = Number(date.slice(5, 7));
    const semester = Number(name.match(/([12])학기/)?.[1] ?? (month >= 3 && month <= 7 ? 1 : 2));
    const grades = gradeFields.flatMap((field, i) => row[field + "_GRADE_EVENT_YN"] === "Y" ? [i + 1] : []);
    days.push({ date, type, semester, grades });
  }
  const data = { classes, days };
  try { localStorage.setItem(key, JSON.stringify({ expires: Date.now() + 86400000, data })); } catch { /* Use in memory. */ }
  return data;
}
