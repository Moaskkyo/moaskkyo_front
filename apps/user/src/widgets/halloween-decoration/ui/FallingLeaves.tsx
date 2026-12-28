import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import { MapleLeaf, OakLeaf } from "@/shared/halloween";

type Leaf =
  | { kind: "maple"; tone: "rust" | "gold" | "red" }
  | { kind: "oak" };

/** 잎마다 위치·크기·속도·출발 시각을 달리해서 자연스럽게 흩날리게 한다. */
const LEAVES: (Leaf & { left: number; size: number; duration: number; delay: number })[] = [
  { kind: "maple", tone: "rust", left: 8, size: 30, duration: 14, delay: 0 },
  { kind: "oak", left: 22, size: 20, duration: 17, delay: 5 },
  { kind: "maple", tone: "gold", left: 37, size: 24, duration: 15, delay: 9 },
  { kind: "maple", tone: "red", left: 51, size: 28, duration: 18, delay: 2 },
  { kind: "oak", left: 64, size: 18, duration: 16, delay: 12 },
  { kind: "maple", tone: "gold", left: 76, size: 22, duration: 13, delay: 7 },
  { kind: "maple", tone: "rust", left: 90, size: 26, duration: 19, delay: 4 },
];

/** 가을 낙엽이 빙글빙글 돌며 떨어진다. 클릭은 아래로 통과한다. */
export default function FallingLeaves() {
  return (
    <Sky aria-hidden="true">
      {LEAVES.map((leaf) => (
        <Fall
          key={`${leaf.left}-${leaf.delay}`}
          style={{
            left: `${leaf.left}%`,
            animationDuration: `${leaf.duration}s`,
            animationDelay: `${leaf.delay}s`,
          }}
        >
          <Sway style={{ animationDuration: `${leaf.duration / 5}s` }}>
            <Spin style={{ animationDuration: `${leaf.duration / 3}s` }}>
              {leaf.kind === "maple" ? (
                <MapleLeaf width={leaf.size} tone={leaf.tone} />
              ) : (
                <OakLeaf height={leaf.size * 1.6} />
              )}
            </Spin>
          </Sway>
        </Fall>
      ))}
    </Sky>
  );
}

const fall = keyframes`
  from { transform: translateY(-10vh); opacity: 0; }
  8% { opacity: 1; }
  92% { opacity: 1; }
  to { transform: translateY(108vh); opacity: 0; }
`;

const sway = keyframes`
  from { translate: -40px 0; }
  to { translate: 40px 0; }
`;

const spin = keyframes`
  from { rotate: 0deg; }
  to { rotate: 360deg; }
`;

const Sky = styled.div`
  position: fixed;
  inset: 0;
  z-index: 86;
  overflow: hidden;
  pointer-events: none;

  @media (prefers-reduced-motion: reduce) {
    display: none;
  }
`;

const Fall = styled.div`
  position: absolute;
  top: 0;
  line-height: 0;
  opacity: 0;
  animation-name: ${fall};
  animation-timing-function: linear;
  animation-iteration-count: infinite;
`;

const Sway = styled.div`
  animation-name: ${sway};
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
  animation-direction: alternate;
`;

const Spin = styled.div`
  animation-name: ${spin};
  animation-timing-function: linear;
  animation-iteration-count: infinite;
`;
