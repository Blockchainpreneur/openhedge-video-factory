// HFT v1 · 03_real — test 1: is the edge real? Binance perp line with flagged jumps, the "≥ 3 bps" band and the "50 ms" bracket; 1 bp = 0.01% on a
// 100-tick ring, "$1 per $10,000" as a 100×100 dot lattice with ONE mint dot; 3 bps on a 0–1% ruler under a magnifier; a 24-h ring with 207 event ticks;
// the StepPair trade (entry on OKX at the old price, same direction, close 1 s later); positive? / zero?; "+2.06 bps" if infinitely fast; 207 ticks fill mint;
// a coral "!"; check ring "edge = real"; leader/follower orbit with the gap ruler; ∞ (lemniscate) → struck → "?".
import React from "react";
import { LogoAt } from "../../gpt2/media";
import { Rings, Rays } from "../../orb2/figs/01";
import { Strike } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, Glow, dr, path, count, TickRing, Pulse, StepPair, W, rp, lerp, c01, rng, EIO, GOLD, POS, NEG, C } from "../motifs";
import { QMark, Ladder } from "../story";
import { SRC } from "../data";
import { pop, circD, Clock24, lemni, Check, Link, StepGhost, Stopwatch } from "./01";

// ── r · Ladder step 1.
export const L1: React.FC<{ t: number }> = ({ t }) => <Ladder t={t} step={1} />;

// ── def / ms50 · the Binance BTC perp price (illustrative walk, no axis numbers) draws; flags on "every"; Binance logo on "binance's"; the focus jump
// pulses on "moved"; the "≥ 3 bps" threshold band on "three"; the "50 ms" bracket under the jump on "fifty".
const PN = 240; const PX = (i: number) => 200 + (i * 1300) / PN;
const JUMPS: Record<number, number> = { 55: 70, 150: -120, 204: -80 };
const PL = (() => { const R = rng(31); let y = 0, w = 0; const a: number[] = []; for (let i = 0; i <= PN; i++) { w = w * 0.8 + (R() - 0.5) * 7; y += w * 0.5;
  for (const j of Object.keys(JUMPS)) { const k = Number(j); if (i > k && i <= k + 8) y += JUMPS[k] / 8; } a.push(y); }
  const m = a.reduce((s, v) => s + v, 0) / a.length; return a.map((v) => 520 + v - m); })();
const FJ = 150; const YA = PL[FJ], YB = PL[FJ + 9], THR = YA - 0.72 * (YA - YB);
export const Def: React.FC<{ t: number; bEvery: number; bBin: number; bMoved: number; bThree: number; bFifty: number }> = ({ t, bEvery, bBin, bMoved, bThree, bFifty }) => {
  const e = rp(t, 0, 0.9, EIO); const band = rp(t, bThree, 0.5, EIO); const br = rp(t, bFifty, 0.4, EIO);
  return <>
    <Svg>
      {[300, 400, 500, 600, 700].map((y) => <line key={y} x1={200} x2={1500} y1={y} y2={y} stroke={W(0.14)} strokeDasharray="2 10" />)}
      <Stopwatch x={1700} y={200} r={64} t={t} sp={t >= bFifty ? 2 : 0.6} o={0.6} />
      <g opacity={rp(t, 0, 0.3) * (1 - rp(t, bThree - 0.2, 0.3))}><Pill x={1700} y={330} s="test 1" size={30} /></g>
      <line x1={200} x2={1500} y1={790} y2={790} stroke={W(0.3)} strokeWidth={1.2} />
      {Array.from({ length: 27 }, (_, i) => <line key={i} x1={200 + i * 50} x2={200 + i * 50} y1={790} y2={i % 5 === 0 ? 806 : 798} stroke={W(0.35)} />)}
      {band > 0 && <g opacity={band}>
        <rect x={PX(FJ - 28)} y={THR} width={(PX(FJ + 40) - PX(FJ - 28)) * band} height={YA - THR} fill={POS} fillOpacity={0.1} />
        <line x1={PX(FJ - 28)} x2={PX(FJ + 40)} y1={YA} y2={YA} stroke={POS} strokeOpacity={0.7} strokeDasharray="5 7" strokeWidth={1.6} />
        <line x1={PX(FJ - 28)} x2={PX(FJ + 40)} y1={THR} y2={THR} stroke={POS} strokeWidth={2} strokeDasharray="5 7" />
        <Lb x={PX(FJ + 44)} y={(YA + THR) / 2 + 12} s="≥ 3 bps" size={46} c={POS} a="start" /></g>}
      <Glow d={path(PL.map((y, i) => [PX(i), y] as const))} c={GOLD} sw={2.6} e={e} />
      {Object.keys(JUMPS).map((j, k) => { const i = Number(j) + 4; const o = rp(t, bEvery + k * 0.12, 0.3); const y = Math.min(PL[i - 6], PL[i + 6]) - 46;
        return <g key={j} opacity={o}><line x1={PX(i)} x2={PX(i)} y1={y} y2={y + 30} stroke={GOLD} strokeWidth={1.6} /><path d={`M${PX(i)},${y} L${PX(i) + 22},${y + 7} L${PX(i)},${y + 14}`} fill={GOLD} fillOpacity={0.6} stroke={GOLD} strokeWidth={1.4} /></g>; })}
      {t >= bMoved && <Pulse x={PX(FJ + 4)} y={(YA + YB) / 2} t={t} at={bMoved} c={GOLD} R={260} />}
      {br > 0 && <g opacity={br}>{dr(`M${PX(FJ)},${YA + 40} L${PX(FJ)},${YA + 56} L${PX(FJ + 9)},${YA + 56} L${PX(FJ + 9)},${YA + 40}`, br, "#fff", 2.4)}
        <Lb x={PX(FJ + 4.5)} y={YA + 104} s={`${SRC.jumpMs} ms`} size={46} c="#fff" /></g>}
      <g opacity={rp(t, bBin, 0.35)}><Lb x={1530} y={PL[PN] + 10} s="BTC perp" size={30} c={GOLD} a="start" /></g>
    </Svg>
    <LogoAt slug="binance" t={t} at={bBin} x={340} y={190} h={56} />
  </>;
};

