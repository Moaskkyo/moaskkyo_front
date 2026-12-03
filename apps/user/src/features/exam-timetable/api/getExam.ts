import { api } from "@/shared/api";
import type { ExamResponse } from "../model/types";

const getExam = async () => {
  const response = await api.get<ExamResponse>("/api/exams");
  return response.data.exam;
};

export default getExam;
