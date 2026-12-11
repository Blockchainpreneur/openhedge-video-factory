// EXITS v1 · 02_cross — the GOOGL death cross (8 Apr 2025) and +119 % in the next 12 months; 17,768 stocks 2018–2026;
// the random date beats it (−0.77 %/trade); the last video (48,000,000 trades, all held 10 days); the viewer's "opposite";
// an exit rule is a stay-in rule; the 5-question roadmap.
// Price paths and dot fields are ILLUSTRATIVE shapes: only SRC / narration numbers are printed.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { LILAC, TEAL } from "../../gpt2/hooks";
import { Rings, Rays } from "../../orb2/figs/01";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, Die, CrossRing, W, rp, lerp, c01, rng, EIO, GOLD } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { fmtN, slam, shake, Strike, Spokes } from "./01";

// ── ILLUSTRATIVE GOOGL-like series: rise, sell-off, 50-day crosses below 200-day at index CI, then the next 252 days end at exactly +119 %.
const G = (() => {
  const R = rng(4025); const pre: number[] = []; let w = 0;
  for (let i = 0; i < 560; i++) { w = w * 0.94 + (R() - 0.5) * 3.2; const base = i < 400 ? 100 + 52 * (i / 400) : i < 505 ? 152 - 50 * Math.pow((i - 400) / 105, 1.3) : 102 + (i - 505) * 0.05; pre.push(base + w); }
  const sma = (a: number[], i: number, n: number) => { let s = 0; for (let k = i - n + 1; k <= i; k++) s += a[k]; return s / n; };
  let ci = 520; for (let i = 300; i < 560; i++) { if (sma(pre, i, 50) < sma(pre, i, 200) && sma(pre, i - 1, 50) >= sma(pre, i - 1, 200)) { ci = i; break; } }
  const p = pre.slice(0, ci + 1); const pc = p[ci]; const R2 = rng(77); let w2 = 0;
  for (let j = 1; j <= 252; j++) { const u = j / 252; w2 = w2 * 0.93 + (R2() - 0.5) * 0.05; const g = Math.pow(u, 1.25) - 0.16 * Math.sin(Math.PI * Math.min(1, u * 2.2)) * (1 - u); p.push(pc * (1 + (SRC.deathCross.next12m / 100) * g + w2 * Math.sin(Math.PI * u))); }
  const s50 = p.map((_, i) => (i >= 49 ? sma(p, i, 50) : NaN)), s200 = p.map((_, i) => (i >= 199 ? sma(p, i, 200) : NaN));
  const i0 = ci - 230; const idx = Array.from({ length: p.length - i0 }, (_, k) => i0 + k);
  const vals = idx.flatMap((i) => [p[i], s50[i], s200[i]]).map(Math.log); const lo = Math.min(...vals), hi = Math.max(...vals);
  const valsP = idx.filter((i) => i <= ci).flatMap((i) => [p[i], s50[i], s200[i]]).map(Math.log); const loP = Math.min(...valsP), hiP = Math.max(...valsP);
  const X = (i: number) => lerp(200, 1700, (i - i0) / (p.length - 1 - i0));
  /** z = 1 → zoomed on the pre-cross window; z = 0 → whole year after (log scale). */
  const Y = (v: number, z = 0) => { const a = lerp(lo, loP - 0.02, z), b = lerp(hi, hiP + 0.02, z); return lerp(760, 250, (Math.log(v) - a) / (b - a)); };
  const pts = (a: number[], from: number, to: number, z = 0) => idx.filter((i) => i >= from && i <= to).map((i) => [X(i), Y(a[i], z)] as const);
  return { p, s50, s200, ci, i0, end: p.length - 1, X, Y, pts };
})();
const CX = G.X(G.ci);

/** The GOOGL chart. Beats (local s; 99 = never): draw = pre-cross lines draw on; l50/l200 = labels; hit = cross flash; name = "death cross" pill;
 *  sell = coral SELL; after = post-cross mint path draws (+ rings); twelve = 12-month bracket; c0/land = +119 % counter; ouch = sellers leave; fatal = ✕. */
