// EVCOIN kit: thin luminous line art on one sky. Everything is drawn in a 1920×1080 SVG; no CSS filters (box CPU render).
// T = act-local seconds everywhere; `at` = the cue time an element enters.
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC } from "../gpt2/hooks";
import { Svg, Lb, Big, TickRing, dr, Glow, W, path, count } from "../bots/motifs";

export { rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, Svg, Lb, Big, TickRing, dr, Glow, W, path, count, POS, NEG, C, display };

export type Cue = (n: string) => number;
export type ActDef = { id: string; chapter: string; el: (T: number, q: Cue, dur: number) => React.ReactNode };

export const fmtN = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
/** overshoot spring 0→1 */
export const spr = (T: number, at: number) => { if (T < at) return 0; const x = T - at; return 1 - Math.exp(-7.5 * x) * Math.cos(10 * x); };
/** decaying pulse after `at` */
export const pk = (T: number, at: number, w = 0.5) => (T < at ? 0 : Math.max(0, 1 - (T - at) / w));

/** A scene alive in [a, b): fades and scales in, leaves upward. Slow breathing push while alive. */
export const Sc: React.FC<{ T: number; a: number; b?: number; children: React.ReactNode }> = ({ T, a, b = 1e9, children }) => {
  if (T < a - 0.05 || T > b + 0.35) return null;
  const i = rp(T, a - 0.05, 0.35), o = rp(T, b, 0.32);
  const k = (0.94 + 0.06 * i) * (1 + 0.025 * c01((T - a) / 8)) * (1 + 0.07 * o);
  return <g opacity={i * (1 - o)} transform={`translate(960,${500 - o * 30}) scale(${k}) translate(-960,-500)`}>{children}</g>;
};

/** Element that springs in at `at` at (x,y), then floats gently. `out` = leave time. */
export const In: React.FC<{ T: number; at: number; x: number; y: number; out?: number; from?: "up" | "down" | "left" | "right" | "pop"; o?: number; float?: number; s?: number; children: React.ReactNode }> =
  ({ T, at, x, y, out = 1e9, from = "up", o = 1, float = 4, s = 1, children }) => {
  if (T < at || T > out + 0.35) return null;
  const e = spr(T, at); const l = rp(T, out, 0.3);
  const dx = from === "left" ? -90 : from === "right" ? 90 : 0, dy = from === "up" ? 50 : from === "down" ? -50 : 0;
  const k = s * (from === "pop" ? 0.5 + 0.5 * e : 0.9 + 0.1 * e) * (1 - 0.15 * l);
  const fy = float * Math.sin(T * 1.7 + x * 0.013 + y * 0.007);
  return <g transform={`translate(${x + dx * (1 - e)},${y + dy * (1 - e) + fy - 24 * l}) scale(${k})`} opacity={o * c01((T - at) * 6) * (1 - l)}>{children}</g>;
};

/** White pill, centred on (0,0). */
export const Pill: React.FC<{ s: string; size?: number; bg?: string; c?: string }> = ({ s, size = 34, bg = "#fff", c = "#0A0A0A" }) => {
  const w = s.length * size * 0.55 + size * 1.7, h = size * 1.75;
  return <g><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={bg} /><text y={size * 0.35} textAnchor="middle" fill={c} fontFamily={display} fontWeight={500} fontSize={size} style={{ fontVariantNumeric: "tabular-nums" }}>{s}</text></g>;
};
/** Honesty tag for any concept drawing / our own arithmetic. */
export const Note: React.FC<{ s?: string; size?: number; col?: string }> = ({ s = "SKETCH", size = 26, col = W(0.78) }) => {
  const w = s.length * size * 0.68 + size * 1.8, h = size * 1.7;
  return <g><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill="rgba(4,9,13,0.75)" stroke={col} strokeWidth={1.8} strokeDasharray="7 5" /><text y={size * 0.36} textAnchor="middle" fill={col} fontFamily={display} fontSize={size} letterSpacing="0.1em">{s}</text></g>;
};
export const Txt: React.FC<{ s: string; size?: number; c?: string; a?: "start" | "middle" | "end"; w?: number; x?: number; y?: number; o?: number; ls?: string }> = ({ s, size = 40, c = "#fff", a = "middle", w = 400, x = 0, y = 0, o = 1, ls }) =>
  <text x={x} y={y} textAnchor={a} fill={c} fontFamily={display} fontSize={size} fontWeight={w} opacity={o} letterSpacing={ls} style={{ fontVariantNumeric: "tabular-nums" }}>{s}</text>;

