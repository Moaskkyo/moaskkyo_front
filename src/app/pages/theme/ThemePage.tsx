import styled from "@emotion/styled";
import { ThemeCard } from "@/features/change-theme";
import { colors } from "@/shared/styles/colors";

export default function ThemePage() {
  return (
    <Page>
      <Title>테마</Title>
      <ThemeCard />
    </Page>
  );
}

const Page = styled.div`
  width: 720px;
  max-width: 100%;
  margin: 0 auto;
`;

const Title = styled.h1`
  margin: 0 0 18px;
  color: ${colors.text};
  font-size: 24px;
  font-weight: 700;
  line-height: 28px;
`;
