// QM v1 · 07_bug — Question 3, the bug. SeerCandle (the villain) + the unrolled day: the low hides WHEN; his stop = low so far at entry; my code
// used the whole-day low (the future, coral). 1,442 trades checked → 44% the low came after the entry; nobody stopped out; tight stop = bigger
// position (1% vs 5% → 5×); a tight stop meant it never came back; stop fifths PF 2.72 / 1.07 / 0.74 / 0.67 / 0.75; the afternoon newspaper; minute grid.
import React from "react";
import { display, POS, NEG } from "../../../style/tokens";
import { Rings } from "../../orb2/figs/01";
import { fmtN, shake } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, SeerCandle, W, rp, lerp, c01, rng, EZ, EIO, GOLD } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { Check } from "./04";

const ang = (u: number) => -Math.PI / 2 + u * Math.PI * 2;

// the unrolled day (illustrative): rises to the breakout at u = ENTRY, then sinks to the day's low around u ≈ 0.62, then recovers.
const ENTRY = 0.18;
const DAY = (() => { const R = rng(77); let w = 0; return Array.from({ length: 161 }, (_, i) => { const u = i / 160; w = w * 0.8 + (R() - 0.5) * 0.7;
  const base = u < ENTRY ? -40 - (u / ENTRY) * 90 + Math.sin(u * 40) * 14 : -130 + 300 * Math.exp(-Math.pow((u - 0.62) / 0.17, 2)) - (u - ENTRY) * 60; return [u, base + w * 10] as const; }); })();
const lowSoFar = Math.max(...DAY.filter(([u]) => u <= ENTRY).map(([, y]) => y));
const lowDay = Math.max(...DAY.map(([, y]) => y)); const lowIdx = DAY.findIndex(([, y]) => y === lowDay);

// ── candle / when / stop / mine / future · SeerCandle left; the day unrolled right.  b = [low, when, stop, lowSoFar, buy, code, whole, including, happened]
export const SeerDay: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bLow, bWhen, bStop, bLsf, bBuy, bCode, bWhole, bInc, bHap] = b; const PX0 = 1060, PX1 = 1780, PY = 470; const X = (u: number) => lerp(PX0, PX1, u);
  const pre = DAY.filter(([u]) => u <= ENTRY).map(([u, y]) => [X(u), PY + y] as const); const post = DAY.filter(([u]) => u >= ENTRY).map(([u, y]) => [X(u), PY + y] as const);
  const ePre = rp(t, bStop, 1.2, EIO); const rev = rp(t, bInc, bHap - bInc + 0.5, EIO); const ent = [X(ENTRY), PY + DAY[Math.round(ENTRY * 160)][1]] as const;
  const panel = rp(t, bWhen, 0.6);
  return <Svg>
    <SeerCandle x={600} y={470} s={290} t={t} e={rp(t, 0, 1.0, EIO)} sweep={t < bBuy} reveal={rev} />
    {/* "low" + "when?" at the wick bottom */}
    <g opacity={rp(t, bLow, 0.4) * (1 - rev)}><Pill x={600 - 150} y={470 + 290 * 0.5} s="low" size={28} /></g>
    {t > bWhen && t < bStop + 0.6 && <QMark t={t} at={bWhen} x={720} y={470 + 290 * 0.5 - 30} size={110} fs={false} />}
    {t > bBuy && <Rings x={600 + Math.cos(ang(ENTRY)) * 290} y={470 + Math.sin(ang(ENTRY)) * 290} t={t} at={bBuy} c={GOLD} R={120} n={2} />}
    {/* the day unrolled */}
    <g opacity={panel}>
      <line x1={PX0} x2={PX1} y1={PY + 230} y2={PY + 230} stroke={W(0.3)} />
      <Lb x={PX0} y={PY + 270} s="9:30" size={26} o={0.7} /><Lb x={PX1} y={PY + 270} s="16:00" size={26} o={0.7} />
      {t < bStop && <g>{dr(`M${PX0},${PY + lowDay} L${PX1},${PY + lowDay}`, 1, W(0.35), 1.4, { strokeDasharray: "3 7" })}
        <Lb x={lerp(PX0, PX1, 0.5 + 0.4 * Math.sin(t * 1.5))} y={PY + lowDay + 50} s="?" size={50} c={GOLD} /></g>}
    </g>
    {ePre > 0 && <Glow d={path(pre)} c="#fff" sw={2.4} e={ePre} />}
    {/* his stop: low so far at the moment you buy */}
    <g opacity={rp(t, bLsf, 0.4)}>{dr(`M${PX0},${PY + lowSoFar} L${X(ENTRY) + 120},${PY + lowSoFar}`, rp(t, bLsf, 0.5), POS, 2.4, { strokeDasharray: "6 6" })}
      <Lb x={PX0 - 16} y={PY + lowSoFar + 9} s="his stop" size={28} c={POS} a="end" /></g>
    <g opacity={rp(t, bBuy, 0.3)}><circle cx={ent[0]} cy={ent[1]} r={11} fill={GOLD} /><Lb x={ent[0] - 40} y={ent[1] - 50} s="BUY" size={28} c={GOLD} w={500} /></g>
    {t > bBuy && <Rings x={ent[0]} y={ent[1]} t={t} at={bBuy} c={GOLD} R={120} n={2} />}
    {/* my code: the whole-day low */}
    <g opacity={rp(t, bWhole, 0.4)}>{dr(`M${PX0},${PY + lowDay} L${PX1},${PY + lowDay}`, rp(t, bWhole, 0.6), NEG, 2.4, { strokeDasharray: "6 6" })}
      <Lb x={PX0 - 16} y={PY + lowDay + 9} s="my code" size={28} c={NEG} a="end" /></g>
    <g opacity={rp(t, bCode, 0.4) * (1 - rp(t, bWhole, 0.3))}><Pill x={PX0 - 90} y={PY + lowDay} s="my code" bg={NEG} size={28} /></g>
    {rev > 0 && <Glow d={path(post)} c={NEG} sw={2.4} e={rev} />}
    {rev > 0.7 && <><circle cx={X(DAY[lowIdx][0])} cy={PY + lowDay} r={9} fill={NEG} /><Rings x={X(DAY[lowIdx][0])} y={PY + lowDay} t={t} at={bInc + 0.9} c={NEG} R={110} n={2} /></>}
    <g opacity={rp(t, bHap, 0.4)}><Pill x={lerp(X(ENTRY), PX1, 0.55)} y={180} s="not yet happened" bg={NEG} size={28} /></g>
  </Svg>;
};

