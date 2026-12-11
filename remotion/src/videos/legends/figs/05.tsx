// LEGENDS v1 · 05_buffett — Copy 2: copy the greatest. Buffett badge + Berkshire 13F receipts into a 40-quarter ring; RateBars Copy 13F 11.2% /
// Berkshire stock 12.7% / S&P 500 13.7% → "copy < own"; Apple 35 of 40 quarters gauge; iPhone vs flip phone "2020" on a decade timeline;
// the luck test: 200 random copies (lattice), same sizes ✓ same dates ✓, reshuffle, "200"; 49.5% = 99 of 200 coral + coin + bottle; good half.
import React from "react";
import { PersonBadge, LogoAt, hasLogo } from "../../gpt2/media";
import { Rings } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { MonthRing } from "../../bots/figs/01";
import { Svg, Lb, Big, Pill, Glow, dr, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, POS, NEG, C, Legends25, legendPos, RateBars, Receipt, Coin } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { ix, pop, ddr, MiniField, Check, Bracket, Sparkle } from "./04";

const BUF = ix("Buffett");
const goldCol = (i: number) => (i === BUF ? GOLD : undefined);

// ── wb · Buffett badge (+ Berkshire logo); "13F" receipt on "copy" linked from the badge; receipts fly into a 40-quarter ring on "every quarter"; "since 2016".
export const WB: React.FC<{ t: number; bCopy: number; bQ: number; b16: number }> = ({ t, bCopy, bQ, b16 }) => {
  const rc = rp(t, bCopy, 0.7, EZ); const q = 40 * rp(t, bQ, 1.4, EIO); const RX = 1480, RY = 430;
  return <>
    <Svg>
      <MiniField t={t} col={goldCol} hl={BUF} x={1720} y={860} R={90} />
      {rc > 0 && ddr(`M520,400 L${830},400`, rc, GOLD, 1.6)}
      <Receipt t={t} x={960} y={430} s={0.9} e={rc} o={c01(rc * 3)} c="#fff" />
      <MonthRing x={RX} y={RY} r={190} k={q} n={40} c={GOLD} sw={2.2} o={rp(t, bQ - 0.3, 0.4)} />
      {q > 0 && Array.from({ length: 6 }, (_, k) => { const u = ((t - bQ) * 0.9 + k / 6) % 1; if (t < bQ) return null; const x = lerp(1090, RX - 120, u), y = 430 - Math.sin(u * Math.PI) * 90;
        return <rect key={k} x={x - 9} y={y - 12} width={18} height={24} rx={2} fill="none" stroke={W(0.7)} strokeWidth={1.4} opacity={Math.sin(u * Math.PI)} />; })}
      <g {...pop(t, bQ)}><Big x={RX} y={RY + 40} s={`${Math.round(q)}`} size={120} c={GOLD} /><Lb x={RX} y={RY + 90} s="quarters" size={30} c={W(0.75)} /></g>
      <g {...pop(t, b16)}><Pill x={RX} y={RY + 290} s="since 2016" size={34} /></g>
      {!hasLogo("berkshire-hathaway") && <Lb x={960} y={760} s="Berkshire Hathaway" size={32} c={W(0.8)} />}
    </Svg>
    <PersonBadge slug="warren-buffett" name="Warren Buffett" t={t} x={380} y={400} r={150} />
    <LogoAt slug="berkshire-hathaway" t={t} at={bCopy} x={960} y={720} h={40} />
  </>;
};

// ── y112 → spx → y127 → less · three bars; "copy < own" big on "copying"; Buffett badge linked to the copy row, Berkshire logo to the stock row.
export const BuffBars: React.FC<{ t: number; b112: number; bSpx: number; b127: number; bLess: number; bLost: number; bOwn: number }> = ({ t, b112, bSpx, b127, bLess, bLost, bOwn }) => {
  const BX = 860, SC = 50, Y0 = 280, G = 150; const ls = rp(t, bLess, 0.5, EZ); const lost = t > bLost;
  return <>
    <Svg>
      <RateBars t={t} x={BX} y={Y0} gap={G} scale={SC} size={64} ref={{ v: SRC.spx, l: "", at: bSpx }} hl={t > bLess ? (lost ? 0 : -1) : -1}
        rows={[{ l: "Copy 13F", v: SRC.brkCopy, c: NEG }, { l: "Berkshire stock", v: SRC.brkStock, c: GOLD }, { l: "S&P 500", v: SRC.spx, c: W(0.9) }]} land={[b112, b127, bSpx]} />
      {ddr(`M440,636 L${BX - 280},${Y0 + G + 16}`, rp(t, bOwn, 0.6), GOLD, 1.6)}
      {t > bOwn && t < bOwn + 1.6 && <Rings x={440} y={660} t={t} at={bOwn} c={GOLD} R={160} n={2} />}
      {ddr(`M300,330 L${BX - 210},${Y0}`, rp(t, b112, 0.6), W(0.4), 1.4)}
      <g opacity={ls} transform={`translate(960,${830}) scale(${t > bLess ? 0.92 + 0.08 * slam(t, bLess) : 1})`}>
        <Big x={-60} y={0} s="copy" size={120} c={NEG} a="end" /><Big x={0} y={0} s="<" size={120} /><Big x={60} y={0} s="own" size={120} c={GOLD} a="start" /></g>
      {t > bLess && <Rings x={960} y={790} t={t} at={bLess} c={NEG} R={320} n={2} />}
    </Svg>
    <PersonBadge slug="warren-buffett" name="Buffett" t={t} x={220} y={340} r={95} />
    <LogoAt slug="berkshire-hathaway" t={t} at={bOwn} x={440} y={660} h={32} />
  </>;
};

