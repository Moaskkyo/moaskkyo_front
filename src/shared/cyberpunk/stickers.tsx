import type { SVGProps } from "react";
import NeonFrame from "./NeonFrame";
import { NEON } from "./palette";

export type NeonProps = Omit<SVGProps<SVGSVGElement>, "viewBox" | "children">;

interface LineIconProps extends NeonProps {
  color?: string;
}

/** 네온관처럼 선 하나로 그린 아이콘의 공통 틀 */
function LineIcon({ d, color = NEON.cyan, accent, ...props }: LineIconProps & { d: string; accent?: string }) {
  return (
    <NeonFrame viewBox="0 0 32 32" glow={1.1} {...props}>
      <path d={d} fill="none" stroke={color} strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" />
      {accent && <path d={accent} fill="none" stroke={NEON.magenta} strokeWidth="2" strokeLinecap="square" />}
    </NeonFrame>
  );
}

export const NeonHome = (props: LineIconProps) => (
  <LineIcon d="M4 15 L16 5 L28 15 M7 13 V27 H25 V13" accent="M13 27 V19 H19 V27" {...props} />
);

export const NeonCalendar = (props: LineIconProps) => (
  <LineIcon d="M5 8 H27 V27 H5 Z M5 13 H27 M10 4 V10 M22 4 V10" accent="M10 18 H13 M15 18 H18 M20 18 H23 M10 22 H13" {...props} />
);

export const NeonClock = (props: LineIconProps) => (
  <LineIcon d="M16 4 L26 9 V23 L16 28 L6 23 V9 Z" accent="M16 10 V16 L21 19" {...props} />
);

export const NeonBowl = (props: LineIconProps) => (
  <LineIcon d="M4 15 H28 C28 22 23 27 16 27 C9 27 4 22 4 15 Z M12 27 V29 H20 V27" accent="M20 4 L14 13 M26 5 L19 13" {...props} />
);

export const NeonEye = (props: LineIconProps) => (
  <LineIcon d="M3 16 C8 8 24 8 29 16 C24 24 8 24 3 16 Z" accent="M16 12 L20 16 L16 20 L12 16 Z" {...props} />
);

export const NeonGear = (props: LineIconProps) => (
  <LineIcon
    d="M13 3 H19 L20 7 L24 9 L28 7 L31 12 L28 15 V17 L31 20 L28 25 L24 23 L20 25 L19 29 H13 L12 25 L8 23 L4 25 L1 20 L4 17 V15 L1 12 L4 7 L8 9 L12 7 Z"
    accent="M16 12 L20 16 L16 20 L12 16 Z"
    {...props}
  />
);

/* ------------------------------------------------------------------ */
/* 네온 도시                                                            */
/* ------------------------------------------------------------------ */

const BUILDINGS: [number, number, number, string][] = [
  // x, 너비, 높이, 테두리색
  [0, 26, 70, NEON.violet],
  [24, 22, 104, NEON.magenta],
  [46, 30, 128, NEON.cyan],
  [78, 20, 88, NEON.magenta],
  [98, 34, 140, NEON.violet],
  [134, 22, 96, NEON.cyan],
  [156, 28, 116, NEON.magenta],
  [186, 30, 78, NEON.violet],
];

/** 위치마다 늘 같은 값을 주는 의사 난수 */
const seeded = (index: number) => {
  const value = Math.sin(index * 127.1 + 311.7) * 43758.5;
  return value - Math.floor(value);
};

