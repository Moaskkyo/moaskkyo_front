import styled from "@emotion/styled";
import SegmentTabs from "@/shared/SegmentTabs";
import { colors } from "@/shared/styles/colors";
import { getExamErrorMessage, useExam } from "../api/useExam";
import {
  EXAM_TYPE_OPTIONS,
  formatExamDate,
  joinExamSubjects,
} from "../model/format";

export default function ExamTimetable() {
  const { data, isPending, isError, error } = useExam();

  if (isPending) {
    return <StatusCard role="status">불러오는 중입니다...</StatusCard>;
  }
  if (isError) {
    return <StatusCard role="alert">{getExamErrorMessage(error)}</StatusCard>;
  }

  const { exam } = data;
  if (!exam) {
    return <StatusCard>등록된 시험 시간표가 없습니다.</StatusCard>;
  }

  const days = [...exam.days].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <Wrapper>
      {/* 연도와 시험 종류는 선택 기능 없이 서버가 준 시험을 표시만 한다. */}
      <Header>
        <YearBox>{exam.schoolYear}년</YearBox>
        <SegmentTabs
          options={EXAM_TYPE_OPTIONS}
          selected={exam.type}
          itemWidth="120px"
        />
      </Header>
      <TableCard>
        <Table>
          <thead>
            <tr>
              <HeaderCell scope="col">날짜</HeaderCell>
              <HeaderCell scope="col">과목</HeaderCell>
            </tr>
          </thead>
          <tbody>
            {days.map((day) => (
              <tr key={day.date}>
                <DateCell scope="row">{formatExamDate(day.date)}</DateCell>
                <SubjectCell>{joinExamSubjects(day.subjects)}</SubjectCell>
              </tr>
            ))}
          </tbody>
        </Table>
      </TableCard>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const YearBox = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 120px;
  height: 48px;
  font-size: 16px;
  font-weight: 700;
  color: ${colors.text};
  background-color: ${colors.surface};
  border: 1px solid ${colors.border};
  border-radius: 12px;
  box-sizing: border-box;
`;

const TableCard = styled.section`
  padding: 16px;
  background-color: ${colors.surface};
  border: 1px solid ${colors.border};
  border-radius: 16px;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  color: ${colors.text};

  th,
  td {
    padding: 0 16px;
    text-align: left;
    border: 1px solid ${colors.border};
  }
`;

const HeaderCell = styled.th`
  height: 40px;
  font-size: 13px;
  font-weight: 500;
  color: ${colors.textSecondary};
  background-color: ${colors.surfaceMuted};

  &:first-of-type {
    width: 240px;
  }
`;

const DateCell = styled.th`
  height: 56px;
  font-size: 16px;
  font-weight: 700;
`;

const SubjectCell = styled.td`
  height: 56px;
  font-size: 16px;
`;

const StatusCard = styled.div`
  padding: 40px 16px;
  font-size: 16px;
  font-weight: 700;
  color: ${colors.text};
  text-align: center;
  background-color: ${colors.surface};
  border: 1px solid ${colors.border};
  border-radius: 16px;
`;
