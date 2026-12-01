import type { DateKeyRange } from "@/shared/lib/date";
import getBirthdaySchedules from "@/entities/schedule/api/getBirthdaySchedules";
import type { BirthdayItem, BirthdaySchedule } from "@/entities/schedule/model/types";

const toBirthdaySchedule = (item: BirthdayItem): BirthdaySchedule => ({
  id: `birthday:${item.userId}:${item.date}`,
  category: "BIRTHDAY",
  userId: item.userId,
  name: item.name,
  grade: item.grade,
  classNumber: item.classNumber,
  studentNumber: item.studentNumber,
  startDate: item.date,
  endDate: item.date,
});

// 생일 응답을 캘린더 일정 형태로 바꿔 돌려준다.
const fetchBirthdaySchedules = async (range: DateKeyRange) => {
  const data = await getBirthdaySchedules(range);
  return { enabled: data.enabled, schedules: data.birthdays.map(toBirthdaySchedule) };
};

export default fetchBirthdaySchedules;
