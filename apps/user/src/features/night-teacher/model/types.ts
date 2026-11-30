export interface Supervisor {
  floor: number;
  teacherName: string | null;
}

export interface SupervisorsResponse {
  date: string;
  supervisors: Supervisor[];
}
