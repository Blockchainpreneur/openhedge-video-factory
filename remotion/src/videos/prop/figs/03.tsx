// PROP v1 · 03_coin — TEST 1: a coin. The prop account as a scripted random walk (hits the loss limit → new attempt; wanders up → paid);
// a random-number sim (1,000 lives, 14 years); one knob (risk per day); $250 vs $600 daily swing → 12% vs 86% of lives in profit.
// Printed numbers: +$3,000 / −$2,000 / $49 / mo (SRC.topstep) · 1,000 lives · 14 years (SRC.data) · $250 / $600 / 12% / 86% (SRC.random). Paths are illustrative.
import React from "react";
import { Svg, Lb, Big, Pill, Glow, path, count, TickRing, W, rp, lerp, c01, EIO, GOLD, POS, NEG, C, DotField, PropPath, Reset, Coin, Link, walk } from "../motifs";
import { Tests5, QMark } from "../story";
import { Rings } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { SRC } from "../data";

const LIN = (x: number) => x;
const fmt = (v: number) => Math.round(v).toLocaleString("en-US");
/** Brownian bridge from 0 to `end` over n steps (illustrative), kept strictly inside (lo, hi) until the last point. */
export const bridge = (n: number, seed: number, end: number, amp: number, lo: number, hi: number) => {
  const w = walk(n, seed); const wn = w[n];
  return w.map((v, i) => { const u = i / n; if (i === n) return end; const b = (v - u * wn) * amp; return Math.max(lo + 6, Math.min(hi - 6, end * u * u + b)); });
};

// ── s1 · TEST 1 OF 5 lit; the coin spins above node 1 (linked into it); "?" on "why"; coin pulses on "coin".  b = [why, coin]
export const Test1: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const pu = t >= b[1] ? 1 + 0.25 * Math.pow(1 - rp(t, b[1], 0.5), 2) : 1;
  return <>
    <Tests5 t={t} step={1} />
    <Svg>
      <Rings x={360} y={560} t={t} at={0} c={C.peach} R={320} n={3} />
      <g transform={`translate(360,330) scale(${pu}) translate(-360,-330)`}><Coin x={360} y={330} t={t} r={80} spin={1.6} e={rp(t, 0.1, 0.5)} /></g>
      <Link t={t} a={[360, 418]} b={[360, 508]} e={rp(t, 0.3, 0.5)} c={GOLD} />
      <QMark t={t} x={560} y={330} size={150} at={b[0] - 0.1} fs={false} />
    </Svg>
  </>;
};

