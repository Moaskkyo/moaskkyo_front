import styled from "@emotion/styled";
import { useState } from "react";
import type { Schedule } from "@/entities/schedule";
import {
  DeleteScheduleDetailModal,
  ScheduleDetailForm,
  useScheduleMemo,
  type ScheduleDetailFormMode,
} from "@/features/edit-schedule-detail";
import { toDdayId, useDdayStore, useSchoolDdays } from "@/features/my-dday";
import Button from "@/shared/Button";
import Modal from "@/shared/Modal";
import { toDateKey } from "@/shared/lib/date";
import { colors } from "@/shared/styles/colors";
import { showToast } from "@/shared/ui/toast";
import DdaySection from "@/widgets/schedule-detail-modal/ui/DdaySection";

interface ScheduleDetailModalProps {
  schedule: Schedule;
  onClose: () => void;
}

/**
 * 특정 일정 클릭 → 상세 내용(내 메모)과 D-day 영역을 보여준다.
 * 메모와 D-day는 이 기기에만 저장한다. 삭제는 되돌릴 수 없어 확인 모달을 거친다.
 */
export default function ScheduleDetailModal({ schedule, onClose }: ScheduleDetailModalProps) {
  const { title } = schedule;
  const { memo, save, remove } = useScheduleMemo(schedule.id);
  const [editMode, setEditMode] = useState<ScheduleDetailFormMode | null>(null);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);

  const isDdayAdded = useSchoolDdays().some(
    (dday) => dday.id === toDdayId(title, schedule.startDate),
  );
  const addDday = useDdayStore((state) => state.addDday);
  const [isDdayJustAdded, setIsDdayJustAdded] = useState(false);
  const [ddayErrorMessage, setDdayErrorMessage] = useState<string | null>(null);

  const handleAddDday = () => {
    if (schedule.startDate < toDateKey(new Date())) {
      setDdayErrorMessage("지난 D-day는 추가할 수 없어요.");
      return;
    }
    setDdayErrorMessage(null);
    addDday({ title, targetDate: schedule.startDate });
    setIsDdayJustAdded(true);
    showToast("D-day가 추가되었습니다!");
  };

  const handleSubmit = (value: string) => {
    save(value);
    showToast(editMode === "update" ? "메모가 수정되었습니다!" : "메모가 저장되었습니다!");
    setEditMode(null);
  };

  const handleConfirmDelete = () => {
    remove();
    setIsDeleteConfirmOpen(false);
    showToast("메모가 삭제되었습니다!");
  };

  // 공용 Modal은 ESC를 window에서 받아 두 모달이 함께 반응한다. 확인 모달이 떠 있으면 확인 모달만 닫는다.
  const handleClose = () => {
    if (isDeleteConfirmOpen) {
      setIsDeleteConfirmOpen(false);
      return;
    }
    onClose();
  };

  return (
    <>
      <Modal title={title} ariaLabel={`${title} 메모와 D-day`} onClose={handleClose}>
        {editMode ? (
          <ScheduleDetailForm
            mode={editMode}
            initialValue={editMode === "update" ? (memo ?? "") : ""}
            onCancel={() => setEditMode(null)}
            onSubmit={handleSubmit}
          />
        ) : (
          <>
            <DetailBox>
              <DetailLabel>내 메모</DetailLabel>
              {memo ? (
                <DetailContent>{memo}</DetailContent>
              ) : (
                <DetailEmpty>메모가 없습니다.</DetailEmpty>
              )}
            </DetailBox>

            {memo ? (
              <ActionRow>
                <OutlineButton type="button" onClick={() => setEditMode("update")}>
                  메모 수정
                </OutlineButton>
                <OutlineButton type="button" $danger onClick={() => setIsDeleteConfirmOpen(true)}>
                  메모 삭제
                </OutlineButton>
              </ActionRow>
            ) : (
              <ActionRow>
                <Button text="메모 등록" width="100%" onClick={() => setEditMode("create")} />
              </ActionRow>
            )}

            <Divider />
            <DdaySection
              isAdded={isDdayAdded}
              showSuccessMessage={isDdayJustAdded}
              errorMessage={ddayErrorMessage}
              onAdd={handleAddDday}
            />
          </>
        )}
      </Modal>
      {isDeleteConfirmOpen && (
        <DeleteScheduleDetailModal
          scheduleTitle={title}
          onCancel={() => setIsDeleteConfirmOpen(false)}
          onConfirm={handleConfirmDelete}
        />
      )}
    </>
  );
}

const DetailBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px;
  background-color: ${colors.surfaceMuted};
  border-radius: 12px;
`;

const DetailLabel = styled.p`
  margin: 0;
  color: ${colors.textSecondary};
  font-size: 13px;
  line-height: 18px;
`;

const DetailContent = styled.p`
  margin: 0;
  color: ${colors.text};
  font-size: 15px;
  line-height: 22px;
  white-space: pre-wrap;
  word-break: break-word;
`;

const DetailEmpty = styled.p`
  margin: 0;
  color: ${colors.textMuted};
  font-size: 15px;
  line-height: 22px;
`;

const ActionRow = styled.div`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  gap: 12px;
  margin-top: 12px;
`;

const OutlineButton = styled.button<{ $danger?: boolean }>`
  height: 44px;
  border: 1px solid ${({ $danger }) => ($danger ? colors.danger : colors.primary)};
  border-radius: 12px;
  background-color: ${colors.surface};
  color: ${({ $danger }) => ($danger ? colors.danger : colors.primaryStrong)};
  font-size: 14px;
  font-weight: bold;
  font-family: inherit;
  cursor: pointer;

  &:hover {
    background-color: ${({ $danger }) => ($danger ? colors.dangerSoft : colors.primarySoft)};
  }
`;

const Divider = styled.hr`
  margin: 16px 0;
  border: none;
  border-top: 1px solid ${colors.border};
`;
