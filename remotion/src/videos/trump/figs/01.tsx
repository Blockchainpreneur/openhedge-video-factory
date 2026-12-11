// TRUMP v1 · 01_cold — the impossible question. One post, one Nasdaq future, +$41,575 in one afternoon (Apr 9, 2025:
// 9:37 am "THIS IS A GREAT TIME TO BUY!!!" → 1:18 pm 90-day tariff pause). So I tested all 12,045 posts. Then the 4 promises and "?".
// Printed numbers: +$41,575 (SRC.apr9.pnl), 9:38 am / 4:00 pm (the trade window), 9:37 am, 1:18 pm, 3 h 41 min, 90 days (SRC.apr9), 12,045 (SRC.data.posts).
// NO intraday price path (unknown) → the afternoon is a dashed TIME arc, "free fall" is a dashed coral glyph without values. No failure is hinted.
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, C, display, Link, Fly, Pulse, TickRing, GA, arc, money, count, XMeter, PostCard } from "../motifs";
import { QMark } from "../story";
import { Pop, back, drift } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { LogoAt } from "../../gpt2/media";
import { SRC } from "../data";

const A = SRC.apr9;

// ───────────── shared helpers (also used by figs/02) ─────────────
/** wide landing halo: rounded rects expanding OUTSIDE a w×h box centred at (x,y) (never crosses wide numbers). */
export const WHalo: React.FC<{ x: number; y: number; w: number; h: number; t: number; at: number; c?: string; R?: number }> = ({ x, y, w, h, t, at, c = "#fff", R = 110 }) => <g>
  {[0, 1].map((k) => { const e = c01((t - at - k * 0.12) / 0.75); if (e <= 0 || e >= 1) return null; const g = R * e;
    return <rect key={k} x={x - w / 2 - g} y={y - h / 2 - g} width={w + 2 * g} height={h + 2 * g} rx={40 + g} fill="none" stroke={c} strokeWidth={5 * (1 - e) + 1} opacity={1 - e} />; })}</g>;

/** riser charge: rings CONVERGE into (x,y) during [end−d, end], brighter and thicker as the cue approaches. */
export const Charge: React.FC<{ x: number; y: number; t: number; end: number; d?: number; c?: string; R?: number }> = ({ x, y, t, end, d = 1, c = POS, R = 460 }) => {
  if (t < end - d || t > end) return null; const u = (t - (end - d)) / d;
  return <g>{[0, 1, 2, 3].map((k) => { const ph = (u * 2.4 + k / 4) % 1; const r = 26 + R * (1 - ph);
    return <circle key={k} cx={x} cy={y} r={r} fill="none" stroke={c} strokeOpacity={0.12 + 0.55 * ph * u} strokeWidth={1.2 + 3.5 * u * ph} />; })}
    <circle cx={x} cy={y} r={8 + 22 * u} fill={c} opacity={0.25 * u} /></g>;
};

/** paper-card shutter: two bands close on the card and open again + a white frame flash (0.32 s from `at`). */
export const Shutter: React.FC<{ x: number; y: number; w: number; h: number; t: number; at: number }> = ({ x, y, w, h, t, at }) => {
  const u = (t - at) / 0.32; if (u < 0 || u > 1) return null; const k = Math.sin(u * Math.PI);
  return <g>
    <rect x={x - w / 2} y={y - h / 2} width={w} height={(h / 2) * k} fill={W(0.16)} />
    <rect x={x - w / 2} y={y + h / 2 - (h / 2) * k} width={w} height={(h / 2) * k} fill={W(0.16)} />
    <rect x={x - w / 2 - 10} y={y - h / 2 - 10} width={w + 20} height={h + 20} rx={30} fill="none" stroke="#fff" strokeWidth={5 * (1 - u)} opacity={1 - u} />
  </g>;
};

/** golden-angle (phyllotaxis) field of post dots — a DRAWING count (≤ 1,000 nodes), never labelled as the real count. e = 0..1 grows from the centre. */
export const PhylloField: React.FC<{ x: number; y: number; R: number; n?: number; t: number; e: number; c?: string; o?: number; spin?: number; lit?: number }> =
  ({ x, y, R, n = 1000, t, e, c = "#fff", o = 1, spin = 0.04, lit = 0 }) => {
  const k = Math.floor(c01(e) * n); const rot = t * spin;
  return <g opacity={o}>{Array.from({ length: k }, (_, i) => { const rr = R * Math.sqrt((i + 0.5) / n); const a = i * GA + rot;
    const age = c01((k - i) / 40); const s = 1.2 + 2.4 * age; const tw = 0.55 + 0.45 * Math.sin(t * 2.2 + i * 0.7);
    return <circle key={i} cx={x + Math.cos(a) * rr} cy={y + Math.sin(a) * rr} r={s} fill={i < lit ? GOLD : c} opacity={tw * (0.35 + 0.65 * age)} />; })}</g>;
};

