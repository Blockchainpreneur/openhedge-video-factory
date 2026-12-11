// AISYSTEM v1 · 08_coins — Q3 "Skill or luck?": the AI's exact 1,254 trades (same minutes, same 60-min hold), direction by coin, 10,000 times, $45 per trade.
// Printed numbers (SRC.q3 / SRC.setup / SRC.q1): 1,254 trades · 60 min · 10,000 · $45 · −$145,575 (the AI) · 88% did better.
// The 10,000 coins = a NEUTRAL dot field (1,000 dots, 1 dot = 10 coins; uniform band, no histogram heights) on a dashed axis with only a "$0" tick;
// "most lose too" = the band slides mostly left of $0 (schematic, no counts). The AI marker sits so that exactly 88 % of the dots are to its right (SRC.q3.better).
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, LILAC, TEAL, POS, NEG, GOLD, C, Link, Pulse, TickRing, arc, count, money, fmtN, Coin, Toll, InputGrid, LuckDial } from "../motifs";
import { QMark } from "../story";
import { Pop, Halo, drift, back } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { Charge, WHalo } from "../../trump/figs/01";
import { SRC } from "../data";

const Q3 = SRC.q3;

// ── s3 → fair · Ladder children (Q3 lit): LILAC rings on the reveal, a spinning coin pulse on "luck".  b = [skill, luck]
export const F8Open: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <g>
  <Rings x={560} y={500} t={t} at={0.03} c={TEAL} R={620} n={4} />
  <TickRing x={560} y={500} r={430} t={t} n={120} major={10} c={W(0.22)} spin={3} e={rp(t, 0.1, 1)} />
  {t >= b[0] && <Halo x={560} y={500} t={t} at={b[0]} c={POS} r0={150} R={140} />}
  {t >= b[1] && <Halo x={560} y={500} t={t} at={b[1]} c={LILAC} r0={200} R={160} />}
  <Pulse x={560} y={500} t={t} at={b[1]} c={LILAC} R={340} n={3} />
</g>;

// ── fair → k10 · fair test: the AI's exact 1,254 trades fill as a waffle (counter ROLLS to 1,254 on "fifty-four"); "same minutes" ring + the 60-min hold arc;
// coin = a LILAC coin-flip wave sweeps every square, the Coin spins in the ring (BUY mint / SELL coral flashes).
// b = [test, t1254, fiftyfour, trades, same, minutes, same2, holding, coin, picks, buy, sell]
export const F8Fair: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [test, t1254, f54, trd, same, mins, same2, hold, coin, picks, buy, sell] = b; const WX = 560, WY = 450; const RX = 1400, RY = 430, R = 190;
  const d = Math.max(0.8, f54 - t1254 + 0.3); const n = Math.round(count(t, t1254, d, Q3.trades));
  return <Svg>
    <Pop x={WX} y={150} t={t} at={0.05}><Pill x={WX} y={150 + drift(t, 0, 3)} s="fair test" size={34} /></Pop>
    {t >= test && <Pulse x={WX} y={WY} t={t} at={test} c="#fff" R={380} n={2} />}
    <g opacity={rp(t, 0.1, 0.5)}><Toll t={t} n={Q3.trades} x={WX} y={WY} cols={44} cell={10} gap={4} lit={rp(t, t1254, d, EIO)} c="#fff" /></g>
    {t >= coin && <Toll t={t * 3} n={Q3.trades} x={WX} y={WY} cols={44} cell={10} gap={4} lit={rp(t, coin, 1.0, EIO)} c={LILAC} />}
    {t >= t1254 && <><Big x={WX} y={770} s={fmtN(n)} size={110} c="#fff" /><Lb x={WX} y={820} s="its exact trades" size={30} c={W(0.75)} o={rp(t, trd, 0.4)} /></>}
    {t >= t1254 + d && <WHalo x={WX} y={730} w={360} h={120} t={t} at={t1254 + d} c="#fff" />}
    {/* same minutes · same hold */}
    <g opacity={0.3 * rp(t, test, 0.6) + 0.7 * rp(t, same - 0.1, 0.5)}>
      <TickRing x={RX} y={RY} r={R} t={t} n={60} major={5} c={W(0.5)} spin={0} e={Math.max(rp(t, test, 1.2), rp(t, same, 0.8))} />
      <circle cx={RX} cy={RY} r={R * 0.75 + 3 * Math.sin(t * 2)} fill="none" stroke={W(0.12)} strokeWidth={1.2} strokeDasharray="2 9" />
    </g>
    {t >= same2 && <><path d={arc(RX, RY, R + 18, 0, 0.9999 * rp(t, same2, 1.0, EIO))} fill="none" stroke={GOLD} strokeWidth={7} strokeLinecap="round" />
      <path d={arc(RX, RY, R + 18, 0, 0.9999 * rp(t, same2, 1.0, EIO))} fill="none" stroke={GOLD} strokeOpacity={0.15} strokeWidth={22} /></>}
    <Pop x={RX} y={RY + R + 90} t={t} at={mins - 0.2}><Pill x={RX} y={RY + R + 90} s="same minutes" size={32} /></Pop>
    <Pop x={RX} y={RY + R + 160} t={t} at={hold - 0.2}><Pill x={RX} y={RY + R + 160} s={`same hold · ${SRC.models.horizon} min`} bg={GOLD} size={32} /></Pop>
    <Link x1={WX + 330} y1={WY} x2={RX - R - 40} y2={RY} t={t} at={same} d={0.5} c={W(0.6)} />
    <Big x={RX} y={RY + 30} s="?" size={110} c={W(0.35 + 0.15 * Math.sin(t * 4))} o={rp(t, test, 0.4) * (1 - rp(t, coin, 0.3))} />
    {t >= coin && <Coin t={t} x={RX} y={RY} r={110} spin={1.1} e={back(t, coin, 0.45)} face={t >= sell ? "S" : t >= buy ? "B" : undefined} />}
    {t >= buy && <Halo x={RX} y={RY} t={t} at={buy} c={POS} r0={110} R={120} />}
    {t >= sell && <Halo x={RX} y={RY} t={t} at={sell} c={NEG} r0={110} R={120} />}
    {t >= picks && <Pulse x={WX} y={WY} t={t} at={picks} c={LILAC} R={420} n={3} />}
  </Svg>;
};

