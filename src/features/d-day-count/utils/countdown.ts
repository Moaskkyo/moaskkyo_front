export const formatRemaining = (ms: number) => {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [hours, minutes, seconds]
    .map((value) => String(value).padStart(2, "0"))
    .join(":");
};

/** 오늘 날짜의 "HH:MM" 시각(ms) */
export const toTodayTime = (now: number, time: string) => {
  const [hour, minute] = time.split(":").map(Number);
  const date = new Date(now);
  date.setHours(hour, minute, 0, 0);
  return date.getTime();
};
