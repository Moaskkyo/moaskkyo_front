import type { SVGProps } from "react";
import { useSvgId } from "@/shared/christmas";
import JewelFrame from "./JewelFrame";
import { sparklePath, starPoints } from "./shape";

export type JewelProps = Omit<SVGProps<SVGSVGElement>, "viewBox" | "children">;

/** 은 · 진주 */
const SILVER = ["#FFFFFF", "#E4E8ED", "#A9B0BA", "#79818C"] as const;

function SilverGradient({ id, vertical = true }: { id: string; vertical?: boolean }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2={vertical ? "0.3" : "1"} y2={vertical ? "1" : "0.5"}>
      <stop offset="0" stopColor={SILVER[0]} />
      <stop offset="0.4" stopColor={SILVER[1]} />
      <stop offset="0.75" stopColor={SILVER[2]} />
      <stop offset="1" stopColor={SILVER[1]} />
    </linearGradient>
  );
}

/** 진주처럼 분홍·라벤더·민트가 비치는 무지갯빛 */
function PearlSheen({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" />
      <stop offset="0.35" stopColor="#F3E6FF" stopOpacity="0.5" />
      <stop offset="0.6" stopColor="#E6FFF6" stopOpacity="0.35" />
      <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
    </linearGradient>
  );
}

/* ------------------------------------------------------------------ */
/* 은색 별 (각진 면이 빛을 받는 입체 별)                                */
/* ------------------------------------------------------------------ */

