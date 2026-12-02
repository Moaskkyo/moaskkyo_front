import { useQuery } from "@tanstack/react-query";
import { getTeachers } from "./getTeachers";

export const teacherListQueryKey = ["admin", "teachers"] as const;

// 학교 선생님 전체를 한 번 받아 두고, 이름·층 검색은 화면에서 처리한다.
export function useTeachers(accessToken: string | null) {
  return useQuery({
    queryKey: teacherListQueryKey,
    enabled: Boolean(accessToken),
    retry: false,
    queryFn: ({ signal }) => getTeachers(accessToken, signal),
  });
}
