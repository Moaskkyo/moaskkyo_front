/** PATCH /api/calendar/settings 요청. 바꿀 항목만 보낸다(최소 하나). */
export interface UpdateCalendarSettingRequest {
  showAcademic?: boolean;
  showAssessment?: boolean;
  showBirthday?: boolean;
}

/** 변경 후 전체 설정. 바꾸지 않은 항목도 함께 온다. */
export interface CalendarSettingResponse {
  showAcademic: boolean;
  showAssessment: boolean;
  showBirthday: boolean;
}
