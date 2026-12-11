// BOTS v3 · 03_unseen — Rung 1: the nine months. ONLY data.ts numbers. One common $ scale (SC px per $) for every bar of the act's main chart.
// avg $5,726 vs twin $93 · 8 of 9 months · top 1,000 $9,435 / $1,853 · top 100 $13,302 / $1,573 · unevolved −$27,714 · Nasdaq +22% · design 1 ≈ $3,100 / design 2 ≈ $5,600 · 4 repeats × 10,000 bots.
import React from "react";
import { Rings } from "../../orb2/figs/01";
import { fmtN, slam, shake, Strike } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, Glow, path, count, Swarm, Crown, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, POS, NEG, C, display } from "../../bots/motifs";
import { QMark } from "../../bots/story";
import { REAL } from "../data";

export const BLUE = "#8FB4FF";
export const MINUS = "−";
export const usd = (v: number, plus = false) => `${v < 0 ? MINUS : plus ? "+" : ""}$${fmtN(Math.abs(v))}`;
export const slamS = (t: number, at: number) => (t >= at ? 0.9 + 0.1 * slam(t, at) : 1);
const Y = REAL.y2026;
export const SC = 0.015; // px per $ — common axis for ALL bars of the main chart
const BASE = 450;
const GX = [340, 720, 1100, 1520];
const OFF = 95;

/** faint drifting dots on every scene: nothing is ever static. */
export const Ambient: React.FC<{ t: number; seed?: number }> = ({ t, seed = 3 }) => { const R = rng(seed);
  return <g>{Array.from({ length: 46 }, (_, i) => { const x0 = R() * 1920, y0 = R() * 1080, sp = 6 + R() * 14, a = R() * 6.28; const x = (x0 + Math.cos(a) * sp * t + 1920 * 4) % 1920, y = (y0 + Math.sin(a) * sp * t + 1080 * 4) % 1080;
    return <circle key={i} cx={x} cy={y} r={1.4 + R() * 1.8} fill="#fff" opacity={0.07 + 0.08 * Math.sin(t * 1.3 + i)} />; })}</g>; };
export const Scene: React.FC<{ t: number; seed?: number; children?: React.ReactNode }> = ({ t, seed, children }) => <Svg><Ambient t={t} seed={seed} /><g transform="translate(0,50)">{children}</g></Svg>;

// ───────── chart ─────────
export type Bar = { g: number; k: "bot" | "twin"; v: number; at: number; d?: number; hold?: boolean };
export const Chart: React.FC<{ t: number; bars: Bar[]; dimG?: number[]; gl?: { g: number; s: string; at: number }[]; ox?: number; noVal?: boolean; hot?: number }> = ({ t, bars, dimG = [], gl = [], ox = 0, noVal, hot = -1 }) => {
  const bx = (b: Bar) => ox + (b.g === 3 ? GX[3] : GX[b.g] + (b.k === "bot" ? -OFF : OFF));
  return <g>
    <line x1={ox + 120} x2={ox + 1800} y1={BASE} y2={BASE} stroke={W(0.55)} strokeWidth={1.6} />
    {Array.from({ length: 9 }, (_, i) => { const u = ((t * 0.12 + i / 9) % 1); return <circle key={i} cx={ox + 120 + u * 1680} cy={BASE} r={3} fill={POS} opacity={0.6 * Math.sin(u * Math.PI)} />; })}
    <Lb x={ox + 100} y={BASE + 10} s="$0" size={28} c={W(0.65)} a="end" />
    {gl.map((l) => <g key={l.g} opacity={rp(t, l.at, 0.3) * (dimG.includes(l.g) ? 0.4 : 1)}><Lb x={ox + (l.g === 3 ? GX[3] : GX[l.g])} y={l.g === 3 ? BASE - 28 : BASE + 64} s={l.s} size={32} c={W(0.85)} /></g>)}
    {bars.map((b, i) => { const d = b.d ?? 0.95; const e = rp(t, b.at, d, EIO); if (e <= 0) return null; const v = b.v * e; const h = v * SC; const x = bx(b); const neg = b.v < 0;
      const col = b.k === "twin" ? BLUE : neg ? NEG : POS; const dim = dimG.includes(b.g) ? 0.4 : 1; const hh = Math.max(3, Math.abs(h)); const y0 = neg ? BASE : BASE - hh; const land = b.at + d;
      const vy = neg ? BASE + hh + 58 : BASE - hh - 22; const hotNow = hot === i ? 1 + 0.03 * Math.sin(t * 8) : 1;
      return <g key={i} opacity={dim} transform={`translate(${x},0) scale(${hotNow},1) translate(${-x},0)`}>
        <rect x={x - 60} y={y0} width={120} height={hh} fill={col} fillOpacity={b.k === "twin" ? 0.1 : 0.2} stroke={col} strokeWidth={b.k === "twin" ? 2.2 : 2.6} strokeDasharray={b.k === "twin" ? "10 7" : undefined} strokeDashoffset={-t * 16} />
        <line x1={x - 60} x2={x + 60} y1={neg ? BASE + hh : BASE - hh} y2={neg ? BASE + hh : BASE - hh} stroke={col} strokeWidth={4} opacity={0.7 + 0.3 * Math.sin(t * 5 + i)} />
        {hh > 24 && [0, 1, 2].map((j) => { const u = (t * 0.7 + j / 3 + i * 0.13) % 1; return <circle key={j} cx={x - 30 + j * 30} cy={neg ? BASE + u * hh : BASE - u * hh} r={3} fill={col} opacity={0.65 * Math.sin(u * Math.PI)} />; })}
        {!noVal && <g transform={`translate(${x},${vy}) scale(${slamS(t, land)})`}><Big x={0} y={0} s={usd(v)} size={46} c={col} /></g>}
        {t >= land && t < land + 1 && <Rings x={x} y={neg ? BASE + hh : BASE - hh} t={t} at={land} c={col} R={150} n={2} />}
      </g>; })}
  </g>;
};
export const Legend: React.FC<{ t: number; at?: number; twin?: boolean }> = ({ t, at = 0, twin = true }) => <g opacity={rp(t, at, 0.4)}>
  <circle cx={150} cy={110} r={8} fill={POS} /><Lb x={176} y={120} s="bot · simulated · fees in" size={28} c={W(0.8)} a="start" />
  {twin && <g><rect x={640} y={100} width={44} height={20} rx={10} fill="none" stroke={BLUE} strokeWidth={2.4} strokeDasharray="8 5" strokeDashoffset={-t * 14} /><Lb x={700} y={120} s="random twin" size={28} c={BLUE} a="start" /></g>}
