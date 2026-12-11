// CONGRESS v1 · 01_cold — the promise: "31.5 %/yr from copying one politician — when it went public. The S&P made 14.2. Nancy Pelosi.
// I copied all of Congress: 33,286 trades, 238 politicians." Then the 4 promises and "?" (her? / copy it?).
// Printed numbers: 31.5 / 14.2 (SRC.open.pelosi / .sp), 45 (SRC.data.deadline), 33,286 (SRC.open.trades), 238 (SRC.open.politicians). Nothing negative, no loss framing.
import React from "react";
import { Svg, Lb, Big, Pill, Glow, W, rp, lerp, c01, EZ, EIO, GOLD, POS, C, display, Link, Pulse, TickRing, fmtN, Capitol, Clock45, PhotoRing, Filing } from "../motifs";
import { QMark } from "../story";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { Pop, Halo, back, drift } from "../../knew/figs/01";
import { SRC } from "../data";

const O = SRC.open;
const p1 = (v: number) => `${(Math.round(v * 10) / 10).toFixed(1)}%`;
const roll = (t: number, at: number, d: number, to: number) => (t < at ? 0 : t >= at + d ? to : lerp(0, to, rp(t, at, d, EIO)));

/** The anonymous politician: an empty ring with a dashed head-and-shoulders outline (no face, no name). */
export const Silhouette: React.FC<{ x: number; y: number; r: number; t: number; o?: number; c?: string; q?: boolean }> = ({ x, y, r, t, o = 1, c = W(0.75), q = false }) => <g opacity={o}>
  <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.55)" stroke={c} strokeWidth={2.2} />
  <TickRing x={x} y={y} r={r + 14} t={t} n={60} major={5} c={W(0.3)} spin={-5} />
  {!q && <g opacity={0.6}>
    <circle cx={x} cy={y - r * 0.2} r={r * 0.27} fill="none" stroke={W(0.6)} strokeWidth={1.8} strokeDasharray="5 6" />
    <path d={`M${x - r * 0.55},${y + r * 0.7} C${x - r * 0.55},${y + r * 0.12} ${x + r * 0.55},${y + r * 0.12} ${x + r * 0.55},${y + r * 0.7}`} fill="none" stroke={W(0.6)} strokeWidth={1.8} strokeDasharray="5 6" />
  </g>}
  {q && <text x={x} y={y + r * 0.36} textAnchor="middle" fill={C.peach} fontFamily={display} fontWeight={300} fontSize={r * 1.05}>?</text>}
  <circle cx={x + Math.cos(t * 1.7 + 1) * (r + 30)} cy={y + Math.sin(t * 1.7 + 1) * (r + 30)} r={5} fill={c} />
</g>;

/** One rate ray from a common origin (a RATE, not a path): slope ∝ %/yr (maxV 40). Returns the tip. */
const tipOf = (x0: number, y0: number, v: number, dx: number) => { const k = (v / 40) * 1.15; return [x0 + dx, y0 - dx * k] as const; };
const Ray: React.FC<{ t: number; x0: number; y0: number; v: number; dx: number; e: number; c: string }> = ({ t, x0, y0, v, dx, e, c }) => {
  const [tx, ty] = tipOf(x0, y0, v, dx); if (e <= 0) return null; const ph = ((t * 0.7) % 1);
  return <g><Glow d={`M${x0},${y0} L${tx},${ty}`} c={c} sw={2.6} e={e} />
    <circle cx={lerp(x0, tx, e)} cy={lerp(y0, ty, e)} r={9} fill={c} />
    {e >= 1 && <circle cx={lerp(x0, tx, ph)} cy={lerp(y0, ty, ph)} r={5} fill={c} opacity={0.8} />}</g>;
};
const Axes: React.FC<{ x0: number; y0: number; w: number; h: number; e: number }> = ({ x0, y0, w, h, e }) => <g opacity={e}>
  <line x1={x0} x2={x0 + w * e} y1={y0} y2={y0} stroke={W(0.35)} strokeWidth={1.4} />
  <line x1={x0} x2={x0} y1={y0} y2={y0 - h * e} stroke={W(0.2)} strokeWidth={1.2} strokeDasharray="2 8" />
  {Array.from({ length: 6 }, (_, i) => <line key={i} x1={x0 + (i + 1) * (w / 6)} x2={x0 + (i + 1) * (w / 6)} y1={y0} y2={y0 + 10} stroke={W(0.35)} strokeWidth={1.2} />)}
