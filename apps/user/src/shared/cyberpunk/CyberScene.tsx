import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import { NeonCity } from "./stickers";

/** 사이드바 아래쪽: 창마다 불이 깜빡이는 네온 도시 */
export default function CyberScene() {
  return (
    <Scene aria-hidden="true">
      <NeonCity width="100%" height="100%" />
    </Scene>
  );
}

const flicker = keyframes`
  0%, 18%, 22%, 62%, 64%, 100% { opacity: 1; }
  20%, 63% { opacity: 0.15; }
`;

const Scene = styled.div`
  height: 156px;
  margin: 0 -4px 12px;
  line-height: 0;
  pointer-events: none;

  .neon-flicker {
    animation: ${flicker} 3.2s steps(1) infinite;
  }

  @media (max-height: 760px) {
    display: none;
  }

  @media (prefers-reduced-motion: reduce) {
    .neon-flicker {
      animation: none;
    }
  }
`;
