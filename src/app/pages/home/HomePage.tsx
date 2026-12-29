import styled from "@emotion/styled";
import { HomeCountdown, ScheduleCountdown } from "@/features/d-day-count";
import { MyDdayCard } from "@/features/my-dday";
import { MainImageBanner } from "@/features/setting";
import { colors } from "@/shared/styles/colors";

export default function HomePage() {
  return (
    <div>
      <Rows>
        <Row>
          <MainImageBanner />
          <HomeCountdown />
        </Row>
        <Row>
          <ScheduleCountdown kind="EXAM" />
          <ScheduleCountdown kind="VACATION" />
          <MyDdayCard />
        </Row>
      </Rows>
    </div>
  );
}

// 윗줄(메인 이미지 + 하교)과 아랫줄(시험 · 방학 · 내 D-day)은 폭이 같게 맞춰져 있다.
const Rows = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const Row = styled.div`
  display: flex;
  gap: 24px;

  html:is([data-theme="light"], [data-theme="dark"]) & > * {
    box-shadow: 0 10px 24px -10px ${colors.shadow};
  }
`;
