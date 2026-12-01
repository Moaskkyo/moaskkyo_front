import styled from "@emotion/styled";
import Modal from "@/shared/Modal";
import { colors } from "@/shared/styles/colors";

interface DeleteScheduleDetailModalProps {
  /** 상세 내용을 지울 일정의 제목 */
  scheduleTitle: string;
  isDeleting: boolean;
  errorMessage: string | null;
  onCancel: () => void;
  onConfirm: () => void;
}

/** 상세 내용(메모) 삭제 확인. 삭제하면 되돌릴 수 없어 한 번 더 묻는다. 모양은 D-day 삭제 모달을 따른다. */
export default function DeleteScheduleDetailModal({
  scheduleTitle,
  isDeleting,
  errorMessage,
  onCancel,
  onConfirm,
}: DeleteScheduleDetailModalProps) {
  return (
    <Modal
      title="상세 내용 삭제"
      ariaLabel={`${scheduleTitle} 상세 내용 삭제`}
      onClose={onCancel}
    >
      <Message>‘{scheduleTitle}’의 상세 내용을 삭제할까요?</Message>
      <Hint>삭제한 내용은 되돌릴 수 없어요.</Hint>
      {errorMessage && <ErrorMessage role="alert">{errorMessage}</ErrorMessage>}
      <ButtonRow>
        <CancelButton type="button" onClick={onCancel} disabled={isDeleting}>
          취소
        </CancelButton>
        <DeleteButton type="button" onClick={onConfirm} disabled={isDeleting}>
          {isDeleting ? "삭제 중..." : "삭제"}
        </DeleteButton>
      </ButtonRow>
    </Modal>
  );
}

const Message = styled.p`
  margin: 0;
  color: ${colors.text};
  font-size: 15px;
  line-height: 22px;
  word-break: break-word;
`;

const Hint = styled.p`
  margin: 4px 0 0;
  color: ${colors.textMuted};
  font-size: 13px;
`;

const ErrorMessage = styled.p`
  margin: 12px 0 0;
  color: ${colors.danger};
  font-size: 13px;
  font-weight: 600;
`;

const ButtonRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 20px;
`;

const CancelButton = styled.button`
  height: 44px;
  border: 1px solid ${colors.border};
  border-radius: 12px;
  background-color: ${colors.surface};
  color: ${colors.textSecondary};
  font-size: 14px;
  font-weight: bold;
  font-family: inherit;
  cursor: pointer;

  &:hover:not(:disabled) {
    background-color: ${colors.surfaceMuted};
  }

  &:disabled {
    opacity: 0.6;
    cursor: default;
  }
`;

const DeleteButton = styled.button`
  height: 44px;
  border: none;
  border-radius: 12px;
  background-color: ${colors.danger};
  color: white;
  font-size: 14px;
  font-weight: bold;
  font-family: inherit;
  cursor: pointer;

  &:hover:not(:disabled) {
    opacity: 0.9;
  }

  &:disabled {
    opacity: 0.6;
    cursor: default;
  }
`;
