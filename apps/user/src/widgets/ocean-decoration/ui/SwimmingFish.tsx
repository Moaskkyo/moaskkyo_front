import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import { Fish } from "@/shared/ocean";

type FishColor = "orange" | "blue" | "yellow";

/** 화면을 오른쪽에서 왼쪽으로 가로지르는 물고기 떼 */
const SCHOOL: { color: FishColor; top: string; size: number; duration: number; delay: number }[] = [
  { color: "orange", top: "34%", size: 46, duration: 26, delay: 0 },
  { color: "blue", top: "38%", size: 30, duration: 26, delay: 0.8 },
  { color: "yellow", top: "68%", size: 38, duration: 32, delay: 12 },
  { color: "blue", top: "18%", size: 26, duration: 22, delay: 20 },
];

export default function SwimmingFish() {
  return (
    <Sea aria-hidden="true">
      {SCHOOL.map(({ color, top, size, duration, delay }) => (
        <Swim key={`${top}-${delay}`} style={{ top, animationDuration: `${duration}s`, animationDelay: `${delay}s` }}>
          <Wiggle>
            <Fish width={size} color={color} />
          </Wiggle>
        </Swim>
      ))}
    </Sea>
  );
}

const cross = keyframes`
  from { transform: translateX(105vw); }
  to { transform: translateX(-10vw); }
`;

const wiggle = keyframes`
  0%, 100% { translate: 0 0; rotate: -3deg; }
  50% { translate: 0 -10px; rotate: 3deg; }
`;

const Sea = styled.div`
  position: fixed;
  inset: 0;
  z-index: 85;
  overflow: hidden;
  pointer-events: none;

  @media (prefers-reduced-motion: reduce) {
    display: none;
  }
`;

const Swim = styled.div`
  position: absolute;
  left: 0;
  line-height: 0;
  transform: translateX(105vw);
  opacity: 0.9;
  animation-name: ${cross};
  animation-timing-function: linear;
  animation-iteration-count: infinite;
`;

const Wiggle = styled.div`
  animation: ${wiggle} 2.4s ease-in-out infinite;
`;
