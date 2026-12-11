// BOTS v1 · 05_richest — Survival of the richest: "most $ survives"; Covid, oil $45 → $20 and the mirrored short; children;
// the monoculture swarm (9 of 10 short oil → >90% long oil → Nasdaq → gold); one market, one direction (vector lattice); the group chat;
// the family tree collapsing 1,000,000 → 6,627 → 1,842 founders; the family reunion; a rising line ≠ proof; "?".
import React from "react";
import { LogoAt } from "../../gpt2/media";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, Swarm, W, rp, lerp, c01, rng, EIO, EZ, GOLD, TEAL, LILAC, POS, NEG, C } from "../motifs";
import { Rings, Rays, fmtN, Strike, slam, shake, NOISE } from "./04";
import { SRC } from "../data";

// ── rule · "most $ survives": best 10% light on "money", the rest die on "live", a closing tick ring on "all"
export const Rule05: React.FC<{ t: number; bMoney: number; bLive: number; bAll: number }> = ({ t, bMoney, bLive, bAll }) => {
  const el = rp(t, bMoney, 0.5), d = rp(t, bLive, 0.9, EIO);
  return <Svg>
    <Swarm x={720} y={470} r={340} t={t} elite={0.1 * el} die={0.5 * d} seed={41} />
    <TickRing x={720} y={470} r={380} t={t} n={120} major={10} c={W(0.35)} e={rp(t, bAll, 0.6, EIO)} />
    <g opacity={rp(t, 0.2, 0.4)}><Pill x={1440} y={420} s="most $ survives" size={36} /></g>
    <g opacity={el}><Lb x={1440} y={530} s="top 10% · kids" size={30} c={POS} /></g>
    <g opacity={d}><Lb x={1440} y={590} s="worst 50% · gone" size={30} c={NEG} /></g>
  </Svg>;
};

// ── covid/oil/short · CRASH at the cue (coral shock line at Mar 2020); oil line $45 → $20; mirrored mint short curve; Rings on "rich"
const OX0 = 260, OX1 = 1660; const OY = (p: number) => 700 - (p - 20) * 10; const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const OIL = (() => { const r = rng(2020); let w = 0; return Array.from({ length: 121 }, (_, i) => { const u = i / 120; w = w * 0.8 + (r() - 0.5) * 1.6;
  const base = u < 0.385 ? 45 : u < 0.62 ? lerp(45, 20, Math.sin(((u - 0.385) / 0.235) * Math.PI / 2)) : 20 + (u - 0.62) * 9; const p = (u < 0.02 ? 45 : base + w * (u > 0.62 ? 0.6 : 0.8));
  return [lerp(OX0, OX1, u), p] as const; }); })();
