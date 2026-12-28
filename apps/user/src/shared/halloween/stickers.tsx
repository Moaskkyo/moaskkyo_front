import { StickerFrame, starPath, useSvgId, type StickerProps } from "@/shared/christmas";

const ORANGE = { light: "#FFC27A", base: "#F07B12", dark: "#A64200" };
const PURPLE = { light: "#7A4FC2", base: "#4B2E83", dark: "#1F0F3A" };
const NIGHT = "#22142F";
const GLOW = "#FFD25A";

/* ------------------------------------------------------------------ */
/* 잭오랜턴                                                            */
/* ------------------------------------------------------------------ */

export function Pumpkin(props: StickerProps) {
  const id = useSvgId();
  return (
    <StickerFrame viewBox="0 2 120 104" {...props}>
      <defs>
        <radialGradient id={`${id}side`} cx="0.45" cy="0.35" r="0.8">
          <stop offset="0" stopColor="#FFA040" />
          <stop offset="1" stopColor={ORANGE.dark} />
        </radialGradient>
        <radialGradient id={`${id}mid`} cx="0.45" cy="0.3" r="0.8">
          <stop offset="0" stopColor={ORANGE.light} />
          <stop offset="0.5" stopColor={ORANGE.base} />
          <stop offset="1" stopColor="#B85000" />
        </radialGradient>
        <radialGradient id={`${id}glow`} cx="0.5" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#FFF6C9" />
          <stop offset="0.6" stopColor={GLOW} />
          <stop offset="1" stopColor="#FF9A1A" />
        </radialGradient>
      </defs>
      <path d="M57 26 C56 15 61 8 70 5 L73 10 C67 12 64 17 64 26 Z" fill="#4E6B2A" />
      <path d="M64 16 C72 10 82 12 84 20 C78 17 72 18 68 22" fill="none" stroke="#6E8F3A" strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="36" cy="64" rx="28" ry="36" fill={`url(#${id}side)`} />
      <ellipse cx="84" cy="64" rx="28" ry="36" fill={`url(#${id}side)`} />
      <ellipse cx="60" cy="64" rx="27" ry="40" fill={`url(#${id}mid)`} />
      <g fill="none" stroke="#9A3E00" strokeOpacity="0.45" strokeWidth="1.6">
        <path d="M46 28 C36 46 36 82 46 100" />
        <path d="M74 28 C84 46 84 82 74 100" />
      </g>
      <ellipse cx="44" cy="42" rx="6" ry="11" fill="#FFFFFF" opacity="0.22" transform="rotate(-20 44 42)" />
      <g fill={`url(#${id}glow)`} stroke="#7A2E00" strokeWidth="1.2" strokeLinejoin="round">
        <path d="M34 54 L50 54 L42 40 Z" />
        <path d="M70 54 L86 54 L78 40 Z" />
        <path d="M55 65 L65 65 L60 57 Z" />
        <path d="M30 72 Q60 96 90 72 L84 74 L80 81 L73 76 L67 85 L60 79 L53 85 L47 76 L40 81 L36 74 Z" />
      </g>
    </StickerFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 유령                                                                */
/* ------------------------------------------------------------------ */

export function Ghost(props: StickerProps) {
  const id = useSvgId();
  return (
    <StickerFrame viewBox="0 4 100 112" outline={2.6} {...props}>
      <defs>
        <radialGradient id={`${id}body`} cx="0.4" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.7" stopColor="#F1EEFB" />
          <stop offset="1" stopColor="#CBC4E6" />
        </radialGradient>
      </defs>
      <path d="M16 60 C6 58 2 50 5 46 C9 49 13 51 17 52 Z" fill={`url(#${id}body)`} />
      <path d="M84 60 C94 58 98 50 95 46 C91 49 87 51 83 52 Z" fill={`url(#${id}body)`} />
      <path
        d="M14 52 C14 28 28 8 50 8 C72 8 86 28 86 52 L86 104 Q78 96 72 104 Q64 112 58 102 Q50 94 44 104 Q36 112 30 102 Q22 94 14 104 Z"
        fill={`url(#${id}body)`}
      />
      <ellipse cx="37" cy="48" rx="5.4" ry="7.4" fill="#2A1E3D" />
      <ellipse cx="63" cy="48" rx="5.4" ry="7.4" fill="#2A1E3D" />
      <circle cx="38.8" cy="45.4" r="1.8" fill="#FFFFFF" />
      <circle cx="64.8" cy="45.4" r="1.8" fill="#FFFFFF" />
      <ellipse cx="28" cy="60" rx="5" ry="3" fill="#FFA6C9" opacity="0.7" />
      <ellipse cx="72" cy="60" rx="5" ry="3" fill="#FFA6C9" opacity="0.7" />
      <ellipse cx="50" cy="66" rx="6" ry="7.6" fill="#2A1E3D" />
      <ellipse cx="50" cy="70" rx="3.6" ry="2.4" fill="#FF7BA6" />
    </StickerFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 박쥐                                                                */
/* ------------------------------------------------------------------ */

const BAT_WING =
  "M60 22 C52 11 40 6 27 8 C33 14 33 20 29 25 C21 20 11 22 3 29 C13 31 19 37 21 45 C27 39 37 39 43 45 C45 37 51 33 60 35 Z";

export function Bat(props: StickerProps) {
  const id = useSvgId();
  return (
    <StickerFrame viewBox="0 2 120 50" outline={2.2} {...props}>
      <defs>
        <linearGradient id={`${id}wing`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4A3270" />
          <stop offset="1" stopColor="#1C1029" />
        </linearGradient>
      </defs>
      <path d={BAT_WING} fill={`url(#${id}wing)`} />
      <path d={BAT_WING} fill={`url(#${id}wing)`} transform="matrix(-1 0 0 1 120 0)" />
      <path d="M53 22 L54.5 11 L59 20 Z M67 22 L65.5 11 L61 20 Z" fill={NIGHT} />
      <ellipse cx="60" cy="31" rx="10" ry="13" fill={NIGHT} />
      <circle cx="56" cy="28" r="2.4" fill={GLOW} />
      <circle cx="64" cy="28" r="2.4" fill={GLOW} />
      <path d="M57 35 L58.2 38.4 L59.4 35 M60.6 35 L61.8 38.4 L63 35" fill="#FFFFFF" />
    </StickerFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 마녀 모자                                                           */
/* ------------------------------------------------------------------ */

export function WitchHat(props: StickerProps) {
  const id = useSvgId();
  return (
    <StickerFrame viewBox="2 2 106 88" outline={2.4} {...props}>
      <defs>
        <linearGradient id={`${id}cone`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={PURPLE.light} />
          <stop offset="0.5" stopColor={PURPLE.base} />
          <stop offset="1" stopColor={PURPLE.dark} />
        </linearGradient>
      </defs>
      <ellipse cx="55" cy="74" rx="50" ry="12" fill={PURPLE.dark} />
      <ellipse cx="55" cy="72" rx="44" ry="8" fill="#2E1A52" />
      <path
        d="M30 72 C34 54 40 36 50 22 C56 14 66 8 82 6 C72 14 67 22 67 30 C71 44 76 58 80 72 Z"
        fill={`url(#${id}cone)`}
      />
      <path d="M31 65 C46 70 64 70 79 65 L80.5 72 C64 77 46 77 29.5 72 Z" fill={ORANGE.base} />
      <rect x="49" y="64.5" width="11" height="10" rx="1.5" fill="none" stroke={GLOW} strokeWidth="2.2" />
      <g fill={GLOW}>
        <path d={starPath(46, 44, 4, 1.7)} />
        <path d={starPath(60, 30, 3, 1.3)} />
        <path d={starPath(64, 52, 2.6, 1.1)} />
      </g>
    </StickerFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 사탕 · 달 · 거미                                                    */
/* ------------------------------------------------------------------ */

export function Candy({ color = "orange", ...props }: StickerProps & { color?: "orange" | "purple" }) {
  const id = useSvgId();
  const [wrap, stripe] = color === "orange" ? [ORANGE.base, "#7A3FD1"] : ["#8E52E6", ORANGE.base];
  return (
    <StickerFrame viewBox="6 8 98 44" outline={2.2} {...props}>
      <defs>
        <radialGradient id={`${id}ball`} cx="0.38" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="0.4" stopColor={wrap} stopOpacity="0" />
        </radialGradient>
        <clipPath id={`${id}clip`}>
          <ellipse cx="55" cy="30" rx="20" ry="16" />
        </clipPath>
      </defs>
      <path d="M36 30 L12 13 L17 30 L12 47 Z" fill={stripe} />
      <path d="M74 30 L98 13 L93 30 L98 47 Z" fill={stripe} />
      <path d="M20 22 L30 28 M20 38 L30 32 M90 22 L80 28 M90 38 L80 32" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.4" />
      <ellipse cx="55" cy="30" rx="20" ry="16" fill={wrap} />
      <g clipPath={`url(#${id}clip)`} stroke={stripe} strokeWidth="5">
        <path d="M38 52 L58 6 M50 54 L70 8 M62 56 L82 10" />
      </g>
      <ellipse cx="55" cy="30" rx="20" ry="16" fill={`url(#${id}ball)`} />
    </StickerFrame>
  );
}

export function Moon(props: StickerProps) {
  const id = useSvgId();
  return (
    <StickerFrame viewBox="6 6 88 88" outline={0} {...props}>
      <defs>
        <radialGradient id={`${id}moon`} cx="0.35" cy="0.35" r="0.8">
          <stop offset="0" stopColor="#FFF9DC" />
          <stop offset="0.6" stopColor="#FCE7A0" />
          <stop offset="1" stopColor="#E9B84E" />
        </radialGradient>
        <radialGradient id={`${id}halo`}>
          <stop offset="0.55" stopColor="#FFE7A8" stopOpacity="0.45" />
          <stop offset="1" stopColor="#FFE7A8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="44" fill={`url(#${id}halo)`} />
      <circle cx="50" cy="50" r="30" fill={`url(#${id}moon)`} />
      <g fill="#D9A93E" opacity="0.35">
        <circle cx="40" cy="42" r="5" />
        <circle cx="58" cy="58" r="7" />
        <circle cx="60" cy="38" r="3" />
        <circle cx="42" cy="62" r="2.6" />
      </g>
    </StickerFrame>
  );
}

export function Spider(props: StickerProps) {
  return (
    <StickerFrame viewBox="4 4 52 48" outline={1.8} {...props}>
      <g fill="none" stroke={NIGHT} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 26 L14 18 L8 22 M24 29 L12 28 L6 34 M25 32 L14 38 L12 46 M26 34 L20 44 L22 50" />
        <path d="M36 26 L46 18 L52 22 M36 29 L48 28 L54 34 M35 32 L46 38 L48 46 M34 34 L40 44 L38 50" />
      </g>
      <ellipse cx="30" cy="34" rx="9" ry="10" fill={NIGHT} />
      <circle cx="30" cy="23" r="6.4" fill="#33213F" />
      <circle cx="27.6" cy="22" r="2" fill="#FFFFFF" />
      <circle cx="32.4" cy="22" r="2" fill="#FFFFFF" />
      <circle cx="27.9" cy="22.4" r="1" fill={NIGHT} />
      <circle cx="32.7" cy="22.4" r="1" fill={NIGHT} />
      <path d="M27 32 Q30 30 33 32 Q30 34 27 32 Z" fill={ORANGE.base} />
    </StickerFrame>
  );
}

/** 구석에 걸리는 거미줄 (선 그림이라 스티커 테두리 없이 그린다) */
export function SpiderWeb(props: StickerProps) {
  const spokes = [0, 15, 30, 45, 60, 75, 90];
  const rings = [18, 34, 52, 72, 92];
  const point = (radius: number, degree: number) => {
    const angle = (degree * Math.PI) / 180;
    return `${(radius * Math.cos(angle)).toFixed(1)} ${(radius * Math.sin(angle)).toFixed(1)}`;
  };
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false" {...props}>
      <g fill="none" stroke="#E9E0F7" strokeOpacity="0.5" strokeWidth="0.9">
        {spokes.map((degree) => (
          <path key={degree} d={`M0 0 L${point(100, degree)}`} />
        ))}
        {rings.map((radius) => (
          <path
            key={radius}
            d={spokes
              .slice(0, -1)
              .map((degree, index) => {
                const next = spokes[index + 1];
                const middle = (degree + next) / 2;
                const start = `${index === 0 ? "M" : ""}${point(radius, degree)}`;
                return `${start} Q${point(radius * 0.86, middle)} ${point(radius, next)}`;
              })
              .join(" ")}
          />
        ))}
      </g>
    </svg>
  );
}
