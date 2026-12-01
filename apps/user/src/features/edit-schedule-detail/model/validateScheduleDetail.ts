/**
 * 명세(detail_create/update): 상세 내용은 1~500자이고 공백만으로는 등록·수정할 수 없다.
 * 서버(@Size, Java String.length)와 같게 UTF-16 길이로 센다. 이모지 등 서로게이트 쌍은 2자가 된다.
 */
export const SCHEDULE_DETAIL_MAX_LENGTH = 500;

export interface ScheduleDetailValidation {
  length: number;
  isOverLimit: boolean;
  /** 비어 있지 않고 길이 제한 안이면 true */
  isValid: boolean;
  errorMessage: string | null;
}

export function getScheduleDetailLength(value: string): number {
  return value.length;
}

export function validateScheduleDetail(value: string): ScheduleDetailValidation {
  const length = getScheduleDetailLength(value);
  const isOverLimit = length > SCHEDULE_DETAIL_MAX_LENGTH;
  const isEmpty = value.trim().length === 0;

  return {
    length,
    isOverLimit,
    isValid: !isOverLimit && !isEmpty,
    errorMessage: isOverLimit
      ? `상세 내용은 ${SCHEDULE_DETAIL_MAX_LENGTH}자를 넘을 수 없어요.`
      : null,
  };
}
