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
      <Heading>
        <div>
          <Title>이번 주 시간표</Title>
        </div>
        {student && <ClassLabel>{student.grade}학년 {student.classNumber}반</ClassLabel>}
      </Heading>
      <TimetableTable
        days={week.days}
        byDay={byDay}
        periodCount={getPeriodCount(byDay)}
      />
    </TableCard>
  );
}

const TableCard = styled.section`
  padding: 24px;
  background-color: ${colors.surface};
  border: 1px solid ${colors.border};
  border-radius: 24px;
  box-shadow: 0 14px 38px -24px ${colors.shadow};
`;

const Heading = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin: 0 8px 18px;
`;

const Title = styled.h1`
  margin: 0;
  color: ${colors.textStrong};
  font-size: 24px;
  line-height: 1.3;
`;

const ClassLabel = styled.span`
  flex: none;
  padding: 9px 14px;
  border-radius: 999px;
  background-color: ${colors.primarySoft};
  color: ${colors.primaryStrong};
  font-size: 14px;
  font-weight: 700;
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
