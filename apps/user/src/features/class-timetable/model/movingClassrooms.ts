/**
 * NEIS에 교실 정보가 없어서 이동수업 교실은 프론트 상수로 관리한다.
 * 구조: "학년-반" → 정리된 과목명(normalizeSubjectName 결과) → 교실 이름
 * 여기에 없는 과목은 뱃지 없이 과목명만 표시한다.
 */
// 학기마다 확인 후 수정
export const MOVING_CLASSROOMS: Record<string, Record<string, string>> = {
  "2-1": {
    "진로와 직업": "진로활동실(2층)",
    "스포츠 생활1": "청죽관/운동장",
    // NEIS 과목명의 "Ⅱ"는 로마 숫자 한 글자(U+2161)다. 알파벳 II가 아니다.
    "영어Ⅱ": "영어교실(3층)",
    "확률과 통계": "수학교실(5층)",
  },
};

export const getMovingClassroom = (
  grade: number,
  classNumber: number,
  subject: string,
): string | undefined => MOVING_CLASSROOMS[`${grade}-${classNumber}`]?.[subject];
