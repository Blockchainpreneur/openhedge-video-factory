// BOTS v2 · 07_markets — Upgrade 5, more markets. v1's 10 futures piling into one; Moskowitz · Ooi · Pedersen (58 instruments, Sharpe > 1);
// Hurst · Ooi · Pedersen at AQR (67 markets, 137 years, ≈ 0.4 Sharpe / market); Liu · Tsyvinski (crypto momentum); the v2 design ring of 6 asset
// classes with 1–12 month trend and a cap per class (schematic, no counts); the catches: Huang · Li · Wang · Zhou "weak", and weeks/months vs 15 min – 1 day.
// Every study number sits on a Card (PaperCard + landing value slots). No v2 result anywhere.
// Also exports helpers reused by figs/08 and figs/09: Card, cardW, SenseGlyph, SenseRow, SENSE_COL, ClockRing, WeekStrip, BidAsk, HexGlyph, Cross, Stamp, YearAxis.
import React from "react";
import { LogoAt } from "../../gpt2/media";
import { Rings } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, dr, Glow, count, TickRing, Swarm, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display } from "../../bots/motifs";
import { win } from "../../bots/figs/07";
import { PaperCard, Ladder8, QMark } from "../story";
import { SRC, EXT, SENSES } from "../data";

export { win };
const CX = 960, CY = 470;
const BLUE = "#A9C4FF";

// ───────────────────────── shared helpers ─────────────────────────

/** Card width that fits the author line and the context pill. */
export const cardW = (who: string, ctx = "", min = 520) => Math.round(Math.max(min, 28 + who.length * 15.4 + 96, 28 + ctx.length * 13.44 + 36 + 30));

/** PaperCard with its own value / caption slots so a value can LAND on a spoken word (slam) and extra slots (children) stay on the card.
 *  Card is w × 300 centred at (x, y). Children are drawn in card-local coordinates (0,0 = top-left) and fade in with the card body. */
export const Card: React.FC<{ x: number; y: number; t: number; e: number; who: string; year?: number | string; ctx?: string; col?: string; w?: number; o?: number;
  val?: string; vAt?: number; vSize?: number; cap?: string; cAt?: number; capBig?: boolean; children?: React.ReactNode }> = (p) => {
  const w = p.w ?? cardW(p.who, p.ctx); const x0 = p.x - w / 2, y0 = p.y - 150; const fill = c01(p.e * 2 - 0.6); const col = p.col ?? POS;
  const vAt = p.vAt ?? 0; const vOn = p.val !== undefined && p.t >= vAt - 0.6; const sc = p.t >= vAt ? 0.9 + 0.1 * slam(p.t, vAt) : 1;
  return <g opacity={p.o ?? 1}>
    <PaperCard x={p.x} y={p.y} t={p.t} e={p.e} who={p.who} year={p.year} ctx={p.ctx} col={col} w={w} />
    <g opacity={fill} transform={`translate(${x0},${y0})`}>
      {vOn && <g transform={`translate(28,194) scale(${sc})`}><text x={0} y={0} fill={p.t >= vAt ? col : "#fff"} fontFamily={display} fontSize={p.vSize ?? 104} fontWeight={300} letterSpacing="-0.03em" style={{ fontVariantNumeric: "tabular-nums" }}>{p.val}</text></g>}
      {p.cap && <g opacity={rp(p.t, p.cAt ?? 0, 0.4)}><text x={28} y={p.capBig ? 170 : 236} fill="#fff" fontFamily={display} fontSize={p.capBig ? 42 : 28}>{p.cap}</text></g>}
      {p.children}
    </g>
  </g>;
};

/** Thin coral ✕. */
export const Cross: React.FC<{ x: number; y: number; s?: number; e: number; c?: string }> = ({ x, y, s = 40, e, c = NEG }) => <g transform={`translate(${x},${y})`}>
  <Glow d={`M${-s},${-s} L${s},${s}`} c={c} sw={3.2} e={c01(e * 2)} /><Glow d={`M${s},${-s} L${-s},${s}`} c={c} sw={3.2} e={c01(e * 2 - 1)} /></g>;

/** Stamp ring: a word slammed inside a double ring, rotated. */
export const Stamp: React.FC<{ x: number; y: number; t: number; at: number; s: string; c?: string; r?: number; rot?: number; size?: number }> = ({ x, y, t, at, s, c = NEG, r = 150, rot = -12, size = 56 }) => {
  if (t < at) return null; const k = 0.9 + 0.1 * slam(t, at); const bw = Math.max(2 * r + 60, s.length * size * 0.66 + 70);
  return <g transform={`translate(${x},${y}) rotate(${rot}) scale(${k})`} opacity={rp(t, at, 0.15)}>
    {r > 40 && <><circle r={r} fill="rgba(4,9,13,0.55)" stroke={c} strokeWidth={4} /><circle r={r - 14} fill="none" stroke={c} strokeWidth={1.5} strokeDasharray="3 6" /></>}
    <rect x={-bw / 2} y={-size * 0.75} width={bw} height={size * 1.3} rx={10} fill="rgba(4,9,13,0.9)" stroke={c} strokeWidth={3} />
    <text y={size * 0.35} textAnchor="middle" fill={c} fontFamily={display} fontSize={size} fontWeight={500} letterSpacing="0.08em">{s}</text>
  </g>;
};

/** Small hexagon lattice (crypto glyph). */
export const HexGlyph: React.FC<{ x: number; y: number; s: number; t: number; c?: string; e?: number; o?: number; rings?: number }> = ({ x, y, s, t, c = BLUE, e = 1, o = 1, rings = 1 }) => {
  const cells: [number, number][] = [[0, 0]]; const hx = s * Math.sqrt(3);
  for (let k = 1; k <= rings; k++) for (let i = 0; i < 6 * k; i++) { const side = Math.floor(i / k), j = i % k; const a0 = (side / 6) * Math.PI * 2 + Math.PI / 6, a1 = ((side + 1) / 6) * Math.PI * 2 + Math.PI / 6;
    const p0 = [Math.cos(a0) * hx * k, Math.sin(a0) * hx * k], p1 = [Math.cos(a1) * hx * k, Math.sin(a1) * hx * k]; cells.push([lerp(p0[0], p1[0], j / k), lerp(p0[1], p1[1], j / k)]); }
  return <g transform={`translate(${x},${y})`} opacity={o}>{cells.map(([cx, cy], i) => { const q = Math.hypot(cx, cy) / (hx * rings + 1); const ee = c01((e * 1.5 - q) * 2.5);
    const d = Array.from({ length: 7 }, (_, k) => { const a = (k / 6) * Math.PI * 2; return `${k ? "L" : "M"}${(cx + Math.cos(a) * s * 0.96).toFixed(1)},${(cy + Math.sin(a) * s * 0.96).toFixed(1)}`; }).join(" ");
    return <g key={i} opacity={0.55 + 0.45 * Math.sin(t * 2 + i * 0.9)}>{dr(d, ee, c, 1.6)}</g>; })}</g>;
};

