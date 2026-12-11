// DAYTRADE v1 · 03_arena — Round 1: the arena. 10 futures markets (SRC.arena.tickers) in 5 groups, every minute 2020–2026, 6,613,323 bars (SRC.arena.bars),
// $5 commission + 1 tick in + 1 tick out (SRC.arena.commission / slipIn / slipOut), slippage = clicked − got, the tip jar; the rule: chosen on 2020–2023, FROZEN,
// judged on 2024–2026 (out-of-sample); the engine: 1,200 backtests (SRC.arena.backtests) in 14 s (SRC.arena.seconds); coffee; nine strategies walk in, "?".
// Coral (NEG) only on costs (the $5 coin outline, the slippage gap). No losses shown yet. Decorative (no values): the minute-bar lattice, the price-axis ticks, the coins in the jar.
// The 1,200-dot field is an exact count (1 dot = 1 backtest).
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, C, display, Link, Pulse, TickRing, count, Strike, SplitYears, Arena9, arc, fmtN } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { Pop, Halo, back, drift, Rings, Rays, sc, slamK, NAMES, ClockRing } from "./01";

const TK = SRC.arena.tickers; const TX = (i: number) => 230 + i * 162;
const GROUPS: [number, number, string][] = [[0, 4, "stock indexes"], [4, 6, "bonds"], [6, 7, "oil"], [7, 8, "gold"], [8, 10, "currencies"]];

// ── fut → min · DATA_STREAM: ten ticker rings pop in a row (NQ ES YM RTY ZN ZB CL GC 6E 6J), "10" counts, "futures markets" · fut2: the groups light on their words
// (stock indexes · bonds · oil · gold · currencies) with brackets; three lanes of ticks stream underneath.   b = [markets, fut2, indexes, bonds, oil, gold, currencies]
export const ArFut: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bMk, bF2, bIdx, bBonds, bOil, bGold, bCur] = b; const gAt = [bIdx - 0.25, bBonds - 0.1, bOil - 0.1, bGold - 0.1, bCur - 0.1]; const n = Math.round(count(t, 0, 0.7, SRC.arena.markets));
  const grpOf = (i: number) => GROUPS.findIndex(([a, z]) => i >= a && i < z);
  return <Svg>
    {[680, 730, 780].map((y, L) => <g key={L} opacity={0.9 * rp(t, 0.1 + L * 0.1, 0.4)}>
      <line x1={140} x2={1780} y1={y} y2={y} stroke={W(0.12)} strokeWidth={1} />
      {Array.from({ length: 26 }, (_, k) => { const ph = ((t * (0.18 + L * 0.05)) + k / 26) % 1; return <rect key={k} x={140 + ph * 1640} y={y - 6 - ((k * 7 + L * 3) % 5) * 2} width={4} height={16 + ((k * 7 + L * 3) % 5) * 6} fill={k % 7 === 0 ? POS : "#fff"} opacity={0.7 * Math.sin(ph * Math.PI)} />; })}
    </g>)}
    <Big x={960} y={235} s={`${n}`} size={150} c="#fff" />
    <Pop x={960} y={305} t={t} at={bMk - 0.1}><Pill x={960} y={305} s="futures markets" size={36} /></Pop>
    <line x1={TX(0)} x2={lerp(TX(0), TX(9), rp(t, 0, 0.9, EIO))} y1={430} y2={430} stroke={W(0.2)} strokeWidth={1.4} strokeDasharray="3 7" />
    {[0, 1, 2].map((k) => { const ph = ((t * 0.5) + k / 3) % 1; return <circle key={k} cx={lerp(TX(0), TX(9), ph)} cy={430} r={5} fill={POS} opacity={Math.sin(ph * Math.PI)} />; })}
    {TK.map((s, i) => { const at = 0.05 + i * 0.07; const g = back(t, at, 0.35); if (g <= 0) return null; const gi = grpOf(i); const lit = rp(t, gAt[gi], 0.3);
      return <g key={s} transform={`translate(${TX(i)},${430 + drift(t, i, 4)}) scale(${g})`}>
        <circle r={60} fill="rgba(4,9,13,0.6)" stroke={lit > 0 ? "#fff" : W(0.45)} strokeWidth={lit > 0 ? 2.6 : 1.6} />
        <circle r={60} fill="#fff" opacity={0.08 * lit} />
        <circle r={44} fill="none" stroke={W(0.3)} strokeWidth={1} strokeDasharray="2 6" transform={`rotate(${t * (14 + i * 3)})`} />
        <text y={12} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={34} fontWeight={400}>{s}</text></g>; })}
    {TK.map((_, i) => <Rings key={i} x={TX(i)} y={430} t={t} at={0.05 + i * 0.07} c="#fff" R={90} n={1} />)}
    {GROUPS.map(([a, z, lab], gi) => { const g = rp(t, gAt[gi], 0.4, EZ); if (g <= 0) return null; const x1 = TX(a) - 62, x2 = TX(z - 1) + 62;
      return <g key={lab}><path d={`M${x1},522 V536 H${lerp(x1, x2, g)}${g > 0.98 ? ` V522` : ""}`} fill="none" stroke="#fff" strokeWidth={2} />
        <Lb x={(x1 + x2) / 2} y={590} s={lab} size={32} c="#fff" o={g} />
        <Rings x={(x1 + x2) / 2} y={430} t={t} at={gAt[gi]} c="#fff" R={(x2 - x1) / 2 + 40} n={1} /></g>; })}
    {t >= bF2 && t < bIdx + 0.3 && <Pulse x={960} y={430} t={t} at={bF2} c="#fff" R={300} n={2} />}
  </Svg>;
};

