// CONGRESS v1 · 05_board — ROUND 3: the leaderboard (≥ 25 purchases, purchases vs the S&P one year later). Top: Tim Moore +19, Don Beyer +18, Greg Gianforte +18,
// Kathy Castor +17 (bars TO SCALE + public-domain portraits) · Pelosi #7 +11 · MTG top 10 with 473 purchases · bottom: Marie Newman −25, April Delaney −21, Austin Scott −20
// (monogram rings) · ranked on 2020–2022, tested 2023 on: top +7.0 vs rest −3.0 · luck 13–18 % of random shuffles · "last year's best fund" · "not even in Congress".
// Every printed number comes from SRC.board or the narration. Slots, timeline, crash glyph = schematic (no values).
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display, Pulse, Link, Fly, arc, TickRing, fmtN, rng, count, Strike, Capitol, VsBars, PhotoRing, sp } from "../motifs";
import { Ladder, QMark } from "../story";
import { Ck, PillS, LbS, Halo, sp as spg } from "../../knew/figs/03";
import { shake } from "../../exits1/figs/01";
import { Rings } from "../../orb2/figs/01";
import { on, gl } from "./03";
import { SRC } from "../data";

const B = SRC.board;
const TOP = B.top;

// ═════════ s3 · BIG REVEAL: ladder lights ROUND 3; on "leaderboard" three dashed empty rank slots rise.  b = [leaderboard]
export const Round05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <>
  <Ladder t={t} step={3}>
    {[0, 1, 2].map((i) => { const e = spg(t, b[0] + i * 0.12); const h = [90, 130, 60][i]; return e <= 0 ? null : <g key={i} opacity={c01(e * 2)}>
      <rect x={1330 + i * 120} y={880 - h * Math.min(1.1, e)} width={90} height={h * Math.min(1.1, e)} fill="none" stroke={TEAL} strokeWidth={2} strokeDasharray="6 6" />
      <circle cx={1375 + i * 120} cy={850 - h - 30 + 3 * Math.sin(t * 2 + i)} r={18} fill="none" stroke={W(0.6)} strokeWidth={1.6} strokeDasharray="4 4" /></g>; })}
    <line x1={1300} x2={1720} y1={880} y2={880} stroke={GOLD} strokeWidth={2} opacity={on(t, b[0])} />
  </Ladder>
  <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>{t < 0.8 && <Rings x={600} y={500} t={t} at={0} c={TEAL} R={420} n={2} />}</svg>
</>;

// ═════════ rule: ≥ 25 purchases (25 dots light round a ring) · rank: dashed empty slots sort above the gold S&P line · "1 year later".
// b = [twentyfive, purchases, rank, beat, year]
export const Rule05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const lit = count(t, b[0] - 0.1, 0.8, B.minBuys); const so = rp(t, b[2], 1.0, EIO); const order = [3, 0, 4, 1, 2];
  return <Svg>
    <TickRing x={500} y={430} r={210} t={t} n={75} major={3} c={W(0.3)} spin={2} e={rp(t, 0, 0.6)} />
    {Array.from({ length: B.minBuys }, (_, i) => { const a = -Math.PI / 2 + (i / B.minBuys) * Math.PI * 2; const onn = i < lit; return <circle key={i} cx={500 + Math.cos(a) * 180} cy={430 + Math.sin(a) * 180} r={onn ? 11 : 7} fill={onn ? TEAL : "none"} stroke={onn ? TEAL : W(0.4)} strokeWidth={1.6} />; })}
    <Big x={500} y={470} s={`≥ ${Math.round(lit)}`} size={130} c="#fff" />
    <LbS x={500} y={700} s="purchases" size={40} c={W(0.85)} k={spg(t, b[1])} t={t} />
    {[0, 1, 2, 3, 4].map((i) => { const y = lerp(220 + order[i] * 78, 220 + i * 78, so); const e = spg(t, 0.3 + i * 0.08);
      return e <= 0 ? null : <g key={i} opacity={c01(e * 2)}>
        <circle cx={1050} cy={y} r={24} fill="none" stroke={W(0.55)} strokeWidth={1.6} strokeDasharray="4 5" />
        <rect x={1100} y={y - 18} width={520 * Math.min(1, e)} height={36} rx={6} fill="none" stroke={so >= 1 && i === 0 ? POS : W(0.45)} strokeWidth={1.8} strokeDasharray="8 8" />
      </g>; })}
    <line x1={1000} x2={1720} y1={640} y2={640} stroke={GOLD} strokeWidth={2.5} opacity={on(t, 0.3)} />
    <Lb x={1720} y={690} s="S&P 500" size={30} c={GOLD} a="end" o={on(t, 0.3)} />
    <PillS x={1070} y={160} s="ranked" bg={TEAL} size={34} k={spg(t, b[2])} t={t} />
    {t >= b[3] && <path d={`M1360,${600 - 14 * Math.sin(t * 4)} l0,-60 m-16,16 l16,-16 l16,16`} fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" opacity={on(t, b[3])} />}
    <PillS x={1360} y={780} s="1 year later" size={36} k={spg(t, b[4])} t={t} />
    <Link x1={710} y1={430} x2={1020} y2={380} t={t} at={b[2]} d={0.5} c={TEAL} />
  </Svg>;
};

