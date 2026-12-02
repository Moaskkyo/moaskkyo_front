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
              {day.isToday ? `${day.label} · 오늘` : day.label}
            </HeaderCell>
          ))}
        </tr>
      </thead>
      <tbody>
        {periods.map((period) => (
          <tr key={period}>
            <PeriodCell scope="row">{period}교시</PeriodCell>
            {days.map((day) => {
              // 공휴일이나 일찍 끝나는 날처럼 데이터가 없는 칸은 비워 둔다.
              const lesson = byDay.get(day.ymd)?.get(period);
              return (
                <LessonCell key={day.ymd}>
                  {lesson && (
                    <>
                      <Subject title={lesson.subject}>{lesson.subject}</Subject>
                      {lesson.classroom && (
                        <MovingBadge>이동 · {lesson.classroom}</MovingBadge>
                      )}
                    </>
                  )}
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
  border-collapse: collapse;
  color: ${colors.text};

  th,
  td {
    border: 1px solid ${colors.border};
  }
`;

const HeaderCell = styled.th<{ $narrow?: boolean; $today?: boolean }>`
  width: ${({ $narrow }) => ($narrow ? "64px" : "auto")};
  height: 40px;
  font-size: 13px;
  font-weight: ${({ $today }) => ($today ? 700 : 500)};
  color: ${({ $today }) => ($today ? colors.primary : colors.textSecondary)};
  background-color: ${({ $today }) => ($today ? colors.primarySoft : colors.surfaceMuted)};
`;

const PeriodCell = styled.th`
  height: 80px;
  font-size: 13px;
  font-weight: 700;
  background-color: ${colors.surfaceMuted};
`;

const LessonCell = styled.td`
  height: 80px;
  padding: 6px;
  text-align: center;
  vertical-align: middle;
`;

/** 긴 과목명은 세 줄까지 줄바꿈하고 넘치면 말줄임한다. */
const Subject = styled.div`
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-size: 14px;
  font-weight: 700;
  line-height: 19px;
  word-break: keep-all;
  overflow-wrap: anywhere;
`;

/** 이동할 교실 이름은 잘리면 안 되므로 좁은 칸에서는 줄바꿈한다. */
const MovingBadge = styled.span`
  display: inline-block;
  max-width: 100%;
  margin-top: 4px;
  padding: 2px 8px;
  font-size: 12px;
  line-height: 16px;
  color: #92400e;
  word-break: keep-all;
  overflow-wrap: anywhere;
  background-color: #fef3c7;
  border-radius: 10px;
  box-sizing: border-box;
`;