export function SilverStar(props: JewelProps) {
  const points = starPoints(20, 21, 19, 8);
  return (
    <JewelFrame viewBox="0 0 40 40" {...props}>
      {points.map(([x, y], index) => {
        const [nx, ny] = points[(index + 1) % points.length];
        // 왼쪽 위 면은 밝게, 오른쪽 아래 면은 어둡게
        const light = index % 2 === 0 ? (index < 5 ? "#FFFFFF" : "#D9DEE4") : index < 5 ? "#C3C9D1" : "#9098A3";
        return <path key={index} d={`M20 21 L${x} ${y} L${nx} ${ny} Z`} fill={light} />;
      })}
      <path d={sparklePath(14, 12, 3)} fill="#FFFFFF" />
    </JewelFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 물방울                                                              */
/* ------------------------------------------------------------------ */

export function Dewdrop(props: JewelProps) {
  const id = useSvgId();
  return (
    <svg viewBox="0 0 30 30" aria-hidden="true" focusable="false" overflow="visible" {...props}>
      <defs>
        <radialGradient id={`${id}drop`} cx="0.6" cy="0.7" r="0.7">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.85" />
          <stop offset="0.6" stopColor="#E9EDF1" stopOpacity="0.5" />
          <stop offset="1" stopColor="#8E97A3" stopOpacity="0.65" />
        </radialGradient>
      </defs>
      <ellipse cx="16" cy="18" rx="12" ry="11" fill="#6E7681" opacity="0.12" />
      <circle cx="15" cy="15" r="12" fill={`url(#${id}drop)`} />
      <ellipse cx="10.5" cy="9.5" rx="4" ry="2.6" fill="#FFFFFF" opacity="0.95" transform="rotate(-30 10.5 9.5)" />
      <circle cx="19" cy="21" r="1.4" fill="#FFFFFF" opacity="0.8" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* 진주빛 백합                                                          */
/* ------------------------------------------------------------------ */

const PETAL = "M0 0 C-14 -8 -19 -28 -6 -43 Q0 -50 6 -43 C19 -28 14 -8 0 0Z";

export function Lily(props: JewelProps) {
  const id = useSvgId();
  return (
    <JewelFrame viewBox="-52 -52 104 104" {...props}>
      <defs>
        <linearGradient id={`${id}petal`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#E58FAA" />
          <stop offset="0.45" stopColor="#F4B9CB" />
          <stop offset="1" stopColor="#FCE6EE" />
        </linearGradient>
        <linearGradient id={`${id}back`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#D97C9A" />
          <stop offset="1" stopColor="#F6CCD9" />
        </linearGradient>
        <PearlSheen id={`${id}sheen`} />
        <radialGradient id={`${id}heart`}>
          <stop offset="0" stopColor="#F7F1C8" />
          <stop offset="1" stopColor="#E9A6BB" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* 뒤쪽 꽃잎 세 장 */}
      {[30, 150, 270].map((angle) => (
        <path key={angle} d={PETAL} fill={`url(#${id}back)`} transform={`rotate(${angle}) scale(0.94 1.04)`} />
      ))}
      {/* 앞쪽 꽃잎 세 장: 진주 광택과 가운데 주름 */}
      {[90, 210, 330].map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path d={PETAL} fill={`url(#${id}petal)`} />
          <path d={PETAL} fill={`url(#${id}sheen)`} transform="scale(0.8 0.92)" />
          <path d="M0 -4 C-1 -18 0 -32 0 -42" stroke="#D8708F" strokeWidth="0.9" strokeOpacity="0.55" fill="none" />
          <path d="M-3 -30 C-6 -24 -6 -16 -4 -10" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        </g>
      ))}
      <circle r="14" fill={`url(#${id}heart)`} />
      {/* 수술 */}
      <g stroke="#E8DDB0" strokeWidth="0.9" strokeLinecap="round">
        {[-60, -25, 10, 45, 80, 115].map((angle) => {
          const rad = (angle * Math.PI) / 180;
          return <line key={angle} x1="0" y1="0" x2={Math.cos(rad - Math.PI / 2) * 20} y2={Math.sin(rad - Math.PI / 2) * 20} />;
        })}
      </g>
      <g fill="#D9B45E">
        {[-60, -25, 10, 45, 80, 115].map((angle) => {
          const rad = (angle * Math.PI) / 180;
          return (
            <ellipse
              key={angle}
              cx={Math.cos(rad - Math.PI / 2) * 21}
              cy={Math.sin(rad - Math.PI / 2) * 21}
              rx="1.4"
              ry="3"
              transform={`rotate(${angle} ${Math.cos(rad - Math.PI / 2) * 21} ${Math.sin(rad - Math.PI / 2) * 21})`}
            />
          );
        })}
      </g>
    </JewelFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 연분홍 장미 (정원 장미처럼 코랄빛)                                   */
/* ------------------------------------------------------------------ */

export function Rose({ leaves = true, ...props }: JewelProps & { leaves?: boolean }) {
  const id = useSvgId();
  return (
    <JewelFrame viewBox="2 2 60 60" {...props}>
      <defs>
        <radialGradient id={`${id}petal`} cx="0.5" cy="0.45" r="0.6">
          <stop offset="0" stopColor="#E9858F" />
          <stop offset="0.45" stopColor="#F4A9AE" />
          <stop offset="0.85" stopColor="#FAD0CF" />
          <stop offset="1" stopColor="#FFF0EE" />
        </radialGradient>
        <linearGradient id={`${id}leaf`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9FB89A" />
          <stop offset="1" stopColor="#577A5E" />
        </linearGradient>
      </defs>
      {leaves && (
        <g fill={`url(#${id}leaf)`} opacity="0.9">
          <path d="M10 46 C6 36 14 30 24 38 C20 44 16 48 10 46Z" />
          <path d="M54 48 C58 38 50 32 40 40 C44 46 48 50 54 48Z" />
        </g>
      )}
      <path d="M32 54 C16 54 8 42 12 30 C14 24 20 22 24 24 C20 16 28 10 34 12 C42 10 50 18 46 26 C52 26 56 34 52 42 C48 50 40 54 32 54Z" fill={`url(#${id}petal)`} />
      <path d="M32 48 C22 48 16 40 19 32 C22 26 28 26 30 28 C30 22 38 20 42 24 C46 28 46 34 42 38 C46 42 40 48 32 48Z" fill="#F3A1A8" opacity="0.75" />
      <g fill="none" stroke="#D96B7A" strokeWidth="1.3" strokeLinecap="round" opacity="0.7">
        <path d="M31 42 C25 42 22 36 25 31 C28 27 34 27 37 30 C40 33 39 38 35 40" />
        <path d="M31 37 C29 35 30 32 33 32 C35 32 36 34 34 36" />
      </g>
      <g fill="none" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.2" strokeLinecap="round">
        <path d="M14 32 C16 26 20 25 23 26" />
        <path d="M27 14 C31 12 36 13 38 15" />
        <path d="M50 36 C50 41 47 45 43 47" />
      </g>
    </JewelFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 은 티아라 · 향수병 · 찻잔 · 손거울                                   */
/* ------------------------------------------------------------------ */

const TIARA_PEARLS: [number, number, number][] = [
  [14, 46, 2.4], [24, 34, 2.8], [37, 24, 3.2], [63, 24, 3.2], [76, 34, 2.8], [86, 46, 2.4],
];

export function Tiara(props: JewelProps) {
  const id = useSvgId();
  const silver = `url(#${id}silver)`;
  return (
    <JewelFrame viewBox="2 2 96 60" {...props}>
      <defs>
        <SilverGradient id={`${id}silver`} />
        <radialGradient id={`${id}pearl`} cx="0.35" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.6" stopColor="#FBEFF3" />
          <stop offset="1" stopColor="#DCC9D0" />
        </radialGradient>
        <radialGradient id={`${id}gem`} cx="0.4" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.45" stopColor="#F6C4D3" />
          <stop offset="1" stopColor="#D47E9A" />
        </radialGradient>
      </defs>
      <path d="M6 56 C26 46 74 46 94 56 L92 60 C72 51 28 51 8 60 Z" fill={silver} />
      <g fill="none" stroke={silver} strokeWidth="2" strokeLinecap="round">
        <path d="M10 54 C10 40 22 32 30 40 C34 44 30 50 26 48" />
        <path d="M90 54 C90 40 78 32 70 40 C66 44 70 50 74 48" />
        <path d="M28 50 C26 30 40 16 50 10 C60 16 74 30 72 50" />
        <path d="M38 50 C38 36 44 28 50 24 C56 28 62 36 62 50" />
      </g>
      {TIARA_PEARLS.map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={`url(#${id}pearl)`} />
      ))}
      <path d="M50 30 C56 38 57 44 50 48 C43 44 44 38 50 30Z" fill={`url(#${id}gem)`} stroke={SILVER[2]} strokeWidth="0.8" />
      <circle cx="50" cy="7" r="3.4" fill={`url(#${id}pearl)`} />
      <path d={sparklePath(50, 7, 6)} fill="#FFFFFF" opacity="0.8" />
    </JewelFrame>
  );
}

export function Perfume(props: JewelProps) {
  const id = useSvgId();
  return (
    <JewelFrame viewBox="6 0 52 80" {...props}>
      <defs>
        <linearGradient id={`${id}glass`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#F4D9E1" />
          <stop offset="0.3" stopColor="#FFFAFB" />
          <stop offset="0.7" stopColor="#EEC6D2" />
          <stop offset="1" stopColor="#D79BAE" />
        </linearGradient>
        <SilverGradient id={`${id}silver`} vertical={false} />
        <PearlSheen id={`${id}sheen`} />
      </defs>
      <path d="M32 2 L42 12 L32 22 L22 12 Z" fill={`url(#${id}silver)`} />
      <path d="M32 2 V22 M22 12 H42" stroke="#FFFFFF" strokeWidth="0.8" />
      <rect x="25" y="21" width="14" height="8" rx="1.5" fill={`url(#${id}silver)`} />
      <path d="M14 40 C14 32 22 29 32 29 C42 29 50 32 50 40 V66 C50 74 44 78 32 78 C20 78 14 74 14 66 Z" fill={`url(#${id}glass)`} />
      <path d="M14 40 C14 32 22 29 32 29 C42 29 50 32 50 40 V66 C50 74 44 78 32 78 C20 78 14 74 14 66 Z" fill={`url(#${id}sheen)`} />
      <rect x="17" y="36" width="3" height="34" rx="1.5" fill="#FFFFFF" opacity="0.7" />
      <path d={sparklePath(40, 56, 5)} fill="#FFFFFF" />
    </JewelFrame>
  );
}

export function Teacup(props: JewelProps) {
  const id = useSvgId();
  return (
    <JewelFrame viewBox="0 6 76 58" {...props}>
      <defs>
        <linearGradient id={`${id}china`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ECE4E7" />
          <stop offset="0.35" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E7DDE1" />
        </linearGradient>
        <SilverGradient id={`${id}silver`} vertical={false} />
      </defs>
      <ellipse cx="38" cy="56" rx="34" ry="7" fill={`url(#${id}china)`} stroke={`url(#${id}silver)`} strokeWidth="1.6" />
      <path d="M58 26 C72 24 72 44 56 44" fill="none" stroke={`url(#${id}silver)`} strokeWidth="4" strokeLinecap="round" />
      <path d="M14 22 H62 C62 40 54 54 38 54 C22 54 14 40 14 22 Z" fill={`url(#${id}china)`} />
      <ellipse cx="38" cy="22" rx="24" ry="5" fill="#F2C9D3" stroke={`url(#${id}silver)`} strokeWidth="2" />
      <circle cx="38" cy="42" r="5" fill="#F4A9AE" />
      <path d="M35.5 41 C37 39 40.5 39 40.5 42.5" stroke="#D96B7A" strokeWidth="1" fill="none" />
      <ellipse cx="30.5" cy="44.5" rx="3" ry="1.4" fill="#9FB89A" transform="rotate(-20 30.5 44.5)" />
      <ellipse cx="45.5" cy="44.5" rx="3" ry="1.4" fill="#9FB89A" transform="rotate(20 45.5 44.5)" />
    </JewelFrame>
  );
}

export function HandMirror(props: JewelProps) {
  const id = useSvgId();
  const silver = `url(#${id}silver)`;
  return (
    <JewelFrame viewBox="6 0 52 96" {...props}>
      <defs>
        <SilverGradient id={`${id}silver`} vertical={false} />
        <linearGradient id={`${id}glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.5" stopColor="#F6E9EE" />
          <stop offset="1" stopColor="#DCCAD2" />
        </linearGradient>
      </defs>
      <path d="M28 58 H36 L35 86 C35 90 29 90 29 86 Z" fill={silver} />
      <circle cx="32" cy="90" r="4" fill={silver} />
      <ellipse cx="32" cy="32" rx="24" ry="29" fill={silver} />
      <g fill="#FFFFFF">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
          const rad = (angle * Math.PI) / 180;
          return <circle key={angle} cx={32 + Math.cos(rad) * 22} cy={32 + Math.sin(rad) * 27} r="1.6" />;
        })}
      </g>
      <ellipse cx="32" cy="32" rx="18" ry="23" fill={`url(#${id}glass)`} />
      <path d="M22 22 C24 16 28 13 32 12" stroke="#FFFFFF" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    </JewelFrame>
  );
}
