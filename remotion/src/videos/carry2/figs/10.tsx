// carry2 · 10_twin — the greedy twin's autopsy (native figures): the dollar divides into its coral twin, Bohr-like yield orbits
// 10 → 50 → 100, 901 perps on an Ulam spiral, 469 with a spot pair, the area funnel 901 → 469 → 10 (daily),
// the funding integral +23.2, the braid of daily switches → fees −34.6, the hedge scatter leaking −3.7, net −15.3,
// a cusp catastrophe (something extreme), lightning on the tallest yield, last Tuesday, the 100 % loan, a one-week credit history,
// the borrower dissolving, and the yield-vs-risk hyperbola where a too-high yield is a price tag on danger.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, rng, EIO, TEAL } from "../../gpt2/hooks";
import { LogoAt } from "../../gpt2/media";
import { CHAPTERS, SRC } from "../data";
import { Svg, W, Lb, Big, Pill, dr, poly, Burst, Coin, Twin, money } from "./08";

type F = React.FC<{ t: number; b: number[] }>;

// ───────── 1 · meet the twin: the dollar divides; one change (top 10).  b = [one]
export const Divide: F = ({ t, b }) => {
  const u = rp(t, 0.25, 1.1, EIO); const cy = 470; const lx = 960 - 300 * u, rx = 960 + 300 * u; const neck = c01(1 - u / 0.55);
  const sw = rp(t, b[0] + 0.2, 0.4, EIO);
  return <Svg>
    {neck > 0 && <path d={`M${lx},${cy - 66 * neck} Q960,${cy - 66 * neck * 0.2} ${rx},${cy - 66 * neck} L${rx},${cy + 66 * neck} Q960,${cy + 66 * neck * 0.2} ${lx},${cy + 66 * neck} Z`} fill="rgba(242,211,190,0.16)" stroke={C.peach} strokeWidth={2} />}
    <Coin t={t} x={lx} y={cy} r={110} val={money(CHAPTERS[0].bal)} size={46} />
    <Twin t={t} x={rx} y={cy} r={110} o={u} amp={0.6 + sw} />
    {[lx, rx].map((x, k) => <Lb key={k} x={x} y={cy + 190} s="+1 −1" size={34} c={k ? NEG : C.peach} o={rp(t, 0.9)} />)}
    <g opacity={rp(t, b[0] - 0.1)} transform={`translate(${rx},${cy + 260})`}>
      <rect x={-56} y={-26} width={112} height={52} rx={26} fill={sw > 0.5 ? "rgba(255,155,143,0.35)" : W(0.12)} stroke={sw > 0.5 ? NEG : "#fff"} strokeWidth={2.5} />
      <circle cx={lerp(-30, 30, sw)} cy={0} r={19} fill="#fff" />
    </g>
    <Pill x={rx} y={cy + 350} s={`top ${SRC.topN}`} bg={NEG} o={sw} size={30} />
    <g opacity={rp(t, b[0] - 0.1)} transform={`translate(${lx},${cy + 260})`}><rect x={-56} y={-26} width={112} height={52} rx={26} fill={W(0.12)} stroke="#fff" strokeWidth={2.5} /><circle cx={-30} cy={0} r={19} fill="#fff" /></g>
  </Svg>;
};

// ───────── 2 · if Bitcoin pays 10, why not 50, or 100? Yield orbits; the twin jumps outward.  b = [ten, fifty, hundred]
export const YieldOrbits: F = ({ t, b }) => {
  const cx = 860, cy = 480; const R = (y: number) => 40 + Math.sqrt(y) * 36; const lv = [10, 50, 100];
  const lvl = t < b[1] ? 0 : t < b[2] ? 1 : 2; const ph = t * 1.1;
  const jump = (i: number) => rp(t, b[i], 0.45, EIO);
  const rTw = lvl === 0 ? R(10) : lvl === 1 ? lerp(R(10), R(50), jump(1)) : lerp(R(50), R(100), jump(2));
  return <>
    <Svg>
      {lv.map((y, i) => { const e = rp(t, i === 0 ? b[0] - 0.3 : b[i] - 0.15, 0.6, EIO); return <g key={y} opacity={e}>
        <circle cx={cx} cy={cy} r={R(y)} fill="none" stroke={i === 0 ? C.peach : NEG} strokeOpacity={0.6} strokeWidth={2} strokeDasharray={i ? "6 8" : undefined} pathLength={1} />
        <Lb x={cx + R(y) * 0.72 + 20} y={cy - R(y) * 0.72 - 10} s={`${y}%`} size={i ? 40 : 34} c={i ? NEG : C.peach} a="start" />
      </g>; })}
      <circle cx={cx} cy={cy} r={18} fill="#fff" opacity={0.85} />
      {Array.from({ length: 4 }, (_, k) => { const a = ph * 1.6 + (k * Math.PI) / 2; return <circle key={k} cx={cx + Math.cos(a) * R(10)} cy={cy + Math.sin(a) * R(10)} r={6} fill={C.peach} opacity={rp(t, b[0])} />; })}
      <Twin t={t} x={cx + Math.cos(-ph * 0.7 + 2.2) * rTw} y={cy + Math.sin(-ph * 0.7 + 2.2) * rTw} r={46} o={rp(t, 0.1)} amp={0.6 + lvl * 0.6} />
      {[1, 2].map((i) => <Burst key={i} t={t} at={b[i] + 0.4} x={cx + Math.cos(-(b[i] + 0.4) * 1.1 * 0.7 + 2.2) * R(lv[i])} y={cy + Math.sin(-(b[i] + 0.4) * 1.1 * 0.7 + 2.2) * R(lv[i])} r0={46} r1={150} c={NEG} />)}
      <Big x={1700} y={540} s="?" size={220} c={C.peach} o={rp(t, b[2] + 0.2) * 0.9} />
    </Svg>
    <LogoAt slug="bitcoin" t={t} at={0.1} x={cx} y={cy} h={36} />
  </>;
};

