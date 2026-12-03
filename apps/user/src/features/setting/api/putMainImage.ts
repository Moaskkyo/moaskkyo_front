import { api } from "@/shared/api";
import type { MainImageResponse } from "../model/types";

const putMainImage = async (image: File) => {
  const body = new FormData();
  body.append("image", image);

  const response = await api.put<MainImageResponse>("/api/setting/image", body);

  return response.data;
};

export default putMainImage;
