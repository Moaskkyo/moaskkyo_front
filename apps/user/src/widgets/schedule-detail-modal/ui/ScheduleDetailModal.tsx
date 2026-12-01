import styled from "@emotion/styled";
import { useState } from "react";
import {
  canEditDetail,
  getScheduleTitle,
  useScheduleDetail,
  type ScheduleWithDetail,
} from "@/entities/schedule";
import {
  DeleteScheduleDetailModal,
  getCreateCalendarDetailErrorMessage,
  getDeleteCalendarDetailErrorMessage,
  getUpdateCalendarDetailErrorMessage,
  isCalendarDetailNotFoundError,
  isCreateCalendarDetailConflict,
  ScheduleDetailForm,
  useCreateCalendarDetail,
  useDeleteCalendarDetail,
  useUpdateCalendarDetail,
  type ScheduleDetailFormMode,
} from "@/features/edit-schedule-detail";
import { getAddDdayErrorMessage, useAddDday, useDdays } from "@/features/my-dday";
import Button from "@/shared/Button";
import Modal from "@/shared/Modal";
import { toDateKey } from "@/shared/lib/date";
import { colors } from "@/shared/styles/colors";
import DdaySection from "@/widgets/schedule-detail-modal/ui/DdaySection";

// 등록·수정하려는데 서버 메모가 이미 바뀌어 있을 때, 폼을 닫고 조회 화면에 띄우는 안내.
const CONFLICT_NOTICE = "이미 등록된 메모가 있어요. 등록된 메모를 불러왔어요.";
const NOT_FOUND_NOTICE = "메모가 이미 삭제됐어요. 필요하면 다시 등록해 주세요.";

interface ScheduleDetailModalProps {
  schedule: ScheduleWithDetail;
  onClose: () => void;
}

/**
 * 특정 일정 클릭 → 상세 내용 조회(명세 detail_read).
 * 수행평가·등록 학사일정은 관리자가 쓴 내용을, NEIS 학사일정은 내 메모를 보여준다.
 * NEIS 학사일정만 메모 등록/수정/삭제 버튼을, 학사일정은 D-day 영역을 보여준다. 등록·수정 후에는 바로 조회 화면으로 돌아간다.
 * 삭제는 되돌릴 수 없어 확인 모달을 거친다.
 */
