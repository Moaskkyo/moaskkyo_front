import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import { ChristmasTree, GiftBox, GoldStar, Snowman } from "./stickers";

/** 사이드바 아래쪽 빈 곳을 채우는 작은 눈밭 장면 */
export default function ChristmasScene() {
  return (
    <Scene aria-hidden="true">
      <Sparkle style={{ left: 14, top: 6 }} $delay={0}>
        <GoldStar width={18} />
      </Sparkle>
      <Sparkle style={{ right: 22, top: 22 }} $delay={0.9}>
        <GoldStar width={13} />
      </Sparkle>
      <Sparkle style={{ left: 52, top: 40 }} $delay={1.6}>
        <GoldStar width={10} />
      </Sparkle>
      <SnowGround />
      <Item style={{ left: 2, bottom: 12, width: 64 }}>
        <Snowman width="100%" />
      </Item>
      <Item style={{ left: "50%", bottom: 16, width: 104, marginLeft: -48 }}>
        <ChristmasTree width="100%" />
      </Item>
      <Item style={{ right: 4, bottom: 10, width: 46 }}>
        <GiftBox width="100%" />
      </Item>
      <Item style={{ right: 40, bottom: 6, width: 30, transform: "rotate(-8deg)" }}>
        <GiftBox width="100%" />
      </Item>
    </Scene>
  );
}

const twinkle = keyframes`
  from { transform: scale(0.75) rotate(-8deg); opacity: 0.55; }
  to { transform: scale(1.1) rotate(8deg); opacity: 1; }
`;

const Scene = styled.div`
  position: relative;
  height: 168px;
  margin-bottom: 12px;
  pointer-events: none;

  /* 화면이 낮으면 메뉴와 겹치므로 숨긴다. */
  @media (max-height: 760px) {
    display: none;
  }
`;

const SnowGround = styled.div`
  position: absolute;
  left: -12px;
  right: -12px;
  bottom: 0;
  height: 40px;
  background: radial-gradient(
    60% 70% at 50% 70%,
    #ffffff 58%,
    rgba(214, 226, 238, 0.95) 70%,
    rgba(214, 226, 238, 0) 82%
  );
`;

const Item = styled.div`
  position: absolute;
  line-height: 0;
`;

const Sparkle = styled.div<{ $delay: number }>`
  position: absolute;
  line-height: 0;
  animation: ${twinkle} 1.6s ease-in-out ${({ $delay }) => $delay}s infinite alternate;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