// ═════════ top: shutter + pluck_up per name — portrait lands, the mint bar grows TO SCALE on the spoken value (+19 +18 +18 +17); np: Pelosi "#7" +11.
// b = [tm, nineteen, db, eighteen, gg, eighteen2, kc, seventeen, np, seventh, eleven]
export const Top05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const X = 960, GAP = 300, Y0 = 700, SC = 17; const xs = [0, 1, 2, 3, 4].map((i) => X + (i - 2) * GAP);
  const items = [...TOP.map((p) => ({ k: p.n, v: p.v, c: POS })), { k: "Nancy Pelosi", v: B.pelosi.v, c: POS }];
  const land = [b[1] - 0.45, b[3] - 0.45, b[5] - 0.45, b[7] - 0.45, b[10] - 0.45]; const arr = [b[0], b[2], b[4], b[6], b[8]];
  const slugs = [...TOP.map((p) => p.slug), "nancy-pelosi"];
  return <Svg>
    <VsBars t={t} items={items} land={land} x={X} y0={Y0} gap={GAP} bw={110} scale={SC} size={60} hl={t >= b[8] && t < b[10] + 0.9 ? 4 : undefined} />
    {slugs.map((s, i) => <PhotoRing key={s} t={t} slug={s} name={items[i].k} x={xs[i]} y={190} r={64} at={arr[i] - 0.1} pill={false} c={i < 4 ? POS : W(0.7)} />)}
    {arr.map((a, i) => t >= a && t < a + 1 ? <Rings key={i} x={xs[i]} y={190} t={t} at={a} c={POS} R={140} n={2} /> : null)}
    {land.map((a, i) => t >= a + 0.55 ? <Pulse key={`p${i}`} x={xs[i]} y={Y0 - items[i].v * SC} t={t} at={a + 0.55} c={POS} R={90} n={1} /> : null)}
    <PillS x={xs[4] - 105} y={110} s={`#${B.pelosi.rank}`} size={40} k={spg(t, b[9])} t={t} />
    <PillS x={xs[0]} y={860} s="the top" bg={POS} size={34} k={spg(t, 0.05)} t={t} />
    <Link x1={xs[3] + 70} y1={190} x2={xs[4] - 85} y2={190} t={t} at={b[8]} d={0.4} c={W(0.5)} />
    <Lb x={(xs[3] + xs[4]) / 2} y={175} s="···" size={44} c={W(0.6)} o={on(t, b[8])} />
  </Svg>;
};

