// Story devices shared by all BOTS v2 acts (orchestrator-owned: act agents import, never edit; copy under a new name for a variant).
// - Ladder8: the 8 upgrades of the blueprint ("UPGRADE k OF 8").  - Promises4v2: the 4 promises of the cold open.
// - PaperCard: thin-line study card (authors · year · ONE number from EXT · context pill). Every EXT number on screen sits on one.
// - LockBox: the finale callback (the champion's crown locked until forward months hand it over).
// - QMark ("?" → "!") is reused unchanged from ../bots/story.
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { rp, lerp, c01, GOLD, TEAL, LILAC, EZ, Tag } from "../gpt2/hooks";
import { UPGRADES } from "./data";
export { QMark } from "../bots/story";

const W = (a: number) => `rgba(255,255,255,${a})`;
export const UP_COL = [GOLD, POS, TEAL, NEG, LILAC, C.peach, POS, TEAL];

/** Full-screen ladder of the 8 upgrades: 8 concentric rings (ring k = upgrade k) around a "?", labels in a column on the right.
 *  `step` (1..8) lights upgrade k (earlier ones get a check). Intro mode: pass `beats` (local s for upgrades 1..8). */
export const Ladder8: React.FC<{ t: number; step?: number; beats?: number[]; o?: number; children?: React.ReactNode }> = ({ t, step = 0, beats, o = 1, children }) => {
  const intro = !!beats; const cx = 520, cy = 520;
  return <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }} opacity={o}>
    {UPGRADES.map((L, i) => { const k = i + 1; const col = UP_COL[i]; const r = 52 + i * 44;
      const appear = intro ? rp(t, beats![i] ?? 0, 0.4) : rp(t, 0.04 + i * 0.05, 0.4);
      const cur = intro ? (t >= (beats![i] ?? 0) && t < (beats![i + 1] ?? 1e9)) : k === step; const done = !intro && k < step;
      const ly = 170 + i * 96; const sweep = cur ? rp(t, intro ? beats![i] ?? 0 : 0.3, 0.8, EZ) : 0;
      const da = -0.75 + i * 0.2 + t * 0.05 * (i % 2 ? 1 : -1); const px = cx + Math.cos(da) * r, py = cy + Math.sin(da) * r;
      return <g key={L} opacity={appear}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={cur ? col : W(0.2)} strokeWidth={cur ? 2.6 : 1.2} strokeDasharray={cur ? undefined : "2 7"} />
        {cur && <circle cx={cx} cy={cy} r={r} fill="none" stroke={col} strokeOpacity={0.16} strokeWidth={14} />}
        {cur && [0, 1].map((j) => { const ph = ((t * 0.6) + j / 2) % 1; return <circle key={j} cx={cx} cy={cy} r={r + ph * 50} fill="none" stroke={col} strokeOpacity={0.35 * (1 - ph)} strokeWidth={1.5} />; })}
        <circle cx={px} cy={py} r={cur ? 9 : 5} fill={cur || done ? col : W(0.5)} />
        <line x1={px} y1={py} x2={1000} y2={ly - 10} stroke={cur ? col : W(0.12)} strokeWidth={1.2} strokeDasharray="2 6" />
        <text x={1020} y={ly} fill={cur ? col : W(0.55)} fontFamily={display} fontSize={26} letterSpacing="0.06em">{`UPGRADE ${k}`}</text>
        <text x={1210} y={ly} fill={cur ? "#fff" : W(0.62)} fontFamily={display} fontSize={38} fontWeight={cur ? 400 : 300}>{L}</text>
        {cur && <line x1={1020} x2={lerp(1020, 1820, sweep)} y1={ly + 20} y2={ly + 20} stroke={col} strokeWidth={2} strokeLinecap="round" />}
        {done && <g transform={`translate(984,${ly - 10})`}><circle r={14} fill={POS} /><path d="M-6,0 L-2,5 L7,-5" fill="none" stroke="#0A0A0A" strokeWidth={3} strokeLinecap="round" /></g>}
      </g>; })}
    <text x={cx} y={cy + 22} textAnchor="middle" fill={C.peach} fillOpacity={0.6 + 0.2 * Math.sin(t * 2.4)} fontFamily={display} fontSize={60} fontWeight={300}>?</text>
    {!intro && step > 0 && <text x={960} y={80} textAnchor="middle" fill={W(0.78)} fontFamily={display} fontSize={30} letterSpacing="0.08em">{`UPGRADE ${step} OF 8`}</text>}
    {children}
  </svg>;
};

