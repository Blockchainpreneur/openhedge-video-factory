// BOTS v3 · 07_estimates — native figures. EVERYTHING here is an ESTIMATE (desk calculation, no bot was run): drawn ONLY as ranges (Band7 = copy of EstBand with
// separate axis/growth controls), EstimateTag visible in every figure that shows a band, the 0–34% band dashed with its EMPTY "trade counts: not published" slot,
// the 9-month REAL card in its own panel (never on a band axis). Numbers: data.ts EST / REAL + narration only.
import React from "react";
import { Svg, Lb, Big, Pill, Glow, dr, count, Swarm, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display } from "../../bots/motifs";
import { QMark } from "../../bots/story";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, Strike, fmtN } from "../../exits1/figs/01";
import { OHMark } from "../../exits1/figs/11";
import { EstimateTag } from "../story";
import { EST, REAL } from "../data";

type B = Record<string, number>;
const pop = (t: number, at: number) => (t < at ? 0.9 : 0.88 + 0.12 * slam(t, at));
const fU = (v: number) => `$${fmtN(v)}`;
const fP = (v: number) => `${Math.round(v)}%`;
export const Tag7: React.FC<{ t: number; x?: number; y?: number; at?: number; size?: number }> = ({ t, x = 1660, y = 96, at = 0, size = 30 }) => <EstimateTag x={x} y={y} t={t} e={rp(t, at, 0.4)} size={size} />;

/** Copy of EstBand with independent controls: o = frame opacity, g = growth of the hi end (0..1, hi label counts with it), loO = lo label opacity,
 *  midShown = animated mid value (the tick sits at `mid`), midO = mid opacity. A RANGE only: never a bar from the axis origin. */
export const Band7: React.FC<{ x: number; y: number; w: number; t: number; o?: number; g: number; lo: number; hi: number; axisMin: number; axisMax: number; fmt: (v: number) => string; col?: string; dashed?: boolean; h?: number;
  label?: string; fs?: number; axis?: boolean; mid?: number; midShown?: number; midO?: number; midLabel?: string; loO?: number; hiO?: number; axLab?: boolean }> =
  ({ x, y, w, t, o = 1, g, lo, hi, axisMin, axisMax, fmt, col = C.peach, dashed = false, h = 74, label, fs = 46, axis = true, mid, midShown, midO = 0, midLabel = "middle", loO = 1, hiO, axLab = true }) => {
  const X = (v: number) => x + ((v - axisMin) / (axisMax - axisMin)) * w; const ge = EZ(c01(g));
  const xl = X(lo), xh = X(lo + (hi - lo) * ge); const shown = lo + (hi - lo) * ge; const ay = y + h / 2 + 34; const hO = hiO ?? c01(g * 8);
  return <g opacity={o}>
    {axis && <g>
      <line x1={x} x2={x + w} y1={ay} y2={ay} stroke={W(0.35)} strokeWidth={1.5} />
      {[axisMin, axisMax].map((v, i) => <g key={i}><line x1={X(v)} x2={X(v)} y1={ay - 8} y2={ay + 8} stroke={W(0.45)} strokeWidth={1.5} />{axLab && <text x={X(v)} y={ay + 42} textAnchor="middle" fill={W(0.6)} fontFamily={display} fontSize={28}>{fmt(v)}</text>}</g>)}
      {Array.from({ length: 10 }, (_, i) => <line key={i} x1={x + (w / 10) * (i + 0.5)} x2={x + (w / 10) * (i + 0.5)} y1={ay - 4 + 4 * Math.sin(t * 2 + i)} y2={ay + 4} stroke={W(0.18)} strokeWidth={1.2} />)}
    </g>}
    <rect x={xl} y={y - h / 2} width={Math.max(0, xh - xl)} height={h} rx={h / 2} fill={col} fillOpacity={0.14 + 0.05 * Math.sin(t * 2.2)} stroke={col} strokeWidth={dashed ? 2.6 : 2} strokeDasharray={dashed ? "12 8" : "4 6"} strokeDashoffset={-t * 14} opacity={c01(g * 6)} />
    {mid !== undefined && <g opacity={midO}><line x1={X(mid)} x2={X(mid)} y1={y - h / 2 - 16} y2={y + h / 2 + 16} stroke="#fff" strokeWidth={3} />
      <text x={X(mid)} y={y - h / 2 - 28} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={30}>{`${midLabel} ${fmt(Math.round(midShown ?? mid))}`}</text></g>}
    <text x={xl} y={y + fs * 0.26} textAnchor="end" dx={-18} fill={W(0.9)} fontFamily={display} fontSize={fs} opacity={loO} style={{ fontVariantNumeric: "tabular-nums" }}>{fmt(lo)}</text>
    <text x={xh} y={y + fs * 0.26} dx={18} fill="#fff" fontFamily={display} fontSize={fs} opacity={hO} style={{ fontVariantNumeric: "tabular-nums" }}>{fmt(Math.round(shown))}</text>
    {label && <text x={x} y={y - h / 2 - 70} fill={W(0.78)} fontFamily={display} fontSize={30} letterSpacing="0.03em">{label}</text>}
  </g>;
};