// ── bp / dollar · "1 bp" inside a 100-tick ring (one tick lit on "hundredth": "= 0.01%"); on "dollar" a 100×100 dot lattice fills row by row with ONE
// mint dot; "$1 per $10,000" on "ten".
const LX = 1110, LY = 210, LS = 5.2;
export const Bp: React.FC<{ t: number; bBp: number; bHund: number; bDollar: number; bTen: number }> = ({ t, bBp, bHund, bDollar, bTen }) => {
  const rows = 100 * rp(t, bDollar - 0.2, 0.9, EIO); const one = rp(t, bDollar + 0.4, 0.4); const ox = LX + 62 * LS, oy = LY + 37 * LS;
  return <Svg>
    <TickRing x={520} y={450} r={200} t={t} n={100} major={10} spin={0} c={W(0.55)} e={rp(t, 0, 0.8, EIO)} />
    {(() => { const a = (t * 0.6 % 1) * Math.PI * 2; return <line x1={520 + Math.sin(a) * 200} y1={450 - Math.cos(a) * 200} x2={520 + Math.sin(a) * 232} y2={450 - Math.cos(a) * 232} stroke={W(0.8)} strokeWidth={3} strokeLinecap="round" />; })()}
    {(() => { const g = 1 - rp(t, bDollar - 0.4, 0.4); return g > 0 && <g opacity={g}>
      <StepGhost x={1380} y={460} w={560} h={150} t={t} o={0.55} e={rp(t, 0, 0.6, EIO)} />
      <rect x={1380 - 280 + 560 * 0.38 + 10} y={385} width={112} height={150} fill="none" stroke={POS} strokeWidth={2} strokeDasharray="5 6" />
      <Lb x={1380} y={300} s="≥ 3 bps" size={48} c={POS} />
      <Link t={t} at={0.3} x0={1200} y0={330} x1={700} y1={360} c={POS} bend={0.15} n={3} /></g>; })()}
    {t >= bHund && <g><line x1={520} y1={450 - 200} x2={520} y2={450 - 236} stroke={POS} strokeWidth={4} strokeLinecap="round" /><Rings x={520} y={232} t={t} at={bHund} c={POS} R={120} n={2} /></g>}
    <g opacity={rp(t, bBp, 0.3)} transform={`translate(520,490) scale(${pop(t, bBp)})`}><Big x={0} y={0} s="1 bp" size={120} /></g>
    <g opacity={rp(t, bHund, 0.3)}><Big x={520} y={780} s={`= ${SRC.bp}`} size={84} c={POS} /></g>
    {Array.from({ length: 100 }, (_, r) => r < rows && <line key={r} x1={LX} x2={LX + 99 * LS + 0.5} y1={LY + r * LS} y2={LY + r * LS} stroke={W(0.5)} strokeWidth={2.4} strokeLinecap="round" strokeDasharray={`0 ${LS}`} />)}
    {one > 0 && <g opacity={one}><circle cx={ox} cy={oy} r={4} fill={POS} /><circle cx={ox} cy={oy} r={18} fill="none" stroke={POS} strokeWidth={1.6} /><circle cx={ox} cy={oy} r={34} fill="none" stroke={POS} strokeOpacity={0.35} strokeWidth={1.2} /></g>}
    <Link t={t} at={bDollar + 0.6} x0={540} y0={236} x1={ox - 20} y1={oy - 10} c={POS} bend={-0.15} n={3} />
    {one > 0 && <Rings x={ox} y={oy} t={t} at={bDollar + 0.4} c={POS} R={140} n={2} />}
    <g opacity={rp(t, bTen, 0.3)} transform={`translate(1367,800) scale(${pop(t, bTen)})`}><Pill x={0} y={0} s={SRC.bpDollar} size={36} /></g>
  </Svg>;
};

