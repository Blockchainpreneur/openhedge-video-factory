// AISYSTEM v1 · 03_build — the ladder intro, the data (10 markets, 23M one-minute candles, $75), the 765 inputs (69 + 660 + 17 + 19) and the leak test.
// Printed numbers → SRC keys: tickers/names (SRC.data.tickers/names) · 10 markets (SRC.data.markets) · 2020 → 2026 (SRC.data.from/to) · 23,000,000 (SRC.data.candles, spoken "23 million")
// · $75 (SRC.data.bill) · 69 / 660 / 17 / 19 / 765 (SRC.feat.*) · calm/trending/meltdown (SRC.feat.moods) · 0 inputs moved (SRC.feat.leakChanged) · "6 questions" (QUESTIONS).
// NO price series: "every minute" is a neutral comb of equal hairlines (no heights). The 765 grid is categorical (group sizes to scale).
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display, Link, Pulse, TickRing, count, fmtN, InputGrid, GROUPS, Strike } from "../motifs";
import { Ladder, QMark, TEST_COL } from "../story";
import { Pop, back, drift } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { WHalo, Charge, Glitch, Streams } from "../../trump/figs/01";
import { SRC } from "../data";

const D = SRC.data, F = SRC.feat;
const sec = (t: number, a: number, d: number, f: (q: number) => number = EZ) => rp(t, a, Math.max(0.05, d), f);

// ───────────── shared helpers (also used by figs/04, figs/05) ─────────────
/** peach "STEP k · X" tag (top-left), pops at `at`. */
export const StepTag: React.FC<{ t: number; at: number; s: string; x?: number; y?: number }> = ({ t, at, s, x = 270, y = 100 }) =>
  <Pop x={x} y={y} t={t} at={at}><Pill x={x} y={y + drift(t, 0.4, 2)} s={s} size={34} bg={C.peach} /></Pop>;

/** a thin-line market ring with its ticker (and optional name). e = pop progress (back easing value), lit = colour on. */
export const MktRing: React.FC<{ t: number; x: number; y: number; r: number; c: string; tk: string; name?: string; e: number; ph?: number; nameSize?: number }> =
  ({ t, x, y, r, c, tk, name, e, ph = 0, nameSize = 28 }) => {
  if (e <= 0.001) return null; const k = e; const br = 1 + 0.03 * Math.sin(t * 2.2 + ph);
  return <g opacity={c01(e * 3)}>
    <g transform={`translate(${x},${y}) scale(${k * br}) translate(${-x},${-y})`}>
      <TickRing x={x} y={y} r={r + 8} t={t + ph} n={36} major={6} c={c} spin={ph % 2 ? 10 : -10} o={0.55} />
      <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={2.4} />
      <circle cx={x} cy={y} r={r} fill="none" stroke={c} strokeOpacity={0.14} strokeWidth={10} />
      <text x={x} y={y + r * 0.22} textAnchor="middle" fill={c} fontFamily={display} fontSize={Math.max(28, r * 0.56)} fontWeight={500}>{tk}</text>
    </g>
    {name && <Lb x={x} y={y + r + 46} s={name} size={nameSize} c={W(0.8)} />}
  </g>;
};

/** neutral "minute comb": n equal hairlines in [x0,x1] (no heights = no price data); e draws left → right; flicker idles. */
export const Comb: React.FC<{ t: number; x0: number; x1: number; y: number; h: number; n?: number; e?: number; c?: string; o?: number }> = ({ t, x0, x1, y, h, n = 80, e = 1, c = "#fff", o = 1 }) => {
  const k = Math.round(n * c01(e));
  return <g opacity={o}>{Array.from({ length: k }, (_, i) => { const x = lerp(x0, x1, i / (n - 1)); const f = 0.3 + 0.5 * (0.5 + 0.5 * Math.sin(t * 5 + i * 0.9));
    return <line key={i} x1={x} x2={x} y1={y - h / 2} y2={y + h / 2} stroke={c} strokeOpacity={f} strokeWidth={1.6} />; })}</g>;
};

