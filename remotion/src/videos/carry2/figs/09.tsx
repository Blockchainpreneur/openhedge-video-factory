// carry2 · 09_crowd (2025) — native figures: the secret percolates through a network, Ethena stacked on +1/−1,
// more landlords → the equilibrium rent slides down, tenants still paying on the 8-hour clock, the long queue (rent / n),
// the balance 3.4 vs 4.1, six full years on a polar chart (cash won twice), then the OpenHedge agent:
// the queue piles into one potential well → the well flattens (edge → 0) → seeing where the swarm moves next →
// 100 funds read by the agent → filter → a few convex payoffs on hard rails → plug and play. Last: the twin crashes −48.7 %.
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, rng, EIO, TEAL } from "../../gpt2/hooks";
import { LogoAt } from "../../gpt2/media";
import { CHAPTERS, SRC } from "../data";
import { Svg, W, Lb, Big, Pill, dr, poly, Burst, Coin, Twin, Plug, money } from "./08";

type F = React.FC<{ t: number; b: number[] }>;

// ───────── shared: the queue of 100 landlords (serpentine) — reused by the queue, the crowd well and the 100 funds
export const queuePos = (k: number) => { const row = Math.floor(k / 20), j = k % 20; const x = row % 2 === 0 ? 300 + j * 70 : 300 + (19 - j) * 70; return [x, 250 + row * 125] as const; };

// ───────── 1 · no secret anymore: it percolates through a network; big funds light up.  b = [funds]
const NET = (() => { const q = rng(303); const pts: [number, number][] = []; while (pts.length < 84) { const p: [number, number] = [220 + q() * 1480, 170 + q() * 680]; if (pts.every((o) => Math.hypot(o[0] - p[0], o[1] - p[1]) > 95)) pts.push(p); }
  let s = 0; pts.forEach((p, i) => { if (Math.hypot(p[0] - 960, p[1] - 510) < Math.hypot(pts[s][0] - 960, pts[s][1] - 510)) s = i; });
  const E: [number, number][] = []; for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) if (Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]) < 190) E.push([i, j]);
  const hop = pts.map(() => 99); hop[s] = 0; const Q = [s]; while (Q.length) { const a = Q.shift()!; E.forEach(([i, j]) => { const o = i === a ? j : j === a ? i : -1; if (o >= 0 && hop[o] > hop[a] + 1) { hop[o] = hop[a] + 1; Q.push(o); } }); }
  const deg = pts.map((_, i) => E.filter((e) => e[0] === i || e[1] === i).length); const big = deg.map((d, i) => [d, i]).sort((a, b) => b[0] - a[0]).slice(0, 7).map((x) => x[1]);
  return { pts, E, hop, s, big }; })();
export const Percolate: F = ({ t, b }) => {
  const lit = (i: number) => rp(t, 0.35 + NET.hop[i] * 0.3, 0.3); const bigE = rp(t, b[0], 0.6);
  const [sx, sy] = NET.pts[NET.s];
  return <Svg>
    {NET.E.map(([i, j], k) => { const e = Math.min(lit(i), lit(j)); const big = NET.big.includes(i) || NET.big.includes(j);
      return <line key={k} x1={NET.pts[i][0]} y1={NET.pts[i][1]} x2={NET.pts[j][0]} y2={NET.pts[j][1]} stroke={big && bigE > 0 ? C.peach : "#fff"} strokeOpacity={0.08 + 0.3 * e + (big ? 0.25 * bigE : 0)} strokeWidth={big ? 1 + 1.5 * bigE : 1} />; })}
    {NET.pts.map((p, i) => { const e = lit(i); const big = NET.big.includes(i); const r = 6 + (big ? 16 * bigE : 0);
      return <g key={i}><circle cx={p[0]} cy={p[1]} r={r} fill={e > 0.5 ? C.peach : W(0.25)} opacity={0.35 + 0.65 * e} />{big && bigE > 0 && <circle cx={p[0]} cy={p[1]} r={r + 12} fill="none" stroke={C.peach} strokeOpacity={0.6 * bigE} strokeWidth={2} />}</g>; })}
    <circle cx={sx} cy={sy} r={30 + 8 * Math.sin(t * 4)} fill="none" stroke="#fff" strokeWidth={2.5} strokeDasharray="6 6" opacity={1 - rp(t, 0.3, 0.4)} transform={`rotate(${t * 60} ${sx} ${sy})`} />
    <Burst t={t} at={0.3} x={sx} y={sy} r0={30} r1={260} c="#fff" d={0.8} />
    <Pill x={960} y={110} s="big funds" o={rp(t, b[0] + 0.2)} size={32} />
  </Svg>;
};

