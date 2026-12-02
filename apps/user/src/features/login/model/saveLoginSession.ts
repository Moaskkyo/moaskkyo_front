import type { LoginResponse } from "./types";

// 로그인할 때마다 이전 계정의 값이 남지 않도록 덮어쓴다.
export const saveLoginSession = (response: LoginResponse) => {
  localStorage.setItem("accessToken", response.accessToken);
  localStorage.setItem("refreshToken", response.refreshToken);
  localStorage.setItem("atptCode", response.atptCode);
  localStorage.setItem("schoolCode", response.schoolCode);
  localStorage.setItem("grade", String(response.grade));
};