// ── wander…big · the account between two walls (scripted walk): hits the limit on `hit`, new attempt (Reset $49 / mo), wanders up, PAID.
//    b = [edge, costs, walk, hit, new, paid, small, fixed, big, wins]  (local s after `wander`)
const X0 = 330, XH = 870, XP = 1560, Y0 = 500, UP = 210, DN = 160;
const SEG1 = bridge(48, 21, -DN, 13, -DN, UP), SEG2 = bridge(66, 8, UP, 13, -DN, UP);
const P1 = SEG1.map((v, i) => [lerp(X0, XH, i / 48), Y0 - v] as const), P2 = SEG2.map((v, i) => [lerp(XH, XP, i / 66), Y0 - v] as const);
export const Wander: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [edge, costs, wk, hit, nw, paid, small, fixed, big, wins] = b;
  const walls = rp(t, 0.2, 0.8); const e1 = rp(t, wk, hit - wk, LIN); const e2 = rp(t, nw + 0.3, paid - nw - 0.3, LIN);
  const k1 = Math.max(1, Math.round(48 * e1)), k2 = Math.round(66 * e2);
  const hitOn = t >= hit, payOn = t >= paid; const sx = shake(t, hit, 12);
  const sm = rp(t, small, 0.5); const bg = rp(t, big, 0.8, EIO);
  return <Svg>
    <g transform={`translate(${sx},0)`}>
      <g opacity={walls}>
        <line x1={X0 - 20} x2={XP + 60} y1={Y0} y2={Y0} stroke={W(0.22)} strokeDasharray="2 8" strokeWidth={1.2} />
        <Glow d={`M${X0 - 20},${Y0 - UP} H${XP + 60}`} c={POS} sw={2} />
        <path d={`M${X0 - 20},${Y0 + DN} H${XP + 60}`} fill="none" stroke={NEG} strokeWidth={hitOn ? 2.2 + 3 * c01(1 - (t - hit) / 0.6) + 2.5 * sm : 2.2} strokeDasharray="10 8" />
        <Lb x={XP + 80} y={Y0 - UP + 12} s="+$3,000" size={36} c={POS} a="start" />
        <Lb x={XP + 80} y={Y0 + DN + 12} s="−$2,000" size={36} c={NEG} a="start" />
        <Lb x={XP + 80} y={Y0 - UP + 50} s="target" size={28} c={W(0.6)} a="start" />
        <Lb x={XP + 80} y={Y0 + DN + 50} s="loss limit" size={28} c={W(0.6)} a="start" />
      </g>
      <Coin x={190} y={Y0} t={t} r={64} e={rp(t, 0, 0.5)} o={payOn ? 0.5 : 1} />
      <Link t={t} a={[256, Y0]} b={[X0 - 6, Y0]} e={rp(t, 0.3, 0.5)} c={GOLD} dots={3} />
      {e1 > 0 && <><path d={path(P1.slice(0, k1 + 1))} fill="none" stroke="#fff" strokeOpacity={0.14} strokeWidth={9} strokeLinejoin="round" />
        <path d={path(P1.slice(0, k1 + 1))} fill="none" stroke="#fff" strokeWidth={2.4} strokeLinejoin="round" opacity={payOn ? 0.5 : 1} /></>}
      {hitOn && <><circle cx={XH} cy={Y0 + DN} r={9} fill={NEG} /><Rings x={XH} y={Y0 + DN} t={t} at={hit} c={NEG} R={220} n={3} />
        <line x1={XH} x2={XH} y1={Y0 + DN} y2={Y0} stroke={NEG} strokeDasharray="3 6" strokeWidth={1.4} opacity={0.7} /></>}
      {k2 > 0 && <><path d={path(P2.slice(0, k2 + 1))} fill="none" stroke="#fff" strokeOpacity={0.14} strokeWidth={9} strokeLinejoin="round" />
        <path d={path(P2.slice(0, k2 + 1))} fill="none" stroke="#fff" strokeWidth={2.4} strokeLinejoin="round" />
        {!payOn && <circle cx={P2[k2][0]} cy={P2[k2][1]} r={6} fill="#fff" />}</>}
      {!hitOn && e1 > 0 && <circle cx={P1[k1][0]} cy={P1[k1][1]} r={6} fill="#fff" />}
      {/* new attempt: the villain linked out of the reset dot */}
      <Link t={t} a={[XH, Y0 + DN + 14]} b={[XH, 735]} e={rp(t, nw - 0.1, 0.4)} c={NEG} dots={3} />
      <Reset x={XH} y={790} t={t} s={0.8} e={rp(t, nw, 0.6)} label="$49 / mo" />
      {/* paid */}
      {payOn && <><circle cx={XP} cy={Y0 - UP} r={11} fill={POS} /><Rings x={XP} y={Y0 - UP} t={t} at={paid} c={POS} R={260} n={3} />
        <circle cx={XP} cy={Y0 - UP} r={22 + 3 * Math.sin(t * 4)} fill="none" stroke={POS} strokeOpacity={0.6} strokeWidth={1.5} /></>}
      <g transform={`translate(1380,${Y0 - UP - 70}) scale(${payOn ? slam(t, paid) * 0.9 + 0.1 : 1}) translate(-1380,${-(Y0 - UP - 70)})`}><Pill x={1380} y={Y0 - UP - 70} s="paid" bg={POS} size={40} o={rp(t, paid, 0.2)} /></g>
      {/* small and fixed · big */}
      {sm > 0 && <g opacity={sm}>
        <path d={`M${X0 - 60},${Y0 + 4} V${Y0 + DN - 4}`} stroke={NEG} strokeWidth={3} strokeLinecap="round" />
        <path d={`M${X0 - 74},${Y0 + 4} H${X0 - 46} M${X0 - 74},${Y0 + DN - 4} H${X0 - 46}`} stroke={NEG} strokeWidth={3} strokeLinecap="round" />
        <Pill x={560} y={Y0 + DN + 64} s="small · fixed" bg={NEG} size={34} o={rp(t, fixed - 0.4, 0.3)} />
      </g>}
      {bg > 0 && <g>
        {(() => { const yT = lerp(Y0 - UP, 70, bg); return <><Glow d={`M${XP},${Y0 - UP - 16} V${yT}`} c={POS} sw={3} />
          <path d={`M${XP - 18},${yT + 22} L${XP},${yT} L${XP + 18},${yT + 22}`} fill="none" stroke={POS} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></>; })()}
        <Pill x={XP - 150} y={110} s="big" bg={POS} size={40} o={rp(t, wins, 0.3)} />
      </g>}
    </g>
    <Pill x={760} y={140} s="no edge" size={36} o={rp(t, edge - 0.1, 0.3) * (1 - 0.6 * rp(t, wk, 0.5))} />
    <Pill x={1110} y={140} s="no costs" size={36} o={rp(t, costs - 0.1, 0.3) * (1 - 0.6 * rp(t, wk, 0.5))} />
  </Svg>;
};