/** idle dots drifting along a y line (flowing "data"). */
const Flow: React.FC<{ t: number; x0: number; x1: number; y: number; n?: number; c?: string; o?: number; sp?: number }> = ({ t, x0, x1, y, n = 12, c = W(0.5), o = 0.4, sp = 0.12 }) =>
  <g opacity={o}>{Array.from({ length: n }, (_, i) => { const u = ((i / n) + t * sp) % 1; return <circle key={i} cx={lerp(x0, x1, u)} cy={y + 6 * Math.sin(t * 2 + i)} r={3.2} fill={c} />; })}</g>;

// ═════════ label · big ESTIMATE stamp + "desk calculation" (calculator glyph) + "no bot was run" (struck bot).  b = {est, desk, no, run}
export const Label7: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cx = 960, cy = 330; const keys = Array.from({ length: 12 }, (_, k) => k);
  const lit = Math.floor(t * 7) % 12;
  return <Svg>
    <TickRing x={cx} y={cy} r={250} t={t} n={96} major={8} c={C.peach} o={0.5} e={rp(t, 0, 1.0, EIO)} spin={7} />
    <circle cx={cx} cy={cy} r={300} fill="none" stroke={C.peach} strokeOpacity={0.18} strokeDasharray="2 9" transform={`rotate(${t * 6} ${cx} ${cy})`} />
    <g transform={`translate(${cx},${cy}) scale(${pop(t, b.est)}) translate(${-cx},${-cy})`}><EstimateTag x={cx} y={cy} t={t} e={rp(t, 0, 0.5)} size={110} /></g>
    {t >= b.est && <><Rings x={cx} y={cy} t={t} at={b.est} c={C.peach} R={380} n={3} /><Rays x={cx} y={cy} t={t} at={b.est} c={C.peach} n={22} r0={260} r1={160} /></>}
    {/* calculator */}
    <g opacity={rp(t, b.desk - 0.2, 0.4)} transform={`translate(560,${620 + (1 - rp(t, b.desk - 0.2, 0.5)) * 40})`}>
      <rect x={-110} y={-130} width={220} height={280} rx={28} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={3} />
      <rect x={-84} y={-104} width={168} height={58} rx={10} fill="none" stroke={W(0.5)} strokeWidth={2} />
      {[0, 1, 2].map((k) => <line key={k} x1={-64 + k * 44} x2={-34 + k * 44} y1={-75} y2={-75} stroke={C.peach} strokeWidth={5} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(t * 4 + k)} />)}
      {keys.map((k) => <rect key={k} x={-84 + (k % 3) * 60} y={-26 + Math.floor(k / 3) * 44} width={48} height={32} rx={8} fill={k === lit ? C.peach : "none"} fillOpacity={0.55} stroke={W(0.6)} strokeWidth={2} />)}
    </g>
    <Pill x={560} y={850} s="desk calculation" size={36} o={rp(t, b.calc - 0.1)} />
    {/* no bot was run */}
    <g opacity={rp(t, b.no - 0.2, 0.4)}>
      <Swarm x={1360} y={620} r={115} n={260} t={t} o={0.7} />
      <circle cx={1360} cy={620} r={150} fill="none" stroke={W(0.3)} strokeDasharray="3 8" strokeDashoffset={-t * 12} />
    </g>
    <Strike x0={1240} y0={740} x1={1480} y1={500} e={rp(t, b.run - 0.2, 0.4, EIO)} sw={7} />
    <Pill x={1360} y={850} s="no bot was run" size={36} bg={NEG} o={rp(t, b.no)} />
    {t >= b.run && <Rings x={1360} y={620} t={t} at={b.run} c={NEG} R={200} n={2} />}
    <Flow t={t} x0={200} x1={1720} y={980} n={16} c={C.peach} o={0.3} />
  </Svg>;
};

