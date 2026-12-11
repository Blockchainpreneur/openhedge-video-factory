// LEGENDS v1 · 10_crowd — copy 5: the crowd. Ladder step 5 → the 25-node field links into a ring of 10 consensus slots → equal weight + 46-day clock →
// RateBars 21.9% vs 13.7% → the list (6 spoken names, UNNUMBERED; other slots dashed) → big tech → Nasdaq 100 20.7% → since Aug 2021 14.0% vs 14.8% →
// 25 minds, billions in fees → consensus = Nasdaq 100, slower delivery (+46 days) → SpaceX at #9, 7 of 25 own it → "?".
// NO INVENTED DATA: numbers only from SRC (crowd 21.9, ndx 20.7, spx 13.7, crowdSince 14.0, ndxSince 14.8, 46 days, since Aug 2021, #9, 7 / 25, 25).
// Which 7 legends own SpaceX is unsourced → 7 UNLABELLED nodes. No weights printed. Only the nasdaq logo is used. No OpenHedge mark.
import React from "react";
import { LogoAt } from "../../gpt2/media";
import { Rings, Rays } from "../../orb2/figs/01";
import { MonthRing } from "../../bots/figs/01";
import { slam } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, Glow, TickRing, Legends25, legendPos, RateBars, W, rp, lerp, c01, count, EIO, EZ, GOLD, POS, NEG, C } from "../motifs";
import { Ladder, QMark, COPY_COL } from "../story";
import { SRC } from "../data";
import { Pop, spr } from "./12";

const CROWD = COPY_COL[4];
/** 10 consensus slots on a ring (slot i at angle −90° + 36°·i). */
export const slotPos = (i: number, x: number, y: number, r: number) => { const a = -Math.PI / 2 + (i / 10) * Math.PI * 2; return { x: x + Math.cos(a) * r, y: y + Math.sin(a) * r, a }; };
/** Ring of 10 slots: dashed empty circles; `lit(i)` 0..1 fills a slot with colour c. */
export const Slots10: React.FC<{ x: number; y: number; r: number; t: number; e?: number; lit?: (i: number) => number; c?: string; sr?: number; o?: number }> = ({ x, y, r, t, e = 1, lit, c = CROWD, sr = 24, o = 1 }) =>
  <g opacity={o}>
    <circle cx={x} cy={y} r={r} fill="none" stroke={W(0.25)} strokeWidth={1.2} strokeDasharray="2 8" />
    {Array.from({ length: 10 }, (_, i) => { const p = slotPos(i, x, y, r); const ap = c01(e * 1.5 - i * 0.05); if (ap <= 0) return null; const L = lit ? lit(i) : 0;
      return <g key={i} opacity={ap}>
        <circle cx={p.x} cy={p.y} r={sr * (0.7 + 0.3 * ap)} fill="rgba(4,9,13,0.75)" stroke={L > 0 ? c : W(0.55)} strokeWidth={L > 0 ? 2.6 : 1.6} strokeDasharray={L > 0 ? undefined : "4 5"} />
        {L > 0 && <circle cx={p.x} cy={p.y} r={sr * 0.38 * L + Math.sin(t * 3 + i) * 0.8} fill={c} />}
      </g>; })}
  </g>;

// ═════════ r · Ladder step 5 "Copy the crowd"; the 25 legends as 25 tiny dots orbit the outer (crowd) ring.
export const Ladder10: React.FC<{ t: number }> = ({ t }) => <Ladder t={t} step={5}>
  {Array.from({ length: 25 }, (_, i) => { const a = (i / 25) * Math.PI * 2 + t * 0.25; const e = rp(t, 0.3 + i * 0.02, 0.3);
    return <circle key={i} cx={560 + Math.cos(a) * 334} cy={500 + Math.sin(a) * 334} r={5} fill={CROWD} opacity={e} />; })}
</Ladder>;

