// 13_close — native 1920×1080 recap + CTA figures: delta-zero payoff, equity & underwater, trade vs T-bill years,
// today's balance (rent loses), built·broken·measured truss, follow orbit, the two OpenHedge paths, founder outro.
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, fmt, EIO, TEAL, GOLD } from "../../gpt2/hooks";
import { Svg, Big, Lb, Pill, pl } from "../../gpt2/figs/A12";
import { Sphere } from "../../gpt2/figs/A13";
import { LogoAt } from "../../gpt2/media";
import { SRC, EQUITY_PATH, EQUITY_YE } from "../data";
import { Beam, beamGeo } from "./12";

const W = (a: number) => `rgba(255,255,255,${a})`;
type Pt = readonly [number, number];
const chk = (x: number, y: number, s: number, ok: boolean) => <g transform={`translate(${x},${y}) scale(${s})`}><circle r={26} fill={ok ? POS : NEG} />
  {ok ? <path d="M-11,1 L-3,10 L12,-8" fill="none" stroke="#0A0A0A" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
    : <path d="M-9,-9 L9,9 M9,-9 L-9,9" stroke="#0A0A0A" strokeWidth={5} strokeLinecap="round" />}</g>;

// ── d2 recap · payoff lines: long coins (+1) + short perp (−1) = flat; +20 % and −50 % both land on 0
export const Hedge: React.FC<{ t: number; bS: number; bD: number }> = ({ t, bS, bD }) => {
  const cx = 960, cy = 480, kx = 12, ky = 0.06; const X = (p: number) => cx + p * kx, Y = (v: number) => cy - v * ky;
  const ln = (sg: number) => [[X(-50), Y(sg * -5000)], [X(50), Y(sg * 5000)]] as const;
  const dl = rp(t, 0.05, 0.6, EIO), ds = rp(t, bS, 0.6, EIO), df = rp(t, bD, 0.6, EIO);
  const seg = (L: readonly (readonly [number, number])[], d: number) => `M${L[0][0]},${L[0][1]} L${lerp(L[0][0], L[1][0], d)},${lerp(L[0][1], L[1][1], d)}`;
  return <Svg>
    <line x1={X(-55)} x2={X(55)} y1={cy} y2={cy} stroke={W(0.4)} strokeWidth={2} /><line x1={cx} x2={cx} y1={Y(5600)} y2={Y(-5600)} stroke={W(0.4)} strokeWidth={2} />
    {[-50, 20].map((p) => <g key={p}><line x1={X(p)} x2={X(p)} y1={Y(5200)} y2={Y(-5200)} stroke={W(0.15)} strokeDasharray="4 8" /><Lb x={X(p)} y={Y(-5600) + 40} s={`${p > 0 ? "+" : "−"}${Math.abs(p)}%`} size={28} c={W(0.75)} /></g>)}
    <path d={seg(ln(1), dl)} stroke={POS} strokeWidth={5} strokeLinecap="round" opacity={lerp(1, 0.45, df)} />
    <path d={seg(ln(-1), ds)} stroke={NEG} strokeWidth={5} strokeLinecap="round" opacity={lerp(1, 0.45, df)} />
    <path d={`M${X(-50)},${cy} L${lerp(X(-50), X(50), df)},${cy}`} stroke={C.peach} strokeWidth={9} strokeLinecap="round" />
    {[[20, SRC.upPnl], [-50, -SRC.crashPnl]].map(([p, v], i) => <g key={i} opacity={ds}>
      <circle cx={X(p)} cy={Y(v)} r={9} fill={POS} /><circle cx={X(p)} cy={Y(-v)} r={9} fill={NEG} />
      <Lb x={X(p) + (p > 0 ? 20 : -20)} y={Y(v) + 8} s={`${v > 0 ? "+" : "−"}$${fmt(Math.abs(v))}`} size={26} c={POS} a={p > 0 ? "start" : "end"} />
      <Lb x={X(p) + (p > 0 ? 20 : -20)} y={Y(-v) + 8} s={`${v < 0 ? "+" : "−"}$${fmt(Math.abs(v))}`} size={26} c={NEG} a={p > 0 ? "start" : "end"} /></g>)}
    {df > 0 && [20, -50].map((p) => <circle key={p} cx={X(p)} cy={cy} r={14} fill={C.peach} opacity={df} />)}
    <Pill x={X(50) - 30} y={Y(5000) - 40} s="long coins" bg={POS} size={26} o={dl} />
    <Pill x={X(50) - 30} y={Y(-5000) + 40} s="short perp" bg={NEG} size={26} o={ds} />
    <Big x={cx} y={150} s="Δ = +1 − 1 = 0" size={70} c={C.peach} o={df} />
  </Svg>;
};

