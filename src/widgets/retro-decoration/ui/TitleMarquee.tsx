import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";

const MESSAGE = "★ WELCOME TO 모앗꾜 ★ 오늘도 즐거운 학교생활! ★ BEST VIEWED IN 1024×768 ★ 급식 · 시간표 · 학사일정 한눈에 ★ ";

/** 페이지 맨 위: Windows 95 창 제목 줄과 그 아래로 흘러가는 90년대 전광판 글씨 */
export default function TitleMarquee() {
  return (
    <Wrapper aria-hidden="true">
      <TitleBar>
        <TitleText>💾 moaskkyo.exe</TitleText>
        <Buttons>
          <WinButton>_</WinButton>
          <WinButton>□</WinButton>
          <WinButton>×</WinButton>
        </Buttons>
      </TitleBar>
      <Strip>
        <Track>
          <span>{MESSAGE}</span>
          <span>{MESSAGE}</span>
        </Track>
      </Strip>
    </Wrapper>
  );
}

const scroll = keyframes`
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
`;

const Wrapper = styled.div`
  height: 82px;
  margin: calc(-1 * var(--main-inset)) calc(-1 * var(--main-inset)) 0;
  pointer-events: none;
  user-select: none;
`;

const TitleBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 28px;
  padding: 0 6px 0 10px;
  background: linear-gradient(90deg, #0b1a8c 0%, #2b3bf0 60%, #5ba8ff 100%);
  border-bottom: 2px solid #111111;
`;

const TitleText = styled.span`
  color: #ffffff;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.5px;
`;

const Buttons = styled.div`
  display: flex;
  gap: 3px;
`;

const WinButton = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 16px;
  background-color: #c0c0c0;
  border: 1px solid #111111;
  box-shadow:
    inset 1px 1px 0 #ffffff,
    inset -1px -1px 0 #808080;
  color: #111111;
  font-size: 11px;
  font-weight: 700;
  line-height: 1;
`;

const Strip = styled.div`
  height: 22px;
  overflow: hidden;
  background-color: #fff27a;
  border-bottom: 2px solid #111111;
`;

const Track = styled.div`
  display: flex;
  width: max-content;
  color: #e0338a;
  font-family: "Courier New", monospace;
  font-size: 13px;
  font-weight: 700;
  line-height: 22px;
  white-space: pre;
  animation: ${scroll} 28s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
