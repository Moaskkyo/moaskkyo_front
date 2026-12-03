import styled from "@emotion/styled";
import { useQuery } from "@tanstack/react-query";
import { TextInput } from "../../../shared/FormControls";
import { colors } from "../../../shared/styles/colors";
import { getPlaces, placeLabel, placeQueryKey } from "../model";

interface Props {
  id: string;
  value: number | null;
  onChange: (placeId: number | null) => void;
}

// 교무실은 장소 관리에서 먼저 등록한 것 중에서 고른다.
export function PlaceSelect({ id, value, onChange }: Props) {
  const places = useQuery({ queryKey: placeQueryKey, queryFn: ({ signal }) => getPlaces(signal), retry: false });
  const options = [...(places.data ?? [])].sort((a, b) => a.floor - b.floor || a.name.localeCompare(b.name, "ko"));
  const hint = places.isPending ? "교무실 목록을 불러오는 중입니다."
    : places.isError ? "교무실 목록을 불러오지 못했습니다. 잠시 후 다시 열어 주세요."
    : options.length === 0 ? "등록된 교무실이 없습니다. 장소 관리에서 먼저 등록해 주세요." : "";

  return <>
    <Select id={id} value={value ?? ""} disabled={places.isPending}
      onChange={(event) => onChange(event.target.value ? Number(event.target.value) : null)}>
      <option value="">교무실 없음</option>
      {options.map((place) => <option key={place.placeId} value={place.placeId}>{placeLabel(place)}</option>)}
    </Select>
    {hint && <Hint role="status">{hint}</Hint>}
  </>;
}

const Select = TextInput.withComponent("select");
const Hint = styled.p`font-size: 12px; line-height: 1.5; color: ${colors.textMuted};`;
