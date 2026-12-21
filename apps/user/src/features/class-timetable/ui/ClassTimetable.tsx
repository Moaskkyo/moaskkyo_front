import styled from "@emotion/styled";
import { useMemo, useState } from "react";
import { useToday } from "@/shared/lib/date";
import { colors } from "@/shared/styles/colors";
import { useClassTimetable } from "../api/useClassTimetable";
import { getStudentClass } from "../model/student";
import { getPeriodCount, groupTimetable } from "../model/timetable";
import { getTimetableWeek } from "../model/week";
import TimetableTable from "./TimetableTable";

export default function ClassTimetable() {
  const [student] = useState(getStudentClass);
  // 자정이 지나면 오늘·조회 주가 바뀌도록 useToday로 다시 계산한다.
  const today = useToday();
  const week = useMemo(() => getTimetableWeek(today), [today]);
  const from = week.days[0].ymd;
  const to = week.days[week.days.length - 1].ymd;

  const { data: rows, isPending, isError } = useClassTimetable(student, from, to);

  const byDay = useMemo(
    () => (rows ? groupTimetable(rows) : new Map()),
    [rows],
  );

  if (isPending) {
    return <StatusCard role="status">불러오는 중입니다...</StatusCard>;
  }
  if (isError) {
    return <StatusCard role="alert">시간표를 불러오지 못했습니다.</StatusCard>;
  }

  return (
    <TableCard>
      <TimetableTable
        days={week.days}
        byDay={byDay}
        periodCount={getPeriodCount(byDay)}
      />
    </TableCard>
  );
}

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