export function NeonCity({ animated = true, ...props }: NeonProps & { animated?: boolean }) {
  const base = 150;
  return (
    <NeonFrame viewBox="0 0 216 156" glow={1.4} {...props}>
      {BUILDINGS.map(([x, width, height, color], index) => {
        const top = base - height;
        const windows = [];
        for (let row = 0; row * 9 + 10 < height - 6; row += 1) {
          for (let col = 0; col * 7 + 4 < width - 4; col += 1) {
            const random = seeded(index * 100 + row * 10 + col);
            if (random < 0.55) continue;
            windows.push(
              <rect
                key={`${row}-${col}`}
                x={x + 4 + col * 7}
                y={top + 8 + row * 9}
                width="3"
                height="4"
                fill={random > 0.85 ? NEON.yellow : color}
                opacity={random > 0.85 ? 0.9 : 0.55}
                className={animated && random > 0.93 ? "neon-flicker" : undefined}
              />,
            );
          }
        }
        return (
          <g key={x}>
            <rect x={x + 1} y={top} width={width - 2} height={height} fill={NEON.night} stroke={color} strokeWidth="1.4" />
            {windows}
            {height > 120 && <path d={`M${x + width / 2} ${top} V${top - 14}`} stroke={color} strokeWidth="1.4" />}
            {height > 120 && <circle cx={x + width / 2} cy={top - 15} r="1.8" fill={NEON.magenta} className={animated ? "neon-flicker" : undefined} />}
          </g>
        );
      })}
      {/* 세로 간판 */}
      <rect x="62" y="40" width="12" height="40" fill={NEON.night} stroke={NEON.magenta} strokeWidth="1.4" />
      <text x="68" y="52" fill={NEON.pink} fontSize="8" fontWeight="700" textAnchor="middle">모</text>
      <text x="68" y="63" fill={NEON.pink} fontSize="8" fontWeight="700" textAnchor="middle">앗</text>
      <text x="68" y="74" fill={NEON.pink} fontSize="8" fontWeight="700" textAnchor="middle">꾜</text>
      {/* 가로 간판 */}
      <rect x="140" y="64" width="40" height="13" fill={NEON.night} stroke={NEON.cyan} strokeWidth="1.4" />
      <text x="160" y="74" fill={NEON.cyan} fontSize="8" fontWeight="700" textAnchor="middle" fontFamily="monospace">
        2149
      </text>
      {/* 전선 */}
      <path d="M0 96 Q60 112 120 92 T216 98" fill="none" stroke={NEON.violet} strokeWidth="0.8" opacity="0.7" />
      <path d="M0 150 H216" stroke={NEON.cyan} strokeWidth="1.6" />
    </NeonFrame>
  );
}

/** 각진 HUD 상태창: 레이더와 출렁이는 그래프 */
export function HudPanel(props: NeonProps) {
  return (
    <NeonFrame viewBox="0 0 220 130" glow={1.2} {...props}>
      <path d="M12 2 H160 L168 10 H218 V108 L198 128 H2 V12 Z" fill="rgba(10, 6, 18, 0.88)" stroke={NEON.cyan} strokeWidth="1.6" />
      <path d="M2 40 V20 M218 70 V90" stroke={NEON.magenta} strokeWidth="3" />
      <g fill={NEON.magenta}>
        {[0, 1, 2, 3].map((index) => (
          <path key={index} d={`M${120 + index * 9} 2 h6 l-4 6 h-6 z`} />
        ))}
      </g>
      {/* 레이더 */}
      <circle cx="46" cy="66" r="30" fill="none" stroke={NEON.cyan} strokeWidth="1.2" opacity="0.8" />
      <circle cx="46" cy="66" r="18" fill="none" stroke={NEON.cyan} strokeWidth="1" opacity="0.5" />
      <path d="M16 66 H76 M46 36 V96" stroke={NEON.cyan} strokeWidth="0.6" opacity="0.5" />
      <g className="hud-sweep" style={{ transformOrigin: "46px 66px" }}>
        <path d="M46 66 L46 36 A30 30 0 0 1 72 51 Z" fill={NEON.cyan} opacity="0.25" />
        <path d="M46 66 L72 51" stroke={NEON.cyan} strokeWidth="1.4" />
      </g>
      <circle cx="58" cy="54" r="2.4" fill={NEON.magenta} className="neon-flicker" />
      {/* 그래프 */}
      <path d="M92 30 H206 M92 100 H206" stroke={NEON.violet} strokeWidth="0.8" opacity="0.6" />
      <g className="hud-wave">
        <path d="M92 80 L104 70 L114 76 L126 52 L138 64 L150 44 L162 58 L174 40 L186 54 L198 36 L206 46" fill="none" stroke={NEON.magenta} strokeWidth="1.6" />
      </g>
      {[96, 110, 124, 138, 152, 166, 180, 194].map((x, index) => (
        <rect key={x} x={x} y={100 - (10 + ((index * 37) % 22))} width="6" height={10 + ((index * 37) % 22)} fill={NEON.cyan} opacity="0.35" />
      ))}
      <text x="92" y="22" fill={NEON.cyan} fontSize="8" fontFamily="monospace">//SIGNAL: STABLE</text>
      <text x="10" y="120" fill={NEON.magenta} fontSize="8" fontFamily="monospace">&gt;&gt; MOASKKYO_OS v2.149</text>
    </NeonFrame>
  );
}
