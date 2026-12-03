import { useQuery } from "@tanstack/react-query";
import { toDateKey, useToday } from "@/shared/lib/date";
import getBirthday from "./getBirthday";

export const BIRTHDAY_QUERY_KEY = ["user", "birthday"] as const;

// 날짜가 바뀌면 생일 여부도 달라지므로 오늘 날짜를 키에 넣어 다시 확인한다.
export const useBirthday = () => {
  const today = useToday();

  return useQuery({
    queryKey: [...BIRTHDAY_QUERY_KEY, toDateKey(today)],
    queryFn: getBirthday,
    retry: 1,
  });
};
