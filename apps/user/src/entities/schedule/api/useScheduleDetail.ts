import { useQuery } from "@tanstack/react-query";
import getScheduleDetail from "@/entities/schedule/api/getScheduleDetail";
import { getScheduleDetailParams } from "@/entities/schedule/model/lib";
import type { ScheduleWithDetail } from "@/entities/schedule/model/types";

export const SCHEDULE_DETAIL_QUERY_KEY = ["calendar", "details"] as const;

// 같은 일정을 다시 열 때는 다시 받지 않는다. 메모를 등록·수정·삭제하면 이 캐시를 새로 받는다.
const STALE_TIME_MS = 10 * 60 * 1000;

// 일정을 눌렀을 때 상세 내용을 조회한다. 수행평가·등록 학사일정은 관리자가 쓴 내용, NEIS 학사일정은 내 메모다.
export const useScheduleDetail = (schedule: ScheduleWithDetail) => {
  const params = getScheduleDetailParams(schedule);

  return useQuery({
    queryKey: [...SCHEDULE_DETAIL_QUERY_KEY, params],
    queryFn: () => getScheduleDetail(params),
    staleTime: STALE_TIME_MS,
    retry: 1,
  });
};