// ───────── 2 · Ethena: a crypto dollar stacked on top of +1 spot −1 perp.  b = [ethena, built]
export const EthenaStack: F = ({ t, b }) => {
  const cx = 820, base = 760; const n = 9; const grow = rp(t, b[1] - 0.3, 1.4, EIO);
  return <>
    <Svg>
      <g opacity={rp(t, 0.1)}>
        <line x1={cx - 300} x2={cx + 300} y1={base + 40} y2={base + 40} stroke="#fff" strokeWidth={4} />
        <line x1={cx - 180} x2={cx - 180} y1={base + 40} y2={base + 40 - 120 * rp(t, 0.2, 0.6)} stroke={POS} strokeWidth={7} strokeLinecap="round" />
        <line x1={cx + 180} x2={cx + 180} y1={base + 40} y2={base + 40 + 0} stroke={NEG} strokeWidth={7} />
        <line x1={cx + 180} x2={cx + 180} y1={base - 80} y2={base - 80 + 120 * rp(t, 0.4, 0.6)} stroke={NEG} strokeWidth={7} strokeLinecap="round" />
        <Lb x={cx - 180} y={base + 90} s="+1 spot" size={30} c={POS} /><Lb x={cx + 180} y={base + 90} s="−1 perp" size={30} c={NEG} />
        <Lb x={cx} y={base + 90} s="= 0" size={34} c="#fff" />
      </g>
      {Array.from({ length: n }, (_, k) => { const e = c01(grow * n - k); if (e <= 0) return null; const y = base - 20 - k * 52 - (1 - e) * 40; const rx = 170 - k * 6;
        return <g key={k} opacity={e}>
          <path d={`M${cx - rx},${y} L${cx - rx},${y + 22} A${rx} ${rx * 0.26} 0 0 0 ${cx + rx},${y + 22} L${cx + rx},${y} Z`} fill="rgba(242,211,190,0.14)" stroke={C.peach} strokeWidth={1.6} />
          <ellipse cx={cx} cy={y} rx={rx} ry={rx * 0.26} fill="rgba(4,9,13,0.75)" stroke={C.peach} strokeWidth={2} />
          {k === n - 1 && <text x={cx} y={y + 13} textAnchor="middle" fill="#fff" fontSize={40} fontWeight={300}>$</text>}
        </g>; })}
      <Pill x={cx} y={base - 20 - n * 52 - 40} s="crypto dollar" o={rp(t, b[1] + 1.0)} size={32} />
    </Svg>
    <LogoAt slug="ethena" t={t} at={b[0]} x={1480} y={420} h={110} />
  </>;
};

// ───────── 3 · more landlords → the supply fan sweeps right → the equilibrium rent slides down the demand curve.  b = [landlord, down]
const dem = (q: number) => 0.08 + 0.84 * Math.pow(1 - q, 1.5);
const sup = (q: number, s: number) => 0.02 + 0.95 * Math.pow(q / s, 1.7);
const eq = (s: number) => { let lo = 0, hi = 1; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (sup(m, s) > dem(m)) hi = m; else lo = m; } return lo; };
export const RentDown: F = ({ t, b }) => {
  const X = (q: number) => 380 + q * 1220, Y = (p: number) => 840 - p * 620;
  const sh = rp(t, b[0] - 0.2, b[1] - b[0] + 0.6, EIO); const s = lerp(0.28, 0.95, sh);
  const curve = (f: (q: number) => number, q1 = 1) => poly(Array.from({ length: 61 }, (_, i) => { const q = (i / 60) * q1; return [X(q), Y(f(q))] as const; }).filter((p) => p[1] >= Y(1.0)));
  const qe = eq(s), pe = dem(qe);
  const trail = Array.from({ length: 30 }, (_, i) => { const ss = lerp(0.28, s, i / 29); const q = eq(ss); return [X(q), Y(dem(q))] as const; });
  return <Svg>
    <line x1={X(0)} x2={X(1.02)} y1={Y(0)} y2={Y(0)} stroke={W(0.4)} strokeWidth={2} /><line x1={X(0)} x2={X(0)} y1={Y(0)} y2={Y(1.05)} stroke={W(0.4)} strokeWidth={2} />
    {dr(curve(dem), rp(t, 0.1, 0.9, EIO), POS, 4)}
    {[0.28, 0.45, 0.62, 0.79, 0.95].map((ss, k) => ss <= s + 0.001 ? <path key={k} d={curve((q) => sup(q, ss))} fill="none" stroke={C.peach} strokeOpacity={0.18 + (Math.abs(ss - s) < 0.17 ? 0.25 : 0)} strokeWidth={2} strokeDasharray="5 7" /> : null)}
    <path d={curve((q) => sup(q, s))} fill="none" stroke={C.peach} strokeWidth={4} opacity={rp(t, 0.4)} />
    <path d={poly(trail)} fill="none" stroke="#fff" strokeWidth={3} opacity={sh > 0.02 ? 0.8 : 0} />
    <line x1={X(0)} x2={X(qe)} y1={Y(pe)} y2={Y(pe)} stroke="#fff" strokeDasharray="4 7" strokeWidth={2} opacity={rp(t, 0.6)} />
    <circle cx={X(qe)} cy={Y(pe)} r={13} fill="#fff" opacity={rp(t, 0.6)} />
    <Pill x={X(0) - 90} y={Y(pe) + 10} s="rent" o={rp(t, 0.6)} size={30} />
    {Array.from({ length: Math.round(4 + 26 * sh) }, (_, k) => <circle key={k} cx={X(0.02 + k * 0.032)} cy={Y(0) + 34} r={8} fill={C.peach} opacity={0.85} />)}
    <Lb x={X(0.98)} y={Y(0) + 80} s="landlords" size={30} c={C.peach} a="end" o={rp(t, 0.5)} />
    <Lb x={X(0.2) + 30} y={Y(dem(0.2)) - 24} s="tenants" size={30} c={POS} a="start" o={rp(t, 0.5)} />
    {sh > 0.6 && <path d={`M${X(0) - 90},${Y(0.62)} L${X(0) - 90},${Y(pe) - 40}`} stroke={NEG} strokeWidth={5} opacity={rp(t, b[1] - 0.2)} />}
    <path d={`M${X(0) - 108},${Y(pe) - 58} L${X(0) - 90},${Y(pe) - 34} L${X(0) - 72},${Y(pe) - 58}`} fill="none" stroke={NEG} strokeWidth={5} strokeLinecap="round" opacity={rp(t, b[1] - 0.2)} />
  </Svg>;
};

