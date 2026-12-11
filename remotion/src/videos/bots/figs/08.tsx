// BOTS v1 · 08_vault — Round 4, the vault. Dec 2025 freeze (hex ice + champion crown); Jan–Sep 2026 month ring; Nasdaq +22% (25,435 → 30,929);
// ride vs beat; avg bot $5,726 vs twin $93; 8 of 9 months; top 1,000 $9,435 vs $1,853; top 100 $13,302 vs $1,573; random DNA −$27,714;
// the broker's gold ring; 9 months = small sample (hourglass); run 1 ≈ $3,100 vs run 2 ≈ $5,600; 4 repeats × 10,000 bots (unlabelled bars); the champion → "?".
import React from "react";
import { LogoAt } from "../../gpt2/media";
import { Rings, Rays } from "../../orb2/figs/01";
import { fmtN, slam } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, Swarm, Crown, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C } from "../motifs";
import { Ladder, QMark } from "../story";
import { SRC } from "../data";
import { usd, win, Bar, Padlock, HexLattice, MonthRing, MINUS } from "./07";

const CX = 960, CY = 470; const Y = SRC.y2026;

// ── r · Ladder round 4 + a padlock by "ROUND 4" (LOCK at the cue), shackle opens on "vault"
export const Ladder08: React.FC<{ t: number; bVault: number }> = ({ t, bVault }) => <Ladder t={t} step={4}>
  <Padlock x={985} y={598} s={20} open={rp(t, bVault, 0.6)} c={POS} e={rp(t, 0, 0.3)} />
  <Rings x={985} y={610} t={t} at={0.05} c={POS} R={90} n={2} />
</Ladder>;

// ── freeze · Dec 2025; the swarm stops turning on "freeze" and ices over (hex lattice); the champion crown on "champion"
export const Freeze08: React.FC<{ t: number; bDate: number; bFreeze: number; bChamp: number }> = ({ t, bDate, bFreeze, bChamp }) => {
  const tf = Math.min(t, bFreeze + 0.3 * rp(t, bFreeze, 0.6)); const ice = rp(t, bFreeze, 1.2, EIO);
  return <Svg>
    <Swarm x={CX} y={CY} r={330} n={1000} t={tf} e={rp(t, 0, 0.8)} breathe={0.012 * (1 - ice)} />
    <HexLattice x={CX} y={CY} R={390} cell={44} e={ice} c={TEAL} o={0.45} />
    {ice > 0 && <circle cx={CX} cy={CY} r={395} fill="none" stroke={TEAL} strokeWidth={2} strokeOpacity={0.6 * ice} />}
    <Rings x={CX} y={CY} t={t} at={bFreeze} c={TEAL} R={460} n={2} />
    {t >= bDate && <g transform={`translate(1600,${CY + 25}) scale(${0.9 + 0.1 * slam(t, bDate)})`}><Big x={0} y={0} s="Dec 2025" size={80} c="#fff" /></g>}
    <g opacity={rp(t, bFreeze, 0.4)}><Pill x={CX} y={850} s="frozen" size={30} bg={TEAL} /></g>
    {t >= bChamp - 0.2 && <Crown x={CX} y={CY + 10} t={t} e={rp(t, bChamp, 0.8)} size={56} />}
    {t >= bChamp && <Rings x={CX} y={CY} t={t} at={bChamp} c={GOLD} R={260} n={2} />}
  </Svg>;
};

// ── trade · the 2026 month ring: Jan → Sep light (9), Oct–Dec dotted; "2026" lands on "twenty-six"
export const Trade08: React.FC<{ t: number; bJan: number; bSep: number; bYear: number }> = ({ t, bJan, bSep, bYear }) => <Svg>
  <TickRing x={CX} y={CY} r={380} t={t} n={120} major={10} c={W(0.3)} e={rp(t, 0, 0.8)} spin={2} />
  <MonthRing t={t} x={CX} y={CY} r={290} lit={Y.months} b0={bJan} b1={bSep} sw={4} />
  <g opacity={rp(t, bJan, 0.4) * (1 - rp(t, bYear - 0.3, 0.3))}><Lb x={CX} y={CY + 15} s="Jan – Sep" size={56} c={POS} /></g>
  {t >= bYear && <g transform={`translate(${CX},${CY + 40}) scale(${0.88 + 0.12 * slam(t, bYear)})`}><Big x={0} y={0} s="2026" size={130} c="#fff" /></g>}
  <g opacity={rp(t, bYear + 0.3, 0.4)}><Lb x={CX} y={CY + 100} s={`${Y.months} months · unseen`} size={30} c={POS} /></g>