/** the neutral coin field: 1,000 dots (1 dot = 10 coins); dot i sits at u = (i + 0.5)/N along the band (uniform: no histogram), v by golden ratio. */
const N = 1000;
const DOTS = Array.from({ length: N }, (_, i) => ({ u: (i + 0.5) / N, v: (i * 0.6180339887) % 1, ph: (i * 2.399963) % (Math.PI * 2), d: ((i * 0.7548776662) % 1) }));

// ── k10 → nodata · 10,000 coin runs: the dots pop in (pop_bubble_multi + data stream), "10,000" ROLLS and lands; cost = every trade pays $45 → the field slides
// mostly left of $0 ("most lose too"); guess = heartbeat + "?"; ai = the AI marker drops far left "−$145,575"; p88 = riser→impact: the 88 % of dots to its right
// light up + LuckDial rolls to 88 % "did better".  b = [k10, thousand, times, cost, pays, fortyfive, most, lose, guess, lands, ai, p88, percent, better]
export const F8Field: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [k10, th, times, cost, pays, f45, most, lose, guess, lands, ai, p88, pc, better] = b;
  const ZX = 1150, AY = 640, Y0 = 380, Y1 = 600; const sl = rp(t, f45 - 0.2, 1.2, EIO);
  const xa = lerp(620, 140, sl), xb = lerp(1680, 1200, sl); const mk = xa + (1 - Q3.better / 100) * (xb - xa);
  const pd = Math.max(0.6, times - k10 + 0.2); const nn = Math.round(count(t, k10, pd, Q3.coins)); const lit = rp(t, p88, 0.6);
  const drop = rp(t, ai, 0.5, EZ); const s = slam(t, p88);
  return <>
    <Svg>
      {/* axis */}
      <line x1={120} x2={lerp(120, 1330, rp(t, 0, 0.7, EZ))} y1={AY} y2={AY} stroke={W(0.5)} strokeWidth={1.8} strokeDasharray="8 8" />
      <Lb x={140} y={AY + 46} s="P&L after 20 months" size={28} c={W(0.55)} a="start" o={rp(t, 0.3, 0.4) * (1 - rp(t, p88 - 0.5, 0.4))} />
      <line x1={ZX} x2={ZX} y1={340} y2={AY + 20} stroke="#fff" strokeWidth={2.4} opacity={rp(t, 0.2, 0.4)} />
      <Lb x={ZX} y={AY + 60} s="$0" size={32} c="#fff" o={rp(t, 0.2, 0.4)} />
      {t >= most && <><circle cx={ZX} cy={AY} r={12} fill="#fff" /><Rings x={ZX} y={AY} t={t} at={most} c="#fff" R={200} n={3} /></>}
      {/* dots */}
      {DOTS.map((p, i) => { const pop = c01((t - k10 - p.d * pd) / 0.18); if (pop <= 0) return null; const x = lerp(xa, xb, p.u) + 2 * Math.sin(t * 1.3 + p.ph); const y = lerp(Y0, Y1, p.v) + 2 * Math.cos(t * 1.1 + p.ph);
        const right = x > mk; const o = lit > 0 ? (right ? 0.45 + 0.5 * lit : 0.35 - 0.2 * lit) : 0.55 + 0.25 * Math.sin(t * 2 + p.ph);
        return <circle key={i} cx={x} cy={y} r={3.6 * pop} fill={lit > 0 && !right ? W(0.5) : LILAC} opacity={o} />; })}
      {/* counter */}
      <Big x={760} y={250} s={fmtN(nn)} size={120} c={LILAC} o={rp(t, k10 - 0.05, 0.2) * (1 - 0.6 * rp(t, ai, 0.4))} />
      <Lb x={1130} y={240} s="coin runs" size={32} c={W(0.75)} a="start" o={rp(t, th, 0.4) * (1 - 0.6 * rp(t, ai, 0.4))} />
      {t >= times && <WHalo x={760} y={210} w={460} h={120} t={t} at={times} c={LILAC} />}
      <Pop x={1500} y={150} t={t} at={times}><Pill x={1500} y={150} s="1 dot = 10 coins" size={28} /></Pop>
      {/* the toll */}
      <Pop x={760} y={760} t={t} at={pays - 0.1} out={guess - 0.2}><Pill x={760} y={760} s={`every trade pays $${SRC.setup.cost}`} bg={NEG} size={32} /></Pop>
      {t >= f45 && t < most + 1 && Array.from({ length: 6 }, (_, i) => { const ph = ((t - f45) * 1.4 + i / 6) % 1; return <path key={i} d={`M${lerp(1500, 1000, ph)},${470 + (i - 2.5) * 30} l-24,0 m10,-10 l-10,10 l10,10`} stroke={NEG} strokeWidth={3} fill="none" opacity={1 - ph} />; })}
      <Pop x={600} y={830} t={t} at={most}><Pill x={600} y={830} s="most lose too" size={34} /></Pop>
      {/* guess */}
      {t >= guess && t < ai + 0.6 && <g opacity={1 - rp(t, ai, 0.5)}><QMark t={t} x={320} y={300} size={130} at={guess} fs={false} /><Pulse x={320} y={300} t={t} at={guess} c={C.peach} R={200} n={3} /></g>}
      {/* the AI marker */}
      {t >= ai && <g>
        <line x1={mk} x2={mk} y1={lerp(120, 330, drop)} y2={lerp(120, AY + 10, drop)} stroke={NEG} strokeWidth={4} />
        <circle cx={mk} cy={lerp(120, AY, drop)} r={14} fill={NEG} />
        <Lb x={mk} y={lerp(80, 240, drop)} s="my AI" size={32} c={NEG} />
        <Big x={mk + 10} y={lerp(140, 310, drop)} s={money(SRC.q1.ai)} size={60} c={NEG} />
      </g>}
      {t >= ai + 0.5 && <Rings x={mk} y={AY} t={t} at={ai + 0.5} c={NEG} R={260} n={3} />}
      {/* 88 % */}
      <Charge x={1580} y={440} t={t} end={p88} d={1.2} c={LILAC} R={360} />
      {t >= p88 - 0.05 && <g transform={`translate(1580,440) scale(${0.85 + 0.15 * Math.min(1, s)}) translate(-1580,-440)`}>
        <LuckDial t={t} v={Q3.better} x={1580} y={440} r={160} at={p88} d={0.9} e={rp(t, p88 - 0.05, 0.3)} label="of coins did better" size={92} />
      </g>}
      {t >= p88 && <Rings x={1580} y={440} t={t} at={p88} c={LILAC} R={420} n={4} />}
      {t >= p88 + 0.9 && <Halo x={1580} y={440} t={t} at={p88 + 0.9} c={LILAC} r0={160} R={120} />}
      {lit > 0 && <path d={`M${mk + 10},${Y0 - 30} H${xb}`} stroke={LILAC} strokeWidth={2.4} opacity={lit} />}
      {lit > 0 && <Lb x={(mk + xb) / 2} y={Y0 - 46} s="did better" size={30} c={LILAC} o={rp(t, better - 0.3, 0.4)} />}
      {t >= lands && t < ai && <Pulse x={320} y={AY} t={t} at={lands} c={NEG} R={160} n={2} />}
      {t >= pc && <Pulse x={1580} y={440} t={t} at={pc} c={LILAC} R={260} n={2} />}
      {t >= lose && <Pulse x={(xa + ZX) / 2} y={490} t={t} at={lose} c={W(0.6)} R={240} n={2} />}
    </Svg>
  </>;
};

