import styled from "@emotion/styled";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useRef, useState } from "react";
import { deleteTimetable, examTypeLabel, getMetadata, getTimetable, periods, saveTimetable } from "../../../entities/exam-timetable";
import { SubjectSearch, type Subject } from "../../../entities/subject";
import Card from "../../../shared/Card";
import { FormButton } from "../../../shared/FormControls";
import PageHeading from "../../../shared/PageHeading";
import { readAdminSession } from "../../../shared/model/adminSession";
import { colors } from "../../../shared/styles/colors";

type DraftCell = { date: string; period: number; subject: Subject | null | undefined };

export default function ExamTimetablePage() {
  const [now] = useState(() => new Date());
  const year = now.getFullYear() - Number(now.getMonth() < 2);
  const session = readAdminSession();
  const atpt = session?.atptCode ?? "";
  const school = session?.schoolCode ?? "";
  const [selectedGrade, setGrade] = useState(0);
  const [selectedExam, setExam] = useState("");
  const [classNumber, setClass] = useState(0);
  const [draft, setDraft] = useState<DraftCell[] | null>(null);
  const [feedback, setFeedback] = useState("");
  const [saving, setSaving] = useState(false);
  const submitting = useRef(false);
  const client = useQueryClient();
  const metadata = useQuery({
    queryKey: ["exam-metadata", atpt, school, year],
    queryFn: ({ signal }) => getMetadata(atpt, school, year, signal),
    enabled: Boolean(atpt && school),
    refetchOnWindowFocus: !draft,
  });
  const grades = Object.keys(metadata.data?.classes ?? {}).map(Number);
  const grade = grades.includes(selectedGrade) ? selectedGrade : grades[0];
  const numbers = metadata.data?.classes[grade] ?? [];
  const days = metadata.data?.days.filter(day => day.grades.includes(grade)) ?? [];
  const examKey = (day: typeof days[number]) => day.semester + "-" + day.type;
  const exams = [...new Map(days.map(day => [examKey(day), day])).values()].sort((a, b) => a.date.localeCompare(b.date));
  const exam = exams.find(day => examKey(day) === selectedExam) ?? exams[0];
  const scheduledDates = days.filter(day => exam && examKey(day) === examKey(exam)).map(day => day.date);
  const filter = { schoolYear: year, grade, semester: exam?.semester, type: exam?.type };
  const query = useQuery({
    queryKey: ["exam-timetable", school, filter, classNumber],
    queryFn: ({ signal }) => getTimetable(filter, classNumber || undefined, signal),
    enabled: Boolean(exam && grade),
    refetchOnWindowFocus: !draft,
  });
  const dates = [...new Set([...scheduledDates, ...(query.data ?? []).map(entry => entry.date)])].sort();
  const targets = classNumber ? [classNumber] : numbers;
  function subjects(date: string, period: number) {
    return targets.map(number => {
      const entry = query.data?.find(row => row.date === date && row.period === period && row.classNumber === number);
      return entry?.subjectId == null ? null : { subjectId: entry.subjectId, name: entry.subjectName };
    });
  }
  function startEditing() {
    setFeedback("");
    setDraft(dates.flatMap(date => periods.map(period => {
      const values = subjects(date, period);
      const shared = values.every(value => value?.subjectId === values[0]?.subjectId);
      return { date, period, subject: shared ? values[0] : undefined };
    })));
  }
  function changeSubject(cell: DraftCell, subject: Subject | null) {
    setDraft(current => current?.map(item => item === cell ? { ...item, subject } : item) ?? null);
  }
  async function save() {
    if (!draft || submitting.current || draft.some(cell => cell.subject === undefined)) return;
    submitting.current = true;
    setSaving(true);
    try {
      await saveTimetable(filter, targets, draft.map(({ date, period, subject }) => ({
        date, period, subjectId: subject?.subjectId ?? null,
      })));
      await client.invalidateQueries({ queryKey: ["exam-timetable", school] });
      setDraft(null);
      setFeedback("시험 시간표를 저장했습니다.");
    } catch {
      setFeedback("시험 시간표를 저장하지 못했습니다. 다시 시도해 주세요.");
    } finally {
      submitting.current = false;
      setSaving(false);
    }
  }

  async function remove() {
    const target = classNumber ? `${grade}학년 ${classNumber}반` : `${grade}학년 전체 반`;
    if (submitting.current || !window.confirm(`${target}의 시험 시간표를 삭제할까요?`)) return;
    submitting.current = true;
    setSaving(true);
    try {
      await deleteTimetable(filter, classNumber || undefined);
      await client.invalidateQueries({ queryKey: ["exam-timetable", school] });
      setFeedback("시험 시간표를 삭제했습니다.");
    } catch {
      setFeedback("시험 시간표를 삭제하지 못했습니다. 다시 시도해 주세요.");
    } finally {
      submitting.current = false;
      setSaving(false);
    }
  }

  const issue = !atpt || !school ? "학교 정보를 확인하려면 다시 로그인해 주세요."
    : metadata.isError ? metadata.error.message
    : metadata.isPending ? "학년·반과 시험 일정을 불러오는 중입니다."
    : !grade ? "학급 정보가 없습니다."
    : !exam ? "이 학년의 중간고사·기말고사 일정이 없습니다."
    : query.isError ? "시험 시간표를 불러오지 못했습니다."
    : query.isPending ? "시험 시간표를 불러오는 중입니다." : "";
  return <>
    <Intro title="시험 시간표" description="시험별·학년별·반별 시간표를 확인하고 관리하세요." />
    <Panel aria-labelledby="exam-heading">
      <h2 id="exam-heading">{draft ? "시험 시간표 수정" : "학급별 시험 시간표"}</h2>
      <form onSubmit={event => { event.preventDefault(); void save(); }}>
        <Toolbar>
          <Select aria-label="시험" value={exam ? examKey(exam) : ""} disabled={!!draft} onChange={e => { setExam(e.target.value); setFeedback(""); }}>
            {exams.map(day => <option key={examKey(day)} value={examKey(day)}>{year}학년도 {day.semester}학기 {examTypeLabel[day.type]}</option>)}
          </Select>
          <Select aria-label="학년" value={grade ?? ""} disabled={!!draft} onChange={e => { setGrade(Number(e.target.value)); setClass(0); setFeedback(""); }}>
            {grades.map(value => <option key={value} value={value}>{value}학년</option>)}
          </Select>
          <Select aria-label="반" value={classNumber} disabled={!!draft} onChange={e => { setClass(Number(e.target.value)); setFeedback(""); }}>
            <option value={0}>전체</option>
            {numbers.map(value => <option key={value} value={value}>{value}반</option>)}
          </Select>
          {/* key가 없으면 '시간표 수정' 버튼이 '저장' 버튼으로 재사용돼 클릭 한 번에 저장까지 실행된다. */}
          <Actions>{draft ? <>
            <Action key="cancel" type="button" variant="plain" disabled={saving} onClick={() => { setDraft(null); setFeedback(""); }}>취소</Action>
            <Action key="save" type="submit" disabled={saving || draft.some(cell => cell.subject === undefined)}>{saving ? "저장 중" : "저장"}</Action>
          </> : <>
            {!!query.data?.length && <Action key="delete" type="button" variant="plain" disabled={!!issue || saving} onClick={() => void remove()}>삭제</Action>}
            <Action key="edit" type="button" disabled={!!issue || saving} onClick={startEditing}>시간표 수정</Action>
          </>}</Actions>
        </Toolbar>
        {!issue && <TableScroll role="region" aria-label="날짜·교시별 시험 시간표" tabIndex={0}>
          <Table><thead><tr><th scope="col">교시</th>{dates.map(date => <th scope="col" key={date}>{date}</th>)}</tr></thead>
            <tbody>{periods.map(period => <tr key={period}><th scope="row">{period}교시</th>{dates.map(date => {
              const values = subjects(date, period);
              const cell = draft?.find(item => item.date === date && item.period === period);
              const id = "subject-" + date + "-" + period;
              return <td key={date}>{cell ? <fieldset disabled={saving}>
                <label htmlFor={id}>{cell.subject === undefined ? "반별 과목 다름" : cell.subject === null ? "자습" : "과목"}</label>
                <SubjectSearch id={id} value={cell.subject ?? null} onChange={subject => changeSubject(cell, subject)} />
                {cell.subject === undefined && <button type="button" onClick={() => changeSubject(cell, null)}>자습으로 통일</button>}
              </fieldset> : values.every(value => value?.subjectId === values[0]?.subjectId)
                ? <Subject $muted={!values[0]}>{values[0]?.name ?? "자습"}</Subject>
                : <ClassSubjects>{targets.map((number, i) => <li key={number}>{number}반 {values[i]?.name ?? "자습"}</li>)}</ClassSubjects>}</td>;
            })}</tr>)}</tbody>
          </Table>
        </TableScroll>}
        <Note role="status">{issue || feedback || (draft && !classNumber ? "저장하면 이 학년의 모든 반에 같은 시간표가 적용됩니다. 반별로 다른 칸은 과목 또는 자습을 선택해 주세요." : "")}</Note>
      </form>
    </Panel>
  </>;
}