/** flowing dashed data streams (left edge → target). */
export const Streams: React.FC<{ t: number; x0: number; x1: number; ys: number[]; ty: number; c?: string; o?: number }> = ({ t, x0, x1, ys, ty, c = "#fff", o = 1 }) => <g opacity={o}>
  {ys.map((y, i) => { const D = `M${x0},${y} C${(x0 + x1) / 2},${y} ${(x0 + x1) / 2},${ty} ${x1},${ty}`;
    return <g key={i}><path d={D} fill="none" stroke={c} strokeOpacity={0.32} strokeWidth={1.8} strokeDasharray="3 9" />
      {[0, 1, 2].map((j) => { const u = ((t * 0.9 + i * 0.17 + j / 3) % 1); const a = (1 - u) ** 3, b = 3 * (1 - u) ** 2 * u, cc = 3 * (1 - u) * u * u, d = u ** 3;
        const px = a * x0 + b * (x0 + x1) / 2 + cc * (x0 + x1) / 2 + d * x1, py = a * y + b * y + cc * ty + d * ty;
        return <circle key={j} cx={px} cy={py} r={5} fill={c} opacity={Math.sin(u * Math.PI)} />; })}</g>; })}</g>;

/** short glitch slices (0.28 s from `at`). */
export const Glitch: React.FC<{ t: number; at: number; c?: string }> = ({ t, at, c = "#fff" }) => {
  const u = (t - at) / 0.28; if (u < 0 || u > 1) return null;
  return <g opacity={1 - u}>{[0, 1, 2, 3, 4].map((k) => { const y = 180 + ((k * 211 + Math.floor(u * 6) * 97) % 640); const w = 300 + ((k * 389) % 900);
    return <rect key={k} x={80 + ((k * 557 + Math.floor(u * 6) * 131) % 900)} y={y} width={w} height={6 + (k % 3) * 8} fill={k % 2 ? GOLD : c} opacity={0.35} />; })}</g>;
};

const hhmm = (m: number) => { const h = Math.floor(m / 60) % 24; const mm = Math.floor(m % 60); const h12 = h % 12 === 0 ? 12 : h % 12; return `${h12}:${String(mm).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`; };

// ── q1 → q3 · SLAM: one white post dot slams in (rings), q2 the GOLD Nasdaq-future ring "NQ ×1" links to it, "1 future" pops; riser charges into q3.
// b = [post, q2, nasdaq, future, q3]
export const C1Post: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bPost, bQ2, bNas, bFut, bQ3] = b; const PX = 560, PY = 470, NX = 1360, NY = 470;
  const sl = slam(t, 0); const sc = sl > 0 ? lerp(1, 1.5, (sl - 1) / 1.2) : 1; const ns = back(t, bQ2, 0.5);
  return <>
    <Svg>
      <PhylloField x={960} y={470} R={620} n={420} t={t} e={1} o={0.22} spin={0.03} />
      {ns < 0.5 && <g opacity={rp(t, bPost, 0.4) * (1 - c01(ns * 2))}>
        <circle cx={NX} cy={NY} r={160} fill="none" stroke={GOLD} strokeOpacity={0.5} strokeWidth={1.6} strokeDasharray="5 9" />
        <Lb x={NX} y={NY + 14} s="?" size={60} c={GOLD} o={0.6} /></g>}
      <Rings x={PX} y={PY} t={t} at={0} c="#fff" R={560} n={4} />
      <TickRing x={PX} y={PY} r={150} t={t} n={60} major={5} c={W(0.45)} e={rp(t, 0, 0.6)} />
      <circle cx={PX} cy={PY} r={110 + 4 * Math.sin(t * 3)} fill="none" stroke="#fff" strokeOpacity={0.2} strokeWidth={1.4} strokeDasharray="2 8" />
      <g transform={`translate(${PX},${PY}) scale(${sc})`}>
        <circle r={36 + 3 * Math.sin(t * 4)} fill="#fff" />
        <circle r={58} fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={6} />
      </g>
      <Pop x={PX} y={710} t={t} at={bPost - 0.05}><Pill x={PX} y={710 + drift(t, 0, 4)} s="1 post" size={48} /></Pop>
      <Link x1={PX + 80} y1={PY} x2={NX - 200} y2={NY} t={t} at={bQ2 - 0.12} d={0.3} c={GOLD} />
      {ns > 0.001 && <g transform={`translate(${NX},${NY}) scale(${ns}) translate(${-NX},${-NY})`}>
        <TickRing x={NX} y={NY} r={186} t={t} n={72} major={6} c={GOLD} o={0.7} />
        <circle cx={NX} cy={NY} r={160} fill="rgba(4,9,13,0.55)" stroke={GOLD} strokeWidth={2.6} />
        <path d={arc(NX, NY, 160, (t * 0.4) % 1, (t * 0.4) % 1 + 0.18)} fill="none" stroke={GOLD} strokeWidth={6} strokeLinecap="round" />
        <Big x={NX} y={NY + 30} s="NQ" size={120} c={GOLD} />
        <Lb x={NX} y={NY + 100} s="×1" size={44} c={GOLD} />
      </g>}
      {t >= bQ2 && <Rings x={NX} y={NY} t={t} at={bQ2} c={GOLD} R={460} n={3} />}
      <Pop x={NX} y={720} t={t} at={bFut - 0.05}><Pill x={NX} y={720 + drift(t, 2, 4)} s="1 future" size={48} /></Pop>
      <Charge x={960} y={360} t={t} end={bQ3} d={1} c={POS} R={520} />
    </Svg>
    <LogoAt slug="nasdaq" t={t} at={bNas - 0.1} x={NX} y={215} h={58} />
  </>;
};