// ── rand · I simulated it with random numbers: a stack of random walks scanned into a 1,000-dot field of lives; "no market data" / "no costs" struck.
//    b = [random, nodata, data, nocost(costs)]
const WALKS = Array.from({ length: 9 }, (_, k) => walk(90, 40 + k * 7));
export const Sim: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [rnd, nod, dat, cst] = b; const scan = ((t * 0.45) % 1); const eW = rp(t, 0, 1.6, EIO); const eF = rp(t, 0.8, 2.2, EIO);
  const strike = (at: number) => rp(t, at, 0.35);
  return <Svg>
    <rect x={150} y={250} width={760} height={420} rx={18} fill="none" stroke={W(0.18)} strokeWidth={1.2} />
    {WALKS.map((wv, k) => { const pts = wv.map((v, i) => [170 + (i / 90) * 720, 460 - v * 9] as const);
      return <path key={k} d={path(pts.slice(0, Math.max(2, Math.round(91 * eW))))} fill="none" stroke={k === 4 ? GOLD : "#fff"} strokeOpacity={k === 4 ? 0.95 : 0.35} strokeWidth={k === 4 ? 2.6 : 1.5} />; })}
    <line x1={170 + scan * 720} x2={170 + scan * 720} y1={262} y2={658} stroke={C.peach} strokeWidth={2} opacity={0.7 * rp(t, 0, 0.4)} />
    <Pill x={530} y={200} s="random numbers" size={36} o={rp(t, rnd - 0.1, 0.3)} />
    <Link t={t} a={[920, 460]} b={[1150, 460]} e={rp(t, 0.6, 0.6)} c={W(0.7)} />
    <DotField t={t} n={1000} win={0} eCol={0} x={1420} y={450} r={250} e={eF} />
    <Big x={1420} y={800} s={fmt(count(t, 0.8, 2.2, SRC.data.lives))} size={84} o={rp(t, 0.8, 0.3)} />
    <Lb x={1420} y={850} s={`lives · ${SRC.data.lifeYears} years`} size={30} c={W(0.75)} o={rp(t, 1.2, 0.4)} />
    {[[nod, "no market data", 320, dat], [cst - 0.3, "no costs", 700, cst + 0.2]].map(([at, s, x, st]) => { const S = s as string; const X = x as number; const w = S.length * 34 * 0.56 + 51;
      return <g key={S} opacity={rp(t, (at as number) - 0.1, 0.3)}><Pill x={X} y={760} s={S} size={34} /><line x1={X - w / 2 - 6} x2={lerp(X - w / 2 - 6, X + w / 2 + 6, strike(st as number))} y1={750} y2={750} stroke={NEG} strokeWidth={5} strokeLinecap="round" /></g>; })}
  </Svg>;
};