/** Decorative minute-bar lattice (uniform glyphs, not data). */
const MinBars: React.FC<{ t: number; fill: number; x0: number; y0: number; o?: number; flash?: number }> = ({ t, fill, x0, y0, o = 1, flash = 0 }) => <g opacity={o}>
  {Array.from({ length: 5 * 44 }, (_, i) => { const c = i % 44, r = Math.floor(i / 44); const on = c / 43 <= fill * 1.02; const x = x0 + c * 16, y = y0 + r * 30; const hh = 8 + ((c * 13 + r * 7) % 4) * 3;
    return <rect key={i} x={x} y={y - hh / 2} width={6} height={hh} fill={on ? ((c + r) % 9 === 0 ? POS : "#fff") : "none"} fillOpacity={on ? Math.min(1, 0.45 + 0.25 * Math.sin(t * 3 + c * 0.4 + r) + 0.4 * flash) : 0} stroke={on ? "none" : W(0.25)} strokeWidth={1} />; })}
</g>;

// ── min → cost · the ticker row slides up into a header · "every minute" (a 60-tick clock with a racing hand) · yrs: 2020 … 2026 light one by one on the spoken years
// · bars ROLL 1.4 s "6,613,323" → IMPACT_SOFT (slam + halo; the minute-bar lattice flashes) · "bars".   b = [minute, trading, yrs, twenty-six, bars, bars(word)]
export const ArMin: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bMin, bTrad, bYrs, b26, bBars, bBarsW] = b; const up = rp(t, 0, 0.6, EIO); const land = bBars + 1.4; const v = count(t, bBars, 1.4, SRC.arena.bars);
  const yx = (k: number) => 840 + k * 140; const sweep = rp(t, bYrs, b26 - bYrs + 0.1, EIO); const flash = t >= land ? 1 - rp(t, land, 0.5) : 0;
  const hand = ((t - bMin) / 1.2) % 1;
  return <Svg>
    {TK.map((s, i) => <g key={s} transform={`translate(${TX(i)},${lerp(430, 110, up)})`} opacity={lerp(1, 0.6, up)}>
      <circle r={lerp(60, 34, up)} fill="rgba(4,9,13,0.6)" stroke={W(0.6)} strokeWidth={1.6} /><text y={lerp(12, 10, up)} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={lerp(34, 28, up)}>{s}</text></g>)}
    {/* every minute */}
    <g opacity={rp(t, bMin - 0.15, 0.3)}>
      <ClockRing t={t} x={420} y={500} r={150} h={0} m={t >= bMin ? hand * 60 : 0} c="#fff" e={rp(t, bMin - 0.15, 0.5)} />
      {t >= bMin && <path d={arc(420, 500, 128, 0, Math.max(0.001, hand))} fill="none" stroke={POS} strokeOpacity={0.35} strokeWidth={10} />}
      <Lb x={420} y={720} s="1 min" size={44} c="#fff" />
    </g>
    <Pop x={420} y={800} t={t} at={bTrad - 0.1}><Pill x={420} y={800 + drift(t, 1, 3)} s="every minute" size={36} /></Pop>
    {t >= bMin && <Pulse x={420} y={500} t={t} at={bMin} c="#fff" R={240} n={2} />}
    {/* 2020 → 2026 */}
    <line x1={yx(0) - 70} x2={lerp(yx(0) - 70, yx(6) + 70, rp(t, bYrs - 0.3, 0.6))} y1={780} y2={780} stroke={W(0.5)} strokeWidth={2} />
    {SRC.orb.years.map((y, k) => { const lit = c01((sweep * 7 - k) * 2); return <g key={y} opacity={rp(t, bYrs - 0.3 + k * 0.04, 0.3)}>
      <line x1={yx(k)} x2={yx(k)} y1={768} y2={792} stroke={lit > 0 ? "#fff" : W(0.4)} strokeWidth={2} />
      <Lb x={yx(k)} y={830} s={`${y}`} size={32} c={lit > 0.5 ? "#fff" : W(0.45)} />
      {lit > 0 && lit < 1 && <circle cx={yx(k)} cy={780} r={10 + 20 * lit} fill="none" stroke="#fff" strokeOpacity={1 - lit} strokeWidth={2} />}</g>; })}
    {t >= bYrs && <Rings x={yx(0)} y={780} t={t} at={bYrs} c="#fff" R={100} n={2} />}
    {t >= b26 && <Rings x={yx(6)} y={780} t={t} at={b26} c="#fff" R={100} n={2} />}
    {/* 6.6 million bars */}
    <MinBars t={t} fill={t < bBars ? 0.15 * sweep : lerp(0.15, 1, rp(t, bBars, 1.4, EIO))} x0={900} y0={250} o={rp(t, bMin, 0.5)} flash={flash} />
    <g transform={sc(1250, 520, slamK(t, land, 0.1))} opacity={rp(t, bBars - 0.1, 0.2)}><Big x={1250} y={560} s={fmtN(Math.round(v))} size={124} c="#fff" /></g>
    {t >= land && <><Halo x={1250} y={520} t={t} at={land} c="#fff" r0={330} R={120} /><Rays x={1250} y={520} t={t} at={land} c="#fff" n={20} r0={320} r1={110} /></>}
    <Pop x={1250} y={650} t={t} at={bBarsW - 0.05}><Pill x={1250} y={650} s="bars" size={40} /></Pop>
  </Svg>;
};

