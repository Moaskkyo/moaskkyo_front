import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import RetroFrame from "./RetroFrame";
import { RETRO } from "./palette";
import { Cursor, Floppy, Folder, PixelPlus, RetroWindow, Sparkle } from "./stickers";

/** 사이드바 아래쪽: 폴더 창 위로 커서가 오가고 반짝이가 깜빡인다. */
export default function RetroScene() {
  return (
    <Scene aria-hidden="true">
      <Item style={{ left: 0, top: 10, width: 176 }}>
        <RetroFrame viewBox="0 0 176 112" shadow={3}>
          <RetroWindow x={0} y={0} width={176} height={112} bar={RETRO.magenta} body={RETRO.blue}>
            <rect x={150} y={22} width={18} height={84} fill={RETRO.gray} stroke={RETRO.ink} strokeWidth="1" />
            <rect x={152} y={30} width={14} height={22} fill="#FFFFFF" stroke={RETRO.ink} strokeWidth="1" />
          </RetroWindow>
        </RetroFrame>
      </Item>
      <Item style={{ left: 14, top: 40, width: 40 }}>
        <Folder width="100%" />
      </Item>
      <Item style={{ left: 66, top: 40, width: 40 }}>
        <Folder width="100%" face />
      </Item>
      <Item style={{ left: 14, top: 84, width: 40 }}>
        <Folder width="100%" face />
      </Item>
      <Item style={{ left: 66, top: 84, width: 40 }}>
        <Folder width="100%" />
      </Item>
      <Move style={{ left: 72, top: 56, width: 16 }}>
        <Cursor width="100%" />
      </Move>
      <Item style={{ right: 0, bottom: 4, width: 44, rotate: "8deg" }}>
        <Floppy width="100%" />
      </Item>
      <Blink style={{ right: 10, top: 0, width: 30 }} $delay={0}>
        <Sparkle width="100%" />
      </Blink>
      <Blink style={{ right: 50, top: 64, width: 13 }} $delay={0.6}>
        <PixelPlus width="100%" />
      </Blink>
    </Scene>
  );
}

const move = keyframes`
  0% { translate: 0 0; }
  30% { translate: -50px 30px; }
  60% { translate: -10px 44px; }
  100% { translate: 0 0; }
`;

const blink = keyframes`
  0%, 100% { opacity: 1; scale: 1; }
  50% { opacity: 0.2; scale: 0.7; }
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

const Item = styled.div`
  position: absolute;
  line-height: 0;
`;

const Move = styled(Item)`
  animation: ${move} 5s steps(20) infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Blink = styled(Item)<{ $delay: number }>`
  animation: ${blink} 1.6s steps(4) ${({ $delay }) => $delay}s infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
