import { api } from "@/shared/api";
import type { VerifyInviteCodeRequest, VerifyInviteCodeResponse } from "../model/types";

const postVerifyInviteCode = async (body: VerifyInviteCodeRequest) => {
  const response = await api.post<VerifyInviteCodeResponse>("/api/user/invite/verify", body);

  return response.data;
};

export default postVerifyInviteCode;
