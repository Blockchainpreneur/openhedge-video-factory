// WH v1 — shared motifs (orchestrator-owned; act agents import, never edit; copy under a new name for variants).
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

/** Golden-angle field of wallets (the leaderboard). n dots in radius r; `share` = fraction of dots coloured coral (losers; deterministic scatter);
 *  `gold` = number of innermost dots lit GOLD (the top). e = appear 0..1. Illustrative: n is a drawing count, never labelled as the real count. */
export const WalletField: React.FC<{ x?: number; y?: number; r?: number; n?: number; t: number; e?: number; share?: number; gold?: number; o?: number; spin?: number; tint?: number }> =
  ({ x = 960, y = 480, r = 330, n = 900, t, e = 1, share = 0, gold = 0, o = 1, spin = 1.5, tint = 1 }) => {
  const ga = Math.PI * (3 - Math.sqrt(5)); const R = rng(7); const flags = Array.from({ length: n }, () => R());
  const shown = Math.round(n * c01(e));
  return <g transform={`translate(${x},${y}) rotate(${t * spin})`} opacity={o}>
    {Array.from({ length: shown }, (_, i) => { const rr = r * Math.sqrt((i + 0.5) / n), a = i * ga; const q = rr / r;
      const col = i < gold ? GOLD : flags[i] < share ? NEG : W(0.8); const isC = col !== W(0.8);
      return <circle key={i} cx={Math.cos(a) * rr} cy={Math.sin(a) * rr} r={i < gold ? 3.6 : 1.6 + 1.4 * (1 - q)} fill={col} opacity={isC ? (i < gold ? 1 : 0.55 + 0.35 * tint) : 0.22 + 0.3 * (1 - q)} />; })}
  </g>;
};

/** THE VILLAIN — leverage: an equity curve that climbs (white→mint), then falls off a cliff (coral) to a dotted zero line ("liquidation"), with a 40× tick ring
 *  pulsing at the break. e = climb draw 0..1; `fall` local time the cliff draws (−1 = never); `zero` = show the dotted $0 line. Shapes only: no numbers. */
export const Cliff: React.FC<{ x?: number; y?: number; w?: number; h?: number; t: number; e?: number; fall?: number; seed?: number; o?: number; zero?: boolean; peakAt?: number }> =
  ({ x = 960, y = 480, w = 1100, h = 520, t, e = 1, fall = -1, seed = 3, o = 1, zero = true, peakAt = 0.68 }) => {
  const R = rng(seed); const N = 90; const x0 = -w / 2, xp = x0 + w * peakAt;
  const up = Array.from({ length: N + 1 }, (_, i) => { const u = i / N; return [lerp(x0, xp, u), h * 0.25 - Math.pow(u, 1.5) * h * 0.62 + (i && i < N ? (R() - 0.5) * 16 : 0)] as const; });
  const pk = up[N]; const dn = Array.from({ length: 25 }, (_, i) => { const u = i / 24; return [lerp(pk[0], pk[0] + w * 0.12, Math.pow(u, 0.6)), lerp(pk[1], h * 0.42, Math.pow(u, 1.8)) + (i && i < 24 ? (R() - 0.5) * 10 : 0)] as const; });
  const fl = fall < 0 ? 0 : rp(t, fall, 0.9, EIO); const lz = dn[24];
  return <g transform={`translate(${x},${y})`} opacity={o}>
    {zero && <><line x1={x0 - 20} x2={w / 2 + 20} y1={h * 0.42} y2={h * 0.42} stroke={W(0.35)} strokeDasharray="2 8" strokeWidth={1.5} /></>}
    <line x1={x0 - 20} x2={w / 2 + 20} y1={h * 0.25} y2={h * 0.25} stroke={W(0.12)} strokeWidth={1} />
    <Glow d={path(up)} c={POS} sw={2.6} e={e} />
    {fl > 0 && <Glow d={path(dn)} c={NEG} sw={2.8} e={fl} />}
    {fl > 0 && <g transform={`translate(${pk[0]},${pk[1]})`}><TickRing x={0} y={0} r={46 + 10 * fl} t={t} n={40} major={10} c={NEG} o={fl * 0.8} spin={30} /></g>}
    {fl >= 1 && [0, 1, 2].map((k) => { const ph = ((t - fall - 0.9) * 0.7 + k / 3) % 1; return <circle key={k} cx={lz[0]} cy={lz[1]} r={10 + ph * 70} fill="none" stroke={NEG} strokeOpacity={0.45 * (1 - ph)} strokeWidth={2} />; })}
    {fl >= 1 && <circle cx={lz[0]} cy={lz[1]} r={7} fill={NEG} />}
  </g>;
};