// ── small · a 0 → 1% ruler of 100 ticks (1 tick = 1 bp); the first 3 lit mint "3 bps" at 0; a magnifier ring lands on them on "nothing".
export const Small3: React.FC<{ t: number; bNothing: number }> = ({ t, bNothing }) => {
  const X = (i: number) => 260 + i * 14; const mg = rp(t, bNothing, 0.5, EIO);
  return <Svg>
    <line x1={X(0)} x2={X(100)} y1={520} y2={520} stroke={W(0.5)} strokeWidth={1.4} />
    {Array.from({ length: 101 }, (_, i) => { const lit = i >= 1 && i <= 3; return <line key={i} x1={X(i)} x2={X(i)} y1={520} y2={520 - (i % 10 === 0 ? 34 : 16)} stroke={lit ? POS : W(0.45)} strokeWidth={lit ? 3 : 1.2} />; })}
    <rect x={X(0)} y={470} width={X(3) - X(0)} height={50} fill={POS} fillOpacity={0.18} />
    <g opacity={0.8 * rp(t, 0.2, 0.5)}>{Array.from({ length: 100 }, (_, r) => <line key={r} x1={830} x2={830 + 99 * 2.6 + 0.5} y1={120 + r * 2.6} y2={120 + r * 2.6} stroke={W(0.55)} strokeWidth={1.8} strokeLinecap="round" strokeDasharray="0 2.6" />)}</g>
    {[0, 1, 2].map((k) => <circle key={k} cx={830 + (48 + k * 2) * 2.6} cy={120 + 50 * 2.6} r={4} fill={POS} opacity={rp(t, 0.4 + k * 0.1, 0.3)} />)}
    <Link t={t} at={0.3} x0={X(2)} y0={465} x1={950} y1={262} c={POS} bend={0.2} n={3} />
    <Lb x={X(0)} y={570} s="0" size={30} c={W(0.7)} /><Lb x={X(100)} y={570} s="1%" size={30} c={W(0.7)} />
    <g opacity={rp(t, 0, 0.3)} transform={`translate(${X(1.5) + 10},400) scale(${pop(t, 0.05)})`}><Lb x={0} y={0} s="3 bps" size={48} c={POS} a="start" /></g>
    <g opacity={mg} transform={`translate(${X(1.5)},505) scale(${lerp(1.6, 1, mg)})`}><circle r={62} fill="none" stroke="#fff" strokeWidth={2.4} /><line x1={44} y1={44} x2={104} y2={104} stroke="#fff" strokeWidth={4} strokeLinecap="round" /></g>
    {t >= bNothing && <Rings x={X(1.5)} y={505} t={t} at={bNothing} c={W(0.8)} R={160} n={2} />}
  </Svg>;
};

// ── 24-h ring with 207 event ticks (illustrative angles, shape only). k = ticks shown, fill = ticks turned mint, hand = 0..1 sweep.
const EV = (() => { const R = rng(207); return Array.from({ length: 207 }, () => ({ a: R() * 360, L: 18 + R() * 46 })).sort((p, q) => p.a - q.a); })();
const EventRing: React.FC<{ x: number; y: number; r: number; t: number; k: number; fill?: number; hand?: number; o?: number }> = ({ x, y, r, t, k, fill = 0, hand, o = 1 }) => <g opacity={o}>
  <Clock24 x={x} y={y} r={r} t={t} labels={false} c={W(0.35)} />
  {EV.map((p, i) => { if (i >= k) return null; const a = (p.a * Math.PI) / 180; const m = i < fill; const r0 = r - 10, r1 = r - 10 - p.L;
    return <line key={i} x1={x + Math.sin(a) * r0} y1={y - Math.cos(a) * r0} x2={x + Math.sin(a) * r1} y2={y - Math.cos(a) * r1} stroke={m ? POS : GOLD} strokeOpacity={m ? 0.95 : 0.6} strokeWidth={m ? 2 : 1.4} />; })}
  {hand !== undefined && <line x1={x} y1={y} x2={x + Math.sin(hand * Math.PI * 2) * (r - 6)} y2={y - Math.cos(hand * Math.PI * 2) * (r - 6)} stroke={C.peach} strokeWidth={2} strokeLinecap="round" />}
  <circle cx={x} cy={y} r={5} fill="#fff" />
