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
      // 학교를 고르기 전에는 Layout이 학교 선택 화면으로 보내므로 여기까지 오지 않는다.
      if (!student) throw new Error("학생 학반 정보가 없습니다.");
      return getClassTimetable({ student, from, to });
    },
    staleTime: 1000 * 60 * 60, // 1시간
    retry: 1,
  });
