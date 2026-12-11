// CONGRESS v1 · 07_size — ROUND 5: the size. Small trades ($1K–$15K) = 80 % of purchases → +0.1 % a year later (noise); big ones ($250K+, 180 trades) → +4.9 % vs S&P,
// luck 3 %; after the delay (buy the day after disclosure) +4.1 %, luck 8.6 % ("survives the delay"); 77 Pelosi + 67 Gottheimer of the 180 big trades;
// "$250,000 in one stock = conviction"; joke (my startups); hook: not who, how much → the AMOUNT cell lights.
// Every printed number comes from SRC.size or the narration. Conviction / startup rings and dot rings = neutral layout (counts only where labelled).
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, POS, NEG, display, Pulse, Link, Fly, TickRing, Strike, sp, fmtN, SizeLadder, Filing, VsBars, LuckDial, Clock45, PhotoRing } from "../motifs";
import { Ladder, QMark, TEST_COL } from "../story";
import { Ck, spr, PillS, LbS, Halo, Rings, Rays, slam, shake, Phy } from "./06";

import { SRC } from "../data";
const Z = SRC.size;
const MINT = TEST_COL[4];

// ── s5 · BIG REVEAL: ladder lights ROUND 5 (The size); on "size" three nested "$" rings grow (small → big, the biggest mint).  b = [size]
export const Round5: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <Ladder t={t} step={5}>
  {[0, 1, 2].map((i) => { const k = spr(t, b[0] + i * 0.18); const r = [22, 38, 60][i]; const x = [1250, 1360, 1520][i];
    return k > 0 && <g key={i} transform={`translate(${x},${872 + Math.sin(t * 2 + i) * 3}) scale(${k})`}>
      <circle r={r} fill="rgba(4,9,13,0.5)" stroke={i === 2 ? MINT : W(0.6)} strokeWidth={i === 2 ? 2.8 : 1.8} />
      <text y={r * 0.36} textAnchor="middle" fill={i === 2 ? MINT : W(0.7)} fontFamily={display} fontSize={r * 1.0} fontWeight={300}>$</text></g>; })}
  {t >= b[0] + 0.36 && <Pulse x={1520} y={872} t={t} at={b[0] + 0.36} c={MINT} R={140} n={2} />}
  {t < 0.8 && <Rings x={600} y={500} t={t} at={0} c={MINT} R={420} n={3} />}
</Ladder>;

// ── small · SizeLadder lit 0 ("$1K–$15K"); p80 POP_BUBBLE_MULTI: a 100-dot share ring lights 80 (pop) + "80%" lands on "eighty"; "of all purchases".
// b = [one, fifteen, p80, eighty, purchases]
export const Small07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bOn, b15, bP, b80, bPu] = b; const RX = 1380, RY = 430, R = 200; const v = Math.round(t >= b80 + 0.3 ? Z.smallShare : lerp(0, Z.smallShare, rp(t, bP, b80 + 0.3 - bP, EIO)));
  return <Svg>
    <SizeLadder t={t} x={460} y={520} e={rp(t, 0, 1.0)} lit={0} />
    {t >= bOn && <Pulse x={460} y={616} t={t} at={bOn} c="#fff" R={220} n={2} />}
    <PillS x={460} y={850} s="small trades" size={36} k={spr(t, b15)} t={t} />
    <TickRing x={RX} y={RY} r={R + 34} t={t} n={100} major={10} c={W(0.35)} e={rp(t, 0.3, 0.8)} />
    {Array.from({ length: 100 }, (_, i) => { const a = -Math.PI / 2 + (i / 100) * Math.PI * 2; const litOn = i < v; const k = litOn ? spr(t, bP + (i / 80) * (b80 + 0.3 - bP), 0.3) : 1;
      return <circle key={i} cx={RX + Math.cos(a) * R} cy={RY + Math.sin(a) * R} r={litOn ? 7 * Math.max(0.6, k) : 4} fill={litOn ? "#fff" : W(0.3)} opacity={rp(t, 0.3 + i * 0.006, 0.3)} />; })}
    {t >= bP - 0.05 && <Big x={RX} y={RY + 44} s={`${v}%`} size={130} />}
    {t >= b80 + 0.3 && <Halo x={RX} y={RY} t={t} at={b80 + 0.3} r0={R + 40} R={140} />}
    <LbS x={RX} y={RY + R + 90} s="of all purchases" size={34} c={W(0.8)} k={spr(t, bPu)} t={t} />
    {t >= bP && <Link x1={600} y1={480} x2={RX - R - 40} y2={RY} t={t} at={bP} d={0.4} c="#fff" bend={-0.12} />}
  </Svg>;
};

