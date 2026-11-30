import { api } from "@/shared/api";
import type { TeacherLocationsResponse } from "../model/types";

const getTeacherLocations = async () => {
  const response = await api.get<TeacherLocationsResponse>(
    "/api/teachers/locations",
  );

  return response.data;
};

export default getTeacherLocations;
