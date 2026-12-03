import { useQuery } from "@tanstack/react-query";
import getMainImage from "./getMainImage";

export const MAIN_IMAGE_QUERY_KEY = ["setting", "image"] as const;

export const useMainImage = () =>
  useQuery({
    queryKey: MAIN_IMAGE_QUERY_KEY,
    queryFn: getMainImage,
    retry: 1,
  });
