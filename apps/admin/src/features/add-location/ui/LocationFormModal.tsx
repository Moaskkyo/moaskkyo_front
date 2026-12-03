import { useEffect, useId, useRef, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { savePlace, type Place } from "../../../entities/place";
import styled from "@emotion/styled";
import { FormButton, TextInput } from "../../../shared/FormControls";
import { colors } from "../../../shared/styles/colors";

interface LocationFormModalProps {
  place?: Place;
  onSaved: (name: string) => void;
  onClose: () => void;
}

export default function LocationFormModal({ place, onSaved, onClose }: LocationFormModalProps) {
  const [name, setName] = useState(place?.name ?? "");
  const [floor, setFloor] = useState(place?.floor.toString() ?? "");
  const save = useMutation({
    mutationFn: () => savePlace({ name: name.trim(), floor: Number(floor) }, place?.placeId),
    onSuccess: ({ data }) => onSaved(data.name),
  });
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const nameId = useId();
  const floorId = useId();

  useEffect(() => {
    const modal = dialog.current;
    if (modal && !modal.open) modal.showModal();
  }, []);

  return (
    <Dialog ref={dialog} aria-labelledby={titleId} onClose={onClose}
      onCancel={(event) => { if (save.isPending) event.preventDefault(); }}>
      <h2 id={titleId}>{place ? "장소 수정" : "장소 추가"}</h2>
      <form onSubmit={(event) => {
        event.preventDefault();
        if (!save.isPending && name.trim()) save.mutate();
      }}>
      <Fields>
        <Field>
          <label htmlFor={nameId}>장소명</label>
          <TextInput id={nameId} required maxLength={255} value={name} disabled={save.isPending}
            onChange={(event) => setName(event.target.value)} placeholder="예: 제1교무실" />
        </Field>
        <Field>
          <label htmlFor={floorId}>층</label>
          <TextInput id={floorId} type="number" required min={1} max={9} step={1} value={floor}
            disabled={save.isPending} onChange={(event) => setFloor(event.target.value)} placeholder="예: 2" />
        </Field>
      </Fields>
      {save.isError && <p role="alert">장소를 저장하지 못했어요. 다시 시도해 주세요.</p>}
      <Actions>
        <FormButton type="button" variant="plain" disabled={save.isPending} onClick={onClose}>취소</FormButton>
        <FormButton type="submit" disabled={save.isPending || !name.trim() || !floor}>{place ? "수정" : "등록"}</FormButton>
      </Actions>
      </form>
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
