import { api } from "@/shared/api";
import type {
  ScheduleDetailParams,
  ScheduleDetailResponse,
} from "@/entities/schedule/model/types";

const getScheduleDetail = async (params: ScheduleDetailParams) => {
  const response = await api.get<ScheduleDetailResponse>("/api/calendar/details", { params });

  return response.data;
};

export default getScheduleDetail;
