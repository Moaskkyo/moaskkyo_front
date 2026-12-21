import { Global, css } from "@emotion/react";
import { useEffect } from "react";
import { useThemeStore } from "@/shared/lib/theme";
import { colors } from "@/shared/styles/colors";
import { THEME_NAMES, THEMES, toCssVariableName, type ThemeName } from "@/shared/styles/themes";

const toVariables = (theme: ThemeName) =>
  Object.entries(THEMES[theme])
    .map(([key, value]) => `${toCssVariableName(key)}: ${value};`)
    .join("\n");

/** 크리스마스 테마 바탕에 옅게 깔리는 금빛 별과 눈 결정 */
const CHRISTMAS_PATTERN = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'>
    <g fill='#D4A537' opacity='0.16'>
      <path d='M24 18l2.6 5.6 6 .6-4.5 4 1.3 6-5.4-3.1-5.4 3.1 1.3-6-4.5-4 6-.6z'/>
      <path d='M128 112l1.8 3.9 4.2.4-3.1 2.8.9 4.1-3.8-2.2-3.8 2.2.9-4.1-3.1-2.8 4.2-.4z'/>
      <circle cx='96' cy='30' r='1.6'/><circle cx='160' cy='70' r='1.3'/><circle cx='40' cy='150' r='1.5'/>
    </g>
    <g stroke='#9FB3CC' stroke-width='1.3' stroke-linecap='round' opacity='0.28'>
      <path d='M78 78v14M71 85h14M73 80l10 10M83 80l-10 10'/>
      <path d='M150 20v10M145 25h10M146.5 21.5l7 7M153.5 21.5l-7 7'/>
      <path d='M30 98v8M26 102h8M27 99l6 6M33 99l-6 6'/>
    </g>
    <g fill='#C1121F' opacity='0.12'><circle cx='112' cy='160' r='2.2'/><circle cx='60' cy='52' r='1.8'/></g>
  </svg>`,
)}")`;

const themeVariables = THEME_NAMES.map(
  (theme) => `:root[data-theme="${theme}"] { ${toVariables(theme)} }`,
).join("\n");

export default function GlobalStyle() {
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <Global
      styles={css`
        :root {
          ${toVariables("light")}
        }

        ${themeVariables}

        /* 시간 입력 칸, 스크롤바 같은 브라우저 기본 UI도 테마에 맞춘다. */
        :root[data-theme="dark"] {
          color-scheme: dark;
        }

        :root[data-theme="christmas"] body {
          background-image: ${CHRISTMAS_PATTERN};
        }

        *,
        *::before,
        *::after {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          background-color: ${colors.page};
          color: ${colors.text};
        }
      `}
    />
  );
}
