// WIN90 v1 · 03_math — Round 1: the math. Micro Nasdaq: 5 pts = $10, 25 pts = $50 → one loss eats five wins → break-even 5 of 6 = 83.3%.
// The EXPECTANCY LINE (exact arithmetic of the 5/25 bracket: E = 30·w − 25 points per trade): 90% → +2.0 (mint), zero at 83.3 (gold);
// below 83.3 the line turns coral with a "losing money" pill and NO number (81.3 is revealed only in 04). ≈46 trades/day (spoken).
// Printed numbers: 5 / 25 (SRC.claim), $10 / $50 / $2 (SRC.math, narration), 83.3 (SRC.math.be), 83 (SRC.claim.be), 90 (SRC.claim.win), +2.0 (SRC.math.at90), 46 (SRC.math.perDay).
import React from "react";
import { Svg, Lb, Big, Pill, Glow, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, POS, NEG, C, display, Link, Pulse, TickRing, count, Fly, WinDial, path, MINUS } from "../motifs";
import { QMark } from "../story";
import { shake } from "../../exits1/figs/01";
import { BracketW, DialW, Pop, Halo, Rings, Rays, back, drift, sc, slamK } from "./01";
import { SRC } from "../data";

const M = SRC.math;
export const RoundTag: React.FC<{ t: number }> = ({ t }) => <g opacity={0.6 * rp(t, 0, 0.4)}>
  <circle cx={100} cy={70} r={9} fill={GOLD} /><circle cx={100} cy={70} r={16 + 3 * Math.sin(t * 3)} fill="none" stroke={GOLD} strokeWidth={1.4} />
  <text x={128} y={80} fill={W(0.8)} fontFamily={display} fontSize={28} letterSpacing="0.08em">ROUND 1 · THE MATH</text></g>;

// ── win → eat · COIN: the micro Nasdaq coin "$2 / point"; the mint target band grows on "five", "$10" flies out on "ten";
// lose IMPACT_METAL: the coral stop band slams 25 pts down (shake), "$50" on "fifty".  b = [micro, five, ten, lose, fifty]
export const M2Bet: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bMicro, b5, b10, bLose, b50] = b; const X = 560, Y = 330, Wd = 680, PPP = 16; const sx = shake(t, bLose, 16);
  return <Svg>
    <RoundTag t={t} />
    <g transform={`translate(${sx},0)`}>
      <BracketW t={t} x={X} y={Y} w={Wd} ppp={PPP} atT={b5} atS={bLose} d={0.6} labT="+5 pts" labS={`${MINUS}25 pts`} lx={X + Wd + 50} />
      {t >= bLose && <Rings x={X + Wd / 2} y={Y + 200} t={t} at={bLose} c={NEG} R={380} n={3} />}
    </g>
    {/* the coin */}
    <g transform={sc(250, 330, back(t, 0, 0.4) || 0.001)}>
      <circle cx={250} cy={330} r={118} fill="rgba(4,9,13,0.6)" stroke={POS} strokeWidth={2.6} />
      <TickRing x={250} y={330} r={132} t={t} n={60} major={5} c={POS} spin={12} o={0.6} />
      <ellipse cx={250} cy={330} rx={118 * Math.abs(Math.cos(t * 1.6))} ry={118} fill="none" stroke={W(0.25)} strokeWidth={1.2} />
      <Big x={250} y={358} s="$2" size={92} c="#fff" /><Lb x={250} y={410} s="per point" size={28} c={W(0.75)} />
    </g>
    <Pop x={250} y={160} t={t} at={bMicro - 0.05}><Pill x={250} y={160} s="micro Nasdaq" size={32} /></Pop>
    {t < b10 + 0.05 && <Fly s="$10" x1={250} y1={330} x2={1650} y2={300} t={t} at={b10 - 0.35} d={0.4} s1={50} s2={96} c={POS} />}
    {t >= b10 + 0.05 && <g transform={sc(1650, 280, slamK(t, b10 + 0.05, 0.15))}><Big x={1650} y={300} s="$10" size={96} c={POS} /><Halo x={1650} y={270} t={t} at={b10 + 0.05} c={POS} r0={90} R={110} /></g>}
    {t >= bLose && <g transform={sc(1650, 600, slamK(t, b50, 0.15))} opacity={rp(t, b50 - 0.1, 0.2)}><Big x={1650} y={620} s="$50" size={110} c={NEG} /></g>}
    {t >= b50 && <Halo x={1650} y={585} t={t} at={b50} c={NEG} r0={100} R={120} />}
  </Svg>;
};

