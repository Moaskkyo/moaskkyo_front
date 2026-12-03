import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import {
  NOT_SUPPORTED_ERROR,
  TOO_LARGE_ERROR,
  UPLOAD_FAILED_ERROR,
  type MainImageError,
} from "../model/mainImage";
import putMainImage from "./putMainImage";
import { MAIN_IMAGE_QUERY_KEY } from "./useMainImage";

const TOO_LARGE_STATUS = 413;

export const getUpdateMainImageError = (error: unknown): MainImageError => {
  const status = isAxiosError(error) ? error.response?.status : undefined;

  if (status === 400) return NOT_SUPPORTED_ERROR;
  if (status === TOO_LARGE_STATUS) return TOO_LARGE_ERROR;
  return UPLOAD_FAILED_ERROR;
};

export const useUpdateMainImage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (image: File) => putMainImage(image),
    // 서버가 돌려준 새 이미지 주소로 바로 바꿔 보여준다.
    onSuccess: (mainImage) => {
      queryClient.setQueryData(MAIN_IMAGE_QUERY_KEY, mainImage);
    },
  });
};
