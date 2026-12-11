// QM v1 — shared motifs (orchestrator-owned; act agents import, never edit; copy under a new name for variants).
// Style: thin luminous line art (1.5–3 px), POS (mint) / NEG (coral) accents, white pills, negative space. Glow = stacked low-opacity strokes INSIDE the svg (no CSS filters).
// Illustrative shapes carry no numbers; every printed number comes from SRC or the narration.
import React from "react";
import { display, POS, NEG } from "../../style/tokens";
import { W, Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, Die, rp, lerp, c01, rng, EZ, EIO, GOLD } from "../exits1/motifs";

export { W, Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, Die, rp, lerp, c01, rng, EZ, EIO, GOLD };
export const fmt$ = (v: number) => `$${Math.round(v).toLocaleString("en-US")}`;

/** THE VILLAIN — the seer candle: a daily candle (thin body + wick) inside a 24-tick clock ring whose hand sweeps the trading day.
 *  The candle's low hides WHEN it happened. `entry` (0..1 of the day) = dashed entry line on the ring; `reveal` (0..1) lights the part of the day
 *  AFTER the entry in coral (the future the backtest could see) and drops a coral dot at the low on the after-entry side. Illustrative only. */
export const SeerCandle: React.FC<{ x?: number; y?: number; s?: number; t: number; e?: number; entry?: number; reveal?: number; sweep?: boolean }> =
  ({ x = 960, y = 480, s = 300, t, e = 1, entry = 0.18, reveal = 0, sweep = true }) => {
  const R = s; const bw = s * 0.16, top = -s * 0.42, oT = -s * 0.25, cB = s * 0.12, low = s * 0.5;
  const hand = sweep ? (t * 0.35) % 1 : entry; const ang = (u: number) => -Math.PI / 2 + u * Math.PI * 2;
  const arc = (u0: number, u1: number, r: number) => { const a0 = ang(u0), a1 = ang(u1); const big = u1 - u0 > 0.5 ? 1 : 0; return `M${Math.cos(a0) * r},${Math.sin(a0) * r} A${r},${r} 0 ${big} 1 ${Math.cos(a1) * r},${Math.sin(a1) * r}`; };
  return <g transform={`translate(${x},${y})`} opacity={c01(e * 1.5)}>
    <TickRing x={0} y={0} r={R} t={t} n={96} major={4} e={e} spin={0} o={0.55} />
    <circle r={R * 0.82} fill="none" stroke={W(0.1)} strokeDasharray="2 9" />
    {reveal > 0 && <Glow d={arc(entry, entry + (1 - entry) * c01(reveal), R * 0.9)} c={NEG} sw={3} />}
    {/* entry tick on the ring */}
    <line x1={Math.cos(ang(entry)) * R * 0.78} y1={Math.sin(ang(entry)) * R * 0.78} x2={Math.cos(ang(entry)) * R * 1.08} y2={Math.sin(ang(entry)) * R * 1.08} stroke={GOLD} strokeWidth={2.5} />
    {/* clock hand */}
    <line x1={0} y1={0} x2={Math.cos(ang(hand)) * R * 0.7} y2={Math.sin(ang(hand)) * R * 0.7} stroke={W(0.35)} strokeWidth={1.5} />
    {/* the candle */}
    <Glow d={`M0,${top} V${oT}`} c="#fff" sw={2} e={e} />
    <rect x={-bw / 2} y={oT} width={bw} height={(cB - oT) * c01(e * 1.3)} rx={3} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.2} />
    <Glow d={`M0,${cB} V${low}`} c={reveal > 0 ? NEG : "#fff"} sw={2} e={e} />
    {reveal > 0 && <g transform={`translate(0,${low})`} opacity={c01(reveal * 2)}>
      {[0, 1].map((k) => { const ph = ((t * 0.7) + k / 2) % 1; return <circle key={k} r={10 + ph * 46} fill="none" stroke={NEG} strokeOpacity={0.45 * (1 - ph)} strokeWidth={2} />; })}
      <circle r={8} fill={NEG} />
    </g>}
  </g>;
};

