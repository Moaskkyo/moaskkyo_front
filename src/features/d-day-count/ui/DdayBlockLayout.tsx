import styled from "@emotion/styled";
import type { ReactNode } from "react";
import { colors } from "@/shared/styles/colors";

interface DdayBlockLayoutProps {
  title: string;
  height: number;
  DayCountDown?: number;
  time?: ReactNode;
  text: string;
  background?: string;
}

export default function DdayBlockLayout({
  title,
  height,
  DayCountDown,
  text,
  time,
  background,
}: DdayBlockLayoutProps) {
  return (
    <Wrapper
      $height={height}
      $dayCountDown={DayCountDown}
      $background={background}
    >
      <Title>{title}까지</Title>
      {DayCountDown !== undefined ? (
        <Time>{DayCountDown > 0 ? `D-${DayCountDown}` : "D-DAY"}</Time>
      ) : (
        <VacationTime>{time}</VacationTime>
      )}
      <Text>{text}</Text>
    </Wrapper>
  );
}

const VacationTime = styled.div`
  font-size: 80px;
  font-weight: bold;
`;

const Wrapper = styled.div<{
  $height: number;
  $dayCountDown?: number;
  $background?: string;
}>`
  padding: 20px;
  display: flex;
  min-width: 0;
  width: 100%;
  height: ${({ $height }) => $height}px;
  flex-direction: column;
  border-radius: 16px;
  border: 1px solid ${colors.border};
  background: ${({ $background }) => $background ?? "transparent"};
  gap: ${({ $dayCountDown }) => ($dayCountDown !== undefined ? "8px" : "16px")};
  justify-content: space-between;

  html:is([data-theme="light"], [data-theme="dark"], [data-theme="peach"], [data-theme="matcha"], [data-theme="angel"], [data-theme="allBlack"], [data-theme="blackGold"]) & {
    background: ${({ $background }) => $background ?? colors.surface};
  }
`;

const Title = styled.div`
  font-size: 18px;
  font-weight: bold;
`;

const Time = styled.div`
  color: ${colors.primary};
  font-size: 64px;
  font-weight: bold;
`;

const Text = styled.div`
  color: ${colors.textSubtle};
  font-size: 14px;
`;