</g>;

// ── q1 → q2b · SLAM: the hero slot slams in (mint rings), the mint ray draws on "percent", 31.5 % ROLLS from q1b and lands; "per year" on "year";
// q2 whoosh+shutter: the anonymous politician ring flies in; "copying" link; q2b pop "one politician".  b = [percent, q1b, year, q2, copying, one, politician]
export const O1Hook: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bPct, bRoll, bYear, bQ2, bCopy, bOne, bPol] = b; const HX = 960, HY = 420;
  const sl = slam(t, 0); const sc = sl > 0 ? lerp(1, 1.14, (sl - 1) / 1.2) : 1; const land = bRoll + 0.8;
  const v = roll(t, bRoll, 0.8, O.pelosi); const fx = lerp(2150, 1630, rp(t, bQ2, 0.4, EZ)); const flash = t >= bQ2 + 0.3 ? 1 - rp(t, bQ2 + 0.3, 0.3) : 0;
  return <Svg>
    <Capitol t={t} x={960} y={850} s={0.8} e={rp(t, 0, 1.6)} o={0.3} />
    <Halo x={HX} y={HY} t={t} at={0} c={POS} r0={330} R={300} />
    <Rays x={HX} y={HY} t={t} at={0} c={POS} n={20} r0={300} r1={160} />
    {/* the rate ray (31.5 %/yr) */}
    <Axes x0={130} y0={860} w={430} h={360} e={rp(t, 0.1, 0.5)} />
    <Ray t={t} x0={130} y0={860} v={O.pelosi} dx={400} e={rp(t, bPct, 0.8, EIO)} c={POS} />
    <Lb x={150} y={470} s="%/yr" size={30} c={POS} a="start" o={rp(t, bYear, 0.3)} />
    {/* hero slot */}
    <g transform={`translate(${HX},${HY}) scale(${sc}) translate(${-HX},${-HY})`}>
      <TickRing x={HX} y={HY} r={320} t={t} n={120} major={10} c={W(0.4)} spin={3} e={rp(t, 0, 0.6)} />
      <circle cx={HX} cy={HY} r={300} fill="none" stroke={POS} strokeOpacity={0.35 + 0.15 * Math.sin(t * 3)} strokeWidth={1.6} pathLength={1} strokeDasharray={`${rp(t, 0, 0.5)} 1`} />
      <Big x={HX} y={HY + 70} s={p1(v)} size={200} c={t < bRoll ? W(0.35) : POS} />
    </g>
    {t >= land && <Halo x={HX} y={HY} t={t} at={land} c={POS} r0={330} R={160} />}
    <Pop x={HX} y={620} t={t} at={bYear - 0.05}><Pill x={HX} y={620 + drift(t, 0, 3)} s="per year" size={40} /></Pop>
    {/* q2 · the anonymous politician flies in (shutter flash), linked by "copying" */}
    {t >= bQ2 && <g>
      <Silhouette x={fx} y={400} r={120} t={t} />
      {flash > 0 && <circle cx={fx} cy={400} r={120} fill="#fff" opacity={0.7 * flash} />}
      <Link x1={1490} y1={400} x2={1300} y2={410} t={t} at={bCopy} d={0.4} c={POS} />
      <Lb x={1395} y={360} s="copying" size={30} c={POS} o={rp(t, bCopy, 0.3)} />
      <Pop x={1630} y={600} t={t} at={bOne - 0.05}><Pill x={1630} y={600 + drift(t, 2, 3)} s="one politician" size={40} /></Pop>
      {t >= bOne && <Pulse x={1630} y={400} t={t} at={bOne} c="#fff" R={220} n={2} />}
      <TickRing x={1630} y={400} r={160} t={t} n={90} major={9} c={POS} spin={8} e={rp(t, bPol, 0.6)} o={0.7} />
    </g>}
  </Svg>;
};