// ── apple · 40-segment ring, 35 lit GOLD (count lands on "forty"); "35 / 40"; "biggest holding" + Apple logo/pill on "Apple"; badge linked in.
export const Apple35: React.FC<{ t: number; b40: number; bBig: number; bApple: number }> = ({ t, b40, bBig, bApple }) => {
  const k = count(t, 0.1, b40 + 0.3, SRC.appleTop); const X = 760, Y = 470; const ap = rp(t, bApple, 0.5, EZ);
  return <>
    <Svg>
      <MiniField t={t} col={goldCol} hl={BUF} />
      <MonthRing x={X} y={Y} r={250} k={k} n={SRC.appleOf} c={GOLD} sw={3} />
      <TickRing x={X} y={Y} r={300} t={t} n={120} major={10} c={W(0.3)} spin={3} />
      <g transform={`translate(${X},${Y + 20}) scale(${t > b40 + 0.4 ? 0.92 + 0.08 * slam(t, b40 + 0.4) : 1})`}><Big x={-14} y={0} s={`${Math.round(k)}`} size={160} c={GOLD} a="end" /><Big x={-6} y={0} s={`/ ${SRC.appleOf}`} size={80} c={W(0.7)} a="start" /></g>
      <Lb x={X} y={Y + 80} s="quarters" size={32} c={W(0.75)} />
      <g {...pop(t, bBig)}><Pill x={1420} y={300} s="biggest holding" size={36} />{ddr(`M1010,${Y - 60} L1300,330`, rp(t, bBig, 0.6), GOLD, 1.4)}</g>
      <g opacity={ap}><Pill x={1420} y={650} s="Apple" size={44} /></g>
      {t > bApple && <Rings x={1420} y={520} t={t} at={bApple} c={GOLD} R={220} n={2} />}
    </Svg>
    <LogoAt slug="apple" t={t} at={bApple - 0.2} x={1420} y={500} h={120} />
  </>;
};

const IPhone: React.FC<{ x: number; y: number; e: number; t: number }> = ({ x, y, e, t }) => <g transform={`translate(${x},${y}) rotate(${2 * Math.sin(t * 1.2)})`}>
  <Glow d="M-80,-150 L80,-150 Q100,-150 100,-130 L100,130 Q100,150 80,150 L-80,150 Q-100,150 -100,130 L-100,-130 Q-100,-150 -80,-150 Z" c="#fff" sw={2.2} e={e} />
  <g opacity={c01(e * 2 - 1)}><rect x={-30} y={-138} width={60} height={12} rx={6} fill="none" stroke={W(0.7)} strokeWidth={1.4} /><rect x={-84} y={-118} width={168} height={236} rx={8} fill="none" stroke={W(0.3)} strokeWidth={1} /></g>
</g>;
const FlipPhone: React.FC<{ x: number; y: number; e: number; t: number }> = ({ x, y, e, t }) => { const op = c01(e) * 22; return <g transform={`translate(${x},${y}) rotate(${-2 * Math.sin(t * 1.3)})`}>
  <Glow d="M-60,0 L60,0 L60,140 Q60,150 50,150 L-50,150 Q-60,150 -60,140 Z" c={NEG} sw={2.2} e={e} />
  <g transform={`rotate(${-op} -60 0)`}><Glow d="M-60,0 L-60,-130 Q-60,-140 -50,-140 L50,-140 Q60,-140 60,-130 L60,0" c={NEG} sw={2.2} e={e} /><rect x={-40} y={-118} width={80} height={70} rx={4} fill="none" stroke={W(0.35)} strokeWidth={1} opacity={c01(e * 2 - 1)} /></g>
  <g opacity={c01(e * 2 - 1)}>{Array.from({ length: 12 }, (_, k) => <circle key={k} cx={-30 + (k % 3) * 30} cy={36 + Math.floor(k / 3) * 26} r={6} fill="none" stroke={W(0.55)} strokeWidth={1.2} />)}</g>
</g>; };

