import styled from "@emotion/styled";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { Navigate, Outlet, useNavigate } from "react-router-dom";
import SideBar from "@/widgets/SideBar";
import { clearAuthSession, readRefreshToken } from "@/shared/lib/auth";

// 리프레시 토큰이 있으면 액세스 토큰은 다시 받을 수 있으므로 로그인 상태로 본다.
const isLoggedIn = () => Boolean(readRefreshToken());

export default function Layout() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  useEffect(() => {
    // 서버를 부르지 않는 화면(시간표 등)에서도 토큰이 사라지면 바로 로그인 화면으로 보낸다.
    const check = () => {
      if (isLoggedIn()) return;
      clearAuthSession();
      queryClient.clear();
      navigate("/login", { replace: true });
    };
    const timer = window.setInterval(check, 1000);
    window.addEventListener("focus", check);
    window.addEventListener("storage", check);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", check);
      window.removeEventListener("storage", check);
    };
  }, [navigate, queryClient]);

  if (!isLoggedIn()) return <Navigate to="/login" replace />;

  return (
    <Wrapper>
      <SideBar />
      <Main>
        <Outlet />
      </Main>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  height: 100vh;
`;

const Main = styled.main`
  flex: 1;
  padding: 32px;
  overflow-y: auto;
`;