type GB = { draw: number; dd: number; l50: number; l200: number; hit: number; name: number; sell: number; after: number; twelve: number; c0: number; land: number; ouch: number; fatal: number };
export const GChart: React.FC<{ t: number; b: GB }> = ({ t, b }) => {
  const e = rp(t, b.draw, b.dd, (x) => x); const post = rp(t, b.after, 2.8, EIO); const pc = count(t, b.c0, b.land - b.c0, SRC.deathCross.next12m);
  const z = 1 - rp(t, b.after, 0.9, EIO); const CY = G.Y(G.s50[G.ci], z);
  const preP = G.pts(G.p, G.i0, G.ci, z), s50 = G.pts(G.s50, G.i0, G.end, z), s200 = G.pts(G.s200, G.i0, G.end, z), postP = G.pts(G.p, G.ci, G.end, z);
  const cut = (a: readonly (readonly [number, number])[], x: number) => a.filter((q) => q[0] <= x);
  const xNow = t < b.after ? CX : lerp(CX, 1700, post); const ex = G.X(G.end), ey = G.Y(G.p[G.end], z); const sp = G.Y(G.p[G.ci], z);
  const twelve = rp(t, b.twelve, 0.6, EIO); const ouch = rp(t, b.ouch, 2.2); const R = rng(9);
  return <Svg>
    {[0, 1, 2, 3].map((k) => <line key={k} x1={200} x2={1700} y1={250 + k * 170} y2={250 + k * 170} stroke={W(0.07)} strokeDasharray="2 8" />)}
    <Lb x={200} y={180} s={SRC.deathCross.ticker} size={34} c="#fff" a="start" w={500} />
    <g opacity={rp(t, 0, 0.35)}><Pill x={CX} y={160} s={SRC.deathCross.date} size={32} /></g>
    <Rings x={CX} y={160} t={t} at={0.02} c={C.peach} R={200} n={2} />
    <line x1={CX} x2={CX} y1={190} y2={790} stroke={W(0.25)} strokeDasharray="3 7" opacity={rp(t, b.hit, 0.4)} />
    <Glow d={path(cut(s200, xNow))} c={LILAC} sw={2} e={e} />
    <Glow d={path(cut(s50, xNow))} c={GOLD} sw={t > b.l50 && t < b.hit + 1 ? 3 : 2} e={e} />
    <Glow d={path(preP)} c="#fff" sw={2} e={e} o={0.85} />
    {post > 0 && <Glow d={path(postP)} c={POS} sw={2.6} e={post} />}
    <g opacity={rp(t, b.l50, 0.35)}><Lb x={G.X(G.ci - 120)} y={Math.min(G.Y(G.s50[G.ci - 120], z), G.Y(G.p[G.ci - 120], z)) - 30} s="50-day" size={30} c={GOLD} /></g>
    <g opacity={rp(t, b.l200, 0.35)}><Lb x={G.X(G.ci - 120)} y={Math.max(G.Y(G.s200[G.ci - 120], z), G.Y(G.p[G.ci - 120], z)) + 50} s="200-day" size={30} c={LILAC} /></g>
    {t > b.hit && <g><Rings x={CX} y={CY} t={t} at={b.hit} c={NEG} R={160} n={3} /><circle cx={CX} cy={CY} r={18} fill="none" stroke={NEG} strokeWidth={3} opacity={rp(t, b.hit, 0.3)} /></g>}
    <g opacity={rp(t, b.name, 0.35) * (1 - rp(t, b.sell, 0.2))}><Pill x={CX} y={850} s="death cross" /></g>
    {t > b.sell && <g opacity={rp(t, b.sell, 0.3)}>
      <path d={`M${CX - 14},${sp + 30} L${CX + 14},${sp + 30} L${CX},${sp + 52} Z`} fill={NEG} />
      <circle cx={CX} cy={sp} r={12} fill={NEG} /><Big x={CX - 40} y={sp + 110} s="SELL" size={76} c={NEG} a="end" />
    </g>}
    {t > b.sell && <Rings x={CX} y={sp} t={t} at={b.sell} c={NEG} R={180} n={2} />}
    {t > b.after && <Rings x={CX} y={sp} t={t} at={b.after} c={POS} R={260} n={3} />}
    {twelve > 0 && <g opacity={twelve}>
      <line x1={CX} x2={lerp(CX, 1700, twelve)} y1={800} y2={800} stroke={W(0.7)} strokeWidth={1.6} /><line x1={CX} x2={CX} y1={788} y2={812} stroke={W(0.7)} strokeWidth={1.6} /><line x1={1700} x2={1700} y1={788} y2={812} stroke={W(0.7)} strokeWidth={1.6} opacity={twelve > 0.95 ? 1 : 0} />
      <Lb x={(CX + 1700) / 2} y={850} s="12 months" size={32} c="#fff" />
    </g>}
    {t > b.c0 && <g><circle cx={ex} cy={ey} r={9} fill={POS} opacity={post > 0.98 ? 1 : 0} /><Big x={1700} y={ey - 34} s={`+${Math.round(pc)}%`} size={120} c={POS} a="end" /></g>}
    {ouch > 0 && Array.from({ length: 26 }, (_, k) => { const a = Math.PI * (0.8 + R() * 0.45); const d = 30 + ouch * (120 + R() * 160); return <circle key={k} cx={CX + Math.cos(a) * d} cy={sp + Math.abs(Math.sin(a)) * d * 0.7} r={5} fill={NEG} opacity={(1 - ouch * 0.75) * 0.9} />; })}
    {t > b.fatal && <g><Strike x0={CX - 40} y0={sp - 40} x1={CX + 40} y1={sp + 40} e={rp(t, b.fatal, 0.2) * 1.0} /><Strike x0={CX + 40} y0={sp - 40} x1={CX - 40} y1={sp + 40} e={rp(t, b.fatal + 0.12, 0.2)} /></g>}
  </Svg>;
};
export const GCHART_DONE: GB = { draw: -9, dd: 1, l50: -9, l200: -9, hit: -9, name: -9, sell: 99, after: 99, twelve: 99, c0: 99, land: 99.5, ouch: 99, fatal: 99 };