</g>;

// ── n207 · Binance events tick into the 24-h ring from "happens"; "≈ 207" lands on "seven" (holds 1.35 s); "/ day" on "day".
export const N207: React.FC<{ t: number; bBin: number; bHap: number; bSeven: number; bDay: number }> = ({ t, bBin, bHap, bSeven, bDay }) => {
  const n = Math.round(count(t, bHap, bSeven - bHap, SRC.perDay)); const landed = t >= bSeven;
  return <Svg>
    <g opacity={0.4}><EventRing x={720} y={470} r={290} t={t} k={207} /></g>
    <g opacity={rp(t, 0, 0.3)}><Pill x={720} y={100} s={`≥ ${SRC.jumpBps} bps · ${SRC.jumpMs} ms`} size={32} bg={POS} /></g>
    <EventRing x={720} y={470} r={290} t={t} k={n} />
    <Link t={t} at={bHap} x0={1015} y0={430} x1={1250} y1={470} c={GOLD} bend={-0.2} n={4} />
    <g opacity={rp(t, bBin, 0.3)}><Lb x={1420} y={340} s="Binance · BTC perp" size={30} c={GOLD} /></g>
    <g opacity={rp(t, bHap, 0.3)} transform={`translate(1420,520) scale(${pop(t, bSeven)})`}><Big x={0} y={0} s={`≈ ${n}`} size={150} c={landed ? GOLD : "#fff"} /></g>
    <g opacity={rp(t, bDay, 0.3)}><Lb x={1420} y={596} s="/ day" size={40} c={W(0.8)} /></g>
    {landed && <Rings x={720} y={470} t={t} at={bSeven} c={GOLD} R={380} n={3} />}
  </Svg>;
};

// ── trade … close · StepPair; a dashed "pretend" ring on "pretend"; entry on OKX at the old price on "okx"; same-direction arrows on "same";
// exit dot on "close"; "1 s" bracket on "one".
export const Trade: React.FC<{ t: number; bPre: number; bOkx: number; bSame: number; bClose: number; bOne: number }> = ({ t, bPre, bOkx, bSame, bClose, bOne }) => {
  const ex = 900, ey = 606, xx = 1500, xy = 366; const sm = rp(t, bSame, 0.5, EIO); const br = rp(t, bOne, 0.4, EIO);
  return <Svg>
    <StepPair x={960} y={480} w={1200} h={240} t={t} e={rp(t, 0, 1.4, EIO)} lag={170} />
    <g opacity={0.85 * rp(t, 0, 0.3) * (1 - 0.5 * rp(t, bSame - 0.3, 0.4))}><Big x={260} y={170} s={`≈ ${SRC.perDay}`} size={64} c={GOLD} /><Lb x={260} y={214} s="jumps / day" size={28} c={W(0.7)} /></g>
    <Link t={t} at={0.2} x0={330} y0={230} x1={760} y1={420} c={GOLD} bend={0.15} n={3} />
    <Stopwatch x={1660} y={180} r={58} t={t} sp={t >= bClose ? 1 : 0.35} o={0.6} />
    <g opacity={rp(t, bPre, 0.3) * (1 - rp(t, bOkx, 0.3))}><circle cx={ex} cy={ey} r={24} fill="none" stroke="#fff" strokeWidth={1.8} strokeDasharray="4 6" /></g>
    <g opacity={rp(t, bOkx, 0.3)}><circle cx={ex} cy={ey} r={24} fill="none" stroke={POS} strokeWidth={1.8} /><circle cx={ex} cy={ey} r={9} fill={POS} />
      <g transform={`translate(${ex},730) scale(${pop(t, bOkx)})`}><Pill x={0} y={0} s="buy OKX" size={32} /></g></g>
    {t >= bOkx && <Rings x={ex} y={ey} t={t} at={bOkx} c={POS} R={160} n={2} />}
    {sm > 0 && <g opacity={sm}>
      <Glow d="M776,600 L776,380 M760,404 L776,380 L792,404" c={GOLD} sw={2.4} e={sm} />
      <Glow d={`M${ex + 40},600 L${ex + 40},400 M${ex + 24},424 L${ex + 40},400 L${ex + 56},424`} c={POS} sw={2.4} e={sm} />
      <g transform={`translate(840,140) scale(${pop(t, bSame)})`}><Pill x={0} y={0} s="same direction" size={32} /></g></g>}
    <g opacity={rp(t, bClose, 0.3)}><circle cx={xx} cy={xy} r={24} fill="none" stroke="#fff" strokeWidth={1.8} /><circle cx={xx} cy={xy} r={9} fill="#fff" /><Lb x={xx} y={xy - 40} s="close" size={30} c="#fff" /></g>
    {t >= bClose && <Rings x={xx} y={xy} t={t} at={bClose} c="#fff" R={160} n={2} />}
    {br > 0 && <g opacity={br}>{dr(`M${ex},262 L${ex},246 L${xx},246 L${xx},262`, br, C.peach, 2.4)}<Lb x={(ex + xx) / 2} y={228} s={SRC.hold} size={44} c={C.peach} /></g>}
  </Svg>;
};

