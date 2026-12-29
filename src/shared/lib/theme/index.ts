import { create } from "zustand";
import { persist } from "zustand/middleware";
import { THEME_NAMES, type ThemeName } from "@/shared/styles/themes";

interface ThemeState {
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
}

/** 고른 테마는 이 기기에 저장한다. 처음에는 라이트 테마다. */
export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: "light",
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: "moaskkyo-theme",
      version: 1,
      partialize: ({ theme }) => ({ theme }),
      migrate: (storedState) => {
        const savedTheme =
          storedState && typeof storedState === "object" && "theme" in storedState
            ? storedState.theme
            : undefined;

        return { theme: THEME_NAMES.find((theme) => theme === savedTheme) ?? "light" };
      },
    },
  ),
);