</g>;

// ───────── avg ─────────
export const Avg: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const sx = 520, sy = 470; const on = rp(t, b.bot, 0.5); const nop = rp(t, b.nopick, 0.35, EIO);
  const val = count(t, b.five, b.land - b.five, Y.avg);
  return <Scene t={t} seed={4}>
    <Swarm x={sx} y={sy} r={270} n={800} t={t} e={rp(t, 0, 0.8)} species={[{ c: POS, share: on }]} />
    <circle cx={sx} cy={sy} r={310} fill="none" stroke={POS} strokeWidth={2.4} strokeDasharray="10 10" strokeDashoffset={t * 20} opacity={on} />
    <TickRing x={sx} y={sy} r={345} t={t} n={90} major={9} c={POS} o={0.5 * on} spin={7} />
    <g opacity={rp(t, b.avg, 0.3)}><Pill x={sx} y={140} s="the average bot" size={34} /></g>
    <g opacity={rp(t, b.nopick - 0.1, 0.3)}>
      <g transform={`translate(${sx},830)`}><circle r={30} fill="none" stroke="#fff" strokeWidth={3} /><line x1={-44} x2={44} y1={0} y2={0} stroke="#fff" strokeWidth={3} /><line x1={0} x2={0} y1={-44} y2={44} stroke="#fff" strokeWidth={3} /></g>
      <Strike x0={sx - 60} y0={880} x1={sx + 60} y1={780} e={nop} sw={7} />
      <Pill x={sx + 200} y={830} s="no picking" size={34} bg={C.peach} /></g>
    <Chart t={t} ox={900} bars={[{ g: 0, k: "bot", v: Y.avg, at: b.five, d: b.land - b.five }]} gl={[{ g: 0, s: "average bot", at: b.avg }]} noVal />
    {Array.from({ length: 12 }, (_, i) => { const ph = ((t - b.five) * 0.9 + i / 12) % 1; const act = rp(t, b.five, 0.3) * (1 - rp(t, b.land + 0.5, 0.4)); const x = lerp(sx + 300, 1240, ph), y = lerp(sy - 40, BASE - 90, ph) - 90 * Math.sin(ph * Math.PI);
      return <circle key={i} cx={x} cy={y} r={5} fill={POS} opacity={act * Math.sin(ph * Math.PI)} />; })}
    <g transform={`translate(1240,${BASE - 90 - 150}) scale(${slamS(t, b.land)})`} opacity={rp(t, b.five - 0.1, 0.3)}><Big x={0} y={0} s={usd(val)} size={130} c={t >= b.land ? "#fff" : POS} /></g>
    <g opacity={rp(t, b.land, 0.4)}><Pill x={1240} y={BASE + 130} s="simulated · fees included" size={28} bg="rgba(255,255,255,0.85)" /></g>
    {t >= b.land && <Rings x={1240} y={BASE - 86} t={t} at={b.land} c={POS} R={260} n={3} />}
  </Scene>;
};

// ───────── twin strip + 5 icon chips ─────────
const TwinStrip: React.FC<{ t: number; x: number; y: number; w: number; h: number; e: number; te: number }> = ({ t, x, y, w, h, e, te }) => {
  const N = 90; const mk = (seed: number, end: number, amp: number) => { const R = rng(seed); let a = 0; return Array.from({ length: N + 1 }, (_, i) => { const u = i / N; a += (R() - 0.5) * amp; return [lerp(-w / 2, w / 2, u), -(end * u * h) - a * Math.sin(Math.PI * u) * h * 0.1] as const; }); };
  const m = mk(5, 0.45, 1.2), tw = mk(5, 0.45, 1.2).map(([px, py], i) => [px, py + 20 * Math.sin(i * 0.9 + t * 1.5) * (i / N) + 6 * Math.cos(i * 2.1 + t * 2)] as const);
  const k = Math.max(1, Math.round(N * c01(te)));
  return <g transform={`translate(${x},${y})`}>
    <line x1={-w / 2 - 20} x2={w / 2 + 20} y1={0} y2={0} stroke={W(0.22)} strokeDasharray="2 8" />
    <Glow d={path(m)} c={POS} sw={2.8} e={e} />
    <path d={path(tw.slice(0, k + 1))} fill="none" stroke={BLUE} strokeWidth={2.4} strokeDasharray="10 9" strokeDashoffset={-t * 18} strokeLinecap="round" />
    <path d={path(tw.slice(0, k + 1))} fill="none" stroke={BLUE} strokeOpacity={0.12} strokeWidth={10} />
    <circle cx={m[Math.max(1, Math.round(N * c01(e)))][0]} cy={m[Math.max(1, Math.round(N * c01(e)))][1]} r={7} fill={POS} />
    <circle cx={tw[k][0]} cy={tw[k][1]} r={6} fill="none" stroke={BLUE} strokeWidth={2.2} />
  </g>;
};
const Glyph: React.FC<{ i: number; t: number }> = ({ i, t }) => {
  switch (i) {
    case 0: return <g><path d="M-26,14 L-12,-6 L0,6 L12,-18 L26,-4" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /><line x1={-28} x2={28} y1={22} y2={22} stroke={W(0.4)} strokeWidth={2} /></g>;
    case 1: return <g><path d="M-22,20 L22,-20 M6,-22 L22,-20 L20,-4" fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /></g>;
    case 2: return <g><circle r={26} fill="none" stroke="#fff" strokeWidth={3} /><line x1={0} y1={0} x2={Math.cos(t * 3) * 16} y2={Math.sin(t * 3) * 16} stroke="#fff" strokeWidth={3} strokeLinecap="round" /><line x1={0} y1={0} x2={0} y2={-20} stroke="#fff" strokeWidth={3} strokeLinecap="round" /></g>;
    case 3: { const R = rng(9); return <g>{Array.from({ length: 7 }, (_, k) => { const x = -26 + R() * 52, h = 8 + R() * 22; return <line key={k} x1={x} x2={x} y1={26} y2={26 - h} stroke={C.peach} strokeWidth={3} opacity={0.5 + 0.5 * Math.sin(t * 4 + k * 1.7)} />; })}</g>; }
    default: return <g><circle r={24} fill="none" stroke="#fff" strokeWidth={3} /><text y={10} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={30}>$</text><line x1={-30} y1={28} x2={30} y2={-28} stroke={NEG} strokeWidth={4} strokeLinecap="round" /></g>;
  }
};
export const CHIPS = ["same market", "same direction", "same hours", "random times", "no fees"];
const Chip: React.FC<{ t: number; i: number; x: number; y: number; at: number; check?: number }> = ({ t, i, x, y, at, check }) => { const e = rp(t, at, 0.4);
  return <g opacity={e} transform={`translate(${x},${y + (1 - e) * 30}) scale(${0.9 + 0.1 * e})`}>
    <rect x={-150} y={-48} width={300} height={96} rx={26} fill="rgba(4,9,13,0.6)" stroke={i === 4 ? NEG : W(0.55)} strokeWidth={2} />
    <g transform="translate(-100,0)"><Glyph i={i} t={t} /></g>
    <Lb x={-52} y={10} s={CHIPS[i]} size={28} a="start" c="#fff" />
    {check !== undefined && <g transform={`translate(138,-44) scale(${rp(t, check, 0.3, EZ)})`}><circle r={20} fill={POS} /><path d="M-8,0 L-2,7 L9,-6" fill="none" stroke="#0A0A0A" strokeWidth={4} strokeLinecap="round" /></g>}
  </g>; };
