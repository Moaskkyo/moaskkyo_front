import styled from "@emotion/styled";
import { useQueries, useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { assessmentQueryKey, defaultClassesByGrade, getAssessments } from "../../../entities/assessment";
import { examTypeLabel, getTimetable } from "../../../entities/exam-timetable";
import { getHomeTime, homeTimeQueryKey } from "../../../entities/home-time";
import { academicScheduleQueryKey, getAcademicSchedules } from "../../../entities/schedule";
import { getSupervisors, supervisorQueryKey } from "../../../entities/supervisor";
import { useTeachers } from "../../../entities/teacher";
import PageHeading from "../../../shared/PageHeading";
import Card from "../../../shared/Card";
import ActionLink from "../../../shared/ActionLink";
import SummaryCard from "../../../shared/SummaryCard";
import { readAdminSession } from "../../../shared/model/adminSession";
import { colors } from "../../../shared/styles/colors";
import { dashboardDates, examCountdown, nextExam, scheduleDateLabel, todayAtSchool, upcomingSchedules } from "./dashboardSchedule";

const loading = "불러오는 중…";
const loadError = "불러오지 못했어요";
const examGrades = Object.keys(defaultClassesByGrade).map(Number);
const examDateFormat = new Intl.DateTimeFormat("ko-KR", { month: "long", day: "numeric", timeZone: "UTC" });

export default function AdminMainPage() {
  const [today, setToday] = useState(todayAtSchool);
  useEffect(() => {
    const updateDate = () => setToday(todayAtSchool());
    const timer = window.setInterval(updateDate, 60_000);
    window.addEventListener("focus", updateDate);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", updateDate);
    };
  }, []);

  const { weekStart, weekEnd, rangeEnd } = dashboardDates(today);
  const session = readAdminSession();
  const academics = useQuery({
    queryKey: [...academicScheduleQueryKey, weekStart, rangeEnd],
    queryFn: ({ signal }) => getAcademicSchedules(weekStart, rangeEnd, signal),
    retry: false,
  });
  const assessments = useQuery({
    queryKey: assessmentQueryKey,
    queryFn: ({ signal }) => getAssessments(signal),
    retry: false,
  });
  const teachers = useTeachers(session?.accessToken ?? null);
  const homeTime = useQuery({
    queryKey: [...homeTimeQueryKey, today],
    queryFn: ({ signal }) => getHomeTime(today, signal),
    retry: false,
  });
  const supervisors = useQuery({
    queryKey: [...supervisorQueryKey, today],
    queryFn: ({ signal }) => getSupervisors(today, signal),
    retry: false,
  });

  const exam = nextExam(academics.data ?? [], today);
  const timetables = useQueries({
    queries: exam ? examGrades.map((grade) => {
      const filter = { schoolYear: exam.schoolYear, semester: exam.semester, type: exam.type, grade };
      return {
        queryKey: ["exam-timetable", session?.schoolCode ?? "", filter, 0],
        queryFn: ({ signal }: { signal: AbortSignal }) => getTimetable(filter, undefined, signal),
        retry: false,
      };
    }) : [],
  });
  const hasTimetable = exam && timetables.some(({ data }) => data?.some(({ date, subjectId }) =>
    subjectId != null && exam.dates.some(({ startDate, endDate }) => startDate <= date && date <= endDate),
  ));
  const timetableStatus = hasTimetable ? "시간표 등록됨"
    : timetables.some(({ isPending }) => isPending) ? "시간표 확인 중"
    : timetables.some(({ isError }) => isError) ? "시간표 확인 실패"
    : "등록된 시간표 없음";

  const weeklyCount = academics.data?.filter(({ startDate, endDate }) => startDate <= weekEnd && endDate >= weekStart).length;
  const pendingCount = assessments.data?.filter(({ endDate }) => endDate >= today).length;
  const schedules = upcomingSchedules(academics.data ?? [], assessments.data ?? [], today, rangeEnd);
  const scheduleFailures = [
    academics.isError && !academics.data && "학사일정",
    assessments.isError && !assessments.data && "수행평가",
  ].filter(Boolean);
  const schedulesPending = academics.isPending || assessments.isPending;

  return (
    <Dashboard>
      <PageHeading title="학교 운영을 한눈에" description="오늘의 학교 일정과 주요 관리 현황을 확인하세요." />
      <Summaries>
        <SummaryCard title="학사일정" value={weeklyCount === undefined ? academics.isError ? loadError : loading : `이번 주 일정 ${weeklyCount}건`} description="학사일정 관리" to="/calendar" />
        <SummaryCard title="수행평가" value={pendingCount === undefined ? assessments.isError ? loadError : loading : `마감 예정 ${pendingCount}건`} description="수행평가 관리" to="/assessments" />
        <SummaryCard title="시험 시간표"
          value={exam ? `${examTypeLabel[exam.type]} ${examCountdown(exam.startDate, today)}`
            : academics.isPending ? loading : academics.isError ? loadError : "조회 기간 내 시험 없음"}
          description={exam ? `${examDateFormat.format(new Date(exam.startDate))} 시작 · ${timetableStatus}` : "시험 시간표 관리"}
          to="/exam-timetable" />
        <SummaryCard title="선생님 정보" value={teachers.data ? `등록 선생님 ${teachers.data.length}명` : teachers.isError ? loadError : loading} description="선생님 정보 관리" to="/teachers" />
      </Summaries>
      <Middle>
        <Panel aria-labelledby="schedule-title">
          <PanelHeader><div><h2 id="schedule-title">다가오는 학교 일정</h2><p>학교 일정과 수행평가를 함께 확인하세요.</p></div><ActionLink variant="text" to="/calendar">학사일정 관리</ActionLink></PanelHeader>
          <Table>
            <colgroup><col style={{ width: "20%" }} /><col /><col style={{ width: "24%" }} /></colgroup>
            <thead><tr><th scope="col">일자</th><th scope="col">일정</th><th scope="col">유형</th></tr></thead>
            <tbody>
              {schedules.map(({ key, date, title, category }) => (
                <tr key={key}><MutedCell>{scheduleDateLabel(date)}</MutedCell><td>{title}</td><CategoryCell>{category}</CategoryCell></tr>
              ))}
              {schedulesPending && <tr><MutedCell colSpan={3}>{loading}</MutedCell></tr>}
              {scheduleFailures.length > 0 && <tr><MutedCell colSpan={3}>{scheduleFailures.join("·")} 조회에 실패했어요.</MutedCell></tr>}
              {!schedules.length && !schedulesPending && !scheduleFailures.length && <tr><MutedCell colSpan={3}>다가오는 일정이 없어요.</MutedCell></tr>}
            </tbody>
          </Table>
        </Panel>
        <Departure aria-labelledby="departure-title">
          <h2 id="departure-title">하교 시간 관리</h2>
          <DepartureDescription role="status">{homeTime.data
            ? `오늘 하교 시간 ${homeTime.data.dismissalTime.slice(0, 5)}`
            : homeTime.isPending ? loading : homeTime.isError ? loadError : "오늘 등록된 하교 시간이 없어요."}</DepartureDescription>
          <DepartureButton to="/school-hours">하교 시간 설정</DepartureButton>
        </Departure>
      </Middle>
      <Panel aria-labelledby="supervisor-title">
        <PanelHeader><div><h2 id="supervisor-title">자습감독 선생님</h2><p>층별 자습감독 배정 현황을 확인하세요.</p></div><ActionLink to="/study-supervision">자습감독 수정</ActionLink></PanelHeader>
        <Table $compact>
          <colgroup><col style={{ width: "24%" }} /><col /><col style={{ width: "24%" }} /></colgroup>
          <thead><tr><th scope="col">담당 층</th><th scope="col">감독 선생님</th><th scope="col">배정 상태</th></tr></thead>
          <tbody>
            {supervisors.data?.map(({ floor, teacherId, teacherName }) => (
              <tr key={floor}><td>{floor}층</td><MutedCell>{teacherName ?? "미배정"}</MutedCell><MutedCell>{teacherId == null ? "배정 필요" : "배정 완료"}</MutedCell></tr>
            ))}
            {!supervisors.data?.length && (
              <tr><MutedCell colSpan={3}>{supervisors.isPending ? loading : supervisors.isError ? loadError : "오늘 배정 현황이 없어요."}</MutedCell></tr>
            )}
          </tbody>
        </Table>
      </Panel>
    </Dashboard>
  );
}

