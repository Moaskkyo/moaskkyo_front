import styled from "@emotion/styled";
import { useCallback, useMemo, useState } from "react";
import { useAcademicSchedules, type Schedule } from "@/entities/schedule";
import {
  CalendarMonthNavigator,
  useCalendarMonth,
} from "@/features/navigate-calendar-month";
import {
  formatMonthTitle,
  getMonthGridRange,
  isSameMonth,
  startOfDay,
} from "@/shared/lib/date";
import { colors } from "@/shared/styles/colors";
import { CalendarMonth } from "@/widgets/calendar-month";
import { ScheduleDayDetail } from "@/widgets/schedule-day-detail";
import { ScheduleDetailModal } from "@/widgets/schedule-detail-modal";

const EMPTY_SCHEDULES: Schedule[] = [];

export default function CalendarPage() {
  const [today] = useState(() => startOfDay(new Date()));
  const { viewMonth, goToPreviousMonth, goToNextMonth, goToMonthOf } =
    useCalendarMonth(today);
  const [selectedDate, setSelectedDate] = useState<Date>(today);
  const [activeScheduleId, setActiveScheduleId] = useState<string | null>(null);

  // 캘린더 화면 범위(이전·다음 달 칸 포함, 최대 42일)의 NEIS 학사일정을 조회한다.
  const range = useMemo(() => getMonthGridRange(viewMonth), [viewMonth]);
  const academicQuery = useAcademicSchedules(range);
  const schedules = academicQuery.data ?? EMPTY_SCHEDULES;
  // 처음 받는 중이거나, 달을 옮겨 이전 달 일정을 임시로 보여주는 중이면 로딩으로 본다.
  const isScheduleLoading =
    academicQuery.isPending || academicQuery.isPlaceholderData;

  const activeSchedule = useMemo(
    () =>
      schedules.find((schedule) => schedule.id === activeScheduleId) ?? null,
    [schedules, activeScheduleId],
  );

  const openScheduleDetail = useCallback((schedule: Schedule) => {
    setActiveScheduleId(schedule.id);
  }, []);

  const closeScheduleDetail = useCallback(() => {
    setActiveScheduleId(null);
  }, []);

  const goToToday = useCallback(() => {
    goToMonthOf(today);
    setSelectedDate(today);
  }, [goToMonthOf, today]);

  return (
    <Page>
      <Header>
        <HeaderLeft>
          <MonthTitle>{formatMonthTitle(viewMonth)}</MonthTitle>
          <CalendarMonthNavigator
            isTodayMonth={isSameMonth(viewMonth, today)}
            onPrevious={goToPreviousMonth}
            onNext={goToNextMonth}
            onToday={goToToday}
          />
        </HeaderLeft>
      </Header>
      {academicQuery.isError && (
        <ErrorMessage role="alert">
          일정을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.
        </ErrorMessage>
      )}
      <Body>
        <CalendarArea aria-busy={isScheduleLoading}>
          <CalendarMonth
            monthDate={viewMonth}
            today={today}
            selectedDate={selectedDate}
            schedules={schedules}
            onSelectDate={setSelectedDate}
            onSelectSchedule={openScheduleDetail}
          />
          {isScheduleLoading && (
            <LoadingOverlay>
              <LoadingMessage role="status">
                일정을 불러오는 중입니다...
              </LoadingMessage>
            </LoadingOverlay>
          )}
        </CalendarArea>
        <ScheduleDayDetail
          date={selectedDate}
          schedules={schedules}
          onSelectSchedule={openScheduleDetail}
        />
      </Body>
      {activeSchedule && (
        <ScheduleDetailModal
          schedule={activeSchedule}
          onClose={closeScheduleDetail}
        />
      )}
    </Page>
  );
}

/** 공통 Layout의 Main 안에서 본문(Body)이 남은 높이를 채우도록 세로 flex로 감싼다. */
const Page = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100%;
`;

const Header = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
`;

const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const MonthTitle = styled.h1`
  margin: 0;
  color: ${colors.text};
  font-size: 26px;
  font-weight: 700;
  line-height: 36px;
`;

const ErrorMessage = styled.p`
  margin: -8px 0 16px;
  color: ${colors.danger};
  font-size: 14px;
  font-weight: 600;
`;

const Body = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 344px;
  gap: 24px;
  flex: 1;
`;

/** 달력 위에 로딩 표시를 겹치기 위한 영역. grid라 안의 달력이 전처럼 높이를 채운다. */
const CalendarArea = styled.div`
  position: relative;
  display: grid;
  min-width: 0;
`;

const LoadingOverlay = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${colors.loadingOverlay};
  border-radius: 16px;
`;

const LoadingMessage = styled.p`
  margin: 0;
  padding: 10px 16px;
  background-color: ${colors.surface};
  border: 1px solid ${colors.border};
  border-radius: 999px;
  color: ${colors.textSecondary};
  font-size: 14px;
  font-weight: 600;
`;
