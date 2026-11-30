import { useQuery } from "@tanstack/react-query";
import getSupervisors from "./getSupervisors";

const STALE_TIME_MS = 10 * 60 * 1000;

export const useSupervisors = (todayKey: string) =>
  useQuery({
    queryKey: ["supervisors", todayKey],
    queryFn: getSupervisors,
    staleTime: STALE_TIME_MS,
    retry: 1,
  });
