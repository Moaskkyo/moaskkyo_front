import { adminApi } from "../../shared/api/instance";

// 날짜별 하교 시간. 하루에 하나만 등록할 수 있다.
export interface HomeTime {
  homeTimeId: number;
  date: string;
  dismissalTime: string;
}

const path = "/api/admin/home-times";

export const homeTimeQueryKey = ["admin", "home-times"] as const;

export async function getHomeTime(date: string, signal: AbortSignal) {
  const { data } = await adminApi.get<{ items: HomeTime[] }>(path, {
    params: { startDate: date, endDate: date },
    signal,
    timeout: 10000,
  });
  return data.items[0] ?? null;
}

export function saveHomeTime(date: string, dismissalTime: string, homeTimeId?: number) {
  return homeTimeId === undefined
    ? adminApi.post<HomeTime>(path, { date, dismissalTime })
    : adminApi.patch<HomeTime>(`${path}/${homeTimeId}`, { dismissalTime });
}

export function deleteHomeTime(homeTimeId: number) {
  return adminApi.delete<void>(`${path}/${homeTimeId}`);
}