OIL[Math.round(0.62 * 120)] = [OIL[Math.round(0.62 * 120)][0], 20];
export const Oil05: React.FC<{ t: number; bCovid: number; bOil: number; b45: number; b20: number; bShort: number; bRich: number }> = ({ t, bCovid, bOil, b45, b20, bShort, bRich }) => {
  const xM = lerp(OX0, OX1, 2 / 5.2); const sh = shake(t, 0, 16); const eo = rp(t, bOil, b20 - bOil + 0.3, EIO); const es = rp(t, bShort - 0.6, 1.6, EIO);
  const oil = OIL.map(([x, p]) => [x, OY(p)] as const); const ymir = OY(45);
  const mir = OIL.filter(([x]) => x >= xM).map(([x, p]) => [x, ymir - (OY(p) - ymir) * 0.9] as const);
  const iLow = Math.round(0.62 * 120);
  return <Svg>
    <g transform={`translate(${sh},0)`}>
      {MON.map((m, i) => { const x = lerp(OX0, OX1, i / 5.2 + 0.0); return <g key={m}><line x1={x} x2={x} y1={760} y2={772} stroke={W(0.45)} /><Lb x={x} y={808} s={m} size={26} c={W(0.6)} /></g>; })}
      <line x1={OX0 - 20} x2={OX1 + 20} y1={760} y2={760} stroke={W(0.4)} strokeWidth={1.2} />
      <line x1={OX0 - 20} x2={OX1 + 20} y1={OY(45)} y2={OY(45)} stroke={W(0.18)} strokeDasharray="2 8" />
      <line x1={OX0 - 20} x2={OX1 + 20} y1={OY(20)} y2={OY(20)} stroke={W(0.18)} strokeDasharray="2 8" />
      {/* the shock */}
      <line x1={xM} x2={xM} y1={140} y2={760} stroke={NEG} strokeWidth={2} strokeOpacity={0.4 + 0.6 * (1 - rp(t, 0, 1.2))} strokeDasharray="4 6" />
      <Rings x={xM} y={OY(45)} t={t} at={0} c={NEG} R={520} />
      <Rays x={xM} y={OY(45)} t={t} at={0} c={NEG} n={20} r0={40} r1={240} />
      <g opacity={rp(t, 0.1, 0.4)}><Lb x={xM} y={120} s="Mar 2020" size={30} c={NEG} /></g>
      <g opacity={rp(t, bCovid, 0.4)}><Pill x={xM - 150} y={190} s="Covid" size={32} bg={NEG} /></g>
      {/* oil */}
      {eo > 0 && <Glow d={path(oil)} c={eo > 0.6 ? NEG : W(0.9)} sw={2.6} e={eo} />}
      <g opacity={rp(t, bOil, 0.4)}><Pill x={OX0 + 80} y={OY(45) - 50} s="oil" size={30} /></g>
      <g opacity={rp(t, b45, 0.3)}><Lb x={OX0 - 30} y={OY(45) + 12} s="$45" size={36} c="#fff" a="end" /></g>
      {t >= b20 && <g transform={`translate(${oil[iLow][0]},${OY(20) + 70}) scale(${0.9 + 0.1 * slam(t, b20)})`}><Lb x={0} y={0} s="$20" size={56} c={NEG} w={300} /></g>}
      {/* the short: mirror */}
      {es > 0 && <><Glow d={path(mir)} c={POS} sw={2.8} e={es} /><g opacity={rp(t, bShort, 0.4)}><Pill x={OX1 - 120} y={mir[mir.length - 1][1] - 60} s="short oil" size={32} bg={POS} /></g></>}
      {t >= bRich && <><circle cx={mir[mir.length - 1][0]} cy={mir[mir.length - 1][1]} r={9} fill={POS} /><Rings x={mir[mir.length - 1][0]} y={mir[mir.length - 1][1]} t={t} at={bRich} c={POS} R={200} /></>}
    </g>
  </Svg>;
};

// ── kids · rich bots have children: a binary family fan grows upward from one mint parent
export const Kids05: React.FC<{ t: number; bRich: number; bKids: number }> = ({ t, bRich, bKids }) => {
  const lv = [0, bRich, bKids, bKids + 0.45, bKids + 0.8]; const nodes: { x: number; y: number; px: number; py: number; l: number }[] = [];
  const rec = (x: number, y: number, l: number, px: number, py: number, w: number) => { nodes.push({ x, y, px, py, l }); if (l < 4) { rec(x - w, y - 150, l + 1, x, y, w / 2); rec(x + w, y - 150, l + 1, x, y, w / 2); } };
  rec(960, 780, 0, 960, 780, 400);
  return <Svg>
    {nodes.map((n, i) => { const e = rp(t, lv[n.l], 0.5, EZ); return e > 0 && <g key={i}>
      {n.l > 0 && <Glow d={`M${n.px},${n.py} C${n.px},${(n.py + n.y) / 2} ${n.x},${(n.py + n.y) / 2} ${n.x},${n.y}`} c={POS} sw={1.8} e={e} o={0.8} />}
      <circle cx={n.x} cy={n.y} r={(n.l === 0 ? 12 : 8 - n.l) * e} fill={POS} />
      {n.l === 0 && <circle cx={n.x} cy={n.y} r={26 + 4 * Math.sin(t * 4)} fill="none" stroke={POS} strokeOpacity={0.5} />}
    </g>; })}
    <Rings x={960} y={630} t={t} at={bKids} c={POS} R={300} />
    <g opacity={rp(t, 0.1, 0.4)}><Pill x={1180} y={790} s="short oil" size={28} bg={POS} /></g>
  </Svg>;
};

