import styled from "@emotion/styled";
import { Link } from "react-router-dom";
import { colors } from "@/shared/styles/colors";
import { isSchoolDay, useHomeTimeStore } from "../model/homeTimeStore";
import { useNow } from "../model/useNow";
import { formatRemaining, toTodayTime } from "../utils/countdown";
import DdayBlockLayout from "./DdayBlockLayout";

const BLOCK_SIZE = { width: 652, height: 264 };

export default function HomeCountdown() {
  const now = useNow();
  const times = useHomeTimeStore((state) => state.times);
  const day = new Date(now).getDay();
  const homeTime = isSchoolDay(day) ? times[day] : undefined;

  if (!isSchoolDay(day)) {
    return (
      <DdayBlockLayout
        title="하교"
        {...BLOCK_SIZE}
        text="주말에는 하교 시간이 없어요"
        time={<Status>오늘은 주말이에요</Status>}
      />
    );
  }

  if (!homeTime) {
    return (
      <DdayBlockLayout
        title="하교"
        {...BLOCK_SIZE}
        text="요일별 하교 시간은 설정에서 바꿀 수 있어요"
        time={
          <Empty>
            <EmptyStatus>오늘 하교 시간을 등록해 주세요</EmptyStatus>
            <SetupLink to="/setting">하교 시간 등록하기</SetupLink>
          </Empty>
        }
      />
    );
  }

  const remainingMs = toTodayTime(now, homeTime) - now;

  return (
    <DdayBlockLayout
      title="하교"
      {...BLOCK_SIZE}
      text={`오늘 하교 시간 ${homeTime}`}
      background={remainingMs > 0 ? undefined : colors.primarySoft}
      time={
        remainingMs > 0 ? (
          formatRemaining(remainingMs)
        ) : (
          <Status>오늘 하교가 끝났어요</Status>
        )
      }
    />
  );
}

const Status = styled.span`
  display: block;
  font-size: 48px;
`;

const EmptyStatus = styled.span`
  display: block;
  font-size: 28px;
`;

const Empty = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
`;

const SetupLink = styled(Link)`
  padding: 10px 16px;
  border-radius: 12px;
  background-color: ${colors.primary};
  color: ${colors.surface};
  font-size: 15px;
  font-weight: 700;
  text-decoration: none;

  &:hover {
    background-color: ${colors.primaryStrong};
  }
`;