// ── head · "Every finance site runs the same headline": a lattice of identical article glyphs, each with the same tiny death cross.
export const Headlines: React.FC<{ t: number; bSame: number }> = ({ t, bSame }) => {
  const same = rp(t, bSame, 0.4); const pulse = same * (0.5 + 0.5 * Math.sin((t - bSame) * 6));
  return <Svg>{Array.from({ length: 24 }, (_, k) => { const col = k % 6, row = Math.floor(k / 6); const x = 230 + col * 245, y = 205 + row * 165; const d = Math.hypot(col - 2.5, row - 1.5); const e = rp(t, 0.05 + d * 0.22, 0.4);
    return <g key={k} opacity={e} transform={`translate(${x},${y + (1 - e) * 20})`}>
      <rect width={210} height={135} rx={12} fill="rgba(4,9,13,0.5)" stroke={same > 0 ? NEG : W(0.45)} strokeWidth={1.6 + pulse * 1.2} />
      <line x1={18} x2={150} y1={26} y2={26} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.85} />
      {[52, 70, 88].map((yy) => <line key={yy} x1={18} x2={96} y1={yy} y2={yy} stroke={W(0.35)} strokeWidth={2} />)}
      <path d="M112,60 Q140,48 160,80 T196,112" fill="none" stroke={GOLD} strokeWidth={2} /><path d="M112,92 Q150,72 196,86" fill="none" stroke={LILAC} strokeWidth={2} />
      <circle cx={158} cy={80} r={6} fill="none" stroke={NEG} strokeWidth={2} />
    </g>; })}</Svg>;
};

