// POLY v1 — shared motifs (orchestrator-owned; act agents import, never edit; copy under a new name for variants).
// Style: thin luminous line art (1.5–3 px), POS (mint) / NEG (coral) accents, white pills, negative space. Glow = stacked low-opacity strokes INSIDE the svg (no CSS/SVG filters).
// NO INVENTED DATA: every printed number and every to-scale bar comes from SRC. Unknown shapes = dashed neutral, unlabelled.
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD } from "../wh/motifs";
import { TEAL, LILAC } from "../gpt2/hooks";
import { SRC, MINUS, usd } from "./data";

export { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display, SRC, MINUS, usd };
export const fmtN = (v: number, d = 0) => v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
/** $ in millions with 2 decimals max, true minus. money(15.35) = "$15.35M" */
export const mM = (v: number, d = 2) => (v < 0 ? MINUS : "") + "$" + Math.abs(v).toFixed(d) + "M";

/** Hit rings expanding from (x,y) after `at`. */
export const Pulse: React.FC<{ x: number; y: number; t: number; at?: number; c?: string; R?: number; n?: number }> = ({ x, y, t, at = 0, c = POS, R = 300, n = 3 }) => {
  if (t < at) return null;
  return <g>{Array.from({ length: n }, (_, k) => { const ph = ((t - at) * 0.7 + k / n) % 1; return <circle key={k} cx={x} cy={y} r={12 + ph * R} fill="none" stroke={c} strokeOpacity={0.45 * (1 - ph)} strokeWidth={1.6} />; })}</g>;
};

/** DYNAMIC LINK between two elements: a thin line that draws from A to B (e = 0..1 progress) and then carries a travelling packet dot (loops forever, so the link stays alive). */
export const Link: React.FC<{ x1: number; y1: number; x2: number; y2: number; t: number; at?: number; d?: number; c?: string; bend?: number; o?: number; dash?: boolean; packet?: boolean }> =
  ({ x1, y1, x2, y2, t, at = 0, d = 0.6, c = W(0.7), bend = 0, o = 1, dash = true, packet = true }) => {
  const e = rp(t, at, d, EIO); if (e <= 0) return null;
  const mx = (x1 + x2) / 2 - (y2 - y1) * bend, my = (y1 + y2) / 2 + (x2 - x1) * bend; const D = `M${x1},${y1} Q${mx},${my} ${x2},${y2}`;
  const q = (u: number) => { const a = (1 - u) * (1 - u), b = 2 * (1 - u) * u, cc = u * u; return [a * x1 + b * mx + cc * x2, a * y1 + b * my + cc * y2]; };
  const ph = ((t - at - d) * 0.8) % 1; const [px, py] = q(c01(ph));
  return <g opacity={o}>
    {dr(D, e, c, 1.6, dash ? { strokeDasharray: undefined } : {})}
    {dash && <path d={D} fill="none" stroke={c} strokeOpacity={0.25} strokeWidth={6} pathLength={1} strokeDasharray={`${e} 1`} />}
    {packet && e >= 1 && <circle cx={px} cy={py} r={5} fill={c} />}
  </g>;
};

/** A value that FLIES from (x1,y1) to (x2,y2) between at and at+d (eases, scales from s1 to s2). Use it to hand a number from a chart into a counter. */
export const Fly: React.FC<{ s: string; x1: number; y1: number; x2: number; y2: number; t: number; at: number; d?: number; s1?: number; s2?: number; c?: string }> =
  ({ s, x1, y1, x2, y2, t, at, d = 0.7, s1 = 40, s2 = 90, c = "#fff" }) => {
  const e = rp(t, at, d, EIO); if (t < at) return null;
  return <Big x={lerp(x1, x2, e)} y={lerp(y1, y2, e) - Math.sin(e * Math.PI) * 80} s={s} size={lerp(s1, s2, e)} c={c} />;
};

/** THE VILLAIN — the DELAY. A clock face (60 ticks) with a mint dot at 12 (their trade) and a CORAL wedge sweeping clockwise to `lag` (0..1 of the dial),
 *  coral hand at the end, optional pill label under it ("+1 min"). e = appear. The wedge sweeps in from `at` over `d`. */