/** Thin-line card centred on (0,0). */
export const Card: React.FC<{ w: number; h: number; col?: string; hot?: number; children?: React.ReactNode; fill?: string }> = ({ w, h, col = W(0.35), hot = 0, children, fill = "rgba(4,9,13,0.66)" }) =>
  <g><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={22} fill={fill} stroke={col} strokeWidth={2} />
    {hot > 0 && <rect x={-w / 2 - 10 * hot} y={-h / 2 - 10 * hot} width={w + 20 * hot} height={h + 20 * hot} rx={30} fill="none" stroke={col} strokeOpacity={0.5 * (1 - hot * 0.6)} strokeWidth={3} />}
    {children}</g>;

/** Ring burst on a hit. */
export const Burst: React.FC<{ T: number; at: number; x: number; y: number; c?: string; R?: number }> = ({ T, at, x, y, c = POS, R = 220 }) => {
  const u = (T - at) / 0.8; if (u < 0 || u > 1) return null;
  return <g>{[0, 0.18].map((d, i) => { const v = c01((u - d) / (1 - d)); return <circle key={i} cx={x} cy={y} r={30 + R * EZ(v)} fill="none" stroke={c} strokeWidth={3 * (1 - v) + 0.5} opacity={(1 - v) * (v > 0 ? 1 : 0)} />; })}
    {Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * 6.283; const r0 = R * 0.5 + R * 0.7 * EZ(u), r1 = r0 + 36 * (1 - u); return <line key={i} x1={x + Math.cos(a) * r0} y1={y + Math.sin(a) * r0} x2={x + Math.cos(a) * r1} y2={y + Math.sin(a) * r1} stroke={c} strokeWidth={2} opacity={1 - u} />; })}</g>;
};

/** Dot stream along a quadratic curve (hand-off between figures). */
export const Flow: React.FC<{ T: number; a: [number, number]; b: [number, number]; t0: number; t1?: number; c?: string; n?: number; lift?: number }> = ({ T, a, b, t0, t1 = 1e9, c = POS, n = 9, lift = 110 }) => {
  if (T < t0 || T > t1 + 0.4) return null; const mx = (a[0] + b[0]) / 2, my = Math.min(a[1], b[1]) - lift;
  return <g opacity={(1 - rp(T, t1, 0.35)) * rp(T, t0, 0.3)}>
    <path d={`M${a[0]},${a[1]} Q${mx},${my} ${b[0]},${b[1]}`} fill="none" stroke={c} strokeOpacity={0.25} strokeWidth={1.5} strokeDasharray="3 8" />
    {Array.from({ length: n }, (_, k) => { const s = ((T - t0) * 0.9 + k / n) % 1, u = 1 - s; return <circle key={k} cx={u * u * a[0] + 2 * u * s * mx + s * s * b[0]} cy={u * u * a[1] + 2 * u * s * my + s * s * b[1]} r={3 + 3 * Math.sin(s * Math.PI)} fill={c} opacity={Math.sin(s * Math.PI)} />; })}
  </g>;
};

/** The recurring hero: a coin. Spins when `spin` (radians) changes; face = BUY / SELL / "?" / "!". */
export const Coin: React.FC<{ T: number; r?: number; face?: "BUY" | "SELL" | "?" | "!" | "$" | "auto"; flipAt?: number[]; idle?: number }> = ({ T, r = 100, face = "auto", flipAt = [], idle = 1.1 }) => {
  let boost = 0; for (const f of flipAt) boost += Math.PI * 6 * rp(T, f, 0.75, EIO);
  const a = T * idle + boost; const cs = Math.cos(a); const sx = Math.max(0.07, Math.abs(cs));
  const f = face === "auto" ? (cs >= 0 ? "BUY" : "SELL") : face; const col = f === "BUY" ? POS : f === "SELL" ? NEG : GOLD;
  return <g>
    <TickRing x={0} y={0} r={r * 1.22} t={T} n={56} major={7} c={col} o={0.6} spin={22} />
    <g transform={`scale(${face === "auto" ? sx : 0.9 + 0.1 * sx},1)`}>
      <circle r={r} fill="rgba(4,9,13,0.85)" stroke={col} strokeWidth={r * 0.05} />
      <circle r={r * 0.82} fill="none" stroke={col} strokeOpacity={0.45} strokeWidth={1.5} strokeDasharray="4 6" />
      <text y={r * (f.length > 1 ? 0.14 : 0.28)} textAnchor="middle" fill={col} fontFamily={display} fontWeight={500} fontSize={r * (f.length > 1 ? 0.44 : 0.8)}>{f}</text>
    </g>
  </g>;
};

