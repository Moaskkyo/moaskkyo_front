import TeacherEach from "./TeacherEach";
import styled from "@emotion/styled";
import {
  formatDayTitle,
  parseDateKey,
  toDateKey,
  useToday,
} from "@/shared/lib/date";
import { useSupervisors } from "../api/useSupervisors";

const FLOORS = [2, 3, 4];

export default function TeacherList() {
  const today = useToday();
  const { data, isLoading } = useSupervisors(toDateKey(today));

  const status = isLoading ? "불러오는 중입니다..." : "불러오지 못했습니다";

  return (
    <Wrapper>
      <Title>
        오늘 · {formatDayTitle(data ? parseDateKey(data.date) : today)}
      </Title>
      <List>
        {data
          ? data.supervisors.map(({ floor, teacherName }) => (
              <TeacherEach
                key={floor}
                floor={floor}
                teacherName={teacherName}
              />
            ))
          : FLOORS.map((floor) => (
              <TeacherEach
                key={floor}
                floor={floor}
                teacherName={null}
                status={status}
              />
            ))}
      </List>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const Title = styled.div`
  display: flex;
  align-items: center;
  height: 48px;
  font-size: 24px;
  font-weight: bold;
`;

const List = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
`;