// ── check / p44 · 1,442 trades as a 144-tick ring with a one-minute ring; 44% of the ring turns coral (crash on the p44 cue).
//    b = [n0, land, trades, minute, p44 (cue), forty-four, percent, after]
export const Check44: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [n0, land, bTr, bMin, bP, b44, bPct, bAft] = b; const cx = 960, cy = 460, R = 290; const v = count(t, n0, land - n0, SRC.bug.checked);
  const p = count(t, b44 - 0.1, bPct - b44 + 0.1, SRC.bug.lowAfterEntryPct); const sw = c01(p / 100) * 144; const morph = rp(t, bP, 0.5, EIO); const dx = shake(t, bP, 16);
  const lit = Math.round(144 * c01(v / SRC.bug.checked));
  return <Svg><g transform={`translate(${dx},0)`}>
    <g transform={`translate(${cx},${cy})`}>
      {Array.from({ length: 144 }, (_, i) => { const a = ang(i / 144); const red = i < sw; const on = i < lit;
        return <line key={i} x1={Math.cos(a) * R} y1={Math.sin(a) * R} x2={Math.cos(a) * (R + (red ? 46 : 30))} y2={Math.sin(a) * (R + (red ? 46 : 30))} stroke={red ? NEG : "#fff"} strokeOpacity={red ? 0.95 : on ? 0.6 : 0.12} strokeWidth={red ? 3 : 2} />; })}
    </g>
    {t > bMin && <TickRing x={cx} y={cy} r={R - 40} t={t} n={390} major={30} c={GOLD} e={rp(t, bMin, 0.9)} spin={8} o={0.45} />}
    {t > bP && <Rings x={cx} y={cy} t={t} at={bP} c={NEG} R={480} n={4} />}
    <g opacity={1 - morph}><Big x={cx} y={cy + 36} s={fmtN(v)} size={120} o={rp(t, n0 - 0.1, 0.3)} /><Lb x={cx} y={cy + 96} s="trades" size={30} o={rp(t, bTr, 0.4)} /></g>
    <g opacity={rp(t, bMin, 0.4)}><Pill x={cx} y={860} s="one-minute data" size={30} /></g>
    <g opacity={morph}>
      <Lb x={cx} y={cy - 80} s={`${fmtN(SRC.bug.checked)} trades`} size={30} />
      <Big x={cx} y={cy + 46} s={`${Math.round(p)}%`} size={150} c={NEG} />
      <Lb x={cx} y={cy + 110} s="low after entry" size={30} c={NEG} o={rp(t, bAft, 0.4)} />
    </g>
  </g></Svg>;
};