// ── q3 → q4b · RISER→VERDICT: the 45-day clock stamps in (white rings); "traded" mint pill on the trade dot; q4 the coral delay arc sweeps the 45 days;
// q4b IMPACT: the white "public" dot lands, "public" pill, and the 31.5 %/yr re-lights from it.  b = [when, traded, q4, went, q4b]
export const O2Clock: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [, bTraded, bQ4, , bPub] = b; const sl = slam(t, 0); const sc = sl > 0 ? lerp(1, 1.12, (sl - 1) / 1.2) : 1; const CX = 960, CY = 480;
  const lit = rp(t, bPub + 0.25, 0.3);
  return <Svg>
    <Rings x={CX} y={CY} t={t} at={0} c="#fff" R={560} n={4} />
    <g transform={`translate(${CX},${CY}) scale(${sc}) translate(${-CX},${-CY})`}>
      <Clock45 t={t} x={CX} y={CY} r={250} day={SRC.data.deadline} at={bQ4} d={bPub - bQ4} e={rp(t, 0, 0.7)} pub={bPub} label={`${SRC.data.deadline} days`} size={36} />
    </g>
    {/* the politician (no face) → traded */}
    <Silhouette x={280} y={480} r={90} t={t} o={0.55 + 0.45 * rp(t, bTraded, 0.3)} />
    <Pop x={620} y={220} t={t} at={bTraded - 0.05}><Pill x={620} y={220 + drift(t, 0, 3)} s="traded" bg={POS} size={40} /></Pop>
    <Link x1={330} y1={400} x2={560} y2={250} t={t} at={bTraded} d={0.35} c={POS} bend={-0.1} />
    <Link x1={700} y1={225} x2={935} y2={262} t={t} at={bTraded + 0.1} d={0.35} c={POS} />
    {/* went public → the copy */}
    <Pop x={1300} y={220} t={t} at={bPub - 0.03}><Pill x={1300} y={220 + drift(t, 1, 3)} s="public" size={44} /></Pop>
    {t >= bPub && <Rings x={CX} y={CY - 210} t={t} at={bPub} c="#fff" R={380} n={3} />}
    <Link x1={985} y1={262} x2={1215} y2={226} t={t} at={bPub} d={0.3} c="#fff" />
    <Link x1={1390} y1={245} x2={1600} y2={420} t={t} at={bPub + 0.2} d={0.35} c={POS} bend={-0.15} />
    <g opacity={0.4 + 0.6 * lit}>
      <Big x={1640} y={540} s={p1(O.pelosi)} size={110} c={POS} />
      <Lb x={1640} y={600} s="per year" size={30} c={W(0.75)} />
      <TickRing x={1640} y={505} r={170} t={t} n={72} major={6} c={POS} spin={-4} o={0.5} />
    </g>
    {t >= bPub + 0.25 && <Pulse x={1640} y={505} t={t} at={bPub + 0.25} c={POS} R={200} n={2} />}
  </Svg>;
};

