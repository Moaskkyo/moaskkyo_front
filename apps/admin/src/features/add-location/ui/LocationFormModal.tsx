import { useEffect, useId, useRef } from "react";
import styled from "@emotion/styled";
import { FormButton, TextInput } from "../../../shared/FormControls";
import { colors } from "../../../shared/styles/colors";

interface LocationFormModalProps {
  onClose: () => void;
}

export default function LocationFormModal({ onClose }: LocationFormModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const nameId = useId();
  const floorId = useId();

  useEffect(() => {
    const modal = dialog.current;
    if (modal && !modal.open) modal.showModal();
  }, []);

  return (
    <Dialog ref={dialog} aria-labelledby={titleId} onClose={onClose}>
      <h2 id={titleId}>장소 추가</h2>
      <Fields>
        <Field>
          <label htmlFor={nameId}>장소명</label>
          <TextInput id={nameId} type="text" placeholder="예: 제1교무실" />
        </Field>
        <Field>
          <label htmlFor={floorId}>층</label>
          <TextInput id={floorId} type="text" placeholder="예: 2층" />
        </Field>
      </Fields>
      <Actions>
        <FormButton type="button" variant="plain" onClick={() => dialog.current?.close()}>취소</FormButton>
        <FormButton type="button" disabled>추가</FormButton>
      </Actions>
    </Dialog>
  );
}

const Dialog = styled.dialog`
  width: 560px;
  max-width: calc(100vw - 32px);
  max-height: calc(100dvh - 32px);
  margin: auto;
  border: 0;
  border-radius: 16px;
  padding: 28px 32px 24px;
  background: ${colors.surface};
  color: ${colors.text};
  overflow: auto;

  &::backdrop { background: rgba(25, 36, 59, 0.4); }
  h2 { font-size: 24px; line-height: 34px; font-weight: 700; }

  @media (max-width: 480px) { padding: 24px 20px 20px; }
`;

const Fields = styled.div`
  display: grid;
  gap: 20px;
  margin-top: 28px;
`;

const Field = styled.div`
  display: grid;
  gap: 10px;
  min-width: 0;
  label { font-size: 14px; line-height: 18px; font-weight: 700; }
`;

const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 28px;
  padding-top: 20px;
  border-top: 1px solid ${colors.border};

  button { height: 44px; min-width: 96px; }
  button:last-of-type { min-width: 140px; }

  @media (max-width: 480px) {
    button, button:last-of-type { flex: 1; min-width: 0; }
  }
`;