export default function ScheduleDetailModal({ schedule, onClose }: ScheduleDetailModalProps) {
  const title = getScheduleTitle(schedule);
  const { data: detail, isLoading: isDetailLoading } = useScheduleDetail(schedule);
  const createMutation = useCreateCalendarDetail();
  const updateMutation = useUpdateCalendarDetail();
  const deleteMutation = useDeleteCalendarDetail();
  const [editMode, setEditMode] = useState<ScheduleDetailFormMode | null>(null);
  const [submitErrorMessage, setSubmitErrorMessage] = useState<string | null>(null);
  const [noticeMessage, setNoticeMessage] = useState<string | null>(null);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [deleteErrorMessage, setDeleteErrorMessage] = useState<string | null>(null);
  const isSubmitting = createMutation.isPending || updateMutation.isPending;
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

  // 메모는 NEIS 학사일정에만 쓸 수 있지만, D-day는 학사일정이면 추가할 수 있다.
  const isEditable = canEditDetail(schedule);
  const canAddDday = schedule.category === "ACADEMIC";
  const content = detail?.content ?? null;
  const calendarDetailId = detail?.calendarDetailId ?? null;
  const hasDetail = content !== null && content.length > 0;

  const openForm = (mode: ScheduleDetailFormMode) => {
    setSubmitErrorMessage(null);
    setNoticeMessage(null);
    setEditMode(mode);
  };

  // 요청 중에는 결과가 화면과 어긋나지 않도록 닫지 않는다.
  const closeForm = () => {
    if (isSubmitting) return;
    setEditMode(null);
  };

  // 서버 메모가 이미 바뀌어 폼에 남아 있어도 할 일이 없으면, 폼을 닫고 다시 받아온 메모와 안내를 보여준다.
  const closeFormWithNotice = (message: string) => {
    setEditMode(null);
    setNoticeMessage(message);
  };

  const handleCreateError = (error: unknown) => {
    if (isCreateCalendarDetailConflict(error)) {
      closeFormWithNotice(CONFLICT_NOTICE);
      return;
    }
    setSubmitErrorMessage(getCreateCalendarDetailErrorMessage(error));
  };

  const handleUpdateError = (error: unknown) => {
    if (isCalendarDetailNotFoundError(error)) {
      closeFormWithNotice(NOT_FOUND_NOTICE);
      return;
    }
    setSubmitErrorMessage(getUpdateCalendarDetailErrorMessage(error));
  };

  const handleSubmit = (value: string) => {
    if (!canEditDetail(schedule) || isSubmitting) return;
    setSubmitErrorMessage(null);
    const onSuccess = () => setEditMode(null);

    if (editMode === "update") {
      // 수정하는 사이 메모가 지워져 다시 받아왔다면 수정할 대상이 없다.
      if (calendarDetailId === null) {
        closeFormWithNotice(NOT_FOUND_NOTICE);
        return;
      }
      updateMutation.mutate(
        { calendarDetailId, content: value },
        {
          onSuccess,
          onError: handleUpdateError,
        },
      );
      return;
    }

    createMutation.mutate(
      { neisKey: schedule.neisKey, content: value },
      {
        onSuccess,
        onError: handleCreateError,
      },
    );
  };

  // 안내는 앞선 등록·수정 시도에 대한 것이라, 메모를 지우러 가면 내린다.
  const openDeleteConfirm = () => {
    setNoticeMessage(null);
    setIsDeleteConfirmOpen(true);
  };

  const closeDeleteConfirm = () => {
    setIsDeleteConfirmOpen(false);
    setDeleteErrorMessage(null);
  };

  // 삭제 요청 중에는 결과가 화면과 어긋나지 않도록 닫지 않는다.
  const handleCancelDelete = () => {
    if (deleteMutation.isPending) return;
    closeDeleteConfirm();
  };

  // 이미 지워진 메모면 다시 받아온 화면이 삭제된 상태와 같으므로 안내 없이 닫는다.
  const handleDeleteError = (error: unknown) => {
    if (isCalendarDetailNotFoundError(error)) {
      closeDeleteConfirm();
      return;
    }
    setDeleteErrorMessage(getDeleteCalendarDetailErrorMessage(error));
  };

  const handleConfirmDelete = () => {
    if (calendarDetailId === null || deleteMutation.isPending) return;
    setDeleteErrorMessage(null);
    deleteMutation.mutate(calendarDetailId, {
      onSuccess: closeDeleteConfirm,
      onError: handleDeleteError,
    });
  };

  // 공용 Modal은 ESC를 window에서 받아 두 모달이 함께 반응한다. 확인 모달이 떠 있으면 확인 모달만 닫는다.
  const handleClose = () => {
    if (isDeleteConfirmOpen) {
      handleCancelDelete();
      return;
    }
    onClose();
  };

  const renderDetail = () => {
    if (!detail) {
      return (
        <DetailEmpty>{isDetailLoading ? "불러오는 중입니다..." : "불러오지 못했습니다"}</DetailEmpty>
      );
    }
    if (!hasDetail) return <DetailEmpty>상세 내용이 없습니다.</DetailEmpty>;
    return <DetailContent>{content}</DetailContent>;
  };

  return (
    <>
      <Modal title={title} ariaLabel={`${title} 상세 내용`} onClose={handleClose}>
        {editMode ? (
          <ScheduleDetailForm
            mode={editMode}
            initialValue={editMode === "update" ? (content ?? "") : ""}
            isSubmitting={isSubmitting}
            submitErrorMessage={submitErrorMessage}
            onCancel={closeForm}
            onSubmit={handleSubmit}
          />
        ) : (
          <>
            {noticeMessage && <Notice role="alert">{noticeMessage}</Notice>}
            <DetailBox>
              <DetailLabel>상세 내용</DetailLabel>
              {renderDetail()}
            </DetailBox>

            {isEditable && hasDetail && (
              <ActionRow>
                <OutlineButton type="button" onClick={() => openForm("update")}>
                  상세 내용 수정
                </OutlineButton>
                <OutlineButton type="button" $danger onClick={openDeleteConfirm}>
                  상세 내용 삭제
                </OutlineButton>
              </ActionRow>
            )}
            {/* 상세 내용을 받아온 뒤에만 버튼을 보여준다. (불러오는 중에 등록 버튼이 보이지 않도록) */}
            {isEditable && detail && !hasDetail && (
              <ActionRow>
                <Button text="상세 내용 등록" width="100%" onClick={() => openForm("create")} />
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
      {isDeleteConfirmOpen && (
        <DeleteScheduleDetailModal
          scheduleTitle={title}
          isDeleting={deleteMutation.isPending}
          errorMessage={deleteErrorMessage}
          onCancel={handleCancelDelete}
          onConfirm={handleConfirmDelete}
        />
      )}
    </>
  );
}

const Notice = styled.p`
  margin: 0 0 12px;
  padding: 12px 16px;
  background-color: ${colors.primarySoft};
  border-radius: 12px;
  color: ${colors.primaryStrong};
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
`;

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

  &:hover:not(:disabled) {
    background-color: ${({ $danger }) => ($danger ? colors.dangerSoft : colors.primarySoft)};
  }

  &:disabled {
    opacity: 0.6;
    cursor: default;
  }
`;

const Divider = styled.hr`
  margin: 16px 0;
  border: none;
  border-top: 1px solid ${colors.border};
`;