// ── guess · "?" at 0; a number line with 0; "positive?" on "positive" (mint side), "zero?" on "zero".
export const Guess: React.FC<{ t: number; bPos: number; bZero: number }> = ({ t, bPos, bZero }) => <Svg>
  <QMark t={t} at={0} x={960} y={300} size={220} fs={false} />
  <StepGhost x={380} y={300} w={420} h={120} t={t} o={0.55} />
  <Link t={t} at={0.15} x0={600} y0={300} x1={820} y1={300} c={W(0.7)} bend={0.12} n={3} />
  <TickRing x={960} y={300} r={170} t={t} n={90} major={9} spin={-8} c={W(0.3)} />
  {(() => { const x = 960 + 240 * Math.sin(t * 2.1) * (1 - 0.5 * rp(t, bZero, 0.5)); return <g><line x1={x} x2={x} y1={628} y2={692} stroke={C.peach} strokeWidth={2.4} /><circle cx={x} cy={660} r={7} fill={C.peach} /></g>; })()}
  <g opacity={0.35 * (1 - rp(t, bPos, 0.3))}><rect x={1210} y={566} width={180} height={48} rx={24} fill="none" stroke={W(0.7)} strokeDasharray="4 6" /></g>
  <g opacity={0.35 * (1 - rp(t, bZero, 0.3))}><rect x={890} y={566} width={140} height={48} rx={24} fill="none" stroke={W(0.7)} strokeDasharray="4 6" /></g>
  <line x1={360} x2={1560} y1={660} y2={660} stroke={W(0.45)} strokeWidth={1.4} />
  {Array.from({ length: 13 }, (_, i) => <line key={i} x1={360 + i * 100} x2={360 + i * 100} y1={660} y2={i === 6 ? 640 : 652} stroke={W(i === 6 ? 0.8 : 0.35)} strokeWidth={i === 6 ? 2 : 1.2} />)}
  <Lb x={960} y={706} s="0" size={32} c={W(0.8)} />
  {t >= bPos && <Glow d="M970,660 L1560,660 M1536,646 L1560,660 L1536,674" c={POS} sw={2.4} e={rp(t, bPos, 0.5, EIO)} />}
  <g opacity={rp(t, bPos, 0.3)} transform={`translate(1300,590) scale(${pop(t, bPos)})`}><Pill x={0} y={0} s="positive?" size={34} bg={POS} /></g>
  <g opacity={rp(t, bZero, 0.3)} transform={`translate(960,590) scale(${pop(t, bZero)})`}><Pill x={0} y={0} s="zero?" size={34} /></g>
  {t >= bZero && <Rings x={960} y={660} t={t} at={bZero} c="#fff" R={160} n={2} />}
</Svg>;

