export interface AuthResponse {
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

// 로그인·가입할 때마다 이전 계정의 값이 남지 않도록 덮어쓴다.
export const saveAuthSession = (response: AuthResponse) => {
  localStorage.setItem("accessToken", response.accessToken);
  localStorage.setItem("refreshToken", response.refreshToken);
  localStorage.setItem("atptCode", response.atptCode);
  localStorage.setItem("schoolCode", response.schoolCode);
  localStorage.setItem("grade", String(response.grade));
  localStorage.setItem("schoolName", response.schoolName);
  localStorage.setItem("classNumber", String(response.classNumber));
  localStorage.setItem("studentNumber", String(response.studentNumber));
};

export const readUserProfile = () => {
  const grade = localStorage.getItem("grade");
  const classNumber = localStorage.getItem("classNumber");
  const studentNumber = localStorage.getItem("studentNumber");

  return {
    schoolName: localStorage.getItem("schoolName") ?? "",
    classLabel:
      grade && classNumber && studentNumber
        ? `${grade}학년 ${classNumber}반 ${studentNumber}번`
        : "",
  };
};
