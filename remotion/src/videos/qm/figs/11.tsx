// QM v1 · 11_finale — native figures (thin luminous line art; no CSS filters; illustrative shapes carry no invented numbers).
// Printed numbers: 10 / 20 / 30% (answers.sizePct), 2020 (answers.bestYear), ≥ 10% (answers.gapUpPct), $376,922 (buggyPortfolio.end), 3 setups.
// The QM monogram is drawn here (no shared one existed); it never shares a frame with the OpenHedge logo.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, dr, Glow, path, TickRing, W, rp, lerp, c01, rng, EIO, GOLD, fmt$, SeerCandle } from "../motifs";
import { Check } from "../../exits1/figs/10";
import { SRC } from "../data";

type P = readonly [number, number];
const GA = Math.PI * (3 - Math.sqrt(5));
const ang = (u: number) => -Math.PI / 2 + u * Math.PI * 2;
const arcD = (cx: number, cy: number, r: number, u0: number, u1: number) => { const a0 = ang(u0), a1 = ang(u1); const big = u1 - u0 > 0.5 ? 1 : 0;
  return `M${cx + Math.cos(a0) * r},${cy + Math.sin(a0) * r} A${r},${r} 0 ${big} 1 ${cx + Math.cos(a1) * r},${cy + Math.sin(a1) * r}`; };
const pulse = (t: number, x: number, y: number, c: string, r0 = 14, span = 70, n = 3) => <g>{Array.from({ length: n }, (_, k) => { const ph = (Math.max(0, t) * 0.7 + k / n) % 1;
  return <circle key={k} cx={x} cy={y} r={r0 + ph * span} fill="none" stroke={c} strokeOpacity={0.45 * (1 - ph)} strokeWidth={2} />; })}</g>;

/** The QM monogram: thin tick ring + dotted inner ring + "QM" initials; optional name pill below. (No photo, respectful.) */
export const Monogram: React.FC<{ x: number; y: number; r?: number; t: number; e?: number; o?: number; name?: boolean }> = ({ x, y, r = 130, t, e = 1, o = 1, name = true }) =>
  <g opacity={o}>
    <TickRing x={x} y={y} r={r} t={t} n={72} major={6} c={W(0.6)} e={e} spin={3} />
    <circle cx={x} cy={y} r={r * 0.8} fill="rgba(4,9,13,0.55)" stroke={C.peach} strokeOpacity={0.55 * c01(e)} strokeWidth={1.6} strokeDasharray="2 7" />
    <text x={x} y={y + r * 0.22} textAnchor="middle" fill={C.peach} fontFamily={display} fontWeight={300} fontSize={r * 0.62} letterSpacing="-0.02em" opacity={c01(e * 1.5)}>QM</text>
    {name && <Pill x={x} y={y + r + 62} s="Qullamaggie" size={28} o={c01(e * 1.5 - 0.5)} />}
  </g>;

/** Dashed draw-on line: slices the polyline by e (pathLength-based draw-on can't be dashed). */
export const dl = (pts: readonly P[], e: number, c: string, sw: number, dash: string) => { if (e <= 0) return null; const n = pts.length - 1; const f = Math.min(1, e) * n; const k = Math.floor(f);
  const out = pts.slice(0, k + 1).concat(k < n ? [[lerp(pts[k][0], pts[k + 1][0], f - k), lerp(pts[k][1], pts[k + 1][1], f - k)] as P] : []);
  return <path d={path(out)} fill="none" stroke={c} strokeWidth={sw} strokeDasharray={dash} strokeLinecap="round" />; };
const seg = (x0: number, y0: number, x1: number, y1: number, n = 40) => Array.from({ length: n + 1 }, (_, i) => [lerp(x0, x1, i / n), lerp(y0, y1, i / n)] as P);
export { seg };

/** "≠" drawn as strokes (the font renders ≠ poorly). */
export const NotEq: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number }> = ({ x, y, s = 60, c = GOLD, o = 1 }) =>
  <g transform={`translate(${x},${y})`} opacity={o} stroke={c} strokeWidth={Math.max(3, s * 0.08)} strokeLinecap="round">
    <line x1={-s * 0.5} x2={s * 0.5} y1={-s * 0.18} y2={-s * 0.18} /><line x1={-s * 0.5} x2={s * 0.5} y1={s * 0.18} y2={s * 0.18} /><line x1={s * 0.2} y1={-s * 0.5} x2={-s * 0.2} y2={s * 0.5} /></g>;

/** Five ruled lines (the free rules) inside a thin card, centred (x, y). */
export const RuleCard: React.FC<{ x: number; y: number; w?: number; h?: number; e?: number; o?: number }> = ({ x, y, w = 300, h = 360, e = 1, o = 1 }) =>
  <g opacity={o}>
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={18} fill="rgba(4,9,13,0.5)" stroke={W(0.7)} strokeWidth={2} pathLength={1} strokeDasharray={`${c01(e * 1.4)} 1`} />
    {[0, 1, 2, 3, 4].map((k) => { const yy = y - h * 0.3 + k * h * 0.15; const ek = c01(e * 1.6 - 0.3 - k * 0.12);
      return <g key={k} opacity={ek}><circle cx={x - w * 0.3} cy={yy} r={5} fill={C.peach} />{dr(`M${x - w * 0.22},${yy} H${x + w * (k % 2 ? 0.12 : 0.3)}`, ek, "#fff", 2.5)}</g>; })}
  </g>;

