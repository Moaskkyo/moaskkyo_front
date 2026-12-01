import { api } from "@/shared/api";
import type { DateKeyRange } from "@/shared/lib/date";
import type { BirthdaysResponse } from "@/entities/schedule/model/types";

const getBirthdaySchedules = async ({ startDate, endDate }: DateKeyRange) => {
  const response = await api.get<BirthdaysResponse>("/api/calendar/birthdays", {
    params: { startDate, endDate },
  });

  return response.data;
};

export default getBirthdaySchedules;
