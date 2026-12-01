import { useCallback, useMemo, useState } from "react";
import type { AcademicSchedule } from "@/entities/schedule";

/**
 * 학사일정 상세 내용 등록/수정/삭제의 로컬 상태.
 * 상세 내용 API 연동 전까지 조회한 일정 위에 화면에서 바꾼 내용만 덮어쓴다.
 * 명세: 등록·수정 후 바로 조회로 돌아간다.
 */
export function useAcademicScheduleDetails(schedules: AcademicSchedule[]) {
  const [localDetails, setLocalDetails] = useState<Record<string, string | null>>({});

  const academicSchedules = useMemo(
    () =>
      schedules.map((schedule) =>
        schedule.id in localDetails ? { ...schedule, detail: localDetails[schedule.id] } : schedule,
      ),
    [schedules, localDetails],
  );

  const saveDetail = useCallback((scheduleId: string, detail: string) => {
    setLocalDetails((current) => ({ ...current, [scheduleId]: detail }));
  }, []);

  const deleteDetail = useCallback((scheduleId: string) => {
    setLocalDetails((current) => ({ ...current, [scheduleId]: null }));
  }, []);

  return { academicSchedules, saveDetail, deleteDetail };
}
