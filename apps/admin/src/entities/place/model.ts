import { adminApi } from "../../shared/api/instance";

export interface PlaceInput {
  name: string;
  floor: number;
}

export interface Place extends PlaceInput {
  placeId: number;
}

const path = "/api/admin/places";
export const placeQueryKey = ["admin", "places"] as const;

export const placeLabel = (place: PlaceInput) => `${place.floor}층 · ${place.name}`;

export async function getPlaces(signal: AbortSignal) {
  const { data } = await adminApi.get<Place[]>(path, { signal, timeout: 10000 });
  return data;
}

export function savePlace(input: PlaceInput, placeId?: number) {
  return placeId === undefined
    ? adminApi.post<Place>(path, input)
    : adminApi.patch<Place>(`${path}/${placeId}`, input);
}

export function deletePlace(placeId: number) {
  return adminApi.delete(`${path}/${placeId}`);
}