// ───────── 3/4 · 901 perps ever listed on Binance on an Ulam spiral (dead ones hollow); 469 also had a spot market.
const ULAM = (() => { const out: [number, number][] = [[0, 0]]; let x = 0, y = 0, step = 1; const dirs = [[1, 0], [0, -1], [-1, 0], [0, 1]]; let d = 0;
  while (out.length < SRC.perpsEver) { for (let rep = 0; rep < 2 && out.length < SRC.perpsEver; rep++) { for (let s = 0; s < step && out.length < SRC.perpsEver; s++) { x += dirs[d][0]; y += dirs[d][1]; out.push([x, y]); } d = (d + 1) % 4; } step++; }
  return out; })();
const DEAD = (() => { const q = rng(4242); return ULAM.map(() => q() < 0.36); })();
const SPOTSET = (() => { const q = rng(99); const alive = ULAM.map((_, i) => i).filter((i) => !DEAD[i]).map((i) => [q(), i] as const).sort((a, b) => a[0] - b[0]).slice(0, SRC.withSpot).map((x) => x[1]); return new Set(alive); })();
const UG = 23, UX = 820, UY = 480;
const Ulam: React.FC<{ t: number; n: number; dead: number; spot: number; dim: number }> = ({ t, n, dead, spot, dim }) => <g>
  {ULAM.map(([x, y], i) => { if (i >= n) return null; const px = UX + x * UG, py = UY + y * UG; const fresh = c01((n - i) / 30); const isD = DEAD[i] && dead > 0; const isS = SPOTSET.has(i);
    if (isS && spot > 0) return <g key={i}><circle cx={px} cy={py} r={7} fill={POS} /><circle cx={px + 5 * spot} cy={py - 5 * spot} r={3.4 * spot} fill="#fff" /></g>;
    if (isD) return <circle key={i} cx={px} cy={py} r={6} fill="none" stroke={W(0.35)} strokeWidth={1.5} opacity={1 - 0.5 * spot} />;
    return <circle key={i} cx={px} cy={py} r={6 + (1 - fresh) * 3} fill={i === 0 ? "#fff" : C.peach} opacity={(0.5 + 0.5 * (1 - fresh)) * (1 - 0.6 * dim)} />; })}
  {t < 0 && null}
</g>;
export const Perps901: F = ({ t, b }) => {
  const n = Math.round(SRC.perpsEver * rp(t, 0.1, b[1] - 0.1 + 0.5, EIO)); const dead = rp(t, b[2] - 0.1, 0.5);
  return <>
    <Svg>
      <Ulam t={t} n={n} dead={dead} spot={0} dim={0} />
      <Big x={1560} y={560} s={`${n}`} size={150} c="#fff" />
      <Pill x={1560} y={640} s="perpetuals" o={rp(t, b[0])} size={30} />
      <Lb x={1560} y={720} s="incl. dead" size={30} c={C.text2} o={dead} />
    </Svg>
    <LogoAt slug="binance" t={t} at={b[0]} x={1560} y={300} h={70} />
  </>;
};
export const Spot469: F = ({ t, b }) => {
  const sp = rp(t, 0.3, 1.0, EIO); const cnt = Math.round(lerp(SRC.perpsEver, SRC.withSpot, rp(t, 0.3, 1.2, EIO)));
  return <Svg>
    <Ulam t={t} n={SRC.perpsEver} dead={1} spot={sp} dim={sp} />
    <Big x={1560} y={560} s={`${cnt}`} size={150} c={sp > 0.5 ? POS : "#fff"} />
    <Pill x={1560} y={640} s="+ spot market" bg={POS} o={rp(t, b[0] - 0.4)} size={30} />
  </Svg>;
};

