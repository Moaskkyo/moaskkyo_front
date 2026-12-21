import { colors } from "@/shared/styles/colors";
import type { ScheduleCategory } from "@/entities/schedule/model/types";

export interface ScheduleCategoryConfig {
  label: string;
  /** 칩·뱃지 글자색 */
  text: string;
  /** 칩·뱃지 배경색 */
  background: string;
  /** 상세 카드 좌측 테두리색 */
  accent: string;
}

export const SCHEDULE_CATEGORY_CONFIG: Record<ScheduleCategory, ScheduleCategoryConfig> = {
  ACADEMIC: {
    label: "학사일정",
    text: colors.scheduleText,
    background: colors.scheduleBackground,
    accent: colors.scheduleAccent,
  },
};