// ═════════ mtg: MTG portrait shutter + "top 10" (10-slot column, top 4 mint, #7 Pelosi, the rest dashed) · n473 ROLL 1.0 s (off 0.3): "473" purchases + 473 dots on a ring.
// b = [makes, top, ten, n473, four, purchases]
export const Mtg05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const v = count(t, b[3] + 0.3, 1.0, B.mtg.buys); const CX = 1400, CY = 430;
  return <Svg>
    <PhotoRing t={t} slug="marjorie-taylor-greene" name="Marjorie Taylor Greene" x={480} y={400} r={150} at={0} size={32} />
    {t < 0.8 && <Rings x={480} y={400} t={t} at={0} c="#fff" R={260} n={2} />}
    {Array.from({ length: 10 }, (_, i) => { const y = 160 + i * 60; const e = spg(t, 0.2 + i * 0.05); const top4 = i < 4, pel = i === B.pelosi.rank - 1;
      return e <= 0 ? null : <g key={i} opacity={c01(e * 2)}>
        <circle cx={900} cy={y} r={20 * Math.min(1.1, e)} fill={top4 ? POS : "none"} fillOpacity={top4 ? 0.3 : 0} stroke={top4 ? POS : pel ? C.peach : W(0.5)} strokeWidth={1.8} strokeDasharray={top4 || pel ? undefined : "4 4"} />
        <text x={860} y={y + 9} textAnchor="end" fill={W(0.55)} fontFamily={display} fontSize={28}>{i + 1}</text></g>; })}
    {t >= b[1] && <path d={`M935,140 h22 V${160 + 9 * 60 + 20} h-22`} fill="none" stroke={POS} strokeWidth={3} pathLength={1} strokeDasharray={`${rp(t, b[1], 0.5, EIO)} 1`} />}
    <PillS x={1035} y={430} s="top 10" bg={POS} size={36} k={spg(t, b[2])} t={t} />
    <Link x1={650} y1={400} x2={870} y2={430} t={t} at={b[0]} d={0.4} c={POS} />
    {Array.from({ length: B.mtg.buys }, (_, i) => { if (i >= v) return null; const a = -Math.PI / 2 + (i / B.mtg.buys) * Math.PI * 2; const rr = 260 + (i % 3) * 8;
      return <circle key={i} cx={CX + Math.cos(a + t * 0.05) * rr} cy={CY + Math.sin(a + t * 0.05) * rr} r={2.6} fill={TEAL} />; })}
    <g opacity={on(t, b[3])}><Big x={CX} y={CY + 50} s={fmtN(Math.round(v))} size={180} c="#fff" /></g>
    {t >= b[3] + 1.3 && <Halo x={CX} y={CY} t={t} at={b[3] + 1.3} c={TEAL} r0={290} R={120} n={2} />}
    <LbS x={CX} y={CY + 120} s="purchases" size={44} c={W(0.85)} k={spg(t, b[5])} t={t} />
  </Svg>;
};

// ═════════ bot DROP_BASS: the board flips to the bottom — coral bars TO SCALE drop on each spoken value (−25 −21 −20), monogram rings (no photos);
// a dim mini of the top-4 bars (to scale) stays on the left.  b = [bottom, mn, twentyfive, ad, twentyone, as, twenty]
export const Bot05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const X = 1120, GAP = 380, Y0 = 330, SC = 17; const xs = [0, 1, 2].map((i) => X + (i - 1) * GAP);
  const items = B.bottom.map((p) => ({ k: p.n, v: p.v, c: NEG })); const land = [b[2] - 0.45, b[4] - 0.45, b[6] - 0.45]; const arr = [b[1], b[3], b[5]];
  const sx = shake(t, 0, 16);
  return <Svg>
    <g transform={`translate(${sx},0)`}>
      <VsBars t={t} items={items} land={land} x={X} y0={Y0} gap={GAP} bw={120} scale={SC} size={64} />
      {B.bottom.map((p, i) => <PhotoRing key={p.n} t={t} name={p.n} x={xs[i]} y={170} r={58} at={arr[i] - 0.1} pill={false} c={NEG} />)}
      {arr.map((a, i) => t >= a && t < a + 1 ? <Rings key={i} x={xs[i]} y={170} t={t} at={a} c={NEG} R={130} n={2} /> : null)}
    </g>
    <g opacity={0.5 * rp(t, 0, 0.5)}>
      <line x1={110} x2={400} y1={620} y2={620} stroke={GOLD} strokeWidth={2} />
      {TOP.map((p, i) => <rect key={p.n} x={130 + i * 70} y={620 - p.v * 8} width={44} height={p.v * 8} fill={POS} fillOpacity={0.2} stroke={POS} strokeWidth={2} />)}
      <Lb x={255} y={670} s="the top" size={30} c={POS} />
    </g>
    <PillS x={255} y={760} s="the bottom" bg={NEG} size={36} k={spg(t, b[0])} t={t} />
    <Link x1={330} y1={760} x2={xs[0] - 80} y2={Y0 + 120} t={t} at={b[0] + 0.3} d={0.5} c={NEG} />
    {t < 0.6 && <line x1={0} x2={1920} y1={Y0} y2={Y0} stroke={NEG} strokeWidth={6 * (1 - t / 0.6)} opacity={1 - t / 0.6} />}
  </Svg>;
};

