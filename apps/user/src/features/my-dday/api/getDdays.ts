import { api } from "@/shared/api";
import type { DdaysResponse } from "../model/types";

const getDdays = async () => {
  const response = await api.get<DdaysResponse>("/api/ddays");

  return response.data;
};

export default getDdays;