// ═════════ top10 · eq — the field links into the ring of 10 slots ("10 stocks" by the most legends); equal weight = 10 equal arcs; 46-day clock.
//   T0 = act time of the spec (field continuity). b = [ten, stocks, owned, legends, equal, bought, forty-six, after]
export const Consensus10: React.FC<{ t: number; T0: number; b: number[] }> = ({ t, T0, b }) => {
  const [bTen, bStocks, bOwned, bLeg, bEq, bBought, b46, bAfter] = b; const T = t + T0; const X = 700, Y = 470;
  const slots = rp(t, bTen - 0.2, 0.8, EIO); const ln = rp(t, bOwned - 0.2, Math.max(0.6, bLeg - bOwned + 0.4), (x) => x);
  const eq = rp(t, bEq - 0.1, 0.9, EIO); const clk = rp(t, bBought - 0.4, 0.5); const d46 = count(t, bBought - 0.1, b46 - bBought + 0.5, SRC.crowdLagDays);
  const n10 = count(t, bTen - 0.1, Math.max(0.3, bStocks - bTen), SRC.crowdN);
  const link = rp(t, bBought - 0.2, 0.7, EIO);
  return <Svg>
    <Legends25 t={T} x={X} y={Y} R={320} o={0.55} lines={{ to: [X, Y] as [number, number], e: ln, c: W(0.35) }} />
    <circle cx={X} cy={Y} r={210} fill="rgba(4,9,13,0.55)" />
    <Slots10 x={X} y={Y} r={190} t={t} e={slots} lit={() => rp(t, bLeg - 0.2, 0.5)} />
    <MonthRing x={X} y={Y} r={140} n={10} k={10 * eq} c={CROWD} o={eq} />
    <Pop x={X} y={Y} t={t} at={bTen - 0.2}><g><Big x={X} y={Y + 30} s={`${Math.round(n10)}`} size={110} c="#fff" /><Lb x={X} y={Y + 72} s="stocks" size={30} c={W(0.8)} o={rp(t, bStocks - 0.2)} /></g></Pop>
    <Pill x={X} y={Y + 380} s="most legends" bg={CROWD} size={30} o={rp(t, bLeg - 0.2) * (1 - rp(t, bEq - 0.2, 0.3))} />
    <Pop x={X} y={Y + 380} t={t} at={bEq - 0.05}><Pill x={X} y={Y + 380} s="equal weight" size={32} /></Pop>
    {/* link from the ring to the 46-day clock */}
    <path d={`M${X + 215},${Y} C${X + 380},${Y - 120} 1230,${Y - 60} 1340,${Y - 20}`} fill="none" stroke={C.peach} strokeOpacity={0.6} strokeWidth={1.6} strokeDasharray="3 7" pathLength={1} opacity={link} />
    {link > 0.99 && (() => { const u = (t * 0.6) % 1; const x = lerp(X + 215, 1340, u), y = Y - 20 - Math.sin(u * Math.PI) * 70; return <circle cx={x} cy={y} r={6} fill={C.peach} />; })()}
    <Pop x={1500} y={Y - 20} t={t} at={bBought - 0.4}><g opacity={clk}>
      <TickRing x={1500} y={Y - 20} r={150} t={t} n={46} major={1000} c={W(0.5)} spin={0} />
      <circle cx={1500} cy={Y - 20} r={150} fill="none" stroke={C.peach} strokeWidth={4} pathLength={1} strokeDasharray={`${d46 / 46} 1`} transform={`rotate(-90 1500 ${Y - 20})`} />
      <Big x={1500} y={Y + 22} s={`${Math.round(d46)}`} size={120} c={C.peach} />
      <Lb x={1500} y={Y + 70} s="days" size={32} c={W(0.85)} />
      </g></Pop>
    <Pop x={1500} y={Y + 210} t={t} at={bAfter - 0.2}><Lb x={1500} y={Y + 220} s="after quarter end" size={32} c={W(0.75)} /></Pop>
  </Svg>;
};