</Svg>;

// ── ndq/guess · Nasdaq logo; index line 25,435 → 30,929, "+22%" on "twenty-two"; "?"; a dot RIDES the line on "ride"; a dashed mint path BEATS it on "beat"
export const Ndq08: React.FC<{ t: number; b22: number; bGuess: number; bRide: number; bBeat: number }> = ({ t, b22, bGuess, bRide, bBeat }) => {
  const x0 = 440, x1 = 1440, y0 = 690, y1 = 370; const R = rng(26);
  const mk = (lift: number, seed: () => number) => Array.from({ length: 91 }, (_, i) => { const u = i / 90; const w = i === 0 || i === 90 ? 0 : (seed() - 0.5) * 34 * Math.sin(Math.PI * u);
    return [lerp(x0, x1, u), lerp(y0, y1, u) + w - lift * Math.sin(Math.PI * u * 0.92) * u] as const; });
  const mkt = mk(0, R); const R2 = rng(77); const bt = mk(300, R2).map(([x, y], i) => [x, Math.min(y, mkt[i][1] - 8)] as const);
  const e = rp(t, 0.1, 1.0, EIO); const ride = rp(t, bRide, 1.2, EIO); const rp_ = mkt[Math.round(90 * ride)]; const be = rp(t, bBeat, 0.5, EIO);
  return <>
    <Svg>
      <line x1={x0} x2={x1 + 40} y1={y0} y2={y0} stroke={W(0.2)} strokeDasharray="2 8" />
      <line x1={x0} x2={x1 + 40} y1={y1} y2={y1} stroke={W(0.2)} strokeDasharray="2 8" />
      <Glow d={path(mkt)} c="#fff" sw={2.4} e={e} />
      <g opacity={rp(t, 0.3, 0.4)}><Lb x={x0 - 20} y={y0 + 10} s="25,435" size={28} c={W(0.65)} a="end" /><Lb x={x0} y={y0 + 60} s="Jan" size={28} c={W(0.5)} /><Lb x={x1} y={y0 + 60} s="Sep" size={28} c={W(0.5)} /></g>
      <g opacity={rp(t, 1.0, 0.4)}><Lb x={x0 - 20} y={y1 + 10} s="30,929" size={28} c={W(0.65)} a="end" /></g>
      {t >= b22 && <><g transform={`translate(${x1 + 60},${y1 + 30}) scale(${0.88 + 0.12 * slam(t, b22)})`}><Big x={0} y={0} s={`+${Y.ndqPct}%`} size={120} c={POS} a="start" /></g><Rings x={x1} y={y1} t={t} at={b22} c={POS} R={200} n={2} /></>}
      <g opacity={win(t, bGuess, bRide)}><Lb x={CX} y={300} s="?" size={110} c={C.peach} w={300} /></g>
      {ride > 0 && <><circle cx={rp_[0]} cy={rp_[1]} r={9} fill="#fff" /><circle cx={rp_[0]} cy={rp_[1]} r={20} fill="none" stroke="#fff" strokeOpacity={0.5} /></>}
      <g opacity={rp(t, bRide, 0.4)}><Pill x={x0 + 200} y={y0 + 130} s="ride" size={34} /></g>
      {be > 0 && <path d={path(bt.slice(0, Math.max(2, Math.round(90 * be) + 1)))} fill="none" stroke={POS} strokeWidth={2.6} strokeDasharray="10 9" strokeLinecap="round" />}
      <g opacity={rp(t, bBeat, 0.4)}><Pill x={x0 + 420} y={y0 + 130} s="beat" size={34} bg={POS} /></g>
    </Svg>
    <LogoAt slug="nasdaq" t={t} at={0} x={CX} y={160} h={70} />
  </>;
};