export const DelayClock: React.FC<{ x: number; y: number; r: number; t: number; lag: number; at?: number; d?: number; label?: string; e?: number; o?: number; size?: number }> =
  ({ x, y, r, t, lag, at = 0, d = 0.8, label, e = 1, o = 1, size = 32 }) => {
  const sw = rp(t, at, d, EIO) * lag; const a0 = -Math.PI / 2, a1 = a0 + sw * Math.PI * 2;
  const P = (a: number, rr: number) => [x + Math.cos(a) * rr, y + Math.sin(a) * rr] as const;
  const [ex, ey] = P(a1, r * 0.86); const big = sw > 0.5 ? 1 : 0; const [sx, sy] = P(a0, r * 0.86);
  const wedge = sw > 0.001 ? `M${x},${y} L${sx},${sy} A${r * 0.86},${r * 0.86} 0 ${big} 1 ${ex},${ey} Z` : "";
  return <g opacity={o * e}>
    <TickRing x={x} y={y} r={r} t={t} n={60} major={5} c={W(0.55)} spin={0} e={e} />
    {wedge && <path d={wedge} fill={NEG} fillOpacity={0.14} stroke={NEG} strokeOpacity={0.5} strokeWidth={1.2} />}
    {sw > 0.001 && <path d={`M${sx},${sy} A${r * 0.86},${r * 0.86} 0 ${big} 1 ${ex},${ey}`} fill="none" stroke={NEG} strokeWidth={3} strokeLinecap="round" />}
    <line x1={x} y1={y} x2={ex} y2={ey} stroke={NEG} strokeWidth={3} strokeLinecap="round" opacity={sw > 0.001 ? 1 : 0} />
    <line x1={x} y1={y} x2={sx} y2={sy} stroke="#fff" strokeWidth={2.4} strokeLinecap="round" />
    <circle cx={sx} cy={sy} r={9} fill={POS} />
    <circle cx={x} cy={y} r={6} fill="#fff" />
    {label && <Pill x={x} y={y + r + 56} s={label} bg={NEG} size={size} o={rp(t, at + d * 0.6, 0.3)} />}
  </g>;
};

/** THE HERO / THE CHART — the full replay of every Swiss Tony fill, TO SCALE (all values sourced, SRC.replay).
 *  Columns: its real profit · 0 s at the buyer's price · 10 s · 1 min · 10 min · 1 h. `show` = list of column indices visible (each grows on its `land` local time).
 *  Bars are outline + 16 % fill; values ≥ 44 px above/below each bar. `hl` = index of the hero column (others dim to 40 %). */
export const REPLAY = [
  { k: "its price", v: SRC.replay.real, lab: "$15.35M", c: GOLD },
  { k: "0 s", v: SRC.replay.zeroBuyer, lab: "$5.5M", c: POS },
  { k: "10 s", v: SRC.replay.s10, lab: "$1.50M", c: POS },
  { k: "1 min", v: SRC.replay.m1, lab: "$1.03M", c: POS },
  { k: "10 min", v: SRC.replay.m10, lab: "$331K", c: POS },
  { k: "1 h", v: SRC.replay.h1, lab: `${MINUS}$311K`, c: NEG },
] as const;
export const ReplayBars: React.FC<{ t: number; show: number[]; land: number[]; x?: number; y?: number; w?: number; hMax?: number; hl?: number; o?: number }> =
  ({ t, show, land, x = 960, y = 700, w = 1500, hMax = 480, hl = -1, o = 1 }) => {
  const n = REPLAY.length; const gap = w / n; const sc = hMax / SRC.replay.real;
  return <g opacity={o}>
    <line x1={x - w / 2 - 20} x2={x + w / 2 + 20} y1={y} y2={y} stroke={W(0.6)} strokeWidth={1.5} />
    {REPLAY.map((b, i) => { if (!show.includes(i)) return null; const e = rp(t, land[show.indexOf(i)] ?? 0, 0.6, EZ); const cx = x - w / 2 + gap * (i + 0.5); const hh = b.v * sc * e;
      const dim = hl >= 0 && hl !== i ? 0.4 : 1;
      return <g key={i} opacity={c01(e * 3) * dim}>
        <rect x={cx - gap * 0.2} y={hh < 0 ? y : y - hh} width={gap * 0.4} height={Math.max(1, Math.abs(hh))} fill={b.c} fillOpacity={0.16} stroke={b.c} strokeWidth={i === hl ? 3 : 2} />
        <Lb x={cx} y={y + (hh < 0 ? -24 : 46)} s={b.k} size={30} c={W(0.85)} />
        <Lb x={cx} y={hh < 0 ? y - hh + 56 : y - hh - 20} s={b.lab} size={48} c={b.c} w={400} />
      </g>; })}
  </g>;
};

/** The 2.76 M wallets as a dotted lattice (layout only). `lost`/`won` = SOURCED fractions (0.666 / 0.318) coloured coral / mint (deterministic shuffle),
 *  the rest stays neutral; `top` = fraction of dots lit GOLD (the top 1 %). e = colour progress 0..1. Dots are a drawing count, never labelled as the real count. */