/** Small consensus badge: ring of 10 equal arcs + "10" in the centre (the portfolio as one object). */
const Badge10: React.FC<{ x: number; y: number; t: number; s?: number; o?: number; pulse?: number }> = ({ x, y, t, s = 1, o = 1, pulse = 0 }) =>
  <g opacity={o} transform={`translate(${x},${y}) scale(${s * (1 + 0.06 * pulse)}) translate(${-x},${-y})`}>
    <TickRing x={x} y={y} r={118} t={t} n={60} major={6} c={W(0.3)} spin={3} />
    <MonthRing x={x} y={y} r={96} n={10} k={10} c={CROWD} />
    <Big x={x} y={y + 26} s="10" size={78} c="#fff" />
  </g>;

// ═════════ guess · y219 · spx · huge — "?" heartbeat → the consensus badge feeds the bar "Legends' top 10 21.9%" (exact on "nine") vs "S&P 500 13.7%" (on "seven"); "huge".
//   b = [nine, seven, huge]
export const Bars219: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const [bNine, bSeven, bHuge] = b; const land = bNine - 0.75; const hb = Math.max(0, Math.sin(t * 7)) ** 8 * (1 - rp(t, land, 0.3));
  const q = rp(t, 0, 0.3) * (1 - rp(t, land - 0.2, 0.3)); const fl = rp(t, land - 0.4, 0.5, EIO);
  const x0 = 700, sc = 40, y0 = 400;
  return <Svg>
    <Pop x={250} y={y0} t={t} at={0}><Badge10 x={250} y={y0} t={t} pulse={hb} /></Pop>
    <Lb x={250} y={y0 + 170} s="the consensus" size={28} c={W(0.7)} />
    <path d={`M370,${y0} C420,${y0 + 60} 600,${y0 + 80} ${x0 - 6},${y0 + 20}`} fill="none" stroke={CROWD} strokeWidth={2} strokeDasharray="4 6" pathLength={1} opacity={fl} />
    {fl > 0.99 && t < land + 1.2 && (() => { const u = c01((t - land) / 0.7); return <circle cx={lerp(370, x0, u)} cy={y0 + Math.sin(u * Math.PI) * 70 + u * 20 - (u > 0.5 ? 0 : 0)} r={7} fill={CROWD} />; })()}
    {/* guess: two empty dashed bar slots (values unknown until spoken) */}
    <g>{[0, 1].map((i) => <rect key={i} opacity={i === 0 ? q : rp(t, 0, 0.3) * (1 - rp(t, bSeven - 0.95, 0.3))} x={x0} y={y0 + i * 170 - 20} width={[SRC.crowd, SRC.spx][i] * sc * (0.3 + 0.7 * rp(t, 0.1 + i * 0.15, 0.6, EIO))} height={40} rx={4} fill="none" stroke={W(0.35)} strokeWidth={1.5} strokeDasharray="5 7" />)}
      <Lb x={x0 - 28} y={y0 + 12} s="Legends' top 10" size={34} c={W(0.5)} a="end" o={q} /><Lb x={x0 - 28} y={y0 + 182} s="S&P 500" size={34} c={W(0.5)} a="end" o={rp(t, 0, 0.3) * (1 - rp(t, bSeven - 0.95, 0.3))} /></g>
    <RateBars t={t} x={x0} y={y0} gap={170} scale={sc} size={64} land={[land, bSeven - 0.75]} rows={[{ l: "Legends' top 10", v: SRC.crowd, c: POS }, { l: "S&P 500", v: SRC.spx, c: W(0.85) }]} />
    <g opacity={q}><QMark t={t} fs={false} x={1150} y={330} size={200} /></g>
    {/* huge: rays + pill on the bar end */}
    <Rings x={x0 + SRC.crowd * sc} y={y0} t={t} at={bHuge} c={POS} R={200} n={3} />
    <Rays x={x0 + SRC.crowd * sc} y={y0} t={t} at={bHuge} c={POS} n={16} r0={60} r1={140} />
    <Pop x={x0 + SRC.crowd * sc - 60} y={y0 - 90} t={t} at={bHuge - 0.05}><Pill x={x0 + SRC.crowd * sc - 60} y={y0 - 90} s="huge?" bg={GOLD} size={34} /></Pop>
  </Svg>;
};