// ── ans · BOOM: rings + rays at 0 and the ∞ (lemniscate) draws; "if infinitely fast" on "infinitely"; "+2.06 bps" (160 px) slams on "two"; "per trade" / "average".
const LEM = (x: number, y: number, a: number) => path(lemni(x, y, a));
export const Ans: React.FC<{ t: number; bInf: number; bTwo: number; bPer: number; bAvg: number }> = ({ t, bInf, bTwo, bPer, bAvg }) => {
  const pts = lemni(960, 250, 170); const ph = (t * 0.5) % 1; const [px, py] = pts[Math.floor(ph * (pts.length - 1))];
  return <Svg>
    <Rings x={960} y={470} t={t} at={0} c={POS} R={600} n={4} /><Rays x={960} y={470} t={t} at={0} c={POS} n={28} r0={120} r1={320} />
    <Glow d={LEM(960, 250, 170)} c={POS} sw={2.4} e={rp(t, 0, 0.8, EIO)} />
    <Stopwatch x={280} y={470} r={100} t={t} ph={t * 2.5} o={0.7} />
    <StepGhost x={1620} y={470} w={380} h={110} t={t} o={0.6} lag={10 + 6 * Math.sin(t * 3)} />
    {t > 0.8 && <g><circle cx={px} cy={py} r={14} fill={POS} fillOpacity={0.18} /><circle cx={px} cy={py} r={6} fill="#fff" /></g>}
    <g opacity={rp(t, bInf, 0.3)}><Lb x={960} y={376} s="if infinitely fast" size={34} c={W(0.8)} /></g>
    <g opacity={rp(t, bTwo - 0.05, 0.2)} transform={`translate(960,600) scale(${pop(t, bTwo)})`}><Big x={0} y={0} s={`+${SRC.decay[0][1].toFixed(2)} bps`} size={160} c={POS} /></g>
    {t >= bTwo && <Pulse x={960} y={550} t={t} at={bTwo} c={POS} R={520} />}
    <g opacity={rp(t, bPer, 0.3)}><Lb x={960} y={690} s="per trade" size={38} c="#fff" /></g>
    <g opacity={rp(t, bAvg, 0.3)} transform={`translate(960,780) scale(${pop(t, bAvg)})`}><Pill x={0} y={0} s="average" size={32} /></g>
  </Svg>;
};

// ── every / times · the 207 ticks (GOLD, dim) on the 24-h ring; the hand sweeps a full day on "every day"; CASH at {times}: ticks turn mint one by one
// from "two" and "207" lands on "seven" (holds 1.2 s). No multiplication shown.
export const Every207: React.FC<{ t: number; bDay: number; bTwo: number; bSeven: number }> = ({ t, bDay, bTwo, bSeven }) => {
  const fill = Math.round(count(t, bTwo, bSeven - bTwo, SRC.perDay)); const landed = t >= bSeven;
  return <Svg>
    <EventRing x={720} y={470} r={290} t={t} k={207} fill={fill} hand={rp(t, 0, bDay + 0.7, EIO)} />
    <g opacity={rp(t, 0, 0.3)}><Pill x={720} y={850} s="every day" size={32} /></g>
    <g opacity={rp(t, 0, 0.3)}><Pill x={720} y={100} s={`+${SRC.decay[0][1].toFixed(2)} bps`} size={40} bg={POS} /></g>
    {t >= bTwo && <Rings x={720} y={470} t={t} at={bTwo} c={POS} R={420} n={3} />}
    <g opacity={rp(t, bTwo, 0.3)} transform={`translate(1420,520) scale(${pop(t, bSeven)})`}><Big x={0} y={0} s={`${fill}`} size={150} c={landed ? POS : "#fff"} /></g>
    <g opacity={rp(t, bSeven, 0.3)}><Lb x={1420} y={596} s="times / day" size={36} c={W(0.8)} /></g>
  </Svg>;
};

// ── worry / which · the mint-filled ring breathes, "≈ free money" on "free"; a coral "!" ring on "which", pulsing on "worry".
export const Worry: React.FC<{ t: number; bFree: number; bWhich: number; bWorry: number }> = ({ t, bFree, bWhich, bWorry }) => {
  const w = rp(t, bWhich, 0.4, EIO);
  return <Svg>
    <g transform={`translate(560,470) scale(${0.7 + 0.015 * Math.sin(t * 3)}) translate(-560,-470)`}><EventRing x={560} y={470} r={290} t={t} k={207} fill={207} /></g>
    <g opacity={rp(t, 0, 0.3)}><Big x={560} y={548} s={`${SRC.perDay}`} size={72} c={POS} /></g>
    <g opacity={rp(t, 0.1, 0.3)} transform={`translate(560,150) scale(${pop(t, 0.1)})`}><Pill x={0} y={0} s={`+${SRC.decay[0][1].toFixed(2)} bps`} size={40} bg={POS} /></g>
    <Stopwatch x={1360} y={450} r={110} t={t} sp={0.5} o={0.4 * (1 - rp(t, bWhich - 0.2, 0.3))} />
    <g opacity={rp(t, bFree, 0.3)} transform={`translate(560,760) scale(${pop(t, bFree)})`}><Pill x={0} y={0} s="≈ free money" size={36} bg={POS} /></g>
    <Link t={t} at={bWhich} x0={780} y0={470} x1={1230} y1={455} c={NEG} bend={-0.18} n={3} />
    {w > 0 && <g opacity={w}><Glow d={circD(1360, 450, 120)} c={NEG} sw={2.4} e={w} /><Big x={1360} y={505} s="!" size={160} c={NEG} /></g>}
    {t >= bWorry && <Rings x={1360} y={450} t={t} at={bWorry} c={NEG} R={260} n={3} />}
  </Svg>;
};

