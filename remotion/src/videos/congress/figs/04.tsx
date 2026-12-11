// CONGRESS v1 · 04_market — ROUND 2: do they beat the market? Average buy +0.1 % vs the S&P (≈ the index) · median −5.5 % (normal: a few giants carry the index)
// · fair test: random stock, same day, 2,000 runs → random −6.2 % · their pick beats 98 % of runs (2 % luck) · copy everything 11.7 %/yr vs S&P 14.2 %/yr
// · Democrats 12.1 %, Republicans 10.1 % (TEAL / LILAC, never red/blue) · both lost to a 3 bp index fund · BIPARTISAN · "who's on top?".
// Every printed number comes from SRC.market or the narration. Giants/small rings, lattice, dice, phone = schematic (no values). Distribution = labelled markers only.
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display, Pulse, Link, Fly, arc, TickRing, fmtN, rng, count, Strike, Capitol, VsBars, LuckDial, RateFan, sp, MINUS } from "../motifs";
import { Ladder, QMark } from "../story";
import { Ck, Stamp, PillS, LbS, Halo, sp as spg } from "../../knew/figs/03";
import { slam, shake } from "../../exits1/figs/01";
import { Rings, Rays } from "../../orb2/figs/01";
import { on, gl, Sheet, Phone, Dice, Podium, MiniClock } from "./03";
import { SRC } from "../data";

const M = SRC.market;
const pctv = (v: number) => `${v.toFixed(1)}%`;

// ═════════ s2 · BIG REVEAL: ladder lights ROUND 2; on "beat" a gold S&P line with a mint ▲ / coral ▼ toggling; "market" = "?" pill.  b = [beat, market]
export const Round04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const up = Math.sin(t * 5) > 0;
  return <>
    <Ladder t={t} step={2}>
      <g opacity={on(t, b[0])}>
        <line x1={1240} x2={lerp(1240, 1720, rp(t, b[0], 0.5))} y1={860} y2={860} stroke={GOLD} strokeWidth={3} />
        <Lb x={1230} y={870} s="S&P 500" size={30} c={GOLD} a="end" />
        <path d={up ? "M1480,830 l-18,-26 h36 Z" : "M1480,890 l-18,26 h36 Z"} fill={up ? POS : NEG} transform={`translate(0,${up ? -6 * Math.sin(t * 5) : 6 * Math.sin(t * 5)})`} />
      </g>
      <PillS x={1790} y={860} s="?" size={40} k={spg(t, b[1])} t={t} />
    </Ladder>
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>{t < 0.8 && <Rings x={600} y={500} t={t} at={0} c={GOLD} R={420} n={2} />}</svg>
  </>;
};

