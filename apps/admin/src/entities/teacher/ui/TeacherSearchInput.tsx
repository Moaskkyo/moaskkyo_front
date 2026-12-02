import { useId, useRef, useState } from "react";
import styled from "@emotion/styled";
import type { Teacher } from "../model/types";
import { TextInput } from "../../../shared/FormControls";
import { colors } from "../../../shared/styles/colors";

interface TeacherSearchProps<T extends Teacher> {
  id?: string;
  required?: boolean;
  tall?: boolean;
  placeholder?: string;
  maxLength?: number;
  onAddNamesake?: () => void;
  namesakeConfirmed?: boolean;
  hideEmpty?: boolean;
  value: string;
  teachers: T[];
  onChange: (value: string) => void;
  onSelect: (teacher: T) => void;
}

export default function TeacherSearchInput<T extends Teacher>({ value, teachers, onChange, onSelect, id: inputId, required, tall, placeholder = "선생님 이름 검색", maxLength, onAddNamesake, namesakeConfirmed = false, hideEmpty = false }: TeacherSearchProps<T>) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const showResults = open && !!value.trim() && (!hideEmpty || teachers.length > 0);
  function choose(teacher: T) { input.current?.focus(); setOpen(false); onSelect(teacher); }

  return <Root onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
    <SearchInput id={inputId} required={required} $tall={tall} autoComplete="off" maxLength={maxLength} ref={input} role="combobox" aria-label="선생님 이름 검색" aria-autocomplete="list" aria-expanded={showResults}
      aria-controls={`${id}-results`} aria-activedescendant={showResults && teachers[active] ? `${id}-${teachers[active].id}` : undefined}
      placeholder={placeholder} value={value} onFocus={() => setOpen(true)}
      onChange={(event) => { onChange(event.target.value); setOpen(true); setActive(0); }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && showResults) { event.preventDefault(); event.stopPropagation(); setOpen(false); return; }
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault(); setOpen(true);
          setActive((index) => teachers.length ? (index + (event.key === "ArrowDown" ? 1 : -1) + teachers.length) % teachers.length : 0);
        } else if (event.key === "Enter" && showResults && teachers[active]) {
          event.preventDefault(); choose(teachers[active]);
        }
      }} />
    {showResults && <Results><Count role="status">검색 결과 {teachers.length}명</Count><div id={`${id}-results`} role="listbox" aria-label="선생님 검색 결과">
      {teachers.map((teacher, index) => <Result id={`${id}-${teacher.id}`} role="option" aria-selected={index === active} key={teacher.id}
        type="button" tabIndex={-1} $active={index === active} onMouseEnter={() => setActive(index)} onClick={() => choose(teacher)}>
        <span>{teacher.name} 선생님</span><Office>{[teacher.subject, teacher.office].filter(Boolean).join(" · ") || "—"}</Office>
      </Result>)}
    </div>{onAddNamesake && <>
      <Notice role="status">같은 이름의 선생님이 있습니다. 기존 정보인지 동명이인인지 확인해 주세요.</Notice>
      <NamesakeButton type="button" aria-pressed={namesakeConfirmed} onClick={() => { onAddNamesake(); input.current?.focus(); setOpen(false); }}>
        {namesakeConfirmed ? "동명이인으로 추가 선택됨" : "동명이인으로 추가"}
      </NamesakeButton>
    </>}</Results>}
  </Root>;
}

const Root = styled.div`position: relative; min-width: 0;`;
const SearchInput = styled(TextInput)<{ $tall?: boolean }>`height: ${({ $tall }) => $tall ? "56px" : "48px"};`;
const Results = styled.div`position: absolute; z-index: 4; top: calc(100% + 8px); width: 100%; background: white; border: 1px solid #D6E0F2; border-radius: 8px; padding: 8px 7px 14px; max-height: 320px; overflow-y: auto;`;
const Count = styled.p`font-size: 12px; color: #7F8DA7; padding: 8px 12px 16px;`;
const Result = styled.button<{ $active: boolean }>`
  width: 100%; min-height: 64px; display: flex; align-items: center; justify-content: space-between; gap: 16px;
  padding: 12px; border: 0; cursor: pointer; text-align: left; font: inherit; font-size: 14px;
  background: ${({ $active }) => $active ? colors.primarySoft : "white"};
  color: ${({ $active }) => $active ? colors.primary : colors.text};
  font-weight: ${({ $active }) => $active ? 700 : 400};
`;
const Office = styled.span`font-size: 13px; color: #7F8DA7; font-weight: 400; margin-right: 36px;`;

const Notice = styled.p`font-size: 12px; color: #64748B; padding: 12px; border-top: 1px solid ${colors.border};`;
const NamesakeButton = styled.button`width: 100%; min-height: 44px; border: 0; border-radius: 4px; background: ${colors.primarySoft}; color: ${colors.primary}; font: inherit; font-size: 14px; font-weight: 700; cursor: pointer;`;
