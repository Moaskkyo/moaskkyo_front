/** 테마마다 같은 키를 가진 색 팔레트. GlobalStyle이 CSS 변수(--color-키)로 내보낸다. */
export interface ThemePalette {
  primary: string;
  primaryStrong: string;
  primarySoft: string;
  /** 메인 이미지 자리 등 옅은 강조 배경 */
  primaryTint: string;
  primaryBorder: string;
  primaryHover: string;
  /** 사이드바 선택 표시, 선택된 카드 테두리 */
  accent: string;
  onPrimary: string;
  sunday: string;
  text: string;
  textStrong: string;
  textSecondary: string;
  textSubtle: string;
  textMuted: string;
  textDisabled: string;
  border: string;
  borderStrong: string;
  /** 캘린더 칸 테두리 */
  calendarBorder: string;
  /** 화면 전체 바탕 */
  page: string;
  background: string;
  surface: string;
  surfaceMuted: string;
  surfaceSubtle: string;
  danger: string;
  dangerSoft: string;
  success: string;
  overlay: string;
  /** 달력 로딩 중에 위에 덮는 반투명 막 */
  loadingOverlay: string;
  shadow: string;
  scheduleText: string;
  scheduleBackground: string;
  scheduleAccent: string;
}

export type ThemeName = "light" | "dark" | "christmas" | "halloween" | "retro" | "cyberpunk";

export const THEME_NAMES: readonly ThemeName[] = [
  "light",
  "dark",
  "christmas",
  "halloween",
  "retro",
  "cyberpunk",
];

export const THEME_LABELS: Record<ThemeName, string> = {
  light: "라이트",
  dark: "다크",
  christmas: "크리스마스",
  halloween: "할로윈",
  retro: "레트로",
  cyberpunk: "사이버펑크",
};