/** Grid of n account squares; state(i) → "idle" | "win" | "fail" | "q". Squares pop in staggered from `at`. */
export const Squares: React.FC<{ T: number; at: number; n: number; per?: number; size?: number; gap?: number; state: (i: number) => "idle" | "win" | "fail" | "q"; stagger?: number }> = ({ T, at, n, per = n, size = 80, gap = 18, state, stagger = 0.06 }) => {
  const rows = Math.ceil(n / per);
  return <g>{Array.from({ length: n }, (_, i) => { const r = Math.floor(i / per), c = i % per; const x = (c - (per - 1) / 2) * (size + gap), y = (r - (rows - 1) / 2) * (size + gap); const e = spr(T, at + i * stagger); const s = state(i);
    const col = s === "win" ? POS : s === "fail" ? NEG : s === "q" ? GOLD : W(0.55);
    return <g key={i} transform={`translate(${x},${y + 3 * Math.sin(T * 2.2 + i * 0.7)}) scale(${e})`} opacity={c01(e * 2)}>
      <rect x={-size / 2} y={-size / 2} width={size} height={size} rx={size * 0.18} fill={s === "idle" || s === "q" ? "rgba(4,9,13,0.6)" : col} fillOpacity={s === "fail" ? 0.28 : s === "win" ? 0.9 : 1} stroke={col} strokeWidth={2.5} />
      {s === "win" && <text y={size * 0.17} textAnchor="middle" fill="#0A0A0A" fontFamily={display} fontWeight={600} fontSize={size * 0.5}>$</text>}
      {s === "fail" && <path d={`M${-size * 0.18},${-size * 0.18} L${size * 0.18},${size * 0.18} M${size * 0.18},${-size * 0.18} L${-size * 0.18},${size * 0.18}`} stroke={NEG} strokeWidth={3.5} strokeLinecap="round" />}
      {s === "q" && <text y={size * 0.2} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={size * 0.55}>?</text>}
    </g>; })}</g>;
};

/** Cross-out lines. */
export const Cross: React.FC<{ T: number; at: number; w: number; h: number; c?: string }> = ({ T, at, w, h, c = NEG }) =>
  <g>{T >= at && <Glow d={`M${-w / 2},${-h / 2} L${w / 2},${h / 2}`} c={c} sw={6} e={rp(T, at, 0.25)} />}{T >= at + 0.15 && <Glow d={`M${w / 2},${-h / 2} L${-w / 2},${h / 2}`} c={c} sw={6} e={rp(T, at + 0.15, 0.25)} />}</g>;

export const Check: React.FC<{ r?: number; ok?: boolean }> = ({ r = 30, ok = true }) =>
  <g><circle r={r} fill={ok ? POS : NEG} /><path d={ok ? `M${-r * 0.45},0 L${-r * 0.1},${r * 0.36} L${r * 0.48},${-r * 0.3}` : `M${-r * 0.35},${-r * 0.35} L${r * 0.35},${r * 0.35} M${r * 0.35},${-r * 0.35} L${-r * 0.35},${r * 0.35}`} fill="none" stroke="#0A0A0A" strokeWidth={r * 0.17} strokeLinecap="round" strokeLinejoin="round" /></g>;

/** Stamp: slams down, rotated, double border. */
export const Stamp: React.FC<{ T: number; at: number; s: string; c?: string; size?: number; rot?: number }> = ({ T, at, s, c = NEG, size = 70, rot = -8 }) => {
  if (T < at) return null; const e = rp(T, at, 0.22, EZ); const w = s.length * size * 0.68 + size, h = size * 1.7;
  return <g transform={`rotate(${rot}) scale(${2.2 - 1.2 * e})`} opacity={c01(e * 1.5)}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill="rgba(4,9,13,0.88)" stroke={c} strokeWidth={6} />
    <rect x={-w / 2 + 10} y={-h / 2 + 10} width={w - 20} height={h - 20} rx={10} fill="none" stroke={c} strokeWidth={2} />
    <text y={size * 0.36} textAnchor="middle" fill={c} fontFamily={display} fontWeight={600} fontSize={size} letterSpacing="0.06em">{s}</text>
  </g>;
};

