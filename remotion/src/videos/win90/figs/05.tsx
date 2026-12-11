// WIN90 v1 · 05_coin — ROUND 3: the coin. Same 5/25 bracket, random minute + random direction, 200,000 times → CoinField 83.0 % + bars TO SCALE on a 75–85 axis
// (pivots 81.3 coral · random 83.0 LILAC · break-even 83.3 gold); the coin beat the levels; "83% isn't skill, it's geometry" (seal); target 5× closer → 5 of 6;
// the brackets table (SRC.coin + SRC.brackets: 10/50 · 2/10 · 5/5 · 25/5), pivots coral (all below break-even), random LILAC; toll booth; hook payoff shape + "?".
// Every printed number comes from SRC / the narration. Dot fields, coin, seal, gate = schematic geometry (no values).
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, LILAC, POS, NEG, C, display, Pulse, Link, TickRing, count, fmtN, arc, rng, Bracket, CoinField, pc, MINUS, money, Glow, path } from "../motifs";
import { Ladder, QMark } from "../story";
import { Ck, Stamp, PillS, LbS, Halo } from "../../knew/figs/03";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { spr, on, gl, payoff } from "./06";
import { SRC } from "../data";

const K = SRC.coin, M = SRC.math, BR = SRC.brackets;

/** A coin (LILAC) that spins (ellipse squash) at (x,y). */
const Coin: React.FC<{ x: number; y: number; r?: number; t: number; o?: number; spin?: number }> = ({ x, y, r = 80, t, o = 1, spin = 3.2 }) => { const sx = Math.max(0.08, Math.abs(Math.cos(t * spin)));
  return <g opacity={o} transform={`translate(${x},${y})`}>
    <ellipse rx={r * sx} ry={r} fill="rgba(4,9,13,0.6)" stroke={LILAC} strokeWidth={3} />
    <ellipse rx={r * 0.78 * sx} ry={r * 0.78} fill="none" stroke={LILAC} strokeOpacity={0.5} strokeWidth={1.6} strokeDasharray="4 6" />
  </g>; };

// ═════════ s3 · BIG REVEAL: the ladder lights ROUND 3 (The coin); a coin spins in on "coin".  b = [coin]
export const Round05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <>
  <Ladder t={t} step={3}>
  </Ladder>
  <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
    {t < 0.9 && <Rings x={600} y={500} t={t} at={0} c={LILAC} R={420} n={3} />}
    {t >= b[0] && <g transform={`translate(1600,880) scale(${spr(t, b[0]) * 0.5})`}><Coin x={0} y={0} r={90} t={t} /></g>}
    {t >= b[0] && <Rings x={1600} y={880} t={t} at={b[0]} c={LILAC} R={200} n={2} />}
  </svg>
</>;

