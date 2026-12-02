import { api } from "@/shared/api";
import type { SignUpRequest, SignUpResponse } from "../model/types";

const postSignUp = async (body: SignUpRequest) => {
  const response = await api.post<SignUpResponse>("/api/user/signup", body);

  return response.data;
};

export default postSignUp;
