import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import { Lily, Rose } from "@/shared/princess";

/** 화면 오른쪽 아래에 초점이 흐린 백합과 장미가 피어 있다. */
export default function PeekingRoyals() {
  return (
    <Wrapper aria-hidden="true">
      <Bloom $delay={0} style={{ right: 96, bottom: 6, width: 120, filter: "blur(3px)", opacity: 0.65 }}>
        <Lily width="100%" />
      </Bloom>
      <Bloom $delay={0.8} style={{ right: -10, bottom: 20, width: 150, rotate: "-16deg" }}>
        <Lily width="100%" />
      </Bloom>
      <Bloom $delay={1.4} style={{ right: 120, bottom: -6, width: 58 }}>
        <Rose width="100%" />
      </Bloom>
    </Wrapper>
  );
}

const drift = keyframes`
  from { translate: 0 0; }
  to { translate: 0 -6px; }
`;

const Wrapper = styled.div`
  position: fixed;
  right: 0;
  bottom: -40px;
  width: 280px;
  height: 200px;
  z-index: 80;
  pointer-events: none;

  @media (max-width: 960px) {
    display: none;
  }
`;

const Bloom = styled.div<{ $delay: number }>`
  position: absolute;
  line-height: 0;
  animation: ${drift} 3.4s ease-in-out ${({ $delay }) => $delay}s infinite alternate;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