// ═════════ avg → p01 PILL UP (+0.1 % bar, to scale: almost flat on the gold line) · same "≈ the index" · med (dashed slot) → m55 PILL DOWN (−5.5 % bar drops).
// b = [average, congress, buys, one, p01, versus, same, index, med, median, m55, point]
export const Avg04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const X = 1180, Y0 = 380, GAP = 420, SC = 50; const x1 = X - GAP / 2, x2 = X + GAP / 2;
  const items = [{ k: "average buy", v: M.avg }, { k: "median buy", v: M.median }];
  return <Svg>
    <Capitol t={t} x={380} y={620} s={0.62} e={rp(t, b[1] - 0.3, 1.2)} o={0.55} />
    <LbS x={380} y={760} s="Congress buys" size={32} c={W(0.75)} k={spg(t, b[1])} t={t} />
    {t >= b[2] && Array.from({ length: 6 }, (_, k) => { const ph = ((t - b[2]) * 0.5 + k / 6) % 1; return <circle key={k} cx={lerp(560, x1 - 70, ph)} cy={lerp(520, Y0, ph) - Math.sin(ph * Math.PI) * 60} r={7} fill={POS} opacity={Math.sin(ph * Math.PI) * on(t, b[2])} />; })}
    <g opacity={on(t, b[3])}>
      <TickRing x={380} y={210} r={74} t={t} n={12} major={3} c={W(0.5)} spin={0} />
      <path d={arc(380, 210, 60, 0, Math.max(0.001, rp(t, b[3], 0.9, EIO) * 0.9999))} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      <Lb x={380} y={222} s="1 yr" size={30} c="#fff" />
      <Lb x={500} y={222} s="later" size={30} c={W(0.7)} a="start" />
    </g>
    <VsBars t={t} items={items} land={[b[4], b[10]]} x={X} y0={Y0} gap={GAP} bw={140} scale={SC} size={84} />
    {t >= b[8] - 0.05 && t < b[10] + 0.3 && <g opacity={on(t, b[8]) * (1 - rp(t, b[10], 0.3))}><rect x={x2 - 70} y={Y0} width={140} height={200} rx={4} fill="none" stroke={W(0.5)} strokeWidth={2} strokeDasharray="8 8" /><text x={x2} y={Y0 + 120} textAnchor="middle" fill={W(0.6)} fontFamily={display} fontSize={56}>?</text></g>}
    {t >= b[4] && t < b[4] + 1 && <Rings x={x1} y={Y0 - 60} t={t} at={b[4]} c={POS} R={200} n={2} />}
    {t >= b[10] && <Pulse x={x2} y={Y0 + M.median * -SC} t={t} at={b[10]} c={NEG} R={160} n={2} />}
    <PillS x={x1} y={190} s="≈ the index" bg={GOLD} size={36} k={spg(t, b[6])} t={t} />
    {t >= b[7] && <Pulse x={x1} y={Y0} t={t} at={b[7]} c={GOLD} R={180} n={2} />}
    <LbS x={x2} y={190} s="the typical stock" size={32} c={W(0.75)} k={spg(t, b[8])} t={t} />
  </Svg>;
};

