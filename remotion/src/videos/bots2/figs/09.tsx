// BOTS v2 · 09_calendar — still Upgrade 6: senses 4–6. The Fed's 8 meetings / yr; Lucca · Moench (NY Fed): +49 bp in the 24 h before FOMC,
// ≈ 80% of annual excess returns (S&P 500 · 1994–2011); perfect fit with v1's 15 min – 1 day; Kurov · Wolfe · Gilbert: extended to 2019, gone after 2015;
// the calendar as a sense (hours to Fed, oil inventory days); order flow: Cont · Kukanov · Stoikov (50 US stocks) — same moment, not the next;
// Binance taker-buy volume; every sense enters one block at a time with an A/B switch (no outcome drawn); many new conditions → "?".
import React from "react";
import { LogoAt } from "../../gpt2/media";
import { Rings } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, dr, Glow, count, TickRing, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, POS, NEG, C, display } from "../../bots/motifs";
import { Ladder8, QMark } from "../story";
import { SRC, EXT, SENSES } from "../data";
import { Card, cardW, Cross, SenseGlyph, SenseRow, SENSE_COL, ClockRing, BidAsk, YearAxis, HexGlyph } from "./07";

const CX = 960;
const LMW = "Lucca · Moench (NY Fed)";

/** r · Ladder8 step 6 (still upgrade six). */
export const Ladder09: React.FC<{ t: number }> = ({ t }) => <Ladder8 t={t} step={6} />;

/** fed · Fed logo; sense 4 lit; an 8-tick year ring: "8" lands on "eight", 8 meeting ticks light to "year"; a hand sweeps "on a schedule". */
export const Fed09: React.FC<{ t: number; bFed: number; b8: number; bYear: number; bSched: number }> = ({ t, bFed, b8, bYear, bSched }) => {
  const cx = 1180, cy = 560, R = 220; const n = EXT.fomc.meetings;
  return <>
    <Svg>
      <SenseRow t={t} cur={3} at={0.1} />
      <TickRing x={cx} y={cy} r={R + 50} t={t} n={12} major={1} c={W(0.35)} e={rp(t, 0, 0.6)} spin={2} />
      <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.4)" stroke={W(0.3)} strokeWidth={1.4} />
      {Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + (i / n) * Math.PI * 2 + 0.2; const on = rp(t, lerp(b8, bYear, i / (n - 1)), 0.3);
        return <g key={i}><line x1={cx + Math.cos(a) * (R - 34)} y1={cy + Math.sin(a) * (R - 34)} x2={cx + Math.cos(a) * (R + 10)} y2={cy + Math.sin(a) * (R + 10)} stroke={on > 0 ? GOLD : W(0.3)} strokeWidth={on > 0 ? 6 : 2} strokeLinecap="round" />
          {on > 0 && <circle cx={cx + Math.cos(a) * (R + 30)} cy={cy + Math.sin(a) * (R + 30)} r={7 * on} fill={GOLD} />}</g>; })}
      {t >= bSched && <line x1={cx} y1={cy} x2={cx + Math.cos(-Math.PI / 2 + (t - bSched) * 1.6) * (R - 50)} y2={cy + Math.sin(-Math.PI / 2 + (t - bSched) * 1.6) * (R - 50)} stroke={GOLD} strokeWidth={3} strokeLinecap="round" />}
      <g transform={`translate(${cx},${cy + 50}) scale(${t >= b8 ? 0.9 + 0.1 * slam(t, b8) : 1})`} opacity={rp(t, b8 - 0.3, 0.3)}><Big x={0} y={0} s="8" size={150} c={GOLD} /></g>
      <g opacity={rp(t, bYear, 0.4)}><Lb x={cx} y={cy + 110} s="meetings / yr" size={32} c="#fff" /></g>
      <g opacity={rp(t, bSched, 0.4)}><Pill x={cx} y={cy + R + 90} s="on a schedule" size={30} bg={GOLD} /></g>
      {t >= b8 && <Rings x={cx} y={cy} t={t} at={b8} c={GOLD} R={300} n={2} />}
    </Svg>
    <LogoAt slug="federal-reserve" t={t} at={bFed} x={520} y={540} h={240} />
  </>;
};

