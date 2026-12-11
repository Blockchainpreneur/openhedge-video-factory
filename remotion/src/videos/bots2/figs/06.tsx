// BOTS v2 · 06_costs — Upgrade 4: a fitness that pays its bills. v1 generation zero histogram (−$32,227 / yr after costs vs −$41 before; fees ring);
// v2 (schematic): the fitness formula as a ring + pills (profit after costs − drawdown − turnover × higher-cost stress; no numbers);
// the buy-hold band (hysteresis: strict entry line, looser exit line, sideways price wiggle, holding strip); Novy-Marx · Velikov 2016 card (< 50% monthly
// turnover) + a 1-D turnover strip (shape only); Neely · Weller intraday FX genetic program (gold edge → coral "no excess returns");
// "remarkably stable patterns" (rose-curve lattice), no profit (empty wallet ring) → "?".
import React from "react";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, Swarm, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C } from "../../bots/motifs";
import { Hist04 } from "../../bots/figs/04";
import { Ladder8, PaperCard, QMark } from "../story";
import { EXT } from "../data";
import { Rings, Rays, slam, shake, win, PopAt, PillAt, P, Orbit, ELITE_COL } from "./04";

const CX = 960;

// ── r · Ladder8 step 4; coral fee coins orbit ring 4 on "pays its bills"
export const Ladder06: React.FC<{ t: number; b: number[] }> = ({ t, b: [bFit, bPays, bBills] }) => {
  const r4 = 52 + 3 * 44; const e = rp(t, bPays, 0.6, EZ);
  return <Ladder8 t={t} step={4}>
    <Rings x={520} y={520} t={t} at={bFit} c={NEG} R={260} n={2} />
    {Array.from({ length: 14 }, (_, i) => { const [x, y] = P(520, 520, r4 + 26 * e, (i / 14) * Math.PI * 2 + t * 0.7); return <g key={i} opacity={e}><circle cx={x} cy={y} r={9} fill="none" stroke={i % 2 ? NEG : GOLD} strokeWidth={2} /><line x1={x - 4} x2={x + 4} y1={y} y2={y} stroke={i % 2 ? NEG : GOLD} strokeWidth={1.6} /></g>; })}
    {t >= bBills && <Rings x={520} y={520} t={t} at={bBills} c={GOLD} R={300} n={1} />}
  </Ladder8>;
};

// ── g0/m32/pre/m41/fees/fees2 · v1's generation-zero histogram (reused from v1, numbers from SRC) + "v1 · generation zero" / "after costs" pills
export const Gen06: React.FC<{ t: number; b: number[] }> = ({ t, b: [bHow, bAns, bLand, bBefore, bM41, bM41Land, bNothing, bFees, bFeesW] }) => <>
  <Hist04 t={t} bHow={bHow} bAns={bAns} bLand={bLand} bBefore={bBefore} bM41={bM41} bM41Land={bM41Land} bNothing={bNothing} bFees={bFees} bFeesW={bFeesW} />
  <Svg>
    <PillAt t={t} at={0} x={CX} y={80} s="v1 · generation zero" size={30} />
    <PillAt t={t} at={bBefore + 0.4} x={560} y={320} s="after costs" size={28} bg={NEG} />
    <Orbit t={t} x={1380} y={700} r={60} n={18} c={W(0.6)} o={0.4} sp={0.5} />
  </Svg>
</>;

