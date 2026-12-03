import styled from "@emotion/styled";
import { useQueryClient } from "@tanstack/react-query";
import { useId, useRef, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { TextInput } from "../../../shared/FormControls";
import { formatPhoneNumber } from "../../../shared/lib/phone";
import { saveAdminSession } from "../../../shared/model/adminSession";
import { colors } from "../../../shared/styles/colors";
import { getAdminLoginErrorMessage, loginAdmin } from "../api/loginAdmin";

export default function AdminLoginForm() {
  const phoneId = useId();
  const passwordId = useId();
  const messageId = useId();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const submitting = useRef(false);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const isInvalid = Boolean(errorMessage);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting.current) return;

    const digits = phoneNumber.replace(/\D/g, "");
    if (!digits || !password.trim()) {
      setErrorMessage(digits ? "비밀번호를 입력해 주세요." : "전화번호를 입력해 주세요.");
      return;
    }

    submitting.current = true;
    setIsLoading(true);
    setErrorMessage("");
    try {
      const { accessToken, expiresInSeconds, refreshToken, refreshExpiresInSeconds, name, schoolName, atptCode, schoolCode } =
        await loginAdmin({ phoneNumber: digits, password });
      // 만료 등으로 로그아웃 처리 없이 돌아온 경우에도 이전 계정의 캐시가 남지 않게 한다.
      queryClient.clear();
      const now = Date.now();
      saveAdminSession({
        accessToken,
        expiresAt: now + expiresInSeconds * 1000,
        refreshToken,
        refreshExpiresAt: now + refreshExpiresInSeconds * 1000,
        name,
        schoolName,
        atptCode,
        schoolCode,
      });
      navigate("/admin-main", { replace: true });
    } catch (error) {
      setErrorMessage(getAdminLoginErrorMessage(error));
    } finally {
      submitting.current = false;
      setIsLoading(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit} noValidate>
      <Group>
        <Label htmlFor={phoneId}>전화번호</Label>
        <Input
          id={phoneId}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="010-0000-0000"
          maxLength={13}
          value={phoneNumber}
          readOnly={isLoading}
          aria-invalid={isInvalid || undefined}
          aria-describedby={isInvalid ? messageId : undefined}
          onChange={(event) => {
            setPhoneNumber(formatPhoneNumber(event.target.value));
            setErrorMessage("");
          }}
        />
      </Group>
      <Group>
        <Label htmlFor={passwordId}>비밀번호</Label>
        <Field>
          <PasswordInput
            id={passwordId}
            type={passwordVisible ? "text" : "password"}
            autoComplete="current-password"
            placeholder="비밀번호를 입력해 주세요"
            value={password}
            readOnly={isLoading}
            aria-invalid={isInvalid || undefined}
            aria-describedby={isInvalid ? messageId : undefined}
            onChange={(event) => {
              setPassword(event.target.value);
              setErrorMessage("");
            }}
          />
          <ToggleButton type="button" onClick={() => setPasswordVisible((previous) => !previous)}>
            {passwordVisible ? "숨기기" : "보기"}
          </ToggleButton>
        </Field>
      </Group>
      <Message id={messageId} role="alert">{errorMessage}</Message>
      <SubmitButton type="submit" disabled={isLoading}>
        {isLoading ? "로그인 중..." : "로그인"}
      </SubmitButton>
    </Form>
  );
}

const Form = styled.form`
  display: flex;
  flex-direction: column;
`;

const Group = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;

  & + & {
    margin-top: 28px;
  }
`;

const Label = styled.label`
  color: ${colors.text};
  font-size: 14px;
  font-weight: 700;
  line-height: 17px;
`;

const Input = styled(TextInput)`
  height: 60px;
  padding: 0 20px;
  border-radius: 10px;
  font-size: 16px;
`;

const Field = styled.div`
  position: relative;
`;

const PasswordInput = styled(Input)`
  padding-right: 76px;
`;

const ToggleButton = styled.button`
  position: absolute;
  top: 50%;
  right: 20px;
  transform: translateY(-50%);
  padding: 4px;
  border: 0;
  background: transparent;
  color: ${colors.text};
  font-size: 13px;
  line-height: 16px;
  cursor: pointer;
`;

const Message = styled.p`
  min-height: 36px;
  padding-top: 12px;
  color: #e0243e;
  font-size: 13px;
  line-height: 16px;
`;

const SubmitButton = styled.button`
  width: 100%;
  height: 60px;
  border: 0;
  border-radius: 10px;
  background: ${colors.primary};
  color: ${colors.surface};
  font: inherit;
  font-size: 18px;
  font-weight: 700;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: #2a52dd;
  }

  &:disabled {
    background: #f1f4f7;
    color: #9ba8be;
    cursor: not-allowed;
  }
`;
