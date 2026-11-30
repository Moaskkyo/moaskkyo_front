import { api } from "@/shared/api";
import type { AddDdayRequest, Dday } from "../model/types";

const postDday = async (body: AddDdayRequest) => {
  const response = await api.post<Dday>("/api/ddays", body);

  return response.data;
};

export default postDday;