// ── never · five trades (mini panels); each path stays above its stop line, which flashes but is never touched.  b = [nobody, stopped, bought]
const MINI = Array.from({ length: 5 }, (_, k) => { const R = rng(500 + k); let w = 0; return Array.from({ length: 41 }, (_, i) => { const u = i / 40; w = w * 0.75 + (R() - 0.5) * 0.9; return [u, -Math.abs(Math.sin(u * 5 + k)) * 40 - u * (70 + k * 15) + w * 14] as const; }); });
export const NeverStopped: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bN, bS, bB] = b; const fl = t > bS ? 0.5 + 0.5 * Math.sin((t - bS) * 9) : 0;
  return <Svg>
    {MINI.map((pts, k) => { const x0 = 170 + k * 330, x1 = x0 + 250, y0 = 520; const e = rp(t, bN - 0.6 + k * 0.15, 0.8, EIO);
      const P = pts.map(([u, y]) => [lerp(x0, x1, u), y0 + y] as const);
      return <g key={k}>
        <circle cx={x0} cy={y0} r={9} fill={GOLD} opacity={rp(t, k * 0.12, 0.3)} />
        {dr(`M${x0 - 20},${y0 + 70} L${x1 + 20},${y0 + 70}`, rp(t, 0.1 + k * 0.12, 0.5), POS, 2.2, { strokeDasharray: "6 6", strokeOpacity: 0.6 + 0.4 * fl })}
        <Glow d={path(P)} c="#fff" sw={2} e={e} />
        {e >= 1 && <circle cx={P[40][0]} cy={P[40][1]} r={7} fill={POS} />}
      </g>; })}
    <Lb x={170 - 30} y={600} s="stop" size={26} c={POS} a="end" o={rp(t, 0.3, 0.4)} />
    <g opacity={rp(t, bB, 0.4)}><Pill x={960} y={790} s="never hit" bg={POS} size={34} /></g>
    {t > bB && <Rings x={960} y={790} t={t} at={bB} c={POS} R={300} n={2} />}
  </Svg>;
};

// ── worse / size / one / five · entry line, a 1% stop and a 5% stop; positions as outline bars 5× vs 1×.
//    b = [worse, tight, bigger, one, five(×), times, five(%)]
export const Size5: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bW, bT, bBig, b1, b5x, bTimes, b5] = b; const EX0 = 220, EX1 = 860, EY = 300; const s1Y = EY + 70, s5Y = EY + 350;
  const tight = rp(t, bT, 0.6, EIO); const grow = rp(t, bBig, 0.8, EIO); const five = rp(t, b5, 0.6, EIO); const BB = 780;
  const hA = lerp(0, 450, grow), hB = lerp(0, 90, five);
  return <Svg>
    {t > bW && t < bT + 0.4 && <Rings x={540} y={EY} t={t} at={bW} c={NEG} R={300} n={3} />}
    <Glow d={`M${EX0},${EY} L${EX1},${EY}`} c={GOLD} sw={2.4} e={rp(t, 0, 0.7)} />
    <Lb x={EX0 - 16} y={EY + 9} s="entry" size={28} c={GOLD} a="end" o={rp(t, 0.2, 0.4)} />
    {tight > 0 && <>{dr(`M${EX0},${s1Y} L${EX1},${s1Y}`, tight, NEG, 2.4, { strokeDasharray: "6 6" })}
      <line x1={EX1 + 30} x2={EX1 + 30} y1={EY} y2={s1Y} stroke={W(0.5)} strokeWidth={1.4} /></>}
    <Lb x={EX1 + 50} y={(EY + s1Y) / 2 + 12} s="1%" size={40} c="#fff" a="start" o={rp(t, b1, 0.4)} />
    {five > 0 && <>{dr(`M${EX0},${s5Y} L${EX1},${s5Y}`, five, NEG, 2.4, { strokeDasharray: "6 6" })}
      <line x1={EX0 - 30} x2={EX0 - 30} y1={EY} y2={s5Y} stroke={W(0.5)} strokeWidth={1.4} opacity={five} /></>}
    <Lb x={EX1 + 50} y={s5Y + 14} s="5%" size={40} c="#fff" a="start" o={rp(t, b5, 0.4)} />
    <Lb x={EX0 + 10} y={s1Y + 40} s="stop" size={26} c={NEG} a="start" o={tight} />
    {/* positions */}
    <line x1={1180} x2={1720} y1={BB} y2={BB} stroke={W(0.4)} />
    {hA > 0 && <g>{Array.from({ length: 5 }, (_, k) => <rect key={k} x={1230} y={BB - hA * (k + 1) / 5} width={180} height={hA / 5} fill="none" stroke={POS} strokeOpacity={0.5 + 0.1 * k} strokeWidth={2} />)}
      <rect x={1230} y={BB - hA} width={180} height={hA} fill={POS} fillOpacity={0.06} stroke={POS} strokeWidth={2.6} /></g>}
    {hB > 0 && <rect x={1490} y={BB - hB} width={180} height={hB} fill={W(0.04)} stroke="#fff" strokeWidth={2.6} />}
    <Lb x={1320} y={BB + 44} s="1% stop" size={28} o={rp(t, b1, 0.4)} /><Lb x={1580} y={BB + 44} s="5% stop" size={28} o={rp(t, b5, 0.4)} />
    <Big x={1320} y={BB - 470} s="5×" size={100} c={POS} o={rp(t, b5x, 0.35)} />
    {t > b5x && <Rings x={1320} y={BB - 480} t={t} at={b5x} c={POS} R={160} n={2} />}
    <Big x={1580} y={BB - 110} s="1×" size={80} c="#fff" o={rp(t, b5 + 0.2, 0.35)} />
    <g opacity={rp(t, bTimes, 0.4) * (1 - rp(t, b5, 0.3))}><Lb x={1450} y={180} s="position" size={30} /></g>
  </Svg>;
};