/** dashed TIME arc (no price): from 9:38 am (left) to 4:00 pm (right); a white sun dot travels it between run0 and run1. */
const SunArc: React.FC<{ t: number; x: number; y: number; r: number; at: number; run0: number; run1: number; lbl: number }> = ({ t, x, y, r, at, run0, run1, lbl }) => {
  const e = rp(t, at, 0.5, EZ); if (e <= 0) return null; const u = rp(t, run0, run1 - run0, EIO); const a = Math.PI * (1 - u);
  const sx = x + Math.cos(a) * r, sy = y - Math.sin(a) * r; const trail = `M${x - r},${y} A${r},${r} 0 0 1 ${sx},${sy}`;
  return <g opacity={e}>
    <path d={`M${x - r},${y} A${r},${r} 0 0 1 ${x + r},${y}`} fill="none" stroke={W(0.45)} strokeWidth={2} strokeDasharray="6 10" />
    {u > 0.002 && <path d={trail} fill="none" stroke={GOLD} strokeWidth={3.4} strokeLinecap="round" />}
    {Array.from({ length: 13 }, (_, i) => { const aa = Math.PI * (1 - i / 12); return <line key={i} x1={x + Math.cos(aa) * (r - 10)} y1={y - Math.sin(aa) * (r - 10)} x2={x + Math.cos(aa) * (r + 10)} y2={y - Math.sin(aa) * (r + 10)} stroke={W(0.4)} strokeWidth={1.4} />; })}
    <circle cx={sx} cy={sy} r={16 + 3 * Math.sin(t * 6)} fill={GOLD} />
    <circle cx={sx} cy={sy} r={34 + 10 * u} fill="none" stroke={GOLD} strokeOpacity={0.25 + 0.4 * u} strokeWidth={2 + 4 * u} />
    <Lb x={x - r - 24} y={y + 14} s="9:38 am" size={44} c="#fff" a="end" o={rp(t, lbl - 0.3, 0.3)} />
    <Lb x={x + r + 24} y={y + 14} s="4:00 pm" size={44} c="#fff" a="start" o={rp(t, lbl, 0.3)} />
  </g>;
};

