export type ExamType = "MIDTERM" | "FINAL";

export interface ExamSubject {
  period: number;
  /** 과목이 없는 교시(자습)는 null이다. */
  subjectName: string | null;
}

export interface ExamDay {
  date: string;
  subjects: ExamSubject[];
}

export interface Exam {
  schoolYear: number;
  semester: number;
  type: ExamType;
  grade: number;
  days: ExamDay[];
}

export interface ExamResponse {
  /** 등록된 시험 시간표가 없으면 null이다. */
  exam: Exam | null;
}
