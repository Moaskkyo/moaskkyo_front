import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { DateKeyRange } from "@/shared/lib/date";
import fetchBirthdaySchedules from "@/entities/schedule/api/fetchBirthdaySchedules";

export const BIRTHDAY_SCHEDULES_QUERY_KEY = ["calendar", "birthdays"] as const;

const STALE_TIME_MS = 10 * 60 * 1000;

// 캘린더 화면 범위를 조회한다. 연말을 걸치면 서버가 각 생일을 범위 안의 연도 날짜로 내려준다.
export const useBirthdaySchedules = (range: DateKeyRange) =>
  useQuery({
    queryKey: [...BIRTHDAY_SCHEDULES_QUERY_KEY, range.startDate, range.endDate],
    queryFn: () => fetchBirthdaySchedules(range),
    staleTime: STALE_TIME_MS,
    // 달을 옮겨 새로 받는 동안 이전 일정과 표시 설정을 그대로 보여준다.
    placeholderData: keepPreviousData,
    retry: 1,
  });
