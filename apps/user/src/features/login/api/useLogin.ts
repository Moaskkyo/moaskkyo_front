import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { saveLoginSession } from "../model/saveLoginSession";
import type { LoginRequest } from "../model/types";
import postLogin from "./postLogin";

export const getLoginErrorMessage = (error: unknown) => {
  const status = isAxiosError(error) ? error.response?.status : undefined;

  if (status === 400) return "전화번호와 비밀번호를 입력해 주세요.";
  if (status === 401) return "전화번호 또는 비밀번호가 일치하지 않아요";
  return "로그인하지 못했어요. 잠시 후 다시 시도해 주세요.";
};

export const useLogin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: LoginRequest) => postLogin(body),
    onSuccess: (response) => {
      // 다른 계정으로 로그인했을 때 이전 계정의 데이터가 보이지 않도록 캐시를 비운다.
      queryClient.clear();
      saveLoginSession(response);
    },
  });
};
