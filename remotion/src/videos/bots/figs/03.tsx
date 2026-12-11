// BOTS v1 · 03_game — 2020 daily moves (oil 6.6% / S&P 1.7% / 10y 0.3%) as sine waves; same $ → oil is loud; the oil takeover (crash);
// equal risk (waves normalised, $46,000 vs $290,000, ≈ $1,000 / day); costs (commission + 1 tick, in and out); Jan 2020: 1,000,000 bots × $100,000;
// month ring, the worst half dies (scratch), 12-month profit, the $50,000 floor, best 10% breed (crossover + mutations), "no appeals" stamp;
// only closed months count (timeline), 2026 locked (lock), Dec 2025 freeze (hex ice), 9 unseen months; the 5-round ladder (whoosh) + gold round 5.
import React from "react";
import { Rings, Rays } from "../../orb2/figs/01";
import { fmtN, slam, shake } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, Glow, path, count, Swarm, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, POS, NEG, C } from "../motifs";
import { Ladder, QMark } from "../story";
import { SRC } from "../data";
import { MonthRing, Padlock, Buds, MINUS } from "./01";

const MV = SRC.move2020; const PX = 17; // px of amplitude per 1% daily move (6.6% → 112 px)
const wave = (y: number, amp: number, t: number, f = 7, x0 = 300, x1 = 1640, ph = 0) => Array.from({ length: 161 }, (_, i) => { const u = i / 160; return [lerp(x0, x1, u), y - Math.sin(u * Math.PI * 2 * f + t * 2.2 + ph) * amp] as const; });

// ── move / bond · "2020"; oil wave on "oil" + "6.6%" on "six"; S&P wave + "1.7%"; 10y bond wave on "ten-year" + "0.3%" on "zero".
export const Waves: React.FC<{ t: number; bOil: number; bSix: number; bSpx: number; bBond: number; bZero: number }> = ({ t, bOil, bSix, bSpx, bBond, bZero }) => {
  const rows = [{ n: "Oil", v: MV.oil, y: 270, c: NEG, b: bOil, l: bSix }, { n: "S&P 500", v: MV.spx, y: 500, c: W(0.85), b: bSpx, l: bSpx + 0.3 }, { n: "10y bond", v: MV.bond10, y: 690, c: C.peach, b: bBond, l: bZero }];
  return <Svg>
    <g opacity={rp(t, 0.1, 0.4)}><Lb x={960} y={110} s="2020 · typical day" size={32} c={W(0.75)} /></g>
    {rows.map((r) => { const e = rp(t, r.b, 1.0, EIO); return <g key={r.n} opacity={c01(e * 3)}>
      <line x1={300} x2={1640} y1={r.y} y2={r.y} stroke={W(0.18)} strokeDasharray="2 8" />
      <line x1={290} x2={290} y1={r.y - r.v * PX} y2={r.y + r.v * PX} stroke={r.c} strokeWidth={1.6} />
      <Glow d={path(wave(r.y, r.v * PX, t))} c={r.c} sw={2.4} e={e} />
      <Pill x={170} y={r.y} s={r.n} size={28} />
      <g opacity={rp(t, r.l, 0.3)} transform={`translate(1760,${r.y + 22}) scale(${t >= r.l ? 0.9 + 0.1 * slam(t, r.l) : 1})`}><Big x={0} y={0} s={`${r.v}%`} size={64} c={r.c} /></g>
    </g>; })}
  </Svg>;
};