/** A vertical price axis with a "clicked" level and a "got" level one tick away (gap shaded coral). */
const TickGap: React.FC<{ t: number; x: number; at: number; lc?: number; lg?: number; lab: string; o?: number; hl?: number }> = ({ t, x, at, lc, lg, lab, o = 1, hl }) => {
  const e = rp(t, at - 0.3, 0.4); const d = rp(t, at, 0.35, EIO); const yc = 420, yg = yc + 60 * d; const pul = hl !== undefined && t >= hl ? 0.2 * (1 - rp(t, hl, 0.8)) : 0;
  return <g opacity={o * e}>
    <line x1={x} x2={x} y1={240} y2={620} stroke={W(0.5)} strokeWidth={2} />
    {Array.from({ length: 7 }, (_, i) => <line key={i} x1={x - 14} x2={x + 14} y1={240 + i * 60} y2={240 + i * 60} stroke={W(0.4)} strokeWidth={1.4} />)}
    {d > 0 && <rect x={x - 70} y={yc} width={140} height={yg - yc} fill={NEG} fillOpacity={0.22 + pul} stroke={NEG} strokeWidth={1.6} />}
    <circle cx={x} cy={yc} r={11} fill="#fff" />
    {d > 0 && <circle cx={x} cy={yg} r={11} fill={NEG} />}
    {lc !== undefined && <Lb x={x - 90} y={yc + 10} s="clicked" size={30} a="end" c="#fff" o={rp(t, lc, 0.3)} />}
    {lg !== undefined && <Lb x={x - 90} y={yg + 14} s="got" size={30} a="end" c={NEG} o={rp(t, lg, 0.3)} />}
    <Pop x={x} y={700} t={t} at={at + 0.1}><Pill x={x} y={700} s={lab} size={36} /></Pop>
  </g>;
};

