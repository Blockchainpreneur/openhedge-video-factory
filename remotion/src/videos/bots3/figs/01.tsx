// BOTS v3 · 01_cold (28.9 s) — the impossible question, hectic. One continuous scene (t = act-local seconds):
// q1 swarm blooms + 37,000,000 lands on "million" · q2 ONE dot lit · q3 ring of 100 · q4 ALL lit · pills 1 · 100 · ALL
// q5 nine month tiles (Jan–Sep 2026) + padlock opens "unseen" · q6 $5,726 · q7 twin $93 · q8 top-100 $13,302 (one $ scale) · q9 pills + "?"
// o1 nine tiles pulse · o2 neutral gold crown "#1" · o3 EMPTY dashed estimate frame + ESTIMATE tag · o4 plug · loop pills + "?".
// Only numbers of data.ts (REAL) and the narration. No coral on the champion (crown is gold, calm). Estimate = empty dashed frame, no values.
import React from "react";
import { Rings, Rays } from "../../orb2/figs/01";
import { fmtN, slam } from "../../exits1/figs/01";
import { Padlock } from "../../bots/figs/01";
import { QMark, EstimateTag, PROMISES3 } from "../story";
import { Svg, Lb, Big, Pill, TickRing, Crown, count, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, POS, C, display } from "../../bots/motifs";
import { REAL } from "../data";

export const N = 900;
export const GA = Math.PI * (3 - Math.sqrt(5));
const FLR = rng(11);
export const FL = Array.from({ length: N }, () => FLR());
export const pk = (t: number, at: number, w = 0.4) => (t < at ? 0 : Math.max(0, 1 - (t - at) / w));
export const slamS = (t: number, at: number) => (t >= at ? 0.88 + 0.12 * slam(t, at) : 0);
export const PX = (i: number, x: number, y: number, r: number, t: number, spin = 1.2) => {
  const a = i * GA + (t * spin * Math.PI) / 180; const rr = r * Math.sqrt((i + 0.5) / N) * (1 + 0.012 * Math.sin(t * 1.6));
  return [x + Math.cos(a) * rr, y + Math.sin(a) * rr] as const;
};
export type St = (i: number, q: number, f: number) => readonly [string, number, number];
const defSt: St = (_i, q) => [W(0.85), 0.3 + 0.4 * (1 - q), 1];
/** Swarm with a per-dot style callback st(i, q(radius 0..1), f) → [colour, opacity, radius multiplier]. */
export const Sw: React.FC<{ x: number; y: number; r: number; t: number; e?: number; o?: number; spin?: number; st?: St }> = ({ x, y, r, t, e = 1, o = 1, spin = 1.2, st = defSt }) =>
  <g opacity={o}>{Array.from({ length: Math.round(N * c01(e)) }, (_, i) => {
    const q = Math.sqrt((i + 0.5) / N); const [px, py] = PX(i, x, y, r, t, spin); const [col, op, k] = st(i, q, FL[i]);
    if (op <= 0.01) return null; return <circle key={i} cx={px} cy={py} r={(2.2 + 1.8 * (1 - q)) * k} fill={col} opacity={op} />; })}</g>;

/** Quadratic-bezier dot stream a→b between t0 and t1 (idle flow). */
export const Stream: React.FC<{ t: number; a: readonly [number, number]; b: readonly [number, number]; t0: number; t1: number; c: string; n?: number; dur?: number; lift?: number }> = ({ t, a, b, t0, t1, c, n = 10, dur = 0.9, lift = 120 }) => {
  if (t < t0 || t > t1 + 0.5) return null; const mx = (a[0] + b[0]) / 2, my = Math.min(a[1], b[1]) - lift; const fo = 1 - rp(t, t1, 0.4);
  return <g opacity={fo}>
    <path d={`M${a[0]},${a[1]} Q${mx},${my} ${b[0]},${b[1]}`} fill="none" stroke={c} strokeOpacity={0.18} strokeWidth={1.4} strokeDasharray="3 7" />
    {Array.from({ length: n }, (_, k) => { const s = ((t - t0) / dur + k / n) % 1; const u = 1 - s; const x = u * u * a[0] + 2 * u * s * mx + s * s * b[0]; const y = u * u * a[1] + 2 * u * s * my + s * s * b[1];
      return <circle key={k} cx={x} cy={y} r={3 + 3 * Math.sin(s * Math.PI)} fill={c} opacity={0.9 * Math.sin(s * Math.PI)} />; })}</g>;
};