// ── one / risk · everything depends on ONE knob: risk per day. A dial whose needle sweeps careful → reckless, driving the swing of a little walk.
//    b = [one, thing, risk, day]
export const Knob: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [one, thing, risk, day] = b; const sweep = 0.5 + 0.5 * Math.sin((t - 0.5) * 1.3); const amp = lerp(0.25, 1.6, sweep);
  const a = lerp(-210, 30, sweep) * Math.PI / 180; const e = rp(t, 0, 0.7);
  const wv = walk(120, 77); const pts = wv.map((v, i) => [1180 + i * 4.5, 470 - v * 7 * amp] as const);
  return <Svg>
    <TickRing x={620} y={470} r={230} t={t} n={60} major={5} c={W(0.55)} e={e} spin={0} />
    <path d={`M${620 + Math.cos(-210 * Math.PI / 180) * 270},${470 + Math.sin(-210 * Math.PI / 180) * 270} A270,270 0 1 1 ${620 + Math.cos(30 * Math.PI / 180) * 270},${470 + Math.sin(30 * Math.PI / 180) * 270}`} fill="none" stroke={C.peach} strokeOpacity={0.35} strokeWidth={2} />
    <line x1={620} y1={470} x2={620 + Math.cos(a) * 210} y2={470 + Math.sin(a) * 210} stroke={C.peach} strokeWidth={4} strokeLinecap="round" opacity={e} />
    <circle cx={620} cy={470} r={16} fill={C.peach} opacity={e} />
    <g transform={`translate(620,600) scale(${t >= one ? 0.85 + 0.15 * slam(t, one) : 1}) translate(-620,-600)`}><Big x={620} y={640} s="1" size={120} o={rp(t, one - 0.1, 0.25)} c={C.peach} /></g>
    <Lb x={330} y={790} s="careful" size={30} c={W(0.7)} o={rp(t, thing, 0.4)} />
    <Lb x={910} y={790} s="reckless" size={30} c={W(0.7)} o={rp(t, thing, 0.4)} />
    <Link t={t} a={[860, 470]} b={[1160, 470]} e={rp(t, 0.5, 0.5)} c={C.peach} />
    <line x1={1180} x2={1720} y1={470} y2={470} stroke={W(0.25)} strokeDasharray="2 8" />
    <path d={path(pts)} fill="none" stroke="#fff" strokeWidth={2.2} opacity={rp(t, 0.6, 0.5)} />
    <Pill x={620} y={170} s="risk per day" size={44} o={rp(t, risk - 0.1, 0.3)} />
    <Lb x={1450} y={250} s="daily swing" size={32} c={W(0.75)} o={rp(t, day, 0.4)} />
  </Svg>;
};