// ── monoculture swarm: species colour share + year + "9 of 10" + pill (used by june/oct and the conv→gold run)
const SwarmStat: React.FC<{ t: number; species: { c: string; share: number }[]; year: string; yearO: number; big: string; bigC: string; bigAt: number; small?: string; pill: string; pillO: number; pillC?: string; seed?: number }> =
  ({ t, species, year, yearO, big, bigC, bigAt, small, pill, pillO, pillC, seed = 51 }) => <>
  <Swarm x={700} y={470} r={340} t={t} species={species} seed={seed} />
  <g opacity={yearO}><Lb x={1440} y={250} s={year} size={44} c={W(0.85)} w={300} /></g>
  {t >= bigAt && <g transform={`translate(1440,470) scale(${0.9 + 0.1 * slam(t, bigAt)})`}><Big x={0} y={0} s={big} size={140} c={bigC} /></g>}
  {small && t >= bigAt && <g opacity={rp(t, bigAt + 0.3, 0.4)}><Lb x={1440} y={535} s={small} size={30} c={W(0.65)} /></g>}
  <g opacity={pillO}><Pill x={1440} y={640} s={pill} size={34} bg={pillC} /></g>
</>;

// ── june · 9 of 10 short oil (89.6%)
export const June05: React.FC<{ t: number; bJune: number; bNine: number; bTen: number; bShort: number }> = ({ t, bJune, bNine, bTen, bShort }) => {
  const sh = SRC.run1.shortOilJun2020Pct / 100 * rp(t, 0, bTen + 0.2, EIO);
  return <Svg><SwarmStat t={t} species={[{ c: NEG, share: sh }]} year="Jun 2020" yearO={rp(t, bJune, 0.4)} big="9 of 10" bigC={NEG} bigAt={bNine}
    small={`${SRC.run1.shortOilJun2020Pct}%`} pill="short oil" pillO={rp(t, bShort, 0.4)} pillC={NEG} />
    <Rings x={700} y={470} t={t} at={bTen} c={NEG} R={420} /></Svg>;
};

// ── flip/learn/flipped · oil recovers (mini chart, unlabelled); "learn" struck on "learn"; the swarm flips coral → mint on "flipped"
export const Flip05: React.FC<{ t: number; bRec: number; bEvo: number; bLearn: number; bFlip: number }> = ({ t, bRec, bEvo, bLearn, bFlip }) => {
  const er = rp(t, bRec - 0.4, 1.6, EIO); const f = rp(t, bFlip, 0.7, EIO); const sx = Math.cos(Math.PI * f); const r2 = rng(7); let w = 0;
  const rec = Array.from({ length: 81 }, (_, i) => { const u = i / 80; w = w * 0.8 + (r2() - 0.5) * 14; return [lerp(1180, 1760, u), 560 - Math.pow(u, 1.3) * 300 + w] as const; });
  const pulse = rp(t, bEvo, 0.3) * (1 - rp(t, bEvo + 0.3, 0.8));
  return <Svg>
    <g transform={`translate(700,470) scale(${sx * (1 + 0.05 * pulse)},1) translate(-700,-470)`}>
      <Swarm x={700} y={470} r={340} t={t} species={[{ c: f > 0.5 ? POS : NEG, share: f > 0.5 ? SRC.run1.longOilOct2021Pct / 100 : SRC.run1.shortOilJun2020Pct / 100 }]} seed={51} />
    </g>
    <Rings x={700} y={470} t={t} at={bFlip + 0.35} c={POS} R={440} />
    <line x1={1160} x2={1780} y1={600} y2={600} stroke={W(0.35)} />
    {er > 0 && <Glow d={path(rec)} c={W(0.9)} sw={2.4} e={er} />}
    <g opacity={rp(t, bRec, 0.4)}><Pill x={1260} y={660} s="oil" size={30} /></g>
    <g opacity={rp(t, bLearn - 0.5, 0.3)}><Pill x={1470} y={820} s="learn" size={34} /></g>
    <Strike x0={1390} y0={820} x1={1550} y1={812} e={rp(t, bLearn, 0.3)} sw={5} />
    <g opacity={rp(t, bFlip, 0.4)}><Lb x={1470} y={210} s="flip" size={44} c={POS} /></g>
    <g opacity={rp(t, bFlip, 0.4)}>{dr(`M1380,150 A90,40 0 1 1 1560,150`, rp(t, bFlip, 0.7), POS, 2.4)}</g>
  </Svg>;
};

