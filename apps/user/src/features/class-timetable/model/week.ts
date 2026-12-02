import type { TimetableWeek } from "./types";

const KST_OFFSET_MS = 9 * 60 * 60 * 1000;
const WEEKDAY_NAMES = ["일", "월", "화", "수", "목", "금", "토"] as const;
const SCHOOL_DAY_COUNT = 5;

const pad = (value: number) => String(value).padStart(2, "0");

/** UTC 필드에 KST 날짜가 들어 있는 Date를 yyyyMMdd로 만든다. */
const toYmd = (kstDate: Date) =>
  `${kstDate.getUTCFullYear()}${pad(kstDate.getUTCMonth() + 1)}${pad(kstDate.getUTCDate())}`;

/**
 * 조회할 주의 월~금. 날짜는 브라우저 시간대와 관계없이 KST 기준이다.
 * 주는 월요일에 시작하므로 토·일에는 방금 지난 월~금이 된다.
 */
export const getTimetableWeek = (now: Date): TimetableWeek => {
  // UTC 필드로 읽으면 KST 날짜·요일이 나오도록 9시간을 더한다.
  const kstNow = new Date(now.getTime() + KST_OFFSET_MS);
  const weekday = kstNow.getUTCDay();
  const daysSinceMonday = (weekday + 6) % 7;
  const isWeekend = weekday === 0 || weekday === 6;

  const days = Array.from({ length: SCHOOL_DAY_COUNT }, (_, index) => {
    const date = new Date(
      Date.UTC(
        kstNow.getUTCFullYear(),
        kstNow.getUTCMonth(),
        kstNow.getUTCDate() - daysSinceMonday + index,
      ),
    );
    return {
      ymd: toYmd(date),
      label: WEEKDAY_NAMES[index + 1],
      isToday: !isWeekend && index === daysSinceMonday,
    };
  });

  return { days, todayLabel: `${WEEKDAY_NAMES[weekday]}요일`, isWeekend };
};
