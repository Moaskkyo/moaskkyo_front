import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import { Dewdrop, Lily, Rose, SilverStar } from "./stickers";

/** 사이드바 아래쪽: 안개 속 백합과 장미, 은색 별과 물방울 */
export default function PrincessScene() {
  return (
    <Scene aria-hidden="true">
      <Mist />
      <Item style={{ left: -18, bottom: 26, width: 92, filter: "blur(2.5px)", opacity: 0.7 }}>
        <Lily width="100%" />
      </Item>
      <Item style={{ left: 54, bottom: 4, width: 108, rotate: "18deg" }}>
        <Lily width="100%" />
      </Item>
      <Item style={{ left: 8, bottom: 0, width: 50 }}>
        <Rose width="100%" />
      </Item>
      <Item style={{ right: -4, bottom: 18, width: 44, rotate: "-14deg" }}>
        <Rose width="100%" leaves={false} />
      </Item>
      <Twinkle style={{ left: 22, top: 6, width: 18 }} $delay={0}>
        <SilverStar width="100%" />
      </Twinkle>
      <Twinkle style={{ right: 26, top: 22, width: 14 }} $delay={0.9}>
        <SilverStar width="100%" />
      </Twinkle>
      <Twinkle style={{ left: 120, top: 0, width: 11 }} $delay={1.6}>
        <SilverStar width="100%" />
      </Twinkle>
      <Item style={{ left: 150, bottom: 64, width: 12 }}>
        <Dewdrop width="100%" />
      </Item>
      <Item style={{ left: 40, bottom: 66, width: 8 }}>
        <Dewdrop width="100%" />
      </Item>
    </Scene>
  );
}

const twinkle = keyframes`
  0%, 100% { opacity: 0.35; scale: 0.85; }
  50% { opacity: 1; scale: 1; }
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

const Mist = styled.div`
  position: absolute;
  inset: 10px -12px -6px;
  background: radial-gradient(60% 60% at 50% 70%, rgba(255, 255, 255, 0.7), rgba(255, 255, 255, 0) 75%);
`;

const Item = styled.div`
  position: absolute;
  line-height: 0;
`;

const Twinkle = styled(Item)<{ $delay: number }>`
  animation: ${twinkle} 2.8s ease-in-out ${({ $delay }) => $delay}s infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