export const SENSE_COL = [TEAL, LILAC, C.peach, GOLD, POS, BLUE];

/** The six sense glyphs (carry · positioning · volatility · Fed calendar · order flow · crypto). Geometry only. */
export const SenseGlyph: React.FC<{ k: number; x: number; y: number; s?: number; t: number; c?: string; o?: number; e?: number }> = ({ k, x, y, s = 40, t, c, o = 1, e = 1 }) => {
  const col = c ?? SENSE_COL[k]; let g: React.ReactNode = null;
  if (k === 0) { // carry: two stacked term-structure arcs + front / next dots
    const q = (u: number, dy: number) => { const P0 = [-s, s * 0.35 + dy], P1 = [0, -s * 0.3 + dy], P2 = [s, -s * 0.05 + dy]; const a = (1 - u) * (1 - u), b = 2 * u * (1 - u), cc = u * u; return [a * P0[0] + b * P1[0] + cc * P2[0], a * P0[1] + b * P1[1] + cc * P2[1]]; };
    const arc = (dy: number) => `M${-s},${s * 0.35 + dy} Q0,${-s * 0.3 + dy} ${s},${-s * 0.05 + dy}`; const f = q(0.2, 0), n = q(0.5, 0);
    g = <g>{dr(arc(s * 0.25), e, col, 2.2)}<g opacity={0.45}>{dr(arc(-s * 0.3), e, col, 1.6)}</g>
      <circle cx={f[0]} cy={f[1] + s * 0.25} r={s * 0.12} fill={col} /><circle cx={n[0]} cy={n[1] + s * 0.25} r={s * 0.12} fill="none" stroke={col} strokeWidth={2} /></g>;
  } else if (k === 1) { // positioning: two opposed half-rings (long / short)
    const b = s * 0.08 * Math.sin(t * 2);
    g = <g>{dr(`M${-s * 0.85},${-s * 0.1 - b} A${s * 0.85},${s * 0.85} 0 0 1 ${s * 0.85},${-s * 0.1 - b}`, e, POS, 2.4)}{dr(`M${s * 0.85},${s * 0.1 + b} A${s * 0.85},${s * 0.85} 0 0 1 ${-s * 0.85},${s * 0.1 + b}`, e, NEG, 2.4)}
      <line x1={-s} x2={s} y1={0} y2={0} stroke={col} strokeWidth={1.2} strokeOpacity={0.6} /></g>;
  } else if (k === 2) { // volatility: nested sine envelope
    const N = 40; const env = (sg: number) => Array.from({ length: N + 1 }, (_, i) => { const u = i / N; return `${i ? "L" : "M"}${(-s + 2 * s * u).toFixed(1)},${(sg * s * 0.62 * Math.sin(Math.PI * u)).toFixed(1)}`; }).join(" ");
    const sine = Array.from({ length: N + 1 }, (_, i) => { const u = i / N; return `${i ? "L" : "M"}${(-s + 2 * s * u).toFixed(1)},${(s * 0.55 * Math.sin(Math.PI * u) * Math.sin(u * 14 + t * 3)).toFixed(1)}`; }).join(" ");
    g = <g><g opacity={0.5}>{dr(env(1), e, col, 1.4)}{dr(env(-1), e, col, 1.4)}</g>{dr(sine, e, col, 2.2)}</g>;
  } else if (k === 3) { // Fed calendar: 8-tick year ring
    g = <g transform={`rotate(${t * 6})`}><circle r={s * 0.78} fill="none" stroke={col} strokeWidth={1.6} pathLength={1} strokeDasharray={`${e} 1`} />
      {Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * s * 0.62} y1={Math.sin(a) * s * 0.62} x2={Math.cos(a) * s * 1.02} y2={Math.sin(a) * s * 1.02} stroke={col} strokeWidth={2.4} opacity={c01(e * 8 - i)} strokeLinecap="round" />; })}</g>;
  } else if (k === 4) { // order flow: mirrored bid / ask tick ladder
    g = <g>{Array.from({ length: 6 }, (_, i) => { const yy = -s * 0.75 + i * s * 0.3; const l = s * (0.35 + 0.5 * (0.5 + 0.5 * Math.sin(t * 3.1 + i * 1.7))), r = s * (0.35 + 0.5 * (0.5 + 0.5 * Math.sin(t * 2.6 + i * 2.3 + 1)));
      return <g key={i} opacity={e}><line x1={-4} x2={-4 - l} y1={yy} y2={yy} stroke={POS} strokeWidth={2.6} strokeLinecap="round" /><line x1={4} x2={4 + r} y1={yy} y2={yy} stroke={NEG} strokeWidth={2.6} strokeLinecap="round" /></g>; })}
      <line x1={0} x2={0} y1={-s * 0.95} y2={s * 0.95} stroke={col} strokeWidth={1.2} strokeOpacity={0.7} /></g>;
  } else { g = <HexGlyph x={0} y={0} s={s * 0.36} t={t} c={col} e={e} />; }
  return <g transform={`translate(${x},${y})`} opacity={o}>{g}</g>;
};

