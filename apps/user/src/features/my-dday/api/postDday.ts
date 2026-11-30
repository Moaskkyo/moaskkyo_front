import { api } from "@/shared/api";
import type { AddDdayRequest, AddDdayResponse } from "../model/types";

const postDday = async (body: AddDdayRequest) => {
  const response = await api.post<AddDdayResponse>("/api/ddays", body);

  return response.data;
};

export default postDday;
