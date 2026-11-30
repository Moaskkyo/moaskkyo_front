import { useEffect, useRef, useState, type FormEvent } from "react";
import styled from "@emotion/styled";
import { TeacherSearchInput, teacherBaseName, type Teacher } from "../../../entities/teacher";
import FloorSelect from "../../../shared/FloorSelect";
import SubjectSelect from "../../../shared/SubjectSelect";
import { FormButton, TextInput } from "../../../shared/FormControls";
import { colors } from "../../../shared/styles/colors";

interface TeacherFormModalProps {
  teacher?: Teacher;
  teachers: Teacher[];
  onClose: () => void;
  onSave: (teacher: Teacher) => void;
  onSelectTeacher: (teacher: Teacher) => void;
}

export default function TeacherFormModal({ teacher, teachers, onClose, onSave, onSelectTeacher }: TeacherFormModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState(teacher ? teacherBaseName(teacher) : "");
  const [floor, setFloor] = useState(teacher?.floor ?? "");
  const [office, setOffice] = useState(teacher?.office ?? "");
  const [subject, setSubject] = useState(teacher?.subject ?? "");
  const [namesakeConfirmed, setNamesakeConfirmed] = useState(false);
  const [message, setMessage] = useState("");
  const matches = name.trim() ? teachers.filter((item) => item.id !== teacher?.id &&
    (teacherBaseName(item).includes(name.trim()) || item.name.includes(name.trim()))) : [];
  const sameName = matches.some((item) => teacherBaseName(item) === name.trim());
  const needsDecision = sameName && (!teacher || teacherBaseName(teacher) !== name.trim());
  const action = teacher ? "수정" : "등록";

  useEffect(() => {
    const previousFocus = document.activeElement;
    const modal = dialog.current;
    modal?.showModal();
    return () => { modal?.close(); if (previousFocus instanceof HTMLElement) previousFocus.focus(); };
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim()) {
      setMessage("선생님 이름을 입력해 주세요.");
      dialog.current?.querySelector<HTMLInputElement>("#teacher-name")?.focus();
      return;
    }
    if (needsDecision && !namesakeConfirmed) {
      setMessage("기존 선생님을 선택하거나 ‘동명이인으로 추가’를 선택해 주세요.");
      dialog.current?.querySelector<HTMLInputElement>("#teacher-name")?.focus();
      return;
    }
    onSave({ id: teacher?.id ?? crypto.randomUUID(), name: name.trim(), baseName: name.trim(),
      floor, office: office.trim(), subject });
  }

  return <Dialog ref={dialog} aria-labelledby="teacher-modal-title" aria-describedby="teacher-modal-description" onCancel={onClose}>
    <form onSubmit={submit}>
      <h2 id="teacher-modal-title">선생님 {action}</h2>
      <Description id="teacher-modal-description">이름은 필수이며, 과목과 교무실 정보는 나중에 입력할 수 있어요.</Description>
      <Fields>
        <Field>
          <label htmlFor="teacher-name">선생님 이름 <RequiredMark>필수</RequiredMark></label>
          <TeacherSearchInput id="teacher-name" required tall hideEmpty placeholder="이름을 입력해 주세요"
            value={name} teachers={matches} onSelect={onSelectTeacher}
            onChange={(value) => { setName(value); setNamesakeConfirmed(false); setMessage(""); }}
            onAddNamesake={needsDecision ? () => { setNamesakeConfirmed(true); setMessage("동명이인으로 추가합니다. 저장 시 이름에 구분 문자가 붙습니다."); } : undefined}
            namesakeConfirmed={namesakeConfirmed} />
          {message && <Message role="status">{message}</Message>}
        </Field>
        <FieldRow>
        <Field><label htmlFor="teacher-subject">과목 <OptionalMark>선택</OptionalMark></label><SubjectSelect id="teacher-subject" size="default" value={subject} onChange={setSubject} /></Field>
        <Field><label htmlFor="teacher-floor">층 <OptionalMark>선택</OptionalMark></label><FloorSelect id="teacher-floor" label="선생님 교무실 층" value={floor} onChange={(value) => {
          if (value === "" || value === "2" || value === "3" || value === "4") setFloor(value);
        }} /></Field>
        </FieldRow>
        <Field><label htmlFor="teacher-office">교무실 <OptionalMark>선택</OptionalMark></label><TextInput id="teacher-office" maxLength={60} placeholder="교무실 이름을 입력해 주세요" value={office} onChange={(event) => setOffice(event.target.value)} /></Field>
      </Fields>
      <Actions><FormButton type="button" variant="plain" onClick={onClose}>취소</FormButton><FormButton type="submit">{teacher ? "변경 사항 저장" : "등록"}</FormButton></Actions>
    </form>
  </Dialog>;
}

const Dialog = styled.dialog`
  width: 560px; max-width: calc(100vw - 32px); max-height: calc(100dvh - 32px);
  margin: auto; border: 0; border-radius: 16px; padding: 28px 32px 24px;
  background: white; color: ${colors.text}; overflow: auto;
  &::backdrop { background: rgba(25, 36, 59, 0.4); }
  h2 { font-size: 24px; line-height: 34px; font-weight: 700; }
  @media (max-width: 480px) { padding: 24px 20px 20px; }
`;
const Description = styled.p`margin-top: 8px; color: #7F8DA7; font-size: 14px; line-height: 22px;`;
const Fields = styled.div`display: grid; gap: 20px; margin-top: 28px;`;
const FieldRow = styled.div`display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 16px;
  @media (max-width: 480px) { grid-template-columns: minmax(0, 1fr); gap: 20px; }
`;
const OptionalMark = styled.span`margin-left: 6px; font-size: 12px; font-weight: 400; color: ${colors.textMuted};`;
const RequiredMark = styled(OptionalMark)`color: ${colors.primary};`;
const Field = styled.div`display: grid; gap: 10px; min-width: 0; label { font-size: 14px; line-height: 18px; font-weight: 700; }`;
const Message = styled.p`font-size: 12px; line-height: 1.5; color: ${colors.textMuted};`;
const Actions = styled.div`
  display: flex; justify-content: flex-end; gap: 10px; margin-top: 28px; padding-top: 20px;
  border-top: 1px solid ${colors.border};
  button { height: 44px; min-width: 96px; }
  button[type="submit"] { min-width: 140px; }
  @media (max-width: 480px) { button { flex: 1; min-width: 0; } }
`;
