import { useMemo } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { parseDateKey, startOfDay, useToday } from "@/shared/lib/date";
import type { Dday, StoredDday } from "./types";

const DAY_MS = 24 * 60 * 60 * 1000;

interface DdayState {
  ddays: StoredDday[];
  addDday: (dday: Omit<StoredDday, "id">) => void;
  removeDday: (id: string) => void;
}

export const toDdayId = (title: string, targetDate: string) => `${targetDate}_${title}`;

export const useDdayStore = create<DdayState>()(
  persist(
    (set) => ({
      ddays: [],
      addDday: ({ title, targetDate }) =>
        set((state) => {
          const id = toDdayId(title, targetDate);
          if (state.ddays.some((dday) => dday.id === id)) return state;
          return { ddays: [...state.ddays, { id, title, targetDate }] };
        }),
      removeDday: (id) =>
        set((state) => ({ ddays: state.ddays.filter((dday) => dday.id !== id) })),
    }),
    { name: "moaskkyo-ddays" },
  ),
);

/** 오늘 기준 남은 일수를 붙여 가까운 날짜순으로 돌려준다. 지난 D-day도 포함한다. */
export const useMyDdays = (): Dday[] => {
  const today = useToday();
  const ddays = useDdayStore((state) => state.ddays);

  return useMemo(() => {
    const todayTime = startOfDay(today).getTime();
    return ddays
      .map((dday) => ({
        ...dday,
        remainingDays: Math.round((parseDateKey(dday.targetDate).getTime() - todayTime) / DAY_MS),
      }))
      .sort((a, b) => a.remainingDays - b.remainingDays);
  }, [ddays, today]);
};
