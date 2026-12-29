import { readSchool } from "@/entities/school";

/** 학년별 시험 일정을 고를 때 쓴다. 고등학교 학사일정 필드는 1~3학년만 있다. */
export const getGrade = (): number | null => {
  const grade = readSchool()?.grade ?? null;
  return grade !== null && grade >= 1 && grade <= 3 ? grade : null;
};
