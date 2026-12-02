import { useEffect, useRef, useState, type FormEvent } from "react";
import styled from "@emotion/styled";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import {
  teacherListQueryKey, updateTeacher, type TeacherListItem, type UpdateTeacherRequest,
} from "../../../entities/teacher";
import { FormButton, TextInput } from "../../../shared/FormControls";
import { SubjectSearch, type Subject } from "../../../entities/subject";
import { colors } from "../../../shared/styles/colors";

interface TeacherFormModalProps {
  teacher: TeacherListItem;
  onClose: () => void;
  onUpdated: (message: string) => void;
}

interface TeacherApiError {
  code?: string;
  message?: string;
  errors?: { message: string }[];
}

export default function TeacherFormModal({ teacher, onClose, onUpdated }: TeacherFormModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState(teacher.name);
  const [subject, setSubject] = useState<Subject | null>(teacher.subjectId === null ? null : {
    subjectId: teacher.subjectId, name: teacher.subjectName ?? "",
  });
  const [floor, setFloor] = useState(teacher.floor?.toString() ?? "");
  const [officeName, setOfficeName] = useState(teacher.officeName ?? "");
  const [message, setMessage] = useState("");
  const [confirmationRequest, setConfirmationRequest] = useState<UpdateTeacherRequest | null>(null);
  const queryClient = useQueryClient();

  const update = useMutation({
    mutationFn: (request: UpdateTeacherRequest) => updateTeacher(teacher.teacherId, request),
    retry: false,
    onSuccess: ({ message }) => {
      void queryClient.invalidateQueries({ queryKey: teacherListQueryKey });
      onUpdated(message);
    },
    onError: (error, request) => {
      const response = isAxiosError<TeacherApiError>(error) ? error.response : undefined;
      const data = response?.data;
      if (response?.status === 409 && data?.code === "TEACHER_SAME_NAME_EXISTS") {
        setConfirmationRequest(request);
        setMessage(data.message || "같은 이름의 선생님이 있습니다. 다른 분인지 확인해 주세요.");
        return;
      }
      setMessage(data?.errors?.[0]?.message || data?.message || "선생님 정보를 수정하지 못했습니다. 잠시 후 다시 시도해 주세요.");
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

  function clearFeedback() {
    setMessage("");
    setConfirmationRequest(null);
  }

  function save(request: UpdateTeacherRequest) {
    clearFeedback();
    update.mutate(request);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (update.isPending || confirmationRequest) return;

    const nextName = name.trim();
    const floorInput = floor.trim();
    const nextOffice = floorInput ? officeName.trim() || null : null;
    const nextFloor = nextOffice === null ? null : Number(floorInput.replace(/\s*층$/, ""));
    if (!nextName) {
      setMessage("선생님 이름을 입력해 주세요.");
      dialog.current?.querySelector<HTMLInputElement>("#edit-teacher-name")?.focus();
      return;
    }
    if (nextFloor !== null && (!/^-?\d+(?:\s*층)?$/.test(floorInput) ||
        nextFloor < -2147483648 || nextFloor > 2147483647)) {
      setMessage("층은 정수로 입력해 주세요.");
      dialog.current?.querySelector<HTMLInputElement>("#edit-teacher-floor")?.focus();
      return;
    }

    let request: UpdateTeacherRequest = {};
    if (nextFloor !== teacher.floor || nextOffice !== teacher.officeName) {
      if (nextFloor === null) {
        request = { floor: null, officeName: null };
      } else if (nextOffice !== null) {
        request = { floor: nextFloor, officeName: nextOffice };
      }
    }
    if (nextName !== teacher.name) request.name = nextName;
    const subjectId = subject?.subjectId ?? null;
    if (subjectId !== teacher.subjectId) request.subjectId = subjectId;
    if (Object.keys(request).length === 0) {
      setMessage("변경된 정보가 없습니다.");
      return;
    }
    save(request);
  }

  return (
    <Dialog ref={dialog} aria-labelledby="edit-teacher-title" aria-describedby="edit-teacher-description"
      onCancel={(event) => {
        event.preventDefault();
        if (!update.isPending) onClose();
      }}>
      <form onSubmit={submit}>
        <h2 id="edit-teacher-title">선생님 수정</h2>
        <Description id="edit-teacher-description">층이나 교무실 이름 중 하나라도 비워 저장하면 교무실 연결이 해제됩니다.</Description>
        <Fields disabled={update.isPending}>
          <Field>
            <label htmlFor="edit-teacher-name">선생님 이름 <RequiredMark>필수</RequiredMark></label>
            <TextInput id="edit-teacher-name" required maxLength={255} value={name}
              onChange={(event) => { setName(event.target.value); clearFeedback(); }} />
          </Field>
          <FieldRow>
            <Field>
              <label htmlFor="edit-teacher-subject">과목</label>
              <SubjectSearch id="edit-teacher-subject" value={subject}
                onChange={(value) => { setSubject(value); clearFeedback(); }} />
            </Field>
            <Field>
              <label htmlFor="edit-teacher-floor">층 <OptionalMark>선택</OptionalMark></label>
              <TextInput id="edit-teacher-floor" inputMode="numeric" placeholder="예: 2" value={floor}
                onChange={(event) => { setFloor(event.target.value); clearFeedback(); }} />
            </Field>
          </FieldRow>
          <Field>
            <label htmlFor="edit-teacher-office">교무실 <OptionalMark>선택</OptionalMark></label>
            <TextInput id="edit-teacher-office" maxLength={255} value={officeName}
              onChange={(event) => { setOfficeName(event.target.value); clearFeedback(); }} />
          </Field>
          {message && <Message role="alert">{message}</Message>}
        </Fields>
        <Actions>
          <FormButton type="button" variant="plain" disabled={update.isPending} onClick={onClose}>취소</FormButton>
          {confirmationRequest
            ? <FormButton type="button" onClick={() => save({ ...confirmationRequest, confirmSameName: true })}>
                동명이인으로 저장
              </FormButton>
            : <FormButton type="submit" disabled={update.isPending}>
                {update.isPending ? "저장 중…" : "변경 사항 저장"}
              </FormButton>}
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
const Message = styled.p`font-size: 12px; line-height: 1.5; color: ${colors.textMuted};`;
const Actions = styled.div`
  display: flex; justify-content: flex-end; gap: 10px; margin-top: 28px; padding-top: 20px;
  border-top: 1px solid ${colors.border};
  button { height: 44px; min-width: 96px; }
  button[type="submit"] { min-width: 140px; }
  @media (max-width: 480px) { button { flex: 1; min-width: 0; } }
`;