/** lm/bp/h24/e80 · a 24-h clock before the FOMC tick (window sweeps on "twenty-four"); Lucca · Moench card: since 1994, "+49 bp" lands on "forty-nine"
 *  (pill_up), "24 h before FOMC"; DING: "≈ 80% of annual excess returns" pill on the card's edge. */
export const Lm09: React.FC<{ t: number; b94: number; bSp: number; b49: [number, number]; bH24: number; bE80: number }> = ({ t, b94, bSp, b49, bH24, bE80 }) => {
  const E = EXT.lm; const cx = 1250, cy = 430; const w = cardW(LMW, E.ctx, 620); const x0 = cx - w / 2, y0 = cy - 150;
  const kx = 480, ky = 520, R = 200; const v = count(t, b49[0], b49[1] - b49[0], E.bp); const sw = rp(t, bH24, 1.0, EIO);
  const arc = (u: number) => { const a0 = -Math.PI / 2 - Math.PI * 2 * (22 / 24) * u; return `M${kx},${ky - R - 24} A${R + 24},${R + 24} 0 ${u > 0.55 ? 1 : 0} 0 ${kx + Math.cos(a0) * (R + 24)},${ky + Math.sin(a0) * (R + 24)}`; };
  return <Svg>
    <SenseRow t={t} cur={3} o={0.55} />
    <ClockRing x={kx} y={ky} r={R} t={t} n={24} major={6} rate={0.12} c={W(0.85)} e={rp(t, 0, 0.8)} />
    <g opacity={rp(t, 0.3, 0.4)}><circle cx={kx} cy={ky - R} r={12} fill={GOLD} /><Pill x={kx} y={ky - R - 60} s="FOMC" size={30} bg={GOLD} /></g>
    {sw > 0 && <Glow d={arc(sw)} c={POS} sw={5} />}
    {t >= bH24 && <g opacity={rp(t, bH24, 0.4)}><Lb x={kx} y={ky + 30} s="24 h" size={80} c={POS} w={300} /></g>}
    <g opacity={rp(t, bSp, 0.4)} transform={`translate(0,${(1 - rp(t, bSp, 0.5)) * 20})`}><Pill x={kx} y={ky + R + 80} s="S&P 500" size={32} /></g>
    <Card x={cx} y={cy} t={t} e={rp(t, 0, 0.9)} who={LMW} ctx={E.ctx} w={w} val={`+${Math.round(v)} bp`} vAt={b49[1]} cap="24 h before FOMC" cAt={bH24}>
      {t >= b94 && <g transform={`translate(${w - 200},96) scale(${0.9 + 0.1 * slam(t, b94)})`}><Pill x={0} y={0} s={`since ${E.since}`} size={28} /></g>}
    </Card>
    {t >= b49[1] && <Rings x={x0 + 160} y={y0 + 160} t={t} at={b49[1]} c={POS} R={220} n={2} />}
    {t >= bE80 && <g>
      <line x1={cx} x2={cx} y1={y0 + 300} y2={y0 + 330} stroke={POS} strokeWidth={2} />
      <g transform={`translate(${cx},${y0 + 370}) scale(${0.9 + 0.1 * slam(t, bE80)})`}><Pill x={0} y={0} s={`≈ ${E.sharePct}% of annual excess returns`} size={34} bg={POS} /></g>
      <Rings x={cx} y={y0 + 370} t={t} at={bE80} c={POS} R={260} n={2} /></g>}
  </Svg>;
};

