// TRUMP v1 · 09_trade — Q5 "Can you trade it?". The rule (post → first minute → jump in → hold 15 min), the cost (1 Nasdaq contract, $45 round trip),
// the losses TO SCALE on one axis (−$49,305 tariff/China/Fed, −$571,030 all 7,926 trades, +$15,840 faded), luck 10 %, and the villain: the algorithms
// read, trade and leave inside the first minute — you are the exit.
// Printed numbers only from SRC.trade / narration. Per-trade P&L unknown → Slots stay neutral; "random" bar carries only the sourced 2:1 ratio.
import React from "react";
import { Svg, Lb, Big, Pill, Glow, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, C, display, Link, Pulse, Strike, TickRing, count, arc, money, MinuteRing, Slots, Fly } from "../motifs";
import { Ladder, QMark } from "../story";
import { Pop, back, Halo, drift } from "../../knew/figs/01";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { SRC } from "../data";

const TR = SRC.trade;
/** loss axis shared by Loss09 / All09 / Fade09: zero at ZX, −$571,030 = 1400 px (TO SCALE). */
const ZX = 1720, AX_W = 1400; const axPx = (v: number) => (Math.abs(v) / Math.abs(TR.all)) * AX_W;

/** thin-line arrow centred at (x,y), pointing at angle `a` (deg, 0 = up). */
const Arrow: React.FC<{ x: number; y: number; a?: number; len?: number; c?: string; sw?: number; o?: number; dash?: boolean }> = ({ x, y, a = 0, len = 150, c = POS, sw = 4, o = 1, dash }) =>
  <g opacity={o} transform={`translate(${x},${y}) rotate(${a})`}>
    <line x1={0} y1={len / 2} x2={0} y2={-len / 2 + 6} stroke={c} strokeWidth={sw} strokeLinecap="round" strokeDasharray={dash ? "8 9" : undefined} />
    <line x1={0} y1={len / 2} x2={0} y2={-len / 2 + 6} stroke={c} strokeOpacity={0.16} strokeWidth={sw * 4} strokeLinecap="round" />
    <path d={`M${-26},${-len / 2 + 30} L0,${-len / 2} L26,${-len / 2 + 30}`} fill="none" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
  </g>;

/** a gold coin (one contract). */
const Coin: React.FC<{ x: number; y: number; t: number; r?: number; o?: number }> = ({ x, y, t, r = 85, o = 1 }) => <g opacity={o}>
  <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.6)" stroke={GOLD} strokeWidth={3} />
  <circle cx={x} cy={y} r={r + 10} fill="none" stroke={GOLD} strokeOpacity={0.15} strokeWidth={10} />
  <circle cx={x} cy={y} r={r * 0.78} fill="none" stroke={GOLD} strokeOpacity={0.55} strokeWidth={1.5} strokeDasharray="3 7" transform={`rotate(${t * 30},${x},${y})`} />
  <text x={x} y={y + r * 0.36} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={r * 1.05} fontWeight={300}>$</text>
</g>;

/** the loss axis (TO SCALE). show = which bars: all (−571,030), t3 (−49,305), fade (+15,840). e* = grow 0..1. */
const LossAxis: React.FC<{ t: number; y: number; eAx: number; eAll?: number; eT3?: number; eFade?: number; o?: number; oAll?: number; oT3?: number }> = ({ t, y, eAx, eAll = 0, eT3 = 0, eFade = 0, o = 1, oAll = 1, oT3 = 1 }) => {
  const h = 34; const wA = axPx(TR.all) * eAll, wT = axPx(TR.topics) * eT3, wF = axPx(TR.fade) * eFade;
  return <g opacity={o * c01(eAx * 2)}>
    <line x1={lerp(ZX, ZX - AX_W - 40, eAx)} x2={ZX + 60} y1={y} y2={y} stroke={W(0.35)} strokeWidth={1.4} strokeDasharray="4 7" />
    <line x1={ZX} x2={ZX} y1={y - 40} y2={y + 40} stroke={W(0.8)} strokeWidth={2} />
    <text x={ZX} y={y + 78} textAnchor="middle" fill={W(0.7)} fontFamily={display} fontSize={30}>$0</text>
    {wA > 0.5 && <g opacity={oAll}><rect x={ZX - wA} y={y - h / 2} width={wA} height={h} fill={NEG} fillOpacity={0.2} stroke={NEG} strokeWidth={2} />
      <rect x={ZX - wA - 6} y={y - h / 2 - 6} width={wA + 12} height={h + 12} fill="none" stroke={NEG} strokeOpacity={0.08 + 0.05 * Math.sin(t * 3)} strokeWidth={8} /></g>}
    {wT > 0.5 && <rect x={ZX - wT} y={y - h / 2} width={wT} height={h} fill={NEG} fillOpacity={0.45 * oT3} stroke={NEG} strokeOpacity={oT3} strokeWidth={2.4} />}
    {wF > 0.5 && <rect x={ZX} y={y - h / 2} width={wF} height={h} fill={POS} fillOpacity={0.6} stroke={POS} strokeWidth={2.4} />}
  </g>;
};

