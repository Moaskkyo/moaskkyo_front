import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import { Coral, Crab, Fish, Seaweed, Shell, Starfish } from "./stickers";

/** 사이드바 아래쪽: 해초가 하늘거리고 물고기가 헤엄치는 바닷속 */
export default function OceanScene() {
  return (
    <Scene aria-hidden="true">
      <Sway style={{ left: 2, bottom: 12, width: 24 }} $delay={0}>
        <Seaweed width="100%" />
      </Sway>
      <Sway style={{ left: 22, bottom: 10, width: 18, height: 60 }} $delay={0.8}>
        <Seaweed width="100%" height="100%" />
      </Sway>
      <Sway style={{ right: 6, bottom: 10, width: 22 }} $delay={0.4}>
        <Seaweed width="100%" />
      </Sway>
      <Item style={{ left: 54, bottom: 14, width: 56 }}>
        <Coral width="100%" />
      </Item>
      <Item style={{ left: 104, bottom: 12, width: 40 }}>
        <Coral width="100%" color="#B08BF5" />
      </Item>
      <Sand />
      <Item style={{ left: 40, bottom: 4, width: 30, rotate: "-12deg" }}>
        <Starfish width="100%" />
      </Item>
      <Item style={{ left: 150, bottom: 6, width: 40 }}>
        <Crab width="100%" />
      </Item>
      <Item style={{ left: 104, bottom: 0, width: 26 }}>
        <Shell width="100%" />
      </Item>
      <Swim style={{ left: 30, top: 14, width: 50 }} $delay={0}>
        <Fish width="100%" />
      </Swim>
      <Swim style={{ left: 120, top: 34, width: 36 }} $delay={1.2}>
        <Fish width="100%" color="blue" />
      </Swim>
      <Bubble style={{ left: 64, top: 6 }} />
      <Bubble style={{ left: 72, top: 20, width: 5, height: 5 }} />
      <Bubble style={{ left: 160, top: 18 }} />
    </Scene>
  );
}

const sway = keyframes`
  from { rotate: -6deg; }
  to { rotate: 6deg; }
`;

const swim = keyframes`
  0%, 100% { translate: 0 0; }
  50% { translate: -14px -6px; }
`;

const rise = keyframes`
  from { translate: 0 0; opacity: 0.9; }
  to { translate: 0 -30px; opacity: 0; }
`;

const Scene = styled.div`
  position: relative;
  height: 160px;
  margin-bottom: 12px;
  pointer-events: none;

  @media (max-height: 760px) {
    display: none;
  }
`;

const Sand = styled.div`
  position: absolute;
  left: -12px;
  right: -12px;
  bottom: 0;
  height: 26px;
  background: radial-gradient(70% 100% at 50% 100%, #f5e3bf 60%, rgba(245, 227, 191, 0) 85%);
`;

const Item = styled.div`
  position: absolute;
  line-height: 0;
`;

const Sway = styled(Item)<{ $delay: number }>`
  transform-origin: 50% 100%;
  animation: ${sway} 2.6s ease-in-out ${({ $delay }) => $delay}s infinite alternate;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Swim = styled(Item)<{ $delay: number }>`
  animation: ${swim} 4s ease-in-out ${({ $delay }) => $delay}s infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Bubble = styled.span`
  position: absolute;
  width: 8px;
  height: 8px;
  border: 1.5px solid rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.25);
  animation: ${rise} 2.8s ease-in infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
