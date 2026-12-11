// TA v1 — shared motifs (orchestrator-owned; act agents import, never edit; copy under a new name for variants).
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

/** Cross ring (golden = 50-day crossing ABOVE the 200-day, mint flash; default = death cross, coral flash): two moving averages (50-day gold, 200-day lilac-white) crossing inside a ring with radial ticks; the cross point pulses coral.
 *  e = draw progress 0..1, `hit` local time of the cross flash. Illustrative curves only. */
export const CrossRing: React.FC<{ x?: number; y?: number; r?: number; t: number; e?: number; hit?: number; golden?: boolean }> = ({ x = 960, y = 470, r = 300, t, e = 1, hit = 0.8, golden = false }) => {
  const FC = golden ? POS : NEG; const sy = golden ? -1 : 1;
  const N = 80; const fast = Array.from({ length: N + 1 }, (_, i) => { const u = i / N; return [lerp(-r * 0.85, r * 0.85, u), -Math.sin(u * Math.PI * 1.05) * r * 0.42 + u * r * 0.38] as const; });
  const slow = Array.from({ length: N + 1 }, (_, i) => { const u = i / N; return [lerp(-r * 0.85, r * 0.85, u), -r * 0.12 + u * r * 0.06 - Math.sin(u * Math.PI) * r * 0.08] as const; });
  let ci = 40; for (let i = 30; i < N; i++) { if (fast[i][1] > slow[i][1]) { ci = i; break; } }
  const cx = fast[ci][0], cy = fast[ci][1]; const fl = rp(t, hit, 0.5); const pulse = 1 + 0.08 * Math.sin((t - hit) * 5);
  return <g transform={`translate(${x},${y})`}>
    <TickRing x={0} y={0} r={r} t={t} e={rp(t, 0, 0.9) * e + (1 - e) * 0} o={0.7} />
    <circle r={r * 0.62} fill="none" stroke={W(0.12)} strokeDasharray="2 8" />
    <g transform={`scale(1,${sy})`}><Glow d={path(slow)} c={"#C9C2F2"} sw={2.2} e={e} />
    <Glow d={path(fast)} c={GOLD} sw={2.2} e={e} /></g>
    {fl > 0 && <g transform={`translate(${cx},${cy * sy}) scale(${pulse})`} opacity={fl}>
      {[0, 1, 2].map((k) => { const ph = ((t - hit) * 0.7 + k / 3) % 1; return <circle key={k} r={22 + ph * 90} fill="none" stroke={FC} strokeOpacity={0.45 * (1 - ph)} strokeWidth={2} />; })}
      <circle r={20} fill="none" stroke={FC} strokeWidth={3} /><circle r={5} fill={FC} />
    </g>}
  </g>;
};


/** THE HERO — the random twin ("no course, no Discord, no opinion — it just shows up").
 *  Concentric dotted volatility rings with faint stocks orbiting; the indicator's pick (GOLD) and its random twin (mint) ride the SAME ring
 *  at the same speed, opposite each other. e = draw 0..1; `twin` local time the twin appears (rings pulse); `link` local time a chord joins them; `ring` = which ring (0..3). */