// ── anec → all → yrs · one chart (a ring) collapses into one dot of a 17,768-stock lattice; death crosses mark; the years axis 2018–2026.
const LC = 64, LR = 22; const LAT = Array.from({ length: LC * LR }, (_, k) => { const c = k % LC, r = Math.floor(k / LC); return [230 + c * 23.6 + (r % 2) * 11.8, 250 + r * 19] as const; });
const LATR = (() => { const R = rng(17768); return LAT.map(() => R()); })(); const HOME = LC * 11 + 31;
const LMAX = Math.max(...LAT.map(([x, y]) => Math.hypot(x - LAT[HOME][0], y - LAT[HOME][1])));
export const Lattice17768: React.FC<{ t: number; bAll: number; bCross: number; c0: number; land: number; bStocks: number; y0: number; y1: number }> = ({ t, bAll, bCross, c0, land, bStocks, y0, y1 }) => {
  const sh = rp(t, bAll, 0.7, EIO); const n = count(t, c0, land - c0, SRC.stocks); const [hx, hy] = LAT[HOME];
  const fill = rp(t, bAll + 0.2, land - bAll - 0.2, (x) => x); const crossE = rp(t, bCross, 0.6); const years = SRC.years[1] - SRC.years[0] + 1;
  const mini = G.pts(G.p, G.i0, G.end).map(([x, y]) => [(x - 950) * 0.22, (y - 505) * 0.22] as const);
  const rr = lerp(210, 7, sh), mx = lerp(960, hx, sh), my = lerp(480, hy, sh);
  return <Svg>
    {LAT.map(([x, y], k) => { const d = Math.hypot(x - hx, y - hy) / LMAX; if (d > fill * 1.05 || k === HOME) return null; const cr = LATR[k] < 0.12 && crossE > 0;
      return cr ? <g key={k} opacity={crossE}><line x1={x - 5} y1={y - 5} x2={x + 5} y2={y + 5} stroke={NEG} strokeWidth={2} /><line x1={x + 5} y1={y - 5} x2={x - 5} y2={y + 5} stroke={NEG} strokeWidth={2} /></g>
        : <circle key={k} cx={x} cy={y} r={3} fill="#fff" opacity={0.25 + LATR[k] * 0.45} />; })}
    <g transform={`translate(${mx},${my})`}>
      <circle r={rr} fill="rgba(4,9,13,0.6)" stroke={GOLD} strokeWidth={2.4} />
      {sh < 0.9 && <g opacity={1 - sh} transform={`scale(${rr / 210})`}><TickRing x={0} y={0} r={232} t={t} n={60} major={5} o={0.5} /><Glow d={path(mini)} c={POS} sw={2} /></g>}
    </g>
    {sh < 0.2 && <g opacity={rp(t, 0.3, 0.3) * (1 - sh * 5)}><Big x={960} y={830} s="1" size={110} c={GOLD} /></g>}
    {t > c0 - 0.05 && <g opacity={rp(t, c0 - 0.05, 0.3)}><Big x={960} y={190} s={fmtN(n)} size={116} /><g opacity={rp(t, bStocks, 0.3)}><Pill x={1340} y={160} s="US stocks" size={28} /></g></g>}
    {t > y0 && <g opacity={rp(t, y0, 0.3)}>
      <line x1={230} x2={1720} y1={720} y2={720} stroke={W(0.5)} strokeWidth={1.4} />
      {Array.from({ length: years }, (_, k) => { const x = lerp(240, 1710, k / (years - 1)); const on = rp(t, lerp(y0, y1, k / (years - 1)), 0.3);
        return <g key={k} opacity={on}><line x1={x} x2={x} y1={712} y2={732} stroke="#fff" strokeWidth={1.6} /><Lb x={x} y={775} s={`${SRC.years[0] + k}`} size={k === 0 || k === years - 1 ? 32 : 26} c={k === 0 || k === years - 1 ? "#fff" : W(0.6)} /></g>; })}
    </g>}
  </Svg>;
};