// ═════════ honest · a1 · a2 · a3 · a4 — four answers as orbit nodes around the monogram. step = lit node (0 none). b = appear beats.
const ANS = ["picks", "sizes", "other setups", "survivorship"];
const TH = [-2.4, -0.74, 0.74, 2.4];
export const Answers4: React.FC<{ t: number; step: number; b?: number[]; honest?: number; ok?: number; sub?: { s: string; at: number } }> = ({ t, step, b = [-1, -1, -1, -1], honest, ok, sub }) => {
  const cx = 960, cy = 480, rx = 450, ry = 210; const pos = TH.map((a) => [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] as P);
  const lit = step > 0 ? rp(t, 0.1, 0.5, EIO) : 0; const hon = honest === undefined ? 0 : rp(t, honest, 0.5); const okE = ok === undefined ? 0 : rp(t, ok, 0.6, EIO);
  const oa = t * 0.45; const od: P = [cx + rx * Math.cos(oa), cy + ry * Math.sin(oa)];
  return <Svg>
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={W(0.22)} strokeWidth={1.4} strokeDasharray="3 9" opacity={rp(t, 0, 0.6)} />
    <circle cx={od[0]} cy={od[1]} r={5} fill={C.peach} opacity={0.8 * rp(t, 0.2)} />
    <Monogram x={cx} y={cy} r={120} t={t} e={b[0] < 0 ? 1 : rp(t, 0, 0.8)} />
    {okE > 0 && <circle cx={cx} cy={cy} r={150} fill="none" stroke={POS} strokeWidth={3} pathLength={1} strokeDasharray={`${okE} 1`} transform={`rotate(-90 ${cx} ${cy})`} />}
    {pos.map(([x, y], i) => { const e = rp(t, b[i], 0.4); const cur = step === i + 1; const done = i < step - 1 || hon > 0; const R = 46 + (cur ? 16 * lit : 0);
      const dx = x - cx, dy = y - cy, L = Math.hypot(dx, dy); const x0 = cx + (dx / L) * 160, y0 = cy + (dy / L) * 160, x1 = x - (dx / L) * (R + 6), y1 = y - (dy / L) * (R + 6);
      return <g key={i} opacity={e * (step > 0 && !cur ? 0.55 : 1)}>
        <line x1={x0} y1={y0} x2={x1} y2={y1} stroke={W(0.25)} strokeWidth={1.4} strokeDasharray="3 7" />
        {cur && <Glow d={`M${x0},${y0} L${x1},${y1}`} c={GOLD} sw={2} e={lit} />}
        {cur && pulse(t, x, y, GOLD, R + 4, 60)}
        <circle cx={x} cy={y} r={R} fill="rgba(4,9,13,0.6)" stroke={cur ? GOLD : done ? POS : W(0.55)} strokeWidth={cur ? 3 : 1.8} />
        <text x={x} y={y + 14} textAnchor="middle" fill={cur ? GOLD : "#fff"} fontFamily={display} fontWeight={300} fontSize={40}>{i + 1}</text>
        <Lb x={x} y={i === 0 || i === 1 ? y - R - 28 : y + R + 48} s={ANS[i]} size={cur ? 36 : 28} c={cur ? "#fff" : C.text2} w={cur ? 500 : 400} />
        {done && hon > 0 && <Check e={rp(t, honest! + i * 0.12, 0.4)} x={x + R * 0.72} y={y - R * 0.72} r={16} />}
      </g>; })}
    <Pill x={960} y={150} s="honest" bg={POS} size={32} o={hon} />
    {sub && <Pill x={960} y={150} s={sub.s} size={32} o={rp(t, sub.at)} />}
  </Svg>;
};

// ═════════ hand · hundreds of setups pass the rules; he trades a handful.  b = [hundreds, pass, handful]
const LAT = (() => { const q = rng(311); const pick = [55, 99, 160, 211, 266]; return Array.from({ length: 12 * 26 }, (_, k) => ({ i: k % 26, j: Math.floor(k / 26), pass: q() < 0.42 || pick.includes(k), pick: pick.includes(k), d: q() })); })();
export const Handful: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const pk = rp(t, b[2] - 0.1, 0.5, EIO);
  return <Svg>
    {LAT.map((p, k) => { const x = 310 + p.i * 52, y = 200 + p.j * 52; const ap = rp(t, b[0] - 0.4 + (p.i + p.j) * 0.018, 0.3); const ps = p.pass ? rp(t, b[1] + p.d * 0.5, 0.3) : 0;
      if (p.pick && pk > 0) return <g key={k}>{pulse(t, x, y, GOLD, 10, 36, 2)}<circle cx={x} cy={y} r={lerp(6, 11, pk)} fill={GOLD} /></g>;
      return <circle key={k} cx={x} cy={y} r={p.pass ? lerp(3.5, 6, ps) : 3.5} fill={ps > 0 ? "#fff" : "none"} fillOpacity={0.85} stroke={W(0.55)} strokeWidth={1.3}
        opacity={ap * (1 - 0.75 * pk)} />; })}
    <Pill x={960} y={130} s="pass the rules" size={30} o={rp(t, b[1]) * (1 - pk)} />
    <Pill x={960} y={850} s="a handful" bg={GOLD} size={32} o={pk} />
  </Svg>;
};