// ═════════ wait/norm WHOOSH_TICK: a dashed neutral axis with ONLY the labelled markers (median −5.5 %, average +0.1 %, S&P 0); "terrible?" struck → "normal";
// few/most: a few giant rings above the gold index line carry it; many small rings trail below (schematic, no numbers).  b = [terrible, norm, few, giant, carry, most, single, trail]
const SMALL = (() => { const r = rng(30117); return Array.from({ length: 34 }, () => [r(), r(), r()] as const); })();
export const Norm04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const AX = 960, AY = 300, PX = 110; const X = (v: number) => AX + v * PX; const ax = rp(t, 0, 0.6, EIO);
  const LY = 720; const giants = [{ x: 1180, r: 92 }, { x: 1400, r: 74 }, { x: 1580, r: 60 }, { x: 1720, r: 46 }];
  return <Svg>
    <line x1={lerp(AX, 200, ax)} x2={lerp(AX, 1720, ax)} y1={AY} y2={AY} stroke={W(0.45)} strokeWidth={2} strokeDasharray="10 10" />
    <line x1={X(0)} x2={X(0)} y1={AY - 40} y2={AY + 40} stroke={GOLD} strokeWidth={3} opacity={ax} />
    <Lb x={X(0)} y={AY + 78} s="S&P 500" size={30} c={GOLD} o={ax} />
    {[{ v: M.median, k: "median", c: NEG, at: 0.15 }, { v: M.avg, k: "average", c: "#fff", at: 0.35 }].map((m, i) => { const e = spg(t, m.at); return <g key={i} opacity={c01(e * 2)}>
      <circle cx={X(m.v)} cy={AY} r={12 * e} fill={m.c} /><line x1={X(m.v)} x2={X(m.v)} y1={AY - 30} y2={AY} stroke={m.c} strokeWidth={2} />
      <Big x={X(m.v) + (i ? 40 : 0)} y={AY - 50} s={sp(m.v)} size={60} c={m.c} a={i ? "start" : "middle"} />
      <Lb x={X(m.v) + (i ? 40 : 0)} y={AY - 120} s={m.k} size={30} c={W(0.75)} a={i ? "start" : "middle"} />
    </g>; })}
    <g transform={`translate(${gl(t, 0, 12)},0)`}><PillS x={X(M.median)} y={AY + 100} s="terrible?" bg={NEG} size={36} k={spg(t, b[0])} t={t} /></g>
    {t >= b[1] && <Strike x={X(M.median)} y={AY + 92} w={200} t={t} at={b[1]} c="#fff" />}
    <PillS x={X(M.median) + 290} y={AY + 100} s="normal" size={40} k={spg(t, b[1] + 0.1)} t={t} />
    <Ck x={X(M.median) + 400} y={AY + 100} r={22} e={rp(t, b[1] + 0.3, 0.35, EZ)} />
    {/* index line + giants / small stocks */}
    <g opacity={on(t, b[2] - 0.3)}>
      <line x1={200} x2={1760} y1={LY} y2={LY} stroke={GOLD} strokeWidth={3} />
      <Lb x={200} y={LY - 16} s="the index" size={30} c={GOLD} a="start" />
    </g>
    {giants.map((g, i) => { const e = spg(t, b[3] + i * 0.12); const y = LY - g.r - 14 + Math.sin(t * 1.4 + i) * 4; return e <= 0 ? null : <g key={i} opacity={c01(e * 2)}>
      <circle cx={g.x} cy={y} r={g.r * e} fill={POS} fillOpacity={0.12} stroke={POS} strokeWidth={2.4} />
      {t >= b[4] && <line x1={g.x} x2={g.x} y1={y + g.r} y2={LY} stroke={POS} strokeWidth={3} opacity={on(t, b[4] + i * 0.08)} />}
    </g>; })}
    <PillS x={1400} y={520} s="a few giants" bg={POS} size={34} k={spg(t, b[3] + 0.3)} t={t} />
    {t >= b[4] && <Pulse x={1400} y={LY} t={t} at={b[4]} c={GOLD} R={200} n={2} />}
    {SMALL.map(([ra, rb, rc], k) => { const x = 240 + ra * 760, y0 = LY + 30 + rb * 110; const e = spg(t, b[5] + k * 0.025); const sink = rp(t, b[7], 0.8, EIO) * 16;
      return e <= 0 ? null : <circle key={k} cx={x + Math.sin(t + k) * 5} cy={y0 + sink} r={(9 + rc * 7) * e} fill="none" stroke={W(0.55)} strokeWidth={1.6} />; })}
    <PillS x={620} y={600} s="most stocks trail" size={34} k={spg(t, b[6])} t={t} />
  </Svg>;
};

// ═════════ fair TRANSITION: their pick (a filing) ↔ a random stock (die); "swapped" = they trade places, again and again; "same day" pill + calendar.
// b = [fair, random, swap, swapped, random2, same, day]
export const Fair04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const A = [600, 430] as const, B = [1320, 430] as const; const cyc = t < b[3] ? 0 : (t - b[3]) / 1.1; const n = Math.floor(cyc); const u = EIO(c01((cyc - n) / 0.6)); const swp = n % 2 === 0 ? u : 1 - u;
  const pos = (s: number, up: boolean) => [lerp(A[0], B[0], s), lerp(A[1], B[1], s) + (up ? -1 : 1) * Math.sin(s * Math.PI) * 150] as const;
  const pp = pos(swp, true), dp = pos(1 - swp, false);
  return <Svg>
    <PillS x={960} y={140} s="the fair test" size={38} k={spg(t, b[0])} t={t} />
    <TickRing x={A[0]} y={A[1]} r={150} t={t} n={60} major={5} c={W(0.25)} spin={3} e={rp(t, 0, 0.6)} />
    <TickRing x={B[0]} y={B[1]} r={150} t={t} n={60} major={5} c={W(0.25)} spin={-3} e={rp(t, 0.2, 0.6)} />
    <g opacity={rp(t, 0, 0.4)}><Sheet x={pp[0]} y={pp[1]} s={0.95} c={POS} /></g>
    <Lb x={A[0]} y={660} s="their pick" size={34} c={POS} o={rp(t, 0.1, 0.4)} />
    {t >= b[1] - 0.05 && <g opacity={on(t, b[1])}><Dice x={dp[0]} y={dp[1]} t={t} r={72} face={2 + (n % 5)} /></g>}
    <LbS x={B[0]} y={660} s="random stock" size={34} c="#fff" k={spg(t, b[1])} t={t} />
    {t >= b[3] && <><path d={`M${A[0] + 160},${A[1] - 40} Q960,${A[1] - 260} ${B[0] - 160},${A[1] - 40}`} fill="none" stroke={W(0.35)} strokeWidth={1.6} strokeDasharray="4 8" /><path d={`M${B[0] - 160},${A[1] + 40} Q960,${A[1] + 260} ${A[0] + 160},${A[1] + 40}`} fill="none" stroke={W(0.35)} strokeWidth={1.6} strokeDasharray="4 8" /></>}
    {t >= b[3] && <Pulse x={960} y={430} t={t} at={b[3]} c="#fff" R={140} n={2} />}
    <PillS x={960} y={780} s="same day" bg={GOLD} size={38} k={spg(t, b[5])} t={t} />
    <g opacity={on(t, b[6])} transform={`translate(1130,780)`}><rect x={-28} y={-26} width={56} height={52} rx={8} fill="none" stroke={GOLD} strokeWidth={2.4} /><line x1={-28} x2={28} y1={-10} y2={-10} stroke={GOLD} strokeWidth={2} /><circle cx={0} cy={8} r={6} fill={GOLD} /></g>
    <LbS x={960} y={250} s="every trade" size={32} c={W(0.7)} k={spg(t, b[2] + 0.3)} t={t} />
  </Svg>;
};

