import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { DateKeyRange } from "@/shared/lib/date";
import getAssessmentSchedules from "@/entities/schedule/api/getAssessmentSchedules";
import type { AssessmentSchedule, AssessmentScheduleItem } from "@/entities/schedule/model/types";

export const ASSESSMENT_SCHEDULES_QUERY_KEY = ["calendar", "assessments"] as const;

const STALE_TIME_MS = 10 * 60 * 1000;

const toAssessmentSchedule = (item: AssessmentScheduleItem): AssessmentSchedule => ({
  id: `assessment:${item.assessmentId}`,
  category: "ASSESSMENT",
  assessmentId: item.assessmentId,
  title: item.title,
  startDate: item.startDate,
  endDate: item.endDate,
  detail: null,
});

// 캘린더 화면 범위를 조회한다. 서버는 오늘 기준 현재 학년도 수행평가만 내려준다.
export const useAssessmentSchedules = (range: DateKeyRange) =>
  useQuery({
    queryKey: [...ASSESSMENT_SCHEDULES_QUERY_KEY, range.startDate, range.endDate],
    queryFn: async () => {
      const data = await getAssessmentSchedules(range);
      return { enabled: data.enabled, schedules: data.assessments.map(toAssessmentSchedule) };
    },
    staleTime: STALE_TIME_MS,
    // 달을 옮겨 새로 받는 동안 이전 일정과 표시 설정을 그대로 보여준다.
    placeholderData: keepPreviousData,
    retry: 1,
  });