/** fit/fit2/guess · the pre-FOMC 24 h window ring meets v1's "15 min – 1 day" ring: they overlap on "perfect fit" (lens shaded); HEARTBEAT "?" on "Guess". */
export const Fit09: React.FC<{ t: number; bFifteen: number; bDay: number; bFit: number; bGuess: number }> = ({ t, bFifteen, bDay, bFit, bGuess }) => {
  const R = 200, y = 500; const m = rp(t, bFit - 0.4, 0.8, EIO); const lx = lerp(560, 860, m), rx = lerp(1360, 1060, m);
  const hb = t >= bGuess ? 1 + 0.12 * Math.max(0, Math.sin((t - bGuess) * 7)) : 1;
  return <Svg>
    <SenseRow t={t} cur={3} o={0.5} />
    <ClockRing x={lx} y={y} r={R} t={t} n={24} major={6} rate={0.1} c={POS} e={rp(t, 0, 0.6)} />
    <Lb x={lx - 110} y={y + R + 60} s="24 h window" size={32} c={POS} o={rp(t, 0.2, 0.4)} />
    <ClockRing x={rx} y={y} r={R} t={t} n={24} major={6} rate={0.6} c="#fff" e={rp(t, bFifteen - 0.2, 0.6)} />
    <g opacity={rp(t, bFifteen, 0.4)}><Lb x={rx + 120} y={y + R + 60} s={t >= bDay ? "15 min – 1 day" : "15 min"} size={32} c="#fff" /><Pill x={rx} y={y - R - 50} s="v1 bots" size={28} /></g>
    {m > 0.9 && <g opacity={rp(t, bFit, 0.4)}><path d={`M960,${y - Math.sqrt(R * R - 100 * 100)} A${R},${R} 0 0 1 960,${y + Math.sqrt(R * R - 100 * 100)} A${R},${R} 0 0 1 960,${y - Math.sqrt(R * R - 100 * 100)} Z`} fill={POS} fillOpacity={0.2} />
      <g transform={`translate(960,${y - R - 60}) scale(${t >= bFit ? 0.9 + 0.1 * slam(t, bFit) : 1})`}><Pill x={0} y={0} s="perfect fit ✓" size={40} bg={POS} /></g></g>}
    {t >= bFit && <Rings x={960} y={y} t={t} at={bFit} c={POS} R={300} n={2} />}
    {t >= bGuess && <g transform={`translate(960,${y + 60}) scale(${hb})`} opacity={rp(t, bGuess, 0.3)}><Big x={0} y={0} s="?" size={200} c={C.peach} /></g>}
  </Svg>;
};

/** kwg/gone · Kurov · Wolfe · Gilbert card (coral edge): "extended to 2019"; a 1994 → 2019 year axis lights to "nineteen"; the original sample
 *  bracket (1994–2011); CRASH: years after 2015 turn coral and "gone after 2015" slams on "fifteen". */
export const Kwg09: React.FC<{ t: number; bExt: number; b19: number; bGone: number; b15: number }> = ({ t, bExt, b19, bGone, b15 }) => {
  const E = EXT.kwg; const cx = 1290, cy = 360; const x0 = 200, x1 = 1720, ay = 760; const X = (yr: number) => lerp(x0, x1, (yr - EXT.lm.since) / (E.to - EXT.lm.since));
  const shake = t >= bGone && t < bGone + 0.45 ? Math.sin(t * 80) * 8 * (1 - (t - bGone) / 0.45) : 0;
  return <Svg>
    <g transform={`translate(${shake},0)`}>
      <Card x={cx} y={cy} t={t} e={rp(t, 0, 0.9)} who={E.who} col={NEG} w={600} cap={`extended to ${E.to}`} cAt={bExt} capBig />
      <YearAxis x0={x0} x1={x1} y={ay} t={t} from={EXT.lm.since} to={E.to} e={rp(t, 0.3, 0.8)} b0={bExt} b1={b19} c={POS} cut={E.goneAfter} cutAt={bGone} labs={[EXT.lm.since, 2011, E.goneAfter, E.to]} />
      <g opacity={rp(t, 0.6, 0.5)}><path d={`M${X(1994)},${ay - 60} V${ay - 76} H${X(2011)} V${ay - 60}`} fill="none" stroke={W(0.6)} strokeWidth={1.6} /><Lb x={(X(1994) + X(2011)) / 2} y={ay - 92} s="original sample" size={28} c={W(0.7)} /></g>
      {t >= bGone && <g opacity={rp(t, bGone, 0.3)}><rect x={X(E.goneAfter) + 6} y={ay - 120} width={X(E.to) - X(E.goneAfter) + 10} height={130} fill={NEG} fillOpacity={0.14} stroke={NEG} strokeWidth={1.6} /></g>}
      {t >= b15 && <g transform={`translate(560,520) scale(${0.9 + 0.1 * slam(t, b15)})`}><Big x={0} y={0} s={`gone after ${E.goneAfter}`} size={96} c={NEG} /></g>}
      {t >= bGone && <Rings x={X(2017)} y={ay - 60} t={t} at={bGone} c={NEG} R={300} n={3} />}
      <g opacity={rp(t, 0.2, 0.4) * (1 - rp(t, b15 - 0.3, 0.3))}><Lb x={560} y={500} s="pre-FOMC drift" size={44} c="#fff" /></g>
    </g>
  </Svg>;
};

