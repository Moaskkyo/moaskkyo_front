import { StickerFrame, starPath, useSvgId, type StickerProps } from "@/shared/christmas";

/** 레퍼런스의 빈티지 가을 느낌: 번트 오렌지, 브라운, 크림 */
const RUST = { light: "#FF9A4A", base: "#E2631A", dark: "#8A3410" };
const BROWN = { light: "#A8743F", base: "#7A4A26", dark: "#3E2412" };
const CREAM = "#F4E6CC";
const CAT = "#17121F";

/* ------------------------------------------------------------------ */
/* 검은 고양이                                                         */
/* ------------------------------------------------------------------ */

export function BlackCat(props: StickerProps) {
  const id = useSvgId();
  return (
    <StickerFrame viewBox="12 10 86 108" outline={2.6} {...props}>
      <defs>
        <radialGradient id={`${id}eye`} cx="0.5" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#FFF1A8" />
          <stop offset="0.6" stopColor="#FFC93C" />
          <stop offset="1" stopColor="#E08A12" />
        </radialGradient>
      </defs>
      <path
        d="M66 104 C90 102 98 82 90 66 C88 61 82 62 84 67 C90 80 84 94 66 96"
        fill="none"
        stroke={CAT}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path d="M28 114 C24 88 32 66 50 64 C68 66 76 88 72 114 Z" fill={CAT} />
      <ellipse cx="42" cy="86" rx="6" ry="14" fill="#3A2F48" opacity="0.5" />
      <ellipse cx="42" cy="112" rx="7" ry="4.5" fill="#241C30" />
      <ellipse cx="58" cy="112" rx="7" ry="4.5" fill="#241C30" />
      <path d="M30 42 L27 16 L45 31 Z" fill={CAT} />
      <path d="M70 42 L73 16 L55 31 Z" fill={CAT} />
      <path d="M32 36 L30.5 22 L41 31 Z" fill="#5A3046" />
      <path d="M68 36 L69.5 22 L59 31 Z" fill="#5A3046" />
      <ellipse cx="50" cy="48" rx="25" ry="21" fill={CAT} />
      <ellipse cx="40.5" cy="47" rx="6.4" ry="7.4" fill={`url(#${id}eye)`} />
      <ellipse cx="59.5" cy="47" rx="6.4" ry="7.4" fill={`url(#${id}eye)`} />
      <ellipse cx="40.5" cy="47.5" rx="1.7" ry="5.6" fill={CAT} />
      <ellipse cx="59.5" cy="47.5" rx="1.7" ry="5.6" fill={CAT} />
      <circle cx="42.4" cy="44" r="1.5" fill="#FFFFFF" />
      <circle cx="61.4" cy="44" r="1.5" fill="#FFFFFF" />
      <path d="M47.6 55 H52.4 L50 58 Z" fill="#E88AA6" />
      <path d="M46 60 Q48 62.5 50 59 Q52 62.5 54 60" fill="none" stroke="#6B5A78" strokeWidth="1.2" strokeLinecap="round" />
      <g stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="0.9" strokeLinecap="round">
        <path d="M37 57 L22 54 M37 60 L23 61 M63 57 L78 54 M63 60 L77 61" />
      </g>
      <path d="M36 66 Q50 72 64 66 L63 71 Q50 77 37 71 Z" fill={RUST.base} />
      <path d="M50 70 C44 63 38 66 40 71 C42 75 47 73 50 71 C53 73 58 75 60 71 C62 66 56 63 50 70 Z" fill={RUST.light} />
      <circle cx="50" cy="70.5" r="2.4" fill={RUST.dark} />
    </StickerFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 단풍잎 · 참나무잎                                                   */
/* ------------------------------------------------------------------ */

const MAPLE_PATH =
  "M50 6 L58 26 L68 20 L64 42 L82 32 L78 46 L94 48 L80 60 L86 70 L64 66 L66 82 L54 72 L52 90 L48 90 L46 72 L34 82 L36 66 L14 70 L20 60 L6 48 L22 46 L18 32 L36 42 L32 20 L42 26 Z";

export function MapleLeaf({ tone = "rust", ...props }: StickerProps & { tone?: "rust" | "gold" | "red" }) {
  const id = useSvgId();
  const [light, base, dark] =
    tone === "gold"
      ? ["#FFD36B", "#E9A23B", "#9A5A12"]
      : tone === "red"
        ? ["#FF7A5C", "#D03A1E", "#7A1A0C"]
        : [RUST.light, RUST.base, RUST.dark];
  return (
    <StickerFrame viewBox="2 2 96 108" outline={2.2} {...props}>
      <defs>
        <linearGradient id={`${id}leaf`} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor={light} />
          <stop offset="0.55" stopColor={base} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
      </defs>
      <path d="M50 70 Q49 90 54 106" stroke={dark} strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <path d={MAPLE_PATH} fill={`url(#${id}leaf)`} strokeLinejoin="round" />
      <g stroke={dark} strokeOpacity="0.55" strokeWidth="1.2" fill="none" strokeLinecap="round">
        <path d="M50 70 L50 12 M50 60 L80 38 M50 60 L20 38 M50 64 L86 52 M50 64 L14 52 M50 66 L60 80 M50 66 L40 80" />
      </g>
    </StickerFrame>
  );
}

const OAK_PATH =
  "M30 6 C38 10 40 18 36 22 C44 22 48 30 40 36 C50 38 50 48 40 52 C50 56 48 66 38 66 C46 72 42 82 34 80 C36 88 32 94 30 96 C28 94 24 88 26 80 C18 82 14 72 22 66 C12 66 10 56 20 52 C10 48 10 38 20 36 C12 30 16 22 24 22 C20 18 22 10 30 6Z";

export function OakLeaf(props: StickerProps) {
  const id = useSvgId();
  return (
    <StickerFrame viewBox="6 2 48 108" outline={2} {...props}>
      <defs>
        <linearGradient id={`${id}leaf`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#D9A065" />
          <stop offset="0.6" stopColor={BROWN.light} />
          <stop offset="1" stopColor={BROWN.base} />
        </linearGradient>
      </defs>
      <path d={OAK_PATH} fill={`url(#${id}leaf)`} />
      <g stroke={BROWN.dark} strokeOpacity="0.55" strokeWidth="1.1" fill="none" strokeLinecap="round">
        <path d="M30 10 L30 108" />
        <path d="M30 30 L38 26 M30 30 L22 26 M30 46 L42 42 M30 46 L18 42 M30 62 L40 60 M30 62 L20 60 M30 78 L35 76 M30 78 L25 76" />
      </g>
    </StickerFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 유령 마시멜로 코코아                                                */
/* ------------------------------------------------------------------ */

export function CocoaMug(props: StickerProps) {
  const id = useSvgId();
  return (
    <StickerFrame viewBox="0 0 104 96" {...props}>
      <defs>
        <linearGradient id={`${id}mug`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={RUST.dark} />
          <stop offset="0.35" stopColor={RUST.light} />
          <stop offset="1" stopColor={RUST.base} />
        </linearGradient>
      </defs>
      <g fill="none" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="2.4" strokeLinecap="round">
        <path d="M76 22 C72 16 80 12 76 4" />
        <path d="M86 26 C82 20 90 16 86 8" />
      </g>
      <path d="M22 42 C4 42 4 74 22 74" stroke={RUST.base} strokeWidth="8" fill="none" strokeLinecap="round" />
      <path d="M20 30 H86 V74 C86 86 78 92 66 92 H40 C28 92 20 86 20 74 Z" fill={`url(#${id}mug)`} />
      <ellipse cx="53" cy="30" rx="33" ry="8" fill="#C9500F" />
      <ellipse cx="53" cy="30.5" rx="29" ry="6" fill="#6B3A1F" />
      <path
        d="M38 32 C36 15 44 7 53 7 C62 7 70 15 68 32 C64 29 60 33 56 30 C52 33 48 29 44 33 C42 31 40 32 38 32Z"
        fill="#FFFDF7"
      />
      <ellipse cx="48" cy="19" rx="2" ry="2.6" fill="#2A1E3D" />
      <ellipse cx="58" cy="19" rx="2" ry="2.6" fill="#2A1E3D" />
      <ellipse cx="53" cy="25" rx="2.2" ry="2.8" fill="#2A1E3D" />
      <rect x="26" y="40" width="5" height="40" rx="2.5" fill="#FFFFFF" opacity="0.25" />
    </StickerFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 수정 구슬 · 초                                                      */
/* ------------------------------------------------------------------ */

export function CrystalBall(props: StickerProps) {
  const id = useSvgId();
  return (
    <StickerFrame viewBox="6 6 78 96" {...props}>
      <defs>
        <radialGradient id={`${id}ball`} cx="0.38" cy="0.32" r="0.8">
          <stop offset="0" stopColor="#F4ECFF" />
          <stop offset="0.45" stopColor="#B59AE6" />
          <stop offset="1" stopColor="#3A2468" />
        </radialGradient>
        <linearGradient id={`${id}wood`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={BROWN.light} />
          <stop offset="1" stopColor={BROWN.dark} />
        </linearGradient>
      </defs>
      <path d="M22 82 H68 L74 98 H16 Z" fill={`url(#${id}wood)`} />
      <rect x="25" y="75" width="40" height="9" rx="3" fill="#A8743F" />
      <circle cx="45" cy="44" r="34" fill={`url(#${id}ball)`} />
      <path d="M24 56 C34 46 46 62 58 50 C64 44 70 48 72 52" fill="none" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
      <g fill="#FFE7A8">
        <path d={starPath(36, 36, 4, 1.6)} />
        <path d={starPath(56, 30, 3, 1.2)} />
        <path d={starPath(52, 52, 2.4, 1)} />
        <path d={starPath(30, 52, 2, 0.8)} />
      </g>
      <ellipse cx="32" cy="26" rx="8" ry="5" fill="#FFFFFF" opacity="0.55" transform="rotate(-30 32 26)" />
    </StickerFrame>
  );
}

export function Candle(props: StickerProps) {
  const id = useSvgId();
  return (
    <StickerFrame viewBox="4 0 62 98" {...props}>
      <defs>
        <linearGradient id={`${id}jar`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7A3410" />
          <stop offset="0.4" stopColor="#D9782E" />
          <stop offset="1" stopColor="#8A3E14" />
        </linearGradient>
        <linearGradient id={`${id}flame`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF6C9" />
          <stop offset="0.5" stopColor="#FFC93C" />
          <stop offset="1" stopColor="#FF7A1A" />
        </linearGradient>
        <radialGradient id={`${id}glow`}>
          <stop offset="0" stopColor="#FFD25A" stopOpacity="0.6" />
          <stop offset="1" stopColor="#FFD25A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="35" cy="22" r="18" fill={`url(#${id}glow)`} />
      <rect x="10" y="34" width="50" height="60" rx="8" fill={`url(#${id}jar)`} />
      <ellipse cx="35" cy="37" rx="21" ry="4" fill="#F6D7A7" />
      <path d="M35 36 V28" stroke="#3A2414" strokeWidth="1.6" />
      <path d="M35 10 C42 19 42 27 35 31 C28 27 28 19 35 10Z" fill={`url(#${id}flame)`} />
      <rect x="16" y="54" width="38" height="24" rx="2" fill={CREAM} />
      <g stroke={BROWN.base} strokeWidth="1.2" strokeLinecap="round">
        <path d="M22 61 H48 M25 66 H45 M28 71 H42" />
      </g>
      <rect x="14" y="40" width="4" height="46" rx="2" fill="#FFFFFF" opacity="0.2" />
    </StickerFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 체크 · 땡땡이 별, 깅엄 리본, 쿠키                                   */
/* ------------------------------------------------------------------ */

export function PatternStar({ pattern = "plaid", ...props }: StickerProps & { pattern?: "plaid" | "polka" }) {
  const id = useSvgId();
  return (
    <StickerFrame viewBox="0 0 60 60" outline={2.2} {...props}>
      <defs>
        {pattern === "plaid" ? (
          <pattern id={`${id}fill`} width="9" height="9" patternUnits="userSpaceOnUse">
            <rect width="9" height="9" fill="#E9D9BF" />
            <rect width="9" height="3" fill={BROWN.base} opacity="0.45" />
            <rect width="3" height="9" fill={BROWN.base} opacity="0.45" />
            <rect y="6" width="9" height="0.8" fill={RUST.base} opacity="0.6" />
          </pattern>
        ) : (
          <pattern id={`${id}fill`} width="10" height="10" patternUnits="userSpaceOnUse">
            <rect width="10" height="10" fill="#4A2E22" />
            <circle cx="2.5" cy="2.5" r="1.8" fill={CREAM} />
            <circle cx="7.5" cy="7.5" r="1.8" fill={CREAM} />
          </pattern>
        )}
      </defs>
      <path d={starPath(30, 32, 27, 11.5)} fill={`url(#${id}fill)`} stroke={BROWN.dark} strokeWidth="1" strokeLinejoin="round" />
    </StickerFrame>
  );
}

export function GinghamBow(props: StickerProps) {
  const id = useSvgId();
  const fill = `url(#${id}check)`;
  return (
    <StickerFrame viewBox="28 76 64 50" outline={2.2} {...props}>
      <defs>
        <pattern id={`${id}check`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(20)">
          <rect width="6" height="6" fill="#FFF8EC" />
          <rect width="6" height="3" fill={BROWN.base} opacity="0.5" />
          <rect width="3" height="6" fill={BROWN.base} opacity="0.5" />
        </pattern>
      </defs>
      <path d="M57 99 L45 119 L51.5 117 L54.5 122.5 L61.5 100 Z" fill={fill} stroke={BROWN.dark} strokeWidth="0.8" />
      <path d="M63 99 L75 119 L68.5 117 L65.5 122.5 L58.5 100 Z" fill={fill} stroke={BROWN.dark} strokeWidth="0.8" />
      <path d="M60 94 C46 79 29 83 33 96 C36 107 52 105 60 99 Z" fill={fill} stroke={BROWN.dark} strokeWidth="0.8" />
      <path d="M60 94 C74 79 91 83 87 96 C84 107 68 105 60 99 Z" fill={fill} stroke={BROWN.dark} strokeWidth="0.8" />
      <rect x="53.5" y="90.5" width="13" height="11" rx="4.5" fill={BROWN.base} />
    </StickerFrame>
  );
}

const COOKIE_CHIPS: [number, number, number][] = [
  [20, 22, 3.4], [34, 16, 2.6], [42, 30, 3.6], [24, 38, 2.8], [36, 44, 3], [14, 32, 2.2], [46, 18, 2],
];

export function Cookie(props: StickerProps) {
  const id = useSvgId();
  return (
    <StickerFrame viewBox="2 2 56 56" outline={2} {...props}>
      <defs>
        <radialGradient id={`${id}dough`} cx="0.4" cy="0.35" r="0.8">
          <stop offset="0" stopColor="#E9B27A" />
          <stop offset="1" stopColor="#B9783E" />
        </radialGradient>
      </defs>
      <path
        d="M30 5 C40 4 50 10 54 20 C57 29 55 40 48 48 C41 55 29 57 20 53 C10 49 4 39 5 28 C6 16 17 6 30 5Z"
        fill={`url(#${id}dough)`}
      />
      {COOKIE_CHIPS.map(([x, y, r]) => (
        <ellipse key={`${x}-${y}`} cx={x + 2} cy={y + 2} rx={r} ry={r * 0.8} fill="#4A2A16" />
      ))}
    </StickerFrame>
  );
}