// ═════════ how · three nodes: earned → decays → noisy (+ nine tiles).  b = {take, earned, assume, decays, weigh, noisy, nine}
export const How7: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const xs = [400, 960, 1520], y = 500; const e1 = rp(t, b.take - 0.3, 0.5), e2 = rp(t, b.assume - 0.3, 0.5), e3 = rp(t, b.weigh - 0.3, 0.5);
  const rg = rng(23); const jit = Array.from({ length: 28 }, () => rg() - 0.5);
  const dec = rp(t, b.decays, 1.6, EIO);
  return <Svg>
    <Tag7 t={t} />
    {[0, 1, 2].map((i) => { const e = [e1, e2, e3][i]; return <g key={i} opacity={e}>
      <circle cx={xs[i]} cy={y} r={150} fill="rgba(4,9,13,0.5)" stroke={W(0.35)} strokeWidth={1.6} />
      <TickRing x={xs[i]} y={y} r={166} t={t} n={60} major={6} c={[POS, C.peach, TEAL][i]} o={0.55} e={e} spin={i % 2 ? -9 : 9} />
    </g>; })}
    {/* earned: mint dots swirling in */}
    <g opacity={e1}>{Array.from({ length: 22 }, (_, k) => { const a = k * 2.4 + t * 0.7, r = 20 + (k % 7) * 15; return <circle key={k} cx={xs[0] + Math.cos(a) * r} cy={y + Math.sin(a) * r} r={5} fill={POS} opacity={0.5 + 0.5 * Math.sin(t * 3 + k)} />; })}</g>
    {/* decays: bars shrinking */}
    <g opacity={e2}>{Array.from({ length: 5 }, (_, k) => { const h0 = 120 - k * 10, hh = h0 * (1 - 0.65 * dec * (k / 4 + 0.3)); return <rect key={k} x={xs[1] - 90 + k * 36} y={y + 70 - hh} width={26} height={hh} rx={5} fill="none" stroke={C.peach} strokeWidth={2.4} strokeDasharray={dec > 0.2 ? "5 5" : undefined} />; })}</g>
    {/* noisy: jittery line */}
    <g opacity={e3}><path d={jit.map((v, k) => `${k ? "L" : "M"}${xs[2] - 100 + k * 7.4},${y + v * 120 * (0.6 + 0.4 * Math.sin(t * 5 + k))}`).join(" ")} fill="none" stroke={TEAL} strokeWidth={3} strokeLinejoin="round" /></g>
    {/* arrows with flowing dots */}
    {[0, 1].map((i) => { const a = [e2, e3][i]; const x0 = xs[i] + 180, x1 = xs[i + 1] - 180; return <g key={i} opacity={a}>
      <line x1={x0} x2={lerp(x0, x1, a)} y1={y} y2={y} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      <path d={`M${x1 - 22},${y - 20} L${x1},${y} L${x1 - 22},${y + 20}`} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={a > 0.95 ? 1 : 0} />
      <Flow t={t} x0={x0} x1={x1} y={y} n={4} c={C.peach} o={0.9} sp={0.5} /></g>; })}
    <Pill x={xs[0]} y={y + 250} s="earned" size={40} bg={POS} o={rp(t, b.earned - 0.15)} />
    <Pill x={xs[1]} y={y + 250} s="decays" size={40} bg={C.peach} o={rp(t, b.decays - 0.15)} />
    <Pill x={xs[2]} y={y + 250} s="noisy" size={40} bg={TEAL} o={rp(t, b.noisy - 0.15)} />
    {Array.from({ length: 9 }, (_, k) => <rect key={k} x={xs[2] - 150 + k * 34} y={y + 320} width={26} height={26} rx={5} fill="none" stroke={TEAL} strokeWidth={2} opacity={rp(t, b.nine + k * 0.07, 0.3)} />)}
    <g opacity={rp(t, b.nine)}><Lb x={xs[2]} y={y + 390} s="nine months" size={30} c={W(0.8)} /></g>
    <Pill x={960} y={230} s="take · assume · weigh" size={34} o={rp(t, b.take)} />
    <Flow t={t} x0={120} x1={1800} y={140} n={18} c={W(0.6)} o={0.25} />
  </Svg>;
};