/** joke · the famous "+49 bp" leaves its card (walks off, fades) leaving an EMPTY dashed value slot; "retired early" pill. */
export const Retire09: React.FC<{ t: number; bFamous: number; bRet: number }> = ({ t, bFamous, bRet }) => {
  const E = EXT.lm; const cx = 820, cy = 430; const w = cardW(LMW, E.ctx, 620); const x0 = cx - w / 2, y0 = cy - 150; const walk = rp(t, bRet - 0.3, 1.4, EIO);
  return <Svg>
    <Card x={cx} y={cy} t={t} e={rp(t, 0, 0.6)} who={LMW} ctx={E.ctx} w={w} cap="24 h before FOMC">
      {walk > 0.3 && <rect x={22} y={104} width={330} height={104} rx={12} fill="none" stroke={W(0.45)} strokeWidth={2} strokeDasharray="8 8" />}
    </Card>
    <g transform={`translate(${x0 + 28 + walk * 820},${y0 + 194 - Math.abs(Math.sin(walk * 14)) * 14 * (walk > 0 && walk < 1 ? 1 : 0)})`} opacity={1 - 0.75 * walk}>
      <text fill={walk > 0 ? NEG : POS} fontFamily={display} fontSize={104} fontWeight={300} letterSpacing="-0.03em">{`+${E.bp} bp`}</text></g>
    <g opacity={rp(t, bFamous, 0.4)}><Pill x={cx} y={150} s="most famous edge" size={32} bg={GOLD} /></g>
    {t >= bRet && <g transform={`translate(${1400},${720}) scale(${0.9 + 0.1 * slam(t, bRet)})`}><Pill x={0} y={0} s="retired early" size={44} bg={NEG} /></g>}
    <ClockRing x={260} y={430} r={110} t={t} n={8} major={1} rate={0.05} c={GOLD} o={0.7} />
  </Svg>;
};

/** sense/hrs/oil · "sense ✓ / strategy ✕"; a countdown ring "hours to Fed" (hand runs toward the FOMC tick); a weekly calendar with one
 *  inventory day lit per week ("oil inventory days"). No weekday or value named. */
