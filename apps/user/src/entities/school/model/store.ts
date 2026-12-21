import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { SchoolProfile } from "@/entities/school/model/types";

interface SchoolState {
  school: SchoolProfile | null;
  setSchool: (school: SchoolProfile) => void;
}

export const useSchoolStore = create<SchoolState>()(
  persist(
    (set) => ({
      school: null,
      setSchool: (school) => set({ school }),
    }),
    { name: "moaskkyo-school" },
  ),
);

/** React 밖(API 함수)에서 현재 학교를 읽는다. */
export const readSchool = () => useSchoolStore.getState().school;

/** 초등학교는 6학년, 그 외는 3학년까지 고를 수 있다. */
export const getMaxGrade = (schoolKind: string) => (schoolKind === "초등학교" ? 6 : 3);
