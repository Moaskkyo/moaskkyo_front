import { api } from "@/shared/api";
import type { SupervisorsResponse } from "../model/types";

const getSupervisors = async () => {
  const response = await api.get<SupervisorsResponse>("/api/supervisors");

  return response.data;
};

export default getSupervisors;
