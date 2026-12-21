import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ThemeName } from "@/shared/styles/themes";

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
    { name: "moaskkyo-theme" },
  ),
);
