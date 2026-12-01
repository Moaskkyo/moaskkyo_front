import styled from "@emotion/styled";
import { useCallback, useMemo, useState } from "react";
import {
  hasDetailView,
  useAcademicSchedules,
  useAssessmentSchedules,
  useBirthdaySchedules,
  type AcademicSchedule,
  type Schedule,
} from "@/entities/schedule";
import { useAcademicScheduleDetails } from "@/features/edit-schedule-detail";
import {
  ScheduleCategoryToggles,
  useScheduleCategoryFilter,
} from "@/features/filter-schedule-category";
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

const NO_ACADEMIC_SCHEDULES: AcademicSchedule[] = [];

export default function CalendarPage() {
  const [today] = useState(() => startOfDay(new Date()));
  const { viewMonth, goToPreviousMonth, goToNextMonth, goToMonthOf } = useCalendarMonth(today);
  const [selectedDate, setSelectedDate] = useState<Date>(today);
  const [activeScheduleId, setActiveScheduleId] = useState<string | null>(null);

  // 명세: 하위 일정은 각각 캘린더 화면 범위(이전·다음 달 칸 포함, 최대 42일)로 조회한다.
  const range = useMemo(() => getMonthGridRange(viewMonth), [viewMonth]);
  const academicQuery = useAcademicSchedules(range);
  const assessmentQuery = useAssessmentSchedules(range);
  const birthdayQuery = useBirthdaySchedules(range);
  // 명세: on/off 설정은 서버에 저장되고, 각 조회 응답의 enabled로 현재 값을 알 수 있다.
  const {
    visibleCategories,
    loadedCategories,
    toggleCategory,
    errorMessage: settingErrorMessage,
  } = useScheduleCategoryFilter({
    ACADEMIC: academicQuery.data?.enabled,
    ASSESSMENT: assessmentQuery.data?.enabled,
    BIRTHDAY: birthdayQuery.data?.enabled,
  });
  const { academicSchedules, saveDetail, deleteDetail } = useAcademicScheduleDetails(
    academicQuery.data?.schedules ?? NO_ACADEMIC_SCHEDULES,
  );
  const assessmentSchedules = assessmentQuery.data?.schedules;
  const birthdaySchedules = birthdayQuery.data?.schedules;
  const isScheduleError =
    academicQuery.isError || assessmentQuery.isError || birthdayQuery.isError;
  // 처음 받는 중이거나, 달을 옮겨 이전 달 일정을 임시로 보여주는 중이면 로딩으로 본다.
  const isScheduleLoading = [academicQuery, assessmentQuery, birthdayQuery].some(
    (query) => query.isPending || query.isPlaceholderData,
  );

  // 서버도 off인 일정은 내려주지 않지만, 설정을 바꾸는 중에도 바로 반영되도록 화면에서도 거른다.
  const visibleSchedules = useMemo<Schedule[]>(
    () => [
      // 공휴일은 학사일정 on/off와 관계없이 항상 보여준다.
      ...(visibleCategories.ACADEMIC
        ? academicSchedules
        : academicSchedules.filter((schedule) => schedule.type === "HOLIDAY")),
      ...(visibleCategories.ASSESSMENT ? (assessmentSchedules ?? []) : []),
      ...(visibleCategories.BIRTHDAY ? (birthdaySchedules ?? []) : []),
    ],
    [visibleCategories, academicSchedules, assessmentSchedules, birthdaySchedules],
  );

  // 모달은 현재 보이는 일정 목록에서 찾는다. 토글로 숨겨지거나 상세가 바뀌면 그대로 반영된다.
  const activeSchedule = useMemo(() => {
    const found = visibleSchedules.find((schedule) => schedule.id === activeScheduleId);
    return found && hasDetailView(found) ? found : null;
  }, [visibleSchedules, activeScheduleId]);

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
        <ScheduleCategoryToggles
          visibleCategories={visibleCategories}
          loadedCategories={loadedCategories}
          errorMessage={settingErrorMessage}
          onToggle={toggleCategory}
        />
      </Header>
      {isScheduleError && (
        <ErrorMessage role="alert">일정을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.</ErrorMessage>
      )}
      <Body>
        <CalendarArea aria-busy={isScheduleLoading}>
          <CalendarMonth
            monthDate={viewMonth}
            today={today}
            selectedDate={selectedDate}
            schedules={visibleSchedules}
            onSelectDate={setSelectedDate}
            onSelectSchedule={openScheduleDetail}
          />
          {isScheduleLoading && (
            <LoadingOverlay>
              <LoadingMessage role="status">일정을 불러오는 중입니다...</LoadingMessage>
            </LoadingOverlay>
          )}
        </CalendarArea>
        <ScheduleDayDetail
          date={selectedDate}
          schedules={visibleSchedules}
          onSelectSchedule={openScheduleDetail}
        />
      </Body>
      {activeSchedule && (
        <ScheduleDetailModal
          schedule={activeSchedule}
          onClose={closeScheduleDetail}
          onSaveDetail={saveDetail}
          onDeleteDetail={deleteDetail}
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
  background-color: rgba(255, 255, 255, 0.6);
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
