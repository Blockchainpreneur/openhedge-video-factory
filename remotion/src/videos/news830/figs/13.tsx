// NEWS830 v1 · 13_finale — scoreboard, the answer ("?" → "!": the market reads the news TWICE), the Oct 2022 callback (low 9:33, 3 min after the open),
// the rule stamp, the fine print (4 limitations), "A LEAD, NOT PROOF", forward test, the 4 promises with checks.
// Printed numbers: −$24,765, 40–48 % vs coin 50 %, +54 %, +$22,795, 2 in 10,000 (SRC.q3/q4/q5/q6), ~48 % (SRC.q4.fed.opposite, frame), 8:30, 9:30, 9:33, 3 min,
// −379 pts · 60 s (SRC.oct22), 39–208 events (SRC.caveats), 2022 + the CPI-by-year bars to scale (SRC.q1.years), 17 h / 50× (promises). Schematic glyphs carry no values.
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EIO, GOLD, POS, NEG, LILAC, C, display, Link, Pulse, TickRing, arc, Clock, TwoReads, MinuteRing, Slots, Strike, sm, MINUS, fmtN } from "../motifs";
import { QMark, Promises4 } from "../story";
import { SRC } from "../data";
import { Pop, Halo, drift } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { shake, slam } from "../../exits1/figs/01";
import { Chip, Check, Stamp } from "../../trump/figs/03";
import { Oct22 } from "./12";

const F = SRC.q4, B = SRC.q6;

// ── ans → answer · the scoreboard (4 rows land on their cues). Money rows get to-scale bars around a $0 line (−24,765 vs +22,795).
//   b = [sb1, m24, best, sb2, coin, sb3, p54, sb4, p22, two]
export const Score13: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [sb1, m24, best, sb2, coin, sb3, p54, sb4, p22, two] = b; const ZX = 1000, K = 240 / 25000; const VX = 1580;
  const rows = [{ y: 230, s: "Follow the headline", at: sb1, c: NEG }, { y: 390, s: "First move as a signal", at: sb2, c: NEG }, { y: 550, s: "Breakout, news days off", at: sb3, c: POS }, { y: 710, s: "Jobs report fade", at: sb4, c: POS }];
  const v22 = Math.round(t < p22 ? 0 : lerp(0, B.pnl, rp(t, p22, 1.0, EIO)));
  const lo = Math.min(...F.match.map((m) => m.v)), hi = Math.max(...F.match.map((m) => m.v));
  const g1 = rp(t, m24, 0.55, EIO), g4 = rp(t, p22, 1.0, EIO);
  const sh = shake(t, m24, 10);
  return <Svg>
    <Pop x={960} y={100} t={t} at={0.05}><Pill x={960} y={100} s="the scoreboard" size={38} /></Pop>
    <QMark t={t} x={1790} y={110} size={90} at={0.2} fs={false} />
    <line x1={ZX} x2={ZX} y1={170} y2={770} stroke={W(0.35)} strokeWidth={1.4} strokeDasharray="3 8" opacity={rp(t, sb1, 0.5)} />
    <Lb x={ZX} y={800} s="$0" size={28} c={W(0.6)} o={rp(t, sb1, 0.5)} />
    {rows.map((r, i) => <Pop key={i} x={420} y={r.y} t={t} at={r.at - 0.05}>
      <rect x={120} y={r.y - 52} width={1700} height={104} rx={20} fill="rgba(4,9,13,0.45)" stroke={r.c} strokeOpacity={0.35 + 0.1 * Math.sin(t * 2 + i)} strokeWidth={1.6} />
      <rect x={120} y={r.y - 52} width={10} height={104} rx={5} fill={r.c} />
      <text x={160} y={r.y + 14} fill="#fff" fontFamily={display} fontSize={40} fontWeight={400}>{r.s}</text>
    </Pop>)}
    {/* row 1: −$24,765 (best case), bar to scale */}
    <g transform={`translate(${sh},0)`}>
      {g1 > 0 && <rect x={ZX - Math.abs(SRC.q3.slip[0].v) * K * g1} y={208} width={Math.abs(SRC.q3.slip[0].v) * K * g1} height={44} rx={6} fill={NEG} fillOpacity={0.25} stroke={NEG} strokeWidth={2.4} />}
      <Pop x={VX} y={200} t={t} at={m24}><Big x={VX} y={258} s={sm(SRC.q3.slip[0].v)} size={80} c={NEG} /></Pop>
    </g>
    {t >= m24 && t < m24 + 1.1 && <Rings x={VX} y={230} t={t} at={m24} c={NEG} R={240} n={2} />}
    <Pop x={ZX - 140} y={290} t={t} at={best - 0.1}><Lb x={ZX - 140} y={300} s="best case" size={28} c={C.peach} /></Pop>
    {/* row 2: worse than a coin */}
    <Pop x={ZX} y={390} t={t} at={coin - 0.1}><g>
      <ellipse cx={ZX} cy={390} rx={40 * Math.abs(Math.cos(Math.min(t - coin, 1.2) * 9))} ry={40} fill="none" stroke={GOLD} strokeWidth={3} />
      <Lb x={ZX + 70} y={400} s="coin 50%" size={30} c={GOLD} a="start" /></g></Pop>
    <Pop x={VX} y={380} t={t} at={coin}><Big x={VX} y={418} s={`${lo}–${hi}%`} size={80} c={NEG} /></Pop>
    {/* row 3: +54 % */}
    <Pop x={VX} y={540} t={t} at={p54}><Big x={VX} y={578} s={`+${SRC.q5.orb.pct}%`} size={80} c={POS} /></Pop>
    {t >= p54 && t < p54 + 1.1 && <Rings x={VX} y={550} t={t} at={p54} c={POS} R={220} n={2} />}
    {/* row 4: +$22,795 rolls, bar to scale; 2 in 10,000 */}
    {g4 > 0 && <rect x={ZX} y={688} width={B.pnl * K * g4} height={44} rx={6} fill={POS} fillOpacity={0.25} stroke={POS} strokeWidth={2.4} />}
    <Big x={VX} y={738} s={sm(v22)} size={80} c={POS} o={rp(t, p22 - 0.05, 0.2)} />
    {t >= p22 + 1 && <Halo x={VX} y={710} t={t} at={p22 + 1} c={POS} r0={120} R={160} />}
    <Pop x={VX} y={820} t={t} at={two}><Pill x={VX} y={820} s={`${B.asGood} in ${fmtN(B.draws)}`} bg={LILAC} size={36} /></Pop>
    {t >= two && <Rings x={VX} y={820} t={t} at={two} c={LILAC} R={200} n={2} />}
  </Svg>;
};

