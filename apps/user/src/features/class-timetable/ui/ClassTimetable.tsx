import styled from "@emotion/styled";
import { useMemo, useState } from "react";
import { useToday } from "@/shared/lib/date";
import { colors } from "@/shared/styles/colors";
import { useClassTimetable } from "../api/useClassTimetable";
import { getStudentClass } from "../model/student";
import { getPeriodCount, groupTimetable } from "../model/timetable";
import { getTimetableWeek } from "../model/week";
import TimetableTable from "./TimetableTable";
import TodayMovingPanel from "./TodayMovingPanel";

export default function ClassTimetable() {
  const [student] = useState(getStudentClass);
  // 자정이 지나면 오늘·조회 주가 바뀌도록 useToday로 다시 계산한다.
  const today = useToday();
  const week = useMemo(() => getTimetableWeek(today), [today]);
  const from = week.days[0].ymd;
  const to = week.days[week.days.length - 1].ymd;

  const { data: rows, isPending, isError } = useClassTimetable(student, from, to);

  const byDay = useMemo(
    () => (rows && student ? groupTimetable(rows, student) : new Map()),
    [rows, student],
  );

  if (isPending) {
    return <StatusCard role="status">불러오는 중입니다...</StatusCard>;
  }
  if (isError) {
    return <StatusCard role="alert">시간표를 불러오지 못했습니다.</StatusCard>;
  }

  const todayYmd = week.days.find((day) => day.isToday)?.ymd;
  const movingLessons = todayYmd
    ? [...(byDay.get(todayYmd)?.values() ?? [])]
        .filter((lesson) => lesson.classroom)
        .sort((a, b) => a.period - b.period)
    : [];

  return (
    <Body>
      <TableCard>
        <TimetableTable
          days={week.days}
          byDay={byDay}
          periodCount={getPeriodCount(byDay)}
        />
      </TableCard>
      <TodayMovingPanel
        todayLabel={week.todayLabel}
        isWeekend={week.isWeekend}
        movingLessons={movingLessons}
      />
    </Body>
  );
}

const Body = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 364px;
  gap: 24px;
  align-items: stretch;

  /* 좁은 화면에서 패널이 옆에 있으면 표 칸이 너무 좁아지므로 표 아래로 내린다. */
  @media (max-width: 1280px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const TableCard = styled.section`
  padding: 16px;
  background-color: ${colors.surface};
  border: 1px solid ${colors.border};
  border-radius: 16px;
`;

const StatusCard = styled.div`
  padding: 40px 16px;
  font-size: 16px;
  font-weight: 700;
  color: ${colors.textSecondary};
  text-align: center;
  background-color: ${colors.surface};
  border: 1px solid ${colors.border};
  border-radius: 16px;
`;
