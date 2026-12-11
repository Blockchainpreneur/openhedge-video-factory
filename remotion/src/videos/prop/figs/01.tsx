// PROP v1 · 01_cold — the impossible question. A coin flip (no edge) gets paid by a prop firm; five coin accounts → 63% of 1,000 lives
// in profit; the textbook move (nine almost-uncorrelated strategies merged into ONE account) → 0 of 1,000. Then the 4 promises and "?".
// Printed numbers: 5, 63% (SRC.coin.five), 1,000 (SRC.data.lives), 9 (strategies), 0 / 1,000 (SRC.mix.nine). Paths/fields = geometry.
import React from "react";
import { Svg, Lb, Big, Pill, Glow, path, W, rp, lerp, c01, rng, EIO, GOLD, POS, NEG, C, display, DotField, PropPath, Coin, Bells, Link, walk } from "../motifs";
import { QMark } from "../story";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { SRC } from "../data";

const WIN5 = SRC.coin.five / 100; // 0.63

/** expanding landing ring that starts OUTSIDE a number (never crosses the digits). */
const Halo: React.FC<{ x: number; y: number; t: number; at: number; c?: string; r0?: number; R?: number }> = ({ x, y, t, at, c = "#fff", r0 = 200, R = 160 }) => <g>
  {[0, 1].map((k) => { const e = c01((t - at - k * 0.12) / 0.75); return e > 0 && e < 1 ? <circle key={k} cx={x} cy={y} r={r0 + R * e} fill="none" stroke={c} strokeWidth={5 * (1 - e) + 1} opacity={1 - e} /> : null; })}</g>;

// ── q1 · SLAM: the coin flips; its account (wild random walk) hits the mint target on "paid"; "prop firm" pill.  b = [flip, paid, prop]
// PropPath seed 22 · vol 1.6 · 160 steps: first (only) event = PAYOUT at step 69 → draw head reaches it exactly on "paid".
export const Q1Paid: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const rate = (69 / 160) / b[1]; const e = c01(t * rate); const PX = 640 + (69 / 160) * 1120, PY = 470 - 520 * 0.42;
  const sc = 0.88 + 0.12 * slam(t, 0) / 2.2;
  return <Svg>
    <Rings x={360} y={470} t={t} at={0} c={GOLD} R={520} n={4} /><Rays x={360} y={470} t={t} at={0} c={GOLD} n={20} r0={150} r1={220} />
    <g transform={`translate(360,470) scale(${sc}) translate(-360,-470)`}><Coin x={360} y={470} t={t} r={140} spin={t < b[0] ? 0.8 : 2.4} /></g>
    <Lb x={360} y={690} s="a coin flip" size={34} c={GOLD} o={rp(t, b[0] - 0.1, 0.3)} />
    <Link t={t} a={[510, 470]} b={[630, 470]} e={rp(t, 0.1, 0.4)} c={GOLD} />
    <PropPath t={t} e={e} x={1200} y={470} w={1120} h={520} vol={1.6} seed={22} steps={160} />
    {t >= b[1] && <><Rings x={PX} y={PY} t={t} at={b[1]} c={POS} R={260} n={3} /><Rays x={PX} y={PY} t={t} at={b[1]} c={POS} n={16} r0={30} r1={120} /></>}
    <Pill x={PX} y={PY - 70} s="PAID" bg={POS} size={40} o={rp(t, b[1], 0.25)} />
    <Pill x={1200} y={840} s="prop firm" size={36} o={rp(t, b[2] - 0.05, 0.3)} />
  </Svg>;
};

