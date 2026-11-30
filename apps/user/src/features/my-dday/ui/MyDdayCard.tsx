import styled from "@emotion/styled";
import { useState } from "react";
import { colors } from "@/shared/styles/colors";
import { useDdays } from "../api/useDdays";
import type { Dday } from "../model/types";
import DeleteDdayModal from "./DeleteDdayModal";
import MyDdayEmpty from "./MyDdayEmpty";
import MyDdayItem from "./MyDdayItem";

export default function MyDdayCard() {
  const { data, isLoading } = useDdays();
  // 서버가 가까운 날짜순으로 내려주므로 지난 D-day만 뺀다.
  const upcomingDdays = data?.ddays?.filter(
    (dday) => dday.remainingDays >= 0,
  );
  const [pendingDelete, setPendingDelete] = useState<Dday | null>(null);

  // TODO: DELETE API 명세를 받으면 연동
  const handleConfirmDelete = () => {
    setPendingDelete(null);
  };

  const renderBody = () => {
    if (!upcomingDdays) {
      return (
        <Status>
          {isLoading ? "불러오는 중입니다..." : "불러오지 못했습니다"}
        </Status>
      );
    }
    if (upcomingDdays.length === 0) return <MyDdayEmpty />;
    return (
      <List>
        {upcomingDdays.map((dday) => (
          <MyDdayItem
            key={dday.ddayId}
            dday={dday}
            onDelete={setPendingDelete}
          />
        ))}
      </List>
    );
  };

  return (
    <Wrapper>
      <Header>
        <Title>내 D-day</Title>
        {upcomingDdays && <Count>{upcomingDdays.length}개</Count>}
      </Header>
      {renderBody()}
      {pendingDelete && (
        <DeleteDdayModal
          dday={pendingDelete}
          onCancel={() => setPendingDelete(null)}
          onConfirm={handleConfirmDelete}
        />
      )}
    </Wrapper>
  );
}

const Wrapper = styled.section`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 362px;
  height: 200px;
  padding: 20px;
  border: 1px solid ${colors.border};
  border-radius: 16px;
  background-color: ${colors.surface};
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Title = styled.h2`
  margin: 0;
  color: ${colors.text};
  font-size: 18px;
  font-weight: bold;
`;

const Count = styled.span`
  color: ${colors.textMuted};
  font-size: 13px;
`;

const Status = styled.p`
  display: flex;
  flex: 1;
  justify-content: center;
  align-items: center;
  margin: 0;
  color: ${colors.textMuted};
  font-size: 14px;
`;

const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 0;
  margin: 0;
  padding: 0;
  overflow-y: auto;
  list-style: none;
`;
