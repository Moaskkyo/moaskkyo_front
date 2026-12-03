import { useState } from "react";
import styled from "@emotion/styled";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import PageHeading from "../../../shared/PageHeading";
import { academicScheduleQueryKey, getAcademicSchedules, type AcademicSchedule } from "../../../entities/schedule";
import { ScheduleFormModal } from "../../../features/edit-schedule";
import { CalendarMonth } from "../../../widgets/calendar-month";
import { dateKey, monthDays } from "../../../shared/lib/calendar";
import { colors } from "../../../shared/styles/colors";
import { useStatusToast } from "../../../shared/useStatusToast";

export default function CalendarPage() {
  const [month, setMonth] = useState(() => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });
  const [selection, setSelection] = useState<{ date: Date; schedule?: AcademicSchedule } | null>(null);
  const { toast, setStatusMessage } = useStatusToast();
  const client = useQueryClient();
  // 달력에 보이는 첫 칸부터 마지막 칸까지(최대 6주) 조회한다.
  const days = monthDays(month);
  const startDate = dateKey(days[0]);
  const endDate = dateKey(days[days.length - 1]);
  const schedules = useQuery({
    queryKey: [...academicScheduleQueryKey, startDate, endDate],
    queryFn: ({ signal }) => getAcademicSchedules(startDate, endDate, signal),
    retry: false,
  });
  function moveMonth(offset: number) { setMonth((current) => new Date(current.getFullYear(), current.getMonth() + offset, 1)); }
  return <div>
    <Introduction title="학사일정 관리" description="캘린더에서 학교 일정을 확인하고 날짜를 클릭해 추가하세요." />
    <Panel aria-label="학사일정 달력" aria-busy={schedules.isLoading}>
      <Toolbar>
        <h2 aria-live="polite">{month.getFullYear()}년 {month.getMonth() + 1}월</h2>
        <Arrow type="button" aria-label="이전 달" onClick={() => moveMonth(-1)}>‹</Arrow>
        <Arrow type="button" aria-label="다음 달" onClick={() => moveMonth(1)}>›</Arrow>
        <Today type="button" onClick={() => { const now = new Date(); setMonth(new Date(now.getFullYear(), now.getMonth(), 1)); }}>오늘</Today>
      </Toolbar>
      <Hint>날짜 칸을 클릭해 일정을 추가하고, 등록된 일정을 눌러 내용을 확인하세요.</Hint>
      {schedules.isError && <ErrorText role="alert">학사일정을 불러오지 못했어요. <button type="button" onClick={() => void schedules.refetch()}>다시 시도</button></ErrorText>}
      <CalendarMonth month={month} schedules={schedules.data ?? []} onSelectDate={(date) => setSelection({ date })} onSelectSchedule={(date, schedule) => setSelection({ date, schedule })} />
    </Panel>
    {toast}
    {selection && <ScheduleFormModal date={selection.date} schedule={selection.schedule} onClose={() => setSelection(null)}
      onSaved={(message) => {
        setStatusMessage(message);
        setSelection(null);
        void client.invalidateQueries({ queryKey: academicScheduleQueryKey });
      }} />}
  </div>;
}
const Introduction = styled(PageHeading)`
  margin-bottom: 30px;
`;
const Panel = styled.section`width: 100%; padding: 23px 27px 52px; border: 1px solid ${colors.border}; border-radius: 12px; background: white;`;
const Toolbar = styled.div`
  display: flex; align-items: center; gap: 4px; flex-wrap: wrap;
  h2 { margin-right: 40px; font-size: 26px; line-height: 40px; }
`;
const Arrow = styled.button`width: 40px; height: 40px; border: 0; background: transparent; color: #7F8DA7; font-size: 28px; cursor: pointer;`;
const Today = styled.button`height: 40px; min-width: 76px; margin-left: 16px; border: 0; border-radius: 8px; background: ${colors.background}; font-size: 14px; cursor: pointer;`;
const Hint = styled.p`margin: 21px 0 24px; font-size: 14px; line-height: 22px; color: #7F8DA7;`;
const ErrorText = styled.p`margin: -8px 0 16px; color: #C9182E; font-size: 14px; button { margin-left: 8px; }`;
