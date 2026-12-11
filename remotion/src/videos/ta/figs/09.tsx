// TA v1 · 09_luck — 362 coins in a golden-angle sunflower (lucky heads-streaks lit) → Benjamini & Hochberg 1995: sorted p-values under the
// BH step line → "?" → 11 → B tier row empties (0) → "Not one" ×5 struck → every indicator gone under one line of statistics →
// mid CTA (too-good backtest, no logo there) → OpenHedge (logo alone) + an indicator line struck → (Top100 / Asym from exits1) → plug it in, </> struck
// → who are the eleven (Bars362 hl) → the mirror of F tier.
// p-value heights, coin streaks and glyph paths are ILLUSTRATIVE; printed numbers = SRC / narration (362, 1995, 11, 0, 100).
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, Glow, path, dr, count, TickRing, W, rp, lerp, c01, rng, EIO, GOLD } from "../motifs";
import { SRC } from "../data";
import { Strike, PlugSocket } from "../../carry2/figs/05";
import { FamGlyph } from "./08";

const GA = Math.PI * (3 - Math.sqrt(5));

// ───────── flips · 362 coins (phyllotaxis, hollow centre) flipping (ellipse squash), counter 362; lucky coins land gold heads with a streak of
// tick dots on "heads"; "pure luck" pill.  b = [362 land, heads, luck]
const LUCKY = (() => { const r = rng(9); const s = new Set<number>(); while (s.size < 26) s.add(Math.floor(r() * 362)); return s; })();
export const Coins362: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [n362, heads, luck] = b; const n = Math.round(count(t, 0.05, Math.max(0.3, n362 - 0.05), SRC.signals)); const hd = rp(t, heads, 0.6);
  const cx = 960, cy = 470;
  return <Svg>
    <TickRing x={cx} y={cy} r={392} t={t} n={181} major={10} o={0.35} e={rp(t, 0, 1.0)} spin={2} />
    {Array.from({ length: n }, (_, i) => { const a = i * GA, r = 18.2 * Math.sqrt(i + 34); const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
      const lk = LUCKY.has(i); const ph = t * 3.2 + i * 0.61; const sq = lk && hd > 0 ? lerp(Math.abs(Math.cos(ph)), 1, hd) : Math.abs(Math.cos(ph));
      return <g key={i}>
        <ellipse cx={x} cy={y} rx={8} ry={Math.max(1, 8 * sq)} fill={lk && hd > 0 ? GOLD : "rgba(4,9,13,0.6)"} fillOpacity={lk ? hd : 1} stroke={lk && hd > 0 ? GOLD : W(0.55)} strokeWidth={1.4} />
        {lk && hd > 0 && Array.from({ length: 5 }, (_, k) => { const rr = r + 16 + k * 9; return <circle key={k} cx={cx + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr} r={2.2} fill={GOLD} opacity={c01(hd * 6 - k)} />; })}
      </g>; })}
    <Big x={cx} y={cy + 40} s={`${n}`} size={120} />
    <Lb x={cx} y={cy + 90} s="coins" size={30} c="#fff" o={rp(t, n362, 0.4) * (1 - rp(t, luck - 0.2, 0.3))} />
    <Pill x={cx} y={cy + 96} s="pure luck" bg={GOLD} size={30} o={rp(t, luck, 0.4)} />
  </Svg>;
};

