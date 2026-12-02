/** NEIS hisTimetable 응답 중 화면에서 쓰는 필드만 적는다. (CLRM_NM은 반 번호만 있어 쓰지 않는다) */
export interface TimetableRow {
  /** 날짜 yyyyMMdd */
  ALL_TI_YMD: string;
  /** 교시 */
  PERIO: string;
  /** 과목명 */
  ITRT_CNTNT: string;
}

interface NeisResult {
  CODE: string;
  MESSAGE: string;
}

export interface TimetableResponse {
  /** 데이터가 있을 때만 온다. [0]은 head, [1]은 row */
  hisTimetable?: { head?: unknown[]; row?: TimetableRow[] }[];
  /** 데이터가 없거나(INFO-200) 요청이 잘못됐을 때 hisTimetable 대신 온다. */
  RESULT?: NeisResult;
}

export interface StudentClass {
  atptCode: string;
  schoolCode: string;
  grade: number;
  classNumber: number;
}

export interface TimetableWeekDay {
  /** yyyyMMdd */
  ymd: string;
  /** 월~금 */
  label: string;
  /** 오늘인지 (주말에는 모두 false) */
  isToday: boolean;
}

export interface TimetableWeek {
  days: TimetableWeekDay[];
  /** 오늘 요일 이름. 예: 화요일 */
  todayLabel: string;
  isWeekend: boolean;
}

export interface TimetableLesson {
  period: number;
  subject: string;
  /** 이동교실 상수에 있는 과목만 값이 있다. */
  classroom?: string;
}