// ═════════ e1 · $ / year band 0–3,500 axis: mid tick "middle $1,900" (counts), the range grows to $3,300, "zero is possible".
//   b = {est, avg, twin, mid, hund, year, range, to, land, yes, zero}
export const E1_07: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const X0 = 310, W0 = 1300, Y = 580; const g = rp(t, b.to, b.land - b.to, EIO); const mv = count(t, b.mid, b.hund - b.mid, EST.forward.mid);
  const scan = rp(t, b.range, b.land - b.range, EIO); const Xs = (v: number) => X0 + (v / 3500) * W0;
  return <Svg>
    <Tag7 t={t} />
    {/* the average bot vs its random twin (icons) */}
    <g opacity={rp(t, b.est - 0.3, 0.5)}>
      <Swarm x={400} y={260} r={95} n={300} t={t} elite={rp(t, b.avg, 0.8)} />
      <circle cx={400} cy={260} r={135} fill="none" stroke="#9FC3FF" strokeWidth={2.4} strokeDasharray="8 8" strokeDashoffset={-t * 16} opacity={rp(t, b.twin - 0.1, 0.4)} />
      <Lb x={400} y={430} s="average bot" size={30} c={POS} o={rp(t, b.avg - 0.1)} />
      <Lb x={620} y={268} s="vs" size={30} c={W(0.7)} o={rp(t, b.twin - 0.1)} />
      <circle cx={760} cy={260} r={70} fill="none" stroke="#9FC3FF" strokeWidth={2.4} strokeDasharray="8 8" strokeDashoffset={-t * 16} opacity={rp(t, b.twin - 0.1, 0.4)} />
      <Lb x={760} y={374} s="its twin" size={30} c="#9FC3FF" o={rp(t, b.twin - 0.1)} />
    </g>
    <g opacity={rp(t, b.year - 0.2)} transform={`translate(1500,310) scale(${pop(t, b.year)})`}><Pill x={0} y={0} s="per year" size={44} /></g>
    <Band7 x={X0} y={Y} w={W0} t={t} o={rp(t, 0.1, 0.5)} g={g} lo={EST.forward.lo} hi={EST.forward.hi} axisMin={0} axisMax={3500} fmt={fU}
      mid={EST.forward.mid} midShown={mv} midO={rp(t, b.mid - 0.05, 0.3)} loO={rp(t, b.zero0, 0.25)} />
    {/* range scanner */}
    <g opacity={rp(t, b.range, 0.3) * (1 - rp(t, b.land + 0.3, 0.4))}><line x1={lerp(Xs(0), Xs(3300), scan)} x2={lerp(Xs(0), Xs(3300), scan)} y1={Y - 80} y2={Y + 80} stroke={C.peach} strokeWidth={3} /></g>
    <g opacity={rp(t, b.range, 0.3)} transform={`translate(960,${Y + 190}) scale(${pop(t, b.range)})`}><Pill x={0} y={0} s="the range" size={36} /></g>
    {t >= b.mid && <Rings x={Xs(EST.forward.mid)} y={Y} t={t} at={b.mid} c="#fff" R={160} n={2} />}
    {t >= b.land && <Rings x={Xs(3300)} y={Y} t={t} at={b.land} c={C.peach} R={160} n={2} />}
    {/* zero is on the table */}
    <g opacity={rp(t, b.yes, 0.3)}>
      {t >= b.zero && <Rings x={Xs(0)} y={Y} t={t} at={b.zero} c={C.peach} R={170} n={3} />}
      <circle cx={Xs(0)} cy={Y} r={22 + 6 * Math.sin(t * 6)} fill="none" stroke="#fff" strokeWidth={3} opacity={t >= b.yes ? 1 : 0} />
      <g transform={`translate(${Xs(0) + 120},${Y + 290}) scale(${pop(t, b.zero)})`}><Pill x={0} y={0} s="zero is possible" size={38} bg="#fff" o={rp(t, b.zero - 0.1, 0.2)} /></g>
      <path d={`M${Xs(0) + 40},${Y + 245} Q${Xs(0) + 10},${Y + 130} ${Xs(0)},${Y + 40}`} fill="none" stroke="#fff" strokeWidth={3} strokeDasharray="6 7" strokeDashoffset={-t * 20} />
    </g>
    <Flow t={t} x0={X0} x1={X0 + W0} y={Y + 150} n={14} c={C.peach} o={0.35} />
  </Svg>;
};

