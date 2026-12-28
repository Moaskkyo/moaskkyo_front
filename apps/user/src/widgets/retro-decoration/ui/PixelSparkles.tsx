import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import { PixelPlus, RETRO, Sparkle } from "@/shared/retro";

type Twinkle = { kind: "sparkle" | "plus"; left: string; top: string; size: number; delay: number; color: string };

/** 화면 여기저기서 깜빡이는 반짝이. 글씨를 가리지 않게 가장자리 위주로 둔다. */
const TWINKLES: Twinkle[] = [
  { kind: "sparkle", left: "17.6%", top: "32%", size: 22, delay: 0, color: RETRO.gold },
  { kind: "plus", left: "47%", top: "9%", size: 12, delay: 0.5, color: RETRO.magenta },
  { kind: "sparkle", left: "96%", top: "18%", size: 26, delay: 1.1, color: RETRO.gold },
  { kind: "plus", left: "17.5%", top: "58%", size: 12, delay: 0.8, color: RETRO.blue },
  { kind: "sparkle", left: "98%", top: "52%", size: 16, delay: 1.6, color: RETRO.mint },
  { kind: "plus", left: "60%", top: "97%", size: 12, delay: 0.3, color: RETRO.magenta },
  { kind: "sparkle", left: "35%", top: "96%", size: 18, delay: 1.3, color: RETRO.gold },
];

export default function PixelSparkles() {
  return (
    <Layer aria-hidden="true">
      {TWINKLES.map(({ kind, left, top, size, delay, color }) => (
        <Item key={`${left}-${top}`} style={{ left, top, width: size, animationDelay: `${delay}s` }}>
          {kind === "sparkle" ? <Sparkle width="100%" color={color} /> : <PixelPlus width="100%" color={color} />}
        </Item>
      ))}
    </Layer>
  );
}

const blink = keyframes`
  0%, 100% { opacity: 1; scale: 1; }
  50% { opacity: 0.15; scale: 0.6; }
`;

const Layer = styled.div`
  position: fixed;
  inset: 0;
  z-index: 85;
  overflow: hidden;
  pointer-events: none;
`;

const Item = styled.div`
  position: absolute;
  line-height: 0;
  translate: -50% -50%;
  animation: ${blink} 1.8s steps(4) infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