// ── p01 · a year later (12-tick year ring sweeps) → VsBars "+0.1%" on the gold S&P line (to scale: a hair); noise GLITCH: grain field + jitter + "noise".
// b = [year, one, noise]
export const P0107: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bY, b1, bN] = b; const gl = t >= bN && t < bN + 0.35 ? Math.sin((t - bN) * 90) * 12 : 0; const nz = rp(t, bN, 0.3);
  return <Svg>
    <g opacity={0.45}><SizeLadder t={t} x={330} y={520} lit={0} /></g>
    <g transform="translate(900,300)">
      <circle r={90} fill="rgba(4,9,13,0.5)" stroke={W(0.5)} strokeWidth={1.6} />
      {Array.from({ length: 12 }, (_, i) => { const a = -Math.PI / 2 + (i / 12) * Math.PI * 2; const onT = rp(t, bY + i * 0.06, 0.2); return <line key={i} x1={Math.cos(a) * 72} y1={Math.sin(a) * 72} x2={Math.cos(a) * 88} y2={Math.sin(a) * 88} stroke={onT > 0.5 ? "#fff" : W(0.3)} strokeWidth={2.4} />; })}
      <line x1={0} y1={0} x2={Math.cos(-Math.PI / 2 + rp(t, bY, 0.8, EIO) * Math.PI * 2) * 64} y2={Math.sin(-Math.PI / 2 + rp(t, bY, 0.8, EIO) * Math.PI * 2) * 64} stroke="#fff" strokeWidth={2.6} strokeLinecap="round" />
      <circle r={6} fill="#fff" />
    </g>
    <PillS x={900} y={460} s="1 year later" size={34} k={spr(t, bY + 0.2)} t={t} />
    <g transform={`translate(${gl},0)`}>
      {t >= bN && <Phy x={1320} y={560} r={260} n={260} t={t} e={nz} c={W(0.4)} dot={3} jit={7} />}
      <VsBars t={t} items={[{ k: "small trades", v: Z.smallEdge, c: "#fff" }]} land={[b1 - 0.55]} x={1320} y0={600} scale={40} size={110} />
      {t >= b1 && <Halo x={1320} y={520} t={t} at={b1} r0={180} R={120} />}
    </g>
    {t >= bN && t < bN + 0.4 && <rect x={0} y={480 + Math.sin(t * 50) * 200} width={1920} height={6} fill="#fff" opacity={0.25} />}
    <PillS x={1320} y={820} s="noise" size={48} bg={NEG} k={spr(t, bN)} t={t} />
  </Svg>;
};