// ═════════ list · names · tech — the ring of 10 slots big; the 6 spoken names fly from the centre into 6 slots (no ranks); 4 slots stay dashed; "big tech".
//   T0 for the dim field. b = [list, n1..n6, big]
const NAME_SLOT = [0, 1, 2, 3, 4, 5]; // drawing slots only (NOT ranks); slot 8 is kept for SpaceX (#9) later
export const List10: React.FC<{ t: number; T0: number; b: number[] }> = ({ t, T0, b }) => {
  const X = 960, Y = 470, r = 250; const bList = b[0], bBig = b[7]; const tech = rp(t, bBig - 0.2, 0.6, EIO);
  return <Svg>
    <Legends25 t={t + T0} x={X} y={Y} R={430} o={0.3} node={16} />
    <Slots10 x={X} y={Y} r={r} t={t} e={rp(t, 0, 0.8, EIO)} sr={20} lit={(i) => { const k = NAME_SLOT.indexOf(i); return k < 0 ? 0 : rp(t, b[1 + k] + 0.2, 0.3); }} />
    <TickRing x={X} y={Y} r={120} t={t} n={60} major={6} c={W(0.35)} spin={-4} />
    <g opacity={rp(t, bList - 0.3) * (1 - tech)}><Big x={X} y={Y + 24} s="10" size={96} c="#fff" /><Lb x={X} y={Y + 66} s="the list" size={28} c={W(0.75)} /></g>
    {SRC.crowdNames.map((nm, k) => { const p = slotPos(NAME_SLOT[k], X, Y, r); const e = rp(t, b[1 + k] - 0.1, 0.5, EZ); if (e <= 0) return null;
      const ox = p.x + Math.cos(p.a) * 80, oy = p.y + Math.sin(p.a) * 52; const px = lerp(X, ox, e), py = lerp(Y, oy, e);
      return <g key={nm}>
        <Rings x={p.x} y={p.y} t={t} at={b[1 + k] + 0.2} c={CROWD} R={90} n={2} />
        {tech > 0 && <line x1={px} y1={py} x2={X} y2={Y} stroke={CROWD} strokeOpacity={0.5 * tech} strokeWidth={1.5} strokeDasharray="3 6" />}
        <Pill x={px} y={py} s={nm} size={34} bg={tech > 0.5 ? CROWD : "#fff"} />
      </g>; })}
    <g opacity={tech}><circle cx={X} cy={Y} r={92} fill="rgba(4,9,13,0.8)" stroke={CROWD} strokeWidth={2.4} /></g><Pop x={X} y={Y} t={t} at={bBig - 0.2}><Pill x={X} y={Y + 2} s="big tech" bg={CROWD} size={36} /></Pop>
  </Svg>;
};