// ── r0 → d1 · LADDER intro. b = [r1, r2, r3, r4, r5, r6, decide, this]
export const Ladder03: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const beats = b.slice(0, 6); const [, , , , , , decide, thisW] = b;
  const k = beats.filter((x) => t >= x).length;
  return <>
    <Svg>
      {/* r0 · six faint rings pre-draw (transition), centre tick ring drifts */}
      {t >= 0 && <Rings x={560} y={500} t={t} at={0.02} c={C.peach} R={520} n={4} />}
      {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={560} cy={500} r={60 + i * 58} fill="none" stroke={W(0.2)} strokeWidth={1.2} strokeDasharray="2 7"
        opacity={rp(t, 0.1 + i * 0.22, 0.4) * (1 - 0.6 * rp(t, beats[0], 0.4))} />)}
      <TickRing x={560} y={500} r={400} t={t} n={120} major={10} c={W(0.28)} spin={3} e={rp(t, 0, 1.2)} />
      {t >= decide && <Pulse x={560} y={500} t={t} at={decide} c={C.peach} R={420} n={2} />}
      {t >= thisW && t < beats[0] + 0.5 && <Charge x={560} y={500} t={t} end={beats[0]} d={Math.max(0.2, beats[0] - thisW)} c={LILAC} R={380} />}
      {beats.map((bt, i) => t >= bt ? <Rings key={i} x={560} y={500} t={t} at={bt} c={TEST_COL[i]} R={60 + i * 58 + 120} n={2} /> : null)}
    </Svg>
    <Svg>
      <Pop x={1380} y={470} t={t} at={0.02} out={beats[0] - 0.25}><g>
        <Big x={1380} y={560} s="6" size={320} c={C.peach} />
        <Lb x={1380} y={650} s="questions" size={48} c="#fff" />
        <TickRing x={1380} y={460} r={230} t={t} n={6} major={1} c={C.peach} spin={20} o={0.6} />
        {[0, 1, 2, 3, 4, 5].map((i) => { const a = -Math.PI / 2 + (i / 6) * Math.PI * 2 + t * 0.4; const e = rp(t, 0.15 + i * 0.22, 0.3);
          return <circle key={i} cx={1380 + Math.cos(a) * 270} cy={460 + Math.sin(a) * 270} r={12 * e} fill={TEST_COL[i]} />; })}
      </g></Pop>
      {t >= decide && t < beats[0] && <Rings x={1380} y={460} t={t} at={decide} c={C.peach} R={360} n={3} />}
    </Svg>
    <Ladder t={t} beats={beats} />
    <Svg>
      {/* six → counter */}
      <Pop x={960} y={92} t={t} at={0.02}><Pill x={960} y={92 + drift(t, 0, 2)} s={k === 0 ? "6 questions" : `question ${k} of 6`} size={36} bg={k === 0 ? "#fff" : TEST_COL[k - 1]} /></Pop>
      {k > 0 && <Pulse x={960} y={92} t={t} at={beats[k - 1]} c={TEST_COL[k - 1]} R={140} n={1} />}
      <Pop x={560} y={930} t={t} at={0.25}><g>{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={560 + (i - 2.5) * 42} cy={930} r={10 + (i < k ? 3 * Math.sin(t * 4 + i) : 0)}
        fill={i < k ? TEST_COL[i] : "none"} stroke={i < k ? TEST_COL[i] : W(0.5)} strokeWidth={2} />)}</g></Pop>
    </Svg>
  </>;
};

// ── market layout (scene d1 → cand): NQ in the centre, the other 9 on an ellipse.
const RX = 1150, RY = 500;
export const MPOS: [number, number][] = [[RX, RY], ...Array.from({ length: 9 }, (_, k) => { const a = ((180 + k * 40) * Math.PI) / 180; return [RX + 500 * Math.cos(a), RY + 265 * Math.sin(a)] as [number, number]; })];
export const MCOL = (i: number) => (i === 0 ? GOLD : TEAL);

