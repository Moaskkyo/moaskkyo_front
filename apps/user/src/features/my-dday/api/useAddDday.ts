import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import type { AddDdayRequest } from "../model/types";
import postDday from "./postDday";
import { DDAYS_QUERY_KEY } from "./useDdays";

const CONFLICT_STATUS = 409;

export const getAddDdayErrorMessage = (error: unknown) => {
  const status = isAxiosError(error) ? error.response?.status : undefined;

  if (status === CONFLICT_STATUS) return "이미 추가한 D-day예요.";
  if (status === 400) return "D-day를 추가할 수 없는 일정이에요.";
  if (status === 401) return "로그인이 필요해요.";
  if (status === 403) return "학생만 D-day를 추가할 수 있어요.";
  return "D-day를 추가하지 못했어요. 잠시 후 다시 시도해 주세요.";
};

export const useAddDday = () => {
  const queryClient = useQueryClient();
  // 목록을 다시 받아올 때까지 기다려야 버튼이 "추가됨"으로 바로 바뀐다.
  const refetchDdays = () =>
    queryClient.invalidateQueries({ queryKey: DDAYS_QUERY_KEY });

  return useMutation({
    mutationFn: (body: AddDdayRequest) => postDday(body),
    onSuccess: refetchDdays,
    onError: (error) => {
      // 이미 등록된 D-day면 목록을 다시 받아 추가된 상태로 맞춘다.
      if (isAxiosError(error) && error.response?.status === CONFLICT_STATUS) {
        return refetchDdays();
      }
    },
  });
};
