import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import deleteDday from "./deleteDday";
import { DDAYS_QUERY_KEY } from "./useDdays";

const NOT_FOUND_STATUS = 404;

export const isDdayNotFoundError = (error: unknown) =>
  isAxiosError(error) && error.response?.status === NOT_FOUND_STATUS;

export const getDeleteDdayErrorMessage = (error: unknown) => {
  const status = isAxiosError(error) ? error.response?.status : undefined;

  if (status === 401) return "로그인이 필요해요.";
  if (status === 403) return "학생만 D-day를 삭제할 수 있어요.";
  return "D-day를 삭제하지 못했어요. 잠시 후 다시 시도해 주세요.";
};

export const useDeleteDday = () => {
  const queryClient = useQueryClient();
  // 목록을 다시 받아올 때까지 기다려야 삭제한 항목이 바로 사라진다.
  const refetchDdays = () =>
    queryClient.invalidateQueries({ queryKey: DDAYS_QUERY_KEY });

  return useMutation({
    mutationFn: deleteDday,
    onSuccess: refetchDdays,
    onError: (error) => {
      // 이미 없는 D-day면 목록을 다시 받아 화면에서도 뺀다.
      if (isDdayNotFoundError(error)) {
        return refetchDdays();
      }
    },
  });
};