// ───────── 5 · the funnel by area: 901 ⊃ 469 ⊃ 10, the ten re-picked every day.  b = [ten]
const DOTS = (() => { const q = rng(7); return Array.from({ length: 600 }, () => [q(), q()] as const); })();
export const AreaFunnel: F = ({ t, b }) => {
  const bx = 640, by = 860, k = 9.6; const Rn = (n: number) => k * Math.sqrt(n);
  const lvls = [[SRC.perpsEver, "#fff", 0.1], [SRC.withSpot, POS, 0.4], [SRC.topN, NEG, b[0] - 0.2]] as const;
  const z = rp(t, b[0], 0.8, EIO); const mx = 1440, my = 430, MR = 190; const R10 = Rn(SRC.topN);
  return <Svg>
    {lvls.map(([n, col, at], i) => { const R = Rn(n); const e = rp(t, at, 0.6, EIO); return <g key={i} opacity={e}>
      <circle cx={bx} cy={by - R} r={R * (0.85 + 0.15 * e)} fill={col} fillOpacity={0.06} stroke={col} strokeWidth={2.5} />
      {i < 2 && DOTS.slice(0, i ? 260 : 600).map(([u, v], j) => { const a = u * Math.PI * 2, r = Math.sqrt(v) * R * 0.93; const y = by - R + Math.sin(a) * r; const inner = Math.hypot(Math.cos(a) * r, by - R + Math.sin(a) * r - (by - Rn(lvls[i + 1][0]))) < Rn(lvls[i + 1][0]); if (inner) return null; return <circle key={j} cx={bx + Math.cos(a) * r} cy={y} r={2.4} fill={col} opacity={0.4} />; })}
      <Lb x={bx} y={by - 2 * R + (i === 2 ? -18 : 52)} s={`${n}`} size={i === 2 ? 34 : 40} c={col} />
    </g>; })}
    {z > 0 && <g opacity={z}>
      <line x1={bx + R10 * 0.7} y1={by - R10 - R10 * 0.7} x2={mx - MR * 0.7} y2={my - MR * 0.7} stroke={W(0.3)} />
      <line x1={bx + R10 * 0.7} y1={by - R10 + R10 * 0.7} x2={mx - MR * 0.7} y2={my + MR * 0.7} stroke={W(0.3)} />
      <circle cx={mx} cy={my} r={MR} fill="rgba(4,9,13,0.6)" stroke={NEG} strokeWidth={2.5} />
      {Array.from({ length: 10 }, (_, j) => { const day = Math.floor((t - b[0]) * 2.2); const swap = (j * 7 + day * 3) % 10 < 3; const ph = c01(((t - b[0]) * 2.2) % 1 * 3);
        const a = (j / 10) * Math.PI * 2 - Math.PI / 2; const r = MR * 0.68; return <circle key={j} cx={mx + Math.cos(a) * r} cy={my + Math.sin(a) * r + (swap ? (1 - ph) * 40 : 0)} r={20} fill={NEG} fillOpacity={swap ? ph : 0.9} stroke={NEG} strokeWidth={2} />; })}
      <Twin t={t} x={mx} y={my} r={40} />
      <Pill x={mx} y={my + MR + 60} s="every day" bg={NEG} size={30} />
    </g>}
  </Svg>;
};

// ───────── 6 · the funding integral: spiky funding swept and integrated into +23.2 % a year.  b = [twenty-three]
const SPK = (() => { const q = rng(23); return Array.from({ length: 160 }, () => { const v = q(); return 18 + Math.pow(v, 5) * 260 + q() * 30; }); })();
export const FundingIntegral: F = ({ t, b }) => {
  const x0 = 260, x1 = 1340, base = 760; const sweep = rp(t, 0.1, 2.4, EIO); const gx = 1620, H = SRC.gFunding * 14;
  return <Svg>
    <line x1={x0} x2={x1} y1={base} y2={base} stroke={W(0.4)} />
    {SPK.map((h, i) => { const x = lerp(x0, x1, i / 159); const on = i / 159 <= sweep; return <rect key={i} x={x - 2.6} y={base - h} width={5.2} height={h} rx={2} fill={on ? POS : W(0.18)} opacity={on ? 0.9 : 1} />; })}
    <line x1={lerp(x0, x1, sweep)} x2={lerp(x0, x1, sweep)} y1={base - 330} y2={base + 20} stroke="#fff" strokeWidth={2} opacity={sweep < 0.999 ? 0.8 : 0} />
    <Lb x={(x0 + x1) / 2} y={base + 60} s="∫ funding dt" size={36} c="#fff" o={rp(t, 0.3)} />
    <rect x={gx - 50} y={base - H * sweep} width={100} height={H * sweep} rx={8} fill={POS} opacity={0.85} />
    <line x1={gx - 80} x2={gx + 80} y1={base} y2={base} stroke={W(0.5)} />
    <Big x={gx} y={base - H - 50} s={`+${(SRC.gFunding * rp(t, b[0] - 0.2, 1.2)).toFixed(1)}`} size={110} c={POS} />
    <Twin t={t} x={gx} y={base + 90} r={40} amp={0.5} />
  </Svg>;
};

// ───────── 7 · switching coins: a braid of 10 strands re-ranked every day; each crossing drops a fee chip → −34.6.  b = [thirty-five, switching]
const BRAID = (() => { const q = rng(35); const steps = 12; let perm = Array.from({ length: 10 }, (_, i) => i); const rows: number[][] = [perm.slice()]; const cross: [number, number][] = [];
  for (let s = 0; s < steps; s++) { const p = perm.slice(); for (let k = 0; k < 3; k++) { const j = Math.floor(q() * 9); [p[j], p[j + 1]] = [p[j + 1], p[j]]; cross.push([s, j]); } perm = p; rows.push(perm.slice()); }
  return { rows, cross, steps }; })();