// ═════════ pick TENSION: the top-4 portraits dim, a "?" over each on "winners"; a forward time arrow "in advance".  b = [could, picked, winners, advance]
export const Pick05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const xs = [450, 790, 1130, 1470];
  return <Svg>
    {TOP.map((p, i) => <g key={p.n}><PhotoRing t={t} slug={p.slug} name={p.n} x={xs[i]} y={400} r={100} at={i * 0.08} pill={false} o={lerp(1, 0.45, rp(t, b[2], 0.5))} c={POS} />
      {t >= b[2] + i * 0.12 && <g transform={`translate(${xs[i]},${410 + 8 * Math.sin(t * 3 + i)}) scale(${spg(t, b[2] + i * 0.12)})`}><text y={50} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={150} fontWeight={300}>?</text></g>}</g>)}
    <PillS x={960} y={170} s="pick them first?" size={38} k={spg(t, b[1])} t={t} />
    <g opacity={on(t, b[3] - 0.4)}>
      <line x1={300} x2={lerp(300, 1620, rp(t, b[3] - 0.4, 0.7, EIO))} y1={700} y2={700} stroke="#fff" strokeWidth={3} />
      <path d="M1620,700 l-22,-14 v28 Z" fill="#fff" opacity={rp(t, b[3] + 0.2, 0.2)} />
      <circle cx={300} cy={700} r={10} fill={TEAL} />
    </g>
    <PillS x={960} y={790} s="in advance" bg={TEAL} size={38} k={spg(t, b[3])} t={t} />
  </Svg>;
};

// ═════════ past/test: timeline — 2020–2022 bracket "ranked" (4 mini rings light) → 2023 on "tested" (the rings slide forward along the arrow).
// b = [ranked, twenty, twentytwo, test, watched, twentythree, on]
export const Past05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const Y = 520, X0 = 250, PX = 300; const xY = (y: number) => X0 + (y - 2020) * PX; const mv = rp(t, b[4], 1.0, EIO);
  return <Svg>
    <line x1={X0 - 60} x2={lerp(xY(2023), 1760, rp(t, b[6] - 0.3, 0.6, EIO))} y1={Y} y2={Y} stroke={W(0.6)} strokeWidth={2.4} />
    {t >= b[6] && <path d={`M1760,${Y} l-22,-14 v28 Z`} fill="#fff" />}
    {[2020, 2023].map((y, i) => <g key={y} opacity={on(t, i ? b[5] : b[1])}><line x1={xY(y)} x2={xY(y)} y1={Y - 16} y2={Y + 16} stroke="#fff" strokeWidth={3} /><Lb x={xY(y)} y={Y + 64} s={`${y}`} size={40} c="#fff" /></g>)}
    <g opacity={on(t, b[2])}><line x1={xY(2023) - 6} x2={xY(2023) - 6} y1={Y - 16} y2={Y + 16} stroke={TEAL} strokeWidth={2} /><Lb x={xY(2022) + 60} y={Y + 64} s="2022" size={40} c={TEAL} /></g>
    <path d={`M${xY(2020)},${Y - 50} V${Y - 70} H${xY(2023) - 6} V${Y - 50}`} fill="none" stroke={TEAL} strokeWidth={3} pathLength={1} strokeDasharray={`${rp(t, b[1], b[2] - b[1] + 0.3, EIO)} 1`} />
    <PillS x={(xY(2020) + xY(2023)) / 2} y={Y + 150} s="ranked" bg={TEAL} size={38} k={spg(t, b[0])} t={t} />
    <PillS x={1450} y={Y + 150} s="tested" size={38} k={spg(t, b[3])} t={t} />
    {TOP.map((p, i) => { const x0 = xY(2020) + 110 + i * 170, x1 = xY(2023) + 110 + i * 150; const x = lerp(x0, x1, EIO(c01(mv * 1.3 - i * 0.1)));
      return <PhotoRing key={p.n} t={t} slug={p.slug} name={p.n} x={x} y={Y - 200} r={56} at={b[0] + i * 0.1} pill={false} c={POS} />; })}
    <Lb x={1450} y={180} s="watched" size={34} c={W(0.75)} o={on(t, b[4])} />
  </Svg>;
};