export const TwinExplain: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => <Scene t={t} seed={6}>
  <TwinStrip t={t} x={960} y={500} w={1300} h={300} e={rp(t, 0, 1.6, EIO)} te={rp(t, b.twin, 1.8, EIO)} />
  <g opacity={rp(t, 0.1, 0.3)}><Pill x={400} y={190} s="the bot" size={32} bg={POS} /></g>
  <g opacity={rp(t, b.twin, 0.3)}><Pill x={1500} y={190} s="its random twin" size={32} bg={BLUE} /></g>
  <TickRing x={960} y={500} r={470} t={t} n={140} major={14} c={W(0.5)} o={0.18} spin={3} />
  {[b.market, b.dir, b.hours, b.rand, b.fees].map((at, i) => <Chip key={i} t={t} i={i} x={960 + (i - 2) * 340} y={780} at={at - 0.15} />)}
  {[b.market, b.dir, b.hours, b.rand, b.fees].map((at, i) => t >= at && t < at + 0.8 ? <Rings key={i} x={960 + (i - 2) * 340} y={780} t={t} at={at} c={i === 4 ? NEG : POS} R={110} n={2} /> : null)}
</Scene>;

// ───────── avg vs twin (twn + gap) ─────────
export const AvgTwin: React.FC<{ t: number; b: Record<string, number>; gap?: boolean }> = ({ t, b, gap }) => {
  const v = count(t, b.twn, b.land - b.twn, Y.avgTwin); const OX = 620; const cx = OX + GX[0] - OFF, tx = OX + GX[0] + OFF;
  const br = gap ? rp(t, b.timing, 0.6, EZ) : 0;
  return <Scene t={t} seed={7}>
    <Legend t={t} at={0} />
    <Chart t={t} ox={OX} bars={[{ g: 0, k: "bot", v: Y.avg, at: -99 }, { g: 0, k: "twin", v: Y.avgTwin, at: b.twn, d: b.land - b.twn }]} gl={[{ g: 0, s: "bot vs twin", at: -99 }]} noVal hot={gap ? 1 : -1} />
    <g transform={`translate(400,330)`}><Big x={0} y={0} s={usd(Y.avg)} size={110} c={POS} /><Lb x={0} y={50} s="average bot" size={32} c={W(0.8)} /></g>
    <line x1={470} x2={cx - 70} y1={350} y2={BASE - Y.avg * SC} stroke={POS} strokeWidth={1.6} strokeDasharray="3 6" strokeDashoffset={-t * 20} opacity={0.7} />
    <g opacity={rp(t, b.twn - 0.1, 0.3)} transform={`translate(1520,330) scale(${slamS(t, b.land)})`}><Big x={0} y={0} s={usd(v)} size={110} c={t >= b.land ? "#fff" : BLUE} /><Lb x={0} y={50} s="random twin" size={32} c={BLUE} /></g>
    <line x1={1450} x2={tx + 70} y1={360} y2={BASE - 6} stroke={BLUE} strokeWidth={1.6} strokeDasharray="3 6" strokeDashoffset={-t * 20} opacity={rp(t, b.twn, 0.3)} />
    <circle cx={tx} cy={BASE} r={14 + 3 * Math.sin(t * 5)} fill="none" stroke={BLUE} strokeWidth={2.4} opacity={rp(t, b.twn, 0.3)} />
    {t >= b.land && <Rings x={tx} y={BASE} t={t} at={b.land} c={BLUE} R={200} n={3} />}
    {gap && <g>
      <Chip t={t} i={0} x={620} y={790} at={b.market - 0.2} check={b.market} /><Chip t={t} i={2} x={960} y={790} at={b.hours - 0.2} check={b.hours} />
      <g opacity={br}><path d={`M${tx + 100},${BASE} L${tx + 130},${BASE} L${tx + 130},${BASE - Y.avg * SC} L${tx + 100},${BASE - Y.avg * SC}`} fill="none" stroke={C.peach} strokeWidth={3} />
        <g transform={`translate(${tx + 215},${BASE - 140})`}><Pill x={0} y={0} s="timing" size={42} bg={C.peach} /></g></g>
      {t >= b.timing && <g transform={`translate(1500,${620})`} opacity={br}><circle r={46} fill="none" stroke={C.peach} strokeWidth={3} /><line x1={0} y1={0} x2={Math.cos(t * 4) * 32} y2={Math.sin(t * 4) * 32} stroke={C.peach} strokeWidth={4} strokeLinecap="round" /><line x1={0} y1={0} x2={0} y2={-24} stroke={C.peach} strokeWidth={4} strokeLinecap="round" />
        {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={-130 + i * 28 + 10 * Math.sin(t * 3 + i)} cy={60 + 14 * Math.cos(t * 2 + i * 2)} r={5} fill={C.peach} opacity={0.7} />)}</g>}
    </g>}
  </Scene>;
};