export const WalletLattice: React.FC<{ t: number; x?: number; y?: number; cols?: number; rows?: number; step?: number; lost?: number; won?: number; top?: number; e?: number; o?: number }> =
  ({ t, x = 960, y = 470, cols = 60, rows = 26, step = 22, lost = 0, won = 0, top = 0, e = 1, o = 1 }) => {
  const N = cols * rows; const R = rng(276); const ord = Array.from({ length: N }, (_, i) => [R(), i] as const).sort((a, b) => a[0] - b[0]).map((p) => p[1]);
  const rank = new Array(N); ord.forEach((id, k) => (rank[id] = k));
  const nL = Math.round(N * lost), nW = Math.round(N * won), nT = Math.round(N * top);
  return <g opacity={o}>{Array.from({ length: N }, (_, i) => { const cx = x + (i % cols - (cols - 1) / 2) * step, cy = y + (Math.floor(i / cols) - (rows - 1) / 2) * step;
    const k = rank[i]; const on = c01(e * 1.4 - (k / N) * 0.4); const tw = 0.85 + 0.15 * Math.sin(t * 2 + i);
    const col = k < nT ? GOLD : k < nT + nW ? POS : k >= N - nL ? NEG : W(0.5); const lit = col !== W(0.5);
    return <circle key={i} cx={cx} cy={cy} r={k < nT ? 4.2 : 2.6} fill={lit && on > 0.5 ? col : W(0.35)} opacity={tw * (lit ? 0.9 : 0.5)} />; })}</g>;
};

/** A Polymarket share pair: YES (mint) and NO (coral) tokens as thin rings with their price in cents; `res` 0..1 resolves (+1 → YES pays $1, NO → $0). */
export const YesNo: React.FC<{ t: number; x: number; y: number; yes: number; no: number; r?: number; res?: number; winner?: "yes" | "no"; e?: number }> =
  ({ t, x, y, yes, no, r = 110, res = 0, winner = "yes", e = 1 }) => {
  const tok = (cx: number, lab: string, c: string, cents: number, win: boolean) => { const v = res > 0.5 ? (win ? "$1" : "$0") : `${cents}¢`;
    return <g transform={`translate(${cx},${y + Math.sin(t * 1.6 + cx) * 6})`} opacity={win || res < 0.5 ? 1 : 1 - 0.6 * res}>
      <circle r={r} fill="none" stroke={c} strokeWidth={2.4} />
      <circle r={r + 12} fill="none" stroke={c} strokeOpacity={0.18} strokeWidth={10} />
      {Array.from({ length: 36 }, (_, k) => { const a = (k / 36) * Math.PI * 2 + t * 0.3; return <line key={k} x1={Math.cos(a) * (r - 10)} y1={Math.sin(a) * (r - 10)} x2={Math.cos(a) * (r - 2)} y2={Math.sin(a) * (r - 2)} stroke={c} strokeOpacity={0.5} />; })}
      <text y={-r * 0.18} textAnchor="middle" fill={c} fontFamily={display} fontSize={34} letterSpacing="0.08em">{lab}</text>
      <text y={r * 0.42} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={64} fontWeight={300} style={{ fontVariantNumeric: "tabular-nums" }}>{v}</text>
    </g>; };
  return <g opacity={e}>{tok(x - r * 1.35, "YES", POS, yes, winner === "yes")}{tok(x + r * 1.35, "NO", NEG, no, winner === "no")}</g>;
};

/** Golden-angle constant + arc helper (clockwise from 12 o'clock, fractions 0..1). */
export const GA = Math.PI * (3 - Math.sqrt(5));
export const arc = (cx: number, cy: number, r: number, f0: number, f1: number) => { const a0 = -Math.PI / 2 + f0 * Math.PI * 2, a1 = -Math.PI / 2 + f1 * Math.PI * 2;
  const big = f1 - f0 > 0.5 ? 1 : 0; return `M${cx + Math.cos(a0) * r},${cy + Math.sin(a0) * r} A${r},${r} 0 ${big} 1 ${cx + Math.cos(a1) * r},${cy + Math.sin(a1) * r}`; };
/** Thin coral strike through a box centred at (x,y). */
export const Strike: React.FC<{ x: number; y: number; w: number; t: number; at: number; c?: string }> = ({ x, y, w, t, at, c = NEG }) => { const e = rp(t, at, 0.35, EIO);
  return e <= 0 ? null : <line x1={x - w / 2} y1={y + 8} x2={x - w / 2 + w * e} y2={y - 8} stroke={c} strokeWidth={5} strokeLinecap="round" />; };