/** The three pills 1 · 100 · ALL (pop at `at`; `lit` = index drawn mint-filled). */
export const Pills3: React.FC<{ t: number; at: readonly [number, number, number]; cx: number; y: number; gap?: number; size?: number; lit?: number; litAt?: number; labels?: boolean; o?: number }> = ({ t, at, cx, y, gap = 250, size = 56, lit = -1, litAt = 0, labels = true, o = 1 }) => {
  const L = ["one bot", "100 bots", "all bots"]; const S = ["1", "100", "ALL"];
  return <g opacity={o}>{S.map((s, i) => { const x = cx + (i - 1) * gap; const on = rp(t, at[i] - 0.05, 0.2); const isLit = lit === i && t >= litAt;
    return <g key={s} opacity={on}>
      <g transform={`translate(${x},${y}) scale(${slamS(t, at[i]) * (isLit ? 1.12 : 1)})`}><Pill x={0} y={0} s={s} size={size} bg={isLit ? POS : "#fff"} /></g>
      {labels && <g opacity={rp(t, at[i] + 0.1, 0.3)}><Lb x={x} y={y + size * 1.55} s={L[i]} size={30} c={W(0.75)} /></g>}
      {t >= at[i] && <Rings x={x} y={y} t={t} at={at[i]} c={isLit ? POS : "#fff"} R={150} n={2} />}
    </g>; })}</g>;
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"];
const ONE = 160;

export const Cold: React.FC<{ t: number; B: Record<string, number> }> = ({ t, B }) => {
  const U = REAL.y2026;
  // ── swarm keyframes (big → mini left → big centre → faint → loop)
  const kf = (a: number[], b: number[], m: number) => a.map((v, i) => lerp(v, b[i], m));
  let P = [560, 470, 330, 1];
  P = kf(P, [250, 640, 170, 0.8], rp(t, 6.06, 0.8, EIO));
  P = kf(P, [960, 470, 340, 0.4], rp(t, 16.97, 0.9, EIO));
  P = kf(P, [960, 600, 220, 0.1], rp(t, 18.07, 0.9, EIO));
  P = kf(P, [960, 600, 220, 0.6], rp(t, B.lp1 - 0.2, 0.7, EIO));
  const loop = t >= 26.5; const S = loop ? { one: B.lp1, hun: B.lp2, all: B.lp3 } : { one: B.one, hun: B.hun, all: B.all };
  const allE = loop ? rp(t, S.all, 1.0, EIO) * 1.2 : t >= 6.0 ? 2 : rp(t, S.all, 1.1, EIO) * 1.2;
  const rip = t >= 8.2 && t < 17 ? (((t - 8.2) / 0.8) % 1) * 1.3 : -9;
  const st: St = (i, q) => {
    let col = W(0.85), op = 0.3 + 0.4 * (1 - q), k = 1;
    if (q < allE) { col = POS; op = 0.9; k = 1.25; if (Math.abs(q - rip) < 0.1) { op = 1; k = 2.1; } }
    if (i % 9 === 4 && ((t >= S.hun + (i / N) * 0.7 && !(t >= 6 && t < 26.5)) || (t >= B.top && t < 17.2))) { col = q < allE && t < 6 ? POS : "#fff"; op = 1; k = Math.max(k, 1.9); }
    if (i === ONE && t >= S.one && (t < 6 || loop)) { col = "#fff"; op = 1; k = 3.6; }
    return [col, op, k] as const;
  };
  const one = PX(ONE, P[0], P[1], P[2], t);
  const gA = loop ? rp(t, 26.5, 0.3) : 1 - rp(t, 6.0, 0.5);
  const gB = rp(t, 6.06, 0.4) * (1 - rp(t, 17.3, 0.5));
  // ── q1 counter
  const v37 = count(t, B.cnt, B.land - B.cnt, REAL.bots); const landed = t >= B.land;
  // ── tiles
  const tx = (i: number) => 700 + i * 135;
  const wp = ((t * 9) % 15) - 2.5;
  const mv = rp(t, B.avg - 0.2, 0.6, EIO); const lkx = lerp(960, 500, mv), lky = lerp(520, 150, mv), lks = lerp(2.4, 0.75, mv);
  const strip = <g opacity={gB}>
    {MONTHS.map((m, i) => { const ap = rp(t, B.nine + i * 0.11, 0.3, EZ); const op = rp(t, B.seen + i * 0.07, 0.4); const fl = c01(1 - Math.abs(i - wp) / 1.3) * 0.7 * rp(t, B.seen, 0.3) + pk(t, B.nine + i * 0.11, 0.4) * 0.8;
      return <g key={m} transform={`translate(${tx(i)},170) scale(${0.6 + 0.4 * ap})`} opacity={ap}>
        <rect x={-56} y={-50} width={112} height={100} rx={14} fill={POS} fillOpacity={0.05 + 0.1 * op + 0.25 * fl} stroke={op > 0.5 ? POS : W(0.6)} strokeWidth={2.2 + fl * 2} />
        <Lb x={0} y={11} s={m} size={34} c={op > 0.5 ? "#fff" : W(0.8)} />
        <rect x={-56 + 6} y={50 - 8} width={(112 - 12) * op} height={3} fill={POS} opacity={0.8} />
      </g>; })}
    <g opacity={rp(t, B.nine + 0.5, 0.3)}><Lb x={1240} y={262} s={REAL.unseen} size={30} c={W(0.7)} /></g>
    <TickRing x={lkx} y={lky + 20} r={lks * 95} t={t} n={48} major={6} c={t >= B.seen ? POS : W(0.6)} o={0.7} spin={20} />
    <Padlock x={lkx} y={lky} s={lks} open={rp(t, B.seen, 0.6, EZ)} c={t >= B.seen ? POS : "#fff"} />
    <g opacity={rp(t, B.seen + 0.1, 0.3)}><Pill x={lkx} y={lky + lks * 110} s="unseen" size={lks > 1.5 ? 54 : 34} /></g>
    {t >= B.seen && <Rings x={lkx} y={lky + 20} t={t} at={B.seen} c={POS} R={380} n={3} />}
    <Stream t={t} a={[250, 640]} b={[960, 420]} t0={B.nine} t1={B.avg - 0.2} c={POS} n={12} lift={100} />
    {t >= B.nine && <Rays x={tx(0)} y={190} t={t} at={B.nine} c={POS} n={14} r0={60} r1={90} />}
  </g>;
  // ── bars (one $ scale)
  const base = 830, sc = 360 / U.top100;
  const vA = count(t, B.avg, B.dollars - B.avg, U.avg); const vT = count(t, B.made, B.n93 + 0.35 - B.made, U.avgTwin); const vH = count(t, B.top, B.h2 + 0.25 - B.top, U.top100);
  const lA = B.dollars, lT = B.n93 + 0.35, lH = B.h2 + 0.25;
  const bars = <g opacity={gB * (1 - rp(t, 17.35, 0.4))}>
    <line x1={420} x2={1760} y1={base} y2={base} stroke={W(0.55)} strokeWidth={1.6} />
    {Array.from({ length: 14 }, (_, k) => <circle key={k} cx={420 + (((t * 90 + k * 96) % 1340))} cy={base} r={3} fill={W(0.5)} opacity={0.6} />)}
    {/* average bot */}
    <g opacity={rp(t, B.avg - 0.1, 0.3)}>
      <rect x={630} y={base - vA * sc} width={140} height={Math.max(0, vA * sc)} fill={POS} fillOpacity={0.18} stroke={POS} strokeWidth={2.4} />
      <g transform={`translate(700,${base - vA * sc - 34}) scale(${t >= lA ? slamS(t, lA) : 1})`}><Big x={0} y={0} s={`$${fmtN(vA)}`} size={120} c={t >= lA ? POS : "#fff"} /></g>
      <Lb x={700} y={base + 48} s="average bot" size={32} c={W(0.9)} />
      {t >= lA && <Rings x={700} y={base - vA * sc / 2} t={t} at={lA} c={POS} R={150} n={2} />}
    </g>
    {/* random twin: dashed, dim */}
    <g opacity={rp(t, B.twin - 0.1, 0.3)}>
      <line x1={930} x2={1070} y1={base} y2={base} stroke={C.peach} strokeOpacity={0.6} strokeWidth={3} strokeDasharray="8 6" strokeDashoffset={-t * 20} />
      <rect x={940} y={base - Math.max(3, vT * sc)} width={120} height={Math.max(3, vT * sc)} fill={C.peach} fillOpacity={0.4} stroke={C.peach} strokeWidth={2} strokeDasharray="8 6" />
      <g transform={`translate(1000,${base - 120}) scale(${t >= lT ? slamS(t, lT) : 1})`}><Big x={0} y={0} s={`$${fmtN(vT)}`} size={96} c={t >= lT ? "#fff" : W(0.7)} /></g>
      <Lb x={1000} y={base + 48} s="random twin" size={32} c={W(0.9)} />
      {t >= lT && <Rings x={1000} y={base} t={t} at={lT} c={C.peach} R={200} n={2} />}
    </g>
    {/* top 100 */}
    <g opacity={rp(t, B.top - 0.1, 0.3)}>
      <rect x={1330} y={base - vH * sc} width={140} height={Math.max(0, vH * sc)} fill={POS} fillOpacity={0.22} stroke={POS} strokeWidth={3} />
      <g transform={`translate(1400,${base - vH * sc - 34}) scale(${t >= lH ? slamS(t, lH) : 1})`}><Big x={0} y={0} s={`$${fmtN(vH)}`} size={130} c={t >= lH ? POS : "#fff"} /></g>
      <Lb x={1400} y={base + 48} s="top 100" size={32} c={W(0.9)} />
      {t >= lH && <><Rings x={1400} y={base - vH * sc / 2} t={t} at={lH} c={POS} R={200} n={3} /><Rays x={1400} y={base - vH * sc / 2} t={t} at={lH} c={POS} n={20} r0={110} r1={100} /></>}
    </g>
    {/* hand-off streams swarm → bars */}
    <Stream t={t} a={[300, 600]} b={[700, base - 20]} t0={B.avg} t1={lA + 0.3} c={POS} n={12} />
    <Stream t={t} a={[300, 640]} b={[1000, base - 20]} t0={B.made} t1={lT + 0.3} c={C.peach} n={8} lift={60} />
    <Stream t={t} a={[300, 560]} b={[1400, base - 20]} t0={B.top} t1={lH + 0.3} c={POS} n={16} lift={220} />
    {/* scanning highlight sweeping the axis */}
    <line x1={420 + ((t * 700) % 1340)} x2={420 + ((t * 700) % 1340)} y1={base - 30} y2={base + 8} stroke={POS} strokeOpacity={0.5} strokeWidth={3} />
    <circle cx={250} cy={640} r={196 + 6 * Math.sin(t * 3)} fill="none" stroke={C.peach} strokeOpacity={0.5 * rp(t, B.twin, 0.3)} strokeWidth={2} strokeDasharray="9 9" strokeDashoffset={-t * 25} />
  </g>;
  // ── A-phase (counter + pills + rings)
  const aEl = <g opacity={gA}>
    <TickRing x={560} y={470} r={380} t={t} n={100} major={10} c={W(0.35)} o={0.6} spin={5} />
    {Array.from({ length: 100 }, (_, k) => { const lit = rp(t, S.hun + k * 0.008, 0.2); const a = (k / 100) * Math.PI * 2 + t * 0.12; const rr = 410; const cx = (loop ? P[0] : 560) + Math.cos(a) * (loop ? P[2] * 1.2 : rr), cy = (loop ? P[1] : 470) + Math.sin(a) * (loop ? P[2] * 1.2 : rr);
      return lit > 0 ? <circle key={k} cx={cx} cy={cy} r={5 + 3 * lit * Math.sin(t * 5 + k)} fill={TEAL} opacity={0.4 + 0.5 * lit} /> : null; })}
    {!loop && <g>
      <g opacity={rp(t, B.cnt - 0.05, 0.2)} transform={`translate(1370,340) scale(${landed ? slamS(t, B.land) : 1})`}><Big x={0} y={0} s={fmtN(v37)} size={130} c={landed ? POS : "#fff"} /></g>
      <g opacity={rp(t, B.trading, 0.3)}><Pill x={1370} y={450} s="trading bots" size={34} /></g>
      {t >= B.land && <><Rings x={560} y={470} t={t} at={B.land} c={POS} R={520} n={4} /><Rays x={560} y={470} t={t} at={B.land} c={POS} n={24} r0={330} r1={150} /></>}
      {t >= B.bots && <Rings x={1370} y={450} t={t} at={B.bots} c="#fff" R={200} n={2} />}
      {/* q2: line from ONE dot to pill 1 */}
      {t >= B.one && <g>
        <circle cx={one[0]} cy={one[1]} r={20 + 4 * Math.sin(t * 6)} fill="none" stroke="#fff" strokeWidth={2} />
        <Rings x={one[0]} y={one[1]} t={t} at={B.one} c="#fff" R={120} n={3} /><Rings x={one[0]} y={one[1]} t={t} at={B.follow} c={POS} R={160} n={2} />
        <line x1={one[0]} y1={one[1]} x2={lerp(one[0], 1190, rp(t, B.one, 0.5, EIO))} y2={lerp(one[1], 690, rp(t, B.one, 0.5, EIO))} stroke="#fff" strokeOpacity={0.6} strokeWidth={1.8} strokeDasharray="4 6" strokeDashoffset={-t * 30} />
      </g>}
      {t >= B.hun && <Rings x={560} y={470} t={t} at={B.hun} c={TEAL} R={460} n={3} />}
      {t >= B.all && <><Rings x={560} y={470} t={t} at={B.all} c={POS} R={540} n={3} /><Rays x={560} y={470} t={t} at={B.all} c={POS} n={30} r0={330} r1={190} /></>}
      {t >= B.them && <Rings x={560} y={470} t={t} at={B.them} c="#fff" R={560} n={3} />}
    </g>}
    <Pills3 t={t} at={loop ? [B.lp1, B.lp2, B.lp3] : [B.one, B.hun, B.all]} cx={loop ? 960 : 1420} y={loop ? 850 : 690} gap={loop ? 300 : 240} labels={!loop} size={loop ? 56 : 54} lit={loop ? 2 : 2} litAt={loop ? B.lp3 : B.all} />
  </g>;
  // ── q9 pills + ?
  const q9 = <g opacity={rp(t, 16.97, 0.3) * (1 - rp(t, 18.2, 0.4))}>
    <Pills3 t={t} at={[16.97 + 0.1, 17.35, 17.7]} cx={960} y={800} gap={300} size={58} labels={false} />
    <QMark t={t} x={960} y={440} size={340} at={B.who} fs={false} />
  </g>;
  // ── o-phase promises
  const on = [B.o1, B.o2, B.o3, B.o4]; const xs = [330, 750, 1170, 1590];
  const m = rp(t, B.lp1 - 0.3, 0.7, EIO); const scl = lerp(1, 0.6, m); const yc = lerp(470, 150, m);
  const oVis = rp(t, B.o1 - 0.05, 0.3);
  const act = t < B.o2 ? 0 : t < B.o3 ? 1 : t < B.o4 ? 2 : 3;
  const slot = (i: number) => {
    if (t < on[i]) return <g key={i} opacity={0.3 * oVis} transform={`translate(${xs[i]},470)`}><circle r={128} fill="none" stroke={W(0.5)} strokeWidth={1.6} strokeDasharray="4 9" strokeDashoffset={-t * 10} /><text y={-160} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={40} fontWeight={300}>{i + 1}</text></g>;
    const ap = rp(t, on[i], 0.45, EZ); const cur = i === act && t < B.lp1 ? 1 : 0; const dim = cur ? 1 : 0.5; const s = (0.7 + 0.3 * ap) * (cur ? 1.1 : 1);
    const ring = <g><circle r={128} fill="rgba(4,9,13,0.55)" stroke={cur ? POS : W(0.3)} strokeWidth={cur ? 3 : 1.5} />
      <TickRing x={0} y={0} r={142} t={t} n={60} major={6} c={cur ? POS : W(0.3)} o={cur ? 0.8 : 0.3} spin={cur ? 12 : 4} /></g>;
    let icon: React.ReactNode = null;
    if (i === 0) { const pulse = Math.max(pk(t, B.o1n, 0.5), pk(t, B.o1m, 0.5));
      icon = <g>{Array.from({ length: 9 }, (_, k) => { const w = ((t * 8) % 13) - 2; const f = c01(1 - Math.abs(k - w) / 1.4) * 0.8 + pulse; const x = -45 + (k % 3) * 45, y = -45 + Math.floor(k / 3) * 45;
        return <rect key={k} x={x - 17} y={y - 17} width={34} height={34} rx={6} fill={POS} fillOpacity={0.08 + 0.5 * c01(f)} stroke={POS} strokeWidth={2 + 1.5 * c01(f)} />; })}</g>; }
    if (i === 1) icon = <g><g transform="translate(0,26)"><Crown x={0} y={0} t={t} size={44} e={ap} /></g>
      <g transform={`translate(0,84) scale(${slamS(t, B.o2n)})`}><Lb x={0} y={0} s="#1" size={44} c={GOLD} /></g>
      {Array.from({ length: 6 }, (_, k) => { const a = t * 1.2 + (k / 6) * Math.PI * 2; return <circle key={k} cx={Math.cos(a) * 98} cy={26 + Math.sin(a) * 98} r={3.5} fill={GOLD} opacity={0.6} />; })}
      {t >= B.o2r && <Rays x={0} y={26} t={t} at={B.o2r} c={GOLD} n={14} r0={60} r1={50} />}</g>;
    if (i === 2) { const dsh = rp(t, B.o3e, 0.6, EZ);
      icon = <g opacity={dsh}>
        <line x1={-80} x2={80} y1={32} y2={32} stroke={W(0.45)} strokeWidth={1.6} />
        {Array.from({ length: 9 }, (_, k) => <line key={k} x1={-80 + k * 20} x2={-80 + k * 20} y1={26 + 3 * Math.sin(t * 2 + k)} y2={38} stroke={W(0.3)} />)}
        <rect x={-72} y={-26} width={144} height={52} rx={26} fill={C.peach} fillOpacity={0.08 + 0.04 * Math.sin(t * 2.4)} stroke={C.peach} strokeWidth={2.6} strokeDasharray="10 7" strokeDashoffset={-t * 16} />
        <rect x={-30} y={-12} width={60} height={24} rx={12} fill="none" stroke={W(0.5)} strokeWidth={1.4} strokeDasharray="4 6" />
        </g>; }
    if (i === 3) { const sl = rp(t, B.o4p, B.o4o - B.o4p, EIO); const off = lerp(-76, 0, sl); const click = t >= B.o4o; const code = rp(t, B.o4c - 0.3, 0.3); const stk = rp(t, B.o4c, 0.3, EIO);
      icon = <g>
        <circle cx={34} cy={0} r={54} fill="none" stroke={click ? POS : "#fff"} strokeWidth={2.6} />
        <line x1={24} x2={24} y1={-20} y2={20} stroke="#fff" strokeOpacity={0.6} strokeWidth={4} /><line x1={46} x2={46} y1={-20} y2={20} stroke="#fff" strokeOpacity={0.6} strokeWidth={4} />
        <g transform={`translate(${off},0)`}><rect x={-100} y={-34} width={62} height={68} rx={14} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.6} />
          <line x1={-38} x2={14} y1={-20} y2={-20} stroke="#fff" strokeWidth={5} strokeLinecap="round" /><line x1={-38} x2={14} y1={20} y2={20} stroke="#fff" strokeWidth={5} strokeLinecap="round" /></g>
        {click && <Rings x={34} y={0} t={t} at={B.o4o} c={POS} R={160} n={3} />}
        <g opacity={code}><text x={0} y={-76} textAnchor="middle" fill="#fff" fontFamily={display} fontWeight={300} fontSize={40}>{"</>"}</text>
          <line x1={-34} y1={-60} x2={lerp(-34, 34, stk)} y2={lerp(-60, -92, stk)} stroke={C.peach} strokeWidth={5} strokeLinecap="round" /></g></g>; }
    return <g key={i} opacity={ap * (cur ? 1 : lerp(0.55, 0.7, m))} transform={`translate(${xs[i]},470) scale(${s})`}>
      {ring}{icon}
      <text y={-160} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={40} fontWeight={300} opacity={dim}>{i + 1}</text>
      <g opacity={1 - m}><text y={190} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={30}>{PROMISES3[i]}</text></g>
      {t >= on[i] && <Rings x={0} y={0} t={t} at={on[i]} c={POS} R={230} n={3} />}
    </g>;
  };
  const oEl = <g opacity={oVis}>
    <g transform={`translate(960,${yc}) scale(${scl}) translate(-960,-470)`}>{[0, 1, 2, 3].map(slot)}</g>
    {t >= B.o3 && <EstimateTag x={960 + 210 * scl} y={yc + 250 * scl} t={t} e={rp(t, B.o3e, 0.4)} size={34} />}
  </g>;
  const loopEl = <g opacity={rp(t, B.lp1 - 0.05, 0.3)}>
    <QMark t={t} x={960} y={570} size={280} at={B.lp1} fs={false} />
  </g>;
  // ── ambient motes + sparks keyed to words
  const motes = Array.from({ length: 36 }, (_, k) => { const R = rng(k + 3); const x0 = 80 + R() * 1760, sp = 14 + R() * 30, y0 = R() * 1000; return <circle key={k} cx={x0 + 20 * Math.sin(t * 0.7 + k)} cy={(((y0 - t * sp) % 1000) + 1000) % 1000 + 40} r={1.6 + R() * 1.6} fill={k % 3 ? W(0.5) : POS} opacity={0.22 + 0.18 * Math.sin(t * 2 + k)} />; });
  const bursts: [number, number, number, string, number][] = [
    [B.o1n, 330, 470, POS, 260], [B.o1m, 330, 470, "#fff", 300], [B.o2n, 750, 470, GOLD, 260], [B.o2r, 750, 470, GOLD, 320], [B.o3e + 0.3, 1170, 470, C.peach, 260], [B.o3n, 1170, 470, "#fff", 260],
    [B.o4c, 1590, 470, C.peach, 260], [B.o4n, 1590, 470, POS, 300],
  ];
  return <Svg>
    <TickRing x={960} y={540} r={520} t={t} n={140} major={14} c={W(0.2)} o={0.5} spin={-3} />
    {motes}
    <Sw x={P[0]} y={P[1]} r={P[2]} t={t} e={rp(t, 0, 1.3, EIO)} o={P[3]} st={st} />
    {aEl}{strip}{bars}{q9}{oEl}{loopEl}
    {bursts.map(([at, x, y, c, R], k) => t >= at && t < at + 1 ? <Rings key={k} x={x} y={y} t={t} at={at} c={c} R={R} n={2} /> : null)}
  </Svg>;
};
void GOLD;