// ── loud · two equal "$" stakes on "same"; oil's wave swells and glows on "picks"/"loud"; "loud ≠ smart" on "smart".
export const Loud: React.FC<{ t: number; bSame: number; bPick: number; bLoud: number; bSmart: number }> = ({ t, bSame, bPick, bLoud, bSmart }) => {
  const sw = rp(t, bPick, 1.2, EIO); const aOil = MV.oil * PX * (1 + 0.45 * sw), aB = MV.bond10 * PX * (1 - 0.5 * sw);
  return <Svg>
    {[[330, aOil, NEG, "Oil"], [650, aB, C.peach, "10y bond"]].map(([y, a, c, n]) => <g key={n as string}>
      <line x1={420} x2={1640} y1={y as number} y2={y as number} stroke={W(0.18)} strokeDasharray="2 8" />
      <Glow d={path(wave(y as number, a as number, t, 7, 420, 1640))} c={c as string} sw={n === "Oil" ? 2.4 + 1.6 * sw : 2.2} />
      <Pill x={420 - 100} y={(y as number) - 60} s={n as string} size={26} />
      <g opacity={rp(t, bSame, 0.4)}><Lb x={320} y={(y as number) + 16} s="$" size={48} c="#fff" /><circle cx={320} cy={y as number} r={36} fill="none" stroke="#fff" strokeWidth={1.6} /></g>
    </g>)}
    <g opacity={rp(t, bSame, 0.4)}><Lb x={320} y={505} s="=" size={44} c={W(0.8)} /></g>
    {t >= bPick && <Rings x={1030} y={330} t={t} at={bPick} c={NEG} R={300} n={2} />}
    <g opacity={rp(t, bLoud, 0.3)}><Pill x={1030} y={110} s="loud" size={34} /></g>
    <g opacity={rp(t, bSmart, 0.3)}><Lb x={1030} y={830} s="≠ smart" size={40} c={W(0.85)} /></g>
  </Svg>;
};

// ── tried / took · CRASH on "took": the swarm floods coral with oil, shakes; "oil" pill.
export const Takeover: React.FC<{ t: number; bTook: number }> = ({ t, bTook }) => { const sx = shake(t, bTook, 20); const sh = 0.93 * rp(t, bTook, 0.6, EIO);
  return <Svg>
    <g transform={`translate(${sx},0)`}><Swarm x={960} y={470} r={340} t={t} species={[{ c: NEG, share: sh }]} /></g>
    {t >= bTook && <><Rings x={960} y={470} t={t} at={bTook} c={NEG} R={480} n={4} /><Rays x={960} y={470} t={t} at={bTook} c={NEG} n={24} r0={360} r1={180} /></>}
    <g opacity={rp(t, bTook, 0.25)} transform={`translate(1520,480) scale(${t >= bTook ? 0.9 + 0.1 * slam(t, bTook) : 1})`}><Pill x={0} y={0} s="oil" size={44} /></g>
    <g opacity={rp(t, 0.15, 0.4) * (1 - rp(t, bTook, 0.3))}><Pill x={960} y={880} s="same $ size" size={30} /></g>
  </Svg>; };

// ── risk · oil $46,000 vs bond $290,000 (bar length ∝ size) on "risks"; the two waves normalise to one amplitude on "same"; "≈ $1,000 / day" on "thousand".
export const EqualRisk: React.FC<{ t: number; bRisk: number; bSame: number; bK: number }> = ({ t, bRisk, bSame, bK }) => {
  const nm = rp(t, bSame, 0.9, EIO); const A = 55; const aO = lerp(MV.oil * PX, A, nm), aB = lerp(MV.bond10 * PX, A, nm); const eb = rp(t, bRisk, 0.8, EIO); const Lmax = 1150;
  const bars = [{ n: "Oil", v: SRC.oilTrade, y: 640, c: NEG }, { n: "10y bond", v: SRC.bondTrade, y: 740, c: C.peach }];
  return <Svg>
    <Glow d={path(wave(250, aO, t, 7, 420, 1640))} c={NEG} sw={2.4} /><Glow d={path(wave(420, aB, t, 7, 420, 1640, 1))} c={C.peach} sw={2.4} />
    <Pill x={300} y={250} s="Oil" size={26} /><Pill x={300} y={420} s="10y bond" size={26} />
    {nm > 0.5 && <g opacity={nm}><line x1={1690} x2={1690} y1={250 - A} y2={250 + A} stroke={W(0.6)} /><line x1={1690} x2={1690} y1={420 - A} y2={420 + A} stroke={W(0.6)} /><Lb x={1720} y={345} s="=" size={44} c="#fff" /></g>}
    {bars.map((b) => { const L = (b.v / SRC.bondTrade) * Lmax * eb; return <g key={b.n} opacity={c01(eb * 3)}>
      <line x1={420} x2={420 + L} y1={b.y} y2={b.y} stroke={b.c} strokeWidth={3} strokeLinecap="round" /><line x1={420} x2={420 + L} y1={b.y} y2={b.y} stroke={b.c} strokeOpacity={0.15} strokeWidth={14} strokeLinecap="round" />
      <line x1={420} x2={420} y1={b.y - 14} y2={b.y + 14} stroke={W(0.6)} />
      <Lb x={420 + L + 24} y={b.y + 12} s={`$${fmtN(b.v)}`} size={36} c={b.c} a="start" /></g>; })}
    <g opacity={rp(t, bK, 0.3)} transform={`translate(960,860) scale(${t >= bK ? 0.92 + 0.08 * slam(t, bK) : 1})`}><Pill x={0} y={0} s={`≈ $${fmtN(SRC.riskPerDay)} / day`} size={36} /></g>
  </Svg>;
};

