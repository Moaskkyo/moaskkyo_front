export interface Dday {
  ddayId: number;
  title: string;
  targetDate: string;
  remainingDays: number;
}

export interface DdaysResponse {
  serverDate: string;
  ddays: Dday[];
}

export interface AddDdayRequest {
  title: string;
  targetDate: string;
}