/** THE COPIER (hero-in-danger): a whale's curve (white) and a copier's dashed mint shadow riding just under it with a lag; `cut` local time the copier
 *  hits a dotted floor and stops (wiped) while the whale line keeps going (topped up from other wallets). Shapes only. */
export const Shadow: React.FC<{ x?: number; y?: number; w?: number; h?: number; t: number; e?: number; lag?: number; cut?: number; o?: number }> =
  ({ x = 960, y = 480, w = 1100, h = 420, t, e = 1, lag = 0.03, cut = -1, o = 1 }) => {
  const N = 120; const f = (u: number) => Math.sin(u * 9.5) * 0.18 + Math.sin(u * 3.1 + 1) * 0.22 - u * 0.1;
  const whale = Array.from({ length: N + 1 }, (_, i) => { const u = i / N; return [lerp(-w / 2, w / 2, u), -f(u) * h] as const; });
  const cu = cut < 0 ? 1 : 0.62; const cp = Array.from({ length: Math.round(N * cu) + 1 }, (_, i) => { const u = i / N; return [lerp(-w / 2, w / 2, u), -f(Math.max(0, u - lag)) * h + 26 + (cut >= 0 ? Math.pow(u / cu, 6) * h * 0.4 : 0)] as const; });
  const ce = cut < 0 ? 0 : rp(t, cut, 0.5); const last = cp[cp.length - 1];
  return <g transform={`translate(${x},${y})`} opacity={o}>
    <Glow d={path(whale)} c={W(0.85)} sw={2.4} e={e} />
    {dr(path(cp), e, POS, 2.2, { strokeOpacity: 0.95 })}
    {cut >= 0 && <><line x1={-w / 2} x2={w / 2} y1={last[1]} y2={last[1]} stroke={W(0.3)} strokeDasharray="2 8" opacity={ce} />
      <g transform={`translate(${last[0]},${last[1]})`} opacity={ce}><circle r={12 + 6 * Math.sin(t * 4)} fill="none" stroke={NEG} strokeWidth={2} /><circle r={5} fill={NEG} /></g></>}
  </g>;
};

/** Bars over a zero axis with labels (for $k results). vals in the unit given; `fmt` formats each label; `land` = local times each bar grows. */
export const ZeroBars: React.FC<{ t: number; vals: number[]; labels: string[]; land: number[]; x?: number; y?: number; w?: number; scale?: number; fmt: (v: number) => string; col?: (i: number, v: number) => string; hl?: number }> =
  ({ t, vals, labels, land, x = 960, y = 360, w = 1300, scale = 0.6, fmt, col, hl = -1 }) => {
  const n = vals.length; const gap = w / n;
  return <g>
    <line x1={x - w / 2 - 20} x2={x + w / 2 + 20} y1={y} y2={y} stroke={W(0.55)} strokeWidth={1.5} />
    {vals.map((v, i) => { const e = rp(t, land[i] ?? 0, 0.6, EZ); const cx = x - w / 2 + gap * (i + 0.5); const hh = v * scale * e; const c = col ? col(i, v) : v >= 0 ? POS : NEG;
      return <g key={i} opacity={c01(e * 3)}>
        <rect x={cx - gap * 0.18} y={hh < 0 ? y : y - hh} width={gap * 0.36} height={Math.abs(hh)} fill={c} fillOpacity={0.16} stroke={c} strokeWidth={i === hl ? 3 : 2} />
        <Lb x={cx} y={y - 22} s={labels[i]} size={28} c={W(0.8)} />
        <Lb x={cx} y={y - hh * (hh < 0 ? 1 : 1) + (hh < 0 ? 56 : -20)} s={fmt(v)} size={40} c={c} w={400} />
      </g>; })}
  </g>;
};

export { rp, lerp, c01, rng, EZ, EIO, GOLD };
