import { readSchool } from "@/entities/school";
import type { StudentClass } from "./types";

/** 학교 선택 화면에서 저장한 학교·학반을 읽는다. 학교를 고르기 전이면 null. */
export const getStudentClass = (): StudentClass | null => {
  const school = readSchool();
  if (!school) return null;
  const { atptCode, schoolCode, schoolKind, grade, classNumber } = school;
  return { atptCode, schoolCode, schoolKind, grade, classNumber };
};
