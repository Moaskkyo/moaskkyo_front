import styled from "@emotion/styled";
import { colors } from "@/shared/styles/colors";
import type { TimetableLesson } from "../model/types";

interface TodayMovingPanelProps {
  todayLabel: string;
  isWeekend: boolean;
  /** 오늘 수업 중 이동교실이 있는 수업 (교시 순) */
  movingLessons: TimetableLesson[];
}

export default function TodayMovingPanel({
  todayLabel,
  isWeekend,
  movingLessons,
}: TodayMovingPanelProps) {
  return (
    <Panel>
      <Heading>오늘의 수업 · {todayLabel}</Heading>
      <Box>
        {isWeekend ? (
          <Message>오늘은 수업이 없어요.</Message>
        ) : (
          <>
            <BoxTitle>오늘의 이동수업</BoxTitle>
            {movingLessons.length === 0 ? (
              <Message>오늘은 이동수업이 없어요.</Message>
            ) : (
              <List>
                {movingLessons.map((lesson) => (
                  <li key={lesson.period}>
                    {lesson.period}교시 {lesson.subject} · {lesson.classroom}
                  </li>
                ))}
              </List>
            )}
          </>
        )}
      </Box>
    </Panel>
  );
}

const Panel = styled.section`
  padding: 20px;
  background-color: ${colors.surface};
  border: 1px solid ${colors.border};
  border-radius: 16px;
  box-sizing: border-box;
`;

const Heading = styled.h2`
  margin: 0 0 16px;
  font-size: 20px;
  font-weight: 700;
  color: ${colors.text};
`;

const Box = styled.div`
  padding: 16px;
  background-color: ${colors.surfaceMuted};
  border-radius: 12px;
`;

const BoxTitle = styled.h3`
  margin: 0 0 8px;
  font-size: 14px;
  font-weight: 700;
  color: ${colors.text};
`;

const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 0;
  padding: 0;
  font-size: 14px;
  color: ${colors.textSecondary};
  list-style: none;
`;

const Message = styled.p`
  margin: 0;
  font-size: 14px;
  color: ${colors.textSecondary};
`;
