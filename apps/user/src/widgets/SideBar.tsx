import styled from "@emotion/styled";
import { useLocation, useNavigate } from "react-router-dom";
import { useSchoolStore } from "@/entities/school";
import { ChristmasScene, SantaHat } from "@/shared/christmas";
import { useThemeStore } from "@/shared/lib/theme";
import { colors } from "@/shared/styles/colors";

const LIST = [
  { name: "홈", path: "/home" },
  { name: "캘린더", path: "/calendar" },
  { name: "시간표", path: "/timetable" },
  { name: "급식", path: "/information" },
  { name: "설정", path: "/setting" },
];

export default function SideBar() {
  const navigation = useNavigate();
  const { pathname } = useLocation();
  const school = useSchoolStore((state) => state.school);
  const isChristmas = useThemeStore((state) => state.theme === "christmas");

  const activePath = pathname === "/" ? LIST[0].path : pathname;

  return (
    <Wrapper>
      <Top>
        <Title>
          {isChristmas && <LogoHat width={34} />}
          모앗꾜
        </Title>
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
        {isChristmas && <ChristmasScene />}
        <UserInfo>
          <School>{school?.schoolName}</School>
          <Grade>{school && `${school.grade}학년 ${school.classNumber}반`}</Grade>
        </UserInfo>

        <ChangeSchoolButton type="button" onClick={() => navigation("/setting")}>
          학교 변경
        </ChangeSchoolButton>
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
  border-right: 1px solid ${colors.border};
  box-sizing: border-box;
`;

const Title = styled.div`
  position: relative;
  width: fit-content;
  color: ${colors.primary};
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
  color: ${({ $active }) => ($active ? colors.primaryStrong : colors.textSecondary)};
  background-color: ${({ $active }) => ($active ? colors.primarySoft : "transparent")};
  font-weight: ${({ $active }) => ($active ? "bold" : "none")};
  border-left: 4px solid
    ${({ $active }) => ($active ? colors.accent : "transparent")};
  font-size: 16px;
  padding: 12px;
  cursor: pointer;

  &:hover {
    background-color: ${colors.primaryHover};
  }
`;

const UserInfo = styled.div`
  background-color: ${colors.surfaceMuted};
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
  color: ${colors.textSubtle};
`;

const ChangeSchoolButton = styled.button`
  outline: none;
  font-size: 14px;
  border: 1px solid ${colors.border};
  padding: 16px;
  background-color: ${colors.surface};
  width: 100%;
  border-radius: 12px;
  box-sizing: border-box;
  font-family: inherit;
  cursor: pointer;

  &:hover {
    background-color: ${colors.surfaceMuted};
  }
`;

const LogoHat = styled(SantaHat)`
  position: absolute;
  top: -14px;
  left: -12px;
  rotate: -22deg;
  pointer-events: none;
`;