// ───────── nine tiles ─────────
export const Tiles: React.FC<{ t: number; b: Record<string, number>; mode?: "fill" | "q"; muted?: number; at?: number[]; cnt?: number[] }> = ({ t, b, mode = "fill", muted = 4, at = [], cnt }) => {
  const xs = (i: number) => 240 + i * 180; const y = 470;
  const n8 = Math.min(8, Math.round(cnt ? cnt.filter((a) => t >= a).length : 0));
  return <Scene t={t} seed={8}>
    <g opacity={rp(t, 0, 0.4)}><Lb x={960} y={250} s="the nine unseen months" size={40} c={W(0.9)} /><Lb x={960} y={296} s="2026" size={30} c={GOLD} /></g>
    {Array.from({ length: 9 }, (_, i) => { const a = at[i] ?? 0; const e = rp(t, a, 0.45, EZ); const lit = mode === "fill" && cnt ? t >= (cnt[i] ?? 1e9) : false; const mu = i === muted; const pop = Math.max(0, 1 - (t - (cnt?.[i] ?? 1e9)) * 3); const sc = 0.85 + 0.15 * e + (lit ? 0.12 * pop : 0);
      const col = mode === "q" ? C.peach : lit ? POS : mu && mode === "fill" && cnt && t >= (cnt[i] ?? 1e9) ? W(0.4) : W(0.4);
      return <g key={i} opacity={e} transform={`translate(${xs(i)},${y}) scale(${sc})`}>
        <rect x={-70} y={-80} width={140} height={160} rx={22} fill={lit ? POS : "rgba(4,9,13,0.55)"} fillOpacity={lit ? 0.18 : 1} stroke={col} strokeWidth={lit ? 3 : 2} strokeDasharray={lit ? undefined : "8 7"} strokeDashoffset={-t * 10} />
        {mode === "q" && <text y={22} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={80} fontWeight={300} opacity={0.6 + 0.4 * Math.sin(t * 4 + i)}>?</text>}
        {lit && <path d="M-26,2 L-8,22 L28,-20" fill="none" stroke={POS} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />}
        {mode === "fill" && !lit && <line x1={-24} x2={24} y1={0} y2={0} stroke={W(0.35)} strokeWidth={4} strokeLinecap="round" />}
        {lit && [0, 1].map((k) => { const u = (t * 0.8 + k / 2 + i * 0.17) % 1; return <circle key={k} cx={-30 + k * 60} cy={70 - u * 140} r={3.5} fill={POS} opacity={0.6 * Math.sin(u * Math.PI)} />; })}
      </g>; })}
    {mode === "fill" && cnt && cnt.map((a, i) => t >= a && t < a + 0.6 ? <Rings key={i} x={xs(i)} y={y} t={t} at={a} c={POS} R={120} n={1} /> : null)}
    {mode === "fill" && <g>
      <g opacity={rp(t, b.ahead, 0.3)} transform={`translate(960,720)`}><Big x={-150} y={0} s={String(n8)} size={150} c={POS} /><Big x={50} y={0} s="of 9" size={150} c="#fff" /></g>
      <g opacity={rp(t, b.months - 0.1, 0.3)}><Pill x={960} y={830} s="ahead of the twin" size={36} /></g></g>}
  </Scene>;
};

// ───────── guess ─────────
export const Guess: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const sm = rp(t, b.smaller, 0.7, EIO); const beat = 1 + 0.08 * Math.max(0, Math.sin(t * 6));
  const bt = rp(t, b.better, 0.35), wo = rp(t, b.worse, 0.35);
  return <Scene t={t} seed={9}>
    <Swarm x={560} y={470} r={lerp(330, 330, sm)} n={900} t={t} o={0.55} species={[{ c: POS, share: 0.12 * sm }]} />
    <circle cx={560} cy={470} r={lerp(340, 110, sm)} fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="10 8" strokeDashoffset={t * 22} opacity={rp(t, b.smaller - 0.3, 0.3)} />
    <g opacity={rp(t, 0.1, 0.4)}><Pill x={560} y={130} s="a smaller group" size={34} /></g>
    <g transform={`translate(1290,300) scale(${beat})`}><Big x={0} y={0} s="?" size={220} c={C.peach} /></g>
    <g opacity={bt} transform={`translate(1130,560) scale(${0.85 + 0.15 * bt})`}><Pill x={0} y={0} s="better ↑" size={46} bg={POS} /></g>
    <g opacity={wo} transform={`translate(1470,560) scale(${0.85 + 0.15 * wo})`}><Pill x={0} y={0} s="worse ↓" size={46} bg={NEG} /></g>
    <g opacity={bt}><line x1={1290} x2={1130} y1={400} y2={520} stroke={POS} strokeWidth={2.4} strokeDasharray="4 6" strokeDashoffset={-t * 20} /></g>
    <g opacity={wo}><line x1={1290} x2={1470} y1={400} y2={520} stroke={NEG} strokeWidth={2.4} strokeDasharray="4 6" strokeDashoffset={-t * 20} /></g>
    {Array.from({ length: 8 }, (_, i) => { const a = t * 0.8 + i * 0.785; return <circle key={i} cx={1290 + Math.cos(a) * 200} cy={560 + Math.sin(a) * 60 + 110} r={4} fill={C.peach} opacity={0.5} />; })}
    <g opacity={rp(t, b.guess ?? 0, 0.3)}><Lb x={1290} y={760} s="guess first" size={34} c={W(0.8)} /></g>
  </Scene>;
};