// ═════════ e2 + e3 · ONE shared % axis 0–40: six senses 0–5% (solid dashes) and trading less 0–34% (DASHED) + EMPTY "trade counts: not published" slot.
//   b = {six, senses, est2, bw2, z2, f2, land2, third, trading, fewer, closes, reopens, est3, bw3, z3, land3, middle, nopub, depends, pub}
export const E23_07: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const X0 = 330, W0 = 1100, Y2 = 340, Y3 = 600; const Xp = (v: number) => X0 + (v / 40) * W0;
  const g2 = rp(t, b.bw2, b.land2 - b.bw2, EIO), g3 = rp(t, b.bw3, b.land3 - b.bw3, EIO);
  const r3 = rp(t, b.third - 0.2, 0.5), r2 = rp(t, 0.1, 0.5);
  const hex = Array.from({ length: 6 }, (_, k) => k);
  return <Svg>
    <Tag7 t={t} />
    {/* common axis + gridlines */}
    {[0, 10, 20, 30, 40].map((v) => <g key={v} opacity={rp(t, 0.2, 0.5)}><line x1={Xp(v)} x2={Xp(v)} y1={Y2 - 70} y2={Y3 + 135} stroke={W(0.12)} strokeWidth={1.4} strokeDasharray="3 8" /><text x={Xp(v)} y={Y3 + 178} textAnchor="middle" fill={W(0.6)} fontFamily={display} fontSize={28}>{fP(v)}</text></g>)}
    <line x1={X0} x2={X0 + W0} y1={Y3 + 140} y2={Y3 + 140} stroke={W(0.4)} strokeWidth={1.5} opacity={rp(t, 0.2, 0.5)} />
    <Lb x={X0 + W0 / 2} y={Y3 + 224} s="one shared axis" size={28} c={W(0.45)} o={rp(t, 0.6)} />
    {/* e2 */}
    <Band7 x={X0} y={Y2} w={W0} t={t} o={r2} g={g2} lo={EST.senses.lo} hi={EST.senses.hi} axisMin={0} axisMax={40} fmt={fP} axis={false} label="six new data senses" loO={rp(t, b.z2, 0.25)} />
    {/* hexagon of six senses */}
    {hex.map((k) => { const a = (k / 6) * Math.PI * 2 - Math.PI / 2 + t * 0.35; const e = rp(t, b.six + k * 0.22, 0.35); return <g key={k} opacity={e}>
      <line x1={1700} y1={Y2} x2={1700 + Math.cos(a) * 78} y2={Y2 + Math.sin(a) * 78} stroke={W(0.25)} strokeWidth={1.4} />
      <circle cx={1700 + Math.cos(a) * 78} cy={Y2 + Math.sin(a) * 78} r={11} fill={[POS, GOLD, TEAL, LILAC, C.peach, "#9FC3FF"][k]} /></g>; })}
    <circle cx={1700} cy={Y2} r={92} fill="none" stroke={W(0.25)} strokeDasharray="3 8" opacity={rp(t, b.six, 0.4)} />
    <Pill x={1700} y={Y2 + 150} s="6 senses" size={32} o={rp(t, b.senses)} />
    {t >= b.land2 && <Rings x={Xp(5)} y={Y2} t={t} at={b.land2} c={C.peach} R={150} n={2} />}
    {/* e3 */}
    <Band7 x={X0} y={Y3} w={W0} t={t} o={r3} g={g3} lo={EST.lessTrading.lo} hi={EST.lessTrading.hi} axisMin={0} axisMax={40} fmt={fP} axis={false} dashed label="trading less" loO={rp(t, b.z3, 0.25)} />
    {/* fewer closes and reopens: 5 loops → 2 */}
    {Array.from({ length: 5 }, (_, k) => { const keep = k < 2; const e = rp(t, b.trading + k * 0.1, 0.3) * (keep ? 1 : 1 - 0.85 * rp(t, b.fewer + k * 0.12, 0.5)); const cx = 1600 + k * 52;
      return <g key={k} opacity={e}><path d={`M${cx - 16},${Y3 + 10} A16,16 0 1 1 ${cx + 16},${Y3 + 10}`} fill="none" stroke={keep ? TEAL : W(0.5)} strokeWidth={3} strokeLinecap="round" strokeDasharray={keep ? undefined : "3 5"} />
        <path d={`M${cx + 16},${Y3 + 10} l-8,-9 m8,9 l9,-7`} fill="none" stroke={keep ? TEAL : W(0.5)} strokeWidth={3} strokeLinecap="round" />
        <circle cx={cx} cy={Y3 - 30 + 8 * Math.sin(t * 3 + k)} r={5} fill={keep ? POS : NEG} opacity={t >= b.closes ? 1 : 0.3} /></g>; })}
    <Pill x={1722} y={Y3 + 110} s="fewer trades" size={30} o={rp(t, b.fewer)} />
    <g opacity={rp(t, b.middle - 0.1)} transform={`translate(1000,${Y3 - 100}) scale(${pop(t, b.middle)})`}><Pill x={0} y={0} s="middle cost case" size={30} /></g>
    {t >= b.land3 && <Rings x={Xp(34)} y={Y3} t={t} at={b.land3} c={C.peach} R={160} n={2} />}
    {/* EMPTY slot: trade counts not published */}
    <g opacity={rp(t, b.nopub - 0.1, 0.4)} transform={`translate(0,${(1 - rp(t, b.nopub - 0.1, 0.5)) * 30})`}>
      <rect x={X0} y={810} width={300} height={84} rx={14} fill="rgba(4,9,13,0.35)" stroke={C.peach} strokeWidth={2.6} strokeDasharray="10 8" strokeDashoffset={-t * 16} />
      <line x1={X0 + 150} x2={X0 + 150} y1={Y3 + 40} y2={806} stroke={C.peach} strokeWidth={2} strokeDasharray="4 8" opacity={rp(t, b.depends, 0.4)} strokeDashoffset={-t * 20} />
      <text x={X0 + 330} y={862} fill="#fff" fontFamily={display} fontSize={34} opacity={rp(t, b.pub - 0.9, 0.4)}>trade counts: not published</text>
    </g>
    <Flow t={t} x0={X0} x1={X0 + W0} y={Y2 + 110} n={12} c={C.peach} o={0.3} />
    <Flow t={t} x0={X0} x1={X0 + W0} y={Y3 + 110} n={12} c={C.peach} o={0.3} sp={0.09} />
  </Svg>;
};