// ── answer → callback · "?" at answer → "!" at twice (big_reveal) + TwoReads: first GOLD headline, then POS report, disagree flips; proof: presser vs statement ~48 %.
//   b = [twice, first, second, disagree, disagrees, proof, flipped, half]
export const Answer13: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [twice, first, second, disagree, disagrees, proof, flipped, half] = b;
  const mv = rp(t, twice + 0.6, 0.8, EIO); const qx = lerp(960, 330, mv), qy = lerp(440, 330, mv), qs = lerp(340, 220, mv);
  const fl = rp(t, disagree, 0.5, EIO); const gh = rp(t, flipped, 0.9, EIO);
  return <Svg>
    <Pop x={960} y={110} t={t} at={0.15} out={twice + 0.5}><Pill x={960} y={110} s="what is it listening to?" size={40} /></Pop>
    <QMark t={t} x={qx} y={qy} size={qs} at={0} bang={twice} fs={false} />
    {t >= twice && t < twice + 1.2 && <Rings x={960} y={440} t={t} at={twice} c={POS} R={480} n={3} />}
    <Pop x={330} y={560} t={t} at={twice + 1}><Pill x={330} y={560 + drift(t, 0, 3)} s="it reads twice" bg={POS} size={40} /></Pop>
    <TwoReads t={t} x={1180} y={440} r={250} e={rp(t, 0.2, 0.7)} flip={fl} o={0.3 + 0.7 * rp(t, twice, 0.5)} />
    <Pop x={1180} y={120} t={t} at={first - 0.05}><Pill x={1180} y={120} s="1 · the headline" bg={GOLD} size={36} /></Pop>
    {t >= first && t < first + 1 && <Rings x={1180} y={440} t={t} at={first} c={GOLD} R={160} n={2} />}
    <Pop x={1590} y={200} t={t} at={second - 0.05}><Pill x={1590} y={200} s="2 · the report" bg={POS} size={36} /></Pop>
    {t >= second && t < second + 1.1 && <Rings x={1180} y={440} t={t} at={second} c={POS} R={380} n={2} />}
    {t >= disagree && t < disagree + 1.2 && <Rings x={1180} y={440} t={t} at={disagree} c={NEG} R={420} n={3} />}
    <Pop x={1590} y={290} t={t} at={disagrees - 0.1}><Pill x={1590} y={290} s="often disagrees" bg={NEG} size={36} /></Pop>
    <Link x1={1330} y1={120} x2={1180} y2={380} t={t} at={first + 0.1} d={0.4} c={GOLD} />
    {/* proof: Fed presser vs statement, nearly half (frame ~48 %) */}
    <g opacity={rp(t, proof - 0.1, 0.4)}>
      <TickRing x={330} y={720} r={110} t={t} n={50} major={5} c={W(0.4)} spin={0} />
      <path d={arc(330, 720, 94, 0, Math.max(0.001, (F.fed.opposite / 100) * gh))} fill="none" stroke={NEG} strokeWidth={8} strokeLinecap="round" />
      <Big x={330} y={738} s={`~${Math.round(F.fed.opposite * gh)}%`} size={50} c={NEG} />
      <Lb x={330} y={870} s="presser flips statement" size={30} c="#fff" />
    </g>
    <Pop x={640} y={720} t={t} at={half - 0.1}><Pill x={640} y={720} s="nearly half" bg={NEG} size={34} /></Pop>
  </Svg>;
};