// ── rand → num · the cross vs the random date; the die slams, wins; CRASH on num: −0.77 % lands (holds), "per trade".
export const DieWins: React.FC<{ t: number; bDie: number; bBetter: number; bNum: number; land: number; bPer: number }> = ({ t, bDie, bBetter, bNum, land, bPer }) => {
  const sl = slam(t, bDie); const win = rp(t, bBetter, 0.4); const dx = shake(t, bNum, 16); const v = count(t, bNum + 0.1, land - bNum - 0.1, Math.abs(SRC.deathCross.vsRandom));
  return <Svg>
    <g transform={`translate(${dx},0)`}><CrossRing x={600} y={400} r={210} t={t + 2} />{t > bNum && <Rings x={600} y={400} t={t} at={bNum} c={NEG} R={330} n={3} />}</g>
    {sl > 0 && <g transform={`translate(1320,400) scale(${sl})`}><Die x={0} y={0} s={200} t={t} face={3} /></g>}
    {sl > 0 && <Rings x={1320} y={400} t={t} at={bDie} c={NEG} R={300} n={2} />}
    <g opacity={win}><Big x={960} y={445} s="<" size={130} /><circle cx={1320} cy={400} r={190} fill="none" stroke={POS} strokeWidth={2} strokeDasharray="4 8" /></g>
    <g opacity={rp(t, bDie + 0.3, 0.3)}><Lb x={600} y={680} s="death cross" size={32} c={GOLD} /><Lb x={1320} y={680} s="random day" size={32} c={NEG} /></g>
    {t > bNum && <g opacity={rp(t, bNum, 0.2)}><Big x={960} y={830} s={`−${v.toFixed(2)}%`} size={124} c={NEG} /></g>}
    <g opacity={rp(t, bPer, 0.3)}><Pill x={1340} y={795} s="per trade" size={30} /></g>
  </Svg>;
};

// ── why · "Why was I even testing this?" — the last video: a play glyph inside a tick ring that rewinds (ticks spin backwards).
export const Rewind: React.FC<{ t: number }> = ({ t }) => {
  const e = rp(t, 0, 0.6); const back = -t * 120 * (1 - rp(t, 1.2, 0.8));
  return <Svg>
    <g opacity={e}>
      <TickRing x={960} y={460} r={250} t={0} n={96} major={8} o={0.7} spin={0} />
      <g transform={`translate(960,460) rotate(${back})`}>{Array.from({ length: 3 }, (_, k) => <path key={k} d={`M${Math.cos(k * 2.09) * 300},${Math.sin(k * 2.09) * 300} A300,300 0 0,0 ${Math.cos(k * 2.09 - 0.9) * 300},${Math.sin(k * 2.09 - 0.9) * 300}`} fill="none" stroke={C.peach} strokeWidth={2.4} opacity={0.7} />)}</g>
      <path d="M925,395 L1025,460 L925,525 Z" fill="none" stroke="#fff" strokeWidth={3} strokeLinejoin="round" />
    </g>
    <QMark t={t} at={0.5} x={960} y={130} size={120} fs={false} />
  </Svg>;
};

// ── last · 48,000,000 trades streaming through technical analysis (a column of indicator oscillators); counter lands on "million".
const FLOW = (() => { const R = rng(48); return Array.from({ length: 900 }, () => [R(), R(), R()] as const); })();
export const Trades48M: React.FC<{ t: number; c0: number; land: number; bTA: number }> = ({ t, c0, land, bTA }) => {
  const n = count(t, c0, land - c0, SRC.prevTrades); const e = rp(t, 0, 0.6);
  return <Svg>
    <g opacity={e}>{FLOW.map(([a, b, c], k) => { const x = 200 + ((a * 1520 + t * (90 + c * 80)) % 1520); const y = 290 + b * 450; const past = x > 1060; const col = past ? (c > 0.5 ? POS : NEG) : "#fff";
      return <circle key={k} cx={x} cy={y} r={past ? 3.2 : 2.4} fill={col} opacity={past ? 0.75 : 0.35} />; })}</g>
    {[0, 1, 2, 3, 4].map((k) => { const pts = Array.from({ length: 81 }, (_, i) => { const u = i / 80; return [880 + 180 * (0.5 + 0.5 * Math.sin(u * Math.PI * (3 + k) + t * (1 + k * 0.3) + k)), lerp(270, 760, u)] as const; });
      return <Glow key={k} d={path(pts)} c={[GOLD, TEAL, LILAC, C.peach, "#fff"][k]} sw={1.6} e={rp(t, 0.1 + k * 0.1, 0.8)} o={0.8} />; })}
    <g opacity={rp(t, c0 - 0.1, 0.3)}><Big x={960} y={200} s={fmtN(n)} size={120} /></g>
    <g opacity={rp(t, bTA, 0.35)}><Pill x={960} y={840} s="technical analysis" /></g>
  </Svg>;
};