// ── phone · decade timeline 2016–2026 sweeps on "decade"; iPhone outline + "best idea" on "best"; flip phone (coral) on "flip"; "2020" on the timeline.
export const Phones: React.FC<{ t: number; bDec: number; bBest: number; bIph: number; bFlip: number; b2020: number }> = ({ t, bDec, bBest, bIph, bFlip, b2020 }) => {
  const TX0 = 300, TX1 = 1620, TY = 880; const xy = (yr: number) => lerp(TX0, TX1, (yr - 2016) / 10); const sw = rp(t, bDec, 1.4, EIO);
  const ip = rp(t, bBest, 0.9, EZ); const fp = rp(t, bFlip, 0.8, EZ); const y20 = rp(t, b2020, 0.4);
  return <>
    <Svg>
      <line x1={TX0} x2={TX1} y1={TY} y2={TY} stroke={W(0.3)} strokeWidth={1.2} />
      {dr(`M${TX0},${TY} L${TX1},${TY}`, sw, GOLD, 2.4)}
      {Array.from({ length: 11 }, (_, k) => { const yr = 2016 + k; const on = sw * 10 >= k; return <g key={k}><line x1={xy(yr)} x2={xy(yr)} y1={TY - 12} y2={TY + 12} stroke={on ? GOLD : W(0.4)} strokeWidth={1.6} />
        {k % 2 === 0 && <Lb x={xy(yr)} y={TY + 50} s={`${yr}`} size={28} c={on ? W(0.85) : W(0.4)} />}</g>; })}
      <g {...pop(t, bDec)}><Lb x={TX1 + 10} y={TY - 30} s="a decade" size={30} c={GOLD} a="end" /></g>
      <g opacity={1 - 0.6 * rp(t, bBest, 0.5)}><MonthRing x={1560} y={300} r={95} k={SRC.appleTop} n={SRC.appleOf} c={GOLD} sw={2} />
        <Lb x={1560} y={445} s={`${SRC.appleTop} / ${SRC.appleOf}`} size={34} c={GOLD} />
        {ddr(`M1460,300 L${360},300`, rp(t, 0.3, 0.9, EIO), GOLD, 1.2, { strokeOpacity: 0.6 })}</g>
      <Sparkle x={240} y={170} t={t} at={0.4} /><Sparkle x={340} y={220} t={t} at={0.9} s={18} />
      <IPhone x={700} y={500} e={ip} t={t} />
      <g {...pop(t, bBest)}><Pill x={700} y={300} s="best idea" size={36} /></g>
      <g {...pop(t, bIph)}><Lb x={700} y={700} s="iPhone" size={36} c="#fff" /></g>
      {t > bIph && <Rings x={700} y={500} t={t} at={bIph} c="#fff" R={260} n={2} />}
      <FlipPhone x={1240} y={470} e={fp} t={t} />
      <g opacity={y20}>
        {ddr(`M${xy(2020)},${TY - 14} L1240,650`, y20, NEG, 1.6)}
        <circle cx={xy(2020)} cy={TY} r={10 + 2 * Math.sin(t * 5)} fill={NEG} />
        <g transform={`translate(1450,${430}) scale(${t > b2020 ? 0.92 + 0.08 * slam(t, b2020) : 1})`}><Big x={0} y={0} s="2020" size={130} c={NEG} a="start" /></g>
        <Lb x={1458} y={480} s="until" size={32} c={W(0.75)} a="start" />
      </g>
    </Svg>
    <PersonBadge slug="warren-buffett" name="Buffett" t={t} x={240} y={300} r={95} />
    <LogoAt slug="apple" t={t} at={0} x={1560} y={300} h={70} />
  </>;
};

