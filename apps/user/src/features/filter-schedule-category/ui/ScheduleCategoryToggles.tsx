import styled from "@emotion/styled";
import {
  SCHEDULE_CATEGORIES,
  SCHEDULE_CATEGORY_CONFIG,
  type ScheduleCategory,
} from "@/entities/schedule";
import Toggle from "@/shared/Toggle";
import { colors } from "@/shared/styles/colors";
import type { VisibleCategories } from "@/features/filter-schedule-category/model/useScheduleCategoryFilter";

interface ScheduleCategoryTogglesProps {
  visibleCategories: VisibleCategories;
  /** 서버에서 저장된 값을 받은 카테고리. 받지 못한 토글은 비활성화한다. */
  loadedCategories: VisibleCategories;
  /** 설정 변경에 실패했을 때 토글 아래에 보여준다. */
  errorMessage?: string | null;
  onToggle: (category: ScheduleCategory) => void;
}

export default function ScheduleCategoryToggles({
  visibleCategories,
  loadedCategories,
  errorMessage = null,
  onToggle,
}: ScheduleCategoryTogglesProps) {
  return (
    <Wrapper>
      <Toggles>
        {SCHEDULE_CATEGORIES.map((category) => (
          <Item key={category}>
            <Label>{SCHEDULE_CATEGORY_CONFIG[category].label}</Label>
            <Toggle
              checked={visibleCategories[category]}
              disabled={!loadedCategories[category]}
              onClick={() => onToggle(category)}
            />
          </Item>
        ))}
      </Toggles>
      {errorMessage && <ErrorMessage role="alert">{errorMessage}</ErrorMessage>}
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
`;

const Toggles = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
`;

const Item = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const Label = styled.span`
  color: ${colors.textSecondary};
  font-size: 14px;
`;

const ErrorMessage = styled.p`
  margin: 0;
  color: ${colors.danger};
  font-size: 13px;
  font-weight: 600;
`;
