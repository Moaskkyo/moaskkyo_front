import styled from "@emotion/styled";
import type { CurrentLabel, Dish, OtherMonth } from "../../model/type";
import { MEAL_EMPTY_TEXT } from "../../model/message";
import { colors } from "@/shared/styles/colors";
import { toDayLabel } from "../../utils/date";

interface MonthDayProps {
  date: Date;
  dishes: Dish[];
  otherMonth?: OtherMonth;
  currentLabel?: CurrentLabel;
  isPending: boolean;
}

export default function MonthDay({
  date,
  dishes,
  otherMonth,
  currentLabel,
  isPending,
}: MonthDayProps) {
  const isOtherMonth = otherMonth !== undefined;
  const isCurrent = currentLabel !== undefined;

  return (
    <Cell $isOtherMonth={isOtherMonth} $isCurrent={isCurrent}>
      <DayNumber $isOtherMonth={isOtherMonth} $isCurrent={isCurrent}>
        {date.getDate()}
        {currentLabel && ` · ${currentLabel}`}
      </DayNumber>
      {otherMonth && <Muted>{otherMonth}</Muted>}
      {!otherMonth && dishes.length > 0 && (
        <Dishes tabIndex={0} aria-label={`${toDayLabel(date)} 급식 메뉴`}>
          {dishes.map(({ name }) => name).join(" · ")}
        </Dishes>
      )}
      {!otherMonth && dishes.length === 0 && !isPending && (
        <Muted>{MEAL_EMPTY_TEXT}</Muted>
      )}
    </Cell>
  );
}

const Cell = styled.div<{ $isOtherMonth: boolean; $isCurrent: boolean }>`
  display: flex;
  flex-direction: column;
  min-width: 0;
  height: 140px;
  padding: 12px;
  overflow: hidden;
  background-color: ${({ $isOtherMonth, $isCurrent }) =>
    $isCurrent ? colors.primarySoft : $isOtherMonth ? colors.surfaceMuted : colors.surface};
  outline: ${({ $isCurrent }) => ($isCurrent ? "2px solid ${colors.accent}" : "none")};
  outline-offset: -2px;
  box-sizing: border-box;
`;

const DayNumber = styled.div<{ $isOtherMonth: boolean; $isCurrent: boolean }>`
  flex-shrink: 0;
  font-size: 14px;
  font-weight: bold;
  color: ${({ $isOtherMonth, $isCurrent }) =>
    $isCurrent ? colors.primary : $isOtherMonth ? colors.textMuted : colors.text};
  margin-bottom: 8px;
`;

const Dishes = styled.div`
  min-height: 0;
  overflow-y: auto;
  overflow-wrap: anywhere;
  overscroll-behavior-y: contain;
  font-size: 14px;
  line-height: 1.5;
  color: ${colors.textSecondary};

  &:focus-visible {
    outline: 2px solid ${colors.primary};
    outline-offset: -2px;
  }
`;

const Muted = styled.div`
  font-size: 14px;
  color: ${colors.textDisabled};
`;
