export const MAIN_IMAGE_TYPES = ["image/png", "image/jpeg", "image/gif", "image/webp"];
export const MAIN_IMAGE_ACCEPT = MAIN_IMAGE_TYPES.join(",");
export const MAIN_IMAGE_MAX_BYTES = 5 * 1024 * 1024;

export interface MainImageError {
  title: string;
  hint: string;
}

export const NOT_SUPPORTED_ERROR: MainImageError = {
  title: "PNG, JPG, GIF, WEBP 파일이 아니라서 올리지 못했어요",
  hint: "기존 이미지를 유지했어요",
};

export const TOO_LARGE_ERROR: MainImageError = {
  title: "이미지 용량이 너무 커요",
  hint: "더 작은 이미지를 올려 주세요",
};

export const UPLOAD_FAILED_ERROR: MainImageError = {
  title: "이미지를 바꾸지 못했어요",
  hint: "기존 이미지를 유지했어요. 잠시 후 다시 시도해 주세요",
};

// 서버가 내려주는 이미지 주소는 경로만 있어서, 서버 주소가 따로 있으면 앞에 붙인다.
export const toMainImageSrc = (imageUrl: string) =>
  `${import.meta.env.VITE_API_URL ?? ""}${imageUrl}`;
