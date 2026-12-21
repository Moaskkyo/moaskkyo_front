/** 이 기기에 저장하는 D-day */
export interface StoredDday {
  /** `목표일_제목`. 같은 일정을 두 번 추가하지 않도록 키로 쓴다. */
  id: string;
  title: string;
  /** YYYY-MM-DD */
  targetDate: string;
}

/** 화면에 보여줄 D-day. 남은 일수는 오늘 날짜로 계산한다. */
export interface Dday extends StoredDday {
  remainingDays: number;
}
