import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { starPath } from "@/shared/christmas";
import {
  Bat,
  Candy,
  GinghamBow,
  MapleLeaf,
  PatternStar,
  Pumpkin,
  Spider,
  SpiderWeb,
} from "@/shared/halloween";

const HEIGHT = 104;
const TOP = 8;
const SWAG_WIDTH = 210;
const SAG = 40;
const FLAGS_PER_SWAG = 6;
const FLAG_COLORS = ["#F07B12", "#2B1B3D", "#7A4FC2", "#8BD450"] as const;

const swagPoint = (start: number, end: number, t: number) => {
  const controlX = (start + end) / 2;
  const controlY = TOP + SAG;
  const x = (1 - t) ** 2 * start + 2 * (1 - t) * t * controlX + t ** 2 * end;
  const y = (1 - t) ** 2 * TOP + 2 * (1 - t) * t * controlY + t ** 2 * TOP;
  const dx = 2 * (1 - t) * (controlX - start) + 2 * t * (end - controlX);
  const dy = 2 * (1 - t) * (controlY - TOP) + 2 * t * (TOP - controlY);
  return { x, y, angle: (Math.atan2(dy, dx) * 180) / Math.PI };
};

interface Hanging {
  key: string;
  x: number;
  length: number;
  node: ReactNode;
  delay: number;
  /** 거미처럼 줄을 타고 오르내리는지 */
  bounce?: boolean;
}

const buildBunting = (width: number) => {
  const count = Math.max(2, Math.round(width / SWAG_WIDTH));
  const swag = width / count;
  const center = Math.round(count / 2);

  const ropes = Array.from({ length: count }, (_, index) => {
    const start = index * swag;
    const end = start + swag;
    return `M${start} ${TOP} Q${(start + end) / 2} ${TOP + SAG} ${end} ${TOP}`;
  });

  const flags = Array.from({ length: count }, (_, index) =>
    Array.from({ length: FLAGS_PER_SWAG }, (_, order) => {
      const t = (order + 0.5) / FLAGS_PER_SWAG;
      const { x, y, angle } = swagPoint(index * swag, (index + 1) * swag, t);
      return {
        key: `${index}-${order}`,
        x,
        y,
        angle,
        color: FLAG_COLORS[(index * FLAGS_PER_SWAG + order) % FLAG_COLORS.length],
        delay: ((index * 7 + order * 3) % 10) / 10,
      };
    }),
  ).flat();

  const hangings: Hanging[] = Array.from({ length: count - 1 }, (_, offset) => {
    const index = offset + 1;
    const x = index * swag;
    const delay = (index % 4) * 0.45;
    if (index === center) {
      return {
        key: "pumpkin",
        x,
        length: 8,
        delay,
        node: <Pumpkin x={x - 30} y={TOP + 10} width={60} height={52} />,
      };
    }
    if (index === 1 && count >= 4) {
      return {
        key: "spider",
        x,
        length: 30,
        delay,
        bounce: true,
        node: <Spider x={x - 14} y={TOP + 30} width={28} height={26} />,
      };
    }
    const length = 12 + (index % 3) * 10;
    const y = TOP + length;
    // 박쥐 → 체크무늬 별 → 사탕 → 단풍잎 → 땡땡이 별 순서로 돌아가며 건다.
    const renderers = [
      // 박쥐는 거꾸로 매달린 모습으로 그린다.
      () => (
        <g transform={`rotate(180 ${x} ${y + 9})`}>
          <Bat x={x - 22} y={y} width={44} height={18} />
        </g>
      ),
      () => <PatternStar x={x - 15} y={y} width={30} height={30} pattern="plaid" />,
      () => <Candy x={x - 20} y={y} width={40} height={18} color="purple" />,
      () => <MapleLeaf x={x - 14} y={y} width={28} height={31} tone="gold" />,
      () => <PatternStar x={x - 14} y={y} width={28} height={28} pattern="polka" />,
    ];
    return { key: `item-${index}`, x, length, delay, node: renderers[index % renderers.length]() };
  });

  return { ropes, flags, hangings, knots: Array.from({ length: count + 1 }, (_, index) => index * swag) };
};

/** 페이지 맨 위에 걸리는 할로윈 깃발 가랜드. 장식이 흔들리고 거미가 줄을 타고 오르내린다. */
export default function Bunting() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.round(entry.contentRect.width));
    });
    observer.observe(wrapper);
    return () => observer.disconnect();
  }, []);

  const bunting = useMemo(() => (width > 0 ? buildBunting(width) : null), [width]);

  return (
    <Wrapper ref={wrapperRef} aria-hidden="true">
      {bunting && (
        <svg width={width} height={HEIGHT} overflow="visible">
          <SpiderWeb x={0} y={0} width={86} height={86} />
          <g transform={`translate(${width} 0) scale(-1 1)`}>
            <SpiderWeb x={0} y={0} width={86} height={86} />
          </g>

          {bunting.hangings.map(({ key, x, length, node, delay, bounce }) => {
            const Motion = bounce ? Dangle : Swing;
            return (
              <Motion key={key} style={{ transformOrigin: `${x}px ${TOP}px`, animationDelay: `${delay}s` }}>
                <line x1={x} y1={TOP} x2={x} y2={TOP + length + 4} stroke="#D9CCEB" strokeOpacity="0.7" strokeWidth="1" />
                {node}
              </Motion>
            );
          })}

          {bunting.ropes.map((d) => (
            <path key={d} d={d} fill="none" stroke="#7A5A3A" strokeWidth="2.2" />
          ))}

          {bunting.flags.map(({ key, x, y, angle, color, delay }) => (
            <g key={key} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle.toFixed(0)})`}>
              <Flag style={{ animationDelay: `${delay}s` }}>
                <path d="M-10 0 H10 L0 25 Z" fill={color} stroke="#140D20" strokeOpacity="0.35" strokeWidth="0.8" />
                <path d="M-10 0 H10 L8.6 3.2 H-8.6 Z" fill="#FFFFFF" opacity="0.18" />
                {color === "#2B1B3D" ? (
                  <path d={starPath(0, 10, 4, 1.7)} fill="#FFD25A" />
                ) : (
                  <circle cx="0" cy="10" r="2" fill="#140D20" opacity="0.35" />
                )}
              </Flag>
            </g>
          ))}

          {bunting.knots.map((x) => (
            <GinghamBow key={x} x={x - 13} y={TOP - 8} width={26} height={20} />
          ))}
        </svg>
      )}
    </Wrapper>
  );
}

const swing = keyframes`
  from { transform: rotate(-5deg); }
  to { transform: rotate(5deg); }
`;

const dangle = keyframes`
  from { transform: translateY(-14px); }
  to { transform: translateY(6px); }
`;

const flutter = keyframes`
  from { transform: rotate(-4deg); }
  to { transform: rotate(4deg); }
`;

const Wrapper = styled.div`
  height: ${HEIGHT}px;
  margin: calc(-1 * var(--main-inset)) calc(-1 * var(--main-inset)) 0;
  pointer-events: none;
  line-height: 0;
`;

const Swing = styled.g`
  animation: ${swing} 2.4s ease-in-out infinite alternate;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Dangle = styled.g`
  animation: ${dangle} 2.8s ease-in-out infinite alternate;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Flag = styled.g`
  transform-origin: 0 0;
  transform-box: view-box;
  animation: ${flutter} 1.6s ease-in-out infinite alternate;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