// ═════════ same WHOOSH_TICK: the 5/25 bracket (to scale) grows: target on "five", stop on "twenty-five"; rand COIN: a coin flips, a LILAC entry dot hops along the level;
// min TICK: the coin ring becomes a 60-tick minute dial whose hand jumps; dir WHOOSH: a direction arrow flips up/down.  b = [five, twentyFive, rand, random, min, dir]
export const Setup05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [b5, b25, bRa, bRw, bMi, bDi] = b; const BX = 260, BW = 720, LY = 330; const RX = 1540, RY = 400;
  const hop = Math.floor(Math.max(0, t - bRa) / 0.45); const r = rng(500 + hop); const ex = BX + 60 + r() * (BW - 120); const up = r() > 0.5;
  const hand = Math.floor(Math.max(0, t - bMi) / 0.35); const ha = rng(77 + hand)(); const dirUp = Math.floor(Math.max(0, t - bDi) / 0.4) % 2 === 0;
  return <Svg>
    <TickRing x={620} y={480} r={430} t={t} n={140} major={10} o={0.15} spin={2} />
    {t < 0.8 && <Rings x={620} y={330} t={t} at={0} c="#fff" R={560} n={2} />}
    <Bracket t={t} x={BX} y={LY} w={BW} ppp={11} at={b5 - 0.25} d={(b25 - b5) / 1.3 + 0.1} $tp={money(M.win$)} $sl={money(M.lose$)} />
    <PillS x={620} y={150} s="same bracket" size={36} k={spr(t, 0.05)} t={t} />
    {t >= bRa && <g>
      <circle cx={ex} cy={LY} r={13} fill={LILAC} />
      <circle cx={ex} cy={LY} r={24 + 6 * Math.sin(t * 6)} fill="none" stroke={LILAC} strokeOpacity={0.6} strokeWidth={2} />
      {t >= bDi && <path d={up ? `M${ex},${LY - 30} V${LY - 90} M${ex - 14},${LY - 74} L${ex},${LY - 90} L${ex + 14},${LY - 74}` : `M${ex},${LY + 30} V${LY + 90} M${ex - 14},${LY + 74} L${ex},${LY + 90} L${ex + 14},${LY + 74}`} fill="none" stroke={LILAC} strokeWidth={3} strokeLinecap="round" />}
    </g>}
    {/* the coin / minute dial / direction */}
    <g opacity={on(t, bRa - 0.1)}>
      <TickRing x={RX} y={RY} r={190} t={t} n={60} major={5} c={LILAC} o={t >= bMi ? 0.8 : 0.35} spin={t >= bMi ? 0 : 6} />
      {t < bMi ? <Coin x={RX} y={RY} r={120} t={t} spin={6} />
        : <g><circle cx={RX} cy={RY} r={150} fill="rgba(4,9,13,0.5)" stroke={LILAC} strokeWidth={2.4} />
          <line x1={RX} y1={RY} x2={RX + Math.sin(ha * Math.PI * 2) * 130} y2={RY - Math.cos(ha * Math.PI * 2) * 130} stroke="#fff" strokeWidth={3.4} strokeLinecap="round" />
          <circle cx={RX} cy={RY} r={8} fill="#fff" /></g>}
      {t >= bDi && <g transform={`translate(${RX + 260},${RY}) scale(${spr(t, bDi)})`}><path d={dirUp ? "M0,50 V-50 M-22,-28 L0,-50 L22,-28" : "M0,-50 V50 M-22,28 L0,50 L22,28"} fill="none" stroke={LILAC} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>}
    </g>
    {t >= bRa && t < bRa + 0.8 && <Rings x={RX} y={RY} t={t} at={bRa} c={LILAC} R={320} n={2} />}
    {t >= bMi && t < bMi + 0.8 && <Halo x={RX} y={RY} t={t} at={bMi} c={LILAC} r0={200} R={100} />}
    <PillS x={RX} y={650} s="random entries" size={34} bg={LILAC} k={spr(t, bRw)} t={t} />
    <PillS x={RX} y={725} s="random minute" size={34} k={spr(t, bMi)} t={t} />
    <PillS x={RX} y={800} s="random direction" size={34} k={spr(t, bDi)} t={t} />
  </Svg>;
};

// bars TO SCALE on the 75–85 axis (pivots 81.3 · random 83.0 · break-even 83.3)
const BARS: [string, number, string][] = [["pivots", K.pivots, NEG], ["random", K.random, LILAC], ["break-even", K.be, GOLD]];
const Bars: React.FC<{ t: number; at: number; x: number; y: number; w: number; gap?: number; o?: number; crack?: number }> = ({ t, at, x, y, w, gap = 110, o = 1, crack = 0 }) => {
  const X = (v: number) => x + ((v - 75) / 10) * w; const ax = rp(t, at - 0.2, 0.5, EIO);
  return <g opacity={o * c01(ax * 2)}>
    <line x1={x} x2={x} y1={y - 60} y2={y + gap * 2 + 60} stroke={W(0.6)} strokeWidth={2} />
    {[75, 80, 85].map((v) => <g key={v}><line x1={X(v)} x2={X(v)} y1={y + gap * 2 + 50} y2={y + gap * 2 + 64} stroke={W(0.6)} strokeWidth={2} />
      <text x={X(v)} y={y + gap * 2 + 100} textAnchor="middle" fill={W(0.6)} fontFamily={display} fontSize={28}>{`${v}%`}</text></g>)}
    <line x1={X(K.be)} x2={X(K.be)} y1={y - 70} y2={y + gap * 2 + 50} stroke={GOLD} strokeWidth={1.6} strokeDasharray="5 6" opacity={0.7} />
    {BARS.map(([s, v, c], i) => { const e = rp(t, at + i * 0.15, 0.7, EIO); const yy = y + i * gap;
      return <g key={s}>
        <text x={x - 20} y={yy + 10} textAnchor="end" fill={c} fontFamily={display} fontSize={30}>{s}</text>
        <rect x={x} y={yy - 24} width={(X(v) - x) * e} height={48} fill={c} fillOpacity={0.25} stroke={c} strokeWidth={2.2} />
        <text x={X(v) + 16} y={yy + 16} fill={c} fontFamily={display} fontSize={46} fontWeight={300} opacity={c01((e - 0.8) * 5)}>{pc(v, 1)}</text>
      </g>; })}
    {crack > 0 && <g opacity={c01(crack * 3)}>{[[0, 0, 60, -22, 120, 8, 190, -14], [60, -22, 80, -50], [120, 8, 150, 34]].map((p, j) => { const pts: [number, number][] = []; for (let k = 0; k < p.length; k += 2) pts.push([x + 60 + p[k] * crack, y + p[k + 1]]);
      return <path key={j} d={path(pts)} fill="none" stroke="#fff" strokeWidth={2.4} strokeLinejoin="round" />; })}</g>}
  </g>;
};