// ── ten · every trade held exactly 10 days: a 10-tick clock ring; identical brackets on wild paths ("no matter what the chart did").
const PATHS10 = Array.from({ length: 7 }, (_, k) => { const R = rng(900 + k); let w = 0; return Array.from({ length: 61 }, () => { w = w * 0.85 + (R() - 0.5); return w; }); });
export const TenDays: React.FC<{ t: number; bTen: number; bWild: number }> = ({ t, bTen, bWild }) => {
  const tick = Math.floor(t * 4) % 11; const ten = rp(t, bTen, 0.35); const wild = 1 + 2.6 * rp(t, bWild, 0.8, EIO);
  return <Svg>
    <g transform="translate(470,450)">
      <circle r={200} fill="none" stroke={W(0.3)} strokeWidth={1.4} />
      {Array.from({ length: 10 }, (_, k) => { const a = -Math.PI / 2 + (k / 10) * Math.PI * 2; const on = k < tick; return <line key={k} x1={Math.cos(a) * 200} y1={Math.sin(a) * 200} x2={Math.cos(a) * 250} y2={Math.sin(a) * 250} stroke={on ? POS : W(0.35)} strokeWidth={on ? 4 : 2} strokeLinecap="round" />; })}
      {dr(`M0,-200 A200,200 0 1,1 -0.1,-200`, tick / 10, POS, 3)}
      <g opacity={ten}><Big x={0} y={48} s={`${SRC.prevHoldDays}`} size={150} c="#fff" /><Lb x={0} y={110} s="days" size={32} c={W(0.75)} /></g>
    </g>
    {PATHS10.map((pp, k) => { const y0 = 240 + k * 80; const sx = 860 + ((k * 137) % 400); const pts = pp.map((v, i) => [lerp(820, 1740, i / 60), y0 + v * 9 * wild] as const);
      return <g key={k} opacity={rp(t, 0.1 + k * 0.08, 0.4)}>
        {dr(path(pts), 1, W(0.4), 1.6)}
        <line x1={sx} x2={sx + 300} y1={y0} y2={y0} stroke={POS} strokeWidth={3} /><line x1={sx} x2={sx} y1={y0 - 14} y2={y0 + 14} stroke={POS} strokeWidth={3} /><line x1={sx + 300} x2={sx + 300} y1={y0 - 14} y2={y0 + 14} stroke={POS} strokeWidth={3} />
        <circle cx={sx} cy={y0} r={5} fill="#fff" />
      </g>; })}
  </Svg>;
};