/** 2,000-dot lattice (one dot per random run, 50 × 40). `lit` = dots shown, `hi` = number of dots coloured LILAC (the lucky runs). */
const Lattice: React.FC<{ t: number; x: number; y: number; step: number; lit: number; hi?: number; r?: number; o?: number }> = ({ t, x, y, step, lit, hi = 0, r = 2.6, o = 1 }) =>
  <g opacity={o}>{Array.from({ length: Math.min(2000, Math.round(lit)) }, (_, i) => { const cx = x + (i % 50) * step, cy = y + Math.floor(i / 50) * step; const isHi = i >= 2000 - hi;
    return <circle key={i} cx={cx} cy={cy + Math.sin(t * 2 + i * 0.13) * 0.8} r={isHi ? r * 1.5 : r} fill={isHi ? LILAC : W(0.55)} />; })}</g>;

// ═════════ n2000 ROLL 1.0 s: the 2,000 random runs fill a lattice while "2,000" rolls · r62 PILL DOWN: "random pick" −6.2 % bar drops next to their median −5.5 % (to scale).
// b = [times, r62, random, trails, index, six, two]
export const Runs04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const v = count(t, 0, 1.0, SRC.data.luckRuns);
  return <Svg>
    <Lattice t={t} x={130} y={300} step={13} lit={v} o={lerp(1, 0.55, rp(t, b[1], 0.5))} />
    <Big x={450} y={240} s={fmtN(Math.round(v))} size={120} c="#fff" />
    {t >= 1.0 && t < 2.5 && <Halo x={450} y={200} t={t} at={1.0} c="#fff" r0={150} R={120} n={2} />}
    <LbS x={450} y={870} s="random runs" size={34} c={W(0.8)} k={spg(t, b[0])} t={t} />
    <VsBars t={t} items={[{ k: "their median", v: M.median }, { k: "random pick", v: M.random }]} land={[b[1] - 0.2, b[5]]} x={1340} y0={300} gap={360} bw={130} scale={58} size={76} hl={t >= b[5] ? 1 : undefined} />
    <Link x1={800} y1={500} x2={1430} y2={420} t={t} at={b[2]} d={0.5} c={W(0.7)} bend={0.1} />
    <Dice x={1520} y={170} t={t} r={44} face={3 + Math.floor(t * 3) % 4} o={on(t, b[2])} />
    {t >= b[5] && <Pulse x={1520} y={300 + 6.2 * 58} t={t} at={b[5] + 0.4} c={NEG} R={150} n={2} />}
  </Svg>;
};