// ── meant · the seer again (reveal), a tight stop just under the entry; in the backtest the path rises and never comes back.  b = [backtest, tight, never, back]
const RISE = (() => { const R = rng(88); let w = 0; return Array.from({ length: 81 }, (_, i) => { const u = i / 80; w = w * 0.8 + (R() - 0.5) * 0.6; return [lerp(900, 1720, u), 560 - Math.pow(u, 0.8) * 300 + w * 14 + Math.sin(u * 13) * 10 * (1 - u)] as const; }); })();
export const NeverBack: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bBt, bT, bN, bBk] = b; const st = rp(t, bT, 0.5, EIO); const up = rp(t, bN - 0.5, 1.4, EIO);
  return <Svg>
    <SeerCandle x={480} y={460} s={230} t={t} reveal={rp(t, bBt, 1.0, EIO)} sweep={false} />
    <g opacity={rp(t, bBt, 0.4)}><Pill x={480} y={790} s="my backtest" bg={NEG} size={28} /></g>
    <Glow d={`M900,560 L1720,560`} c={GOLD} sw={2} o={0.6} />
    <Lb x={1720} y={545} s="entry" size={26} c={GOLD} a="end" />
    {st > 0 && <>{dr(`M900,600 L1720,600`, st, NEG, 2.4, { strokeDasharray: "6 6" })}<Lb x={1720} y={640} s="tight stop" size={26} c={NEG} a="end" o={st} /></>}
    {up > 0 && <Glow d={path(RISE)} c={POS} sw={2.6} e={up} />}
    <circle cx={900} cy={560} r={10} fill={GOLD} />
    <g opacity={rp(t, bN, 0.4)}><Pill x={1310} y={180} s="never came back" bg={POS} size={30} /></g>
    {t > bBk && <Rings x={1310} y={600} t={t} at={bBk} c={POS} R={260} n={2} />}
  </Svg>;
};

