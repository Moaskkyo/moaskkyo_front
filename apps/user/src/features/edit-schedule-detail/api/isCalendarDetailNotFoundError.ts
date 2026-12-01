import { isAxiosError } from "axios";

const NOT_FOUND_STATUS = 404;

/** 명세: 메모가 이미 삭제됐으면 수정·삭제 요청에 404를 받는다. (다른 탭·기기에서 먼저 지운 경우) */
const isCalendarDetailNotFoundError = (error: unknown) =>
  isAxiosError(error) && error.response?.status === NOT_FOUND_STATUS;

export default isCalendarDetailNotFoundError;
