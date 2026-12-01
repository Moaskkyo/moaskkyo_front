import styled from "@emotion/styled";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";
import SideBar from "../widgets/SideBar";
import SchoolHeader from "../widgets/SchoolHeader";
import { clearAdminSession, readAdminSession } from "../shared/model/adminSession";
import { colors } from "../shared/styles/colors";

export default function Layout() {
  const session = readAdminSession();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const expiresAt = session?.refreshExpiresAt;

  useEffect(() => {
    if (!expiresAt) return;
    const timer = window.setTimeout(() => {
      clearAdminSession();
      // 다른 계정으로 다시 로그인했을 때 이전 계정의 데이터가 보이지 않도록 캐시를 비운다.
      queryClient.clear();
      navigate("/login", { replace: true });
    }, Math.max(0, expiresAt - Date.now()));
    return () => window.clearTimeout(timer);
  }, [expiresAt, navigate, pathname, queryClient]);

  if (!session) return <Navigate to="/login" replace />;

  return (
    <Wrapper>
      <SkipLink href="#main-content">본문 바로가기</SkipLink>
      <SideBar adminName={session.name} />
      <Content>
        <SchoolHeader>{session.schoolName}</SchoolHeader>
        <Main id="main-content" tabIndex={-1}>
          <Outlet />
        </Main>
      </Content>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex; height: 100dvh; overflow: hidden;
`;
const Content = styled.div`flex: 1; min-width: 0; display: flex; flex-direction: column;`;
const Main = styled.main`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: clamp(20px, 3vh, 32px) clamp(20px, 2.8vw, 36px);
  @media (max-width: 700px) { padding: 16px; }
`;
const SkipLink = styled.a`
  position: fixed;
  top: 8px;
  left: 8px;
  z-index: 10;
  padding: 12px;
  background: ${colors.surface};
  transform: translateY(-150%);
  &:focus { transform: translateY(0); }
`;

