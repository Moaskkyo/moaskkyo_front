import { toDateKey } from "@/shared/lib/date";
import type {
  BirthdaySchedule,
  NeisSchedule,
  Schedule,
  ScheduleDetailParams,
  ScheduleWithDetail,
} from "@/entities/schedule/model/types";

/** 생일 칩은 이름 3자까지만 보이고 나머지(이름 뒷부분, 학번)는 생략한다. (명세: 김김김…) */
const BIRTHDAY_NAME_VISIBLE_LENGTH = 3;

export function isMultiDaySchedule(schedule: Schedule): boolean {
  return schedule.startDate !== schedule.endDate;
}

/** 'YYYY-MM-DD' 키는 자릿수가 고정돼 문자열 비교로 날짜 순서를 판정할 수 있다. */
export function includesDate(schedule: Schedule, date: Date): boolean {
  const key = toDateKey(date);
  return schedule.startDate <= key && key <= schedule.endDate;
}

export function getSchedulesOnDate(schedules: Schedule[], date: Date): Schedule[] {
  return schedules.filter((schedule) => includesDate(schedule, date));
}

/** 상세 패널 등 전체 제목. 생일은 "이름 학번". */
export function getScheduleTitle(schedule: Schedule): string {
  if (schedule.category === "BIRTHDAY") {
    return `${schedule.name} ${formatStudentCode(schedule)}`;
  }
  return schedule.title;
}

/** 학번: 학년 + 두 자리 반 + 두 자리 번호 (예: 2학년 3반 15번 → 20315) */
function formatStudentCode({ grade, classNumber, studentNumber }: BirthdaySchedule): string {
  return `${grade}${toTwoDigits(classNumber)}${toTwoDigits(studentNumber)}`;
}

function toTwoDigits(value: number): string {
  return String(value).padStart(2, "0");
}

/** 달력 칩 라벨. 생일은 이름 3자 + 생략 기호, 나머지는 제목(길면 CSS 말줄임). */
export function getScheduleChipLabel(schedule: Schedule): string {
  if (schedule.category === "BIRTHDAY") {
    return `${schedule.name.slice(0, BIRTHDAY_NAME_VISIBLE_LENGTH)}…`;
  }
  return schedule.title;
}

/** 상세 내용 조회가 있는 일정인지 (명세: 수행평가·등록 학사일정·NEIS 학사일정. 공휴일·생일은 없음). */
export function hasDetailView(schedule: Schedule): schedule is ScheduleWithDetail {
  if (schedule.category === "ASSESSMENT") return true;
  return schedule.category === "ACADEMIC" && schedule.type !== "HOLIDAY";
}

/** 학생이 상세 내용(메모)을 등록/수정/삭제할 수 있는 일정인지 (명세: NEIS 학사일정만). */
export function canEditDetail(schedule: Schedule): schedule is NeisSchedule {
  return schedule.category === "ACADEMIC" && schedule.type === "NEIS";
}

/** 상세 내용 조회 식별값. 일정 종류마다 서버가 읽는 곳이 달라 셋 중 하나만 보낸다. */
export function getScheduleDetailParams(schedule: ScheduleWithDetail): ScheduleDetailParams {
  if (schedule.category === "ASSESSMENT") return { assessmentId: schedule.assessmentId };
  if (schedule.type === "REGISTERED") return { academicId: schedule.academicId };
  return { neisKey: schedule.neisKey };
}
