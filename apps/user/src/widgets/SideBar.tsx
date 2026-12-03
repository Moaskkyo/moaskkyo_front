import styled from "@emotion/styled";
import { useQueryClient } from "@tanstack/react-query";
import { useLocation, useNavigate } from "react-router-dom";
import { clearAuthSession, readUserProfile } from "@/shared/lib/auth";

const LIST = [
  { name: "홈", path: "/home" },
  { name: "캘린더", path: "/calendar" },
  { name: "시간표", path: "/timetable" },
  { name: "정보", path: "/information" },
  { name: "설정", path: "/setting" },
];

export default function SideBar() {
  const navigation = useNavigate();
  const queryClient = useQueryClient();
  const { pathname } = useLocation();

  const activePath = pathname === "/" ? LIST[0].path : pathname;
  const { schoolName, classLabel } = readUserProfile();

  const handleLogout = () => {
    clearAuthSession();
    navigation("/login", { replace: true });
    // 다음에 로그인하는 계정에 이전 계정의 데이터가 보이지 않도록 캐시를 비운다.
    queryClient.clear();
  };

  return (
    <Wrapper>
      <Top>
        <Title>모앗꾜</Title>
        <Menu>
          {LIST.map((menu) => (
            <List
              key={menu.name}
              $active={menu.path === activePath}
              onClick={() => navigation(menu.path)}
            >
              {menu.name}
            </List>
          ))}
        </Menu>
      </Top>

      <Bottom>
        <UserInfo>
          <School>{schoolName}</School>
          <Grade>{classLabel}</Grade>
        </UserInfo>

        <LogoutButton type="button" onClick={handleLogout}>
          로그아웃
        </LogoutButton>
      </Bottom>
    </Wrapper>
  );
}

const Top = styled.div``;

const Bottom = styled.div``;

const Wrapper = styled.div`
  width: 240px;
  padding: 24px 12px;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border-right: 1px solid #e2e8f0;
  box-sizing: border-box;
`;

const Title = styled.div`
  color: #2563eb;
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 32px;
`;

const Menu = styled.div`
  display: flex;
  gap: 4px;
  flex-direction: column;
`;

const List = styled.div<{ $active: boolean }>`
  color: ${({ $active }) => ($active ? "#1D4ED8" : "#334155")};
  background-color: ${({ $active }) => ($active ? "#EFF6FF" : "transparent")};
  font-weight: ${({ $active }) => ($active ? "bold" : "none")};
  border-left: 4px solid
    ${({ $active }) => ($active ? "#3B82F6" : "transparent")};
  font-size: 16px;
  padding: 12px;
  cursor: pointer;

  &:hover {
    background-color: #f4f8ff;
  }
`;

const UserInfo = styled.div`
  background-color: #f8fafc;
  display: flex;
  gap: 4px;
  flex-direction: column;
  padding: 12px;
  border-radius: 12px;
  width: 100%;
  box-sizing: border-box;
  margin-bottom: 12px;
`;

const School = styled.div`
  font-size: 14px;
`;

const Grade = styled.div`
  font-size: 14px;
  color: #475569;
`;

const LogoutButton = styled.button`
  outline: none;
  font-size: 14px;
  border: 1px solid #e2e8f0;
  padding: 16px;
  background-color: white;
  width: 100%;
  border-radius: 12px;
  box-sizing: border-box;
`;