/** Row of the 6 sense slots along the top; `cur` (0..5) lit from `at` (local s); earlier ones dim-done; later ones dashed. */
export const SenseRow: React.FC<{ t: number; cur: number; at?: number; y?: number; o?: number }> = ({ t, cur, at = 0, y = 104, o = 1 }) => <g opacity={o}>
  {SENSES.map((L, i) => { const x = 330 + i * 252; const lit = i === cur ? rp(t, at, 0.5) : 0; const done = i < cur; const e = rp(t, 0.04 * i, 0.4); const col = SENSE_COL[i];
    return <g key={L} opacity={e} transform={`translate(0,${(1 - e) * -20})`}>
      <circle cx={x} cy={y} r={38} fill="rgba(4,9,13,0.5)" stroke={lit > 0 ? col : W(done ? 0.4 : 0.22)} strokeWidth={lit > 0 ? 2.6 : 1.2} strokeDasharray={lit > 0 || done ? undefined : "2 6"} />
      {lit > 0 && [0, 1].map((j) => { const ph = ((t * 0.7) + j / 2) % 1; return <circle key={j} cx={x} cy={y} r={38 + ph * 34} fill="none" stroke={col} strokeOpacity={0.4 * (1 - ph) * lit} strokeWidth={1.5} />; })}
      <SenseGlyph k={i} x={x} y={y} s={22} t={t} c={lit > 0 ? col : W(done ? 0.6 : 0.32)} />
      <Lb x={x} y={y + 74} s={L} size={26} c={lit > 0 ? "#fff" : W(done ? 0.6 : 0.4)} />
      {lit > 0 && <line x1={x - 70 * lit} x2={x + 70 * lit} y1={y + 88} y2={y + 88} stroke={col} strokeWidth={2.4} strokeLinecap="round" />}
    </g>; })}
</g>;

/** Clock ring: n ticks, a hand turning at `rate` turns / s, optional pill label under it. */
export const ClockRing: React.FC<{ x: number; y: number; r: number; t: number; e?: number; n?: number; major?: number; rate?: number; c?: string; lab?: string; labAt?: number; labBg?: string; o?: number; dashed?: boolean }> =
  ({ x, y, r, t, e = 1, n = 12, major = 3, rate = 0.1, c = "#fff", lab, labAt = 0, labBg, o = 1, dashed }) => {
  const a = -Math.PI / 2 + t * rate * Math.PI * 2;
  return <g opacity={o}>
    <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.4)" stroke={c} strokeWidth={2} pathLength={1} strokeDasharray={dashed ? "0.01 0.02" : `${c01(e)} 1`} strokeOpacity={0.85} />
    <circle cx={x} cy={y} r={r + 10} fill="none" stroke={c} strokeOpacity={0.12} strokeWidth={10} />
    {Array.from({ length: n }, (_, i) => { const aa = (i / n) * Math.PI * 2; const L = i % major === 0 ? 16 : 8; return <line key={i} x1={x + Math.cos(aa) * (r - L)} y1={y + Math.sin(aa) * (r - L)} x2={x + Math.cos(aa) * r} y2={y + Math.sin(aa) * r} stroke={c} strokeWidth={i % major === 0 ? 2 : 1.1} opacity={c01(e * n - i)} />; })}
    <line x1={x} y1={y} x2={x + Math.cos(a) * r * 0.78 * c01(e)} y2={y + Math.sin(a) * r * 0.78 * c01(e)} stroke={c} strokeWidth={3} strokeLinecap="round" />
    <circle cx={x} cy={y} r={6} fill={c} />
    {lab && <g opacity={rp(t, labAt, 0.4)} transform={`translate(0,${(1 - rp(t, labAt, 0.5)) * 20})`}><Pill x={x} y={y + r + 56} s={lab} size={30} bg={labBg} /></g>}
  </g>;
};

/** Mon–Fri week strip of cells; hl[i] = { at, c, lab } lights day i at local `at` with an optional label under it. */
export const WeekStrip: React.FC<{ x: number; y: number; t: number; e?: number; cw?: number; hl?: Record<number, { at: number; c: string; lab?: string }> }> = ({ x, y, t, e = 1, cw = 170, hl = {} }) => {
  const D = ["Mon", "Tue", "Wed", "Thu", "Fri"]; const x0 = x - (cw * 5) / 2;
  return <g>{D.map((d, i) => { const h = hl[i]; const on = h ? rp(t, h.at, 0.4) : 0; const ee = c01(e * 5 - i); const cx = x0 + cw * (i + 0.5);
    return <g key={d} opacity={ee}>
      <rect x={x0 + cw * i + 8} y={y - 50} width={cw - 16} height={100} rx={14} fill={on > 0 ? "rgba(4,9,13,0.7)" : "rgba(4,9,13,0.4)"} stroke={on > 0 ? h!.c : W(0.3)} strokeWidth={on > 0 ? 3 : 1.3} />
      <Lb x={cx} y={y + 12} s={d} size={36} c={on > 0 ? h!.c : W(0.6)} />
      {h?.lab && <g opacity={on} transform={`translate(0,${(1 - on) * 16})`}><Pill x={cx} y={y + 96} s={h.lab} size={28} bg={h.c} /></g>}
    </g>; })}</g>;
};

/** Mirrored bid / ask ladder (order book): rows of mint (bid) and coral (ask) bars that flicker. Geometry only; tilt > 0 = bids heavier. */
export const BidAsk: React.FC<{ x: number; y: number; t: number; e?: number; rows?: number; gap?: number; L?: number; tilt?: number; o?: number }> = ({ x, y, t, e = 1, rows = 11, gap = 30, L = 220, tilt = 0, o = 1 }) =>
  <g opacity={o}>{Array.from({ length: rows }, (_, i) => { const yy = y + (i - (rows - 1) / 2) * gap; const n1 = 0.5 + 0.5 * Math.sin(t * 3.3 + i * 1.9), n2 = 0.5 + 0.5 * Math.sin(t * 2.7 + i * 2.6 + 1.3);
    const l = L * (0.25 + 0.6 * n1) * (1 + tilt), r = L * (0.25 + 0.6 * n2) * (1 - tilt * 0.6); const ee = c01(e * rows - i * 0.6);
    return <g key={i} opacity={ee}><line x1={x - 8} x2={x - 8 - l * ee} y1={yy} y2={yy} stroke={POS} strokeWidth={6} strokeLinecap="round" strokeOpacity={0.85} />
      <line x1={x + 8} x2={x + 8 + r * ee} y1={yy} y2={yy} stroke={NEG} strokeWidth={6} strokeLinecap="round" strokeOpacity={0.85} /></g>; })}
    <line x1={x} x2={x} y1={y - rows * gap / 2 - 10} y2={y + rows * gap / 2 + 10} stroke={W(0.6)} strokeWidth={1.4} /></g>;

