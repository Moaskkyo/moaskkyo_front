import type { ReactNode, SVGProps } from "react";
import { RETRO } from "./palette";
import RetroFrame from "./RetroFrame";

export type RetroProps = Omit<SVGProps<SVGSVGElement>, "viewBox" | "children">;


const INK = RETRO.ink;

/** Windows 95처럼 밝은 위·왼쪽, 어두운 아래·오른쪽 테두리를 가진 회색 판 */
export function Bevel({ x, y, width, height, fill = RETRO.gray }: { x: number; y: number; width: number; height: number; fill?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} fill={fill} stroke={INK} strokeWidth="1" />
      <path d={`M${x + 1} ${y + height - 1} V${y + 1} H${x + width - 1}`} stroke="#FFFFFF" strokeWidth="1.2" fill="none" />
      <path d={`M${x + 1.5} ${y + height - 1.5} H${x + width - 1.5} V${y + 1.5}`} stroke={RETRO.dark} strokeWidth="1.2" fill="none" />
    </g>
  );
}

/** 창 제목 줄 오른쪽의 _ □ × 단추 */
function TitleButtons({ right, y }: { right: number; y: number }) {
  return (
    <g>
      {[0, 1, 2].map((index) => {
        const x = right - 10 * (3 - index);
        return (
          <g key={index}>
            <Bevel x={x} y={y} width={9} height={8} />
            {index === 0 && <rect x={x + 2.5} y={y + 5} width={4} height={1.2} fill={INK} />}
            {index === 1 && <rect x={x + 2.5} y={y + 2} width={4} height={4} fill="none" stroke={INK} strokeWidth="1" />}
            {index === 2 && <path d={`M${x + 2.5} ${y + 2} l4 4 M${x + 6.5} ${y + 2} l-4 4`} stroke={INK} strokeWidth="1" />}
          </g>
        );
      })}
    </g>
  );
}

