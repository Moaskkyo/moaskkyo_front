import { useId } from "react";

/** useId 값에는 url(#id)에 쓰기 곤란한 문자가 섞여 있어 영문·숫자만 남긴다. */
export const useSvgId = () => useId().replace(/[^a-zA-Z0-9_-]/g, "");
