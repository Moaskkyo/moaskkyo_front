import { api } from "@/shared/api";
import type { MainImageResponse } from "../model/types";

const getMainImage = async () => {
  const response = await api.get<MainImageResponse>("/api/setting/image");

  return response.data;
};

export default getMainImage;
