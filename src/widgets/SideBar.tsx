import { css, keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import type { ComponentType } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useSchoolStore } from "@/entities/school";
import { ChristmasScene, SantaHat } from "@/shared/christmas";
import {
  BlackCat,
  Candle,
  CocoaMug,
  CrystalBall,
  HalloweenScene,
  MapleLeaf,
  Pumpkin,
  WitchHat,
} from "@/shared/halloween";
import { Computer, Floppy, Folder, Gear, Globe, Pencil, RetroScene } from "@/shared/retro";
import {
  CyberScene,
  NeonBowl,
  NeonCalendar,
  NeonClock,
  NeonEye,
  NeonGear,
  NeonHome,
} from "@/shared/cyberpunk";
import type { ThemeName } from "@/shared/styles/themes";
import { useThemeStore } from "@/shared/lib/theme";
import { colors } from "@/shared/styles/colors";
import BrandMark from "@/shared/ui/BrandMark";

const LIST = [
  { name: "홈", path: "/home" },
  { name: "캘린더", path: "/calendar" },
  { name: "시간표", path: "/timetable" },
  { name: "급식", path: "/information" },
  { name: "테마", path: "/theme" },
  { name: "설정", path: "/setting" },
];

/** 할로윈 테마에서 메뉴 이름 앞에 붙는 그림 */
interface MenuIconProps {
  height?: number;
}

const HALLOWEEN_MENU_ICONS: Record<string, ComponentType<MenuIconProps>> = {
  "/home": Pumpkin,
  "/calendar": BlackCat,
  "/timetable": CrystalBall,
  "/information": CocoaMug,
  "/theme": MapleLeaf,
  "/setting": Candle,
};

/** 레트로 테마에서 메뉴 이름 앞에 붙는 90년대 바탕화면 아이콘 */
const RETRO_MENU_ICONS: Record<string, ComponentType<MenuIconProps>> = {
  "/home": Computer,
  "/calendar": Folder,
  "/timetable": Floppy,
  "/information": Globe,
  "/theme": Pencil,
  "/setting": Gear,
};

/** 사이버펑크 테마에서 메뉴 이름 앞에 붙는 네온 선 아이콘 */
const CYBER_MENU_ICONS: Record<string, ComponentType<MenuIconProps>> = {
  "/home": NeonHome,
  "/calendar": NeonCalendar,
  "/timetable": NeonClock,
  "/information": NeonBowl,
  "/theme": NeonEye,
  "/setting": NeonGear,
};

const MENU_ICONS: Partial<Record<ThemeName, Record<string, ComponentType<MenuIconProps>>>> = {
  halloween: HALLOWEEN_MENU_ICONS,
  retro: RETRO_MENU_ICONS,
  cyberpunk: CYBER_MENU_ICONS,
};