// ── q3 → q6 · ROLL 2.6 s "+$41,575" (220 px mint), lands with the cash register; q5 "one afternoon" time arc 9:38 am → 4:00 pm; riser_2s = the sun crawls to 4:00 pm into q6.
// b = [q3, thousand, q4, seventy, dollars, q5, one, afternoon, q6]
export const C3Cash: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [q3, th, q4, sev, dol, q5, one, aft, q6] = b; const land = q3 + 2.6; const HX = 960, HY = 400;
  const v = Math.round(count(t, q3, 2.6, A.pnl)); const sl = slam(t, q3); const k = sl > 0 ? lerp(1, 1.18, (sl - 1) / 1.2) : 1;
  const cash = t >= q5 ? 1 + 0.08 * Math.exp(-(t - q5) * 6) * Math.cos((t - q5) * 20) : 1;
  return <Svg>
    <Charge x={HX} y={HY - 80} t={t} end={q3} d={0.6} c={POS} R={380} />
    {t >= q3 && <Rings x={HX} y={HY - 80} t={t} at={q3} c={POS} R={700} n={4} />}
    {/* the persistent chain: post → NQ ×1 (shrunk), gold packets feed the counter */}
    <g opacity={rp(t, 0, 0.4)}>
      <circle cx={640} cy={140} r={16 + 2 * Math.sin(t * 4)} fill="#fff" />
      <Lb x={640} y={205} s="1 post" size={30} c={W(0.8)} />
      <Link x1={666} y1={140} x2={1230} y2={140} t={t} at={0.05} d={0.3} c={GOLD} />
      <circle cx={1290} cy={140} r={50} fill="rgba(4,9,13,0.5)" stroke={GOLD} strokeWidth={2.2} />
      <path d={arc(1290, 140, 50, (t * 0.5) % 1, (t * 0.5) % 1 + 0.2)} fill="none" stroke={GOLD} strokeWidth={5} strokeLinecap="round" />
      <Lb x={1290} y={152} s="NQ" size={34} c={GOLD} />
      <Lb x={1290} y={225} s="1 future" size={30} c={W(0.8)} />
    </g>
    <Link x1={1250} y1={185} x2={1120} y2={250} t={t} at={q3} d={0.3} c={GOLD} bend={0.2} />
    {t >= q4 && <Pulse x={1290} y={140} t={t} at={q4} c={GOLD} R={150} n={2} />}
    {t >= th && t < land && <Pulse x={640} y={140} t={t} at={th} c="#fff" R={120} n={2} />}
    {/* hero */}
    <g opacity={rp(t, q3 - 0.05, 0.15)} transform={`translate(${HX},${HY - 80}) scale(${k * cash}) translate(${-HX},${-(HY - 80)})`}>
      <Big x={HX} y={HY} s={money(v, "+")} size={220} c={POS} />
    </g>
    {t >= land && <WHalo x={HX} y={HY - 80} w={1000} h={230} t={t} at={land} c={POS} />}
    {t >= q5 && <WHalo x={HX} y={HY - 80} w={1040} h={250} t={t} at={q5} c="#fff" R={160} />}
    {/* coins burst on the cash register */}
    {t >= q5 && Array.from({ length: 10 }, (_, i) => { const u = c01((t - q5) / 0.9); const a = -Math.PI / 2 + (i - 4.5) * 0.34; const d = 140 + 420 * u;
      return <circle key={i} cx={HX + Math.cos(a) * d * 1.3} cy={HY - 80 + Math.sin(a) * d * 0.55 - 60 * Math.sin(u * Math.PI)} r={9} fill="none" stroke={POS} strokeWidth={3} opacity={1 - u} />; })}
    <Pop x={HX} y={500} t={t} at={dol - 0.05}><Pill x={HX} y={500 + drift(t, 1, 3)} s="1 Nasdaq future" size={40} /></Pop>
    {/* tick under the counter: rolling digits rail */}
    <line x1={HX - 480} x2={lerp(HX - 480, HX + 480, rp(t, q3, 2.6, EIO))} y1={432} y2={432} stroke={POS} strokeOpacity={0.5} strokeWidth={2} />
    {t >= sev && t < land && <circle cx={lerp(HX - 480, HX + 480, rp(t, q3, 2.6, EIO))} cy={432} r={7} fill="#fff" />}
    <SunArc t={t} x={960} y={850} r={270} at={q5} run0={one} run1={q6} lbl={aft} />
    <Pop x={960} y={770} t={t} at={aft - 0.05}><Pill x={960} y={770} s="one afternoon" size={40} /></Pop>
    <Charge x={960 + 270} y={850} t={t} end={q6} d={1.2} c={GOLD} R={260} />
  </Svg>;
};