// ═════════ hon · "ranges · not results · validates nothing" (+ OpenHedge mark alone, check struck out).  b = {ranges, not, results, valid, nothing, oh}
export const Hon07: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const ck = rp(t, b.oh, 0.4);
  return <Svg>
    <Tag7 t={t} />
    <g opacity={0.45}>
      <Band7 x={140} y={300} w={640} t={t} o={rp(t, 0.1)} g={rp(t, 0.1, 1.0)} lo={0} hi={EST.forward.hi} axisMin={0} axisMax={3500} fmt={fU} fs={32} h={50} mid={EST.forward.mid} midO={1} />
      <Band7 x={140} y={520} w={640} t={t} o={rp(t, 0.3)} g={rp(t, 0.3, 1.0)} lo={0} hi={EST.senses.hi} axisMin={0} axisMax={40} fmt={fP} fs={32} h={50} />
      <Band7 x={140} y={740} w={640} t={t} o={rp(t, 0.5)} g={rp(t, 0.5, 1.0)} lo={0} hi={EST.lessTrading.hi} axisMin={0} axisMax={40} fmt={fP} fs={32} h={50} dashed />
    </g>
    {[["ranges", b.ranges, 300, C.peach], ["not results", b.not, 440, NEG], ["validates nothing", b.valid, 580, "#fff"]].map(([s, at, y, bg]) => {
      const a = at as number; return <g key={s as string} opacity={rp(t, a - 0.15, 0.3)} transform={`translate(1230,${y as number}) scale(${pop(t, a)})`}><Pill x={0} y={0} s={s as string} size={54} bg={bg as string} /></g>; })}
    {t >= b.ranges && <Rings x={1230} y={300} t={t} at={b.ranges} c={C.peach} R={160} n={2} />}
    {t >= b.not && <Rings x={1230} y={440} t={t} at={b.not} c={NEG} R={160} n={2} />}
    {/* OpenHedge mark alone: the check is struck out */}
    <g opacity={rp(t, b.oh - 0.3, 0.4)}>
      <circle cx={1230} cy={800} r={86} fill="none" stroke={W(0.3)} strokeDasharray="3 8" strokeDashoffset={-t * 12} />
      <OHMark x={1230} y={800} h={104} />
      <g transform="translate(1340,740)"><circle r={34} fill="none" stroke={W(0.7)} strokeWidth={3} /><path d="M-14,2 L-4,13 L15,-10" fill="none" stroke={W(0.7)} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        <Strike x0={-40} y0={36} x1={40} y1={-36} e={ck} sw={7} /></g>
    </g>
    <Flow t={t} x0={140} x1={780} y={880} n={10} c={C.peach} o={0.35} />
  </Svg>;
};