// ───────── bh / guess / n11 · paper glyph (Benjamini · Hochberg, 1995) + sorted p-values (x = √rank, illustrative heights) under the BH step line;
// guess: the paper fades, "?" waits; n11: "11" lands, the 11 dots under the line light gold (boom).
// b = [corrected, Benjamini, Hochberg, 1995 land, guess, "sixty-two", n11]
const PX0 = 860, PX1 = 1720, PY0 = 200, PY1 = 760; const ku = (k: number) => Math.pow(k / 362, 0.4); const kx = (k: number) => lerp(PX0, PX1, ku(k)); const thr = (k: number) => 300 * Math.pow(ku(k), 1.5);
const PV = (() => { const r = rng(95); const v: number[] = []; for (let k = 1; k <= 362; k++) { const th = thr(k); const base = k <= SRC.survive ? th * (0.3 + 0.4 * r()) : th + 14 + (PY1 - PY0 - th - 14) * Math.pow((k - 11) / 351, 0.6); v.push(Math.max(v[k - 2] ?? 0, base)); } return v; })();
const STEP = (() => { const p: string[] = []; for (let k = 1; k <= 362; k++) { const x0 = kx(k - 1), x1 = kx(k); p.push(`${k === 1 ? "M" : "L"}${x0.toFixed(1)},${(PY1 - thr(k)).toFixed(1)} L${x1.toFixed(1)},${(PY1 - thr(k)).toFixed(1)}`); } return p.join(" "); })();
export const Paper: React.FC<{ t: number; x: number; y: number; at?: number; rot?: number; accent?: string; o?: number }> = ({ t, x, y, at = 0, rot = -4, accent = GOLD, o = 1 }) => {
  const e = rp(t, at, 0.6, EIO);
  return <g opacity={e * o} transform={`translate(${x},${y + (1 - e) * 60}) rotate(${rot})`}>
    <rect x={-150} y={-200} width={300} height={400} rx={6} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.4} />
    <line x1={-110} x2={60} y1={-150} y2={-150} stroke="#fff" strokeWidth={4} />
    {Array.from({ length: 11 }, (_, i) => <line key={i} x1={-110} x2={i % 4 === 3 ? 20 : 110} y1={-100 + i * 24} y2={-100 + i * 24} stroke={W(0.45)} strokeWidth={1.5} pathLength={1} strokeDasharray={`${rp(t, at + 0.3 + i * 0.05, 0.3)} 1`} />)}
    <path d={`M-100,170 ${Array.from({ length: 21 }, (_, i) => `L${-100 + i * 10},${170 - Math.pow(i / 20, 2) * 60}`).join(" ")}`} fill="none" stroke={accent} strokeWidth={2} />
    <path d="M-100,170 L100,140" fill="none" stroke={W(0.6)} strokeWidth={1.5} strokeDasharray="3 5" />
  </g>;
};
export const BHPlot: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [cor, ben, hoc, y95, guess, s62, n11] = b; const pd = rp(t, cor, 1.6, EIO); const ln = rp(t, ben - 0.3, 1.4, EIO); const gs = rp(t, guess, 0.5); const hit = rp(t, n11, 0.35);
  return <Svg>
    {/* left: the paper → "?" → 11 */}
    <Paper t={t} x={460} y={440} at={0} o={1 - gs} />
    <g opacity={1 - gs}>
      <Lb x={460} y={720} s="Benjamini" size={32} c="#fff" o={rp(t, ben, 0.4)} />
      <Lb x={460} y={765} s="Hochberg" size={32} c="#fff" o={rp(t, hoc, 0.4)} />
      <Big x={460} y={470} s="1995" size={110} c={GOLD} o={rp(t, y95, 0.4)} />
    </g>
    {gs > 0 && <g opacity={gs}>
      <Big x={460} y={520} s="?" size={220} c={C.peach} o={1 - hit} />
      {hit > 0 && <g transform={`translate(460,440) scale(${lerp(1.25, 1, hit)})`} opacity={hit}>
        {[0, 1, 2].map((k) => { const ph = ((t - n11) * 0.6 + k / 3) % 1; return <circle key={k} r={120 + ph * 200} fill="none" stroke={GOLD} strokeOpacity={0.45 * (1 - ph)} strokeWidth={2} />; })}
        <Big x={0} y={78} s={`${SRC.survive}`} size={220} c={GOLD} /></g>}
      <Lb x={460} y={640} s={`of ${SRC.signals}`} size={36} c="#fff" o={rp(t, s62, 0.4)} />
    </g>}
    {/* right: sorted p-values vs the BH step line */}
    <line x1={PX0} x2={PX1} y1={PY1} y2={PY1} stroke={W(0.5)} strokeWidth={1.5} opacity={rp(t, cor, 0.5)} />
    <line x1={PX0} x2={PX0} y1={PY0} y2={PY1} stroke={W(0.5)} strokeWidth={1.5} opacity={rp(t, cor, 0.5)} />
    <Lb x={PX1} y={PY1 + 44} s="rank" size={28} a="end" o={rp(t, cor, 0.5)} />
    <Lb x={PX0 - 16} y={PY0 + 10} s="p" size={30} a="end" o={rp(t, cor, 0.5)} />
    {PV.map((v, i) => { const k = i + 1; const a = c01(pd * 1.2 - ku(k)); if (a <= 0) return null; const sv = k <= SRC.survive; const g = sv ? hit : 0;
      return <g key={k}>{g > 0 && <circle cx={kx(k)} cy={PY1 - v} r={11} fill="none" stroke={GOLD} strokeOpacity={0.4 * g} strokeWidth={4} />}
        <circle cx={kx(k)} cy={PY1 - v} r={sv ? 4.5 : 3} fill={g > 0 ? GOLD : W(sv ? 0.85 : 0.6)} opacity={a} /></g>; })}
    <Glow d={STEP} c={POS} sw={2} e={ln} />
    <Pill x={PX0 + 260} y={PY0 - 20} s="p(k) ≤ k·q / m" bg={POS} size={30} o={rp(t, hoc, 0.4)} />
    <Lb x={PX1} y={PY1 - thr(362) - 20} s={`m = ${SRC.signals}`} size={28} c={POS} a="end" o={rp(t, hoc + 0.4, 0.4)} />
  </Svg>;
};

