import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useSchoolStore } from "@/entities/school";

interface MemoState {
  /** `행정표준코드:일정 id` → 메모 */
  memos: Record<string, string>;
  saveMemo: (key: string, content: string) => void;
  deleteMemo: (key: string) => void;
}

const useMemoStore = create<MemoState>()(
  persist(
    (set) => ({
      memos: {},
      saveMemo: (key, content) =>
        set((state) => ({ memos: { ...state.memos, [key]: content } })),
      deleteMemo: (key) =>
        set((state) => {
          const { [key]: _removed, ...rest } = state.memos;
          return { memos: rest };
        }),
    }),
    { name: "moaskkyo-schedule-memos" },
  ),
);

/**
 * 일정 메모는 이 기기에만 저장한다. 학교를 바꿔도 메모가 섞이지 않도록 학교 코드를 키에 넣는다.
 * 모든 학사일정에 메모를 하나씩 달 수 있다.
 */
export const useScheduleMemo = (scheduleId: string) => {
  const schoolCode = useSchoolStore((state) => state.school?.schoolCode ?? "");
  const key = `${schoolCode}:${scheduleId}`;
  const memo = useMemoStore((state) => state.memos[key] ?? null);
  const saveMemo = useMemoStore((state) => state.saveMemo);
  const deleteMemo = useMemoStore((state) => state.deleteMemo);

  return {
    memo,
    save: (content: string) => saveMemo(key, content),
    remove: () => deleteMemo(key),
  };
};
