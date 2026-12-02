import styled from "@emotion/styled";
import { colors } from "@/shared/styles/colors";

export interface SegmentTabOption<T extends string> {
  value: T;
  label: string;
}

interface SegmentTabsProps<T extends string> {
  options: readonly SegmentTabOption<T>[];
  selected: T;
  /** 없으면 표시용으로만 그리고 클릭해도 아무 동작을 하지 않는다. */
  onChange?: (value: T) => void;
  itemWidth?: string;
}

export default function SegmentTabs<T extends string>({
  options,
  selected,
  onChange,
  itemWidth = "160px",
}: SegmentTabsProps<T>) {
  return (
    <Wrapper role="tablist">
      {options.map((option) => (
        <Tab
          key={option.value}
          type="button"
          role="tab"
          aria-selected={option.value === selected}
          $width={itemWidth}
          $selected={option.value === selected}
          $interactive={Boolean(onChange)}
          onClick={() => onChange?.(option.value)}
        >
          {option.label}
        </Tab>
      ))}
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: inline-flex;
  gap: 4px;
  padding: 4px;
  background-color: #f1f5f9;
  border-radius: 14px;
`;

const Tab = styled.button<{
  $width: string;
  $selected: boolean;
  $interactive: boolean;
}>`
  width: ${({ $width }) => $width};
  height: 40px;
  font-size: 16px;
  font-weight: bold;
  color: ${({ $selected }) => ($selected ? colors.primary : "#475569")};
  background-color: ${({ $selected }) => ($selected ? colors.surface : "transparent")};
  border: 1px solid ${({ $selected }) => ($selected ? colors.border : "transparent")};
  border-radius: 12px;
  cursor: ${({ $interactive }) => ($interactive ? "pointer" : "default")};
`;