/** clock face (12 h): hands at minute-of-day m, optional GOLD elapsed arc from m0 to m. */
const DayClock: React.FC<{ t: number; x: number; y: number; r: number; m: number; m0?: number; e: number }> = ({ t, x, y, r, m, m0, e }) => {
  if (e <= 0.001) return null; const hf = ((m / 60) % 12) / 12, mf = (m % 60) / 60; const P = (f: number, rr: number) => [x + Math.sin(f * Math.PI * 2) * rr, y - Math.cos(f * Math.PI * 2) * rr] as const;
  const [hx, hy] = P(hf, r * 0.5), [mx, my] = P(mf, r * 0.8);
  const f0 = m0 !== undefined ? ((m0 / 60) % 12) / 12 : 0; const f1 = f0 + (m0 !== undefined ? (m - m0) / 720 : 0);
  return <g transform={`translate(${x},${y}) scale(${e}) translate(${-x},${-y})`}>
    <TickRing x={x} y={y} r={r + 4} t={t} n={60} major={5} c={W(0.55)} spin={0} />
    <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeOpacity={0.7} strokeWidth={2.2} />
    {m0 !== undefined && f1 > f0 + 0.002 && <><path d={arc(x, y, r - 14, f0, f1)} fill="none" stroke={GOLD} strokeWidth={10} strokeLinecap="round" />
      <path d={arc(x, y, r - 14, f0, f1)} fill="none" stroke={GOLD} strokeOpacity={0.18} strokeWidth={26} strokeLinecap="round" /></>}
    <line x1={x} y1={y} x2={hx} y2={hy} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
    <line x1={x} y1={y} x2={mx} y2={my} stroke="#fff" strokeWidth={3} strokeLinecap="round" />
    <circle cx={x} cy={y} r={10} fill={GOLD} />
    <circle cx={x} cy={y} r={r * 0.3 + 3 * Math.sin(t * 3)} fill="none" stroke={W(0.2)} strokeWidth={1.2} strokeDasharray="2 7" />
  </g>;
};