// ═════════ why · a single ghost bar crossed out beside the band.  b = {why, single, number, look, isnt}
export const Why07: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const x = rp(t, b.isnt, 0.4, EIO); const hh = 300 * rp(t, b.single, 0.6);
  return <Svg>
    <Tag7 t={t} />
    <g opacity={rp(t, 0.05, 0.4)} transform={`translate(960,230) scale(${pop(t, b.why)})`}><Pill x={0} y={0} s="why ranges?" size={52} /></g>
    {/* ghost single bar */}
    <g opacity={rp(t, b.single - 0.1, 0.4)}>
      <line x1={250} x2={600} y1={700} y2={700} stroke={W(0.4)} strokeWidth={1.5} />
      <rect x={340} y={700 - hh} width={170} height={hh} fill="none" stroke={W(0.6)} strokeWidth={3} strokeDasharray="8 8" strokeDashoffset={-t * 14} />
      <rect x={340} y={700 - hh} width={170} height={hh} fill={W(0.04)} />
    </g>
    <Strike x0={290} y0={440} x1={560} y1={720} e={x} sw={9} />
    <g opacity={rp(t, b.number - 0.1, 0.3)}><Pill x={425} y={790} s="one number" size={36} /></g>
    <g opacity={rp(t, b.look - 0.1, 0.3)} transform={`translate(425,${860}) scale(${pop(t, b.look)})`}><Pill x={0} y={0} s="looks like a result" size={30} bg={NEG} /></g>
    {t >= b.isnt && <Rings x={425} y={560} t={t} at={b.isnt} c={NEG} R={200} n={2} />}
    {/* the band stays */}
    <Band7 x={1020} y={560} w={720} t={t} o={rp(t, 0.1, 0.5)} g={rp(t, 0.2, 1.0, EIO)} lo={0} hi={EST.forward.hi} axisMin={0} axisMax={3500} fmt={fU} fs={40} mid={EST.forward.mid} midO={rp(t, 0.9, 0.3)} label="range, not a bar" />
    <Flow t={t} x0={1020} x1={1740} y={720} n={10} c={C.peach} o={0.35} />
    <g opacity={rp(t, b.isnt, 0.4)} transform={`translate(1380,820) scale(${pop(t, b.isnt)})`}><Pill x={0} y={0} s="not a result" size={34} bg={C.peach} /></g>
  </Svg>;
};

// ═════════ cmp + less · LEFT: separate card "REAL · 9 months" $5,726 (its own panel, no axis); RIGHT: estimate ranges (each its own axis) + ESTIMATE tag;
//   the shrinking arrow card → ranges ("much less", no numbers).  b = {cmp, y26, nine, five, land, less, much}
export const Cmp07: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const v = count(t, b.five, b.land - b.five, REAL.y2026.avg); const ar = rp(t, b.less, 0.9, EIO);
  return <Svg>
    {/* divider: two different things */}
    <line x1={930} x2={930} y1={150} y2={880} stroke={W(0.25)} strokeWidth={2} strokeDasharray="4 10" opacity={rp(t, 0.1)} />
    {/* REAL card */}
    <g opacity={rp(t, 0.05, 0.4)}>
      <rect x={110} y={190} width={720} height={620} rx={30} fill="rgba(4,9,13,0.55)" stroke={POS} strokeWidth={3} />
      <rect x={110} y={190} width={720} height={620} rx={30} fill="none" stroke={POS} strokeOpacity={0.25} strokeWidth={14} />
    </g>
    <g transform={`translate(470,190) scale(${pop(t, b.y26)})`}><Pill x={0} y={0} s="REAL · 9 months" size={40} bg={POS} o={rp(t, b.y26 - 0.1, 0.25)} /></g>
    <g opacity={rp(t, b.y26, 0.3)}><Lb x={470} y={310} s="2026" size={40} c={W(0.85)} /></g>
    {Array.from({ length: 9 }, (_, k) => <g key={k} opacity={rp(t, b.nine + k * 0.08, 0.3)}><rect x={206 + k * 52} y={350} width={40} height={40} rx={8} fill={POS} fillOpacity={0.2} stroke={POS} strokeWidth={2} /></g>)}
    <g opacity={rp(t, b.five - 0.2, 0.3)} transform={`translate(470,600) scale(${t >= b.land ? pop(t, b.land) : 1})`}><Big x={0} y={0} s={fU(v)} size={140} c={t >= b.land ? "#fff" : W(0.85)} /></g>
    <Lb x={470} y={690} s="average bot · simulated" size={30} c={W(0.7)} o={rp(t, b.land - 0.3, 0.3)} />
    {t >= b.land && <Rings x={470} y={570} t={t} at={b.land} c={POS} R={300} n={2} />}
    <TickRing x={470} y={500} r={330} t={t} n={100} major={10} c={POS} o={0.18} e={rp(t, 0.2, 1.0)} spin={5} />
    {/* estimates panel: ranges only, each on its own axis */}
    <Tag7 t={t} x={1380} y={190} size={38} />
    <Band7 x={1020} y={360} w={640} t={t} o={rp(t, 0.2)} g={rp(t, 0.3, 1.0, EIO)} lo={0} hi={EST.forward.hi} axisMin={0} axisMax={3500} fmt={fU} fs={38} h={60} mid={EST.forward.mid} midO={rp(t, 1.0, 0.3)} />
    <Band7 x={1020} y={580} w={640} t={t} o={rp(t, 0.4)} g={rp(t, 0.5, 1.0, EIO)} lo={0} hi={EST.senses.hi} axisMin={0} axisMax={40} fmt={fP} fs={38} h={60} />
    <Band7 x={1020} y={780} w={640} t={t} o={rp(t, 0.6)} g={rp(t, 0.7, 1.0, EIO)} lo={0} hi={EST.lessTrading.hi} axisMin={0} axisMax={40} fmt={fP} fs={38} h={60} dashed axLab={false} />
    {/* shrinking arrow (tapers): card → ranges */}
    <g opacity={ar}>
      <polygon points={`838,${470 - 70 * (1 - 0.0)},838,${470 + 70},${lerp(838, 1000, ar)},${470 + 6},${lerp(838, 1000, ar)},${470 - 6}`} fill={C.peach} fillOpacity={0.35} stroke={C.peach} strokeWidth={2.4} />
      <Flow t={t} x0={850} x1={990} y={470} n={4} c="#fff" o={0.9} sp={0.6} />
    </g>
    <g opacity={rp(t, b.much - 0.1, 0.3)} transform={`translate(912,${400}) scale(${pop(t, b.much)})`}><Pill x={0} y={0} s="much less" size={34} bg="#fff" /></g>
  </Svg>;
};