// ═════════ eye · chosen by eye, by theme, by the story: an almond eye whose iris follows the handful orbiting it.  b = [eye, theme, story]
export const EyePick: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 470; const e = rp(t, 0.05, 0.9, EIO); const ta = t * 0.6; const tgt: P = [cx + Math.cos(ta) * 640, cy + Math.sin(ta) * 330];
  const ix = cx + Math.cos(ta) * 70 * e, iy = cy + Math.sin(ta) * 36 * e;
  const pills: [string, number, number, number][] = [["eye", 420, 190, b[0]], ["theme", 1500, 190, b[1]], ["story", 960, 860, b[2]]];
  return <Svg>
    <Glow d={`M560,${cy} Q${cx},170 1360,${cy} Q${cx},770 560,${cy}`} c="#fff" sw={2} e={e} />
    <defs><clipPath id="q11-eye"><path d={`M560,${cy} Q${cx},170 1360,${cy} Q${cx},770 560,${cy} Z`} /></clipPath></defs>
    <g clipPath="url(#q11-eye)" opacity={e}>
      <TickRing x={ix} y={iy} r={118} t={t} n={60} major={5} c={W(0.55)} spin={6} />
      <circle cx={ix} cy={iy} r={74} fill="none" stroke={GOLD} strokeWidth={2.2} />
      <circle cx={ix} cy={iy} r={24} fill={GOLD} />
    </g>
    {[0, 1, 2, 3, 4].map((k) => { const a = ta + k * 0.32 - 0.64; const x = cx + Math.cos(a) * 640, y = cy + Math.sin(a) * 330;
      return <circle key={k} cx={x} cy={y} r={10} fill={GOLD} opacity={rp(t, 0.3 + k * 0.08)} />; })}
    <line x1={ix} y1={iy} x2={tgt[0]} y2={tgt[1]} stroke={GOLD} strokeOpacity={0.35} strokeWidth={1.4} strokeDasharray="3 8" opacity={e} />
    {pills.map(([s, x, y, at]) => <g key={s} opacity={rp(t, at)}>
      <line x1={ix} y1={iy} x2={x} y2={y} stroke={W(0.25)} strokeWidth={1.3} strokeDasharray="2 8" />
      <Pill x={x} y={y} s={s} size={34} /></g>)}
  </Svg>;
};

// ═════════ list · that part doesn't fit in a rule list: the handful bounces off the card of rules.  b = [fit]
export const RuleList: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const try_ = rp(t, b[0] - 0.6, 0.6, EIO) * (1 - rp(t, b[0] + 0.1, 0.6, EIO)); const ne = rp(t, b[0] + 0.1, 0.4);
  return <Svg>
    <RuleCard x={600} y={460} w={360} h={440} e={rp(t, 0, 0.9)} />
    <Lb x={600} y={740} s="rule list" size={30} c="#fff" o={rp(t, 0.4)} />
    <TickRing x={1320} y={460} r={170} t={t} n={60} major={5} c={GOLD} o={0.55 * rp(t, 0.2)} />
    {[0, 1, 2, 3, 4].map((k) => { const a = k * 1.256 + t * 0.4; const hx = 1320 + Math.cos(a) * 70, hy = 460 + Math.sin(a) * 70; const x = lerp(hx, 830 + k * 6, try_ * 0.85), y = lerp(hy, 380 + k * 40, try_ * 0.85);
      return <circle key={k} cx={x} cy={y} r={11} fill={GOLD} opacity={rp(t, 0.3 + k * 0.06)} />; })}
    <Lb x={1320} y={740} s="by eye" size={30} c={GOLD} o={rp(t, 0.5)} />
    <NotEq x={960} y={460} s={110} o={ne} />
  </Svg>;
};