// ── q2 · "No edge. Random trades.": the coin keeps flipping; each flip fires a random trade tick (up mint / down coral) along a tape.  b = [random, trades]
export const Q2NoEdge: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const R = rng(41); const fl = Array.from({ length: 22 }, () => R() > 0.5); const dt = 0.16; const shown = Math.floor(c01((t - b[0] + 0.3) / (22 * dt)) * 22);
  return <Svg>
    <Rings x={360} y={470} t={t} at={0} c="#fff" R={300} n={2} />
    <Coin x={360} y={470} t={t + 2} r={130} spin={2.4} />
    {/* the two equal halves of a fair coin (no edge): mint arc vs coral arc, same length */}
    <path d="M360,290 A180,180 0 0 1 360,650" fill="none" stroke={POS} strokeWidth={3} opacity={0.7 * rp(t, 0.1, 0.5)} />
    <path d="M360,650 A180,180 0 0 1 360,290" fill="none" stroke={NEG} strokeWidth={3} opacity={0.7 * rp(t, 0.1, 0.5)} />
    <Pill x={360} y={760} s="no edge" size={40} o={rp(t, 0, 0.3)} />
    <line x1={620} x2={1800} y1={470} y2={470} stroke={W(0.3)} strokeWidth={1.3} strokeDasharray="3 9" />
    <Link t={t} a={[500, 470]} b={[640, 470]} e={rp(t, b[0] - 0.2, 0.3)} c={GOLD} />
    {fl.slice(0, shown).map((up, i) => { const x = 680 + i * 52; const k = rp(t, b[0] - 0.3 + i * dt, 0.2); const hgt = (60 + 90 * ((i * 37) % 7) / 7) * k;
      return <g key={i}><line x1={x} x2={x} y1={470} y2={470 + (up ? -hgt : hgt)} stroke={up ? POS : NEG} strokeWidth={6} strokeLinecap="round" />
        <circle cx={x} cy={470 + (up ? -hgt : hgt)} r={6} fill={up ? POS : NEG} /></g>; })}
    <Lb x={1210} y={760} s="random trades" size={40} c="#fff" o={rp(t, b[1] - 0.1, 0.3)} />
  </Svg>;
};

// ── q3 · POP ×5: five coin accounts (five coins, each linked to its own wild account).  b = [accounts]
const FIVE = [22, 7, 4, 6, 9];
export const Q3Five: React.FC<{ t: number; b: [number] }> = ({ t, b }) => <Svg>
  {FIVE.map((sd, i) => { const y = 180 + i * 140; const k = rp(t, i * 0.1, 0.3); const sp = 1 + 0.25 * Math.pow(1 - k, 2);
    return <g key={i} opacity={k}>
      <g transform={`translate(300,${y}) scale(${sp}) translate(-300,${-y})`}><Coin x={300} y={y} t={t + i} r={50} spin={2 + i * 0.2} /></g>
      <Rings x={300} y={y} t={t} at={i * 0.1} c={GOLD} R={110} n={2} />
      <Link t={t} a={[360, y]} b={[440, y]} e={rp(t, 0.1 + i * 0.1, 0.3)} c={GOLD} dots={2} />
      <PropPath t={t} e={rp(t, 0.15 + i * 0.1, 1.3, EIO)} x={980} y={y + 10} w={1060} h={120} vol={1.6} seed={sd} steps={120} />
    </g>; })}
  <Big x={1700} y={520} s="5" size={220} o={rp(t, 0.2, 0.3)} />
  <Lb x={1700} y={600} s="coin accounts" size={34} c={GOLD} o={rp(t, b[0] - 0.1, 0.3)} />
</Svg>;

// ── q4 · ROLL 1.40 s: the five accounts feed 1,000 simulated lives; colours reveal as "63%" counts; "of 1,000 lives" · "in profit".  b = [thousand, profit]
export const Q4Lives: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const v = t >= 1.4 ? SRC.coin.five : Math.round(lerp(0, SRC.coin.five, rp(t, 0, 1.4, EIO)));
  return <Svg>
    <g opacity={0.4}>{FIVE.map((sd, i) => <PropPath key={i} t={t} x={390} y={260 + i * 100} w={480} h={80} vol={1.6} seed={sd} steps={120} walls={0.6} />)}</g>
    <Link t={t} a={[660, 470]} b={[830, 470]} e={rp(t, 0, 0.4)} c={GOLD} />
    <DotField t={t} n={SRC.data.lives} win={WIN5} x={1130} y={470} r={290} e={rp(t, 0, 0.7)} eCol={rp(t, 0.2, 1.2)} />
    <Big x={1650} y={510} s={`${v}%`} size={150} c={POS} />
    {t >= 1.4 && <Halo x={1650} y={470} t={t} at={1.4} c={POS} r0={180} />}
    <Lb x={1650} y={580} s="of 1,000 lives" size={34} c="#fff" o={rp(t, b[0] - 0.1, 0.3)} />
    <Pill x={1650} y={660} s="in profit" bg={POS} size={36} o={rp(t, b[1] - 0.05, 0.3)} />
  </Svg>;
};

