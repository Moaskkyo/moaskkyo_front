import { adminApi } from "../../../shared/api/instance";

export async function deleteTeacher(teacherId: number) {
  await adminApi.delete<void>(`/api/admin/teachers/${teacherId}`);
}