// ═════════ p98 REVEAL: "98%" (their pick beats 98 % of random runs; mint), the lattice keeps 2 % lilac, LuckDial 2 %; small: "small edge" · "real" ✓ · "but small".
// b = [typical, beats, ninetyeight, runs, small, edge, real, small2]
export const P98: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const k = rp(t, b[2] - 0.2, 0.8, EIO); const v = Math.round(count(t, b[2] - 0.2, 0.8, M.betterThan)); const shr = lerp(1, 0.82, rp(t, b[7], 0.4, EIO));
  return <Svg>
    <Lattice t={t} x={110} y={260} step={10} lit={2000} hi={Math.round(k * 2000 * (100 - M.betterThan) / 100)} r={2.2} o={0.8} />
    <Lb x={355} y={230} s={`${fmtN(SRC.data.luckRuns)} runs`} size={30} c={W(0.7)} />
    <g opacity={on(t, b[2] - 0.2)}><Big x={870} y={500} s={`${v}%`} size={180} c={POS} /></g>
    {t >= b[2] + 0.6 && t < b[2] + 2 && <Halo x={870} y={440} t={t} at={b[2] + 0.6} c={POS} r0={180} R={140} n={2} />}
    <LbS x={870} y={570} s="of random runs beaten" size={32} c={W(0.85)} k={spg(t, b[3])} t={t} />
    <LbS x={870} y={250} s="their typical pick" size={32} c={POS} k={spg(t, b[0])} t={t} />
    <LuckDial t={t} v={100 - M.betterThan} x={1520} y={400} r={160} at={b[2]} d={0.8} e={rp(t, 0.1, 0.6)} label="as good by luck" size={84} />
    <Link x1={630} y1={460} x2={710} y2={460} t={t} at={b[2]} d={0.3} c={LILAC} />
    <g transform={`translate(960,790) scale(${shr}) translate(-960,-790)`}><PillS x={960} y={790} s="small edge" size={40} k={spg(t, b[4] + 0.2)} t={t} /></g>
    <Ck x={720} y={790} r={26} e={rp(t, b[6], 0.35, EZ)} />
    <LbS x={680} y={790} s="real" size={34} c={POS} a="end" k={spg(t, b[6])} t={t} />
    {t >= b[7] && <Pulse x={960} y={790} t={t} at={b[7]} c="#fff" R={120} n={2} />}
  </Svg>;
};

// ═════════ guess TENSION: empty rate fan (only the axes) with a dashed "?" ray, a countdown tick ring + "?".  b = [guess, show, you]
export const Guess04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const sw = rp(t, b[0], 2, (x) => x) ; const jit = Math.sin(t * 22) * 2 * on(t, b[1]);
  return <Svg>
    <RateFan t={t} rays={[]} land={[]} x0={200} y0={820} len={700} maxV={15} o={rp(t, 0, 0.5)} />
    <path d={`M200,820 L${200 + 640 * rp(t, 0.2, 0.8)},${820 - 520 * rp(t, 0.2, 0.8)}`} fill="none" stroke={W(0.55)} strokeWidth={2.4} strokeDasharray="10 10" />
    <text x={880} y={300} textAnchor="middle" fill={W(0.75)} fontFamily={display} fontSize={90} opacity={on(t, 0.6)}>?</text>
    <g transform={`translate(${jit},0)`}><QMark t={t} fs={false} x={1450} y={420} size={260} at={0} /></g>
    <TickRing x={1450} y={420} r={230} t={t} n={60} major={5} c={W(0.35)} spin={0} />
    <path d={arc(1450, 420, 214, 0, Math.max(0.001, sw * 0.9999))} fill="none" stroke={C.peach} strokeWidth={4} strokeLinecap="round" />
    <PillS x={1450} y={760} s="your guess?" size={38} k={spg(t, b[0])} t={t} />
    <Lb x={420} y={880} s="per year" size={30} c={W(0.6)} o={on(t, b[1])} />
  </Svg>;
};