// ── s5 · BIG REVEAL: ladder rung 5 lights (coral ring bursts).  b = [trade]
export const Q09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <Ladder t={t} step={5}>
  <Rings x={560} y={500} t={t} at={0.05} c={NEG} R={480} n={4} />
  <Rays x={560} y={500} t={t} at={0.05} c={NEG} n={22} r0={300} r1={130} />
  <Pulse x={560} y={500} t={t} at={b[0]} c={NEG} R={330} n={2} />
</Ladder>;

// ── rule → pred · the 4-step rule as a chain (post → first minute → jump in → hold 15), then the chain lifts away (hand-off) and the cost lands:
// coin (coin_single on `cost`), "1 Nasdaq contract", "$45" on "forty-five", "per round trip"; pred: an empty dashed result slot with "?".
// b = [post, lands, first, minute, jump, same, hold, fifteen, cost, nasdaq, fortyfive, round, pred]
export const Rule09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bPost, bLand, bFirst, bMin, bJump, bSame, bHold, bFif, bCost, bNas, b45, bRound, bPred] = b;
  const Y = 430, XS = [300, 740, 1180, 1620]; const m = rp(t, bCost - 0.2, 0.7, EIO);
  const tr = `translate(960,${lerp(Y, 200, m)}) scale(${lerp(1, 0.62, m)}) translate(-960,${-Y})`;
  const fall = c01((t - bPost + 0.15) / (bLand - bPost + 0.15)); const dotY = lerp(Y - 330, Y, fall * fall); const sl = slam(t, bLand);
  const run = t < bFirst ? 0 : ((t - bFirst) * 0.16) % 1;
  const jx = lerp(-320, 0, rp(t, bJump - 0.1, 0.35, EZ)); const sw = rp(t, bHold, 1.2, EIO);
  const lab = (i: number, s: string, at: number) => <g opacity={rp(t, at - 0.1, 0.3)}><Lb x={XS[i]} y={Y + 180} s={s} size={46} c={i === 1 ? GOLD : "#fff"} /></g>;
  return <Svg>
    <g transform={tr} opacity={lerp(1, 0.55, m)}>
      {/* the 4 steps waiting (dashed) + step numbers */}
      {XS.map((x, i) => <g key={i} opacity={rp(t, 0.1 + i * 0.12, 0.35)}>
        <text x={x} y={Y - 140} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={40} fontWeight={300}>{i + 1}</text>
        {i >= 2 && <circle cx={x} cy={Y} r={95} fill="none" stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="3 8" transform={`rotate(${t * 12 * (i % 2 ? 1 : -1)},${x},${Y})`} opacity={1 - rp(t, (i === 2 ? bJump : bHold) - 0.2, 0.4)} />}
      </g>)}
      {/* 1 · post */}
      <circle cx={XS[0]} cy={Y} r={95} fill="rgba(4,9,13,0.5)" stroke={W(0.6)} strokeWidth={2} opacity={rp(t, 0, 0.4)} />
      <TickRing x={XS[0]} y={Y} r={112} t={t} n={48} major={4} o={0.4} e={rp(t, 0, 0.8)} />
      {t >= bPost - 0.15 && <circle cx={XS[0]} cy={dotY} r={22 * (sl > 0 ? Math.min(1.4, sl) : 1)} fill="#fff" />}
      {t >= bLand && <Rings x={XS[0]} y={Y} t={t} at={bLand} c="#fff" R={200} n={3} />}
      {lab(0, "post", bPost)}
      {/* 2 · first minute (the villain's ring) */}
      <circle cx={XS[1]} cy={Y} r={95} fill="none" stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="3 8" opacity={1 - rp(t, bFirst - 0.2, 0.4)} />
      <MinuteRing t={t} x={XS[1]} y={Y} r={95} run={run} you={false} e={rp(t, bFirst - 0.2, 0.5)} />
      {t >= bFirst && <Pulse x={XS[1]} y={Y} t={t} at={bFirst} c={GOLD} R={190} n={2} />}
      {lab(1, "first minute", bMin - 0.4)}
      {/* 3 · jump in, same direction */}
      <g opacity={rp(t, bJump - 0.1, 0.2)} transform={`translate(${jx},0)`}><Arrow x={XS[2]} y={Y + 10} a={40} len={170} c={POS} sw={5} /></g>
      <Arrow x={XS[2] - 60} y={Y - 40} a={40} len={130} c={GOLD} sw={2.4} dash o={0.8 * rp(t, bSame - 0.1, 0.35)} />
      {t >= bJump && <Rings x={XS[2]} y={Y} t={t} at={bJump + 0.2} c={POS} R={170} n={2} />}
      {lab(2, "jump in", bJump)}
      {/* 4 · hold 15 min */}
      <circle cx={XS[3]} cy={Y} r={95} fill="rgba(4,9,13,0.5)" stroke={W(0.35)} strokeWidth={1.4} opacity={rp(t, bHold - 0.3, 0.4)} />
      {sw > 0 && <path d={arc(XS[3], Y, 95, 0, Math.max(0.001, sw * 0.999))} fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" />}
      {sw >= 1 && <circle cx={XS[3] + Math.cos(-Math.PI / 2 + t * 2) * 95} cy={Y + Math.sin(-Math.PI / 2 + t * 2) * 95} r={8} fill="#fff" />}
      <Pop x={XS[3]} y={Y} t={t} at={bFif - 0.05}><Big x={XS[3]} y={Y + 26} s={`${TR.hold}`} size={88} c={POS} /><Lb x={XS[3]} y={Y + 62} s="min" size={30} c={W(0.8)} /></Pop>
      {lab(3, "hold", bHold)}
      <Link x1={XS[0] + 115} y1={Y} x2={XS[1] - 140} y2={Y} t={t} at={bLand + 0.1} d={0.4} c={W(0.7)} />
      <Link x1={XS[1] + 140} y1={Y} x2={XS[2] - 110} y2={Y} t={t} at={bJump - 0.2} d={0.35} c={GOLD} />
      <Link x1={XS[2] + 110} y1={Y} x2={XS[3] - 115} y2={Y} t={t} at={bHold - 0.25} d={0.35} c={POS} />
    </g>
    {/* the cost */}
    {t >= bCost - 0.05 && <>
      <Pop x={560} y={650} t={t} at={bCost} d={0.5}><Coin x={560} y={650 + drift(t, 0, 5)} t={t} /></Pop>
      <Rings x={560} y={650} t={t} at={bCost + 0.05} c={GOLD} R={300} n={3} />
      <Pop x={560} y={815} t={t} at={bNas - 0.05}><Pill x={560} y={815} s="1 Nasdaq contract" size={40} /></Pop>
      <Link x1={665} y1={650} x2={915} y2={640} t={t} at={b45 - 0.4} d={0.35} c={GOLD} />
      <g opacity={rp(t, b45 - 0.05, 0.15)}><Pop x={1130} y={640} t={t} at={b45 - 0.05} d={0.5}><Big x={1130} y={700} s={`$${TR.cost}`} size={180} c={GOLD} /></Pop></g>
      <Halo x={1130} y={640} t={t} at={b45 + 0.2} c={GOLD} r0={180} R={120} />
      <g opacity={rp(t, bRound - 0.1, 0.3)}><Lb x={1130} y={790} s="per round trip" size={40} c={W(0.85)} /></g>
      {/* the guess: an empty result slot */}
      <g opacity={rp(t, bPred - 0.3, 0.4)}>
        <rect x={1510} y={490} width={260} height={290} rx={18} fill="none" stroke={W(0.5)} strokeWidth={2} strokeDasharray="6 8" />
        <Lb x={1640} y={840} s="guess" size={40} c={C.peach} />
      </g>
      {t >= bPred && <QMark t={t} at={bPred} x={1640} y={612} size={190} fs={false} />}
    </>}
  </Svg>;
};