// ═════════ pct · ten, twenty, up to thirty percent of the account in one stock: sectors on one account ring.  b = [ten, twenty, thirty, one]
export const SizeRing: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 460, R = 260; const [p1, p2, p3] = SRC.answers.sizePct; const s = [rp(t, b[0] - 0.1, 0.5, EIO), rp(t, b[1] - 0.1, 0.5, EIO), rp(t, b[2] - 0.1, 0.5, EIO)];
  const cur = t >= b[2] ? p3 : t >= b[1] ? p2 : t >= b[0] ? p1 : 0; const cols = [POS, POS, GOLD]; const ends = [p1, p2, p3].map((v) => v / 100);
  return <Svg>
    <TickRing x={cx} y={cy} r={R} t={t} n={100} major={10} c={W(0.5)} spin={0} e={rp(t, 0, 0.8)} />
    <circle cx={cx} cy={cy} r={R * 0.86} fill="none" stroke={W(0.14)} strokeWidth={2} strokeDasharray="2 8" />
    {s.map((e, k) => { const u0 = k ? ends[k - 1] : 0; if (e <= 0) return null; return <g key={k}>
      <Glow d={arcD(cx, cy, R * 0.86, u0, lerp(u0, ends[k], e))} c={cols[k]} sw={6} />
      <line x1={cx} y1={cy} x2={cx + Math.cos(ang(lerp(u0, ends[k], e))) * R * 0.86} y2={cy + Math.sin(ang(lerp(u0, ends[k], e))) * R * 0.86} stroke={cols[k]} strokeOpacity={0.5} strokeWidth={1.4} />
      <Lb x={cx + Math.cos(ang(ends[k])) * (R + 62)} y={cy + Math.sin(ang(ends[k])) * (R + 62) + 10} s={`${[p1, p2, p3][k]}%`} size={32} c={cols[k]} o={e} /></g>; })}
    <line x1={cx} y1={cy} x2={cx} y2={cy - R * 0.86} stroke={W(0.4)} strokeWidth={1.4} />
    <circle cx={cx} cy={cy} r={150} fill="rgba(4,9,13,0.75)" />
    {cur > 0 && <Big x={cx} y={cy + 36} s={`${cur}%`} size={104} c={cur === p3 ? GOLD : "#fff"} />}
    <Lb x={cx} y={cy + 96} s="of the account" size={26} o={rp(t, b[0])} />
    <Pill x={cx} y={830} s="one stock" size={32} o={rp(t, b[3])} />
  </Svg>;
};

// ═════════ y2020 · in my data 2020 was by far the best year: a year ring, 2020 lit.  b = [twenty, best]
export const YearRing: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 470, R = 280; const years = Array.from({ length: 9 }, (_, i) => 2018 + i); const lit = rp(t, b[0] - 0.1, 0.5, EIO); const hand = t < b[0] ? ang(t * 0.35) : ang(2 / 9);
  return <Svg>
    <TickRing x={cx} y={cy} r={R - 40} t={t} n={108} major={12} c={W(0.35)} e={rp(t, 0, 0.8)} />
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.2)} strokeDasharray="3 9" />
    <line x1={cx} y1={cy} x2={cx + Math.cos(hand) * (R - 60)} y2={cy + Math.sin(hand) * (R - 60)} stroke={W(0.4)} strokeWidth={1.6} opacity={1 - lit} />
    {years.map((y, i) => { const a = ang(i / 9); const x = cx + Math.cos(a) * R, yy = cy + Math.sin(a) * R; const is = y === SRC.answers.bestYear; const e = rp(t, 0.1 + i * 0.07, 0.4);
      return <g key={y} opacity={e * (is ? 1 : 1 - 0.5 * lit)}>
        {is && lit > 0 && <><Glow d={`M${cx},${cy} L${x},${yy}`} c={GOLD} sw={2.4} e={lit} />{pulse(t, x, yy, GOLD, 16, 60)}</>}
        <circle cx={x} cy={yy} r={is ? lerp(9, 16, lit) : 8} fill={is && lit > 0 ? GOLD : "rgba(4,9,13,0.8)"} stroke={is && lit > 0 ? GOLD : W(0.7)} strokeWidth={2} />
        <Lb x={cx + Math.cos(a) * (R + 64)} y={cy + Math.sin(a) * (R + 64) + 10} s={`${y}`} size={is ? 34 : 28} c={is && lit > 0 ? GOLD : C.text2} /></g>; })}
    <circle cx={cx} cy={cy} r={170} fill="rgba(4,9,13,0.7)" opacity={lit} />
    <Big x={cx} y={cy + 30} s={`${SRC.answers.bestYear}`} size={110} c={GOLD} o={lit} />
    <Pill x={cx} y={cy + 110} s="best year" bg={GOLD} size={30} o={rp(t, b[1])} />
  </Svg>;
};

