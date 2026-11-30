import axios from "axios";

interface AdminLoginRequest {
  phoneNumber: string;
  password: string;
}

interface AdminLoginResponse {
  accessToken: string;
  tokenType: string;
  expiresInSeconds: number;
  refreshToken: string;
  refreshExpiresInSeconds: number;
  adminId: number;
  name: string;
  schoolName: string;
  atptCode: string;
  schoolCode: string;
}

interface AdminLoginErrorResponse {
  message?: string;
  errors?: { field: string; message: string }[];
}

export async function loginAdmin(credentials: AdminLoginRequest) {
  const { data } = await axios.post<AdminLoginResponse>("/api/admin/login", credentials, {
    baseURL: import.meta.env.DEV ? undefined : import.meta.env.VITE_API_URL,
    timeout: 10000,
  });

  if (
    typeof data?.accessToken !== "string" || !data.accessToken ||
    !Number.isFinite(data.expiresInSeconds) || data.expiresInSeconds <= 0 ||
    typeof data.name !== "string" || typeof data.schoolName !== "string"
  ) {
    throw new Error("Invalid login response");
  }

  return data;
}

export function getAdminLoginErrorMessage(error: unknown) {
  if (axios.isAxiosError<AdminLoginErrorResponse>(error)) {
    const response = error.response;
    if (response?.status === 400 || response?.status === 401) {
      return response.data?.errors?.[0]?.message || response.data?.message ||
        "전화번호와 비밀번호를 확인해 주세요.";
    }
  }
  return "로그인할 수 없어요. 잠시 후 다시 시도해 주세요.";
}
