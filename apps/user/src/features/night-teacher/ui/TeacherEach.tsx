import styled from "@emotion/styled";
import { colors } from "@/shared/styles/colors";

interface TeacherEachProps {
  floor: number;
  teacherName: string | null;
  status?: string;
}

export default function TeacherEach({
  floor,
  teacherName,
  status,
}: TeacherEachProps) {
  const text =
    status ??
    (teacherName ? `${teacherName} 선생님` : "감독 교사 정보가 없습니다");

  return (
    <Wrapper>
      <Floor>{floor}층</Floor>

      <Teacher>
        <Text>야자 감독</Text>
        <TeacherName>{text}</TeacherName>
      </Teacher>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  max-width: 362px;
  min-height: 142px;
  padding: 20px;
  border: 1px solid ${colors.border};
  border-radius: 16px;
`;

const Floor = styled.div`
  font-size: 20px;
  font-weight: bold;
`;

const Teacher = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px 12px;
  border-radius: 12px;
  background-color: ${colors.surfaceMuted};
`;

const Text = styled.div`
  color: #475569;
  font-size: 14px;
`;

const TeacherName = styled.div`
  font-size: 16px;
  font-weight: bold;
`;