// ── avg/twin · CASH: avg bot $5,726 (lands on "twenty-six") vs its twin $93 (on "ninety-three"); "same market" / "same hours"
export const Avg08: React.FC<{ t: number; bBot: [number, number]; bMkt: number; bHrs: number; bTw: [number, number] }> = ({ t, bBot, bMkt, bHrs, bTw }) => {
  const ax = 680, k = 0.06;
  return <Svg>
    <Rings x={700} y={ax} t={t} at={0} c={GOLD} R={420} n={3} />
    <Rays x={700} y={ax} t={t} at={0} c={GOLD} n={24} r0={40} r1={200} />
    <line x1={420} x2={1500} y1={ax} y2={ax} stroke={W(0.55)} strokeWidth={1.5} />
    <g opacity={rp(t, 0, 0.4)}><Pill x={CX} y={110} s="2026" size={32} /></g>
    <g opacity={rp(t, 0, 0.3) * (1 - rp(t, bBot[0] - 0.3, 0.3))}><rect x={645} y={ax - Y.avg * k} width={110} height={Y.avg * k} fill="none" stroke={POS} strokeOpacity={0.5} strokeWidth={1.6} strokeDasharray="6 8" />
      <Lb x={700} y={ax + 48} s="average bot" size={30} c={W(0.8)} /><Lb x={700} y={ax - Y.avg * k / 2 + 30} s="?" size={90} c={C.peach} w={300} /></g>
    <Bar t={t} x={700} y={ax} k={k} v={Y.avg} b0={bBot[0]} b1={bBot[1]} c={POS} lab="average bot" size={110} bw={110} glow />
    <Bar t={t} x={1220} y={ax} k={k} v={Y.twin} b0={bTw[0]} b1={bTw[1]} c={NEG} lab="its twin" size={90} bw={110} />
    <g opacity={rp(t, bMkt, 0.4)}><Pill x={1220} y={340} s="same market" size={30} /></g>
    <g opacity={rp(t, bHrs, 0.4)}><Pill x={1220} y={410} s="same hours" size={30} /></g>
    {t >= bBot[1] && <Rings x={700} y={ax - Y.avg * k} t={t} at={bBot[1]} c={POS} R={240} n={2} />}
  </Svg>;
};

// ── months · 9 month rings (sorted: 8 mint first, then 1 coral — no month order implied); "8 of 9"
export const Months08: React.FC<{ t: number; bFill: number; bEight: number; bNine: number }> = ({ t, bFill, bEight, bNine }) => {
  const gx = 600, gy = 470, sp = 150;
  return <Svg>
    {Array.from({ length: 9 }, (_, i) => { const x = gx + ((i % 3) - 1) * sp, y = gy + (Math.floor(i / 3) - 1) * sp; const bad = i === 8;
      const on = bad ? rp(t, bNine, 0.4) : rp(t, lerp(bFill, bEight, i / 7), 0.3); const c = bad ? NEG : POS;
      return <g key={i}>
        <circle cx={x} cy={y} r={52} fill="none" stroke={W(0.3)} strokeWidth={1.2} strokeDasharray="2 6" />
        {on > 0 && <><Glow d={`M${x},${y - 52} A52,52 0 1 1 ${x - 0.1},${y - 52}`} c={c} sw={2.6} e={on} /><circle cx={x} cy={y} r={16 * on} fill={c} fillOpacity={0.85} /></>}
      </g>; })}
    {t >= bEight && <g transform={`translate(1320,${gy + 40}) scale(${0.88 + 0.12 * slam(t, bEight)})`}><Big x={0} y={0} s={`${Y.monthsAhead} of ${Y.months}`} size={150} c={POS} /></g>}
    <g opacity={rp(t, bNine, 0.4)}><Lb x={1320} y={gy + 120} s="months beat the twin" size={30} c={W(0.8)} /></g>
    <g opacity={rp(t, bFill, 0.4)}><Pill x={gx} y={gy + 270} s="population" size={30} bg={POS} /></g>
  </Svg>;
};