// ── eat → be · POP_BUBBLE_MULTI: five mint $10 squares pop; one coral $50 block (5× wide, to scale) slides in on "loss" and EATS them one by one; "1 loss = 5 wins".
// b = [loss, eats, wins]
export const M3Eat: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bLoss, bEats, bWins] = b; const S = 110, G = 20, MX = 860, Y = 400; const p = rp(t, bEats, 0.85, EIO); const ex = lerp(lerp(-700, 160, rp(t, bLoss, 0.4, EZ)), MX - 20, p);
  const right = ex + 5 * S + 4 * G;
  return <Svg>
    <RoundTag t={t} />
    <BracketW t={t + 5} x={1450} y={150} w={300} ppp={3} atT={0} atS={0} o={0.45} />
    {Array.from({ length: 5 }, (_, i) => { const x = MX + i * (S + G); const s = back(t, i * 0.07, 0.35); const gone = right > x + S / 2 ? rp(t, bEats + (i + 0.5) / 5 * 0.85 - 0.05, 0.18) : 0; if (s <= 0 || gone >= 1) return null;
      return <g key={i} transform={sc(x + S / 2, Y + S / 2, s * (1 - gone))}><rect x={x} y={Y + drift(t, i, 3)} width={S} height={S} rx={12} fill={POS} fillOpacity={0.2} stroke={POS} strokeWidth={2.6} />
        <Lb x={x + S / 2} y={Y + S / 2 + 12 + drift(t, i, 3)} s="$10" size={34} c="#fff" /></g>; })}
    {t >= bLoss - 0.05 && <g>
      <rect x={ex} y={Y - 4} width={5 * S + 4 * G} height={S + 8} rx={12} fill={NEG} fillOpacity={0.16} stroke={NEG} strokeWidth={3} />
      <Big x={ex + (5 * S + 4 * G) / 2} y={Y + S / 2 + 26} s="$50" size={76} c={NEG} />
      {p > 0 && p < 1 && [0, 1].map((k) => <circle key={k} cx={right} cy={Y + S / 2} r={20 + k * 30 + 20 * ((t * 3) % 1)} fill="none" stroke={NEG} strokeOpacity={0.5} strokeWidth={1.6} />)}
    </g>}
    <Lb x={960} y={330} s="5 wins" size={34} c={POS} o={rp(t, 0.3, 0.3) * (1 - rp(t, bEats + 0.6, 0.3))} />
    <Lb x={960} y={600} s="1 loss" size={34} c={NEG} o={rp(t, bLoss, 0.3)} />
    <Pop x={960} y={720} t={t} at={bWins - 0.05}><Pill x={960} y={720} s="1 loss = 5 wins" size={46} /></Pop>
    {t >= bWins && <Rings x={960} y={720} t={t} at={bWins} c="#fff" R={320} n={2} />}
  </Svg>;
};

