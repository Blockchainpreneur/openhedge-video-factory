// BN v1 — shared motifs (orchestrator-owned; act agents import, never edit; copy under a new name for variants).
// Style: thin luminous line art (1.5–3 px), POS (mint) / NEG (coral) / GOLD accents, white pills, negative space. Glow = stacked low-opacity strokes INSIDE the svg (no CSS filters).
// Illustrative shapes carry no numbers; every printed number comes from SRC or the narration.
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { rp, lerp, c01, rng, Tag, EZ, EIO, GOLD, TEAL, LILAC } from "../gpt2/hooks";

export const W = (a: number) => `rgba(255,255,255,${a})`;
export const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, overflow: "visible" }}>{children}</svg>;
export const Lb = (p: { x: number; y: number; s: string; size?: number; c?: string; a?: "start" | "middle" | "end"; o?: number; w?: number }) =>
  <text x={p.x} y={p.y} fill={p.c ?? C.text2} fontFamily={display} fontSize={p.size ?? 28} fontWeight={p.w ?? 400} textAnchor={p.a ?? "middle"} opacity={p.o ?? 1} style={{ fontVariantNumeric: "tabular-nums" }}>{p.s}</text>;
export const Big = (p: { x: number; y: number; s: string; size?: number; c?: string; a?: "start" | "middle" | "end"; o?: number }) =>
  <text x={p.x} y={p.y} fill={p.c ?? "#fff"} fontFamily={display} fontSize={p.size ?? 140} fontWeight={300} textAnchor={p.a ?? "middle"} opacity={p.o ?? 1} letterSpacing="-0.04em" style={{ fontVariantNumeric: "tabular-nums" }}>{p.s}</text>;
/** White pill (Geist, size 30 default). `bg` tints it (POS / NEG / GOLD). */
export const Pill = (p: { x: number; y: number; s: string; bg?: string; o?: number; size?: number }) => <Tag {...p} size={p.size ?? 30} />;
/** Draw-on path. e = 0..1 progress. */
export const dr = (d: string, e: number, stroke: string, sw = 2.5, extra: React.SVGProps<SVGPathElement> = {}) =>
  <path d={d} fill="none" stroke={stroke} strokeWidth={sw} pathLength={1} strokeDasharray={`${Math.max(0, e)} 1`} strokeLinecap="round" strokeLinejoin="round" {...extra} />;
/** Luminous stroke: 3 stacked strokes (wide/faint → thin/bright). */
export const Glow = (p: { d: string; c: string; sw?: number; e?: number; o?: number }) => { const e = p.e ?? 1, sw = p.sw ?? 2.5;
  return <g opacity={p.o ?? 1}>{dr(p.d, e, p.c, sw * 5, { strokeOpacity: 0.07 })}{dr(p.d, e, p.c, sw * 2.4, { strokeOpacity: 0.16 })}{dr(p.d, e, p.c, sw)}</g>; };