// ── callback → rule · the Oct 2022 anchors return; the clock hand sweeps to 9:33 next to the mint 9:30 mark; 3 min after the open; honest caveat (inflation day);
//   the second read right on time.  b = [low, ttt, three, cpi, pass, clock, time]
export const Callback13: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [low, ttt, three, cpi, pass, clock, time] = b; const CX = 1450, CY = 450, R = 230;
  const hand = lerp(30, 93, rp(t, 0.2, Math.max(0.5, low - 0.2), EIO));
  return <><Svg>
    <Pop x={560} y={110} t={t} at={0.05}><Pill x={560} y={110} s="Oct 13, 2022" size={38} /></Pop>
    <Oct22 t={t} e={rp(t, 0.1, 1.2, EIO)} x0={170} x1={960} y={330} lab={[0.2, 0.5, low, 0.9]} lowAt={low} o={1 - 0.45 * rp(t, clock, 0.4)} />
    <Clock t={t} x={CX} y={CY} r={R} e={rp(t, 0.2, 0.6)} hand={hand} size={80} marks={[{ m: 30, k: "8:30", c: GOLD }, { m: 90, k: "9:30", c: POS }]}
      arcs={[{ a: 90, b: 93, c: POS, e: rp(t, three, 0.5), w: 12 }]} />
    {t >= low && t < low + 1.2 && <Rings x={CX} y={CY} t={t} at={low} c="#fff" R={300} n={2} />}
    <Pop x={CX} y={130} t={t} at={ttt - 0.05}><Pill x={CX} y={130} s="low · 9:33" size={40} /></Pop>
    <Link x1={lerp(170, 960, 0.55) + 30} y1={600} x2={CX - 250} y2={CY + 40} t={t} at={low + 0.2} d={0.5} c="#fff" bend={-0.2} />
    <Pop x={CX} y={800} t={t} at={three - 0.05}><Pill x={CX} y={800 + drift(t, 0, 3)} s="3 min after the open" bg={POS} size={38} /></Pop>
    {t >= three && <Pulse x={CX - R - 16} y={CY} t={t} at={three} c={POS} R={160} n={2} />}
    {/* honest caveat */}
    <Pop x={430} y={780} t={t} at={cpi - 0.05}><Chip x={430} y={780} s="inflation day" t={t} on={1} c={GOLD} size={34} /></Pop>
    <Pop x={430} y={860} t={t} at={pass - 0.6}><Lb x={430} y={870} s="the fade doesn't pass" size={30} c={C.peach} /></Pop>
    {/* the second read, right on time */}
    <TwoReads t={t} x={CX} y={CY} r={R + 90} e={rp(t, clock, 0.6)} labels={false} o={0.55} />
    {t >= clock && t < clock + 1.2 && <Rings x={CX} y={CY} t={t} at={clock} c={POS} R={360} n={2} />}
    <Pop x={830} y={800} t={t} at={time - 0.1}><Pill x={830} y={800} s="right on time" bg={POS} size={40} /></Pop>
  </Svg></>;
};

