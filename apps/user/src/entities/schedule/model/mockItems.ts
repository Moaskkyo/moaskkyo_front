import { startOfMonth, toDateKey } from "@/shared/lib/date";
import type { BirthdaySchedule } from "@/entities/schedule/model/types";

/**
 * 퍼블리싱 확인용 mock. 명세의 하위 조회 3종(학사일정 / 수행평가 / 생일)이
 * 각각 "조회 대상 월"로 따로 조회되므로 카테고리별 배열로 둔다. API 연동 시 각 조회 결과로 교체한다.
 * 항상 데이터가 보이도록 현재 월 기준으로 배치한다(모든 일이 28 이하라 어떤 달에도 존재).
 */
const baseMonth = startOfMonth(new Date());

function dayOfCurrentMonth(day: number): string {
  return toDateKey(new Date(baseMonth.getFullYear(), baseMonth.getMonth(), day));
}

function birthday(id: string, name: string, studentNumber: string, day: number): BirthdaySchedule {
  const date = dayOfCurrentMonth(day);
  return { id, category: "BIRTHDAY", name, studentNumber, startDate: date, endDate: date };
}

export const mockBirthdaySchedules: BirthdaySchedule[] = [
  birthday("bir-01", "한지민", "2315", 6),
  birthday("bir-02", "남궁민수", "1207", 20),
  birthday("bir-03", "최우", "3102", 27),
];