// ── fees · a trade on a tick ladder: entry and exit each step one tick against you (coral notches) + "commission" and "+ 1 tick" pills; in / out flash.
export const Costs: React.FC<{ t: number; bCom: number; bTick: number; bIn: number; bOut: number }> = ({ t, bCom, bTick, bIn, bOut }) => {
  const ln = Array.from({ length: 121 }, (_, i) => { const u = i / 120; return [lerp(260, 1660, u), 520 - Math.sin(u * 7.2) * 40 - u * 90] as const; });
  const xi = 640, xo = 1320; const yi = ln[Math.round(((xi - 260) / 1400) * 120)][1], yo = ln[Math.round(((xo - 260) / 1400) * 120)][1];
  const notch = (x: number, y: number, b: number, dir: number, lab: string) => { const e = rp(t, b, 0.4, EZ); return <g opacity={c01(e * 2)}>
    <line x1={x} x2={x} y1={y} y2={y + dir * 36 * e} stroke={NEG} strokeWidth={3} strokeLinecap="round" /><circle cx={x} cy={y + dir * 36 * e} r={7} fill={NEG} />
    <Lb x={x} y={y + dir * 36 + (dir > 0 ? 50 : -24)} s={lab} size={30} c={NEG} /><Rings x={x} y={y} t={t} at={b} c={NEG} R={120} n={2} /></g>; };
  return <Svg>
    {Array.from({ length: 13 }, (_, i) => <line key={i} x1={240} x2={1680} y1={240 + i * 40} y2={240 + i * 40} stroke={W(0.08)} />)}
    <Glow d={path(ln)} c="#fff" sw={2.2} e={rp(t, 0, 0.8, EIO)} />
    <circle cx={xi} cy={yi} r={8} fill={POS} opacity={rp(t, 0.4, 0.3)} /><circle cx={xo} cy={yo} r={8} fill={POS} opacity={rp(t, 0.6, 0.3)} />
    {notch(xi, yi, bIn, 1, "in")}{notch(xo, yo, bOut, 1, "out")}
    <g opacity={rp(t, bCom, 0.3)}><Pill x={760} y={160} s="commission" size={34} /></g>
    <g opacity={rp(t, bTick, 0.3)}><Pill x={1160} y={160} s="+ 1 tick" size={34} /></g>
  </Svg>;
};