// ───────── group bars (t1k, t1kt, t100, t100t, pat) ─────────
const SWARM_TOP = (t: number, x: number, y: number, ring: number, lab: string, at: number, ringAt?: number) => <g>
  <Swarm x={x} y={y} r={110} n={260} t={t} o={0.7} species={[{ c: POS, share: ring }]} />
  <circle cx={x} cy={y} r={ring > 0 ? 132 : 0} fill="none" stroke={GOLD} strokeWidth={2.4} strokeDasharray="8 7" strokeDashoffset={t * 20} />
  <g opacity={rp(t, at, 0.3)}><Pill x={x} y={y + 190} s={lab} size={30} /></g></g>;
export const Groups: React.FC<{ t: number; b: Record<string, number>; stage: "t1k" | "t1kt" | "t100" | "t100t" }> = ({ t, b, stage }) => {
  const S = ["t1k", "t1kt", "t100", "t100t"].indexOf(stage);
  const bars: Bar[] = [{ g: 0, k: "bot", v: Y.avg, at: -99 }, { g: 0, k: "twin", v: Y.avgTwin, at: -99 }];
  bars.push(S === 0 ? { g: 1, k: "bot", v: Y.top1000, at: b.nine, d: b.land - b.nine } : { g: 1, k: "bot", v: Y.top1000, at: -99 });
  if (S >= 1) bars.push(S === 1 ? { g: 1, k: "twin", v: Y.top1000Twin, at: b.eigh, d: b.land - b.eigh } : { g: 1, k: "twin", v: Y.top1000Twin, at: -99 });
  if (S >= 2) bars.push(S === 2 ? { g: 2, k: "bot", v: Y.top100, at: b.nine, d: b.land - b.nine } : { g: 2, k: "bot", v: Y.top100, at: -99 });
  if (S >= 3) bars.push({ g: 2, k: "twin", v: Y.top100Twin, at: b.eigh, d: b.land - b.eigh });
  const act = S === 0 ? 1 : S === 1 ? 1 : S === 2 ? 2 : 2; const label = ["top 1,000", "top 1,000", "top 100", "top 100"][S];
  const ringX = 1560, ringY = 300;
  return <Scene t={t} seed={10 + S}>
    <Legend t={t} at={-1} />
    <Chart t={t} bars={bars} dimG={S < 2 ? [0] : [0, 1]} gl={[{ g: 0, s: "all bots", at: -99 }, { g: 1, s: "top 1,000", at: S === 0 ? 0.1 : -99 }, ...(S >= 2 ? [{ g: 2, s: "top 100", at: S === 2 ? 0.1 : -99 }] : [])]} />
    {SWARM_TOP(t, ringX, ringY, act === 1 ? 0.3 : 0.1, label, 0.1)}
    <g opacity={rp(t, 0.05, 0.3)}><Lb x={GX[act]} y={BASE + 110} s={S % 2 === 0 ? "bots" : "their twins"} size={30} c={S % 2 === 0 ? POS : BLUE} /></g>
    {Array.from({ length: 7 }, (_, i) => { const a = t * 1.3 + i * 0.9; return <circle key={i} cx={GX[act] + Math.cos(a) * 250} cy={BASE - 230 + Math.sin(a * 1.2) * 70} r={4} fill={act === 1 ? GOLD : GOLD} opacity={0.5} />; })}
  </Scene>;
};

// ───────── pat: nested rings + rising bars ─────────
export const Pattern: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const r1 = rp(t, 0, 0.5, EZ), r2 = rp(t, b.small, 0.5, EZ), r3 = rp(t, b.group, 0.5, EZ), ar = rp(t, b.number, 0.8, EIO);
  const cx = 480, cy = 470; const bx = (i: number) => 1060 + i * 280; const vals = [Y.avg, Y.top1000, Y.top100];
  const tops = vals.map((v, i) => [bx(i), BASE - v * SC] as const);
  return <Scene t={t} seed={13}>
    <Swarm x={cx} y={cy} r={290} n={600} t={t} e={r1} o={0.45} />
    {[290, 200, 110].map((r, i) => <g key={i} opacity={[r1, r2, r3][i]}><circle cx={cx} cy={cy} r={r + 12} fill="none" stroke={[W(0.8), GOLD, POS][i]} strokeWidth={3} strokeDasharray={i ? "10 7" : undefined} strokeDashoffset={t * 18 * (i + 1)} /></g>)}
    <g opacity={r1}><Lb x={cx} y={cy + 345} s="all" size={30} c={W(0.9)} /></g><g opacity={r2}><Lb x={cx} y={cy - 232} s="top 1,000" size={30} c={GOLD} /></g><g opacity={r3}><Lb x={cx} y={cy + 8} s="top 100" size={30} c={POS} /></g>
    <line x1={900} x2={1800} y1={BASE} y2={BASE} stroke={W(0.55)} strokeWidth={1.6} />
    {vals.map((v, i) => { const e = rp(t, [0.1, b.small, b.group][i], 0.6, EZ); const h = v * SC * e; return <g key={i} opacity={e}><rect x={bx(i) - 60} y={BASE - h} width={120} height={h} fill={POS} fillOpacity={0.2} stroke={POS} strokeWidth={2.6} /><line x1={bx(i) - 60} x2={bx(i) + 60} y1={BASE - h} y2={BASE - h} stroke={POS} strokeWidth={4} /><Lb x={bx(i)} y={BASE - h - 20} s={usd(v)} size={44} c={POS} w={400} /><Lb x={bx(i)} y={BASE + 54} s={["all", "top 1,000", "top 100"][i]} size={30} c={W(0.8)} /></g>; })}
    <path d={path(tops.map(([x, y]) => [x, y - 90] as const))} fill="none" stroke={C.peach} strokeWidth={3.5} strokeDasharray="12 9" strokeDashoffset={-t * 20} strokeLinecap="round" opacity={ar} />
    <g opacity={ar} transform={`translate(${tops[2][0] + 30},${tops[2][1] - 130})`}><path d="M0,0 l-22,-6 l8,18 z" fill={C.peach} transform="rotate(-50)" /></g>
    <g opacity={rp(t, b.group, 0.3)}><Pill x={1440} y={760} s="smaller → bigger" size={42} /></g>
    {Array.from({ length: 9 }, (_, i) => { const ph = (t * 0.5 + i / 9) % 1; const a = ph * Math.PI * 2; return <circle key={i} cx={cx + Math.cos(a) * 200} cy={cy + Math.sin(a) * 200} r={5} fill={GOLD} opacity={0.6 * r2} />; })}
  </Scene>;
};

