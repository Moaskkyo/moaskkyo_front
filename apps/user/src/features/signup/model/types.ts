import type { AuthResponse } from "@/shared/lib/auth";

export interface VerifyInviteCodeRequest {
  inviteCode: string;
}

export interface VerifyInviteCodeResponse {
  schoolName: string;
}

export interface SignUpRequest {
  inviteCode: string;
  name: string;
  grade: number;
  classNumber: number;
  studentNumber: number;
  phoneNumber: string;
  password: string;
  birthday: string;
}

export type SignUpResponse = AuthResponse;

export interface ApiErrorBody {
  code?: string;
  message?: string;
  errors?: { field: string; message: string }[];
}
