import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Dewdrop, Lily, SilverStar } from "@/shared/princess";

const HEIGHT = 104;
/** 이만큼마다 실 한 가닥을 늘어뜨린다 */
const STRAND_GAP = 46;

interface Strand {
  key: string;
  x: number;
  length: number;
  delay: number;
  node: ReactNode;
  /** 실에 꿴 작은 진주 위치 (위에서부터 px) */
  beads: number[];
}

/** 위치마다 늘 같은 값을 주는 의사 난수 */
const seeded = (index: number) => {
  const value = Math.sin(index * 91.7 + 13.3) * 43758.5;
  return value - Math.floor(value);
};

const buildStrands = (width: number): Strand[] => {
  const count = Math.max(4, Math.floor(width / STRAND_GAP));
  const gap = width / count;
  const center = Math.floor(count / 2);

  return Array.from({ length: count }, (_, index) => {
    const x = gap * (index + 0.5);
    const random = seeded(index);
    const length = 16 + Math.round(random * 44);
    const delay = random * 2.4;
    const beads = random > 0.5 ? [length * 0.35, length * 0.7] : [length * 0.5];
    const y = length;

    if (index === center) {
      return { key: "lily", x, length: 10, delay, beads: [], node: <Lily x={x - 34} y={4} width={68} height={68} /> };
    }
    const kind = index % 5;
    const node =
      kind === 2 ? (
        <Dewdrop x={x - 5} y={y} width={10} height={10} />
      ) : (
        <SilverStar x={x - (kind === 0 ? 11 : 8)} y={y - 2} width={kind === 0 ? 22 : 16} height={kind === 0 ? 22 : 16} />
      );
    return { key: `strand-${index}`, x, length, delay, beads, node };
  });
};

/** 페이지 맨 위에서 가는 은실에 매달린 별과 물방울이 흔들린다. 가운데에는 백합이 핀다. */
export default function PearlGarland() {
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

  const strands = useMemo(() => (width > 0 ? buildStrands(width) : null), [width]);

  return (
    <Wrapper ref={wrapperRef} aria-hidden="true">
      {strands && (
        <svg width={width} height={HEIGHT} overflow="visible">
          <defs>
            <radialGradient id="princess-bead" cx="0.35" cy="0.3" r="0.8">
              <stop offset="0" stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#DCCAD2" />
            </radialGradient>
          </defs>
          {strands.map(({ key, x, length, delay, node, beads }) => (
            <Swing key={key} style={{ transformOrigin: `${x}px 0px`, animationDelay: `${delay}s` }}>
              <line x1={x} y1={0} x2={x} y2={length} stroke="#B9C0C9" strokeOpacity="0.7" strokeWidth="0.7" />
              {beads.map((bead) => (
                <circle key={bead} cx={x} cy={bead} r="1.8" fill="url(#princess-bead)" />
              ))}
              {node}
            </Swing>
          ))}
        </svg>
      )}
    </Wrapper>
  );
}

const swing = keyframes`
  from { transform: rotate(-4deg); }
  to { transform: rotate(4deg); }
`;

const Wrapper = styled.div`
  height: ${HEIGHT}px;
  margin: -32px -32px 0;
  pointer-events: none;
  line-height: 0;
`;

const Swing = styled.g`
  animation: ${swing} 3.6s ease-in-out infinite alternate;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