// ═════════ n200 ROLL 1.2 s: "200,000" random trades (the CoinField sits dim); pred TENSION: "?" over the field; r830 RISER→REVEAL: the field flips (83.0 % mint),
// "83.0%" LILAC + bars TO SCALE 81.3 / 83.0 / 83.3; beat GLASS_CRACK: the pivots bar cracks, "coin beat the levels"; took PILL_DOWN: "no edge added" + coral arrow random→pivots;
// away TAPESTOP: "one taken away"; joke POP: a coin + a struck chart glyph, "never saw a chart".
// b = [times, pred, r830, eightyThree, beat, took, edge, away, joke, chart]
export const Coin05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bTi, bPr, bR, b83, bBe, bTo, bEd, bAw, bJo, bCh] = b; const v = Math.round(count(t, 0, 1.2, K.trades)); const FX = 520, FY = 450, BXx = 1120, BY = 470, BW = 560;
  const fd = rp(t, bBe - 0.2, 0.5, EIO); const crack = rp(t, bBe, 0.3, EIO); const sh = shake(t, bBe, 10);
  const slot = t < bTo ? 0 : t < bAw ? 1 : t < bJo ? 2 : 3; const sk = (at: number) => spr(t, at);
  return <Svg>
    <CoinField t={t} x={FX} y={FY} R={300} n={240} win={K.random / 100} at={bR} d={1.1} e={rp(t, 0, 0.6)} label="random entries" />
    {t < bR && t >= bPr && <g opacity={0.9}><QMark t={t} at={bPr} x={FX} y={FY - 20} size={260} fs={false} /></g>}
    {t >= bR && <><Rings x={FX} y={FY} t={t} at={bR} c={POS} R={520} n={3} /><Rays x={FX} y={FY} t={t} at={bR + 1.1} c={POS} n={22} r0={340} r1={140} /></>}
    {/* counter + 83.0 */}
    <g opacity={1 - fd}>
      <Big x={1400} y={200} s={fmtN(v)} size={100} c={t >= 1.2 ? "#fff" : W(0.85)} />
      <Lb x={1400} y={250} s="random trades" size={30} c={W(0.75)} o={on(t, 0.3)} />
      {t >= 1.2 && t < 2.4 && <Halo x={1400} y={170} t={t} at={1.2} r0={290} R={90} />}
      <PillS x={1400} y={310} s="guess" size={32} k={spr(t, bPr) * (t < b83 - 0.15 ? 1 : 0)} t={t} />
      {t >= b83 - 0.1 && <g transform={`translate(1400,${380}) scale(${spr(t, b83 - 0.1)})`}><Big x={0} y={0} s={pc(K.random, 1)} size={100} c={LILAC} /></g>}
    </g>
    {t < bR + 0.2 && Array.from({ length: 18 }, (_, j) => { const ph = ((t * 1.3) + j / 18) % 1; return <circle key={j} cx={lerp(1300, FX + 120 - (j % 5) * 60, ph)} cy={lerp(220, FY - 180 + (j % 6) * 70, ph)} r={5} fill={LILAC} opacity={(1 - ph) * c01(t * 4) * (1 - rp(t, bR, 0.2))} />; })}
    {t < bR && <Pulse x={FX} y={FY} t={t} at={0} c={LILAC} R={320} n={3} />}
    <g transform={`translate(${sh},0)`}><Bars t={t} at={bR + 0.2} x={BXx} y={BY} w={BW} crack={crack} /></g>
    {t >= bBe && t < bBe + 0.5 && <Rings x={BXx + 200} y={BY} t={t} at={bBe} c="#fff" R={260} n={2} />}
    {/* the pill slot (top right) */}
    <g opacity={fd}>
      {slot === 0 && <PillS x={1400} y={260} s="coin beat the levels" size={38} bg={LILAC} k={sk(bBe)} t={t} />}
      {slot === 1 && <PillS x={1400} y={260} s="no edge added" size={38} k={sk(bTo)} t={t} />}
      {slot === 2 && <PillS x={1400} y={260} s="one taken away" size={38} bg={NEG} k={sk(bAw)} t={t} />}
      {slot === 3 && <g><g transform={`translate(1260,250) scale(${sk(bJo)})`}><Coin x={0} y={0} r={60} t={t} /></g>
        <g transform={`translate(1460,250) scale(${sk(bJo + 0.15)})`}><rect x={-60} y={-46} width={120} height={92} rx={10} fill="rgba(4,9,13,0.6)" stroke={W(0.7)} strokeWidth={2} />
          <path d="M-44,26 L-20,-4 L4,12 L40,-28" fill="none" stroke={W(0.7)} strokeWidth={2.4} />
          <line x1={-70} y1={56} x2={70} y2={-56} stroke={NEG} strokeWidth={5} strokeLinecap="round" opacity={rp(t, bCh - 0.1, 0.3)} /></g>
        <PillS x={1360} y={360} s="never saw a chart" size={34} k={sk(bJo + 0.3)} t={t} /></g>}
    </g>
    {t >= bTo && <g opacity={on(t, bEd - 0.3)}>
      {(() => { const X = (vv: number) => BXx + ((vv - 75) / 10) * BW; const x1 = X(K.random), x0 = X(K.pivots); const y = BY + 2 * 110 + 160;
        return <g><path d={`M${x1},${y} H${x0}`} stroke={NEG} strokeWidth={3} /><path d={`M${x0 + 16},${y - 12} L${x0},${y} L${x0 + 16},${y + 12}`} fill="none" stroke={NEG} strokeWidth={3} />
          <line x1={x1} x2={x1} y1={y - 16} y2={y + 16} stroke={LILAC} strokeWidth={3} /></g>; })()}
    </g>}
    {t >= bAw && <Pulse x={BXx + 300} y={BY} t={t} at={bAw} c={NEG} R={200} n={2} />}
    {t >= bJo && t < bJo + 0.6 && <Rings x={1360} y={250} t={t} at={bJo} c={LILAC} R={240} n={2} />}
  </Svg>;
};

