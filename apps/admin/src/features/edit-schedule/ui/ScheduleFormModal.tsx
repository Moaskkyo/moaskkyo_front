import { useEffect, useRef, useState, type FormEvent } from "react";
import styled from "@emotion/styled";
import { useMutation } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import {
  createAcademicSchedule, deleteAcademicSchedule, updateAcademicSchedule, type AcademicSchedule,
} from "../../../entities/schedule";
import { dateKey, dateLabel } from "../../../shared/lib/calendar";
import { FormButton, TextInput } from "../../../shared/FormControls";
import { colors } from "../../../shared/styles/colors";

interface Props {
  date: Date;
  schedule?: AcademicSchedule;
  onClose: () => void;
  onSaved: (message: string) => void;
}

interface ApiError {
  message?: string;
  errors?: { message: string }[];
}

type Action = "save" | "delete";

export default function ScheduleFormModal({ date, schedule, onClose, onSaved }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [title, setTitle] = useState(schedule?.title ?? "");
  const [memo, setMemo] = useState(schedule?.content ?? "");
  const [message, setMessage] = useState("");
  const academicId = schedule?.academicId ?? null;
  const mutation = useMutation({
    mutationFn: async (action: Action) => {
      if (action === "delete") {
        if (academicId !== null) await deleteAcademicSchedule(academicId);
        return;
      }
      const input = { title: title.trim(), content: memo.trim() || null };
      if (academicId === null) await createAcademicSchedule(dateKey(date), input);
      else await updateAcademicSchedule(academicId, input);
    },
    onSuccess: (_, action) => {
      const name = title.trim() || schedule?.title || "일정";
      onSaved(`${name} 일정을 ${action === "delete" ? "삭제" : academicId === null ? "등록" : "수정"}했습니다.`);
    },
    onError: (error) => {
      const data = isAxiosError<ApiError>(error) ? error.response?.data : undefined;
      setMessage(data?.errors?.[0]?.message || data?.message || "일정을 저장하지 못했습니다. 잠시 후 다시 시도해 주세요.");
    },
  });
  useEffect(() => {
    const previous = document.activeElement;
    const element = dialog.current;
    element?.showModal();
    return () => { element?.close(); if (previous instanceof HTMLElement) previous.focus(); };
  }, []);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) { dialog.current?.querySelector<HTMLInputElement>("#schedule-title")?.focus(); return; }
    setMessage("");
    mutation.mutate("save");
  }
  function remove() {
    if (!window.confirm(`${schedule?.title ?? "이"} 일정을 삭제할까요?`)) return;
    setMessage("");
    mutation.mutate("delete");
  }
  return <Dialog ref={dialog} aria-labelledby="schedule-modal-title" aria-describedby="schedule-modal-description" onCancel={onClose}>
    <form onSubmit={submit}>
      <h2 id="schedule-modal-title">{schedule ? "학사일정 수정" : "학사일정 추가"}</h2>
      <Description id="schedule-modal-description">{schedule ? "등록한 학교 일정을 수정하거나 삭제하세요." : "선택한 날짜에 새로운 학교 일정을 등록하세요."}</Description>
      <Fields>
        <Field><label htmlFor="schedule-title">일정명</label><Input id="schedule-title" autoFocus required maxLength={255} value={title} onChange={(event) => setTitle(event.target.value)} placeholder="일정명을 입력해 주세요" /></Field>
        <Field><label htmlFor="schedule-date">날짜</label><Input id="schedule-date" readOnly value={dateLabel(date)} /></Field>
        <Field><label htmlFor="schedule-memo">메모 (선택)</label><Memo id="schedule-memo" maxLength={500} value={memo} onChange={(event) => setMemo(event.target.value)} placeholder="일정에 대한 안내를 입력해 주세요" /></Field>
      </Fields>
      {message && <Message role="alert">{message}</Message>}
      <Actions $editing={Boolean(schedule)}>
        {schedule && <FormButton type="button" variant="plain" disabled={mutation.isPending} onClick={remove}>삭제</FormButton>}
        <FormButton type="button" variant="plain" onClick={onClose}>취소</FormButton>
        <FormButton type="submit" disabled={mutation.isPending}>{mutation.isPending ? "저장 중" : "저장"}</FormButton>
      </Actions>
    </form>
  </Dialog>;
}
const Dialog = styled.dialog`
  width: 600px; max-width: calc(100vw - 32px); max-height: calc(100dvh - 32px);
  margin: auto; padding: 28px 36px 48px; border: 0; border-radius: 16px;
  color: ${colors.text}; background: white; overflow: auto;
  &::backdrop { background: rgba(25, 36, 59, .4); }
  h2 { font-size: 26px; line-height: 38px; }
`;
const Description = styled.p`margin-top: 8px; color: #7F8DA7; font-size: 14px; line-height: 22px;`;
const Fields = styled.div`display: grid; gap: 24px; margin-top: 28px;`;
const Field = styled.div`display: grid; gap: 12px; label { font-size: 14px; font-weight: 700; line-height: 20px; }`;
const Input = styled(TextInput)`height: 52px;`;
const Memo = styled.textarea`
  width: 100%; height: 104px; padding: 16px 15px; resize: vertical;
  border: 1px solid #D6E0F2; border-radius: 8px; color: ${colors.text}; font: inherit; font-size: 14px;
  &::placeholder { color: #8999B5; opacity: 1; }
  &:focus { outline: none; border-color: #718DFF; box-shadow: 0 0 0 1px #718DFF; background: #F8FAFF; }
`;
const Message = styled.p`margin-top: 20px; color: #C9182E; font-size: 14px; line-height: 22px;`;
const Actions = styled.div<{ $editing: boolean }>`display: grid; grid-template-columns: ${({ $editing }) => $editing ? "120px 120px 1fr" : "164px 1fr"}; gap: 16px; margin-top: 62px;
  @media(max-width: 480px) { grid-template-columns: ${({ $editing }) => $editing ? "1fr 1fr 2fr" : "1fr 2fr"}; }
`;