// ───────── 4 · the tenants are still there, still paying: the 8-hour clock, pulses inward to the landlord.
export const StillPaying: React.FC<{ t: number }> = ({ t }) => {
  const cx = 960, cy = 500, R = 230, RO = 400; const hand = t * 2.6 - Math.PI / 2;
  const ten = Array.from({ length: 24 }, (_, k) => (k / 24) * Math.PI * 2);
  return <Svg>
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.3)} strokeWidth={2} />
    {Array.from({ length: 24 }, (_, k) => { const a = (k / 24) * Math.PI * 2 - Math.PI / 2; const big = k % 8 === 0; return <line key={k} x1={cx + Math.cos(a) * (R - (big ? 26 : 12))} y1={cy + Math.sin(a) * (R - (big ? 26 : 12))} x2={cx + Math.cos(a) * R} y2={cy + Math.sin(a) * R} stroke={big ? "#fff" : W(0.4)} strokeWidth={big ? 4 : 1.5} />; })}
    {["0h", "8h", "16h"].map((s, k) => { const a = (k / 3) * Math.PI * 2 - Math.PI / 2; return <Lb key={s} x={cx + Math.cos(a) * (R - 60)} y={cy + Math.sin(a) * (R - 60) + 10} s={s} size={26} c="#fff" />; })}
    <line x1={cx} y1={cy} x2={cx + Math.cos(hand) * (R - 20)} y2={cy + Math.sin(hand) * (R - 20)} stroke={C.peach} strokeWidth={3} />
    {ten.map((a, k) => { const x = cx + Math.cos(a) * RO, y = cy + Math.sin(a) * RO * 0.85; const e = rp(t, k * 0.02, 0.3);
      return <g key={k} opacity={e}><circle cx={x} cy={y} r={11} fill={POS} />
        {[0, 1, 2, 3].map((p) => { const t0 = 0.3 + p * 0.6 + (k % 3) * 0.05; const u = c01((t - t0) / 0.6); if (u <= 0 || u >= 1) return null; return <circle key={p} cx={lerp(x, cx, u)} cy={lerp(y, cy, u)} r={5} fill={POS} opacity={1 - u * 0.4} />; })}
      </g>; })}
    <Coin t={t} x={cx} y={cy} r={70} val={money(CHAPTERS[5].bal)} />
    {[0.9, 1.5, 2.1].map((a) => <Burst key={a} t={t} at={a} x={cx} y={cy} r0={70} r1={150} c={POS} d={0.5} />)}
    <Pill x={cx} y={cy + RO * 0.85 + 70} s="tenants" bg={POS} o={rp(t, 0.3)} size={30} />
  </Svg>;
};

// ───────── 5 · a much longer line of landlords: 100 in a serpentine queue; each one's slice of the rent shrinks (rent / n).
export const LongQueue: React.FC<{ t: number }> = ({ t }) => {
  const n = Math.round(lerp(8, 100, rp(t, 0.1, 2.0, EIO)));
  const path = poly(Array.from({ length: 100 }, (_, k) => queuePos(k)));
  return <Svg>
    <path d={path} fill="none" stroke={W(0.12)} strokeWidth={30} strokeLinejoin="round" strokeLinecap="round" />
    <path d={`M120,250 L${queuePos(0)[0] - 30},250`} stroke={POS} strokeWidth={10} strokeLinecap="round" />
    <circle cx={110} cy={250} r={22} fill={POS} />
    {Array.from({ length: 100 }, (_, k) => { if (k >= n) return null; const [x, y] = queuePos(k); const e = c01((n - k) / 4); const share = Math.sqrt(8 / n);
      return <g key={k} opacity={e}><circle cx={x} cy={y} r={20} fill="rgba(4,9,13,0.5)" stroke={C.peach} strokeWidth={2} /><circle cx={x} cy={y} r={16 * share} fill={POS} /></g>; })}
    <Pill x={960} y={140} s="rent / n" o={rp(t, 0.4)} size={34} />
    <Lb x={queuePos(99)[0]} y={queuePos(99)[1] + 70} s="landlords" size={30} c={C.peach} o={rp(t, 1.0)} />
  </Svg>;
};

