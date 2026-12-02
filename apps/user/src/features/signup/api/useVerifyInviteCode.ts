import { useMutation } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import type { VerifyInviteCodeRequest } from "../model/types";
import postVerifyInviteCode from "./postVerifyInviteCode";

export const getInviteCodeErrorMessage = (error: unknown) => {
  const status = isAxiosError(error) ? error.response?.status : undefined;

  if (status === 400) return "초대 코드가 올바르지 않아요. 선생님께 다시 확인해 주세요.";
  return "초대 코드를 확인하지 못했어요. 잠시 후 다시 시도해 주세요.";
};

export const useVerifyInviteCode = () =>
  useMutation({
    mutationFn: (body: VerifyInviteCodeRequest) => postVerifyInviteCode(body),
  });
