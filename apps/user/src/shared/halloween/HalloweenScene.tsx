import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import { BlackCat, MapleLeaf } from "./autumn";
import { Bat, Candy, Ghost, Moon, Pumpkin } from "./stickers";

/** 사이드바 아래쪽 빈 곳을 채우는 달밤 호박밭 장면 */
export default function HalloweenScene() {
  return (
    <Scene aria-hidden="true">
      <Item style={{ right: 6, top: 0, width: 70 }}>
        <Moon width="100%" />
      </Item>
      <Flap style={{ left: 18, top: 14, width: 34 }} $delay={0}>
        <Bat width="100%" />
      </Flap>
      <Flap style={{ right: 70, top: 44, width: 24 }} $delay={0.4}>
        <Bat width="100%" />
      </Flap>
      <Hill />
      <Float style={{ left: 4, bottom: 34, width: 54 }}>
        <Ghost width="100%" />
      </Float>
      <Item style={{ left: "50%", bottom: 10, width: 92, marginLeft: -40 }}>
        <Pumpkin width="100%" />
      </Item>
      <Item style={{ right: 0, bottom: 6, width: 46 }}>
        <BlackCat width="100%" />
      </Item>
      <Item style={{ right: 40, bottom: 2, width: 20, transform: "rotate(24deg)" }}>
        <MapleLeaf width="100%" tone="gold" />
      </Item>
      <Item style={{ left: 50, bottom: 4, width: 40, transform: "rotate(-14deg)" }}>
        <Candy width="100%" color="purple" />
      </Item>
    </Scene>
  );
}

const float = keyframes`
  from { translate: 0 0; }
  to { translate: 0 -10px; }
`;

const flap = keyframes`
  0%, 100% { transform: scaleY(1) translateY(0); }
  50% { transform: scaleY(0.7) translateY(-3px); }
`;

const Scene = styled.div`
  position: relative;
  height: 168px;
  margin-bottom: 12px;
  pointer-events: none;

  @media (max-height: 760px) {
    display: none;
  }
`;

const Hill = styled.div`
  position: absolute;
  left: -12px;
  right: -12px;
  bottom: 0;
  height: 44px;
  background: radial-gradient(
    62% 80% at 50% 100%,
    #2e1d44 60%,
    rgba(46, 29, 68, 0.6) 72%,
    rgba(46, 29, 68, 0) 84%
  );
`;

const Item = styled.div`
  position: absolute;
  line-height: 0;
`;

const Float = styled(Item)`
  animation: ${float} 2.4s ease-in-out infinite alternate;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Flap = styled(Item)<{ $delay: number }>`
  animation: ${flap} 0.5s ease-in-out ${({ $delay }) => $delay}s infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
