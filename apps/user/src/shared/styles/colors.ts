import { THEMES, toCssVariableName, type ThemePalette } from "@/shared/styles/themes";

/**
 * 컴포넌트에서 쓰는 색. 값은 CSS 변수라 설정에서 테마를 바꾸면 바로 바뀐다.
 * 실제 색은 themes.ts에서 테마별로 정한다.
 */
export const colors = Object.fromEntries(
  Object.keys(THEMES.light).map((key) => [key, `var(${toCssVariableName(key)})`]),
) as Record<keyof ThemePalette, string>;
