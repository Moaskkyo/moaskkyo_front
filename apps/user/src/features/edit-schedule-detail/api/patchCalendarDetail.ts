import { api } from "@/shared/api";
import type { UpdateCalendarDetailRequest } from "@/features/edit-schedule-detail/model/types";

// 성공하면 본문 없이 204를 받는다.
const patchCalendarDetail = async (calendarDetailId: number, body: UpdateCalendarDetailRequest) => {
  await api.patch(`/api/calendar/details/${calendarDetailId}`, body);
};

export default patchCalendarDetail;