// ── t3 → x2 · tariff / China / Fed pills; riser charges into the hero; CRASH on k49: "−$49,305" slams (shake + coral rings); the loss axis appears TO SCALE;
// "−$102" per trade; x2 (pill_down): "2× worse than random" drops, ratio bars 2:1 (no dollar value on "random").
// b = [tariff, china, fed, k49, thousand, five, k102(hundred), lost, x2, bad, random]
export const Loss09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bTar, bChi, bFed, bK, bTh, bFv, bHu, bLo, bX2, bBad, bRnd] = b;
  const sx = shake(t, bK, 20); const hs = slam(t, bK); const hk = hs > 0 ? lerp(1, 1.18, (hs - 1) / 1.2) : 1;
  const ch = rp(t, bK - 1, 1, EIO) * (t < bK ? 1 : 0); const HX = 1150, HY = 330; const AY = 560;
  const pd = rp(t, bX2, 0.45, EZ);
  return <Svg>
    <g transform={`translate(${sx},0)`}>
      {[["tariff", bTar, 230], ["China", bChi, 320], ["Fed", bFed, 410]].map(([s, at, y]) => <Pop key={s as string} x={300} y={y as number} t={t} at={(at as number) - 0.1}><Pill x={300} y={(y as number) + drift(t, y as number, 3)} s={s as string} size={42} /></Pop>)}
      <g opacity={0.5 * rp(t, 0, 0.5)}><MinuteRing t={t} x={300} y={700} r={90} secs={false} you={false} /></g>
      {/* riser: rings converge on the hero spot */}
      {ch > 0 && [0, 1, 2].map((k) => <circle key={k} cx={HX} cy={HY} r={lerp(520 - k * 90, 150, ch)} fill="none" stroke={NEG} strokeOpacity={0.6 * ch} strokeWidth={2 + 3 * ch} />)}
      {t >= bK && <><Rings x={HX} y={HY} t={t} at={bK} c={NEG} R={620} n={4} /><Rays x={HX} y={HY} t={t} at={bK} c={NEG} n={18} r0={260} r1={160} /></>}
      <g opacity={rp(t, bK - 0.03, 0.12)} transform={`translate(${HX},${HY}) scale(${hk}) translate(${-HX},${-HY})`}>
        <Big x={HX} y={HY + 60} s={money(TR.topics)} size={170} c={NEG} />
      </g>
      <g opacity={rp(t, bK + 0.3, 0.4)}><Lb x={HX} y={HY + 120} s="tariff · China · Fed" size={32} c={W(0.65)} /></g>
      {[230, 320, 410].map((y, i) => <Link key={y} x1={420} y1={y} x2={720} y2={HY + 10} t={t} at={bFv + i * 0.08} d={0.4} c={NEG} bend={0.1 * (i - 1)} />)}
      <LossAxis t={t} y={AY} eAx={rp(t, bTh - 0.3, 0.8, EIO)} eT3={rp(t, bTh, 0.6, EZ)} />
      {t >= bTh + 0.5 && <Pulse x={ZX - axPx(TR.topics)} y={AY} t={t} at={bTh + 0.5} c={NEG} R={120} n={2} />}
      {/* per trade */}
      <Pop x={760} y={720} t={t} at={bHu - 0.05}><Big x={760} y={760} s={money(TR.perTrade)} size={120} c={NEG} /></Pop>
      <g opacity={rp(t, bLo - 0.1, 0.3)}><Lb x={760} y={830} s="per trade" size={40} c={W(0.85)} /></g>
      {/* 2× worse than random (ratio only) */}
      <Pill x={1400} y={lerp(560, 680, pd)} s={`${TR.worse} worse than random`} size={40} o={pd} />
      {t >= bX2 + 0.4 && <Pulse x={1400} y={680} t={t} at={bX2 + 0.4} c="#fff" R={200} n={2} />}
      <g opacity={rp(t, bBad - 0.1, 0.3)}>
        <Lb x={1230} y={770} s="posts" size={32} c={C.peach} a="end" />
        <rect x={1250} y={746} width={lerp(0, 320, rp(t, bBad, 0.5, EZ))} height={30} fill={NEG} fillOpacity={0.35} stroke={NEG} strokeWidth={2} />
      </g>
      <g opacity={rp(t, bRnd - 0.1, 0.3)}>
        <Lb x={1230} y={830} s="random" size={32} c={W(0.75)} a="end" />
        <rect x={1250} y={806} width={lerp(0, 160, rp(t, bRnd, 0.5, EZ))} height={30} fill="none" stroke={W(0.7)} strokeWidth={2} />
      </g>
    </g>
  </Svg>;
};

