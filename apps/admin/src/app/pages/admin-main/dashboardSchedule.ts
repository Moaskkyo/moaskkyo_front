import type { Assessment } from "../../../entities/assessment";
import { examTypeLabel, type ExamType } from "../../../entities/exam-timetable";
import type { AcademicSchedule } from "../../../entities/schedule";
import { dateKey, weekdays } from "../../../shared/lib/calendar";

const schoolDate = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Seoul", dateStyle: "short" });

export function todayAtSchool() {
  return schoolDate.format();
}

function fromDateKey(date: string) {
  return new Date(`${date}T00:00:00`);
}

function addDays(date: string, days: number) {
  const result = fromDateKey(date);
  result.setDate(result.getDate() + days);
  return dateKey(result);
}

export function dashboardDates(today: string) {
  const daysSinceMonday = (fromDateKey(today).getDay() + 6) % 7;
  const weekStart = addDays(today, -daysSinceMonday);
  return { weekStart, weekEnd: addDays(weekStart, 6), rangeEnd: addDays(weekStart, 41) };
}

export function scheduleDateLabel(date: string) {
  return `${date.slice(5, 7)}. ${date.slice(8, 10)} ${weekdays[fromDateKey(date).getDay()]}`;
}

function examType(title: string): ExamType | undefined {
  const name = title.replace(/\s/g, "");
  if (name.includes(examTypeLabel.MIDTERM)) return "MIDTERM";
  if (name.includes(examTypeLabel.FINAL)) return "FINAL";
}

export function nextExam(schedules: AcademicSchedule[], today: string) {
  const examDays = schedules.flatMap((schedule) => {
    const type = examType(schedule.title);
    if (!type) return [];
    const month = Number(schedule.startDate.slice(5, 7));
    const year = Number(schedule.startDate.slice(0, 4));
    const semester = Number(schedule.title.match(/([12])\s*학기/)?.[1] ?? (month >= 3 && month <= 7 ? 1 : 2));
    return [{ ...schedule, type, semester, schoolYear: year - Number(month < 3) }];
  }).sort((first, second) => first.startDate.localeCompare(second.startDate));

  const next = examDays.find(({ endDate }) => endDate >= today);
  if (!next) return undefined;
  const dates = examDays.filter((exam) =>
    exam.type === next.type && exam.schoolYear === next.schoolYear && exam.semester === next.semester,
  );
  return { ...next, startDate: dates[0].startDate, dates };
}

export function examCountdown(date: string, today: string) {
  const utcTime = (value: string) => Date.parse(`${value}T00:00:00Z`);
  const days = (utcTime(date) - utcTime(today)) / 86_400_000;
  if (days < 0) return "진행 중";
  return days > 0 ? `D-${String(days).padStart(2, "0")}` : "D-DAY";
}

export function upcomingSchedules(
  academics: AcademicSchedule[],
  assessments: Assessment[],
  today: string,
  rangeEnd: string,
) {
  const academicRows = academics.filter(({ endDate }) => endDate >= today).map((schedule) => ({
    key: `academic-${schedule.type}-${schedule.academicId ?? `${schedule.startDate}-${schedule.title}`}`,
    date: schedule.startDate < today ? today : schedule.startDate,
    title: schedule.title,
    category: examType(schedule.title) ? "시험" : "학사일정",
  }));
  const assessmentRows = assessments.filter(({ endDate }) => endDate >= today && endDate <= rangeEnd).map((item) => ({
    key: `assessment-${item.assessmentId}`,
    date: item.endDate,
    title: `${item.subjectName} · ${item.title}`,
    category: "수행평가",
  }));
  return [...academicRows, ...assessmentRows].sort((first, second) => first.date.localeCompare(second.date)).slice(0, 3);
}