/** 회색 테두리와 색 제목 줄을 가진 창. 안쪽 그림은 children으로 그린다. */
export function RetroWindow({
  x,
  y,
  width,
  height,
  bar = RETRO.navy,
  body = "#FFFFFF",
  children,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  bar?: string;
  body?: string;
  children?: ReactNode;
}) {
  return (
    <g>
      <Bevel x={x} y={y} width={width} height={height} />
      <rect x={x + 3} y={y + 3} width={width - 6} height={12} fill={bar} />
      <rect x={x + 6} y={y + 8} width={Math.min(28, width / 3)} height={2} fill="#FFFFFF" opacity="0.85" />
      <TitleButtons right={x + width - 4} y={y + 5} />
      <rect x={x + 4} y={y + 18} width={width - 8} height={height - 22} fill={body} stroke={RETRO.dark} strokeWidth="1" />
      {children}
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* 아이콘                                                              */
/* ------------------------------------------------------------------ */

export function Computer(props: RetroProps) {
  return (
    <RetroFrame viewBox="0 0 64 64" {...props}>
      <rect x="6" y="4" width="52" height="40" fill="#E8E2CF" stroke={INK} strokeWidth="1.5" />
      <rect x="12" y="9" width="40" height="28" fill={RETRO.blue} stroke={INK} strokeWidth="1.2" />
      <path d="M32 14 L34 21 L41 23 L34 25 L32 32 L30 25 L23 23 L30 21 Z" fill={RETRO.gold} />
      <rect x="44" y="39" width="8" height="2" fill={RETRO.mint} />
      <rect x="22" y="44" width="20" height="6" fill="#D6CFB8" stroke={INK} strokeWidth="1.2" />
      <rect x="8" y="50" width="48" height="10" fill="#E8E2CF" stroke={INK} strokeWidth="1.5" />
      <g fill={RETRO.dark}>
        {[12, 18, 24, 30, 36, 42, 48].map((x) => (
          <rect key={x} x={x} y="53" width="4" height="2" />
        ))}
        <rect x="18" y="56.5" width="28" height="1.6" />
      </g>
    </RetroFrame>
  );
}

export function Folder({ face = false, ...props }: RetroProps & { face?: boolean }) {
  return (
    <RetroFrame viewBox="0 0 64 54" {...props}>
      <path d="M4 10 H24 L30 16 H58 V50 H4 Z" fill="#FFE14D" stroke={INK} strokeWidth="1.5" />
      <path d="M4 22 H60 L56 50 H4 Z" fill={RETRO.yellow} stroke={INK} strokeWidth="1.5" />
      <rect x="8" y="25" width="30" height="2" fill="#FFFFFF" />
      {face && (
        <g fill={RETRO.magenta}>
          <rect x="22" y="32" width="4" height="4" />
          <rect x="38" y="32" width="4" height="4" />
          <path d="M22 40 H26 V42 H38 V40 H42 V44 H22 Z" />
        </g>
      )}
    </RetroFrame>
  );
}

export function Floppy(props: RetroProps) {
  return (
    <RetroFrame viewBox="0 0 56 56" {...props}>
      <path d="M4 4 H46 L52 10 V52 H4 Z" fill={RETRO.blue} stroke={INK} strokeWidth="1.5" />
      <rect x="14" y="4" width="26" height="16" fill={RETRO.gray} stroke={INK} strokeWidth="1.2" />
      <rect x="30" y="7" width="6" height="10" fill={RETRO.navy} />
      <rect x="10" y="28" width="36" height="22" fill="#FFFFFF" stroke={INK} strokeWidth="1.2" />
      <g fill={RETRO.magenta}>
        <rect x="14" y="33" width="20" height="2" />
      </g>
      <g fill={RETRO.dark}>
        <rect x="14" y="39" width="26" height="1.5" />
        <rect x="14" y="44" width="18" height="1.5" />
      </g>
    </RetroFrame>
  );
}

export function Globe(props: RetroProps) {
  return (
    <RetroFrame viewBox="0 0 56 56" {...props}>
      <circle cx="28" cy="28" r="23" fill={RETRO.cyan} stroke={INK} strokeWidth="1.5" shapeRendering="geometricPrecision" />
      <g fill="#33C26B" stroke={INK} strokeWidth="1">
        <path d="M14 16 H24 V20 H28 V26 H22 V32 H16 V26 H12 V20 Z" />
        <path d="M32 12 H40 V16 H44 V24 H38 V20 H32 Z" />
        <path d="M30 32 H40 V36 H44 V42 H36 V46 H30 Z" />
      </g>
      <ellipse cx="28" cy="28" rx="27" ry="8" fill="none" stroke={RETRO.magenta} strokeWidth="2" strokeDasharray="5 3" shapeRendering="geometricPrecision" />
    </RetroFrame>
  );
}

export function Pencil(props: RetroProps) {
  return (
    <RetroFrame viewBox="0 0 56 56" {...props}>
      <g transform="rotate(-45 28 28)">
        <rect x="8" y="22" width="30" height="12" fill={RETRO.gold} stroke={INK} strokeWidth="1.5" />
        <rect x="8" y="26" width="30" height="2" fill="#FFF7B0" />
        <rect x="2" y="22" width="6" height="12" fill="#FF8FC0" stroke={INK} strokeWidth="1.5" />
        <path d="M38 22 L50 28 L38 34 Z" fill="#F2D3A0" stroke={INK} strokeWidth="1.5" />
        <path d="M46 26 L50 28 L46 30 Z" fill={INK} />
      </g>
    </RetroFrame>
  );
}

export function Gear(props: RetroProps) {
  return (
    <RetroFrame viewBox="0 0 56 56" {...props}>
      <g fill={RETRO.gray} stroke={INK} strokeWidth="1.5">
        {[0, 45, 90, 135].map((angle) => (
          <rect key={angle} x="23" y="2" width="10" height="52" transform={`rotate(${angle} 28 28)`} />
        ))}
      </g>
      <circle cx="28" cy="28" r="17" fill={RETRO.gray} stroke={INK} strokeWidth="1.5" shapeRendering="geometricPrecision" />
      <circle cx="28" cy="28" r="7" fill={RETRO.blue} stroke={INK} strokeWidth="1.5" shapeRendering="geometricPrecision" />
      <path d="M16 24 A13 13 0 0 1 24 15" fill="none" stroke="#FFFFFF" strokeWidth="2" shapeRendering="geometricPrecision" />
    </RetroFrame>
  );
}

/** 계단처럼 각진 화살표 커서 */
export function Cursor(props: RetroProps) {
  return (
    <RetroFrame viewBox="0 0 26 38" shadow={1.5} {...props}>
      <path
        d="M2 2 V30 H6 V28 H8 V32 H10 V36 H14 V32 H12 V28 H10 V24 H18 V22 H16 V20 H14 V18 H12 V16 H10 V14 H8 V12 H6 V10 H4 V2 Z"
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="miter"
      />
    </RetroFrame>
  );
}

/** 노란 네 꼭짓점 반짝이 */
export function Sparkle({ color = RETRO.gold, ...props }: RetroProps & { color?: string }) {
  return (
    <RetroFrame viewBox="0 0 40 40" shadow={0} {...props}>
      <path
        d="M20 0 C21 13 27 19 40 20 C27 21 21 27 20 40 C19 27 13 21 0 20 C13 19 19 13 20 0 Z"
        fill={color}
        stroke={INK}
        strokeWidth="1.2"
        shapeRendering="geometricPrecision"
      />
    </RetroFrame>
  );
}

/** 픽셀 십자 반짝이 */
export function PixelPlus({ color = RETRO.magenta, ...props }: RetroProps & { color?: string }) {
  return (
    <RetroFrame viewBox="0 0 15 15" shadow={0} {...props}>
      <g fill={color}>
        <rect x="6" y="0" width="3" height="5" />
        <rect x="6" y="10" width="3" height="5" />
        <rect x="0" y="6" width="5" height="3" />
        <rect x="10" y="6" width="5" height="3" />
        <rect x="6" y="6" width="3" height="3" />
      </g>
    </RetroFrame>
  );
}