// ── be → right · RISER: six trade dots (5 mint + 1 coral) on "five … six"; b833 VERDICT: the gold dial sweeps to 83.3% and lands; "25 / (25 + 5)"; "just to break even".
// b = [five, six, b833, just]
export const M4BE: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [b5, b6, bV, bJust] = b; const land = bV + 0.8;
  return <Svg>
    <RoundTag t={t} />
    {Array.from({ length: 6 }, (_, i) => { const x = 700 + i * 104, y = 200; const at = i < 5 ? b5 + i * 0.1 : b6; const s = back(t, at, 0.35); if (s <= 0) return null; const c = i < 5 ? POS : NEG;
      return <g key={i} transform={sc(x, y, s)}><circle cx={x} cy={y + drift(t, i, 3)} r={30} fill={c} fillOpacity={0.3} stroke={c} strokeWidth={2.6} /></g>; })}
    <Pop x={1400} y={200} t={t} at={b6 + 0.1}><Pill x={1400} y={200} s="5 of 6" size={44} /></Pop>
    <DialW t={t} x={960} y={570} r={230} v={M.be} at={bV} d={0.8} col={GOLD} be={M.be} big={124} txt={t < bV ? "" : undefined} e={rp(t, 0, 0.6)} />
    {t >= land && <><Halo x={960} y={570} t={t} at={land} c={GOLD} r0={240} R={200} /><Rays x={960} y={570} t={t} at={land} c={GOLD} n={22} r0={250} r1={150} /></>}
    <g opacity={rp(t, bV - 0.2, 0.4)}><Lb x={1500} y={560} s="25 ÷ (25 + 5)" size={44} c={W(0.75)} a="start" /><Lb x={1500} y={620} s={`= ${M.be}%`} size={44} c={GOLD} a="start" /></g>
    <Link x1={1490} y1={590} x2={1200} y2={590} t={t} at={bV} d={0.35} c={GOLD} />
    <Pop x={380} y={570} t={t} at={bJust - 0.05}><Pill x={380} y={570 + drift(t, 1, 3)} s="just to break even" size={36} bg={GOLD} /></Pop>
    <Link x1={540} y1={570} x2={720} y2={570} t={t} at={bJust} d={0.3} c={GOLD} />
  </Svg>;
};

// ── right → at90 · CONFIRM: his 83% (TEAL) = the math 83.3% (gold) → a mint check; joke POP: a ring of "trading Twitter" dots, half of it dims, he sits ahead.
// b = [correctly, joke, half, twitter]
export const M5Right: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bCor, bJoke, bHalf, bTw] = b; const ck = back(t, 0.05, 0.4); const hf = rp(t, bHalf, 0.5);
  return <Svg>
    <RoundTag t={t} />
    <WinDial t={t} x={420} y={470} r={190} v={M.be} at={-2} d={0.1} col={GOLD} beLab={false} big={96} e={1} />
    <Pop x={960} y={260} t={t} at={0}><Pill x={960} y={260} s={`his ${SRC.claim.be}%`} size={40} bg={TEAL} /></Pop>
    <Pop x={960} y={660} t={t} at={0.1}><Pill x={960} y={660} s={`math ${M.be}%`} size={40} bg={GOLD} /></Pop>
    {ck > 0 && <g transform={`translate(960,460) scale(${ck})`}><circle r={86} fill={POS} fillOpacity={0.2} stroke={POS} strokeWidth={3} />
      <path d="M-38,2 L-10,30 L40,-28" fill="none" stroke={POS} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></g>}
    {t >= 0.05 && <Rings x={960} y={460} t={t} at={0.05} c={POS} R={300} n={3} />}
    <Pop x={960} y={800} t={t} at={bCor - 0.05}><Pill x={960} y={800} s="correct" size={36} bg={POS} /></Pop>
    <Link x1={620} y1={470} x2={860} y2={460} t={t} at={0.15} d={0.3} c={GOLD} />
    {/* joke: trading Twitter */}
    <g opacity={rp(t, bJoke - 0.05, 0.25)}>
      {Array.from({ length: 48 }, (_, i) => { const a = (i / 48) * Math.PI * 2 - Math.PI / 2 + t * 0.15; const x = 1530 + Math.cos(a) * 170, y = 470 + Math.sin(a) * 170; const s = back(t, bJoke + i * 0.012, 0.3);
        const behind = i >= 24; return <circle key={i} cx={x} cy={y} r={9 * s} fill={W(behind ? lerp(0.7, 0.18, hf) : 0.7)} />; })}
      <TickRing x={1530} y={470} r={215} t={t} n={72} major={6} c={W(0.3)} spin={-6} />
      <circle cx={1530} cy={470} r={22 + 3 * Math.sin(t * 4)} fill={POS} opacity={rp(t, bHalf, 0.3)} />
      <Lb x={1530} y={530} s="him" size={30} c={POS} o={rp(t, bHalf, 0.3)} />
    </g>
    <Pop x={1530} y={760} t={t} at={bTw - 0.25}><Pill x={1530} y={760} s="half of trading Twitter" size={32} /></Pop>
  </Svg>;
};

