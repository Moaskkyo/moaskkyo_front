import { useId, useImperativeHandle, useRef, type Ref } from "react";
import styled from "@emotion/styled";
import { subjects } from "./model/subjects";
import { colors } from "./styles/colors";

interface SubjectSelectProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  triggerRef?: Ref<HTMLButtonElement>;
  size?: "compact" | "default";
}

export default function SubjectSelect({ id, value, onChange, triggerRef, size = "compact" }: SubjectSelectProps) {
  const listId = useId();
  const list = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  useImperativeHandle(triggerRef, () => trigger.current!, []);

  return <Control>
    <Trigger id={id} ref={trigger} $size={size} type="button" popoverTarget={listId}
      aria-label={value ? `담당 과목: ${value}` : "담당 과목을 선택해 주세요"}>
      {value || "과목을 선택해 주세요"}<span aria-hidden="true" />
    </Trigger>
    <List ref={list} id={listId} popover="auto" aria-label="담당 과목 목록" role="group">
      {subjects.map((option) => <Option key={option} type="button" aria-pressed={value === option} onClick={() => {
        onChange(option);
        list.current?.hidePopover();
        trigger.current?.focus();
      }}>{option}</Option>)}
    </List>
  </Control>;
}

const Control = styled.div`
  width: 100%; position: relative; anchor-scope: --subject-select;
  &:has(:popover-open) > button { border-color: ${colors.primary}; span { transform: rotate(225deg); } }
`;
const Trigger = styled.button<{ $size: "compact" | "default" }>`
  anchor-name: --subject-select;
  width: 100%; min-height: ${({ $size }) => $size === "default" ? "56px" : "40px"};
  padding: ${({ $size }) => $size === "default" ? "0 15px" : "0 14px"};
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  border: 1px solid #d6e0f2; border-radius: ${({ $size }) => $size === "default" ? "8px" : "7px"}; background: ${colors.surface};
  color: ${colors.textMuted}; font-size: ${({ $size }) => $size === "default" ? "14px" : "13px"}; text-align: left; cursor: pointer;
  span { width: 6px; height: 6px; border: solid currentColor; border-width: 0 1px 1px 0; transform: rotate(45deg); }
`;
const List = styled.div`
  position: fixed; position-anchor: --subject-select;
  margin: 0; inset: auto; top: calc(anchor(bottom) + 6px); left: anchor(left); width: anchor-size(width);
  padding: 6px; border: 1px solid #d6e0f2; border-radius: 7px;
  background: ${colors.surface}; color: ${colors.text};
  max-height: min(280px, 40dvh); overflow-y: auto; position-try-fallbacks: flip-block;
`;
const Option = styled.button`
  width: 100%; min-height: 42px; padding: 8px 12px; border: 0; border-radius: 4px;
  background: transparent; text-align: left; font-size: 13px; cursor: pointer;
  &:hover, &:focus-visible, &[aria-pressed="true"] { background: ${colors.primarySoft}; color: ${colors.primary}; }
  &:focus-visible { outline-offset: -3px; }
`;