// ───────── rank: empty slot ─────────
export const Rank: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const R = rng(21); const cx = 520, cy = 470; const fl = rp(t, b.how, 0.3);
  return <Scene t={t} seed={14}>
    <g opacity={rp(t, 0, 0.4)}>{Array.from({ length: 100 }, (_, i) => { const a = (i / 100) * Math.PI * 2 + t * 0.15, r = 230 + 6 * Math.sin(i * 1.3 + t * 2); return <circle key={i} cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r} r={5.5} fill={POS} opacity={0.5 + 0.5 * Math.sin(t * 3 + i * 0.5)} />; })}</g>
    <g opacity={rp(t, 0.1, 0.4)}><Big x={cx} y={cy + 30} s="top 100" size={90} c={W(0.95)} /></g>
    <TickRing x={cx} y={cy} r={290} t={t} n={100} major={10} c={W(0.5)} o={0.3} spin={4} />
    <g opacity={rp(t, b.rankk, 0.4)}>
      <path d={`M${cx + 300},${cy} L1130,${cy}`} stroke={W(0.6)} strokeWidth={2.4} strokeDasharray="4 8" strokeDashoffset={-t * 24} />
      <g transform={`translate(1450,${cy})`}>
        <rect x={-290} y={-150} width={580} height={300} rx={36} fill="rgba(4,9,13,0.55)" stroke={C.peach} strokeWidth={3 + fl} strokeDasharray="16 11" strokeDashoffset={-t * 16} />
        <text y={-30} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={140} fontWeight={300} opacity={0.5 + 0.5 * Math.abs(Math.sin(t * 2.6))}>?</text>
        <Lb x={0} y={50} s="ranking rule" size={44} c="#fff" /><Lb x={0} y={104} s="not spelled out" size={36} c={C.peach} /></g></g>
    <g opacity={rp(t, b.source, 0.4)}><Pill x={1450} y={250} s="the source" size={34} /></g>
    {R() > 2 && null}
  </Scene>;
};

// ───────── rand / randn ─────────
export const Rand: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const R = rng(31); const e = rp(t, 0, 0.5);
  return <Scene t={t} seed={15}>
    <g opacity={e}>{Array.from({ length: 520 }, (_, i) => { const a = i * 2.3999, q = Math.sqrt((i + 0.5) / 520); const j = 14 * Math.sin(t * 3 + i * 0.7) * (0.3 + q); return <circle key={i} cx={960 + Math.cos(a) * 330 * q + j} cy={470 + Math.sin(a) * 330 * q + 14 * Math.cos(t * 2.6 + i)} r={2.6} fill="#9AA3AD" opacity={0.55} />; })}</g>
    <circle cx={960} cy={470} r={372} fill="none" stroke="#9AA3AD" strokeWidth={2} strokeDasharray="4 10" strokeDashoffset={t * 20} opacity={0.6} />
    <g opacity={rp(t, 0.15, 0.3)}><Pill x={960} y={120} s="nobody evolved them" size={38} /></g>
    <g opacity={rp(t, b.evolved, 0.3)} transform={`translate(960,${470 + 20 * Math.sin(t * 5)})`}><Big x={0} y={50} s="?" size={200} c={C.peach} /></g>
    {R() > 2 && null}
  </Scene>;
};
export const RandN: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const v = count(t, b.minus, b.land - b.minus, Y.random);
  return <Scene t={t} seed={16}>
    <Legend t={t} at={-1} twin={false} />
    <Chart t={t} bars={[{ g: 0, k: "bot", v: Y.avg, at: -99 }, { g: 1, k: "bot", v: Y.top1000, at: -99 }, { g: 2, k: "bot", v: Y.top100, at: -99 }, { g: 3, k: "bot", v: Y.random, at: b.minus, d: b.land - b.minus }]} dimG={[0, 1, 2]}
      gl={[{ g: 0, s: "all", at: -99 }, { g: 1, s: "top 1,000", at: -99 }, { g: 2, s: "top 100", at: -99 }, { g: 3, s: "not evolved", at: 0.2 }]} noVal />
    <g transform={`translate(1520,${250}) scale(${slamS(t, b.land)})`} opacity={rp(t, b.minus - 0.1, 0.3)}><Big x={0} y={0} s={usd(v)} size={110} c={NEG} /></g>
    <g opacity={rp(t, b.each, 0.3)}><Pill x={1520} y={310} s="each bot" size={38} bg={NEG} /></g>
    {t >= b.land && <Rings x={1520} y={BASE + 416} t={t} at={b.land} c={NEG} R={260} n={3} />}
  </Scene>;
};

