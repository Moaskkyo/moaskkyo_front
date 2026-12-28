import { StickerFrame, starPath, useSvgId, type StickerProps } from "@/shared/christmas";

const FISH_COLORS = {
  orange: ["#FFB36B", "#FF7A2E", "#C9501A"],
  blue: ["#8FE0FF", "#2FA8E0", "#16679A"],
  yellow: ["#FFF08A", "#FFC93C", "#D99412"],
} as const;

/* ------------------------------------------------------------------ */
/* 물고기                                                              */
/* ------------------------------------------------------------------ */

export function Fish({ color = "orange", ...props }: StickerProps & { color?: keyof typeof FISH_COLORS }) {
  const id = useSvgId();
  const [light, base, dark] = FISH_COLORS[color];
  return (
    <StickerFrame viewBox="0 6 76 48" outline={2.4} {...props}>
      <defs>
        <linearGradient id={`${id}body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={light} />
          <stop offset="0.6" stopColor={base} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
      </defs>
      {/* 꼬리 */}
      <path d="M54 30 L74 14 C70 24 70 36 74 46 Z" fill={base} />
      {/* 등·배 지느러미 */}
      <path d="M22 16 C30 6 42 8 46 16 Z" fill={dark} opacity="0.85" />
      <path d="M28 44 C32 52 40 52 42 44 Z" fill={dark} opacity="0.85" />
      <ellipse cx="32" cy="30" rx="26" ry="16" fill={`url(#${id}body)`} />
      {/* 흰 줄무늬 */}
      {color === "orange" && (
        <g fill="#FFFFFF" stroke="#2A2A2A" strokeWidth="1">
          <path d="M20 16 C24 24 24 36 20 44 C16 40 15 22 20 16 Z" />
          <path d="M38 15 C42 24 42 36 38 45 C34 40 34 20 38 15 Z" />
        </g>
      )}
      {color !== "orange" && (
        <g fill="#FFFFFF" opacity="0.45">
          <circle cx="30" cy="24" r="2.4" />
          <circle cx="38" cy="30" r="2" />
          <circle cx="28" cy="34" r="1.8" />
        </g>
      )}
      <path d="M34 30 C38 26 44 26 46 30" fill="none" stroke={dark} strokeWidth="1.4" strokeLinecap="round" opacity="0.6" />
      <circle cx="14" cy="27" r="4.6" fill="#FFFFFF" />
      <circle cx="13" cy="27.5" r="2.8" fill="#1B2430" />
      <circle cx="12" cy="26" r="1" fill="#FFFFFF" />
      <path d="M7 34 Q9 36 11 34" fill="none" stroke="#1B2430" strokeWidth="1.2" strokeLinecap="round" />
    </StickerFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 고래                                                                */
/* ------------------------------------------------------------------ */

export function Whale(props: StickerProps) {
  const id = useSvgId();
  return (
    <StickerFrame viewBox="0 0 140 96" {...props}>
      <defs>
        <linearGradient id={`${id}body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6FC3EC" />
          <stop offset="1" stopColor="#2C7FB8" />
        </linearGradient>
      </defs>
      {/* 물줄기 */}
      <g fill="none" stroke="#9ADFF5" strokeWidth="3.4" strokeLinecap="round">
        <path d="M48 26 C46 16 40 12 34 12" />
        <path d="M50 26 V8" />
        <path d="M52 26 C54 16 60 12 66 12" />
      </g>
      <g fill="#CFF2FB">
        <circle cx="34" cy="11" r="3" />
        <circle cx="50" cy="6" r="3" />
        <circle cx="66" cy="11" r="3" />
      </g>
      {/* 꼬리 */}
      <path d="M108 56 C118 40 128 32 138 30 C134 40 136 46 140 50 C130 52 122 58 116 66 Z" fill="#2C7FB8" />
      <path d="M8 62 C8 40 28 28 52 28 C80 28 104 40 116 60 C108 80 84 90 56 90 C26 90 8 80 8 62 Z" fill={`url(#${id}body)`} />
      {/* 배 */}
      <path d="M14 70 C30 86 70 90 104 72 C86 84 60 88 40 86 C26 84 16 78 14 70 Z" fill="#E6F7FD" />
      <g stroke="#9FD6EC" strokeWidth="1.6" strokeLinecap="round">
        <path d="M30 78 L32 84 M44 81 L45 87 M58 82 L58 88 M72 81 L71 87" />
      </g>
      {/* 지느러미 */}
      <path d="M56 70 C62 80 72 82 78 78 C72 74 66 70 60 66 Z" fill="#2C7FB8" />
      <circle cx="32" cy="56" r="5" fill="#1B2430" />
      <circle cx="30.5" cy="54.5" r="1.6" fill="#FFFFFF" />
      <ellipse cx="24" cy="66" rx="5.5" ry="3" fill="#FF9FB2" opacity="0.7" />
      <path d="M14 64 Q20 70 28 66" fill="none" stroke="#1B2430" strokeWidth="1.6" strokeLinecap="round" />
    </StickerFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 해파리 · 불가사리 · 조개 · 게 · 닻                                   */
/* ------------------------------------------------------------------ */

export function Jellyfish(props: StickerProps) {
  const id = useSvgId();
  return (
    <StickerFrame viewBox="4 2 56 84" outline={2} {...props}>
      <defs>
        <radialGradient id={`${id}bell`} cx="0.5" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#FFE3F3" />
          <stop offset="0.6" stopColor="#F7A8D8" />
          <stop offset="1" stopColor="#C77DE0" />
        </radialGradient>
      </defs>
      <g fill="none" stroke="#E7A3E8" strokeWidth="2.4" strokeLinecap="round">
        <path d="M18 34 C14 46 22 54 16 66" />
        <path d="M27 36 C25 50 31 60 27 78" />
        <path d="M37 36 C39 50 33 60 37 78" />
        <path d="M46 34 C50 46 42 54 48 66" />
      </g>
      <path d="M6 34 C6 14 18 4 32 4 C46 4 58 14 58 34 C52 30 48 38 42 34 C38 38 34 34 32 38 C30 34 26 38 22 34 C16 38 12 30 6 34 Z" fill={`url(#${id}bell)`} />
      <ellipse cx="22" cy="16" rx="6" ry="3.4" fill="#FFFFFF" opacity="0.6" transform="rotate(-24 22 16)" />
      <circle cx="25" cy="24" r="2" fill="#4A2A4A" />
      <circle cx="39" cy="24" r="2" fill="#4A2A4A" />
      <path d="M29 28 Q32 31 35 28" fill="none" stroke="#4A2A4A" strokeWidth="1.3" strokeLinecap="round" />
    </StickerFrame>
  );
}

export function Starfish(props: StickerProps) {
  const id = useSvgId();
  return (
    <StickerFrame viewBox="0 0 60 60" outline={2.2} {...props}>
      <defs>
        <radialGradient id={`${id}star`} cx="0.45" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#FFC9A6" />
          <stop offset="0.6" stopColor="#FF8A65" />
          <stop offset="1" stopColor="#D9573A" />
        </radialGradient>
      </defs>
      <path d={starPath(30, 32, 28, 12)} fill={`url(#${id}star)`} strokeLinejoin="round" stroke="#D9573A" strokeWidth="1.5" />
      <g fill="#FFE8D6">
        {[0, 72, 144, 216, 288].map((angle) =>
          [8, 15].map((distance) => {
            const rad = ((angle - 90) * Math.PI) / 180;
            return <circle key={`${angle}-${distance}`} cx={30 + Math.cos(rad) * distance} cy={32 + Math.sin(rad) * distance} r="1.6" />;
          }),
        )}
      </g>
    </StickerFrame>
  );
}

export function Shell(props: StickerProps) {
  const id = useSvgId();
  return (
    <StickerFrame viewBox="0 0 64 58" outline={2.2} {...props}>
      <defs>
        <linearGradient id={`${id}shell`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF2EA" />
          <stop offset="0.6" stopColor="#FFC7B8" />
          <stop offset="1" stopColor="#F29A8A" />
        </linearGradient>
      </defs>
      <path d="M24 48 H40 L42 56 H22 Z" fill="#F29A8A" />
      <path d="M32 50 C14 50 2 38 4 24 C6 10 18 2 32 2 C46 2 58 10 60 24 C62 38 50 50 32 50 Z" fill={`url(#${id}shell)`} />
      <g fill="none" stroke="#E58474" strokeWidth="1.6" strokeLinecap="round">
        {[-50, -28, -9, 9, 28, 50].map((angle) => {
          const rad = ((angle - 90) * Math.PI) / 180;
          return <path key={angle} d={`M32 50 L${32 + Math.cos(rad) * 44} ${50 + Math.sin(rad) * 44}`} />;
        })}
      </g>
      <path d="M14 18 C18 10 24 7 30 6" stroke="#FFFFFF" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    </StickerFrame>
  );
}

export function Crab(props: StickerProps) {
  return (
    <StickerFrame viewBox="0 4 80 56" outline={2.2} {...props}>
      <g fill="none" stroke="#E2463A" strokeWidth="3" strokeLinecap="round">
        <path d="M16 40 L6 48 M18 44 L10 54 M64 40 L74 48 M62 44 L70 54" />
        <path d="M20 30 L12 20 M60 30 L68 20" />
      </g>
      <path d="M4 14 C4 6 16 4 18 12 L12 14 L18 18 C14 24 4 22 4 14 Z" fill="#FF6B57" />
      <path d="M76 14 C76 6 64 4 62 12 L68 14 L62 18 C66 24 76 22 76 14 Z" fill="#FF6B57" />
      <ellipse cx="40" cy="40" rx="24" ry="16" fill="#FF6B57" />
      <ellipse cx="34" cy="34" rx="8" ry="4" fill="#FFFFFF" opacity="0.35" />
      <path d="M32 26 V18 M48 26 V18" stroke="#E2463A" strokeWidth="2.4" />
      <circle cx="32" cy="17" r="4" fill="#FFFFFF" />
      <circle cx="48" cy="17" r="4" fill="#FFFFFF" />
      <circle cx="32.5" cy="17.5" r="2" fill="#1B2430" />
      <circle cx="48.5" cy="17.5" r="2" fill="#1B2430" />
      <path d="M35 44 Q40 48 45 44" fill="none" stroke="#9E2A22" strokeWidth="1.6" strokeLinecap="round" />
    </StickerFrame>
  );
}

export function Anchor(props: StickerProps) {
  return (
    <StickerFrame viewBox="0 0 60 64" outline={2.2} {...props}>
      <g fill="none" stroke="#0A6F8E" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="30" cy="9" r="5" />
        <path d="M30 14 V58" />
        <path d="M18 24 H42" />
        <path d="M6 40 C8 52 18 58 30 58 C42 58 52 52 54 40" />
      </g>
      <path d="M2 42 L6 34 L12 42 Z M48 42 L54 34 L58 42 Z" fill="#0A6F8E" />
      <path d="M30 18 V54" stroke="#5CC6E3" strokeWidth="1.4" />
    </StickerFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 산호 · 해초                                                         */
/* ------------------------------------------------------------------ */

export function Coral({ color = "#FF7F8E", ...props }: StickerProps & { color?: string }) {
  return (
    <StickerFrame viewBox="0 0 64 70" outline={2} {...props}>
      <g fill="none" stroke={color} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M32 68 V36 C32 26 24 22 22 10" />
        <path d="M32 46 C40 40 46 30 44 16" />
        <path d="M32 56 C22 50 12 46 10 30" />
        <path d="M44 28 C50 24 54 22 56 14" />
        <path d="M22 22 C16 18 14 14 14 8" />
      </g>
      <g fill="#FFFFFF" opacity="0.5">
        <circle cx="22" cy="11" r="1.6" />
        <circle cx="44" cy="17" r="1.6" />
        <circle cx="10" cy="31" r="1.6" />
      </g>
    </StickerFrame>
  );
}

export function Seaweed(props: StickerProps) {
  return (
    <StickerFrame viewBox="0 0 30 90" outline={1.6} {...props}>
      <path d="M14 90 C4 74 22 62 12 46 C4 32 20 20 14 2 C26 18 14 32 22 46 C30 62 14 74 22 90 Z" fill="#3FB98A" />
      <path d="M15 86 C10 72 20 62 14 48 C9 36 18 24 15 10" fill="none" stroke="#2A8F68" strokeWidth="1.4" />
    </StickerFrame>
  );
}