// ── all → fast · "−$49,305" flies onto the axis; neutral Slots field of trades + "7,926" ROLL (lands, holds); CRASH on k571: "−$571,030" slams
// and its bar grows TO SCALE across the axis; "half a million" / "lost by being fast" + the gold packet speeds up.
// b = [n7926, trades, k571, thousand, half, million, lost, fast]
export const All09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bN, bTr, bK, bTh, bHa, bMi, bLo, bFa] = b;
  const AY = 560, HX = 1250, HY = 330; const sx = shake(t, bK, 22); const hs = slam(t, bK); const hk = hs > 0 ? lerp(1, 1.18, (hs - 1) / 1.2) : 1;
  const n = Math.round(count(t, bN, 1.6, TR.allTrades)); const fast = t < bFa ? 0.12 : 0.12 + 0.6 * rp(t, bFa, 0.6);
  const run = (t * fast + (t > bFa ? (t - bFa) * 0.3 : 0)) % 1;
  return <Svg>
    <g transform={`translate(${sx},0)`}>
      <Slots t={t} n={128} cols={16} x={150} y={120} cell={22} gap={10} e={rp(t, 0.1, bN + 1.6 - 0.1, EIO)} />
      <g opacity={rp(t, bN - 0.1, 0.2)}><Big x={560} y={500} s={n.toLocaleString("en-US")} size={130} a="end" /></g>
      <g opacity={rp(t, bTr - 0.4, 0.3)}><Lb x={585} y={495} s="trades" size={42} c={W(0.85)} a="start" /></g>
      {t >= bN + 1.6 && <Halo x={410} y={455} t={t} at={bN + 1.6} c="#fff" r0={190} R={110} />}
      <g opacity={0.6}><MinuteRing t={t} x={1700} y={170} r={70} run={run} secs={false} you={false} /></g>
      {t >= bFa && <g opacity={1 - rp(t, bFa + 0.6, 0.4)}>{[0, 1, 2, 3].map((k) => { const u = c01((t - bFa - k * 0.06) / 0.35); return <line key={k} x1={lerp(1900, 1500, u)} x2={lerp(1900, 1350, u)} y1={120 + k * 34} y2={120 + k * 34} stroke={GOLD} strokeWidth={3} strokeLinecap="round" opacity={1 - u * 0.5} />; })}</g>}
      {/* the axis (TO SCALE) */}
      <LossAxis t={t} y={AY} eAx={1} eT3={1} eAll={rp(t, bK + 0.1, 0.8, EZ)} oT3={1} />
      <Fly s={money(TR.topics)} x1={1150} y1={390} x2={1640} y2={520} t={t} at={0} d={0.7} s1={170} s2={36} c={NEG} />
      {t >= 0.7 && <Lb x={1640} y={520} s={money(TR.topics)} size={36} c={NEG} />}
      {/* the hero */}
      {ch(t, bK)}
      {t >= bK && <><Rings x={HX} y={HY} t={t} at={bK} c={NEG} R={700} n={4} /><Rays x={HX} y={HY} t={t} at={bK} c={NEG} n={22} r0={300} r1={180} /></>}
      <g opacity={rp(t, bK - 0.03, 0.12)} transform={`translate(${HX},${HY}) scale(${hk}) translate(${-HX},${-HY})`}><Big x={HX} y={HY + 60} s={money(TR.all)} size={160} c={NEG} /></g>
      <g opacity={rp(t, bK + 0.3, 0.4)}><Lb x={HX} y={HY + 118} s="all posts" size={34} c={W(0.65)} /></g>
      {t >= bTh && <Pulse x={ZX - AX_W} y={AY} t={t} at={bTh} c={NEG} R={160} n={2} />}
      {t >= bMi && <Pulse x={ZX - AX_W / 2} y={AY} t={t} at={bMi} c={NEG} R={140} n={2} />}
      <Pop x={1000} y={680} t={t} at={bHa - 0.05}><Pill x={1000} y={680 + drift(t, 1, 3)} s="half a million" size={44} /></Pop>
      <Pop x={1000} y={790} t={t} at={bLo - 0.05}><Pill x={1000} y={790 + drift(t, 2, 3)} s="lost by being fast" size={44} bg={NEG} /></Pop>
    </g>
  </Svg>;
};
/** small helper: nothing before the crash (kept as a function so the hero block reads top-down). */
const ch = (t: number, at: number) => (t < at - 0.5 ? null : <circle cx={1250} cy={330} r={lerp(320, 220, rp(t, at - 0.5, 0.5, EIO))} fill="none" stroke={NEG} strokeOpacity={0.35 * (1 - rp(t, at, 0.4))} strokeWidth={3} />);