/** The four promises (cold open, finale checks). */
export const PROMISES2 = ["8 upgrades", "What studies found", "Referee first", "Plug and play"];
export const Promises4v2: React.FC<{ t: number; on: number[]; check?: number[]; focus?: number }> = ({ t, on, check, focus }) => {
  const xs = [330, 750, 1170, 1590], y = 470;
  const icon = (i: number) => {
    switch (i) {
      case 0: return <g>{Array.from({ length: 8 }, (_, k) => <circle key={k} r={14 + k * 5} fill="none" stroke={UP_COL[k]} strokeWidth={1.4} strokeOpacity={0.85} />)}</g>;
      case 1: return <g><rect x={-46} y={-58} width={92} height={116} rx={8} fill="none" stroke="#fff" strokeWidth={2.2} />{[-30, -14, 2, 18].map((yy, k) => <line key={k} x1={-30} x2={k === 3 ? 6 : 30} y1={yy} y2={yy} stroke={W(0.7)} strokeWidth={2} />)}<path d="M-30,40 L-10,30 L8,36 L30,18" fill="none" stroke={POS} strokeWidth={2.5} /></g>;
      case 2: return <g><circle r={40} fill="none" stroke={GOLD} strokeWidth={2.5} /><path d="M-40,0 H40 M0,-40 V40" stroke={GOLD} strokeWidth={1.4} strokeOpacity={0.6} /><path d="M-14,2 L-3,13 L16,-10" fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /></g>;
      default: return <g><rect x={-34} y={-46} width={68} height={56} rx={12} fill="none" stroke="#fff" strokeWidth={2.5} /><line x1={-14} x2={-14} y1={10} y2={44} stroke="#fff" strokeWidth={5} strokeLinecap="round" /><line x1={14} x2={14} y1={10} y2={44} stroke="#fff" strokeWidth={5} strokeLinecap="round" /><path d="M0,-46 V-78" stroke={C.peach} strokeWidth={4} strokeLinecap="round" /></g>;
    }
  };
  return <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
    {PROMISES2.map((p, i) => { const e = rp(t, on[i] ?? 0, 0.5); const ck = check ? rp(t, check[i] ?? 99, 0.5) : 0; const f = focus === undefined ? 1 : focus === i ? 1 : 0.35;
      return <g key={p} opacity={e * f} transform={`translate(${xs[i]},${y + (1 - e) * 40})`}>
        <circle r={128} fill="rgba(4,9,13,0.5)" stroke={ck > 0 ? POS : W(0.25)} strokeWidth={ck > 0 ? 3 : 1.5} />
        <text y={-160} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={40} fontWeight={300}>{i + 1}</text>
        {icon(i)}
        <text y={190} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={30}>{p}</text>
        {ck > 0 && <g transform={`translate(92,-92) scale(${ck})`}><circle r={30} fill={POS} /><path d="M-13,1 L-3,11 L14,-9" fill="none" stroke="#0A0A0A" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>}
      </g>; })}
  </svg>;
};

/** Thin-line study card: authors (small caps line), optional year, ONE hero value (string taken from EXT, e.g. "−58%"), a ≤4-word caption and a
 *  context pill (market · horizon · sample, from EXT.ctx). e = appear 0..1 (card draws its outline, then fills in). Draw inside an <svg>. Card is 520×300. */
