// EXITS v1 — shared motifs (orchestrator-owned; act agents import, never edit; copy under a new name for variants).
// Style: thin luminous line art (1.5–3 px), POS (mint) / NEG (coral) accents, white pills, negative space. Glow = stacked low-opacity strokes INSIDE the svg (no CSS filters).
// Illustrative shapes carry no numbers; every printed number comes from SRC or the narration.
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { rp, lerp, c01, rng, Tag, EZ, EIO, GOLD } from "../gpt2/hooks";

export const W = (a: number) => `rgba(255,255,255,${a})`;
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

/** Counter that lands EXACTLY on `to` at `t0+d` and holds. fmtf formats the value. */
export const count = (t: number, t0: number, d: number, to: number, from = 0) => (t >= t0 + d ? to : lerp(from, to, rp(t, t0, d, EIO)));

/** Concentric ring with radial ticks (the house geometry). n ticks, every `major`-th longer. Rotates slowly with t. */
export const TickRing: React.FC<{ x: number; y: number; r: number; t: number; n?: number; major?: number; c?: string; o?: number; e?: number; spin?: number }> =
  ({ x, y, r, t, n = 120, major = 10, c = W(0.5), o = 1, e = 1, spin = 4 }) => {
  const rot = t * spin; const k = Math.round(n * c01(e));
  return <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
    <circle r={r} fill="none" stroke={c} strokeWidth={1.2} strokeOpacity={0.6} pathLength={1} strokeDasharray={`${c01(e)} 1`} />
    {Array.from({ length: k }, (_, i) => { const a = (i / n) * Math.PI * 2; const L = i % major === 0 ? 16 : 7; return <line key={i} x1={Math.cos(a) * r} y1={Math.sin(a) * r} x2={Math.cos(a) * (r + L)} y2={Math.sin(a) * (r + L)} stroke={c} strokeWidth={i % major === 0 ? 1.6 : 1} />; })}
  </g>;
};

/** THE VILLAIN — the random date: a thin-line die (coral), rotating in 2D with orbiting pip dots. `face` 1..6 pips. */
export const Die: React.FC<{ x: number; y: number; s?: number; t: number; face?: number; c?: string; o?: number; spin?: number }> = ({ x, y, s = 160, t, face = 5, c = NEG, o = 1, spin = 14 }) => {
  const P: Record<number, [number, number][]> = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
  const h = s / 2, rr = s * 0.16;
  return <g transform={`translate(${x},${y}) rotate(${Math.sin(t * 0.9) * spin})`} opacity={o}>
    <rect x={-h - 10} y={-h - 10} width={s + 20} height={s + 20} rx={rr + 6} fill="none" stroke={c} strokeOpacity={0.12} strokeWidth={10} />
    <rect x={-h} y={-h} width={s} height={s} rx={rr} fill="rgba(4,9,13,0.35)" stroke={c} strokeWidth={2.4} />
    {(P[face] ?? P[5]).map(([a, b], i) => <circle key={i} cx={a * s * 0.26} cy={b * s * 0.26} r={s * 0.065} fill={c} />)}
  </g>;
};

/** Death-cross ring: two moving averages (50-day gold, 200-day lilac-white) crossing inside a ring with radial ticks; the cross point pulses coral.
 *  e = draw progress 0..1, `hit` local time of the cross flash. Illustrative curves only. */
export const CrossRing: React.FC<{ x?: number; y?: number; r?: number; t: number; e?: number; hit?: number }> = ({ x = 960, y = 470, r = 300, t, e = 1, hit = 0.8 }) => {
  const N = 80; const fast = Array.from({ length: N + 1 }, (_, i) => { const u = i / N; return [lerp(-r * 0.85, r * 0.85, u), -Math.sin(u * Math.PI * 1.05) * r * 0.42 + u * r * 0.38] as const; });
  const slow = Array.from({ length: N + 1 }, (_, i) => { const u = i / N; return [lerp(-r * 0.85, r * 0.85, u), -r * 0.12 + u * r * 0.06 - Math.sin(u * Math.PI) * r * 0.08] as const; });
  let ci = 40; for (let i = 30; i < N; i++) { if (fast[i][1] > slow[i][1]) { ci = i; break; } }
  const cx = fast[ci][0], cy = fast[ci][1]; const fl = rp(t, hit, 0.5); const pulse = 1 + 0.08 * Math.sin((t - hit) * 5);
  return <g transform={`translate(${x},${y})`}>
    <TickRing x={0} y={0} r={r} t={t} e={rp(t, 0, 0.9) * e + (1 - e) * 0} o={0.7} />
    <circle r={r * 0.62} fill="none" stroke={W(0.12)} strokeDasharray="2 8" />
    <Glow d={path(slow)} c={"#C9C2F2"} sw={2.2} e={e} />
    <Glow d={path(fast)} c={GOLD} sw={2.2} e={e} />
    {fl > 0 && <g transform={`translate(${cx},${cy}) scale(${pulse})`} opacity={fl}>
      {[0, 1, 2].map((k) => { const ph = ((t - hit) * 0.7 + k / 3) % 1; return <circle key={k} r={22 + ph * 90} fill="none" stroke={NEG} strokeOpacity={0.45 * (1 - ph)} strokeWidth={2} />; })}
      <circle r={20} fill="none" stroke={NEG} strokeWidth={3} /><circle r={5} fill={NEG} />
    </g>}
  </g>;
};