// ═════════ ndq · since · y140 · y148 — Nasdaq logo slams in; its bar "Nasdaq 100 20.7%" lands on "seven" right under 21.9%; then since Aug 2021 the
//   list "14.0%" (on "fourteen") trails "Nasdaq 100 14.8%" (on "eight").  b = [nasdaq, seven, since, august, fourteen(list), fourteen(ndx), eight]
export const Ndq10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bN, bSeven, bSince, bAug, b14, b148a, b148] = b; const sw = rp(t, bSince - 0.1, 0.7, EIO); const sl = slam(t, bN);
  const x0 = 760, sc = 40;
  const tl = { x0: 300, x1: 1620, y: 190 }; const yrX = (yr: number) => lerp(tl.x0, tl.x1, (yr - 2016.5) / 10); const aug = yrX(2021.6);
  return <><Svg>
    <Badge10 x={240} y={470} t={t} s={0.8} o={0.8} />
    <Pill x={240} y={650} s="big tech" bg={CROWD} size={28} o={1 - sw} />
    {/* full-period bars */}
    <g opacity={1 - sw}>
      <RateBars t={t} x={x0} y={380} gap={150} scale={sc} size={58} hl={1} land={[-2, bSeven - 0.75, -2]}
        rows={[{ l: "Legends' top 10", v: SRC.crowd, c: POS }, { l: "Nasdaq 100", v: SRC.ndx, c: "#fff" }, { l: "S&P 500", v: SRC.spx, c: W(0.6) }]} />
    </g>
    {/* since Aug 2021: timeline + second pair of bars */}
    <g opacity={sw}>
      <line x1={tl.x0} x2={tl.x1} y1={tl.y} y2={tl.y} stroke={W(0.45)} strokeWidth={1.5} />
      {[2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026].map((yr) => <g key={yr}><line x1={yrX(yr)} x2={yrX(yr)} y1={tl.y - 8} y2={tl.y + 8} stroke={W(0.5)} />{yr % 3 === 2 || yr === 2026 ? <Lb x={yrX(yr)} y={tl.y + 44} s={`${yr}`} size={28} c={W(0.55)} /> : null}</g>)}
      <rect x={aug} y={tl.y - 30} width={(tl.x1 - aug) * rp(t, bAug - 0.2, 0.9, EIO)} height={60} fill={C.peach} fillOpacity={0.1} stroke={C.peach} strokeOpacity={0.5} strokeWidth={1.4} />
      <line x1={aug} x2={aug} y1={tl.y - 44} y2={tl.y + 44} stroke={C.peach} strokeWidth={3} />
      <Pop x={aug} y={tl.y - 78} t={t} at={bAug - 0.1}><Pill x={aug} y={tl.y - 78} s="since Aug 2021" bg={C.peach} size={32} /></Pop>
      <RateBars t={t} x={x0} y={470} gap={170} scale={56} size={64} land={[b14 - 0.75, b148 - 0.75]} hl={t > b148a ? 1 : 0}
        rows={[{ l: "Legends' list", v: SRC.crowdSince, c: NEG }, { l: "Nasdaq 100", v: SRC.ndxSince, c: "#fff" }]} />
    </g>
  </Svg>
    <div style={{ position: "absolute", inset: 0, opacity: 1 - sw, transform: `translate(${0}px,0) scale(${sl || 1})`, transformOrigin: "1500px 200px" }}><LogoAt slug="nasdaq" t={t} at={bN - 0.15} x={1500} y={200} h={80} /></div>
    <div style={{ position: "absolute", inset: 0, opacity: sw }}><LogoAt slug="nasdaq" t={t} at={bSince} x={1730} y={820} h={50} /></div>
  </>;
};

// ═════════ minds · 25 of the sharpest minds: the field bright, "25" lands; "billions in fees": gold fee ticks stream out of every node into an outer gold ring.
//   T0 field continuity. b = [twenty-five, sharpest, billions, fees]
export const Minds10: React.FC<{ t: number; T0: number; b: number[] }> = ({ t, T0, b }) => {
  const [b25, bSharp, bBil, bFees] = b; const X = 960, Y = 450, R = 300; const T = t + T0; const n = count(t, b25, 0.5, SRC.managers); const fee = rp(t, bBil - 0.2, 0.8, EIO);
  return <Svg>
    <Legends25 t={T} x={X} y={Y} R={R} e={rp(t, 0, 0.8)} col={() => (fee > 0.5 ? GOLD : "#fff")} />
    {fee > 0 && Array.from({ length: 25 }, (_, i) => { const p = legendPos(i, X, Y, R, T); return [0, 1, 2].map((k) => { const u = ((t * 0.7 + k / 3 + i * 0.13) % 1); const rr = lerp(R + 34, R + 130, u);
      return <circle key={`${i}-${k}`} cx={X + Math.cos(p.a) * rr} cy={Y + Math.sin(p.a) * rr} r={3.2} fill={GOLD} opacity={fee * Math.sin(u * Math.PI) * 0.9} />; }); })}
    <TickRing x={X} y={Y} r={R + 145} t={t} n={150} major={10} c={GOLD} e={fee} o={0.7} spin={3} />
    <circle cx={X} cy={Y} r={110} fill="rgba(4,9,13,0.75)" />
    <Pop x={X} y={Y} t={t} at={b25 - 0.1}><Big x={X} y={Y + 44} s={`${Math.round(n)}`} size={140} c="#fff" /></Pop>
    <Pill x={X} y={Y + 210} s="sharpest minds" size={32} o={rp(t, bSharp - 0.1) * (1 - fee)} />
    <Pop x={X} y={Y + 210} t={t} at={bFees - 0.4}><Pill x={X} y={Y + 210} s="billions in fees" bg={GOLD} size={34} /></Pop>
  </Svg>;
};