// ── The EXPECTANCY LINE (one spec, at90 → gap): E = 30·w − 25 pts/trade for w = 75…95 %. at90 PILL_UP (line draws, TEAL claim tick rises) · p2 CASH (+2.0 mint)
// · n46 ROLL 1.0 s ≈46 trades/day · real COINS_POUR (mint profit wedge + coins) · at81 PILL_DOWN (segment below 83.3 turns coral, drawn downward)
// · m06 DROP_BASS (coral wedge + "losing money", NO number) · forever TICK (coral trade dots stream down the line).
// b = [ninety, p2, n46, real, money, at81, m06, forever, forever2]
const X0 = 240, XW = 1200, Y0 = 520, PY = 90;
const LX = (w: number) => X0 + ((w - 75) / 20) * XW; const E = (w: number) => 30 * (w / 100) - 25; const LY = (w: number) => Y0 - E(w) * PY;
const BE = 250 / 3; // 83.33…
export const M6Line: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [b90, bP2, bN46, bReal, bMoney, bLow, bM06, bFor, bFor2] = b; const ax = rp(t, 0, 0.5, EZ); const ln = rp(t, 0.05, 0.8, EIO);
  const n = count(t, bN46, 1.0, M.perDay); const cor = rp(t, bLow, 0.7, EIO); const wedge = rp(t, bM06, 0.4, EZ); const mintW = rp(t, bReal, 0.6, EZ); const sx = shake(t, bM06, 12);
  return <Svg>
    <RoundTag t={t} />
    <g transform={`translate(${sx},0)`}>
      {/* axes */}
      <line x1={X0} x2={lerp(X0, X0 + XW, ax)} y1={800} y2={800} stroke={W(0.5)} strokeWidth={1.6} />
      {[75, 80, 85, 90, 95].map((v, i) => <g key={v} opacity={rp(t, 0.1 + i * 0.06, 0.3)}><line x1={LX(v)} x2={LX(v)} y1={792} y2={812} stroke={W(0.5)} strokeWidth={1.6} /><Lb x={LX(v)} y={850} s={`${v}%`} size={30} c={W(0.6)} /></g>)}
      <Lb x={X0 + XW + 20} y={808} s="win rate" size={28} c={W(0.5)} a="start" o={ax} />
      <line x1={X0} x2={lerp(X0, X0 + XW, ax)} y1={Y0} y2={Y0} stroke={W(0.45)} strokeWidth={1.4} strokeDasharray="6 8" />
      <Lb x={X0 - 22} y={Y0 + 10} s="0" size={30} c={W(0.7)} a="end" o={ax} />
      <Lb x={X0} y={185} s="points per trade" size={28} c={W(0.55)} a="start" o={ax} />
      {/* profit wedge (mint) and loss wedge (coral, no number) */}
      {mintW > 0 && <path d={`M${LX(BE)},${Y0} L${LX(95)},${LY(95)} L${LX(95)},${Y0} Z`} fill={POS} fillOpacity={0.16 * mintW + 0.04 * Math.sin(t * 3) * mintW} />}
      {wedge > 0 && <path d={`M${LX(BE)},${Y0} L${LX(75)},${LY(75)} L${LX(75)},${Y0} Z`} fill={NEG} fillOpacity={0.2 * wedge + 0.05 * Math.sin(t * 4) * wedge} />}
      {/* the line: white, the part below break-even re-strokes coral (drawn downward from 83.3) */}
      <Glow d={`M${LX(75)},${LY(75)} L${LX(95)},${LY(95)}`} c="#fff" sw={2.6} e={ln} />
      {cor > 0 && <Glow d={`M${LX(BE)},${LY(BE)} L${LX(BE) - (LX(BE) - LX(75)) * cor},${LY(BE) + (LY(75) - LY(BE)) * cor}`} c={NEG} sw={3.6} e={1} />}
      {/* break-even (gold) */}
      <line x1={LX(BE)} x2={LX(BE)} y1={lerp(Y0, 230, ax)} y2={lerp(Y0, 790, ax)} stroke={GOLD} strokeWidth={2.4} strokeDasharray="8 7" />
      <circle cx={LX(BE)} cy={Y0} r={10 + 2 * Math.sin(t * 4)} fill={GOLD} opacity={ln} />
      <Lb x={LX(BE)} y={215} s={`break-even ${M.be}%`} size={30} c={GOLD} o={ax} />
      {/* his 90% (TEAL claim) → +2.0 */}
      <g opacity={rp(t, b90 - 0.05, 0.3)}>
        <line x1={LX(90)} x2={LX(90)} y1={lerp(800, LY(90) - 4, rp(t, b90, 0.45, EZ))} y2={800} stroke={TEAL} strokeWidth={2.6} strokeDasharray="6 6" />
        <Lb x={LX(90) + 14} y={770} s="his 90%" size={30} c={TEAL} a="start" />
      </g>
      {t >= bP2 && <g><circle cx={LX(90)} cy={LY(90)} r={12 * back(t, bP2, 0.35)} fill={POS} /><Pulse x={LX(90)} y={LY(90)} t={t} at={bP2} c={POS} R={160} n={2} />
        <g transform={sc(LX(90) - 40, LY(90) - 70, slamK(t, bP2, 0.15))}><Big x={LX(90) - 40} y={LY(90) - 50} s={`+${M.at90.toFixed(1)}`} size={112} c={POS} a="end" /></g>
        <Lb x={LX(90) - 40} y={LY(90) - 8} s="points / trade" size={30} c={POS} a="end" o={rp(t, bP2 + 0.2, 0.3)} /></g>}
      {/* coins pour from the profit wedge into the money ring */}
      {t >= bReal && Array.from({ length: 14 }, (_, i) => { const st = bReal + i * 0.12; const u = ((t - st) * 0.9) % 1; if (t < st) return null; const x = lerp(LX(91), 1660, u), y = lerp(LY(91), 640, u) - Math.sin(u * Math.PI) * 120;
        return <circle key={i} cx={x} cy={y} r={9} fill="none" stroke={POS} strokeWidth={2.4} opacity={0.9 * (1 - u) * (1 - rp(t, bLow, 0.4))} />; })}
      {/* coral trade dots stream down the losing segment, forever */}
      {t >= bFor && Array.from({ length: 6 }, (_, i) => { const u = ((t - bFor) * 0.7 + i / 6) % 1; const w = lerp(BE, 75, u); return <circle key={i} cx={LX(w)} cy={LY(w)} r={8} fill={NEG} opacity={0.9 * (1 - u * 0.6)} />; })}
    </g>
    <Pop x={470} y={600} t={t} at={bM06 + 0.05}><Pill x={470} y={600} s="losing money" size={40} bg={NEG} /></Pop>
    {t >= bM06 && <Rings x={LX(BE) - 120} y={Y0 + 110} t={t} at={bM06} c={NEG} R={320} n={3} />}
    <Pop x={480} y={330} t={t} at={bFor - 0.05}><Pill x={480} y={330} s="every trade" size={36} /></Pop>
    {t >= bFor2 - 0.1 && <g opacity={rp(t, bFor2 - 0.1, 0.3)}><path d="M440,420 C400,380 360,380 360,420 C360,460 400,460 440,420 C480,380 520,380 520,420 C520,460 480,460 440,420 Z" fill="none" stroke={NEG} strokeWidth={4} pathLength={1} strokeDasharray={`${rp(t, bFor2 - 0.1, 0.6)} 1`} /></g>}
    {/* ≈46 trades a day */}
    <g opacity={rp(t, bN46 - 0.1, 0.25) * (1 - 0.5 * rp(t, bLow, 0.5))}>
      <TickRing x={1680} y={360} r={150} t={t} n={46} major={46} c={W(0.4)} spin={8} e={rp(t, bN46, 1.0)} />
      <Big x={1680} y={392} s={`≈${Math.round(n)}`} size={110} c="#fff" />
      <Lb x={1680} y={450} s="trades / day" size={30} c={W(0.75)} />
    </g>
    {t >= bN46 + 1.0 && <Halo x={1680} y={360} t={t} at={bN46 + 1.0} c="#fff" r0={150} R={110} />}
    <g opacity={rp(t, bReal, 0.3) * (1 - 0.5 * rp(t, bLow, 0.5))}>
      <circle cx={1660} cy={640} r={56 + 3 * Math.sin(t * 3)} fill={POS} fillOpacity={0.12} stroke={POS} strokeWidth={2.4} />
      <Lb x={1660} y={652} s="$" size={44} c={POS} />
    </g>
    <Pop x={1660} y={750} t={t} at={bMoney - 0.05}><Pill x={1660} y={750} s="real money" size={36} bg={POS} /></Pop>
  </Svg>;
};