// ── rule → limit · one rule → the stamp: the first-read villain (MinuteRing) struck under "NEVER TRADE THE FIRST READ".  b = [stamp]
export const Rule13: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [stamp] = b;
  return <Svg>
    <TwoReads t={t} x={960} y={470} r={360} e={rp(t, 0, 0.6)} labels={false} o={0.35} />
    <g opacity={1 - 0.5 * rp(t, stamp, 0.3)}><MinuteRing t={t} x={960} y={470} r={200} e={rp(t, 0, 0.6)} you={false} /></g>
    <Pop x={960} y={140} t={t} at={0.05}><Pill x={960} y={140} s="one rule" size={44} /></Pop>
    <Strike x={960} y={470} w={480} t={t} at={stamp - 0.05} c={NEG} />
    <Stamp x={960} y={470} t={t} at={stamp} s="NEVER TRADE THE FIRST READ" c={POS} size={60} rot={-6} />
    {t >= stamp && <Rings x={960} y={470} t={t} at={stamp} c={POS} R={560} n={3} />}
    <Pop x={960} y={800} t={t} at={stamp + 0.6}><Pill x={960} y={800 + drift(t, 0, 3)} s="wait for the second read" bg={POS} size={36} /></Pop>
  </Svg>;
};

// ── limit → lead · the fine print = 4 limitations, one panel per cue: 39–208 events (208 slots, 39 lit) · 1-min bars can't see the first seconds
//   · fills on release days can be worse · 2022 dominates (CPI-by-year bars, SRC.q1.years, to scale).  b = [ev, n39, secs, fills, y22, dom]
export const Fine13: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ev, n39, secs, fills, y22, dom] = b; const xs = [290, 740, 1180, 1630], Y = 420; const C1 = SRC.caveats;
  const head = (i: number, at: number) => <Pop x={xs[i]} y={200} t={t} at={at - 0.05}><circle cx={xs[i]} cy={200} r={30} fill="none" stroke={C.peach} strokeWidth={2} /><Lb x={xs[i]} y={212} s={String(i + 1)} size={34} c={C.peach} /></Pop>;
  const yrs = SRC.q1.years; const maxV = 1.78;
  return <Svg>
    <Pop x={960} y={100} t={t} at={0.05}><Pill x={960} y={100} s="the fine print" size={40} /></Pop>
    {/* 1 · 39–208 events */}
    {head(0, ev)}
    <g opacity={rp(t, ev - 0.05, 0.4)}><Slots t={t} n={C1.evHi} cols={16} x={xs[0] - 112} y={290} cell={11} gap={4} lit={Math.round(C1.evLo * rp(t, n39, 0.5))} c={GOLD} e={rp(t, ev, 1.0)} /></g>
    <Pop x={xs[0]} y={560} t={t} at={n39 - 0.05}><Big x={xs[0]} y={590} s={`${C1.evLo}–${C1.evHi}`} size={72} c="#fff" /></Pop>
    <Pop x={xs[0]} y={680} t={t} at={n39 + 0.3}><Pill x={xs[0]} y={680} s="events" size={34} /></Pop>
    {/* 2 · first seconds */}
    {head(1, secs)}
    <g opacity={rp(t, secs - 0.05, 0.4)}><MinuteRing t={t} x={xs[1]} y={Y} r={110} you={false} secs /></g>
    <Pop x={xs[1]} y={680} t={t} at={secs + 0.3}><Pill x={xs[1]} y={680} s="no first seconds" size={34} /></Pop>
    <Lb x={xs[1]} y={600} s="1-min bars" size={30} c={W(0.7)} o={rp(t, secs, 0.4)} />
    {/* 3 · worse fills */}
    {head(2, fills)}
    <g opacity={rp(t, fills - 0.05, 0.4)}>
      <rect x={xs[2] - 90} y={Y - 90} width={180} height={180} rx={18} fill="none" stroke={W(0.55)} strokeWidth={2} strokeDasharray="6 7" />
      {[0, 1, 2].map((k) => { const ph = ((t * 0.9) + k / 3) % 1; const y = lerp(Y - 140, Y + 60, ph); return <path key={k} d={`M${xs[2] - 40},${y - 16} L${xs[2]},${y + 14} L${xs[2] + 40},${y - 16}`} fill="none" stroke={NEG} strokeWidth={5} strokeLinecap="round" opacity={Math.sin(ph * Math.PI)} />; })}
    </g>
    <Pop x={xs[2]} y={680} t={t} at={fills + 0.4}><Pill x={xs[2]} y={680} s="worse fills" bg={NEG} size={34} /></Pop>
    {/* 4 · 2022 dominates — first 15 min after CPI, typical Nasdaq move by year (to scale) */}
    {head(3, y22)}
    <g opacity={rp(t, y22 - 0.05, 0.4)}>
      <line x1={xs[3] - 150} x2={xs[3] + 150} y1={540} y2={540} stroke={W(0.6)} strokeWidth={1.6} />
      {yrs.map((y, i) => { const h = (y.v / maxV) * 260 * rp(t, y22 + i * 0.05, 0.5, EIO); const x = xs[3] - 132 + i * 44; const hot = y.y === 2022;
        return <g key={i}><rect x={x - 15} y={540 - h} width={30} height={h} rx={3} fill={hot ? NEG : W(0.3)} fillOpacity={hot ? 0.4 : 0.3} stroke={hot ? NEG : W(0.5)} strokeWidth={1.6} />
          {hot && <Lb x={x} y={540 - h - 14} s="2022" size={30} c={C.peach} o={rp(t, dom, 0.3)} />}</g>; })}
      <Lb x={xs[3]} y={580} s="CPI · first 15 min" size={28} c={W(0.6)} />
    </g>
    {t >= dom && t < dom + 1.1 && <Rings x={xs[3] - 132 + 2 * 44} y={300} t={t} at={dom} c={NEG} R={160} n={2} />}
    <Pop x={xs[3]} y={680} t={t} at={dom - 0.05}><Pill x={xs[3]} y={680} s="2022 dominates" bg={NEG} size={34} /></Pop>
    {[0, 1, 2].map((i) => <Link key={i} x1={xs[i] + 40} y1={200} x2={xs[i + 1] - 40} y2={200} t={t} at={[secs, fills, y22][i] - 0.2} d={0.3} c={W(0.4)} />)}
  </Svg>;
};