// ── v2/pen/stress · v2's fitness (design, no numbers): a ring with 4 arcs lighting term by term; formula pills; the population re-ranked;
//    METAL on "higher costs": coral clamp squeezes the ring and its fee ticks thicken
const TERMS = [["profit after costs", POS], ["− drawdown", NEG], ["− turnover", NEG], ["× higher-cost stress", GOLD]] as const;
export const Fitness06: React.FC<{ t: number; b: number[] }> = ({ t, b: [bTwo, bRanks, bRisk, bProfit, bAfter, bCosts, bPen, bDraw, bTurn, bStress, bRe, bEvery, bHigher, bCosts2] }) => {
  const rx = CX, ry = 360, rr = 200; const at = [bProfit, bDraw, bTurn, bHigher]; const sq = rp(t, bHigher, 0.4, EZ) * (1 - 0.6 * rp(t, bHigher + 0.6, 0.8));
  const spin = rp(t, bRe, 1.2, EIO) * 360; const rank = rp(t, bRanks, 0.9, EIO);
  const xs = [330, 720, 1030, 1440];
  const R = rng(64); const dots = Array.from({ length: 30 }, () => [R(), R()] as const);
  return <Svg>
    <Orbit t={t} x={rx} y={ry} r={290} n={60} c={W(0.5)} o={0.3} />
    <g transform={`translate(${rx},${ry}) scale(${1 - 0.12 * sq},${1 + 0.05 * sq}) rotate(${spin})`}>
      <TickRing x={0} y={0} r={rr + 22} t={t} n={96} major={8} c={rp(t, bCosts2, 0.4) > 0 ? NEG : W(0.4)} spin={4} />
      {TERMS.map(([, col], k) => { const a0 = -Math.PI / 2 + k * Math.PI / 2 + 0.06, a1 = a0 + Math.PI / 2 - 0.12; const e = rp(t, at[k], 0.6, EZ);
        return <g key={k}>{dr(path(Array.from({ length: 41 }, (_, i) => P(0, 0, rr, lerp(a0, a1, i / 40)))), 1, W(0.2), 1.4)}{e > 0 && <Glow d={path(Array.from({ length: 41 }, (_, i) => P(0, 0, rr, lerp(a0, a1, i / 40))))} c={col} sw={3.2} e={e} />}</g>; })}
      {/* the population inside, re-ranked: dots move from a cloud onto a rank spiral */}
      {dots.map(([a, b], i) => { const [x0, y0] = P(0, 0, 40 + b * 120, a * Math.PI * 2 + t * 0.4); const [x1, y1] = P(0, 0, 20 + (i / 30) * 140, i * 0.42); const x = lerp(x0, x1, rank), y = lerp(y0, y1, rank);
        return <circle key={i} cx={x} cy={y} r={4.5} fill={ELITE_COL[i % 6]} opacity={0.85} />; })}
    </g>
    {sq > 0 && [-1, 1].map((sd) => <path key={sd} d={`M${rx + sd * (rr + 70 - 40 * sq)},${ry - 120} V${ry + 120} M${rx + sd * (rr + 70 - 40 * sq)},${ry} H${rx + sd * (rr + 140)}`} stroke={NEG} strokeWidth={3} strokeLinecap="round" fill="none" opacity={c01(sq * 2)} />)}
    {t >= bHigher && <Rings x={rx} y={ry} t={t} at={bHigher} c={NEG} R={320} n={2} />}
    <PillAt t={t} at={bTwo} x={CX} y={80} s="v2 · fitness" size={30} bg={TEAL} />
    <PillAt t={t} at={bRanks} out={bRisk} x={CX} y={620} s="ranks bots" size={30} />
    <PillAt t={t} at={bRisk} x={xs[0]} y={620} s="risk-adjusted" size={28} />
    {TERMS.map(([s, col], k) => <PillAt key={k} t={t} at={at[k] - 0.15} x={xs[k]} y={700} s={s} size={30} bg={col} />)}
    <PillAt t={t} at={bPen} x={(xs[1] + xs[2]) / 2} y={790} s="penalized" size={28} bg={NEG} o={0.85} />
    <PillAt t={t} at={bRe} x={xs[3]} y={790} s="re-run everything" size={28} />
    {t >= bAfter && t < bPen && <Rings x={xs[0]} y={700} t={t} at={bAfter} c={POS} R={160} n={1} />}
    {t >= bStress && t < bHigher && <Rings x={rx} y={ry} t={t} at={bStress} c={GOLD} R={260} n={1} />}
    {t >= bCosts && t < bPen && <Rings x={rx} y={ry} t={t} at={bCosts} c={POS} R={260} n={1} />}
    {t >= bEvery && t < bHigher && <Rings x={rx} y={ry} t={t} at={bEvery} c={W(0.8)} R={240} n={1} />}
  </Svg>;
};

