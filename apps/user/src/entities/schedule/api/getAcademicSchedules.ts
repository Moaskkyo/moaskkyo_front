import { api } from "@/shared/api";
import type { DateKeyRange } from "@/shared/lib/date";
import type { AcademicSchedulesResponse } from "@/entities/schedule/model/types";

const getAcademicSchedules = async ({ startDate, endDate }: DateKeyRange) => {
  const response = await api.get<AcademicSchedulesResponse>("/api/calendar/academics", {
    params: { startDate, endDate },
  });

  return response.data;
};

export default getAcademicSchedules;
