import styled from "@emotion/styled";
import { Suspense } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useSchoolStore } from "@/entities/school";
import { useThemeStore } from "@/shared/lib/theme";
import SideBar from "@/widgets/SideBar";
import { Garland, PeekingFriends, Snowfall } from "@/widgets/christmas-decoration";
import {
  Bunting,
  FallingLeaves,
  FlyingBats,
  PeekingSpooks,
  SpiritOrbs,
} from "@/widgets/halloween-decoration";
import { DesktopPile, PixelSparkles, TitleMarquee } from "@/widgets/retro-decoration";
import { HudCorner, HudHeader, Scanlines } from "@/widgets/cyberpunk-decoration";

export default function Layout() {
  const school = useSchoolStore((state) => state.school);
  const theme = useThemeStore((state) => state.theme);
  const isChristmas = theme === "christmas";
  const isHalloween = theme === "halloween";
  const isRetro = theme === "retro";
  const isCyberpunk = theme === "cyberpunk";
  // 장식 테마는 맨 위 가랜드와 오른쪽 아래 캐릭터가 있다.
  const isDecorated = isChristmas || isHalloween || isRetro || isCyberpunk;
  const { pathname } = useLocation();
  const isRoomy = ["/", "/home", "/calendar", "/timetable", "/information"].includes(pathname);
  // 테마 화면만 스크롤하고, 나머지 화면은 한 화면 안에 고정한다.
  const isScrollable = pathname === "/theme";

  // 학교를 고르기 전에는 급식·시간표·학사일정을 조회할 수 없으므로 학교 선택 화면으로 보낸다.
  if (!school) return <Navigate to="/setup" replace />;

  return (
    <Wrapper>
      <SideBar />
      <Main $decorated={isDecorated} $scrollable={isScrollable} $roomy={isRoomy}>
        {isChristmas && <Garland />}
        {isHalloween && <Bunting />}
        {isRetro && <TitleMarquee />}
        {isCyberpunk && <HudHeader />}
        {/* 캘린더·급식처럼 화면 높이를 꽉 채우는 페이지가 가랜드만큼 줄어들도록 남은 높이만 준다. */}
        <Content $scrollable={isScrollable}>
          <Suspense fallback={<p role="status">화면을 불러오는 중입니다.</p>}>
            <Outlet />
          </Suspense>
        </Content>
      </Main>
      {isChristmas && (
        <>
          <Snowfall />
          <PeekingFriends />
        </>
      )}
      {isHalloween && (
        <>
          <SpiritOrbs />
          <FallingLeaves />
          <FlyingBats />
          <PeekingSpooks />
        </>
      )}
      {isRetro && (
        <>
          <PixelSparkles />
          <DesktopPile />
        </>
      )}
      {isCyberpunk && (
        <>
          <Scanlines />
          <HudCorner />
        </>
      )}
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  height: 100vh;
`;

const Main = styled.main<{ $decorated: boolean; $scrollable: boolean; $roomy: boolean }>`
  flex: 1;
  min-width: 0;
  padding: ${({ $roomy }) => ($roomy ? "48px" : "32px")};
  --main-inset: ${({ $roomy }) => ($roomy ? "48px" : "32px")};
  /* 크리스마스 테마에서 스크롤되는 화면은 마지막 내용이 산타·루돌프에 가리지 않게 아래 여백을 둔다. */
  padding-bottom: ${({ $decorated, $scrollable, $roomy }) =>
    $decorated && $scrollable ? "120px" : $roomy ? "48px" : "32px"};
  overflow-y: ${({ $scrollable }) => ($scrollable ? "auto" : "hidden")};
  display: flex;
  flex-direction: column;
`;

const Content = styled.div<{ $scrollable: boolean }>`
  flex: ${({ $scrollable }) => ($scrollable ? "1 0 auto" : "1 1 0")};
  min-height: 0;
`;