// ── game / jan / mil / cash · a seed ring "the game"; "Jan 2020" on "january"; the swarm blooms + 1,000,000 lands on "million"; $100,000 lands on "thousand"; "each".
export const Genesis: React.FC<{ t: number; bJan: number; bMil: number; bHun: number; bK: number; bEach: number }> = ({ t, bJan, bMil, bHun, bK, bEach }) => {
  const n = count(t, bMil - 0.6, 0.6, SRC.bots0); const cash = count(t, bHun, bK - bHun, SRC.start);
  return <Svg>
    <TickRing x={620} y={470} r={360} t={t} n={120} major={10} o={0.5} e={rp(t, 0, 0.8)} />
    <circle cx={620} cy={470} r={6} fill={C.peach} opacity={1 - rp(t, bMil - 0.4, 0.4)} />
    <Swarm x={620} y={470} r={320} t={t} e={rp(t, bMil - 0.6, 1.0, EIO)} />
    {t >= bMil && <Rings x={620} y={470} t={t} at={bMil} c={POS} R={420} n={3} />}
    <g opacity={rp(t, bJan, 0.3)}><Pill x={620} y={70} s="Jan 2020" size={36} /></g>
    <g opacity={rp(t, bMil - 0.6, 0.25)} transform={`translate(1380,430) scale(${t >= bMil ? 0.9 + 0.1 * slam(t, bMil) : 1})`}><Big x={0} y={0} s={fmtN(n)} size={120} c={t >= bMil ? "#fff" : W(0.8)} /></g>
    <g opacity={rp(t, bMil, 0.3)}><Lb x={1380} y={490} s="random bots" size={30} c={W(0.7)} /></g>
    <g opacity={rp(t, bHun, 0.25)} transform={`translate(1380,640) scale(${t >= bK ? 0.9 + 0.1 * slam(t, bK) : 1})`}><Big x={0} y={0} s={`$${fmtN(cash)}`} size={96} c={POS} /></g>
    <g opacity={rp(t, bEach, 0.3)}><Lb x={1380} y={700} s="each" size={30} c={POS} /></g>
  </Svg>;
};

// ── month / half / worst · 12-month ring + hand sweeps on "every month"; SCRATCH: the worst half turns coral at 0 of "half"; "12-month profit" on "twelve".
export const Cull: React.FC<{ t: number; bMonth: number; bHalf: number; bLow: number; bTwelve: number }> = ({ t, bMonth, bHalf, bLow, bTwelve }) => {
  const die = 0.5 * rp(t, bHalf, 0.45, EIO); const k = t < bTwelve ? 12 * rp(t, 0.2, bMonth, EIO) : 12; const tw = rp(t, bTwelve - 0.2, 0.9, EIO);
  return <Svg>
    <g transform={`translate(${shake(t, bHalf, 16)},0)`}><Swarm x={960} y={470} r={320} t={t + 10} die={die} /></g>
    <MonthRing x={960} y={470} r={385} k={k} c={tw > 0 ? POS : W(0.9)} hand={(t * 0.5) % 1} />
    {tw > 0 && <MonthRing x={960} y={470} r={385} k={12 * tw} c={POS} sw={3.4} />}
    {t >= bHalf && <Rings x={960} y={470} t={t} at={bHalf} c={NEG} R={460} n={3} />}
    <g opacity={rp(t, bHalf, 0.25)}><Big x={1600} y={500} s="50%" size={100} c={NEG} /><Lb x={1600} y={560} s="worst half" size={30} c={NEG} /></g>
    <g opacity={rp(t, bLow, 0.3)}><Lb x={320} y={480} s="lowest" size={32} c={NEG} /><Big x={320} y={420} s="↓" size={80} c={NEG} /></g>
    <g opacity={rp(t, bTwelve, 0.3)}><Pill x={960} y={890} s="12-month profit" size={32} /></g>
  </Svg>;
};

