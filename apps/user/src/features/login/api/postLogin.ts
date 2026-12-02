import { api } from "@/shared/api";
import type { LoginRequest, LoginResponse } from "../model/types";

const postLogin = async (body: LoginRequest) => {
  const response = await api.post<LoginResponse>("/api/user/login", body);

  return response.data;
};

export default postLogin;
