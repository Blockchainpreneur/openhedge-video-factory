// 13_close — native 1920×1080 figures: verdict, the ten-second test, part 2 reveal, like & follow, CTA.
import React from "react";
import { C, POS, NEG, display } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, rng, fmt, EIO, LILAC, TEAL, GOLD } from "../hooks";
import { SRC, TICKS } from "../data";
import { Svg, Big, Lb, Pill, pl, pol, wedge } from "./A12";

const W2 = "rgba(255,255,255,";
type P3 = [number, number, number];
const nrm = (v: number[]): P3 => { const l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l]; };
// geodesic sphere of frequency n (icosahedron subdivided, vertices pushed to the unit sphere)
const geo = (n: number) => { const p = (1 + Math.sqrt(5)) / 2;
  const v0 = [[-1, p, 0], [1, p, 0], [-1, -p, 0], [1, -p, 0], [0, -1, p], [0, 1, p], [0, -1, -p], [0, 1, -p], [p, 0, -1], [p, 0, 1], [-p, 0, -1], [-p, 0, 1]].map(nrm);
  const F = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
  const V: P3[] = [], idx = new Map<string, number>(), E = new Set<string>();
  const id = (q: P3) => { const k = q.map((x) => x.toFixed(4)).join(","); if (!idx.has(k)) { idx.set(k, V.length); V.push(q); } return idx.get(k)!; };
  for (const [a, b, c] of F) { const A = v0[a], B = v0[b], Cc = v0[c]; const pt = (i: number, j: number) => { const k = n - i - j; return id(nrm([0, 1, 2].map((d) => (i * A[d] + j * B[d] + k * Cc[d]) / n))); };
    const add = (x: number, y: number) => E.add(x < y ? `${x}-${y}` : `${y}-${x}`);
    for (let i = 0; i <= n; i++) for (let j = 0; j <= n - i; j++) { const me = pt(i, j); if (i + j < n) { add(me, pt(i + 1, j)); add(me, pt(i, j + 1)); add(pt(i + 1, j), pt(i, j + 1)); } } }
  return { V, E: [...E].map((s) => s.split("-").map(Number) as [number, number]) }; };
const GEO = [1, 2, 3, 4].map(geo);
const rot3 = (q: P3, yaw: number, pit: number): P3 => { const x1 = q[0] * Math.cos(yaw) + q[2] * Math.sin(yaw), z1 = -q[0] * Math.sin(yaw) + q[2] * Math.cos(yaw);
  const y2 = q[1] * Math.cos(pit) - z1 * Math.sin(pit), z2 = q[1] * Math.sin(pit) + z1 * Math.cos(pit); return [x1, y2, z2]; };
export const Sphere: React.FC<{ cx: number; cy: number; r: number; g: number; yaw: number; pit?: number; col?: string; o?: number; w?: number }> = ({ cx, cy, r, g, yaw, pit = 0.35, col = "#fff", o = 1, w = 1.6 }) => {
  const G = GEO[g]; const P = G.V.map((q) => rot3(q, yaw, pit)); const S = (q: P3) => [cx + q[0] * r, cy - q[1] * r] as const;
  return <g opacity={o}>{G.E.map(([a, b], i) => { const z = (P[a][2] + P[b][2]) / 2; const A = S(P[a]), B = S(P[b]); return <line key={i} x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={col} strokeWidth={w} strokeOpacity={0.12 + 0.68 * c01((z + 1) / 2)} />; })}
    {P.map((q, i) => q[2] > 0.2 && <circle key={i} cx={S(q)[0]} cy={S(q)[1]} r={2 + 1.5 * q[2]} fill={col} opacity={0.4 + 0.5 * q[2]} />)}</g>;
};

