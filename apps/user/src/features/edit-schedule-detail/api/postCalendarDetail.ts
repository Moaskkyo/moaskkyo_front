import { api } from "@/shared/api";
import type { CreateCalendarDetailRequest } from "@/features/edit-schedule-detail/model/types";

// 성공하면 본문 없이 201을 받는다.
const postCalendarDetail = async (body: CreateCalendarDetailRequest) => {
  await api.post("/api/calendar/details", body);
};

export default postCalendarDetail;
