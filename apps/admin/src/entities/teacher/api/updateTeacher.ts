import { adminApi } from "../../../shared/api/instance";
import type { TeacherListItem } from "../model/types";

export type UpdateTeacherRequest = {
  name?: string;
  subjectId?: number | null;
  confirmSameName?: true;
} & (
  | { floor?: never; officeName?: never }
  | { floor: null; officeName: null }
  | { floor: number; officeName: string }
);

export async function updateTeacher(teacherId: number, request: UpdateTeacherRequest) {
  const { data } = await adminApi.patch<TeacherListItem & { message: string }>(
    `/api/admin/teachers/${teacherId}`,
    request,
  );
  return data;
}