// ═════════ few · a few huge trades in a year like that can make a career: a polar histogram of trades; three spikes tower.  b = [huge, career]
const POLAR = (() => { const q = rng(2020); return Array.from({ length: 140 }, () => ({ w: q() < 0.32, L: 6 + q() * 26 })); })();
const HUGE = [17, 61, 103];
export const FewHuge: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 470, r0 = 170; const hg = rp(t, b[0] - 0.1, 0.7, EIO); const cr = rp(t, b[1] - 0.2, 1.0, EIO);
  return <Svg>
    <circle cx={cx} cy={cy} r={r0} fill="none" stroke={W(0.35)} strokeWidth={1.4} />
    {POLAR.map((p, k) => { const a = ang(k / 140); const e = rp(t, 0.05 + k * 0.005, 0.3); const big = HUGE.includes(k); const L = big ? lerp(p.L + 10, 220, hg) : p.L;
      const out = big || p.w; const r1 = out ? r0 + L * e : r0 - L * 0.6 * e; const col = big && hg > 0 ? GOLD : p.w ? POS : NEG;
      return <line key={k} x1={cx + Math.cos(a) * r0} y1={cy + Math.sin(a) * r0} x2={cx + Math.cos(a) * r1} y2={cy + Math.sin(a) * r1} stroke={col} strokeWidth={big ? 4 : 2} strokeOpacity={big ? 1 : 0.7} strokeLinecap="round" />; })}
    {HUGE.map((k) => { const a = ang(k / 140); return <circle key={k} cx={cx + Math.cos(a) * (r0 + 220 * hg + 4)} cy={cy + Math.sin(a) * (r0 + 220 * hg + 4)} r={9} fill={GOLD} opacity={hg} />; })}
    {cr > 0 && <g>{dr(arcD(cx, cy, 400, 0, 0.999), cr, GOLD, 2.2, { strokeDasharray: undefined, strokeOpacity: 0.8 })}</g>}
    <Big x={cx} y={cy + 32} s={`${SRC.answers.bestYear}`} size={90} c="#fff" o={rp(t, 0.2)} />
    <Pill x={330} y={160} s="a few huge trades" bg={GOLD} size={30} o={hg} />
    <Pill x={1620} y={160} s="a career" size={30} o={cr} />
  </Svg>;
};

// ═════════ gap · stocks that gap up 10% or more on big earnings news (untested here, dashed).
//   b = [earnings, ten, news, untested]; tag = optional corner pill.
export const EarningsGap: React.FC<{ t: number; b: [number, number, number, number]; tag?: { s: string; at: number } }> = ({ t, b, tag }) => {
  const q = rng(36); let v = 0; const pre = Array.from({ length: 50 }, (_, i) => { v += (q() - 0.5) * 14; return [300 + i * 12.6, 640 + v * 0.6 - i * 0.4] as P; });
  const pe = pre[pre.length - 1]; const post = Array.from({ length: 50 }, (_, i) => { const u = i / 49; return [1020 + u * 600, 430 - u * 110 + Math.sin(u * 9) * 14] as P; });
  const d0 = rp(t, 0, 0.9, EIO); const jump = rp(t, Math.min(b[0], b[1]) - 0.5, 0.5, EIO); const d1 = rp(t, Math.min(b[0], b[1]), 0.9, EIO); const br = rp(t, b[1] - 0.1, 0.5); const nw = rp(t, b[2] - 0.1, 0.5); const un = rp(t, b[3], 0.5);
  const gx = 975, gLo = pe[1] - 20, gHi = 455;
  return <Svg>
    <line x1={260} x2={1660} y1={780} y2={780} stroke={W(0.25)} />
    <Glow d={path(pre)} c="#fff" sw={2.2} e={d0} />
    <rect x={pe[0] - 18} y={gLo} width={20} height={44} rx={3} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2} opacity={d0} />
    {jump > 0 && <>
      <line x1={pe[0] - 40} x2={1080} y1={gLo} y2={gLo} stroke={GOLD} strokeWidth={1.6} strokeDasharray="4 8" opacity={jump} />
      <line x1={900} x2={1080} y1={gHi} y2={gHi} stroke={GOLD} strokeWidth={1.6} strokeDasharray="4 8" opacity={jump} />
      {dl(seg(gx, gLo, gx, gHi), jump, GOLD, 3, "6 8")}
      <rect x={1002} y={gHi - 36} width={20} height={52} rx={3} fill="rgba(4,9,13,0.6)" stroke={POS} strokeWidth={2} opacity={jump} /></>}
    {dl(post, d1, POS, 2.6, "8 9")}
    <g opacity={br}>{dr(`M1110,${gLo} h18 V${gHi} h-18`, br, GOLD, 2.4)}<Big x={1150} y={(gLo + gHi) / 2 + 22} s={`≥ ${SRC.answers.gapUpPct}%`} size={64} c={GOLD} a="start" /></g>
    <Pill x={gx} y={850} s="earnings" size={32} o={rp(t, b[0])} />
    {nw > 0 && <>{pulse(t - b[2], gx, (gLo + gHi) / 2, GOLD, 20, 120)}<Pill x={760} y={300} s="big news" bg={GOLD} size={30} o={nw} /></>}
    <Pill x={1480} y={220} s="untested" bg={NEG} size={32} o={un} />
    {tag && <Pill x={420} y={200} s={tag.s} size={32} o={rp(t, tag.at)} />}
  </Svg>;
};