// ── cost → rule · the bar count docks top-right · cost COIN: a "$5" coin flips in (coral rim), "commission" · slip PLUCK_DOWN: one tick in (clicked → got, coral gap)
// · slip2: one tick out · sdef "clicked" / sdef2 "got" + "clicked − got" · tip: a tip jar fills with coins, "tip jar" → "mandatory" (lock).
// b = [five, commission, slip, tick, in, slip2, out, sdef, clicked, sdef2, got, tip, jar, tip2, mandatory]
export const ArCost: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [b5, bCom, bSlip, bTick, bIn, bSlip2, bOut, bSdef, bClk, bSdef2, bGot, bTip, bJar, bTip2, bMand] = b; const dk = rp(t, 0.6, 0.6, EIO);
  const coin = back(t, 0, 0.4); const flip = Math.abs(Math.cos(t * 2.2));
  return <Svg>
    <Big x={lerp(1250, 1640, dk)} y={lerp(560, 118, dk)} s={fmtN(SRC.arena.bars)} size={lerp(124, 52, dk)} c="#fff" />
    <Lb x={1640} y={160} s="bars" size={28} c={W(0.7)} o={dk} />
    {/* $5 commission */}
    {coin > 0 && <g transform={sc(330, 440, coin)}>
      <circle cx={330} cy={440} r={120} fill="rgba(4,9,13,0.6)" stroke={NEG} strokeWidth={2.8} />
      <ellipse cx={330} cy={440} rx={120 * flip} ry={120} fill="none" stroke={W(0.3)} strokeWidth={1.4} />
      <TickRing x={330} y={440} r={136} t={t} n={60} major={5} c={NEG} spin={10} o={0.5} />
      <Big x={330} y={478} s={`$${SRC.arena.commission}`} size={110} c="#fff" /></g>}
    {t >= 0 && <Rings x={330} y={440} t={t} at={0} c={NEG} R={220} n={2} />}
    {t >= b5 && t < bSlip && <Pulse x={330} y={440} t={t} at={b5} c={NEG} R={220} n={2} />}
    <Pop x={330} y={640} t={t} at={bCom - 0.1}><Pill x={330} y={640 + drift(t, 0, 3)} s="commission" size={38} /></Pop>
    <Pop x={330} y={720} t={t} at={0.5}><Lb x={330} y={730} s="every trade" size={30} c={W(0.7)} /></Pop>
    {/* one tick in, one tick out */}
    <TickGap t={t} x={840} at={bSlip} lc={bClk} lg={bGot} lab={`${SRC.arena.slipIn} tick in`} hl={bSdef2} />
    <TickGap t={t} x={1200} at={bSlip2} lab={`${SRC.arena.slipOut} tick out`} hl={bSdef2} />
    {t >= bTick && t < bSlip2 && <Pulse x={840} y={450} t={t} at={bTick} c="#fff" R={160} n={2} />}
    {t >= bIn && <Rings x={840} y={480} t={t} at={bIn} c={NEG} R={160} n={2} />}
    {t >= bOut && <Rings x={1200} y={480} t={t} at={bOut} c={NEG} R={160} n={2} />}
    <Link x1={450} y1={440} x2={770} y2={450} t={t} at={bSlip} d={0.35} c={W(0.6)} />
    <Link x1={910} y1={450} x2={1130} y2={450} t={t} at={bSlip2} d={0.35} c={W(0.6)} />
    <Pop x={1020} y={810} t={t} at={bSdef2 - 0.05}><Pill x={1020} y={810 + drift(t, 2, 3)} s="clicked − got" size={40} /></Pop>
    {t >= bSdef && t < bSdef2 && <Pulse x={840} y={420} t={t} at={bSdef} c="#fff" R={200} n={2} />}
    {/* the tip jar */}
    <Pop x={1600} y={470} t={t} at={bTip - 0.1}><g>
      <path d="M1520,360 H1680 M1530,360 V380 Q1500,400 1500,440 V560 Q1500,590 1530,590 H1670 Q1700,590 1700,560 V440 Q1700,400 1670,380 V360" fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={2.6} />
      {Array.from({ length: 8 }, (_, k) => { const ph = ((t - bTip) * 0.9 + k / 8) % 1; const settled = k < Math.min(8, Math.floor((t - bTip) * 2.5)); const y = settled ? 575 - Math.floor(k / 3) * 14 : lerp(260, 575, ph);
        return <ellipse key={k} cx={1560 + (k % 3) * 40} cy={y} rx={18} ry={6} fill="none" stroke={k % 2 ? NEG : "#fff"} strokeWidth={2} opacity={settled ? 0.9 : Math.sin(ph * Math.PI)} />; })}
    </g></Pop>
    <Pop x={1600} y={680} t={t} at={bJar - 0.1}><Pill x={1600} y={680} s="tip jar" size={38} /></Pop>
    <Pop x={1600} y={770} t={t} at={bMand - 0.1}><g><Pill x={1630} y={770} s="mandatory" size={38} />
      <rect x={1460} y={756} width={34} height={28} rx={5} fill="none" stroke="#fff" strokeWidth={2.4} /><path d="M1467,756 V746 A10,10 0 0 1 1487,746 V756" fill="none" stroke="#fff" strokeWidth={2.4} /></g></Pop>
    {t >= bTip2 && <Pulse x={1600} y={470} t={t} at={bTip2} c="#fff" R={220} n={2} />}
  </Svg>;
};