// ───────── none…candle · "Not one" ×5: MA / MACD / RSI / Bollinger / candlestick glyphs in rings, each appears on its "Not" and is struck on its name;
// a coral 0 lands above each.  b = [[on, strike] ×5]
const G5 = ["MA", "MACD", "RSI", "Bollinger", "candlestick"];
export const Glyph5: React.FC<{ k: number }> = ({ k }) => {
  const sinp = (f: (u: number) => number) => path(Array.from({ length: 41 }, (_, i) => { const u = i / 40; return [lerp(-60, 60, u), f(u)] as const; }));
  if (k === 0) return <g><path d={sinp((u) => -Math.sin(u * 11) * 16 - Math.sin(u * 3) * 14)} fill="none" stroke={W(0.6)} strokeWidth={2} /><path d={sinp((u) => -Math.sin(u * 3 - 0.4) * 14)} fill="none" stroke={GOLD} strokeWidth={2.6} /></g>;
  if (k === 1) return <FamGlyph k={0} />;
  if (k === 2) return <g><rect x={-62} y={-36} width={124} height={72} rx={6} fill="none" stroke={W(0.3)} /><line x1={-62} x2={62} y1={-16} y2={-16} stroke={W(0.3)} strokeDasharray="3 5" /><line x1={-62} x2={62} y1={16} y2={16} stroke={W(0.3)} strokeDasharray="3 5" /><path d={sinp((u) => -Math.sin(u * 9) * 26)} fill="none" stroke="#fff" strokeWidth={2} /></g>;
  if (k === 3) return <FamGlyph k={4} />;
  return <g>{[[-36, NEG, -20, 26], [0, POS, -6, 30], [36, POS, -30, 12]].map(([x, c, y0, y1], i) => <g key={i}><line x1={x as number} x2={x as number} y1={(y0 as number) - 14} y2={(y1 as number) + 12} stroke={c as string} strokeWidth={2} /><rect x={(x as number) - 11} y={y0 as number} width={22} height={(y1 as number) - (y0 as number)} fill="none" stroke={c as string} strokeWidth={2.4} /></g>)}</g>;
};
const X5 = [330, 645, 960, 1275, 1590];
export const NotOne5: React.FC<{ t: number; b: [number, number][]; gone?: number; line?: number; stat?: number }> = ({ t, b, gone = 1e9, line = 1e9, stat = 1e9 }) => {
  const gn = rp(t, gone, 0.9, EIO); const ln = rp(t, line, 0.9, EIO);
  return <Svg>
    {G5.map((nm, i) => { const [on, st] = b[i]; const e = rp(t, on, 0.45); if (e <= 0) return null; const z = rp(t, st, 0.4);
      return <g key={nm} opacity={e * (1 - gn)} transform={`translate(${X5[i]},${440 + (1 - e) * 30 + gn * gn * 260})`}>
        <circle r={110} fill="rgba(4,9,13,0.5)" stroke={z > 0 ? NEG : W(0.3)} strokeWidth={z > 0 ? 2.4 : 1.4} />
        <g transform="scale(1.15)">{i === 1 ? <FamGlyph k={0} /> : i === 3 ? <FamGlyph k={4} /> : <Glyph5 k={i} />}</g>
        <Strike t={t} at={st} x={0} y={0} s={62} />
        <Lb x={0} y={170} s={nm} size={32} c="#fff" />
        <Big x={0} y={-140} s="0" size={70} c={NEG} o={z} />
      </g>; })}
    {/* one line of statistics: the BH step line sweeps across */}
    {ln > 0 && <g>
      <Glow d={`M120,${700} ${Array.from({ length: 30 }, (_, k) => `H${lerp(120, 1800, (k + 1) / 30).toFixed(1)} V${(700 - (k + 1) * 9).toFixed(1)}`).join(" ")}`} c={POS} sw={2.6} e={ln} />
      <Pill x={960} y={790} s="p(k) ≤ k·q / m" bg={POS} size={32} o={rp(t, stat, 0.4)} />
    </g>}
  </Svg>;
};

