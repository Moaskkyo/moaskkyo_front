import styled from "@emotion/styled";
import type { MealType } from "../../model/type";
import { colors } from "@/shared/styles/colors";

interface WeekCurrentProps {
  week: string;
  type: MealType;
}

export default function WeekCurrent({ week, type }: WeekCurrentProps) {
  return (
    <Text>
      {week} · {type}
    </Text>
  );
}

const Text = styled.div`
  color: ${colors.primaryStrong};
  font-size: 14px;
  font-weight: bold;
  padding: 12px 14px;
  background-color: ${colors.primaryTint};
  border-radius: 999px;
  width: 120px;
  display: flex;
  justify-content: center;
  align-items: center;
`;