/** THE HERO — sell into strength: a mint price arc (stretched up), the sell dot at its apex, then the give-back (reversal) drawn faint.
 *  e = draw 0..1; `sell` local time the apex dot + rings fire; `back` 0..1 draws the reversal tail. */
export const StretchArc: React.FC<{ x?: number; y?: number; w?: number; h?: number; t: number; e?: number; sell?: number; back?: number }> = ({ x = 960, y = 520, w = 900, h = 360, t, e = 1, sell = 1, back = 0 }) => {
  const N = 90, R = rng(7); const up = Array.from({ length: N + 1 }, (_, i) => { const u = i / N; return [lerp(-w / 2, w * 0.18, u), h * 0.3 - Math.pow(u, 1.8) * h * 0.85 + (R() - 0.5) * 14] as const; });
  const apex = up[N]; const tail = Array.from({ length: 31 }, (_, i) => { const u = i / 30; return [apex[0] + u * w * 0.32, apex[1] + Math.sin(u * Math.PI * 0.5) * h * 0.22 + (i % 3) * 3] as const; });
  const s = rp(t, sell, 0.4);
  return <g transform={`translate(${x},${y})`}>
    <Glow d={path(up)} c={POS} sw={2.6} e={e} />
    {back > 0 && dr(path(tail), back, W(0.45), 2, { strokeDasharray: undefined })}
    {s > 0 && <g transform={`translate(${apex[0]},${apex[1]})`} opacity={s}>
      {[0, 1, 2].map((k) => { const ph = ((t - sell) * 0.6 + k / 3) % 1; return <circle key={k} r={18 + ph * 110} fill="none" stroke={POS} strokeOpacity={0.4 * (1 - ph)} strokeWidth={1.8} />; })}
      <circle r={13} fill={POS} /><line x1={0} y1={-26} x2={0} y2={-120} stroke={POS} strokeWidth={1.5} strokeDasharray="3 6" />
    </g>}
  </g>;
};

/** Sorted distribution of the 152 rules vs their benchmark (illustrative bar heights; exact COUNT of positive bars = `pos`).
 *  Bars grow left→right with e; `hl` = indices from the right to outline in GOLD (e.g. 9 for "nine passed every test"); `grey` renders all bars grey. */
export const bars152 = (pos: number, seed = 3) => { const R = rng(seed); const neg = 152 - pos;
  const n = Array.from({ length: neg }, (_, i) => -Math.min(2, 0.02 + Math.pow((neg - i) / neg, 3.2) * 2.4 * (0.85 + R() * 0.3)));
  const p = Array.from({ length: pos }, (_, i) => Math.min(1.6, 0.01 + Math.pow((i + 1) / pos, 3) * 1.3 * (0.85 + R() * 0.3)));
  return [...n.sort((a, b) => a - b), ...p.sort((a, b) => a - b)]; };
export const Bars152: React.FC<{ t: number; pos: number; e?: number; hl?: number; grey?: boolean; x?: number; y?: number; w?: number; h?: number; label?: boolean; seed?: number; o?: number }> =
  ({ t, pos, e = 1, hl = 0, grey = false, x = 180, y = 470, w = 1560, h = 300, label = true, seed = 3, o = 1 }) => {
  const v = bars152(pos, seed); const bw = w / 152; const k = (pct: number) => (pct / 2) * h * 0.5; const shown = Math.round(152 * c01(e));
  return <g opacity={o}>
    {[-2, -1, 0, 1, 2].map((g) => <g key={g}><line x1={x} x2={x + w} y1={y - k(g)} y2={y - k(g)} stroke={W(g === 0 ? 0.5 : 0.1)} strokeWidth={g === 0 ? 1.5 : 1} strokeDasharray={g === 0 ? undefined : "2 8"} /><Lb x={x - 18} y={y - k(g) + 9} s={`${g > 0 ? "+" : g < 0 ? "−" : ""}${Math.abs(g)}%`} size={24} a="end" o={0.7} /></g>)}
    {v.slice(0, shown).map((val, i) => { const hh = k(val); const col = grey ? W(0.55) : val >= 0 ? POS : NEG; const isH = hl > 0 && i >= 152 - hl;
      return <rect key={i} x={x + i * bw + bw * 0.15} y={hh >= 0 ? y - hh : y} width={bw * 0.7} height={Math.max(1, Math.abs(hh))} fill={col} fillOpacity={0.85} stroke={isH ? GOLD : "none"} strokeWidth={isH ? 2 : 0} />; })}
    {label && shown >= 152 && <Lb x={x + w} y={y + h * 0.5 + 70} s={`${pos} / 152 above zero`} a="end" size={34} c={grey ? "#fff" : POS} />}
  </g>;
};

export { rp, lerp, c01, rng, EZ, EIO, GOLD };