// Luck lattice: 200 random copies as a 20×10 grid of thin rings. coral = the 99 that did better than the real copy (selection deterministic).
const LX0 = 900, LY0 = 300, LS = 44;
const PICK = (() => { const R = rng(41); const key = Array.from({ length: SRC.randoms }, () => R()); const order = key.map((k, i) => ({ k, i })).sort((a, b) => a.k - b.k); const rank: number[] = []; order.forEach((o, r) => { rank[o.i] = r; }); return rank; })();
const BETTER = Math.round(SRC.randoms * SRC.luckBuffett / 100); // 99 of 200 (49.5 %)
export const Lattice: React.FC<{ t: number; e: number; shuf: number; coral: number; o?: number }> = ({ t, e, shuf, coral, o = 1 }) => <g opacity={o}>
  {Array.from({ length: SRC.randoms }, (_, i) => { const cx0 = LX0 + (i % 20) * LS, cy0 = LY0 + Math.floor(i / 20) * LS; const ap = c01(e * 1.6 - (i / 200) * 0.6); if (ap <= 0) return null;
    const ph = Math.floor(t * 5); const Rr = rng(i * 31 + ph * 7 + 3); const jx = shuf * (Rr() - 0.5) * 18, jy = shuf * (Rr() - 0.5) * 18;
    const isC = PICK[i] < coral * BETTER; const c = isC ? NEG : W(0.6); const br = 1 + 0.06 * Math.sin(t * 2 + i);
    return <g key={i} opacity={ap}><circle cx={cx0 + jx} cy={cy0 + jy} r={13 * br} fill={isC ? "rgba(255,120,110,0.18)" : "none"} stroke={c} strokeWidth={isC ? 2 : 1.3} /><circle cx={cx0 + jx} cy={cy0 + jy} r={2.6} fill={c} /></g>; })}
</g>;

// ── luck → keep → swap → x200 → guessb · coin + "luck test"; checks "same sizes" / "same dates"; lattice reshuffles on "swapped" ("random stocks");
//    "200" lands on "times"; real copy = mint line under the lattice; "?" on "how many".
export const Luck: React.FC<{ t: number; bTest: number; bSizes: number; bDates: number; bSwap: number; bRand: number; b200: number; bTimes: number; bHow: number }> = ({ t, bTest, bSizes, bDates, bSwap, bRand, b200, bTimes, bHow }) => {
  const shuf = t > bSwap && t < bTimes + 0.6 ? 1 : 0; const n = count(t, b200, bTimes - b200 + 0.3, SRC.randoms); const lineE = rp(t, bHow - 0.3, 0.8, EZ);
  const hx = LX0 + 19 * LS / 2, LY1 = LY0 + 9 * LS;
  return <Svg>
    <Coin t={t} x={420} y={300} r={92} flip={1.2} o={1 - 0.6 * rp(t, bHow, 0.5)} />
    <g {...pop(t, bTest)}><Pill x={420} y={470} s="luck test" size={38} /></g>
    <g {...pop(t, bSizes - 0.2)}><Lb x={260} y={612} s="same sizes" size={36} c="#fff" a="start" /><Check x={220} y={600} e={rp(t, bSizes, 0.35)} /></g>
    <g {...pop(t, bDates - 0.2)}><Lb x={260} y={692} s="same dates" size={36} c="#fff" a="start" /><Check x={220} y={680} e={rp(t, bDates, 0.35)} /></g>
    <g {...pop(t, bRand)}><Lb x={260} y={772} s="random stocks" size={36} c={C.peach} a="start" /><circle cx={220} cy={760} r={22} fill="none" stroke={C.peach} strokeWidth={2} strokeDasharray="3 4" transform={`rotate(${t * 90} 220 760)`} /></g>
    <Lattice t={t} e={rp(t, 0.2, 1.6, EIO)} shuf={shuf} coral={0} />
    <g opacity={rp(t, b200 - 0.1, 0.3)} transform={`translate(${hx},215) scale(${t > bTimes + 0.3 ? 0.92 + 0.08 * slam(t, bTimes + 0.3) : 1})`}><Big x={-10} y={0} s={`${Math.round(n)}`} size={110} a="end" /><Lb x={10} y={-8} s="random copies" size={34} c={W(0.75)} a="start" /></g>
    {t > bTimes + 0.3 && <Rings x={hx} y={180} t={t} at={bTimes + 0.3} c="#fff" R={200} n={2} />}
    <g opacity={lineE}>{dr(`M${LX0 - 30},${LY1 + 60} L${LX0 + 19 * LS + 30},${LY1 + 60}`, lineE, POS, 3)}<Lb x={hx} y={LY1 + 110} s="Buffett's real copy" size={32} c={POS} /></g>
    {t > bHow && <QMark t={t} at={bHow} x={420} y={300} size={200} fs={false} />}
  </Svg>;
};

