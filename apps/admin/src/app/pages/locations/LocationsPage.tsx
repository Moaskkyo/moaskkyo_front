import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deletePlace, getPlaces, type Place } from "../../../entities/place";
import styled from "@emotion/styled";
import { LocationFormModal } from "../../../features/add-location";
import Card from "../../../shared/Card";
import { DeleteButton, EditButton, FormButton } from "../../../shared/FormControls";
import PageHeading from "../../../shared/PageHeading";
import { colors } from "../../../shared/styles/colors";

import { useStatusToast } from "../../../shared/useStatusToast";

export default function LocationsPage() {
  const [editing, setEditing] = useState<Place | "new" | null>(null);
  const { toast, setStatusMessage } = useStatusToast();
  const client = useQueryClient();
  const queryKey = ["admin", "places"] as const;
  const places = useQuery({ queryKey, queryFn: ({ signal }) => getPlaces(signal), retry: false });
  const refresh = () => client.invalidateQueries({ queryKey });
  const remove = useMutation({
    mutationFn: (place: Place) => deletePlace(place.placeId),
    onSuccess: (_, place) => {
      setStatusMessage(`${place.name} 장소를 삭제했습니다.`);
      return refresh();
    },
  });

  return (
    <>
      <Panel>
        <PageHeading title="장소 관리" description="교무실 위치를 추가할 수 있어요." />
        <AddButton type="button" aria-haspopup="dialog" onClick={() => { setStatusMessage(""); setEditing("new"); }}>
          <span aria-hidden="true">＋</span> 장소 추가
        </AddButton>
      </Panel>
      <ListPanel aria-label="장소 목록" aria-busy={places.isLoading}>
        {places.isPending && places.isPaused && <p role="status">네트워크 연결을 기다리고 있어요.</p>}
        {places.isError && <p role="alert">장소를 불러오지 못했어요. <button onClick={() => void places.refetch()}>다시 시도</button></p>}
        {places.isSuccess && places.data.length === 0 && <p role="status">등록된 장소가 없어요.</p>}
        {places.data?.map((place) => (
          <Row key={place.placeId}>
            <strong>{place.name}</strong><span>{place.floor}층</span>
            <Actions>
              <EditButton aria-haspopup="dialog" disabled={remove.isPending} variant="plain" aria-label={`${place.name} 수정`} onClick={() => { setStatusMessage(""); setEditing(place); }}>수정</EditButton>
            <DeleteButton variant="plain" disabled={remove.isPending} aria-label={`${place.name} 삭제`}
              onClick={() => { if (window.confirm(`${place.name} 장소를 삭제할까요?`)) { setStatusMessage(""); remove.mutate(place); } }}>삭제</DeleteButton>
            </Actions>
          </Row>
        ))}
        {remove.isError && <p role="alert">장소를 삭제하지 못했어요. 다시 시도해 주세요.</p>}
      </ListPanel>
      {toast}
      {editing && <LocationFormModal place={editing === "new" ? undefined : editing}
        onClose={() => setEditing(null)} onSaved={(name) => {
          setStatusMessage(`${name} 장소를 ${editing === "new" ? "등록" : "수정"}했습니다.`);
          setEditing(null);
          void refresh();
        }} />}
    </>
  );
}

const Panel = styled(Card)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  padding: 24px;
  border-radius: 12px;

  @media (max-width: 700px) { padding: 20px 16px; }
`;

const ListPanel = styled(Card)`
  margin-top: 24px;
  padding: 16px 24px;
  font-size: 14px;
  line-height: 1.5;
  &:empty { display: none; }
  > p { padding: 24px 0; text-align: center; color: ${colors.textMuted}; }
`;

const Actions = styled.div`display: flex; align-items: center;`;

const Row = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  strong { flex: 1; min-width: 0; overflow-wrap: anywhere; }
`;

const AddButton = styled(FormButton)`
  height: 48px;
  padding: 0 18px;
  span { margin-right: 4px; }
`;