// ── d1 → cand · STEP 1 the data. b = [d1, d2, prices, d2b, minute, d3, s, dow, small, d5, bonds, d6, gold, euro, yen, why, talk, other]
export const Markets03: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [d1, d2, prices, d2b, minute, d3, s, dow, small, d5, bonds, d6, gold, euro, yen, why, talk, other] = b;
  const L = [d3, s, dow, small, d5, bonds, d6, gold, euro, yen]; const n = L.filter((x) => t >= x).length;
  const comb = sec(t, d2b, 0.6, EIO);
  return <Svg>
    <StepTag t={t} at={d1 - 0.05} s="STEP 1 · DATA" />
    {/* the 10 markets as ghost outlines until they light */}
    {MPOS.map(([x, y], i) => <g key={`g${i}`} opacity={sec(t, d1 + i * 0.08, 0.3) * (t >= L[i] ? 0 : 1)}>
      <circle cx={x} cy={y} r={(i === 0 ? 74 : 46) + 2 * Math.sin(t * 2 + i)} fill="none" stroke={W(0.55)} strokeWidth={2.2} strokeDasharray="4 7" />
      <Lb x={x} y={y + 11} s={D.tickers[i]} size={i === 0 ? 40 : 30} c={W(0.45)} /></g>)}
    {t >= d1 && <Rings x={RX} y={RY} t={t} at={d1} c={W(0.6)} R={560} n={3} />}
    {/* not daily: one "1 day" block, struck; every minute: the block becomes a comb */}
    <Pop x={330} y={300} t={t} at={d2 - 0.05}><g opacity={1 - 0.55 * comb}>
      <rect x={210} y={262} width={240} height={76} rx={14} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.4} />
      <Lb x={330} y={312} s="1 day" size={40} c="#fff" />
    </g></Pop>
    <Strike x={330} y={300} w={280} t={t} at={prices} />
    {t >= d2b && <Comb t={t} x0={130} x1={540} y={440} h={70} n={90} e={comb} c={POS} />}
    {t >= d2b && <Rings x={335} y={440} t={t} at={d2b} c={POS} R={300} n={3} />}
    <Pop x={335} y={540} t={t} at={minute - 0.05}><Pill x={335} y={540 + drift(t, 1, 2)} s="1 min" size={44} bg={POS} /></Pop>
    <Streams t={t} x0={545} x1={RX - 80} ys={[410, 440, 470]} ty={RY} c={POS} o={sec(t, d2b + 0.2, 0.4) * (1 - 0.6 * sec(t, why, 0.5))} />
    {/* the 10 markets light in spoken order */}
    {t >= why && MPOS.slice(1).map(([x, y], i) => <Link key={i} x1={x} y1={y} x2={RX} y2={RY} t={t} at={why + i * 0.06} d={0.35} c={TEAL} o={0.55} bend={i % 2 ? 0.08 : -0.08} />)}
    {t >= talk && MPOS.slice(1, 9).map(([x, y], i) => <Link key={`n${i}`} x1={x} y1={y} x2={MPOS[i + 2][0]} y2={MPOS[i + 2][1]} t={t} at={talk + i * 0.05} d={0.3} c={W(0.4)} o={0.6} bend={0.12} />)}
    {MPOS.map(([x, y], i) => { const e = back(t, L[i] - 0.05, 0.4); return <g key={i}>
      <MktRing t={t} x={x} y={y} r={i === 0 ? 74 : 46} c={MCOL(i)} tk={D.tickers[i]} name={D.names[i]} e={e} ph={i * 0.7} nameSize={i === 0 ? 34 : 28} />
      {t >= L[i] && <Rings x={x} y={y} t={t} at={L[i]} c={MCOL(i)} R={i === 0 ? 300 : 170} n={i === 0 ? 4 : 2} />}
    </g>; })}
    {t >= other && <Pulse x={RX} y={RY} t={t} at={other} c={GOLD} R={420} n={3} />}
    {/* counter: markets lit */}
    <g opacity={sec(t, d3 - 0.05, 0.2)}>
      <Big x={1720} y={190} s={String(n)} size={120} c={n >= D.markets ? "#fff" : TEAL} />
      <Lb x={1720} y={240} s="markets" size={32} c={W(0.75)} />
      {n > 0 && <Pulse x={1720} y={150} t={t} at={L[n - 1]} c={n === 1 ? GOLD : TEAL} R={120} n={1} />}
    </g>
    {t >= why && <WHalo x={1720} y={160} w={150} h={150} t={t} at={why} c="#fff" R={70} />}
  </Svg>;
};

