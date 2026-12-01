import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { SCHEDULE_DETAIL_QUERY_KEY } from "@/entities/schedule";
import deleteCalendarDetail from "@/features/edit-schedule-detail/api/deleteCalendarDetail";
import isCalendarDetailNotFoundError from "@/features/edit-schedule-detail/api/isCalendarDetailNotFoundError";

export const getDeleteCalendarDetailErrorMessage = (error: unknown) => {
  const status = isAxiosError(error) ? error.response?.status : undefined;

  if (status === 401) return "로그인이 필요해요.";
  if (status === 403) return "학생만 상세 내용을 삭제할 수 있어요.";
  return "상세 내용을 삭제하지 못했어요. 잠시 후 다시 시도해 주세요.";
};

export const useDeleteCalendarDetail = () => {
  const queryClient = useQueryClient();
  // 명세: 삭제 후 조회하면 "상세 내용이 없습니다."가 보인다. 다시 받아올 때까지 기다려야 바로 바뀐다.
  const refetchDetail = () =>
    queryClient.invalidateQueries({ queryKey: SCHEDULE_DETAIL_QUERY_KEY });

  // 이미 지워진 메모면 다시 받아와 화면에서도 없앤다.
  const refetchDetailIfNotFound = (error: unknown) => {
    if (isCalendarDetailNotFoundError(error)) return refetchDetail();
  };

  return useMutation({
    mutationFn: deleteCalendarDetail,
    onSuccess: refetchDetail,
    onError: refetchDetailIfNotFound,
  });
};