// ── k1 → h1t · tiers on one axis: all (avg) · top 1,000 · top 100; each lands on its spoken number; the top 100 is the biggest mint hit
export const Tiers08: React.FC<{ t: number; bK1: number; k1: [number, number]; k1t: [number, number]; bH1: number; h1: [number, number]; h1t: [number, number] }> = ({ t, bK1, k1, k1t, bH1, h1, h1t }) => {
  const ax = 760, k = 0.03; const g = [[430, "all bots"], [930, "top 1,000"], [1430, "top 100"]] as const; const off = 85;
  const lab = (i: number, at: number) => <g opacity={rp(t, at, 0.4)}><Pill x={g[i][0]} y={ax + 70} s={g[i][1]} size={30} bg={i === 2 ? POS : "#fff"} /></g>;
  return <Svg>
    <line x1={260} x2={1660} y1={ax} y2={ax} stroke={W(0.55)} strokeWidth={1.5} />
    <g opacity={0.55}>
      <Bar t={t + 99} x={g[0][0] - off} y={ax} k={k} v={Y.avg} b0={0} b1={0.01} c={POS} lab="" size={44} bw={70} />
      <Bar t={t + 99} x={g[0][0] + off} y={ax} k={k} v={Y.twin} b0={0} b1={0.01} c={NEG} lab="" size={34} bw={70} />
    </g>
    {lab(0, 0)}
    {lab(1, bK1)}
    <Bar t={t} x={g[1][0] - off} y={ax} k={k} v={Y.top1000} b0={k1[0]} b1={k1[1]} c={POS} lab="" size={56} bw={70} />
    <Bar t={t} x={g[1][0] + off} y={ax} k={k} v={Y.top1000twin} b0={k1t[0]} b1={k1t[1]} c={NEG} lab="" size={40} bw={70} />
    {lab(2, bH1)}
    <Bar t={t} x={g[2][0] - off} y={ax} k={k} v={Y.top100} b0={h1[0]} b1={h1[1]} c={POS} lab="" size={84} bw={90} glow />
    <Bar t={t} x={g[2][0] + off} y={ax} k={k} v={Y.top100twin} b0={h1t[0]} b1={h1t[1]} c={NEG} lab="" size={40} bw={70} />
    {t >= h1[1] && <><Rings x={g[2][0] - off} y={ax - Y.top100 * k} t={t} at={h1[1]} c={POS} R={300} n={3} /><Rays x={g[2][0] - off} y={ax - Y.top100 * k - 30} t={t} at={h1[1]} c={POS} n={20} r0={40} r1={160} /></>}
    <g opacity={rp(t, 0, 0.4)}><Lb x={300} y={150} s="bot" size={30} c={POS} a="start" /><Lb x={380} y={150} s="vs" size={30} c={W(0.5)} a="start" /><Lb x={430} y={150} s="twin" size={30} c={NEG} a="start" /></g>
  </Svg>;
};

// ── rand/m27 · random-DNA swarm (white noise colours); "−$27,714" counter lands on "fourteen"; coral bar plunges; "each"
export const Rand08: React.FC<{ t: number; bRand: number; bMinus: number; bLand: number; bEach: number }> = ({ t, bRand, bMinus, bLand, bEach }) => {
  const ax = 300, k = 0.018; const v = count(t, bMinus, bLand - bMinus, Y.random); const h = -v * k; const landed = t >= bLand;
  const sp = [{ c: LILAC, share: 0.2 }, { c: TEAL, share: 0.2 }, { c: GOLD, share: 0.2 }, { c: NEG, share: 0.2 }, { c: POS, share: 0.2 }].map((s) => ({ ...s, share: s.share * rp(t, bRand, 0.6) }));
  return <Svg>
    <Swarm x={560} y={470} r={270} n={700} t={t} species={sp} spin={6} seed={41} e={rp(t, 0, 0.8)} />
    <g opacity={rp(t, bRand, 0.4)}><Pill x={560} y={820} s="random DNA" size={32} /></g>
    <g opacity={rp(t, bMinus - 0.2, 0.3)}>
      <line x1={1100} x2={1700} y1={ax} y2={ax} stroke={W(0.55)} strokeWidth={1.5} />
      <Lb x={1090} y={ax + 10} s="0" size={28} c={W(0.5)} a="end" />
      <rect x={1340} y={ax} width={120} height={Math.max(1, h)} fill={NEG} fillOpacity={0.14} stroke={NEG} strokeWidth={2} />
      <Glow d={`M1340,${ax + h} H1460`} c={NEG} sw={3} />
      <g transform={`translate(1400,${ax - 40}) scale(${landed ? 0.88 + 0.12 * slam(t, bLand) : 1})`}><Big x={0} y={0} s={usd(v)} size={120} c={landed ? NEG : "#fff"} /></g>
    </g>
    {landed && <Rings x={1400} y={ax + h} t={t} at={bLand} c={NEG} R={220} n={2} />}
    <g opacity={rp(t, bEach, 0.4)}><Pill x={1560} y={ax + h - 40} s="each" size={30} bg={NEG} /></g>
  </Svg>;
};