const SX = 260, SY = 520, SW = 1400; const SXk = (k: number) => SX + (k / 7) * SW;
// ── rule → eng · "the rule" (lock) · pick: SplitYears, the white half lights "chosen here" · frz SLAM: FROZEN lock · judge SWELL_AIR: the GOLD half lights "judged here"
// · never: GOLD "never seen" · oos: "out-of-sample" pill linked to the GOLD half · exam: a book (study, mint) vs an answer sheet (memorize, struck white on "answers").
// b = [rule, matters, most, pick, chosen, twenty-three, frz, frozen, judge, judged, twenty-six, never, seen, oos, out-of-sample, exam, studying, exam(word), exam2, memorizing, answers]
export const ArRule: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bRule, bMat, bMost, bPick, bCho, b23, bFrz, bFrozen, bJudge, bJudged, b26, bNever, bSeen, bOos, bOosW, bExam, bStudy, bExamW, bExam2, bMem, bAns, b20, b24] = b;
  const gx = SXk(5.5);
  return <Svg>
    <TickRing x={960} y={520} r={470} t={t} n={120} major={10} c={W(0.1)} spin={2} e={rp(t, 0, 1)} />
    <Pop x={960} y={190} t={t} at={bRule - 0.1}><g><Pill x={990} y={190} s="the rule" size={42} />
      <rect x={808} y={174} width={36} height={30} rx={5} fill="none" stroke="#fff" strokeWidth={2.4} /><path d="M815,174 V163 A11,11 0 0 1 837,163 V174" fill="none" stroke="#fff" strokeWidth={2.4} /></g></Pop>
    {t >= bMat && t < bPick && <Rings x={960} y={190} t={t} at={bMat} c="#fff" R={200} n={2} />}
    {t >= bMost && t < bPick + 0.5 && <Pulse x={960} y={190} t={t} at={bMost} c={C.peach} R={240} n={2} />}
    <SplitYears t={t} x={SX} y={SY} w={SW} at={0.3} l={bPick} r={bJudge} frz={bFrz} labL="chosen here" labR="judged here" />
    {t >= bCho && <Pulse x={(SXk(0) + SXk(4)) / 2} y={SY} t={t} at={bCho} c="#fff" R={260} n={2} />}
    {t >= b23 && <Rings x={SXk(3.5)} y={SY + 86} t={t} at={b23} c="#fff" R={120} n={2} />}
    {t >= b20 && <Rings x={SXk(0.5)} y={SY + 86} t={t} at={b20} c="#fff" R={120} n={2} />}
    {t >= b24 && <Rings x={SXk(4.5)} y={SY + 86} t={t} at={b24} c={GOLD} R={120} n={2} />}
    {t >= bFrz && <><Rings x={SXk(4)} y={SY - 100} t={t} at={bFrz} c="#fff" R={260} n={3} /><Rays x={SXk(4)} y={SY - 100} t={t} at={bFrz} c="#fff" n={16} r0={60} r1={120} /></>}
    {t >= bFrozen && <Pulse x={SXk(4)} y={SY - 100} t={t} at={bFrozen} c="#fff" R={160} n={2} />}
    {t >= bJudge && <><Rings x={gx} y={SY} t={t} at={bJudge} c={GOLD} R={420} n={3} /><Halo x={gx} y={SY} t={t} at={bJudge + 0.2} c={GOLD} r0={200} R={160} /></>}
    {t >= bJudged && t < bNever && <Pulse x={gx} y={SY} t={t} at={bJudged} c={GOLD} R={260} n={2} />}
    {t >= b26 && <Rings x={SXk(6.5)} y={SY + 86} t={t} at={b26} c={GOLD} R={120} n={2} />}
    <Pop x={gx} y={330} t={t} at={bNever - 0.05}><Pill x={gx} y={330 + drift(t, 1, 3)} s="never seen" size={38} bg={GOLD} /></Pop>
    {t >= bSeen && <Pulse x={gx} y={SY} t={t} at={bSeen} c={GOLD} R={320} n={2} />}
    <Pop x={gx + 60} y={250} t={t} at={bOosW - 0.4}><Pill x={gx + 60} y={250} s="out-of-sample" size={36} /></Pop>
    {t >= bOos && t < bOosW && <Pulse x={gx} y={SY} t={t} at={bOos} c="#fff" R={200} n={2} />}
    {/* studying vs memorizing */}
    <Pop x={760} y={770} t={t} at={bExam - 0.05}><g transform="translate(760,770)">
      <path d="M-90,-40 Q-45,-56 0,-40 Q45,-56 90,-40 V44 Q45,30 0,44 Q-45,30 -90,44 Z" fill="rgba(4,9,13,0.6)" stroke={t >= bStudy ? POS : "#fff"} strokeWidth={2.4} />
      <line x1={0} x2={0} y1={-40} y2={44} stroke={W(0.6)} strokeWidth={1.6} />
      {t >= bStudy && <g transform={`translate(80,-52) scale(${back(t, bStudy, 0.35)})`}><circle r={22} fill={POS} /><path d="M-9,1 L-2,8 L10,-6" fill="none" stroke="#0A0A0A" strokeWidth={4} strokeLinecap="round" /></g>}
      <Lb x={0} y={100} s="study" size={32} c={t >= bStudy ? POS : "#fff"} /></g></Pop>
    <Pop x={1160} y={770} t={t} at={bExam2 - 0.05}><g transform="translate(1160,770)">
      <rect x={-56} y={-56} width={112} height={104} rx={8} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.4} opacity={t >= bAns ? 0.6 : 1} />
      {["A", "C", "B"].map((s, i) => <g key={s} opacity={rp(t, bMem + i * 0.12, 0.2)}><Lb x={-30} y={-22 + i * 30} s={`${i + 1}.`} size={22} c={W(0.6)} /><Lb x={16} y={-22 + i * 30} s={s} size={24} c="#fff" /></g>)}
      <Strike x={0} y={0} w={170} t={t} at={bAns} c="#fff" />
      <Lb x={0} y={100} s="memorize" size={32} c={t >= bAns ? W(0.55) : "#fff"} /></g></Pop>
    <Lb x={960} y={790} s="vs" size={32} c={W(0.6)} o={rp(t, bExam2, 0.3)} />
    {t >= bExamW && <Pulse x={760} y={770} t={t} at={bExamW} c={POS} R={160} n={2} />}
  </Svg>;
};

