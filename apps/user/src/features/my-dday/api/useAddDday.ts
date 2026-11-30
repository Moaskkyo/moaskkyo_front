import { useMutation } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { myDdayStore } from "../model/myDdayStore";
import type { MyDday } from "../model/types";
import postDday from "./postDday";

const CONFLICT_STATUS = 409;

export const getAddDdayErrorMessage = (error: unknown) => {
  const status = isAxiosError(error) ? error.response?.status : undefined;

  if (status === CONFLICT_STATUS) return "이미 추가한 D-day예요.";
  if (status === 400) return "D-day를 추가할 수 없는 일정이에요.";
  if (status === 401) return "로그인이 필요해요.";
  if (status === 403) return "학생만 D-day를 추가할 수 있어요.";
  return "D-day를 추가하지 못했어요. 잠시 후 다시 시도해 주세요.";
};

export const useAddDday = () =>
  useMutation({
    mutationFn: (dday: MyDday) =>
      postDday({ title: dday.title, targetDate: dday.date }),
    onSuccess: (_, dday) => myDdayStore.add(dday),
    onError: (error, dday) => {
      // 이미 서버에 등록된 D-day면 화면에도 추가된 상태로 맞춘다.
      if (isAxiosError(error) && error.response?.status === CONFLICT_STATUS) {
        myDdayStore.add(dday);
      }
    },
  });
