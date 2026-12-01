import { useQuery } from "@tanstack/react-query";
import { adminApi } from "../../../shared/api/instance";
import type { TeacherListItem } from "../model/types";

interface TeacherFilters {
  name?: string;
  floor?: number;
}

export function useTeachers(accessToken: string | null, { name, floor }: TeacherFilters) {
  return useQuery({
    queryKey: ["admin", "teachers", { name, floor }],
    enabled: Boolean(accessToken),
    retry: false,
    queryFn: async ({ signal }) => {
      const { data } = await adminApi.get<{ items: TeacherListItem[] }>("/api/admin/teachers", {
        headers: { Authorization: `Bearer ${accessToken}` },
        params: { name, floor },
        signal,
      });
      return data.items;
    },
  });
}
