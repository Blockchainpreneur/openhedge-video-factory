import { interpolate, spring } from "remotion";
import { SPRING } from "../style/tokens";
export const enter = (frame: number, fps: number, delay = 0) => spring({ frame: frame - delay, fps, config: SPRING });
export const exit = (frame: number, dur: number) => interpolate(frame, [dur - 10, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
// deterministic sample equity curve (gentle upward drift)
export const sampleCurve = (n = 120, seed = 1234567, drift = 0.47) => {
  let s = seed, v = 100;
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    s = (s * 16807) % 2147483647;
    const r = s / 2147483647 - drift;
    v *= 1 + r * 0.035;
    out.push(v);
  }
  return out;
};
// Catmull-Rom -> cubic bezier SVG path (smooth line through points)
export const smoothPath = (pts: readonly (readonly [number, number])[]) => {
  if (pts.length < 2) return "";
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] ?? p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
};
// light moving-average smoothing for display
export const smooth = (a: number[], k = 3) => a.map((_, i) => { const s = a.slice(Math.max(0, i - k), i + k + 1); return s.reduce((x, y) => x + y, 0) / s.length; });
export const fmt = (v: number, dec = 0) => v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
