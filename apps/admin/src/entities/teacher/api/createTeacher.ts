import { adminApi } from "../../../shared/api/instance";
import type { TeacherListItem } from "../model/types";

export interface CreateTeacherRequest {
  name: string;
  subjectId: number | null;
  floor: number | null;
  officeName: string | null;
  confirmSameName: boolean;
}

export async function createTeacher(request: CreateTeacherRequest) {
  const { data } = await adminApi.post<Omit<TeacherListItem, "subjectName">>("/api/admin/teachers", request, {
    timeout: 15000,
  });
  return data;
}
