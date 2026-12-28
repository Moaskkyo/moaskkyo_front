import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";

/** 화면 전체에 옅은 주사선을 깔고, 가끔 가장자리에 글리치 노이즈가 번쩍인다. */
export default function Scanlines() {
  return (
    <>
      <Lines aria-hidden="true" />
      <Glitch aria-hidden="true" style={{ top: "18%", right: 0, width: 90, animationDelay: "0s" }} />
      <Glitch aria-hidden="true" style={{ top: "63%", left: 240, width: 70, animationDelay: "2.3s" }} />
      <Glitch aria-hidden="true" style={{ top: "86%", right: "30%", width: 110, animationDelay: "4.1s" }} />
    </>
  );
}

const glitch = keyframes`
  0%, 90%, 100% { opacity: 0; transform: translateX(0); }
  91% { opacity: 0.9; transform: translateX(-12px); }
  93% { opacity: 0.4; transform: translateX(8px); }
  95% { opacity: 0.8; transform: translateX(-4px); }
`;

const Lines = styled.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  pointer-events: none;
  background: repeating-linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.035) 0px,
    rgba(255, 255, 255, 0.035) 1px,
    transparent 1px,
    transparent 3px
  );
`;

const Glitch = styled.div`
  position: fixed;
  z-index: 95;
  height: 10px;
  pointer-events: none;
  opacity: 0;
  background: repeating-linear-gradient(
    90deg,
    #f03bd8 0 6px,
    transparent 6px 9px,
    #3ef0ff 9px 13px,
    transparent 13px 18px,
    #ffe14d 18px 20px,
    transparent 20px 26px
  );
  box-shadow: 0 4px 0 rgba(62, 240, 255, 0.4);
  animation: ${glitch} 6s steps(1) infinite;

  @media (prefers-reduced-motion: reduce) {
    display: none;
  }
`;
