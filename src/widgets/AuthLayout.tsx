import styled from "@emotion/styled";
import type { ReactNode } from "react";
import { colors } from "@/shared/styles/colors";
import BrandMark from "@/shared/ui/BrandMark";

interface AuthLayoutProps {
  title: string;
  description: string;
  children: ReactNode;
}

/** 화면 가운데에 모달처럼 뜨는 카드 */
export default function AuthLayout({ title, description, children }: AuthLayoutProps) {
  return (
    <Wrapper>
      <Dialog role="dialog" aria-modal="true" aria-labelledby="auth-layout-title">
        <Title id="auth-layout-title">
          <BrandMark size={48} />
          {title}
        </Title>
        <Description>{description}</Description>
        {children}
      </Dialog>
    </Wrapper>
  );
}

const Wrapper = styled.main`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 24px;
  background-color: ${colors.background};
  box-sizing: border-box;
`;

const Dialog = styled.section`
  width: 440px;
  max-width: 100%;
  padding: 32px;
  background-color: ${colors.surface};
  border: 1px solid ${colors.border};
  border-radius: 20px;
  box-shadow: 0 20px 48px ${colors.shadow};
  box-sizing: border-box;
`;

const Title = styled.h1`
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0;
  font-size: 32px;
  font-weight: 800;
  line-height: 40px;
  color: ${colors.primary};
`;

const Description = styled.p`
  margin: 8px 0 24px;
  font-size: 14px;
  line-height: 21px;
  color: ${colors.textMuted};
`;