// ── broke · one bot's equity from $100,000 sinks through the dashed $50,000 floor ("half"), dies coral on "die".
const BRK = (() => { const R = rng(50); let w = 0; return Array.from({ length: 101 }, (_, i) => { const u = i / 100; w = w * 0.8 + (R() - 0.5) * 0.05; return [lerp(360, 1500, u), 300 + u * u * 360 + w * 300] as const; }); })();
export const Broke: React.FC<{ t: number; bHalf: number; bDie: number }> = ({ t, bHalf, bDie }) => {
  const e = rp(t, 0, bHalf + 0.7, EIO); const k = Math.round(100 * e); const tip = BRK[k]; const dead = rp(t, bDie, 0.4);
  return <Svg>
    <line x1={340} x2={1580} y1={300} y2={300} stroke={W(0.3)} strokeDasharray="2 8" /><Lb x={320} y={310} s={`$${fmtN(SRC.start)}`} size={30} c={W(0.75)} a="end" />
    <line x1={340} x2={1580} y1={600} y2={600} stroke={NEG} strokeWidth={2} strokeDasharray="12 9" opacity={0.8} /><Lb x={320} y={610} s={`$${fmtN(SRC.survive.bankrupt)}`} size={30} c={NEG} a="end" />
    <Glow d={path(BRK.slice(0, k + 1))} c={tip[1] > 600 ? NEG : "#fff"} sw={2.4} />
    <g opacity={1 - 0.6 * dead}><circle cx={tip[0]} cy={tip[1]} r={8} fill={tip[1] > 600 ? NEG : "#fff"} /></g>
    {dead > 0 && <g transform={`translate(${tip[0]},${tip[1]})`} opacity={dead}><path d="M-22,-22 L22,22 M22,-22 L-22,22" stroke={NEG} strokeWidth={4} strokeLinecap="round" /><circle r={36} fill="none" stroke={NEG} strokeWidth={1.6} /></g>}
    {t >= bDie && <Rings x={tip[0]} y={tip[1]} t={t} at={bDie} c={NEG} R={200} n={2} />}
    <g opacity={rp(t, bHalf, 0.3)}><Lb x={1660} y={460} s={`${MINUS}50%`} size={60} c={NEG} /></g>
  </Svg>;
};

// ── top · the best 10% light mint ("best"), "10%" on "ten", buds start.
export const Top10: React.FC<{ t: number; bBest: number; bTen: number }> = ({ t, bBest, bTen }) => <Svg>
  <Swarm x={960} y={470} r={320} t={t + 14} die={0.5} elite={0.1 * rp(t, bBest, 0.3)} />
  <Buds t={t + 14} e={rp(t, bTen + 0.4, 0.9, EZ)} x={960} y={470} r={320} />
  {t >= bBest && <Rings x={960} y={470} t={t} at={bBest} c={POS} R={440} n={3} />}
  <g opacity={rp(t, bTen, 0.3)} transform={`translate(1580,520) scale(${t >= bTen ? 0.9 + 0.1 * slam(t, bTen) : 1})`}><Big x={0} y={0} s={`${SRC.survive.breedPct}%`} size={120} c={POS} /><Lb x={0} y={60} s="best" size={32} c={POS} /></g>
</Svg>;

// ── kid / fresh · two mint parents → crossover (two half-arcs merge into a child) on "parents"; gold mutation sparks on "mutations"; "$100,000" on "hundred".
export const Crossover: React.FC<{ t: number; bPar: number; bMut: number; bFresh: number }> = ({ t, bPar, bMut, bFresh }) => {
  const x = rp(t, bPar, 1.0, EIO); const cx = 960, cy = 600; const mu = rp(t, bMut, 0.5, EZ);
  const parent = (px: number) => <g><TickRing x={px} y={300} r={70} t={t} n={36} major={6} c={POS} /><circle cx={px} cy={300} r={12} fill={POS} /></g>;
  return <Svg>
    {parent(640)}{parent(1280)}
    <Glow d={`M640,370 C640,${lerp(370, 520, 1)} ${cx - 120},${cy} ${cx - 2},${cy}`} c={POS} sw={2.2} e={x} />
    <Glow d={`M1280,370 C1280,520 ${cx + 120},${cy} ${cx + 2},${cy}`} c={C.peach} sw={2.2} e={x} />
    {x > 0.6 && <g opacity={c01((x - 0.6) * 2.5)}>
      <path d={`M${cx},${cy - 60} A60,60 0 0 0 ${cx},${cy + 60}`} fill="none" stroke={POS} strokeWidth={3} />
      <path d={`M${cx},${cy - 60} A60,60 0 0 1 ${cx},${cy + 60}`} fill="none" stroke={C.peach} strokeWidth={3} />
      <circle cx={cx} cy={cy} r={10} fill="#fff" /></g>}
    {mu > 0 && Array.from({ length: 3 }, (_, i) => { const a = -0.9 + i * 0.9; const r0 = 80, r1 = 80 + 40 * mu; return <g key={i}>
      <line x1={cx + Math.cos(a) * r0} y1={cy + Math.sin(a) * r0} x2={cx + Math.cos(a) * r1} y2={cy + Math.sin(a) * r1} stroke={GOLD} strokeWidth={3} strokeLinecap="round" />
      <circle cx={cx + Math.cos(a) * r1} cy={cy + Math.sin(a) * r1} r={5} fill={GOLD} /></g>; })}
    {t >= bMut && <Rings x={cx} y={cy} t={t} at={bMut} c={GOLD} R={200} n={2} />}
    <g opacity={rp(t, bMut, 0.3)}><Lb x={cx + 110} y={cy + 95} s="mutations" size={30} c={GOLD} a="start" /></g>
    <g opacity={rp(t, bFresh, 0.3)} transform={`translate(${cx},${cy + 170}) scale(${t >= bFresh ? 0.9 + 0.1 * slam(t, bFresh) : 1})`}><Pill x={0} y={0} s={`$${fmtN(SRC.start)}`} size={40} /></g>
    <g opacity={rp(t, bPar, 0.3)}><Lb x={640} y={200} s="parent" size={28} c={POS} /><Lb x={1280} y={200} s="parent" size={28} c={C.peach} /></g>
  </Svg>;
};