// ── joke · POP: two lanes — the fastest (gold) wins "edge"; the second fastest (white) arrives late → "donation" (pop) and its money flows to the first.
// b = [fast, edge, second, fastest, donation]
export const Joke09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bF, bE, bS, bFs, bD] = b; const X0 = 330, FX = 1380, Y1 = 380, Y2 = 580;
  const g = lerp(X0, FX, rp(t, bF - 0.1, 0.7, EIO)); const w = lerp(X0, FX, rp(t, bS, bD - bS - 0.1, EIO));
  return <Svg>
    {[Y1, Y2].map((y) => <line key={y} x1={X0 - 40} x2={FX + 60} y1={y} y2={y} stroke={W(0.25)} strokeWidth={1.4} strokeDasharray="3 9" />)}
    <line x1={FX} x2={FX} y1={290} y2={670} stroke={W(0.6)} strokeWidth={2} strokeDasharray="10 8" opacity={rp(t, 0, 0.4)} />
    <TickRing x={FX} y={480} r={210} t={t} n={60} major={5} o={0.25} />
    <Lb x={230} y={Y1 + 16} s="1st" size={46} c={GOLD} o={rp(t, 0, 0.3)} />
    <Lb x={230} y={Y2 + 16} s="2nd" size={46} c="#fff" o={rp(t, bS - 0.3, 0.3)} />
    <Glow d={`M${X0},${Y1} L${g},${Y1}`} c={GOLD} sw={3} />
    <circle cx={g} cy={Y1} r={16} fill={GOLD} />
    {t >= bS - 0.3 && <><Glow d={`M${X0},${Y2} L${w},${Y2}`} c="#fff" sw={2.4} o={0.8} /><circle cx={w} cy={Y2} r={14} fill="#fff" /></>}
    {g >= FX - 1 && <Rings x={FX} y={Y1} t={t} at={bF + 0.6} c={GOLD} R={200} n={2} />}
    <Pop x={1640} y={Y1} t={t} at={bE - 0.1}><Pill x={1640} y={Y1 + drift(t, 0, 4)} s="edge" size={52} bg={POS} /></Pop>
    <Pop x={1640} y={Y2} t={t} at={bD - 0.05}><Pill x={1640} y={Y2 + drift(t, 1, 4)} s="donation" size={52} bg={NEG} /></Pop>
    {t >= bD && <Pulse x={1640} y={Y2} t={t} at={bD} c={NEG} R={220} n={2} />}
    <Link x1={FX - 20} y1={Y2 - 20} x2={FX - 20} y2={Y1 + 24} t={t} at={bD + 0.25} d={0.35} c={GOLD} bend={-0.6} />
    <Link x1={FX + 20} y1={Y2 - 20} x2={FX + 20} y2={Y1 + 24} t={t} at={bD + 0.4} d={0.35} c={GOLD} bend={0.6} />
    <g opacity={0.5 * rp(t, 0, 0.5)}><MinuteRing t={t} x={960} y={820} r={60} secs={false} you={false} /></g>
  </Svg>;
};