/** Thin-line car glyph. */
const Car: React.FC<{ x: number; y: number; s?: number; c?: string; e?: number }> = ({ x, y, s = 1, c = NEG, e = 1 }) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-150,20 L-150,-10 L-100,-20 L-60,-62 L60,-62 L105,-20 L150,-10 L150,20 Z" fill="none" stroke={c} strokeWidth={3} pathLength={1} strokeDasharray={`${e} 1`} strokeLinejoin="round" />
  <line x1={0} x2={0} y1={-62} y2={-20} stroke={c} strokeWidth={2} opacity={e} />
  <circle cx={-85} cy={22} r={28} fill="rgba(4,9,13,0.9)" stroke={c} strokeWidth={3} opacity={e} /><circle cx={85} cy={22} r={28} fill="rgba(4,9,13,0.9)" stroke={c} strokeWidth={3} opacity={e} />
</g>;

// ── gap → hook · WHOOSH_TICK: the win-rate axis (75–95 %) with the gold 83.3 tick; three IMPACT_PUNCH: a "a few points" brace spans the break-even (no numbers);
// inc: mint side → "passive income"; car RECORD_SCRATCH: coral side → "a hobby" + a car.  b = [percentage, three, inc, passive, car, carword]
const AX = (w: number) => 200 + (w - 75) * 76;
export const M7Gap: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bPct, bThree, bInc, bPas, bCar, bCarW] = b; const g = rp(t, 0, 0.5, EZ); const Y = 560; const br = rp(t, bThree, 0.35, EIO);
  const wob = t >= bCar && t < bCar + 0.5 ? Math.sin((t - bCar) * 40) * 6 * (1 - (t - bCar) / 0.5) : 0; const L = AX(80), R2 = AX(250 / 3 + 10 / 3);
  return <Svg>
    <RoundTag t={t} />
    <g transform={sc(960, Y, lerp(0.75, 1, g))} opacity={g}>
      <rect x={AX(75)} y={Y - 16} width={AX(BE) - AX(75)} height={32} fill={NEG} fillOpacity={0.22 * rp(t, bCar, 0.4)} />
      <rect x={AX(BE)} y={Y - 16} width={AX(95) - AX(BE)} height={32} fill={POS} fillOpacity={0.22 * rp(t, bInc, 0.4)} />
      <line x1={AX(75)} x2={AX(95)} y1={Y} y2={Y} stroke={W(0.75)} strokeWidth={2.4} />
      {Array.from({ length: 21 }, (_, i) => { const v = 75 + i; const mj = v % 5 === 0; return <g key={v}><line x1={AX(v)} x2={AX(v)} y1={Y - (mj ? 18 : 9)} y2={Y + (mj ? 18 : 9)} stroke={W(mj ? 0.6 : 0.3)} strokeWidth={mj ? 2 : 1.2} />
        {mj && <Lb x={AX(v)} y={Y + 60} s={`${v}%`} size={30} c={W(0.55)} />}</g>; })}
      <line x1={AX(BE)} x2={AX(BE)} y1={Y - 90} y2={Y + 30} stroke={GOLD} strokeWidth={4} />
      <Lb x={AX(BE)} y={Y - 104} s={`${M.be}%`} size={40} c={GOLD} />
      <line x1={AX(90)} x2={AX(90)} y1={Y - 40} y2={Y + 40} stroke={TEAL} strokeWidth={2.4} strokeDasharray="5 5" opacity={0.7} />
      <Lb x={AX(90)} y={Y + 110} s="his 90%" size={28} c={TEAL} o={0.8} />
    </g>
    {/* the expectancy line, folded down onto the axis (ghost) */}
    <g opacity={0.45 * (1 - rp(t, bThree, 0.5))}>
      <Glow d={`M${AX(75)},${Y + 150} L${AX(BE)},${Y}`} c={NEG} sw={2.2} e={rp(t, 0.1, 0.6)} />
      <Glow d={`M${AX(BE)},${Y} L${AX(95)},${Y - 210}`} c={POS} sw={2.2} e={rp(t, 0.3, 0.6)} />
    </g>
    {t >= bPct && <><Pulse x={AX(BE)} y={Y} t={t} at={bPct} c={GOLD} R={260} n={3} /><Rings x={AX(BE)} y={Y} t={t} at={bPct} c={GOLD} R={300} n={2} /></>}
    <Pop x={AX(BE)} y={Y + 190} t={t} at={bPct - 0.05}><Pill x={AX(BE)} y={Y + 190} s="percentage points" size={34} bg={GOLD} /></Pop>
    {Array.from({ length: 3 }, (_, k) => { const ph = ((t * 0.5) + k / 3) % 1; return <circle key={k} cx={AX(BE)} cy={Y} r={20 + ph * 140} fill="none" stroke={GOLD} strokeOpacity={0.4 * (1 - ph)} strokeWidth={1.4} />; })}
    {/* the brace: a few points, centred on break-even */}
    {br > 0 && <g transform={sc(AX(BE), 360, slamK(t, bThree, 0.12))}>
      <path d={`M${L},400 Q${L},360 ${L + 40},360 L${AX(BE) - 30},360 Q${AX(BE)},360 ${AX(BE)},330 Q${AX(BE)},360 ${AX(BE) + 30},360 L${R2 - 40},360 Q${R2},360 ${R2},400`} fill="none" stroke="#fff" strokeWidth={3} pathLength={1} strokeDasharray={`${br} 1`} />
      <Pill x={AX(BE)} y={280} s="a few points" size={42} o={br} />
    </g>}
    {t >= bThree && <Rings x={AX(BE)} y={360} t={t} at={bThree} c="#fff" R={360} n={3} />}
    <Link x1={R2} y1={400} x2={1500} y2={330} t={t} at={bInc} d={0.4} c={POS} />
    <Pop x={1560} y={300} t={t} at={bPas - 0.1}><Pill x={1560} y={300 + drift(t, 0, 3)} s="passive income" size={40} bg={POS} /></Pop>
    <Link x1={L} y1={400} x2={420} y2={330} t={t} at={bCar - 0.1} d={0.35} c={NEG} />
    <g transform={`rotate(${wob} 380 300)`}><Pop x={380} y={300} t={t} at={bCar - 0.05}><Pill x={380} y={300} s="a hobby" size={40} bg={NEG} /></Pop></g>
    {t >= bCarW - 0.15 && <g transform={`rotate(${wob * 0.6} 420 780)`}><Car x={420} y={790} s={back(t, bCarW - 0.15, 0.4)} e={rp(t, bCarW - 0.15, 0.5)} /></g>}
  </Svg>;
};