// ── q6 → q13 · THE DAY: paper card + shutter (Apr 9), calendar 2025, q8 CRASH "stocks in free fall" (dashed coral glyph, no values), q9 clock ticks to 9:37,
// q10 BIG REVEAL the card types "THIS IS A|GREAT TIME TO BUY!!!", q11 the gold arc sweeps 3 h 41 min to 1:18 pm, q12 PILL UP: second card "90-day tariff pause" + "90 days".
// b = [q6, ninth, q7, q8, free, fall, q9, t37, q10, great, buy, q11, hours, later, q12, ninety, tariff, pause, q13]
export const C6Day: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [q6, ninth, q7, q8, free, fall, q9, t37, q10, great, buy, q11, hours, later, q12, ninety, tariff, pause] = b;
  const sx = shake(t, q8, 24); const cin = back(t, q6, 0.55); const cx1 = lerp(1270 + 760, 1270, cin);
  const head = t < q7 ? "Apr 9" : t < q9 ? "Apr 9, 2025" : `Apr 9, 2025 · ${A.post}`;
  const typed = c01((t - q10) / (buy + 0.2 - q10));
  const M0 = 9 * 60 + 37, M1 = 13 * 60 + 18 + 40 / 60;
  const mm = t < q11 ? lerp(9 * 60, M0, Math.floor(rp(t, q9, t37 - q9 + 0.15, EIO) * 37) / 37) : lerp(M0, M1, rp(t, q11, later + 0.35 - q11, EIO));
  const timeL = t < q11 ? hhmm(mm) : t >= later + 0.35 ? A.pause : hhmm(mm);
  const CX = 520, CY = 590, CR = 180; const ce = back(t, q9 - 0.05, 0.5);
  const dimFall = 1 - rp(t, q12 - 0.3, 0.4); const fallE = rp(t, q8, 0.7, EIO);
  const c2 = back(t, q12, 0.55); const c2y = lerp(900, 690, c2);
  const tip = [CX + Math.sin(((M1 / 60) % 12) / 12 * Math.PI * 2) * CR * 0.95, CY - Math.cos(((M1 / 60) % 12) / 12 * Math.PI * 2) * CR * 0.95] as const;
  return <Svg><g transform={`translate(${sx},0)`}>
    {/* riser end + shutter */}
    <Charge x={1270} y={270} t={t} end={q6} d={0.3} c="#fff" R={300} />
    {t >= q6 && <Rings x={1270} y={270} t={t} at={q6} c="#fff" R={620} n={3} />}
    {/* calendar + 2025 */}
    <Pop x={400} y={190} t={t} at={ninth - 0.1}>
      <rect x={300} y={100} width={200} height={180} rx={18} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={2.2} />
      <rect x={300} y={100} width={200} height={50} rx={18} fill={W(0.12)} />
      <Lb x={400} y={138} s="APR" size={32} c={C.peach} />
      <Big x={400} y={258} s="9" size={110} />
    </Pop>
    <Pop x={640} y={190} t={t} at={q7 - 0.05}><Pill x={640} y={190 + drift(t, 0, 3)} s="2025" size={48} /></Pop>
    <Link x1={500} y1={150} x2={812} y2={190} t={t} at={q7 + 0.35} d={0.4} c={W(0.7)} bend={-0.1} />
    {/* stocks in free fall: dashed coral glyph (no values) */}
    <g opacity={dimFall}>
      {t >= q8 && <Rings x={1000} y={520} t={t} at={q8} c={NEG} R={620} n={4} />}
      <path d={`M1000,470 L1000,${lerp(470, 820, fallE)}`} fill="none" stroke={NEG} strokeWidth={4} strokeDasharray="10 10" strokeLinecap="round" />
      {fallE > 0.95 && <path d="M972,790 L1000,830 L1028,790" fill="none" stroke={NEG} strokeWidth={4} strokeLinecap="round" />}
      <Lb x={1060} y={520} s="stocks" size={40} c="#fff" a="start" o={rp(t, q8, 0.3)} />
      <Pop x={1250} y={640} t={t} at={free - 0.05}><Pill x={1250} y={640 + drift(t, 1, 4)} s="free fall" bg={NEG} size={52} /></Pop>
      {t >= fall && <Pulse x={1000} y={820} t={t} at={fall} c={NEG} R={220} n={2} />}
    </g>
    {/* the day clock: ticks to 9:37, then the 3 h 41 min sweep to 1:18 pm */}
    <DayClock t={t} x={CX} y={CY} r={CR} m={mm} m0={t >= q11 ? M0 : undefined} e={ce} />
    {t >= q9 && <Rings x={CX} y={CY} t={t} at={q9} c={GOLD} R={300} n={2} />}
    <g opacity={rp(t, q9, 0.3)}><Big x={CX} y={880} s={timeL} size={68} c={t >= later + 0.35 ? GOLD : "#fff"} /></g>
    {t >= t37 && t < q11 && <Pulse x={CX} y={CY} t={t} at={t37} c="#fff" R={160} n={2} />}
    <Pop x={CX} y={345} t={t} at={hours - 0.05}><Pill x={CX} y={345} s={A.gap} size={44} bg={GOLD} /></Pop>
    {/* card 1 — the 9:37 post */}
    <g opacity={t >= q12 ? lerp(1, 0.55, rp(t, q12, 0.4)) : 1}>
      <PostCard t={t} x={cx1} y={270} w={900} head={head} body={"THIS IS A|GREAT TIME TO BUY!!!"} size={56} type={typed} e={rp(t, q6 - 0.05, 0.12)} />
    </g>
    {typed < 1 && [0, 1].map((k) => <line key={k} x1={cx1 - 414} x2={cx1 - 414 + (k ? 500 : 760) * rp(t, q6 + 0.3 + k * 0.2, 0.5)} y1={285 + k * 68} y2={285 + k * 68} stroke={W(0.3)} strokeWidth={8} strokeDasharray="16 12" strokeLinecap="round" opacity={1 - typed * 3} />)}
    <Shutter x={1270} y={270} w={900} h={267} t={t} at={q6} />
    {t >= q10 && <Rings x={1270} y={300} t={t} at={q10} c={POS} R={700} n={4} />}
    {t >= buy + 0.2 && <WHalo x={1270} y={270} w={900} h={267} t={t} at={buy + 0.2} c={POS} R={90} />}
    {t >= great && t < q12 && <Link x1={710} y1={590} x2={820} y2={330} t={t} at={great} d={0.4} c={W(0.6)} bend={-0.15} />}
    {/* card 2 — the 1:18 pm pause */}
    {c2 > 0.001 && <PostCard t={t} x={1280} y={c2y} w={720} head={`Apr 9, 2025 · ${A.pause}`} body={"90-day tariff pause"} size={54} hl="90-day" e={rp(t, q12, 0.12)} />}
    <Pop x={1660} y={500} t={t} at={ninety - 0.05}><Pill x={1660} y={500 + drift(t, 2, 4)} s={`${A.pauseDays} days`} size={56} /></Pop>
    {t >= ninety && <Pulse x={1660} y={500} t={t} at={ninety} c={POS} R={200} n={2} />}
    {t >= tariff && <Link x1={tip[0]} y1={tip[1]} x2={915} y2={690} t={t} at={tariff} d={0.45} c={GOLD} bend={-0.15} />}
    {t >= pause && <Pulse x={1280} y={690} t={t} at={pause} c={GOLD} R={420} n={2} />}
  </g></Svg>;
};