// ═════════ port: copy everything they buy (filings fan) → +1 day after public → a portfolio ring → hold 1 year (12-tick sweep) → an empty "%/yr" slot.
// b = [everything, buy, day, disclosed, hold, each, year]
export const Port04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const PX = 1000, PY = 430;
  return <Svg>
    {[0, 1, 2, 3, 4].map((i) => { const e = spg(t, b[0] + i * 0.08); return e <= 0 ? null : <Sheet key={i} x={300 + (i - 2) * 46} y={420 + Math.abs(i - 2) * 14 + Math.sin(t * 1.5 + i) * 4} rot={(i - 2) * 9} s={0.85 * Math.min(1.1, e)} c={i === 2 ? "#fff" : W(0.55)} />; })}
    <LbS x={300} y={300} s="everything they buy" size={32} c={W(0.8)} k={spg(t, b[1])} t={t} />
    <MiniClock x={300} y={640} r={52} f={1} t={t} o={on(t, b[2])} />
    <PillS x={300} y={760} s="day after public" bg={POS} size={32} k={spg(t, b[2] + 0.2)} t={t} />
    {t >= b[3] && Array.from({ length: 7 }, (_, k) => { const ph = ((t - b[3]) * 0.6 + k / 7) % 1; return <circle key={k} cx={lerp(420, PX - 190, ph)} cy={lerp(430 + (k - 3) * 30, PY, ph)} r={6} fill={POS} opacity={Math.sin(ph * Math.PI)} />; })}
    <Link x1={420} y1={430} x2={PX - 190} y2={PY} t={t} at={b[3] - 0.2} d={0.4} c={POS} packet={false} />
    <TickRing x={PX} y={PY} r={190} t={t} n={12} major={1} c={W(0.5)} spin={0} e={rp(t, b[1], 0.6)} />
    <circle cx={PX} cy={PY} r={150} fill="rgba(4,9,13,0.5)" stroke={W(0.5)} strokeWidth={1.6} opacity={rp(t, b[1], 0.5)} />
    <path d={arc(PX, PY, 172, 0, Math.max(0.001, rp(t, b[4], b[6] + 0.4 - b[4], EIO) * 0.9999))} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" />
    <Lb x={PX} y={PY + 12} s="copy" size={40} c="#fff" o={rp(t, b[1], 0.5)} />
    <PillS x={PX} y={700} s="hold 1 year" size={36} k={spg(t, b[4])} t={t} />
    {t >= b[6] && <Pulse x={PX} y={PY} t={t} at={b[6]} c="#fff" R={200} n={2} />}
    <Link x1={PX + 200} y1={PY} x2={1430} y2={PY} t={t} at={b[6]} d={0.4} c={W(0.7)} />
    <g opacity={on(t, b[5])}><rect x={1440} y={PY - 70} width={330} height={140} rx={70} fill="rgba(4,9,13,0.5)" stroke={W(0.55)} strokeWidth={2.4} strokeDasharray="10 10" /><text x={1605} y={PY + 22} textAnchor="middle" fill={W(0.75)} fontFamily={display} fontSize={60}>? %/yr</text></g>
  </Svg>;
};

// ═════════ k117 ROLL 1.2 s (off 0.3): "11.7%" a year counts up while the copy ray draws · sp142 IMPACT_SOFT: gold S&P ray lands above it, "14.2%"; copy turns coral (trails).
// b = [seven, year, sp142, fourteen, two]
export const K117: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const v = count(t, 0.3, 1.2, M.copy); const lost = t >= b[3]; const col = lost ? NEG : "#fff";
  return <Svg>
    <RateFan t={t} rays={[{ k: "copy Congress", v: M.copy, c: col }, { k: "S&P 500", v: M.sp, c: GOLD }]} land={[0.2, b[2]]} x0={200} y0={820} len={700} maxV={15} size={60} />
    <Big x={1480} y={380} s={pctv(v)} size={170} c={col} />
    <Lb x={1480} y={450} s="a year · copying" size={36} c={W(0.8)} o={on(t, b[1])} />
    {t >= 1.5 && t < 3 && <Halo x={1480} y={320} t={t} at={1.5} c="#fff" r0={290} R={140} n={2} />}
    <g opacity={on(t, b[2])} transform={`translate(0,${(1 - spg(t, b[3])) * 24})`}><Big x={1480} y={660} s={pctv(t >= b[3] ? M.sp : 0)} size={130} c={GOLD} o={on(t, b[3])} /><Lb x={1480} y={720} s="S&P 500" size={36} c={GOLD} /></g>
    {t >= b[3] && <Pulse x={1480} y={620} t={t} at={b[3]} c={GOLD} R={200} n={2} />}
    <Link x1={1300} y1={560} x2={1000} y2={340} t={t} at={b[4]} d={0.4} c={GOLD} />
  </Svg>;
};