// ───────── 6 · 2025: the dollar 3.4 on one pan, the T-bill 4.1 lands on the other — the beam tips toward cash.  b = [t25]
export const Beam: F = ({ t, b }) => {
  const px = 960, py = 380, L = 440; const drop = rp(t, b[0], 0.6, EIO); const ang = lerp(0, -9, rp(t, 0.1, 0.6)) * (1 - drop) + drop * (4.1 - 3.4) * 8 * (1 + 0.15 * Math.sin((t - b[0]) * 6) * Math.exp(-(t - b[0]) * 2) * (t > b[0] ? 1 : 0));
  const a = (ang * Math.PI) / 180; const lx = px - Math.cos(a) * L, ly = py - Math.sin(a) * L, rx = px + Math.cos(a) * L, ry = py + Math.sin(a) * L;
  const [y25, dol, bill] = SRC.tbills[5];
  return <>
    <Svg>
      <Big x={960} y={170} s={y25} size={110} c={C.peach} />
      <path d={`M${px},${py} L${px - 60},${py + 470} L${px + 60},${py + 470} Z`} fill="none" stroke={W(0.4)} strokeWidth={2.5} />
      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#fff" strokeWidth={5} strokeLinecap="round" />
      <circle cx={px} cy={py} r={10} fill="#fff" />
      {[[lx, ly], [rx, ry]].map(([x, y], k) => <g key={k}><line x1={x} y1={y} x2={x - 70} y2={y + 170} stroke={W(0.4)} /><line x1={x} y1={y} x2={x + 70} y2={y + 170} stroke={W(0.4)} /><path d={`M${x - 110},${y + 170} Q${x},${y + 220} ${x + 110},${y + 170} Z`} fill={W(0.08)} stroke="#fff" strokeWidth={2} /></g>)}
      <Coin t={t} x={lx} y={ly + 110} r={60} val={`${dol}`} size={44} />
      <g opacity={drop}><circle cx={rx} cy={ry + 110 - (1 - drop) * 300} r={62} fill="rgba(255,255,255,0.1)" stroke="#fff" strokeWidth={2.5} /><text x={rx} y={ry + 126 - (1 - drop) * 300} textAnchor="middle" fill="#fff" fontSize={44} fontWeight={300}>{bill}</text></g>
      <Lb x={lx} y={ly + 300} s="my dollar" size={30} c={C.peach} />
      <Lb x={rx} y={ry + 300} s="T-bill" size={30} c="#fff" o={drop} />
    </Svg>
    <LogoAt slug="us-treasury" t={t} at={b[0] + 0.2} x={1640} y={250} h={80} />
  </>;
};

// ───────── 7 · six full years on a polar chart: dollar (peach) vs T-bill (white) wedges; 2022 and 2025 go to cash.  b = [six, won]
export const SixYears: F = ({ t, b }) => {
  const cx = 960, cy = 500; const rows = SRC.tbills.slice(0, 6); const r = (v: number) => 70 + Math.sqrt(v) * 62; const rot = t * 3;
  const wedge = (a0: number, a1: number, R0: number, R1: number) => { const p = (a: number, R: number) => `${cx + Math.cos(a) * R},${cy + Math.sin(a) * R}`; return `M${p(a0, R0)} L${p(a0, R1)} A${R1} ${R1} 0 0 1 ${p(a1, R1)} L${p(a1, R0)} A${R0} ${R0} 0 0 0 ${p(a0, R0)} Z`; };
  let lost = 0;
  return <Svg>
    {[0.1, 1, 5, 10, 20, 30].map((v) => <circle key={v} cx={cx} cy={cy} r={r(v)} fill="none" stroke={W(0.07)} />)}
    {rows.map(([yr, dol, bill], i) => { const a0 = ((-90 + i * 60 + 4 + rot) * Math.PI) / 180, a1 = ((-90 + (i + 1) * 60 - 4 + rot) * Math.PI) / 180, am = (a0 + a1) / 2;
      const e = rp(t, 0.1 + i * 0.12, 0.6, EIO); const cash = bill > dol; const hl = cash ? rp(t, cash && lost++ === 0 ? 0.6 : b[0] + 0.3, 0.5) : 0;
      return <g key={yr}>
        {cash && <path d={wedge(a0, a1, 70, 420)} fill={NEG} fillOpacity={0.16 * hl} stroke={NEG} strokeOpacity={0.8 * hl} strokeWidth={2.5} />}
        <path d={wedge(a0 + 0.02, am - 0.01, 70, lerp(70, r(dol), e))} fill={C.peach} fillOpacity={0.75} />
        <path d={wedge(am + 0.01, a1 - 0.02, 70, lerp(70, r(bill), e))} fill="#fff" fillOpacity={0.85} />
        <Lb x={cx + Math.cos(am) * 470} y={cy + Math.sin(am) * 470 + 10} s={yr} size={30} c={cash ? NEG : "#fff"} o={e} />
        <Lb x={cx + Math.cos(am - 0.13) * (r(dol) + 30)} y={cy + Math.sin(am - 0.13) * (r(dol) + 30) + 9} s={`${dol}`} size={24} c={C.peach} o={e} />
        <Lb x={cx + Math.cos(am + 0.13) * (r(bill) + 30)} y={cy + Math.sin(am + 0.13) * (r(bill) + 30) + 9} s={`${bill}`} size={24} c="#fff" o={e} />
      </g>; })}
    <circle cx={cx} cy={cy} r={66} fill="rgba(4,9,13,0.75)" stroke={W(0.3)} />
    <Big x={cx} y={cy + 30} s={rp(t, b[1] - 0.3) > 0.5 ? "2/6" : rp(t, b[0]) > 0.5 ? "6" : ""} size={58} c={rp(t, b[1] - 0.3) > 0.5 ? NEG : "#fff"} />
    <Burst t={t} at={b[1] - 0.3} x={cx} y={cy} r0={66} r1={200} c={NEG} />
  </Svg>;
};

