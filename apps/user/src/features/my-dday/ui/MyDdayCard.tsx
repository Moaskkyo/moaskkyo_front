import styled from "@emotion/styled";
import { useState } from "react";
import { colors } from "@/shared/styles/colors";
import { useDdays } from "../api/useDdays";
import {
  getDeleteDdayErrorMessage,
  isDdayNotFoundError,
  useDeleteDday,
} from "../api/useDeleteDday";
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
  const deleteMutation = useDeleteDday();
  const [deleteErrorMessage, setDeleteErrorMessage] = useState<string | null>(
    null,
  );

  const closeDeleteModal = () => {
    setPendingDelete(null);
    setDeleteErrorMessage(null);
  };

  // 삭제 요청 중에는 결과가 다른 D-day 모달에 섞이지 않도록 닫지 않는다.
  const handleCancelDelete = () => {
    if (deleteMutation.isPending) return;
    closeDeleteModal();
  };

  const handleConfirmDelete = () => {
    if (!pendingDelete || deleteMutation.isPending) return;
    setDeleteErrorMessage(null);
    deleteMutation.mutate(pendingDelete.ddayId, {
      onSuccess: closeDeleteModal,
      onError: (error) => {
        // 이미 없는 D-day면 목록에서 빠지므로 모달만 닫는다.
        if (isDdayNotFoundError(error)) {
          closeDeleteModal();
          return;
        }
        setDeleteErrorMessage(getDeleteDdayErrorMessage(error));
      },
    });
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
          isDeleting={deleteMutation.isPending}
          errorMessage={deleteErrorMessage}
          onCancel={handleCancelDelete}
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