// ═════════ geo TRANSITION: a lens ring + "the trick"; geom SEAL_PRESS: a seal ring presses with "83%" inside; "skill" pill struck; "geometry" mint pill + an inscribed triangle draws.
// b = [trick, geom, skill, geometry]
export const Geo05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bTr, bGm, bSk, bGe] = b; const X = 960, Y = 440; const press = rp(t, bGm, 0.25, EIO); const ps = t < bGm ? 0 : lerp(1.7, 1, press);
  const tri = rp(t, bGe, 0.8, EIO); const P3 = [0, 1, 2].map((k) => [X + Math.cos(-Math.PI / 2 + k * 2.0944) * 400, Y + Math.sin(-Math.PI / 2 + k * 2.0944) * 400] as [number, number]);
  return <Svg>
    <TickRing x={X} y={Y} r={360} t={t} n={120} major={10} o={0.35} spin={4} e={rp(t, 0, 0.7)} />
    {t < bGm && <g><circle cx={X} cy={Y} r={230 + 8 * Math.sin(t * 3)} fill="none" stroke={C.peach} strokeWidth={2.2} strokeDasharray="8 8" /><QMark t={t} at={0.1} x={X} y={Y - 30} size={220} fs={false} /></g>}
    <PillS x={X} y={110} s="the trick" size={38} k={spr(t, bTr)} t={t} />
    {t >= bGm && <g transform={`translate(${X},${Y}) scale(${ps})`} opacity={c01(press * 3)}>
      <circle r={240} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={3} />
      <circle r={222} fill="none" stroke="#fff" strokeOpacity={0.4} strokeWidth={1.4} />
      {Array.from({ length: 48 }, (_, i) => { const a = (i / 48) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * 196} y1={Math.sin(a) * 196} x2={Math.cos(a) * 210} y2={Math.sin(a) * 210} stroke="#fff" strokeWidth={1.6} />; })}
      <Big x={0} y={50} s="83%" size={160} />
    </g>}
    {t >= bGm && <><Rings x={X} y={Y} t={t} at={bGm + 0.2} c="#fff" R={520} n={3} /><Rays x={X} y={Y} t={t} at={bGm + 0.2} c="#fff" n={24} r0={260} r1={160} /></>}
    {tri > 0 && <Glow d={path([...P3, P3[0]])} c={POS} sw={2.4} e={tri} o={0.8} />}
    {tri > 0 && P3.map((p, k) => <circle key={k} cx={p[0]} cy={p[1]} r={9 * tri} fill={POS} />)}
    <PillS x={X - 330} y={790} s="skill" size={44} k={spr(t, bSk - 0.3)} t={t} />
    {t >= bSk && <line x1={X - 420} y1={800} x2={lerp(X - 420, X - 240, rp(t, bSk, 0.3, EIO))} y2={780} stroke={NEG} strokeWidth={6} strokeLinecap="round" />}
    <PillS x={X + 300} y={790} s="geometry" size={48} bg={POS} k={spr(t, bGe)} t={t} />
    {t >= bGe && <Pulse x={X + 300} y={790} t={t} at={bGe} c={POS} R={220} n={2} />}
  </Svg>;
};