export const Braid: F = ({ t, b }) => {
  const x0 = 220, x1 = 1380, y0 = 220, dy = 52; const X = (s: number) => lerp(x0, x1, s / BRAID.steps); const sweep = c01((t - 0.1) / 3.4);
  const slot = (s: number, strand: number) => BRAID.rows[s].indexOf(strand);
  const fees = BRAID.cross.filter(([s]) => (s + 0.5) / BRAID.steps <= sweep).length / BRAID.cross.length;
  const bx = 1640, by0 = 260, BH = SRC.gFees * -12;
  return <Svg>
    {Array.from({ length: 10 }, (_, st) => { const pts = BRAID.rows.map((_, s) => [X(s), y0 + slot(s, st) * dy] as const); const d = pts.map((p, s) => s === 0 ? `M${p[0]},${p[1]}` : `C${(pts[s - 1][0] + p[0]) / 2},${pts[s - 1][1]} ${(pts[s - 1][0] + p[0]) / 2},${p[1]} ${p[0]},${p[1]}`).join(" ");
      return <g key={st}>{dr(d, sweep, st % 3 === 0 ? NEG : W(0.6), 3)}</g>; })}
    {BRAID.cross.map(([s, j], k) => { const tc = 0.1 + 3.4 * ((s + 0.5) / BRAID.steps); const u = c01((t - tc) / 0.8); if (u <= 0) return null; const cx = (X(s) + X(s + 1)) / 2, cy = y0 + (j + 0.5) * dy;
      return <g key={k}><circle cx={cx} cy={cy} r={9 * (1 - u) + 4} fill="none" stroke={NEG} strokeWidth={2} opacity={1 - u} />{u < 1 && <circle cx={lerp(cx, bx, u * u)} cy={lerp(cy, by0 + BH * fees, u)} r={6} fill={NEG} />}</g>; })}
    <line x1={bx - 70} x2={bx + 70} y1={by0} y2={by0} stroke={W(0.5)} />
    <rect x={bx - 45} y={by0} width={90} height={BH * fees} rx={8} fill={NEG} opacity={0.85} />
    <Big x={bx} y={by0 + BH * fees + 110} s={`−${(SRC.gFees * -fees).toFixed(1)}`} size={96} c={NEG} />
    <Pill x={bx} y={by0 - 50} s="fees" bg={NEG} size={30} o={rp(t, 0.3)} />
    <Pill x={(x0 + x1) / 2} y={y0 + 10 * dy + 40} s="switching" bg="#fff" size={30} o={rp(t, b[1] - 0.1)} />
  </Svg>;
};

// ───────── 8 · the hedges didn't hold: spot vs perp returns leave the diagonal; the residual leaks −3.7.  b = [hold, four]
const HP = (() => { const q = rng(37); return Array.from({ length: 160 }, () => { const z = (q() + q() + q() - 1.5) * 1.3; const e = (q() + q() + q() - 1.5) * 1.6; return [z, e] as const; }); })();
export const HedgeLeak: F = ({ t, b }) => {
  const cx = 820, cy = 480, S = 260; const sig = rp(t, b[0] - 0.3, 1.0, EIO) * 0.45; const ap = rp(t, 0.1, 0.8);
  return <Svg>
    <line x1={cx - 360} x2={cx + 360} y1={cy} y2={cy} stroke={W(0.25)} /><line x1={cx} x2={cx} y1={cy - 360} y2={cy + 360} stroke={W(0.25)} />
    <line x1={cx - 340} x2={cx + 340} y1={cy + 340} y2={cy - 340} stroke="#fff" strokeWidth={2.5} strokeDasharray="6 8" opacity={ap} />
    <Lb x={cx + 330} y={cy + 50} s="spot" size={30} c={POS} a="end" o={ap} /><Lb x={cx - 20} y={cy - 330} s="perp" size={30} c={NEG} a="end" o={ap} />
    <ellipse cx={cx} cy={cy} rx={S * 1.6} ry={Math.max(4, S * sig * 1.9)} fill={NEG} fillOpacity={0.08} stroke={NEG} strokeOpacity={0.6} strokeWidth={2} transform={`rotate(-45 ${cx} ${cy})`} opacity={c01(sig * 4)} />
    {HP.map(([z, e], k) => { const x = z, y = z + e * sig; const px = cx + ((x - y * 0) * S) / 1.6 * 0.9, py = cy - ((y) * S) / 1.6 * 0.9; const out = Math.abs(e * sig) > 0.35;
      return <circle key={k} cx={px} cy={py} r={6} fill={out ? NEG : "#fff"} opacity={rp(t, k * 0.006, 0.3) * 0.85} />; })}
    <Big x={1600} y={540} s={`${SRC.gHedge}`} size={140} c={NEG} o={rp(t, b[1] - 0.1)} />
    <Pill x={1600} y={620} s="hedge gap" bg={NEG} size={30} o={rp(t, b[0])} />
  </Svg>;
};

