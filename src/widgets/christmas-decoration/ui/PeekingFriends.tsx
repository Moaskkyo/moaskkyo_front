import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import { Rudolph, Santa } from "@/shared/christmas";

/** 화면 오른쪽 아래에서 산타와 루돌프가 빼꼼 내다본다. */
export default function PeekingFriends() {
  return (
    <Wrapper aria-hidden="true">
      <Friend $delay={0} $tilt={-7}>
        <Santa width={104} />
      </Friend>
      <Friend $delay={0.7} $tilt={6}>
        <Rudolph width={112} />
      </Friend>
    </Wrapper>
  );
}

const peek = keyframes`
  from { translate: 0 0; }
  to { translate: 0 -8px; }
`;

const Wrapper = styled.div`
  position: fixed;
  right: 20px;
  bottom: -30px;
  z-index: 80;
  display: flex;
  align-items: flex-end;
  gap: 0;
  pointer-events: none;

  @media (max-width: 960px) {
    display: none;
  }
`;

const Friend = styled.div<{ $delay: number; $tilt: number }>`
  line-height: 0;
  rotate: ${({ $tilt }) => $tilt}deg;
  animation: ${peek} 1.8s ease-in-out ${({ $delay }) => $delay}s infinite alternate;

  & + & {
    margin-left: -14px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
