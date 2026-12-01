export type Floor = "2" | "3" | "4";

export interface TeacherListItem {
  teacherId: number;
  name: string;
  displayName: string;
  subjectId: number | null;
  subjectName: string | null;
  placeId: number | null;
  floor: number | null;
  officeName: string | null;
}

export interface Teacher {
  id: string;
  name: string;
  floor: string;
  office: string;
  subject?: string;
  // 화면용 동명이인 구분 전 원래 이름입니다. API 필드가 아닙니다.
  baseName?: string;
}