// ───────── 9 · per year: +23.2 funding, −34.6 fees, −3.7 hedges → net −15.3 (each bar from zero).  b = [minus]
export const NetBars: F = ({ t, b }) => {
  const base = 430, k = 8.5; const bars = [[SRC.gFunding, POS, "funding", 0.05], [SRC.gFees, NEG, "fees", 0.2], [SRC.gHedge, NEG, "hedge", 0.35], [SRC.gNet, NEG, "net", b[0]]] as const; const xs = [480, 800, 1120, 1500];
  return <Svg>
    <line x1={340} x2={1680} y1={base} y2={base} stroke={W(0.5)} strokeWidth={2} />
    <line x1={1320} x2={1320} y1={160} y2={820} stroke={W(0.15)} strokeDasharray="3 8" />
    {bars.map(([v, col, lab, at], i) => { const e = rp(t, at, 0.5, EIO); const h = Math.abs(v) * k * e; const up = v > 0; const net = i === 3;
      return <g key={lab}>
        <rect x={xs[i] - (net ? 80 : 60)} y={up ? base - h : base} width={net ? 160 : 120} height={h} rx={8} fill={col} opacity={net ? 0.95 : 0.6} />
        <Lb x={xs[i]} y={up ? base - h - 22 : base + h + (net ? 72 : 46)} s={up ? `+${v}` : `−${-v}`} size={net ? 64 : 40} c={net ? NEG : "#fff"} o={e} w={300} />
        <Pill x={xs[i]} y={up ? base + 50 : base - 44} s={lab} bg={net ? NEG : "#fff"} size={28} o={e} />
      </g>; })}
    <Lb x={1680} y={base - 20} s="% / yr" size={26} c={C.text2} a="end" o={rp(t, 0.3)} />
  </Svg>;
};

// ───────── 10 · something extreme is about to happen: a cusp catastrophe — the state rides the fold, then jumps.  b = [extreme]
export const Cusp: F = ({ t, b }) => {
  const X = (bb: number) => 960 - bb * 300, Y = (x: number) => 470 - x * 220; const xf = 1 / Math.sqrt(3), bf = xf ** 3 - xf;
  const pts = (x0: number, x1: number) => Array.from({ length: 80 }, (_, i) => { const x = lerp(x0, x1, i / 79); return [X(x ** 3 - x), Y(x)] as const; });
  const up = pts(1.5, xf), mid = pts(xf, -xf), lo = pts(-xf, -1.5); const tr = rp(t, 0.2, b[0] - 0.4, EIO); const jump = rp(t, b[0] - 0.1, 0.45, EIO);
  const xs = lerp(1.5, xf, tr); const xd = lerp(xs, -1.1547, jump * jump); const dx = X(jump > 0 ? bf : xs ** 3 - xs), dy = Y(xd);
  return <Svg>
    {dr(smoothPath(up), rp(t, 0, 0.8), "#fff", 3.5)}
    {dr(smoothPath(mid), rp(t, 0.4, 0.8), W(0.35), 2.5, { strokeDasharray: undefined })}
    <path d={smoothPath(mid)} fill="none" stroke="rgba(4,9,13,0.9)" strokeWidth={3} strokeDasharray="4 10" opacity={rp(t, 1.2)} />
    {dr(smoothPath(lo), rp(t, 0.6, 0.8), NEG, 3.5)}
    {jump > 0 && <line x1={X(bf)} x2={X(bf)} y1={Y(xf)} y2={dy} stroke={NEG} strokeWidth={4} strokeDasharray="8 8" />}
    <Twin t={t} x={dx} y={dy - 60 * (1 - jump)} r={44} amp={1 + 2 * jump} />
    <Burst t={t} at={b[0] + 0.35} x={X(bf)} y={Y(-1.1547)} r0={44} r1={220} c={NEG} />
    <path d="M360,860 L1560,860" stroke={W(0.4)} strokeWidth={2} /><path d="M1540,848 L1564,860 L1540,872" fill="none" stroke={W(0.4)} strokeWidth={2} />
    <Lb x={1560} y={910} s="funding" size={30} c={C.text2} a="end" o={rp(t, 0.4)} />
    <Pill x={X(bf) + 180} y={Y(-0.3)} s="extreme" bg={NEG} size={32} o={rp(t, b[0] + 0.2)} />
  </Svg>;
};

// ───────── 11 · it happens to the person collecting: a branching discharge strikes the tallest yield, where the twin sits.  b = [collecting]
const BOLT = (() => { const q = rng(1313); const segs: [number, number, number, number, number][] = []; const tx = 1304, ty = 270;
  const grow = (x: number, y: number, depth: number, w: number) => { let cx = x, cy = y; const n = depth === 0 ? 26 : 6 + Math.floor(q() * 6); for (let i = 0; i < n; i++) { const toT = depth === 0 ? (tx - cx) / Math.max(1, n - i) : (q() - 0.5) * 60; const nx = cx + toT + (q() - 0.5) * 50 * (depth === 0 ? (1 - i / n) : 1), ny = depth === 0 ? cy + (ty - cy) / Math.max(1, n - i) : cy + 18 + q() * 22; segs.push([cx, cy, nx, ny, w]); if (depth === 0 && q() < 0.3 && i < n - 4) grow(nx, ny, 1, w * 0.45); cx = nx; cy = ny; } };
  grow(980, 40, 0, 5); return segs.map((s, i) => [...s, i / segs.length] as const); })();
