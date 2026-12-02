import type { StudentClass } from "./types";

/**
 * 로그인할 때 저장한 학생 정보(saveAuthSession)를 읽는다. 하나라도 없으면 null.
 * TODO: classNumber는 이번 작업에서 저장하기 시작했으므로 이전에 로그인한 사용자는 다시 로그인해야 한다.
 */
export const getStudentClass = (): StudentClass | null => {
  const atptCode = localStorage.getItem("atptCode");
  const schoolCode = localStorage.getItem("schoolCode");
  const grade = Number(localStorage.getItem("grade"));
  const classNumber = Number(localStorage.getItem("classNumber"));

  if (!atptCode || !schoolCode || !grade || !classNumber) return null;
  return { atptCode, schoolCode, grade, classNumber };
};
