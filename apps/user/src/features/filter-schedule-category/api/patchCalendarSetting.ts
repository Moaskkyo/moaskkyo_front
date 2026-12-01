import { api } from "@/shared/api";
import type {
  CalendarSettingResponse,
  UpdateCalendarSettingRequest,
} from "@/features/filter-schedule-category/model/types";

const patchCalendarSetting = async (body: UpdateCalendarSettingRequest) => {
  const response = await api.patch<CalendarSettingResponse>("/api/calendar/settings", body);

  return response.data;
};

export default patchCalendarSetting;