// ═════════ stay: top names stayed ahead · p7 PILL UP (+7 % bar) · m3 PILL DOWN (−3 % bar, everyone else); four portraits link into the mint bar, a dim crowd into the coral one.
// b = [top, ahead, p7, m3, minus, three, everyone]
const CROWD = (() => { const r = rng(55331); return Array.from({ length: 18 }, () => [r(), r()] as const); })();
export const Stay05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const X = 1200, GAP = 420, Y0 = 480, SC = 40; const P = B.persist;
  return <Svg>
    <VsBars t={t} items={[{ k: "top names", v: P.top }, { k: "everyone else", v: P.rest }]} land={[b[2] - 0.1, b[4] - 0.1]} x={X} y0={Y0} gap={GAP} bw={150} scale={SC} size={96} />
    {TOP.map((p, i) => <PhotoRing key={p.n} t={t} slug={p.slug} name={p.n} x={250 + (i % 2) * 150} y={230 + Math.floor(i / 2) * 150} r={56} at={b[0] + i * 0.08} pill={false} c={POS} />)}
    <Link x1={460} y1={300} x2={X - GAP / 2 - 80} y2={Y0 - 140} t={t} at={b[1]} d={0.5} c={POS} />
    {CROWD.map(([ra, rb], k) => { const e = spg(t, b[6] - 0.3 + k * 0.03); return e <= 0 ? null : <circle key={k} cx={200 + ra * 340 + Math.sin(t + k) * 4} cy={640 + rb * 160} r={11 * Math.min(1, e)} fill="none" stroke={W(0.5)} strokeWidth={1.6} />; })}
    <Link x1={560} y1={720} x2={X + GAP / 2 - 90} y2={Y0 + 80} t={t} at={b[6]} d={0.5} c={NEG} />
    <PillS x={330} y={110} s="stayed ahead" bg={POS} size={36} k={spg(t, b[1])} t={t} />
    <Lb x={X} y={860} s={`from ${P.from} on`} size={30} c={W(0.6)} o={rp(t, 0, 0.5)} />
  </Svg>;
};

