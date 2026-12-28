import styled from "@emotion/styled";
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
import { BloomHaze, Glitter, PearlGarland, PeekingRoyals } from "@/widgets/princess-decoration";
import { DesktopPile, PixelSparkles, TitleMarquee } from "@/widgets/retro-decoration";
import { HudCorner, HudHeader, Scanlines } from "@/widgets/cyberpunk-decoration";
import { Bubbles, PeekingWhale, SwimmingFish, WaveTop } from "@/widgets/ocean-decoration";

export default function Layout() {
  const school = useSchoolStore((state) => state.school);
  const theme = useThemeStore((state) => state.theme);
  const isChristmas = theme === "christmas";
  const isHalloween = theme === "halloween";
  const isPrincess = theme === "princess";
  const isRetro = theme === "retro";
  const isCyberpunk = theme === "cyberpunk";
  const isOcean = theme === "ocean";
  // 장식 테마는 맨 위 가랜드와 오른쪽 아래 캐릭터가 있다.
  const isDecorated = isChristmas || isHalloween || isPrincess || isRetro || isCyberpunk || isOcean;
  const { pathname } = useLocation();
  // 테마 화면만 스크롤하고, 나머지 화면은 한 화면 안에 고정한다.
  const isScrollable = pathname === "/theme";

  // 학교를 고르기 전에는 급식·시간표·학사일정을 조회할 수 없으므로 학교 선택 화면으로 보낸다.
  if (!school) return <Navigate to="/setup" replace />;

  return (
    <Wrapper>
      <SideBar />
      <Main $decorated={isDecorated} $scrollable={isScrollable}>
        {isChristmas && <Garland />}
        {isHalloween && <Bunting />}
        {isPrincess && <PearlGarland />}
        {isRetro && <TitleMarquee />}
        {isCyberpunk && <HudHeader />}
        {isOcean && <WaveTop />}
        {/* 캘린더·급식처럼 화면 높이를 꽉 채우는 페이지가 가랜드만큼 줄어들도록 남은 높이만 준다. */}
        <Content $scrollable={isScrollable}>
          <Outlet />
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
      {isPrincess && (
        <>
          <BloomHaze />
          <Glitter />
          <PeekingRoyals />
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
      {isOcean && (
        <>
          <Bubbles />
          <SwimmingFish />
          <PeekingWhale />
        </>
      )}
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  height: 100vh;
`;

const Main = styled.main<{ $decorated: boolean; $scrollable: boolean }>`
  flex: 1;
  padding: 32px;
  /* 크리스마스 테마에서 스크롤되는 화면은 마지막 내용이 산타·루돌프에 가리지 않게 아래 여백을 둔다. */
  padding-bottom: ${({ $decorated, $scrollable }) => ($decorated && $scrollable ? "120px" : "32px")};
  overflow-y: ${({ $scrollable }) => ($scrollable ? "auto" : "hidden")};
  display: flex;
  flex-direction: column;
`;

const Content = styled.div<{ $scrollable: boolean }>`
  flex: ${({ $scrollable }) => ($scrollable ? "1 0 auto" : "1 1 0")};
  min-height: 0;
`;
