import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import { Jellyfish, Whale } from "@/shared/ocean";

/** 화면 오른쪽 아래에서 고래가 물을 뿜고 해파리가 둥실 떠 있다. */
export default function PeekingWhale() {
  return (
    <Wrapper aria-hidden="true">
      <Float $delay={0.6} $distance={12} style={{ marginRight: -10, marginBottom: 92 }}>
        <Jellyfish width={44} />
      </Float>
      <Float $delay={0} $distance={6}>
        <Whale width={170} />
      </Float>
    </Wrapper>
  );
}

const float = (distance: number) => keyframes`
  from { translate: 0 0; }
  to { translate: 0 -${distance}px; }
`;

const Wrapper = styled.div`
  position: fixed;
  right: 14px;
  bottom: 4px;
  z-index: 80;
  display: flex;
  align-items: flex-end;
  pointer-events: none;

  @media (max-width: 960px) {
    display: none;
  }
`;

const Float = styled.div<{ $delay: number; $distance: number }>`
  line-height: 0;
  animation: ${({ $distance }) => float($distance)} 2.6s ease-in-out ${({ $delay }) => $delay}s infinite alternate;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
