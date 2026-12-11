// Story devices shared by all TN2 v1 acts (orchestrator-owned: act agents import, never edit; copy under a new name for a variant).
// - Ladder5: the 5 rungs ("RUNG k OF 5").  - Promises4v3: the 4 promises (cold open, finale checks).
// - EstimateTag: the persistent "ESTIMATE" label.  - EstBand: an estimate drawn as a RANGE (lo..hi, mid tick), never as a bar.
// - QMark ("?" → "!") reused unchanged from ../bots/story.
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { rp, lerp, c01, GOLD, TEAL, LILAC, EZ, Tag } from "../gpt2/hooks";
import { RUNGS } from "./data";
export { QMark } from "../bots/story";

const W = (a: number) => `rgba(255,255,255,${a})`;
export const RUNG_COL = [POS, GOLD, TEAL, LILAC, C.peach];

/** Full-screen ladder of 5 rungs: 5 concentric rings around a "?", labels in a column on the right. `step` (1..5) lights rung k (earlier ones get a check).
 *  Intro mode: pass `beats` (local s for rungs 1..5). */
export const Ladder5: React.FC<{ t: number; step?: number; beats?: number[]; o?: number; children?: React.ReactNode }> = ({ t, step = 0, beats, o = 1, children }) => {
  const intro = !!beats; const cx = 520, cy = 520;
  return <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }} opacity={o}>
    {RUNGS.map((L, i) => { const k = i + 1; const col = RUNG_COL[i]; const r = 70 + i * 62;
      const appear = intro ? rp(t, beats![i] ?? 0, 0.4) : rp(t, 0.04 + i * 0.07, 0.4);
      const cur = intro ? (t >= (beats![i] ?? 0) && t < (beats![i + 1] ?? 1e9)) : k === step; const done = !intro && k < step;
      const ly = 250 + i * 130; const sweep = cur ? rp(t, intro ? beats![i] ?? 0 : 0.3, 0.8, EZ) : 0;
      const da = -0.75 + i * 0.3 + t * 0.05 * (i % 2 ? 1 : -1); const px = cx + Math.cos(da) * r, py = cy + Math.sin(da) * r;
      return <g key={L} opacity={appear}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={cur ? col : W(0.2)} strokeWidth={cur ? 2.6 : 1.2} strokeDasharray={cur ? undefined : "2 7"} />
        {cur && <circle cx={cx} cy={cy} r={r} fill="none" stroke={col} strokeOpacity={0.16} strokeWidth={14} />}
        {cur && [0, 1].map((j) => { const ph = ((t * 0.6) + j / 2) % 1; return <circle key={j} cx={cx} cy={cy} r={r + ph * 50} fill="none" stroke={col} strokeOpacity={0.35 * (1 - ph)} strokeWidth={1.5} />; })}
        <circle cx={px} cy={py} r={cur ? 9 : 5} fill={cur || done ? col : W(0.5)} />
        <line x1={px} y1={py} x2={1000} y2={ly - 10} stroke={cur ? col : W(0.12)} strokeWidth={1.2} strokeDasharray="2 6" />
        <text x={1020} y={ly} fill={cur ? col : W(0.55)} fontFamily={display} fontSize={26} letterSpacing="0.06em">{`RUNG ${k}`}</text>
        <text x={1160} y={ly} fill={cur ? "#fff" : W(0.62)} fontFamily={display} fontSize={42} fontWeight={cur ? 400 : 300}>{L}</text>
        {cur && <line x1={1020} x2={lerp(1020, 1820, sweep)} y1={ly + 22} y2={ly + 22} stroke={col} strokeWidth={2} strokeLinecap="round" />}
        {done && <g transform={`translate(984,${ly - 10})`}><circle r={14} fill={POS} /><path d="M-6,0 L-2,5 L7,-5" fill="none" stroke="#0A0A0A" strokeWidth={3} strokeLinecap="round" /></g>}
      </g>; })}
    <text x={cx} y={cy + 22} textAnchor="middle" fill={C.peach} fillOpacity={0.6 + 0.2 * Math.sin(t * 2.4)} fontFamily={display} fontSize={60} fontWeight={300}>?</text>
    {!intro && step > 0 && <text x={960} y={80} textAnchor="middle" fill={W(0.78)} fontFamily={display} fontSize={30} letterSpacing="0.08em">{`RUNG ${step} OF 5`}</text>}
    {children}
  </svg>;
};