// ── d3 recap · equity 1 → 1.875 (log, exact year ends) and the underwater chart: −1.2 % vs Bitcoin −77 % (shape)
const BTCDD = (() => { const n = 160; return Array.from({ length: n }, (_, i) => { const u = i / (n - 1); const g = (c: number, w: number, h: number) => h * Math.exp(-(((u - c) / w) ** 2));
  return -Math.min(77, g(0.04, 0.025, 50) + g(0.43, 0.13, 77) + g(0.22, 0.04, 25) + g(0.78, 0.06, 30) + g(0.95, 0.05, 24)); }); })();
export const EquityDD: React.FC<{ t: number; bE: number; bD: number; bV: number }> = ({ t, bE, bD, bV }) => {
  const x0 = 240, x1 = 1460, ya = 470, yb = 170; const lm = Math.log(1.95); const Y = (v: number) => ya - (Math.log(v) / lm) * (ya - yb); const N = EQUITY_PATH.length; const X = (i: number, n: number) => x0 + (i / (n - 1)) * (x1 - x0);
  const d = rp(t, 0.05, Math.max(0.6, bE), EIO); const n = Math.max(2, Math.round(N * d)); const z = 590, kd = 3.0; const dd = rp(t, bD - 0.2, 0.9, EIO); const m = Math.max(2, Math.round(BTCDD.length * dd));
  const btc = BTCDD.slice(0, m).map((v, i) => [X(i, BTCDD.length), z - v * kd] as const); const tro = BTCDD.indexOf(Math.min(...BTCDD));
  return <>
    <Svg>
      <path d={pl(EQUITY_PATH.slice(0, n).map((v, i) => [X(i, N), Y(v)] as const))} fill="none" stroke={POS} strokeWidth={4.5} strokeLinejoin="round" />
      {EQUITY_YE.map((v, s) => { const i = Math.min(N - 1, s * 48); return i < n ? <circle key={s} cx={X(i, N)} cy={Y(v)} r={6} fill="#fff" /> : null; })}
      <Big x={x1 + 30} y={Y(SRC.final) + 22} s={`$${SRC.final}`} size={72} c={POS} a="start" o={rp(t, bE)} />
      <Big x={x0 - 20} y={Y(1) + 20} s="$1" size={56} a="end" o={rp(t, 0.1)} />
      <line x1={x0} x2={x1} y1={z} y2={z} stroke={W(0.5)} strokeWidth={2} opacity={rp(t, bD - 0.3)} />
      {m > 2 && <path d={`${pl(btc)} L${btc[btc.length - 1][0]},${z} L${x0},${z} Z`} fill={NEG} fillOpacity={0.14} stroke={NEG} strokeOpacity={0.5} strokeWidth={2} />}
      <path d={`M${x0},${z + 1} L${lerp(x0, x1, dd)},${z + 1}`} stroke={NEG} strokeWidth={5} />
      <g opacity={rp(t, bV)}><Big x={X(tro, BTCDD.length) + 90} y={z + 77 * kd - 10} s={`−${Math.abs(SRC.btcDD)}%`} size={60} c={NEG} a="start" o={0.75} />
        <Big x={x1 + 30} y={z + 22} s={`${fmt(SRC.maxDD, 1).replace("-", "−")}%`} size={64} c={NEG} a="start" /></g>
      <Lb x={x0 - 20} y={z + 10} s="0" size={24} a="end" c={W(0.6)} o={rp(t, bD - 0.3)} />
    </Svg>
    <LogoAt slug="bitcoin" t={t} at={bV} x={X(tro, BTCDD.length) - 120} y={z + 77 * kd - 30} h={56} />
  </>;
};

