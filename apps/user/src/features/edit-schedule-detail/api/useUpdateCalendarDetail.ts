import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { SCHEDULE_DETAIL_QUERY_KEY } from "@/entities/schedule";
import isCalendarDetailNotFoundError from "@/features/edit-schedule-detail/api/isCalendarDetailNotFoundError";
import patchCalendarDetail from "@/features/edit-schedule-detail/api/patchCalendarDetail";

export interface UpdateCalendarDetailVariables {
  calendarDetailId: number;
  content: string;
}

export const getUpdateCalendarDetailErrorMessage = (error: unknown) => {
  const status = isAxiosError(error) ? error.response?.status : undefined;

  if (status === 400) return "상세 내용을 확인해 주세요.";
  if (status === 401) return "로그인이 필요해요.";
  if (status === 403) return "학생만 상세 내용을 수정할 수 있어요.";
  return "상세 내용을 수정하지 못했어요. 잠시 후 다시 시도해 주세요.";
};

const updateCalendarDetail = ({ calendarDetailId, content }: UpdateCalendarDetailVariables) =>
  patchCalendarDetail(calendarDetailId, { content });

export const useUpdateCalendarDetail = () => {
  const queryClient = useQueryClient();
  // 명세: 수정 후 상세 내용을 다시 조회한다. 다시 받아올 때까지 기다려야 수정한 내용이 바로 보인다.
  const refetchDetail = () =>
    queryClient.invalidateQueries({ queryKey: SCHEDULE_DETAIL_QUERY_KEY });

  // 이미 삭제된 메모면 다시 받아온다. 받아온 뒤에 mutate의 onError가 불려, 폼을 닫으면 메모가 없는 화면이 바로 보인다.
  const refetchDetailIfNotFound = (error: unknown) => {
    if (isCalendarDetailNotFoundError(error)) return refetchDetail();
  };

  return useMutation({
    mutationFn: updateCalendarDetail,
    onSuccess: refetchDetail,
    onError: refetchDetailIfNotFound,
  });
};