// ── lead → prom · "A LEAD, NOT PROOF" (stays) → forward test with small size (a past → now → dashed future line) → "four limitations" (4 chips + a comments bubble).
//   b = [lead, proof, forward, small, four, comments]
export const Lead13: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [lead, proof, forward, small, four, comments] = b; const NX = 900, LY = 620;
  const fut = rp(t, forward - 0.1, 1.2, EIO); const dot = NX + ((t - forward) * 120 % 700 + 700) % 700;
  return <Svg>
    <Stamp x={960} y={300} t={t} at={0.05} s="A LEAD, NOT PROOF" c={GOLD} size={72} rot={-5} />
    {t < 1.2 && <Rings x={960} y={300} t={t} at={0.05} c={GOLD} R={520} n={3} />}
    <Pop x={960} y={150} t={t} at={lead - 0.1}><Pill x={960} y={150} s="the jobs fade" size={36} /></Pop>
    {t >= proof && t < proof + 1 && <Halo x={960} y={300} t={t} at={proof} c={GOLD} r0={200} R={200} />}
    {/* forward test */}
    <g opacity={rp(t, forward - 0.3, 0.4)}>
      <line x1={300} x2={NX} y1={LY} y2={LY} stroke="#fff" strokeWidth={3} />
      <line x1={NX} x2={lerp(NX, 1620, fut)} y1={LY} y2={LY} stroke={POS} strokeWidth={3} strokeDasharray="10 10" />
      <circle cx={NX} cy={LY} r={10} fill="#fff" />
      <Lb x={NX} y={LY + 50} s="now" size={30} c="#fff" />
      <Lb x={500} y={LY - 24} s="backtest" size={30} c={W(0.6)} />
      {fut >= 1 && <circle cx={dot} cy={LY} r={9 + 2 * Math.sin(t * 5)} fill={POS} />}
    </g>
    <Pop x={1300} y={LY - 70} t={t} at={forward - 0.05}><Pill x={1300} y={LY - 70} s="forward test" bg={POS} size={38} /></Pop>
    <Pop x={1300} y={LY + 70} t={t} at={small - 0.05}><Pill x={1300} y={LY + 70} s="small size" size={34} /></Pop>
    {/* four limitations */}
    {[0, 1, 2, 3].map((k) => <Pop key={k} x={420 + k * 130} y={820} t={t} at={four + k * 0.1}><g>
      <circle cx={420 + k * 130} cy={820} r={34} fill="rgba(4,9,13,0.6)" stroke={C.peach} strokeWidth={2.4} /><Lb x={420 + k * 130} y={832} s={String(k + 1)} size={34} c={C.peach} /></g></Pop>)}
    <Pop x={1060} y={820} t={t} at={four + 0.5}><Lb x={1000} y={832} s="limitations" size={32} c={W(0.8)} a="start" /></Pop>
    <Pop x={1560} y={820} t={t} at={comments - 0.2}><g>
      <rect x={1470} y={770} width={180} height={90} rx={22} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.4} />
      <path d="M1500,860 L1490,895 L1530,860" fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.4} />
      {[0, 1, 2].map((k) => <circle key={k} cx={1525 + k * 35} cy={815} r={7} fill="#fff" opacity={0.5 + 0.5 * Math.sin(t * 6 + k)} />)}</g></Pop>
  </Svg>;
};