// ═════════ a4 · name · thousands of traders use these rules; we know his name because it worked for him.  b = [rules, name, worked]
const CROWD_N = 1000, HI = 377;
export const Crowd: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cx = 900, cy = 470, s = 12.2; const nm = rp(t, b[1] - 0.1, 0.5, EIO); const wk = rp(t, b[2] - 0.1, 0.9, EIO);
  const P_ = (i: number) => { const r = s * Math.sqrt(i + 0.5), a = i * GA + t * 0.03; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as P; };
  const h = P_(HI);
  return <Svg>
    {Array.from({ length: CROWD_N }, (_, i) => { if (i === HI) return null; const [x, y] = P_(i); return <circle key={i} cx={x} cy={y} r={3.2} fill={W(0.6)} opacity={rp(t, (i / CROWD_N) * 1.0, 0.2) * (1 - 0.6 * nm)} />; })}
    <circle cx={cx} cy={cy} r={s * Math.sqrt(CROWD_N) + 18} fill="none" stroke={W(0.2)} strokeDasharray="2 8" />
    <Pill x={1600} y={200} s="same rules" size={30} o={rp(t, b[0])} />
    {nm > 0 && <g>
      {pulse(t - b[1], h[0], h[1], GOLD, 14, 70)}
      <circle cx={h[0]} cy={h[1]} r={lerp(3, 11, nm)} fill={GOLD} />
      <line x1={h[0]} y1={h[1]} x2={1500} y2={470} stroke={GOLD} strokeOpacity={0.5} strokeWidth={1.4} strokeDasharray="3 7" opacity={nm} />
      <Pill x={1560} y={470} s="Qullamaggie" size={32} o={nm} />
    </g>}
    {wk > 0 && <Glow d={path(Array.from({ length: 30 }, (_, k) => { const u = k / 29; return [1440 + u * 260, 720 - Math.pow(u, 1.6) * 150 + Math.sin(u * 8) * 6] as P; }))} c={POS} sw={2.4} e={wk} />}
  </Svg>;
};

// ═════════ famous · one famous account can't prove a method works for you: the σ/√n envelope is widest at n = 1.  b = [prove, you]
export const OneDot: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const x0 = 320, x1 = 1640, cy = 470, A = 320; const X = (n: number) => x0 + (Math.log10(n) / 3) * (x1 - x0); const e = rp(t, 0.1, 1.0, EIO); const pr = rp(t, b[0] - 0.1, 0.5, EIO); const yu = rp(t, b[1] - 0.1, 0.5);
  const env = (sg: number) => path(Array.from({ length: 80 }, (_, k) => { const n = Math.pow(10, (k / 79) * 3); return [X(n), cy - sg * A / Math.sqrt(n)] as P; }));
  return <Svg>
    <line x1={x0} x2={x1} y1={cy} y2={cy} stroke={W(0.35)} strokeWidth={1.4} />
    <Glow d={env(1)} c="#fff" sw={1.8} e={e} o={0.8} /><Glow d={env(-1)} c="#fff" sw={1.8} e={e} o={0.8} />
    {Array.from({ length: 12 }, (_, k) => { const n = Math.pow(10, 0.25 + k * 0.23); return <line key={k} x1={X(n)} x2={X(n)} y1={cy - A / Math.sqrt(n)} y2={cy + A / Math.sqrt(n)} stroke={W(0.18)} strokeDasharray="2 6" opacity={e} />; })}
    <Lb x={1460} y={360} s="σ/√n" size={44} c={C.peach} o={rp(t, 0.6)} />
    <g opacity={pr}><line x1={x0} x2={x0} y1={cy - A} y2={cy + A} stroke={NEG} strokeWidth={3} />{[-1, 1].map((sg) => <line key={sg} x1={x0 - 22} x2={x0 + 22} y1={cy + sg * A} y2={cy + sg * A} stroke={NEG} strokeWidth={3} />)}</g>
    {pulse(t, x0, cy, GOLD, 14, 50, 2)}
    <circle cx={x0} cy={cy} r={12} fill={GOLD} opacity={rp(t, 0)} />
    <Lb x={x0 + 40} y={cy - 24} s="n = 1" size={34} c={GOLD} a="start" o={rp(t, 0.3)} />
    <Pill x={520} y={110} s="one famous account" bg={GOLD} size={30} o={rp(t, 0.2)} />
    <g opacity={yu}><circle cx={x0} cy={cy + 210} r={10} fill={POS} /><Pill x={x0 - 90} y={cy + 210} s="you" bg={POS} size={30} /></g>
  </Svg>;
};

// ═════════ why · why give the strategy away for free: the rules card leaves the monogram as a free card (open padlock).  b = [give, free]
export const FreeRules: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const mv = rp(t, b[0] - 0.1, 0.9, EIO); const x = lerp(560, 1360, mv); const fr = rp(t, b[1] - 0.1, 0.5, EIO);
  return <Svg>
    <Monogram x={560} y={470} r={150} t={t} e={rp(t, 0, 0.7)} />
    <line x1={720} x2={x - 170} y1={470} y2={470} stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="3 8" opacity={mv} />
    <RuleCard x={x} y={470} w={280} h={340} e={rp(t, 0.1, 0.8)} o={mv} />
    <g transform={`translate(${x},${255})`} opacity={fr}>
      <path d={`M-30,0 L-30,-30 A30,30 0 0 1 30,-30 L30,${-14 - 26 * fr}`} fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" />
      <rect x={-44} y={0} width={88} height={64} rx={12} fill="rgba(4,9,13,0.8)" stroke={POS} strokeWidth={3} /><circle cx={0} cy={30} r={7} fill={POS} /></g>
    <Pill x={1360} y={720} s="free" bg={POS} size={36} o={fr} />
    <text x={960} y={330} textAnchor="middle" fill={GOLD} fontFamily={display} fontWeight={300} fontSize={130} opacity={rp(t, 0.2) * (1 - 0.6 * fr)}>?</text>
  </Svg>;
};

