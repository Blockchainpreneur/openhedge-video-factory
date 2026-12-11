// HFT v1 — shared motifs (orchestrator-owned; act agents import, never edit; copy under a new name in your figs file for variants).
// Style: thin luminous line art (1.5–3 px), POS (mint) / NEG (coral) accents, GOLD = Binance (the leader), white = OKX (the follower), white pills, negative space.
// Glow = stacked low-opacity strokes INSIDE the svg (no CSS filters, no <filter>). Illustrative shapes carry no numbers; every printed number comes from SRC or the narration.
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { rp, lerp, c01, rng, Tag, EZ, EIO, GOLD, TEAL, LILAC } from "../gpt2/hooks";

export const W = (a: number) => `rgba(255,255,255,${a})`;
export const MINUS = "−";
export const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, overflow: "visible" }}>{children}</svg>;
export const Lb = (p: { x: number; y: number; s: string; size?: number; c?: string; a?: "start" | "middle" | "end"; o?: number; w?: number }) =>
  <text x={p.x} y={p.y} fill={p.c ?? C.text2} fontFamily={display} fontSize={p.size ?? 28} fontWeight={p.w ?? 400} textAnchor={p.a ?? "middle"} opacity={p.o ?? 1} style={{ fontVariantNumeric: "tabular-nums" }}>{p.s}</text>;
export const Big = (p: { x: number; y: number; s: string; size?: number; c?: string; a?: "start" | "middle" | "end"; o?: number }) =>
  <text x={p.x} y={p.y} fill={p.c ?? "#fff"} fontFamily={display} fontSize={p.size ?? 140} fontWeight={300} textAnchor={p.a ?? "middle"} opacity={p.o ?? 1} letterSpacing="-0.04em" style={{ fontVariantNumeric: "tabular-nums" }}>{p.s}</text>;
/** White pill (Geist, size 30 default). */
export const Pill = (p: { x: number; y: number; s: string; bg?: string; o?: number; size?: number }) => <Tag {...p} size={p.size ?? 30} />;
/** Draw-on path. e = 0..1 progress. */
export const dr = (d: string, e: number, stroke: string, sw = 2.5, extra: React.SVGProps<SVGPathElement> = {}) =>
  <path d={d} fill="none" stroke={stroke} strokeWidth={sw} pathLength={1} strokeDasharray={`${Math.max(0, e)} 1`} strokeLinecap="round" strokeLinejoin="round" {...extra} />;
/** Luminous stroke: 3 stacked strokes (wide/faint → thin/bright). */
export const Glow = (p: { d: string; c: string; sw?: number; e?: number; o?: number }) => { const e = p.e ?? 1, sw = p.sw ?? 2.5;
  return <g opacity={p.o ?? 1}>{dr(p.d, e, p.c, sw * 5, { strokeOpacity: 0.07 })}{dr(p.d, e, p.c, sw * 2.4, { strokeOpacity: 0.16 })}{dr(p.d, e, p.c, sw)}</g>; };
