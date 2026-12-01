import { adminApi } from "../../../shared/api/instance";
import type { TeacherListItem } from "../model/types";

export async function getTeachers(accessToken: string | null, signal?: AbortSignal) {
  const { data } = await adminApi.get<{ items: TeacherListItem[] }>("/api/admin/teachers", {
    headers: { Authorization: `Bearer ${accessToken}` },
    signal,
  });
  return data.items;
}