// ── q5 → q6b · PILL UP: gold S&P ray + "S&P 500" pill rise; q5b 14.2 % ROLLS and lands beside the mint 31.5 %.
// q6 "Her name?": the empty ring grows with a "?" and a blank name slot; q6b riser→SHUTTER+heavy+ding: Nancy Pelosi's portrait lands, link to 31.5 %.
// b = [s, q5b, fourteen, q6, name, q6b, pelosi]
export const O3Fan: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [, bRoll, bFt, bQ6, bName, bQ6b, bPel] = b; const X0 = 140, Y0 = 820, DX = 680;
  const [mx, my] = tipOf(X0, Y0, O.pelosi, DX), [gx, gy] = tipOf(X0, Y0, O.sp, DX);
  const g = roll(t, bRoll, 0.8, O.sp); const pu = rp(t, 0, 0.45, EZ); const PX = 1500, PY = 420;
  const grow = rp(t, bQ6, 0.5, EZ); const charge = rp(t, bQ6b - 0.8, 0.8, EIO) * (t < bQ6b ? 1 : 0); const flash = t >= bQ6b ? 1 - rp(t, bQ6b, 0.35) : 0;
  return <Svg>
    <Axes x0={X0} y0={Y0} w={DX + 40} h={640} e={1} />
    <Lb x={X0 + DX + 40} y={Y0 + 46} s="per year" size={28} c={W(0.55)} a="end" />
    <Ray t={t} x0={X0} y0={Y0} v={O.pelosi} dx={DX} e={rp(t, -0.3, 0.5)} c={POS} />
    <Big x={mx + 30} y={my + 30} s={p1(O.pelosi)} size={110} c={POS} a="start" />
    <Ray t={t} x0={X0} y0={Y0} v={O.sp} dx={DX} e={rp(t, 0, 0.7, EIO)} c={GOLD} />
    <g opacity={rp(t, bRoll - 0.1, 0.2)}><Big x={gx + 30} y={gy + 30} s={p1(g)} size={110} c={GOLD} a="start" /></g>
    {t >= bRoll + 0.8 && <Halo x={gx + 170} y={gy} t={t} at={bRoll + 0.8} c={GOLD} r0={170} R={120} />}
    {t >= bFt && <Pulse x={gx} y={gy} t={t} at={bFt} c={GOLD} R={160} n={2} />}
    <Pill x={gx + 170} y={lerp(760, gy + 80, pu) + drift(t, 1, 3)} s="S&P 500" bg={GOLD} size={36} o={pu} />
    {/* her name */}
    {t < bQ6b + 0.1 && <g transform={`translate(${PX},${PY}) scale(${lerp(0.65, 1, grow)}) translate(${-PX},${-PY})`}>
      <Silhouette x={PX} y={PY} r={170} t={t} o={lerp(0.35, 1, grow)} q={t >= bQ6} />
      {charge > 0 && <circle cx={PX} cy={PY} r={170 + 30 * charge} fill="none" stroke="#fff" strokeOpacity={0.6 * charge} strokeWidth={2 + 5 * charge} pathLength={1} strokeDasharray={`${charge} 1`} />}
    </g>}
    {t >= bName && t < bQ6b + 0.2 && <rect x={PX - 180} y={PY + 200} width={360} height={64} rx={32} fill="none" stroke={W(0.6)} strokeWidth={2} strokeDasharray="8 8" opacity={rp(t, bName, 0.25)} />}
    <PhotoRing t={t} slug="nancy-pelosi" name="Nancy Pelosi" x={PX} y={PY} r={170} at={bQ6b - 0.05} c="#fff" size={40} />
    {flash > 0 && <circle cx={PX} cy={PY} r={175} fill="#fff" opacity={0.85 * flash} />}
    {t >= bQ6b && <Halo x={PX} y={PY} t={t} at={bQ6b} c="#fff" r0={190} R={260} />}
    <Link x1={1330} y1={360} x2={mx + 340} y2={my - 10} t={t} at={bPel} d={0.4} c={POS} bend={0.15} />
    {t >= bPel && <Pulse x={PX} y={PY} t={t} at={bPel} c={POS} R={260} n={2} />}
  </Svg>;
};

/** 238 small rings on two ellipses (one per politician in the dataset — exactly SRC.open.politicians). */
const RING238 = (() => { const n = O.politicians, h = Math.ceil(n / 2); return Array.from({ length: n }, (_, i) => { const outer = i >= h; const k = outer ? i - h : i; const m = outer ? n - h : h;
  const a = -Math.PI / 2 + ((k + (outer ? 0.5 : 0)) / m) * Math.PI * 2; const rx = outer ? 455 : 405, ry = outer ? 300 : 258; return [960 + Math.cos(a) * rx, 470 + Math.sin(a) * ry, i] as const; }); })();