/** 1,200 dots (exact: 1 dot = 1 backtest), lit as the counter climbs. */
const DOTS = Array.from({ length: SRC.arena.backtests }, (_, i) => i);
// ── eng → walk · ROLL 1.2 s "1,200" backtests → DING_SOFT (halo); the 1,200-dot field lights in step · eng2: a 60-tick ring sweeps to 14 s, "14 seconds"
// · slow: the field steps back, a coffee cup steams, a slow progress bar crawls · "coffee machine".   b = [backtests, eng2, fourteen, seconds, slow, slowest, research, slow2, coffee, machine]
export const ArEng: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bBt, bEng2, b14, bSec, bSlow, bSlowest, bRes, bSlow2, bCof, bMach] = b; const land = 1.2; const v = Math.round(count(t, 0, land, SRC.arena.backtests));
  const sw = rp(t, bEng2, 0.9, EIO) * (SRC.arena.seconds / 60); const fd = rp(t, bSlow - 0.1, 0.5, EIO); const CX = 620, CY = 470;
  return <Svg>
    <TickRing x={CX} y={CY} r={250} t={t} n={60} major={5} c={W(0.35)} spin={0} e={rp(t, 0, 0.6)} />
    {sw > 0 && <><path d={arc(CX, CY, 236, 0, sw)} fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" /><path d={arc(CX, CY, 236, 0, sw)} fill="none" stroke={POS} strokeOpacity={0.15} strokeWidth={22} /></>}
    {sw > 0 && (() => { const a = -Math.PI / 2 + sw * Math.PI * 2; return <circle cx={CX + Math.cos(a) * 236} cy={CY + Math.sin(a) * 236} r={9} fill={POS} />; })()}
    <g transform={sc(CX, CY, slamK(t, land, 0.1))}><Big x={CX} y={CY + 50} s={fmtN(v)} size={150} c={t >= land ? POS : "#fff"} /></g>
    {t >= land && <><Halo x={CX} y={CY} t={t} at={land} c={POS} r0={270} R={140} /><Rays x={CX} y={CY} t={t} at={land} c={POS} n={20} r0={270} r1={110} /></>}
    <Lb x={CX} y={CY + 115} s="backtests" size={38} c="#fff" o={rp(t, bBt - 0.05, 0.3)} />
    <Pop x={CX} y={800} t={t} at={b14 - 0.05}><Pill x={CX} y={800 + drift(t, 1, 3)} s={`${SRC.arena.seconds} seconds`} size={42} bg={POS} /></Pop>
    {t >= bSec && <Pulse x={CX} y={CY} t={t} at={bSec} c={POS} R={300} n={2} />}
    {/* the field */}
    <g opacity={1 - 0.8 * fd}>
      {DOTS.map((i) => { const x = 1100 + (i % 40) * 14, y = 260 + Math.floor(i / 40) * 14; const lit = i < v; return <rect key={i} x={x} y={y} width={8} height={8} fill={lit ? (i % 37 === 0 ? POS : "#fff") : W(0.12)} opacity={lit ? 0.55 + 0.3 * Math.sin(t * 3 + i * 0.13) : 1} />; })}
    </g>
    <Link x1={CX + 260} y1={CY} x2={1090} y2={470} t={t} at={0.2} d={0.4} c={W(0.6)} />
    {/* coffee */}
    {fd > 0 && <Pop x={1380} y={470} t={t} at={bSlow - 0.05}><g transform="translate(1380,480)">
      <path d="M-90,-70 H90 V40 Q90,100 30,100 H-30 Q-90,100 -90,40 Z" fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={2.8} />
      <path d="M90,-40 Q140,-40 140,10 Q140,50 90,50" fill="none" stroke="#fff" strokeWidth={2.8} />
      {[-40, 0, 40].map((x, k) => <path key={k} d={`M${x},-90 q${12 * Math.sin(t * 3 + k)},-25 0,-50 q${-12 * Math.sin(t * 3 + k)},-25 0,-50`} fill="none" stroke={W(0.55)} strokeWidth={2.2} strokeLinecap="round" transform={`translate(0,${-((t * 20 + k * 12) % 20)})`} />)}
    </g></Pop>}
    {fd > 0 && <g opacity={rp(t, bSlowest - 0.1, 0.3)}>
      <rect x={1180} y={690} width={400} height={18} rx={9} fill="none" stroke={W(0.5)} strokeWidth={1.6} />
      <rect x={1180} y={690} width={400 * 0.08 * rp(t, bSlowest, 6, (u) => u)} height={18} rx={9} fill="#fff" opacity={0.7} />
      <Lb x={1380} y={750} s="slowest part" size={30} c={W(0.75)} /></g>}
    {t >= bRes && t < bSlow2 + 0.3 && <Pulse x={1380} y={470} t={t} at={bRes} c="#fff" R={200} n={2} />}
    <Pop x={1380} y={830} t={t} at={bCof - 0.1}><Pill x={1380} y={830 + drift(t, 2, 3)} s="coffee machine" size={38} /></Pop>
    {t >= bMach && <Rings x={1380} y={470} t={t} at={bMach} c="#fff" R={240} n={2} />}
  </Svg>;
};

