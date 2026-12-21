import { create } from "zustand";
import { persist } from "zustand/middleware";

/** 월(1)~금(5). Date.getDay() 값과 같다. */
export const SCHOOL_DAYS = [1, 2, 3, 4, 5] as const;
export type SchoolDay = (typeof SCHOOL_DAYS)[number];

export const isSchoolDay = (day: number): day is SchoolDay =>
  SCHOOL_DAYS.some((schoolDay) => schoolDay === day);

interface HomeTimeState {
  /** 요일 → "HH:MM". 등록하지 않은 요일은 값이 없다. (기본값 없음) */
  times: Partial<Record<SchoolDay, string>>;
  setTime: (day: SchoolDay, time: string | null) => void;
}

export const useHomeTimeStore = create<HomeTimeState>()(
  persist(
    (set) => ({
      times: {},
      setTime: (day, time) =>
        set((state) => {
          const { [day]: _previous, ...rest } = state.times;
          return { times: time ? { ...rest, [day]: time } : rest };
        }),
    }),
    { name: "moaskkyo-home-times" },
  ),
);