// ── q7 → q9b · TRANSITION + PUNCH: the camera pulls back — Pelosi's ring shrinks to the top, the Capitol lands (q7b); "all of Congress".
// q8 33,286 trades ROLL (1.6 s) with a dot lattice filling; q9 pop_bubble_multi: 238 rings pop around the dome; q9b ding "politicians".
// b = [copied, q7b, congress, q8, trades, q9, thirty-eight, q9b]
export const O4Congress: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bCop, bQ7b, bCong, bQ8, bTr, bQ9, , bQ9b] = b; const pull = rp(t, 0, 0.7, EZ);
  const cs = slam(t, bQ7b); const ck = cs > 0 ? lerp(1, 1.1, (cs - 1) / 1.2) : 1;
  const n33 = roll(t, bQ8, 1.6, O.trades); const fill = rp(t, bQ8, 1.6, EIO); const n238 = Math.round(roll(t, bQ9, 0.75, O.politicians));
  const ding = t >= bQ9b ? 1 - rp(t, bQ9b, 0.6) : 0;
  return <Svg>
    {/* orbit of Congress */}
    <ellipse cx={960} cy={470} rx={430} ry={279} fill="none" stroke={W(0.4)} strokeWidth={1.6} strokeDasharray="3 9" opacity={rp(t, bCop, 0.6)} />
    <TickRing x={960} y={470} r={250} t={t} n={120} major={10} c={W(0.35)} spin={-3} e={rp(t, 0.05, 0.8)} />
    {Array.from({ length: 6 }, (_, k) => { const a = -Math.PI / 2 + (k + 0.5) * (Math.PI / 3); return <Link key={k} x1={960} y1={150} x2={960 + Math.cos(a) * 430} y2={470 + Math.sin(a) * 279} t={t} at={bCop + k * 0.08} d={0.5} c={POS} o={0.6 * (1 - rp(t, bQ9, 0.5))} />; })}
    <g transform={`translate(960,620) scale(${ck}) translate(-960,-620)`}><Capitol t={t} x={960} y={620} s={0.75} e={rp(t, 0, 0.9)} o={0.5 + 0.4 * rp(t, bQ7b - 0.05, 0.2)} /></g>
    {t >= bQ7b && <Rings x={960} y={520} t={t} at={bQ7b} c="#fff" R={520} n={3} />}
    {RING238.map(([x, y, i]) => { const at = bQ9 + (i / O.politicians) * 0.85; const s = back(t, at, 0.3); if (s <= 0) return null;
      return <circle key={i} cx={x} cy={y + Math.sin(t * 2 + i * 0.37) * 2} r={6.5 * s} fill={ding > 0 ? POS : "rgba(4,9,13,0.6)"} fillOpacity={ding > 0 ? 0.3 + 0.7 * ding : 1} stroke={ding > 0.5 ? POS : W(0.8)} strokeWidth={1.6} />; })}
    {t >= bQ9b && <Pulse x={960} y={470} t={t} at={bQ9b} c={POS} R={420} n={2} />}
    {/* Pelosi's ring pulls back to the top of the orbit */}
    <g transform={`translate(960,${lerp(420, 110, pull)}) scale(${lerp(1, 0.3, pull)})`}><PhotoRing t={t + 1} slug="nancy-pelosi" name="Nancy Pelosi" x={0} y={0} r={170} at={0} c="#fff" pill={false} /></g>
    <Pop x={960} y={850} t={t} at={bCop}><Pill x={960} y={850 + drift(t, 0, 3)} s={t >= bCong - 0.05 ? "all of Congress" : "I copied"} size={40} /></Pop>
    {/* 33,286 trades */}
    <g opacity={rp(t, bQ8 - 0.05, 0.2)}>
      <Big x={300} y={450} s={fmtN(Math.round(n33))} size={120} c="#fff" />
      {Array.from({ length: 160 }, (_, i) => { const cx = 120 + (i % 16) * 24, cy = 580 + Math.floor(i / 16) * 24; const on = i / 160 < fill;
        return <circle key={i} cx={cx} cy={cy} r={on ? 4 + 0.8 * Math.sin(t * 3 + i) : 2} fill={on ? "#fff" : W(0.2)} opacity={on ? 0.85 : 1} />; })}
      {t >= bQ8 + 1.6 && <Halo x={300} y={410} t={t} at={bQ8 + 1.6} c="#fff" r0={200} R={120} />}
    </g>
    <Pop x={300} y={508} t={t} at={bTr - 0.05}><Pill x={300} y={508} s="trades" size={34} /></Pop>
    {/* 238 politicians */}
    <g opacity={rp(t, bQ9 - 0.05, 0.2)}><Big x={1660} y={450} s={`${n238}`} size={130} c={POS} /></g>
    {t >= bQ9 + 0.75 && <Halo x={1660} y={410} t={t} at={bQ9 + 0.75} c={POS} r0={150} R={120} />}
    <Pop x={1660} y={520} t={t} at={bQ9b - 0.05}><Pill x={1660} y={520 + drift(t, 2, 3)} s="politicians" size={36} /></Pop>
  </Svg>;
};