// ───────── Nasdaq gauge ─────────
export const Gauge: React.FC<{ t: number; at: number; land: number; word?: number; lab?: string; o?: number }> = ({ t, at, land, word = at, lab = "Nasdaq", o = 1 }) => {
  const e = rp(t, at, land - at, EIO); const R = 250;
  return <Scene t={t} seed={17}>
    <g opacity={o} transform="translate(960,480)">
      <circle r={R} fill="none" stroke={W(0.18)} strokeWidth={26} />
      <circle r={R} fill="none" stroke={TEAL} strokeWidth={26} strokeLinecap="round" pathLength={100} strokeDasharray={`${REAL.nasdaqPct * e} 100`} transform="rotate(-90)" />
      <TickRing x={0} y={0} r={R + 50} t={t} n={100} major={10} c={W(0.6)} o={0.45} spin={5} />
      <g transform="translate(0,40)"><Big x={0} y={0} s={`+${Math.round(REAL.nasdaqPct * e)}%`} size={170} c="#fff" /></g>
      <g opacity={rp(t, word - 0.1, 0.3)}><Pill x={0} y={-R - 130} s={lab} size={44} /></g>
      {Array.from({ length: 6 }, (_, i) => { const a = -Math.PI / 2 + (REAL.nasdaqPct / 100) * Math.PI * 2 * e + (i - 3) * 0.12 + t * 0.2; return <circle key={i} cx={Math.cos(a) * R} cy={Math.sin(a) * R} r={i === 3 ? 12 : 4} fill={TEAL} opacity={i === 3 ? 1 : 0.4} />; })}
    </g>
    {t >= land && <Rings x={960} y={480} t={t} at={land} c={TEAL} R={330} n={3} />}
  </Scene>;
};

// ───────── two designs, d1, d2 ─────────
const DESIGN_BASE = 560;
export const Designs: React.FC<{ t: number; b: Record<string, number>; stage: 0 | 1 | 2 }> = ({ t, b, stage }) => {
  const X1 = 700, X2 = 1220; const v1 = stage >= 1 ? count(t, b.three, b.land1 - b.three, Y.run1Beat) : 0; const v2 = stage >= 2 ? count(t, b.five, b.land2 - b.five, Y.run2Beat) : 0;
  const bar = (x: number, v: number, c: string, lab: string, vis: number, landAt: number) => { const h = v * SC; return <g opacity={vis}>
    <rect x={x - 70} y={DESIGN_BASE - Math.max(3, h)} width={140} height={Math.max(3, h)} fill={c} fillOpacity={0.2} stroke={c} strokeWidth={2.6} />
    <line x1={x - 70} x2={x + 70} y1={DESIGN_BASE - h} y2={DESIGN_BASE - h} stroke={c} strokeWidth={4} />
    <g opacity={c01(v / 150)} transform={`translate(${x},${DESIGN_BASE - h - 100}) scale(${slamS(t, landAt)})`}><Big x={0} y={0} s={`≈ ${usd(v)}`} size={96} c={POS} /></g>
    <Lb x={x} y={DESIGN_BASE + 66} s={lab} size={34} c="#fff" />
    {t >= landAt && t < landAt + 1 && <Rings x={x} y={DESIGN_BASE - h} t={t} at={landAt} c={POS} R={180} n={2} />}</g>; };
  const cardE = (at: number) => rp(t, at, 0.5, EZ);
  return <Scene t={t} seed={18 + stage}>
    <Legend t={t} at={-1} />
    <line x1={400} x2={1520} y1={DESIGN_BASE} y2={DESIGN_BASE} stroke={BLUE} strokeWidth={3} strokeDasharray="12 9" strokeDashoffset={-t * 20} />
    <Lb x={1560} y={DESIGN_BASE + 10} s="twin" size={32} c={BLUE} a="start" />
    {[X1, X2].map((x, i) => <g key={i} opacity={cardE(i === 0 ? b.design : b.experiment)}><rect x={x - 130} y={150} width={260} height={110} rx={28} fill="rgba(4,9,13,0.55)" stroke={W(0.5)} strokeWidth={2} /><Lb x={x} y={218} s={`design ${i + 1}`} size={44} c="#fff" /></g>)}
    {bar(X1, v1, POS, "design 1", stage >= 1 ? 1 : 0, b.land1)}
    {bar(X2, v2, POS, "design 2", stage >= 2 ? 1 : 0, b.land2)}
    {stage === 0 && <g>{[0, 1].map((i) => <g key={i} transform={`translate(${[X1, X2][i]},${400 + 16 * Math.sin(t * 3 + i)})`} opacity={cardE(b.design + i * 0.5)}><TickRing x={0} y={0} r={90} t={t} n={40} major={8} c={i ? C.peach : POS} o={0.8} spin={20} /><circle r={26} fill="none" stroke="#fff" strokeWidth={2.4} /></g>)}</g>}
    {stage >= 1 && <g opacity={rp(t, b.beat, 0.3)}>
      <path d={`M${X1 - 110},${DESIGN_BASE} L${X1 - 110},${DESIGN_BASE - Y.run1Beat * SC}`} stroke={C.peach} strokeWidth={3} /><Lb x={X1 - 130} y={DESIGN_BASE - Y.run1Beat * SC / 2 + 10} s="beat" size={30} c={C.peach} a="end" /></g>}
    <g opacity={rp(t, 0.3, 0.4)}><Lb x={960} y={840} s="the gap over its twin" size={34} c={W(0.75)} /></g>
  </Scene>;
};