const YB = Array.from({ length: 22 }, (_, i) => 60 + Math.pow(i / 21, 2.2) * 380 + (i % 3) * 12);
export const Strike: F = ({ t, b }) => {
  const base = 820; const X = (i: number) => 380 + i * 44; const hit = b[0] - 0.4; const bolt = rp(t, hit - 0.35, 0.35); const after = c01((t - hit) / 0.9);
  const top = base - YB[21];
  return <Svg>
    <line x1={340} x2={1400} y1={base} y2={base} stroke={W(0.4)} />
    {YB.map((h, i) => { const e = rp(t, i * 0.012, 0.3, EIO); const last = i === 21; return <rect key={i} x={X(i) - 15} y={base - h * e} width={30} height={h * e} rx={5} fill={last ? NEG : POS} opacity={last ? 0.9 * (1 - 0.6 * after) : 0.55} />; })}
    {bolt > 0 && BOLT.map(([x0, y0, x1, y1, w, f], k) => f <= bolt * 1.02 ? <line key={k} x1={x0} y1={y0} x2={x1} y2={y1} stroke="#fff" strokeWidth={w} strokeLinecap="round" opacity={0.95 * (1 - 0.7 * after)} /> : null)}
    {after <= 0 ? <Twin t={t} x={X(21)} y={top - 60} r={44} amp={0.7} /> :
      Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * Math.PI * 2; const d = after * (120 + (k % 3) * 40); return <path key={k} d={`M0,-14 L12,8 L-10,10 Z`} transform={`translate(${X(21) + Math.cos(a) * d},${top - 60 + Math.sin(a) * d + after * after * 120}) rotate(${a * 57 + after * 300})`} fill={NEG} opacity={1 - after * 0.7} />; })}
    <Burst t={t} at={hit} x={X(21)} y={top - 60} r0={40} r1={260} c="#fff" d={0.6} />
    <Lb x={1400} y={base + 50} s="yield" size={30} c={C.text2} a="end" o={rp(t, 0.3)} />
  </Svg>;
};

// ───────── 12 · a coin launched last Tuesday paying 100 %.  b = [launched, tuesday]
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const LastTuesday: F = ({ t, b }) => {
  const x0 = 420, cw = 150, y = 300; const tue = rp(t, b[1] - 0.2, 0.4); const born = rp(t, b[0], 0.5); const g = rp(t, 0.2, 1.4, EIO);
  const gx = 960, gy = 820, GR = 280; const ang = Math.PI * (1 - g);
  return <Svg>
    {DAYS.map((d, i) => { const x = x0 + i * (cw + 10); const isT = i === 1; return <g key={d} opacity={rp(t, i * 0.05, 0.3)}>
      <rect x={x} y={y - 75} width={cw} height={150} rx={14} fill={isT ? `rgba(255,155,143,${0.08 + 0.2 * tue})` : W(0.04)} stroke={isT && tue > 0 ? NEG : W(0.3)} strokeWidth={isT ? 3 : 1.5} />
      <Lb x={x + cw / 2} y={y - 90} s={d} size={30} c={isT && tue > 0 ? NEG : "#fff"} />
    </g>; })}
    <Twin t={t} x={x0 + cw * 1.5 + 10} y={y} r={44 * born} o={born} amp={0.6} />
    <Burst t={t} at={b[0]} x={x0 + cw * 1.5 + 10} y={y} r0={20} r1={130} c={NEG} />
    {born > 0 && <path d={`M${x0 + cw * 1.5 + 10 + 60},${y} L${x0 + 7 * (cw + 10)},${y}`} stroke={NEG} strokeWidth={3} strokeDasharray="3 8" opacity={born} />}
    <path d={`M${gx - GR},${gy} A${GR} ${GR} 0 0 1 ${gx + GR},${gy}`} fill="none" stroke={W(0.15)} strokeWidth={26} />
    {g > 0.01 && <path d={`M${gx - GR},${gy} A${GR} ${GR} 0 0 1 ${gx + Math.cos(ang) * GR},${gy - Math.sin(ang) * GR}`} fill="none" stroke={NEG} strokeWidth={26} />}
    {Array.from({ length: 11 }, (_, k) => { const a = Math.PI * (1 - k / 10); return <line key={k} x1={gx + Math.cos(a) * (GR + 20)} y1={gy - Math.sin(a) * (GR + 20)} x2={gx + Math.cos(a) * (GR + 34)} y2={gy - Math.sin(a) * (GR + 34)} stroke={W(0.4)} strokeWidth={2} />; })}
    <Big x={gx} y={gy - 30} s={`${Math.round(100 * g)}%`} size={130} c="#fff" />
  </Svg>;
};

