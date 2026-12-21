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

export type ThemeName = "light" | "dark" | "christmas";

export const THEME_NAMES: readonly ThemeName[] = ["light", "dark", "christmas"];

export const THEME_LABELS: Record<ThemeName, string> = {
  light: "라이트",
  dark: "다크",
  christmas: "크리스마스",
};

export const THEMES: Record<ThemeName, ThemePalette> = {
  light: {
    primary: "#2563EB",
    primaryStrong: "#1D4ED8",
    primarySoft: "#EFF6FF",
    primaryTint: "#DBEAFE",
    primaryBorder: "#BFDBFE",
    primaryHover: "#F4F8FF",
    accent: "#3B82F6",
    onPrimary: "#FFFFFF",
    sunday: "#DC2626",
    text: "#0F172A",
    textStrong: "#1E293B",
    textSecondary: "#334155",
    textSubtle: "#475569",
    textMuted: "#64748B",
    textDisabled: "#94A3B8",
    border: "#E2E8F0",
    borderStrong: "#CBD5E1",
    page: "#FFFFFF",
    background: "#F8FAFC",
    surface: "#FFFFFF",
    surfaceMuted: "#F8FAFC",
    surfaceSubtle: "#F1F5F9",
    danger: "#DC2626",
    dangerSoft: "#FEF2F2",
    success: "#15803D",
    overlay: "rgba(15, 23, 42, 0.45)",
    loadingOverlay: "rgba(255, 255, 255, 0.6)",
    shadow: "rgba(15, 23, 42, 0.2)",
    scheduleText: "#0F5F56",
    scheduleBackground: "#CCFBF1",
    scheduleAccent: "#0F766E",
  },
  dark: {
    primary: "#3B82F6",
    primaryStrong: "#60A5FA",
    primarySoft: "#172554",
    primaryTint: "#1E3A8A",
    primaryBorder: "#1E40AF",
    primaryHover: "#1B2A4A",
    accent: "#60A5FA",
    onPrimary: "#FFFFFF",
    sunday: "#F87171",
    text: "#F1F5F9",
    textStrong: "#E2E8F0",
    textSecondary: "#CBD5E1",
    textSubtle: "#A8B3C4",
    textMuted: "#94A3B8",
    textDisabled: "#64748B",
    border: "#334155",
    borderStrong: "#475569",
    page: "#0F172A",
    background: "#0B1220",
    surface: "#1E293B",
    surfaceMuted: "#172033",
    surfaceSubtle: "#253248",
    danger: "#F87171",
    dangerSoft: "#3B1D24",
    success: "#4ADE80",
    overlay: "rgba(0, 0, 0, 0.6)",
    loadingOverlay: "rgba(15, 23, 42, 0.6)",
    shadow: "rgba(0, 0, 0, 0.5)",
    scheduleText: "#5EEAD4",
    scheduleBackground: "#134E4A",
    scheduleAccent: "#2DD4BF",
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
};

export const toCssVariableName = (key: string) =>
  `--color-${key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`;
