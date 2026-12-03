import { adminApi } from "../../shared/api/instance";

// 배정되지 않은 층은 teacherId · teacherName이 null이다.
export interface Supervisor {
  floor: number;
  teacherId: number | null;
  teacherName: string | null;
}

const path = "/api/admin/supervisors";

export const supervisorQueryKey = ["admin", "supervisors"] as const;

export async function getSupervisors(date: string, signal: AbortSignal) {
  const { data } = await adminApi.get<{ date: string; supervisors: Supervisor[] }>(path, {
    params: { date },
    signal,
    timeout: 10000,
  });
  return data.supervisors;
}

// 이미 배정된 날짜 · 층이면 새 선생님으로 바뀐다.
export function assignSupervisor(date: string, floor: number, teacherId: number) {
  return adminApi.put<Supervisor>(path, { date, floor, teacherId });
}
