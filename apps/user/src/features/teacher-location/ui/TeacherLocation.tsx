import styled from "@emotion/styled";
import { useState } from "react";
import { colors } from "@/shared/styles/colors";
import { useTeacherLocations } from "../api/useTeacherLocations";
import SearchBar from "./SearchBar";
import TeacherLocationItem from "./TeacherLocationItem";

export default function TeacherLocation() {
  const [keyword, setKeyword] = useState("");
  const { data, isLoading } = useTeacherLocations();

  const trimmed = keyword.trim();
  const results = data?.teachers?.filter((teacher) =>
    teacher.teacherName.includes(trimmed),
  );

  const renderBody = () => {
    if (!results) {
      return (
        <Empty>
          {isLoading
            ? "불러오는 중입니다..."
            : "선생님 위치를 불러오지 못했습니다"}
        </Empty>
      );
    }
    if (data?.teachers?.length === 0) {
      return <Empty>등록된 선생님이 없습니다</Empty>;
    }
    if (results.length === 0) return <Empty>검색 결과가 없습니다</Empty>;
    return (
      <List>
        {results.map((teacher) => (
          <TeacherLocationItem key={teacher.teacherId} teacher={teacher} />
        ))}
      </List>
    );
  };

  return (
    <Wrapper>
      <SearchBar value={keyword} onChange={setKeyword} />
      {renderBody()}
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  flex: 1;
  min-height: 0;
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
`;

const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-height: 0;
  margin: 0;
  padding: 0;
  overflow-y: auto;
  list-style: none;
`;

const Empty = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 120px;
  border: 1px solid ${colors.border};
  border-radius: 16px;
  background-color: ${colors.surface};
  color: ${colors.text};
  font-size: 16px;
  font-weight: bold;
`;