// ── viewer → fair · "now do the opposite": a reply glyph flips ⇄; entries go random (scatter, die), exits become real (mint rule ticks); fair = check.
const EN = [330, 520, 690, 900, 1080, 1290, 1470], ENR = [400, 450, 760, 980, 1150, 1240, 1560];
const EXR = [140, 260, 90, 200, 60, 230, 110];
export const Opposite: React.FC<{ t: number; bOpp: number; bRand: number; bReal: number; bFair: number }> = ({ t, bOpp, bRand, bReal, bFair }) => {
  const flip = rp(t, bOpp, 0.6, EIO); const rnd = rp(t, bRand, 0.6, EIO); const real = rp(t, bReal, 0.6, EIO); const fair = rp(t, bFair, 0.3);
  return <Svg>
    <g transform="translate(960,170)" opacity={rp(t, 0, 0.4) * (1 - fair)}>
      <circle cx={-170} cy={0} r={46} fill="none" stroke="#fff" strokeWidth={2.2} /><circle cx={-170} cy={-12} r={14} fill="none" stroke="#fff" strokeWidth={2} /><path d="M-196,28 Q-170,4 -144,28" fill="none" stroke="#fff" strokeWidth={2} />
      <rect x={-100} y={-50} width={260} height={100} rx={50} fill="none" stroke="#fff" strokeWidth={2.2} /><path d="M-100,10 L-122,40 L-82,30" fill="none" stroke="#fff" strokeWidth={2.2} strokeLinejoin="round" />
      <g transform={`translate(30,0) rotate(${flip * 180})`}><path d="M-60,-12 H50 M30,-30 L50,-12 L30,6" fill="none" stroke={C.peach} strokeWidth={3} strokeLinecap="round" /><path d="M60,14 H-50 M-30,-4 L-50,14 L-30,32" fill="none" stroke={C.peach} strokeWidth={3} strokeLinecap="round" /></g>
    </g>
    {fair > 0 && <g transform="translate(960,170)" opacity={fair}><circle r={60} fill="none" stroke={POS} strokeWidth={3} /><path d="M-26,2 L-8,20 L28,-18" fill="none" stroke={POS} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /><Rings x={0} y={0} t={t} at={bFair} c={POS} R={200} n={2} /></g>}
    {[420, 640].map((y, r) => <g key={y}><line x1={260} x2={1720} y1={y} y2={y} stroke={W(0.3)} strokeWidth={1.4} /><Lb x={240} y={y + 10} s={r ? "exits" : "entries"} size={30} c="#fff" a="end" /></g>)}
    {EN.map((x0, k) => { const x = lerp(x0, ENR[k], rnd); const ex = lerp(x0 + 120, x + EXR[k] * 2.2, real);
      const yy = 420 + (rnd > 0 ? Math.sin(k * 3.1) * 30 * Math.sin(Math.PI * rnd) : 0);
      return <g key={k} opacity={rp(t, 0.2 + k * 0.08, 0.3)}>
        <line x1={x} x2={x} y1={yy - 22} y2={yy + 22} stroke={rnd > 0.5 ? "#fff" : GOLD} strokeWidth={3} />
        <path d={`M${x},${yy + 22} C${x},${560} ${ex},${500} ${ex},${618}`} fill="none" stroke={W(0.25)} strokeWidth={1.4} />
        <line x1={ex} x2={ex} y1={618} y2={662} stroke={real > 0.5 ? POS : W(0.8)} strokeWidth={real > 0.5 ? 4 : 3} />
      </g>; })}
    <g opacity={1 - real}><Lb x={1780} y={660} s="10 days" size={26} c={W(0.6)} a="end" /></g>
    {rnd > 0 && <g opacity={rnd}><Die x={1790} y={420} s={60} t={t} face={4} /><Pill x={1460} y={340} s="random" size={28} /></g>}
    {real > 0 && <g opacity={real}><Pill x={1460} y={730} s="rule" size={28} /></g>}
  </Svg>;
};