// ── fade · WHOOSH REVERSE: the first-minute arrow FLIPS (bet against); k15 · CASH: big first minute + mint rings/rays burst on an empty slot;
// "+$15,840" counts from "plus" and lands on "forty"; its mint bar on the axis is TO SCALE next to −$571,030 (dim).
// b = [flipped, against, first, k15, big, plus, forty]
export const Fade09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bFl, bAg, bFi, bK, bBig, bPl, bFo] = b; const fl = rp(t, bFl - 0.15, 0.5, EIO); const HX = 1440, HY = 420;
  const land = bFo + 0.1; const v = Math.round(count(t, bPl, land - bPl, TR.fade));
  const bigA = rp(t, bK, 0.5, EZ);
  return <Svg>
    <MinuteRing t={t} x={480} y={410} r={170} you={false} />
    {bigA > 0 && <path d={arc(480, 410, 170, 0, 0.001 + 0.33 * bigA)} fill="none" stroke={GOLD} strokeWidth={12} strokeOpacity={0.8} strokeLinecap="round" />}
    {t >= bFi && <Pulse x={480} y={410} t={t} at={bFi} c={GOLD} R={300} n={2} />}
    <Pop x={480} y={670} t={t} at={bBig - 0.1}><Pill x={480} y={670} s="big first minute" size={40} bg={GOLD} /></Pop>
    <Link x1={680} y1={410} x2={860} y2={410} t={t} at={0.1} d={0.4} c={GOLD} />
    <Arrow x={960} y={410} a={lerp(0, 180, fl)} len={190} c={fl > 0.5 ? POS : GOLD} sw={5} />
    {t >= bFl && <><Rings x={960} y={410} t={t} at={bFl + 0.2} c={POS} R={240} n={3} /></>}
    <Pop x={960} y={640} t={t} at={bAg - 0.1}><Pill x={960} y={640} s="bet against" size={42} /></Pop>
    {/* the result slot → hero */}
    <g opacity={rp(t, bK - 0.1, 0.25) * (1 - 0.6 * rp(t, bPl, 0.4))}><rect x={HX - 260} y={HY - 110} width={520} height={200} rx={20} fill="none" stroke={POS} strokeWidth={2} strokeDasharray="6 8" /></g>
    {t >= bK && <><Rings x={HX} y={HY} t={t} at={bK} c={POS} R={420} n={4} /><Rays x={HX} y={HY} t={t} at={bK} c={GOLD} n={20} r0={240} r1={160} /></>}
    <g opacity={rp(t, bPl - 0.05, 0.15)}><Big x={HX} y={HY + 50} s={money(v, "+")} size={140} c={POS} /></g>
    {t >= land && <Halo x={HX} y={HY} t={t} at={land} c={POS} r0={300} R={120} />}
    <LossAxis t={t} y={780} eAx={1} eAll={1} oAll={0.3} eFade={rp(t, land, 0.5, EZ)} />
    {t >= land + 0.3 && <Pulse x={ZX + 20} y={780} t={t} at={land + 0.3} c={POS} R={110} n={2} />}
  </Svg>;
};