const Dashboard = styled.div`display: grid; gap: 20px; @media (max-height: 760px) { gap: 16px; }`;
const Summaries = styled.div`
  display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px;
  @media (max-width: 850px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
`;
const Middle = styled.div`
  display: grid; grid-template-columns: minmax(0, 1.76fr) minmax(0, 1fr); gap: 20px;
  @media (max-width: 700px) { grid-template-columns: minmax(0, 1fr); }
`;
const Panel = styled(Card)`padding: 20px; @media (max-height: 760px) { padding: 16px 20px 10px; }`;
const PanelHeader = styled.div`
  display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 16px;
  flex-wrap: wrap;
  h2 { font-size: 20px; line-height: 1.5; }
  p { font-size: 14px; color: ${colors.textMuted}; margin-top: 6px; line-height: 1.5; }
  @media (max-height: 760px) { margin-bottom: 12px; }
  @media (max-width: 600px) { flex-wrap: wrap; }
`;
const Table = styled.table<{ $compact?: boolean }>`
  width: 100%; border-collapse: collapse; table-layout: fixed; text-align: left;
  font-size: 16px; line-height: 1.5;
  th { font-size: 14px; color: ${colors.textMuted}; font-weight: 400; }
  th, td { padding: ${({ $compact }) => $compact ? "12px 14px" : "16px 14px"}; overflow-wrap: anywhere; }
  ${({ $compact }) => !$compact && `thead { background: ${colors.background}; } th { padding-top: 9px; padding-bottom: 9px; } th:first-of-type { border-radius: 5px 0 0 5px; } th:last-of-type { border-radius: 0 5px 5px 0; }`}
  @media (max-height: 760px) { td { padding-top: ${({ $compact }) => $compact ? "8px" : "10px"}; padding-bottom: ${({ $compact }) => $compact ? "8px" : "10px"}; } }
`;
const MutedCell = styled.td`color: ${colors.textMuted};`;
const CategoryCell = styled.td`color: ${colors.primary}; font-size: 14px;`;
const Departure = styled.section`
  border-radius: 11px; padding: 20px; background: ${colors.primarySoft}; display: flex; flex-direction: column;
  h2 { font-size: 20px; margin-top: 12px; }
  @media (max-height: 760px) { padding: 18px 20px; }
  @media (max-width: 700px) { min-height: 230px; }
`;
const DepartureDescription = styled.p`font-size: 14px; color: ${colors.textMuted}; margin: 8px 0 24px;`;
const DepartureButton = styled(ActionLink)`margin-top: auto; width: 100%; text-align: left; padding: 6px 10px;`;