// ═════════ closer WHOOSH_SLOW: the bracket TO SCALE with distance arrows "5" vs "25" + "5× closer"; fivesix POP_BUBBLE_MULTI: 6 dots pop, 5 turn mint, 1 coral ("5 of 6");
// nomatter IMPACT_SOFT: a shock ring + "no matter what"; free PILL_UP: "win rate: free" (mint); cost CASH_REGISTER: "$50" bill drops on the stop band, "$" ticks + "the bill".
// b = [closer, stop, fivesix, first, five, six, nomatter, free, cost, bill]
export const Closer05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bCl, bSt, bFs, bFi, bFv, bSx, bNm, bFr, bCo, bBi] = b; const BX = 300, BW = 620, LY = 330, PPP = 11; const DX = BX + BW + 60;
  return <Svg>
    <Bracket t={t} x={BX} y={LY} w={BW} ppp={PPP} at={0} d={0.6} lab={false} />
    {t < 0.8 && <Rings x={BX + BW / 2} y={LY} t={t} at={0} c="#fff" R={500} n={2} />}
    {/* distance arrows */}
    <g opacity={on(t, 0.3)}>
      <path d={`M${DX},${LY} V${LY - 5 * PPP}`} stroke={POS} strokeWidth={3} /><path d={`M${DX - 10},${LY - 5 * PPP + 12} L${DX},${LY - 5 * PPP} L${DX + 10},${LY - 5 * PPP + 12}`} fill="none" stroke={POS} strokeWidth={3} />
      <Lb x={DX + 24} y={LY - 14} s="5" size={44} c={POS} a="start" />
    </g>
    <g opacity={on(t, bSt - 0.2)}>
      <path d={`M${DX + 90},${LY} V${LY + 25 * PPP}`} stroke={NEG} strokeWidth={3} /><path d={`M${DX + 80},${LY + 25 * PPP - 12} L${DX + 90},${LY + 25 * PPP} L${DX + 100},${LY + 25 * PPP - 12}`} fill="none" stroke={NEG} strokeWidth={3} />
      <Lb x={DX + 114} y={LY + 150} s="25" size={44} c={NEG} a="start" />
    </g>
    <PillS x={BX + BW / 2} y={110} s="target 5× closer" size={40} bg={POS} k={spr(t, bCl)} t={t} />
    {/* 6 dots: 5 mint, 1 coral */}
    {Array.from({ length: 6 }, (_, i) => { const x = 1240 + i * 100, y = 330; const e = spr(t, bFs + i * 0.07);
      const st = i < 5 ? rp(t, bFi + 0.1 + i * ((bFv - bFi) / 5), 0.2) : rp(t, bSx, 0.2); const c = i < 5 ? POS : NEG;
      return <g key={i} transform={`translate(${x},${y}) scale(${e})`}><circle r={34} fill={c} fillOpacity={0.3 * st} stroke={st > 0.5 ? c : W(0.5)} strokeWidth={2.4} />
        {st > 0.5 && (i < 5 ? <path d="M-12,1 L-3,10 L13,-8" fill="none" stroke={c} strokeWidth={3.4} strokeLinecap="round" /> : <path d="M-10,-10 L10,10 M10,-10 L-10,10" stroke={c} strokeWidth={3.4} strokeLinecap="round" />)}</g>; })}
    {t >= bSx && <g transform={`translate(1490,${530}) scale(${spr(t, bSx)})`}><Big x={0} y={0} s="5 of 6" size={110} /></g>}
    {t >= bSx && t < bSx + 1 && <Halo x={1490} y={490} t={t} at={bSx} r0={220} R={100} />}
    {t >= bNm && <><Rings x={960} y={450} t={t} at={bNm} c="#fff" R={900} n={2} /></>}
    <PillS x={1490} y={630} s="no matter what" size={36} k={spr(t, bNm)} t={t} />
    <PillS x={BX + BW / 2} y={200} s="win rate: free" size={36} bg={POS} k={spr(t, bFr)} t={t} />
    {t >= bFr && <Pulse x={BX + BW / 2} y={LY - 30} t={t} at={bFr} c={POS} R={200} n={2} />}
    {t >= bCo && <g transform={`translate(${BX + BW / 2},${lerp(LY - 60, LY + 25 * PPP + 70, rp(t, bCo, 0.35, EIO))}) scale(${spr(t, bCo)})`}>
      <rect x={-90} y={-44} width={180} height={88} rx={10} fill="rgba(4,9,13,0.7)" stroke={NEG} strokeWidth={2.6} />
      <text y={18} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={52} fontWeight={300}>{money(M.lose$)}</text></g>}
    {t >= bCo && Array.from({ length: 6 }, (_, j) => { const ph = ((t - bCo) * 0.8 + j / 6) % 1; return <text key={j} x={BX + 60 + j * 100} y={lerp(LY + 60, LY + 25 * PPP - 10, ph)} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={30} opacity={Math.sin(ph * Math.PI) * 0.8}>$</text>; })}
    <PillS x={1490} y={760} s="the bill" size={40} bg={NEG} k={spr(t, bBi - 0.2)} t={t} />
    {t >= bCo + 0.35 && t < bCo + 1.2 && <Halo x={BX + BW / 2} y={LY + 25 * PPP + 70} t={t} at={bCo + 0.35} c={NEG} r0={110} R={100} />}
  </Svg>;
};