// ── luck10 · COIN: "+$15,840" flies to a corner; 100 random baskets (neutral) — 10 light white on "ten" (TO SCALE 10 %); "10%" hero;
// aft: "edge" struck, a sun crosses its arc → "lucky afternoon".  b = [ten, baskets, well, edge, lucky]
export const Luck09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bTen, bBa, bWe, bEd, bLu] = b; const lit = Math.round(count(t, bTen, 0.6, 10)); const sun = rp(t, bLu - 0.3, 1.6, EIO);
  return <Svg>
    <Fly s={money(TR.fade, "+")} x1={1440} y1={470} x2={420} y2={230} t={t} at={0} d={0.7} s1={140} s2={70} c={POS} />
    {t >= 0.7 && <Big x={420} y={230} s={money(TR.fade, "+")} size={70} c={POS} />}
    <Pop x={420} y={300} t={t} at={0.6}><Pill x={420} y={300} s="edge?" size={40} bg={POS} /></Pop>
    <Strike x={420} y={300} w={200} t={t} at={bEd - 0.1} />
    <Slots t={t} n={100} cols={10} x={1100} y={200} cell={30} gap={14} lit={lit} c="#fff" e={rp(t, 0, 0.7, EIO)} />
    <Pop x={1298} y={110} t={t} at={0}><Coin x={1298} y={110} t={t} r={42} /></Pop>
    <Rings x={1298} y={398} t={t} at={0.1} c={GOLD} R={300} n={2} />
    <g opacity={rp(t, bTen - 0.05, 0.15)}><Pop x={420} y={480} t={t} at={bTen - 0.05}><Big x={420} y={540} s={`${TR.fadeLuck}%`} size={160} /></Pop></g>
    <g opacity={rp(t, bBa - 0.2, 0.3)}><Lb x={420} y={610} s="of random baskets" size={38} c={W(0.85)} /></g>
    <Link x1={620} y1={490} x2={1070} y2={240} t={t} at={bBa} d={0.4} c="#fff" bend={-0.1} />
    {t >= bWe && <Pulse x={1298} y={398} t={t} at={bWe} c="#fff" R={300} n={2} />}
    {/* lucky afternoon: sun on its arc */}
    <g opacity={rp(t, bLu - 0.4, 0.4)}>
      <path d={`M1100,840 A200,200 0 0 1 1500,840`} fill="none" stroke={W(0.35)} strokeWidth={1.6} strokeDasharray="4 8" />
      <circle cx={1300 - Math.cos(sun * Math.PI) * 200} cy={840 - Math.sin(sun * Math.PI) * 200} r={20} fill={GOLD} />
      <circle cx={1300 - Math.cos(sun * Math.PI) * 200} cy={840 - Math.sin(sun * Math.PI) * 200} r={34 + 3 * Math.sin(t * 4)} fill="none" stroke={GOLD} strokeOpacity={0.4} strokeWidth={2} />
    </g>
    <Pop x={720} y={780} t={t} at={bLu - 0.05}><Pill x={720} y={780} s="lucky afternoon" size={44} /></Pop>
  </Svg>;
};

