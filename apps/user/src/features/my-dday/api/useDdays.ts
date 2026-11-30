import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { toDateKey, useToday } from "@/shared/lib/date";
import getDdays from "./getDdays";

export const DDAYS_QUERY_KEY = ["ddays"] as const;

// 날짜가 바뀌면 남은 일수가 달라지므로 오늘 날짜를 키에 넣어 다시 받아온다.
export const useDdays = () => {
  const today = useToday();

  return useQuery({
    queryKey: [...DDAYS_QUERY_KEY, toDateKey(today)],
    queryFn: getDdays,
    // 자정에 새로 받는 동안 이전 목록을 그대로 보여준다.
    placeholderData: keepPreviousData,
    retry: 1,
  });
};
