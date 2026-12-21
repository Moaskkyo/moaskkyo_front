export const MAIN_IMAGE_TYPES = ["image/png", "image/jpeg", "image/gif", "image/webp"];
export const MAIN_IMAGE_ACCEPT = MAIN_IMAGE_TYPES.join(",");
// 이미지는 브라우저 localStorage(보통 5MB)에 data URL로 저장해서, 늘어나는 크기를 생각해 2MB로 제한한다.
export const MAIN_IMAGE_MAX_BYTES = 2 * 1024 * 1024;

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
  hint: "기존 이미지를 유지했어요. 다시 시도해 주세요",
};