// ── nodata → end · the coin vs the machine: "no data" · "no models" pills on the coin; beat = the coin ring outshines the grid (grid dims); sub = a "+" between them
// fades to nothing ("didn't add anything"); sub2 = drop_bass: it slams into a coral "−", the grid dims to 30 %; hook = "?".
// b = [nomod, beat, robot, sub, intelligence, anything, sub2, subtracted, hook, money]
export const F8Coin: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [nomod, beat, robot, sub, intel, anything, sub2, subd, hook, money_] = b; const GX = 520, GY = 450, CX = 1400, CY = 420;
  const go = 1 - 0.35 * rp(t, beat, 0.6) - 0.35 * rp(t, sub2, 0.4); const cs = 1 + 0.15 * rp(t, beat, 0.5, EZ);
  const plus = rp(t, sub, 0.4) * (1 - rp(t, sub2, 0.15)); const fade = 1 - 0.6 * rp(t, anything, 0.5); const minus = slam(t, sub2); const hk = rp(t, hook, 0.5);
  return <Svg>
    <g transform={`translate(${shake(t, sub2, 14)},0)`}>
      <InputGrid t={t} x={GX} y={GY} cols={30} cell={12} gap={5} o={go} />
      <Lb x={GX} y={720} s="my AI · 765 inputs" size={30} c={W(0.85 * go)} />
      {t >= intel && <Halo x={GX} y={GY} t={t} at={intel} c={GOLD} r0={200} R={120} />}
    </g>
    {t >= beat && <Rings x={CX} y={CY} t={t} at={beat} c={LILAC} R={520} n={5} />}
    {t >= beat && <><circle cx={CX} cy={CY} r={190 + 6 * Math.sin(t * 3)} fill="none" stroke={LILAC} strokeWidth={3} /><circle cx={CX} cy={CY} r={190} fill="none" stroke={LILAC} strokeOpacity={0.16} strokeWidth={22} /></>}
    <g transform={`translate(${CX},${CY}) scale(${cs}) translate(${-CX},${-CY})`}><Coin t={t} x={CX} y={CY} r={140} spin={0.7} e={rp(t, 0, 0.5)} /></g>
    <Pop x={CX - 110} y={660} t={t} at={0.15}><Pill x={CX - 110} y={660} s="no data" size={34} /></Pop>
    <Pop x={CX + 120} y={660} t={t} at={nomod}><Pill x={CX + 120} y={660} s="no models" size={34} /></Pop>
    <Pop x={CX} y={150} t={t} at={0.3}><Pill x={CX} y={150 + drift(t, 1, 3)} s={`${Q3.better}% of coins did better`} bg={LILAC} size={32} /></Pop>
    <Pop x={CX} y={760} t={t} at={robot - 0.1}><Pill x={CX} y={760} s="beat my robot" bg={LILAC} size={32} /></Pop>
    {/* + → nothing → − */}
    {plus > 0 && <Big x={960} y={500} s="+" size={220} c={W(0.9 * fade)} o={plus} />}
    {t >= anything && t < sub2 && <Lb x={960} y={600} s="+ 0" size={40} c={W(0.6)} o={rp(t, anything, 0.4)} />}
    {t >= sub2 && <g transform={`translate(960,440) scale(${minus}) translate(-960,-440)`} opacity={1 - 0.7 * hk}><rect x={880} y={428} width={160} height={24} rx={12} fill={NEG} /><rect x={872} y={420} width={176} height={40} rx={20} fill="none" stroke={NEG} strokeOpacity={0.25} strokeWidth={6} /></g>}
    {t >= sub2 && <Rings x={960} y={440} t={t} at={sub2} c={NEG} R={400} n={4} />}
    {t >= subd && <Link x1={900} y1={440} x2={GX + 270} y2={GY} t={t} at={subd} d={0.4} c={NEG} />}
    {t >= hook && <QMark t={t} x={960} y={250} size={150} at={hook} fs={false} />}
    {t >= money_ && <Pulse x={960} y={250} t={t} at={money_} c={C.peach} R={200} n={2} />}
  </Svg>;
};

