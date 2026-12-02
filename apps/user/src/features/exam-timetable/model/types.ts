export type ExamType = "MIDTERM" | "FINAL";

export interface ExamSubject {
  period: number;
  subjectName: string;
}

export interface ExamDay {
  /** YYYY-MM-DD */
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

/** 서버가 진행 중이거나 가장 가까운 시험 하나를 골라 준다. 없으면 null. */
export interface ExamResponse {
  exam: Exam | null;
}
