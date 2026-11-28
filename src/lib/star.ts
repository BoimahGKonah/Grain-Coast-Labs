/**
 * SVG polygon points for a five-pointed star, point up, centered on (cx, cy).
 * Inner radius defaults to the classic pentagram ratio (≈ 0.382 × outer).
 */
export function starPoints(
  cx: number,
  cy: number,
  outer: number,
  inner = outer * 0.382,
) {
  return Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 === 0 ? outer : inner;
    const angle = ((-90 + i * 36) * Math.PI) / 180;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    return `${x.toFixed(2)},${y.toFixed(2)}`;
  }).join(" ");
}

/** Polar → cartesian, angle in degrees (0° = 3 o'clock, clockwise). */
export function polar(cx: number, cy: number, r: number, deg: number) {
  const a = (deg * Math.PI) / 180;
  return { x: +(cx + r * Math.cos(a)).toFixed(2), y: +(cy + r * Math.sin(a)).toFixed(2) };
}