// ───────── feel · the too-good backtest: a smooth rising equity curve on ruled axes (no logo on this frame), "backtest" pill; on "once" a
// "now" line drops and the forward path continues flat/down in coral.  b = [indicator, backtest, good, once]
const EQ = Array.from({ length: 81 }, (_, i) => { const u = i / 80; return [lerp(300, 1180, u), 720 - Math.pow(u, 1.6) * 430 - Math.sin(u * 20) * 6] as const; });
const FWD = (() => { const r = rng(12); return Array.from({ length: 41 }, (_, i) => { const u = i / 40; return [lerp(1180, 1640, u), EQ[80][1] + Math.sin(u * 5) * 30 + u * 140 + (r() - 0.5) * 22] as const; }); })();
export const TooGood: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ind, bt, good, once] = b; const e = rp(t, 0, Math.max(0.6, bt), EIO); const g = rp(t, good, 0.5); const f = rp(t, once, 1.1, EIO);
  return <Svg>
    {Array.from({ length: 6 }, (_, i) => <line key={i} x1={300} x2={1640} y1={260 + i * 92} y2={260 + i * 92} stroke={W(0.08)} strokeDasharray="2 8" />)}
    <line x1={300} x2={1640} y1={740} y2={740} stroke={W(0.4)} strokeWidth={1.5} />
    <Glow d={path(EQ)} c={g > 0 ? POS : "#fff"} sw={2.6} e={e} />
    <g transform={`translate(330,700)`} opacity={rp(t, ind, 0.4)}><circle r={18} fill="none" stroke={GOLD} strokeWidth={2.4} /><circle r={5} fill={GOLD} /></g>
    <Pill x={740} y={300} s="backtest" size={32} o={rp(t, bt, 0.4)} />
    {g > 0 && [0, 1].map((k) => { const ph = ((t - good) * 0.6 + k / 2) % 1; return <circle key={k} cx={EQ[80][0]} cy={EQ[80][1]} r={14 + ph * 70} fill="none" stroke={POS} strokeOpacity={0.4 * (1 - ph) * g} strokeWidth={2} />; })}
    {f > 0 && <g>
      <line x1={1180} x2={1180} y1={200} y2={780} stroke={W(0.55)} strokeDasharray="6 8" opacity={f} />
      <Lb x={1180} y={180} s="now" size={30} c="#fff" o={f} />
      <Glow d={path(FWD)} c={NEG} sw={2.4} e={f} />
      <Pill x={1420} y={300} s="once" bg={NEG} size={32} o={rp(t, once + 0.3, 0.4)} />
    </g>}
  </Svg>;
};