// ── yes · a mint check ring on "yes"; a small StepPair window on "edge"; "edge = real" pill on "real".
export const Yes: React.FC<{ t: number; bYes: number; bEdge: number; bReal: number }> = ({ t, bYes, bEdge, bReal }) => <Svg>
  <TickRing x={960} y={400} r={190} t={t} n={120} major={10} spin={6} c={W(0.35)} e={rp(t, 0, 0.6, EIO)} />
  <Check x={960} y={400} r={150} e={c01((t - bYes) / 0.9)} />
  {t >= bYes && <Rings x={960} y={400} t={t} at={bYes + 0.4} c={POS} R={360} n={3} />}
  {/* carried: the mint 207-tick day ring (left) and the measured edge (right) */}
  <g transform={`translate(380,450) scale(0.62) translate(-380,-450)`}><EventRing x={380} y={450} r={290} t={t} k={207} fill={207} o={0.55} /></g>
  <g opacity={rp(t, 0, 0.3)} transform={`translate(1520,420) scale(${pop(t, bEdge)})`}><Big x={0} y={0} s={`+${SRC.decay[0][1].toFixed(2)} bps`} size={72} c={POS} /></g>
  <Link t={t} at={bEdge + 0.2} x0={1420} y0={450} x1={1110} y1={650} c={POS} bend={-0.15} n={3} />
  <g opacity={0.4 + 0.6 * rp(t, bEdge, 0.4)}><StepPair x={960} y={680} w={420} h={80} t={t} e={rp(t, 0, 0.6, EIO)} lag={70 + 8 * Math.sin(t * 2.5)} labels={false} /></g>
  <g opacity={rp(t, bReal, 0.3)} transform={`translate(960,140) scale(${pop(t, bReal)})`}><Pill x={0} y={0} s="edge = real" size={36} bg={POS} /></g>
</Svg>;

// ── lead / measure · leader (GOLD) and follower (white) dots orbit one circle, the follower a fixed phase behind; the mint sector between them is the gap;
// radial ruler ticks across it on "measure"; "the gap" on "gap".
export const LeadGap: React.FC<{ t: number; bLead: number; bFol: number; bMeas: number; bGap: number }> = ({ t, bLead, bFol, bMeas, bGap }) => {
  const cx = 960, cy = 470, r = 260, ph = 0.95; const aL = -1.9 + t * 0.42, aF = aL - ph; const P = (a: number, rr = r) => [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr] as const;
  const [lx, ly] = P(aL), [fx, fy] = P(aF); const sec = rp(t, bFol + 0.2, 0.5); const ms = rp(t, bMeas, 0.6, EIO); const am = (aL + aF) / 2; const [gx, gy] = P(am, r + 100);
  return <Svg>
    <TickRing x={cx} y={cy} r={r + 70} t={t} n={120} major={10} c={W(0.4)} spin={2} />
    <StepGhost x={1620} y={470} w={380} h={110} t={t} o={0.6} />
    <Stopwatch x={300} y={470} r={100} t={t} sp={0.6} o={0.6} />
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={W(0.25)} strokeWidth={1.4} strokeDasharray="2 8" />
    {sec > 0 && <path d={`M${cx},${cy} L${fx},${fy} A${r},${r} 0 0 1 ${lx},${ly} Z`} fill={POS} fillOpacity={0.12 * sec} stroke={POS} strokeOpacity={0.6 * sec} strokeWidth={1.6} />}
    {ms > 0 && Array.from({ length: 11 }, (_, i) => { const a = aF + (ph * i) / 10; const [x0, y0] = P(a, r + 8), [x1, y1] = P(a, r + (i % 5 === 0 ? 40 : 24)); return i / 10 <= ms ? <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke="#fff" strokeWidth={i % 5 === 0 ? 2 : 1.3} /> : null; })}
    <g opacity={0.45 + 0.55 * rp(t, bLead, 0.3)}><circle cx={lx} cy={ly} r={26} fill="none" stroke={GOLD} strokeOpacity={0.5} strokeWidth={1.4} /><circle cx={lx} cy={ly} r={11} fill={GOLD} />
      <Lb x={P(aL, r - 70)[0]} y={P(aL, r - 70)[1] + 10} s="leader" size={32} c={GOLD} /></g>
    <g opacity={0.3 + 0.7 * rp(t, bFol, 0.3)}><circle cx={fx} cy={fy} r={26} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={1.4} /><circle cx={fx} cy={fy} r={11} fill="#fff" />
      <Lb x={P(aF, r - 70)[0]} y={P(aF, r - 70)[1] + 10} s="follower" size={32} c="#fff" /></g>
    {t >= bLead && <Rings x={lx} y={ly} t={t} at={bLead} c={GOLD} R={160} n={2} />}
    {t >= bFol && <Rings x={fx} y={fy} t={t} at={bFol} c="#fff" R={160} n={2} />}
    <g opacity={rp(t, bGap, 0.3)}><Pill x={gx} y={gy} s="the gap" size={32} bg={POS} /></g>
  </Svg>;
};

