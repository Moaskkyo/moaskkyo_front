import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Jellyfish, Shell, Starfish } from "@/shared/ocean";

const HEIGHT = 104;
const WAVE = 32;
const ITEM_GAP = 170;

interface Hanging {
  key: string;
  x: number;
  length: number;
  delay: number;
  node: ReactNode;
}

const buildHangings = (width: number): Hanging[] => {
  const count = Math.max(3, Math.floor(width / ITEM_GAP));
  const gap = width / count;
  return Array.from({ length: count }, (_, index) => {
    const x = gap * (index + 0.5);
    const length = 14 + (index % 3) * 12;
    const y = WAVE + length - 6;
    const delay = (index % 4) * 0.5;
    const renderers = [
      () => <Starfish x={x - 15} y={y} width={30} height={30} />,
      () => <Shell x={x - 15} y={y} width={30} height={27} />,
      () => <Jellyfish x={x - 13} y={y} width={26} height={39} />,
    ];
    return { key: `item-${index}`, x, length, delay, node: renderers[index % renderers.length]() };
  });
};

/** 페이지 맨 위에서 출렁이는 물결. 물결 아래로 불가사리·조개·해파리가 매달려 흔들린다. */
export default function WaveTop() {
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

  const hangings = useMemo(() => (width > 0 ? buildHangings(width) : null), [width]);

  return (
    <Wrapper ref={wrapperRef} aria-hidden="true">
      <Waves>
        <WaveLayer $color="rgba(14, 143, 181, 0.5)" $duration={9} $offset={0} />
        <WaveLayer $color="rgba(92, 198, 227, 0.55)" $duration={6} $offset={40} />
        <WaveLayer $color="rgba(255, 255, 255, 0.75)" $duration={4.5} $offset={80} $thin />
      </Waves>
      {hangings && (
        <svg width={width} height={HEIGHT} overflow="visible" style={{ position: "absolute", inset: 0 }}>
          {hangings.map(({ key, x, length, delay, node }) => (
            <Bob key={key} style={{ transformOrigin: `${x}px ${WAVE - 8}px`, animationDelay: `${delay}s` }}>
              <line x1={x} y1={WAVE - 8} x2={x} y2={WAVE + length - 4} stroke="#7FCFE3" strokeWidth="1.2" />
              {node}
            </Bob>
          ))}
        </svg>
      )}
    </Wrapper>
  );
}

/** 한 칸(200px)짜리 물결을 반복 무늬로 깔고 옆으로 흘린다. */
const waveSvg = (color: string, thin: boolean) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    thin
      ? `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='${WAVE}'><path d='M0 ${WAVE - 6} Q50 ${WAVE - 14} 100 ${WAVE - 6} T200 ${WAVE - 6}' fill='none' stroke='${color}' stroke-width='3'/></svg>`
      : `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='${WAVE}'><path d='M0 0 H200 V${WAVE - 8} Q150 ${WAVE + 4} 100 ${WAVE - 8} T0 ${WAVE - 8} Z' fill='${color}'/></svg>`,
  )}")`;

const drift = (offset: number) => keyframes`
  from { background-position: ${offset}px 0; }
  to { background-position: ${offset + 200}px 0; }
`;

const bob = keyframes`
  from { transform: rotate(-5deg); }
  to { transform: rotate(5deg); }
`;

const Wrapper = styled.div`
  position: relative;
  height: ${HEIGHT}px;
  margin: -32px -32px 0;
  pointer-events: none;
  line-height: 0;
`;

const Waves = styled.div`
  position: absolute;
  inset: 0 0 auto;
  height: ${WAVE}px;
`;

const WaveLayer = styled.div<{ $color: string; $duration: number; $offset: number; $thin?: boolean }>`
  position: absolute;
  inset: 0;
  background-image: ${({ $color, $thin }) => waveSvg($color, Boolean($thin))};
  background-repeat: repeat-x;
  animation: ${({ $offset }) => drift($offset)} ${({ $duration }) => $duration}s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Bob = styled.g`
  animation: ${bob} 2.8s ease-in-out infinite alternate;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