// ── hook · R→ "So which side of eighty-three is he on?" — the "?" stands on the gold 83.3 tick, coral side left, mint side right.
// b = [eighty-three, he]
export const M8Hook: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [b83, bHe] = b; const Y = 620;
  return <Svg>
    <RoundTag t={t} />
    <line x1={AX(75)} x2={AX(95)} y1={Y} y2={Y} stroke={W(0.6)} strokeWidth={2} />
    <rect x={AX(75)} y={Y - 14} width={AX(BE) - AX(75)} height={28} fill={NEG} fillOpacity={0.2} />
    <rect x={AX(BE)} y={Y - 14} width={AX(95) - AX(BE)} height={28} fill={POS} fillOpacity={0.2} />
    <line x1={AX(BE)} x2={AX(BE)} y1={Y - 60} y2={Y + 40} stroke={GOLD} strokeWidth={4} />
    <Lb x={AX(BE)} y={Y + 90} s={`${M.be}%`} size={40} c={GOLD} />
    <QMark t={t} x={AX(BE)} y={360} size={260} at={0.05} fs={false} />
    <Link x1={AX(BE) - 60} y1={Y - 40} x2={AX(78)} y2={Y - 40} t={t} at={b83} d={0.45} c={NEG} />
    <Link x1={AX(BE) + 60} y1={Y - 40} x2={AX(92)} y2={Y - 40} t={t} at={b83} d={0.45} c={POS} />
    {t >= b83 && <Pulse x={AX(BE)} y={Y} t={t} at={b83} c={GOLD} R={260} n={2} />}
    {t >= bHe && <Rings x={AX(BE)} y={360} t={t} at={bHe} c={C.peach} R={360} n={2} />}
  </Svg>;
};
void c01; void path;