// ── walk → end · nine neutral rings walk in from the right (Arena9, no colours yet) around a "9" · guess HEARTBEAT: the "9" turns into "?" with heartbeat rings,
// "how many walk out?".   b = [strategies, walk, in, guess, how, many, out]
export const ArWalk: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bStr, bWalk, bIn, bGuess, bHow, bMany, bOut] = b; const sl = rp(t, 0, 1.4, EZ); const q = rp(t, bGuess - 0.1, 0.4, EIO);
  return <Svg>
    <g transform={`translate(${lerp(900, 0, sl)},0)`}><Arena9 t={t} names={NAMES} cool on={NAMES.map((_, i) => 0.05 + i * 0.09)} /></g>
    {t >= bWalk && <Pulse x={960} y={470} t={t} at={bWalk} c="#fff" R={380} n={2} />}
    {t >= bIn && <Rings x={960} y={470} t={t} at={bIn} c="#fff" R={360} n={2} />}
    <g opacity={rp(t, bStr - 0.1, 0.3) * (1 - q)}><Big x={960} y={530} s={`${SRC.arena.strategies}`} size={180} c="#fff" /></g>
    {[bGuess, bGuess + 0.8, bGuess + 1.6, bGuess + 2.4].map((s, i) => t >= s ? <Rings key={i} x={960} y={430} t={t} at={s} c={C.peach} R={300} n={2} /> : null)}
    {t >= bGuess - 0.1 && <QMark t={t} x={960} y={430} size={250} at={bGuess - 0.1} fs={false} />}
    <Pop x={960} y={650} t={t} at={bHow - 0.1}><Pill x={960} y={650 + drift(t, 1, 3)} s="how many walk out?" size={38} /></Pop>
    {t >= bMany && <Pulse x={960} y={430} t={t} at={bMany} c={C.peach} R={260} n={2} />}
    {t >= bOut && <Pulse x={960} y={650} t={t} at={bOut} c="#fff" R={200} n={2} />}
  </Svg>;
};
