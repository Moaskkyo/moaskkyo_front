import { Navigate, useNavigate } from "react-router-dom";
import { useSchoolStore } from "@/entities/school";
import { SchoolSelectForm } from "@/features/select-school";
import AuthLayout from "@/widgets/AuthLayout";

/** 처음 들어오면 학교와 학반을 고른다. 이미 골랐다면 홈으로 보낸다. */
export default function SetupPage() {
  const navigate = useNavigate();
  const school = useSchoolStore((state) => state.school);

  if (school) return <Navigate to="/home" replace />;

  return (
    <AuthLayout
      title="모앗꾜"
      description="학교와 학반을 고르면 급식, 시간표, 학사일정을 바로 볼 수 있어요"
    >
      <SchoolSelectForm
        submitText="시작하기"
        onSaved={() => navigate("/home", { replace: true })}
      />
    </AuthLayout>
  );
}
