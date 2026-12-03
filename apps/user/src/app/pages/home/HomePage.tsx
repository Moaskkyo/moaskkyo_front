import styled from "@emotion/styled";
import { BirthdayBanner } from "@/features/birthday-greeting";
import { HomeCountdown, ScheduleCountdown } from "@/features/d-day-count";
import { MyDdayCard } from "@/features/my-dday";
import { MainImageBanner } from "@/features/setting";

export default function HomePage() {
  return (
    <div>
      <BirthdayBanner />
      <TopRow>
        <MainImageBanner />
        <HomeCountdown />
      </TopRow>
      <ScheduleCountdown kind="EXAM" />
      <ScheduleCountdown kind="VACATION" />
      <MyDdayCard />
    </div>
  );
}

const TopRow = styled.div`
  display: flex;
  gap: 24px;
`;