/** the 10 markets as a top row (persistent motif in later scenes). fly = 0..1 from the ellipse layout into the row. */
export const MktRow: React.FC<{ t: number; fly?: number; y?: number; o?: number; r?: number }> = ({ t, fly = 1, y = 140, o = 1, r = 34 }) => {
  const f = c01(fly);
  return <g opacity={o}>
    {MPOS.map(([x0, y0], i) => { const x1 = 960 + (i - 4.5) * 118; const x = lerp(x0, x1, f), yy = lerp(y0, y, f); const rr = lerp(i === 0 ? 74 : 46, r, f);
      return <g key={i}>
        {i > 0 && f >= 1 && <line x1={960 + (i - 5.5) * 118 + r} x2={x1 - r} y1={y} y2={y} stroke={W(0.25)} strokeWidth={1.2} strokeDasharray="2 6" />}
        <MktRing t={t} x={x} y={yy} r={rr} c={MCOL(i)} tk={D.tickers[i]} e={1} ph={i * 0.7} />
        {f >= 1 && (() => { const u = ((t * 0.7 + i * 0.13) % 1); return <circle cx={x1 + (u - 0.5) * 118} cy={y} r={3.5} fill={MCOL(i)} opacity={Math.sin(u * Math.PI)} />; })()}
      </g>; })}
  </g>;
};

