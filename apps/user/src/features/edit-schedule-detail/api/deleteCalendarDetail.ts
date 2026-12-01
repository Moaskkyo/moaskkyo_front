import { api } from "@/shared/api";

// 성공하면 본문 없이 204를 받는다. 삭제한 메모는 복구할 수 없다.
const deleteCalendarDetail = async (calendarDetailId: number) => {
  await api.delete(`/api/calendar/details/${calendarDetailId}`);
};

export default deleteCalendarDetail;