// ── q5 · TRANSITION: the 63% field slides aside; the textbook opens.  b = [textbook, move]
export const Q5Book: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => { const m = rp(t, 0, 0.7, EIO); const bk = rp(t, b[0] - 0.2, 0.6, EIO);
  const page = (s: 1 | -1) => `M1260,600 C${1260 + s * 90},560 ${1260 + s * 200},560 ${1260 + s * 260},590 L${1260 + s * 260},${590 - 300 * bk} C${1260 + s * 200},${560 - 300 * bk} ${1260 + s * 90},${560 - 300 * bk} 1260,${600 - 300 * bk} Z`;
  return <Svg>
    <g transform={`translate(${lerp(0, -560, m)},0)`} opacity={lerp(1, 0.55, m)}>
      <DotField t={t + 3} n={SRC.data.lives} win={WIN5} x={1130} y={470} r={lerp(290, 220, m)} />
      <Big x={1130} y={lerp(860, 820, m)} s="63%" size={90} c={POS} o={m} />
    </g>
    <Link t={t} a={[820, 470]} b={[1000, 430]} e={rp(t, b[0], 0.4)} c={W(0.7)} />
    <g opacity={bk}><path d={page(-1)} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={2.2} /><path d={page(1)} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={2.2} />
      {[0, 1, 2, 3].map((i) => <g key={i} opacity={0.35}><line x1={1050} x2={1220} y1={380 + i * 45} y2={380 + i * 45} stroke="#fff" strokeWidth={2} /><line x1={1300} x2={1470} y1={380 + i * 45} y2={380 + i * 45} stroke="#fff" strokeWidth={2} /></g>)}</g>
    <Rings x={1260} y={450} t={t} at={b[0]} c={C.peach} R={320} n={2} />
    <Pill x={1260} y={720} s="the textbook move" size={40} o={rp(t, b[1] - 0.1, 0.3)} />
  </Svg>;
};

// ── q6 · LASER ZAP: nine real strategies (nine distinct lines) zap in; "almost uncorrelated"; on "one" they link into ONE account,
// whose mixed path barely moves (seed 7 · vol 0.35 · drift −0.4: no payout, no reset). Last second (riser before q7): the walls close in.
// b = [uncorrelated, one, account, end]  (end = q7 − q6)
const NINE = Array.from({ length: 9 }, (_, i) => walk(60, 100 + i * 13));
export const Q6Nine: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const mg = rp(t, b[1] - 0.1, 0.7, EIO); const rs = rp(t, b[3] - 1, 1); const sh = 6 * rs * Math.sin(t * 40);
  return <Svg>
    <Big x={160} y={530} s="9" size={190} o={rp(t, 0, 0.2)} />
    <Lb x={160} y={600} s="strategies" size={30} c={W(0.8)} o={rp(t, 0.4, 0.3)} />
    {NINE.map((w, i) => { const y = 190 + i * 70; const z = rp(t, i * 0.06, 0.18); const flash = t >= i * 0.06 ? c01(1 - (t - i * 0.06) / 0.25) : 0;
      const pts = w.map((v, j) => [300 + j * 9.5, y - v * 4.5] as const);
      return <g key={i} opacity={z * lerp(1, 0.55, mg)}>
        {flash > 0 && <line x1={280} x2={900} y1={y} y2={y} stroke="#fff" strokeWidth={1 + 5 * flash} opacity={flash} />}
        <path d={path(pts)} fill="none" stroke={i % 3 === 0 ? POS : i % 3 === 1 ? "#fff" : C.peach} strokeWidth={2} strokeOpacity={0.85} />
        <Link t={t} a={[880, y - w[60] * 4.5]} b={[1080, 470]} e={rp(t, b[1] - 0.1 + i * 0.04, 0.5)} c={W(0.6)} dots={2} />
      </g>; })}
    <Pill x={600} y={110} s="almost uncorrelated" size={34} o={rp(t, b[0] - 0.1, 0.3)} />
    <g opacity={mg}>
      <circle cx={1090} cy={470} r={34} fill="rgba(4,9,13,0.8)" stroke="#fff" strokeWidth={2.4} />
      <Rings x={1090} y={470} t={t} at={b[1]} c="#fff" R={200} n={2} />
      <g transform={`translate(${sh},0)`}><PropPath t={t} e={rp(t, b[2] - 0.3, 1.0, EIO)} x={1480} y={470} w={640} h={lerp(520, 400, rs)} vol={0.35} seed={7} drift={-0.4} steps={200} /></g>
      <Pill x={1480} y={820} s="one account" size={36} o={rp(t, b[2] - 0.1, 0.3)} />
    </g>
    {rs > 0 && <circle cx={1480} cy={470} r={lerp(420, 120, rs)} fill="none" stroke={NEG} strokeWidth={2} opacity={0.5 * rs} />}
  </Svg>;
};

