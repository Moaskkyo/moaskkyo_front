import styled from "@emotion/styled";
import { useState } from "react";
import { colors } from "@/shared/styles/colors";
import { showToast } from "@/shared/ui/toast";
import { useDdayStore, useMyDdays } from "../model/ddayStore";
import type { Dday } from "../model/types";
import DeleteDdayModal from "./DeleteDdayModal";
import MyDdayEmpty from "./MyDdayEmpty";
import MyDdayItem from "./MyDdayItem";

export default function MyDdayCard() {
  // 지난 D-day는 목록에서 뺀다.
  const upcomingDdays = useMyDdays().filter((dday) => dday.remainingDays >= 0);
  const removeDday = useDdayStore((state) => state.removeDday);
  const [pendingDelete, setPendingDelete] = useState<Dday | null>(null);

  const handleConfirmDelete = () => {
    if (!pendingDelete) return;
    removeDday(pendingDelete.id);
    setPendingDelete(null);
    showToast("D-day가 삭제되었습니다!");
  };

  return (
    <Wrapper>
      <Header>
        <Title>내 D-day</Title>
        <Count>{upcomingDdays.length}개</Count>
      </Header>
      {upcomingDdays.length === 0 ? (
        <MyDdayEmpty />
      ) : (
        <List>
          {upcomingDdays.map((dday) => (
            <MyDdayItem key={dday.id} dday={dday} onDelete={setPendingDelete} />
          ))}
        </List>
      )}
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
  min-width: 0;
  width: 100%;
  height: 240px;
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