// ── o1 → o3 · the four promises (one spec): icons rise (pill_up), a mint focus ring glides to the current promise, hit rings on each spoken key word.
// b = [who, o1b, o2, one, o2b, o3, pelosis, o3b]
export const O5Promise: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const xs = [330, 750, 1170, 1590]; const [bWho, bO1b, bO2, bOne, bO2b, bO3, bPel, bO3b] = b;
  const fx = t < bO2 ? xs[0] : t < bO3 ? lerp(xs[0], xs[1], rp(t, bO2, 0.45, EZ)) : lerp(xs[1], xs[2], rp(t, bO3, 0.45, EZ));
  const hits = [bWho, bO1b, bOne, bO2b, bPel, bO3b]; const hx = [0, 0, 1, 1, 2, 2];
  return <Svg>
    <Capitol t={t} x={960} y={1010} s={0.7} o={0.22} />
    <circle cx={fx} cy={470} r={150 + 4 * Math.sin(t * 3)} fill="none" stroke={POS} strokeWidth={2.4} opacity={rp(t, bWho - 0.2, 0.3)} />
    <TickRing x={fx} y={470} r={168} t={t} n={72} major={6} c={POS} spin={10} o={0.5 * rp(t, bWho - 0.2, 0.3)} />
    {hits.map((h, i) => <Rings key={i} x={xs[hx[i]]} y={470} t={t} at={h} c={i % 2 ? POS : C.peach} R={260} n={3} />)}
    {[bO2, bO3].map((h, i) => <Link key={i} x1={xs[i] + 140} y1={470} x2={xs[i + 1] - 140} y2={470} t={t} at={h - 0.1} d={0.35} c={POS} />)}
  </Svg>;
};

// ── loop · "Is it her? Or can you copy it?" — the "?" between her ring (on "her") and a filing (on "copy"; the amount cell lights on "it").
// b = [her, or, can, copy, it]
export const O6Loop: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bHer, bOr, , bCopy, bIt] = b;
  return <Svg>
    <Capitol t={t} x={960} y={1000} s={0.75} o={0.25} />
    <QMark t={t} x={960} y={430} size={300} fs={false} />
    <PhotoRing t={t} slug="nancy-pelosi" name="her?" x={360} y={420} r={140} at={bHer - 0.1} c="#fff" size={40} />
    <Link x1={520} y1={420} x2={760} y2={430} t={t} at={bHer} d={0.35} c="#fff" />
    <Link x1={1160} y1={430} x2={1340} y2={430} t={t} at={bOr} d={0.4} c={POS} />
    <Pop x={1600} y={430} t={t} at={bCopy - 0.1}><Filing t={t - bCopy + 0.3} x={1600} y={430} s={0.55} hi={rp(t, bIt, 0.3)} only={[1, 4]} /></Pop>
    <Pop x={1600} y={640} t={t} at={bCopy}><Pill x={1600} y={640} s="copy it?" bg={POS} size={40} /></Pop>
    {t >= bIt && <Pulse x={1600} y={430} t={t} at={bIt} c={POS} R={260} n={2} />}
  </Svg>;
};
void c01;
