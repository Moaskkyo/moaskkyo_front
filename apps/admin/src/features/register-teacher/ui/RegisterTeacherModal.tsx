import { useEffect, useRef, useState, type FormEvent } from "react";
import styled from "@emotion/styled";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import {
  createTeacher, teacherListQueryKey, TeacherSearchInput,
  type CreateTeacherRequest, type TeacherListItem,
} from "../../../entities/teacher";
import { FormButton, TextInput } from "../../../shared/FormControls";
import { SubjectSearch, type Subject } from "../../../entities/subject";
import { colors } from "../../../shared/styles/colors";

interface RegisterTeacherModalProps {
  teachers: TeacherListItem[];
  onClose: () => void;
  onRegistered: (displayName: string) => void;
}

interface TeacherApiError {
  code?: string;
  message?: string;
  errors?: { message: string }[];
}

export default function RegisterTeacherModal({ teachers, onClose, onRegistered }: RegisterTeacherModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const nameInput = "teacher-name";
  const [name, setName] = useState("");
  const [subject, setSubject] = useState<Subject | null>(null);
  const [floor, setFloor] = useState("");
  const [office, setOffice] = useState("");
  const [selectedTeacher, setSelectedTeacher] = useState<TeacherListItem | null>(null);
  const [namesakeConfirmed, setNamesakeConfirmed] = useState(false);
  const [serverConflict, setServerConflict] = useState(false);
  const [message, setMessage] = useState("");
  const queryClient = useQueryClient();
  const trimmedName = name.trim();
  const matches = trimmedName ? teachers
    .filter((item) => item.displayName.startsWith(trimmedName))
    .map((item) => ({
      id: String(item.teacherId),
      name: item.displayName,
      subject: item.subjectName ?? undefined,
      floor: item.floor === null ? "" : String(item.floor),
      office: item.officeName ?? "",
      item,
    })) : [];
  const sameName = matches.some(({ item }) => item.name === trimmedName);

  const registration = useMutation({
    mutationFn: createTeacher,
    networkMode: "always",
    retry: false,
    onSuccess: ({ displayName }) => {
      void queryClient.invalidateQueries({ queryKey: teacherListQueryKey });
      onRegistered(displayName);
    },
    onError: (error) => {
      if (isAxiosError(error) && !error.response) {
        void queryClient.invalidateQueries({ queryKey: teacherListQueryKey });
        setMessage("서버 응답을 받지 못했습니다. 다시 등록하기 전에 목록에서 등록 여부를 확인해 주세요.");
        return;
      }
      const response = isAxiosError<TeacherApiError>(error) ? error.response : undefined;
      const data = response?.data;
      if (response?.status === 409 && data?.code === "TEACHER_SAME_NAME_EXISTS") {
        setServerConflict(true);
        setNamesakeConfirmed(false);
      }
      setMessage(data?.errors?.[0]?.message || data?.message || "선생님을 등록하지 못했습니다. 잠시 후 다시 시도해 주세요.");
    },
  });

  useEffect(() => {
    const previousFocus = document.activeElement;
    const modal = dialog.current;
    modal?.showModal();
    return () => {
      modal?.close();
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, []);

  function confirmNamesake() {
    setNamesakeConfirmed(true);
    setServerConflict(false);
    setMessage("");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (registration.isPending || selectedTeacher) return;

    const trimmedOffice = office.trim();
    const floorInput = floor.trim();
    const floorNumber = floorInput ? Number(floorInput.replace(/\s*층$/, "")) : null;
    if (!trimmedName) {
      setMessage("선생님 이름을 입력해 주세요.");
      document.getElementById(nameInput)?.focus();
      return;
    }
    if (floorNumber !== null && (!/^-?\d+(?:\s*층)?$/.test(floorInput) ||
        floorNumber < -2147483648 || floorNumber > 2147483647)) {
      setMessage("층은 정수로 입력해 주세요.");
      document.getElementById("teacher-floor")?.focus();
      return;
    }
    if ((floorNumber !== null) !== Boolean(trimmedOffice)) {
      setMessage("층과 교무실 이름을 함께 입력해 주세요.");
      document.getElementById(floorNumber === null ? "teacher-floor" : "teacher-office")?.focus();
      return;
    }
    if ((sameName || serverConflict) && !namesakeConfirmed) {
      setMessage("기존 선생님을 선택하거나 ‘동명이인으로 추가’를 선택해 주세요.");
      document.getElementById(nameInput)?.focus();
      return;
    }

    const request: CreateTeacherRequest = {
      name: trimmedName,
      subjectId: subject?.subjectId ?? null,
      floor: floorNumber,
      officeName: trimmedOffice || null,
      confirmSameName: namesakeConfirmed,
    };
    setMessage("");
    registration.mutate(request);
  }

  return (
    <Dialog ref={dialog} aria-labelledby="teacher-modal-title" aria-describedby="teacher-modal-description"
      onCancel={(event) => {
        event.preventDefault();
        if (!registration.isPending) onClose();
      }}>
      <form onSubmit={submit} onInvalid={(event) => {
        const input = event.target;
        if (input instanceof HTMLInputElement && input.id === "teacher-subject") setMessage(input.validationMessage);
      }} onInput={(event) => {
        const input = event.target;
        if (input instanceof HTMLInputElement && input.id === "teacher-subject") setMessage("");
      }}>
        <h2 id="teacher-modal-title">{selectedTeacher ? "기존 선생님 정보" : "선생님 등록"}</h2>
        <Description id="teacher-modal-description">
          {selectedTeacher ? "이미 등록된 선생님의 정보입니다." : "이름은 필수입니다. 교무실을 지정하려면 기존 교무실의 층과 이름을 함께 입력해 주세요."}
        </Description>
        <Fields disabled={registration.isPending}>
          <Field>
            <label htmlFor={nameInput}>선생님 이름 {!selectedTeacher && <RequiredMark>필수</RequiredMark>}</label>
            {selectedTeacher ? <TextInput id={nameInput} value={selectedTeacher.displayName} readOnly />
              : <TeacherSearchInput id={nameInput} required tall hideEmpty maxLength={255} placeholder="이름을 입력해 주세요"
                value={name} teachers={matches}
                onSelect={({ item }) => setSelectedTeacher(item)}
                onChange={(value) => { setName(value); setNamesakeConfirmed(false); setServerConflict(false); setMessage(""); }}
                onAddNamesake={sameName && !serverConflict && !namesakeConfirmed ? confirmNamesake : undefined} />}
            {!selectedTeacher && namesakeConfirmed && <Message role="status">동명이인으로 등록합니다.</Message>}
            {!selectedTeacher && serverConflict && (
              <FormButton type="button" variant="outline" onClick={confirmNamesake}>동명이인으로 추가</FormButton>
            )}
          </Field>
          <FieldRow>
            <Field>
              <label htmlFor="teacher-subject">과목</label>
              {selectedTeacher
                ? <TextInput id="teacher-subject" value={selectedTeacher.subjectName ?? "미지정"} readOnly />
                : <SubjectSearch id="teacher-subject" value={subject} onChange={(value) => {
                    setSubject(value);
                    setMessage("");
                  }} />}
            </Field>
            <Field>
              <label htmlFor="teacher-floor">층 {!selectedTeacher && <OptionalMark>선택</OptionalMark>}</label>
              <TextInput id="teacher-floor" inputMode="numeric" placeholder={selectedTeacher ? undefined : "예: 2"}
                value={selectedTeacher ? selectedTeacher.floor?.toString() ?? "미지정" : floor}
                readOnly={Boolean(selectedTeacher)} onChange={(event) => setFloor(event.target.value)} />
            </Field>
          </FieldRow>
          <Field>
            <label htmlFor="teacher-office">교무실 {!selectedTeacher && <OptionalMark>선택</OptionalMark>}</label>
            <TextInput id="teacher-office" maxLength={255} placeholder={selectedTeacher ? undefined : "교무실 이름을 입력해 주세요"}
              value={selectedTeacher ? selectedTeacher.officeName ?? "미지정" : office}
              readOnly={Boolean(selectedTeacher)} onChange={(event) => setOffice(event.target.value)} />
          </Field>
        </Fields>
        {!selectedTeacher && message && <Message role="alert">{message}</Message>}
        <Actions>
          {selectedTeacher
            ? <FormButton type="button" variant="outline" onClick={() => setSelectedTeacher(null)}>등록으로 돌아가기</FormButton>
            : <>
              <FormButton type="button" variant="plain" disabled={registration.isPending} onClick={onClose}>취소</FormButton>
              <FormButton type="submit" disabled={registration.isPending}>{registration.isPending ? "등록 중…" : "등록"}</FormButton>
            </>}
        </Actions>
      </form>
    </Dialog>
  );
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
const Fields = styled.fieldset`display: grid; gap: 20px; min-width: 0; border: 0; padding: 0; margin: 28px 0 0;`;
const FieldRow = styled.div`display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 16px;
  @media (max-width: 480px) { grid-template-columns: minmax(0, 1fr); gap: 20px; }
`;
const OptionalMark = styled.span`margin-left: 6px; font-size: 12px; font-weight: 400; color: ${colors.textMuted};`;
const RequiredMark = styled(OptionalMark)`color: ${colors.primary};`;
const Field = styled.div`display: grid; gap: 10px; min-width: 0; label { font-size: 14px; line-height: 18px; font-weight: 700; }`;
const Message = styled.p`margin-top: 8px; font-size: 12px; line-height: 1.5; color: ${colors.textMuted};`;
const Actions = styled.div`
  display: flex; justify-content: flex-end; gap: 10px; margin-top: 28px; padding-top: 20px;
  border-top: 1px solid ${colors.border};
  button { height: 44px; min-width: 96px; }
  button[type="submit"] { min-width: 140px; }
  @media (max-width: 480px) { button { flex: 1; min-width: 0; } }
`;