// ── review · a thin seal ring (double circle + radial ticks) draws on "review"; on "no" it stamps with a coral ✕ + "no appeals".
export const NoAppeal: React.FC<{ t: number; bRev: number; bNo: number }> = ({ t, bRev, bNo }) => {
  const d = rp(t, bRev - 0.3, 0.8, EIO); const st = t >= bNo ? slam(t, bNo) : 0; const s = t >= bNo ? 0.85 + 0.15 * st : 1.25;
  return <Svg>
    <g opacity={0.3}><Swarm x={960} y={470} r={360} t={t + 20} die={0.5} elite={0.1} /></g>
    <g transform={`translate(960,470) scale(${s}) rotate(${-8})`} opacity={c01(d * 1.5)}>
      <circle r={230} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={2.6} pathLength={1} strokeDasharray={`${d} 1`} />
      <circle r={200} fill="none" stroke="#fff" strokeWidth={1.2} strokeOpacity={0.6} />
      {Array.from({ length: 72 }, (_, i) => { const a = (i / 72) * Math.PI * 2; return i / 72 < d && <line key={i} x1={Math.cos(a) * 205} y1={Math.sin(a) * 205} x2={Math.cos(a) * 222} y2={Math.sin(a) * 222} stroke="#fff" strokeOpacity={0.5} />; })}
      {t >= bNo && <g opacity={c01(st)}><path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke={NEG} strokeWidth={6} strokeLinecap="round" /></g>}
    </g>
    {t >= bNo && <Rings x={960} y={470} t={t} at={bNo} c={NEG} R={420} n={3} />}
    <g opacity={rp(t, bNo, 0.3)}><Pill x={960} y={800} s="no appeals" size={38} /></g>
  </Svg>;
};

// ── one · "One rule": a ring of 36 dim rule ticks; one gold tick lights + "1" on "rule"; the others dim further on "others".
export const OneRule: React.FC<{ t: number; bRule: number; bOthers: number }> = ({ t, bRule, bOthers }) => {
  const g = rp(t, bRule, 0.4); const dim = 1 - 0.6 * rp(t, bOthers, 0.5);
  return <Svg>
    {Array.from({ length: 36 }, (_, i) => { const a = -Math.PI / 2 + (i / 36) * Math.PI * 2 + t * 0.05; const gold = i === 0; const r0 = 260, r1 = gold ? 260 + 110 * g : 300;
      return <line key={i} x1={960 + Math.cos(a) * r0} y1={470 + Math.sin(a) * r0} x2={960 + Math.cos(a) * r1} y2={470 + Math.sin(a) * r1} stroke={gold && g > 0 ? GOLD : "#fff"} strokeOpacity={gold && g > 0 ? 1 : 0.5 * dim * rp(t, i * 0.02, 0.3)} strokeWidth={gold && g > 0 ? 4 : 2} strokeLinecap="round" />; })}
    <circle cx={960} cy={470} r={240} fill="none" stroke={W(0.15)} strokeDasharray="1 7" />
    <g opacity={g} transform={`translate(960,520) scale(${t >= bRule ? 0.9 + 0.1 * slam(t, bRule) : 1})`}><Big x={0} y={0} s="1" size={160} c={GOLD} /></g>
    {t >= bRule && <Rings x={960} y={470} t={t} at={bRule} c={GOLD} R={420} n={3} />}
  </Svg>;
};