// sideways price wiggle (pure shape) and the hysteresis state along it
const WIG = (u: number) => 150 * Math.sin(u * Math.PI * 2 * 2.2) + 70 * Math.sin(u * Math.PI * 2 * 5.3 + 1) + 28 * Math.sin(u * Math.PI * 2 * 11 + 2);
// ── band · buy-hold band: enter line (strict) and exit line (looser, slides away on "looser"); the price draws across; the holding strip fills where held
export const Band06: React.FC<{ t: number; b: number[] }> = ({ t, b: [bBH, bBand, bEnter, bStrict, bSig, bExit, bLoose, bOne] }) => {
  const x0 = 200, x1 = 1720, my = 450, N = 240; const enterY = my - 110; const exitY = my - lerp(30, -70, rp(t, bLoose, 0.8, EZ));
  const pe = rp(t, 0.2, bOne + 0.6, (x) => x); const k = Math.round(N * pe);
  const pts = Array.from({ length: N + 1 }, (_, i) => [lerp(x0, x1, i / N), my - WIG(i / N)] as const);
  const hold: boolean[] = []; let h = false; const flips: [number, boolean][] = [];
  pts.forEach(([, y], i) => { const nh = h ? y < exitY : y < enterY; if (nh !== h) flips.push([i, nh]); h = nh; hold.push(h); });
  const ls = rp(t, 0.05, Math.max(0.5, bBH), EIO);
  const segs: [number, number][] = []; let s0 = -1; for (let i = 0; i <= k; i++) { if (hold[i] && s0 < 0) s0 = i; if ((!hold[i] || i === k) && s0 >= 0) { segs.push([s0, i]); s0 = -1; } }
  return <Svg>
    {/* band */}
    <rect x={x0} y={enterY} width={(x1 - x0) * ls} height={Math.max(0, exitY - enterY)} fill={TEAL} fillOpacity={0.07} />
    <Glow d={`M${x0},${enterY} H${lerp(x0, x1, ls)}`} c={POS} sw={2.4} o={lerp(0.5, 1, rp(t, bEnter, 0.3))} />
    <Glow d={`M${x0},${exitY} H${lerp(x0, x1, ls)}`} c={TEAL} sw={2.4} o={lerp(0.5, 1, rp(t, bExit, 0.3))} />
    <PillAt t={t} at={bEnter} x={x1 - 110} y={enterY - 40} s="enter · strict" size={30} bg={POS} />
    <PillAt t={t} at={bExit} x={x1 - 110} y={exitY + 44} s="exit · looser" size={30} bg={TEAL} />
    {t >= bLoose && <path d={`M${x0 + 60},${enterY + 8} V${exitY - 8} M${x0 + 50},${enterY + 18} L${x0 + 60},${enterY + 8} L${x0 + 70},${enterY + 18} M${x0 + 50},${exitY - 18} L${x0 + 60},${exitY - 8} L${x0 + 70},${exitY - 18}`} stroke={TEAL} strokeWidth={2} fill="none" opacity={rp(t, bLoose, 0.4)} />}
    {/* price */}
    <path d={path(pts.slice(0, Math.max(2, k + 1)))} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={8} />
    <path d={path(pts.slice(0, Math.max(2, k + 1)))} fill="none" stroke="#fff" strokeWidth={2.2} />
    {k > 0 && <circle cx={pts[k][0]} cy={pts[k][1]} r={7} fill="#fff" />}
    {flips.filter(([i]) => i <= k).map(([i, on]) => <g key={i}><circle cx={pts[i][0]} cy={pts[i][1]} r={9} fill="none" stroke={on ? POS : TEAL} strokeWidth={2.4} /><Rings x={pts[i][0]} y={pts[i][1]} t={t} at={0.2 + (bOne + 0.6) * (i / N)} c={on ? POS : TEAL} R={70} n={1} /></g>)}
    {/* holding strip */}
    <line x1={x0} x2={x1} y1={770} y2={770} stroke={W(0.3)} strokeDasharray="2 6" />
    {segs.map(([a, bb], i) => <g key={i}><rect x={pts[a][0]} y={756} width={pts[bb][0] - pts[a][0]} height={28} rx={6} fill={POS} fillOpacity={0.25} stroke={POS} strokeWidth={1.6} /></g>)}
    <g opacity={rp(t, bStrict, 0.4)}><Lb x={x0} y={830} s="holding" size={28} c={POS} a="start" /></g>
    <PillAt t={t} at={0} x={CX} y={80} s="buy-hold band" size={32} bg={TEAL} />
    {t >= bBand && <Rings x={CX} y={(enterY + exitY) / 2} t={t} at={bBand} c={TEAL} R={300} n={2} />}
    {t >= bSig && <Rings x={x1 - 110} y={enterY - 40} t={t} at={bSig} c={POS} R={140} n={1} />}
  </Svg>;
};