// ── d3b recap · six full years, trade vs T-bill side by side; the two lost years get ✗; 4 of 6
export const TbillYears: React.FC<{ t: number; bL: number }> = ({ t, bL }) => {
  const Ys = SRC.tbills.slice(0, 6); const yb = 760, k = 14, x0 = 360, dx = 240, w = 66; const lost = rp(t, bL, 0.5);
  return <Svg>
    <line x1={x0 - 120} x2={x0 + 5 * dx + 120} y1={yb} y2={yb} stroke={W(0.5)} strokeWidth={2} />
    {Ys.map(([y, tr, tb], i) => { const e = rp(t, 0.05 + i * 0.07, 0.5, EIO); const x = x0 + i * dx; const lose = tr < tb; const ht = Math.max(3, tr * k * e), hb = Math.max(3, tb * k * e);
      return <g key={y}>
        <rect x={x - w - 4} y={yb - ht} width={w} height={ht} rx={6} fill={lose ? mixL(lost) : POS} opacity={lose ? 1 : lerp(0.9, 0.45, lost)} />
        <rect x={x + 4} y={yb - hb} width={w} height={hb} rx={6} fill={W(0.7)} opacity={lose ? 1 : lerp(0.9, 0.45, lost)} />
        <Lb x={x} y={yb + 40} s={y} size={28} c={W(0.75)} />
        {chk(x, yb - Math.max(ht, hb) - 52, lose ? rp(t, bL, 0.4) * 1.2 : rp(t, 0.5 + i * 0.07, 0.4), !lose)}
        {lose && <g opacity={lost}><Lb x={x - w / 2 - 4} y={yb - ht - 110} s={fmt(tr, 1)} size={30} c={NEG} /><Lb x={x + w / 2 + 4} y={yb - hb - 110} s={fmt(tb, 1)} size={30} c="#fff" /></g>}
      </g>; })}
    <Big x={1640} y={250} s={`${SRC.beat} / ${SRC.fullYears}`} size={110} c={C.peach} o={rp(t, bL + 0.4)} />
    <Pill x={420} y={180} s="trade" bg={POS} size={26} o={rp(t, 0.2)} /><Pill x={560} y={180} s="T-bill" size={26} o={rp(t, 0.2)} />
  </Svg>;
};
const mixL = (u: number) => (u > 0.5 ? NEG : POS);

// ── today · Binance, the balance tips: T-bill 4.1 outweighs the rent 3.7
export const RentLoses: React.FC<{ t: number; bB: number; bL: number }> = ({ t, bB, bL }) => {
  const cx = 960, cy = 360, A = 430; const tip = rp(t, 0.2, 1.2, EIO); const tilt = 0.17 * tip + 0.012 * Math.sin(t * 3) * (1 - tip); const g = beamGeo(cx, cy, A, tilt); const lo = rp(t, bL, 0.4);
  return <>
    <Svg>
      <Beam cx={cx} cy={cy} A={A} tilt={tilt} wl={0.75} wr={1} cl={lo > 0.5 ? NEG : GOLD} ll={fmt(SRC.now.binanceBTC, 1)} lr={fmt(SRC.now.tbill, 1)} />
      <Pill x={g.PL[0]} y={g.PL[1] + 150} s="rent" bg={lo > 0.5 ? NEG : GOLD} size={28} />
      <Pill x={g.PR[0]} y={g.PR[1] + 150} s="T-bill" size={28} />
      <Big x={cx} y={190} s="3.7 < 4.1" size={80} c={NEG} o={lo} />
    </Svg>
    <LogoAt slug="binance" t={t} at={bB} x={g.L[0]} y={g.L[1] - 150} h={64} />
    <LogoAt slug="us-treasury" t={t} at={0.1} x={g.R[0]} y={g.R[1] - 90} h={76} />
  </>;
};

