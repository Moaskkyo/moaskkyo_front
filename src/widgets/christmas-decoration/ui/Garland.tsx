import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  Bow,
  LEAF_PATH,
  Ornament,
  PINE_COLORS,
  Stocking,
  Wreath,
  seeded,
  type OrnamentColor,
} from "@/shared/christmas";

const HEIGHT = 104;
const TOP = 10;
/** 늘어진 가랜드 한 칸의 대략적인 폭 */
const SWAG_WIDTH = 210;
const SAG = 46;
const LIGHT_COLORS = ["#FF4D5E", "#FFD166", "#43C07A", "#FFF4D6"] as const;
const ORNAMENT_ORDER: OrnamentColor[] = ["red", "gold", "green"];

interface Point {
  x: number;
  y: number;
}

/** 두 고정점 사이에 아래로 늘어진 2차 곡선 위의 점과 기울기(도) */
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
  anchor: Point;
  length: number;
  node: ReactNode;
  delay: number;
}

const buildGarland = (width: number) => {
  const count = Math.max(2, Math.round(width / SWAG_WIDTH));
  const swag = width / count;
  const center = Math.round(count / 2);

  const needles = Array.from({ length: count }, (_, index) => {
    const start = index * swag;
    const end = start + swag;
    const steps = Math.round(swag / 6);
    return Array.from({ length: steps + 1 }, (_, step) => {
      const { x, y, angle } = swagPoint(start, end, step / steps);
      return [-38, 34, 150, -150].map((offset, leaf) => {
        const seed = index * 1000 + step * 10 + leaf;
        return {
          key: seed,
          x: x + (seeded(seed) - 0.5) * 6,
          y: y + (seeded(seed + 3) - 0.5) * 6,
          rotate: angle + offset + (seeded(seed + 5) - 0.5) * 30,
          color: PINE_COLORS[Math.floor(seeded(seed + 9) * PINE_COLORS.length)],
        };
      });
    }).flat();
  }).flat();

  const lights = Array.from({ length: count }, (_, index) =>
    [0.16, 0.38, 0.62, 0.84].map((t, order) => {
      const { x, y, angle } = swagPoint(index * swag, (index + 1) * swag, t);
      return {
        key: `${index}-${order}`,
        x,
        y,
        angle,
        color: LIGHT_COLORS[(index * 4 + order) % LIGHT_COLORS.length],
        delay: seeded(index * 13 + order) * 2,
      };
    }),
  ).flat();

  const hangings: Hanging[] = Array.from({ length: count - 1 }, (_, offset) => {
    const index = offset + 1;
    const anchor = { x: index * swag, y: TOP };
    const delay = seeded(index * 7) * 2;

    if (index === center) {
      return {
        key: "wreath",
        anchor,
        length: 6,
        delay,
        node: <Wreath x={anchor.x - 30} y={TOP + 6} width={60} height={71} />,
      };
    }
    if (index === 1 && count >= 4) {
      return {
        key: "stocking",
        anchor,
        length: 12,
        delay,
        node: <Stocking x={anchor.x - 22} y={TOP + 10} width={42} height={63} />,
      };
    }
    const length = 16 + (index % 3) * 12;
    return {
      key: `ornament-${index}`,
      anchor,
      length,
      delay,
      node: (
        <Ornament
          color={ORNAMENT_ORDER[index % ORNAMENT_ORDER.length]}
          x={anchor.x - 14}
          y={TOP + length}
          width={28}
          height={36}
        />
      ),
    };
  });

  const bows = Array.from({ length: count + 1 }, (_, index) => ({ key: index, x: index * swag }));

  return { needles, lights, hangings, bows };
};

/** 페이지 맨 위에 걸리는 솔가지 가랜드. 전구가 반짝이고 장식이 살랑 흔들린다. */
export default function Garland() {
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

  const garland = useMemo(() => (width > 0 ? buildGarland(width) : null), [width]);

  return (
    <Wrapper ref={wrapperRef} aria-hidden="true">
      {garland && (
        <svg width={width} height={HEIGHT} overflow="visible">
          <defs>
            {LIGHT_COLORS.map((color) => (
              <radialGradient key={color} id={`garland-glow-${color.slice(1)}`}>
                <stop offset="0" stopColor={color} stopOpacity="0.75" />
                <stop offset="1" stopColor={color} stopOpacity="0" />
              </radialGradient>
            ))}
          </defs>

          {garland.hangings.map(({ key, anchor, length, node, delay }) => (
            <Swing key={key} style={{ transformOrigin: `${anchor.x}px ${anchor.y}px`, animationDelay: `${delay}s` }}>
              <line
                x1={anchor.x}
                y1={anchor.y}
                x2={anchor.x}
                y2={anchor.y + length + 4}
                stroke="#B8860B"
                strokeWidth="1.4"
              />
              {node}
            </Swing>
          ))}

          {garland.needles.map(({ key, x, y, rotate, color }) => (
            <path
              key={key}
              d={LEAF_PATH}
              fill={color}
              transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rotate.toFixed(0)})`}
            />
          ))}

          {garland.lights.map(({ key, x, y, angle, color, delay }) => (
            <g key={key} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(angle * 0.4).toFixed(0)})`}>
              <Glow r="11" cy="8" fill={`url(#garland-glow-${color.slice(1)})`} style={{ animationDelay: `${delay}s` }} />
              <rect x="-2" y="1" width="4" height="3.4" rx="0.8" fill="#3A4A3A" />
              <Bulb rx="3.3" ry="4.8" cy="8.6" fill={color} style={{ animationDelay: `${delay}s` }} />
              <ellipse cx="-1.1" cy="7" rx="0.9" ry="1.6" fill="#FFFFFF" opacity="0.7" />
            </g>
          ))}

          {garland.bows.map(({ key, x }) => (
            <Bow key={key} x={x - 16} y={TOP - 10} width={32} height={25} />
          ))}
        </svg>
      )}
    </Wrapper>
  );
}

const twinkle = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
`;

const swing = keyframes`
  from { transform: rotate(-4deg); }
  to { transform: rotate(4deg); }
`;

const Wrapper = styled.div`
  height: ${HEIGHT}px;
  /* Main의 안쪽 여백을 넘어 양 끝까지 걸리게 한다. */
  margin: calc(-1 * var(--main-inset)) calc(-1 * var(--main-inset)) 0;
  pointer-events: none;
  line-height: 0;
`;

const Glow = styled.circle`
  animation: ${twinkle} 2.2s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Bulb = styled.ellipse`
  animation: ${twinkle} 2.2s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Swing = styled.g`
  animation: ${swing} 2.6s ease-in-out infinite alternate;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