// ───────── oh · OpenHedge (logo drawn by the act, alone): an agent tick ring forms around the logo spot; an indicator line (RSI-like wiggle
// in a band) below — highlighted on "line", struck on "chart".  b = [agent, line, chart]
const IND = Array.from({ length: 121 }, (_, i) => { const u = i / 120; return [lerp(560, 1360, u), 700 - Math.sin(u * 14) * 46 - Math.sin(u * 31) * 14] as const; });
export const NotALine: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [agent, ln, chart] = b; const hl = rp(t, ln, 0.4);
  return <Svg>
    <TickRing x={960} y={330} r={170} t={t} n={96} major={8} c={C.peach} o={0.55} e={rp(t, agent, 0.9)} spin={5} />
    <circle cx={960} cy={330} r={215} fill="none" stroke={W(0.12)} strokeDasharray="2 8" opacity={rp(t, agent, 0.6)} />
    <rect x={540} y={630} width={840} height={140} rx={10} fill="none" stroke={W(0.18)} opacity={rp(t, 0, 0.5)} />
    <Glow d={path(IND)} c={hl > 0 ? GOLD : W(0.8)} sw={2.2} e={rp(t, 0, 1.6, EIO)} />
    <Strike t={t} at={chart} x={960} y={700} s={110} />
  </Svg>;
};

// ───────── plug · nothing to code (copied from exits1 PlugIn, pill "plug it in"): the plug clicks in ON the cue, "</>" + keyboard struck on "code",
// a second pulse on "plug".  b = [code, plug]
export const PlugItIn: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const s = rp(t, 0, 0.18, EIO); const click = c01((t - 0.12) / 0.8); const p2 = c01((t - b[1]) / 0.8);
  return <Svg>
    <g opacity={rp(t, 0, 0.3) * (1 - 0.5 * rp(t, b[0] + 0.3, 0.4))}>
      <text x={520} y={420} textAnchor="middle" fill="#fff" fontFamily="JetBrains Mono" fontSize={170}>{"</>"}</text>
      {Array.from({ length: 3 }, (_, r) => Array.from({ length: 11 - r }, (_, k) => <rect key={`${r}-${k}`} x={290 + r * 22 + k * 44} y={500 + r * 46} width={36} height={36} rx={7} fill="none" stroke={W(0.6)} strokeWidth={2} />))}
    </g>
    <Strike t={t} at={b[0]} x={520} y={500} s={210} />
    <PlugSocket x={1180} y={440} s={s} click={click} k={1.5} />
    {p2 > 0 && p2 < 1 && <circle cx={1300} cy={440} r={140 + 220 * p2} fill="none" stroke={POS} strokeWidth={4} opacity={1 - p2} />}
    <Pill x={1300} y={760} s="plug it in" bg={POS} size={32} o={rp(t, b[1], 0.4)} />
  </Svg>;
};

// ───────── who / all · "11" over the sorted 362 bars (the 11 survivors outlined gold at both tails), pills "gaps" / "volume spikes".
// (bars drawn by the act with Bars362; this is the overlay)  b = [eleven, gaps, volume]
export const Who11: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [el, gp, vol] = b; const h = rp(t, el, 0.4);
  return <Svg>
    <Big x={960} y={250} s={h > 0 ? `${SRC.survive}` : "?"} size={130} c={h > 0 ? GOLD : C.peach} o={rp(t, 0, 0.4)} />
    {/* leaders from the label to both tails */}
    {[[190, 1], [1735, 1]].map(([x], i) => <path key={i} d={`M${x},${i ? 380 : 560} Q${x},${170} ${i ? 1060 : 860},${200}`} fill="none" stroke={GOLD} strokeOpacity={0.5} strokeWidth={1.5} strokeDasharray="3 6" pathLength={1} opacity={h} />)}
    <Pill x={800} y={780} s="gaps" bg={GOLD} size={34} o={rp(t, gp, 0.4)} />
    <Pill x={1100} y={780} s="volume spikes" bg={GOLD} size={34} o={rp(t, vol, 0.4)} />
  </Svg>;
};

export { dr, display };