// ── oct · > 90% long oil (90.8%), Oct 2021
export const Oct05: React.FC<{ t: number; bOct: number; bCnt: number; bLand: number; bLong: number }> = ({ t, bOct, bCnt, bLand, bLong }) => {
  const sh = SRC.run1.longOilOct2021Pct / 100; const v = Math.floor(count(t, bCnt, bLand - bCnt, 90));
  return <Svg>
    <SwarmStat t={t} species={[{ c: POS, share: sh }]} year="Oct 2021" yearO={rp(t, bOct, 0.4)} big={`> ${v}%`} bigC={t >= bLand ? POS : "#fff"} bigAt={bCnt}
      small={t >= bLand ? `${SRC.run1.longOilOct2021Pct}%` : undefined} pill="long oil" pillO={rp(t, bLong, 0.4)} pillC={POS} />
    <Rings x={1440} y={430} t={t} at={bLand} c={POS} R={260} />
  </Svg>;
};

// ── one · a lattice of tiny vectors: random colours and directions → one colour on "market" → one direction on "direction"
export const One05: React.FC<{ t: number; bMil: number; bMkt: number; bDir: number }> = ({ t, bMil, bMkt, bDir }) => {
  const cols = 26, rows = 11; const R = rng(321); const PAL = [W(0.85), POS, NEG, GOLD, TEAL, LILAC];
  const cells = Array.from({ length: cols * rows }, (_, i) => ({ i, a: R() * Math.PI * 2, c: PAL[Math.floor(R() * 6)], d: R() }));
  return <Svg>
    {cells.map(({ i, a, c, d }) => { const cx = 200 + (i % cols) * (1520 / (cols - 1)), cy = 230 + Math.floor(i / cols) * 52; const mk = rp(t, bMkt + d * 0.3, 0.25), di = rp(t, bDir + d * 0.12, 0.35, EZ);
      const tg = -Math.PI / 4; const dl = ((tg - a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
      const ang = a + dl * di + Math.sin(t * 2 + i) * 0.15 * (1 - di); const L = 15;
      const col = mk > 0.5 ? POS : c;
      return <g key={i} opacity={rp(t, d * 0.4, 0.3)}><line x1={cx - Math.cos(ang) * L} y1={cy - Math.sin(ang) * L} x2={cx + Math.cos(ang) * L} y2={cy + Math.sin(ang) * L} stroke={col} strokeWidth={2} strokeLinecap="round" />
        <circle cx={cx + Math.cos(ang) * L} cy={cy + Math.sin(ang) * L} r={2.8} fill={col} /></g>; })}
    {t >= bMil && <g transform={`translate(960,150) scale(${0.9 + 0.1 * slam(t, bMil)})`}><Big x={0} y={0} s={fmtN(SRC.bots0)} size={100} /></g>}
    <g opacity={rp(t, bMkt, 0.4)}><Pill x={760} y={840} s="1 market" size={34} bg={POS} /></g>
    <g opacity={rp(t, bDir, 0.4)}><Pill x={1160} y={840} s="1 direction" size={34} bg={POS} /></g>
  </Svg>;
};

// ── chat · DING: a speech bubble of dots pops at the cue (identical mint arrows inside + typing dots); "portfolio" struck; "group chat"
export const Chat05: React.FC<{ t: number; bPort: number; bGroup: number }> = ({ t, bPort, bGroup }) => {
  const cx = 960, cy = 450, R = 240; const e = rp(t, 0, 0.45, EZ); const n = 64;
  return <Svg>
    <Rings x={cx} y={cy} t={t} at={0} c={POS} R={380} />
    <g transform={`translate(${cx},${cy}) scale(${0.6 + 0.4 * e + 0.06 * (1 - rp(t, 0.25, 0.3)) * e})`} opacity={e}>
      {Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; if (a > 1.95 && a < 2.25) return null; return <circle key={i} cx={Math.cos(a) * R} cy={Math.sin(a) * R * 0.78} r={4} fill={POS} />; })}
      {[0, 1, 2, 3, 4].map((k) => { const u = k / 4; return <circle key={`t${k}`} cx={lerp(-90, -170, u)} cy={lerp(R * 0.74, R * 0.74 + 90, u)} r={4} fill={POS} />; })}
      {Array.from({ length: 15 }, (_, i) => { const x = -150 + (i % 5) * 75, y = -90 + Math.floor(i / 5) * 60; return <g key={`a${i}`}><line x1={x - 12} y1={y + 12} x2={x + 12} y2={y - 12} stroke={POS} strokeWidth={2} strokeLinecap="round" /><path d={`M${x + 2},${y - 12} L${x + 12},${y - 12} L${x + 12},${y - 2}`} fill="none" stroke={POS} strokeWidth={2} /></g>; })}
      {[0, 1, 2].map((k) => <circle key={`d${k}`} cx={-40 + k * 40} cy={110 - Math.max(0, Math.sin(t * 7 - k * 0.9)) * 14} r={9} fill="#fff" />)}
    </g>
    <g opacity={rp(t, bPort - 0.3, 0.3)}><Pill x={cx} y={130} s="portfolio" size={34} /></g>
    <Strike x0={cx - 100} y0={132} x1={cx + 100} y1={124} e={rp(t, bPort + 0.2, 0.3)} sw={5} />
    <g opacity={rp(t, bGroup, 0.4)}><Pill x={cx + 330} y={720} s="group chat" size={34} bg={POS} /></g>
  </Svg>;
};

