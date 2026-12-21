import styled from "@emotion/styled";
import { colors } from "@/shared/styles/colors";

interface DayChangeButtonProps {
  text: string;
  onClick: () => void;
}

export default function DayChangeButton({
  text,
  onClick,
}: DayChangeButtonProps) {
  return <Text onClick={onClick}>{text}</Text>;
}

const Text = styled.div`
  color: ${colors.textSecondary};
  font-size: 14px;
  background-color: ${colors.surface};
  border: 1px solid ${colors.border};
  border-radius: 12px;
  padding: 14px 16px;
  font-weight: bold;
  width: 76px;
  cursor: pointer;
`;
