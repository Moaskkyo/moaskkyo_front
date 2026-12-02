import { useQuery } from "@tanstack/react-query";
import type { StudentClass } from "../model/types";
import getClassTimetable from "./getClassTimetable";

export const CLASS_TIMETABLE_QUERY_KEY = ["class-timetable"] as const;

export const useClassTimetable = (
  student: StudentClass | null,
  from: string,
  to: string,
) =>
  useQuery({
    queryKey: [...CLASS_TIMETABLE_QUERY_KEY, student, from, to],
    queryFn: () => {
      // TODO: 학교·학년·반 정보가 없으면 조회할 수 없다. 다시 로그인하면 저장된다.
      if (!student) throw new Error("학생 학반 정보가 없습니다.");
      return getClassTimetable({ student, from, to });
    },
    staleTime: 1000 * 60 * 60, // 1시간
    retry: 1,
  });