// ── big · SWELL: SizeLadder lit 1 ("$250K+" mint) + the real Filing (AMOUNT lights mint on "two hundred fifty thousand"); n180 ROLL 1.0 s "180 trades";
// p49 SLAM: Filing leaves, "180 trades" flies up into a pill, gold S&P line slams → VsBars "+4.9%" lands on "nine"; l3 CONFIRM: LuckDial 3 %; use: "usable ✓".
// b = [two(hundred), n180, p49, nine, l3, use-cue, use]
export const Big07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [b250, bN, bP, b9, bL, bU0, bU] = b; const mv = rp(t, bP, 0.6, EIO); const n = Math.round(t >= bN + 1 ? Z.bigN : lerp(0, Z.bigN, rp(t, bN, 1, EIO)));
  const fl = rp(t, bP + 0.15, 0.6, EIO);
  return <Svg>
    <g opacity={1 - 0.65 * mv} transform={`translate(${-170 * mv},0)`}><SizeLadder t={t} x={500} y={520} e={rp(t, 0, 0.9)} lit={1} /></g>
    {t < 1 && <Pulse x={500} y={282} t={t} at={0} c={POS} R={300} n={2} />}
    <g opacity={1 - mv} transform={`translate(${mv * 300},0)`}>
      <Filing t={t} x={1340} y={380} e={rp(t, 0.1, 0.8)} hi={rp(t, b250, 1.2)} />
      {t >= b250 && <Link x1={900} y1={282} x2={975} y2={500} t={t} at={b250} d={0.5} c={POS} bend={-0.2} />}
      {t >= bN - 0.05 && fl <= 0 && <g><Big x={1340} y={740} s={`${n}`} size={120} c={POS} /><Lb x={1340} y={800} s="big trades" size={32} c={W(0.8)} /></g>}
      {t >= bN + 1 && <Halo x={1340} y={700} t={t} at={bN + 1} c={POS} r0={130} R={120} />}
    </g>
    {fl > 0 && fl < 1 && <Big x={lerp(1340, 1000, fl)} y={lerp(740, 160, fl)} s={`${Z.bigN}`} size={lerp(120, 48, fl)} c={POS} />}
    <PillS x={1000} y={146} s={`${Z.bigN} big trades`} size={38} bg={POS} k={fl >= 1 ? 1 : 0} t={t} />
    {t >= bP && <g opacity={mv}>
      <VsBars t={t} items={[{ k: "big trades", v: Z.bigEdge }]} land={[b9 - 0.55]} x={1000} y0={660} scale={50} size={110} />
      {t < bP + 0.9 && <><Rings x={1000} y={660} t={t} at={bP} c={GOLD} R={420} n={3} /><Rays x={1000} y={660} t={t} at={bP} c={GOLD} n={18} r0={60} r1={200} /></>}
      {t < b9 - 0.4 && <rect x={940} y={660 - 300} width={120} height={300} rx={4} fill="none" stroke={W(0.45)} strokeWidth={1.8} strokeDasharray="6 8" opacity={rp(t, bP + 0.4, 0.4)} />}
      {t < b9 - 0.5 && <Lb x={1000} y={708} s="big trades" size={30} c={W(0.8)} o={rp(t, bP + 0.5, 0.3)} />}
      {t < bL && <TickRing x={1560} y={420} r={160} t={t} n={100} major={10} c={W(0.3)} e={rp(t, bP + 0.9, 0.8)} />}
      <PillS x={1000} y={790} s="1 year later" size={32} k={spr(t, bP + 0.3) * (1 - rp(t, bU0, 0.3))} t={t} />
    </g>}
    {t >= b9 && <Halo x={1000} y={380} t={t} at={b9} c={POS} r0={150} R={150} />}
    {t >= bL - 0.05 && <LuckDial t={t} v={Z.bigLuck} x={1560} y={420} r={160} at={bL} d={0.5} />}
    {t >= bL && <Link x1={1110} y1={420} x2={1390} y2={420} t={t} at={bL} d={0.4} c={W(0.6)} />}
    {t >= bU0 && <Pulse x={1000} y={520} t={t} at={bU0} c={POS} R={380} n={2} />}
    {t >= bU0 && <g><Ck x={880} y={820} r={26} e={spr(t, bU)} /><PillS x={1010} y={822} s="usable" size={44} bg={POS} k={spr(t, bU)} t={t} /></g>}
  </Svg>;
};