// ═════════ qqq — the consensus ring "=" the Nasdaq 100 ring; "slower delivery": two dots race on one track, the consensus arrives 46 days later.
//   b = [consensus, nasdaq, slower, delivery]
export const Qqq10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bCon, bNdq, bSlow, bDel] = b; const eqE = rp(t, bNdq - 0.2, 0.5, EIO); const race = rp(t, bSlow - 0.3, 1.6, (x) => x);
  const tx0 = 360, tx1 = 1560, ty = 790; const nd = lerp(tx0, tx1, c01(race * 1.25)); const cd = lerp(tx0, tx1 - 300, c01(race * 1.25)) + 300 * rp(t, bDel + 0.3, 0.8, EIO);
  return <><Svg>
    <Pop x={560} y={420} t={t} at={0}><Badge10 x={560} y={420} t={t} s={1.35} pulse={Math.max(0, Math.sin((t - bCon) * 6)) * (1 - rp(t, bCon + 0.8, 0.3)) * (t > bCon ? 1 : 0)} /></Pop>
    <Pop x={560} y={640} t={t} at={bCon - 0.1}><Pill x={560} y={640} s="their consensus" bg={CROWD} size={32} /></Pop>
    <TickRing x={1360} y={420} r={150} t={t} n={100} major={10} c={W(0.6)} e={eqE} />
    <circle cx={1360} cy={420} r={128} fill="none" stroke="#fff" strokeWidth={2.4} pathLength={1} strokeDasharray={`${eqE} 1`} transform="rotate(-90 1360 420)" />
    <Pill x={1360} y={640} s="Nasdaq 100" size={32} o={eqE} />
    {/* drawn "=" */}
    <g opacity={eqE}><line x1={920} x2={lerp(920, 1000, eqE)} y1={400} y2={400} stroke="#fff" strokeWidth={8} strokeLinecap="round" /><line x1={920} x2={lerp(920, 1000, eqE)} y1={440} y2={440} stroke="#fff" strokeWidth={8} strokeLinecap="round" /></g>
    {/* delivery race */}
    <g opacity={rp(t, bSlow - 0.3, 0.4)}>
      <line x1={tx0} x2={tx1} y1={ty} y2={ty} stroke={W(0.35)} strokeWidth={1.5} />
      <line x1={tx1} x2={tx1} y1={ty - 40} y2={ty + 40} stroke={W(0.6)} strokeWidth={2} />
      <circle cx={nd} cy={ty - 18} r={11} fill="#fff" /><circle cx={cd} cy={ty + 18} r={11} fill={CROWD} />
      {race >= 0.8 && <g opacity={rp(t, bSlow + 1.0, 0.4) * (1 - rp(t, bDel + 1.2, 0.3))}><line x1={tx1 - 300} x2={tx1} y1={ty + 52} y2={ty + 52} stroke={C.peach} strokeWidth={2} /><line x1={tx1 - 300} x2={tx1 - 300} y1={ty + 40} y2={ty + 64} stroke={C.peach} strokeWidth={2} /></g>}
      <Pop x={tx1 - 150} y={ty - 72} t={t} at={bDel - 0.2}><Pill x={tx1 - 150} y={ty - 72} s="+46 days" bg={C.peach} size={34} /></Pop>
      <Lb x={tx0 - 20} y={ty + 10} s="delivery" size={28} c={W(0.6)} a="end" />
    </g>
  </Svg><LogoAt slug="nasdaq" t={t} at={bNdq - 0.1} x={1360} y={420} h={58} /></>;
};

