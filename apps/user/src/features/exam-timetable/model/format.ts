import { WEEKDAY_LABELS, parseDateKey } from "@/shared/lib/date";
import type { ExamSubject, ExamType } from "./types";

export const EXAM_TYPE_OPTIONS: { value: ExamType; label: string }[] = [
  { value: "MIDTERM", label: "중간고사" },
  { value: "FINAL", label: "기말고사" },
];

/** 예: "2026-12-07" → "12월 7일 (월)" */
export const formatExamDate = (dateKey: string) => {
  const date = parseDateKey(dateKey);
  return `${date.getMonth() + 1}월 ${date.getDate()}일 (${WEEKDAY_LABELS[date.getDay()]})`;
};

/** 교시 순서대로 이어 붙인다. 예: "국어 · 정보" */
export const joinExamSubjects = (subjects: ExamSubject[]) =>
  [...subjects]
    .sort((a, b) => a.period - b.period)
    .map((subject) => subject.subjectName)
    .join(" · ");