// ── q13 → o1 · DATA STREAM + ROLL 1.6 s: the April 9 card collapses into one dot, streams pour in, the phyllotaxis field explodes into "12,045" posts.
// b = [q13, tested, q14, thousand, q15, forty5, land, posts]
export const C13Field: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [q13, tested, q14, th, q15, f45, land, posts] = b; const FX = 620, FY = 480;
  const col = rp(t, 0, q13 + 0.5, EIO); const v = Math.round(count(t, q14, 1.6, SRC.data.posts));
  const fe = t < q14 ? 0.08 * rp(t, 0, q14) : lerp(0.08, 1, rp(t, q14, 1.6, EIO));
  return <Svg>
    <Streams t={t} x0={80} x1={FX - 40} ys={[200, 330, 620, 760, 880]} ty={FY} o={rp(t, 0, 0.3)} />
    <Streams t={t + 0.4} x0={1840} x1={FX + 40} ys={[220, 760]} ty={FY} o={rp(t, q13, 0.3) * (1 - rp(t, q14, 0.4))} />
    {/* the April 9 card collapses into a single dot */}
    {col < 1 && <g opacity={1 - col * 0.6} transform={`translate(${lerp(1270, FX, col)},${lerp(270, FY, col)}) scale(${lerp(1, 0.02, col)})`}>
      <rect x={-450} y={-133} width={900} height={267} rx={26} fill="rgba(4,9,13,0.72)" stroke={W(0.55)} strokeWidth={2} /></g>}
    <TickRing x={FX} y={FY} r={370} t={t} n={120} major={10} c={W(0.35)} spin={t >= tested ? 18 : 4} e={rp(t, 0.1, 0.6)} />
    {t >= tested && <path d={arc(FX, FY, 390, (t * 0.6) % 1, (t * 0.6) % 1 + 0.12)} fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" />}
    <PhylloField x={FX} y={FY} R={340} n={1000} t={t} e={fe} lit={t >= land ? 1 : 0} />
    {t >= q14 && <Rings x={FX} y={FY} t={t} at={q14} c="#fff" R={460} n={4} />}
    {t >= q15 && <Pulse x={FX} y={FY} t={t} at={q15} c={W(0.8)} R={380} n={2} />}
    <Link x1={FX + 380} y1={FY} x2={1110} y2={FY - 20} t={t} at={q14} d={0.4} c={W(0.6)} />
    <g opacity={rp(t, q14 - 0.05, 0.2)}><Big x={1420} y={540} s={v.toLocaleString("en-US")} size={200} /></g>
    {t >= land && <WHalo x={1420} y={470} w={640} h={210} t={t} at={land} c="#fff" />}
    <Pop x={1420} y={650} t={t} at={posts - 0.05}><Pill x={1420} y={650} s="posts" size={52} /></Pop>
    <Lb x={1420} y={300} s="tested" size={40} c={POS} o={rp(t, tested, 0.3)} />
    {t >= f45 && t < land && <circle cx={1420} cy={330} r={6} fill={POS} />}
  </Svg>;
};

/** "12,045 posts" memory pill at the top of the promise beats (flies in from the counter on the first beat). */
export const PostsTop: React.FC<{ t: number; fly?: boolean }> = ({ t, fly }) => {
  const s = `${SRC.data.posts.toLocaleString("en-US")} posts`;
  if (fly && t < 0.55) return <Svg><Fly s={SRC.data.posts.toLocaleString("en-US")} x1={1420} y1={540} x2={960} y2={128} t={t} at={0} d={0.55} s1={200} s2={44} /></Svg>;
  return <Svg><Pill x={960} y={112} s={s} size={44} o={fly ? rp(t, 0.5, 0.15) : 1} /></Svg>;
};

