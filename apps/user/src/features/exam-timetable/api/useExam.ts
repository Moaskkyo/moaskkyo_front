import { useQuery } from "@tanstack/react-query";
import getExam from "./getExam";

export const EXAM_QUERY_KEY = ["exam"] as const;

export const useExam = () =>
  useQuery({
    queryKey: EXAM_QUERY_KEY,
    queryFn: getExam,
    retry: 1,
  });