/** Line-art robot (the AI agent). */
export const Robot: React.FC<{ T: number; armL?: number; armR?: number }> = ({ T, armL = 0, armR = 0 }) => {
  const blink = (T % 2.7) < 0.12 ? 0.15 : 1;
  return <g transform={`translate(0,${6 * Math.sin(T * 2)})`}>
    <line x1={0} y1={-150} x2={0} y2={-108} stroke="#fff" strokeWidth={3} /><circle cy={-158} r={10} fill={GOLD} opacity={0.6 + 0.4 * Math.sin(T * 6)} />
    <rect x={-70} y={-108} width={140} height={90} rx={26} fill="rgba(4,9,13,0.8)" stroke="#fff" strokeWidth={3} />
    <ellipse cx={-28} cy={-64} rx={11} ry={11 * blink} fill={TEAL} /><ellipse cx={28} cy={-64} rx={11} ry={11 * blink} fill={TEAL} />
    <rect x={-82} y={0} width={164} height={130} rx={26} fill="rgba(4,9,13,0.8)" stroke="#fff" strokeWidth={3} />
    {[0, 1, 2].map((i) => <line key={i} x1={-40} x2={-40 + 80 * (0.35 + 0.65 * Math.abs(Math.sin(T * 3 + i * 1.7)))} y1={36 + i * 26} y2={36 + i * 26} stroke={POS} strokeWidth={4} strokeLinecap="round" />)}
    <path d={`M-82,30 L${-82 - 100 * (0.5 + 0.5 * armL)},${80 - 110 * armL}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
    <path d={`M82,30 L${82 + 100 * (0.5 + 0.5 * armR)},${80 - 110 * armR}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
    <line x1={-34} y1={130} x2={-34} y2={180} stroke="#fff" strokeWidth={10} strokeLinecap="round" /><line x1={34} y1={130} x2={34} y2={180} stroke="#fff" strokeWidth={10} strokeLinecap="round" />
  </g>;
};

/** A sheet of fine print with a scanning magnifier. */
export const Doc: React.FC<{ T: number; w?: number; h?: number; title?: string; col?: string; scan?: boolean; lines?: number }> = ({ T, w = 300, h = 400, title, col = W(0.7), scan = false, lines = 9 }) => {
  const R = rng(7); const mx = Math.sin(T * 1.8) * w * 0.2, my = -h * 0.22 + ((T * 0.28) % 1) * h * 0.55;
  return <g><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill="rgba(4,9,13,0.75)" stroke={col} strokeWidth={2.5} />
    {title && <Txt s={title} size={30} y={-h / 2 + 48} />}
    {Array.from({ length: lines }, (_, i) => { const y = -h / 2 + 86 + i * ((h - 116) / lines); return <line key={i} x1={-w / 2 + 34} x2={-w / 2 + 34 + (w - 68) * (0.45 + 0.55 * R())} y1={y} y2={y} stroke={W(0.35)} strokeWidth={5} strokeLinecap="round" />; })}
    {scan && <g transform={`translate(${mx},${my})`}><circle r={48} fill="rgba(233,199,123,0.12)" stroke={GOLD} strokeWidth={6} /><line x1={34} y1={34} x2={74} y2={74} stroke={GOLD} strokeWidth={10} strokeLinecap="round" /></g>}
  </g>;
};

/** The EV formula, centred on (0,0). `show` = reveal time per token [EV, P, payout, fee]; `hot` = index highlighted. */
export const Formula: React.FC<{ T: number; show?: number[]; hot?: number; size?: number }> = ({ T, show = [0, 0, 0, 0], hot = -1, size = 72 }) => {
  const k = size / 72;
  const toks: [string, number, string, number][] = [["EV", -520, GOLD, 0], ["=", -418, W(0.6), 0], ["P(payout)", -222, "#fff", 1], ["×", -12, W(0.6), 2], ["payout", 148, "#fff", 2], ["−", 308, W(0.6), 3], ["fee", 420, NEG, 3]];
  return <g transform={`scale(${k})`}>{toks.map(([s, x, c, j], i) => { const e = spr(T, show[j]); const isHot = hot === j && s.length > 1;
    return <g key={i} transform={`translate(${x},${(1 - e) * 30}) scale(${isHot ? 1.12 + 0.03 * Math.sin(T * 6) : 1})`} opacity={c01(e * 2)}>
      <Txt s={s} size={72} c={isHot && j !== 3 ? GOLD : c} w={s.length > 1 ? 500 : 300} />
      {isHot && <line x1={-s.length * 20} x2={s.length * 20} y1={26} y2={26} stroke={j === 3 ? NEG : GOLD} strokeWidth={5} strokeLinecap="round" />}
    </g>; })}</g>;
};

/** Barrier diagram: target line above, start, max-loss floor below; a wandering SKETCH path (no values). Width w, half-heights up/down in px. Centred on start line. */
export const Barrier: React.FC<{ T: number; at: number; w?: number; up?: number; down?: number; upL: string; downL: string; seed?: number; note?: boolean }> = ({ T, at, w = 760, up = 200, down = 200, upL, downL, seed = 4, note = true }) => {
  const e = rp(T, at, 0.8); const R = rng(seed); const N = 90; let v = 0;
  const pts = Array.from({ length: N }, (_, i) => { v += (R() - 0.5) * 56; v = Math.max(-up * 0.82, Math.min(down * 0.82, v)); return [-w / 2 + (i / (N - 1)) * w, i === 0 ? 0 : v] as [number, number]; });
  const k = Math.max(2, Math.round(N * (((T - at) * 0.22) % 1)));
  return <g>
    <Glow d={`M${-w / 2},${-up} L${w / 2},${-up}`} c={POS} sw={3} e={e} />
    <Glow d={`M${-w / 2},${down} L${w / 2},${down}`} c={NEG} sw={3} e={e} />
    <line x1={-w / 2} x2={lerp(-w / 2, w / 2, e)} y1={0} y2={0} stroke={W(0.6)} strokeWidth={2} strokeDasharray="6 8" />
    <Txt s={upL} x={-w / 2} y={-up - 22} a="start" size={36} c={POS} o={e} />
    <Txt s={downL} x={-w / 2} y={down + 50} a="start" size={36} c={NEG} o={e} />
    <Txt s="start" x={-w / 2 - 20} y={10} a="end" size={30} c={W(0.7)} o={e} />
    <path d={path(pts.slice(0, k))} fill="none" stroke={W(0.55)} strokeWidth={2} strokeLinejoin="round" opacity={e} />
    <circle cx={pts[k - 1][0]} cy={pts[k - 1][1]} r={9} fill="#fff" opacity={e} />
    {note && <g transform={`translate(${w / 2 - 80},${down + 44})`} opacity={e}><Note size={22} /></g>}
  </g>;
};

/** Persistent layer: idle geometry, chapter pill, little coin with ?/! (the open question). */
export const Hud: React.FC<{ T: number; chapter: string; n: number; total: number; solved: boolean }> = ({ T, chapter, n, total, solved }) => <g>
  <TickRing x={960} y={500} r={560} t={T} n={150} major={15} c={W(0.16)} o={0.55} spin={-2.5} />
  <circle cx={960} cy={500} r={660 + 14 * Math.sin(T * 0.9)} fill="none" stroke={W(0.07)} strokeDasharray="3 14" strokeWidth={2} />
  {Array.from({ length: 38 }, (_, k) => { const R = rng(k + 3); const x0 = 60 + R() * 1800, sp = 12 + R() * 28, y0 = R() * 960;
    return <circle key={k} cx={x0 + 20 * Math.sin(T * 0.7 + k)} cy={(((y0 - T * sp) % 960) + 960) % 960 + 20} r={1.5 + R() * 1.8} fill={k % 3 ? W(0.5) : POS} opacity={0.18 + 0.14 * Math.sin(T * 2 + k)} />; })}
  <g transform="translate(84,64)">
    <Txt s={chapter.toUpperCase()} a="start" size={26} c={W(0.78)} y={9} ls="0.14em" />
    {Array.from({ length: total }, (_, i) => <rect key={i} x={i * 26} y={28} width={18} height={4} rx={2} fill={i < n ? C.peach : W(0.2)} />)}
  </g>
  <g transform="translate(1836,84)"><Coin T={T} r={30} face={solved ? "!" : "?"} idle={2} /></g>
</g>;