// ── conv/ndq/gold · one swarm whose colour migrates: mixed (2023) → 9 of 10 long Nasdaq (2024, 90.7%) → 9 of 10 long gold (end 2025)
export const Species05: React.FC<{ t: number; bY23: number; bMind: number; bNdq: number; bY24: number; bTenN: number; bNasdaq: number; bGold: number; bY25: number; bTenG: number; bGoldW: number }> =
  ({ t, bY23, bMind, bNdq, bY24, bTenN, bNasdaq, bGold, bY25, bTenG, bGoldW }) => {
  const mix = rp(t, bY23, bMind - bY23 + 0.4, EIO); const kn = rp(t, bNdq, bTenN - bNdq, EIO); const kg = rp(t, bGold, bTenG - bGold, EIO);
  const tealS = SRC.run1.ndq2024Pct / 100 * kn * (1 - kg); const goldS = 0.9 * kg; const mint = Math.max(0, Math.min(SRC.run1.longOilOct2021Pct / 100 * (1 - 0.55 * mix), 1 - tealS - goldS) * (1 - kn));
  const lilac = 0.25 * mix * (1 - kn);
  const year = t < bY24 ? "2023" : t < bY25 ? "2024" : "end 2025"; const yo = t < bY24 ? rp(t, bY23, 0.4) : t < bY25 ? rp(t, bY24, 0.4) : rp(t, bY25, 0.4);
  const ndqPhase = t >= bNdq && t < bGold; const goldPhase = t >= bGold;
  return <>
    <Svg>
      <SwarmStat t={t} species={[{ c: GOLD, share: goldS }, { c: TEAL, share: tealS }, { c: POS, share: mint }, { c: LILAC, share: lilac }]} year={year} yearO={yo}
        big="9 of 10" bigC={goldPhase ? GOLD : TEAL} bigAt={goldPhase ? bTenG : ndqPhase ? bTenN : 1e9}
        small={ndqPhase ? `${SRC.run1.ndq2024Pct}%` : undefined}
        pill={goldPhase ? "long gold" : ndqPhase ? "long Nasdaq" : "mixed"} pillO={goldPhase ? rp(t, bGoldW, 0.4) : ndqPhase ? rp(t, bNasdaq, 0.4) : rp(t, bMind, 0.4)} pillC={goldPhase ? GOLD : ndqPhase ? TEAL : undefined} />
      <Rings x={700} y={470} t={t} at={bTenN} c={TEAL} R={420} />
      <Rings x={700} y={470} t={t} at={bTenG} c={GOLD} R={420} />
          </Svg>
    {ndqPhase && <LogoAt slug="nasdaq" t={t} at={bNdq} x={1440} y={780} h={64} />}
  </>;
};

