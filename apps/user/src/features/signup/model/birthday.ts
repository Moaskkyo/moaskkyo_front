export const toBirthday = (month: string, day: string) =>
  `${month.trim().padStart(2, "0")}-${day.trim().padStart(2, "0")}`;