// ═════════ space · seven — fun fact: slot #9 of the current list lights gold "SpaceX"; then 7 of the 25 nodes (unlabelled) link into it: "7 / 25".
//   T0 field continuity. b = [fun, nine, spacex, seven, twenty-five, own]
const SEVEN = [1, 5, 8, 12, 15, 19, 22]; // unlabelled: which 7 legends own it is not sourced
export const Space10: React.FC<{ t: number; T0: number; b: number[] }> = ({ t, T0, b }) => {
  const [bFun, bNine, bSpx, bSeven, b25, bOwn] = b; const X = 760, Y = 470, r = 200, R = 380; const T = t + T0;
  const s9 = slotPos(8, X, Y, r); const lit9 = rp(t, bNine - 0.1, 0.4); const sv = rp(t, bSeven - 0.3, 0.9, EIO); const n7 = count(t, bSeven - 0.1, 0.5, SRC.spacexOwners);
  return <Svg>
    <Legends25 t={T} x={X} y={Y} R={R} o={0.4 + 0.6 * sv} node={18} col={(i) => (sv > 0.3 && SEVEN.includes(i) ? GOLD : W(0.6))}
      lines={sv > 0 ? { to: [s9.x, s9.y] as [number, number], e: sv, c: GOLD, idx: SEVEN } : undefined} />
    <Slots10 x={X} y={Y} r={r} t={t} sr={22} e={rp(t, 0, 0.7, EIO)} c={GOLD} lit={(i) => (i === 8 ? lit9 : 0)} />
    <Pop x={250} y={130} t={t} at={bFun}><Pill x={250} y={130} s="fun fact" bg={C.peach} size={32} /></Pop>
    <Pop x={s9.x} y={s9.y - 62} t={t} at={bNine - 0.1}><Lb x={s9.x} y={s9.y - 50} s="#9" size={44} c={GOLD} /></Pop>
    <Rings x={s9.x} y={s9.y} t={t} at={bSpx} c={GOLD} R={160} n={3} />
    <Pop x={X} y={Y + 8} t={t} at={bSpx - 0.1}><Pill x={X} y={Y + 8} s="SpaceX" bg={GOLD} size={44} /></Pop>
    <line x1={s9.x} y1={s9.y} x2={X - 60} y2={Y - 20} stroke={GOLD} strokeOpacity={0.6} strokeWidth={1.6} strokeDasharray="3 6" opacity={rp(t, bSpx)} />
    <Pop x={1560} y={470} t={t} at={bSeven - 0.2}><g>
      <Big x={1560} y={500} s={`${Math.round(n7)}`} size={170} c={GOLD} a="end" />
      <Big x={1580} y={500} s="/ 25" size={110} c="#fff" a="start" o={rp(t, b25 - 0.2)} />
      <Lb x={1560} y={580} s="legends own it" size={34} c={W(0.85)} o={rp(t, bOwn - 0.3)} />
    </g></Pop>
  </Svg>;
};

// ═════════ hook · so, can you copy the legends? — field links converge on a big "?".  T0 field continuity. b = [copy]
export const Hook10: React.FC<{ t: number; T0: number; b: [number] }> = ({ t, T0, b }) => <Svg>
  <Legends25 t={t + T0} x={960} y={470} R={400} o={0.5} lines={{ to: [960, 470] as [number, number], e: rp(t, b[0] - 0.4, 1.0, EIO), c: W(0.3) }} />
  <circle cx={960} cy={470} r={260} fill="rgba(4,9,13,0.6)" />
  <QMark t={t} fs={false} at={0.05} x={960} y={450} size={320} />
</Svg>;
void Glow; void EZ;
