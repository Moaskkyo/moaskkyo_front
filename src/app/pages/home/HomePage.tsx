import styled from "@emotion/styled";
import { HomeCountdown, ScheduleCountdown } from "@/features/d-day-count";
import { MyDdayCard } from "@/features/my-dday";
import { MainImageBanner } from "@/features/setting";
import { colors } from "@/shared/styles/colors";

export default function HomePage() {
  return (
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
  );
}

// 윗줄(메인 이미지 + 하교)과 아랫줄(시험 · 방학 · 내 D-day)은 폭이 같게 맞춰져 있다.
const Rows = styled.div`
  width: 100%;
  min-width: 0;
  display: grid;
  gap: 24px;
`;

const Row = styled.div`
  display: grid;
  gap: 24px;
  min-width: 0;

  &:first-child {
    grid-template-columns: minmax(0, 460fr) minmax(0, 652fr);
  }

  &:last-child {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  html:is([data-theme="light"], [data-theme="dark"], [data-theme="peach"], [data-theme="matcha"], [data-theme="angel"], [data-theme="allBlack"], [data-theme="blackGold"]) & > * {
    box-shadow: 0 10px 24px -10px ${colors.shadow};
  }
`;