// ───────── 8 · the crowd piles into one well; the edge (the well's depth) goes to 0.  b = [edge]
const wellY = (x: number, depth: number) => 430 + depth * 300 * Math.exp(-(((x - 960) / 240) ** 2));
const WTGT = Array.from({ length: 100 }, (_, k) => { const q = rng(k * 31 + 7); return 960 + (q() - 0.5) * 260 * (0.3 + 0.7 * q()); });
export const CrowdWell: F = ({ t, b }) => {
  const depth = 1 - rp(t, b[0], 1.2, EIO); const flat = 1 - depth;
  const curve = Array.from({ length: 121 }, (_, i) => { const x = 160 + (i / 120) * 1600; return [x, wellY(x, depth)] as const; });
  return <Svg>
    <path d={`${poly(curve)} L1760,900 L160,900 Z`} fill={W(0.04)} />
    <path d={poly(curve)} fill="none" stroke="#fff" strokeWidth={3} />
    {Array.from({ length: 100 }, (_, k) => { const [qx, qy] = queuePos(k); const u = rp(t, 0.05 + (k % 20) * 0.03 + Math.floor(k / 20) * 0.06, 1.3, EIO);
      const tx = lerp(WTGT[k], 380 + (k / 99) * 1160, flat); const ty = wellY(tx, depth) - 12 - (k % 3) * 18 * depth;
      const x = lerp(qx, tx, u), y = lerp(qy, ty, u) - Math.sin(u * Math.PI) * 80;
      return <circle key={k} cx={x} cy={y} r={10} fill={C.peach} opacity={0.85} />; })}
    {depth > 0.05 && <g opacity={depth * rp(t, 1.0)}><line x1={1290} x2={1290} y1={wellY(1290, 1)} y2={wellY(960, depth)} stroke={C.peach} strokeWidth={3} /><line x1={1270} x2={1310} y1={wellY(960, depth)} y2={wellY(960, depth)} stroke={C.peach} strokeWidth={3} /><Pill x={1420} y={(wellY(1290, 1) + wellY(960, depth)) / 2 + 10} s="edge" bg={C.peach} size={32} /></g>}
    <Big x={1500} y={330} s="edge → 0" size={84} c="#fff" o={rp(t, b[0] + 0.6)} />
  </Svg>;
};

