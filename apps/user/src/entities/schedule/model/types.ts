/**
 * 일정 도메인 타입. 학사일정은 NEIS 학사일정 API(SchoolSchedule)에서만 받는다.
 * 날짜는 'YYYY-MM-DD' 문자열(로컬 날짜)로 보관한다. 단일 일정은 startDate === endDate.
 */
export type ScheduleCategory = "ACADEMIC";

export interface AcademicSchedule {
  /** 화면과 메모 저장에서 일정을 구분하는 키. `neis:시작일(yyyyMMdd)_제목` */
  id: string;
  category: "ACADEMIC";
  title: string;
  startDate: string;
  endDate: string;
}

export type Schedule = AcademicSchedule;

/* ---------- NEIS 학사일정 (GET /SchoolSchedule) ---------- */

export interface SchoolScheduleRow {
  /** 학사일자 yyyyMMdd */
  AA_YMD: string;
  EVENT_NM: string;
}

interface NeisResult {
  CODE: string;
  MESSAGE: string;
}

export interface SchoolScheduleResponse {
  /** 데이터가 있을 때만 온다. [0]은 head, [1]은 row */
  SchoolSchedule?: { head?: unknown[]; row?: SchoolScheduleRow[] }[];
  /** 데이터가 없거나(INFO-200) 요청이 잘못됐을 때 SchoolSchedule 대신 온다. */
  RESULT?: NeisResult;
}