// ── over / future · a month timeline 2020 → : a "now" cursor; closed months (left) light mint on "judged" and get a closed bar on "over"; the future side stays dotted + "?" on "future".
export const Closed: React.FC<{ t: number; bJudge: number; bOver: number; bFut: number }> = ({ t, bJudge, bOver, bFut }) => {
  const N = 40, x0 = 220, x1 = 1700, now = 26; const cur = lerp(x0, x0 + ((x1 - x0) * now) / N, rp(t, 0, bJudge, EIO)); const lit = rp(t, bJudge, 1.0, EIO); const cl = rp(t, bOver, 0.6);
  return <Svg>
    <line x1={x0} x2={x1} y1={520} y2={520} stroke={W(0.25)} strokeWidth={1.2} />
    {Array.from({ length: N + 1 }, (_, i) => { const x = x0 + ((x1 - x0) * i) / N; const past = i < now; const on = past && i / now < lit;
      return <g key={i}><line x1={x} x2={x} y1={past ? 470 : 500} y2={540} stroke={on ? POS : W(0.35)} strokeWidth={on ? 3 : 1.4} strokeDasharray={past ? undefined : "2 4"} />
        {past && cl > 0 && i < now - 0 && <line x1={x - 6} x2={x + 6} y1={470} y2={470} stroke={POS} strokeWidth={2} opacity={cl} />}</g>; })}
    {lit > 0 && <path d={`M${x0},440 L${x0},430 L${x0 + ((x1 - x0) * (now - 1) / N) * lit},430 L${x0 + ((x1 - x0) * (now - 1) / N) * lit},440`} fill="none" stroke={POS} strokeWidth={2} />}
    <line x1={cur} x2={cur} y1={380} y2={600} stroke={C.peach} strokeWidth={2.6} /><circle cx={cur} cy={380} r={7} fill={C.peach} />
    <g opacity={lit}><Lb x={x0 + ((x1 - x0) * now) / N / 2} y={400} s="judged" size={32} c={POS} /></g>
    <g opacity={cl}><Pill x={x0 + ((x1 - x0) * now) / N / 2} y={640} s="already over" size={30} /></g>
    <g opacity={rp(t, 0.3, 0.4)}><Lb x={x0} y={600} s="2020" size={28} c={W(0.6)} /></g>
    {t > bFut - 0.2 && <QMark t={t} at={bFut - 0.2} x={(cur + x1) / 2 + 40} y={480} size={170} fs={false} />}
  </Svg>;
};