// ───────── 13 · …is 100 % interest: principal and interest as two equal areas, lent to a borrower.  b = [interest, borrower]
export const LoanArea: F = ({ t, b }) => {
  const s = 250, y = 330; const p = rp(t, 0.1, 0.5, EIO); const i = rp(t, b[0] - 0.1, 0.7, EIO); const bw = rp(t, b[1] - 0.1, 0.5);
  return <Svg>
    <rect x={380} y={y + s * (1 - p)} width={s} height={s * p} fill={W(0.1)} stroke="#fff" strokeWidth={3} />
    <Lb x={380 + s / 2} y={y + s / 2 + 16} s="1" size={64} c="#fff" o={p} w={300} />
    <rect x={380 + s + 16} y={y + s * (1 - i)} width={s} height={s * i} fill="rgba(255,155,143,0.25)" stroke={NEG} strokeWidth={3} />
    <Lb x={380 + s * 1.5 + 16} y={y + s / 2 + 16} s="+100%" size={56} c={NEG} o={i} w={300} />
    <Pill x={380 + s * 1.5 + 16} y={y - 50} s="interest" bg={NEG} o={i} size={30} />
    <g opacity={bw}>
      {dr(`M${380 + 2 * s + 60},${y + s / 2} L1330,${y + s / 2}`, bw, W(0.6), 3)}
      <path d={`M1310,${y + s / 2 - 14} L1334,${y + s / 2} L1310,${y + s / 2 + 14}`} fill="none" stroke={W(0.6)} strokeWidth={3} />
      <circle cx={1480} cy={y + s / 2} r={90} fill="rgba(4,9,13,0.6)" stroke={NEG} strokeWidth={3} />
      <circle cx={1480} cy={y + s / 2 - 26} r={26} fill="none" stroke={NEG} strokeWidth={3} />
      <path d={`M1430,${y + s / 2 + 52} Q1480,${y + s / 2 - 10} 1530,${y + s / 2 + 52}`} fill="none" stroke={NEG} strokeWidth={3} />
      <Pill x={1480} y={y + s / 2 + 150} s="borrower" bg={NEG} size={30} />
    </g>
    <Lb x={380 + s + 8} y={y + s + 90} s="P  +  P·100%" size={40} c="#fff" o={i} />
  </Svg>;
};

// ───────── 14 · whose credit history also started last Tuesday: a long empty track, one lit week at the end.  b = [history, tuesday]
export const OneWeek: F = ({ t, b }) => {
  const x0 = 200, x1 = 1720, y = 640; const e = rp(t, 0.1, 0.9, EIO); const wk = rp(t, b[0], 0.6); const zoom = rp(t, b[1] - 0.6, 0.7, EIO);
  const wx0 = x1 - 26; const zx = 1060, zy = 290, zw = 600;
  return <Svg>
    <line x1={x0} x2={lerp(x0, x1, e)} y1={y} y2={y} stroke={W(0.3)} strokeWidth={3} strokeDasharray="2 12" />
    {Array.from({ length: 31 }, (_, k) => { const x = lerp(x0, x1, k / 30); return x <= lerp(x0, x1, e) ? <line key={k} x1={x} x2={x} y1={y - 16} y2={y + 16} stroke={W(0.25)} strokeWidth={2} /> : null; })}
    {Array.from({ length: 30 }, (_, k) => <text key={k} x={lerp(x0, x1, (k + 0.5) / 30)} y={y - 34} textAnchor="middle" fill={W(0.18)} fontFamily={display} fontSize={26} opacity={e}>?</text>)}
    <rect x={wx0} y={y - 22} width={26} height={44} rx={4} fill={NEG} opacity={wk} />
    <g opacity={zoom}>
      <path d={`M${wx0},${y - 24} L${zx},${zy + 90} M${wx0 + 26},${y - 24} L${zx + zw},${zy + 90}`} stroke={W(0.3)} strokeWidth={1.5} />
      {DAYS.map((d, i) => { const cw = zw / 7; const x = zx + i * cw; return <g key={d}><rect x={x + 3} y={zy - 60} width={cw - 6} height={150} rx={10} fill={i === 1 ? "rgba(255,155,143,0.3)" : "rgba(255,155,143,0.12)"} stroke={NEG} strokeWidth={i === 1 ? 3 : 1.2} opacity={i >= 1 ? 1 : 0.3} /><Lb x={x + cw / 2} y={zy + 25} s={d} size={26} c={i === 1 ? "#fff" : C.text2} /></g>; })}
    </g>
    <Pill x={960} y={y + 120} s="credit history" bg="#fff" size={32} o={rp(t, b[0])} />
    <Pill x={zx + zw / 2} y={zy - 110} s="1 week" bg={NEG} size={32} o={zoom} />
  </Svg>;
};

