import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import { Bat } from "@/shared/halloween";

/** 박쥐마다 높이·크기·속도·출발 시각을 다르게 해서 무리 지어 날지 않게 한다. */
const BATS = [
  { top: "14%", size: 46, duration: 16, delay: 0, reverse: false },
  { top: "32%", size: 30, duration: 22, delay: 6, reverse: true },
  { top: "58%", size: 38, duration: 19, delay: 11, reverse: false },
  { top: "22%", size: 24, duration: 26, delay: 15, reverse: true },
];

/** 박쥐가 화면을 가로질러 파닥이며 날아간다. */
export default function FlyingBats() {
  return (
    <Sky aria-hidden="true">
      {BATS.map(({ top, size, duration, delay, reverse }) => (
        <Track
          key={`${top}-${duration}`}
          style={{ top, animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
          $reverse={reverse}
        >
          <Bob>
            <Flap>
              <Bat width={size} />
            </Flap>
          </Bob>
        </Track>
      ))}
    </Sky>
  );
}

const flyRight = keyframes`
  from { transform: translateX(-12vw); }
  to { transform: translateX(112vw); }
`;

const flyLeft = keyframes`
  from { transform: translateX(112vw); }
  to { transform: translateX(-12vw); }
`;

const bob = keyframes`
  from { translate: 0 -18px; }
  to { translate: 0 18px; }
`;

const flap = keyframes`
  0%, 100% { scale: 1 1; }
  50% { scale: 1 0.55; }
`;

const Sky = styled.div`
  position: fixed;
  inset: 0;
  z-index: 85;
  overflow: hidden;
  pointer-events: none;

  @media (prefers-reduced-motion: reduce) {
    display: none;
  }
`;

const Track = styled.div<{ $reverse: boolean }>`
  position: absolute;
  left: 0;
  line-height: 0;
  animation-name: ${({ $reverse }) => ($reverse ? flyLeft : flyRight)};
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  animation-fill-mode: backwards;
  /* 첫 출발 전에는 화면 밖에 있게 한다. */
  transform: translateX(-12vw);
`;

const Bob = styled.div`
  animation: ${bob} 1.4s ease-in-out infinite alternate;
`;

const Flap = styled.div`
  animation: ${flap} 0.32s ease-in-out infinite;
`;