// ── lock / freeze / then / nine · LOCK: the shackle snaps shut at 0 around a "2026" ring ("locked" rings); on "evolution runs" the ring slides right,
// "Dec 2025" + a hex-ice lattice (frozen survivors) on "freeze"; 9 month arcs (Jan–Sep 2026) light behind the lock on "nine".
const ICE = (() => { const o: [number, number][] = []; for (let r = -5; r <= 5; r++) for (let q = -6; q <= 6; q++) { const x = (q + (r % 2 ? 0.5 : 0)) * 40, y = r * 34.6; if (Math.hypot(x, y) < 210) o.push([x, y]); } return o; })();
const hexD = (x: number, y: number, s: number) => Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 6 + (i * Math.PI) / 3; return `${i ? "L" : "M"}${(x + Math.cos(a) * s).toFixed(1)},${(y + Math.sin(a) * s).toFixed(1)}`; }).join(" ") + " Z";
const MON9 = ["J", "F", "M", "A", "M", "J", "J", "A", "S"];
export const Vault: React.FC<{ t: number; bYear: number; bLocked: number; bRuns: number; bDec: number; bFreeze: number; bNine: number }> = ({ t, bYear, bLocked, bRuns, bDec, bFreeze, bNine }) => {
  const sl = rp(t, bRuns, 0.8, EIO); const rx = lerp(960, 1360, sl); const open = 1 - rp(t, 0, 0.22, EIO); const fz = rp(t, bFreeze, 0.9, EIO); const nine = 9 * rp(t, bNine, 0.9, EIO);
  return <Svg>
    <TickRing x={rx} y={480} r={270} t={t} n={108} major={12} o={0.5} />
    <MonthRing x={rx} y={480} r={225} k={nine} n={9} c={POS} labels={MON9} o={rp(t, bNine - 0.2, 0.3)} />
    <g opacity={rp(t, bYear, 0.3)} transform={`translate(${rx},540) scale(${t >= bYear ? 0.9 + 0.1 * slam(t, bYear) : 1})`}><Big x={0} y={0} s="2026" size={130} /></g>
    <Padlock x={rx} y={360} s={0.75} open={open} c={open < 0.5 ? GOLD : "#fff"} />
    {t >= 0.2 && <Rings x={rx} y={480} t={t} at={0.2} c={GOLD} R={380} n={3} />}
    {t >= bLocked && <Rings x={rx} y={480} t={t} at={bLocked} c={GOLD} R={300} n={2} />}
    <g opacity={rp(t, bLocked, 0.3)}><Pill x={rx} y={840} s="locked" size={32} /></g>
    <g opacity={sl}>
      <g transform="translate(540,470)">{ICE.map(([x, y], i) => { const k = c01(fz * 2.2 - (Math.hypot(x, y) / 210)); return <path key={i} d={hexD(x, y, 19)} fill="none" stroke={k > 0 ? C.peach : W(0.25)} strokeOpacity={0.25 + 0.6 * k} strokeWidth={1.3} />; })}
        {ICE.filter((_, i) => i % 3 === 0).map(([x, y], i) => <circle key={`d${i}`} cx={x} cy={y} r={3} fill={fz > 0.3 ? C.peach : W(0.8)} />)}</g>
      <g opacity={rp(t, bDec, 0.3)}><Pill x={540} y={170} s="Dec 2025" size={36} /></g>
    </g>
    {t >= bFreeze && <Rings x={540} y={470} t={t} at={bFreeze} c={C.peach} R={320} n={2} />}
    <g opacity={rp(t, bNine, 0.3)}><Pill x={rx} y={140} s={SRC.locked} size={30} /></g>
  </Svg>;
};

// ── five / l1–l5 / lq · WHOOSH: five rings sweep in + "5"; then the Ladder intro lights round by round; on "last" round 5 glows GOLD + a small "?".
export const LadderIntro: React.FC<{ t: number; beats: number[]; bLast: number }> = ({ t, beats, bLast }) => {
  const w = rp(t, 0, 0.7, EZ); const fade = 1 - rp(t, beats[0] - 0.3, 0.4); const g = rp(t, bLast, 0.5);
  return <Ladder t={t} beats={beats}>
    <g opacity={fade}>{[0, 1, 2, 3, 4].map((i) => { const r = 70 + i * 66; const e = rp(t, i * 0.08, 0.5, EZ); return <circle key={i} cx={600} cy={500} r={r * lerp(2.4, 1, e)} fill="none" stroke={C.peach} strokeWidth={2.2} opacity={e * 0.8} />; })}
      <g transform={`translate(1350,560) scale(${0.9 + 0.1 * slam(t, 0.1)})`} opacity={w}><Big x={0} y={0} s="5" size={200} c={C.peach} /><Lb x={0} y={70} s="rounds" size={36} c={W(0.8)} /></g></g>
    {g > 0 && <g opacity={g}><circle cx={600} cy={500} r={334} fill="none" stroke={GOLD} strokeWidth={3} /><circle cx={600} cy={500} r={334} fill="none" stroke={GOLD} strokeOpacity={0.2} strokeWidth={16} />
      <Rings x={600} y={500} t={t} at={bLast} c={GOLD} R={420} n={2} />
      <QMark t={t} at={bLast} x={1740} y={710} size={110} fs={false} color={GOLD} /></g>}
  </Ladder>;
};
