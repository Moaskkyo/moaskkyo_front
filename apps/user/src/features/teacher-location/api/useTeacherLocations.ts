import { useQuery } from "@tanstack/react-query";
import getTeacherLocations from "./getTeacherLocations";

const STALE_TIME_MS = 10 * 60 * 1000;

export const useTeacherLocations = () =>
  useQuery({
    queryKey: ["teacherLocations"],
    queryFn: getTeacherLocations,
    staleTime: STALE_TIME_MS,
    retry: 1,
  });
