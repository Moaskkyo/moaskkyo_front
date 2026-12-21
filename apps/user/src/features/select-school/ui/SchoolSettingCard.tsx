import styled from "@emotion/styled";
import { useState } from "react";
import { useSchoolStore } from "@/entities/school";
import { Card, CardDescription, CardTitle } from "@/shared/SettingCard";
import { colors } from "@/shared/styles/colors";
import SchoolSelectForm from "./SchoolSelectForm";

interface SchoolSettingCardProps {
  onChanged?: () => void;
}

export default function SchoolSettingCard({ onChanged }: SchoolSettingCardProps) {
  const school = useSchoolStore((state) => state.school);
  const [isEditing, setIsEditing] = useState(false);

  return (
    <Card>
      <Header>
        <div>
          <CardTitle>학교</CardTitle>
          <CardDescription>
            {school
              ? `${school.schoolName} · ${school.grade}학년 ${school.classNumber}반`
              : "학교를 아직 고르지 않았어요"}
          </CardDescription>
        </div>
        {!isEditing && (
          <ChangeButton type="button" onClick={() => setIsEditing(true)}>
            학교 변경
          </ChangeButton>
        )}
      </Header>
      {isEditing && (
        <FormArea>
          <SchoolSelectForm
            initialSchool={school}
            submitText="저장"
            onCancel={() => setIsEditing(false)}
            onSaved={() => {
              setIsEditing(false);
              onChanged?.();
            }}
          />
        </FormArea>
      )}
    </Card>
  );
}

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
`;

const ChangeButton = styled.button`
  flex-shrink: 0;
  height: 40px;
  padding: 0 16px;
  border: 1px solid ${colors.primary};
  border-radius: 12px;
  background-color: ${colors.surface};
  color: ${colors.primaryStrong};
  font-size: 14px;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;

  &:hover {
    background-color: ${colors.primarySoft};
  }
`;

const FormArea = styled.div`
  margin-top: 16px;
`;