export default function SideBar() {
  const navigation = useNavigate();
  const { pathname } = useLocation();
  const school = useSchoolStore((state) => state.school);
  const theme = useThemeStore((state) => state.theme);

  const activePath = pathname === "/" ? LIST[0].path : pathname;

  return (
    <Wrapper>
      <Top>
        <Title $retro={theme === "retro"} $neon={theme === "cyberpunk"}>
          <BrandMark size={36} />
          {theme === "christmas" && <LogoHat width={34} />}
          {theme === "halloween" && <LogoWitchHat width={38} />}
          <span title={school?.schoolName}>{school?.schoolName}</span>
        </Title>
        <Menu>
          {LIST.map((menu) => {
            const Icon = MENU_ICONS[theme]?.[menu.path];
            return (
              <List
                key={menu.name}
                $active={menu.path === activePath}
                onClick={() => navigation(menu.path)}
              >
                {Icon && (
                  <MenuIcon>
                    <Icon height={24} />
                  </MenuIcon>
                )}
                {menu.name}
              </List>
            );
          })}
        </Menu>
      </Top>

      <Bottom>
        {theme === "christmas" && <ChristmasScene />}
        {theme === "halloween" && <HalloweenScene />}
        {theme === "retro" && <RetroScene />}
        {theme === "cyberpunk" && <CyberScene />}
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

  html:is([data-theme="light"], [data-theme="dark"], [data-theme="peach"], [data-theme="matcha"], [data-theme="angel"], [data-theme="allBlack"], [data-theme="blackGold"]) & {
    background: linear-gradient(175deg, ${colors.surface} 45%, ${colors.surfaceSubtle});
  }
`;

const Title = styled.div<{ $retro: boolean; $neon: boolean }>`
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  color: ${colors.primary};
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 32px;

  > span:last-child {
    min-width: 0;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    line-height: 1.3;
    overflow-wrap: anywhere;
    word-break: keep-all;
  }

  html:is([data-theme="light"], [data-theme="dark"], [data-theme="peach"], [data-theme="matcha"], [data-theme="angel"], [data-theme="allBlack"], [data-theme="blackGold"]) & {
    margin-left: 12px;
    width: calc(100% - 12px);
    font-weight: 800;
    letter-spacing: -0.04em;
  }

  /* 레트로 테마는 Windows 95 창 제목 줄처럼 그린다. */
  ${({ $retro }) =>
    $retro &&
    `
    width: 100%;
    box-sizing: border-box;
    padding: 6px 10px;
    color: #ffffff;
    font-size: 18px;
    background: linear-gradient(90deg, #0B1A8C 0%, #2B3BF0 65%, #5BA8FF 100%);
    border: 2px solid #111111;
    box-shadow: 3px 3px 0 #0B1A8C;
  `}

  /* 사이버펑크 테마는 깜빡이는 네온 간판 글씨로 쓴다. */
  ${({ $neon }) =>
    $neon &&
    css`
      color: #ff6be6;
      letter-spacing: 3px;
      > span:last-child {
        text-shadow:
          0 0 4px #ff6be6,
          0 0 12px #f03bd8,
          0 0 24px rgba(240, 59, 216, 0.6);
        animation: ${neonFlicker} 4s steps(1) infinite;

        &::before {
          content: "//";
          margin-right: 4px;
          color: #3ef0ff;
          text-shadow: 0 0 6px #3ef0ff;
        }

        @media (prefers-reduced-motion: reduce) {
          animation: none;
        }
      }
    `}
`;

const neonFlicker = keyframes`
  0%, 8%, 10%, 54%, 56%, 100% { opacity: 1; }
  9%, 55% { opacity: 0.4; }
`;

const Menu = styled.div`
  display: flex;
  gap: 4px;
  flex-direction: column;
`;

const List = styled.div<{ $active: boolean }>`
  display: flex;
  align-items: center;
  gap: 10px;
  color: ${({ $active }) => ($active ? colors.primaryStrong : colors.textSecondary)};
  background-color: ${({ $active }) => ($active ? colors.primarySoft : "transparent")};
  font-weight: ${({ $active }) => ($active ? "bold" : "none")};
  font-size: 16px;
  padding: 12px;
  cursor: pointer;

  &:hover {
    background-color: ${colors.primaryHover};
  }

  html:is([data-theme="light"], [data-theme="dark"], [data-theme="peach"], [data-theme="matcha"], [data-theme="angel"], [data-theme="allBlack"], [data-theme="blackGold"]) & {
    border-radius: 12px;
    background-image: ${({ $active }) =>
      $active ? `linear-gradient(100deg, ${colors.primaryTint}, ${colors.primarySoft})` : "none"};
  }
`;

const MenuIcon = styled.span`
  display: inline-flex;
  justify-content: center;
  width: 28px;
  line-height: 0;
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

  html:is([data-theme="light"], [data-theme="dark"], [data-theme="peach"], [data-theme="matcha"], [data-theme="angel"], [data-theme="allBlack"], [data-theme="blackGold"]) & {
    color: ${colors.primaryStrong};
    font-weight: 700;

    &:focus-visible {
      outline: 2px solid ${colors.accent};
      outline-offset: 2px;
    }
  }
`;

const LogoHat = styled(SantaHat)`
  position: absolute;
  top: -14px;
  left: -12px;
  rotate: -22deg;
  pointer-events: none;
`;

const LogoWitchHat = styled(WitchHat)`
  position: absolute;
  top: -15px;
  left: -14px;
  rotate: -18deg;
  pointer-events: none;
`;