// ═════════ maybe WHOOSH_TICK → the brackets table. Row 0 = 5/25 (81.3 / 83.0 / 83.3, reference); rows from SRC.brackets land on their cues:
// t10/w828/be833 · slow "losing, slower" · t2/w733 · noise GLITCH "1 tick decides" · t55 COIN/w436/r472 · t25/w163/be167; pivots coral (below break-even), random LILAC, be gold.
// every STAMP "≤ break-even" under the pivots column; randw GLASS_CRACK: random column boxed LILAC + checks (random ≥ pivots on every row) + crack on the pivots column.
// b = [t10, w828, be833, slow, t2, w733, noise, decides, t55, w436, r472, t25, reverse, w163, be167, every, randw, beat]
const ROWS = [{ tp: SRC.claim.tp, sl: SRC.claim.sl, pivots: K.pivots, random: K.random, be: K.be }, ...BR];
export const Table05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [b10, b828, b833, bSl, b2, b733, bNo, bDe, b55, b436, b472, b25, bRv, b163, b167, bEv, bRw, bBt] = b;
  // per row: [label, pivots, random, be, note-at]
  const AT: [number, number, number, number][] = [[0, 0.2, 0.35, 0.5], [b10, b828, b828 + 0.6, b833], [b2, b733, b733 + 0.6, b733 + 1.1], [b55, b436, b472, b472 + 0.6], [b25, b163, b167 + 0.5, b167]];
  const NOTE: [string, number, string?][] = [["reference", 0.8], ["losing, slower", bSl, NEG], ["1 tick decides", bDe], ["a coin toss", b55 + 0.5, LILAC], ["the reverse", bRv]];
  const Y = (i: number) => 280 + i * 110; const CP = 830, CR = 1110, CB = 1390; const gx = gl(t, bNo, 16);
  const cr = rp(t, bRw, 0.35, EIO);
  return <Svg>
    <TickRing x={960} y={480} r={470} t={t} n={160} major={10} o={0.12} spin={2} />
    {t < 0.8 && <Rings x={960} y={180} t={t} at={0} c="#fff" R={600} n={2} />}
    <PillS x={420} y={110} s="wrong setting?" size={36} k={spr(t, 0.1)} t={t} />
    {/* header */}
    {[["target / stop", 380, W(0.7)], ["pivots", CP, NEG], ["random", CR, LILAC], ["break-even", CB, GOLD]].map(([s, x, c], i) =>
      <text key={i} x={x as number} y={195} textAnchor="middle" fill={c as string} fontFamily={display} fontSize={30} letterSpacing="0.04em" opacity={on(t, 0.1 + i * 0.1)}>{s as string}</text>)}
    <line x1={140} x2={1560} y1={220} y2={220} stroke={W(0.35)} strokeWidth={1.4} opacity={on(t, 0.2)} />
    {/* column boxes (every / randw) */}
    {t >= bEv && <rect x={CP - 120} y={228} width={240} height={Y(4) - 228 + 46} rx={16} fill="none" stroke={NEG} strokeWidth={2.4} opacity={on(t, bEv)} />}
    {t >= bRw && <rect x={CR - 120} y={228} width={240} height={Y(4) - 228 + 46} rx={16} fill={LILAC} fillOpacity={0.08} stroke={LILAC} strokeWidth={2.6} opacity={on(t, bRw)} />}
    {ROWS.map((r, i) => { const [aL, aP, aR, aB] = AT[i]; const k = spr(t, aL); if (k <= 0) return null; const y = Y(i); const jx = i === 2 ? gx : 0; const dim = i === 0 && t >= b10 ? 0.55 : 1;
      const tp = r.tp, sl = r.sl; const pp = 1.5;
      return <g key={i} opacity={c01(k * 2) * dim} transform={`translate(${jx},0)`}>
        {/* mini bracket to scale */}
        <g transform={`translate(190,${y})`}>
          <rect x={-40} y={-tp * pp} width={80} height={tp * pp} fill={POS} fillOpacity={0.3} stroke={POS} strokeWidth={1.4} />
          <rect x={-40} y={0} width={80} height={sl * pp} fill={NEG} fillOpacity={0.25} stroke={NEG} strokeWidth={1.4} />
          <line x1={-50} x2={50} y1={0} y2={0} stroke="#fff" strokeWidth={2} />
        </g>
        <text x={380} y={y + 16} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={44} fontWeight={300}>{`+${tp} / ${MINUS}${sl}`}</text>
        <g opacity={on(t, aP)} transform={`translate(${CP},${y + 16}) scale(${spr(t, aP)})`}><text textAnchor="middle" fill={NEG} fontFamily={display} fontSize={48} fontWeight={300}>{pc(r.pivots, 1)}</text></g>
        <g opacity={on(t, aR)} transform={`translate(${CR},${y + 16}) scale(${spr(t, aR)})`}><text textAnchor="middle" fill={LILAC} fontFamily={display} fontSize={48} fontWeight={300}>{pc(r.random, 1)}</text></g>
        <g opacity={on(t, aB)} transform={`translate(${CB},${y + 16}) scale(${spr(t, aB)})`}><text textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={48} fontWeight={300}>{pc(r.be, 1)}</text></g>
        {t >= bRw && <Ck x={CR + 135} y={y} r={18} e={spr(t, bRw + 0.1 + i * 0.12)} c={LILAC} />}
      </g>; })}
    {/* row hits */}
    {AT.slice(1).map(([aL, aP], j) => <g key={j}>{t >= aL && t < aL + 0.7 && <Rings x={380} y={Y(j + 1)} t={t} at={aL} c="#fff" R={200} n={2} />}{t >= aP && t < aP + 0.8 && <Halo x={CP} y={Y(j + 1)} t={t} at={aP} c={NEG} r0={90} R={70} />}</g>)}
    {t >= b833 && t < b833 + 0.8 && <Halo x={CB} y={Y(1)} t={t} at={b833} c={GOLD} r0={90} R={70} />}
    {t >= b167 && t < b167 + 0.8 && <Halo x={CB} y={Y(4)} t={t} at={b167} c={GOLD} r0={90} R={70} />}
    {t >= b472 && t < b472 + 0.8 && <Halo x={CR} y={Y(3)} t={t} at={b472} c={LILAC} r0={90} R={70} />}
    {/* notes column */}
    {NOTE.map(([s, at, bg], i) => <PillS key={i} x={1700} y={Y(i)} s={s} size={30} bg={bg} k={spr(t, at) * (i === 0 && t >= b10 ? 0.0001 : 1)} t={t} />)}
    {t >= b55 && t < b55 + 2.2 && <g transform={`translate(1700,${Y(3) - 80})`}><Coin x={0} y={0} r={34} t={t} spin={7} /></g>}
    {/* stamps */}
    <Stamp x={CP} y={Y(4) + 120} s="≤ break-even" t={t} at={bEv} size={40} />
    {t >= bEv && <Rings x={CP} y={Y(4) + 120} t={t} at={bEv} c={NEG} R={260} n={2} />}
    {t >= bRw && <PillS x={CR + 260} y={Y(4) + 120} s="random ≥ pivots" size={34} bg={LILAC} k={spr(t, bBt)} t={t} />}
    {cr > 0 && <g opacity={0.85}>{[[-112, -60, -88, -10, -110, 50, -84, 120, -108, 200], [-88, -10, -70, 10], [-110, 50, -132, 70], [-84, 120, -66, 140]].map((p, j) => {
      const pts: [number, number][] = []; for (let q = 0; q < p.length; q += 2) pts.push([CP + p[q] * cr, Y(2) + p[q + 1] * cr]); return <path key={j} d={path(pts)} fill="none" stroke="#fff" strokeWidth={2} strokeLinejoin="round" />; })}</g>}
    {t >= bRw && t < bRw + 0.6 && <Rings x={CP} y={Y(2)} t={t} at={bRw} c="#fff" R={300} n={2} />}
  </Svg>;
};

