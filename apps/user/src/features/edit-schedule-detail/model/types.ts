/** POST /api/calendar/details 요청. NEIS 학사일정에만 메모를 등록할 수 있다. */
export interface CreateCalendarDetailRequest {
  /** 학사일정 조회 응답의 neisKey를 그대로 보낸다. */
  neisKey: string;
  content: string;
}

/** PATCH /api/calendar/details/{calendarDetailId} 요청. 메모가 연결된 일정(neisKey)은 바꿀 수 없다. */
export interface UpdateCalendarDetailRequest {
  content: string;
}