export const path = (pts: readonly (readonly [number, number])[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
/** Thousands separator: fm(684862) = "684,862". */
export const fm = (v: number, d = 0) => v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
/** Counter that lands EXACTLY on `to` at `t0+d` and holds. Keep d short (≤ 1.2 s) so the exact value holds ≥ 1 s on screen. */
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

/** Expanding pulse rings (a hit on a cue). */
export const Pulse: React.FC<{ x: number; y: number; t: number; at?: number; c?: string; r?: number }> = ({ x, y, t, at = 0, c = POS, r = 20 }) => {
  if (t < at) return null; return <g>{[0, 1, 2].map((k) => { const ph = ((t - at) * 0.7 + k / 3) % 1; return <circle key={k} cx={x} cy={y} r={r + ph * r * 4} fill="none" stroke={c} strokeOpacity={0.45 * (1 - ph)} strokeWidth={2} />; })}</g>;
};

/** Monogram ring for a person or creator without a photo (Richard Dennis "RD", Revelio Trading "RT", William Eckhart "WE"): thin ring + radial ticks + initials + name pill below. */
export const Monogram: React.FC<{ x: number; y: number; r?: number; t: number; at?: number; ini: string; name?: string; role?: string; c?: string }> = ({ x, y, r = 120, t, at = 0, ini, name, role, c = C.peach }) => {
  const e = rp(t, at, 0.7);
  if (e <= 0) return null;
  return <g opacity={e}>
    <TickRing x={x} y={y} r={r * 1.18} t={t} n={72} major={6} e={e} o={0.55} spin={3} />
    <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.55)" stroke={c} strokeWidth={2.2} />
    <text x={x} y={y + r * 0.2} textAnchor="middle" fill={c} fontFamily={display} fontWeight={300} fontSize={r * 0.62} letterSpacing="0.02em">{ini}</text>
    {name && <Pill x={x} y={y + r * 1.18 + 52} s={name} size={28} o={rp(t, at + 0.3, 0.5)} />}
    {role && <Lb x={x} y={y + r * 1.18 + 104} s={role} size={26} o={rp(t, at + 0.5, 0.5)} />}
  </g>;
};

/** Journal / paper glyph: thin rectangle, ruled lines, year + ≤ 4-word title. */
export const Paper: React.FC<{ x: number; y: number; t: number; at?: number; year: string; title: string; sub?: string; w?: number }> = ({ x, y, t, at = 0, year, title, sub, w = 300 }) => {
  const e = rp(t, at, 0.7); if (e <= 0) return null; const h = w * 1.3;
  return <g opacity={e} transform={`translate(${x},${y + (1 - e) * 30})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill="rgba(4,9,13,0.55)" stroke={W(0.75)} strokeWidth={1.8} />
    <line x1={-w / 2 + 24} x2={w / 2 - 24} y1={-h / 2 + 62} y2={-h / 2 + 62} stroke={W(0.4)} />
    <text x={0} y={-h / 2 + 46} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={30} fontWeight={400}>{year}</text>
    <text x={0} y={-h / 2 + 112} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={30} fontWeight={500}>{title}</text>
    {sub && <text x={0} y={-h / 2 + 152} textAnchor="middle" fill={W(0.7)} fontFamily={display} fontSize={22}>{sub}</text>}
    {Array.from({ length: 9 }, (_, i) => <line key={i} x1={-w / 2 + 28} x2={w / 2 - 28 - (i % 3) * 30} y1={-h / 2 + 190 + i * 22} y2={-h / 2 + 190 + i * 22} stroke={W(0.22)} strokeWidth={1.4} strokeDasharray={`${c01(e * 1.4 - i * 0.05)} 1`} pathLength={1} />)}
  </g>;
};

// ───────────────────────── THE HERO: the turtle breakout (Donchian channel) ─────────────────────────
/** Illustrative daily price path (sideways, then a trend) + its 20-day-high channel, the breakout entry, the fixed 2-ATR stop, the 10-day-low trailing stop and the exit.
 *  Pure shape: never label with values. Returns per-index arrays in data units. */
export const bkSeries = (() => {
  const R = rng(19); const N = 150; const px: number[] = []; let v = 100;
  for (let i = 0; i < N; i++) { const drift = i < 52 ? 0 : i < 110 ? 1.0 : -1.1; v += drift + (R() - 0.5) * (i < 52 ? 2.2 : 1.5) + (i < 52 ? Math.sin(i / 6) * 0.35 : 0); px.push(v); }
  const hi = px.map((p, i) => Math.max(...px.slice(Math.max(0, i - 20), i).concat(i ? [] : [p])));
  const lo = px.map((p, i) => Math.min(...px.slice(Math.max(0, i - 10), i).concat(i ? [] : [p])));
  let entry = 60; for (let i = 52; i < N; i++) { if (px[i] > hi[i]) { entry = i; break; } }
  const atr = 2.0; const stop = px[entry] - 2 * atr * 1.6;
  let exit = N - 1; for (let i = entry + 3; i < N; i++) { if (px[i] < Math.max(stop, lo[i])) { exit = i; break; } }
  const mn = Math.min(...px), mx = Math.max(...px);
  return { N, px, hi, lo, entry, exit, stop, mn, mx };
})();

/** THE HERO — the turtle rules on one chart. x,y = top-left of the plot, w,h its size. e = price draw 0..1 (left→right).
 *  Local times (−1 = never): `band` 20-day-high channel draws, `buy` breakout entry ring, `stop` fixed 2-ATR stop (coral dashed), `trail` 10-day-low trailing stop (mint steps), `exit` exit ring + trade arc.
 *  `labels` shows the small data labels ("20-day high", "BUY", "2 ATR", "10-day low", "EXIT"). */
export const Breakout: React.FC<{ x?: number; y?: number; w?: number; h?: number; t: number; e?: number; band?: number; buy?: number; stop?: number; trail?: number; exit?: number; labels?: boolean; o?: number }> =
  ({ x = 200, y = 200, w = 1520, h = 560, t, e = 1, band = -1, buy = -1, stop = -1, trail = -1, exit = -1, labels = true, o = 1 }) => {
  const S = bkSeries; const X = (i: number) => x + (i / (S.N - 1)) * w; const Y = (v: number) => y + h - ((v - S.mn + 4) / (S.mx - S.mn + 8)) * h;
  const shown = Math.max(2, Math.round(S.N * c01(e)));
  const price = path(S.px.slice(0, shown).map((v, i) => [X(i), Y(v)] as const));
  const step = (arr: number[], a: number, b: number) => { let d = ""; for (let i = a; i < b; i++) { d += `${i === a ? "M" : "L"}${X(i).toFixed(1)},${Y(arr[i]).toFixed(1)} L${X(i + 1).toFixed(1)},${Y(arr[i]).toFixed(1)} `; } return d; };
  const B = band < 0 ? 0 : rp(t, band, 1.0); const Bu = buy < 0 ? 0 : rp(t, buy, 0.5); const St = stop < 0 ? 0 : rp(t, stop, 0.6); const Tr = trail < 0 ? 0 : rp(t, trail, 1.2); const Ex = exit < 0 ? 0 : rp(t, exit, 0.6);
  const ex = X(S.entry), ey = Y(S.px[S.entry]); const xx = X(S.exit), xy = Y(S.px[S.exit]);
  const trailMax = S.lo.map((l, i) => (i < S.entry ? l : Math.max(...S.lo.slice(S.entry, i + 1))));
  return <g opacity={o}>
    {[0, 1, 2, 3, 4].map((k) => <line key={k} x1={x} x2={x + w} y1={y + (k / 4) * h} y2={y + (k / 4) * h} stroke={W(0.07)} strokeDasharray="2 10" />)}
    {B > 0 && dr(step(S.hi, 21, Math.min(shown, S.N - 1)), B, GOLD, 1.8, { strokeDasharray: undefined, strokeOpacity: 0.85 })}
    <Glow d={price} c={W(0.9)} sw={2.4} />
    {Bu > 0 && <g><Pulse x={ex} y={ey} t={t} at={buy} c={POS} r={16} /><circle cx={ex} cy={ey} r={13} fill="none" stroke={POS} strokeWidth={3} /><circle cx={ex} cy={ey} r={4.5} fill={POS} /></g>}
    {St > 0 && <g opacity={St}><line x1={ex} x2={lerp(ex, X(S.exit), St)} y1={Y(S.stop)} y2={Y(S.stop)} stroke={NEG} strokeWidth={2} strokeDasharray="6 7" />
      <line x1={ex} x2={ex} y1={ey} y2={Y(S.stop)} stroke={NEG} strokeOpacity={0.6} strokeWidth={1.4} strokeDasharray="2 5" /></g>}
    {Tr > 0 && dr(step(trailMax, S.entry, Math.min(S.exit, shown - 1)), Tr, POS, 2.2)}
    {Ex > 0 && <g opacity={Ex}><path d={`M${ex},${ey - 30} Q${(ex + xx) / 2},${Math.min(ey, xy) - 150} ${xx},${xy - 30}`} fill="none" stroke={POS} strokeWidth={2} strokeDasharray="4 6" />
      <circle cx={xx} cy={xy} r={12} fill="none" stroke={W(0.9)} strokeWidth={2.4} /></g>}
    {labels && <g>
      {B > 0 && <Lb x={X(30)} y={Y(S.hi[30]) - 22} s="20-day high" c={GOLD} size={26} o={B} />}
      {Bu > 0 && <Pill x={ex - 10} y={ey - 64} s="BUY" bg={POS} size={26} o={Bu} />}
      {St > 0 && <Lb x={ex + 18} y={Y(S.stop) + 38} s="stop · 2 ATR" c={NEG} size={26} a="start" o={St} />}
      {Tr > 0 && <Lb x={X(S.entry + 30)} y={Y(trailMax[S.entry + 30]) + 44} s="10-day low" c={POS} size={26} o={Tr} />}
      {Ex > 0 && <Pill x={xx} y={xy + 56} s="EXIT" size={26} o={Ex} />}
    </g>}
  </g>;
};

// ───────────────────────── THE VILLAIN: luck — the random twin / "the random button" ─────────────────────────
/** The random twins on the SAME price path as `Breakout`: the real trade (mint arc, breakout entry → exit) and `n` coral twins with the same holding time
 *  but random entry moments, appearing one by one from local time `at` (stagger `gap` s). Shape only. */
export const Twins: React.FC<{ x?: number; y?: number; w?: number; h?: number; t: number; at?: number; n?: number; gap?: number; real?: boolean; e?: number; o?: number; seed?: number }> =
  ({ x = 200, y = 200, w = 1520, h = 560, t, at = 0.3, n = 14, gap = 0.12, real = true, e = 1, o = 1, seed = 7 }) => {
  const S = bkSeries; const X = (i: number) => x + (i / (S.N - 1)) * w; const Y = (v: number) => y + h - ((v - S.mn + 4) / (S.mx - S.mn + 8)) * h;
  const L = S.exit - S.entry; const R = rng(seed); const starts = Array.from({ length: n }, () => Math.floor(R() * (S.N - 1 - L)));
  const arc = (a: number, k: number) => { const b = a + L; const ax = X(a), ay = Y(S.px[a]), bx = X(b), by = Y(S.px[b]); return `M${ax.toFixed(1)},${ay.toFixed(1)} Q${((ax + bx) / 2).toFixed(1)},${(Math.min(ay, by) - 70 - k * 6).toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)}`; };
  return <g opacity={o}>
    <Glow d={path(S.px.slice(0, Math.max(2, Math.round(S.N * c01(e)))).map((v, i) => [X(i), Y(v)] as const))} c={W(0.55)} sw={2} />
    {real && <g><Glow d={arc(S.entry, 4)} c={POS} sw={2.4} /><circle cx={X(S.entry)} cy={Y(S.px[S.entry])} r={7} fill={POS} /></g>}
    {starts.map((s, k) => { const a = rp(t, at + k * gap, 0.45); if (a <= 0) return null;
      return <g key={k} opacity={a}>{dr(arc(s, k % 5), a, NEG, 1.8, { strokeOpacity: 0.8 })}<circle cx={X(s)} cy={Y(S.px[s])} r={5} fill={NEG} /></g>; })}
  </g>;
};

/** The random button (the villain's face): a thin coral ring-button with a die-pip face, pressed on `press` (local s). */
export const RandomButton: React.FC<{ x: number; y: number; r?: number; t: number; press?: number; o?: number }> = ({ x, y, r = 110, t, press = -1, o = 1 }) => {
  const p = press < 0 ? 0 : Math.sin(Math.PI * c01((t - press) / 0.35)); const pips: [number, number][] = [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]];
  return <g transform={`translate(${x},${y})`} opacity={o}>
    <TickRing x={0} y={0} r={r * 1.25} t={t} n={60} major={5} c={NEG} o={0.45} spin={-5} />
    <circle r={r} fill="rgba(4,9,13,0.5)" stroke={NEG} strokeWidth={2.4} />
    <circle r={r * (0.78 - 0.08 * p)} fill="none" stroke={NEG} strokeOpacity={0.5} strokeWidth={1.4} />
    <g transform={`rotate(${Math.sin(t * 0.8) * 8}) scale(${1 - 0.1 * p})`}>{pips.map(([a, b], i) => <circle key={i} cx={a * r * 0.3} cy={b * r * 0.3} r={r * 0.075} fill={NEG} />)}</g>
    {press >= 0 && <Pulse x={0} y={0} t={t} at={press} c={NEG} r={r * 0.6} />}
  </g>;
};

/** Random-twin histogram: a Wilkinson dot plot of the twins (each dot = runs/`dots`), ILLUSTRATIVE bell shape, with the breakout's result as a vertical line placed
 *  so that EXACTLY round(pct% × dots) dots sit at or right of it (coral = "as good or better"). Prints `${pct}%` (exact from SRC) and an optional market label.
 *  e = dots rise 0..1; `line` local time the breakout line drops; `fill` local time the right tail turns coral. */
export const TwinHist: React.FC<{ x?: number; y?: number; w?: number; h?: number; t: number; pct: number; label?: string; e?: number; line?: number; fill?: number; dots?: number; o?: number; size?: number }> =
  ({ x = 360, y = 760, w = 1200, h = 420, t, pct, label, e = 1, line = 0.8, fill = 1.2, dots = 160, o = 1, size = 1 }) => {
  // normal quantiles via inverse-erf approximation
  const q = (p: number) => { const a = 0.147, l = Math.log(1 - (2 * p - 1) ** 2); const s = Math.sign(2 * p - 1); return s * Math.sqrt(Math.sqrt((2 / (Math.PI * a) + l / 2) ** 2 - l / a) - (2 / (Math.PI * a) + l / 2)) * Math.SQRT2; };
  const vals = Array.from({ length: dots }, (_, i) => q((i + 0.5) / dots)); const bins = 34; const lo = -2.6, hi = 2.6; const bw = w / bins;
  const counts: number[] = Array(bins).fill(0); const pos = vals.map((v) => { const b = Math.max(0, Math.min(bins - 1, Math.floor(((v - lo) / (hi - lo)) * bins))); const k = counts[b]++; return [b, k] as const; });
  const right = Math.round((pct / 100) * dots); const cut = dots - right; // dots with index ≥ cut are "as good or better"
  const r = Math.min(bw * 0.36, 9); const dy = r * 2.25;
  const lineX = cut <= 0 ? x : cut >= dots ? x + w : x + (pos[cut][0] / bins) * w; // left edge of the bin holding the first "as good" dot
  const L = rp(t, line, 0.6); const F = rp(t, fill, 0.6);
  return <g opacity={o}>
    <line x1={x - 20} x2={x + w + 20} y1={y + 4} y2={y + 4} stroke={W(0.4)} strokeWidth={1.4} />
    {pos.map(([b, k], i) => { const a = c01(e * 1.6 - (k / 14) * 0.6); if (a <= 0) return null; const isR = i >= cut;
      return <circle key={i} cx={x + (b + 0.5) * bw} cy={y - r - k * dy} r={r * (0.6 + 0.4 * a)} fill={isR && F > 0 ? NEG : W(0.62)} fillOpacity={isR && F > 0 ? 0.55 + 0.45 * F : 0.75} />; })}
    {L > 0 && <g opacity={L}><line x1={lineX} x2={lineX} y1={y + 18} y2={lerp(y + 18, y - h, L)} stroke={POS} strokeWidth={2.6} />
      <circle cx={lineX} cy={y - h} r={7} fill={POS} /><Lb x={lineX} y={y - h - 22} s="breakout" c={POS} size={24 * size} /></g>}
    {F > 0 && <Pill x={Math.min(x + w - 60, lineX + 130 * size)} y={y - h * 0.62} s={`${pct}%`} bg={NEG} size={34 * size} o={F} />}
    {label && <Lb x={x + w / 2} y={y + 52 * size} s={label} c="#fff" size={30 * size} o={c01(e * 2)} />}
  </g>;
};

// ───────────────────────── THE HIDDEN ENGINE: the drift (the market going up) ─────────────────────────
/** A gold vector field: a dotted lattice of small arrows all leaning up-right (the market's drift). e = arrows grow 0..1 (sweeping left→right); `ang` lean in degrees. */
export const Drift: React.FC<{ x?: number; y?: number; w?: number; h?: number; t: number; e?: number; ang?: number; c?: string; o?: number; cols?: number; rows?: number }> =
  ({ x = 160, y = 140, w = 1600, h = 720, t, e = 1, ang = -32, c = GOLD, o = 1, cols = 22, rows = 9 }) => {
  const out: React.ReactNode[] = [];
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const px = x + (i + 0.5) * (w / cols), py = y + (j + 0.5) * (h / rows); const a = c01(e * 1.5 - (i / cols) * 0.5);
    const wob = Math.sin(t * 1.6 + i * 0.5 + j * 0.9) * 6; const th = ((ang + wob) * Math.PI) / 180; const L = 26 * a;
    const ex = px + Math.cos(th) * L, ey = py + Math.sin(th) * L; const hx = Math.cos(th + 2.6) * 9 * a, hy = Math.sin(th + 2.6) * 9 * a, kx = Math.cos(th - 2.6) * 9 * a, ky = Math.sin(th - 2.6) * 9 * a;
    out.push(<g key={`${i}-${j}`} opacity={0.25 + 0.6 * a}><circle cx={px} cy={py} r={1.6} fill={W(0.35)} />
      {a > 0.02 && <path d={`M${px.toFixed(1)},${py.toFixed(1)} L${ex.toFixed(1)},${ey.toFixed(1)} M${(ex + hx).toFixed(1)},${(ey + hy).toFixed(1)} L${ex.toFixed(1)},${ey.toFixed(1)} L${(ex + kx).toFixed(1)},${(ey + ky).toFixed(1)}`} stroke={c} strokeWidth={1.8} fill="none" strokeLinecap="round" />}</g>);
  }
  return <g opacity={o}>{out}</g>;
};

// ───────────────────────── THE SEATBELT: the two falls (drawdown curves) ─────────────────────────
/** Underwater curves (drawdown from the peak, 0 at top, −50% at the bottom): doing nothing (white → coral trough, min EXACTLY −42.7%) and the strategy (mint, min EXACTLY −27.7%).
 *  Shapes illustrative, minima exact (SRC). e1/e2 = draw progress; `lab` local time the trough pills land. */
export const Seatbelt: React.FC<{ x?: number; y?: number; w?: number; h?: number; t: number; e1?: number; e2?: number; lab?: number; o?: number; holdMin?: number; stratMin?: number }> =
  ({ x = 260, y = 230, w = 1400, h = 560, t, e1 = 1, e2 = 1, lab = -1, o = 1, holdMin = 42.7, stratMin = 27.7 }) => {
  const N = 140; const Y = (dd: number) => y + (dd / 50) * h; const X = (i: number) => x + (i / (N - 1)) * w;
  const dips = (amps: [number, number, number][]) => Array.from({ length: N }, (_, i) => Math.min(50, amps.reduce((s, [c, wd, a]) => s + a * Math.exp(-(((i - c) / wd) ** 2)), 0)));
  const norm = (arr: number[], mn: number) => { const m = Math.max(...arr); return arr.map((v) => (v / m) * mn); };
  const hold = norm(dips([[18, 5, 30], [48, 9, 50], [60, 6, 18], [100, 7, 22], [126, 5, 16]]), holdMin);
  const strat = norm(dips([[18, 4, 22], [48, 8, 50], [100, 6, 20], [126, 4, 26]]), stratMin);
  const P = (arr: number[], e: number) => path(arr.slice(0, Math.max(2, Math.round(N * c01(e)))).map((v, i) => [X(i), Y(v)] as const));
  const L = lab < 0 ? 0 : rp(t, lab, 0.5); const ih = hold.indexOf(Math.max(...hold)), is = strat.indexOf(Math.max(...strat));
  return <g opacity={o}>
    {[0, 10, 20, 30, 40, 50].map((g) => <g key={g}><line x1={x} x2={x + w} y1={Y(g)} y2={Y(g)} stroke={W(g === 0 ? 0.5 : 0.09)} strokeDasharray={g === 0 ? undefined : "2 9"} /><Lb x={x - 18} y={Y(g) + 9} s={g === 0 ? "0%" : `−${g}%`} size={24} a="end" o={0.7} /></g>)}
    <Glow d={P(hold, e1)} c={W(0.8)} sw={2.2} />
    <Glow d={P(strat, e2)} c={POS} sw={2.6} />
    {L > 0 && <g opacity={L}>
      <circle cx={X(ih)} cy={Y(hold[ih])} r={9} fill="none" stroke={NEG} strokeWidth={2.4} /><Pill x={X(ih) + 150} y={Y(hold[ih]) + 6} s={`−${holdMin}%`} bg={NEG} size={34} />
      <circle cx={X(is)} cy={Y(strat[is])} r={9} fill="none" stroke={POS} strokeWidth={2.4} /><Pill x={X(is) - 150} y={Y(strat[is]) + 6} s={`−${stratMin}%`} bg={POS} size={34} />
    </g>}
  </g>;
};

// ───────────────────────── THE TURTLES: a hexagonal shell lattice ─────────────────────────
/** A turtle-shell hex lattice inside a ring. `n` cells light one by one from local time `at` (stagger `gap`); the last `gold` of them light GOLD (e.g. 23 turtles = 21 + 2). */
export const Shell: React.FC<{ x?: number; y?: number; r?: number; t: number; at?: number; n?: number; gold?: number; gap?: number; o?: number }> = ({ x = 960, y = 480, r = 300, t, at = 0.2, n = 23, gold = 2, gap = 0.06, o = 1 }) => {
  const s = r / 7.4; const cells: [number, number][] = [];
  for (let q = -8; q <= 8; q++) for (let k = -8; k <= 8; k++) { const cx = s * Math.sqrt(3) * (q + k / 2), cy = s * 1.5 * k; if (Math.hypot(cx, cy) < r - s * 0.9) cells.push([cx, cy]); }
  cells.sort((a, b) => Math.hypot(...a) - Math.hypot(...b));
  const hex = (cx: number, cy: number, k: number) => Array.from({ length: 6 }, (_, i) => { const a = (Math.PI / 3) * i + Math.PI / 6; return `${i ? "L" : "M"}${(cx + Math.cos(a) * k).toFixed(1)},${(cy + Math.sin(a) * k).toFixed(1)}`; }).join(" ") + "Z";
  return <g transform={`translate(${x},${y})`} opacity={o}>
    <TickRing x={0} y={0} r={r + 18} t={t} n={96} major={8} o={0.5} spin={2} />
    <ellipse rx={r} ry={r} fill="none" stroke={W(0.35)} strokeWidth={1.4} />
    {cells.map(([cx, cy], i) => { const lit = i < n ? rp(t, at + i * gap, 0.35) : 0; const g = i >= n - gold && i < n;
      return <path key={i} d={hex(cx, cy, s * 0.92)} fill={lit > 0 ? (g ? GOLD : POS) : "none"} fillOpacity={lit * 0.18} stroke={lit > 0 ? (g ? GOLD : POS) : W(0.16)} strokeOpacity={lit > 0 ? 0.5 + 0.5 * lit : 1} strokeWidth={lit > 0 ? 1.8 : 1} />; })}
  </g>;
};

export { rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC };
