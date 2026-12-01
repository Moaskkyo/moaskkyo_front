import { api } from "@/shared/api";
import type { DateKeyRange } from "@/shared/lib/date";
import type { AssessmentSchedulesResponse } from "@/entities/schedule/model/types";

const getAssessmentSchedules = async ({ startDate, endDate }: DateKeyRange) => {
  const response = await api.get<AssessmentSchedulesResponse>("/api/calendar/assessments", {
    params: { startDate, endDate },
  });

  return response.data;
};

export default getAssessmentSchedules;