/** Year axis with one tick per year from `from` to `to`; ticks light left→right from b0 to b1; years ≥ `cut` turn `cutC`. */
export const YearAxis: React.FC<{ x0: number; x1: number; y: number; t: number; from: number; to: number; e?: number; b0?: number; b1?: number; c?: string; cut?: number; cutAt?: number; cutC?: string; labs?: number[] }> =
  ({ x0, x1, y, t, from, to, e = 1, b0 = 0, b1 = 0, c = POS, cut, cutAt = 1e9, cutC = NEG, labs }) => {
  const n = to - from + 1; const lit = b1 > b0 ? Math.round(n * c01((t - b0) / (b1 - b0))) : (t >= b0 ? n : 0); const cutOn = rp(t, cutAt, 0.5);
  return <g>
    <line x1={x0 - 10} x2={lerp(x0 - 10, x1 + 10, c01(e))} y1={y} y2={y} stroke={W(0.55)} strokeWidth={1.5} />
    {Array.from({ length: n }, (_, i) => { const yr = from + i; const xx = lerp(x0, x1, n > 1 ? i / (n - 1) : 0); const major = yr % 10 === 0; const on = i < lit; const isCut = cut !== undefined && yr > cut;
      const col = isCut && cutOn > 0 ? cutC : on ? c : W(0.35);
      return <line key={i} x1={xx} x2={xx} y1={y} y2={y - (major ? 22 : 11) - (isCut ? 10 * cutOn : 0)} stroke={col} strokeWidth={major ? 2 : 1.2} opacity={c01(e * n - i)} />; })}
    {(labs ?? [from, to]).map((yr) => <Lb key={yr} x={lerp(x0, x1, (yr - from) / (to - from))} y={y + 46} s={String(yr)} size={30} c={cut !== undefined && yr > cut && cutOn > 0 ? cutC : W(0.8)} o={c01(e * 2)} />)}
  </g>;
};

// ───────────────────────── act 07 figures ─────────────────────────

/** r · Ladder8 step 5. */
export const Ladder07: React.FC<{ t: number }> = ({ t }) => <Ladder8 t={t} step={5} />;

/** ten/pile · v1's 10 futures on an orbit; "10" lands on "ten"; dots pile into ONE market on "piled" (the v1 monoculture); trend tick on "trended". */
export const Markets07: React.FC<{ t: number; bTen: number; bPile: number; bTrend: number }> = ({ t, bTen, bPile, bTrend }) => {
  const M = SRC.markets; const rx = 640, ry = 270; const rot = t * 0.05; const tgt = 0;
  const pos = (i: number) => { const a = -Math.PI / 2 + (i / M.length) * Math.PI * 2 + rot; return [CX + Math.cos(a) * rx, CY + Math.sin(a) * ry] as const; };
  const pile = rp(t, bPile, 1.4, EIO); const tp = pos(tgt);
  return <Svg>
    <ellipse cx={CX} cy={CY} rx={rx} ry={ry} fill="none" stroke={W(0.22)} strokeWidth={1.2} strokeDasharray="2 8" />
    <TickRing x={CX} y={CY} r={150} t={t} n={136} major={17} c={W(0.3)} e={rp(t, 0, 0.8)} spin={6} />
    <g opacity={rp(t, 0, 0.4)}><Pill x={CX} y={100} s="v1 · 2020 – 2025" size={30} /></g>
    {Array.from({ length: 140 }, (_, j) => { const i = j % M.length; const p = pos(i); const ph = j * 2.399; const jit = 50 + (j % 7) * 6;
      const sx = p[0] + Math.cos(ph + t * 0.6) * jit, sy = p[1] + Math.sin(ph + t * 0.6) * jit * 0.6; const k = c01(pile * 1.3 - (j % 20) * 0.015);
      const ex = tp[0] + Math.cos(ph) * (18 + (j % 9) * 5), ey = tp[1] + 34 + Math.abs(Math.sin(ph)) * 30;
      return <circle key={j} cx={lerp(sx, ex, k)} cy={lerp(sy, ey, k)} r={2.6} fill={k > 0.5 ? POS : W(0.7)} opacity={rp(t, 0.2 + (j % 10) * 0.08, 0.4) * (0.45 + 0.4 * k)} />; })}
    {M.map((m, i) => { const p = pos(i); const e = rp(t, lerp(0.15, bTen, i / (M.length - 1)), 0.4); const hit = i === tgt && pile > 0.6;
      return <g key={m} opacity={e * (pile > 0 && i !== tgt ? 1 - 0.55 * pile : 1)} transform={`translate(0,${(1 - e) * 24})`}><Pill x={p[0]} y={p[1]} s={m} size={hit ? 34 : 28} bg={hit ? POS : undefined} /></g>; })}
    {pile > 0.6 && <Rings x={tp[0]} y={tp[1]} t={t} at={bPile + 0.9} c={POS} R={220} n={2} />}
    {t >= bTrend && <g transform={`translate(${tp[0] + 150},${tp[1] - 10})`}>{dr("M0,30 L22,14 L38,20 L64,-14", rp(t, bTrend, 0.5), POS, 3)}{dr("M50,-14 H64 V0", rp(t, bTrend + 0.3, 0.3), POS, 3)}</g>}
    <g transform={`translate(${CX},${CY + 40}) scale(${t >= bTen ? 0.9 + 0.1 * slam(t, bTen) : 1})`} opacity={rp(t, 0.1, 0.3) * (1 - 0.6 * pile)}>
      <Big x={0} y={0} s={String(Math.round(count(t, 0.2, Math.max(0.3, bTen - 0.2), 10)))} size={130} c={t >= bTen ? "#fff" : W(0.7)} /></g>
    <g opacity={rp(t, bTen, 0.4) * (1 - 0.6 * pile)}><Lb x={CX} y={CY + 92} s="futures" size={32} c={W(0.8)} /></g>
    <g opacity={rp(t, bPile + 0.6, 0.4)}><Pill x={CX} y={CY + 330} s="all into one" size={30} bg={NEG} /></g>
  </Svg>;
};

/** mop/each/sr · Moskowitz · Ooi · Pedersen 2012: "58" lands on "fifty-eight"; a 58-tick ring lights one by one ("every one");
 *  the 58 ticks fold into ONE diversified dot on "Diversified"; "Sharpe > 1" pill lands ON the card on "one". */