// ── delay · TICKING: Clock45 sweeps day 0 → 45, white "public" dot lands on "disclosed" + "day after" pill; p41 REVEAL: a link from the public dot to the
// "after filing" bar; VsBars 4.9 (dim, at trade) vs +4.1 lands on "one"; l86 CONFIRM: LuckDial 8.6 %; weaker pill; "survives the delay ✓".
// b = [day, disclosed, p41, one, l86, six, weaker, survives, delay]
export const Delay07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bD, bDi, bP, b1, bL, b6, bW, bS, bDl] = b;
  return <Svg>
    <Clock45 t={t} x={370} y={430} r={200} day={45} at={0.1} d={bDi - 0.1} pub={bDi} label="public" e={rp(t, 0, 0.5)} />
    <PillS x={370} y={130} s="buy the day after" size={34} k={spr(t, bD)} t={t} />
    {t >= bP && <Link x1={450} y1={700} x2={1100} y2={700} t={t} at={bP} d={0.6} c="#fff" bend={0.22} />}
    {t >= bP && <Pulse x={1140} y={640} t={t} at={bP} c="#fff" R={260} n={2} />}
    <VsBars t={t} items={[{ k: "at trade", v: Z.bigEdge, c: W(0.55) }, { k: "after filing", v: Z.afterEdge }]} land={[0.2, b1 - 0.55]} x={1000} gap={290} y0={660} scale={50} size={96} hl={1} />
    {t >= b1 && <Halo x={1145} y={400} t={t} at={b1} c={POS} r0={140} R={150} />}
    {t >= bL - 0.05 && <LuckDial t={t} v={Z.afterLuck} x={1600} y={400} r={150} at={bL} d={b6 - bL} size={84} />}
    <PillS x={1600} y={780} s="weaker" size={38} k={spr(t, bW)} t={t} />
    {t >= bS && <g><Ck x={820} y={850} r={24} e={spr(t, bS)} /><PillS x={1010} y={852} s="survives the delay" size={38} bg={POS} k={spr(t, bS)} t={t} /></g>}
    {t >= bDl && <Pulse x={370} y={430} t={t} at={bDl} c={NEG} R={300} n={2} />}
  </Svg>;
};

// ── two · 180 big-trade dots on two orbits; np77 SHUTTER: Pelosi ring lands, 77 dots light mint, "77" lands on "seventy-seven";
// jg67 SHUTTER: Gottheimer ring, 67 dots light teal, "67" lands on "sixty-seven". No sum printed.  b = [big, two, np77, seventy-seven, jg67, sixty-seven]
const angOf = (i: number) => Math.PI - ((Z.who[0].big / 2) * Math.PI * 2) / Z.bigN + (i * Math.PI * 2) / Z.bigN;
export const Two07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bBg, b2, bP, b77, bG, b67] = b; const CX = 960, CY = 420; const P = Z.who[0].big, G = Z.who[1].big;
  const nP = Math.round(t >= b77 ? P : lerp(0, P, rp(t, bP, b77 - bP, EIO))), nG = Math.round(t >= b67 ? G : lerp(0, G, rp(t, bG, b67 - bG, EIO)));
  const flash = (at: number) => t >= at - 0.03 && t < at + 0.25 ? <rect x={0} y={0} width={1920} height={1080} fill="#fff" opacity={0.3 * (1 - rp(t, at, 0.25))} /> : null;
  return <Svg>
    <TickRing x={CX} y={CY} r={250} t={t} n={90} major={9} c={W(0.3)} e={rp(t, 0, 0.6)} />
    {Array.from({ length: Z.bigN }, (_, i) => { const a = angOf(i) + t * 0.02; const rr = i % 2 ? 214 : 186; const isP = i < nP; const isG = i >= P && i < P + nG;
      return <circle key={i} cx={CX + Math.cos(a) * rr} cy={CY + Math.sin(a) * rr} r={isP || isG ? 6 : 4} fill={isP ? POS : isG ? TEAL : W(0.45)} opacity={rp(t, bBg + i * 0.004, 0.25)} />; })}
    <Big x={CX} y={CY + 30} s={`${Z.bigN}`} size={96} c={W(0.85)} />
    <Lb x={CX} y={CY + 80} s="big trades" size={30} c={W(0.7)} />
    {[0, 1].map((k) => { const x = k ? 1590 : 330; const e = spr(t, b2 + k * 0.15); return e > 0 && <circle key={k} cx={x} cy={CY} r={124} fill="none" stroke={W(0.5)} strokeWidth={2} strokeDasharray="6 8" transform={`rotate(${t * 20},${x},${CY})`} opacity={c01(e)} />; })}
    <PillS x={960} y={140} s="two people" size={36} k={spr(t, b2)} t={t} />
    <PhotoRing t={t} slug={Z.who[0].slug} name={Z.who[0].n} x={330} y={CY} r={120} at={bP} c={POS} />
    <PhotoRing t={t} slug={Z.who[1].slug} name={Z.who[1].n} x={1590} y={CY} r={120} at={bG} c={TEAL} />
    {flash(bP)}{flash(bG)}
    {t >= bP && <Link x1={CX - 230} y1={CY} x2={470} y2={CY} t={t} at={bP + 0.2} d={0.5} c={POS} />}
    {t >= bG && <Link x1={CX + 200} y1={CY - 120} x2={1450} y2={CY - 40} t={t} at={bG + 0.2} d={0.5} c={TEAL} bend={0.1} />}
    {t >= bP && <Big x={330} y={760} s={`${nP}`} size={120} c={POS} />}
    {t >= bG && <Big x={1590} y={760} s={`${nG}`} size={120} c={TEAL} />}
    {t >= b77 && <Halo x={330} y={720} t={t} at={b77} c={POS} r0={110} R={110} />}
    {t >= b67 && <Halo x={1590} y={720} t={t} at={b67} c={TEAL} r0={110} R={110} />}
  </Svg>;
};