// ── fifth / money · PF by stop-distance fifth (2.72 / 1.07 / 0.74 / 0.67 / 0.75) vs 1.00; the tightest fifth spikes gold (ding);
//    position weights under the bars; "most money" ring on the tightest.  b = [fifth, tightest, pf, two0, two., exactly, sizing, money]
export const Fifths: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bF, bTi, bPf, t0, tL, bEx, bSz, bM] = b; const PF = SRC.bug.pfByStopFifth; const X0 = 300, BW = 150, GAP = 110, BASE = 700, K = 150; const xs = PF.map((_, i) => X0 + i * (BW + GAP) + BW / 2);
  const v1 = count(t, t0, tL - t0, PF[0]); const w = rp(t, bSz, 0.8, EIO); const wR = [46, 26, 18, 15, 13];
  return <Svg>
    <line x1={X0 - 60} x2={X0 + 5 * (BW + GAP)} y1={BASE} y2={BASE} stroke={W(0.45)} strokeWidth={1.4} />
    <line x1={X0 - 60} x2={X0 + 5 * (BW + GAP)} y1={BASE - K} y2={BASE - K} stroke={GOLD} strokeWidth={2} strokeDasharray="5 6" />
    <Lb x={X0 - 74} y={BASE - K + 9} s="1.00" size={26} c={GOLD} a="end" />
    {PF.map((v, i) => { const hv = i === 0 ? v1 : v * rp(t, bF + 0.15 * i, 0.6, EIO); const h = hv * K; const col = i === 0 ? GOLD : v >= 1 ? POS : NEG; const show = i === 0 ? t > t0 : true;
      return <g key={i}>
        {i === 0 && <rect x={xs[0] - BW / 2} y={BASE - 2.72 * K} width={BW} height={2.72 * K} fill="none" stroke={W(0.25)} strokeDasharray="3 6" opacity={rp(t, bTi, 0.4) * (t > tL ? 0 : 1)} />}
        {show && h > 0 && <rect x={xs[i] - BW / 2} y={BASE - h} width={BW} height={h} fill={col} fillOpacity={0.08} stroke={col} strokeWidth={2.4} />}
        {i > 0 && <Lb x={xs[i]} y={BASE - v * K - 20} s={v.toFixed(2)} size={30} c={col} o={rp(t, bPf, 0.4)} />}
      </g>; })}
    <Big x={xs[0] + 200} y={BASE - 2.72 * K + 30} s={v1.toFixed(2)} size={110} c={GOLD} a="start" o={rp(t, t0 - 0.1, 0.3)} />
    {t > tL && <Rings x={xs[0]} y={BASE - 2.72 * K} t={t} at={tL} c={GOLD} R={220} n={3} />}
    <Lb x={xs[0]} y={BASE + 44} s="tightest" size={28} c={GOLD} o={rp(t, bTi, 0.4)} />
    <Lb x={xs[4]} y={BASE + 44} s="widest" size={28} o={rp(t, bTi + 0.3, 0.4)} />
    <g opacity={rp(t, bPf, 0.4)}><Pill x={1580} y={180} s="profit factor" size={28} /></g>
    {/* position weights (where the sizing put the money) */}
    {w > 0 && xs.map((x, i) => <circle key={i} cx={x} cy={BASE + 135} r={wR[i] * w} fill="none" stroke={GOLD} strokeWidth={2.2} />)}
    {t > bM && <><circle cx={xs[0]} cy={BASE + 135} r={60 + 4 * Math.sin(t * 4)} fill="none" stroke={GOLD} strokeOpacity={0.5} strokeWidth={2} /><Rings x={xs[0]} y={BASE + 135} t={t} at={bM} c={GOLD} R={200} n={2} /></>}
    <g opacity={rp(t, bM, 0.4)}><Pill x={xs[0] + 260} y={BASE + 135} s="most money" bg={GOLD} size={30} /></g>
    <g opacity={rp(t, bEx, 0.4) * (1 - w)}><Lb x={xs[0]} y={BASE + 120} s="$" size={40} c={GOLD} /></g>
  </Svg>;
};

