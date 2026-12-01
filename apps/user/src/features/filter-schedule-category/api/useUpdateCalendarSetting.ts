import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import {
  ACADEMIC_SCHEDULES_QUERY_KEY,
  ASSESSMENT_SCHEDULES_QUERY_KEY,
  BIRTHDAY_SCHEDULES_QUERY_KEY,
  SCHEDULE_CATEGORIES,
  type ScheduleCategory,
} from "@/entities/schedule";
import patchCalendarSetting from "@/features/filter-schedule-category/api/patchCalendarSetting";
import type { CalendarSettingResponse } from "@/features/filter-schedule-category/model/types";

export interface UpdateCalendarSettingVariables {
  category: ScheduleCategory;
  visible: boolean;
}

interface SettingTarget {
  field: keyof CalendarSettingResponse;
  /** 이 설정 값을 enabled로 함께 내려주는 일정 조회 */
  queryKey: readonly string[];
}

const SETTING_TARGETS: Record<ScheduleCategory, SettingTarget> = {
  ACADEMIC: { field: "showAcademic", queryKey: ACADEMIC_SCHEDULES_QUERY_KEY },
  ASSESSMENT: { field: "showAssessment", queryKey: ASSESSMENT_SCHEDULES_QUERY_KEY },
  BIRTHDAY: { field: "showBirthday", queryKey: BIRTHDAY_SCHEDULES_QUERY_KEY },
};

export const getUpdateCalendarSettingErrorMessage = (error: unknown) => {
  const status = isAxiosError(error) ? error.response?.status : undefined;

  if (status === 401) return "로그인이 필요해요.";
  if (status === 403) return "학생만 캘린더 설정을 바꿀 수 있어요.";
  if (status === 404) return "캘린더 설정을 찾을 수 없어요.";
  return "설정을 바꾸지 못했어요. 잠시 후 다시 시도해 주세요.";
};

export const useUpdateCalendarSetting = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ category, visible }: UpdateCalendarSettingVariables) =>
      patchCalendarSetting({ [SETTING_TARGETS[category].field]: visible }),
    onSuccess: (setting, { category }) => {
      // 명세: 응답으로 받은 전체 설정을 화면에 반영한다. 이미 받아 둔 모든 달의 enabled를 바꾼다.
      SCHEDULE_CATEGORIES.forEach((target) => {
        const { field, queryKey } = SETTING_TARGETS[target];
        queryClient.setQueriesData<{ enabled: boolean }>(
          { queryKey },
          (data) => data && { ...data, enabled: setting[field] },
        );
      });
      // 바꾼 카테고리는 서버가 내려주는 일정 목록이 달라지므로 다시 받아온다.
      queryClient.invalidateQueries({ queryKey: SETTING_TARGETS[category].queryKey });
    },
  });
};