// ── brk · the broker: coral fee dots stream into a gold ring that fills
export const Broker08: React.FC<{ t: number; bBroker: number }> = ({ t, bBroker }) => {
  const f = rp(t, 0, 1.4, EIO); const R = rng(8);
  const dots = Array.from({ length: 40 }, () => [R(), R()] as const);
  return <Svg>
    <TickRing x={CX} y={CY} r={250} t={t} n={72} major={6} c={GOLD} o={0.6} spin={10} />
    <Glow d={`M${CX},${CY - 210} A210,210 0 1 1 ${CX - 0.1},${CY - 210}`} c={GOLD} sw={5} e={f} />
    {dots.map(([a, b], i) => { const u = ((t * 0.7 + a) % 1); const ang = b * Math.PI * 2; const r = lerp(700, 220, u);
      return <circle key={i} cx={CX + Math.cos(ang) * r} cy={CY + Math.sin(ang) * r * 0.75} r={3} fill={NEG} opacity={0.8 * (1 - u)} />; })}
    <Lb x={CX} y={CY + 34} s="$" size={110} c={GOLD} w={300} />
    <g opacity={rp(t, 0.1, 0.4)}><Pill x={CX} y={CY + 330} s="broker" size={34} bg={GOLD} /></g>
    {t >= bBroker && <Rings x={CX} y={CY} t={t} at={bBroker} c={GOLD} R={330} n={2} />}
  </Svg>;
};

// ── fair · hourglass of 9 months: sand dots fall; "9 months" on "nine"; "small sample" on "small"
export const Glass08: React.FC<{ t: number; bNine: number; bSmall: number }> = ({ t, bNine, bSmall }) => {
  const x = 700, y = 470, H = 300, Wd = 200; const fl = c01(t / 3.4);
  const top: [number, number][] = [], bot: [number, number][] = [];
  for (let j = 0; j < 9; j++) for (let i = -j; i <= j; i += 2) { top.push([x + i * 11, y - 30 - j * 26]); bot.push([x + i * 11, y + H - 20 - (8 - j) * 26]); }
  const nT = Math.round(top.length * (1 - 0.55 * fl)); const nB = Math.round(bot.length * 0.55 * fl);
  return <Svg>
    <Glow d={`M${x - Wd},${y - H} H${x + Wd} L${x + 12},${y} L${x + Wd},${y + H} H${x - Wd} L${x - 12},${y} Z`} c={W(0.85)} sw={2.2} e={rp(t, 0, 0.9)} />
    {top.slice(0, nT).map(([a, b], i) => <circle key={`t${i}`} cx={a} cy={b} r={4} fill={GOLD} opacity={0.85} />)}
    {bot.slice(bot.length - nB).map(([a, b], i) => <circle key={`b${i}`} cx={a} cy={b} r={4} fill={GOLD} opacity={0.85} />)}
    {[0, 1, 2, 3].map((k) => { const u = ((t * 1.6 + k / 4) % 1); return <circle key={k} cx={x} cy={y + u * (H - 60)} r={3} fill={GOLD} />; })}
    {t >= bNine && <g transform={`translate(1360,${y + 20}) scale(${0.88 + 0.12 * slam(t, bNine)})`}><Big x={0} y={0} s={`${Y.months} months`} size={120} c="#fff" /></g>}
    <g opacity={rp(t, bSmall, 0.4)}><Pill x={1360} y={y + 120} s="small sample" size={34} /></g>
  </Svg>;
};

