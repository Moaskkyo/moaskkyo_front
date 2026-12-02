import styled from "@emotion/styled";
import { useState } from "react";
import Title from "@/shared/Title";
import InviteCodeStep from "@/features/signup/ui/InviteCodeStep";
import SignupInfoStep from "@/features/signup/ui/SignupInfoStep";
import StepIndicator, { type SignupStep } from "@/features/signup/ui/StepIndicator";

const DESCRIPTION: Record<SignupStep, string> = {
  code: "선생님이 알려 준 학급 초대 코드를 입력해야 가입할 수 있어요.",
  info: "가입에 필요한 정보를 입력해 주세요.",
};

export default function SignupForm() {
  const [step, setStep] = useState<SignupStep>("code");
  const [inviteCode, setInviteCode] = useState("");
  const [schoolName, setSchoolName] = useState("");

  const handleVerify = (verifiedCode: string, verifiedSchoolName: string) => {
    setInviteCode(verifiedCode);
    setSchoolName(verifiedSchoolName);
    setStep("info");
  };

  return (
    <Wrapper>
      <StepIndicator step={step} />
      <Title title="가입하기" description={DESCRIPTION[step]} />
      {step === "code" ? (
        <InviteCodeStep onVerify={handleVerify} />
      ) : (
        <SignupInfoStep
          inviteCode={inviteCode}
          schoolName={schoolName}
          onChangeCode={() => setStep("code")}
        />
      )}
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;
