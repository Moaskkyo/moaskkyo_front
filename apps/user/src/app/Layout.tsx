import styled from "@emotion/styled";
import { Navigate, Outlet } from "react-router-dom";
import { useSchoolStore } from "@/entities/school";
import { useThemeStore } from "@/shared/lib/theme";
import SideBar from "@/widgets/SideBar";
import { Garland, PeekingFriends, Snowfall } from "@/widgets/christmas-decoration";

export default function Layout() {
  const school = useSchoolStore((state) => state.school);
  const isChristmas = useThemeStore((state) => state.theme === "christmas");

  // 학교를 고르기 전에는 급식·시간표·학사일정을 조회할 수 없으므로 학교 선택 화면으로 보낸다.
  if (!school) return <Navigate to="/setup" replace />;

  return (
    <Wrapper>
      <SideBar />
      <Main $decorated={isChristmas}>
        {isChristmas && <Garland />}
        <Outlet />
      </Main>
      {isChristmas && (
        <>
          <Snowfall />
          <PeekingFriends />
        </>
      )}
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  height: 100vh;
`;

const Main = styled.main<{ $decorated: boolean }>`
  flex: 1;
  padding: 32px;
  /* 크리스마스 테마에서는 오른쪽 아래 산타·루돌프에 마지막 내용이 가리지 않게 아래 여백을 둔다. */
  padding-bottom: ${({ $decorated }) => ($decorated ? "120px" : "32px")};
  overflow-y: auto;
`;