/** The four promises (cold open, finale checks). */
export const PROMISES3 = ["The two letters", "The one rule", "My math, estimated", "Plug and play"];
export const Promises4v3: React.FC<{ t: number; on: number[]; check?: number[]; focus?: number }> = ({ t, on, check, focus }) => {
  const xs = [330, 750, 1170, 1590], y = 470;
  const icon = (i: number) => {
    switch (i) {
      case 0: return <g><path d="M-46,30 L-46,-6 L-20,-6 L-20,-38" fill="none" stroke={POS} strokeWidth={3} strokeLinecap="round" /><rect x={-20} y={-38} width={66} height={34} rx={4} fill="none" stroke={POS} strokeWidth={2.5} strokeDasharray="6 5" /><text x={14} y={-12} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={30}>P</text><text x={14} y={42} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={30}>B</text></g>;
      case 1: return <g><line x1={-52} x2={52} y1={14} y2={14} stroke={C.peach} strokeWidth={4} /><path d="M-40,-34 L-14,-6 L10,-26 L34,-2" fill="none" stroke="#fff" strokeWidth={2.5} /><circle cx={34} cy={-2} r={6} fill="#fff" /><path d="M0,24 V46" stroke={C.peach} strokeWidth={3} strokeDasharray="3 5" /></g>;
      case 2: return <g><line x1={-48} x2={48} y1={0} y2={0} stroke={W(0.5)} strokeWidth={1.6} strokeDasharray="3 6" /><rect x={-30} y={-10} width={60} height={20} rx={10} fill="none" stroke={C.peach} strokeWidth={2.5} strokeDasharray="6 5" /><line x1={6} x2={6} y1={-22} y2={22} stroke={C.peach} strokeWidth={3} /></g>;
      default: return <g><rect x={-34} y={-46} width={68} height={56} rx={12} fill="none" stroke="#fff" strokeWidth={2.5} /><line x1={-14} x2={-14} y1={10} y2={44} stroke="#fff" strokeWidth={5} strokeLinecap="round" /><line x1={14} x2={14} y1={10} y2={44} stroke="#fff" strokeWidth={5} strokeLinecap="round" /><path d="M0,-46 V-78" stroke={C.peach} strokeWidth={4} strokeLinecap="round" /></g>;
    }
  };
  return <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
    {PROMISES3.map((p, i) => { const e = rp(t, on[i] ?? 0, 0.5); const ck = check ? rp(t, check[i] ?? 99, 0.5) : 0; const f = focus === undefined ? 1 : focus === i ? 1 : 0.35;
      return <g key={p} opacity={e * f} transform={`translate(${xs[i]},${y + (1 - e) * 40})`}>
        <circle r={128} fill="rgba(4,9,13,0.5)" stroke={ck > 0 ? POS : W(0.25)} strokeWidth={ck > 0 ? 3 : 1.5} />
        <text y={-160} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={40} fontWeight={300}>{i + 1}</text>
        {icon(i)}
        <text y={190} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={30}>{p}</text>
        {ck > 0 && <g transform={`translate(92,-92) scale(${ck})`}><circle r={30} fill={POS} /><path d="M-13,1 L-3,11 L14,-9" fill="none" stroke="#0A0A0A" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>}
      </g>; })}
  </svg>;
};

/** The persistent ESTIMATE label (peach outline pill, breathing dot). Draw inside an <svg>. Must be visible whenever an estimate figure is on screen. */
export const EstimateTag: React.FC<{ x: number; y: number; t: number; e?: number; size?: number }> = ({ x, y, t, e = 1, size = 34 }) => {
  const w = size * 7.6, h = size * 1.5;
  return <g transform={`translate(${x},${y}) scale(${0.9 + 0.1 * c01(e * 1.5)})`} opacity={c01(e * 3)}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill="rgba(4,9,13,0.7)" stroke={C.peach} strokeWidth={2.4} strokeDasharray="10 6" />
    <circle cx={-w / 2 + h * 0.5} cy={0} r={size * 0.2} fill={C.peach} opacity={0.6 + 0.4 * Math.sin(t * 4)} />
    <text x={size * 0.35} y={size * 0.36} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={size} letterSpacing="0.14em">ESTIMATE</text>
  </g>;
};