/** THE HERO — the momentum market: an index line (white) with its 10-day (mint) and 20-day (gold) averages, rising; the days where
 *  10 > 20 and both rise are shaded as thin mint vertical hairlines. e = draw 0..1. `shade` 0..1 reveals the momentum hairlines. Illustrative path. */
export const TrendHero: React.FC<{ x?: number; y?: number; w?: number; h?: number; t: number; e?: number; shade?: number; seed?: number }> =
  ({ x = 960, y = 500, w = 1300, h = 420, t, e = 1, shade = 0, seed = 11 }) => {
  const N = 160, Rn = rng(seed); let v = 0; const px: number[] = [];
  for (let i = 0; i <= N; i++) { v += (Rn() - 0.46) * 0.9 + Math.sin(i / 17) * 0.25; px.push(v); }
  const ma = (k: number) => px.map((_, i) => { const a = px.slice(Math.max(0, i - k + 1), i + 1); return a.reduce((s, z) => s + z, 0) / a.length; });
  const m10 = ma(10), m20 = ma(20); const lo = Math.min(...px), hi = Math.max(...px);
  const X = (i: number) => -w / 2 + (i / N) * w, Y = (z: number) => h / 2 - ((z - lo) / (hi - lo)) * h;
  const P = (arr: number[]) => path(arr.map((z, i) => [X(i), Y(z)] as const));
  const mom = px.map((_, i) => i > 20 && m10[i] > m20[i] && m10[i] > m10[i - 1] && m20[i] > m20[i - 1]);
  const shown = Math.round(N * c01(e));
  return <g transform={`translate(${x},${y})`}>
    {shade > 0 && mom.map((m, i) => m && i <= shown ? <line key={i} x1={X(i)} x2={X(i)} y1={-h / 2 - 20} y2={h / 2 + 20} stroke={POS} strokeOpacity={0.16 * c01(shade)} strokeWidth={w / N * 0.8} /> : null)}
    {dr(P(px), e, W(0.75), 1.6)}
    <Glow d={P(m20)} c={GOLD} sw={2} e={e} />
    <Glow d={P(m10)} c={POS} sw={2.4} e={e} />
    <circle cx={X(shown)} cy={Y(m10[shown])} r={7} fill={POS} opacity={c01(e * 3)} />
    <Lb x={X(N) + 24} y={Y(m10[N]) - 8} s="10-day" c={POS} size={26} a="start" o={c01((e - 0.9) * 10)} />
    <Lb x={X(N) + 24} y={Y(m20[N]) + 30} s="20-day" c={GOLD} size={26} a="start" o={c01((e - 0.9) * 10)} />
  </g>;
};

/** The breakout coil: a prior run (rising), then a damped oscillation whose range tightens with higher lows (converging gold guide lines),
 *  then the breakout leg at `brk` (local s). e = draw progress of run + coil (0..1). Illustrative geometry only. */
