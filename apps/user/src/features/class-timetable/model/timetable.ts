import { getMovingClassroom } from "./movingClassrooms";
import type { StudentClass, TimetableLesson, TimetableRow } from "./types";

export const DEFAULT_PERIOD_COUNT = 7;

/** 화면 표시와 이동교실 비교에 같이 쓴다. 예: "* 펌웨어 구현" → "펌웨어 구현" */
export const normalizeSubjectName = (name: string) =>
  name.trim().replace(/^\*\s*/, "").trim();

/** 날짜(yyyyMMdd) → 교시 → 수업 */
export type TimetableByDay = Map<string, Map<number, TimetableLesson>>;

export const groupTimetable = (
  rows: TimetableRow[],
  student: StudentClass,
): TimetableByDay => {
  const byDay: TimetableByDay = new Map();

  rows.forEach((row) => {
    const period = Number(row.PERIO);
    const subject = normalizeSubjectName(row.ITRT_CNTNT ?? "");
    if (!Number.isInteger(period) || period < 1 || !subject) return;

    const lessons = byDay.get(row.ALL_TI_YMD) ?? new Map<number, TimetableLesson>();
    lessons.set(period, {
      period,
      subject,
      classroom: getMovingClassroom(student.grade, student.classNumber, subject),
    });
    byDay.set(row.ALL_TI_YMD, lessons);
  });

  return byDay;
};

/** 기본 7교시, 그 주에 더 늦은 교시가 있으면 그만큼 늘린다. */
export const getPeriodCount = (byDay: TimetableByDay) =>
  Math.max(
    DEFAULT_PERIOD_COUNT,
    ...[...byDay.values()].flatMap((lessons) => [...lessons.keys()]),
  );