export const TwinRing: React.FC<{ x?: number; y?: number; r?: number; t: number; e?: number; twin?: number; link?: number; ring?: number; o?: number; crowd?: number }> =
  ({ x = 960, y = 480, r = 300, t, e = 1, twin = 0.6, link = -1, ring = 2, o = 1, crowd = 26 }) => {
  const R = rng(11); const radii = [0.42, 0.6, 0.78, 0.96].map((k) => k * r); const sp = [0.32, 0.24, 0.18, 0.13];
  const dots = radii.flatMap((rr, j) => Array.from({ length: crowd }, (_, i) => ({ rr, j, a: (i / crowd) * Math.PI * 2 + R() * 0.2 }))) ;
  const a0 = -0.9 + t * sp[ring]; const rr = radii[ring]; const tw = rp(t, twin, 0.5); const lk = link < 0 ? 0 : rp(t, link, 0.6);
  const P = (a: number) => [Math.cos(a) * rr, Math.sin(a) * rr] as const; const [px, py] = P(a0); const [qx, qy] = P(a0 + Math.PI);
  return <g transform={`translate(${x},${y})`} opacity={o}>
    <TickRing x={0} y={0} r={r * 1.08} t={t} n={144} major={12} e={e} o={0.55} spin={2} />
    {radii.map((q, j) => <circle key={j} r={q} fill="none" stroke={j === ring ? W(0.4) : W(0.12)} strokeWidth={j === ring ? 1.6 : 1} strokeDasharray={j === ring ? "3 6" : "2 9"} pathLength={1} />)}
    {dots.map((d, i) => { const a = d.a + t * sp[d.j]; return <circle key={i} cx={Math.cos(a) * d.rr} cy={Math.sin(a) * d.rr} r={2.2} fill={W(0.32)} opacity={c01(e * 1.4 - i / dots.length * 0.4)} />; })}
    {lk > 0 && dr(`M${px.toFixed(1)},${py.toFixed(1)} L${qx.toFixed(1)},${qy.toFixed(1)}`, lk, W(0.5), 1.5, { strokeDasharray: "4 7" })}
    <g transform={`translate(${px},${py})`} opacity={c01(e * 2)}><circle r={26} fill="none" stroke={GOLD} strokeOpacity={0.25} strokeWidth={8} /><circle r={12} fill={GOLD} /></g>
    {tw > 0 && <g transform={`translate(${qx},${qy}) scale(${0.6 + 0.4 * tw})`} opacity={tw}>
      {[0, 1, 2].map((k) => { const ph = ((t - twin) * 0.6 + k / 3) % 1; return <circle key={k} r={16 + ph * 80} fill="none" stroke={POS} strokeOpacity={0.4 * (1 - ph)} strokeWidth={1.8} />; })}
      <circle r={26} fill="none" stroke={POS} strokeOpacity={0.25} strokeWidth={8} /><circle r={12} fill={POS} /></g>}
  </g>;
};

/** THE VILLAIN — the crowd chasing: a price line with a gap-up step (illustrative shape), a swarm of coral dots rushing to the top of the gap,
 *  then the give-back. e = line draw 0..1; `rush` local time the swarm starts; `fall` local time the give-back tail draws (−1 = never);
 *  `mir` local time a mint mirror image (reflected about the dashed axis = the fade / short) draws (−1 = never). Shapes only: no numbers. */
export const Crowd: React.FC<{ x?: number; y?: number; w?: number; h?: number; t: number; e?: number; rush?: number; fall?: number; mir?: number; n?: number; o?: number }> =
  ({ x = 960, y = 500, w = 1200, h = 360, t, e = 1, rush = 0.8, fall = -1, mir = -1, n = 56, o = 1 }) => {
  const R = rng(5); const N = 70;
  const pre = Array.from({ length: N + 1 }, (_, i) => { const u = i / N; return [lerp(-w / 2, -w * 0.05, u), h * 0.16 - u * h * 0.06 + (R() - 0.5) * 12] as const; });
  const post = Array.from({ length: 31 }, (_, i) => { const u = i / 30; return [lerp(w * 0.02, w * 0.16, u), -h * 0.3 - Math.sin(u * Math.PI * 0.5) * h * 0.08 + (R() - 0.5) * 8] as const; });
  const apex = post[30]; const tail = Array.from({ length: 41 }, (_, i) => { const u = i / 40; return [lerp(apex[0], w / 2, u), apex[1] + Math.pow(u, 0.8) * h * 0.42 + (R() - 0.5) * 10] as const; });
  const gapA = pre[N], gapB = post[0]; const fl = fall < 0 ? 0 : rp(t, fall, 1.4); const mr = mir < 0 ? 0 : rp(t, mir, 1.2);
  const sw = Array.from({ length: n }, (_, i) => ({ sx: lerp(-w / 2, -w * 0.12, R()), sy: lerp(h * 0.05, h * 0.5, R()), d: R() * 0.9, ph: R() * 6.28 }));
  const line = <g><Glow d={path(pre)} c={W(0.85)} sw={2.4} e={c01(e * 2)} />
    {dr(`M${gapA[0]},${gapA[1]} L${gapB[0]},${gapB[1]}`, c01(e * 2 - 1), GOLD, 2, { strokeDasharray: "3 7" })}
    <Glow d={path(post)} c={W(0.85)} sw={2.4} e={c01(e * 2 - 1)} />
    {fl > 0 && <Glow d={path(tail)} c={NEG} sw={2.4} e={fl} />}</g>;
  return <g transform={`translate(${x},${y})`} opacity={o}>
    {mr > 0 && <line x1={-w / 2} x2={w / 2} y1={h * 0.22} y2={h * 0.22} stroke={W(0.25)} strokeDasharray="2 8" opacity={mr} />}
    {line}
    {mr > 0 && <g transform={`translate(0,${h * 0.44}) scale(1,-1)`} opacity={mr}><Glow d={path(pre)} c={POS} sw={2} e={mr} /><Glow d={path(post)} c={POS} sw={2} e={mr} />{fl > 0 && <Glow d={path(tail)} c={POS} sw={2.4} e={Math.min(fl, mr)} />}</g>}
    {sw.map((s, i) => { const k = rp(t, rush + s.d * 0.6, 1.1, EIO); const jx = Math.cos(t * 3 + s.ph) * 22 * k, jy = Math.sin(t * 2.4 + s.ph) * 16 * k;
      const ax = apex[0] - 30 + jx + (s.sx - lerp(-w / 2, -w * 0.12, 0.5)) * 0.06, ay = apex[1] - 34 + jy;
      return <circle key={i} cx={lerp(s.sx, ax, k)} cy={lerp(s.sy, ay, k)} r={3.4} fill={NEG} opacity={(rush < 99 ? 1 : 0) * c01(e * 2) * (0.35 + 0.65 * k)} />; })}
  </g>;
};

