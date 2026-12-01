/**
 * 일정 도메인 타입. 서버 캘린더 API 명세(moaskkyo_server docs/calendar) 기준.
 * - 학사일정 / 수행평가 / 생일은 각각 다른 API로 캘린더 화면 범위(startDate~endDate)를 조회한다.
 * - 날짜는 'YYYY-MM-DD' 문자열(로컬 날짜)로 보관한다. 단일 일정은 startDate === endDate.
 */
export type ScheduleCategory = "ACADEMIC" | "ASSESSMENT" | "BIRTHDAY";

interface ScheduleBase {
  /** 화면에서 일정을 구분하는 키. 서버 식별값(academicId, neisKey 등)으로 만든다. */
  id: string;
  category: ScheduleCategory;
  startDate: string;
  endDate: string;
}

/** 학사일정 출처. HOLIDAY: 공휴일, NEIS: NEIS 학사일정, REGISTERED: 선생님이 등록한 학사일정 */
export type AcademicScheduleType = "HOLIDAY" | "NEIS" | "REGISTERED";

interface AcademicScheduleBase extends ScheduleBase {
  category: "ACADEMIC";
  type: AcademicScheduleType;
  title: string;
}

/** 공휴일. 학사일정 표시 설정과 관계없이 항상 내려오고, 상세 내용이 없다. */
export interface HolidaySchedule extends AcademicScheduleBase {
  type: "HOLIDAY";
}

/** NEIS 학사일정. 학생 본인의 메모를 neisKey로 등록/수정/삭제한다. */
export interface NeisSchedule extends AcademicScheduleBase {
  type: "NEIS";
  neisKey: string;
}

/** 선생님이 등록한 학사일정. 상세 내용은 관리자가 작성하고 학생은 조회만 한다. */
export interface RegisteredAcademicSchedule extends AcademicScheduleBase {
  type: "REGISTERED";
  academicId: number;
}

export type AcademicSchedule = HolidaySchedule | NeisSchedule | RegisteredAcademicSchedule;

/** 내 반이 대상인 현재 학년도 수행평가. 상세 내용은 관리자가 작성하고 학생은 조회만 한다. */
export interface AssessmentSchedule extends ScheduleBase {
  category: "ASSESSMENT";
  assessmentId: number;
  /** 선생님이 정한 수행평가 제목. 과목명은 붙이지 않는다. */
  title: string;
}

/** 같은 학교에서 생일을 공개한 학생의 생일. 항상 하루짜리 일정이고 상세 내용이 없다. */
export interface BirthdaySchedule extends ScheduleBase {
  category: "BIRTHDAY";
  userId: number;
  /** 전체 이름. 달력 칩에서는 3자까지만 보여준다. */
  name: string;
  grade: number;
  classNumber: number;
  /** 반 안에서의 번호 */
  studentNumber: number;
}

export type Schedule = AcademicSchedule | AssessmentSchedule | BirthdaySchedule;

/** 상세 내용 조회 대상(명세: 수행평가, 등록 학사일정, NEIS 학사일정. 공휴일·생일은 없음). */
export type ScheduleWithDetail = NeisSchedule | RegisteredAcademicSchedule | AssessmentSchedule;

/* ---------- API 응답 (GET /api/calendar/academics) ---------- */

interface AcademicScheduleItemBase {
  title: string;
  startDate: string;
  endDate: string;
}

interface HolidayScheduleItem extends AcademicScheduleItemBase {
  type: "HOLIDAY";
  academicId: null;
  neisKey: null;
}

interface NeisScheduleItem extends AcademicScheduleItemBase {
  type: "NEIS";
  academicId: null;
  /** `시작일(yyyyMMdd)_제목` (예: 20261013_중간고사) */
  neisKey: string;
}

interface RegisteredScheduleItem extends AcademicScheduleItemBase {
  type: "REGISTERED";
  academicId: number;
  neisKey: null;
}

/** 출처(type)에 따라 academicId, neisKey 중 하나만 값이 있다. */
export type AcademicScheduleItem = HolidayScheduleItem | NeisScheduleItem | RegisteredScheduleItem;

export interface AcademicSchedulesResponse {
  startDate: string;
  endDate: string;
  /** 학사일정 표시 설정. false면 schedules에 공휴일만 있다. */
  enabled: boolean;
  schedules: AcademicScheduleItem[];
}

/* ---------- API 응답 (GET /api/calendar/assessments) ---------- */

export interface AssessmentScheduleItem {
  assessmentId: number;
  subjectName: string;
  title: string;
  startDate: string;
  endDate: string;
}

export interface AssessmentSchedulesResponse {
  startDate: string;
  endDate: string;
  /** 수행평가 표시 설정. false면 assessments는 빈 배열이다. */
  enabled: boolean;
  assessments: AssessmentScheduleItem[];
}

/* ---------- API 응답 (GET /api/calendar/birthdays) ---------- */

export interface BirthdayItem {
  userId: number;
  name: string;
  grade: number;
  classNumber: number;
  studentNumber: number;
  /** 조회 범위 안의 생일 날짜(태어난 연도가 아님) */
  date: string;
}

export interface BirthdaysResponse {
  startDate: string;
  endDate: string;
  /** 생일 표시 설정. false면 birthdays는 빈 배열이다. */
  enabled: boolean;
  birthdays: BirthdayItem[];
}

/* ---------- API (GET /api/calendar/details) ---------- */

/** 상세 내용 조회 식별값. 셋 중 정확히 하나만 보낸다. */
export type ScheduleDetailParams =
  | { assessmentId: number }
  | { academicId: number }
  | { neisKey: string };

export interface ScheduleDetailResponse {
  /** 내 NEIS 메모의 아이디(수정·삭제에 사용). 수행평가·등록 학사일정이거나 메모가 없으면 null */
  calendarDetailId: number | null;
  /** 상세 내용. 없으면 null */
  content: string | null;
}