// ═════════ secret · because, the data says, the rules were never where the money came from.  b = [data, rules, never, money]
export const Secret: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const nv = rp(t, b[2] - 0.1, 0.4, EIO); const mo = rp(t, b[3] - 0.1, 0.6, EIO); const lk = rp(t, 0.3, 0.7, EIO);
  return <Svg>
    <Pill x={960} y={150} s="the data says" size={32} o={rp(t, b[0])} />
    <RuleCard x={600} y={480} w={300} h={360} e={rp(t, 0, 0.9)} />
    <Pill x={600} y={740} s="free rules" size={30} o={rp(t, b[1])} />
    {dl(seg(770, 480, 1130, 480), lk, nv > 0 ? NEG : W(0.5), 2, "6 9")}
    {nv > 0 && <g transform="translate(950,480)">{[-1, 1].map((sg) => <line key={sg} x1={-40 * nv} y1={-40 * nv * sg} x2={40 * nv} y2={40 * nv * sg} stroke={NEG} strokeWidth={6} strokeLinecap="round" />)}</g>}
    <g transform={`translate(${1320 + 40 * mo},480)`} opacity={rp(t, 0.2)}>
      <TickRing x={0} y={0} r={170} t={t} n={60} major={5} c={GOLD} o={0.8} />
      {mo > 0 && pulse(t - b[3], 0, 0, GOLD, 180, 80, 2)}
      <Big x={0} y={55} s="$" size={160} c={GOLD} />
    </g>
    <Lb x={1360} y={740} s="the money" size={30} c={GOLD} o={mo} />
  </Svg>;
};

// ═════════ edge · my read: the edge is the judgment and the sizing, and you can't publish those.  b = [read, judgment, sizing, publish]
export const Edge: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const j = rp(t, b[1] - 0.1, 0.7, EIO), s = rp(t, b[2] - 0.1, 0.7, EIO), pb = rp(t, b[3] - 0.1, 0.5, EIO);
  const circ = (cx: number, c: string, e: number) => <Glow d={arcD(cx, 480, 190, 0, 0.999)} c={c} sw={2.4} e={e} />;
  return <Svg>
    <Pill x={960} y={150} s="my read" size={32} o={rp(t, b[0])} />
    <RuleCard x={400} y={480} w={220} h={280} e={1} o={0.6 * rp(t, 0, 0.5)} />
    <Lb x={400} y={680} s="free rules" size={28} o={0.8 * rp(t, 0.2)} />
    {dl(seg(530, 480, 830, 480), rp(t, 0.3, 0.6), W(0.4), 2, "5 9")}
    {pb > 0 && <g transform="translate(680,480)">{[-1, 1].map((sg) => <line key={sg} x1={-30 * pb} y1={-30 * pb * sg} x2={30 * pb} y2={30 * pb * sg} stroke={NEG} strokeWidth={5} strokeLinecap="round" />)}</g>}
    {circ(1040, GOLD, j)}{circ(1340, POS, s)}
    <g opacity={j}><path d="M960,480 Q1000,440 1040,440 Q1080,440 1120,480 Q1080,520 1040,520 Q1000,520 960,480 Z" fill="none" stroke={GOLD} strokeWidth={2} /><circle cx={1040} cy={480} r={14} fill={GOLD} /></g>
    {s > 0 && <g><circle cx={1400} cy={480} r={56} fill="none" stroke={W(0.25)} />{dr(arcD(1400, 480, 56, 0, 0.3), s, POS, 6)}</g>}
    <Pill x={980} y={730} s="judgment" bg={GOLD} size={32} o={j} />
    <Pill x={1400} y={730} s="sizing" bg={POS} size={32} o={s} />
    {pb > 0 && <g transform={`translate(1190,${470 - 10 * (1 - pb)})`} opacity={pb}>
      <path d="M-24,0 L-24,-24 A24,24 0 0 1 24,-24 L24,0" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" />
      <rect x={-36} y={0} width={72} height={54} rx={10} fill="rgba(4,9,13,0.9)" stroke="#fff" strokeWidth={3} /><circle cx={0} cy={26} r={6} fill="#fff" /></g>}
  </Svg>;
};