// ───────── repeats ─────────
export const Repeats: React.FC<{ t: number; b: Record<string, number>; checks?: number[] }> = ({ t, b, checks }) => {
  const xs = [380, 760, 1140, 1520];
  return <Scene t={t} seed={22}>
    {xs.map((x, i) => { const e = rp(t, b.rep + i * 0.22, 0.5, EZ); const ck = checks ? rp(t, checks[i], 0.35, EZ) : 0; return <g key={i} opacity={e}>
      <Swarm x={x} y={430} r={140} n={300} t={t} seed={40 + i} e={e} species={ck > 0 ? [{ c: POS, share: ck }] : undefined} />
      <circle cx={x} cy={430} r={175} fill="none" stroke={ck > 0 ? POS : W(0.45)} strokeWidth={2.2} strokeDasharray="8 8" strokeDashoffset={t * 16 * (i % 2 ? 1 : -1)} />
      <g opacity={rp(t, b.ten, 0.4)}><Pill x={x} y={680} s="10,000 bots" size={30} /></g>
      <line x1={x - 130} x2={x + 130} y1={780} y2={780} stroke={BLUE} strokeWidth={2.6} strokeDasharray="9 7" strokeDashoffset={-t * 14} opacity={ck > 0 ? 1 : 0.5} />
      {ck > 0 && <g transform={`translate(${x},${780 - 60 * ck})`}><rect x={-60} y={0} width={120} height={60 * ck} fill={POS} fillOpacity={0.2} stroke={POS} strokeWidth={2.4} /></g>}
      {ck > 0 && <g transform={`translate(${x + 140},215) scale(${ck})`}><circle r={30} fill={POS} /><path d="M-13,1 L-3,11 L14,-9" fill="none" stroke="#0A0A0A" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>}
    </g>; })}
    <g opacity={rp(t, b.four, 0.3)}><Pill x={960} y={90} s={checks ? "design 2 · beat its twin" : `${Y.repeats} repeats`} size={40} /></g>
    {checks && checks.map((a, i) => t >= a && t < a + 0.8 ? <Rings key={i} x={xs[i]} y={430} t={t} at={a} c={POS} R={150} n={2} /> : null)}
  </Scene>;
};

// ───────── small sample ─────────
export const Small: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const r = rp(t, 0, 0.6, EZ); const ex = rp(t, b.small, 0.8, EIO);
  return <Scene t={t} seed={23}>
    <g opacity={r}>
      <line x1={300} x2={300 + 9 * 90} y1={470} y2={470} stroke="#fff" strokeWidth={4} />
      {Array.from({ length: 10 }, (_, i) => <line key={i} x1={300 + i * 90} x2={300 + i * 90} y1={445} y2={495} stroke="#fff" strokeWidth={3} opacity={rp(t, 0.1 + i * 0.07, 0.2)} />)}
      <line x1={300 + 810} x2={1780} y1={470} y2={470} stroke={W(0.4)} strokeWidth={3} strokeDasharray="6 12" strokeDashoffset={-t * 20} opacity={ex} />
      {Array.from({ length: 10 }, (_, i) => <line key={i} x1={1110 + i * 70} x2={1110 + i * 70} y1={455} y2={485} stroke={W(0.3)} strokeWidth={2} opacity={ex * rp(t, b.small + i * 0.05, 0.2)} />)}
    </g>
    <g opacity={rp(t, 0.2, 0.3)}><Pill x={705} y={360} s="9 months" size={54} /></g>
    <g opacity={ex}><Lb x={1450} y={400} s="a long enough test?" size={34} c={W(0.75)} /></g>
    <g transform={`translate(${300 + (t * 120) % 810},470)`}><circle r={10} fill={POS} /></g>
    <g opacity={rp(t, b.sample, 0.3)}><Pill x={960} y={720} s="small sample" size={50} bg={C.peach} /></g>
    {t >= b.sample && <Rings x={960} y={720} t={t} at={b.sample} c={C.peach} R={200} n={2} />}
  </Scene>;
};

// ───────── hook: 100 > 1000 > all, then ONE ─────────
export const Hook: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const xs = [560, 960, 1360]; const vals = [Y.top100, Y.top1000, Y.avg]; const labs = ["100", "1,000", "ALL"];
  const shr = rp(t, b.why, 0.9, EIO); const lone = rp(t, b.one, 0.6, EZ); const best = rp(t, b.best, 0.5, EZ); const q = rp(t, b.oneq, 0.3);
  return <Scene t={t} seed={24}>
    {vals.map((v, i) => { const e = rp(t, [0.1, 0.5, 0.9][i], 0.6, EZ); const hi = rp(t, [b.hund, b.thou, b.thou + 0.3][i] ?? 0, 0.3); const h = v * SC * lerp(1, 0.28, shr);
      return <g key={i} opacity={e * (1 - 0.7 * shr)} transform={`translate(${lerp(xs[i], 960 - 300 + i * 100, shr)},0)`}>
        <rect x={-60} y={BASE + 80 - h} width={120} height={h} fill={POS} fillOpacity={0.18 + 0.15 * hi} stroke={POS} strokeWidth={2.6 + hi} />
        <g opacity={1 - shr}><Lb x={0} y={BASE + 80 - h - 20} s={labs[i]} size={44} c={i === 0 ? POS : "#fff"} w={400} /></g>
      </g>; })}
    <line x1={200} x2={1720} y1={BASE + 80} y2={BASE + 80} stroke={W(0.55)} strokeWidth={1.6} />
    {[0, 1].map((i) => <g key={i} opacity={rp(t, [b.beats1, b.beats2][i], 0.3) * (1 - shr)}><Pill x={(xs[i] + xs[i + 1]) / 2} y={250} s="beats" size={34} bg={POS} /></g>)}
    <g opacity={lone}><rect x={1360 - 90} y={BASE + 80 - 190} width={180} height={190} rx={6} fill="none" stroke={W(0.75)} strokeWidth={3} strokeDasharray="12 9" strokeDashoffset={-t * 16} />
      <Big x={1360} y={BASE + 80 - 60} s="1" size={120} c="#fff" /></g>
    <g opacity={q} transform={`translate(1360,${170 + 10 * Math.sin(t * 4)})`}><QMark t={t} at={b.oneq} x={0} y={0} size={150} fs={false} /></g>
    <g opacity={best} transform="translate(960,230)"><Crown x={0} y={0} t={t} size={60} e={best} /></g>
    <g opacity={best}><Pill x={960} y={380} s="the best one" size={44} bg={GOLD} /></g>
  </Scene>;
};
export { Crown, shake };