// ── cand → f0 · 2020 → 2026 axis, ROLL 23,000,000 one-minute candles, the data bill $75.
// b = [cand, y20, y26, m23, million, oneMin, candles, bill, b75, dollars]
export const Candles03: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [cand, y20, y26, m23, million, oneMin, candles, bill, b75, dollars] = b;
  const AX0 = 300, AX1 = 1620, AY = 760; const yrs = D.to - D.from; const XY = (yr: number) => AX0 + ((yr - D.from) / yrs) * (AX1 - AX0);
  const ax = sec(t, cand, Math.max(0.6, y26 - cand + 0.2), EIO);
  const land = m23 + 1.2; const v = Math.round(count(t, m23, 1.2, D.candles)); const nk = t >= land ? 1 + 0.1 * Math.exp(-(t - land) * 7) : 1;
  const rx = lerp(2150, 1460, c01(back(t, bill - 0.05, 0.5))); const sl = slam(t, b75); const k75 = sl > 0 ? lerp(1, 1.35, (sl - 1) / 1.2) : 0;
  const cx = 700, cy = 470;
  return <Svg>
    <MktRow t={t} fly={sec(t, 0, 0.7, EIO)} />
    {/* the axis + the minute comb (equal hairlines, no values) */}
    <line x1={AX0} x2={lerp(AX0, AX1, ax)} y1={AY} y2={AY} stroke={W(0.7)} strokeWidth={2} />
    {Array.from({ length: yrs + 1 }, (_, i) => { const yr = D.from + i; const x = XY(yr); const at = i === 0 ? y20 : i === yrs ? y26 : lerp(cand, y26, i / yrs);
      return <g key={yr} opacity={sec(t, at - 0.05, 0.25)}><line x1={x} x2={x} y1={AY - 10} y2={AY + 10} stroke="#fff" strokeWidth={2} />
        <Lb x={x} y={AY + 48} s={String(yr)} size={i === 0 || i === yrs ? 36 : 30} c={i === 0 || i === yrs ? "#fff" : W(0.6)} /></g>; })}
    {t >= y20 && <Pulse x={XY(D.from)} y={AY} t={t} at={y20} c={GOLD} R={120} n={2} />}
    {t >= y26 && <Pulse x={XY(D.to)} y={AY} t={t} at={y26} c={GOLD} R={120} n={2} />}
    <Comb t={t} x0={AX0 + 4} x1={lerp(AX0, AX1, ax) - 4} y={AY - 50} h={60} n={Math.max(2, Math.round(260 * ax))} c={GOLD} o={0.65} />
    {t >= candles && <Rings x={960} y={AY - 50} t={t} at={candles} c={GOLD} R={700} n={2} />}
    {/* ROLL 23,000,000 */}
    <Charge x={cx} y={cy - 40} t={t} end={m23} d={0.8} c={GOLD} R={360} />
    {t >= m23 && <Rings x={cx} y={cy - 40} t={t} at={m23} c={GOLD} R={480} n={3} />}
    <g opacity={sec(t, m23 - 0.05, 0.15)} transform={`translate(${cx},${cy}) scale(${nk}) translate(${-cx},${-cy})`}>
      <Big x={cx} y={cy} s={fmtN(v)} size={140} c={t >= land ? "#fff" : GOLD} />
    </g>
    {t >= land && <WHalo x={cx} y={cy - 48} w={780} h={150} t={t} at={land} c={GOLD} R={90} />}
    <Pop x={cx} y={570} t={t} at={oneMin - 0.05}><Pill x={cx} y={570 + drift(t, 1, 2)} s="one-minute candles" size={42} bg={GOLD} /></Pop>
    {t >= million && t < land && <Pulse x={cx} y={cy - 40} t={t} at={million} c={GOLD} R={300} n={2} />}
    <Link x1={cx} y1={600} x2={cx} y2={AY - 90} t={t} at={oneMin + 0.1} d={0.3} c={GOLD} o={0.6} />
    {/* the data bill: a receipt slides in, $75 slams */}
    {t >= bill - 0.05 && <g transform={`translate(${rx - 1460},0)`}>
      <path d={`M1310,250 H1610 V590 ${Array.from({ length: 10 }, (_, i) => `L${1610 - (i + 0.5) * 30},${i % 2 ? 590 : 606} `).join("")} L1310,590 Z`} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.2} />
      <Lb x={1460} y={310} s="data bill" size={34} c={W(0.85)} />
      {[350, 530].map((y) => <line key={y} x1={1340} x2={1580} y1={y} y2={y} stroke={W(0.35)} strokeWidth={1.4} strokeDasharray="4 6" />)}
      <Lb x={1460} y={570} s={`${D.from}–${D.to} · 1 min`} size={28} c={W(0.6)} />
      {k75 > 0 && <g transform={`translate(1460,450) scale(${k75}) translate(-1460,-450)`}><Big x={1460} y={490} s={`$${D.bill}`} size={130} c="#fff" /></g>}
      {t >= b75 && <><Rings x={1460} y={450} t={t} at={b75} c={POS} R={380} n={4} /><WHalo x={1460} y={450} w={300} h={130} t={t} at={b75 + 0.05} c={POS} R={80} /></>}
      {t >= dollars && <Pulse x={1460} y={450} t={t} at={dollars} c={POS} R={240} n={2} />}
    </g>}
    <Link x1={cx + 400} y1={cy - 40} x2={1300} y2={430} t={t} at={b75} d={0.35} c={W(0.6)} />
  </Svg>;
};

