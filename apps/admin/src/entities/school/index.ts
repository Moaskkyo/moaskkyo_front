import { adminApi } from "../../shared/api/instance";

export interface AdminSchool {
  schoolName: string;
  // 학생 회원가입에 쓰는 학교 초대 코드
  inviteCode: string;
}

export const adminSchoolQueryKey = ["admin", "school"] as const;

export async function getAdminSchool(signal: AbortSignal) {
  const { data } = await adminApi.get<AdminSchool>("/api/admin/school", { signal });
  return data;
}
