import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import { Bevel, Cursor, Folder, RETRO, RetroFrame, RetroWindow, Sparkle } from "@/shared/retro";

/** 화면 오른쪽 아래: 겹겹이 뜬 대화상자와 노란 폴더, 확인 단추를 누르려는 커서 */
export default function DesktopPile() {
  return (
    <Wrapper aria-hidden="true">
      <RetroFrame viewBox="0 0 210 150" width={210} height={150} shadow={3}>
        {[0, 1, 2].map((index) => (
          <g key={index}>
            <rect x={14 + index * 12} y={8 + index * 12} width={120} height={66} fill={RETRO.blue} stroke={RETRO.mint} strokeWidth="2" />
            <rect x={14 + index * 12} y={8 + index * 12} width={120} height={10} fill={RETRO.navy} />
          </g>
        ))}
        <RetroWindow x={50} y={58} width={150} height={78} bar={RETRO.magenta} body={RETRO.gray}>
          <rect x={68} y={84} width={56} height={3} fill={RETRO.ink} />
          <rect x={128} y={84} width={30} height={3} fill={RETRO.ink} />
          <text x={164} y={88} fontSize="10" fontWeight="700" fill={RETRO.ink}>?</text>
          <Bevel x={96} y={102} width={58} height={20} />
          <text x={125} y={116} fontSize="10" fontWeight="700" textAnchor="middle" fill={RETRO.ink}>OK</text>
        </RetroWindow>
      </RetroFrame>
      <FolderSpot>
        <Folder width={60} face />
      </FolderSpot>
      <CursorSpot>
        <Cursor width={22} />
      </CursorSpot>
      <SparkSpot>
        <Sparkle width={34} />
      </SparkSpot>
    </Wrapper>
  );
}

const bob = keyframes`
  from { translate: 0 0; }
  to { translate: 0 -6px; }
`;

const click = keyframes`
  0%, 70%, 100% { translate: 0 0; }
  80% { translate: 2px 2px; }
`;

const twinkle = keyframes`
  0%, 100% { opacity: 1; scale: 1; }
  50% { opacity: 0.3; scale: 0.7; }
`;

const Wrapper = styled.div`
  position: fixed;
  right: 16px;
  bottom: 10px;
  z-index: 80;
  width: 210px;
  height: 150px;
  line-height: 0;
  pointer-events: none;
  animation: ${bob} 2.4s steps(6) infinite alternate;

  @media (max-width: 960px) {
    display: none;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const FolderSpot = styled.div`
  position: absolute;
  left: -22px;
  bottom: 0;
`;

const CursorSpot = styled.div`
  position: absolute;
  left: 140px;
  top: 108px;
  animation: ${click} 1.6s steps(2) infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const SparkSpot = styled.div`
  position: absolute;
  right: -6px;
  top: -18px;
  animation: ${twinkle} 1.6s steps(4) infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