// ── f0 → leak · STEP 2: candles → numbers. 69 GOLD · 660 TEAL (+ links to the 9 markets) · 17 LILAC (calm/trending/meltdown) · 19 peach (VIX) · column sum = 765.
// b = [f0, f0b, numbers, machine, f69, nasdaq, f660, other, nine, f660b, tightly, f17, mood, calm, trending, meltdown, f19, volat, vix, sum, numbers2, every]
export const GX = 700, GY = 490;
export const Features03: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [f0, f0b, numbers, machine, f69, nasdaq, f660, other, nine, f660b, tightly, f17, mood, calm, trending, meltdown, f19, volat, vix, sum, numbers2, every] = b;
  const gStart = [f69, f660, f17, f19]; const gDur = [0.7, 1.4, 0.5, 0.5];
  const lit = gStart.map((s, i) => sec(t, s, gDur[i], (q) => q));
  const RY0 = [290, 395, 500, 605]; const NX = 1400; const sumE = sec(t, sum, 0.4);
  const labs = ["Nasdaq", "other 9 markets", "mood", "volatility"];
  const v765 = Math.round(count(t, sum, 0.9, F.total)); const land = sum + 0.9;
  const nk = t >= land ? 1 + 0.1 * Math.exp(-(t - land) * 7) : 1;
  const ringX = (k: number) => 330 + k * 100;
  return <Svg>
    <StepTag t={t} at={f0 - 0.05} s="STEP 2 · INPUTS" />
    {/* candles → numbers: the comb streams into the grid */}
    <g opacity={sec(t, f0b - 0.05, 0.3) * (1 - sec(t, nine - 0.3, 0.4))}>
      <Comb t={t} x0={300} x1={1100} y={200} h={60} n={120} e={sec(t, f0b, 0.6, EIO)} c={GOLD} />
      <Streams t={t} x0={700} x1={GX} ys={[235]} ty={330} c={GOLD} o={sec(t, machine, 0.3)} />
    </g>
    {/* the empty lattice frame, then the groups fill */}
    <rect x={GX - 435} y={GY - 170} width={870} height={340} rx={10} fill="none" stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="4 8" opacity={sec(t, numbers - 0.1, 0.4)} />
    <InputGrid t={t} x={GX} y={GY} lit={lit} hl={t >= sum ? undefined : t >= f19 ? 3 : t >= f17 ? 2 : t >= f660 ? 1 : t >= f69 ? 0 : undefined} />
    {gStart.map((s, i) => t >= s ? <Rings key={i} x={GX} y={GY} t={t} at={s} c={GROUPS[i].c} R={i === 1 ? 600 : 420} n={i === 1 ? 4 : 3} /> : null)}
    {t >= f660 && t < f660 + 1.5 && <Pulse x={GX} y={GY} t={t} at={f660} c={TEAL} R={500} n={3} />}
    {/* NQ + the 9 other markets: correlation links */}
    <g opacity={sec(t, nine - 0.1, 0.4) * (1 - 0.5 * sumE)}>
      <MktRing t={t} x={190} y={190} r={40} c={GOLD} tk="NQ" e={back(t, nine - 0.1, 0.4)} />
      {D.tickers.slice(1).map((tk, k) => <MktRing key={tk} t={t} x={ringX(k) + 60} y={190} r={34} c={TEAL} tk={tk} e={back(t, nine + k * 0.06, 0.4)} ph={k} />)}
      {t >= f660b && D.tickers.slice(1).map((tk, k) => <Link key={`l${tk}`} x1={190 + 40} y1={175} x2={ringX(k) + 60} y2={155} t={t} at={f660b + k * 0.07} d={0.35} c={TEAL} bend={-0.16} o={0.75} />)}
      {t >= tightly && D.tickers.slice(1).map((tk, k) => <Pulse key={`p${tk}`} x={ringX(k) + 60} y={190} t={t} at={tightly + k * 0.05} c={TEAL} R={70} n={1} />)}
    </g>
    {/* column sum on the right */}
    {GROUPS.map((g, i) => { const s = gStart[i]; const nv = Math.round(count(t, s, 0.45, g.n)); const y = RY0[i];
      return <g key={i} opacity={sec(t, s - 0.05, 0.15)}>
        <g transform={`translate(${NX},${y - 28}) scale(${t >= s + 0.45 ? 1 + 0.12 * Math.exp(-(t - s - 0.45) * 7) : 1}) translate(${-NX},${-(y - 28)})`}>
          <Big x={NX} y={y} s={String(nv)} size={84} c={g.c} a="end" /></g>
        <Lb x={NX + 30} y={y - 8} s={labs[i]} size={34} c={W(0.85)} a="start" o={1 - 0.6 * sumE} />
        {i > 0 && <text x={NX - 175} y={y - 6} textAnchor="end" fill={W(0.5)} fontFamily={display} fontSize={44} opacity={sumE}>+</text>}
      </g>; })}
    <Pop x={1740} y={RY0[3] - 22} t={t} at={vix - 0.05}><Pill x={1740} y={RY0[3] - 22 + drift(t, 2, 2)} s="VIX" size={36} bg={C.peach} /></Pop>
    {t >= vix && <Pulse x={1740} y={RY0[3] - 22} t={t} at={vix} c={C.peach} R={120} n={2} />}
    {t >= nasdaq && t < f660 && <Link x1={GX - 200} y1={GY - 150} x2={NX - 140} y2={RY0[0] - 30} t={t} at={nasdaq} d={0.3} c={GOLD} o={0.6} bend={-0.1} />}
    {/* mood pills under the grid */}
    {SRC.feat.moods.map((m, i) => { const at = [calm, trending, meltdown][i]; const x = [470, 700, 950][i];
      return <g key={m} opacity={1 - sumE}><Pop x={x} y={735} t={t} at={at - 0.05}><Pill x={x} y={735 + drift(t, i, 2)} s={m} size={38} bg={LILAC} /></Pop>
        {t >= at && <Pulse x={x} y={735} t={t} at={at} c={LILAC} R={110} n={1} />}</g>; })}
    {t >= mood && t < calm + 0.4 && <Link x1={GX} y1={GY + 170} x2={470} y2={700} t={t} at={mood} d={0.3} c={LILAC} o={0.7} />}
    {t >= volat && t < vix + 0.5 && <Pulse x={GX} y={GY} t={t} at={volat} c={C.peach} R={300} n={2} />}
    {/* SUM · big reveal */}
    <Charge x={NX - 90} y={760} t={t} end={sum} d={0.9} c="#fff" R={380} />
    <line x1={NX - 260} x2={lerp(NX - 260, NX + 330, sumE)} y1={655} y2={655} stroke="#fff" strokeWidth={2.4} opacity={sumE} />
    <g opacity={sec(t, sum - 0.05, 0.12)} transform={`translate(${NX},${790}) scale(${nk}) translate(${-NX},${-790})`}>
      <Big x={NX} y={830} s={String(v765)} size={170} c="#fff" a="end" /></g>
    <Pop x={NX + 120} y={780} t={t} at={sum + 0.4}><Lb x={NX + 120} y={792} s="inputs" size={44} c="#fff" /></Pop>
    {t >= sum && <><Rings x={NX - 140} y={780} t={t} at={sum} c="#fff" R={520} n={4} /><WHalo x={GX} y={GY} w={880} h={350} t={t} at={sum} c="#fff" R={90} /></>}
    {t >= land && <WHalo x={NX - 140} y={775} w={330} h={150} t={t} at={land} c="#fff" R={70} />}
    {t >= numbers2 && <Pulse x={GX} y={GY} t={t} at={numbers2} c="#fff" R={500} n={2} />}
    <Pop x={GX} y={760} t={t} at={every - 0.05}><Pill x={GX} y={760 + drift(t, 3, 2)} s="every decision" size={40} /></Pop>
  </Svg>;
};

