import { useState } from "react";
import styled from "@emotion/styled";
import { LocationFormModal } from "../../../features/add-location";
import Card from "../../../shared/Card";
import { FormButton } from "../../../shared/FormControls";
import PageHeading from "../../../shared/PageHeading";

export default function LocationsPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <Panel>
        <PageHeading title="장소 관리" description="교무실 위치를 추가할 수 있어요." />
        <AddButton type="button" aria-haspopup="dialog" onClick={() => setModalOpen(true)}>
          <span aria-hidden="true">＋</span> 장소 추가
        </AddButton>
      </Panel>
      {modalOpen && <LocationFormModal onClose={() => setModalOpen(false)} />}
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

const AddButton = styled(FormButton)`
  height: 48px;
  padding: 0 18px;
  span { margin-right: 4px; }
`;