// ── but · a big ∞ (lemniscate) draws, a packet races it (faster on "fast"); "infinitely fast" on "infinitely".
export const Inf: React.FC<{ t: number; bInf: number; bFast: number }> = ({ t, bInf, bFast }) => {
  const pts = lemni(960, 450, 420, 240); const sp = t < bFast ? 0.3 : 0.3 + 1.4 * rp(t, bFast, 0.6); const ph = (t * sp) % 1;
  const trail = Array.from({ length: 14 }, (_, k) => pts[Math.floor((((ph - k * 0.006) % 1) + 1) % 1 * (pts.length - 1))]);
  return <Svg>
    <TickRing x={960} y={450} r={470} t={t} n={180} major={15} c={W(0.18)} spin={6} />
    <Glow d={path(pts)} c={POS} sw={2.6} e={rp(t, 0, 1.0, EIO)} />
    <g opacity={rp(t, bInf, 0.3)}><Big x={960} y={250} s="Δt → 0" size={64} c={W(0.9)} /></g>
    {t > 1 && trail.map(([x, y], k) => <circle key={k} cx={x} cy={y} r={7 - k * 0.4} fill="#fff" opacity={1 - k / 14} />)}
    {t >= bFast && <Rays x={960} y={450} t={t} at={bFast} c={POS} n={24} r0={60} r1={200} />}
    <g opacity={rp(t, bInf, 0.3)} transform={`translate(960,760) scale(${pop(t, bInf)})`}><Pill x={0} y={0} s="infinitely fast" size={36} /></g>
    <Stopwatch x={260} y={450} r={110} t={t} ph={t * 0.6 + 2.2 * Math.max(0, t - bFast) ** 2} o={0.75} />
    <g opacity={rp(t, 0, 0.3)}><Big x={1640} y={470} s={`+${SRC.decay[0][1].toFixed(2)} bps`} size={60} c={POS} /></g>
  </Svg>;
};

// ── exist · "?" (full) at 0; a small ∞ below gets a coral strike on "doesn't" and fades dashed on "exist".
export const Exist: React.FC<{ t: number; bNot: number; bExist: number }> = ({ t, bNot, bExist }) => {
  const f = rp(t, bExist, 0.5);
  return <Svg>
    <QMark t={t} at={0} x={960} y={400} size={280} fs={false} />
    <TickRing x={960} y={380} r={200} t={t} n={120} major={10} spin={-5} c={W(0.3)} />
    <Stopwatch x={260} y={450} r={110} t={t} ph={0.25 + 0.04 * Math.sin(t * 9) * (1 - rp(t, bNot, 0.4))} o={0.75} />
    <g opacity={1 - 0.55 * rp(t, bNot, 0.4)}><Big x={1640} y={470} s={`+${SRC.decay[0][1].toFixed(2)} bps`} size={60} c={POS} /></g>
    <g opacity={rp(t, bNot, 0.4)}><rect x={1480} y={400} width={320} height={96} rx={14} fill="none" stroke={NEG} strokeWidth={2} strokeDasharray="6 7" /></g>
    <g opacity={1 - 0.6 * f}>{f > 0 ? <path d={LEM(960, 770, 170)} fill="none" stroke={POS} strokeWidth={2.2} strokeDasharray="6 9" /> : <Glow d={LEM(960, 770, 170)} c={POS} sw={2.2} />}</g>
    <Strike x0={760} y0={820} x1={1160} y1={720} e={rp(t, bNot, 0.3, EIO)} sw={5} />
    <g opacity={rp(t, bExist, 0.3)} transform={`translate(1250,790) scale(${pop(t, bExist)})`}><Big x={0} y={0} s="Δt > 0" size={60} c={NEG} a="start" /></g>
  </Svg>;
};
