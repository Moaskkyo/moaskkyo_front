import styled from "@emotion/styled";
import { useState } from "react";
import { canEditDetail, getScheduleTitle, type ScheduleWithDetail } from "@/entities/schedule";
import { ScheduleDetailForm } from "@/features/edit-schedule-detail";
import { getAddDdayErrorMessage, useAddDday, useDdays } from "@/features/my-dday";
import Button from "@/shared/Button";
import Modal from "@/shared/Modal";
import { toDateKey } from "@/shared/lib/date";
import { colors } from "@/shared/styles/colors";
import DdaySection from "@/widgets/schedule-detail-modal/ui/DdaySection";

interface ScheduleDetailModalProps {
  schedule: ScheduleWithDetail;
  onClose: () => void;
  onSaveDetail: (scheduleId: string, detail: string) => void;
  onDeleteDetail: (scheduleId: string) => void;
}

/**
 * 특정 일정 클릭 → 상세 내용 조회(명세 detail_read).
 * NEIS 학사일정만 등록/수정/삭제 버튼을, 학사일정은 D-day 영역을 보여준다. 등록·수정 후에는 바로 조회 화면으로 돌아간다.
 */
export default function ScheduleDetailModal({
  schedule,
  onClose,
  onSaveDetail,
  onDeleteDetail,
}: ScheduleDetailModalProps) {
  const [isEditing, setIsEditing] = useState(false);
  const title = getScheduleTitle(schedule);
  const { data: ddayData } = useDdays();
  const addDdayMutation = useAddDday();
  // 서버는 같은 제목·같은 날짜를 같은 D-day로 본다.
  const isDdayAdded =
    ddayData?.ddays?.some(
      (dday) => dday.title === schedule.title && dday.targetDate === schedule.startDate,
    ) ?? false;
  // 방금 추가했을 때만 완료 문구를 보여준다.
  const [isDdayJustAdded, setIsDdayJustAdded] = useState(false);

  // 지난 일정이거나 추가에 실패했을 때 안내 문구를 보여준다.
  const [ddayErrorMessage, setDdayErrorMessage] = useState<string | null>(null);

  const handleAddDday = () => {
    if (addDdayMutation.isPending) return;
    if (schedule.startDate < toDateKey(new Date())) {
      setDdayErrorMessage("지난 D-day는 추가할 수 없어요.");
      return;
    }
    setDdayErrorMessage(null);
    addDdayMutation.mutate(
      { title: schedule.title, targetDate: schedule.startDate },
      {
        onSuccess: () => setIsDdayJustAdded(true),
        onError: (error) => setDdayErrorMessage(getAddDdayErrorMessage(error)),
      },
    );
  };

  const isEditable = canEditDetail(schedule);
  // 메모는 NEIS 학사일정에만 쓸 수 있지만, D-day는 학사일정이면 추가할 수 있다.
  const canAddDday = schedule.category === "ACADEMIC";
  const hasDetail = schedule.detail !== null && schedule.detail.length > 0;

  const handleSubmit = (detail: string) => {
    onSaveDetail(schedule.id, detail);
    setIsEditing(false);
  };

  return (
    <Modal title={title} ariaLabel={`${title} 상세 내용`} onClose={onClose}>

      {isEditing ? (
        <ScheduleDetailForm
          mode={hasDetail ? "update" : "create"}
          initialValue={schedule.detail ?? ""}
          onCancel={() => setIsEditing(false)}
          onSubmit={handleSubmit}
        />
      ) : (
        <>
          <DetailBox>
            <DetailLabel>상세 내용</DetailLabel>
            {hasDetail ? (
              <DetailContent>{schedule.detail}</DetailContent>
            ) : (
              <DetailEmpty>상세 내용이 없습니다.</DetailEmpty>
            )}
          </DetailBox>

          {isEditable && hasDetail && (
            <ActionRow>
              <OutlineButton type="button" onClick={() => setIsEditing(true)}>
                상세 내용 수정
              </OutlineButton>
              <OutlineButton type="button" $danger onClick={() => onDeleteDetail(schedule.id)}>
                상세 내용 삭제
              </OutlineButton>
            </ActionRow>
          )}
          {isEditable && !hasDetail && (
            <ActionRow>
              <Button text="상세 내용 등록" width="100%" onClick={() => setIsEditing(true)} />
            </ActionRow>
          )}

          {canAddDday && (
            <>
              <Divider />
              <DdaySection
                isAdded={isDdayAdded}
                isAdding={addDdayMutation.isPending}
                showSuccessMessage={isDdayJustAdded}
                errorMessage={ddayErrorMessage}
                onAdd={handleAddDday}
              />
            </>
          )}
        </>
      )}
    </Modal>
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
