import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import { useEffect, useState } from "react";
import { NEON } from "@/shared/cyberpunk";

const formatTime = (date: Date) =>
  [date.getHours(), date.getMinutes(), date.getSeconds()].map((value) => String(value).padStart(2, "0")).join(":");

/** 페이지 맨 위: 각진 네온 HUD 띠와 터미널 상태 글씨, 실제 시각 */
export default function HudHeader() {
  const [time, setTime] = useState(() => formatTime(new Date()));

  useEffect(() => {
    const timer = window.setInterval(() => setTime(formatTime(new Date())), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <Wrapper aria-hidden="true">
      <Frame viewBox="0 0 1000 50" preserveAspectRatio="none">
        <path d="M0 0 H1000 V22 H760 L740 42 H300 L284 30 H0 Z" fill="rgba(10, 6, 18, 0.85)" />
        <path d="M0 30 H284 L300 42 H740 L760 22 H1000" fill="none" stroke={NEON.magenta} strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <path d="M312 48 H728" stroke={NEON.cyan} strokeWidth="1" vectorEffect="non-scaling-stroke" opacity="0.6" />
      </Frame>
      <Status>
        <span>//SYSTEM STATUS: <Online>ONLINE</Online></span>
        <span>//NETWORK GRID: ACTIVE</span>
        <span>//TIME: {time}</span>
      </Status>
      <Stripes>
        {[0, 1, 2, 3, 4, 5].map((index) => (
          <Stripe key={index} />
        ))}
      </Stripes>
    </Wrapper>
  );
}

const blink = keyframes`
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0.35; }
`;

const Wrapper = styled.div`
  position: relative;
  height: 82px;
  margin: calc(-1 * var(--main-inset)) calc(-1 * var(--main-inset)) 0;
  pointer-events: none;
  user-select: none;
`;

const Frame = styled.svg`
  position: absolute;
  inset: 0 0 auto;
  width: 100%;
  height: 50px;
  filter: drop-shadow(0 0 6px rgba(240, 59, 216, 0.6));
`;

const Status = styled.div`
  position: absolute;
  top: 6px;
  left: 20px;
  display: flex;
  gap: 24px;
  color: ${NEON.cyan};
  font-family: ui-monospace, "SF Mono", Menlo, monospace;
  font-size: 12px;
  letter-spacing: 1px;
  text-shadow: 0 0 6px rgba(62, 240, 255, 0.8);
`;

const Online = styled.b`
  color: ${NEON.pink};
  text-shadow: 0 0 6px rgba(255, 107, 230, 0.9);
  animation: ${blink} 1.2s steps(1) infinite;
`;

const Stripes = styled.div`
  position: absolute;
  top: 6px;
  right: 24px;
  display: flex;
  gap: 4px;
`;

const Stripe = styled.span`
  width: 7px;
  height: 12px;
  background-color: ${NEON.magenta};
  transform: skewX(-30deg);
  box-shadow: 0 0 6px ${NEON.magenta};
`;