// ═════════ laws: the Capitol (they write the laws) ≈ a phone with a trading app (the average guy); "11.7%" flies from the Capitol to the phone.
// b = [people, write, laws, invest, average, trading, app]
export const Laws04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <Svg>
  <Capitol t={t} x={520} y={620} s={0.78} e={rp(t, 0, 1.4)} o={0.85} />
  <PillS x={520} y={790} s="write the laws" size={36} k={spg(t, b[1])} t={t} />
  {t >= b[2] && <Pulse x={520} y={420} t={t} at={b[2]} c="#fff" R={220} n={2} />}
  <g opacity={on(t, b[3])} transform={`translate(960,470) scale(${spg(t, b[3])})`}><text y={40} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={140} fontWeight={300}>≈</text></g>
  <g opacity={on(t, b[4])} transform={`translate(0,${(1 - spg(t, b[4])) * 40})`}><Phone x={1400} y={470} t={t} s={1} /></g>
  <PillS x={1400} y={210} s="average guy" size={36} k={spg(t, b[4] + 0.2)} t={t} />
  <PillS x={1400} y={790} s="trading app" size={36} k={spg(t, b[5])} t={t} />
  <Big x={520} y={200} s={`${M.copy}%`} size={72} c={NEG} o={0.6 * rp(t, 0, 0.5)} />
  <Lb x={520} y={250} s="a year" size={30} c={W(0.6)} o={rp(t, 0, 0.5)} />
  <Fly s={`${M.copy}%`} x1={520} y1={200} x2={1400} y2={480} t={t} at={b[6]} d={0.6} s1={72} s2={48} c={NEG} />
  <Link x1={760} y1={470} x2={1260} y2={470} t={t} at={b[5]} d={0.5} c={W(0.6)} />
</Svg>;