// ───────── 9 · seeing where they move next: the swarm on a flow field, its predicted next position; the agent sits there.  b = [agent, openhedge]
const SWARM = Array.from({ length: 100 }, (_, k) => { const q = rng(k * 17 + 3); const a = q() * Math.PI * 2, r = Math.sqrt(q()) * 90; return [Math.cos(a) * r, Math.sin(a) * r * 0.7] as const; });
const pathAt = (s: number) => [260 + 1300 * s, 640 - 300 * Math.sin(Math.PI * s * 0.9)] as const;
export const NextMove: F = ({ t, b }) => {
  const s = 0.18 + 0.08 * t; const [x, y] = pathAt(s); const s2 = s + 0.32; const [nx, ny] = pathAt(s2); const ag = rp(t, b[0], 0.6);
  const ahead = Array.from({ length: 30 }, (_, i) => pathAt(lerp(s, s2, i / 29)));
  const cone = Array.from({ length: 30 }, (_, i) => { const p = pathAt(lerp(s, s2, i / 29)); return [p[0], p[1] - 10 - i * 4] as const; });
  const cone2 = Array.from({ length: 30 }, (_, i) => { const p = pathAt(lerp(s, s2, i / 29)); return [p[0], p[1] + 10 + i * 4] as const; });
  return <>
    <Svg>
      {Array.from({ length: 15 * 8 }, (_, k) => { const gx = 160 + (k % 15) * 115, gy = 160 + Math.floor(k / 15) * 100; const ss = c01((gx - 260) / 1300); const d = Math.PI * 0.9 * Math.cos(Math.PI * ss * 0.9); const ang = Math.atan2(-300 * d / 1300, 1) + 0.25 * Math.sin(gy / 90 + t);
        return <g key={k} transform={`translate(${gx},${gy}) rotate(${(ang * 180) / Math.PI})`} opacity={0.3}><line x1={-22} x2={22} y1={0} y2={0} stroke="#fff" strokeWidth={2} /><path d="M14,-6 L22,0 L14,6" fill="none" stroke="#fff" strokeWidth={2} /></g>; })}
      <path d={poly(Array.from({ length: 40 }, (_, i) => pathAt((s * i) / 39)))} fill="none" stroke={C.peach} strokeOpacity={0.4} strokeWidth={3} />
      <path d={`${poly(cone)} ${cone2.slice().reverse().map((p) => `L${p[0]},${p[1]}`).join(" ")} Z`} fill={C.peach} fillOpacity={0.1 * rp(t, 0.4)} />
      {dr(poly(ahead), rp(t, 0.4, 0.8), "#fff", 3, { strokeDasharray: undefined })}
      {SWARM.map((p, k) => <circle key={k} cx={x + p[0] + 6 * Math.sin(t * 2 + k)} cy={y + p[1] + 6 * Math.cos(t * 2.3 + k)} r={7} fill={C.peach} opacity={0.85} />)}
      <circle cx={nx} cy={ny} r={50 + 6 * Math.sin(t * 5)} fill="none" stroke="#fff" strokeWidth={3} strokeDasharray="8 8" opacity={rp(t, 0.8)} transform={`rotate(${t * 50} ${nx} ${ny})`} />
      <Pill x={nx} y={ny - 90} s="next" o={rp(t, 0.9) * (1 - ag)} size={30} />
      <g opacity={ag}>
        {[0, 1, 2].map((k) => <circle key={k} cx={nx} cy={ny} r={30 + k * 22} fill={k === 0 ? "rgba(242,211,190,0.25)" : "none"} stroke={C.peach} strokeWidth={2.5 - k * 0.6} />)}
        {Array.from({ length: 6 }, (_, k) => { const a = (k / 6) * Math.PI * 2 + t * 1.2; return <circle key={k} cx={nx + Math.cos(a) * 52} cy={ny + Math.sin(a) * 52} r={6} fill={C.peach} />; })}
        <Pill x={nx} y={ny - 110} s="agent" bg={C.peach} size={32} />
      </g>
    </Svg>
    <LogoAt slug="openhedge" t={t} at={b[1]} x={nx} y={ny + 140} h={52} />
  </>;
};

// ───────── 10 · the queue becomes the agent: 100 funds on a ring, read by the agent; the filter keeps a few.  b = [hundred, filter, noise]
const KEEP = [3, 17, 29, 44, 58, 71, 86];
export const FundsRing: F = ({ t, b }) => {
  const cx = 960, cy = 500, R = 340; const m = rp(t, 0, 1.2, EIO); const filt = rp(t, b[1], 0.6, EIO); const gone = rp(t, b[2], 0.6, EIO);
  return <>
    <Svg>
      {Array.from({ length: 100 }, (_, k) => { const a = (k / 100) * Math.PI * 2 - Math.PI / 2; const [qx, qy] = queuePos(k); const fx = cx + Math.cos(a) * R, fy = cy + Math.sin(a) * R;
        const x = lerp(qx, fx, m), y = lerp(qy, fy, m); const keep = KEEP.includes(k); const dim = keep ? 0 : filt;
        const pulse = ((t * 0.8 + k * 0.137) % 1); const sigOn = m > 0.95 ? (!keep ? 1 - filt : 1) : 0;
        return <g key={k}>
          {m > 0.9 && <line x1={x} y1={y} x2={cx} y2={cy} stroke={keep && filt > 0 ? C.peach : "#fff"} strokeOpacity={(keep ? 0.12 + 0.5 * filt : 0.12 * (1 - filt))} strokeWidth={keep ? 1 + 2 * filt : 1} />}
          {sigOn > 0 && <circle cx={lerp(x, cx, pulse)} cy={lerp(y, cy, pulse)} r={3.5} fill={keep ? C.peach : "#fff"} opacity={0.7 * sigOn * (keep ? 1 : 1 - filt)} />}
          <circle cx={x} cy={y} r={keep ? 11 + 5 * filt : 10 * (1 - 0.5 * gone)} fill={dim > 0.5 ? W(0.3) : C.peach} opacity={keep ? 1 : 1 - 0.6 * gone} />
        </g>; })}
      <circle cx={cx} cy={cy} r={200} fill="none" stroke="#fff" strokeWidth={3} strokeDasharray="2 10" opacity={filt} transform={`rotate(${t * 20} ${cx} ${cy})`} />
      <circle cx={cx} cy={cy} r={62} fill="rgba(242,211,190,0.22)" stroke={C.peach} strokeWidth={3} />
      {Array.from({ length: 6 }, (_, k) => { const a = (k / 6) * Math.PI * 2 + t * 1.2; return <circle key={k} cx={cx + Math.cos(a) * 40} cy={cy + Math.sin(a) * 40} r={6} fill={C.peach} />; })}
      <Pill x={cx} y={cy - R - 60} s="100 funds" o={rp(t, b[0])} size={32} />
      <Pill x={cx + 280} y={cy + 260} s="filter" o={filt} size={30} />
    </Svg>
    <LogoAt slug="openhedge" t={t} at={0.3} x={1700} y={830} h={40} />
  </>;
};

