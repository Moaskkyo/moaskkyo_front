import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { saveAuthSession } from "@/shared/lib/auth";
import type { ApiErrorBody, SignUpRequest } from "../model/types";
import postSignUp from "./postSignUp";

const PHONE_ALREADY_REGISTERED = "PHONE_ALREADY_REGISTERED";
const VALIDATION_FAILED = "VALIDATION_FAILED";
const FALLBACK_MESSAGE = "가입하지 못했어요. 잠시 후 다시 시도해 주세요.";

export const isPhoneDuplicatedError = (error: unknown) =>
  isAxiosError<ApiErrorBody>(error) && error.response?.data?.code === PHONE_ALREADY_REGISTERED;

export const getSignUpErrorMessage = (error: unknown) => {
  if (!isAxiosError<ApiErrorBody>(error)) return FALLBACK_MESSAGE;

  const status = error.response?.status;
  const data = error.response?.data;

  if (data?.code === VALIDATION_FAILED) {
    return data.errors?.[0]?.message ?? data.message ?? FALLBACK_MESSAGE;
  }
  if (status === 400 || status === 409) return data?.message ?? FALLBACK_MESSAGE;
  return FALLBACK_MESSAGE;
};

export const useSignUp = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: SignUpRequest) => postSignUp(body),
    onSuccess: (response) => {
      // 다른 계정으로 가입했을 때 이전 계정의 데이터가 보이지 않도록 캐시를 비운다.
      queryClient.clear();
      saveAuthSession(response);
    },
  });
};