export const THEMES: Record<ThemeName, ThemePalette> = {
  light: {
    primary: "#146F69",
    primaryStrong: "#0C5753",
    primarySoft: "#E2F4F0",
    primaryTint: "#C9ECE4",
    primaryBorder: "#9ED5C9",
    primaryHover: "#EDF8F5",
    accent: "#B95543",
    onPrimary: "#FFFFFF",
    sunday: "#BB493E",
    text: "#203436",
    textStrong: "#14292C",
    textSecondary: "#365255",
    textSubtle: "#4D696B",
    textMuted: "#577174",
    textDisabled: "#94A9A8",
    border: "#DCE9E5",
    borderStrong: "#BDD5CE",
    calendarBorder: "#D6E5DF",
    page: "#F7FAF7",
    background: "#EEF5F0",
    surface: "#FFFFFF",
    surfaceMuted: "#F3F8F5",
    surfaceSubtle: "#EAF3EE",
    danger: "#BB493E",
    dangerSoft: "#FFF0E9",
    success: "#15765D",
    overlay: "rgba(23, 51, 50, 0.46)",
    loadingOverlay: "rgba(247, 250, 247, 0.68)",
    shadow: "rgba(24, 79, 68, 0.14)",
    scheduleText: "#0C5753",
    scheduleBackground: "#D7F1E8",
    scheduleAccent: "#146F69",
  },
  dark: {
    primary: "#83DEC9",
    primaryStrong: "#ACF0DE",
    primarySoft: "#204943",
    primaryTint: "#295A51",
    primaryBorder: "#468274",
    primaryHover: "#24423F",
    accent: "#F1B687",
    onPrimary: "#122C2B",
    sunday: "#FFAAA0",
    text: "#EDF7F2",
    textStrong: "#FFFFFF",
    textSecondary: "#D0E3DC",
    textSubtle: "#B2CCC2",
    textMuted: "#A1BDB3",
    textDisabled: "#66867F",
    border: "#31504D",
    borderStrong: "#486C64",
    calendarBorder: "#345651",
    page: "#101E22",
    background: "#0C171B",
    surface: "#1C3033",
    surfaceMuted: "#17292D",
    surfaceSubtle: "#253D3D",
    danger: "#FFAAA0",
    dangerSoft: "#4B2F32",
    success: "#83DEC9",
    overlay: "rgba(4, 16, 19, 0.68)",
    loadingOverlay: "rgba(16, 30, 34, 0.68)",
    shadow: "rgba(4, 16, 19, 0.48)",
    scheduleText: "#ACF0DE",
    scheduleBackground: "#25463E",
    scheduleAccent: "#83DEC9",
  },
  christmas: {
    primary: "#B3192B",
    primaryStrong: "#8E1220",
    primarySoft: "#FBEAEA",
    primaryTint: "#F6DADA",
    primaryBorder: "#EDB9B9",
    primaryHover: "#FDF2EF",
    accent: "#1F6B3A",
    onPrimary: "#FFFFFF",
    sunday: "#B3192B",
    text: "#2A1F1A",
    textStrong: "#33261F",
    textSecondary: "#4A3B32",
    textSubtle: "#5E4E43",
    textMuted: "#7A6A5E",
    textDisabled: "#B2A496",
    border: "#EADFCB",
    borderStrong: "#D9C9AE",
    calendarBorder: "#E3D3B6",
    page: "#FBF6EE",
    background: "#F7F0E4",
    surface: "#FFFDF9",
    surfaceMuted: "#F8F2E8",
    surfaceSubtle: "#F1E9DB",
    danger: "#B3192B",
    dangerSoft: "#FDF0EE",
    success: "#1F6B3A",
    overlay: "rgba(42, 31, 26, 0.45)",
    loadingOverlay: "rgba(251, 246, 238, 0.6)",
    shadow: "rgba(74, 29, 20, 0.2)",
    scheduleText: "#174F2B",
    scheduleBackground: "#DDEEDC",
    scheduleAccent: "#1F6B3A",
  },
  halloween: {
    primary: "#FF7A1A",
    primaryStrong: "#FFA04D",
    primarySoft: "#3A2340",
    primaryTint: "#46283F",
    primaryBorder: "#6A3F3A",
    primaryHover: "#2C1D3C",
    accent: "#A970FF",
    // 주황 버튼 위 글씨는 흰색보다 짙은 보라가 잘 읽힌다.
    onPrimary: "#1C1024",
    sunday: "#FF6B6B",
    text: "#F4EDE4",
    textStrong: "#EDE4F7",
    textSecondary: "#D8CCE6",
    textSubtle: "#BBAED0",
    textMuted: "#9C8FB3",
    textDisabled: "#6E6385",
    border: "#3A2B52",
    borderStrong: "#4E3D6B",
    calendarBorder: "#7A4423",
    page: "#140D20",
    background: "#100A1A",
    surface: "#1F1530",
    surfaceMuted: "#1A1128",
    surfaceSubtle: "#2A1E3E",
    danger: "#FF5C7A",
    dangerSoft: "#3D1A2A",
    success: "#8BD450",
    overlay: "rgba(0, 0, 0, 0.6)",
    loadingOverlay: "rgba(20, 13, 32, 0.6)",
    shadow: "rgba(0, 0, 0, 0.55)",
    scheduleText: "#D9C2FF",
    scheduleBackground: "#3A2560",
    scheduleAccent: "#A970FF",
  },
  retro: {
    primary: "#2B3BF0",
    primaryStrong: "#1A27C9",
    primarySoft: "#E3E7FF",
    primaryTint: "#CCD3FF",
    primaryBorder: "#8F9BFF",
    primaryHover: "#EEF1FF",
    accent: "#E0338A",
    onPrimary: "#FFFFFF",
    sunday: "#E0338A",
    text: "#0B0B12",
    textStrong: "#000000",
    textSecondary: "#23232E",
    textSubtle: "#3D3D4A",
    textMuted: "#5C5C6B",
    textDisabled: "#A0A0AC",
    border: "#14141C",
    borderStrong: "#000000",
    calendarBorder: "#2A2A36",
    page: "#BFE3F2",
    background: "#C0C0C0",
    surface: "#FFFFFF",
    surfaceMuted: "#F0F0F0",
    surfaceSubtle: "#E2E2E2",
    danger: "#D61F4F",
    dangerSoft: "#FFE6EE",
    success: "#1FAA6B",
    overlay: "rgba(10, 14, 60, 0.45)",
    loadingOverlay: "rgba(191, 227, 242, 0.6)",
    shadow: "rgba(10, 14, 80, 0.3)",
    scheduleText: "#1A27C9",
    scheduleBackground: "#FFF27A",
    scheduleAccent: "#E0338A",
  },
  cyberpunk: {
    primary: "#F03BD8",
    primaryStrong: "#FF6BE6",
    primarySoft: "#2A1036",
    primaryTint: "#3A1550",
    primaryBorder: "#7A2E92",
    primaryHover: "#1E0E2C",
    accent: "#3EF0FF",
    onPrimary: "#0A0612",
    sunday: "#FF4FA3",
    text: "#E9E6FF",
    textStrong: "#FFFFFF",
    textSecondary: "#C9C3EE",
    textSubtle: "#A79FD4",
    textMuted: "#8A82B8",
    textDisabled: "#554E7A",
    border: "#3A2A5C",
    borderStrong: "#5A3F86",
    calendarBorder: "#3B2A63",
    page: "#07050D",
    background: "#0C0816",
    surface: "#120C22",
    surfaceMuted: "#181030",
    surfaceSubtle: "#1E1438",
    danger: "#FF3B6B",
    dangerSoft: "#2E0E1E",
    success: "#3EF0B0",
    overlay: "rgba(0, 0, 0, 0.6)",
    loadingOverlay: "rgba(7, 5, 13, 0.6)",
    shadow: "rgba(240, 59, 216, 0.22)",
    scheduleText: "#3EF0FF",
    scheduleBackground: "#0E2A3A",
    scheduleAccent: "#F03BD8",
  },
};

export const STANDARD_THEME_BACKGROUNDS = {
  light: "radial-gradient(ellipse at 90% 0%, #D7F1E8 0%, transparent 55%), radial-gradient(ellipse at 3% 100%, #FFF0DF 0%, transparent 48%)",
  dark: "radial-gradient(ellipse at 88% 0%, #24514D 0%, transparent 55%), radial-gradient(ellipse at 0% 100%, #263A45 0%, transparent 52%)",
};

export const toCssVariableName = (key: string) =>
  `--color-${key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`;
