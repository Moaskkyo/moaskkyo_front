/** 네 꼭짓점 반짝이 */
export const sparklePath = (cx: number, cy: number, size: number) =>
  `M${cx} ${cy - size} Q${cx + size * 0.18} ${cy - size * 0.18} ${cx + size} ${cy} Q${cx + size * 0.18} ${cy + size * 0.18} ${cx} ${cy + size} Q${cx - size * 0.18} ${cy + size * 0.18} ${cx - size} ${cy} Q${cx - size * 0.18} ${cy - size * 0.18} ${cx} ${cy - size}Z`;

/** 별 꼭짓점 10개 (바깥·안쪽 번갈아) */
export const starPoints = (cx: number, cy: number, outer: number, inner: number) =>
  Array.from({ length: 10 }, (_, index) => {
    const radius = index % 2 === 0 ? outer : inner;
    const angle = -Math.PI / 2 + (index * Math.PI) / 5;
    return [cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius] as const;
  });