// ── prom → end · the four promises with checks (Promises4) + a fact pill under each; the plug pulses on "next".
//   b = [p1, fifty, p2, rates, p3, fading, p4, next]
export const Prom13: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [p1, fifty, p2, rates, p3, fading, p4, next] = b; const xs = [330, 750, 1170, 1590];
  const facts = [{ s: `${SRC.q1.hours} h · ${SRC.q1.x}×`, at: fifty, c: POS }, { s: "rates + currencies", at: rates, c: "#7FD1D9" }, { s: "jobs fade → 9:30", at: fading, c: POS }, { s: "plug and play", at: p4 + 0.4, c: "#fff" }];
  const on = [p1, p2, p3, p4];
  return <>
    <Promises4 t={t} on={[0.05, 0.2, 0.35, 0.5]} check={on.map((x) => x + 0.35)} focus={t < p1 ? undefined : on.filter((x) => t >= x).length - 1} />
    <Svg>
      {xs.slice(0, 3).map((x, i) => <Link key={i} x1={x + 135} y1={470} x2={xs[i + 1] - 135} y2={470} t={t} at={on[i + 1] - 0.2} d={0.35} c={POS} />)}
      {on.map((a, i) => t >= a + 0.35 && t < a + 1.5 ? <Rings key={i} x={xs[i]} y={470} t={t} at={a + 0.35} c={POS} R={230} n={2} /> : null)}
      {facts.map((f, i) => <Pop key={i} x={xs[i]} y={760} t={t} at={f.at - 0.05}><Pill x={xs[i]} y={760} s={f.s} bg={f.c} size={32} /></Pop>)}
      {t >= next && <><Rings x={xs[3]} y={470} t={t} at={next} c={C.peach} R={360} n={3} /><Pulse x={xs[3]} y={470} t={t} at={next} c={C.peach} R={220} n={2} /></>}
      <Pop x={xs[3]} y={180} t={t} at={next}><Pill x={xs[3]} y={180} s="next" bg={C.peach} size={40} /></Pop>
    </Svg>
  </>;
};