// ═════════ booth IMPACT_METAL: a toll gate (ring of "$" ticks + a barrier arm) slams in; "no magic setting" (magic); "just geometry" (geometry) linked from the 5/25 glyph;
// toll CASH_REGISTER: the arm drops, a "$" coin falls through, "toll booth".  b = [magic, geometry, toll, booth]
export const Toll05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bMa, bGe, bTo, bBo] = b; const GX = 1180, GY = 450; const s = slam(t, 0) || 1; const arm = t < bTo ? -70 : lerp(-70, 0, rp(t, bTo, 0.25, EIO));
  const coin = rp(t, bTo + 0.1, 0.6, EIO);
  return <Svg>
    <g transform={`translate(${GX},${GY}) scale(${s}) translate(${-GX},${-GY})`}>
      <TickRing x={GX} y={GY} r={260} t={t} n={60} major={5} c={W(0.6)} o={0.8} spin={8} />
      {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2 + t * 0.2; return <text key={i} x={GX + Math.cos(a) * 320} y={GY + Math.sin(a) * 320 + 10} textAnchor="middle" fill={t >= bTo ? NEG : W(0.5)} fontFamily={display} fontSize={30}>$</text>; })}
      <rect x={GX - 160} y={GY - 20} width={40} height={220} rx={8} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.4} />
      <g transform={`rotate(${arm} ${GX - 140} ${GY})`}><rect x={GX - 140} y={GY - 14} width={320} height={28} rx={14} fill="rgba(4,9,13,0.6)" stroke={NEG} strokeWidth={2.6} />
        {[0, 1, 2, 3].map((k) => <rect key={k} x={GX - 110 + k * 75} y={GY - 14} width={34} height={28} fill={NEG} fillOpacity={0.5} />)}</g>
    </g>
    {t < 0.9 && <><Rings x={GX} y={GY} t={t} at={0} c="#fff" R={520} n={3} /><Rays x={GX} y={GY} t={t} at={0} c="#fff" n={20} r0={300} r1={140} /></>}
    {coin > 0 && coin < 1 && <g transform={`translate(${GX + 40},${lerp(GY - 300, GY + 160, coin)})`}><circle r={30} fill="rgba(4,9,13,0.7)" stroke={GOLD} strokeWidth={2.6} /><text y={11} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={32}>$</text></g>}
    {t >= bTo && <Pulse x={GX} y={GY + 160} t={t} at={bTo + 0.6} c={NEG} R={220} n={2} />}
    {/* the bracket glyph = the geometry */}
    <g transform="translate(420,330)" opacity={on(t, 0.1)}>
      <rect x={-140} y={-5 * 9} width={280} height={5 * 9} fill={POS} fillOpacity={0.25} stroke={POS} strokeWidth={2} />
      <rect x={-140} y={0} width={280} height={25 * 9} fill={NEG} fillOpacity={0.2} stroke={NEG} strokeWidth={2} />
      <line x1={-160} x2={160} y1={0} y2={0} stroke="#fff" strokeWidth={3} />
    </g>
    <PillS x={420} y={150} s="no magic setting" size={38} k={spr(t, bMa)} t={t} />
    <PillS x={420} y={680} s="just geometry" size={40} bg={POS} k={spr(t, bGe)} t={t} />
    {t >= bGe && <Link x1={580} y1={680} x2={GX - 270} y2={GY + 120} t={t} at={bGe} d={0.4} c={POS} />}
    <PillS x={GX} y={830} s="toll booth" size={40} bg={NEG} k={spr(t, bBo - 0.2)} t={t} />
  </Svg>;
};

// ═════════ hook RISER→: the payoff shape of the bet (concave, coral; shape only) + "?".  b = [shape]
export const Hook05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <Svg>
  <line x1={260} x2={1060} y1={470} y2={470} stroke={W(0.35)} strokeWidth={1.4} strokeDasharray="3 8" opacity={on(t, 0)} />
  <Glow d={path(payoff(280, 470, 760, 300, false))} c={NEG} sw={3} e={rp(t, 0.05, 1.0, EIO)} />
  {t < 0.9 && <Rings x={660} y={450} t={t} at={0} c={NEG} R={460} n={2} />}
  <QMark t={t} at={0.2} x={1420} y={430} size={320} fs={false} />
  <PillS x={660} y={820} s="the shape of the bet" size={38} k={spr(t, b[0])} t={t} />
</Svg>;
void Pill; void arc; void Link; void TickRing; void Ck;
