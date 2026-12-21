import { create } from "zustand";

const STORAGE_KEY = "moaskkyo-main-image";

const readStoredImage = () => {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    console.error("메인 이미지를 불러오지 못했어요.", error);
    return null;
  }
};

interface MainImageState {
  /** 이 기기에 저장한 이미지(data URL). 없으면 기본 화면을 보여준다. */
  image: string | null;
  /** 저장 공간이 모자라면 예외를 던지고 기존 이미지를 유지한다. */
  setImage: (image: string) => void;
}

export const useMainImageStore = create<MainImageState>()((set) => ({
  image: readStoredImage(),
  setImage: (image) => {
    localStorage.setItem(STORAGE_KEY, image);
    set({ image });
  },
}));

export const readFileAsDataUrl = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") resolve(reader.result);
      else reject(new Error("이미지를 읽지 못했어요."));
    };
    reader.onerror = () => reject(reader.error ?? new Error("이미지를 읽지 못했어요."));
    reader.readAsDataURL(file);
  });

/** localStorage 용량(보통 5MB)을 넘겼는지 */
export const isQuotaExceededError = (error: unknown) =>
  error instanceof DOMException && error.name === "QuotaExceededError";