// ── nmv/turn/few · Novy-Marx · Velikov 2016 card ("most effective" pill; "< 50%" monthly turnover lands on "fifty"); a 1-D turnover strip (shape only):
//    strategies as dots, a 50% line tied to the card; PILL_UP "kept" lights the dots under it; "few above it did": most dots above it fade coral
export const NMV06: React.FC<{ t: number; b: number[] }> = ({ t, b: [bVel, bSingle, bMost, bEff, bSimple, bCost, bTurnC, bUS, bAnom, bMostS, bUnder, bFifty, bMonthly, bTurn, bKept, bSig, bAfter, bFew, bAbove, bDid] }) => {
  const ax0 = 1000, ax1 = 1760, ay = 560, xl = (ax0 + ax1) / 2; const R = rng(50);
  const dots = Array.from({ length: 46 }, (_, i) => { const u = i < 34 ? R() * 0.48 : 0.52 + R() * 0.46; return { x: lerp(ax0 + 20, ax1 - 20, u), y: ay - 50 - R() * 170, u, keep: u > 0.5 && i % 6 === 0 }; });
  const show = rp(t, bMostS, 0.8); const kept = rp(t, bKept, 0.5); const few = rp(t, bAbove, 0.6);
  const ctx = EXT.nmv.ctx.split(" · ")[0];
  return <Svg>
    <PaperCard x={430} y={330} t={t} e={rp(t, 0, 0.9)} who={EXT.nmv.who} year={EXT.nmv.year} value={t >= bFifty ? `< ${EXT.nmv.turnPct}%` : undefined} caption={t >= bFifty ? "monthly turnover" : "simple cost fix"} ctx={t >= bUS ? ctx : undefined} col={GOLD} w={600} />
    {t >= bFifty && <><Rings x={330} y={300} t={t} at={bFifty} c={GOLD} R={220} n={2} /></>}
    <PillAt t={t} at={bMost} x={600} y={150} s="most effective" size={30} bg={GOLD} />
    {t >= bEff && t < bTurnC && <Rings x={600} y={150} t={t} at={bEff} c={GOLD} R={160} n={1} />}
    {/* band mini glyph under the card */}
    <g opacity={lerp(1, 0.5, rp(t, bTurnC, 0.5)) * rp(t, 0.3, 0.6)}>
      <line x1={180} x2={680} y1={620} y2={620} stroke={POS} strokeWidth={2} /><line x1={180} x2={680} y1={690} y2={690} stroke={TEAL} strokeWidth={2} />
      <path d={path(Array.from({ length: 81 }, (_, i) => [lerp(180, 680, i / 80), 655 - 0.32 * WIG(i / 80 + t * 0.05)] as const))} fill="none" stroke="#fff" strokeWidth={1.8} />
      <Lb x={430} y={750} s="buy-hold band" size={28} c={TEAL} />
    </g>
    {/* turnover strip */}
    <g opacity={rp(t, bTurnC - 0.2, 0.6)}>
      <Glow d={`M${ax0},${ay} H${ax1}`} c={W(0.6)} sw={1.6} />
      <Lb x={ax0} y={ay + 44} s="0" size={28} c={W(0.6)} />
      <Lb x={(ax0 + ax1) / 2} y={ay + 100} s="monthly turnover →" size={30} c={W(0.75)} />
    </g>
    {t >= bUnder - 0.2 && <g opacity={rp(t, bUnder - 0.2, 0.4)}>
      <line x1={xl} x2={xl} y1={ay + 14} y2={ay - 300} stroke={GOLD} strokeWidth={2.4} strokeDasharray="8 7" />
      <PopAt t={t} at={bFifty} x={xl} y={ay + 50}><Big x={0} y={0} s={`${EXT.nmv.turnPct}%`} size={56} c={GOLD} /></PopAt>
      {/* connector to the card */}
      <path d={`M${xl},${ay - 300} Q${xl - 200},${180} 730,${300}`} fill="none" stroke={GOLD} strokeWidth={1.6} strokeDasharray="3 7" opacity={rp(t, bFifty, 0.6)} />
    </g>}
    {dots.map((d, i) => { const e = c01((show * 1.3 - i / 46) * 3); if (e <= 0) return null; const under = d.u < 0.5;
      const col = under ? (kept > 0 ? POS : W(0.85)) : few > 0 ? (d.keep ? POS : NEG) : W(0.85); const o = under ? 1 : 1 - few * (d.keep ? 0 : 0.7);
      return <g key={i} opacity={e * o}><circle cx={d.x + 3 * Math.sin(t * 2 + i)} cy={d.y} r={7} fill={col} fillOpacity={0.3} stroke={col} strokeWidth={2} /></g>; })}
    {t >= bKept && <Rings x={(ax0 + xl) / 2} y={ay - 160} t={t} at={bKept} c={POS} R={240} n={2} />}
    <PillAt t={t} at={bSig} x={(ax0 + xl) / 2} y={190} s="kept returns" size={30} bg={POS} />
    <PillAt t={t} at={bAfter} x={(ax0 + xl) / 2} y={250} s="after costs" size={28} />
    <PillAt t={t} at={bFew} x={(xl + ax1) / 2} y={190} s="few above" size={30} bg={NEG} />
    <PillAt t={t} at={bAnom} x={1380} y={80} s="US stock anomalies" size={30} />
  </Svg>;
};

