import styled from "@emotion/styled";
import { WEEKDAY_LABELS } from "@/shared/lib/date";
import { Card, CardDescription, CardTitle } from "@/shared/SettingCard";
import { colors } from "@/shared/styles/colors";
import { showToast } from "@/shared/ui/toast";
import { SCHOOL_DAYS, useHomeTimeStore } from "../model/homeTimeStore";

/** 요일별 하교(귀가) 시간을 등록한다. 등록하지 않은 요일은 홈에 남은 시간이 보이지 않는다. */
export default function HomeTimeCard() {
  const times = useHomeTimeStore((state) => state.times);
  const setTime = useHomeTimeStore((state) => state.setTime);

  return (
    <Card>
      <CardTitle>하교 시간</CardTitle>
      <CardDescription>요일별 하교 시간을 등록하면 홈에서 남은 시간을 볼 수 있어요</CardDescription>
      <List>
        {SCHOOL_DAYS.map((day) => {
          const label = `${WEEKDAY_LABELS[day]}요일`;
          const value = times[day] ?? "";
          return (
            <Row key={day}>
              <DayLabel htmlFor={`home-time-${day}`}>{label}</DayLabel>
              <TimeInput
                id={`home-time-${day}`}
                type="time"
                value={value}
                onChange={(event) => {
                  const next = event.target.value || null;
                  setTime(day, next);
                  showToast(next ? `${label} 하교 시간이 수정되었습니다!` : `${label} 하교 시간이 삭제되었습니다!`);
                }}
              />
              <ClearButton
                type="button"
                disabled={!value}
                aria-label={`${label} 하교 시간 지우기`}
                onClick={() => {
                  setTime(day, null);
                  showToast(`${label} 하교 시간이 삭제되었습니다!`);
                }}
              >
                지우기
              </ClearButton>
            </Row>
          );
        })}
      </List>
    </Card>
  );
}

const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 16px 0 0;
  padding: 0;
  list-style: none;
`;

const Row = styled.li`
  display: grid;
  grid-template-columns: 64px minmax(0, 200px) auto;
  align-items: center;
  gap: 12px;
`;

const DayLabel = styled.label`
  color: ${colors.textSecondary};
  font-size: 15px;
  font-weight: 600;
`;

const TimeInput = styled.input`
  height: 44px;
  padding: 0 12px;
  border: 1px solid ${colors.borderStrong};
  border-radius: 12px;
  color: ${colors.text};
  font-size: 15px;
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: ${colors.primary};
    box-shadow: 0 0 0 1px ${colors.primary};
  }
`;

const ClearButton = styled.button`
  justify-self: start;
  padding: 8px;
  border: none;
  background: none;
  color: ${colors.textSecondary};
  font-size: 13px;
  font-family: inherit;
  cursor: pointer;

  &:hover:not(:disabled) {
    color: ${colors.danger};
  }

  &:disabled {
    color: ${colors.textDisabled};
    cursor: default;
  }
`;