export const Mop07: React.FC<{ t: number; b58: [number, number]; bEach: number; bEvery: number; bDiv: number; bSr: number }> = ({ t, b58, bEach, bEvery, bDiv, bSr }) => {
  const E = EXT.mop; const cx = 1290, cy = 430; const w = cardW(E.who, E.ctx); const x0 = cx - w / 2, y0 = cy - 150;
  const rx = 500, ry = 470, R = 240; const n = E.instruments; const ring = rp(t, b58[1] - 0.2, 0.8); const lit = Math.round(n * c01((t - bEach) / Math.max(0.3, bEvery - bEach)));
  const fold = rp(t, bDiv, 1.0, EIO); const v = count(t, b58[0], Math.max(0.3, b58[1] - b58[0]), n);
  return <Svg>
    <TickRing x={rx} y={ry} r={R + 70} t={t} n={120} major={10} c={W(0.22)} e={rp(t, 0, 1)} spin={-3} />
    <circle cx={rx} cy={ry} r={R} fill="none" stroke={W(0.25)} strokeWidth={1.2} strokeDasharray="2 7" opacity={ring} />
    {Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + (i / n) * Math.PI * 2; const on = i < lit; const ee = c01(ring * n * 1.2 - i * 1.2);
      const x1 = rx + Math.cos(a) * R, y1 = ry + Math.sin(a) * R, x2 = rx + Math.cos(a) * (R + (on ? 26 : 14)), y2 = ry + Math.sin(a) * (R + (on ? 26 : 14));
      return <g key={i} opacity={ee}>
        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={on ? POS : W(0.5)} strokeWidth={on ? 3 : 1.4} strokeLinecap="round" />
        {on && <circle cx={x2} cy={y2} r={3.5} fill={POS} />}
        {fold > 0 && <line x1={x1} y1={y1} x2={lerp(x1, rx, fold)} y2={lerp(y1, ry, fold)} stroke={POS} strokeWidth={1} strokeOpacity={0.45} />}
      </g>; })}
    {fold > 0 && <><circle cx={rx} cy={ry} r={8 + 26 * fold + 3 * Math.sin(t * 4)} fill={POS} fillOpacity={0.9} /><Rings x={rx} y={ry} t={t} at={bDiv + 0.9} c={POS} R={200} n={2} /></>}
    <g opacity={win(t, bEach + 0.2, bDiv)}><Big x={rx} y={ry + 30} s={String(lit)} size={110} c={POS} /></g>
    <g opacity={rp(t, bEvery, 0.4)} transform={`translate(0,${(1 - rp(t, bEvery, 0.5)) * 20})`}><Pill x={rx} y={ry + R + 100} s={fold > 0.5 ? "diversified" : "every one"} size={32} bg={POS} /></g>
    {ring > 0 && <line x1={rx + R + 40} y1={ry} x2={lerp(rx + R + 40, x0 - 10, ring)} y2={lerp(ry, y0 + 160, ring)} stroke={POS} strokeWidth={1.4} strokeDasharray="4 6" strokeOpacity={0.7} />}
    <Card x={cx} y={cy} t={t} e={rp(t, 0, 0.9)} who={E.who} year={E.year} ctx={E.ctx} w={w} val={String(Math.round(v))} vAt={b58[1]} cap="instruments" cAt={b58[1]}>
      {t >= bSr - 0.4 && <g transform={`translate(${w - 150},176) scale(${t >= bSr ? 0.9 + 0.1 * slam(t, bSr) : rp(t, bSr - 0.4, 0.4)})`}><Pill x={0} y={0} s={`Sharpe ${E.sharpe}`} size={36} bg={POS} /></g>}
    </Card>
    {t >= bSr && <Rings x={x0 + w - 150} y={y0 + 176} t={t} at={bSr} c={POS} R={200} n={2} />}
    <g opacity={rp(t, 0.6, 0.5)}><Pill x={cx} y={cy + 230} s="time-series momentum" size={28} /></g>
  </Svg>;
};

/** aqr/m67/y137/s04 · AQR logo; Hurst · Ooi · Pedersen 2017 card with three slots: 67 markets (roll), 137 years (roll), ≈ 0.4 Sharpe / market;
 *  a 67-dot ring lights with the 67 counter; a 1880 → 2016 axis with 137 year ticks lights with the 137 counter. */
export const Aqr07: React.FC<{ t: number; bLogo: number; b1880: number; m67: [number, number]; y137: [number, number]; s04: [number, number] }> = ({ t, bLogo, b1880, m67, y137, s04 }) => {
  const E = EXT.hop; const cx = 1230, cy = 420, w = 800; const x0 = cx - w / 2, y0 = cy - 150;
  const v67 = count(t, m67[0], m67[1] - m67[0], E.markets), v137 = count(t, y137[0], y137[1] - y137[0], E.years);
  const rx = 420, ry = 430, R = 200; const lit67 = Math.round(v67); const slot = (at: number) => (t >= at ? 0.9 + 0.1 * slam(t, at) : 1);
  const vs = (txt: string, x: number, at0: number, at1: number, lab: string) => t >= at0 - 0.1 && <g>
    <g transform={`translate(${x},194) scale(${slot(at1)})`}><text fill={t >= at1 ? POS : "#fff"} fontFamily={display} fontSize={92} fontWeight={300} letterSpacing="-0.03em" style={{ fontVariantNumeric: "tabular-nums" }}>{txt}</text></g>
    <text x={x} y={236} fill="#fff" fontFamily={display} fontSize={28} opacity={rp(t, at0, 0.4)}>{lab}</text></g>;
  return <>
    <Svg>
      <TickRing x={rx} y={ry} r={R + 60} t={t} n={120} major={10} c={W(0.2)} e={rp(t, 0, 1)} spin={3} />
      <circle cx={rx} cy={ry} r={R} fill="none" stroke={W(0.25)} strokeDasharray="2 7" strokeWidth={1.2} opacity={rp(t, 0.3, 0.5)} />
      {Array.from({ length: E.markets }, (_, i) => { const a = -Math.PI / 2 + (i / E.markets) * Math.PI * 2 + t * 0.03; const on = i < lit67;
        return <circle key={i} cx={rx + Math.cos(a) * R} cy={ry + Math.sin(a) * R} r={on ? 5.5 : 2.5} fill={on ? POS : W(0.4)} opacity={rp(t, 0.3, 0.5)} />; })}
      <g opacity={rp(t, m67[0], 0.4)}><Big x={rx} y={ry + 36} s={String(lit67)} size={110} c={t >= m67[1] ? POS : "#fff"} /><Lb x={rx} y={ry + 84} s="markets" size={30} c={W(0.75)} /></g>
      {t >= m67[1] && <Rings x={rx} y={ry} t={t} at={m67[1]} c={POS} R={220} n={2} />}
      <YearAxis x0={200} x1={1720} y={800} t={t} from={E.from} to={E.to} e={rp(t, b1880, 0.8)} b0={y137[0]} b1={y137[1]} c={GOLD} labs={[E.from, 1900, 1950, 2000, E.to]} />
      {t >= b1880 && <g transform={`translate(200,${760}) scale(${0.9 + 0.1 * slam(t, b1880)})`} opacity={rp(t, b1880, 0.2)}><Pill x={0} y={-40} s={String(E.from)} size={34} bg={GOLD} /></g>}
      <Card x={cx} y={cy} t={t} e={rp(t, 0, 0.9)} who={`${E.who} (${E.firm})`} year={E.year} ctx={E.ctx} w={w}>
        {vs(String(Math.round(v67)), 28, m67[0], m67[1], "markets")}
        {vs(String(Math.round(v137)), 270, y137[0], y137[1], "years")}
        {vs(`≈ ${E.sharpe}`, 520, s04[0], s04[1], "Sharpe / market")}
      </Card>
      {t >= y137[1] && <Rings x={x0 + 340} y={y0 + 160} t={t} at={y137[1]} c={POS} R={200} n={2} />}
      {t >= s04[1] && <Rings x={x0 + 620} y={y0 + 160} t={t} at={s04[1]} c={POS} R={200} n={2} />}
    </Svg>
    <LogoAt slug="aqr-capital" t={t} at={bLogo} x={1230} y={170} h={70} label="AQR researchers" />
  </>;
};