// ── r1/r2 · vs twin in 2026: no-skill run ≈ $3,100 (lands on "hundred") vs timing run ≈ $5,600 (on "hundred")
export const Runs08: React.FC<{ t: number; bNo: number; b1: [number, number]; bT: number; b2: [number, number] }> = ({ t, bNo, b1, bT, b2 }) => {
  const ax = 700, k = 0.065;
  const bar = (x: number, v: number, b: [number, number], c: string, s: string) => { const e = rp(t, b[0], b[1] - b[0], EIO); const h = v * k * e; if (t < b[0] - 0.2) return null;
    return <g><rect x={x - 60} y={ax - h} width={120} height={Math.max(1, h)} fill={c} fillOpacity={0.14} stroke={c} strokeWidth={2} /><Glow d={`M${x - 60},${ax - h} H${x + 60}`} c={c} sw={3} />
      {t >= b[1] && <><g transform={`translate(${x},${ax - h - 30}) scale(${0.88 + 0.12 * slam(t, b[1])})`}><Big x={0} y={0} s={s} size={84} c={c} /></g><Rings x={x} y={ax - h} t={t} at={b[1]} c={c} R={200} n={2} /></>}</g>; };
  return <Svg>
    <g opacity={rp(t, 0, 0.4)}><Pill x={CX} y={110} s="vs twin · 2026" size={32} /></g>
    <line x1={460} x2={1460} y1={ax} y2={ax} stroke={W(0.55)} strokeWidth={1.5} />
    <g opacity={rp(t, bNo, 0.4)}><Pill x={720} y={ax + 70} s="no-skill run" size={30} /><Lb x={720} y={ax + 130} s="run 1" size={28} c={W(0.6)} /></g>
    {bar(720, 3100, b1, W(0.9), "≈ $3,100")}
    <g opacity={rp(t, bT, 0.4)}><Pill x={1200} y={ax + 70} s="timing run" size={30} bg={POS} /><Lb x={1200} y={ax + 130} s="run 2" size={28} c={POS} /></g>
    {bar(1200, 5600, b2, POS, "≈ $5,600")}
  </Svg>;
};