/** An estimate drawn as a RANGE on a horizontal axis: a band from lo to hi (dashed outline, translucent fill), end labels, optional mid tick ("middle" assumption).
 *  NEVER a filled bar from the axis origin. `dashed` = band outline dashed more strongly + `open` empty slot (for unknowns). e = appear 0..1. Draw inside an <svg>.
 *  fmt formats a value (e.g. v=>`$${v.toLocaleString("en-US")}`). `tL`/`tH`/`tM` = optional local seconds when each end label lands (counters count). */
export const EstBand: React.FC<{ x: number; y: number; w?: number; t: number; e: number; lo: number; hi: number; mid?: number; axisMin: number; axisMax: number; fmt: (v: number) => string;
  col?: string; label?: string; dashed?: boolean; h?: number; tH?: number; tM?: number; midLabel?: string; tick?: number }> =
  ({ x, y, w = 900, t, e, lo, hi, mid, axisMin, axisMax, fmt, col = C.peach, label, dashed = false, h = 74, tH, tM, midLabel = "middle", tick = 0 }) => {
  const X = (v: number) => x + ((v - axisMin) / (axisMax - axisMin)) * w; const g = c01(e * 1.4);
  const xl = X(lo), xh = X(lo + (hi - lo) * EZ(g));
  const shownHi = tH === undefined ? lerp(lo, hi, EZ(g)) : hi; const hiO = tH === undefined ? 1 : rp(t, tH, 0.4); const mO = tM === undefined ? c01(e * 2 - 1) : rp(t, tM, 0.4);
  return <g opacity={c01(e * 3)}>
    <line x1={x} x2={x + w} y1={y + h / 2 + 34} y2={y + h / 2 + 34} stroke={W(0.35)} strokeWidth={1.5} />
    {[axisMin, axisMax].map((v, i) => <g key={i}><line x1={X(v)} x2={X(v)} y1={y + h / 2 + 26} y2={y + h / 2 + 42} stroke={W(0.45)} strokeWidth={1.5} /><text x={X(v)} y={y + h / 2 + 76} textAnchor="middle" fill={W(0.6)} fontFamily={display} fontSize={28}>{fmt(v)}</text></g>)}
    {Array.from({ length: 10 }, (_, i) => <line key={i} x1={x + (w / 10) * (i + 0.5)} x2={x + (w / 10) * (i + 0.5)} y1={y + h / 2 + 30 + 4 * Math.sin(t * 2 + i)} y2={y + h / 2 + 38} stroke={W(0.18)} strokeWidth={1.2} />)}
    <rect x={xl} y={y - h / 2} width={Math.max(0, xh - xl)} height={h} rx={h / 2} fill={col} fillOpacity={0.14 + 0.05 * Math.sin(t * 2.2)} stroke={col} strokeWidth={dashed ? 2.6 : 2} strokeDasharray={dashed ? "12 8" : "4 6"} strokeDashoffset={-t * 14 - tick} />
    {mid !== undefined && <g opacity={mO}><line x1={X(mid)} x2={X(mid)} y1={y - h / 2 - 16} y2={y + h / 2 + 16} stroke="#fff" strokeWidth={3} /><text x={X(mid)} y={y - h / 2 - 28} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={30}>{`${midLabel} ${fmt(mid)}`}</text></g>}
    <text x={xl} y={y + 12} textAnchor="end" dx={-18} fill={W(0.9)} fontFamily={display} fontSize={46} style={{ fontVariantNumeric: "tabular-nums" }}>{fmt(lo)}</text>
    <text x={xh} y={y + 12} dx={18} fill="#fff" fontFamily={display} fontSize={46} opacity={hiO} style={{ fontVariantNumeric: "tabular-nums" }}>{fmt(Math.round(shownHi * 10) / 10)}</text>
    {label && <text x={x} y={y - h / 2 - 70} fill={W(0.78)} fontFamily={display} fontSize={30} letterSpacing="0.03em">{label}</text>}
  </g>;
};
