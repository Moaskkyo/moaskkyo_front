import type { SVGProps } from "react";
import StickerFrame from "./StickerFrame";
import { useSvgId } from "./useSvgId";
import { LEAF_PATH, PINE_COLORS, seeded, starPath } from "./shape";

/** 스티커는 크기·위치만 밖에서 정하고 그림은 고정이다. */
export type StickerProps = Omit<SVGProps<SVGSVGElement>, "children" | "viewBox">;

const RED = { light: "#E8394F", base: "#C1121F", dark: "#7A0E1C" };
const GOLD = { light: "#FFF1B8", base: "#E2B254", dark: "#9A6B12" };

/* ------------------------------------------------------------------ */
/* 트리                                                                */
/* ------------------------------------------------------------------ */

const TREE_TIERS = [
  "M60 16 C66 27 76 38 84 46 C76 50 68 48 60 50 C52 48 44 50 36 46 C44 38 54 27 60 16Z",
  "M60 34 C68 46 82 60 92 70 C82 75 72 72 60 75 C48 72 38 75 28 70 C38 60 52 46 60 34Z",
  "M60 54 C70 68 88 84 100 94 C88 100 74 96 60 100 C46 96 32 100 20 94 C32 84 50 68 60 54Z",
];

const TREE_SNOW: [number, number][] = [
  [42, 46.5], [51, 48.5], [60, 49.5], [69, 48.5], [78, 46.5],
  [33, 70.5], [45, 73], [57, 74.5], [69, 74], [81, 72.5], [88, 70],
  [25, 94.5], [38, 97.5], [52, 99], [67, 99], [81, 97.5], [95, 94.5],
];

const TREE_BALLS: [number, number, string][] = [
  [53, 33, RED.base], [68, 41, GOLD.base], [45, 55, GOLD.base], [72, 58, RED.base],
  [58, 64, "#FDF6E3"], [38, 80, RED.base], [62, 84, GOLD.base], [84, 80, RED.base],
  [50, 90, "#FDF6E3"], [76, 92, GOLD.base], [30, 90, GOLD.base],
];

const TREE_LIGHTS: [number, number][] = [
  [60, 27], [48, 41], [74, 50], [40, 64], [66, 70], [83, 66], [32, 84], [56, 77], [88, 90], [44, 97],
];

