import styled from "@emotion/styled";
import { WEEKDAY_LABELS, parseDateKey } from "@/shared/lib/date";
import { colors } from "@/shared/styles/colors";
import { useExam } from "../api/useExam";
import type { Exam } from "../model/types";

const EXAM_TYPE_LABELS: Record<Exam["type"], string> = {
  MIDTERM: "중간고사",
  FINAL: "기말고사",
};

const formatDay = (date: string) => {
  const day = parseDateKey(date);
  return `${day.getMonth() + 1}/${day.getDate()} (${WEEKDAY_LABELS[day.getDay()]})`;
};

export default function ExamTimetable() {
  const { data: exam, isPending, isError } = useExam();

  if (isPending) {
    return <StatusCard role="status">불러오는 중입니다...</StatusCard>;
  }
  if (isError) {
    return <StatusCard role="alert">시험 시간표를 불러오지 못했습니다.</StatusCard>;
  }
  if (!exam) {
    return <StatusCard role="status">등록된 시험 시간표가 없습니다.</StatusCard>;
  }

  const periodCount = Math.max(
    ...exam.days.flatMap((day) => day.subjects.map((subject) => subject.period)),
  );
  const periods = Array.from({ length: periodCount }, (_, index) => index + 1);

  return (
    <TableCard>
      <Heading>
        {exam.schoolYear}학년도 {exam.semester}학기 {EXAM_TYPE_LABELS[exam.type]} · {exam.grade}학년
      </Heading>
      <Table>
        <thead>
          <tr>
            <HeaderCell scope="col" $narrow>
              교시
            </HeaderCell>
            {exam.days.map((day) => (
              <HeaderCell key={day.date} scope="col">
                {formatDay(day.date)}
              </HeaderCell>
            ))}
          </tr>
        </thead>
        <tbody>
          {periods.map((period) => (
            <tr key={period}>
              <PeriodCell scope="row">{period}교시</PeriodCell>
              {exam.days.map((day) => {
                const subject = day.subjects.find((item) => item.period === period);
                return (
                  <SubjectCell key={day.date}>
                    {/* 과목 없이 등록된 교시는 자습, 아예 없는 교시는 비워 둔다. */}
                    {subject && (subject.subjectName ?? <SelfStudy>자습</SelfStudy>)}
                  </SubjectCell>
                );
              })}
            </tr>
          ))}
        </tbody>
      </Table>
    </TableCard>
  );
}

const TableCard = styled.section`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
  background-color: ${colors.surface};
  border: 1px solid ${colors.border};
  border-radius: 16px;
`;

const Heading = styled.h2`
  font-size: 18px;
  font-weight: 700;
  color: ${colors.text};
`;

const Table = styled.table`
  width: 100%;
  table-layout: fixed;
  border-collapse: collapse;
  color: ${colors.text};

  th,
  td {
    border: 1px solid ${colors.border};
  }
`;

const HeaderCell = styled.th<{ $narrow?: boolean }>`
  width: ${({ $narrow }) => ($narrow ? "64px" : "auto")};
  height: 40px;
  font-size: 13px;
  font-weight: 500;
  color: ${colors.textSecondary};
  background-color: ${colors.surfaceMuted};
`;

const PeriodCell = styled.th`
  height: 80px;
  font-size: 13px;
  font-weight: 700;
  background-color: ${colors.surfaceMuted};
`;

const SubjectCell = styled.td`
  height: 80px;
  padding: 6px;
  font-size: 14px;
  font-weight: 700;
  text-align: center;
  vertical-align: middle;
  word-break: keep-all;
`;

const SelfStudy = styled.span`
  font-weight: 500;
  color: ${colors.textSecondary};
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