// ── twist/nw/real/noex/but · RISER ends on "twist" (rays); my v1 swarm → "closest" arc → Neely · Weller card (gold edge: intraday FX · genetic program);
//    helix + 24-h clock glyphs; ctx "realistic costs + trading hours"; CRASH: coral "no excess returns", the card edge turns coral; "but" → dims
export const NW06: React.FC<{ t: number; b: number[] }> = ({ t, b: [bStudy, bClose, bMy, bBots, bNw, bEvo, bIntra, bCur, bRules, bReal, bRealistic, bCosts, bHours, bNoex, bEvid, bExcess, bRet, bBut, bFound, bQuote] }) => {
  const ce = rp(t, bNw, 0.9); const bad = t >= bNoex; const sk = shake(t, bNoex, 20); const dim = lerp(1, 0.55, rp(t, bBut, 0.5));
  const hx0 = 820, hx1 = 1460, hy = 640;
  const helix = (ph: number) => path(Array.from({ length: 81 }, (_, i) => [lerp(hx0, hx1, i / 80), hy + 34 * Math.sin(i / 80 * Math.PI * 6 + ph + t * 1.5)] as const));
  const he = rp(t, bEvo, 0.8, EIO);
  return <Svg>
    {t < 0.7 && <Rays x={380} y={430} t={t} at={0} c={GOLD} n={20} r0={60} r1={240} />}
    <g opacity={dim}>
      <Swarm x={380} y={430} r={170} n={420} t={t} e={rp(t, 0, 0.6)} />
      <PillAt t={t} at={bMy} x={380} y={660} s="my bots · v1" size={30} />
      <path d="M560,400 Q680,250 820,300" fill="none" stroke={GOLD} strokeWidth={2.4} strokeDasharray="8 8" opacity={rp(t, bClose, 0.6, EIO)} />
      <PillAt t={t} at={bClose} out={bNw} x={690} y={230} s="closest study" size={30} bg={GOLD} />
      <g transform={`translate(${sk},0)`}>
        <PaperCard x={1160} y={320} t={t} e={ce} who={EXT.nwi.who} caption={EXT.nwi.what} ctx={t >= bReal ? EXT.nwi.ctx : undefined} col={bad ? NEG : GOLD} w={680} />
        {/* glyphs under the card */}
        {he > 0 && <g><Glow d={helix(0)} c={TEAL} sw={2} e={he} /><Glow d={helix(Math.PI)} c={LILAC} sw={2} e={he} />
          {Array.from({ length: 16 }, (_, i) => { const x = lerp(hx0, hx1, (i + 0.5) / 16); const a = (i + 0.5) / 16 * Math.PI * 6 + t * 1.5; return <line key={i} x1={x} x2={x} y1={hy + 34 * Math.sin(a)} y2={hy - 34 * Math.sin(a)} stroke={rp(t, bCosts, 0.4) > 0 && i % 3 === 0 ? NEG : W(0.35)} strokeWidth={1.4} opacity={he} />; })}</g>}
        <PillAt t={t} at={bEvo} x={(hx0 + hx1) / 2} y={hy + 80} s="evolved rules" size={28} bg={TEAL} />
        {t >= bIntra - 0.2 && <g transform={`translate(1640,${hy})`} opacity={rp(t, bIntra - 0.2, 0.4)}>
          <TickRing x={0} y={0} r={80} t={0} n={24} major={6} c={W(0.6)} spin={0} />
          {(() => { const hrs = rp(t, bHours, 0.6, EZ); const a0 = -Math.PI / 2 + 0.2, a1 = a0 + Math.PI * 1.1 * hrs; return hrs > 0 && <Glow d={path(Array.from({ length: 31 }, (_, i) => P(0, 0, 64, lerp(a0, a1, i / 30))))} c={GOLD} sw={4} />; })()}
          <line x1={0} y1={0} x2={Math.cos(t * 2) * 56} y2={Math.sin(t * 2) * 56} stroke="#fff" strokeWidth={2.4} strokeLinecap="round" />
          <Lb x={0} y={130} s="24 h" size={28} c={W(0.75)} />
        </g>}
        <PillAt t={t} at={bCur} out={bReal} x={1640} y={hy - 130} s="FX" size={30} bg={TEAL} />
      </g>
    </g>
    {bad && <g transform={`translate(${sk},0)`}>
      <PopAt t={t} at={bNoex} x={1160} y={815}><Pill x={0} y={0} s="no excess returns" size={44} bg={NEG} /></PopAt>
      <Rings x={1160} y={320} t={t} at={bNoex} c={NEG} R={460} n={3} />
      <Rays x={1160} y={815} t={t} at={bNoex} c={NEG} n={20} r0={80} r1={260} />
    </g>}
    {t >= bRealistic && t < bNoex && <Rings x={1160} y={460} t={t} at={bRealistic} c={GOLD} R={200} n={1} />}
    {t >= bFound && <g opacity={rp(t, bFound, 0.4)}><text x={1160} y={150} textAnchor="middle" fill={C.peach} fontSize={110} fontFamily="Georgia, serif" opacity={0.8}>“ ”</text></g>}
  </Svg>;
};