// ── leak → end · the leak test: the future is scrambled on purpose, the grid jitters, snaps back: "0 inputs moved"; hook: who reads all this? (QMark ≤ 1 s)
// b = [leak, see, future, scr, scrambled, purpose, zero, one, moved, hook, read]
export const Leak03: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [leak, see, future, scr, scrambled, purpose, zero, one, moved, hook, read] = b;
  const sc = sec(t, scr, 0.2) * (1 - sec(t, zero - 0.12, 0.15)); const sx = shake(t, scr, 10) + shake(t, zero, 6);
  const LX = 560, LY = 480, NOW = 1380, TY = 410; const hk = sec(t, hook, 0.4);
  const NS = 28; const fr = Math.floor(t * 14);
  return <Svg><g transform={`translate(${sx},0)`}>
    <InputGrid t={t} x={LX} y={LY} cell={12} gap={4} scramble={sc} o={1 - 0.3 * hk} />
    {t >= scr && t < zero && <Glitch t={t} at={scr} c={C.peach} />}
    {t >= scrambled && t < zero && <Glitch t={t} at={scrambled + 0.3} c={GOLD} />}
    {/* time axis: past | now | future */}
    <g opacity={sec(t, 0, 0.4) * (1 - 0.7 * hk)}>
      <line x1={1000} x2={1820} y1={TY} y2={TY} stroke={W(0.4)} strokeWidth={1.6} strokeDasharray="3 7" />
      <line x1={NOW} x2={NOW} y1={TY - 140} y2={TY + 140} stroke="#fff" strokeWidth={3} />
      <line x1={NOW} x2={NOW} y1={TY - 140} y2={TY + 140} stroke="#fff" strokeOpacity={0.14} strokeWidth={12} />
      <Lb x={NOW} y={TY + 186} s="now" size={32} c="#fff" />
      <Lb x={1190} y={TY + 186} s="past" size={30} c={W(0.6)} />
    </g>
    <Pop x={1610} y={TY} t={t} at={future - 0.1}><g opacity={1 - 0.75 * hk}>
      <rect x={1410} y={TY - 120} width={400} height={240} rx={12} fill="rgba(4,9,13,0.5)" stroke={C.peach} strokeWidth={2.2} strokeDasharray="8 6" />
      {Array.from({ length: NS }, (_, k) => { const p = t >= scr && t < zero ? ((k * 11 + fr * 7) % NS) : k; const x = 1428 + p * 13.4;
        return <line key={k} x1={x} x2={x} y1={TY - 96} y2={TY + 96} stroke={k % 3 === 0 ? C.peach : k % 3 === 1 ? GOLD : W(0.6)} strokeWidth={4} strokeOpacity={0.75} />; })}
      <Pill x={1610} y={TY - 160} s="future" size={38} bg={C.peach} />
    </g></Pop>
    {t >= scr && t < zero + 0.3 && <Rings x={1610} y={TY} t={t} at={scr} c={C.peach} R={380} n={4} />}
    {/* the grid may not see it: a link stops at "now" */}
    <Link x1={LX + 370} y1={TY + 20} x2={NOW - 16} y2={TY} t={t} at={see} d={0.35} c={GOLD} o={0.8 * (1 - hk)} />
    {t >= future && <g opacity={sec(t, future, 0.2) * (1 - hk)}><circle cx={NOW} cy={TY} r={26 + 3 * Math.sin(t * 6)} fill="rgba(4,9,13,0.8)" stroke={NEG} strokeWidth={3} />
      <path d={`M${NOW - 10},${TY - 10} L${NOW + 10},${TY + 10} M${NOW + 10},${TY - 10} L${NOW - 10},${TY + 10}`} stroke={NEG} strokeWidth={3.5} strokeLinecap="round" /></g>}
    <Pop x={1100} y={250} t={t} at={purpose - 0.05}><g opacity={1 - sec(t, zero, 0.3)}><Pill x={1100} y={250} s="scrambled" size={36} bg={C.peach} /></g></Pop>
    {/* zero · snap back */}
    {t >= zero && <><Rings x={LX} y={LY} t={t} at={zero} c={POS} R={560} n={4} /><WHalo x={LX} y={LY} w={740} h={290} t={t} at={zero} c={POS} R={90} /></>}
    <g opacity={sec(t, zero - 0.05, 0.12) * (1 - 0.7 * hk)} transform={`translate(1610,700) scale(${t >= zero ? 1 + 0.25 * Math.exp(-(t - zero) * 6) : 1}) translate(-1610,-700)`}>
      <Big x={1610} y={760} s={String(F.leakChanged)} size={170} c={POS} /></g>
    <Pop x={1610} y={830} t={t} at={one - 0.05}><g opacity={1 - 0.7 * hk}><Pill x={1610} y={830} s="inputs moved" size={40} bg={POS} /></g></Pop>
    {t >= moved && t < hook && <Pulse x={1610} y={700} t={t} at={moved} c={POS} R={240} n={2} />}
    {/* hook: who reads all of this? */}
    {t >= hook && <Link x1={LX + 370} y1={LY - 60} x2={1460} y2={430} t={t} at={hook} d={0.4} c={W(0.7)} bend={-0.12} />}
    <g opacity={hk}><circle cx={1600} cy={430} r={110 + 4 * Math.sin(t * 3)} fill="none" stroke={W(0.6)} strokeWidth={2} strokeDasharray="6 8" /></g>
    {t >= read - 0.1 && <QMark t={t} x={1600} y={430} size={170} at={read - 0.1} fs={false} />}
  </g></Svg>;
};