export const path = (pts: readonly (readonly [number, number])[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
/** Counter that lands EXACTLY on `to` at `t0+d` and holds. */
export const count = (t: number, t0: number, d: number, to: number, from = 0) => (t >= t0 + d ? to : lerp(from, to, rp(t, t0, d, EIO)));
export const fmtN = (v: number, d = 0) => v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

/** Concentric ring with radial ticks (the house geometry). n ticks, every `major`-th longer. Rotates slowly with t. */
export const TickRing: React.FC<{ x: number; y: number; r: number; t: number; n?: number; major?: number; c?: string; o?: number; e?: number; spin?: number }> =
  ({ x, y, r, t, n = 120, major = 10, c = W(0.5), o = 1, e = 1, spin = 4 }) => {
  const rot = t * spin; const k = Math.round(n * c01(e));
  return <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
    <circle r={r} fill="none" stroke={c} strokeWidth={1.2} strokeOpacity={0.6} pathLength={1} strokeDasharray={`${c01(e)} 1`} />
    {Array.from({ length: k }, (_, i) => { const a = (i / n) * Math.PI * 2; const L = i % major === 0 ? 16 : 7; return <line key={i} x1={Math.cos(a) * r} y1={Math.sin(a) * r} x2={Math.cos(a) * (r + L)} y2={Math.sin(a) * (r + L)} stroke={c} strokeWidth={i % major === 0 ? 1.6 : 1} />; })}
  </g>;
};

/** Expanding concentric pulse rings from (x,y) starting at local time `at` (a visual "hit"). */
export const Pulse: React.FC<{ x: number; y: number; t: number; at?: number; c?: string; R?: number; n?: number }> = ({ x, y, t, at = 0, c = POS, R = 360, n = 3 }) => {
  if (t < at) return null;
  return <g>{Array.from({ length: n }, (_, k) => { const ph = c01((t - at) * 0.9 - k * 0.18); if (ph <= 0 || ph >= 1) return null;
    return <circle key={k} cx={x} cy={y} r={R * ph} fill="none" stroke={c} strokeOpacity={0.5 * (1 - ph)} strokeWidth={2} />; })}</g>;
};

/** THE HERO — the edge = the WINDOW between a leader step (Binance, GOLD) and a follower step (OKX, white).
 *  Time axis left→right over width w; the leader jumps at fraction `at` of w, the follower `lag` px later; the gap between them is shaded mint (the window).
 *  e = draw progress 0..1 (both lines draw left→right). eat = 0..1 fraction of the window, from its left edge, turned coral (the delay eating the edge).
 *  dir = +1 up jump, −1 down jump. labels: leader/follower names at the right end (pills). Shapes only: never label the window with invented ms/bps. */
export const StepPair: React.FC<{ x?: number; y?: number; w?: number; h?: number; t: number; e?: number; at?: number; lag?: number; eat?: number; dir?: 1 | -1; labels?: boolean; o?: number; leader?: string; follower?: string }> =
  ({ x = 960, y = 470, w = 1200, h = 260, t, e = 1, at = 0.38, lag = 160, eat = 0, dir = 1, labels = true, o = 1, leader = "Binance", follower = "OKX" }) => {
  const x0 = -w / 2, x1 = w / 2, xj = x0 + w * at, xf = xj + lag; const lo = (dir > 0 ? h / 2 : -h / 2), hi = -lo;
  const ex = lerp(x0, x1, c01(e));
  const ld = `M${x0},${lo} L${xj},${lo} C${xj + 10},${lo} ${xj + 6},${hi} ${xj + 22},${hi} L${x1},${hi}`;
  const fd = `M${x0},${lo + 6 * dir} L${xf},${lo + 6 * dir} C${xf + 14},${lo + 6 * dir} ${xf + 8},${hi + 6 * dir} ${xf + 30},${hi + 6 * dir} L${x1},${hi + 6 * dir}`;
  const win = c01((ex - xj) / Math.max(1, lag)); const eatW = lag * c01(eat);
  const id = `cl${Math.round(x)}${Math.round(y)}`;
  return <g transform={`translate(${x},${y})`} opacity={o}>
    <defs><clipPath id={id}><rect x={x0 - 40} y={-h} width={ex - x0 + 40} height={h * 2} /></clipPath></defs>
    <line x1={x0 - 20} x2={x1 + 20} y1={h / 2 + 60} y2={h / 2 + 60} stroke={W(0.25)} strokeWidth={1.2} />
    {Array.from({ length: 25 }, (_, i) => <line key={i} x1={x0 + (w * i) / 24} x2={x0 + (w * i) / 24} y1={h / 2 + 54} y2={h / 2 + (i % 4 === 0 ? 72 : 64)} stroke={W(0.35)} strokeWidth={1} />)}
    {win > 0 && <g>
      <rect x={xj + 10} y={Math.min(lo, hi)} width={lag * win} height={h} fill={POS} fillOpacity={0.13} />
      <line x1={xj + 10} x2={xj + 10} y1={-h / 2 - 30} y2={h / 2 + 30} stroke={POS} strokeOpacity={0.6} strokeDasharray="3 6" strokeWidth={1.4} />
      <line x1={xf + 10} x2={xf + 10} y1={-h / 2 - 30} y2={h / 2 + 30} stroke={POS} strokeOpacity={0.6 * win} strokeDasharray="3 6" strokeWidth={1.4} />
      {eatW > 0 && <rect x={xj + 10} y={Math.min(lo, hi)} width={eatW} height={h} fill={NEG} fillOpacity={0.28} stroke={NEG} strokeWidth={1.6} />}
    </g>}
    <g clipPath={`url(#${id})`}>
      <Glow d={ld} c={GOLD} sw={2.6} />
      <path d={fd} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={10} />
      <path d={fd} fill="none" stroke="#fff" strokeWidth={2.4} strokeLinejoin="round" />
    </g>
    {labels && <g opacity={c01((e - 0.85) * 6)}>
      <Lb x={x1 + 30} y={hi - 14} s={leader} size={30} c={GOLD} a="start" />
      <Lb x={x1 + 30} y={hi + 44} s={follower} size={30} c="#fff" a="start" />
    </g>}
  </g>;
};

/** Great-circle-ish arc between two nodes (two buildings / cities): THE VILLAIN = distance.
 *  e = arc draw; pulse = a light packet travelling along it (pass ph 0..1 or leave undefined to loop with t); collapse 0..1 slides B onto A (finale callback).
 *  la/lb = node labels (below nodes); mid = label on the arc apex (e.g. "2,879 km"); c = arc colour. */
export const LagArc: React.FC<{ t: number; ax?: number; ay?: number; bx?: number; by?: number; e?: number; bend?: number; collapse?: number; la?: string; lb?: string; mid?: string; mid2?: string; c?: string; packet?: boolean; o?: number }> =
  ({ t, ax = 520, ay = 560, bx = 1400, by = 560, e = 1, bend = 0.32, collapse = 0, la, lb, mid, mid2, c = NEG, packet = true, o = 1 }) => {
  const cb = c01(collapse); const Bx = lerp(bx, ax + 40, cb), By = lerp(by, ay, cb);
  const mx = (ax + Bx) / 2, my = (ay + By) / 2 - Math.hypot(Bx - ax, By - ay) * bend;
  const d = `M${ax},${ay} Q${mx},${my} ${Bx},${By}`;
  const q = (u: number) => [(1 - u) * (1 - u) * ax + 2 * (1 - u) * u * mx + u * u * Bx, (1 - u) * (1 - u) * ay + 2 * (1 - u) * u * my + u * u * By];
  const ph = (t * 0.7) % 1; const [px, py] = q(ph);
  const node = (x: number, y: number, col: string, lab?: string) => <g>
    {[26, 14].map((r, k) => <circle key={r} cx={x} cy={y} r={r} fill={k ? col : "none"} fillOpacity={k ? 0.25 : 0} stroke={col} strokeWidth={k ? 2.4 : 1.4} strokeOpacity={k ? 1 : 0.5} />)}
    <circle cx={x} cy={y} r={5} fill={col} />
    {lab && <Lb x={x} y={y + 70} s={lab} size={32} c="#fff" />}
  </g>;
  return <g opacity={o}>
    <Glow d={d} c={c} sw={2.4} e={e} o={1 - cb * 0.8} />
    {Array.from({ length: 21 }, (_, i) => { const [x, y] = q(i / 20); return i / 20 <= e ? <circle key={i} cx={x} cy={y} r={2} fill={c} opacity={0.6 * (1 - cb)} /> : null; })}
    {packet && e >= 1 && cb < 0.9 && <g><circle cx={px} cy={py} r={14} fill={c} fillOpacity={0.15} /><circle cx={px} cy={py} r={6} fill="#fff" /></g>}
    {node(ax, ay, GOLD, la)}
    {node(Bx, By, "#fff", lb)}
    {mid && <g opacity={c01((e - 0.6) * 3) * (1 - cb)}><Pill x={mx} y={my - 10} s={mid} size={32} /></g>}
    {mid2 && <g opacity={c01((e - 0.8) * 4) * (1 - cb)}><Lb x={mx} y={my + 60} s={mid2} size={40} c={c} w={400} /></g>}
  </g>;
};

/** Profit per trade (bps) vs delay (ms): the source's ONLY measured points (SRC.decay) on the frame's tick axis 0,1,2,5,10,20,50,100,200,500 (equal spacing).
 *  upto = how many points are revealed (fractional = drawing the next segment); the segments between measured points are thin DASHED (no invented values).
 *  blink 0..1 = shades the 100–400 ms "blink" band; half 0..1 = bracket "−55%" between 0 and 5 ms; eat = coral hatch under the curve from 0 to the current point. */
export const DECAY_TICKS = [0, 1, 2, 5, 10, 20, 50, 100, 200, 500];
export const decayX = (ms: number, x0: number, w: number) => { const T = DECAY_TICKS; let i = 0; while (i < T.length - 2 && ms > T[i + 1]) i++; const u = c01((ms - T[i]) / (T[i + 1] - T[i])); return x0 + (w * (i + u)) / (T.length - 1); };
export const DecayCurve: React.FC<{ t: number; pts: readonly (readonly [number, number])[]; upto: number; x0?: number; y0?: number; w?: number; h?: number; vmax?: number; blink?: number; half?: number; axisE?: number; hl?: number }> =
  ({ t, pts, upto, x0 = 300, y0 = 820, w = 1320, h = 560, vmax = 2.4, blink = 0, half = 0, axisE = 1, hl = -1 }) => {
  const X = (ms: number) => decayX(ms, x0, w); const Y = (v: number) => y0 - (v / vmax) * h;
  const blinkX0 = X(100), blinkX1 = X(400);
  return <g>
    {blink > 0 && <g opacity={blink}><rect x={blinkX0} y={y0 - h - 20} width={(blinkX1 - blinkX0) * blink} height={h + 20} fill={W(0.06)} stroke={W(0.3)} strokeDasharray="4 6" />
      <Lb x={(blinkX0 + blinkX1) / 2} y={y0 - h - 36} s="a blink: 100–400 ms" size={28} c={W(0.8)} /></g>}
    {dr(`M${x0},${y0} L${x0 + w},${y0}`, axisE, W(0.55), 1.5)}
    {dr(`M${x0},${y0} L${x0},${y0 - h - 10}`, axisE, W(0.35), 1.2)}
    {DECAY_TICKS.map((ms, i) => <g key={ms} opacity={c01(axisE * 10 - i)}><line x1={X(ms)} x2={X(ms)} y1={y0} y2={y0 + 12} stroke={W(0.6)} strokeWidth={1.4} />
      <Lb x={X(ms)} y={y0 + 46} s={`${ms}`} size={26} c={W(0.7)} /></g>)}
    <g opacity={axisE}><Lb x={x0 + w + 10} y={y0 + 90} s="delay, ms" size={26} c={W(0.6)} a="end" /><Lb x={x0 - 18} y={y0 - h - 64} s="bps / trade" size={26} c={W(0.6)} a="start" /></g>
    {[0.5, 1, 1.5, 2].map((v) => <g key={v} opacity={0.5 * axisE}><line x1={x0} x2={x0 + w} y1={Y(v)} y2={Y(v)} stroke={W(0.12)} strokeDasharray="2 8" /><Lb x={x0 - 14} y={Y(v) + 9} s={v.toFixed(1)} size={24} c={W(0.5)} a="end" /></g>)}
    {pts.map((p, i) => { if (i === 0 || upto <= i - 1) return null; const a = pts[i - 1]; const u = c01(upto - (i - 1)); const xa = X(a[0]), ya = Y(a[1]), xb = lerp(xa, X(p[0]), u), yb = lerp(ya, Y(p[1]), u);
      return <path key={`s${i}`} d={`M${xa},${ya} L${xb},${yb}`} stroke={POS} strokeWidth={2.4} strokeDasharray="7 8" strokeOpacity={0.8} />; })}
    {pts.map((p, i) => { const on = c01((upto - i) * 3 + 1); if (on <= 0) return null; const x = X(p[0]), y = Y(p[1]); const isH = i === hl;
      return <g key={i} opacity={on}>
        <circle cx={x} cy={y} r={isH ? 26 : 18} fill="none" stroke={POS} strokeOpacity={0.35} strokeWidth={1.5} />
        <circle cx={x} cy={y} r={isH ? 10 : 7} fill={POS} />
        <Lb x={x} y={y - 34} s={p[1].toFixed(2)} size={isH ? 44 : 34} c="#fff" w={400} />
      </g>; })}
    {half > 0 && (() => { const xa = X(0), xb = X(5), yy = Y(2.06) - 70; return <g opacity={half}>
      {dr(`M${xa},${yy + 14} L${xa},${yy} L${xb},${yy} L${xb},${yy + 14}`, half, NEG, 2.4)}
      <Lb x={xb + 24} y={yy + 12} s="−55% in 5 ms" size={36} c={NEG} w={400} a="start" /></g>; })()}
  </g>;
};

/** Stopwatch dial for milliseconds: a ring of `n` ticks; the hand sweeps to `v` of `max` (both ms) with coral fill arc; centre label `s`. */
export const MsDial: React.FC<{ x: number; y: number; r: number; t: number; v: number; max: number; s?: string; c?: string; e?: number; sub?: string }> = ({ x, y, r, t, v, max, s, c = NEG, e = 1, sub }) => {
  const f = c01(v / max) * c01(e); const a0 = -Math.PI / 2, a1 = a0 + f * Math.PI * 2;
  const arc = f > 0.999 ? `M${x},${y - r} A${r},${r} 0 1 1 ${x - 0.01},${y - r}` : `M${x + Math.cos(a0) * r},${y + Math.sin(a0) * r} A${r},${r} 0 ${f > 0.5 ? 1 : 0} 1 ${x + Math.cos(a1) * r},${y + Math.sin(a1) * r}`;
  return <g>
    <TickRing x={x} y={y} r={r + 18} t={t} n={100} major={10} c={W(0.35)} spin={0} />
    <circle cx={x} cy={y} r={r} fill="none" stroke={W(0.15)} strokeWidth={1.4} />
    {f > 0 && <Glow d={arc} c={c} sw={3} />}
    <line x1={x} y1={y} x2={x + Math.cos(a1) * (r - 14)} y2={y + Math.sin(a1) * (r - 14)} stroke="#fff" strokeWidth={2} strokeLinecap="round" />
    <circle cx={x} cy={y} r={5} fill="#fff" />
    {s && <Big x={x} y={y + r + 110} s={s} size={88} c="#fff" />}
    {sub && <Lb x={x} y={y + r + 160} s={sub} size={30} c={W(0.75)} />}
  </g>;
};

export { rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display };