/** crypto/lt/coins · hex lattice; Liu · Tsyvinski card "strong momentum" (daily / weekly); Bitcoin · Ripple · Ethereum land on their words. */
export const Crypto07: React.FC<{ t: number; bLt: number; bStrong: number; bBtc: number; bXrp: number; bEth: number }> = ({ t, bLt, bStrong, bBtc, bXrp, bEth }) => {
  const E = EXT.lt; const lx = 470, ly = 420; const coins: [number, number][] = [[260, bBtc], [470, bXrp], [680, bEth]];
  return <>
    <Svg>
      <HexGlyph x={lx} y={ly} s={58} t={t} e={rp(t, 0, 1.2)} rings={2} />
      <circle cx={lx} cy={ly} r={330} fill="none" stroke={BLUE} strokeOpacity={0.3} strokeWidth={1.2} strokeDasharray="2 8" transform={`rotate(${t * 8} ${lx} ${ly})`} />
      <g opacity={rp(t, 0, 0.4)}><Pill x={lx} y={110} s="crypto" size={34} bg={BLUE} /></g>
      {coins.map(([x, at], i) => { const e = rp(t, at, 0.5); return e > 0 && <g key={i} opacity={e}>
        <path d={`M${x},${700} Q${(x + lx) / 2},${600} ${lx},${ly + 120}`} fill="none" stroke={BLUE} strokeWidth={1.4} strokeDasharray="4 6" pathLength={1} />
        <circle cx={x} cy={760} r={62 + 4 * Math.sin(t * 3 + i)} fill="none" stroke={BLUE} strokeOpacity={0.5} strokeWidth={1.5} />
        {t >= at && <Rings x={x} y={760} t={t} at={at} c={BLUE} R={120} n={2} />}
      </g>; })}
      <g opacity={rp(t, bXrp, 0.4)}><Pill x={470} y={760} s="Ripple" size={30} /></g>
      <Card x={1300} y={430} t={t} e={rp(t, bLt, 0.9)} who={E.who} ctx={E.ctx} cap="strong momentum" cAt={bStrong} capBig />
      <g opacity={rp(t, bLt + 0.4, 0.4)}><Pill x={1300} y={660} s="time-series momentum" size={28} /></g>
    </Svg>
    <LogoAt slug="bitcoin" t={t} at={bBtc} x={260} y={760} h={74} />
    <LogoAt slug="ethereum" t={t} at={bEth} x={680} y={760} h={84} />
  </>;
};

