import { useMemo, useState } from "react";
import type { ScheduleCategory } from "@/entities/schedule";
import {
  getUpdateCalendarSettingErrorMessage,
  useUpdateCalendarSetting,
} from "@/features/filter-schedule-category/api/useUpdateCalendarSetting";

export type VisibleCategories = Record<ScheduleCategory, boolean>;

/**
 * 카테고리 on/off 상태. 서버 calendar_setting에 저장돼 로그아웃하거나 기기를 바꿔도 유지된다(명세 on_off).
 * 설정만 조회하는 API가 없어 각 일정 조회 응답의 enabled를 저장된 값으로 받는다.
 * 값을 받기 전(로딩·조회 실패)에는 기본값(on)으로 두고 그 토글은 바꿀 수 없게 막는다.
 * 바꾸는 중에는 요청한 값을 먼저 보여주고, 실패하면 저장된 값으로 돌아간다.
 */
export function useScheduleCategoryFilter(savedCategories: Partial<VisibleCategories>) {
  const updateMutation = useUpdateCalendarSetting();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const pending = updateMutation.isPending ? updateMutation.variables : undefined;

  const { ACADEMIC, ASSESSMENT, BIRTHDAY } = savedCategories;
  const visibleCategories = useMemo<VisibleCategories>(() => {
    const saved = {
      ACADEMIC: ACADEMIC ?? true,
      ASSESSMENT: ASSESSMENT ?? true,
      BIRTHDAY: BIRTHDAY ?? true,
    };
    return pending ? { ...saved, [pending.category]: pending.visible } : saved;
  }, [ACADEMIC, ASSESSMENT, BIRTHDAY, pending]);

  // 서버에서 저장된 값을 받은 카테고리만 바꿀 수 있다.
  const loadedCategories = useMemo<VisibleCategories>(
    () => ({
      ACADEMIC: ACADEMIC !== undefined,
      ASSESSMENT: ASSESSMENT !== undefined,
      BIRTHDAY: BIRTHDAY !== undefined,
    }),
    [ACADEMIC, ASSESSMENT, BIRTHDAY],
  );

  const toggleCategory = (category: ScheduleCategory) => {
    if (!loadedCategories[category]) return;
    // 응답을 받기 전에는 다음 토글을 받지 않는다. (요청한 값 표시가 서로 섞이지 않도록)
    if (updateMutation.isPending) return;
    setErrorMessage(null);
    updateMutation.mutate(
      { category, visible: !visibleCategories[category] },
      { onError: (error) => setErrorMessage(getUpdateCalendarSettingErrorMessage(error)) },
    );
  };

  return { visibleCategories, loadedCategories, toggleCategory, errorMessage };
}
