import axios, { type InternalAxiosRequestConfig } from "axios";
import {
  clearAuthSession,
  readAccessToken,
  readRefreshToken,
  saveRefreshedTokens,
} from "../lib/auth";

const AUTH_PATHS = [
  "/api/user/login",
  "/api/user/signup",
  "/api/user/invite/verify",
  "/api/user/refresh",
];
const REFRESH_PATH = "/api/user/refresh";
const LOGIN_ROUTE = "/login";
const PUBLIC_ROUTES = [LOGIN_ROUTE, "/signup"];

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// 재발급 요청은 인터셉터를 거치지 않도록 별도 인스턴스로 보낸다.
const refreshClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

interface UserRefreshResponse {
  accessToken: string;
  tokenType: string;
  expiresInSeconds: number;
  refreshToken: string;
  refreshExpiresInSeconds: number;
}

interface RetriableRequestConfig extends InternalAxiosRequestConfig {
  retried?: boolean;
}

const isAuthRequest = (url?: string) =>
  Boolean(url && AUTH_PATHS.some((path) => url.includes(path)));

function redirectToLogin() {
  clearAuthSession();
  if (!PUBLIC_ROUTES.includes(window.location.pathname)) {
    window.location.replace(LOGIN_ROUTE);
  }
}

async function requestNewTokens() {
  const refreshToken = readRefreshToken();
  if (!refreshToken) {
    redirectToLogin();
    throw new Error("Refresh token is missing");
  }

  try {
    const { data } = await refreshClient.post<UserRefreshResponse>(
      REFRESH_PATH,
      { refreshToken },
      { timeout: 10000 },
    );
    if (
      typeof data?.accessToken !== "string" || !data.accessToken ||
      typeof data.refreshToken !== "string" || !data.refreshToken
    ) {
      throw new Error("Invalid refresh response");
    }

    saveRefreshedTokens(data.accessToken, data.refreshToken);
    return data.accessToken;
  } catch (error) {
    // 네트워크 문제로 실패한 경우에는 저장값을 지우지 않고, 서버가 거절한 경우에만 로그인 화면으로 보낸다.
    const isNetworkError = axios.isAxiosError(error) && !error.response;
    if (!isNetworkError) redirectToLogin();
    throw error;
  }
}

// 여러 요청이 동시에 401을 받아도 재발급은 한 번만 보낸다.
let refreshing: Promise<string> | null = null;

function refreshAccessToken() {
  refreshing ??= requestNewTokens().finally(() => {
    refreshing = null;
  });
  return refreshing;
}

api.interceptors.request.use((config) => {
  if (isAuthRequest(config.url)) return config;
  const token = readAccessToken();
  if (token) config.headers.set("Authorization", `Bearer ${token}`);
  return config;
});

api.interceptors.response.use(undefined, async (error: unknown) => {
  if (!axios.isAxiosError(error) || error.response?.status !== 401 || !error.config) throw error;

  const config: RetriableRequestConfig = error.config;
  if (config.retried || isAuthRequest(config.url)) throw error;
  config.retried = true;

  // 다른 요청이 이미 토큰을 새로 받았다면 다시 재발급하지 않고 그 토큰으로 재시도한다.
  const sentToken = String(config.headers.get("Authorization") ?? "");
  const currentToken = readAccessToken();
  let accessToken: string;
  if (currentToken && sentToken !== `Bearer ${currentToken}`) {
    accessToken = currentToken;
  } else {
    try {
      accessToken = await refreshAccessToken();
    } catch {
      throw error;
    }
  }

  config.headers.set("Authorization", `Bearer ${accessToken}`);
  return api(config);
});
