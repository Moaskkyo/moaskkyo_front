import { useEffect, useRef, useState, type FormEvent } from "react";
import styled from "@emotion/styled";
import { useMutation } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { deleteAssessment, saveAssessment, type Assessment } from "../../../entities/assessment";
import { SubjectSearch, type Subject } from "../../../entities/subject";
import { FormButton, TextInput } from "../../../shared/FormControls";
import { colors } from "../../../shared/styles/colors";
import AssessmentDatePicker from "./AssessmentDatePicker";

interface Props {
  assessment?: Assessment;
  classesByGrade: Record<number, number[]>;
  onClose: () => void;
  onSaved: (message: string) => void;
}

interface ApiError {
  message?: string;
  errors?: { message: string }[];
}

interface Draft {
  title: string;
  subject: Subject | null;
  dueDate: string;
  grade: string;
  classNumber: string;
  description: string;
}

// 대상 반이 한 반이면 그 반, 아니면 "전체 반"으로 보여준다.
function toDraft(assessment?: Assessment): Draft {
  if (!assessment) return { title: "", subject: null, dueDate: "", grade: "", classNumber: "", description: "" };
  return {
    title: assessment.title,
    subject: { subjectId: assessment.subjectId, name: assessment.subjectName },
    dueDate: assessment.endDate,
    grade: String(assessment.grade),
    classNumber: assessment.classNumbers.length === 1 ? String(assessment.classNumbers[0]) : "",
    description: assessment.content ?? "",
  };
}

