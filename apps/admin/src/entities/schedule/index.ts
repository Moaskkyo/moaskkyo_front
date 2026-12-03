import { adminApi } from "../../shared/api/instance";

// HOLIDAY(공휴일) · NEIS(나이스 학사일정)는 조회만 하고, REGISTERED(관리자 등록)만 수정 · 삭제할 수 있다.
export type ScheduleType = "HOLIDAY" | "NEIS" | "REGISTERED";

export interface AcademicSchedule {
  type: ScheduleType;
  academicId: number | null;
  title: string;
  startDate: string;
  endDate: string;
  content: string | null;
}

export interface AcademicScheduleInput {
  title: string;
  content: string | null;
}

interface AcademicScheduleListResponse {
  startDate: string;
  endDate: string;
  schedules: AcademicSchedule[];
}

const path = "/api/admin/academics";

export const academicScheduleQueryKey = ["admin", "academics"] as const;

// 조회 기간은 최대 42일(달력 한 화면)이다.
export async function getAcademicSchedules(startDate: string, endDate: string, signal: AbortSignal) {
  const { data } = await adminApi.get<AcademicScheduleListResponse>(path, {
    params: { startDate, endDate },
    signal,
    timeout: 10000,
  });
  return data.schedules;
}

export function createAcademicSchedule(date: string, input: AcademicScheduleInput) {
  return adminApi.post<AcademicSchedule>(path, { ...input, date });
}

export function updateAcademicSchedule(academicId: number, input: AcademicScheduleInput) {
  return adminApi.patch<void>(`${path}/${academicId}`, input);
}

export function deleteAcademicSchedule(academicId: number) {
  return adminApi.delete<void>(`${path}/${academicId}`);
}
