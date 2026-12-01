export interface LoginRequest {
  phoneNumber: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  tokenType: string;
  expiresInSeconds: number;
  refreshToken: string;
  refreshExpiresInSeconds: number;
  userId: number;
  name: string;
  schoolName: string;
  atptCode: string;
  schoolCode: string;
  grade: number;
  classNumber: number;
  studentNumber: number;
}