const Bottle: React.FC<{ x: number; y: number; e: number }> = ({ x, y, e }) =>
  <g transform={`translate(${x},${y})`}><Glow d="M-10,-110 L10,-110 L10,-80 Q30,-55 26,-20 Q18,0 26,25 Q32,60 24,90 Q20,100 0,100 Q-20,100 -24,90 Q-32,60 -26,25 Q-18,0 -26,-20 Q-30,-55 -10,-80 Z" c={NEG} sw={2} e={e} /></g>;

// ── p495 → coin · 99 of 200 rings turn coral while "49.5%" counts (lands on "percent"); "beat Buffett"; "not skill" ✕; coin flips + a thin bottle on "Coca-Cola".
export const P495: React.FC<{ t: number; bLand: number; bSkill: number; bCoin: number; bCola: number }> = ({ t, bLand, bSkill, bCoin, bCola }) => {
  const v = count(t, 0.05, bLand, SRC.luckBuffett); const landed = t >= bLand + 0.05; const co = v / SRC.luckBuffett; const hx = LX0 + 19 * LS / 2, LY1 = LY0 + 9 * LS;
  return <Svg>
    <Lattice t={t} e={1} shuf={0} coral={co} o={lerp(1, 0.7, rp(t, bCoin, 0.5))} />
    <Lb x={hx} y={225} s={`${BETTER} of ${SRC.randoms} did better`} size={34} c={W(0.8)} />
    <line x1={LX0 - 30} x2={LX0 + 19 * LS + 30} y1={LY1 + 60} y2={LY1 + 60} stroke={POS} strokeWidth={3} /><Lb x={hx} y={LY1 + 110} s="Buffett's real copy" size={32} c={POS} />
    <g transform={`translate(440,420) scale(${landed ? 0.92 + 0.08 * slam(t, bLand + 0.05) : 1})`}><Big x={0} y={0} s={`${v.toFixed(1)}%`} size={170} c={NEG} /></g>
    {landed && <Rings x={440} y={360} t={t} at={bLand + 0.05} c={NEG} R={300} n={3} />}
    <g {...pop(t, 0.6)}><Pill x={440} y={510} s="beat Buffett" size={36} /></g>
    <g {...pop(t, bSkill - 0.2)}><Lb x={400} y={612} s="skill" size={40} c={W(0.8)} /><line x1={330} x2={470} y1={598} y2={598} stroke={NEG} strokeWidth={3} opacity={rp(t, bSkill, 0.3)} /></g>
    <Coin t={t} x={380} y={790} r={90} flip={1.8} e={rp(t, bCoin - 0.6, 0.5)} />
    <g {...pop(t, bCola - 0.1)}><Bottle x={580} y={790} e={rp(t, bCola, 0.6)} /></g>
  </Svg>;
};

// ── good · field with Buffett's node GOLD; a 25-slot strip with the top half bracketed "good half" (no rank shown); link node → bracket; "?".
export const GoodHalf: React.FC<{ t: number; bGood: number; bList: number }> = ({ t, bGood, bList }) => {
  const p = legendPos(BUF, 620, 480, 280, t, 2); const g = rp(t, bGood, 0.5, EZ); const SX = 1200, Y0 = 200, Y1 = 800;
  return <Svg>
    <Legends25 t={t} x={620} y={480} R={280} node={18} col={goldCol} hl={BUF} dim={0.4} />
    {Array.from({ length: 25 }, (_, k) => { const y = lerp(Y0, Y1, k / 24); const top = k < 12.5; return <line key={k} x1={SX - 40} x2={SX + 40} y1={y} y2={y} stroke={top && g > 0 ? POS : W(0.4)} strokeOpacity={top ? 0.4 + 0.5 * g : 0.5} strokeWidth={1.6} />; })}
    <g opacity={g}><path d={`M${SX + 70},${Y0} L${SX + 90},${Y0} L${SX + 90},${(Y0 + Y1) / 2} L${SX + 70},${(Y0 + Y1) / 2}`} fill="none" stroke={POS} strokeWidth={2.4} />
      <Pill x={SX + 270} y={(Y0 + (Y0 + Y1) / 2) / 2} s="good half" size={36} />
      {ddr(`M${p.x},${p.y} Q${(p.x + SX) / 2},${p.y - 160} ${SX - 50},${(Y0 + (Y0 + Y1) / 2) / 2}`, g, GOLD, 1.6)}</g>
    <Sparkle x={p.x} y={p.y - 60} t={t} at={bGood + 0.3} />
    {t > bList && <QMark t={t} at={bList} x={1580} y={720} size={170} fs={false} />}
    <Bracket x0={SX - 40} x1={SX + 40} y={Y1 + 30} e={0} c={W(0.4)} />
  </Svg>;
};
void TickRing;
