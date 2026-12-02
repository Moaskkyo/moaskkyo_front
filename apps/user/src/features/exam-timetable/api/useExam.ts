import { useQuery } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import getExam from "./getExam";

export const EXAM_QUERY_KEY = ["exam"] as const;

export const getExamErrorMessage = (error: unknown) => {
  const status = isAxiosError(error) ? error.response?.status : undefined;

  if (status === 401) return "로그인이 필요해요.";
  return "시험 시간표를 불러오지 못했습니다.";
};

export const useExam = () =>
  useQuery({
    queryKey: EXAM_QUERY_KEY,
    queryFn: getExam,
    retry: 1,
  });
