// TN3 v1 shared kit (orchestrator-owned; act agents import, never edit; copy under a new name for a variant).
// QTable = THE motif: 100 rows x 4 columns (HOLD BUY SELL CLOSE) drawn as thin neutral cells. NO brightness-as-value: cells are outline/shimmer only;
// only `vals` (e.g. the state-42 row) carry numbers. Draw inside an <svg> (use <Svg> or <Scene>).
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { rp, lerp, c01, EZ, EIO, GOLD, TEAL, LILAC } from "../gpt2/hooks";
export { Scene, Ambient } from "../bots3/figs/03";
export { Svg, Lb, Big, Pill, W, dr, Glow, path, count, TickRing } from "../bots/motifs";
export { QMark } from "../bots/story";
export { slam, shake, fmtN } from "../exits1/figs/01";
export const MINUS = "−";
export const pct = (v: number, d = 2, plus = false) => `${v < 0 ? MINUS : plus ? "+" : ""}${Math.abs(v).toFixed(d)}%`;
export const usd2 = (v: number, plus = false) => `${v < 0 ? MINUS : plus ? "+" : ""}$${Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const num2 = (v: number) => `${v < 0 ? MINUS : ""}${Math.abs(v).toFixed(2)}`;
export const ACT = ["HOLD", "BUY", "SELL", "CLOSE"] as const;
export const ACT_COL = [LILAC, POS, C.peach, TEAL] as const; // hold, buy, sell, close (consistent through the video)

export type QTableProps = {
  t: number; x: number; y: number;       // top-left
  w?: number; h?: number;                // total size (default 640 x 700)
  rows?: number;                         // rows to draw (default 100; use 12 for a "zoomed" strip)
  e?: number;                            // appear 0..1 (rows stagger in)
  hl?: number;                           // highlighted row index (0..rows-1) or -1
  hlE?: number;                          // highlight strength 0..1
  hlCol?: string;                        // highlight colour (default GOLD)
  scan?: boolean;                        // idle scan pulse moving down the table (pure motion, NOT data)
  headers?: boolean;                     // draw HOLD/BUY/SELL/CLOSE headers
  vals?: { row: number; v: (number | null)[]; at?: number[]; cols?: number[] }; // numbers ONLY for known cells; v[col] null = neutral; at = local s each lands
  colHl?: number;                        // highlight one column (0..3)
  rowLabel?: (row: number) => string | null; // e.g. row 41 -> "42"
  o?: number;
};
export const QTable: React.FC<QTableProps> = ({ t, x, y, w = 640, h = 700, rows = 100, e = 1, hl = -1, hlE = 1, hlCol = GOLD, scan = true, headers = true, vals, colHl = -1, rowLabel, o = 1 }) => {
  const cw = w / 4, rh = h / rows, gap = Math.min(3, rh * 0.18), fs = Math.max(26, Math.min(40, cw * 0.17));
  const ph = (t * 0.22) % 1; const sy = y + ph * h;
  return <g opacity={o * c01(e * 4)}>
    {headers && ACT.map((a, i) => <text key={a} x={x + i * cw + cw / 2} y={y - 18} textAnchor="middle" fill={colHl === i ? ACT_COL[i] : "rgba(255,255,255,0.7)"} fontFamily={display} fontSize={fs} letterSpacing="0.06em">{a}</text>)}
    {Array.from({ length: rows }, (_, r) => { const re = c01(e * (rows / 6) - r / 6 * (rows / rows)); const shim = 0.5 + 0.5 * Math.sin(t * 1.6 + r * 0.7);
      return <g key={r} opacity={re}>{[0, 1, 2, 3].map((c) => <rect key={c} x={x + c * cw + 2} y={y + r * rh + gap / 2} width={cw - 4} height={Math.max(1.2, rh - gap)} rx={Math.min(3, rh * 0.25)} fill="rgba(255,255,255,0.045)" stroke={colHl === c ? ACT_COL[c] : "rgba(255,255,255,0.22)"} strokeOpacity={colHl === c ? 0.7 : 0.3 + 0.08 * shim} strokeWidth={1} />)}</g>; })}
    {scan && <rect x={x} y={sy - 10} width={w} height={20} fill={GOLD} fillOpacity={0.07} />}
    {hl >= 0 && hl < rows && <g opacity={hlE}><rect x={x - 6} y={y + hl * rh - 3} width={w + 12} height={Math.max(rh + 6, 18)} rx={6} fill={hlCol} fillOpacity={0.16} stroke={hlCol} strokeWidth={3} />
      <rect x={x - 6} y={y + hl * rh - 3} width={w + 12} height={Math.max(rh + 6, 18)} rx={6} fill="none" stroke={hlCol} strokeOpacity={0.2} strokeWidth={14} /></g>}
    {rowLabel && Array.from({ length: rows }, (_, r) => { const s = rowLabel(r); return s ? <text key={r} x={x - 20} y={y + r * rh + rh * 0.5 + fs * 0.3} textAnchor="end" fill={r === hl ? hlCol : "rgba(255,255,255,0.75)"} fontFamily={display} fontSize={fs}>{s}</text> : null; })}
    {vals && vals.v.map((v, c) => { if (v === null) return null; const k = rp(t, vals.at?.[c] ?? 0, 0.4, EZ); const cy = y + vals.row * rh + rh / 2;
      return <g key={c} opacity={k}><rect x={x + c * cw + 4} y={cy - fs * 0.8} width={cw - 8} height={fs * 1.6} rx={10} fill="rgba(4,9,13,0.82)" stroke={v < 0 ? NEG : ACT_COL[c]} strokeWidth={2.4} />
        <text x={x + c * cw + cw / 2} y={cy + fs * 0.34} textAnchor="middle" fill={v < 0 ? NEG : "#fff"} fontFamily={display} fontSize={fs} style={{ fontVariantNumeric: "tabular-nums" }}>{num2(v)}</text></g>; })}
  </g>;
};

/** Persistent tag for any concept price line: it is a drawing, not data. */
export const Sketch: React.FC = () => <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}><text x={960} y={52} textAnchor="middle" fill="rgba(255,255,255,0.72)" fontFamily={display} fontSize={28} letterSpacing="0.08em">SKETCH · NOT DATA</text></svg>;