// ── quarter · a conviction ring: "$250,000" rolls in on "quarter … dollars"; "one stock" ring linked; "conviction" pill on its word.  b = [quarter, dollars, one, conviction]
export const Quarter07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bQ, bD, b1, bC] = b; const v = t >= bD ? Z.bigMin : Math.round(lerp(0, Z.bigMin, rp(t, bQ, bD - bQ, EIO)) / 1000) * 1000;
  const RX = 760, RY = 430;
  return <Svg>
    <TickRing x={RX} y={RY} r={300} t={t} n={120} major={10} c={POS} o={0.6} e={rp(t, 0, 0.7)} />
    <circle cx={RX} cy={RY} r={270 + 4 * Math.sin(t * 2.4)} fill="rgba(4,9,13,0.5)" stroke={POS} strokeWidth={2.6} opacity={rp(t, 0, 0.4)} />
    <Big x={RX} y={RY + 36} s={`$${fmtN(v)}`} size={104} c={POS} />
    {t >= bD && <Halo x={RX} y={RY} t={t} at={bD} c={POS} r0={300} R={140} />}
    <g opacity={rp(t, b1 - 0.1, 0.3)}>
      <TickRing x={1450} y={RY} r={110} t={t} n={48} major={4} c={W(0.5)} spin={12} />
      <circle cx={1450} cy={RY} r={84} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={2.4} />
      <Lb x={1450} y={RY + 14} s="1 stock" size={40} c="#fff" />
    </g>
    {t >= b1 && <Link x1={RX + 300} y1={RY} x2={1340} y2={RY} t={t} at={b1} d={0.4} c={POS} />}
    <PillS x={1450} y={RY + 200} s="one stock" size={34} k={spr(t, b1 + 0.2)} t={t} />
    <PillS x={RX} y={820} s="conviction" size={52} bg={POS} k={spr(t, bC)} t={t} />
    {t >= bC && <><Rings x={RX} y={RY} t={t} at={bC} c={POS} R={420} n={3} /><Pulse x={RX} y={RY} t={t} at={bC} c={POS} R={380} n={2} /></>}
  </Svg>;
};

