import styled from "@emotion/styled";
import { useState } from "react";
import { getScheduleTitle, useScheduleDetail, type ScheduleWithDetail } from "@/entities/schedule";
import { getAddDdayErrorMessage, useAddDday, useDdays } from "@/features/my-dday";
import Modal from "@/shared/Modal";
import { toDateKey } from "@/shared/lib/date";
import { colors } from "@/shared/styles/colors";
import DdaySection from "@/widgets/schedule-detail-modal/ui/DdaySection";

interface ScheduleDetailModalProps {
  schedule: ScheduleWithDetail;
  onClose: () => void;
}

/**
 * 특정 일정 클릭 → 상세 내용 조회(명세 detail_read).
 * 수행평가·등록 학사일정은 관리자가 쓴 내용을, NEIS 학사일정은 내 메모를 보여준다. 학사일정은 D-day 영역을 보여준다.
 */
export default function ScheduleDetailModal({ schedule, onClose }: ScheduleDetailModalProps) {
  const title = getScheduleTitle(schedule);
  const { data: detail, isLoading: isDetailLoading } = useScheduleDetail(schedule);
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

  // D-day는 학사일정이면 추가할 수 있다.
  const canAddDday = schedule.category === "ACADEMIC";
  const content = detail?.content ?? null;

  const renderDetail = () => {
    if (!detail) {
      return (
        <DetailEmpty>{isDetailLoading ? "불러오는 중입니다..." : "불러오지 못했습니다"}</DetailEmpty>
      );
    }
    if (content === null || content.length === 0) {
      return <DetailEmpty>상세 내용이 없습니다.</DetailEmpty>;
    }
    return <DetailContent>{content}</DetailContent>;
  };

  return (
    <Modal title={title} ariaLabel={`${title} 상세 내용`} onClose={onClose}>
      <DetailBox>
        <DetailLabel>상세 내용</DetailLabel>
        {renderDetail()}
      </DetailBox>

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

const Divider = styled.hr`
  margin: 16px 0;
  border: none;
  border-top: 1px solid ${colors.border};
`;
