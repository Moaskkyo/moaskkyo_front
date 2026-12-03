import styled from "@emotion/styled";
import { isAxiosError } from "axios";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { adminApi } from "../../../shared/api/instance";
import { FormButton, TextInput } from "../../../shared/FormControls";
import { colors } from "../../../shared/styles/colors";

const fields = [
  { name: "current", label: "현재 비밀번호", placeholder: "현재 비밀번호를 입력해 주세요", autoComplete: "current-password" },
  { name: "next", label: "새 비밀번호", placeholder: "새 비밀번호를 입력해 주세요", autoComplete: "new-password" },
  { name: "confirmation", label: "새 비밀번호 확인", placeholder: "새 비밀번호를 다시 입력해 주세요", autoComplete: "new-password" },
] as const;

type Field = (typeof fields)[number]["name"];
type Errors = Partial<Record<Field, string>>;

type PasswordDialogProps = {
  onClose: () => void;
  onChanged: (message: string) => void;
};

export default function PasswordDialog({ onClose, onChanged }: PasswordDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [visible, setVisible] = useState<Partial<Record<Field, boolean>>>({});
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const currentPassword = String(data.get("current") ?? "");
    const newPassword = String(data.get("next") ?? "");
    const confirmation = String(data.get("confirmation") ?? "");
    const nextErrors: Errors = {};

    if (!currentPassword) nextErrors.current = "현재 비밀번호를 입력해 주세요.";
    if (newPassword.length < 8 || !newPassword.trim()) {
      nextErrors.next = "최소 8자 이상 입력해 주세요.";
    } else if (new TextEncoder().encode(newPassword).length > 72) {
      nextErrors.next = "새 비밀번호는 72바이트 이하로 입력해 주세요.";
    }
    if (!confirmation || confirmation !== newPassword) {
      nextErrors.confirmation = "새 비밀번호와 확인이 일치하지 않습니다.";
    }

    setStatus("");
    setErrors(nextErrors);
    const invalidField = fields.find(({ name }) => nextErrors[name]);
    if (invalidField) {
      const input = form.elements.namedItem(invalidField.name);
      if (input instanceof HTMLInputElement) input.focus();
      return;
    }

    setSubmitting(true);
    try {
      const { data: response } = await adminApi.patch<{ message: string }>(
        "/api/admin/password",
        { currentPassword, newPassword },
        { timeout: 10000 },
      );
      close();
      onChanged(response.message);
    } catch (error) {
      const failure = isAxiosError<{ code?: string; message?: string }>(error) ? error.response?.data : undefined;
      if (failure?.code === "INVALID_CURRENT_PASSWORD") {
        setErrors({ current: failure.message || "현재 비밀번호가 일치하지 않습니다." });
        const input = form.elements.namedItem("current");
        if (input instanceof HTMLInputElement) input.focus();
      } else {
        setStatus(failure?.message || "비밀번호를 변경하지 못했습니다. 잠시 후 다시 시도해 주세요.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  function close() {
    dialog.current?.close();
    onClose();
  }

  return (
    <Dialog ref={dialog} aria-labelledby="password-dialog-title" aria-describedby="password-dialog-description"
      onCancel={(event) => { event.preventDefault(); if (!submitting) close(); }}>
      <Form onSubmit={submit} noValidate>
        <header>
          <h2 id="password-dialog-title">비밀번호 재설정</h2>
          <p id="password-dialog-description">현재 비밀번호를 확인하고 새 비밀번호를 설정해 주세요.</p>
        </header>
        <Fields>
          {fields.map(({ name, label, placeholder, autoComplete }) => {
            const error = errors[name];
            const inputId = `my-page-password-${name}`;
            const messageId = `${inputId}-message`;
            return (
              <FieldGroup key={name}>
                <label htmlFor={inputId}>{label}</label>
                <InputRow>
                  <TextInput id={inputId} name={name} type={visible[name] ? "text" : "password"}
                    autoComplete={autoComplete} placeholder={placeholder} required readOnly={submitting}
                    minLength={name === "next" ? 8 : undefined}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error || name === "next" ? messageId : undefined}
                    onChange={() => {
                      setErrors((previous) => ({
                        ...previous,
                        [name]: undefined,
                        ...(name === "next" && { confirmation: undefined }),
                      }));
                      setStatus("");
                    }} />
                  <VisibilityButton type="button" aria-label={`${label} ${visible[name] ? "숨기기" : "보기"}`}
                    disabled={submitting}
                    onClick={() => setVisible((previous) => ({ ...previous, [name]: !previous[name] }))}>
                    {visible[name] ? "숨기기" : "보기"}
                  </VisibilityButton>
                </InputRow>
                <Message id={messageId} $error={Boolean(error)} aria-live="polite">
                  {error || (name === "next" ? "최소 8자 이상 입력해 주세요." : "")}
                </Message>
              </FieldGroup>
            );
          })}
        </Fields>
        <Actions>
          <Message role="alert" $error>{status}</Message>
          <div>
            <FormButton type="button" variant="plain" onClick={close} disabled={submitting}>취소</FormButton>
            <FormButton type="submit" disabled={submitting}>{submitting ? "변경 중…" : "비밀번호 변경"}</FormButton>
          </div>
        </Actions>
      </Form>
    </Dialog>
  );
}

const Dialog = styled.dialog`
  width: min(500px, calc(100% - 32px));
  max-height: calc(100dvh - 32px);
  padding: 0;
  border: 1px solid ${colors.border};
  border-radius: 15px;
  background: ${colors.surface};
  color: ${colors.text};

  &::backdrop { background: rgb(25 36 59 / 40%); }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  min-height: 620px;
  padding: 26px clamp(18px, 4vw, 32px) 40px;

  header h2 { font-size: 22px; }
  header p { margin-top: 8px; color: ${colors.textMuted}; font-size: 13px; line-height: 1.5; }
`;

const Fields = styled.div`
  display: grid;
  gap: 12px;
  margin-top: 26px;
`;

const FieldGroup = styled.div`
  label { display: block; margin-bottom: 8px; font-size: 13px; font-weight: 700; }
`;

const InputRow = styled.div`
  position: relative;

  input { height: 50px; padding-inline-end: 80px; }
  input::placeholder { color: ${colors.textMuted}; }
`;

const VisibilityButton = styled.button`
  position: absolute;
  inset: 4px 5px 4px auto;
  min-width: 60px;
  padding: 0 6px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: ${colors.textMuted};
  font-size: 12px;
  cursor: pointer;
`;

const Message = styled.p<{ $error?: boolean }>`
  min-height: 21px;
  margin-top: 8px;
  font-size: 12px;
  line-height: 1.5;
  color: ${({ $error }) => $error ? "#c9182e" : colors.textMuted};
`;

const Actions = styled.div`
  margin-top: auto;
  padding-top: 32px;

  div { display: grid; grid-template-columns: 1fr 2.1fr; gap: 14px; }
  button { height: auto; min-height: 46px; padding: 8px; }
`;