// ── tree/found/f22/f25 · log-radial family tree: today's bots (outer ring) wired to their founders (inner ring); founders collapse
//    1,000,000 (on "million") → 6,627 (on "twenty-seven", Jan 2022) → 1,842 (on "forty-two", end 2025)
export const Tree05: React.FC<{ t: number; bShrank: number; bMil: number; bFounders: number; bJan: number; bC1: number; bL1: number; bEnd: number; bC2: number; bL2: number }> =
  ({ t, bShrank, bMil, bFounders, bJan, bC1, bL1, bEnd, bC2, bL2 }) => {
  const cx = 1240, cy = 470, RO = 380, RI = 120, NF = 120, NO = 260;
  const k1 = rp(t, bC1, bL1 - bC1, EIO), k2 = rp(t, bC2, bL2 - bC2, EIO);
  const alive = Math.max(1, Math.round(Math.exp(lerp(lerp(Math.log(NF), Math.log(22), k1), Math.log(6), k2))));
  const R = rng(625); const us = Array.from({ length: NO }, () => R());
  const draw = rp(t, 0, 1.6, EIO);
  const v = t < bC1 ? count(t, bMil - 1.6, 1.6, SRC.run1.founders[0]) : t < bC2 ? count(t, bC1, bL1 - bC1, SRC.run1.founders[1], SRC.run1.founders[0]) : count(t, bC2, bL2 - bC2, SRC.run1.founders[2], SRC.run1.founders[1]);
  const landed = (t >= bMil && t < bC1) || (t >= bL1 && t < bC2) || t >= bL2;
  const fAng = (j: number) => (j / NF) * Math.PI * 2 - Math.PI / 2;
  const aliveIdx = (j: number) => j % Math.round(NF / alive) === 0;
  const lab = t < bJan ? "" : t < bEnd ? "Jan 2022" : "end 2025"; const lo = t < bEnd ? rp(t, bJan, 0.4) : rp(t, bEnd, 0.4);
  return <Svg>
    <TickRing x={cx} y={cy} r={RO + 30} t={t} n={180} major={15} c={W(0.25)} e={draw} spin={2} />
    {us.map((u, i) => { const a = (i / NO) * Math.PI * 2 - Math.PI / 2; const step = Math.round(NF / alive); const j = (Math.floor(u * alive) * step) % NF; const fa = fAng(j);
      const x0 = cx + Math.cos(a) * RO, y0 = cy + Math.sin(a) * RO, x1 = cx + Math.cos(fa) * RI, y1 = cy + Math.sin(fa) * RI;
      const mx = cx + Math.cos((a + fa) / 2 + (Math.abs(a - fa) > Math.PI ? Math.PI : 0)) * (RI + RO) * 0.42, my = cy + Math.sin((a + fa) / 2 + (Math.abs(a - fa) > Math.PI ? Math.PI : 0)) * (RI + RO) * 0.42;
      return <g key={i}>{dr(`M${x0},${y0} Q${mx},${my} ${x1},${y1}`, draw, POS, 1, { strokeOpacity: 0.28 })}<circle cx={x0} cy={y0} r={3} fill={W(0.85)} opacity={draw} /></g>; })}
    {Array.from({ length: NF }, (_, j) => { const fa = fAng(j); const on = aliveIdx(j); return <circle key={`f${j}`} cx={cx + Math.cos(fa) * RI} cy={cy + Math.sin(fa) * RI} r={on ? 4.5 : 2.5} fill={on ? POS : NEG} opacity={on ? 1 : 0.35} />; })}
    <Rings x={cx} y={cy} t={t} at={bShrank} c={POS} R={200} />
    <Rings x={cx} y={cy} t={t} at={bL1} c={POS} R={260} />
    <Rings x={cx} y={cy} t={t} at={bL2} c={GOLD} R={260} />
    {t >= bMil - 1.6 && <g transform={`translate(430,500) scale(${landed ? 1 : 0.97})`}><Big x={0} y={0} s={fmtN(v)} size={120} c={t >= bL2 ? GOLD : landed ? POS : "#fff"} /></g>}
    <g opacity={rp(t, bFounders, 0.4)}><Lb x={430} y={565} s="founders" size={34} c={W(0.75)} /></g>
    <g opacity={lo}><Pill x={430} y={660} s={lab || "Jan 2022"} size={34} /></g>
    <g opacity={rp(t, 0.2, 0.4) * (1 - rp(t, bMil - 1.8, 0.4))}><Pill x={430} y={480} s="family tree" size={36} /></g>
  </Svg>;
};