/** stable rose-curve lattice (the "pattern"): k-petal rhodonea rings, slowly turning, perfectly regular */
const Rose: React.FC<{ t: number; x: number; y: number; r: number; e: number; c?: string; o?: number }> = ({ t, x, y, r, e, c = POS, o = 1 }) => <g transform={`translate(${x},${y}) rotate(${t * 6})`} opacity={o}>
  {[0, 1, 2].map((q) => { const rr = r * (1 - q * 0.28); const d = path(Array.from({ length: 361 }, (_, i) => { const a = (i / 360) * Math.PI * 2; const rho = rr * Math.cos(6 * a + q * 0.5); return [Math.cos(a) * rho, Math.sin(a) * rho] as const; }));
    return <g key={q}><Glow d={d} c={q === 1 ? TEAL : c} sw={1.6} e={c01(e * 1.5 - q * 0.2)} o={0.9 - q * 0.2} /></g>; })}
  {Array.from({ length: 12 }, (_, i) => { const [px, py] = P(0, 0, r * 1.08, (i / 12) * Math.PI * 2); return <circle key={i} cx={px} cy={py} r={4} fill={c} opacity={e * (0.5 + 0.5 * Math.sin(t * 3 + i))} />; })}
</g>;
// ── stable/hook/hook2 · DING: quote “remarkably stable patterns” (Neely · Weller) + the rose lattice; "no profit": an empty wallet ring;
//    RISER ends on hook2 → the pattern slides toward a "?" on "take a pattern"
export const Stable06: React.FC<{ t: number; b: number[] }> = ({ t, b: [bStable, bPat, bHook, bPat2, bNo, bProfit, bHook2, bTake, bPattern, bPaid] }) => {
  const mv = rp(t, bTake, 1.0, EIO); const px = lerp(640, 900, mv); const wq = rp(t, bHook2, 0.5);
  return <Svg>
    <Rose t={t} x={px} y={470} r={250} e={rp(t, 0, 1.2, EIO)} />
    <TickRing x={px} y={470} r={300} t={t} n={72} major={6} c={W(0.3)} spin={3} />
    {t >= bStable && <Rings x={640} y={470} t={t} at={bStable} c={POS} R={340} n={2} />}
    <g opacity={rp(t, 0, 0.4) * (1 - rp(t, bHook2, 0.4))}>
      <rect x={560} y={46} width={800} height={110} rx={18} fill="rgba(4,9,13,0.55)" stroke={W(0.55)} strokeWidth={1.4} />
      <Lb x={960} y={104} s="“remarkably stable patterns”" size={42} c="#fff" />
      <Lb x={960} y={142} s={EXT.nwi.who} size={26} c={W(0.6)} />
    </g>
    <PillAt t={t} at={bPat} x={px} y={830} s="pattern" size={30} bg={POS} />
    {/* empty wallet ring */}
    <g opacity={rp(t, bHook - 0.2, 0.5) * (1 - wq)}>
      <circle cx={1400} cy={470} r={170} fill="none" stroke={W(0.6)} strokeWidth={2} strokeDasharray="10 10" />
      <rect x={1320} y={420} width={160} height={110} rx={14} fill="none" stroke={W(0.75)} strokeWidth={2} />
      <path d="M1320,450 H1480" stroke={W(0.5)} strokeWidth={1.6} />
      <circle cx={1450} cy={490} r={8} fill="none" stroke={W(0.75)} strokeWidth={2} />
    </g>
    <PillAt t={t} at={bProfit - 0.1} out={bHook2} x={1400} y={700} s="no profit" size={36} bg={NEG} />
    {t >= bProfit && t < bHook2 && <Rings x={1400} y={470} t={t} at={bProfit} c={NEG} R={240} n={2} />}
    {/* the pattern travels toward the "?" */}
    {t >= bTake - 0.2 && <path d={`M${px + 280},470 H${lerp(px + 280, 1240, rp(t, bTake - 0.2, 0.6))}`} stroke={W(0.7)} strokeWidth={2} strokeDasharray="8 8" />}
    {t >= bHook2 && <QMark t={t} x={1450} y={440} size={320} at={bHook2} fs={false} />}
    <PillAt t={t} at={bPaid} x={1450} y={790} s="get paid?" size={32} bg={GOLD} />
  </Svg>;
};