const Intro = styled(PageHeading)`
  margin-bottom: 28px;
`;

const Panel = styled(Card)`
  padding: clamp(16px, 2vw, 28px);
  h2 { font-size: 20px; line-height: 1.4; }
  > p { margin-top: 8px; color: ${colors.textMuted}; font-size: 14px; line-height: 1.5; }
`;

const Toolbar = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(76px, 14%) minmax(76px, 14%) minmax(160px, 21%);
  gap: 12px;
  margin: 20px 0 clamp(24px, 3.3vw, 48px);

  @media (max-width: 850px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    > :first-child, > :last-child { grid-column: 1 / -1; }
  }
`;

const Select = styled.select`
  width: 100%;
  min-width: 0;
  min-height: 46px;
  padding: 0 12px;
  border: 1px solid #D6E0F2;
  border-radius: 8px;
  background: ${colors.surface};
  color: ${colors.text};
  font: inherit;
  font-size: 14px;
  &:focus-visible { outline: 2px solid ${colors.primary}; outline-offset: 2px; }
  &:disabled { color: ${colors.text}; opacity: 1; }
`;

const Actions = styled.div`
  display: flex;
  gap: 12px;
  > button { flex: auto; }
`;

const Action = styled(FormButton)`
  height: 46px;
  padding-inline: 10px;
  white-space: nowrap;
  &:focus-visible { outline: 2px solid ${colors.primary}; outline-offset: 2px; }
`;

const TableScroll = styled.div`
  overflow-x: auto;
  &:focus-visible { outline: 2px solid ${colors.primary}; outline-offset: 2px; }
`;

const Table = styled.table`
  width: 100%;
  min-width: 440px;
  table-layout: fixed;
  border-collapse: collapse;
  text-align: center;
  font-size: 16px;
  th, td { border: 1px solid ${colors.border}; padding: 12px 14px; }
  th:first-child { width: 13%; }
  thead th { height: 56px; background: #F2F5FA; color: ${colors.textMuted}; font-size: 14px; }
  tbody th { background: #F7F9FC; }
  tbody td, tbody th { height: clamp(72px, 7vw, 100px); }
  td { overflow-wrap: anywhere; }
  fieldset { min-width: 0; padding: 0; border: 0; }
`;

const Subject = styled.span<{ $muted: boolean }>`
  color: ${({ $muted }) => $muted ? colors.textMuted : colors.text};
  font-weight: 600;
`;

const ClassSubjects = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 14px;
  line-height: 1.5;
`;

const Note = styled.p`
  margin: clamp(24px, 3vw, 36px) 0 8px;
  color: ${colors.textMuted};
  font-size: 13px;
  line-height: 1.5;
`;