// ── follow · "built, broken and honestly measured": a Warren truss assembles, cracks under load, then is measured (δ)
const TB: Pt[] = Array.from({ length: 7 }, (_, i) => [360 + i * 200, 640] as const), TT: Pt[] = Array.from({ length: 6 }, (_, i) => [460 + i * 200, 440] as const);
const MEM: [Pt, Pt, number][] = (() => { const m: [Pt, Pt, number][] = []; for (let i = 0; i < 6; i++) { m.push([TB[i], TB[i + 1], i]); m.push([TB[i], TT[i], i]); m.push([TT[i], TB[i + 1], i]); if (i < 5) m.push([TT[i], TT[i + 1], i]); } return m; })();
export const BuildBreak: React.FC<{ t: number; bB: number; bK: number; bM: number }> = ({ t, bB, bK, bM }) => {
  const k = rp(t, bK, 0.5, EIO), ms = rp(t, bM, 0.6, EIO); const sag = (p: Pt) => 80 * k * Math.exp(-(((p[0] - 960) / 260) ** 2)); const S = (p: Pt): Pt => [p[0], p[1] + sag(p)];
  return <Svg>
    {MEM.map(([a, b, i], j) => { const e = rp(t, 0.15 + (j / MEM.length) * Math.max(0.5, bB - 0.3), 0.3); const A = S(a), B = S(b); const mid = Math.abs((a[0] + b[0]) / 2 - 960) < 120; const br = mid && k > 0;
      if (br) { const mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2; const gx = (B[0] - A[0]) * 0.08 * k, gy = (B[1] - A[1]) * 0.08 * k;
        return <g key={j}><line x1={A[0]} y1={A[1]} x2={mx - gx} y2={my - gy} stroke={NEG} strokeWidth={5} strokeLinecap="round" /><line x1={mx + gx} y1={my + gy} x2={B[0]} y2={B[1]} stroke={NEG} strokeWidth={5} strokeLinecap="round" /></g>; }
      return <line key={j} x1={A[0]} y1={A[1]} x2={lerp(A[0], B[0], e)} y2={lerp(A[1], B[1], e)} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={e > 0 ? 0.9 : 0} />; })}
    {[...TB, ...TT].map((p, i) => { const q = S(p); return <circle key={i} cx={q[0]} cy={q[1]} r={8} fill={C.peach} opacity={rp(t, 0.15 + i * 0.07, 0.3)} />; })}
    <path d={`M${TB[0][0] - 30},${676} l30,-36 l30,36 Z M${TB[6][0] - 30},${676} l30,-36 l30,36 Z`} fill="none" stroke={W(0.7)} strokeWidth={3} opacity={rp(t, 0.1)} />
    <g opacity={k}><line x1={960} x2={960} y1={190} y2={lerp(250, 410, k)} stroke={NEG} strokeWidth={8} strokeLinecap="round" /><path d={`M940,${lerp(230, 392, k)} L960,${lerp(256, 418, k)} L980,${lerp(230, 392, k)}`} fill="none" stroke={NEG} strokeWidth={8} strokeLinecap="round" />
      <Lb x={1010} y={230} s="F" size={40} c={NEG} a="start" /></g>
    <g opacity={ms}><line x1={1100} x2={1100} y1={640} y2={640 + 80 * k} stroke={C.peach} strokeWidth={3} /><line x1={1085} x2={1115} y1={640} y2={640} stroke={C.peach} strokeWidth={3} /><line x1={1085} x2={1115} y1={640 + 80 * k} y2={640 + 80 * k} stroke={C.peach} strokeWidth={3} />
      <Lb x={1130} y={700} s="δ" size={44} c={C.peach} a="start" />
      {Array.from({ length: 61 }, (_, i) => <line key={i} x1={360 + i * 20} x2={360 + i * 20} y1={790} y2={790 - (i % 10 ? (i % 5 ? 10 : 18) : 28)} stroke={W(0.6)} strokeWidth={1.5} />)}
      <line x1={360} x2={1560} y1={790} y2={790} stroke={W(0.6)} strokeWidth={1.5} /></g>
    <Pill x={660} y={140} s="built" size={30} o={rp(t, bB - 0.2)} /><Pill x={960} y={140} s="broken" bg={NEG} size={30} o={rp(t, bK)} /><Pill x={1260} y={140} s="measured" bg={C.peach} size={30} o={ms} />
  </Svg>;
};

// ── follow · a follow ring with "+", two orbiting tags: quant finance · model training
export const FollowOrbit: React.FC<{ t: number; bQ: number; bM: number }> = ({ t, bQ, bM }) => {
  const cx = 960, cy = 450, fr = 130; const f = rp(t, 0.05, 0.7, EIO);
  const orb = (ph: number, rx: number, ry: number, tilt: number) => { const a = t * 0.9 + ph; const x = Math.cos(a) * rx, y = Math.sin(a) * ry; return [cx + x * Math.cos(tilt) - y * Math.sin(tilt), cy + x * Math.sin(tilt) + y * Math.cos(tilt)] as const; };
  const q = orb(0, 520, 170, -0.18), m = orb(Math.PI, 480, 200, 0.22);
  return <Svg>
    <Sphere cx={cx} cy={cy} r={260} g={2} yaw={t * 0.4} pit={0.3} col={C.peach} w={1} o={0.35 * rp(t, 0.1)} />
    {[[520, 170, -0.18, bQ], [480, 200, 0.22, bM]].map(([rx, ry, tl, b], i) => <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={W(0.3)} strokeDasharray="4 9" transform={`rotate(${(tl * 180) / Math.PI} ${cx} ${cy})`} opacity={rp(t, b - 0.3)} />)}
    <circle cx={cx} cy={cy} r={fr} fill={C.peach} fillOpacity={0.14 * f} stroke={C.peach} strokeWidth={6} pathLength={1} strokeDasharray={`${f} 1`} transform={`rotate(-90 ${cx} ${cy})`} />
    <line x1={cx - 56 * f} x2={cx + 56 * f} y1={cy} y2={cy} stroke="#fff" strokeWidth={12} strokeLinecap="round" /><line x1={cx} x2={cx} y1={cy - 56 * f} y2={cy + 56 * f} stroke="#fff" strokeWidth={12} strokeLinecap="round" />
    <Pill x={q[0]} y={q[1]} s="quant finance" bg={TEAL} size={30} o={rp(t, bQ)} />
    <Pill x={m[0]} y={m[1]} s="model training" bg={GOLD} size={30} o={rp(t, bM)} />
    <Pill x={cx} y={cy + 300} s="follow" bg={C.peach} size={36} o={f} />
  </Svg>;
};