export const Sense09: React.FC<{ t: number; bSense: number; bStrat: number; bHrs: number; bOil: number }> = ({ t, bSense, bStrat, bHrs, bOil }) => {
  const kx = 600, ky = 620, R = 140; const hand = -Math.PI / 2 - Math.PI * 2 * (0.8 - 0.8 * c01((t - bHrs) / 3));
  const gx = 1120, gy = 500, cs = 70;
  return <Svg>
    <SenseRow t={t} cur={3} at={0} />
    <g opacity={rp(t, bSense, 0.4)} transform={`translate(0,${(1 - rp(t, bSense, 0.5)) * 20})`}><Pill x={760} y={300} s="sense ✓" size={40} bg={POS} /></g>
    <g opacity={rp(t, bStrat, 0.4)} transform={`translate(0,${(1 - rp(t, bStrat, 0.5)) * 20})`}><Pill x={1160} y={300} s="strategy" size={40} /></g>
    {t >= bStrat && <Cross x={1160} y={300} s={36} e={rp(t, bStrat + 0.2, 0.5)} />}
    <g opacity={rp(t, bHrs - 0.2, 0.5)}>
      <ClockRing x={kx} y={ky} r={R} t={0} n={24} major={6} rate={0} c={W(0.8)} />
      <line x1={kx} y1={ky} x2={kx + Math.cos(hand) * (R - 30)} y2={ky + Math.sin(hand) * (R - 30)} stroke={GOLD} strokeWidth={4} strokeLinecap="round" />
      <circle cx={kx} cy={ky - R} r={12} fill={GOLD} />
      <path d={`M${kx},${ky - R - 22} A${R + 22},${R + 22} 0 ${c01((t - bHrs) / 3) < 0.4 ? 1 : 0} 0 ${kx + Math.cos(hand) * (R + 22)},${ky + Math.sin(hand) * (R + 22)}`} fill="none" stroke={GOLD} strokeWidth={3} strokeOpacity={0.6} />
      <Pill x={kx} y={ky + R + 60} s="hours to Fed" size={32} bg={GOLD} />
    </g>
    <g opacity={rp(t, bOil - 0.2, 0.5)}>
      {Array.from({ length: 35 }, (_, i) => { const c = i % 7, r = Math.floor(i / 7); const hit = c === 3; const on = hit ? rp(t, bOil + r * 0.15, 0.3) : 0;
        return <rect key={i} x={gx + c * cs} y={gy + r * cs * 0.8} width={cs - 12} height={cs * 0.8 - 12} rx={8} fill={on > 0 ? TEAL : "none"} fillOpacity={on * 0.35} stroke={on > 0 ? TEAL : W(0.3)} strokeWidth={on > 0 ? 2.4 : 1.2} />; })}
      <Pill x={gx + 3.5 * cs - 6} y={gy + 5 * cs * 0.8 + 50} s="oil inventory days" size={32} bg={TEAL} />
    </g>
  </Svg>;
};

/** of/cks/imb · sense 5 = order flow: bid/ask ladder; Cont · Kukanov · Stoikov card "50" lands on "fifty" (US stocks · same moment, not a forecast);
 *  on "over short intervals" the bids get heavier and the price tick moves with them, in the SAME moment; "order-flow imbalance". */
export const Flow09: React.FC<{ t: number; bFlow: number; bCard: number; b50: [number, number]; bShort: number; bImb: number }> = ({ t, bFlow, bCard, b50, bShort, bImb }) => {
  const E = EXT.cks; const cx = 1300, cy = 430; const v = count(t, b50[0], b50[1] - b50[0], E.stocks);
  const tilt = t >= bShort ? 0.45 * Math.sin((t - bShort) * 1.6) : 0; const lx = 520, ly = 520; const py = ly - tilt * 260;
  return <Svg>
    <SenseRow t={t} cur={4} at={bFlow} />
    <BidAsk x={lx} y={ly} t={t} e={rp(t, 0, 0.8)} rows={11} gap={32} L={240} tilt={tilt} />
    <g opacity={rp(t, 0.2, 0.4)}><Lb x={lx - 170} y={ly + 230} s="bids" size={30} c={POS} /><Lb x={lx + 170} y={ly + 230} s="asks" size={30} c={NEG} /></g>
    {t >= bShort && <g opacity={rp(t, bShort, 0.4)}>
      <line x1={lx + 300} x2={lx + 380} y1={py} y2={py} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      <path d={`M${lx + 340},${py + (tilt >= 0 ? 40 : -40)} V${py + (tilt >= 0 ? 8 : -8)}`} stroke={tilt >= 0 ? POS : NEG} strokeWidth={3} />
      <Lb x={lx + 340} y={ly + 230} s="price" size={30} c="#fff" />
      <Pill x={lx} y={ly - 260} s="short intervals" size={28} /></g>}
    {t >= bImb && <g transform={`translate(${lx},${ly + 300}) scale(${0.9 + 0.1 * slam(t, bImb)})`}><Pill x={0} y={0} s="order-flow imbalance" size={34} bg={POS} /></g>}
    <Card x={cx} y={cy} t={t} e={rp(t, bCard, 0.9)} who={E.who} ctx={E.ctx} w={cardW(E.who, E.ctx, 620)} val={String(Math.round(v))} vAt={b50[1]} cap="US stocks" cAt={b50[1]} />
    {t >= b50[1] && <Rings x={cx - 200} y={cy + 20} t={t} at={b50[1]} c={POS} R={200} n={2} />}
  </Svg>;
};