// ───────── 15 · spectacular, until the borrower vanishes: the accrual curve climbs, the coin dissolves, a cliff.  b = [until, vanishes]
const DUST = (() => { const q = rng(515); return Array.from({ length: 60 }, () => [q() * Math.PI * 2, 0.4 + q(), q()] as const); })();
export const Vanish: F = ({ t, b }) => {
  const x0 = 300, x1 = 1360, base = 820; const d = rp(t, 0.05, b[1] - 0.05, EIO); const gone = c01((t - b[1]) / 1.0); const cliff = rp(t, b[1], 0.35, EIO);
  const Yc = (u: number) => base - 40 - (Math.exp(3.2 * u) - 1) / (Math.exp(3.2) - 1) * 560;
  const pts = Array.from({ length: 61 }, (_, i) => [lerp(x0, x1, (i / 60) * d), Yc((i / 60) * d)] as const); const tip = pts[60];
  return <Svg>
    <line x1={x0} x2={1600} y1={base} y2={base} stroke={W(0.4)} />
    <path d={`${poly(pts)} L${tip[0]},${base} L${x0},${base} Z`} fill={POS} fillOpacity={0.1} />
    <path d={poly(pts)} fill="none" stroke={POS} strokeWidth={4} />
    {cliff > 0 && <line x1={tip[0]} x2={tip[0]} y1={tip[1]} y2={lerp(tip[1], base + 60, cliff)} stroke={NEG} strokeWidth={5} />}
    {gone <= 0 ? <Twin t={t} x={tip[0] + 60} y={tip[1] - 30} r={46} amp={0.4 + d} /> :
      DUST.map(([a, sp, s], k) => { const r = gone * 260 * sp; return <circle key={k} cx={tip[0] + 60 + Math.cos(a) * r + gone * 140} cy={tip[1] - 30 + Math.sin(a) * r - gone * 60} r={3 + 4 * s * (1 - gone)} fill={NEG} opacity={(1 - gone) * 0.9} />; })}
    <Burst t={t} at={b[1]} x={tip[0] + 60} y={tip[1] - 30} r0={46} r1={140} c={NEG} />
  </Svg>;
};

// ───────── 16 · a yield that looks too high is a price tag on danger: the yield-vs-risk hyperbola.  b = [gift, price]
export const PriceTag: F = ({ t, b }) => {
  const X = (r: number) => 360 + r * 1100, Y = (y: number) => 820 - y * 560; const ra = 1.0; const f = (r: number) => 0.06 + 0.05 / (ra - r);
  const pts = Array.from({ length: 90 }, (_, i) => { const r = (i / 89) * 0.93; return [X(r), Y(Math.min(1.05, f(r)))] as const; }).filter((p) => p[1] >= Y(1.05));
  const cv = rp(t, 0.1, 1.0, EIO); const gift = rp(t, b[0] - 0.3, 0.4); const strike = rp(t, b[0] + 0.25, 0.3); const tag = rp(t, b[1] - 0.2, 0.6, EIO);
  const rT = 0.88; const tx = X(rT), ty = Y(f(rT)); const rD = 0.2; const dx = X(rD), dy = Y(f(rD));
  return <Svg>
    {Array.from({ length: 8 }, (_, k) => <rect key={k} x={X(0.78 + k * 0.03)} y={Y(1.05)} width={X(0.03) - X(0)} height={Y(0) - Y(1.05)} fill={NEG} opacity={0.02 + k * 0.012} />)}
    <line x1={X(ra)} x2={X(ra)} y1={Y(1.08)} y2={Y(0)} stroke={NEG} strokeWidth={3} strokeDasharray="6 8" />
    <line x1={X(0)} x2={X(1.08)} y1={Y(0)} y2={Y(0)} stroke={W(0.4)} strokeWidth={2} /><line x1={X(0)} x2={X(0)} y1={Y(0)} y2={Y(1.08)} stroke={W(0.4)} strokeWidth={2} />
    <Lb x={X(1.08)} y={Y(0) + 50} s="risk" size={32} c="#fff" a="end" /><Lb x={X(0) - 20} y={Y(1.08) + 10} s="yield" size={32} c="#fff" a="end" />
    {dr(smoothPath(pts), cv, "#fff", 3.5)}
    <Coin t={t} x={dx} y={dy - 54} r={46} val={`${SRC.cagr}`} size={30} o={rp(t, 0.5)} />
    <Twin t={t} x={tx + 70} y={ty - 20} r={46} o={rp(t, 0.8)} amp={0.8} />
    <g opacity={gift * (1 - tag)} transform={`translate(${tx - 230},${ty + 40})`}>
      <rect x={-50} y={-30} width={100} height={80} rx={6} fill="none" stroke="#fff" strokeWidth={3} /><rect x={-58} y={-52} width={116} height={24} rx={5} fill="none" stroke="#fff" strokeWidth={3} />
      <line x1={0} x2={0} y1={-52} y2={50} stroke="#fff" strokeWidth={3} /><path d="M0,-52 C-30,-90 -40,-60 0,-52 C40,-60 30,-90 0,-52" fill="none" stroke="#fff" strokeWidth={3} />
      <path d={`M-70,-70 L${-70 + 140 * strike},${-70 + 140 * strike}`} stroke={NEG} strokeWidth={7} strokeLinecap="round" />
    </g>
    {tag > 0 && <g opacity={tag} transform={`translate(${tx + 70},${ty + 26}) rotate(${-8 + 6 * Math.sin(t * 2.4)})`}>
      <line x1={0} x2={0} y1={0} y2={70} stroke="#fff" strokeWidth={2} />
      <path d="M0,60 L50,100 L50,240 L-50,240 L-50,100 Z" fill="rgba(255,155,143,0.92)" />
      <circle cx={0} cy={100} r={9} fill="rgba(4,9,13,0.9)" />
      <text x={0} y={200} textAnchor="middle" fill="#0A0A0A" fontFamily={display} fontSize={44} fontWeight={500}>!</text>
    </g>}
    {tag > 0 && <Pill x={tx - 230} y={ty + 220} s="danger" bg={NEG} size={34} o={tag} />}
  </Svg>;
};