// ── stay → strat · an exit rule is a stay-in rule: price vs its 200-day; above = in (mint), below = out (coral); in/out strip; the strategy curve.
const SP = (() => { const R = rng(2002); let w = 0; const a: number[] = []; for (let i = 0; i < 300; i++) { w = w * 0.96 + (R() - 0.5) * 2.4; a.push(100 + 22 * Math.sin(i / 300 * Math.PI * 3.2) + i * 0.05 + w); } return a; })();
const SMA = SP.map((_, i) => { const n = Math.min(i + 1, 60); let s = 0; for (let k = i - n + 1; k <= i; k++) s += SP[k]; return s / n; });
const SX = (i: number) => lerp(200, 1720, i / 299), SY = (v: number) => lerp(640, 230, (v - 70) / 65);
export const StayIn: React.FC<{ t: number; bAbove: number; bBelow: number; bStrat: number; bEq: number }> = ({ t, bAbove, bBelow, bStrat, bEq }) => {
  const e = rp(t, 0, 1.4, EIO); const ab = rp(t, bAbove, 0.6); const be = rp(t, bBelow, 0.6); const st = rp(t, bStrat, 1.6, EIO);
  const segs: { a: number; b: number; up: boolean }[] = []; let s0 = 0; for (let i = 1; i <= 300; i++) { const up = SP[s0] >= SMA[s0]; if (i === 300 || (SP[i] >= SMA[i]) !== up) { segs.push({ a: s0, b: Math.min(i, 299), up }); s0 = i; } }
  const pts = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, k) => [SX(a + k), SY(SP[a + k])] as const);
  let eq = 0; const eqP = SP.map((v, i) => { if (i > 0 && SP[i - 1] >= SMA[i - 1]) eq += (v - SP[i - 1]); return [SX(i), 850 - eq * 2.2] as const; });
  return <Svg>
    <Glow d={path(SMA.map((v, i) => [SX(i), SY(v)] as const))} c={LILAC} sw={2.2} e={e} />
    {dr(path(pts(0, 299)), e, W(0.55), 1.8)}
    {segs.map((s, k) => s.up ? <Glow key={k} d={path(pts(s.a, s.b))} c={POS} sw={2.6} o={ab} /> : <Glow key={k} d={path(pts(s.a, s.b))} c={NEG} sw={2.6} o={be} />)}
    <g opacity={rp(t, 0.6, 0.4)}><Lb x={1735} y={SY(SMA[299]) + 10} s="200-day" size={28} c={LILAC} a="start" /></g>
    {segs.map((s, k) => <line key={k} x1={SX(s.a)} x2={SX(s.b)} y1={690} y2={690} stroke={s.up ? POS : NEG} strokeWidth={10} opacity={s.up ? ab : be} strokeLinecap="butt" />)}
    <g opacity={ab}><Pill x={SX(segs.find((s) => s.up && s.b - s.a > 30)?.a ?? 40) + 70} y={170} s="in" size={30} /></g>
    <g opacity={be}><Pill x={SX(segs.find((s) => !s.up && s.b - s.a > 25)?.a ?? 120) + 70} y={170} s="out" size={30} /></g>
    {st > 0 && <g opacity={1}>{dr(path(eqP), st, GOLD, 3)}<Glow d={path(eqP)} c={GOLD} sw={2} e={st} o={0.6} /></g>}
    <g opacity={rp(t, bEq, 0.35)}><Pill x={960} y={880} s="exit = strategy" size={30} /></g>
  </Svg>;
};

// ── never · "And I had never tested one": 152 dim spokes, nothing lit, "0".
export const Untested: React.FC<{ t: number }> = ({ t }) => <Svg>
  <Spokes x={960} y={460} r={240} k={152 * rp(t, 0, 0.8)} t={t} L={70} o={0.22} />
  <circle cx={960} cy={460} r={230} fill="none" stroke={W(0.3)} strokeDasharray="2 8" />
  <g opacity={rp(t, 0.3, 0.4)}><Big x={960} y={510} s="0" size={160} /><Lb x={960} y={580} s="tested" size={30} c={W(0.7)} /></g>
</Svg>;

/** road overlay · whoosh rays, a big "5" on "five" (fades on r1), then the act-end "?" on "why?". */
export const RoadOver: React.FC<{ t: number; bFive: number; bR1: number; bQ: number }> = ({ t, bFive, bR1, bQ }) => <Svg>
  <Rays x={960} y={470} t={t} at={0} c={C.peach} n={28} r0={120} r1={600} />
  <g opacity={rp(t, bFive, 0.3) * (1 - rp(t, bR1, 0.4))}><Big x={960} y={260} s="5" size={160} c={C.peach} /></g>
  {t > bQ && <QMark t={t} at={bQ} x={960} y={165} size={140} fs={false} />}
</Svg>;

void TEAL; void display; void Strike;
