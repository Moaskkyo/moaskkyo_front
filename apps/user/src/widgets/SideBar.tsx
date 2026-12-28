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
import {
  HandMirror,
  Lily,
  Perfume,
  PrincessScene,
  Rose,
  SilverStar,
  Teacup,
  Tiara,
} from "@/shared/princess";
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
import { Anchor, Crab, Fish, Jellyfish, OceanScene, Shell, Starfish } from "@/shared/ocean";
import type { ThemeName } from "@/shared/styles/themes";
import { useThemeStore } from "@/shared/lib/theme";
import { colors } from "@/shared/styles/colors";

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

/** 공주 테마에서 메뉴 이름 앞에 붙는 그림 */
const PRINCESS_MENU_ICONS: Record<string, ComponentType<MenuIconProps>> = {
  "/home": Lily,
  "/calendar": Rose,
  "/timetable": SilverStar,
  "/information": Teacup,
  "/theme": Perfume,
  "/setting": HandMirror,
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

/** 바다 테마에서 메뉴 이름 앞에 붙는 그림 */
const OCEAN_MENU_ICONS: Record<string, ComponentType<MenuIconProps>> = {
  "/home": Shell,
  "/calendar": Starfish,
  "/timetable": Fish,
  "/information": Crab,
  "/theme": Jellyfish,
  "/setting": Anchor,
};

const MENU_ICONS: Partial<Record<ThemeName, Record<string, ComponentType<MenuIconProps>>>> = {
  halloween: HALLOWEEN_MENU_ICONS,
  princess: PRINCESS_MENU_ICONS,
  retro: RETRO_MENU_ICONS,
  cyberpunk: CYBER_MENU_ICONS,
  ocean: OCEAN_MENU_ICONS,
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
        <Title $gilded={theme === "princess"} $retro={theme === "retro"} $neon={theme === "cyberpunk"}>
          {theme === "christmas" && <LogoHat width={34} />}
          {theme === "halloween" && <LogoWitchHat width={38} />}
          {theme === "princess" && <LogoTiara width={34} />}
          {theme === "ocean" && <LogoStarfish width={24} />}
          모앗꾜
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
                    <Icon height={theme === "princess" ? 22 : 24} />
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
        {theme === "princess" && <PrincessScene />}
        {theme === "retro" && <RetroScene />}
        {theme === "cyberpunk" && <CyberScene />}
        {theme === "ocean" && <OceanScene />}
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

const Title = styled.div<{ $gilded: boolean; $retro: boolean; $neon: boolean }>`
  position: relative;
  width: fit-content;
  color: ${colors.primary};
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 32px;

  /* 공주 테마는 분홍빛에서 은빛으로 번지는 명조체 글씨로 쓴다. */
  ${({ $gilded }) =>
    $gilded &&
    `
    font-family: "Nanum Myeongjo", "Noto Serif KR", "AppleMyungjo", serif;
    font-weight: 800;
    letter-spacing: 1px;
    background: linear-gradient(170deg, #E8AFC1 0%, #C77D96 45%, #9AA2AD 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  `}

  /* 레트로 테마는 Windows 95 창 제목 줄처럼 그린다. */
  ${({ $retro }) =>
    $retro &&
    `
    width: 100%;
    box-sizing: border-box;
    padding: 6px 10px;
    color: #ffffff;
    font-size: 20px;
    background: linear-gradient(90deg, #0B1A8C 0%, #2B3BF0 65%, #5BA8FF 100%);
    border: 2px solid #111111;
    box-shadow: 3px 3px 0 #0B1A8C;
    &::after {
      content: ".exe";
      font-size: 13px;
      font-weight: 400;
      margin-left: 2px;
      opacity: 0.85;
    }
  `}

  /* 사이버펑크 테마는 깜빡이는 네온 간판 글씨로 쓴다. */
  ${({ $neon }) =>
    $neon &&
    css`
      color: #ff6be6;
      letter-spacing: 3px;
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
  border-left: 4px solid
    ${({ $active }) => ($active ? colors.accent : "transparent")};
  font-size: 16px;
  padding: 12px;
  cursor: pointer;

  &:hover {
    background-color: ${colors.primaryHover};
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
`;

const LogoHat = styled(SantaHat)`
  position: absolute;
  top: -14px;
  left: -12px;
  rotate: -22deg;
  pointer-events: none;
`;

const LogoStarfish = styled(Starfish)`
  position: absolute;
  top: -12px;
  right: -20px;
  rotate: 18deg;
  pointer-events: none;
`;

const LogoTiara = styled(Tiara)`
  position: absolute;
  top: -16px;
  left: -12px;
  rotate: -14deg;
  pointer-events: none;
`;

const LogoWitchHat = styled(WitchHat)`
  position: absolute;
  top: -15px;
  left: -14px;
  rotate: -18deg;
  pointer-events: none;
`;