// ── q7 · CRASH "Zero." → q8 DRONE: the 0 slams, then moves left as the 1,000-life field blooms all coral; "0 / 1,000" lives in profit.
// b = [q8, thousand]
export const Q7Zero: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const mv = rp(t, b[0], 0.7, EIO); const s = 1 + 0.25 * (slam(t, 0) > 0 ? Math.pow(1 - rp(t, 0, 0.35, EIO), 2) : 0);
  return <Svg>
    <Halo x={960} y={430} t={t} at={0} c={NEG} r0={230} R={500} /><Rays x={960} y={450} t={t} at={0} c={NEG} n={24} r0={180} r1={300} />
    <g transform={`translate(${shake(t, 0, 22)},0)`}>
      <g transform={`translate(${lerp(960, 470, mv)},${lerp(560, 540, mv)}) scale(${s * lerp(1, 0.72, mv)})`}><Big x={0} y={0} s="0" size={380} c={NEG} /></g>
    </g>
    <g opacity={mv}>
      <Lb x={470} y={640} s="lives in profit" size={36} c="#fff" />
      <g opacity={0.6}><Coin x={300} y={180} t={t} r={44} /><Lb x={360} y={194} s="coin: 63%" size={30} c={POS} a="start" /></g>
      <DotField t={t} n={SRC.mix.nine.of} win={SRC.mix.nine.inProfit / 100} x={1300} y={460} r={300} e={rp(t, b[0], 0.8)} eCol={rp(t, b[0] + 0.3, 0.6)} />
      <Link t={t} a={[1000, 460]} b={[720, 460]} e={rp(t, b[0] + 0.5, 0.4)} c={NEG} />
    </g>
    <Pill x={1300} y={840} s="0 / 1,000" bg={NEG} size={40} o={rp(t, b[1] - 0.05, 0.3)} />
  </Svg>;
};

// ── loop · TENSION: the coin (wild, paid) vs the mix (narrow, losing) — the big "?" between them.  b = [coin, diversification]
export const LoopQ: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => <Svg>
  <Coin x={330} y={430} t={t} r={130} spin={2} o={lerp(0.6, 1, rp(t, b[0] - 0.1, 0.3))} />
  <Rings x={330} y={430} t={t} at={b[0]} c={GOLD} R={260} n={2} />
  <Lb x={330} y={640} s="a coin" size={36} c={GOLD} o={rp(t, b[0] - 0.1, 0.3)} />
  <Bells t={t} x={1560} y={560} w={520} h={280} mu={-0.4} narrow={1} col={NEG} labels={false} e={rp(t, 0, 0.5)} />
  <Rings x={1560} y={470} t={t} at={b[1]} c={NEG} R={260} n={2} />
  <Lb x={1560} y={640} s="diversification" size={36} c={NEG} o={rp(t, b[1] - 0.1, 0.3)} />
  <Link t={t} a={[480, 430]} b={[800, 430]} e={rp(t, 0.1, 0.5)} c={GOLD} />
  <Link t={t} a={[1290, 470]} b={[1120, 450]} e={rp(t, b[1] - 0.2, 0.5)} c={NEG} />
  <QMark t={t} x={960} y={440} size={320} fs={false} />
</Svg>;

void display;
