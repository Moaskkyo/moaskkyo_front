export interface MyDday {
  scheduleId: string;
  title: string;
  date: string;
}

export interface AddDdayRequest {
  title: string;
  targetDate: string;
}

export interface AddDdayResponse {
  ddayId: number;
  title: string;
  targetDate: string;
  remainingDays: number;
}
