import styled from "@emotion/styled";
import { ChristmasTree } from "@/shared/christmas";
import { Pumpkin } from "@/shared/halloween";
import { Computer } from "@/shared/retro";
import { NeonEye } from "@/shared/cyberpunk";
import { useThemeStore } from "@/shared/lib/theme";
import { Card, CardDescription, CardTitle } from "@/shared/SettingCard";
import { colors } from "@/shared/styles/colors";
import { STANDARD_THEME_BACKGROUNDS, THEME_LABELS, THEME_NAMES, THEMES } from "@/shared/styles/themes";
import { showToast } from "@/shared/ui/toast";

/** 테마를 고르면 바로 바뀌고 이 기기에 저장된다. */
export default function ThemeCard() {
  const theme = useThemeStore((state) => state.theme);
  const setTheme = useThemeStore((state) => state.setTheme);

  return (
    <Card>
      <CardTitle>테마</CardTitle>
      <CardDescription>화면 색을 바꿀 수 있어요</CardDescription>
      <Options role="radiogroup" aria-label="테마">
        {THEME_NAMES.map((name) => {
          const palette = THEMES[name];
          const selected = name === theme;
          return (
            <Option
              key={name}
              type="button"
              role="radio"
              aria-checked={selected}
              $selected={selected}
              onClick={() => {
                if (selected) return;
                setTheme(name);
                showToast(`${THEME_LABELS[name]} 테마로 변경되었습니다!`);
              }}
            >
              <Preview
                $background={palette.page}
                $border={palette.border}
                $gradient={name in STANDARD_THEME_BACKGROUNDS
                  ? STANDARD_THEME_BACKGROUNDS[name as keyof typeof STANDARD_THEME_BACKGROUNDS]
                  : undefined}
              >
                <Swatch $color={palette.primary} />
                <Swatch $color={palette.accent} />
                {name === "christmas" ? (
                  <ChristmasTree width={34} />
                ) : name === "halloween" ? (
                  <Pumpkin width={34} />
                ) : name === "retro" ? (
                  <Computer width={34} />
                ) : name === "cyberpunk" ? (
                  <NeonEye width={34} />
                ) : (
                  <Swatch $color={palette.surface} $border={palette.border} />
                )}
              </Preview>
              <Label>{THEME_LABELS[name]}</Label>
            </Option>
          );
        })}
      </Options>
    </Card>
  );
}

const Options = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 12px;
  margin-top: 16px;
`;

const Option = styled.button<{ $selected: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 8px;
  padding: 10px;
  border: 2px solid ${({ $selected }) => ($selected ? colors.primary : colors.border)};
  border-radius: 14px;
  background-color: ${colors.surface};
  font-family: inherit;
  cursor: pointer;

  &:hover {
    border-color: ${colors.primary};
  }
`;

/** 미리보기는 현재 테마가 아니라 각 테마의 실제 색으로 그린다. */
const Preview = styled.span<{ $background: string; $border: string; $gradient?: string }>`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 64px;
  border: 1px solid ${({ $border }) => $border};
  border-radius: 10px;
  background-color: ${({ $background }) => $background};
  background-image: ${({ $gradient }) => $gradient ?? "none"};
`;

const Swatch = styled.span<{ $color: string; $border?: string }>`
  width: 20px;
  height: 20px;
  border: 1px solid ${({ $border, $color }) => $border ?? $color};
  border-radius: 999px;
  background-color: ${({ $color }) => $color};
`;

const Label = styled.span`
  color: ${colors.text};
  font-size: 14px;
  font-weight: 700;
`;
