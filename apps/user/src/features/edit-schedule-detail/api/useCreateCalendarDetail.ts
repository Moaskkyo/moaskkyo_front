import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { SCHEDULE_DETAIL_QUERY_KEY } from "@/entities/schedule";
import postCalendarDetail from "@/features/edit-schedule-detail/api/postCalendarDetail";

const CONFLICT_STATUS = 409;

/** 명세: 이미 메모를 등록한 일정이면 409를 받는다. (다른 탭·기기에서 먼저 등록한 경우) */
export const isCreateCalendarDetailConflict = (error: unknown) =>
  isAxiosError(error) && error.response?.status === CONFLICT_STATUS;

export const getCreateCalendarDetailErrorMessage = (error: unknown) => {
  const status = isAxiosError(error) ? error.response?.status : undefined;

  if (status === 400) return "상세 내용을 확인해 주세요.";
  if (status === 401) return "로그인이 필요해요.";
  if (status === 403) return "학생만 상세 내용을 등록할 수 있어요.";
  return "상세 내용을 등록하지 못했어요. 잠시 후 다시 시도해 주세요.";
};

export const useCreateCalendarDetail = () => {
  const queryClient = useQueryClient();
  // 명세: 등록 후 상세 내용을 다시 조회한다. 다시 받아올 때까지 기다려야 등록한 내용이 바로 보인다.
  const refetchDetail = () =>
    queryClient.invalidateQueries({ queryKey: SCHEDULE_DETAIL_QUERY_KEY });

  // 이미 등록한 메모가 있으면 다시 받아온다. 받아온 뒤에 mutate의 onError가 불려, 폼을 닫으면 그 메모가 바로 보인다.
  const refetchDetailIfConflict = (error: unknown) => {
    if (isCreateCalendarDetailConflict(error)) return refetchDetail();
  };

  return useMutation({
    mutationFn: postCalendarDetail,
    onSuccess: refetchDetail,
    onError: refetchDetailIfConflict,
  });
};