// ── why → end · "?" → algo DATA STREAM: the MinuteRing (villain): gold packets stream in; "read · traded · left" pop as the algos do it, the white "you"
// dot crawls; EXIT · IMPACT HEAVY: the ring slides left, a door slams in (shake), "the news" struck, the "you" dot walks into the door → "you're the exit"; "?" tail.
// b = [algo, youRead, algorithms, read, traded, left, exit, news, providing, exitWord]
export const Algo09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bA, bYr, bAl, bRd, bTd, bLf, bX, bNw, bPr, bXw] = b;
  const R = 230, Y = 470; const rx = lerp(960, 660, rp(t, bX - 0.05, 0.6, EIO));
  const run = Math.min(0.95, c01((t - bA) / (bX - bA + 0.4))); const yAng = -Math.PI / 2 + run * 0.25 * Math.PI * 2;
  const yx = rx + Math.cos(yAng) * R * 0.8, yy = Y + Math.sin(yAng) * R * 0.8;
  const after = t >= bX; const DX = 1420, DY = 460; const sx = shake(t, bX, 22); const ds = slam(t, bX); const dk = ds > 0 ? lerp(1, 1.25, (ds - 1) / 1.2) : 1;
  const walk = rp(t, bPr - 0.1, 0.8, EIO); const wx = lerp(yx, DX, walk), wy = lerp(yy, DY + 80, walk);
  const pills: [string, number, number][] = [["read", bRd, 300], ["traded", bTd, 470], ["left", bLf, 640]];
  const po = 1 - rp(t, bX - 0.1, 0.35);
  return <Svg>
    <g transform={`translate(${sx},0)`}>
      <Pop x={960} y={430} t={t} at={0} out={bA - 0.15}><QMark t={t} x={960} y={430} size={260} fs={false} /></Pop>
      <MinuteRing t={t} x={rx} y={Y} r={R} run={run} you={!after} e={rp(t, bA - 0.25, 0.5)} />
      {[0, 1, 2, 3, 4, 5].map((i) => <Link key={i} x1={40} y1={180 + i * 120} x2={rx - R - 30} y2={Y + (i - 2.5) * 40} t={t} at={bA + i * 0.05} d={0.4} c={GOLD} bend={0.08} o={po} />)}
      {t >= bA && <Pulse x={rx} y={Y} t={t} at={bA} c={GOLD} R={380} n={2} />}
      {t >= bAl && <path d={arc(rx, Y, R + 10, 0, 0.999)} fill="none" stroke={GOLD} strokeOpacity={0.5 * (1 - rp(t, bAl + 0.3, 0.6))} strokeWidth={14} />}
      {!after && <g opacity={rp(t, bYr - 0.1, 0.3)}><Lb x={yx + 40} y={yy - 26} s="you" size={40} c="#fff" a="start" /></g>}
      {pills.map(([s, at, y]) => <g key={s} opacity={po}>
        <Link x1={rx + R + 30} y1={Y} x2={1270} y2={y} t={t} at={at - 0.15} d={0.25} c={GOLD} />
        <Pop x={1380} y={y} t={t} at={at - 0.05}><Pill x={1380} y={y + drift(t, y, 3)} s={s} size={46} bg={GOLD} /></Pop>
      </g>)}
      {/* the exit */}
      {after && <g transform={`translate(${DX},${DY}) scale(${dk}) translate(${-DX},${-DY})`}>
        <rect x={DX - 110} y={DY - 180} width={220} height={360} rx={8} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={3} />
        <path d={`M${DX - 110},${DY - 180} L${DX - 110 + 150 * (1 - 0.35 * walk)},${DY - 150} L${DX - 110 + 150 * (1 - 0.35 * walk)},${DY + 210} L${DX - 110},${DY + 180} Z`} fill="rgba(4,9,13,0.8)" stroke={W(0.8)} strokeWidth={2} />
        <circle cx={DX - 110 + 120 * (1 - 0.35 * walk)} cy={DY + 20} r={7} fill={GOLD} />
      </g>}
      {after && <><Rings x={DX} y={DY} t={t} at={bX} c="#fff" R={520} n={4} /><Rays x={DX} y={DY} t={t} at={bX} c="#fff" n={20} r0={240} r1={150} /></>}
      {after && <circle cx={wx} cy={wy} r={12} fill="#fff" />}
      {after && walk >= 1 && <Pulse x={DX} y={DY + 80} t={t} at={bPr + 0.7} c="#fff" R={160} n={2} />}
      <Pop x={960} y={170} t={t} at={bX + 0.25}><Pill x={960} y={170} s="the news" size={46} /></Pop>
      <Strike x={960} y={170} w={260} t={t} at={bNw} />
      <Pop x={DX} y={760} t={t} at={bXw - 0.1}><Pill x={DX} y={760} s="you're the exit" size={48} /></Pop>
      {t >= bXw && <Pulse x={DX} y={760} t={t} at={bXw} c="#fff" R={240} n={2} />}
      {t >= bXw - 0.6 && <QMark t={t} at={bXw - 0.6} x={1740} y={200} size={140} fs={false} />}
    </g>
  </Svg>;
};
void back;