const SECT = ["rates", "currencies", "energy", "metals", "grains", "crypto"];
/** v2/slow/cap · v2 DESIGN (schematic): 6 asset-class sectors light on their words; a 1–12 month dial on "one-to-twelve-month"; a cap bar on every sector on "cap". */
export const Sectors07: React.FC<{ t: number; bs: number[]; bSlow: number; bTrend: number; bCap: number; bClass: number }> = ({ t, bs, bSlow, bTrend, bCap, bClass }) => {
  const sx = 690, sy = 480, R = 240; const cap = rp(t, bCap, 0.8);
  const arc = (a0: number, a1: number, r: number) => `M${sx + Math.cos(a0) * r},${sy + Math.sin(a0) * r} A${r},${r} 0 0 1 ${sx + Math.cos(a1) * r},${sy + Math.sin(a1) * r}`;
  const mx = 1440, my = 440, mr = 150;
  return <Svg>
    {Array.from({ length: 15 }, (_, i) => <line key={`h${i}`} x1={120} x2={1800} y1={120 + i * 52} y2={120 + i * 52} stroke={TEAL} strokeOpacity={0.06 + 0.03 * Math.sin(t * 1.5 + i)} strokeWidth={1} />)}
    {Array.from({ length: 33 }, (_, i) => <line key={`v${i}`} x1={120 + i * 52} x2={120 + i * 52} y1={120} y2={848} stroke={TEAL} strokeOpacity={0.06 + 0.03 * Math.sin(t * 1.3 + i * 0.7)} strokeWidth={1} />)}
    <g opacity={rp(t, 0, 0.4)}><rect x={sx - 110} y={sy - 40} width={220} height={80} rx={40} fill="rgba(4,9,13,0.8)" stroke="#fff" strokeWidth={2} strokeDasharray="6 6" />
      <Lb x={sx} y={sy + 13} s="v2 design" size={34} c="#fff" /></g>
    <TickRing x={sx} y={sy} r={R - 70} t={t} n={72} major={12} c={W(0.25)} e={rp(t, 0, 0.8)} spin={-4} />
    {SECT.map((L, i) => { const a0 = -Math.PI / 2 + (i / 6) * Math.PI * 2 + 0.06, a1 = a0 + Math.PI / 3 - 0.12, am = (a0 + a1) / 2; const on = rp(t, bs[i], 0.5); const col = i === 5 ? BLUE : POS;
      const ci = rp(t, bCap + i * 0.12, 0.4);
      return <g key={L}>
        <path d={arc(a0, a1, R)} fill="none" stroke={W(0.22)} strokeWidth={1.4} strokeDasharray="3 7" />
        {on > 0 && <Glow d={arc(a0, a1, R)} c={col} sw={4} e={on} />}
        <g opacity={0.25 + 0.75 * on} transform={`translate(${sx + Math.cos(am) * (R + 92)},${sy + Math.sin(am) * (R + 92) + 10}) scale(${on > 0 && t < bs[i] + 0.5 ? 0.9 + 0.1 * slam(t, bs[i]) : 1})`}><Lb x={0} y={0} s={L} size={34} c={on > 0 ? "#fff" : W(0.5)} /></g>
        {ci > 0 && <g opacity={ci}><path d={arc(a0 + 0.12, a1 - 0.12, R + 34)} fill="none" stroke={GOLD} strokeWidth={3} strokeLinecap="round" />
          {[a0 + 0.12, a1 - 0.12].map((a, j) => <line key={j} x1={sx + Math.cos(a) * (R + 22)} y1={sy + Math.sin(a) * (R + 22)} x2={sx + Math.cos(a) * (R + 46)} y2={sy + Math.sin(a) * (R + 46)} stroke={GOLD} strokeWidth={2.4} />)}</g>}
      </g>; })}
    {/* 1–12 month dial */}
    <g opacity={rp(t, bSlow, 0.5)}>
      <circle cx={mx} cy={my} r={mr} fill="rgba(4,9,13,0.5)" stroke={W(0.35)} strokeWidth={1.4} />
      {Array.from({ length: 12 }, (_, i) => { const a = -Math.PI / 2 + (i / 12) * Math.PI * 2; const on = rp(t, bTrend - 0.3 + i * 0.07, 0.25);
        return <g key={i}><line x1={mx + Math.cos(a) * (mr - 30)} y1={my + Math.sin(a) * (mr - 30)} x2={mx + Math.cos(a) * mr} y2={my + Math.sin(a) * mr} stroke={on > 0 ? TEAL : W(0.35)} strokeWidth={on > 0 ? 4 : 1.4} strokeLinecap="round" />
          {(i === 0 || i === 11) && <Lb x={mx + Math.cos(a) * (mr + 34)} y={my + Math.sin(a) * (mr + 34) + 10} s={String(i + 1)} size={28} c={on > 0 ? TEAL : W(0.5)} />}</g>; })}
      <line x1={mx} y1={my} x2={mx + Math.cos(-Math.PI / 2 + t * 0.8) * (mr - 40)} y2={my + Math.sin(-Math.PI / 2 + t * 0.8) * (mr - 40)} stroke={TEAL} strokeWidth={3} strokeLinecap="round" />
      <circle cx={mx} cy={my} r={6} fill={TEAL} />
      <g opacity={rp(t, bTrend, 0.4)}><Pill x={mx} y={my + mr + 70} s="1–12 month trend" size={32} bg={TEAL} /></g>
    </g>
    <g opacity={rp(t, bClass, 0.4)} transform={`translate(0,${(1 - rp(t, bClass, 0.5)) * 20})`}><Pill x={mx} y={my + mr + 160} s="cap per asset class" size={32} bg={GOLD} /></g>
    {t >= bCap && <Rings x={sx} y={sy} t={t} at={bCap} c={GOLD} R={340} n={2} />}
    <g opacity={0.5 * rp(t, 0.4, 0.4)}><Lb x={sx} y={sy + 90} s="no result yet" size={26} c={W(0.7)} /></g>
  </Svg>;
};

/** catch/huang/weak · "2 catches" (catch 1 lit); Huang · Li · Wang · Zhou 2020 card (coral edge) with the quote; a lens scans market by market;
 *  "weak" slams coral and a crack runs through the card on "weak". */
export const Huang07: React.FC<{ t: number; bHuang: number; bMkt: number; bCalled: number; bWeak: number }> = ({ t, bHuang, bMkt, bCalled, bWeak }) => {
  const E = EXT.hlwz; const cx = 1260, cy = 430; const w = cardW(E.who, E.ctx, 600); const x0 = cx - w / 2, y0 = cy - 150;
  const n = 40, ax0 = 150, ax1 = 790, ay = 400; const scan = c01((t - bMkt) / 1.6); const lensX = lerp(ax0, ax1, scan);
  const crack = rp(t, bWeak, 0.35, EIO); const shake = t >= bWeak && t < bWeak + 0.4 ? Math.sin(t * 90) * 6 * (1 - (t - bWeak) / 0.4) : 0;
  return <Svg>
    {[0, 1].map((k) => { const x = 880 + k * 160; const on = k === 0 ? rp(t, bHuang - 0.6, 0.4) : 0;
      return <g key={k} opacity={rp(t, 0.1 + k * 0.2, 0.4)}><circle cx={x} cy={110} r={40} fill="none" stroke={NEG} strokeWidth={on > 0 ? 3 : 1.4} strokeDasharray={on > 0 ? undefined : "3 6"} />
        <Lb x={x} y={122} s={String(k + 1)} size={36} c={on > 0 ? NEG : W(0.5)} /></g>; })}
    <g opacity={rp(t, 0, 0.4)}><Lb x={960} y={200} s="catches" size={30} c={W(0.7)} /></g>
    {/* market by market */}
    <line x1={ax0 - 20} x2={ax1 + 20} y1={ay} y2={ay} stroke={W(0.4)} strokeWidth={1.2} opacity={rp(t, bHuang, 0.5)} />
    {Array.from({ length: n }, (_, i) => { const x = lerp(ax0, ax1, i / (n - 1)); const passed = t >= bMkt && x < lensX; const h = 24 + 14 * Math.sin(i * 1.3);
      return <line key={i} x1={x} x2={x} y1={ay} y2={ay - h * (passed ? 0.45 : 1)} stroke={passed ? NEG : POS} strokeOpacity={passed ? 0.75 : 0.55} strokeWidth={2} opacity={rp(t, bHuang + i * 0.01, 0.3)} />; })}
    {t >= bMkt && scan < 1 && <g><circle cx={lensX} cy={ay - 10} r={54} fill="none" stroke="#fff" strokeWidth={2.2} /><line x1={lensX + 38} y1={ay + 28} x2={lensX + 70} y2={ay + 60} stroke="#fff" strokeWidth={3} strokeLinecap="round" /></g>}
    <g opacity={rp(t, bMkt, 0.4)}><Pill x={(ax0 + ax1) / 2} y={ay + 110} s="market by market" size={30} /></g>
    {t >= bWeak && <g transform={`translate(470,${700}) scale(${0.9 + 0.1 * slam(t, bWeak)})`}><Big x={0} y={0} s="weak" size={150} c={NEG} /></g>}
    {t >= bWeak && <Rings x={470} y={650} t={t} at={bWeak} c={NEG} R={260} n={3} />}
    <g transform={`translate(${shake},0)`}>
      <Card x={cx} y={cy} t={t} e={rp(t, bHuang, 0.9)} who={E.who} year={E.year} ctx={E.ctx} col={NEG} w={w}>
        <g opacity={rp(t, bCalled, 0.4)}>
          <text x={28} y={150} fill="#fff" fontFamily={display} fontSize={42} fontWeight={300}>“evidence on TSM</text>
          <text x={28} y={204} fill={t >= bWeak ? NEG : "#fff"} fontFamily={display} fontSize={42} fontWeight={t >= bWeak ? 500 : 300}>is weak”</text>
        </g>
      </Card>
      {crack > 0 && <Glow d={`M${x0 + w * 0.62},${y0 - 6} L${x0 + w * 0.56},${y0 + 70} L${x0 + w * 0.66},${y0 + 120} L${x0 + w * 0.58},${y0 + 190} L${x0 + w * 0.7},${y0 + 240} L${x0 + w * 0.64},${y0 + 306}`} c={NEG} sw={3} e={crack} />}
    </g>
    <g opacity={rp(t, bHuang + 0.6, 0.4)}><Pill x={cx} y={cy + 230} s="time-series momentum" size={28} /></g>
  </Svg>;
};

