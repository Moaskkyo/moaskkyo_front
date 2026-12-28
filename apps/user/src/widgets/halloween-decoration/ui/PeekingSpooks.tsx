import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import { CocoaMug, Ghost, Pumpkin } from "@/shared/halloween";

/** 화면 오른쪽 아래에서 호박과 유령이 빼꼼 내다본다. */
export default function PeekingSpooks() {
  return (
    <Wrapper aria-hidden="true">
      <Mug>
        <CocoaMug width={64} />
      </Mug>
      <Friend $delay={0} $tilt={-6} $distance={6}>
        <Pumpkin width={116} />
      </Friend>
      <Friend $delay={0.5} $tilt={8} $distance={16}>
        <Ghost width={86} />
      </Friend>
    </Wrapper>
  );
}

const peek = (distance: number) => keyframes`
  from { translate: 0 0; }
  to { translate: 0 -${distance}px; }
`;

const Wrapper = styled.div`
  position: fixed;
  right: 18px;
  bottom: -26px;
  z-index: 80;
  display: flex;
  align-items: flex-end;
  pointer-events: none;

  @media (max-width: 960px) {
    display: none;
  }
`;

const Mug = styled.div`
  line-height: 0;
  margin: 0 -6px 34px 0;
  rotate: -8deg;
`;

const Friend = styled.div<{ $delay: number; $tilt: number; $distance: number }>`
  line-height: 0;
  rotate: ${({ $tilt }) => $tilt}deg;
  animation: ${({ $distance }) => peek($distance)} 2s ease-in-out ${({ $delay }) => $delay}s infinite
    alternate;

  & + & {
    margin-left: -10px;
    margin-bottom: 30px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