// ---------- 1 · Building the GPT: causal-attention planes stack into an isometric tower, softmax on top ----------
const ATT = (() => { const r = rng(13); return Array.from({ length: 6 }, () => Array.from({ length: 144 }, () => r())); })();
const SOFT = (() => { const r = rng(64); const a = Array.from({ length: 64 }, (_, i) => Math.exp(-((i - 34) ** 2) / 90) * (0.5 + r()) + 0.05 * r()); const m = Math.max(...a); return a.map((v) => v / m); })();
export const BuildGPT: React.FC<{ t: number; bD: number; bOk: number }> = ({ t, bD, bOk }) => {
  const c30 = Math.cos(Math.PI / 6), s = 26, ox = 760, oy = 820, n = 12, gap = 62;
  const P = (x: number, y: number, z: number) => [ox + (x - y) * c30 * s, oy - (x + y) * 0.5 * s - z] as const;
  const planes = ATT.map((w, L) => { const ti = 0.2 + L * 0.42; const e = rp(t, ti, 0.6, EIO); const z = L * gap + (1 - e) * 260; if (e <= 0) return null;
    const cells: React.ReactNode[] = []; for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) { const v = w[i * n + j]; const a = P(j, n - 1 - i, z), b = P(j + 1, n - 1 - i, z), c = P(j + 1, n - i, z), d = P(j, n - i, z);
      cells.push(<path key={`${i}-${j}`} d={`${pl([a, b, c, d])} Z`} fill={i === j ? C.peach : TEAL} opacity={(0.12 + 0.6 * v * v) * e} />); }
    const fr = [P(0, 0, z), P(n, 0, z), P(n, n, z), P(0, n, z)];
    return <g key={L}><path d={`${pl(fr)} Z`} fill="rgba(255,255,255,0.05)" stroke="#fff" strokeOpacity={0.55 * e} strokeWidth={1.5} />{cells}</g>; });
  const top = 5 * gap; const sb = rp(t, bD, 0.8, EIO);
  return <Svg>
    {Array.from({ length: n }, (_, k) => { const a = P(k + 0.5, -1.2, -40); return <rect key={k} x={a[0] - 9} y={a[1] - 9} width={18} height={18} rx={4} fill="#fff" opacity={rp(t, 0.05 + k * 0.03) * 0.8} />; })}
    {planes}
    {[0, n].map((x) => [0, n].map((y) => { const a = P(x, y, 0), b = P(x, y, top); return <line key={`${x}${y}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#fff" strokeOpacity={0.2 * rp(t, 2.4)} strokeDasharray="4 6" />; }))}
    {SOFT.map((v, i) => { const a = P((i % 16) * (n / 16) + 0.4, Math.floor(i / 16) * (n / 4) + 1.5, top + 4); const h = v * 150 * sb; return <line key={i} x1={a[0]} y1={a[1]} x2={a[0]} y2={a[1] - h} stroke={i === 34 ? "#fff" : C.peach} strokeWidth={5} strokeLinecap="round" opacity={0.9} />; })}
    <Pill x={P(n, 0, top)[0] + 150} y={P(n, 0, top)[1] - 120} s="p(next word)" o={sb} />
    <Pill x={P(n, 0, 0)[0] + 110} y={P(n, 0, 0)[1] + 10} s="1-min words" o={rp(t, 0.3)} />
    <Big x={1300} y={420} s={fmt(Math.round(SRC.sizes[3][1] * rp(t, 0.3, 2.6, EIO)))} size={96} a="start" /><Lb x={1306} y={470} s="parameters" a="start" size={30} />
    <g opacity={rp(t, bOk)}><circle cx={1400} cy={640} r={62} fill="none" stroke={POS} strokeWidth={5} pathLength={1} strokeDasharray={`${rp(t, bOk, 0.6)} 1`} />
      <path d="M1372,642 L1393,664 L1432,618" fill="none" stroke={POS} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${rp(t, bOk + 0.3, 0.4)} 1`} /></g>
  </Svg>;
};

// ---------- 2 · Volatility clock: |r| around the day vs the predicted σ̂; direction is a coin ----------
const VC = (() => { const N = 390; const a = TICKS.slice(0, N).map(Math.abs); const sig = a.map((_, i) => { let s = 0, c = 0; for (let k = -14; k <= 14; k++) { const j = i + k; if (j >= 0 && j < N) { s += a[j]; c++; } } return s / c; });
  const mx = Math.max(...a.map((v) => Math.min(v, 300))); return { N, a, sig, mx }; })();
export const VolClock: React.FC<{ t: number; bD: number }> = ({ t, bD }) => {
  const cx = 960, cy = 500, r0 = 120, U = 270; const { N, a, sig } = VC; const R = (v: number) => r0 + Math.min(1, v / 260) * U; const A = (i: number) => -Math.PI / 2 + (i / N) * Math.PI * 2;
  const sw = rp(t, 0.1, 2.8, EIO); const n = Math.round(N * sw); const d = rp(t, bD, 0.5); const spin = t < bD ? 0 : (t - bD) * 9 + 3 * Math.sin((t - bD) * 4);
  const sc = Array.from({ length: Math.max(2, n) }, (_, i) => pol(cx, cy, R(sig[i] * 1.25), A(i)));
  return <Svg>
    {[0.25, 0.5, 0.75, 1].map((f) => <circle key={f} cx={cx} cy={cy} r={r0 + f * U} fill="none" stroke={W2 + "0.09)"} />)}
    {Array.from({ length: 24 }, (_, h) => { const [x0, y0] = pol(cx, cy, r0 + U + 6, (h / 24) * Math.PI * 2), [x1, y1] = pol(cx, cy, r0 + U + (h % 6 ? 16 : 30), (h / 24) * Math.PI * 2); return <line key={h} x1={x0} y1={y0} x2={x1} y2={y1} stroke={W2 + "0.4)"} />; })}
    {a.slice(0, n).map((v, i) => { const [x, y] = pol(cx, cy, R(v), A(i)); const up = TICKS[i] >= 0; return <circle key={i} cx={x} cy={y} r={3.6} fill={d > 0 ? (up ? POS : NEG) : "#fff"} opacity={0.75} />; })}
    <path d={smoothPath(sc)} fill="none" stroke={C.peach} strokeWidth={5} strokeLinecap="round" />
    {(() => { const [x, y] = pol(cx, cy, r0 + U + 4, A(n)); return <line x1={cx} y1={cy} x2={x} y2={y} stroke={W2 + "0.35)"} strokeWidth={2} />; })()}
    <Big x={cx + 330} y={cy - 280} s="σ̂ₜ₊₁" size={64} c={C.peach} a="start" o={rp(t, 0.8)} /><Lb x={cx + 336} y={cy - 236} s="predicted nerves" a="start" o={rp(t, 1.0)} />
    <Lb x={cx - 330} y={cy - 280} s="|r| each minute" a="end" o={rp(t, 0.5)} />
    <g opacity={d}><path d={wedge(cx, cy, 0, r0 - 14, -Math.PI, 0)} fill={POS} opacity={0.28} /><path d={wedge(cx, cy, 0, r0 - 14, 0, Math.PI)} fill={NEG} opacity={0.28} />
      <g transform={`rotate(${spin * 57.3} ${cx} ${cy})`}><line x1={cx} y1={cy} x2={cx} y2={cy - r0 + 24} stroke="#fff" strokeWidth={6} strokeLinecap="round" /><path d={`M${cx - 14},${cy - r0 + 40} L${cx},${cy - r0 + 16} L${cx + 14},${cy - r0 + 40}`} fill="#fff" /></g>
      <circle cx={cx} cy={cy} r={9} fill="#fff" />
      <Big x={cx - 330} y={cy + 300} s="P(↑) ≈ ½" size={64} a="end" /><Lb x={cx - 336} y={cy + 344} s="direction" a="end" /></g>
  </Svg>;
};

// ---------- 3 · $52,143 in fees: an Archimedean spiral, one dot = 10 trades ----------
const NSP = Math.round(SRC.trades / 10);
const SPD = Array.from({ length: NSP }, (_, k) => { const th = Math.sqrt((k + 8) * 12.57); return [th, 1.91 * th] as const; });
export const FeeSpiral: React.FC<{ t: number; bF: number }> = ({ t, bF }) => {
  const cx = 720, cy = 480; const g = rp(t, 0.05, Math.max(1, bF - 0.05), EIO); const n = Math.round(NSP * g); const rot = t * 0.15;
  return <Svg>
    {SPD.slice(0, n).map(([th, r], k) => { const [x, y] = pol(cx, cy, r, th + rot); return <circle key={k} cx={x} cy={y} r={3.3} fill={NEG} opacity={0.5 + 0.5 * (k / NSP)} />; })}
    <circle cx={cx} cy={cy} r={8} fill="#fff" />
    <Big x={1240} y={470} s={`−$${fmt(Math.round(SRC.costs * g))}`} size={124} c={NEG} a="start" /><Lb x={1248} y={526} s="fees" a="start" size={32} c="#fff" />
    <Lb x={1248} y={610} s={`${fmt(Math.round(SRC.trades * g))} trades × $${SRC.perTradeCost.toFixed(2)}`} a="start" size={30} o={rp(t, 0.4)} />
    <g opacity={rp(t, 0.6)}><circle cx={1262} cy={680} r={4} fill={NEG} /><Lb x={1278} y={689} s="= 10 trades" a="start" size={26} /></g>
    <Big x={1240} y={300} s="r = a + bθ" size={44} a="start" c={C.peach} o={rp(t, 1.0)} />
  </Svg>;
};

// ---------- 4 · The ten-second test: a stopwatch dial around a too-smooth backtest ----------
export const TenSecond: React.FC<{ t: number; bQ: number }> = ({ t, bQ }) => {
  const cx = 1080, cy = 500, R = 330; const sweep = c01((t - 0.15) / 4.9); const ah = -Math.PI / 2 + sweep * Math.PI * 2;
  const eq = Array.from({ length: 60 }, (_, k) => [cx - 190 + k * 6.4, cy + 120 - 230 * (Math.exp(k / 26) - 1) / (Math.exp(59 / 26) - 1)] as const); const ed = rp(t, 0.5, 1.4, EIO);
  return <Svg>
    {sweep > 0.002 && <path d={wedge(cx, cy, 0, R - 10, -Math.PI / 2, ah)} fill={C.peach} opacity={0.12} />}
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W2 + "0.45)"} strokeWidth={2} />
    {Array.from({ length: 100 }, (_, k) => { const a = -Math.PI / 2 + (k / 100) * Math.PI * 2; const big = k % 10 === 0; const [x0, y0] = pol(cx, cy, R - (big ? 34 : 14), a), [x1, y1] = pol(cx, cy, R - 4, a);
      return <line key={k} x1={x0} y1={y0} x2={x1} y2={y1} stroke={k / 100 <= sweep ? C.peach : "#fff"} strokeOpacity={big ? 0.95 : 0.4} strokeWidth={big ? 3.5 : 1.5} />; })}
    {Array.from({ length: 10 }, (_, k) => { const [x, y] = pol(cx, cy, R + 36, -Math.PI / 2 + ((k + 1) / 10) * Math.PI * 2); return <Lb key={k} x={x} y={y + 10} s={`${k + 1}`} size={28} c={(k + 1) / 10 <= sweep + 1e-6 ? "#fff" : undefined} />; })}
    <path d={pl(eq.slice(0, Math.max(2, Math.round(60 * ed))))} fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" />
    <line x1={cx - 200} x2={cx + 200} y1={cy + 130} y2={cy + 130} stroke={W2 + "0.3)"} />
    <Pill x={cx} y={cy + 180} s="AI trading claim" o={rp(t, 0.9)} />
    <line x1={cx} y1={cy} x2={pol(cx, cy, R - 30, ah)[0]} y2={pol(cx, cy, R - 30, ah)[1]} stroke="#fff" strokeWidth={4} strokeLinecap="round" /><circle cx={cx} cy={cy} r={9} fill="#fff" />
    <Big x={300} y={540} s="10 s" size={150} a="start" o={rp(t, 0.1)} />
    <g opacity={rp(t, bQ)}><circle cx={cx + R + 150} cy={cy - 150} r={56} fill="#fff" /><Big x={cx + R + 150} y={cy - 126} s="?" size={78} c="#0A0A0A" w={500} /></g>
  </Svg>;
};

// ---------- 5 · Seven years as rings; the unseen year lit — then the rings diffuse (a vague answer) ----------
const YR = [2020, 2021, 2022, 2023, 2024, 2025, 2026];
const RD = (() => { const r = rng(2026); return YR.map(() => Array.from({ length: 110 }, () => ({ a: r() * Math.PI * 2, z: (r() + r() + r() - 1.5) * 2, w: r() }))); })();
export const YearRings: React.FC<{ t: number; bV: number; bE: number }> = ({ t, bV, bE }) => {
  const cx = 960, cy = 500, r0 = 130, dr = 44; const v = rp(t, bV, 1.4, EIO); const col = (k: number) => (k < 5 ? TEAL : k === 5 ? LILAC : C.peach);
  return <Svg>
    {YR.map((y, k) => { const r = r0 + k * dr; const e = rp(t, 0.05 + k * 0.12, 0.5); const sp = (k % 2 ? -1 : 1) * (0.05 + k * 0.012) * t; const lit = k === 6;
      return <g key={y} opacity={e}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={col(k)} strokeWidth={lit ? 12 : 20} opacity={(lit ? 0.95 : 0.28) * (1 - v)} />
        {RD[k].map((d, i) => { const rr = r + d.z * v * 34; const [x, y2] = pol(cx, cy, rr, d.a + sp); return <circle key={i} cx={x} cy={y2} r={lit ? 4 : 3} fill={col(k)} opacity={0.35 + 0.5 * v} />; })}
        <Lb x={cx + 8} y={cy - r + 9} s={`${y}`} a="start" size={22} c={lit ? "#fff" : undefined} o={1 - v} /></g>; })}
    <g opacity={rp(t, 0.9) * (1 - v)}><Pill x={cx + r0 + 6 * dr + 190} y={cy - 60} s="never seen" bg={C.peach} /><line x1={cx + r0 + 6 * dr + 12} y1={cy - 20} x2={cx + r0 + 6 * dr + 90} y2={cy - 56} stroke="#fff" /></g>
    <Pill x={cx - r0 - 5 * dr - 170} y={cy + 60} s="trained on" o={rp(t, 0.5) * (1 - v)} />
    <Big x={cx} y={cy + 44} s={v > 0.5 ? "≈" : "?"} size={130} c={v > 0.5 ? NEG : "#fff"} o={rp(t, 0.3)} />
    <Pill x={cx} y={cy + 110} s="edge" bg={NEG} o={rp(t, bE)} />
  </Svg>;
};

// ---------- 6 · Part 2: an icosahedron becomes a geodesic sphere ten times the area ----------
export const Part2Reveal: React.FC<{ t: number; bN: number; b10: number }> = ({ t, bN, b10 }) => {
  const cx = 960, cy = 480; const grow = rp(t, b10 - 0.3, 1.2, EIO); const r = lerp(118, 118 * Math.sqrt(10), grow) * rp(t, 0, 0.6); const yaw = t * 0.55, pit = 0.3 + 0.1 * Math.sin(t * 0.7);
  const s1 = rp(t, bN, 0.6), s2 = rp(t, b10, 0.5);
  return <Svg>
    {[1, 2, 3].map((k) => <ellipse key={k} cx={cx} cy={cy} rx={r * (1.05 + 0.12 * k)} ry={r * (1.05 + 0.12 * k) * 0.28} fill="none" stroke={k === 2 ? C.peach : W2 + "0.25)"} strokeWidth={1.5} transform={`rotate(${-18 + k * 14 + t * 8} ${cx} ${cy})`} opacity={0.6 * rp(t, 0.4 + k * 0.2) * (1 - grow)} />)}
    <Sphere cx={cx} cy={cy} r={r} g={0} yaw={yaw} pit={pit} o={1 - s1} w={2.5} />
    <Sphere cx={cx} cy={cy} r={r} g={1} yaw={yaw} pit={pit} o={s1 * (1 - s2)} w={2} col={C.peach} />
    <Sphere cx={cx} cy={cy} r={r} g={3} yaw={yaw} pit={pit} o={s2} w={1.4} col={C.peach} />
    <Pill x={cx} y={cy + r * 1.05 + 70} s={t < bN ? "Part 1" : "Part 2"} bg={t < bN ? "#fff" : C.peach} o={rp(t, 0.3) * (1 - grow)} size={30} />
    <Big x={1560} y={cy + 40} s="×10" size={170} c="#fff" o={rp(t, b10)} />
    <Big x={330} y={cy + 30} s={t < bN ? "1" : "2"} size={190} c={C.peach} o={rp(t, 0.2)} />
  </Svg>;
};

// ---------- 7 · New inputs orbit the bigger core: social graph, volume + OI, liquidation map, more ----------
const WS = (() => { const r = rng(7); const n = 36; const E: [number, number][] = []; for (let i = 0; i < n; i++) for (const k of [1, 2]) { let j = (i + k) % n; if (r() < 0.22) j = Math.floor(r() * n); if (j !== i) E.push([i, j]); } return { n, E, w: Array.from({ length: n }, () => r()) }; })();
const VB = (() => { const r = rng(32); return Array.from({ length: 72 }, (_, i) => 0.25 + 0.75 * Math.abs(Math.sin(i * 0.37) * 0.6 + (r() - 0.5) * 0.8)); })();
const LQ = (() => { const r = rng(44); return Array.from({ length: 4 * 56 }, (_, k) => { const a = (k % 56) / 56; return c01(Math.pow(r(), 2.2) + 0.5 * Math.exp(-((a - 0.2) ** 2) / 0.003) + 0.5 * Math.exp(-((a - 0.68) ** 2) / 0.004)); }); })();
export const NewInputs: React.FC<{ t: number; bV: number; bL: number; bM: number }> = ({ t, bV, bL, bM }) => {
  const cx = 960, cy = 490; const s = rp(t, 0.1, 0.7, EIO), v = rp(t, bV, 0.8, EIO), l = rp(t, bL, 0.7, EIO), m = rp(t, bM, 0.3, EIO); const rs = 170, rv0 = 218, rl0 = 300, rl1 = 352;
  const ang = (i: number, n: number, sp: number) => -Math.PI / 2 + (i / n) * Math.PI * 2 + t * sp;
  return <Svg>
    <Sphere cx={cx} cy={cy} r={100} g={2} yaw={t * 0.5} pit={0.35} col={C.peach} w={1.3} />
    <g opacity={s}>{WS.E.map(([a, b], k) => { const [x0, y0] = pol(cx, cy, rs, ang(a, WS.n, 0.12)), [x1, y1] = pol(cx, cy, rs, ang(b, WS.n, 0.12)); const chord = Math.abs(a - b) > 2 && Math.abs(a - b) < WS.n - 2;
        return <path key={k} d={chord ? `M${x0},${y0} Q${cx},${cy} ${x1},${y1}` : `M${x0},${y0} L${x1},${y1}`} fill="none" stroke={LILAC} strokeWidth={1.4} opacity={chord ? 0.4 : 0.7} pathLength={1} strokeDasharray={`${s} 1`} />; })}
      {WS.w.map((w, i) => { const [x, y] = pol(cx, cy, rs, ang(i, WS.n, 0.12)); return <circle key={i} cx={x} cy={y} r={3 + 6 * w * (0.7 + 0.3 * Math.sin(t * 4 + i))} fill={LILAC} />; })}</g>
    <g opacity={v}>{VB.map((b, i) => { const a = ang(i, 72, -0.08); const [x0, y0] = pol(cx, cy, rv0, a), [x1, y1] = pol(cx, cy, rv0 + b * 62 * v, a); return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={TEAL} strokeWidth={5} strokeLinecap="round" opacity={0.8} />; })}
      <path d={`${smoothPath(Array.from({ length: 73 }, (_, i) => pol(cx, cy, rv0 + 40 + 16 * Math.sin(i * 0.26 + 1) * Math.cos(i * 0.09), ang(i % 72, 72, -0.08))))} Z`} fill="none" stroke={GOLD} strokeWidth={2.5} /></g>
    <g opacity={l}>{LQ.map((q, k) => { const band = Math.floor(k / 56), i = k % 56; const r0 = rl0 + band * 13; const a0 = ang(i, 56, 0.05), a1 = a0 + (Math.PI * 2) / 56 - 0.012; const grow = c01(l * 1.6 - i / 56 * 0.6);
        return grow > 0 && <path key={k} d={wedge(cx, cy, r0, r0 + 11, a0, a0 + (a1 - a0) * grow)} fill={q > 0.55 ? NEG : C.peach} opacity={0.12 + 0.8 * q} />; })}</g>
    <g opacity={m}>{[378, 398].map((r, k) => <circle key={r} cx={cx} cy={cy} r={r} fill="none" stroke="#fff" strokeOpacity={0.4} strokeDasharray={k ? "1 10" : "3 6"} strokeWidth={2} transform={`rotate(${t * (k ? 20 : -14)} ${cx} ${cy})`} />)}</g>
    <Pill x={330} y={300} s="social traction" o={s} /><line x1={440} y1={310} x2={cx - rs * 0.75} y2={cy - rs * 0.5} stroke={W2 + "0.45)"} opacity={s} />
    <Pill x={1590} y={300} s="volume · open interest" o={v} /><line x1={1440} y1={310} x2={cx + rv0 + 30} y2={cy - 120} stroke={W2 + "0.45)"} opacity={v} />
    <Pill x={1590} y={720} s="liquidation maps" bg={NEG} o={l} /><line x1={1470} y1={710} x2={cx + rl0 * 0.8} y2={cy + rl0 * 0.6} stroke={W2 + "0.45)"} opacity={l} />
    <Pill x={330} y={720} s="+ more" o={m} size={30} />
  </Svg>;
};

// ---------- 8 · Like & follow: a heart drawn by Fourier epicycles, then the follow ring ----------
const HEART = (() => { const N = 256; const z = Array.from({ length: N }, (_, k) => { const s = (k / N) * Math.PI * 2; return [16 * Math.sin(s) ** 3, -(13 * Math.cos(s) - 5 * Math.cos(2 * s) - 2 * Math.cos(3 * s) - Math.cos(4 * s))] as const; });
  const co: { m: number; re: number; im: number; amp: number }[] = []; for (let m = -40; m <= 40; m++) { let re = 0, im = 0; for (let k = 0; k < N; k++) { const a = (-2 * Math.PI * m * k) / N; re += z[k][0] * Math.cos(a) - z[k][1] * Math.sin(a); im += z[k][0] * Math.sin(a) + z[k][1] * Math.cos(a); } re /= N; im /= N; co.push({ m, re, im, amp: Math.hypot(re, im) }); }
  co.sort((a, b) => b.amp - a.amp); return { co: co.slice(0, 18), pts: z }; })();
const fsum = (p: number, k: number) => { let x = 0, y = 0; for (let i = 0; i < k; i++) { const c = HEART.co[i]; const a = 2 * Math.PI * c.m * p; x += c.re * Math.cos(a) - c.im * Math.sin(a); y += c.re * Math.sin(a) + c.im * Math.cos(a); } return [x, y] as const; };
export const LikeFollow: React.FC<{ t: number; bL: number; bF: number }> = ({ t, bL, bF }) => {
  const cx = 760, cy = 470, S = 15; const p = rp(t, 0.05, Math.max(0.8, bL - 0.15), EIO); const fill = rp(t, bL, 0.4);
  const trace = Array.from({ length: Math.max(2, Math.round(220 * p)) }, (_, k) => { const [x, y] = fsum((k / 220), HEART.co.length); return [cx + x * S, cy + y * S] as const; });
  const chain: React.ReactNode[] = []; let x = cx, y = cy; const fo = 1 - fill;
  HEART.co.forEach((c, i) => { const a = 2 * Math.PI * c.m * p; const nx = x + (c.re * Math.cos(a) - c.im * Math.sin(a)) * S, ny = y + (c.re * Math.sin(a) + c.im * Math.cos(a)) * S;
    if (c.m !== 0) chain.push(<g key={i} opacity={fo}><circle cx={x} cy={y} r={c.amp * S} fill="none" stroke={W2 + "0.4)"} strokeWidth={1.5} /><line x1={x} y1={y} x2={nx} y2={ny} stroke="#fff" strokeWidth={2.5} /></g>); x = nx; y = ny; });
  const fx = 1280, fy = 470, fr = 120; const f = rp(t, bF, 0.6, EIO);
  return <Svg>
    {chain}
    {fill > 0 && <path d={`${smoothPath(HEART.pts.filter((_, k) => k % 4 === 0).map(([a, b]) => [cx + a * S, cy + b * S] as const))} Z`} fill={NEG} opacity={0.85 * fill} />}
    <path d={pl(trace)} fill="none" stroke={NEG} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
    {fo > 0 && <circle cx={x} cy={y} r={7} fill="#fff" opacity={fo} />}
    <Pill x={cx} y={cy + 340} s="like" bg={NEG} o={fill} size={30} />
    <g opacity={rp(t, bF - 0.1)}><circle cx={fx} cy={fy} r={fr} fill={C.peach} fillOpacity={0.12 * f} stroke={C.peach} strokeWidth={5} pathLength={1} strokeDasharray={`${f} 1`} transform={`rotate(-90 ${fx} ${fy})`} />
      <line x1={fx - 52 * f} x2={fx + 52 * f} y1={fy} y2={fy} stroke="#fff" strokeWidth={10} strokeLinecap="round" /><line x1={fx} x2={fx} y1={fy - 52 * f} y2={fy + 52 * f} stroke="#fff" strokeWidth={10} strokeLinecap="round" />
      <Pill x={fx} y={cy + 340} s="follow" bg={C.peach} size={30} o={f} /></g>
    <text x={960} y={130} textAnchor="middle" fill={C.peach} fontFamily={display} fontWeight={300} fontSize={56} opacity={rp(t, 0.3) * (1 - fill)}>Σ c<tspan baselineShift="sub" fontSize={34}>m</tspan> e<tspan baselineShift="super" fontSize={34}>ims</tspan></text>
    <Pill x={1640} y={130} s="Part 2" o={rp(t, bF)} />
  </Svg>;
};

// ---------- 9 · OpenHedge Lab: build your own model as a computation graph ----------
const DAG = [{ s: "data", n: 3 }, { s: "features", n: 5 }, { s: "model", n: 4 }, { s: "backtest", n: 2 }, { s: "unseen year", n: 1 }];
export const LabDAG: React.FC<{ t: number; bC: number; bA: number }> = ({ t, bC, bA }) => {
  const X0 = 260, DX = 350, cy = 470; const pos = DAG.map((L, i) => Array.from({ length: L.n }, (_, k) => [X0 + i * DX, cy + (k - (L.n - 1) / 2) * 120] as const));
  const ap = (i: number) => 0.1 + i * 0.55; const r = rng(3);
  const edges: React.ReactNode[] = []; for (let i = 0; i < DAG.length - 1; i++) pos[i].forEach((a, ka) => pos[i + 1].forEach((b, kb) => { if (r() < 0.25 && pos[i + 1].length > 2) return; const d = rp(t, ap(i) + 0.25, 0.5, EIO); const mx = (a[0] + b[0]) / 2; const ph = ((t * 0.9 + ka * 0.31 + kb * 0.17) % 1);
    const bz = (u: number) => { const q = 1 - u; return [q * q * q * a[0] + 3 * q * q * u * mx + 3 * q * u * u * mx + u * u * u * b[0], q * q * q * a[1] + 3 * q * q * u * a[1] + 3 * q * u * u * b[1] + u * u * u * b[1]] as const; }; const pp = bz(ph);
    edges.push(<g key={`${i}-${ka}-${kb}`}><path d={`M${a[0]},${a[1]} C${mx},${a[1]} ${mx},${b[1]} ${b[0]},${b[1]}`} fill="none" stroke={W2 + "0.35)"} strokeWidth={1.6} pathLength={1} strokeDasharray={`${d} 1`} />
      {d > 0.99 && <circle cx={pp[0]} cy={pp[1]} r={4} fill={C.peach} />}</g>); }));
  return <Svg>
    {edges}
    {pos.map((L, i) => L.map((p, k) => { const e = rp(t, ap(i), 0.4); const last = i === DAG.length - 1; return <g key={`${i}-${k}`} opacity={e}><circle cx={p[0]} cy={p[1]} r={last ? 30 : 20} fill={last ? C.peach : i === 2 ? TEAL : "#fff"} fillOpacity={last ? 1 : 0.9} />
      {i === 2 && <circle cx={p[0]} cy={p[1]} r={20 + 10 * Math.sin(t * 5 + k)} fill="none" stroke={TEAL} opacity={0.6} />}</g>; }))}
    {DAG.map((L, i) => <Lb key={L.s} x={X0 + i * DX} y={cy + ((DAG[i].n - 1) / 2) * 120 + 70} s={L.s} size={28} c="#fff" o={rp(t, ap(i) + 0.1)} />)}
    <g opacity={rp(t, bC)}><Big x={X0 + 2 * DX} y={cy - 250} s="f(x; θ)" size={60} c={TEAL} /><Big x={X0 + 2 * DX - 170} y={cy + 20} s="{" size={340} c={TEAL} o={0.5} w={200} /><Big x={X0 + 2 * DX + 170} y={cy + 20} s="}" size={340} c={TEAL} o={0.5} w={200} /></g>
    <Pill x={960} y={92} s="OpenHedge Lab" size={44} o={rp(t, bA)} />
  </Svg>;
};

// ---------- 10 · OpenHedge.xyz: an agent pursues the top funds inside hard rules ----------
const LEAD = (() => { const r = rng(48); const n = 120; return Array.from({ length: 5 }, (_, f) => { let v = 0; const out: number[] = []; for (let i = 0; i < n; i++) { v += (r() - 0.46) * 0.22 + 0.012; out.push(v + f * 0.05); } return out; }); })();
const LMEAN = LEAD[0].map((_, i) => LEAD.reduce((a, L) => a + L[i], 0) / LEAD.length);
const BAND = 0.2; const AG = (() => { const a: number[] = [LMEAN[0]], c: number[] = [LMEAN[0]]; for (let i = 1; i < LMEAN.length; i++) { const tg = LMEAN[i] + 0.34 * Math.sin(i / 7.5) + 0.12 * Math.sin(i / 2.3); a.push(a[i - 1] + 0.3 * (tg - a[i - 1])); const nx = c[i - 1] + 0.3 * (tg - c[i - 1]); c.push(Math.max(LMEAN[i] - BAND, Math.min(LMEAN[i] + BAND, nx))); } return { a, c }; })();
export const PursuitAgent: React.FC<{ t: number; bH: number; bF: number; bR: number }> = ({ t, bH, bF, bR }) => {
  const X0 = 220, X1 = 1700, yb = 620, U = 300; const mn = Math.min(...LEAD.flat(), ...AG.a), mx = Math.max(...LEAD.flat(), ...AG.a); const n = LMEAN.length;
  const X = (i: number) => X0 + (i / (n - 1)) * (X1 - X0); const Y = (v: number) => 780 - ((v - mn) / (mx - mn)) * 540;
  const ld = rp(t, 0.2, Math.max(0.8, bH + 0.4), EIO); const nl = Math.max(2, Math.round(n * ld)); const ad = rp(t, bF, 1.6, EIO); const na = Math.max(2, Math.round(n * ad)); const rr = rp(t, bR, 0.5, EIO);
  return <Svg>
    {LEAD.map((L, f) => <path key={f} d={pl(L.slice(0, nl).map((v, i) => [X(i), Y(v)] as const))} fill="none" stroke="#fff" strokeWidth={2} opacity={0.3 + 0.25 * rp(t, bH)} />)}
    <path d={smoothPath(LMEAN.slice(0, nl).map((v, i) => [X(i), Y(v)] as const))} fill="none" stroke="#fff" strokeWidth={3} strokeDasharray="8 7" opacity={rp(t, bH)} />
    <Pill x={X(n - 1) - 60} y={Y(Math.max(...LEAD.map((L) => L[n - 1]))) - 50} s="top hedge funds" o={rp(t, bH)} />
    {ad > 0 && <path d={pl(AG.a.slice(0, na).map((v, i) => [X(i), Y(v)] as const))} fill="none" stroke={C.peach} strokeWidth={4.5} opacity={1 - rr} strokeLinejoin="round" />}
    {rr > 0 && <path d={pl(AG.c.slice(0, na).map((v, i) => [X(i), Y(v)] as const))} fill="none" stroke={C.peach} strokeWidth={6} strokeLinejoin="round" opacity={rr} />}
    {ad > 0 && (() => { const v = lerp(AG.a[na - 1], AG.c[na - 1], rr); return <g><circle cx={X(na - 1)} cy={Y(v)} r={22} fill={C.peach} opacity={0.25} /><circle cx={X(na - 1)} cy={Y(v)} r={9} fill="#fff" /><Pill x={X(na - 1) + 70} y={Y(v) + 52} s="agent" bg={C.peach} /></g>; })()}
    <g opacity={rr}>{[1, -1].map((sg) => <g key={sg}><path d={smoothPath(LMEAN.map((v, i) => [X(i), Y(v + sg * BAND)] as const))} fill="none" stroke={NEG} strokeWidth={2.2} /><path d={LMEAN.filter((_, i) => i % 4 === 0).map((v, j) => `M${X(j * 4)},${Y(v + sg * BAND)} l10,${sg > 0 ? -14 : 14}`).join(" ")} stroke={NEG} strokeWidth={2} opacity={0.6} /></g>)}
      <Pill x={X0 + 140} y={Y(LMEAN[0] + BAND) - 50} s="hard rules" bg={NEG} /></g>
    <Big x={X0} y={160} s="ȧ = k (L − a)" size={48} a="start" o={rp(t, bF)} c={C.peach} />
    <Pill x={X1 - 120} y={140} s="plug-and-play" o={rp(t, 0.15)} />
  </Svg>;
};

// ---------- 11 · Final CTA: two circles (build / plug-and-play), link below ----------
export const FinalCTA: React.FC<{ t: number; bC: number }> = ({ t, bC }) => {
  const cy = 450, r = 270, a = 760, b = 1160; const d1 = rp(t, 0.05, 0.9, EIO), d2 = rp(t, 0.35, 0.9, EIO); const h = Math.sqrt(r * r - ((b - a) / 2) ** 2);
  const hex: React.ReactNode[] = []; for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) { const x = a + (i + (j % 2 ? 0.5 : 0)) * 46, y = cy + j * 40; if (Math.hypot(x - a, y - cy) < r - 24) hex.push(<circle key={`${i}${j}`} cx={x} cy={y} r={3} fill={TEAL} opacity={0.35 * rp(t, 0.3 + Math.hypot(i, j) * 0.05)} />); }
  const ch = rp(t, bC, 0.5);
  return <Svg>
    {hex}
    {[1, 2, 3, 4].map((k) => <circle key={k} cx={b} cy={cy} r={r * (0.22 * k)} fill="none" stroke={C.peach} strokeOpacity={0.3} strokeDasharray="3 7" transform={`rotate(${t * 12 * (k % 2 ? 1 : -1)} ${b} ${cy})`} opacity={rp(t, 0.4 + k * 0.1)} />)}
    <path d={`M${(a + b) / 2},${cy - h} A${r},${r} 0 0 1 ${(a + b) / 2},${cy + h} A${r},${r} 0 0 1 ${(a + b) / 2},${cy - h} Z`} fill="#fff" opacity={0.1 * rp(t, 1.0)} />
    <circle cx={a} cy={cy} r={r} fill="none" stroke={TEAL} strokeWidth={4} pathLength={1} strokeDasharray={`${d1} 1`} transform={`rotate(-90 ${a} ${cy})`} />
    <circle cx={b} cy={cy} r={r} fill="none" stroke={C.peach} strokeWidth={4} pathLength={1} strokeDasharray={`${d2} 1`} transform={`rotate(-90 ${b} ${cy})`} />
    <Pill x={a - 90} y={cy} s="OpenHedge Lab" size={34} o={rp(t, 0.3)} /><Pill x={b + 90} y={cy} s="OpenHedge.xyz" size={34} bg={C.peach} o={rp(t, 0.5)} />
    <Lb x={a - 90} y={cy + 70} s="build · code" o={rp(t, 0.6)} /><Lb x={b + 90} y={cy + 70} s="plug-and-play" o={rp(t, 0.8)} />
    <g opacity={ch}>{[0, 1, 2].map((k) => { const y = cy + r + 30 + k * 26 + ((t - bC) * 40) % 26; return <path key={k} d={`M${960 - 26},${y} L960,${y + 18} L${960 + 26},${y}`} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.9 - k * 0.25} />; })}
      <Pill x={960} y={cy + r + 150} s="link in description" /></g>
  </Svg>;
};

// ---------- 12 · Outro: the part-2 sphere, small NFA pill ----------
export const Outro: React.FC<{ t: number; bS: number }> = ({ t, bS }) => <Svg>
  <Sphere cx={960} cy={440} r={lerp(200, 250, rp(t, 0, 2.5, EIO))} g={3} yaw={t * 0.4 + 1} pit={0.3} col={C.peach} w={1.3} />
  <Pill x={960} y={770} s="Part 2" size={34} o={rp(t, bS)} />
  <Pill x={960} y={846} s="Not financial advice" size={20} o={rp(t, 0.2)} />
</Svg>;
