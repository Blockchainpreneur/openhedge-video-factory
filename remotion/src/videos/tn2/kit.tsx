// TN2 v1 shared kit (orchestrator-owned; act agents import, never edit; copy under a new name for a variant).
// PBox = THE motif: a strong push (line) followed by a range (dashed mint box with a zigzag); dir "up" = P, "down" = B. Draws inside an <svg> (use <Svg> or <Scene>).
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { rp, lerp, c01, EZ, EIO, GOLD } from "../gpt2/hooks";
export { Scene, Ambient } from "../bots3/figs/03";
export { Svg, Lb, Big, Pill, W, dr, Glow, path, count, TickRing } from "../bots/motifs";
export { QMark } from "../bots/story";
export { EstimateTag } from "./story";
export { slam, shake, fmtN } from "../exits1/figs/01";
export const MINUS = "−";
export const pct = (v: number, d = 1) => `${v < 0 ? MINUS : ""}${Math.abs(v).toFixed(d)}%`;
export const usd0 = (v: number) => `${v < 0 ? MINUS : ""}$${Math.round(Math.abs(v)).toLocaleString("en-US")}`;

export type PBoxProps = {
  t: number; x: number; y: number; w: number; h: number; dir?: "up" | "down"; e?: number; col?: string;
  at?: number;            // local s when the push starts drawing (default 0)
  pushLen?: number;       // px length of the push line before the box (default 260)
  letterAt?: number;      // local s when the big P / B letter lands (omit = no letter)
  touches?: number[];     // local s of up to 3 touch markers (circles 1,2,3 on the box edges)
  fill?: number;          // 0..1 box fill strength (default 1)
  o?: number;
};
/** x,y = top-left of the RANGE box; the push comes in from the left. */
export const PBox: React.FC<PBoxProps> = ({ t, x, y, w, h, dir = "up", e = 1, col = POS, at = 0, pushLen = 260, letterAt, touches = [], fill = 1, o = 1 }) => {
  const pe = rp(t, at, 0.7, EIO); const be = rp(t, at + 0.45, 0.6, EZ); const up = dir === "up";
  const x0 = x - pushLen, y0 = up ? y + h + pushLen * 0.55 : y - pushLen * 0.55, y1 = up ? y + h : y;
  const n = 9; const zig = Array.from({ length: n }, (_, i) => [x + 26 + i * ((w - 52) / (n - 1)), (i % 2 ? y + 26 : y + h - 26) + 6 * Math.sin(t * 2 + i)] as const);
  const d = zig.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  const tx = [0.12, 0.5, 0.88];
  return <g opacity={o * c01(e * 3)}>
    <path d={`M${x0},${y0} L${x - 8},${y1}`} fill="none" stroke="#fff" strokeWidth={4.5} strokeLinecap="round" pathLength={1} strokeDasharray={`${pe} 1`} />
    <path d={`M${x0},${y0} L${x - 8},${y1}`} fill="none" stroke={col} strokeWidth={14} strokeOpacity={0.12} pathLength={1} strokeDasharray={`${pe} 1`} />
    <g opacity={be} transform={`translate(${x + w / 2},${y + h / 2}) scale(${(0.94 + 0.06 * be) * (1 + 0.012 * Math.sin(t * 2.2))}) translate(${-(x + w / 2)},${-(y + h / 2)})`}>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={col} fillOpacity={0.07 * fill} stroke={col} strokeWidth={2.6} strokeDasharray="12 9" strokeDashoffset={-t * 16} />
      <path d={d} fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth={2.4} strokeLinejoin="round" opacity={0.75} />
    </g>
    {touches.slice(0, 3).map((ts, i) => { const k = rp(t, ts, 0.35, EZ); const px = x + tx[i] * w; const py = ((i % 2 === 0) === up) ? y + h : y; // P: low, high, low · B: high, low, high
      return <g key={i} opacity={k} transform={`translate(${px},${py}) scale(${0.6 + 0.4 * k})`}><circle r={22} fill="rgba(4,9,13,0.7)" stroke={GOLD} strokeWidth={3} /><text y={9} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={26}>{i + 1}</text>{k > 0 && k < 1 && <circle r={22 + 30 * k} fill="none" stroke={GOLD} strokeOpacity={0.5 * (1 - k)} strokeWidth={2} />}</g>; })}
    {letterAt !== undefined && (() => { const k = rp(t, letterAt, 0.5, EZ); return <text x={x - pushLen * 0.55} y={(up ? y + h + pushLen * 0.1 : y - pushLen * 0.1)} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={150 * (0.8 + 0.2 * k)} fill={up ? "#fff" : C.peach} opacity={k}>{up ? "P" : "B"}</text>; })()}
  </g>;
};
