import axios, { type InternalAxiosRequestConfig } from "axios";
import { clearAdminSession, readAdminSession, saveAdminSession } from "../model/adminSession";

const LOGIN_PATH = "/api/admin/login";
const REFRESH_PATH = "/api/admin/refresh";

// 개발 환경에서는 Vite proxy(/api)를 거치도록 baseURL을 비운다.
const baseURL = import.meta.env.DEV ? undefined : import.meta.env.VITE_API_URL;

export const adminApi = axios.create({ baseURL });

// 재발급 요청은 인터셉터를 거치지 않도록 별도 인스턴스로 보낸다.
const refreshClient = axios.create({ baseURL });

export const getAdminAccessToken = () => readAdminSession()?.accessToken ?? null;

interface AdminRefreshResponse {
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
  Boolean(url && (url.includes(LOGIN_PATH) || url.includes(REFRESH_PATH)));

function redirectToLogin() {
  clearAdminSession();
  if (window.location.pathname !== "/login") window.location.replace("/login");
}

async function requestNewTokens() {
  const session = readAdminSession();
  if (!session) {
    redirectToLogin();
    throw new Error("Admin session is missing");
  }

  try {
    const { data } = await refreshClient.post<AdminRefreshResponse>(
      REFRESH_PATH,
      { refreshToken: session.refreshToken },
      { timeout: 10000 },
    );
    if (
      typeof data?.accessToken !== "string" || !data.accessToken ||
      !Number.isFinite(data.expiresInSeconds) || data.expiresInSeconds <= 0 ||
      typeof data.refreshToken !== "string" || !data.refreshToken ||
      !Number.isFinite(data.refreshExpiresInSeconds) || data.refreshExpiresInSeconds <= 0
    ) {
      throw new Error("Invalid refresh response");
    }

    const now = Date.now();
    saveAdminSession({
      ...session,
      accessToken: data.accessToken,
      expiresAt: now + data.expiresInSeconds * 1000,
      refreshToken: data.refreshToken,
      refreshExpiresAt: now + data.refreshExpiresInSeconds * 1000,
    });
    return data.accessToken;
  } catch (error) {
    // 네트워크 문제로 실패한 경우에는 세션을 지우지 않고, 서버가 거절한 경우에만 로그인 화면으로 보낸다.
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

adminApi.interceptors.request.use((config) => {
  if (isAuthRequest(config.url)) return config;
  const accessToken = getAdminAccessToken();
  if (accessToken) config.headers.set("Authorization", `Bearer ${accessToken}`);
  return config;
});

adminApi.interceptors.response.use(undefined, async (error: unknown) => {
  if (!axios.isAxiosError(error) || error.response?.status !== 401 || !error.config) throw error;

  const config: RetriableRequestConfig = error.config;
  if (config.retried || isAuthRequest(config.url)) throw error;
  config.retried = true;

  // 다른 요청이 이미 토큰을 새로 받았다면 다시 재발급하지 않고 그 토큰으로 재시도한다.
  const sentToken = String(config.headers.get("Authorization") ?? "");
  const currentToken = getAdminAccessToken();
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
  return adminApi(config);
});