// ═════════ pills "1 · 100 · ALL" (cold open, 03 hook, 07 hook, 08 call): one dot · a ring of 100 dots · the swarm.  b = [one, hundred, all]; lit = index of the lit pill (−1 none)
export const Three: React.FC<{ t: number; b: [number, number, number]; y?: number; lit?: number; litAt?: number }> = ({ t, b, y = 520, lit = -1, litAt = 0 }) => {
  const xs = [420, 960, 1500]; const L = (i: number) => (lit === i ? rp(t, litAt, 0.4) : 0);
  const dim = (i: number) => (lit >= 0 && lit !== i ? 1 - 0.55 * rp(t, litAt, 0.5) : 1);
  return <Svg>
    <g opacity={rp(t, b[0] - 0.3, 0.4) * dim(0)}><TickRing x={xs[0]} y={y} r={70} t={t} n={40} major={10} c={POS} o={0.6} spin={9} /><circle cx={xs[0]} cy={y} r={16 + 3 * Math.sin(t * 4)} fill={POS} />{t >= b[0] && <Rings x={xs[0]} y={y} t={t} at={b[0]} c={POS} R={150} n={2} />}</g>
    <g opacity={rp(t, b[1] - 0.3, 0.4) * dim(1)}>{Array.from({ length: 100 }, (_, k) => { const a = (k / 100) * Math.PI * 2 + t * 0.25; const on = rp(t, b[1] + k * 0.004, 0.2); return <circle key={k} cx={xs[1] + Math.cos(a) * 118} cy={y + Math.sin(a) * 118} r={4.2} fill={GOLD} opacity={on} />; })}{t >= b[1] && <Rings x={xs[1]} y={y} t={t} at={b[1]} c={GOLD} R={190} n={2} />}</g>
    <g opacity={rp(t, b[2] - 0.3, 0.4) * dim(2)}><Swarm x={xs[2]} y={y} r={135} n={520} t={t} elite={Math.max(rp(t, b[2], 0.6), L(2))} />{t >= b[2] && <Rings x={xs[2]} y={y} t={t} at={b[2]} c={POS} R={200} n={2} />}</g>
    {["1", "100", "ALL"].map((s, i) => <g key={s} opacity={rp(t, b[i] - 0.1, 0.25) * dim(i)} transform={`translate(${xs[i]},${y + 235}) scale(${pop(t, b[i]) * (1 + 0.12 * L(i))})`}><Pill x={0} y={0} s={s} size={76} bg={lit === i && L(i) > 0 ? POS : "#fff"} /></g>)}
    <g opacity={rp(t, b[0] - 0.2, 0.3) * 0.6}>{[0, 1].map((i) => <text key={i} x={(xs[i] + xs[i + 1]) / 2} y={y + 250} textAnchor="middle" fill={W(0.6)} fontFamily={display} fontSize={60}>·</text>)}</g>
  </Svg>;
};

export const Hook07: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => <>
  <Three t={t} b={b} y={560} />
  <Svg><QMark t={t} fs={false} at={0.05} x={960} y={200} size={210} /></Svg>
</>;

export { Glow, dr, TEAL, LILAC, GOLD };