// ── rep/k10/every/bigger · 4 repeats × 10,000 bots (different seeds); DING: 4 checks "beats its twin"; unlabelled bar pairs run 2 > run 1
export const Repeat08: React.FC<{ t: number; bFour: number; bTen: number; bDiff: number; bEvery: number[]; bBig: number }> = ({ t, bFour, bTen, bDiff, bEvery, bBig }) => {
  const xs = [420, 780, 1140, 1500], sy = 330, base = 740; const H1 = [60, 80, 50, 70], H2 = [140, 160, 125, 150]; const loop = 1 - rp(t, bFour, 0.4);
  return <Svg>
    {xs.map((x, i) => { const e = rp(t, bFour + i * 0.12, 0.5); const ck = rp(t, bEvery[i], 0.35); const bb = rp(t, bBig + i * 0.12, 0.6, EZ);
      const spin = 1.2 + (t > bDiff ? [8, -10, 12, -6][i] * rp(t, bDiff, 0.6) : 0);
      return <g key={i}>
        <Swarm x={x} y={sy} r={120} n={240} t={t} e={e} seed={11 + i * 7} spin={spin} elite={0.1} />
        {e > 0 && <circle cx={x} cy={sy} r={140} fill="none" stroke={W(0.2)} strokeDasharray="2 6" opacity={e} />}
        <g opacity={rp(t, bTen + i * 0.08, 0.3)}><Lb x={x} y={sy + 185} s="10,000 bots" size={30} c={W(0.85)} /></g>
        {ck > 0 && <g transform={`translate(${x + 110},${sy - 110}) scale(${ck * (1 + 0.3 * (1 - ck))})`}><circle r={26} fill={POS} /><path d="M-11,1 L-3,9 L12,-8" fill="none" stroke="#0A0A0A" strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" /></g>}
        {ck > 0 && <Rings x={x + 110} y={sy - 110} t={t} at={bEvery[i]} c={POS} R={90} n={1} />}
        {bb > 0 && <g>
          <rect x={x - 50} y={base - H1[i] * bb} width={40} height={H1[i] * bb} fill={W(0.9)} fillOpacity={0.1} stroke={W(0.7)} strokeWidth={1.6} />
          <rect x={x + 10} y={base - H2[i] * bb} width={40} height={H2[i] * bb} fill={POS} fillOpacity={0.16} stroke={POS} strokeWidth={2} />
        </g>}
      </g>; })}
    <g opacity={rp(t, 0, 0.4)}><Pill x={840} y={100} s="run 1" size={32} /><Pill x={1080} y={100} s="run 2" size={32} bg={POS} /></g>
    {loop > 0 && <g opacity={loop}><Glow d={`M${CX + 150},${sy} A150,150 0 1 1 ${CX + 106},${sy - 106}`} c={W(0.85)} sw={2.4} e={rp(t, 0.1, 1.2, EIO)} />
      <g transform={`rotate(${t * 120} ${CX} ${sy})`}><circle cx={CX + 150} cy={sy} r={7} fill={POS} /></g><Lb x={CX} y={sy + 12} s="repeat" size={34} c={W(0.85)} /></g>}
    <g opacity={win(t, bDiff, bEvery[0])}><Pill x={CX} y={600} s="different starts" size={30} /></g>
    <g opacity={rp(t, bEvery[0], 0.4) * (1 - rp(t, bBig, 0.3))}><Pill x={CX} y={600} s="beats its twin" size={32} bg={POS} /></g>
    {rp(t, bBig, 0.4) > 0 && <g opacity={rp(t, bBig, 0.4)}><line x1={300} x2={1620} y1={base} y2={base} stroke={W(0.4)} strokeWidth={1.2} />
      <Pill x={CX} y={base + 60} s="run 2 > run 1" size={32} bg={POS} />
      <rect x={1330} y={base + 40} width={20} height={20} fill="none" stroke={W(0.7)} /><Lb x={1360} y={base + 58} s="run 1" size={26} c={W(0.7)} a="start" />
      <rect x={1460} y={base + 40} width={20} height={20} fill="none" stroke={POS} /><Lb x={1490} y={base + 58} s="run 2" size={26} c={POS} a="start" />
    </g>}
  </Svg>;
};

// ── hook · the population works: the swarm turns mint and pulses
export const Works08: React.FC<{ t: number; bWorks: number }> = ({ t, bWorks }) => <Svg>
  <Swarm x={CX} y={CY} r={340} n={1100} t={t} species={[{ c: POS, share: rp(t, 0, bWorks, EIO) }]} breathe={0.03} />
  <Rings x={CX} y={CY} t={t} at={bWorks} c={POS} R={480} n={3} />
  {t >= bWorks && <g transform={`translate(${CX + 330},${CY - 300}) scale(${0.9 + 0.1 * slam(t, bWorks)})`}><circle r={34} fill={POS} /><path d="M-15,1 L-4,12 L16,-10" fill="none" stroke="#0A0A0A" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>}
  <g opacity={rp(t, 0.2, 0.4)}><Pill x={CX} y={850} s="population" size={32} bg={POS} /></g>
</Svg>;

// ── champ/right · the swarm dims, the champion's crown grows gold ("monster"); RISER: "?" on "right"
export const Champ08: React.FC<{ t: number; bChamp: number; bMonster: number; bQ: number }> = ({ t, bChamp, bMonster, bQ }) => {
  const grow = rp(t, bChamp, bMonster - bChamp + 0.4, EIO); const sh = rp(t, bQ, 0.6, EIO); const x = lerp(CX, 700, sh);
  return <Svg>
    <Swarm x={x} y={CY + 40} r={340} n={900} t={t} o={lerp(0.8, 0.25, rp(t, 0, 0.8))} />
    <Crown x={x} y={CY + 80} t={t} e={rp(t, 0, 0.7)} size={lerp(50, 120, grow)} />
    {t >= bMonster && <><Rays x={x} y={CY + 80} t={t} at={bMonster} c={GOLD} n={28} r0={140} r1={260} /><Rings x={x} y={CY + 80} t={t} at={bMonster} c={GOLD} R={420} n={3} /></>}
    <g opacity={rp(t, bChamp, 0.4)}><Pill x={x} y={850} s="champion" size={32} bg={GOLD} /></g>
    {t >= bQ && <QMark t={t} x={1420} y={CY} size={340} at={bQ} fs={false} />}
  </Svg>;
};