/** same · counter-evidence: two clocks "now" = "now" (flow and price move together), the "next" clock dashed coral with ✕ on "next". */
export const Same09: React.FC<{ t: number; bSame: number; bNext: number }> = ({ t, bSame, bNext }) => <Svg>
  <ClockRing x={440} y={480} r={150} t={t} n={12} rate={0.3} c={POS} e={rp(t, 0, 0.5)} lab="order flow · now" labBg={POS} />
  <ClockRing x={900} y={480} r={150} t={t} n={12} rate={0.3} c="#fff" e={rp(t, 0.2, 0.5)} lab="price · now" labAt={0.3} />
  <g transform={`translate(670,530) scale(${t >= bSame ? 0.9 + 0.1 * slam(t, bSame) : 1})`} opacity={rp(t, bSame - 0.2, 0.3)}><Big x={0} y={0} s="=" size={130} c={POS} /></g>
  <g opacity={rp(t, bNext - 0.6, 0.5)}><ClockRing x={1440} y={480} r={150} t={t} n={12} rate={0.3} c={NEG} dashed lab="next" labAt={bNext - 0.6} labBg={NEG} /></g>
  {t >= bNext && <Cross x={1440} y={480} s={110} e={rp(t, bNext, 0.5)} />}
  {t >= bNext && <Rings x={1440} y={480} t={t} at={bNext} c={NEG} R={300} n={3} />}
  <g opacity={rp(t, bNext + 0.3, 0.4)}><Lb x={CX} y={200} s="not a forecast" size={56} c={NEG} /></g>
</Svg>;

/** bin · sense 6 = crypto: hex lattice; Binance logo; "taker-buy volume" ticks stream into a file; download arrow on "download". */
export const Bin09: React.FC<{ t: number; bCrypto: number; bBin: number; bTaker: number; bDl: number }> = ({ t, bCrypto, bBin, bTaker, bDl }) => {
  const hx = 460, hy = 560, fx = 1440, fy = 580; const dl = rp(t, bDl, 0.6, EZ);
  return <>
    <Svg>
      <SenseRow t={t} cur={5} at={bCrypto} />
      <HexGlyph x={hx} y={hy} s={56} t={t} e={rp(t, 0, 1.1)} rings={2} c={SENSE_COL[5]} />
      {t >= bTaker && Array.from({ length: 14 }, (_, i) => { const u = (((t - bTaker) * 0.5 + i / 14) % 1); const x = lerp(hx + 230, fx - 90, u);
        return <line key={i} x1={x} x2={x} y1={hy - 24 - 30 * Math.abs(Math.sin(i * 1.7))} y2={hy + 4} stroke={POS} strokeWidth={4} strokeLinecap="round" opacity={Math.sin(Math.PI * u)} />; })}
      <g opacity={rp(t, bTaker, 0.4)} transform={`translate(0,${(1 - rp(t, bTaker, 0.5)) * 20})`}><Pill x={(hx + fx) / 2} y={hy + 110} s="taker-buy volume" size={36} bg={POS} /></g>
      <g opacity={rp(t, bTaker + 0.4, 0.5)}>
        <path d={`M${fx - 70},${fy - 100} H${fx + 40} L${fx + 80},${fy - 60} V${fy + 100} H${fx - 70} Z`} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.4} />
        {[-50, -20, 10, 40].map((yy, k) => <line key={k} x1={fx - 40} x2={fx + 50 - (k === 3 ? 40 : 0)} y1={fy + yy} y2={fy + yy} stroke={W(0.6)} strokeWidth={2} />)}
      </g>
      {dl > 0 && <g transform={`translate(${fx},${lerp(fy - 260, fy + 170, dl)})`} opacity={1 - 0.3 * dl}><path d="M0,-60 V30 M-26,4 L0,30 L26,4" fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>}
      {t >= bDl && <><Rings x={fx} y={fy} t={t} at={bDl + 0.5} c={POS} R={200} n={2} /><g opacity={rp(t, bDl + 0.3, 0.4)}><Pill x={fx} y={fy + 240} s="public data" size={30} /></g></>}
    </Svg>
    <LogoAt slug="binance" t={t} at={bBin} x={(hx + fx) / 2} y={340} h={70} />
  </>;
};

