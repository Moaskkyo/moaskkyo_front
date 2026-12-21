/** 꼭짓점이 points개인 별 모양 path */
export const starPath = (
  cx: number,
  cy: number,
  outer: number,
  inner: number,
  points = 5,
) => {
  const step = Math.PI / points;
  const coords = Array.from({ length: points * 2 }, (_, index) => {
    const radius = index % 2 === 0 ? outer : inner;
    const angle = -Math.PI / 2 + index * step;
    return `${(cx + radius * Math.cos(angle)).toFixed(2)} ${(cy + radius * Math.sin(angle)).toFixed(2)}`;
  });
  return `M${coords.join(" L")}Z`;
};

/** 같은 그림이 매번 같은 모양으로 나오도록 쓰는 고정 난수 (0~1) */
export const seeded = (seed: number) => {
  const value = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return value - Math.floor(value);
};

/** 끝이 뾰족한 잎사귀 하나. 원점 기준이라 translate·rotate해서 쓴다. */
export const LEAF_PATH = "M-8 0 Q-2 -3.6 8 0 Q-2 3.6 -8 0Z";

export const PINE_COLORS = ["#1F5E36", "#2E7D4A", "#174A2A", "#3C8F57", "#24683D"] as const;