export default function AssessmentFormModal({ assessment, classesByGrade, onClose, onSaved }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState(() => toDraft(assessment));
  const [error, setError] = useState("");
  const action = assessment ? "수정" : "등록";
  const grades = Object.keys(classesByGrade).map(Number);
  const classes = classesByGrade[Number(draft.grade)] ?? [];
  const mutation = useMutation({
    mutationFn: async (kind: "save" | "delete") => {
      if (kind === "delete") {
        if (assessment) await deleteAssessment(assessment.assessmentId);
        return;
      }
      if (!draft.subject) return;
      // 화면에는 마감일만 있어 시작일 · 종료일을 같은 날로 보낸다. 기존 시작일이 마감일보다 앞이면 유지한다.
      const startDate = assessment && assessment.startDate <= draft.dueDate ? assessment.startDate : draft.dueDate;
      await saveAssessment({
        subjectId: draft.subject.subjectId,
        title: draft.title.trim(),
        grade: Number(draft.grade),
        classNumbers: draft.classNumber ? [Number(draft.classNumber)] : classes,
        startDate,
        endDate: draft.dueDate,
        content: draft.description.trim() || null,
      }, assessment?.assessmentId);
    },
    onSuccess: (_, kind) => onSaved(`${draft.title.trim() || assessment?.title} 수행평가가 ${kind === "delete" ? "삭제" : action}되었습니다.`),
    onError: (failure) => {
      const data = isAxiosError<ApiError>(failure) ? failure.response?.data : undefined;
      setError(data?.errors?.[0]?.message || data?.message || `수행평가를 ${action}하지 못했습니다. 잠시 후 다시 시도해 주세요.`);
    },
  });

  useEffect(() => {
    const element = dialog.current;
    const previous = document.activeElement;
    element?.showModal();
    return () => {
      element?.close();
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, []);

  function update<K extends keyof Draft>(field: K, value: Draft[K]) {
    setDraft((current) => ({ ...current, [field]: value }));
    setError("");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const missing = !draft.title.trim() ? ["assessment-title", "수행평가명을 입력해 주세요."]
      : !draft.subject ? ["assessment-subject", "과목을 선택해 주세요."]
      : !draft.dueDate ? ["assessment-date", "마감일을 선택해 주세요."]
      : !classes.length ? ["assessment-grade", "학년을 선택해 주세요."] : null;
    if (missing) {
      setError(missing[1]);
      document.getElementById(missing[0])?.focus();
      return;
    }
    mutation.mutate("save");
  }

  function remove() {
    if (!assessment || !window.confirm(`${assessment.title} 수행평가를 삭제할까요?`)) return;
    setError("");
    mutation.mutate("delete");
  }

  return (
    <Dialog ref={dialog} aria-labelledby="assessment-modal-title" aria-describedby="assessment-modal-description" onCancel={onClose}>
      <form onSubmit={submit}>
        <h2 id="assessment-modal-title">수행평가 {action}</h2>
        <Description id="assessment-modal-description">대상 학급과 마감일을 설정하고 평가 내용을 입력해 주세요.</Description>
        <Fields>
          <label className="wide">수행평가명
            <TextInput id="assessment-title" required maxLength={255} value={draft.title} onChange={(event) => update("title", event.target.value)} placeholder="수행평가명을 입력해 주세요" />
          </label>
          <div className="field">
            <label htmlFor="assessment-subject">과목</label>
            <SubjectSearch id="assessment-subject" value={draft.subject} onChange={(subject) => update("subject", subject)} />
          </div>
          <div className="field">
            <label htmlFor="assessment-date">마감일</label>
            <AssessmentDatePicker value={draft.dueDate} onChange={(date) => update("dueDate", date)} />
          </div>
          <label>학년
            <select id="assessment-grade" required value={draft.grade} onChange={(event) => { update("grade", event.target.value); update("classNumber", ""); }}>
              <option value="" disabled>학년 선택</option>
              {grades.map((grade) => <option key={grade} value={grade}>{grade}학년</option>)}
            </select>
          </label>
          <label>반
            <select data-placeholder={draft.classNumber === ""} value={draft.classNumber} onChange={(event) => update("classNumber", event.target.value)}>
              <option value="">전체 반</option>
              {classes.map((number) => <option key={number} value={number}>{number}반</option>)}
            </select>
          </label>
          <label className="wide">평가 내용
            <textarea maxLength={500} value={draft.description} onChange={(event) => update("description", event.target.value)} placeholder="제출 방법과 평가 내용을 입력해 주세요." />
          </label>
        </Fields>
        <Actions>
          <ErrorMessage role="alert">{error}</ErrorMessage>
          {assessment && <FormButton type="button" variant="plain" disabled={mutation.isPending} onClick={remove}>삭제</FormButton>}
          <FormButton type="button" variant="plain" onClick={onClose}>취소</FormButton>
          <FormButton type="submit" disabled={mutation.isPending}>{mutation.isPending ? "저장 중" : action}</FormButton>
        </Actions>
      </form>
    </Dialog>
  );
}

const Dialog = styled.dialog`
  width: 640px;
  max-width: calc(100vw - 32px);
  max-height: calc(100dvh - 32px);
  margin: auto;
  padding: clamp(20px, 4vw, 36px);
  border: 0;
  border-radius: 16px;
  color: ${colors.text};
  background: ${colors.surface};
  &::backdrop { background: rgba(25, 36, 59, .4); }
  h2 { font-size: 24px; line-height: 1.5; }
`;

const Description = styled.p`margin-top: 8px; color: ${colors.textMuted}; font-size: 14px;`;
const Fields = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px 24px;
  margin-top: 28px;
  .wide { grid-column: 1 / -1; }
  > label, .field { display: grid; gap: 10px; font-size: 14px; font-weight: 700; }
  input { height: 52px; }
  select, textarea {
    width: 100%;
    padding: 12px 15px;
    border: 1px solid #D6E0F2;
    border-radius: 8px;
    background: ${colors.surface};
    color: ${colors.text};
    font: inherit;
    font-weight: 400;
  }
  select { height: 52px; }
  select:invalid, select[data-placeholder="true"], textarea::placeholder, input::placeholder { color: ${colors.textMuted}; }
  input::placeholder { font-weight: 400; }
  textarea { min-height: 132px; resize: vertical; }
  select:focus-visible, textarea:focus-visible { outline: 2px solid #718DFF; }
  @media (max-width: 400px) { grid-template-columns: minmax(0, 1fr); }
`;
const Actions = styled.div`
  display: grid;
  grid-template-columns: 1fr 2.15fr;
  gap: 16px;
  margin-top: 32px;
  &:has(> button:nth-of-type(3)) { grid-template-columns: 1fr 1fr 2fr; }
`;
const ErrorMessage = styled.p`
  grid-column: 1 / -1;
  min-height: 20px;
  color: #a22438;
  font-size: 14px;
`;
