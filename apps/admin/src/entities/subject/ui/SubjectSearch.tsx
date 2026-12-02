import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import styled from "@emotion/styled";
import { adminApi } from "../../../shared/api/instance";
import { TextInput } from "../../../shared/FormControls";
import { colors } from "../../../shared/styles/colors";

export interface Subject {
  subjectId: number;
  name: string;
}

interface Props {
  id: string;
  value: Subject | null;
  onChange: (subject: Subject | null) => void;
}

export function SubjectSearch({ id, value, onChange }: Props) {
  const [query, setQuery] = useState("");
  const keyword = query.trim().toLocaleLowerCase();
  const subjects = useQuery({
    queryKey: ["admin", "subjects"],
    staleTime: 5 * 60 * 1000,
    retry: false,
    gcTime: 0,
    queryFn: async ({ signal }) => {
      const { data } = await adminApi.get<{ items: Subject[] }>("/api/admin/subjects", { signal });
      return data.items;
    },
  });
  const matches = subjects.data?.filter((subject) => subject.name.toLocaleLowerCase().includes(keyword)) ?? [];
  const errorMessage = isAxiosError<{ message?: string }>(subjects.error)
    ? subjects.error.response?.data?.message : undefined;
  const [focused, setFocused] = useState(false);
  let validationMessage = "";
  if (keyword) {
    if (subjects.data === undefined) {
      validationMessage = subjects.isError || subjects.isPaused
        ? "과목을 확인할 수 없습니다. 다시 조회하거나 검색어를 지워 주세요."
        : "과목 목록을 불러오는 중입니다. 조회가 끝난 뒤 선택해 주세요.";
    } else {
      validationMessage = matches.length
        ? "검색 결과에서 과목을 선택해 주세요."
        : `‘${query.trim()}’ 검색 결과가 없습니다. 다른 과목을 검색하거나 검색어를 지워 주세요.`;
    }
  }

  if (value) return <Selection>
    <TextInput id={id} value={value.name} readOnly />
    <Action type="button" aria-label={`${value.name} 과목 선택 해제`} onClick={() => onChange(null)}>해제</Action>
  </Selection>;

  return <Search onFocus={() => setFocused(true)} onBlur={(event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
  }}>
    <TextInput id={id} type="search" autoComplete="off" placeholder="과목명 검색" value={query}
      ref={(input) => { input?.setCustomValidity(validationMessage); }}
      onChange={(event) => setQuery(event.target.value)}
      onKeyDown={(event) => { if (event.key === "Enter" && keyword) event.preventDefault(); }} />
    {keyword && focused && <Panel>{subjects.isPaused && !subjects.data ? <Hint role="status">네트워크 연결을 확인해 주세요.</Hint>
      : subjects.isPending ? <Hint role="status">과목을 불러오는 중입니다.</Hint>
      : subjects.isError && !subjects.data ? <Hint role="alert">{errorMessage || "과목을 불러오지 못했습니다."} <Action type="button" onClick={() => void subjects.refetch()}>다시 시도</Action></Hint>
      : matches.length ? <Results aria-label="과목 검색 결과">{matches.map((subject) => <li key={subject.subjectId}>
        <Action type="button" onClick={() => { setQuery(""); onChange(subject); }}>{subject.name}</Action>
      </li>)}</Results> : <Hint role="status">검색 결과가 없습니다.</Hint>}</Panel>}
  </Search>;
}

const Selection = styled.div`display: flex; gap: 8px; align-items: center;`;
const Search = styled.div`position: relative; min-width: 0;`;
const Panel = styled.div`
  position: absolute; top: calc(100% + 4px); left: 0; right: 0; z-index: 5;
  background: white; border: 1px solid ${colors.border}; border-radius: 6px;
`;
const Action = styled.button`
  border: 0; border-radius: 4px; background: white; color: ${colors.primary};
  font: inherit; padding: 8px; white-space: nowrap; cursor: pointer;
  &:hover, &:focus-visible { background: ${colors.primarySoft}; }
`;
const Results = styled.ul`
  list-style: none; margin: 0; padding: 4px; max-height: 160px; overflow-y: auto;
  button { width: 100%; text-align: left; }
`;
const Hint = styled.p`margin: 0; padding: 8px; font-size: 13px; color: ${colors.textMuted};`;