/** Sorted distribution of the 362 signals vs the random twin (ILLUSTRATIVE heights; exact COUNT of positive bars = `pos`, 51.9% of 362 → 188).
 *  e = bars grow left→right; `hl` local time to outline the 11 that survive the luck correction (illustratively 6 at the losing tail, 5 at the winning tail); `grey` = all grey. */
export const bars362 = (pos: number, seed = 4) => { const R = rng(seed); const neg = 362 - pos;
  const n = Array.from({ length: neg }, (_, i) => -Math.min(2.2, 0.005 + Math.pow((neg - i) / neg, 4.2) * 2.3 * (0.85 + R() * 0.3)));
  const p = Array.from({ length: pos }, (_, i) => Math.min(2.2, 0.005 + Math.pow((i + 1) / pos, 4.2) * 2.1 * (0.85 + R() * 0.3)));
  return [...n.sort((a, b) => a - b), ...p.sort((a, b) => a - b)]; };
export const Bars362: React.FC<{ t: number; pos?: number; e?: number; hl?: number; grey?: boolean; x?: number; y?: number; w?: number; h?: number; o?: number; dim?: number }> =
  ({ t, pos = 188, e = 1, hl = -1, grey = false, x = 180, y = 470, w = 1560, h = 300, o = 1, dim = 0 }) => {
  const v = bars362(pos); const bw = w / 362; const k = (pct: number) => (pct / 2) * h * 0.5; const shown = Math.round(362 * c01(e)); const H = hl < 0 ? 0 : rp(t, hl, 0.6);
  return <g opacity={o}>
    {[-2, -1, 0, 1, 2].map((g) => <g key={g}><line x1={x} x2={x + w} y1={y - k(g)} y2={y - k(g)} stroke={W(g === 0 ? 0.5 : 0.1)} strokeWidth={g === 0 ? 1.5 : 1} strokeDasharray={g === 0 ? undefined : "2 8"} /><Lb x={x - 18} y={y - k(g) + 9} s={`${g > 0 ? "+" : g < 0 ? "−" : ""}${Math.abs(g)}%`} size={24} a="end" o={0.7} /></g>)}
    {v.slice(0, shown).map((val, i) => { const hh = k(val); const isS = i < 6 || i >= 362 - 5; const col = grey ? W(0.55) : val >= 0 ? POS : NEG;
      return <rect key={i} x={x + i * bw} y={hh >= 0 ? y - hh : y} width={bw * 0.72} height={Math.max(1, Math.abs(hh))} fill={col} fillOpacity={isS ? 0.9 : 0.85 * (1 - dim * H)} stroke={isS && H > 0 ? GOLD : "none"} strokeWidth={isS ? 2 * H : 0} />; })}
  </g>;
};

export { rp, lerp, c01, rng, EZ, EIO, GOLD };