// ───────── 11 · a few asymmetric (convex) payoffs, with hard rules on top (rails).  b = [asymmetric, hard]
export const ConvexRails: F = ({ t, b }) => {
  const ox = 960, oy = 600, sx = 560, sy = 380; const X = (u: number) => ox + u * sx, Y = (v: number) => oy - v * sy;
  const curves = [[0.08, 1.0], [0.12, 0.75], [0.05, 1.25]] as const; const fl = rp(t, b[1], 0.6, EIO);
  return <>
    <Svg>
      <line x1={X(-1)} x2={X(1.02)} y1={oy} y2={oy} stroke={W(0.4)} strokeWidth={2} /><line x1={ox} x2={ox} y1={Y(-0.4)} y2={Y(1.05)} stroke={W(0.4)} strokeWidth={2} />
      {dr(`M${X(-0.27)},${Y(-0.15)} L${X(1)},${Y(0.55)}`, rp(t, 0.1, 0.6), W(0.3), 2, { strokeDasharray: undefined })}
      {curves.map(([fl0, k], i) => { const pts = Array.from({ length: 81 }, (_, j) => { const u = -1 + (j / 80) * 2; const v = u < 0 ? -fl0 * c01(-u * 6) : k * u * u; return [X(u), Y(Math.min(1.05, v))] as const; });
        return <g key={i}>{dr(smoothPath(pts), rp(t, 0.15 + i * 0.25, 0.9, EIO), POS, 4 - i * 0.6)}</g>; })}
      <path d={`M${X(0)},${oy} ${Array.from({ length: 41 }, (_, j) => { const u = j / 40; return `L${X(u)},${Y(Math.min(1.05, u * u))}`; }).join(" ")} L${X(1)},${oy} Z`} fill={POS} fillOpacity={0.14 * rp(t, b[0])} />
      <Lb x={X(0.75)} y={Y(0.25)} s="+" size={70} c={POS} o={rp(t, b[0])} />
      <Lb x={X(-0.55)} y={oy + 80} s="−" size={70} c={NEG} o={rp(t, b[0])} />
      <g opacity={fl}>
        <rect x={X(-1)} y={Y(-0.15)} width={2 * sx} height={10} rx={5} fill={NEG} />
        <rect x={X(-1)} y={Y(-0.15) + 22} width={2 * sx} height={4} rx={2} fill={NEG} opacity={0.5} />
        {Array.from({ length: 24 }, (_, k) => <line key={k} x1={X(-1) + k * 48} x2={X(-1) + k * 48 + 20} y1={Y(-0.15) + 10} y2={Y(-0.15) + 22} stroke={NEG} strokeWidth={3} />)}
        <rect x={X(1) - 4} y={Y(1.05)} width={8} height={Y(-0.15) - Y(1.05)} rx={4} fill={W(0.7)} />
        <Pill x={X(-0.55)} y={Y(-0.15) + 80} s="hard rules" bg={NEG} size={32} />
      </g>
      <Pill x={X(0.5)} y={Y(1.05) - 10} s="asymmetric" bg={POS} o={rp(t, b[0] + 0.1)} size={30} />
    </Svg>
    <LogoAt slug="openhedge" t={t} at={0.2} x={1700} y={830} h={40} />
  </>;
};

