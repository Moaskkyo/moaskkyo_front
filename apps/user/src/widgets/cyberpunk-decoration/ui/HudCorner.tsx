import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import { HudPanel } from "@/shared/cyberpunk";

/** 화면 오른쪽 아래의 HUD 상태창. 레이더가 돌고 그래프가 출렁인다. */
export default function HudCorner() {
  return (
    <Wrapper aria-hidden="true">
      <HudPanel width={220} height={130} />
    </Wrapper>
  );
}

const sweep = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const wave = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(6px); }
`;

const flicker = keyframes`
  0%, 40%, 44%, 100% { opacity: 1; }
  42% { opacity: 0.2; }
`;

const Wrapper = styled.div`
  position: fixed;
  right: 16px;
  bottom: 14px;
  z-index: 80;
  line-height: 0;
  pointer-events: none;
  animation: ${flicker} 5s steps(1) infinite;

  .hud-sweep {
    animation: ${sweep} 3s linear infinite;
  }

  .hud-wave {
    animation: ${wave} 2s ease-in-out infinite;
  }

  .neon-flicker {
    animation: ${flicker} 1.4s steps(1) infinite;
  }

  @media (max-width: 960px) {
    display: none;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;

    .hud-sweep,
    .hud-wave,
    .neon-flicker {
      animation: none;
    }
  }
`;
