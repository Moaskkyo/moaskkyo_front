import styled from "@emotion/styled";
import { useQueryClient } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import {
  getMaxGrade,
  SCHOOL_SEARCH_MIN_LENGTH,
  useSchoolSearch,
  useSchoolStore,
  type SchoolProfile,
  type SchoolSearchItem,
} from "@/entities/school";
import Input from "@/shared/Input";
import { colors } from "@/shared/styles/colors";

const MAX_CLASS_NUMBER = 30;

interface SchoolSelectFormProps {
  /** 학교를 바꿀 때 지금 학교·학반을 처음 값으로 채운다. */
  initialSchool?: SchoolProfile | null;
  submitText: string;
  onSaved?: () => void;
  onCancel?: () => void;
}

const toSearchItem = (school: SchoolProfile): SchoolSearchItem => ({
  atptCode: school.atptCode,
  schoolCode: school.schoolCode,
  schoolName: school.schoolName,
  schoolKind: school.schoolKind,
  address: "",
});

export default function SchoolSelectForm({
  initialSchool = null,
  submitText,
  onSaved,
  onCancel,
}: SchoolSelectFormProps) {
  const queryClient = useQueryClient();
  const setSchool = useSchoolStore((state) => state.setSchool);
  const [keyword, setKeyword] = useState("");
  const [searchedKeyword, setSearchedKeyword] = useState("");
  const [selected, setSelected] = useState<SchoolSearchItem | null>(
    initialSchool ? toSearchItem(initialSchool) : null,
  );
  const [grade, setGrade] = useState(initialSchool ? String(initialSchool.grade) : "");
  const [classNumber, setClassNumber] = useState(
    initialSchool ? String(initialSchool.classNumber) : "",
  );
  const { data: results, isFetching, isError } = useSchoolSearch(searchedKeyword);

  const trimmedKeyword = keyword.trim();
  const maxGrade = selected ? getMaxGrade(selected.schoolKind) : 3;
  const gradeValue = Number(grade);
  const classValue = Number(classNumber);
  const isValid =
    selected !== null &&
    Number.isInteger(gradeValue) &&
    gradeValue >= 1 &&
    gradeValue <= maxGrade &&
    Number.isInteger(classValue) &&
    classValue >= 1 &&
    classValue <= MAX_CLASS_NUMBER;

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (trimmedKeyword.length < SCHOOL_SEARCH_MIN_LENGTH) return;
    setSearchedKeyword(trimmedKeyword);
  };

  const handleSelect = (school: SchoolSearchItem) => {
    setSelected(school);
    // 학교 종류가 바뀌면 고를 수 있는 학년도 달라진다.
    if (Number(grade) > getMaxGrade(school.schoolKind)) setGrade("");
  };

  const handleSave = () => {
    if (!selected || !isValid) return;
    setSchool({
      atptCode: selected.atptCode,
      schoolCode: selected.schoolCode,
      schoolName: selected.schoolName,
      schoolKind: selected.schoolKind,
      grade: gradeValue,
      classNumber: classValue,
    });
    // 이전 학교의 급식·학사일정·시간표가 보이지 않도록 받아 둔 데이터를 비운다.
    queryClient.removeQueries();
    onSaved?.();
  };

  const renderResults = () => {
    if (!searchedKeyword) return null;
    if (isFetching) return <Status role="status">검색 중입니다...</Status>;
    if (isError) return <Status role="alert">학교를 검색하지 못했어요. 잠시 후 다시 시도해 주세요.</Status>;
    if (!results || results.length === 0) return <Status>검색 결과가 없어요.</Status>;
    return (
      <ResultList>
        {results.map((school) => (
          <li key={`${school.atptCode}-${school.schoolCode}`}>
            <ResultButton
              type="button"
              $selected={selected?.schoolCode === school.schoolCode}
              aria-pressed={selected?.schoolCode === school.schoolCode}
              onClick={() => handleSelect(school)}
            >
              <ResultName>{school.schoolName}</ResultName>
              <ResultAddress>{school.address || school.schoolKind}</ResultAddress>
            </ResultButton>
          </li>
        ))}
      </ResultList>
    );
  };

  return (
    <Wrapper>
      <SearchForm onSubmit={handleSearch}>
        <Input
          label="학교 검색"
          value={keyword}
          placeholder="학교 이름을 입력하세요 (2자 이상)"
          onChange={(event) => setKeyword(event.target.value)}
        />
        <SearchButton
          type="submit"
          disabled={trimmedKeyword.length < SCHOOL_SEARCH_MIN_LENGTH}
        >
          검색
        </SearchButton>
      </SearchForm>
      {renderResults()}

      {selected && (
        <Selected>
          <SelectedLabel>선택한 학교</SelectedLabel>
          <SelectedName>{selected.schoolName}</SelectedName>
        </Selected>
      )}

      <ClassRow>
        <Input
          label="학년"
          type="number"
          inputMode="numeric"
          min={1}
          max={maxGrade}
          value={grade}
          placeholder={`1~${maxGrade}`}
          onChange={(event) => setGrade(event.target.value)}
        />
        <Input
          label="반"
          type="number"
          inputMode="numeric"
          min={1}
          max={MAX_CLASS_NUMBER}
          value={classNumber}
          placeholder="예: 3"
          onChange={(event) => setClassNumber(event.target.value)}
        />
      </ClassRow>

      <Actions>
        {onCancel && (
          <CancelButton type="button" onClick={onCancel}>
            취소
          </CancelButton>
        )}
        <SaveButton type="button" disabled={!isValid} onClick={handleSave}>
          {submitText}
        </SaveButton>
      </Actions>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const SearchForm = styled.form`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: end;
  gap: 8px;
`;

const BaseButton = styled.button`
  height: 52px;
  padding: 0 20px;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;

  &:disabled {
    cursor: not-allowed;
  }
`;

const SearchButton = styled(BaseButton)`
  border: 1px solid ${colors.primary};
  background-color: ${colors.surface};
  color: ${colors.primaryStrong};

  &:hover:not(:disabled) {
    background-color: ${colors.primarySoft};
  }

  &:disabled {
    border-color: ${colors.border};
    color: ${colors.textDisabled};
  }
`;

const Status = styled.p`
  margin: 0;
  color: ${colors.textMuted};
  font-size: 14px;
`;

const ResultList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 240px;
  margin: 0;
  padding: 0;
  overflow-y: auto;
  list-style: none;
`;

const ResultButton = styled.button<{ $selected: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 2px;
  width: 100%;
  padding: 10px 14px;
  border: 1px solid ${({ $selected }) => ($selected ? colors.primary : colors.border)};
  border-radius: 10px;
  background-color: ${({ $selected }) => ($selected ? colors.primarySoft : colors.surface)};
  font-family: inherit;
  text-align: left;
  cursor: pointer;

  &:hover {
    border-color: ${colors.primary};
  }
`;

const ResultName = styled.span`
  color: ${colors.text};
  font-size: 15px;
  font-weight: 600;
`;

const ResultAddress = styled.span`
  color: ${colors.textMuted};
  font-size: 13px;
`;

const Selected = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 12px 14px;
  border-radius: 12px;
  background-color: ${colors.surfaceMuted};
`;

const SelectedLabel = styled.span`
  color: ${colors.textMuted};
  font-size: 13px;
`;

const SelectedName = styled.span`
  color: ${colors.text};
  font-size: 15px;
  font-weight: 700;
`;

const ClassRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
`;

const Actions = styled.div`
  display: flex;
  gap: 12px;
`;

const CancelButton = styled(BaseButton)`
  flex: 1;
  border: 1px solid ${colors.border};
  background-color: ${colors.surface};
  color: ${colors.textSecondary};

  &:hover {
    background-color: ${colors.surfaceMuted};
  }
`;

const SaveButton = styled(BaseButton)`
  flex: 1;
  border: none;
  background-color: ${colors.primary};
  color: ${colors.surface};

  &:hover:not(:disabled) {
    background-color: ${colors.primaryStrong};
  }

  &:disabled {
    background-color: ${colors.border};
    color: ${colors.textDisabled};
  }
`;