// ═════════ line · seer · my $376,922 came from a stop that knew the future: the number rises, the seer candle reveals the after-entry low.
//   b = [three, seer, knew, future]
export const Seer11: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const m = rp(t, b[1] - 0.2, 0.7, EIO); const n0 = rp(t, b[0] - 0.1, 0.4); const rv = rp(t, b[2] - 0.2, 1.0, EIO);
  return <Svg>
    <g opacity={1 - m}><TickRing x={960} y={470} r={300} t={t} n={96} major={8} c={POS} o={0.6 * n0} /></g>
    <Big x={960} y={lerp(520, 150, m)} s={fmt$(SRC.buggyPortfolio.end)} size={lerp(150, 84, m)} c={m > 0.5 ? "#fff" : POS} o={n0} />
    <text x={1330} y={440} textAnchor="middle" fill={GOLD} fontFamily={display} fontWeight={300} fontSize={110} opacity={n0 * (1 - m)}>?</text>
    {m > 0 && <SeerCandle x={960} y={560} s={260} t={t} e={m} entry={0.22} reveal={rv} sweep={false} />}
    <Pill x={1050} y={690} s="stop" bg={NEG} size={28} o={rv} />
    <Pill x={1450} y={780} s="the future" bg={NEG} size={32} o={rp(t, b[3])} />
  </Svg>;
};

// ═════════ rule · stamp · the seal: "STOP NEVER HIT = SPOILER" as a ring legend; inside, a stop line the price never touches.
//   b = [press, stop, never, hit, strategy, spoiler]
export const Seal: React.FC<{ t: number; b: [number, number, number, number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 470, R = 330; const pr = rp(t, b[0] - 0.05, 0.22, EIO); const k = lerp(1.4, 1, pr); const o = lerp(0.3, 1, pr);
  const shake = pr > 0 && t < b[0] + 0.5 ? Math.sin((t - b[0]) * 60) * 6 * (1 - (t - b[0]) / 0.5) : 0;
  const sp = rp(t, b[5] - 0.1, 0.5); const st = rp(t, b[4] - 0.1, 0.4); const strike = rp(t, b[4] + 0.5, 0.35, EIO);
  const price = path(Array.from({ length: 60 }, (_, i) => { const u = i / 59; return [760 + u * 400, 430 - u * 90 + Math.sin(u * 11) * 22 + Math.sin(u * 4) * 16] as P; }));
  const wd = (at: number) => rp(t, at - 0.1, 0.35);
  return <Svg>
    <defs>
      <path id="q11-seal-top" d={`M${cx - 272},${cy} A272,272 0 0 1 ${cx + 272},${cy}`} />
      <path id="q11-seal-bot" d={`M${cx - 300},${cy} A300,300 0 0 0 ${cx + 300},${cy}`} />
    </defs>
    {pr > 0 && t < b[0] + 1.4 && pulse((t - b[0]) * 1.4, cx, cy, GOLD, R, 260, 3)}
    <g transform={`translate(${cx + shake},${cy}) scale(${k}) rotate(${(1 - pr) * -14 + t * 1.5}) translate(${-cx},${-cy})`} opacity={o}>
      <TickRing x={cx} y={cy} r={R + 12} t={0} n={120} major={10} c={GOLD} o={0.8} spin={0} />
      <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.55)" stroke={GOLD} strokeWidth={2.6} />
      <circle cx={cx} cy={cy} r={R - 16} fill="none" stroke={GOLD} strokeOpacity={0.5} strokeWidth={1.4} />
      <circle cx={cx} cy={cy} r={236} fill="none" stroke={GOLD} strokeOpacity={0.35} strokeWidth={1.2} strokeDasharray="2 7" />
      <text fill={GOLD} fontFamily={display} fontWeight={500} fontSize={38} letterSpacing="5"><textPath href="#q11-seal-top" startOffset="50%" textAnchor="middle">
        <tspan opacity={wd(b[1])}>STOP </tspan><tspan opacity={wd(b[2])}>NEVER </tspan><tspan opacity={wd(b[3])}>HIT</tspan></textPath></text>
      <text fill={GOLD} fontFamily={display} fontWeight={500} fontSize={38} letterSpacing="5" opacity={sp}><textPath href="#q11-seal-bot" startOffset="50%" textAnchor="middle">= SPOILER</textPath></text>
      {[-1, 1].map((sg) => <circle key={sg} cx={cx + sg * 286} cy={cy} r={5} fill={GOLD} />)}
    </g>
    <g opacity={pr}>
      {dl(seg(760, 560, 1160, 560), rp(t, b[1] - 0.1, 0.5, EIO), NEG, 3, "10 9")}
      {dr(price, rp(t, b[2] - 0.1, 0.8, EIO), "#fff", 2.4)}
      {wd(b[3]) > 0 && <g opacity={wd(b[3])}>{pulse(t - b[3], 1080, 560, NEG, 12, 40, 2)}<circle cx={1080} cy={560} r={12} fill="none" stroke={NEG} strokeWidth={2.4} strokeDasharray="3 4" /></g>}
      <Pill x={cx} y={650} s="strategy" size={32} o={st * (1 - 0.4 * sp)} />
      {strike > 0 && <line x1={cx - 90} y1={642} x2={cx - 90 + 180 * strike} y2={642} stroke={NEG} strokeWidth={5} strokeLinecap="round" />}
    </g>
  </Svg>;
};
