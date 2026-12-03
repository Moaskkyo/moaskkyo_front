import { adminApi } from "../../../shared/api/instance";
import type { TeacherListItem } from "../model/types";

export interface UpdateTeacherRequest {
  name?: string;
  subjectId?: number | null;
  // null이면 교무실 연결을 해제한다.
  placeId?: number | null;
  confirmSameName?: true;
}

export async function updateTeacher(teacherId: number, request: UpdateTeacherRequest) {
  const { data } = await adminApi.patch<TeacherListItem & { message: string }>(
    `/api/admin/teachers/${teacherId}`,
    request,
  );
  return data;
}
