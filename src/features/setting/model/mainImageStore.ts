import { create } from "zustand";

const STORAGE_KEY = "moaskkyo-main-image";
const POSITION_STORAGE_KEY = "moaskkyo-main-image-position";

/** 이미지에서 보여 줄 위치(x·y 퍼센트, 0~100)와 확대 배율 */
export interface ImagePosition {
  x: number;
  y: number;
  zoom: number;
}

export const MIN_ZOOM = 1;
export const MAX_ZOOM = 3;

export const CENTER_POSITION: ImagePosition = { x: 50, y: 50, zoom: MIN_ZOOM };

export const clampPercent = (value: number) => Math.min(100, Math.max(0, value));

export const clampZoom = (value: number) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, value));

/**
 * 위치·배율을 img 스타일로 바꾼다. 확대 기준점을 보여 줄 위치에 두어서
 * 크기를 바꿔도 고른 부분이 화면에서 벗어나지 않는다.
 */
export const toImageStyle = ({ x, y, zoom }: ImagePosition) => ({
  objectPosition: `${x}% ${y}%`,
  transform: `scale(${zoom})`,
  transformOrigin: `${x}% ${y}%`,
});

const hasStoredPoint = (value: unknown): value is Pick<ImagePosition, "x" | "y"> =>
  typeof value === "object" &&
  value !== null &&
  "x" in value &&
  "y" in value &&
  typeof value.x === "number" &&
  typeof value.y === "number";

const readStoredPosition = (): ImagePosition => {
  try {
    const stored = localStorage.getItem(POSITION_STORAGE_KEY);
    if (!stored) return CENTER_POSITION;
    const parsed: unknown = JSON.parse(stored);
    if (!hasStoredPoint(parsed)) return CENTER_POSITION;
    // 배율을 넣기 전에 저장한 값에는 zoom이 없다.
    const zoom = "zoom" in parsed && typeof parsed.zoom === "number" ? parsed.zoom : MIN_ZOOM;
    return { x: clampPercent(parsed.x), y: clampPercent(parsed.y), zoom: clampZoom(zoom) };
  } catch (error) {
    console.error("메인 이미지 위치를 불러오지 못했어요.", error);
    return CENTER_POSITION;
  }
};

const writePosition = (position: ImagePosition) => {
  localStorage.setItem(POSITION_STORAGE_KEY, JSON.stringify(position));
};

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
  /** 저장 공간이 모자라면 예외를 던지고 기존 이미지를 유지한다. 새 이미지는 가운데부터 보여 준다. */
  setImage: (image: string) => void;
  position: ImagePosition;
  setPosition: (position: ImagePosition) => void;
}

export const useMainImageStore = create<MainImageState>()((set) => ({
  image: readStoredImage(),
  setImage: (image) => {
    localStorage.setItem(STORAGE_KEY, image);
    writePosition(CENTER_POSITION);
    set({ image, position: CENTER_POSITION });
  },
  position: readStoredPosition(),
  setPosition: (position) => {
    writePosition(position);
    set({ position });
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