// ── lab / xyz · one path forks in two: build it yourself (Lab: blocks + code) or done for you (.xyz: a self-running orbit)
const CUBES = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1], [0, 0, 2]] as const;
export const Fork: React.FC<{ t: number; mode: "lab" | "xyz"; bA: number; bB: number; bC: number }> = ({ t, mode, bA, bB, bC }) => {
  const fx = 960, fy = 730, sy = 860, L: Pt = [560, 380], R: Pt = [1360, 380]; const lab = mode === "lab";
  const stem = lab ? rp(t, 0.05, 0.5, EIO) : 1; const dl = lab ? rp(t, 0.4, 0.7, EIO) : 1; const dr = lab ? 0 : rp(t, 0.05, 0.8, EIO);
  const br = (P: Pt) => `M${fx},${fy} C${fx},${fy - 110} ${P[0]},${P[1] + 340} ${P[0]},${P[1] + 240}`;
  const lo = lab ? 1 : 0.4; const s = 46, c30 = Math.cos(Math.PI / 6);
  const iso = (x: number, y: number, z: number): Pt => [L[0] + (x - y) * s * c30, L[1] + 40 + (x + y) * s * 0.5 - z * s];
  const cube = (x: number, y: number, z: number, e: number, k: number) => { const p = iso(x, y, z); const top = [p, [p[0] + s * c30, p[1] - s / 2], [p[0], p[1] - s], [p[0] - s * c30, p[1] - s / 2]] as Pt[];
    const lf = [p, [p[0] - s * c30, p[1] - s / 2], [p[0] - s * c30, p[1] + s / 2], [p[0], p[1] + s]] as Pt[], rf = [p, [p[0] + s * c30, p[1] - s / 2], [p[0] + s * c30, p[1] + s / 2], [p[0], p[1] + s]] as Pt[];
    return <g key={k} opacity={e} transform={`translate(0,${-(1 - e) * 60})`}><path d={`${pl(lf)} Z`} fill={TEAL} fillOpacity={0.35} stroke={TEAL} /><path d={`${pl(rf)} Z`} fill={TEAL} fillOpacity={0.2} stroke={TEAL} /><path d={`${pl(top)} Z`} fill={TEAL} fillOpacity={0.55} stroke={TEAL} /></g>; };
  const lit = lab ? 0 : rp(t, bA, 0.6);
  return <>
    <Svg>
      <path d={`M${fx},${sy} L${fx},${lerp(sy, fy, stem)}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" />
      <path d={br(L)} fill="none" stroke={TEAL} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={`${dl} 1`} opacity={lo} />
      <path d={br(R)} fill="none" stroke={W(0.35)} strokeWidth={3} strokeDasharray="6 10" opacity={lab ? rp(t, 0.6) : 1 - dr} />
      <path d={br(R)} fill="none" stroke={C.peach} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={`${dr} 1`} />
      {lab && [0, 1, 2].map((j) => { const u = ((t * 0.7 + j / 3) % 1); return <circle key={j} cx={fx} cy={lerp(sy, fy, u)} r={6} fill={C.peach} opacity={stem * Math.sin(u * Math.PI)} />; })}
      <g opacity={lo}>{CUBES.map(([x, y, z], k) => cube(x, y, z, lab ? rp(t, bA + k * 0.12, 0.35) : 1, k))}
        <g opacity={lab ? rp(t, bB) : 1}><Big x={L[0] - 250} y={L[1] - 60} s="{" size={200} c={TEAL} o={0.7} w={200} /><Big x={L[0] + 250} y={L[1] - 60} s="}" size={200} c={TEAL} o={0.7} w={200} />
          <Lb x={L[0]} y={L[1] - 170} s="f(x; θ)" size={44} c={TEAL} /></g>
        <Pill x={L[0]} y={L[1] + 150} s="OpenHedge Lab" bg={TEAL} size={34} o={lab ? rp(t, bC) : 1} />
        <Lb x={L[0]} y={L[1] + 212} s="build · code" size={28} c="#fff" o={lab ? rp(t, bB) : 1} /></g>
      <g opacity={lab ? 0.35 * rp(t, 0.6) : 1}>
        {[1, 2, 3, 4].map((k) => <circle key={k} cx={R[0]} cy={R[1]} r={40 * k} fill="none" stroke={C.peach} strokeWidth={k === 4 ? 3 : 1.6} strokeDasharray={k === 4 ? undefined : "3 7"} opacity={0.35 + 0.5 * lit} transform={`rotate(${t * 20 * (k % 2 ? 1 : -1) * (0.3 + lit)} ${R[0]} ${R[1]})`} />)}
        {[0, 1, 2].map((k) => { const a = t * (1.2 + k * 0.5) * (0.3 + lit) + k * 2.1; return <circle key={k} cx={R[0] + Math.cos(a) * 40 * (k + 2)} cy={R[1] + Math.sin(a) * 40 * (k + 2)} r={9} fill={k === 1 ? POS : GOLD} />; })}
        <circle cx={R[0]} cy={R[1]} r={28} fill={C.peach} fillOpacity={0.3 + 0.6 * lit} />
        <Pill x={R[0]} y={R[1] + 150} s="OpenHedge.xyz" bg={C.peach} size={lerp(34, 40, lit)} o={lab ? 1 : rp(t, bA)} />
        <Lb x={R[0]} y={R[1] + 212} s="done for you" size={28} c="#fff" o={lab ? 1 : rp(t, 0.5)} /></g>
      {!lab && <g opacity={rp(t, bC)}>{[0, 1, 2].map((k) => { const y = 650 + k * 26 + ((t - bC) * 40) % 26; return <path key={k} d={`M${1640 - 26},${y} L1640,${y + 18} L${1640 + 26},${y}`} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.9 - k * 0.25} />; })}
        <Pill x={1640} y={780} s="link in description" size={28} /></g>}
    </Svg>
    <LogoAt slug="openhedge" t={t} at={lab ? bC : 0} x={960} y={130} h={64} />
  </>;
};

// ── founder / nfa / see · the OpenHedge mark in rings, founder tag; the part-2 sphere; small NFA pill
export const FounderOutro: React.FC<{ t: number; bF: number; bN: number; bS: number }> = ({ t, bF, bN, bS }) => {
  const cx = 960, cy = 420; const sp = rp(t, bS - 0.3, 0.9, EIO);
  return <>
    <Svg>
      {[170, 230, 290, 350].map((r, i) => { const d = rp(t, 0.05 + i * 0.1, 0.9); return <circle key={r} cx={cx} cy={cy} r={r} fill="none" stroke={C.peach} strokeOpacity={0.4 - i * 0.07} strokeWidth={1.6} strokeDasharray={`${2 * Math.PI * r * d} 9999`} transform={`rotate(${-90 + t * (i % 2 ? 10 : -10)} ${cx} ${cy})`} opacity={1 - 0.6 * sp} />; })}
      <Sphere cx={cx} cy={cy} r={lerp(120, 250, sp)} g={3} yaw={t * 0.45 + 1} pit={0.3} col={C.peach} w={1.2} o={sp} />
      <Pill x={cx} y={cy + 210} s="founder" size={32} o={rp(t, bF) * (1 - sp)} />
      <Pill x={cx} y={cy + 330} s="Part 2" bg={C.peach} size={34} o={rp(t, bS)} />
      <Pill x={cx} y={840} s="Not financial advice" size={20} o={rp(t, bN)} />
    </Svg>
    {sp < 0.5 && <div style={{ position: "absolute", inset: 0, opacity: 1 - 2 * sp }}><LogoAt slug="openhedge" t={t} at={0.05} x={cx} y={cy} h={110} /></div>}
  </>;
};