export const Coil: React.FC<{ x?: number; y?: number; w?: number; h?: number; t: number; e?: number; brk?: number; guides?: number; c?: string }> =
  ({ x = 960, y = 520, w = 1300, h = 440, t, e = 1, brk, guides = 1, c = "#fff" }) => {
  const x0 = -w / 2, xr = -w * 0.18, xc = w * 0.26; // run end, coil end
  const run = Array.from({ length: 41 }, (_, i) => { const u = i / 40; return [lerp(x0, xr, u), h / 2 - Math.pow(u, 1.4) * h * 0.72] as const; });
  const top = run[40][1]; const coil = Array.from({ length: 121 }, (_, i) => { const u = i / 120; const amp = h * 0.16 * (1 - u * 0.85); const mid = top + h * 0.12 - u * h * 0.04;
    return [lerp(xr, xc, u), mid + Math.sin(u * Math.PI * 7) * amp] as const; });
  const end = coil[120]; const b = brk === undefined ? 0 : rp(t, brk, 0.8, EZ);
  const leg = Array.from({ length: 21 }, (_, i) => { const u = i / 20; return [lerp(end[0], w / 2, u), end[1] - Math.pow(u, 1.3) * h * 0.45 * b] as const; });
  const eR = c01(e * 2), eC = c01(e * 2 - 1);
  return <g transform={`translate(${x},${y})`}>
    <Glow d={path(run)} c={c} sw={2.2} e={eR} />
    {eC > 0 && <Glow d={path(coil)} c={c} sw={2.2} e={eC} />}
    {guides > 0 && eC > 0 && <g opacity={c01(guides) * eC}>
      {dr(`M${xr},${top - h * 0.06} L${xc},${end[1] - h * 0.03}`, eC, GOLD, 1.6, { strokeDasharray: "4 8" })}
      {dr(`M${xr},${top + h * 0.3} L${xc},${end[1] + h * 0.04}`, eC, GOLD, 1.6, { strokeDasharray: "4 8" })}
    </g>}
    {b > 0 && <><Glow d={path(leg)} c={POS} sw={3} e={b} />
      <g transform={`translate(${end[0]},${end[1]})`} opacity={b}>{[0, 1, 2].map((k) => { const ph = ((t - (brk ?? 0)) * 0.7 + k / 3) % 1; return <circle key={k} r={12 + ph * 80} fill="none" stroke={POS} strokeOpacity={0.4 * (1 - ph)} strokeWidth={2} />; })}<circle r={9} fill={POS} /></g></>}
  </g>;
};

/** The two-number paradox: $376,922 (left, mint ring) vs $30,620 (right, coral ring), same rules, with the pulsing "?" between them.
 *  `on` = local s the right number appears; `bang` morphs "?" → "!" (finale only). Use `size` to scale. Full-screen svg. */
export const Paradox: React.FC<{ t: number; on?: number; bang?: number; o?: number }> = ({ t, on = 0.6, bang, o = 1 }) => {
  const eL = rp(t, 0, 0.6, EZ), eR = rp(t, on, 0.6, EZ); const b = bang === undefined ? 0 : rp(t, bang, 0.6, EZ); const pulse = 1 + 0.04 * Math.sin(t * 4);
  const ring = (cx: number, c: string, e: number) => <g opacity={e}>
    <TickRing x={cx} y={470} r={210} t={t} n={72} major={6} c={c} e={e} spin={3} o={0.7} />
    <circle cx={cx} cy={470} r={176} fill="none" stroke={c} strokeOpacity={0.25} strokeDasharray="2 7" />
  </g>;
  return <Svg><g opacity={o}>
    {ring(520, POS, eL)}{ring(1400, NEG, eR)}
    <Big x={520} y={500} s="$376,922" size={86} o={eL} />
    <Big x={1400} y={500} s="$30,620" size={86} o={eR} />
    <Lb x={520} y={560} s="first backtest" size={26} o={eL * 0.8} />
    <Lb x={1400} y={560} s="fixed" size={26} o={eR * 0.8} />
    <g transform={`translate(960,470) scale(${pulse})`} opacity={eR}>
      {[0, 1, 2].map((k) => { const ph = (t * 0.6 + k / 3) % 1; return <circle key={k} r={60 + ph * 70} fill="none" stroke={GOLD} strokeOpacity={0.35 * (1 - ph)} strokeWidth={2} />; })}
      <text y={56} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={160} fill={GOLD} opacity={1 - b}>?</text>
      <text y={56} textAnchor="middle" fontFamily={display} fontWeight={400} fontSize={160} fill={POS} opacity={b}>!</text>
    </g>
    <Pill x={960} y={760} s="same rules · same stocks" o={eR} />
  </g></Svg>;
};
