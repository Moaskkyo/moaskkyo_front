import styled from "@emotion/styled";
import { HomeTimeCard } from "@/features/d-day-count";
import { SchoolSettingCard } from "@/features/select-school";
import { MainImageCard } from "@/features/setting";
import { showToast } from "@/shared/ui/toast";
import { colors } from "@/shared/styles/colors";

export default function SettingPage() {

  return (
    <Page>
      <Title>설정</Title>
      <Cards>
        <SchoolSettingCard onChanged={() => showToast("학교가 변경되었습니다!")} />
        <HomeTimeCard />
        <MainImageCard onChanged={() => showToast("메인 이미지가 변경되었습니다!")} />
      </Cards>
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

const Cards = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;