/** extras over Promises4 (same layout xs 330/750/1170/1590, y 470). */
export const PromExtra: React.FC<{ t: number; i: number; b: number[] }> = ({ t, i, b }) => {
  const xs = [330, 750, 1170, 1590]; const X = xs[i], Y = 470;
  if (i === 0) { const [o1, word, mk, obey] = b; // 10 markets orbit promise 1, mint pulse on "obey"
    return <Svg>
      {t >= o1 && <Rings x={X} y={Y} t={t} at={o1} c={POS} R={300} n={3} />}
      {Array.from({ length: SRC.data.markets.length }, (_, k) => { const e = back(t, mk + k * 0.04, 0.4); const a = (k / 10) * Math.PI * 2 + t * 0.6;
        return e > 0 ? <circle key={k} cx={X + Math.cos(a) * 165 * e} cy={Y + Math.sin(a) * 165 * e} r={7} fill={k < 4 ? POS : W(0.6)} /> : null; })}
      {t >= obey && <Pulse x={X} y={Y} t={t} at={obey} c={POS} R={260} n={3} />}
      <Link x1={X + 140} y1={Y} x2={xs[1] - 140} y2={Y} t={t} at={word} d={0.5} c={W(0.5)} />
    </Svg>; }
  if (i === 1) { const [o2, mk, nev, fl] = b; const sl = slam(t, o2); // impact metal; two flat markets that never flinch
    return <Svg>
      {t >= o2 && <><Rings x={X} y={Y} t={t} at={o2} c="#fff" R={420} n={4} /><circle cx={X} cy={Y} r={128 * (sl > 0 ? lerp(1, 1.25, (sl - 1) / 1.2) : 1)} fill="none" stroke="#fff" strokeWidth={4} opacity={sl > 0 ? 0.4 + 0.6 * (sl - 1) / 1.2 : 0} /></>}
      {[0, 1].map((k) => { const e = back(t, mk + k * 0.12, 0.4); const y = 760 + k * 60;
        return <g key={k} opacity={c01(e)}><line x1={X - 150} x2={X + 150} y1={y} y2={y} stroke="#fff" strokeWidth={2.4} />
          <circle cx={X - 150 + ((t * 120 + k * 150) % 300)} cy={y} r={7} fill="#fff" />
          {t >= fl && <path d={`M${X - 150},${y - 6} Q${X},${y - 6 - 40 * Math.exp(-(t - fl) * 3) * Math.sin((t - fl) * 9)} ${X + 150},${y - 6}`} fill="none" stroke={NEG} strokeOpacity={0.5} strokeWidth={1.6} strokeDasharray="4 6" />}</g>; })}
      {t >= nev && <Pulse x={X} y={Y} t={t} at={nev} c="#fff" R={220} n={2} />}
      <Link x1={X + 140} y1={Y} x2={xs[2] - 140} y2={Y} t={t} at={fl} d={0.5} c={W(0.5)} />
    </Svg>; }
  const [o3, every, does] = b; // glitch + blip; a stream of post dots enters promise 3
  return <Svg>
    <Glitch t={t} at={o3} />
    {t >= o3 && <Rings x={X} y={Y} t={t} at={o3} c={GOLD} R={300} n={3} />}
    {t >= every && Array.from({ length: 12 }, (_, k) => { const u = ((t - every) * 0.8 + k / 12) % 1; const e = rp(t, every, 0.3);
      return <circle key={k} cx={lerp(820, X - 60, u)} cy={Y + (k % 3 - 1) * 26} r={6} fill="#fff" opacity={e * Math.sin(u * Math.PI)} />; })}
    {t >= does && <Pulse x={X} y={Y} t={t} at={does} c={GOLD} R={240} n={2} />}
    <Link x1={X + 140} y1={Y} x2={xs[3] - 140} y2={Y} t={t} at={does} d={0.5} c={W(0.5)} />
  </Svg>;
};

/** riser_reverse into `end`: rings converge onto (x,y) (overlay). */
export const RevCharge: React.FC<{ t: number; end: number; x?: number; y?: number }> = ({ t, end, x = 960, y = 470 }) => <Svg><Charge x={x} y={y} t={t} end={end} d={1} c={C.peach} R={700} /></Svg>;

// ── loop · TENSION PULSE: one white post dot → the XMeter idling at 1.0 (no value: unmeasured) → the "?".  b = [loop, loop2]
export const C9Loop: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [lp, lp2] = b; const MX = 620, MY = 520;
  return <Svg>
    <Charge x={1260} y={450} t={t} end={lp} d={0.3} c={C.peach} R={500} />
    {t >= lp && <Rings x={1260} y={450} t={t} at={lp} c={C.peach} R={520} n={4} />}
    <circle cx={170} cy={230} r={18 + 2 * Math.sin(t * 4)} fill="#fff" />
    <Lb x={170} y={300} s="1 post" size={30} c={W(0.8)} />
    <Link x1={190} y1={245} x2={MX - 40} y2={MY - 40} t={t} at={0.05} d={0.35} c="#fff" bend={0.1} />
    <XMeter t={t} x={MX} y={MY} r={190} v={1} from={1} e={rp(t, 0, 0.5)} showVal={false} c="#fff" label="× normal" />
    <Big x={MX} y={MY + 140} s="?" size={96} c={C.peach} o={rp(t, lp, 0.3)} />
    {t >= lp2 && <Pulse x={MX} y={MY} t={t} at={lp2} c={C.peach} R={320} n={3} />}
    <Link x1={MX + 260} y1={MY - 40} x2={1080} y2={460} t={t} at={lp2} d={0.3} c={C.peach} />
    <QMark t={t} x={1260} y={450} size={320} at={lp - 0.05} fs={false} />
  </Svg>;
};