// ═════════ party: two NEUTRAL party rings (TEAL / LILAC) · dem PILL UP 12.1 %/yr (teal ray) · rep PILL UP 10.1 %/yr (lilac ray) under the gold 14.2 · both GLASS CRACK
// (both rings crack, "lost") · index fund ring + "3 bp" · bip VERDICT stamp "BIPARTISAN".  b = [yes, skipped, dem, twelve, rep, ten, both, lost, index, three, bip, bipartisan]
export const Party04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const cr = rp(t, b[6], 0.3, EIO); const sx = shake(t, b[6], 16) + shake(t, b[11], 10);
  const ring = (x: number, y: number, c: string, name: string, at: number) => { const e = Math.max(spg(t, at), 0.8 * spg(t, 0.3)); return e <= 0 ? null : <g opacity={c01(e * 2) * (t >= at ? 1 : 0.4)} transform={`translate(${sx},0)`}>
    <circle cx={x} cy={y} r={78 * Math.min(1.1, e)} fill={c} fillOpacity={0.1} stroke={c} strokeWidth={2.6} />
    <TickRing x={x} y={y} r={92} t={t} n={48} major={6} c={c} spin={4} o={0.5} />
    {cr > 0 && <path d={`M${x - 40},${y - 60} L${x - 8},${y - 12} L${x - 30},${y + 20} L${x + 10},${y + 64} M${x - 8},${y - 12} L${x + 46},${y - 30}`} fill="none" stroke={NEG} strokeWidth={2.6} pathLength={1} strokeDasharray={`${cr} 1`} />}
    <Lb x={x} y={y + 140} s={name} size={30} c={c} />
  </g>; };
  return <Svg>
    <RateFan t={t} rays={[{ k: "S&P 500", v: M.sp, c: GOLD }, { k: "Democrats", v: M.dem, c: TEAL }, { k: "Republicans", v: M.rep, c: LILAC }]} land={[0.2, b[3] - 0.5, b[5] - 0.5]} x0={200} y0={820} len={700} maxV={15} size={58} />
    <PillS x={1550} y={110} s="skipped ahead?" size={32} k={spg(t, b[1])} t={t} />
    {ring(1400, 290, TEAL, "Democrats", b[2])}
    {ring(1700, 290, LILAC, "Republicans", b[4])}
    {t >= b[2] && t < b[2] + 1 && <Rings x={1400} y={290} t={t} at={b[2]} c={TEAL} R={160} n={2} />}
    {t >= b[4] && t < b[4] + 1 && <Rings x={1700} y={290} t={t} at={b[4]} c={LILAC} R={160} n={2} />}
    <PillS x={1550} y={500} s="both lost" bg={NEG} size={36} k={spg(t, b[7])} t={t} />
    <g opacity={on(t, b[8])}>
      <circle cx={1550} cy={650} r={70} fill={GOLD} fillOpacity={0.1} stroke={GOLD} strokeWidth={2.6} />
      <Big x={1550} y={672} s={t >= b[9] ? `${M.indexFee} bp` : "fee"} size={t >= b[9] ? 56 : 40} c={GOLD} />
      <Lb x={1550} y={760} s="index fund" size={30} c={GOLD} />
    </g>
    {t >= b[9] && <Pulse x={1550} y={650} t={t} at={b[9]} c={GOLD} R={140} n={2} />}
    <Link x1={1470} y1={600} x2={1430} y2={380} t={t} at={b[8] + 0.2} d={0.4} c={GOLD} />
    <Link x1={1630} y1={600} x2={1670} y2={380} t={t} at={b[8] + 0.3} d={0.4} c={GOLD} />
    <Stamp x={1050} y={830} s="bipartisan" t={t} at={b[10]} c="#fff" size={52} rot={-5} />
    {t >= b[10] && t < b[10] + 1 && <Rings x={1050} y={830} t={t} at={b[10]} c="#fff" R={300} n={2} />}
  </Svg>;
};

// ═════════ hook: one "average" ring bursts into many people rings ("averages hide people") · who RISER: an empty podium + "?" on top.
// b = [averages, hide, people, who, top]
export const Hook04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const burst = rp(t, b[1], 0.8, EZ);
  return <Svg>
    <circle cx={480} cy={440} r={90 * (1 - burst * 0.7)} fill="none" stroke="#fff" strokeWidth={2.6} opacity={1 - burst * 0.6} />
    <LbS x={480} y={300} s="average" size={34} c="#fff" k={spg(t, b[0])} t={t} />
    {Array.from({ length: 40 }, (_, k) => { const a = k * 2.399; const rr = 40 + Math.sqrt(k / 40) * 250 * burst; const x = 480 + Math.cos(a + t * 0.2) * rr, y = 440 + Math.sin(a + t * 0.2) * rr * 0.8;
      return burst <= 0 ? null : <circle key={k} cx={x} cy={y} r={12} fill="none" stroke={k % 9 === 0 ? POS : k % 7 === 0 ? NEG : W(0.6)} strokeWidth={1.8} opacity={burst} />; })}
    <PillS x={480} y={790} s="people" size={38} k={spg(t, b[2])} t={t} />
    <Podium x={1320} y={820} t={t} e={rp(t, b[3] - 0.3, 0.8)} />
    <QMark t={t} fs={false} x={1320} y={380} size={170} at={b[4]} />
    <Link x1={650} y1={440} x2={1100} y2={560} t={t} at={b[3]} d={0.5} c={W(0.6)} />
  </Svg>;
};
