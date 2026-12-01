import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { DateKeyRange } from "@/shared/lib/date";
import getAcademicSchedules from "@/entities/schedule/api/getAcademicSchedules";
import type { AcademicSchedule, AcademicScheduleItem } from "@/entities/schedule/model/types";

export const ACADEMIC_SCHEDULES_QUERY_KEY = ["calendar", "academics"] as const;

// 서버가 요청마다 공휴일·NEIS API를 호출하므로 자주 다시 받지 않는다.
const STALE_TIME_MS = 10 * 60 * 1000;

const toAcademicSchedule = (item: AcademicScheduleItem): AcademicSchedule => {
  const base = {
    category: "ACADEMIC",
    title: item.title,
    startDate: item.startDate,
    endDate: item.endDate,
    detail: null,
  } as const;

  switch (item.type) {
    case "HOLIDAY":
      return { ...base, id: `holiday:${item.startDate}:${item.title}`, type: item.type };
    case "NEIS":
      return { ...base, id: `neis:${item.neisKey}`, type: item.type, neisKey: item.neisKey };
    case "REGISTERED":
      return {
        ...base,
        id: `academic:${item.academicId}`,
        type: item.type,
        academicId: item.academicId,
      };
  }
};

// 캘린더 화면 범위(이전·다음 달 칸 포함)를 조회한다. 학사일정이 off여도 공휴일은 내려온다.
export const useAcademicSchedules = (range: DateKeyRange) =>
  useQuery({
    queryKey: [...ACADEMIC_SCHEDULES_QUERY_KEY, range.startDate, range.endDate],
    queryFn: async () => {
      const data = await getAcademicSchedules(range);
      return { enabled: data.enabled, schedules: data.schedules.map(toAcademicSchedule) };
    },
    staleTime: STALE_TIME_MS,
    // 달을 옮겨 새로 받는 동안 이전 일정과 표시 설정을 그대로 보여준다.
    placeholderData: keepPreviousData,
    retry: 1,
  });