// ═════════ luck GLITCH: luck dial with a LILAC band from 13 % to 18 % (the range, not a point) · random shuffles (cards swap between the +7 / −3 bars) · "a gap that big".
// b = [thirteen, eighteen, random, shuffles, gap, big]
export const Luck05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const P = B.persist; const DX = 1380, DY = 420, R = 200; const g = gl(t, 0, 20);
  const lo = rp(t, b[0] - 0.2, 0.6, EIO) * P.luckLo / 100; const hi = rp(t, b[1] - 0.2, 0.6, EIO);
  return <Svg>
    <g transform={`translate(${g},0)`} opacity={0.55}>
      <VsBars t={t + 5} items={[{ k: "top", v: P.top }, { k: "rest", v: P.rest }]} land={[0, 0]} x={520} y0={460} gap={280} bw={110} scale={30} size={60} />
    </g>
    {t >= b[4] && <g opacity={on(t, b[4])}><path d={`M${520 - 140 + 70},${460 - P.top * 30} H${520 - 140 - 90} V${460 - P.rest * 30} H${520 + 140 - 70}`} fill="none" stroke={LILAC} strokeWidth={3} strokeDasharray="8 6" /><Lb x={275} y={330} s="the gap" size={32} c={LILAC} a="end" /></g>}
    {t >= b[2] && Array.from({ length: 6 }, (_, k) => { const ph = ((t - b[2]) * 0.7 + k / 6) % 1; const x = lerp(380, 660, ph), y = 300 + Math.sin(ph * Math.PI * 2 + k) * 60 + 300 * (k % 2 ? ph : 1 - ph) * 0.3;
      return <rect key={k} x={x - 14} y={y - 20} width={28} height={40} rx={4} fill="rgba(4,9,13,0.6)" stroke={LILAC} strokeWidth={1.8} opacity={Math.sin(ph * Math.PI)} transform={`rotate(${ph * 180},${x},${y})`} />; })}
    <LbS x={520} y={820} s="random shuffles" size={34} c={LILAC} k={spg(t, b[3])} t={t} />
    <TickRing x={DX} y={DY} r={R} t={t} n={100} major={10} c={W(0.4)} spin={0} e={rp(t, 0, 0.5)} />
    {lo > 0.001 && <path d={arc(DX, DY, R - 16, 0, lo)} fill="none" stroke={LILAC} strokeWidth={5} strokeLinecap="round" />}
    {hi > 0 && <path d={arc(DX, DY, R - 16, P.luckLo / 100, P.luckLo / 100 + Math.max(0.001, hi * (P.luckHi - P.luckLo) / 100))} fill="none" stroke={LILAC} strokeOpacity={0.55} strokeWidth={30} />}
    <Big x={DX} y={DY + 36} s={t >= b[1] ? `${P.luckLo}–${P.luckHi}%` : `${Math.round(lo * 100)}%`} size={110} c={LILAC} />
    <Lb x={DX} y={DY + R + 60} s="luck test" size={32} c={LILAC} />
    <PillS x={DX} y={DY + R + 130} s="a gap that big" size={34} k={spg(t, b[5])} t={t} />
    <Link x1={720} y1={420} x2={DX - R - 30} y2={DY} t={t} at={b[4]} d={0.5} c={LILAC} />
  </Svg>;
};

// ═════════ fund: "last year's best fund" — a crowned ring (last year, mint) → link → the same ring next year, dashed with "?" (unknown).  b = [buying, last, best, fund]
export const Fund05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const crown = (x: number, y: number, s: number, c: string) => <path d={`M${x - 0.55 * s},${y - 1.25 * s} L${x - 0.55 * s},${y - 1.75 * s} L${x - 0.27 * s},${y - 1.48 * s} L${x},${y - 1.9 * s} L${x + 0.27 * s},${y - 1.48 * s} L${x + 0.55 * s},${y - 1.75 * s} L${x + 0.55 * s},${y - 1.25 * s} Z`} fill="none" stroke={c} strokeWidth={3} strokeLinejoin="round" />;
  return <Svg>
    <TickRing x={560} y={470} r={170} t={t} n={60} major={5} c={POS} spin={4} o={0.6} e={rp(t, 0, 0.5)} />
    <circle cx={560} cy={470} r={140} fill={POS} fillOpacity={0.08} stroke={POS} strokeWidth={2.6} opacity={rp(t, 0, 0.4)} />
    <g opacity={on(t, b[2])} transform={`translate(0,${(1 - spg(t, b[2])) * -30})`}>{crown(560, 470, 90, GOLD)}</g>
    <Lb x={560} y={485} s="best fund" size={40} c="#fff" o={on(t, b[3])} />
    <PillS x={560} y={720} s="last year" bg={POS} size={36} k={spg(t, b[1])} t={t} />
    <Link x1={740} y1={470} x2={1180} y2={470} t={t} at={b[1] + 0.3} d={0.5} c={W(0.6)} />
    <circle cx={1360} cy={470} r={140} fill="none" stroke={W(0.5)} strokeWidth={2.4} strokeDasharray="8 10" opacity={on(t, b[1] + 0.5)} transform={`rotate(${t * 10},1360,470)`} />
    <text x={1360} y={520} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={140} fontWeight={300} opacity={on(t, b[3])}>?</text>
    <PillS x={1360} y={720} s="this year" size={36} k={spg(t, b[1] + 0.6)} t={t} />
    <PillS x={960} y={170} s="buying last year's best" size={36} k={spg(t, b[0])} t={t} />
  </Svg>;
};