// ───────── 12 · plug and play: the plug clicks into the socket; the agent lights up. No code.  (at = plug start)
export const PlugAgent: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  const click = at + 0.55; const lit = rp(t, click, 0.5);
  const ax = 1500, ay = 470;
  return <>
    <Svg>
      <Plug t={t} at={at} x={820} y={470} s={2.6} />
      <g opacity={0.35 + 0.65 * lit}>
        {[0, 1, 2].map((k) => <circle key={k} cx={ax} cy={ay} r={44 + k * 26} fill={k === 0 ? `rgba(242,211,190,${0.1 + 0.2 * lit})` : "none"} stroke={C.peach} strokeWidth={2.5 - k * 0.6} />)}
        {Array.from({ length: 6 }, (_, k) => { const a = (k / 6) * Math.PI * 2 + t * (0.3 + 1.6 * lit); return <circle key={k} cx={ax + Math.cos(a) * 70} cy={ay + Math.sin(a) * 70} r={7} fill={C.peach} />; })}
        <path d={`M${ax - 32},${ay + 14} L${ax},${ay + 14} Q${ax + 22},${ay + 10} ${ax + 32},${ay - 26}`} fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" />
      </g>
      {lit > 0 && <path d={`M${820 + 170 * 2.6},${470 + 46 * 2.6} C${ax - 120},${ay + 120} ${ax - 60},${ay + 100} ${ax - 20},${ay + 100}`} fill="none" stroke={POS} strokeOpacity={0.5 * lit} strokeWidth={3} />}
      <Burst t={t} at={click + 0.2} x={ax} y={ay} r0={96} r1={240} c={C.peach} d={0.8} />
      <Pill x={960} y={210} s="plug and play" o={rp(t, click)} size={36} />
    </Svg>
    <LogoAt slug="openhedge" t={t} at={click} x={960} y={800} h={56} />
  </>;
};

// ───────── 13 · the twin had it worse: the coral coin glitches, then dives −48.7 % in 2025 (the dollar +3.4 stays level).  b = [lost, forty-eight]
const DIVE = (() => { const q = rng(909); const n = 120; let w = 0; return Array.from({ length: n + 1 }, (_, i) => { const u = i / n; w = w * 0.8 + (q() - 0.5) * 0.05; const base = 1 - 0.487 * Math.pow(u, 1.3); return i === n ? 1 + SRC.g2025 / 100 : base + w * Math.sin(Math.PI * u); }); })();
export const TwinDive: F = ({ t, b }) => {
  const x0 = 380, x1 = 1440, Y = (v: number) => 300 + (1 - v) * 900; const d = rp(t, b[0], 2.2, EIO); const n = Math.max(1, Math.round(120 * d));
  const pts = DIVE.slice(0, n + 1).map((v, i) => [lerp(x0, x1, i / 120), Y(v)] as const); const tip = pts[pts.length - 1];
  const intro = rp(t, 0, 0.5);
  return <Svg>
    <line x1={x0} x2={x1} y1={Y(1)} y2={Y(1)} stroke={W(0.3)} strokeDasharray="4 8" />
    <line x1={x0} x2={x0} y1={Y(1.08)} y2={Y(0.45)} stroke={W(0.2)} /><line x1={x1} x2={x1} y1={Y(1.08)} y2={Y(0.45)} stroke={W(0.2)} />
    <Lb x={(x0 + x1) / 2} y={Y(0.45) + 50} s={SRC.tbills[5][0]} size={34} c="#fff" o={intro} />
    <path d={poly([[x0, Y(1)], [lerp(x0, x1, d), Y(1 + 0.034 * d)]])} stroke={C.peach} strokeWidth={4} opacity={rp(t, b[0])} />
    <Coin t={t} x={lerp(x0, x1, d) + 40} y={Y(1 + 0.034 * d) - 50} r={40} val="+3.4" size={24} o={rp(t, b[0] + 0.6) * 0.9} />
    {n > 1 && <path d={poly(pts)} fill="none" stroke={NEG} strokeWidth={5} strokeLinejoin="round" />}
    <Twin t={t} x={n > 1 ? tip[0] - 90 : lerp(960, x0, rp(t, 0.6, b[0] - 0.6, EIO))} y={n > 1 ? tip[1] - 70 : lerp(470, Y(1) - 70, rp(t, 0.6, b[0] - 0.6, EIO))} r={n > 1 ? 52 : lerp(110, 52, rp(t, 0.6, b[0] - 0.6, EIO))} o={intro} amp={1 + 2 * d} />
    {d > 0.95 && <g opacity={rp(t, b[0] + 2.0)}><line x1={x1 + 60} x2={x1 + 60} y1={Y(1)} y2={Y(1 + SRC.g2025 / 100)} stroke={NEG} strokeWidth={3} /><line x1={x1 + 45} x2={x1 + 75} y1={Y(1)} y2={Y(1)} stroke={NEG} strokeWidth={3} /><line x1={x1 + 45} x2={x1 + 75} y1={Y(1 + SRC.g2025 / 100)} y2={Y(1 + SRC.g2025 / 100)} stroke={NEG} strokeWidth={3} /></g>}
    <Big x={x1 + 90} y={Y(0.75) + 40} s={`−${Math.abs(SRC.g2025 * c01((t - b[1]) / 1.4)).toFixed(1)}%`} size={110} c={NEG} a="start" o={rp(t, b[1])} />
    <Burst t={t} at={b[0] + 2.2} x={x1} y={Y(1 + SRC.g2025 / 100)} r0={20} r1={140} c={NEG} />
  </Svg>;
};