export function ChristmasTree(props: StickerProps) {
  const id = useSvgId();
  return (
    <StickerFrame viewBox="0 0 120 124" {...props}>
      <defs>
        <linearGradient id={`${id}pine`} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#45A267" />
          <stop offset="1" stopColor="#13442A" />
        </linearGradient>
        <linearGradient id={`${id}pot`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={RED.light} />
          <stop offset="1" stopColor={RED.dark} />
        </linearGradient>
        <radialGradient id={`${id}star`} cx="0.4" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#FFF8D6" />
          <stop offset="0.5" stopColor="#F2C14E" />
          <stop offset="1" stopColor="#B8860B" />
        </radialGradient>
        <radialGradient id={`${id}glow`}>
          <stop offset="0" stopColor="#FFE9A8" stopOpacity="0.95" />
          <stop offset="1" stopColor="#FFE9A8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="53" y="96" width="14" height="12" rx="2" fill="#7A4A2A" />
      <path d="M43 104 H77 L72 121 H48 Z" fill={`url(#${id}pot)`} />
      <rect x="44.5" y="108" width="31" height="3.4" fill={GOLD.base} />
      {TREE_TIERS.map((d) => (
        <path key={d} d={d} fill={`url(#${id}pine)`} />
      ))}
      {TREE_SNOW.map(([x, y]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="4.6" ry="2.1" fill="#FFFFFF" />
      ))}
      <g fill="none" stroke="#F3D27A" strokeLinecap="round" strokeWidth="2.6" strokeDasharray="0.1 4.2">
        <path d="M45 39 Q60 47 76 38" />
        <path d="M35 61 Q60 74 86 59" />
        <path d="M27 84 Q60 100 94 83" />
      </g>
      {TREE_LIGHTS.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill={`url(#${id}glow)`} />
      ))}
      {TREE_BALLS.map(([x, y, color]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="3.8" fill={color} />
          <circle cx={x - 1.2} cy={y - 1.3} r="1.1" fill="#FFFFFF" opacity="0.8" />
        </g>
      ))}
      <path
        d={starPath(60, 13, 12, 5)}
        fill={`url(#${id}star)`}
        stroke="#A9780A"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
    </StickerFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 리본                                                                */
/* ------------------------------------------------------------------ */

/** 리스·선물에 같이 쓰는 벨벳 리본. (60, 96)을 매듭 중심으로 그린다. */
function BowShape({ gradientId }: { gradientId: string }) {
  return (
    <g>
      <path d="M57 99 L45 119 L51.5 117 L54.5 122.5 L61.5 100 Z" fill={`url(#${gradientId})`} />
      <path d="M63 99 L75 119 L68.5 117 L65.5 122.5 L58.5 100 Z" fill={`url(#${gradientId})`} />
      <path d="M60 94 C46 79 29 83 33 96 C36 107 52 105 60 99 Z" fill={`url(#${gradientId})`} />
      <path d="M60 94 C74 79 91 83 87 96 C84 107 68 105 60 99 Z" fill={`url(#${gradientId})`} />
      <path d="M58 95 C49 88 40 89 40 95 C41 100 51 99 58 97 Z" fill={RED.dark} opacity="0.45" />
      <path d="M62 95 C71 88 80 89 80 95 C79 100 69 99 62 97 Z" fill={RED.dark} opacity="0.45" />
      <rect x="53.5" y="90.5" width="13" height="11" rx="4.5" fill={`url(#${gradientId})`} />
      <path d="M38 88 C42 85 47 85 50 87" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M71 87 C74 85 79 85 82 88" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </g>
  );
}

function VelvetGradient({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0" stopColor={RED.light} />
      <stop offset="0.55" stopColor={RED.base} />
      <stop offset="1" stopColor={RED.dark} />
    </linearGradient>
  );
}

export function Bow(props: StickerProps) {
  const id = useSvgId();
  return (
    <StickerFrame viewBox="28 76 64 50" outline={2.4} {...props}>
      <defs>
        <VelvetGradient id={`${id}velvet`} />
      </defs>
      <BowShape gradientId={`${id}velvet`} />
    </StickerFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 리스                                                                */
/* ------------------------------------------------------------------ */

const WREATH_LEAVES = [30, 36, 42].flatMap((radius, ring) => {
  const count = 22 + ring * 6;
  return Array.from({ length: count }, (_, index) => {
    const seed = ring * 100 + index;
    const angle = ((index + ring * 0.5) / count) * Math.PI * 2;
    const jitter = (seeded(seed) - 0.5) * 4;
    return {
      x: 60 + (radius + jitter) * Math.cos(angle),
      y: 58 + (radius + jitter) * Math.sin(angle),
      rotate: (angle * 180) / Math.PI + 90 + (seeded(seed + 7) - 0.5) * 70,
      color: PINE_COLORS[(index + ring) % PINE_COLORS.length],
    };
  });
});

const polar = (degree: number, radius: number) => {
  const angle = (degree * Math.PI) / 180;
  return { x: 60 + radius * Math.cos(angle), y: 58 + radius * Math.sin(angle) };
};

const WREATH_BERRIES = [-150, -95, -30, 25, 160, 205].map((degree) => polar(degree, 37));
const WREATH_CONES = [-120, -60, 0, 180].map((degree) => ({ ...polar(degree, 33), degree }));
const WREATH_BAUBLES = [-175, -75, -10, 140, 45].map((degree) => polar(degree, 40));
const WREATH_LIGHTS = Array.from({ length: 16 }, (_, index) => polar(index * 22.5 + 8, 35 + (index % 2) * 7));

export function Wreath(props: StickerProps) {
  const id = useSvgId();
  return (
    <StickerFrame viewBox="10 8 100 118" {...props}>
      <defs>
        <VelvetGradient id={`${id}velvet`} />
        <radialGradient id={`${id}gold`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor={GOLD.light} />
          <stop offset="0.5" stopColor={GOLD.base} />
          <stop offset="1" stopColor={GOLD.dark} />
        </radialGradient>
        <radialGradient id={`${id}glow`}>
          <stop offset="0" stopColor="#FFF3C4" />
          <stop offset="1" stopColor="#FFE08A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="58" r="36" fill="none" stroke="#174A2A" strokeWidth="16" />
      {WREATH_LEAVES.map(({ x, y, rotate, color }) => (
        <path
          key={`${x.toFixed(2)}-${y.toFixed(2)}`}
          d={LEAF_PATH}
          fill={color}
          transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${rotate.toFixed(1)}) scale(1.15)`}
        />
      ))}
      {WREATH_CONES.map(({ x, y, degree }) => (
        <g key={degree} transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${degree + 90})`}>
          <ellipse rx="4.2" ry="6" fill="#8B5A2B" />
          <path d="M-3.4 -2 H3.4 M-4 1.2 H4 M-3 4 H3" stroke="#5E3A1A" strokeWidth="1" />
        </g>
      ))}
      {WREATH_LIGHTS.map(({ x, y }) => (
        <circle key={`${x.toFixed(2)}-${y.toFixed(2)}`} cx={x} cy={y} r="3.2" fill={`url(#${id}glow)`} />
      ))}
      {WREATH_BAUBLES.map(({ x, y }) => (
        <circle key={`${x.toFixed(2)}-${y.toFixed(2)}`} cx={x} cy={y} r="3.6" fill={`url(#${id}gold)`} />
      ))}
      {WREATH_BERRIES.map(({ x, y }) => (
        <g key={`${x.toFixed(2)}-${y.toFixed(2)}`}>
          <circle cx={x - 2.6} cy={y} r="2.7" fill={RED.base} />
          <circle cx={x + 2.4} cy={y - 1.2} r="2.7" fill="#D7263D" />
          <circle cx={x} cy={y + 2.4} r="2.7" fill={RED.base} />
          <circle cx={x - 3.2} cy={y - 0.8} r="0.8" fill="#FFFFFF" opacity="0.8" />
          <circle cx={x + 1.8} cy={y - 2} r="0.8" fill="#FFFFFF" opacity="0.8" />
        </g>
      ))}
      <BowShape gradientId={`${id}velvet`} />
    </StickerFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 오너먼트                                                            */
/* ------------------------------------------------------------------ */

const ORNAMENT_COLORS = {
  red: ["#FF8A94", RED.base, "#5E0A14"],
  gold: [GOLD.light, GOLD.base, "#7A5410"],
  green: ["#9BE0B0", "#2E7D4A", "#0F3820"],
} as const;

export type OrnamentColor = keyof typeof ORNAMENT_COLORS;

export function Ornament({ color = "red", ...props }: StickerProps & { color?: OrnamentColor }) {
  const id = useSvgId();
  const [light, base, dark] = ORNAMENT_COLORS[color];
  const trim = color === "gold" ? "#FFFFFF" : "#F3D27A";
  return (
    <StickerFrame viewBox="4 0 72 92" outline={2.6} {...props}>
      <defs>
        <radialGradient id={`${id}ball`} cx="0.34" cy="0.3" r="0.85">
          <stop offset="0" stopColor={light} />
          <stop offset="0.45" stopColor={base} />
          <stop offset="1" stopColor={dark} />
        </radialGradient>
        <linearGradient id={`${id}cap`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={GOLD.dark} />
          <stop offset="0.45" stopColor={GOLD.light} />
          <stop offset="1" stopColor={GOLD.dark} />
        </linearGradient>
        <clipPath id={`${id}clip`}>
          <circle cx="40" cy="56" r="32" />
        </clipPath>
      </defs>
      <circle cx="40" cy="9" r="5" fill="none" stroke={GOLD.base} strokeWidth="2.2" />
      <circle cx="40" cy="56" r="32" fill={`url(#${id}ball)`} />
      <g clipPath={`url(#${id}clip)`} fill="none" strokeLinecap="round">
        <path d="M4 50 Q16 40 28 50 T52 50 T76 50" stroke={trim} strokeWidth="3" />
        <path d="M4 62 Q16 72 28 62 T52 62 T76 62" stroke={trim} strokeWidth="3" />
        <g stroke="#FFFFFF" strokeWidth="1.4" opacity="0.9">
          {[16, 40, 64].map((x) => (
            <g key={x} transform={`translate(${x} 56)`}>
              <path d="M0 -4 V4 M-3.5 -2 L3.5 2 M-3.5 2 L3.5 -2" />
            </g>
          ))}
        </g>
      </g>
      <ellipse cx="27" cy="40" rx="7" ry="11" fill="#FFFFFF" opacity="0.4" transform="rotate(32 27 40)" />
      <rect x="30" y="13" width="20" height="11" rx="2.5" fill={`url(#${id}cap)`} />
      <path d="M32 16.5 H48 M32 20 H48" stroke={GOLD.dark} strokeOpacity="0.5" strokeWidth="0.8" />
    </StickerFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 루돌프                                                              */
/* ------------------------------------------------------------------ */

export function Rudolph(props: StickerProps) {
  const id = useSvgId();
  return (
    <StickerFrame viewBox="6 4 108 120" {...props}>
      <defs>
        <radialGradient id={`${id}fur`} cx="0.45" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#D49A64" />
          <stop offset="1" stopColor="#8E5730" />
        </radialGradient>
        <radialGradient id={`${id}nose`} cx="0.38" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#FF8A8A" />
          <stop offset="0.5" stopColor="#E3192F" />
          <stop offset="1" stopColor="#8E0E1A" />
        </radialGradient>
        <radialGradient id={`${id}glow`}>
          <stop offset="0" stopColor="#FF4D5E" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FF4D5E" stopOpacity="0" />
        </radialGradient>
        <VelvetGradient id={`${id}velvet`} />
        <radialGradient id={`${id}bell`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor={GOLD.light} />
          <stop offset="0.5" stopColor={GOLD.base} />
          <stop offset="1" stopColor={GOLD.dark} />
        </radialGradient>
      </defs>
      <g fill="none" stroke="#7B4B26" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M43 42 C37 30 30 21 21 14 M33 26 C26 25 19 27 14 32 M37 33 C34 24 34 17 37 10" />
        <path d="M77 42 C83 30 90 21 99 14 M87 26 C94 25 101 27 106 32 M83 33 C86 24 86 17 83 10" />
      </g>
      <ellipse cx="29" cy="54" rx="13" ry="6.5" fill="#A86B3C" transform="rotate(-25 29 54)" />
      <ellipse cx="29" cy="54" rx="7.5" ry="3.2" fill="#F2B8A0" transform="rotate(-25 29 54)" />
      <ellipse cx="91" cy="54" rx="13" ry="6.5" fill="#A86B3C" transform="rotate(25 91 54)" />
      <ellipse cx="91" cy="54" rx="7.5" ry="3.2" fill="#F2B8A0" transform="rotate(25 91 54)" />
      <ellipse cx="60" cy="68" rx="30" ry="32" fill={`url(#${id}fur)`} />
      <path d="M52 38 C55 32 60 34 60 38 C61 32 67 32 68 38" fill="#B87A46" />
      <ellipse cx="60" cy="88" rx="21" ry="15" fill="#EFD6B2" />
      <ellipse cx="48" cy="64" rx="4.6" ry="5.6" fill="#2B1A12" />
      <ellipse cx="72" cy="64" rx="4.6" ry="5.6" fill="#2B1A12" />
      <circle cx="49.6" cy="61.8" r="1.7" fill="#FFFFFF" />
      <circle cx="73.6" cy="61.8" r="1.7" fill="#FFFFFF" />
      <ellipse cx="40" cy="76" rx="5.4" ry="3.2" fill="#F49A9A" opacity="0.65" />
      <ellipse cx="80" cy="76" rx="5.4" ry="3.2" fill="#F49A9A" opacity="0.65" />
      <circle cx="60" cy="80" r="17" fill={`url(#${id}glow)`} />
      <ellipse cx="60" cy="80" rx="10.5" ry="9" fill={`url(#${id}nose)`} />
      <ellipse cx="56" cy="76.5" rx="3.2" ry="2" fill="#FFFFFF" opacity="0.85" />
      <path d="M53 93 Q60 99 67 93" fill="none" stroke="#6B3B20" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M33 97 Q60 114 87 97 L86 104 Q60 121 34 104 Z" fill={`url(#${id}velvet)`} />
      <circle cx="60" cy="112" r="6.6" fill={`url(#${id}bell)`} />
      <path d="M55.5 113.5 H64.5" stroke={GOLD.dark} strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="60" cy="116" r="1.3" fill={GOLD.dark} />
    </StickerFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 산타 · 산타 모자                                                    */
/* ------------------------------------------------------------------ */

function FurGradient({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#FFFFFF" />
      <stop offset="1" stopColor="#DCE4EE" />
    </linearGradient>
  );
}

export function Santa(props: StickerProps) {
  const id = useSvgId();
  return (
    <StickerFrame viewBox="14 8 102 122" {...props}>
      <defs>
        <VelvetGradient id={`${id}velvet`} />
        <FurGradient id={`${id}fur`} />
        <radialGradient id={`${id}skin`} cx="0.5" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#FFDCC2" />
          <stop offset="1" stopColor="#F2B894" />
        </radialGradient>
      </defs>
      <path
        d="M26 56 C28 30 50 12 74 16 C90 19 100 32 104 54 C105 62 101 68 97 68 C95 56 91 46 84 42 C86 48 88 52 88 56 Z"
        fill={`url(#${id}velvet)`}
      />
      <path d="M74 17 C84 26 88 40 88 56 L80 56 C80 42 78 28 74 17Z" fill={RED.dark} opacity="0.3" />
      <circle cx="98" cy="70" r="9.5" fill={`url(#${id}fur)`} />
      <circle cx="36" cy="77" r="6" fill="#F2B894" />
      <circle cx="84" cy="77" r="6" fill="#F2B894" />
      <circle cx="60" cy="74" r="24" fill={`url(#${id}skin)`} />
      <path
        d="M34 78 C30 100 42 120 60 124 C78 120 90 100 86 78 C80 92 70 96 60 96 C50 96 40 92 34 78Z"
        fill={`url(#${id}fur)`}
      />
      {[
        [36, 96, 6], [41, 108, 7], [51, 118, 7], [69, 118, 7], [79, 108, 7], [84, 96, 6],
      ].map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={`url(#${id}fur)`} />
      ))}
      <ellipse cx="60" cy="97" rx="5" ry="3.2" fill="#C2414B" />
      <path d="M60 88 C54 80 40 80 35 90 C43 87 52 92 60 90 Z" fill="#FFFFFF" stroke="#DCE4EE" strokeWidth="0.8" />
      <path d="M60 88 C66 80 80 80 85 90 C77 87 68 92 60 90 Z" fill="#FFFFFF" stroke="#DCE4EE" strokeWidth="0.8" />
      <circle cx="60" cy="83" r="5.6" fill="#EE9E8A" />
      <circle cx="58.4" cy="81.4" r="1.6" fill="#FFFFFF" opacity="0.7" />
      <ellipse cx="49" cy="67" rx="7" ry="3.4" fill="#FFFFFF" />
      <ellipse cx="71" cy="67" rx="7" ry="3.4" fill="#FFFFFF" />
      <g fill="none" stroke="#3A2418" strokeWidth="2.4" strokeLinecap="round">
        <path d="M44.5 75 Q49 70 53.5 75" />
        <path d="M66.5 75 Q71 70 75.5 75" />
      </g>
      <ellipse cx="42" cy="83" rx="5" ry="3.4" fill="#F28C8C" opacity="0.6" />
      <ellipse cx="78" cy="83" rx="5" ry="3.4" fill="#F28C8C" opacity="0.6" />
      <rect x="22" y="48" width="80" height="16" rx="8" fill={`url(#${id}fur)`} />
      {[30, 42, 54, 66, 78, 90].map((x) => (
        <circle key={x} cx={x} cy={56} r="2" fill="#E6ECF3" />
      ))}
    </StickerFrame>
  );
}

export function SantaHat(props: StickerProps) {
  const id = useSvgId();
  return (
    <StickerFrame viewBox="2 6 108 80" outline={2.6} {...props}>
      <defs>
        <VelvetGradient id={`${id}velvet`} />
        <FurGradient id={`${id}fur`} />
      </defs>
      <path
        d="M12 68 C14 40 36 14 62 12 C80 11 94 22 100 44 C102 52 98 58 94 58 C92 46 86 36 78 32 C82 42 84 52 84 62 Z"
        fill={`url(#${id}velvet)`}
      />
      <path d="M60 14 C72 24 80 42 82 62 L72 64 C70 44 66 28 60 14Z" fill={RED.dark} opacity="0.28" />
      <path d="M30 34 C36 26 44 20 52 17" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" fill="none" />
      <circle cx="94" cy="62" r="10" fill={`url(#${id}fur)`} />
      <rect x="6" y="58" width="84" height="21" rx="10.5" fill={`url(#${id}fur)`} />
      {[16, 28, 40, 52, 64, 76].map((x) => (
        <circle key={x} cx={x} cy={69} r="2.4" fill="#E6ECF3" />
      ))}
    </StickerFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 양말                                                                */
/* ------------------------------------------------------------------ */

const STOCKING_PATH =
  "M26 30 H70 V78 C70 88 74 94 82 98 C96 104 94 126 76 126 C66 126 58 122 50 116 L34 104 C27 98 26 90 26 82 Z";

const zigzag = (y: number, height: number) =>
  Array.from({ length: 17 }, (_, index) => `${index * 6},${index % 2 === 0 ? y + height : y}`).join(" ");

export function Stocking(props: StickerProps) {
  const id = useSvgId();
  return (
    <StickerFrame viewBox="14 0 86 130" {...props}>
      <defs>
        <VelvetGradient id={`${id}velvet`} />
        <FurGradient id={`${id}fur`} />
        <clipPath id={`${id}clip`}>
          <path d={STOCKING_PATH} />
        </clipPath>
      </defs>
      <path d="M64 16 C64 4 78 4 78 16" stroke={RED.base} strokeWidth="3.2" fill="none" />
      <path d={STOCKING_PATH} fill={`url(#${id}velvet)`} />
      <g clipPath={`url(#${id}clip)`}>
        <rect x="0" y="42" width="100" height="16" fill="#1F6B3A" />
        <polyline points={zigzag(46.5, 7)} fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinejoin="round" />
        {[30, 38, 46, 54, 62, 70].map((x) => (
          <circle key={x} cx={x} cy={65} r="1.6" fill="#FFFFFF" />
        ))}
        <rect x="0" y="72" width="100" height="5" fill="#1F6B3A" />
        <g stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" transform="translate(48 92)">
          <path d="M0 -7 V7 M-6 -3.5 L6 3.5 M-6 3.5 L6 -3.5" />
          <path d="M-2 -5 L0 -3 L2 -5 M-2 5 L0 3 L2 5" fill="none" />
        </g>
        <ellipse cx="86" cy="113" rx="14" ry="16" fill="#1F6B3A" />
        <ellipse cx="33" cy="101" rx="10" ry="10" fill="#1F6B3A" />
        <path d="M74 104 L78 108 L82 104 L86 108 L90 104" stroke="#FFFFFF" strokeWidth="1.4" fill="none" />
      </g>
      <rect x="20" y="12" width="56" height="22" rx="8" fill={`url(#${id}fur)`} />
      {[27, 37, 47, 57, 67].map((x) => (
        <circle key={x} cx={x} cy={23} r="2.4" fill="#E6ECF3" />
      ))}
    </StickerFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 눈사람                                                              */
/* ------------------------------------------------------------------ */

export function Snowman(props: StickerProps) {
  const id = useSvgId();
  return (
    <StickerFrame viewBox="0 6 110 128" {...props}>
      <defs>
        <radialGradient id={`${id}snow`} cx="0.38" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.7" stopColor="#F1F5FA" />
          <stop offset="1" stopColor="#C9D6E4" />
        </radialGradient>
        <VelvetGradient id={`${id}velvet`} />
      </defs>
      <g stroke="#6B4226" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M28 88 L8 70 M15 76 L7 79 M18 79 L16 70" />
        <path d="M82 88 L102 68 M95 75 L104 73 M92 78 L95 69" />
      </g>
      <circle cx="55" cy="102" r="30" fill={`url(#${id}snow)`} />
      <circle cx="55" cy="58" r="21" fill={`url(#${id}snow)`} />
      {[94, 106, 118].map((y) => (
        <circle key={y} cx="55" cy={y} r="3" fill="#2B2B33" />
      ))}
      <path d="M33 74 Q55 84 77 74 L78 82 Q55 94 32 82 Z" fill={`url(#${id}velvet)`} />
      <path d="M64 82 L71 106 L62.5 108 L57 86 Z" fill={`url(#${id}velvet)`} />
      <g stroke="#1F6B3A" strokeWidth="2.2">
        <path d="M41 78.5 L42 87 M51 80.5 L51.5 89.5 M61 80.5 L60.5 89.5 M70 78 L69 86.5" />
        <path d="M59.5 93 L67.5 91 M61.5 100 L69.5 98" />
      </g>
      <path d="M62 106 L60.5 111 M65 105.5 L64.5 110.5 M68 105 L68.5 109.5" stroke={RED.dark} strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="48" cy="54" r="2.8" fill="#2B2B33" />
      <circle cx="62" cy="54" r="2.8" fill="#2B2B33" />
      <circle cx="48.9" cy="53" r="0.9" fill="#FFFFFF" />
      <circle cx="62.9" cy="53" r="0.9" fill="#FFFFFF" />
      <path d="M55 59 L75 63 L55 64.5 Z" fill="#F08A24" />
      <path d="M55 61.5 L75 63" stroke="#C86A12" strokeWidth="0.7" />
      {[[47, 67], [51, 69.4], [55, 70.2], [59, 69.4], [63, 67]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="1.4" fill="#2B2B33" />
      ))}
      <ellipse cx="43" cy="62" rx="4" ry="2.6" fill="#F49A9A" opacity="0.6" />
      <ellipse cx="67" cy="62" rx="4" ry="2.6" fill="#F49A9A" opacity="0.6" />
      <rect x="33" y="36" width="44" height="6" rx="3" fill="#23232B" />
      <rect x="40" y="12" width="30" height="26" rx="3" fill="#2E2E38" />
      <rect x="40" y="30" width="30" height="5.5" fill={RED.base} />
      <path d="M64 30 L70 25 L72 31 Z M64 30 L71 33 L66 36 Z" fill="#2E7D4A" />
      <circle cx="64" cy="30" r="2.2" fill="#E3192F" />
      <circle cx="61" cy="32" r="2" fill="#C1121F" />
    </StickerFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 선물 · 지팡이 사탕 · 별                                             */
/* ------------------------------------------------------------------ */

export function GiftBox(props: StickerProps) {
  const id = useSvgId();
  return (
    <StickerFrame viewBox="6 6 88 88" {...props}>
      <defs>
        <VelvetGradient id={`${id}velvet`} />
        <linearGradient id={`${id}ribbon`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={GOLD.dark} />
          <stop offset="0.5" stopColor={GOLD.light} />
          <stop offset="1" stopColor={GOLD.dark} />
        </linearGradient>
      </defs>
      <rect x="16" y="44" width="68" height="46" rx="4" fill={`url(#${id}velvet)`} />
      <rect x="16" y="44" width="68" height="7" fill={RED.dark} opacity="0.35" />
      <rect x="11" y="33" width="78" height="15" rx="4" fill={RED.base} />
      <rect x="45" y="33" width="10" height="57" fill={`url(#${id}ribbon)`} />
      <g fill={GOLD.base} stroke={GOLD.dark} strokeWidth="1">
        <path d="M50 33 C40 18 24 20 28 29 C31 35 42 35 50 33 Z" />
        <path d="M50 33 C60 18 76 20 72 29 C69 35 58 35 50 33 Z" />
      </g>
      <circle cx="50" cy="32" r="4.6" fill={GOLD.light} stroke={GOLD.dark} strokeWidth="1" />
      <g fill="#FFFFFF" opacity="0.75">
        <path d={starPath(28, 66, 4, 1.6)} />
        <path d={starPath(70, 76, 4, 1.6)} />
        <path d={starPath(30, 82, 2.6, 1)} />
        <path d={starPath(72, 58, 2.6, 1)} />
      </g>
    </StickerFrame>
  );
}

export function CandyCane(props: StickerProps) {
  const id = useSvgId();
  const cane = "M38 112 V40 C38 26 30 19 22 19 C14 19 8 25 8 33";
  return (
    <StickerFrame viewBox="0 10 46 108" outline={2.4} {...props}>
      <defs>
        <clipPath id={`${id}clip`}>
          <path d={cane} stroke="#000" strokeWidth="11" strokeLinecap="round" fill="none" />
        </clipPath>
      </defs>
      <path d={cane} stroke="#FFFFFF" strokeWidth="11" strokeLinecap="round" fill="none" />
      <path d={cane} stroke={RED.base} strokeWidth="11" strokeDasharray="6 6" fill="none" />
      <path d={cane} stroke="#2E7D4A" strokeWidth="11" strokeDasharray="1.6 10.4" strokeDashoffset="-7.5" fill="none" />
      <path d="M35 112 V41 C35 30 29 23 22 23" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="2" fill="none" strokeLinecap="round" />
    </StickerFrame>
  );
}

export function GoldStar(props: StickerProps) {
  const id = useSvgId();
  return (
    <StickerFrame viewBox="0 0 60 60" outline={2.2} {...props}>
      <defs>
        <radialGradient id={`${id}gold`} cx="0.42" cy="0.38" r="0.7">
          <stop offset="0" stopColor="#FFF8D6" />
          <stop offset="0.5" stopColor="#F2C14E" />
          <stop offset="1" stopColor="#A9780A" />
        </radialGradient>
      </defs>
      <path d={starPath(30, 32, 27, 11.5)} fill={`url(#${id}gold)`} stroke="#9A6B12" strokeWidth="1" strokeLinejoin="round" />
      {[[30, 18], [20, 30], [40, 30], [26, 42], [36, 42], [30, 31]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.4" fill="#FFFBEA" />
      ))}
    </StickerFrame>
  );
}
