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

/** 할로윈 테마 바탕에 옅게 깔리는 별과 작은 박쥐 */
const HALLOWEEN_PATTERN = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'>
    <g fill='#FFE7A8' opacity='0.35'>
      <circle cx='22' cy='30' r='1.2'/><circle cx='130' cy='18' r='1'/><circle cx='200' cy='96' r='1.4'/>
      <circle cx='70' cy='150' r='1'/><circle cx='170' cy='200' r='1.2'/><circle cx='30' cy='214' r='0.9'/>
      <path d='M96 70l1.4 3 3.2.3-2.4 2.1.7 3.2-2.9-1.7-2.9 1.7.7-3.2-2.4-2.1 3.2-.3z'/>
    </g>
    <g fill='#A970FF' opacity='0.16'>
      <path d='M160 140c-3-4-8-5-12-4 2 2 2 4 1 5-3-1-6 0-9 2 4 0 6 2 7 5 2-2 5-2 7 0 1-3 3-4 6-4 3 0 5 1 6 4 2-2 5-2 7 0 1-3 3-5 7-5-3-2-6-3-9-2-1-1-1-3 1-5-4-1-9 0-12 4z'/>
      <path d='M46 96c-2-3-5-3-8-3 1 1 1 3 1 4-2-1-4 0-6 1 3 0 4 1 5 3 1-1 3-1 5 0 0-2 2-3 3-3s3 1 3 3c2-1 4-1 5 0 1-2 2-3 5-3-2-1-4-2-6-1 0-1 0-3 1-4-3 0-6 0-8 3z'/>
    </g>
  </svg>`,
)}")`;

/** 공주 테마 바탕: 은색 작은 별이 흩어진 안개 낀 분홍빛 */
const PRINCESS_STARS = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260'>
    <g fill='#AEB5BF' opacity='0.35'>
      <path d='M40 30l1.8 3.8 4.2.6-3 2.9.7 4.2-3.7-2-3.7 2 .7-4.2-3-2.9 4.2-.6z'/>
      <path d='M190 120l1.4 2.9 3.2.5-2.3 2.2.5 3.2-2.8-1.5-2.8 1.5.5-3.2-2.3-2.2 3.2-.5z'/>
      <path d='M100 210l1.2 2.5 2.7.4-2 1.9.5 2.7-2.4-1.3-2.4 1.3.5-2.7-2-1.9 2.7-.4z'/>
    </g>
    <g fill='#FFFFFF' opacity='0.7'>
      <circle cx='150' cy='40' r='1.4'/><circle cx='230' cy='200' r='1.1'/><circle cx='20' cy='160' r='1'/>
    </g>
  </svg>`,
)}")`;

/** 흐릿한 분홍 꽃과 회색 안개가 번진 듯한 그라데이션 */
const PRINCESS_HAZE = [
  "radial-gradient(40% 50% at 12% 18%, rgba(244, 190, 205, 0.55), rgba(244, 190, 205, 0) 70%)",
  "radial-gradient(36% 44% at 88% 82%, rgba(240, 178, 196, 0.5), rgba(240, 178, 196, 0) 70%)",
  "radial-gradient(30% 40% at 78% 14%, rgba(214, 222, 228, 0.7), rgba(214, 222, 228, 0) 70%)",
  "radial-gradient(34% 40% at 30% 90%, rgba(226, 230, 234, 0.6), rgba(226, 230, 234, 0) 70%)",
  "linear-gradient(160deg, #F7F0F1 0%, #EEE8EA 50%, #F3ECEE 100%)",
].join(", ");

/** 레트로 테마 바탕: 하늘색 위에 각진 픽셀 구름과 옅은 모눈 */
const RETRO_PATTERN = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240' shape-rendering='crispEdges'>
    <g fill='#FFFFFF' opacity='0.55'>
      <rect x='30' y='40' width='48' height='8'/><rect x='22' y='48' width='72' height='8'/><rect x='14' y='56' width='92' height='8'/>
      <rect x='150' y='150' width='40' height='8'/><rect x='140' y='158' width='64' height='8'/><rect x='132' y='166' width='80' height='8'/>
    </g>
    <g fill='none' stroke='#2B3BF0' stroke-width='1' opacity='0.08'>
      <path d='M0 0.5 H240 M0 120.5 H240 M0.5 0 V240 M120.5 0 V240'/>
    </g>
  </svg>`,
)}")`;

const RETRO_SKY = "linear-gradient(180deg, #8FCBEA 0%, #C9ECF4 45%, #9ED4EC 100%)";

/** 사이버펑크 바탕: 네온 모눈과 마젠타·시안 빛 번짐 */
const CYBER_GRID = [
  "linear-gradient(rgba(240, 59, 216, 0.07) 1px, transparent 1px)",
  "linear-gradient(90deg, rgba(62, 240, 255, 0.05) 1px, transparent 1px)",
].join(", ");

const CYBER_GLOW = [
  "radial-gradient(50% 40% at 85% 0%, rgba(240, 59, 216, 0.22), rgba(240, 59, 216, 0) 70%)",
  "radial-gradient(45% 40% at 15% 100%, rgba(62, 240, 255, 0.16), rgba(62, 240, 255, 0) 70%)",
  "linear-gradient(180deg, #0A0614 0%, #07050D 100%)",
].join(", ");

/** 바다 테마 바탕: 물속으로 일렁이는 햇빛 무늬 */
const OCEAN_CAUSTICS = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'>
    <g fill='none' stroke='#FFFFFF' stroke-width='2' stroke-linecap='round' opacity='0.4'>
      <path d='M10 40 C40 20 60 60 90 40 S140 20 170 44'/>
      <path d='M40 120 C70 100 96 140 126 118 S180 100 210 124'/>
      <path d='M0 190 C30 172 56 206 86 188'/>
    </g>
    <g fill='#0E8FB5' opacity='0.08'>
      <circle cx='160' cy='170' r='5'/><circle cx='172' cy='152' r='3'/><circle cx='30' cy='90' r='3.5'/>
    </g>
  </svg>`,
)}")`;

const OCEAN_WATER = "linear-gradient(180deg, #F2FBFD 0%, #DDF3F8 55%, #BFE6F0 100%)";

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
        :root[data-theme="dark"],
        :root[data-theme="cyberpunk"],
        :root[data-theme="halloween"] {
          color-scheme: dark;
        }

        :root[data-theme="ocean"] body {
          background-image: ${OCEAN_CAUSTICS}, ${OCEAN_WATER};
          background-attachment: fixed;
        }

        :root[data-theme="cyberpunk"] body {
          background-image: ${CYBER_GRID}, ${CYBER_GLOW};
          background-size: 40px 40px, 40px 40px, auto, auto, auto;
          background-attachment: fixed;
        }

        :root[data-theme="retro"] body {
          background-image: ${RETRO_PATTERN}, ${RETRO_SKY};
          background-attachment: fixed;
        }

        /* 레트로는 90년대 창처럼, 사이버펑크는 HUD처럼 모서리를 각지게 한다. */
        :root[data-theme="retro"] #root *:not(svg, svg *),
        :root[data-theme="cyberpunk"] #root *:not(svg, svg *) {
          border-radius: 0 !important;
        }

        :root[data-theme="princess"] body {
          background-image: ${PRINCESS_STARS}, ${PRINCESS_HAZE};
          background-attachment: fixed;
        }

        :root[data-theme="halloween"] body {
          background-image: ${HALLOWEEN_PATTERN};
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
