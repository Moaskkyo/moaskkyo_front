import { adminApi } from "../../shared/api/instance";

export interface Assessment {
  assessmentId: number;
  subjectId: number;
  subjectName: string;
  title: string;
  schoolYear: number;
  grade: number;
  classNumbers: number[];
  startDate: string;
  endDate: string;
  content: string | null;
}

export interface AssessmentInput {
  subjectId: number;
  title: string;
  grade: number;
  classNumbers: number[];
  startDate: string;
  endDate: string;
  content: string | null;
}

// 학년별 반 목록. 나이스 학급 정보를 불러오지 못하면 이 값을 쓴다.
export const defaultClassesByGrade: Record<number, number[]> = { 1: [1, 2, 3], 2: [1, 2, 3], 3: [1, 2, 3] };

const path = "/api/admin/assessments";

export const assessmentQueryKey = ["admin", "assessments"] as const;

// 현재 학년도의 수행평가를 모두 받는다. 필터와 검색은 화면에서 한다.
export async function getAssessments(signal: AbortSignal) {
  const { data } = await adminApi.get<{ schoolYear: number; items: Assessment[] }>(path, { signal, timeout: 10000 });
  return data.items;
}

export function saveAssessment(input: AssessmentInput, assessmentId?: number) {
  return assessmentId === undefined
    ? adminApi.post<Assessment>(path, input)
    : adminApi.patch<Assessment>(`${path}/${assessmentId}`, input);
}

export function deleteAssessment(assessmentId: number) {
  return adminApi.delete<void>(`${path}/${assessmentId}`);
}

export function assessmentTarget({ grade, classNumbers }: Assessment, classesInGrade: number[]) {
  const isWholeGrade = classesInGrade.length > 0 && classesInGrade.every((number) => classNumbers.includes(number));
  return `${grade}학년 ${isWholeGrade ? "전체" : classNumbers.map((number) => `${number}반`).join(", ")}`;
}