export const PaperCard: React.FC<{ x: number; y: number; t: number; e: number; who: string; year?: number | string; value?: string; caption?: string; ctx?: string; col?: string; w?: number; o?: number }> =
  ({ x, y, t, e, who, year, value, caption, ctx, col = POS, w = 520, o = 1 }) => {
  const h = 300; const draw = c01(e * 1.6); const fill = c01(e * 2 - 0.6);
  const per = 2 * (w + h);
  return <g transform={`translate(${x - w / 2},${y - h / 2})`} opacity={o * c01(e * 4)}>
    <rect x={0} y={0} width={w} height={h} rx={18} fill="rgba(4,9,13,0.55)" stroke={W(0.55)} strokeWidth={1.6} strokeDasharray={`${draw * per} ${per}`} />
    <path d={`M18,0 H${w - 18}`} stroke={col} strokeWidth={2.5} strokeOpacity={0.9} pathLength={1} strokeDasharray={`${draw} 1`} />
    {[0, 1, 2].map((k) => <circle key={k} cx={w - 30 - k * 16} cy={26} r={3.2} fill={col} opacity={0.35 + 0.35 * Math.sin(t * 3 + k)} />)}
    <g opacity={fill}>
      <text x={28} y={50} fill={W(0.82)} fontFamily={display} fontSize={26} letterSpacing="0.02em">{who}</text>
      {year !== undefined && <text x={28} y={86} fill={W(0.5)} fontFamily={display} fontSize={24}>{String(year)}</text>}
      {value && <text x={28} y={194} fill={col} fontFamily={display} fontSize={104} fontWeight={300} letterSpacing="-0.03em" style={{ fontVariantNumeric: "tabular-nums" }}>{value}</text>}
      {caption && <text x={28} y={value ? 236 : 170} fill="#fff" fontFamily={display} fontSize={value ? 28 : 40}>{caption}</text>}
      {ctx && <g transform="translate(0,0)"><Tag x={28 + (ctx.length * 24 * 0.56 + 36) / 2} y={272} s={ctx} size={24} /></g>}
    </g>
  </g>;
};

/** Finale callback: a thin locked box (padlock outline) holding the gold crown; `open` (local s) never fires in this video unless the narration says so.
 *  months = forward-month ticks along the bottom drawn as EMPTY dashed slots (they don't exist yet). Draw inside an <svg>. */
export const LockBox: React.FC<{ x: number; y: number; t: number; e: number; size?: number; months?: number }> = ({ x, y, t, e, size = 160, months = 12 }) => {
  const s = size; const d = c01(e * 1.5);
  return <g transform={`translate(${x},${y})`} opacity={c01(e * 3)}>
    <rect x={-s} y={-s * 0.8} width={2 * s} height={1.6 * s} rx={16} fill="none" stroke={W(0.7)} strokeWidth={2} pathLength={1} strokeDasharray={`${d} 1`} />
    <path d={`M${-s * 0.28},${-s * 0.8} V${-s * 1.15} A${s * 0.28},${s * 0.28} 0 0 1 ${s * 0.28},${-s * 1.15} V${-s * 0.8}`} fill="none" stroke={GOLD} strokeWidth={3} pathLength={1} strokeDasharray={`${d} 1`} />
    <g transform={`translate(0,${s * 0.1}) scale(${0.9 + 0.04 * Math.sin(t * 2)})`} opacity={c01(e * 2 - 0.5)}>
      <circle r={s * 0.12} fill={GOLD} />
      <path d={`M${-s * 0.3},${-s * 0.2} L${-s * 0.3},${-s * 0.48} L${-s * 0.15},${-s * 0.34} L0,${-s * 0.56} L${s * 0.15},${-s * 0.34} L${s * 0.3},${-s * 0.48} L${s * 0.3},${-s * 0.2} Z`} fill="none" stroke={GOLD} strokeWidth={2.4} strokeLinejoin="round" />
    </g>
    {Array.from({ length: months }, (_, i) => { const mx = -s + (i + 0.5) * (2 * s / months); return <rect key={i} x={mx - 7} y={s * 0.95} width={14} height={22} rx={3} fill="none" stroke={TEAL} strokeWidth={1.3} strokeDasharray="3 3" opacity={c01(e * 3 - 1 - i * 0.05)} />; })}
  </g>;
};