// ── joke · RECORD SCRATCH: frame jolts; the big mint "$250K+" ring vs a tiny ring that shrinks on "less", turns coral + wobbles on "worse"; "my startups" on its word.
// b = [less, worse, startups]
export const Joke07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bL, bW, bS] = b; const sh = shake(t, 0, 16); const r = lerp(130, 44, rp(t, bL, 0.5, EIO)); const bad = rp(t, bW, 0.3); const wob = bad * Math.sin(t * 7) * 8;
  return <Svg><g transform={`translate(${sh},0)`}>
    {t < 0.35 && <line x1={0} x2={1920} y1={430 + Math.sin(t * 60) * 30} y2={440} stroke="#fff" strokeWidth={3} opacity={0.4} />}
    <TickRing x={600} y={430} r={240} t={t} n={100} major={10} c={POS} o={0.5} />
    <circle cx={600} cy={430} r={210} fill="rgba(4,9,13,0.5)" stroke={POS} strokeWidth={2.6} />
    <Big x={600} y={466} s="$250K+" size={96} c={POS} />
    <Lb x={600} y={700} s="conviction" size={34} c={POS} />
    <g transform={`translate(${1380 + wob},${430 + Math.abs(wob) * 0.5}) rotate(${wob * 2})`}>
      <circle r={r} fill="rgba(4,9,13,0.5)" stroke={bad > 0.5 ? NEG : "#fff"} strokeWidth={2.4} />
      <text y={r * 0.34} textAnchor="middle" fill={bad > 0.5 ? NEG : "#fff"} fontFamily={display} fontSize={r * 0.95} fontWeight={300}>$</text>
    </g>
    <LbS x={1380} y={620} s="much less" size={34} c={W(0.8)} k={spr(t, bL)} t={t} />
    <LbS x={1380} y={250} s="much worse" size={34} c={NEG} k={spr(t, bW)} t={t} />
    <PillS x={1380} y={700} s="my startups" size={44} bg={NEG} k={spr(t, bS)} t={t} />
    {t >= bS && <Pulse x={1380} y={430} t={t} at={bS} c={NEG} R={200} n={2} />}
  </g></Svg>;
};

// ── hook · RISER lands at 0: two empty "who" rings (no faces) get struck on "who's"; how IMPACT_HEAVY: the Filing's AMOUNT cell slams mint + "how much"; "?" .
// b = [isn't, who's, how-cue, how, much]
export const Hook07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bI, bWh, bH, bHw, bM] = b; const s = t >= bH ? slam(t, bH) : 1;
  return <Svg>
    {t < 0.9 && <Rings x={960} y={430} t={t} at={0} c="#fff" R={520} n={3} />}
    {[0, 1].map((k) => { const x = 250 + k * 250; const e = spr(t, 0.05 + k * 0.1); return e > 0 && <g key={k} transform={`translate(${x},380) scale(${e})`}>
      <circle r={90} fill="rgba(4,9,13,0.5)" stroke={W(0.55)} strokeWidth={2} strokeDasharray="6 8" />
      <TickRing x={0} y={0} r={104} t={t} n={48} major={4} c={W(0.3)} /></g>; })}
    <PillS x={375} y={540} s="who" size={44} k={spr(t, 0.3)} t={t} />
    <Strike x={375} y={540} w={180} t={t} at={bWh} />
    {t >= bI && <Strike x={375} y={380} w={440} t={t} at={bI} />}
    <g transform={`translate(1250,400) scale(${s}) translate(-1250,-400)`}>
      <Filing t={t} x={1250} y={400} e={rp(t, 0, 0.6)} hi={rp(t, bH, 0.3)} />
    </g>
    {t >= bH && <><Rings x={1250} y={527} t={t} at={bH} c={POS} R={460} n={3} /><Rays x={1250} y={527} t={t} at={bH} c={POS} n={22} r0={120} r1={260} /></>}
    <PillS x={1250} y={680} s="how much" size={52} bg={POS} k={spr(t, bHw)} t={t} />
    {t >= bM && <Pulse x={1250} y={680} t={t} at={bM} c={POS} R={200} n={2} />}
    <QMark t={t} at={bM - 0.2} x={375} y={790} size={130} fs={false} />
  </Svg>;
};
export { Pill, Fly, c01, EZ, sp, Ck };