// ── gene/reunion · the 1,842 roots as a small ring of dots; "gene pool" struck on "pool"; dots gather into a few family clusters on "reunion"; "trading ✓"
export const Gene05: React.FC<{ t: number; bGene: number; bPool: number; bFam: number; bReu: number; bPerm: number }> = ({ t, bGene, bPool, bFam, bReu, bPerm }) => {
  const cx = 960, cy = 440, N = 72; const g = rp(t, bFam, bReu - bFam + 0.4, EIO); const R = rng(1842);
  const fams = Array.from({ length: 6 }, (_, k) => [cx + Math.cos((k / 6) * Math.PI * 2 + 0.3) * 150, cy + Math.sin((k / 6) * Math.PI * 2 + 0.3) * 150] as const);
  return <Svg>
    <TickRing x={cx} y={cy} r={300} t={t} n={72} major={6} c={W(0.3)} />
    {Array.from({ length: N }, (_, i) => { const a = (i / N) * Math.PI * 2 + t * 0.05; const x0 = cx + Math.cos(a) * 240, y0 = cy + Math.sin(a) * 240; const f = fams[Math.floor(i / 12)];
      const ja = R() * Math.PI * 2, jr = 14 + R() * 30; const x1 = f[0] + Math.cos(ja) * jr, y1 = f[1] + Math.sin(ja) * jr;
      return <circle key={i} cx={lerp(x0, x1, g)} cy={lerp(y0, y1, g)} r={5} fill={GOLD} opacity={0.9} />; })}
    {fams.map(([x, y], k) => <circle key={`c${k}`} cx={x} cy={y} r={56} fill="none" stroke={GOLD} strokeOpacity={0.5 * g} strokeDasharray="2 6" />)}
    <g opacity={1 - g}><Lb x={cx} y={cy + 20} s={fmtN(SRC.run1.founders[2])} size={60} c={GOLD} w={300} /></g>
    <g opacity={rp(t, bGene - 0.2, 0.3)}><Pill x={cx - 520} y={250} s="gene pool" size={34} /></g>
    <Strike x0={cx - 620} y0={252} x1={cx - 420} y1={244} e={rp(t, bPool, 0.3)} sw={5} />
    <g opacity={rp(t, bReu, 0.4)}><Pill x={cx + 520} y={250} s="family reunion" size={34} bg={GOLD} /></g>
    <g opacity={rp(t, bPerm, 0.4)}><Pill x={cx + 520} y={330} s="trading ✓" size={30} /></g>
  </Svg>;
};

// ── line/proof · a rising mint money line (illustrative, unlabelled); "≠ proof" strikes it on "proves"; it dims on "nothing"
export const Line05: React.FC<{ t: number; bMoney: number; bUp: number; bRising: number; bProves: number; bNothing: number }> = ({ t, bMoney, bUp, bRising, bProves, bNothing }) => {
  const x0 = 260, x1 = 1660; const R = rng(579); let w = 0;
  const pts = Array.from({ length: 141 }, (_, i) => { const u = i / 140; w = w * 0.85 + (R() - 0.5) * 22; return [lerp(x0, x1, u), 720 - u * 470 - w * Math.sin(Math.PI * u)] as const; });
  const e = rp(t, bMoney - 0.3, bUp - bMoney + 1.0, EIO); const dim = 1 - 0.6 * rp(t, bNothing, 0.6); const pr = rp(t, bProves, 0.35);
  const tip = pts[Math.min(140, Math.round(140 * e))];
  return <Svg>
    <line x1={x0 - 20} x2={x1 + 20} y1={760} y2={760} stroke={W(0.4)} />
    <line x1={x0 - 20} x2={x0 - 20} y1={200} y2={760} stroke={W(0.25)} />
    {Array.from({ length: 6 }, (_, k) => <g key={k}><line x1={lerp(x0, x1, k / 5)} x2={lerp(x0, x1, k / 5)} y1={760} y2={772} stroke={W(0.45)} /><Lb x={lerp(x0, x1, k / 5)} y={810} s={String(2020 + k)} size={26} c={W(0.6)} /></g>)}
    <Glow d={path(pts)} c={POS} sw={2.8} e={e} o={dim} />
    {e > 0 && <circle cx={tip[0]} cy={tip[1]} r={8} fill={POS} opacity={dim} />}
    <Rings x={tip[0]} y={tip[1]} t={t} at={bRising} c={POS} R={160} />
    <Strike x0={x0 + 120} y0={260} x1={x1 - 80} y1={700} e={pr} sw={6} />
    {t >= bProves && <g transform={`translate(1200,600) scale(${0.9 + 0.1 * slam(t, bProves)})`}>
      <line x1={-250} x2={-170} y1={-48} y2={-48} stroke={NEG} strokeWidth={6} strokeLinecap="round" /><line x1={-250} x2={-170} y1={-20} y2={-20} stroke={NEG} strokeWidth={6} strokeLinecap="round" />
      <line x1={-190} x2={-230} y1={-90} y2={22} stroke={NEG} strokeWidth={6} strokeLinecap="round" /><Big x={-130} y={0} s="proof" size={110} c={NEG} a="start" /></g>}
  </Svg>;
};
