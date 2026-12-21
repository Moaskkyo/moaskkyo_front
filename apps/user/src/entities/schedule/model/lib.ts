import { addDays, parseDateKey, toDateKey } from "@/shared/lib/date";
import type { Schedule, SchoolScheduleRow } from "@/entities/schedule/model/types";

/** 매주 토요일마다 내려와 달력을 가리는 행은 일정으로 보지 않는다. */
const HIDDEN_EVENT_NAMES = ["토요휴업일"];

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

/** yyyyMMdd → YYYY-MM-DD */
const toDateKeyFromYmd = (ymd: string) =>
  `${ymd.slice(0, 4)}-${ymd.slice(4, 6)}-${ymd.slice(6, 8)}`;

/** YYYY-MM-DD → yyyyMMdd */
export const toYmd = (dateKey: string) => dateKey.replaceAll("-", "");

/**
 * NEIS는 여러 날짜 일정도 하루에 한 행씩 내려준다.
 * 같은 이름이 바로 다음 날 이어지면 하나의 기간 일정으로 합친다.
 */
export function toSchedules(rows: SchoolScheduleRow[]): Schedule[] {
  const sorted = rows
    .map((row) => ({ title: row.EVENT_NM.trim(), dateKey: toDateKeyFromYmd(row.AA_YMD) }))
    .filter(({ title }) => title && !HIDDEN_EVENT_NAMES.includes(title))
    .sort((a, b) => a.dateKey.localeCompare(b.dateKey));

  const openByTitle = new Map<string, Schedule>();
  const schedules: Schedule[] = [];

  sorted.forEach(({ title, dateKey }) => {
    const open = openByTitle.get(title);
    if (open && toDateKey(addDays(parseDateKey(open.endDate), 1)) === dateKey) {
      open.endDate = dateKey;
      return;
    }
    if (open && open.endDate === dateKey) return;

    const schedule: Schedule = {
      id: `neis:${toYmd(dateKey)}_${title}`,
      category: "ACADEMIC",
      title,
      startDate: dateKey,
      endDate: dateKey,
    };
    openByTitle.set(title, schedule);
    schedules.push(schedule);
  });

  return schedules;
}
