import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useSchoolStore } from "@/entities/school";
import type { DateKeyRange } from "@/shared/lib/date";
import getAcademicSchedules from "@/entities/schedule/api/getAcademicSchedules";

export const ACADEMIC_SCHEDULES_QUERY_KEY = ["calendar", "academics"] as const;

// 학사일정은 자주 바뀌지 않으므로 자주 다시 받지 않는다.
const STALE_TIME_MS = 10 * 60 * 1000;

// 캘린더 화면 범위(이전·다음 달 칸 포함)를 조회한다.
export const useAcademicSchedules = (range: DateKeyRange) => {
  const schoolCode = useSchoolStore((state) => state.school?.schoolCode);

  return useQuery({
    queryKey: [...ACADEMIC_SCHEDULES_QUERY_KEY, schoolCode, range.startDate, range.endDate],
    queryFn: () => getAcademicSchedules(range),
    staleTime: STALE_TIME_MS,
    // 달을 옮겨 새로 받는 동안 이전 일정을 그대로 보여준다.
    placeholderData: keepPreviousData,
    retry: 1,
  });
};
