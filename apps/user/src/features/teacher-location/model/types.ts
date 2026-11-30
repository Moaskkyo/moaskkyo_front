export interface TeacherLocationType {
  teacherId: number;
  teacherName: string;
  placeName: string | null;
  floor: number | null;
}

export interface TeacherLocationsResponse {
  teachers: TeacherLocationType[];
}