// ── paper · the sun arc 9:30 → 16:00; the afternoon newspaper (with the day's low) flies back to the morning trade.  b = [trading, morning, afternoon, newspaper]
export const Newspaper: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bTr, bMo, bAf, bNp] = b; const cx = 960, cy = 740, R = 560; const P = (u: number) => [cx - Math.cos(u * Math.PI) * R, cy - Math.sin(u * Math.PI) * R * 0.9] as const;
  const e = rp(t, 0, 1.2, EIO); const arcPts = Array.from({ length: 81 }, (_, i) => P(i / 80));
  const sunU = lerp(0.12, 0.12, 1); const [sx, sy] = P(sunU); const [ax, ay] = P(0.85); const fly = rp(t, bNp, 1.0, EIO); const px = lerp(ax, sx + 160, fly), py = lerp(ay, sy - 40, fly) - Math.sin(fly * Math.PI) * 120;
  const paper = (x: number, y: number, o: number) => <g transform={`translate(${x},${y}) rotate(${lerp(8, -6, fly)})`} opacity={o}>
    <rect x={-80} y={-100} width={160} height={200} rx={6} fill="rgba(4,9,13,0.75)" stroke="#fff" strokeWidth={2.4} />
    <line x1={-60} x2={60} y1={-74} y2={-74} stroke="#fff" strokeWidth={5} />
    {[0, 1, 2, 3, 4].map((k) => <line key={k} x1={-60} x2={k % 2 ? 20 : 60} y1={-44 + k * 18} y2={-44 + k * 18} stroke={W(0.6)} strokeWidth={2} />)}
    <path d="M-56,70 L-30,46 L-6,60 L18,28 L56,62" fill="none" stroke={NEG} strokeWidth={2.4} /><circle cx={56} cy={62} r={4} fill={NEG} />
  </g>;
  return <Svg>
    <line x1={cx - R - 60} x2={cx + R + 60} y1={cy} y2={cy} stroke={W(0.35)} />
    {dr(path(arcPts), e, W(0.5), 1.8, { strokeDasharray: "3 8" })}
    <Lb x={cx - R} y={cy + 50} s="9:30" size={28} o={0.75} /><Lb x={cx + R} y={cy + 50} s="16:00" size={28} o={0.75} />
    {/* morning sun */}
    <g transform={`translate(${sx},${sy})`} opacity={rp(t, bMo - 0.6, 0.5)}>
      <circle r={44} fill="none" stroke={GOLD} strokeWidth={2.6} />
      {Array.from({ length: 12 }, (_, k) => { const a = k * Math.PI / 6 + t * 0.3; return <line key={k} x1={Math.cos(a) * 58} y1={Math.sin(a) * 58} x2={Math.cos(a) * 78} y2={Math.sin(a) * 78} stroke={GOLD} strokeWidth={2} />; })}
    </g>
    <g opacity={rp(t, bTr, 0.4)}><circle cx={sx} cy={cy} r={10} fill={GOLD} /><Lb x={sx} y={cy - 24} s="BUY" size={26} c={GOLD} w={500} /></g>
    <g opacity={rp(t, bMo, 0.4)}><Pill x={sx} y={sy - 130} s="morning" size={28} /></g>
    {/* afternoon */}
    <g opacity={rp(t, bAf, 0.4)}><circle cx={ax} cy={ay} r={30} fill="none" stroke={NEG} strokeWidth={2} strokeDasharray="3 5" /><Pill x={ax} y={ay - 170} s="afternoon" bg={NEG} size={28} /></g>
    {paper(px, py, rp(t, bAf, 0.4))}
    {t > bNp + 1 && <Rings x={sx + 160} y={sy - 40} t={t} at={bNp + 1} c={NEG} R={220} n={2} />}
  </Svg>;
};

// ── redo / proper · a minute grid (rows = breakout days, columns = minutes) fills row by row; "1,999 days"; check + "?" on "properly".  b = [oneMinute, day, did, properly]
export const MinuteGrid: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bM, bD, bDid, bPr] = b; const ROWS = 26, COLS = 78, X0 = 300, Y0 = 220, SX = 17, SY = 20; const fill = rp(t, bM - 0.4, bD - bM + 1.2, (x) => x);
  const scanX = X0 + ((t * 1.2) % 1) * COLS * SX;
  return <Svg>
    {Array.from({ length: ROWS }, (_, r) => { const ro = c01(fill * ROWS - r); return ro > 0 ? <g key={r} opacity={ro}>
      {Array.from({ length: COLS }, (_, c) => <circle key={c} cx={X0 + c * SX} cy={Y0 + r * SY} r={c % 13 === 0 ? 2.6 : 1.7} fill={c % 13 === 0 ? GOLD : "#fff"} opacity={c % 13 === 0 ? 0.9 : 0.45} />)}</g> : null; })}
    {fill > 0 && <line x1={scanX} x2={scanX} y1={Y0 - 20} y2={Y0 + ROWS * SY} stroke={POS} strokeOpacity={0.45} strokeWidth={2} />}
    <Lb x={X0} y={Y0 - 40} s="9:30" size={26} o={0.7} a="start" /><Lb x={X0 + (COLS - 1) * SX} y={Y0 - 40} s="16:00" size={26} o={0.7} a="end" />
    <g opacity={rp(t, bD, 0.4)}><Pill x={960} y={800} s={`${fmtN(SRC.data.minuteDays)} days`} size={32} /></g>
    <Check x={960 + 170} y={800} e={rp(t, bDid, 0.4)} r={26} />
    {t > bPr - 0.2 && <QMark t={t} at={bPr - 0.2} x={1720} y={300} size={150} fs={false} />}
  </Svg>;
};

void display; void EZ; void TickRing;
