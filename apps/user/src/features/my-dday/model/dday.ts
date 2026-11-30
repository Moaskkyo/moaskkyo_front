import { WEEKDAY_LABELS, parseDateKey } from "@/shared/lib/date";

// "D-2", "D-DAY" (지난 D-day는 목록에서 빼서 D+는 없음)
export const formatDdayLabel = (days: number) =>
  days === 0 ? "D-DAY" : `D-${days}`;

// "10월 23일(금)"
export const formatDdayDate = (dateKey: string) => {
  const date = parseDateKey(dateKey);
  return `${date.getMonth() + 1}월 ${date.getDate()}일(${WEEKDAY_LABELS[date.getDay()]})`;
};