/** month/fast/hook · two clock rings: the studies' "weeks & months" (slow, 12 month ticks) vs v1 bots' "15 min – 1 day" (fast); coral ≠ gap;
 *  "monthly premium" vs "15-min rule" with a coral ✕ on "nothing". */
export const Clocks07: React.FC<{ t: number; bWeeks: number; bFast: number; bDay: number; bHook: number; bNothing: number }> = ({ t, bWeeks, bFast, bDay, bHook, bNothing }) => {
  const lx = 520, rx = 1400, y = 470; const gap = rp(t, bFast + 0.4, 0.6);
  return <Svg>
    <ClockRing x={lx} y={y} r={240} t={t} e={rp(t, 0, 0.9)} n={52} major={13} rate={0.03} c={GOLD} lab="weeks & months" labAt={bWeeks} labBg={GOLD} />
    <TickRing x={lx} y={y} r={180} t={t} n={12} major={1} c={GOLD} o={0.5} spin={1} />
    <ClockRing x={rx} y={y} r={130} t={t} e={rp(t, bFast, 0.6)} n={24} major={6} rate={1.4} c="#fff" lab={t >= bDay ? "15 min – 1 day" : "15 min"} labAt={bFast + 0.6} />
    <g opacity={rp(t, bFast - 0.2, 0.4)}><Pill x={rx} y={y - 210} s="v1 bots" size={28} /></g>
    {gap > 0 && <g><line x1={lx + 260} x2={lerp(lx + 260, rx - 150, gap)} y1={y} y2={y} stroke={NEG} strokeWidth={2} strokeDasharray="8 8" />
      {[lx + 260, rx - 150].map((x, i) => <line key={i} x1={x} x2={x} y1={y - 30} y2={y + 30} stroke={NEG} strokeWidth={2.4} opacity={gap} />)}
      <g transform={`translate(${(lx + rx) / 2 + 50},${y + 40}) scale(${t >= bFast + 0.4 ? 0.9 + 0.1 * slam(t, bFast + 0.4) : 1})`}><Big x={0} y={0} s="≠" size={140} c={NEG} /></g></g>}
    <g opacity={rp(t, bHook, 0.4)}><Pill x={lx} y={150} s="monthly premium" size={32} bg={GOLD} /></g>
    <g opacity={rp(t, bHook + 0.5, 0.4)}><Pill x={rx} y={150} s="15-min rule" size={32} /></g>
    {t >= bHook && <line x1={lx + 160} x2={lerp(lx + 160, rx - 120, rp(t, bHook + 0.3, 0.6))} y1={150} y2={150} stroke={W(0.5)} strokeWidth={1.6} strokeDasharray="4 6" />}
    {t >= bNothing && <Cross x={(lx + rx) / 2 + 20} y={150} s={42} e={rp(t, bNothing, 0.5)} />}
  </Svg>;
};

/** hook2 · the six sense glyphs orbit faintly around the v1 swarm; "?" lands; "new senses" pill. */
export const Senses07: React.FC<{ t: number; bNew: number; bQ: number }> = ({ t, bNew, bQ }) => <>
  <Svg>
    <Swarm x={CX} y={CY} r={200} n={500} t={t} o={0.35} e={rp(t, 0, 0.8)} />
    {SENSES.map((L, i) => { const a = -Math.PI / 2 + (i / 6) * Math.PI * 2 + t * 0.12; const x = CX + Math.cos(a) * 360, y = CY + Math.sin(a) * 300; const e = rp(t, 0.1 + i * 0.12, 0.5);
      return <g key={L} opacity={e * (0.45 + 0.55 * rp(t, bNew, 0.6))}><circle cx={x} cy={y} r={50} fill="rgba(4,9,13,0.5)" stroke={SENSE_COL[i]} strokeWidth={1.4} strokeDasharray="3 5" />
        <SenseGlyph k={i} x={x} y={y} s={30} t={t} e={e} /><Lb x={x} y={y + 86} s={L} size={26} c={W(0.7)} /></g>; })}
    <g opacity={rp(t, bNew, 0.4)}><Pill x={1600} y={820} s="new senses" size={34} /></g>
  </Svg>
  <QMark t={t} at={bQ} x={CX} y={CY} size={240} />
</>;
