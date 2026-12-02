import type { AuthResponse } from "@/shared/lib/auth";

export interface LoginRequest {
  phoneNumber: string;
  password: string;
}

export type LoginResponse = AuthResponse;
