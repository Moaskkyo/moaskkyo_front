import { useMemo } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { readSchool, useSchoolStore, type SchoolProfile } from "@/entities/school";
import { parseDateKey, startOfDay, useToday } from "@/shared/lib/date";
import type { Dday, StoredDday } from "./types";

const DAY_MS = 24 * 60 * 60 * 1000;
const EMPTY: StoredDday[] = [];

/** 학교마다 D-day를 따로 저장한다. 교육청 코드와 학교 코드를 합쳐 키로 쓴다. */
const toSchoolKey = (school: Pick<SchoolProfile, "atptCode" | "schoolCode">) =>
  `${school.atptCode}_${school.schoolCode}`;

interface DdayState {
  /** 학교 키 → 그 학교에서 추가한 D-day */
  ddaysBySchool: Record<string, StoredDday[]>;
  addDday: (dday: Omit<StoredDday, "id">) => void;
  removeDday: (id: string) => void;
}

/** 학교별로 나누기 전(version 0)에 저장한 값 */
interface LegacyDdayState {
  ddays?: StoredDday[];
}

const isLegacyState = (value: unknown): value is LegacyDdayState =>
  typeof value === "object" && value !== null && "ddays" in value;

export const toDdayId = (title: string, targetDate: string) => `${targetDate}_${title}`;

/** 지금 고른 학교의 D-day 목록만 바꾼다. 학교를 고르기 전이면 아무것도 하지 않는다. */
const updateCurrentSchool = (
  state: DdayState,
  update: (ddays: StoredDday[]) => StoredDday[],
): Partial<DdayState> => {
  const school = readSchool();
  if (!school) return {};
  const key = toSchoolKey(school);
  return {
    ddaysBySchool: { ...state.ddaysBySchool, [key]: update(state.ddaysBySchool[key] ?? EMPTY) },
  };
};

export const useDdayStore = create<DdayState>()(
  persist(
    (set) => ({
      ddaysBySchool: {},
      addDday: ({ title, targetDate }) =>
        set((state) =>
          updateCurrentSchool(state, (ddays) => {
            const id = toDdayId(title, targetDate);
            if (ddays.some((dday) => dday.id === id)) return ddays;
            return [...ddays, { id, title, targetDate }];
          }),
        ),
      removeDday: (id) =>
        set((state) => updateCurrentSchool(state, (ddays) => ddays.filter((dday) => dday.id !== id))),
    }),
    {
      name: "moaskkyo-ddays",
      version: 1,
      // 예전에는 학교 구분 없이 저장했다. 그 D-day는 지금 고른 학교의 것으로 옮긴다.
      migrate: (persisted, version) => {
        if (version === 0 && isLegacyState(persisted)) {
          const school = readSchool();
          const ddays = persisted.ddays ?? EMPTY;
          return { ddaysBySchool: school && ddays.length > 0 ? { [toSchoolKey(school)]: ddays } : {} };
        }
        return persisted as Pick<DdayState, "ddaysBySchool">;
      },
    },
  ),
);

/** 지금 고른 학교에서 추가한 D-day (저장된 그대로) */
export const useSchoolDdays = (): StoredDday[] => {
  const schoolKey = useSchoolStore((state) => (state.school ? toSchoolKey(state.school) : null));
  return useDdayStore((state) => (schoolKey ? (state.ddaysBySchool[schoolKey] ?? EMPTY) : EMPTY));
};

/** 오늘 기준 남은 일수를 붙여 가까운 날짜순으로 돌려준다. 지난 D-day도 포함한다. */
export const useMyDdays = (): Dday[] => {
  const today = useToday();
  const ddays = useSchoolDdays();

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
