import styled from "@emotion/styled";
import { colors } from "@/shared/styles/colors";
import type { TimetableByDay } from "../model/timetable";
import type { TimetableWeekDay } from "../model/types";

interface TimetableTableProps {
  days: TimetableWeekDay[];
  byDay: TimetableByDay;
  periodCount: number;
}

export default function TimetableTable({
  days,
  byDay,
  periodCount,
}: TimetableTableProps) {
  const periods = Array.from({ length: periodCount }, (_, index) => index + 1);

  return (
    <Table>
      <thead>
        <tr>
          <HeaderCell scope="col" $narrow>
            교시
          </HeaderCell>
          {days.map((day) => (
            <HeaderCell key={day.ymd} scope="col" $today={day.isToday}>
              <DayName>{day.label}요일</DayName>
              {day.isToday && <TodayBadge>오늘</TodayBadge>}
            </HeaderCell>
          ))}
        </tr>
      </thead>
      <tbody>
        {periods.map((period) => (
          <tr key={period}>
            <PeriodCell scope="row"><PeriodNumber>{period}</PeriodNumber>교시</PeriodCell>
            {days.map((day) => {
              // 공휴일이나 일찍 끝나는 날처럼 데이터가 없는 칸은 비워 둔다.
              const lesson = byDay.get(day.ymd)?.get(period);
              return (
                <LessonCell key={day.ymd} $today={day.isToday} $hasLesson={Boolean(lesson)}>
                  {lesson && <Subject title={lesson.subject}>{lesson.subject}</Subject>}
                </LessonCell>
              );
            })}
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

const Table = styled.table`
  width: 100%;
  table-layout: fixed;
  border-collapse: separate;
  border-spacing: 8px;
  color: ${colors.text};
`;

const HeaderCell = styled.th<{ $narrow?: boolean; $today?: boolean }>`
  width: ${({ $narrow }) => ($narrow ? "70px" : "auto")};
  height: 50px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 700;
  color: ${({ $today }) => ($today ? colors.primary : colors.textSecondary)};
  background-color: ${({ $today }) => ($today ? colors.primarySoft : colors.surfaceMuted)};
`;

const DayName = styled.span`
  white-space: nowrap;
`;

const TodayBadge = styled.span`
  margin-left: 7px;
  padding: 3px 7px;
  border-radius: 999px;
  background-color: ${colors.primary};
  color: ${colors.onPrimary};
  font-size: 11px;
`;

const PeriodCell = styled.th`
  height: 72px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 700;
  color: ${colors.textSubtle};
  background-color: ${colors.surfaceMuted};
`;

const PeriodNumber = styled.span`
  display: block;
  color: ${colors.primary};
  font-size: 19px;
  line-height: 1.2;
`;

const LessonCell = styled.td<{ $today: boolean; $hasLesson: boolean }>`
  height: 72px;
  padding: 10px;
  border: 1px solid ${({ $today, $hasLesson }) =>
    $today && $hasLesson ? colors.primaryBorder : colors.border};
  border-radius: 12px;
  background-color: ${({ $today, $hasLesson }) =>
    $today && $hasLesson ? colors.primarySoft : $hasLesson ? colors.surface : colors.surfaceMuted};
  text-align: center;
  vertical-align: middle;
`;

/** 긴 과목명은 세 줄까지 줄바꿈하고 넘치면 말줄임한다. */
const Subject = styled.div`
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  color: ${colors.textStrong};
  font-size: 15px;
  font-weight: 700;
  line-height: 19px;
  word-break: keep-all;
  overflow-wrap: anywhere;
`;