// ── s250…joke · two accounts side by side: $250 / day (careful) vs $600 / day (wild), each linked into its 1,000-life field: 12% vs 86% in profit.
//    b = [two, p12, s600, six, p86, careless, joke]
export const TwoVol: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [two, p12, s600, six, p86, careless, joke] = b;
  const eL = rp(t, 0, 2.6, LIN), eR = rp(t, s600, 1.8, LIN); const cl = rp(t, careless, 0.6);
  const v86 = Math.round(count(t, p86, 1.37, SRC.random.profitHi)); const eCol86 = rp(t, p86, 1.37, EIO);
  const drop = (at: number) => (t < at ? -60 : -60 * (1 - rp(t, at, 0.45)));
  const jk = t >= joke ? slam(t, joke) : 0;
  return <Svg>
    <g opacity={lerp(1, 0.4, cl)}>
      <PropPath t={t} e={eL} x={500} y={330} w={720} h={300} vol={0.6} seed={5} />
      <Pill x={500} y={120} s={`$${SRC.random.swingLo} / day`} size={40} o={rp(t, two - 0.1, 0.3)} />
      <Link t={t} a={[500, 470]} b={[330, 520]} e={rp(t, p12 - 0.6, 0.5)} c={W(0.6)} dots={3} />
      <DotField t={t} n={1000} win={SRC.random.profitLo / 100} x={330} y={690} r={150} e={rp(t, p12 - 0.6, 0.6)} eCol={rp(t, p12, 0.5)} />
      <g transform={`translate(0,${drop(p12)})`} opacity={rp(t, p12, 0.3)}><Big x={660} y={730} s={`${SRC.random.profitLo}%`} size={120} c={NEG} /></g>
      <Lb x={660} y={790} s="in profit" size={30} c={W(0.75)} o={rp(t, p12 + 0.3, 0.4)} />
    </g>
    <g>
      {cl > 0 && <PropPath t={t} e={eR} x={1420} y={330} w={720} h={300} vol={1.4} seed={9} c={POS} o={cl * 0.5} walls={0} />}
      <PropPath t={t} e={eR} x={1420} y={330} w={720} h={300} vol={1.4} seed={9} o={rp(t, s600 - 0.2, 0.3)} c={cl > 0.5 ? POS : "#fff"} />
      <Pill x={1420} y={120} s={`$${SRC.random.swingHi} / day`} size={40} o={rp(t, six - 0.1, 0.3)} />
      <Link t={t} a={[1420, 470]} b={[1250, 520]} e={rp(t, p86 - 0.5, 0.5)} c={W(0.6)} dots={3} />
      <DotField t={t} n={1000} win={SRC.random.profitHi / 100} x={1250} y={690} r={150} e={rp(t, p86 - 0.5, 0.6)} eCol={eCol86} />
      <Big x={1590} y={730} s={`${v86}%`} size={120} c={POS} o={rp(t, p86, 0.2)} />
      <Lb x={1590} y={790} s="in profit" size={30} c={W(0.75)} o={rp(t, p86 + 0.3, 0.4)} />
      {t >= p86 + 1.37 && <Rings x={1590} y={690} t={t} at={p86 + 1.37} c={POS} R={240} n={2} />}
    </g>
    <Pill x={960} y={210} s="less careful = better" bg={POS} size={36} o={cl} />
    {jk > 0 && <g transform={`translate(1640,210) scale(${0.85 + 0.15 * jk}) rotate(-4) translate(-1640,-210)`}><Pill x={1640} y={210} s="my twenties = research" size={28} /></g>}
  </Svg>;
};

// ── but / real · tape-stop: the random fields sag and freeze; a commission coin drops in and cracks the dream; "real data" + "?".  b = [commissions, real, data]
export const ButReal: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [comm, real, data] = b; const sag = rp(t, 0, 1.1, EIO); const land = 0.9; const cy = t < land ? lerp(-120, 470, Math.pow(rp(t, 0.15, land - 0.15, LIN), 2)) : 470;
  return <Svg>
    <g transform={`translate(0,${sag * 90})`} opacity={lerp(1, 0.25, sag)}>
      <PropPath t={0} e={1} x={500} y={330} w={720} h={300} vol={0.6} seed={5} walls={0.5} />
      <PropPath t={0} e={1} x={1420} y={330} w={720} h={300} vol={1.4} seed={9} walls={0.5} />
      <DotField t={0} n={1000} win={0} eCol={0} x={330} y={690} r={150} />
      <DotField t={0} n={1000} win={0} eCol={0} x={1250} y={690} r={150} />
    </g>
    <g opacity={1 - rp(t, real, 0.5)}>
      <Coin x={960} y={cy} t={t < land ? t * 3 : land * 3} r={110} spin={1.4} c={GOLD} />
      {t >= land && <Rings x={960} y={470} t={t} at={land} c={GOLD} R={420} n={3} />}
      <Pill x={960} y={650} s="commission" bg={GOLD} size={40} o={rp(t, comm - 0.1, 0.3)} />
    </g>
    <QMark t={t} x={960} y={420} size={300} at={real} fs={false} />
    <Pill x={960} y={700} s="real data" size={44} o={rp(t, data - 0.15, 0.3)} />
  </Svg>;
};