/** abl · every sense enters one block at a time onto the pipeline; an A/B switch flips "with" → "without". No outcome is drawn (v2 not run). */
export const Abl09: React.FC<{ t: number; bBlock: number; bWith: number; bWithout: number }> = ({ t, bBlock, bWith, bWithout }) => {
  const y = 470, x0 = 200, sp = 190; const sx = 1560; const knob = t >= bWithout ? rp(t, bWithout, 0.3) : 0; const on = rp(t, bWith, 0.3);
  return <Svg>
    <line x1={x0 - 60} x2={sx - 120} y1={y} y2={y} stroke={W(0.4)} strokeWidth={1.5} strokeDasharray="4 8" />
    {SENSES.map((L, i) => { const at = 0.2 + i * Math.max(0.25, (bWith - 0.4) / 6); const e = rp(t, at, 0.5, EZ); const x = x0 + i * sp; const cur = t >= at && t < at + Math.max(0.25, (bWith - 0.4) / 6);
      return <g key={L} opacity={0.2 + 0.8 * e} transform={`translate(${x},${lerp(y - 200, y, e)})`}>
        <rect x={-62} y={-62} width={124} height={124} rx={18} fill="rgba(4,9,13,0.6)" stroke={e > 0.5 ? SENSE_COL[i] : W(0.3)} strokeWidth={cur ? 3.5 : 1.6} strokeDasharray={e > 0.5 ? undefined : "4 6"} />
        <SenseGlyph k={i} x={0} y={0} s={34} t={t} /><Lb x={0} y={104} s={L} size={26} c={W(0.8)} />
      </g>; })}
    <g opacity={rp(t, bBlock, 0.4)}><Pill x={(x0 + x0 + 5 * sp) / 2} y={760} s="one block at a time" size={34} /></g>
    <g opacity={rp(t, bWith - 0.3, 0.4)}>
      <rect x={sx - 90} y={y - 46} width={180} height={92} rx={46} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={2.4} />
      <circle cx={lerp(sx - 44, sx + 44, knob)} cy={y} r={34} fill={knob > 0.5 ? W(0.5) : POS} />
      <Lb x={sx} y={y - 80} s="A / B" size={30} c={W(0.7)} />
      <g opacity={on}><Lb x={sx - 50} y={y + 100} s="with" size={32} c={knob > 0.5 ? W(0.45) : POS} /></g>
      <g opacity={rp(t, bWithout, 0.3)}><Lb x={sx + 60} y={y + 100} s="without" size={32} c="#fff" /></g>
    </g>
  </Svg>;
};

/** hook/hook2 · "a lot of new conditions": v1's 136-tick ring gains many coloured sense ticks outside it; RISER → "?" (who trades?). */
export const Hook09: React.FC<{ t: number; bLot: number; bQ: number }> = ({ t, bLot, bQ }) => {
  const cx = CX, cy = 480, R = 230; const k = Math.round(240 * c01((t - 0.1) / Math.max(0.5, bLot + 0.6)));
  return <>
    <Svg>
      <TickRing x={cx} y={cy} r={R} t={t} n={SRC.conds} major={17} c={W(0.5)} spin={3} />
      {Array.from({ length: k }, (_, i) => { const a = (i * 2.39996) % (Math.PI * 2); const rr = R + 40 + (i % 5) * 22; const col = SENSE_COL[i % 6];
        return <line key={i} x1={cx + Math.cos(a + t * 0.05) * rr} y1={cy + Math.sin(a + t * 0.05) * rr} x2={cx + Math.cos(a + t * 0.05) * (rr + 14)} y2={cy + Math.sin(a + t * 0.05) * (rr + 14)} stroke={col} strokeWidth={2} opacity={0.75} />; })}
      <g opacity={rp(t, bLot, 0.4) * (1 - rp(t, bQ - 0.2, 0.3))}><Pill x={cx} y={cy} s="new conditions" size={34} /></g>
    </Svg>
    <QMark t={t} at={bQ} x={cx} y={cy} size={220} />
  </>;
};