// ═════════ joke POP: past ≠ promise — the Capitol, "past performance" struck from the future arrow, "not even in Congress".  b = [performance, promise, not, congress]
export const Joke05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <Svg>
  <Capitol t={t} x={960} y={640} s={0.72} e={rp(t, 0, 1.4)} o={0.8} />
  <PillS x={560} y={200} s="past" size={40} k={spg(t, b[0])} t={t} />
  <Link x1={640} y1={200} x2={1260} y2={200} t={t} at={b[0] + 0.3} d={0.5} c={W(0.6)} />
  <PillS x={1360} y={200} s="promise" size={40} k={spg(t, b[1] - 0.2)} t={t} />
  {t >= b[1] && <Strike x={960} y={192} w={180} t={t} at={b[1]} c={NEG} />}
  <g opacity={on(t, b[1])}><circle cx={960} cy={200} r={30} fill={NEG} fillOpacity={0.15} stroke={NEG} strokeWidth={2.4} /><text x={960} y={214} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={40}>≠</text></g>
  <PillS x={960} y={820} s="not even in Congress" bg={C.peach} size={40} k={spg(t, b[2])} t={t} />
  {t >= b[3] && <Pulse x={960} y={430} t={t} at={b[3]} c={C.peach} R={300} n={2} />}
</Svg>;

// ═════════ hook RISER: did they see the crashes coming? — a schematic DASHED NEUTRAL drop glyph (no values, no dates) + coral ▼, the top-4 rings watch it, "?".
// b = [did, see, crashes, coming]
export const Hook05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const d = rp(t, b[2] - 0.3, 0.7, EIO); const pts = "M220,380 L420,350 L560,390 L700,360 L760,700 L900,640 L1040,660";
  return <Svg>
    <path d={pts} fill="none" stroke={W(0.6)} strokeWidth={2.6} strokeDasharray="10 9" pathLength={1} opacity={rp(t, 0, 0.4)} />
    {t >= b[2] - 0.3 && <g opacity={d}><path d={`M730,${420 + 40 * d} v${160 * d}`} stroke={NEG} strokeWidth={5} strokeLinecap="round" /><path d={`M730,${600 + 40 * d} l-20,-26 h40 Z`} fill={NEG} /></g>}
    {t >= b[2] && <Pulse x={730} y={640} t={t} at={b[2]} c={NEG} R={200} n={2} />}
    <PillS x={630} y={820} s="the crashes" bg={NEG} size={38} k={spg(t, b[2])} t={t} />
    {TOP.map((p, i) => <PhotoRing key={p.n} t={t} slug={p.slug} name={p.n} x={260 + i * 150} y={170} r={46} at={b[0] + i * 0.08} pill={false} o={0.6} />)}
    {TOP.map((p, i) => <Link key={`l${i}`} x1={260 + i * 150} y1={226} x2={720} y2={520} t={t} at={b[1] + i * 0.06} d={0.4} c={W(0.35)} packet={i === 0} />)}
    <QMark t={t} fs={false} x={1450} y={420} size={300} at={b[3] - 0.4} />
  </Svg>;
};
