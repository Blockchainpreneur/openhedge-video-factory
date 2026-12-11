// A04 · 04_genius — native 1920×1080 figures.
import React from "react";
import { rng } from "../hooks";
import { Svg, L, Hero, P, poly, W30, W15, W55, gauss, nrm, rp, lerp, c01, fmt, Tag, EIO, smoothPath, POS, NEG, C } from "./A01";
const LILAC = "#C9B8F0", TEAL = "#7FD1D9", GOLD = "#E9C77B";
const wedge = (cx: number, cy: number, r0: number, r1: number, a0: number, a1: number) => { const [x0, y0] = P(cx, cy, r1, a0), [x1, y1] = P(cx, cy, r1, a1), [x2, y2] = P(cx, cy, r0, a1), [x3, y3] = P(cx, cy, r0, a0); const lg = a1 - a0 > Math.PI ? 1 : 0;
  return `M${x0},${y0} A${r1} ${r1} 0 ${lg} 1 ${x1},${y1} L${x2},${y2} A${r0} ${r0} 0 ${lg} 0 ${x3},${y3} Z`; };

// 1 · v1 — the first version's error curve plunges far below the best simple rule
const V1 = (() => { const q = rng(11); return Array.from({ length: 90 }, (_, i) => { const u = i / 89; return 3.71 + (5.32 - 3.71) * Math.exp(-u * 4.2) + nrm(q) * 0.035 * (1 - u); }); })();
export const Genius: React.FC<{ t: number }> = ({ t }) => {
  const X0 = 300, X1 = 1500, Y = (v: number) => 780 - (v - 3.3) * 260; const draw = rp(t, 0.1, 2.0, EIO); const n = Math.max(2, Math.floor(V1.length * draw));
  const pts = V1.slice(0, n).map((v, i) => [X0 + (i / 89) * (X1 - X0), Y(i === 89 ? 3.71 : v)] as const); const head = pts[pts.length - 1];
  return <Svg>
    <line x1={X0} x2={X1 + 40} y1={780} y2={780} stroke={W55} strokeWidth={2} /><line x1={X0} x2={X0} y1={780} y2={Y(5.6)} stroke={W55} strokeWidth={2} />
    <L x={X1} y={826} s="training steps" a="end" size={28} /><L x={X0 - 16} y={Y(5.6) - 14} s="bits / min" a="end" size={28} />
    <line x1={X0} x2={X1 + 40} y1={Y(5.21)} y2={Y(5.21)} stroke="#fff" strokeWidth={2.5} strokeDasharray="10 8" opacity={rp(t, 0.2)} />
    <L x={X0 - 16} y={Y(5.21) + 10} s="5.21" a="end" size={32} c="#fff" o={rp(t, 0.2)} />
    <path d={poly(pts)} fill="none" stroke={GOLD} strokeWidth={4} strokeLinejoin="round" />
    <path d={poly([[X0, Y(5.21)], ...pts.filter((p) => p[1] > Y(5.21)), [head[0], Y(5.21)]])} fill={GOLD} opacity={0.12} />
    <circle cx={head[0]} cy={head[1]} r={11} fill="#fff" />
    <g opacity={rp(t, 2.0)}><L x={X0 - 16} y={Y(3.71) + 10} s="3.71" a="end" size={32} c={GOLD} /><line x1={X0} x2={head[0]} y1={Y(3.71)} y2={Y(3.71)} stroke={GOLD} strokeDasharray="4 8" /></g>
    <Tag x={X1 - 120} y={Y(5.21) - 44} s="best simple rule" size={28} o={rp(t, 0.4)} />
    <Tag x={X1 - 120} y={Y(3.71) - 50} s="first AI · euro" bg={GOLD} size={28} o={rp(t, 1.6)} />
  </Svg>;
};

// 2 · euro / base — perplexity 2^H: equally likely outcomes shrink from 2^5.21 ≈ 37 to 2^3.71 ≈ 13
export const Perplexity: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const disc = (cx: number, cy: number, k: number, col: string, e: number) => { const R = 250, r0 = 70; const full = Math.floor(k); const out: React.ReactNode[] = []; const tot = Math.PI * 2 * e;
    for (let i = 0; i < Math.ceil(k); i++) { const a0 = -Math.PI / 2 + (i / k) * tot, a1 = -Math.PI / 2 + (Math.min(k, i + 1) / k) * tot; if (a1 - a0 < 0.004) continue; out.push(<path key={i} d={wedge(cx, cy, r0, R, a0 + 0.012, a1 - 0.012)} fill={col} opacity={i < full ? (i % 2 ? 0.55 : 0.75) : 0.3} />); }
    return out; };
  const e1 = rp(t, 0.1, 1.0, EIO); const m = rp(t, b[0], 1.4, EIO); const k2 = lerp(37.0, 13.09, m); const red = rp(t, b[1], 0.5);
  return <Svg>
    {disc(560, 470, 37.0, "rgba(255,255,255,0.9)", e1)}
    {disc(1360, 470, k2, GOLD, e1)}
    <L x={560} y={484} s="37" size={52} c="#fff" w={300} /><L x={1360} y={484} s={`${Math.round(k2)}`} size={52} c={GOLD} w={300} />
    <L x={560} y={790} s="2^5.21 ≈ 37" size={36} c="#fff" o={e1} /><L x={1360} y={790} s={m > 0.98 ? "2^3.71 ≈ 13" : "2^H"} size={36} c={GOLD} o={e1} />
    <Tag x={560} y={850} s="best simple rule" size={28} o={rp(t, b[1] - 0.3)} /><Tag x={1360} y={850} s="first AI" bg={GOLD} size={28} o={rp(t, b[1] - 0.3)} />
    <g opacity={red}><Hero x={960} y={160} s="−29%" size={120} a="middle" c={GOLD} /><L x={960} y={210} s="error · bits / min" size={28} /></g>
    <L x={960} y={480} s="→" size={60} c="#fff" o={rp(t, b[0])} />
  </Svg>;
};

// 3 · career — on a full circle of improvement, 1% is a sliver; 29% is a slab
export const Career: React.FC<{ t: number }> = ({ t }) => {
  const cx = 820, cy = 480; const a1 = rp(t, 0.1, 0.6, EIO) * 0.01, a2 = rp(t, 1.0, 1.1, EIO) * 0.29; const A = (f: number) => -Math.PI / 2 + f * Math.PI * 2;
  return <Svg>
    {Array.from({ length: 100 }, (_, i) => { const [x0, y0] = P(cx, cy, 360, A(i / 100)), [x1, y1] = P(cx, cy, i % 10 ? 372 : 386, A(i / 100)); return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={W55} strokeWidth={i % 10 ? 1 : 2.5} />; })}
    {[0, 10, 20, 30, 50, 75].map((p) => { const [x, y] = P(cx, cy, 420, A(p / 100)); return <L key={p} x={x} y={y + 9} s={`${p}%`} size={24} />; })}
    <circle cx={cx} cy={cy} r={330} fill="none" stroke={W15} strokeWidth={60} />
    {a2 > 0.001 && <path d={wedge(cx, cy, 300, 360, A(0), A(a2))} fill={GOLD} opacity={0.85} />}
    {a1 > 0.0005 && <path d={wedge(cx, cy, 200, 290, A(0), A(a1))} fill="#fff" />}
    <g opacity={rp(t, 0.4)}><line x1={P(cx, cy, 245, A(0.005))[0]} y1={P(cx, cy, 245, A(0.005))[1]} x2={cx - 80} y2={cy - 120} stroke="#fff" strokeOpacity={0.6} /><L x={cx - 90} y={cy - 110} s="1%" a="end" size={56} c="#fff" w={300} /><L x={cx - 90} y={cy - 70} s="a career" a="end" size={28} /></g>
    <g opacity={rp(t, 1.8)}><Hero x={1330} y={470} s="29%" size={170} c={GOLD} /><L x={1338} y={530} s="first AI · euro" a="start" size={30} /><L x={1338} y={590} s="× 29" a="start" size={40} c="#fff" /></g>
  </Svg>;
};

// 4 · symptom — plausible improvements sit near 1%; 29% is far out in the tail
export const Symptom: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const X0 = 240, X1 = 1680, yb = 740; const X = (p: number) => X0 + ((p + 3) / 35) * (X1 - X0); const bell = rp(t, 0.1, 1.0, EIO); const sy = rp(t, b, 0.5);
  const pts = Array.from({ length: 81 }, (_, i) => { const p = -3 + i * 0.12; return [X(p), yb - gauss((p - 1) / 1.1) * 420 * bell] as const; });
  const pulse = (t * 1.2) % 1;
  return <Svg>
    <line x1={X0} x2={X1} y1={yb} y2={yb} stroke={W55} strokeWidth={2} />
    {[0, 5, 10, 15, 20, 25, 30].map((p) => <g key={p}><line x1={X(p)} x2={X(p)} y1={yb} y2={yb + 12} stroke={W55} /><L x={X(p)} y={yb + 50} s={`${p}%`} size={26} /></g>)}
    <path d={poly([[X(-3), yb], ...pts, [X(6.6), yb]]) + " Z"} fill="rgba(255,255,255,0.1)" stroke="#fff" strokeWidth={3} />
    <Tag x={X(1)} y={yb - 470} s="normal research" size={28} o={bell} />
    <g opacity={rp(t, 0.8)}><line x1={X(29)} x2={X(29)} y1={yb} y2={yb - 260} stroke={sy > 0.5 ? NEG : GOLD} strokeWidth={4} /><circle cx={X(29)} cy={yb - 260} r={18} fill={sy > 0.5 ? NEG : GOLD} />
      <circle cx={X(29)} cy={yb - 260} r={18 + 50 * pulse} fill="none" stroke={sy > 0.5 ? NEG : GOLD} opacity={1 - pulse} strokeWidth={2} />
      <L x={X(29)} y={yb - 300} s="29%" size={56} c={sy > 0.5 ? NEG : GOLD} w={300} /></g>
    <path d={`M${X(7)},${yb - 120} L${X(27)},${yb - 120}`} stroke="#fff" strokeOpacity={0.4 * rp(t, 1.3)} strokeDasharray="6 8" />
    <L x={X(17)} y={yb - 140} s="z ≫ 3" size={40} c="#fff" o={rp(t, 1.3)} />
    <Tag x={X(29)} y={yb - 380} s="symptom" bg={NEG} size={32} o={sy} />
  </Svg>;
};

// 5 · bug — bisection: halve the suspect interval until the bug is cornered (log₂ n steps)
export const Bisect: React.FC<{ t: number }> = ({ t }) => {
  const X0 = 260, X1 = 1660, y0 = 250; const root = 0.613; const f = (u: number) => Math.tanh((u - root) * 6) * 0.8 + 0.12 * Math.sin(u * 17);
  const its: [number, number][] = [[0, 1]]; for (let i = 0; i < 7; i++) { const [a, b] = its[its.length - 1]; const m = (a + b) / 2; its.push(f(m) > 0 ? [a, m] : [m, b]); }
  const k = Math.min(its.length, Math.floor(rp(t, 0.2, 1.7) * its.length) + 1); const X = (u: number) => X0 + u * (X1 - X0);
  return <Svg>
    <line x1={X0} x2={X1} y1={y0} y2={y0} stroke={W30} />
    <path d={smoothPath(Array.from({ length: 101 }, (_, i) => [X(i / 100), y0 - f(i / 100) * 110] as const))} fill="none" stroke="#fff" strokeWidth={3} opacity={rp(t, 0.05)} />
    {its.slice(0, k).map(([a, b], i) => { const y = 440 + i * 58; const e = rp(t, 0.2 + i * 0.22, 0.25); return <g key={i} opacity={e}>
      <rect x={X(a)} y={y - 14} width={X(b) - X(a)} height={28} rx={14} fill={i === k - 1 ? NEG : "rgba(255,255,255,0.18)"} />
      <circle cx={X((a + b) / 2)} cy={y} r={6} fill="#fff" /><line x1={X((a + b) / 2)} x2={X((a + b) / 2)} y1={y - 22} y2={y + 22} stroke="#fff" strokeOpacity={0.6} />
      <L x={X0 - 20} y={y + 9} s={`${i}`} a="end" size={24} /></g>; })}
    <line x1={X(root)} x2={X(root)} y1={y0 - 120} y2={440 + 7 * 58 + 30} stroke={NEG} strokeDasharray="5 8" opacity={rp(t, 1.8)} />
    <Tag x={X(root)} y={y0 - 150} s="bug" bg={NEG} size={32} o={rp(t, 1.8)} />
    <L x={X1} y={y0 - 140} s="width = 2⁻ᵏ" a="end" size={36} c="#fff" o={rp(t, 0.5)} />
  </Svg>;
};

// 6 · pct / pct2 — two quantisers of price: uniform tick lattice vs geometric percent lattice
export const TwoLattices: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const X0 = 220, X1 = 1700, p0 = 80, p1 = 140; const X = (p: number) => X0 + ((p - p0) / (p1 - p0)) * (X1 - X0); const ya = 330, yb = 640; const e1 = rp(t, 0.1, 1.2, EIO); const e2 = rp(t, b, 1.2, EIO);
  const tl: number[] = []; for (let p = p0; p <= p1 + 1e-6; p += 2) tl.push(p); const gl: number[] = []; for (let p = p0; p <= p1; p *= 1.025) gl.push(p);
  return <Svg>
    {tl.map((p, i) => <line key={i} x1={X(p)} x2={X(p)} y1={ya - 70} y2={ya + 70} stroke={TEAL} strokeWidth={3} opacity={c01(e1 * tl.length - i)} />)}
    {gl.map((p, i) => <line key={i} x1={X(p)} x2={X(p)} y1={yb - 70} y2={yb + 70} stroke={GOLD} strokeWidth={3} opacity={c01(e2 * gl.length - i)} />)}
    {[80, 100, 120, 140].map((p) => <g key={p}><line x1={X(p)} x2={X(p)} y1={ya - 90} y2={yb + 90} stroke="#fff" strokeOpacity={0.18} strokeDasharray="3 8" /><L x={X(p)} y={yb + 130} s={`${p}`} size={30} c="#fff" /></g>)}
    <L x={X1 + 70} y={yb + 138} s="price" a="start" size={26} />
    <L x={X0} y={ya - 100} s="ticks · p = k · tick" a="start" size={34} c={TEAL} o={e1} />
    <L x={X0} y={yb - 100} s="percent · p = p₀ (1 + δ)ᵏ" a="start" size={34} c={GOLD} o={e2} />
    <g opacity={e2}><Tag x={X1 - 160} y={ya - 108} s="the fix" bg={TEAL} size={28} /><Tag x={X1 - 160} y={yb - 108} s="first version" bg={GOLD} size={28} /></g>
  </Svg>;
};

// 7 · hundred / h120 — the size of one tick in percent is a hyperbola: 1/p
export const Hyperbola: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const X0 = 300, X1 = 1500, Yb = 800; const X = (p: number) => X0 + ((p - 50) / 120) * (X1 - X0); const Y = (pc: number) => Yb - (pc / 0.02) * 560;
  const draw = rp(t, 0.05, 1.0, EIO); const pts = Array.from({ length: 101 }, (_, i) => 50 + i * 1.2 * draw).map((p) => [X(p), Y(1 / p)] as const);
  const pt = (p: number, s: string, t0: number, col: string) => { const e = rp(t, t0, 0.6, EIO); return <g opacity={e}>
    <line x1={X(p)} x2={X(p)} y1={Yb} y2={Y(1 / p)} stroke={col} strokeDasharray="5 7" strokeWidth={2} /><line x1={X0} x2={X(p)} y1={Y(1 / p)} y2={Y(1 / p)} stroke={col} strokeDasharray="5 7" strokeWidth={2} />
    <circle cx={X(p)} cy={Y(1 / p)} r={13} fill={col} /><circle cx={X(p)} cy={Y(1 / p)} r={13 + 40 * (1 - e)} fill="none" stroke={col} opacity={1 - e} />
    <L x={X0 - 16} y={Y(1 / p) + 10} s={s} a="end" size={32} c={col} /><L x={X(p)} y={Yb + 46} s={`${p}`} size={32} c={col} /></g>; };
  return <Svg>
    <line x1={X0} x2={X1 + 30} y1={Yb} y2={Yb} stroke={W55} strokeWidth={2} /><line x1={X0} x2={X0} y1={Yb} y2={Y(0.0205)} stroke={W55} strokeWidth={2} />
    <L x={X1 + 30} y={Yb + 46} s="price" a="end" size={26} /><L x={X0 - 16} y={Y(0.0205) - 10} s="1 tick in %" a="end" size={26} />
    <path d={smoothPath(pts)} fill="none" stroke="#fff" strokeWidth={4} />
    {pt(100, "0.0100%", 0.4, TEAL)}
    {pt(120, "0.0083%", b, GOLD)}
    <L x={1560} y={320} s="% = tick / p" a="start" size={44} c="#fff" o={rp(t, 0.6)} />
    <g opacity={rp(t, b + 0.6)}><L x={1560} y={400} s="same tick" a="start" size={30} /><L x={1560} y={440} s="different %" a="start" size={30} c={GOLD} /></g>
  </Svg>;
};

// 8 · drift / land — Moiré: the fixed tick grid against the percent grid stretched by the drifting price (100 → 120)
export const Moire: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const X0 = 200, X1 = 1720, y0 = 220, y1 = 720, g = 22; const s = 1 + 0.2 * rp(t, 0.2, 4.4, EIO); const price = 100 * s;
  const A: React.ReactNode[] = [], B: React.ReactNode[] = [];
  for (let x = X0; x <= X1; x += g) B.push(<line key={x} x1={x} x2={x} y1={y0} y2={y1} stroke="#fff" strokeOpacity={0.5} strokeWidth={8} />);
  for (let k = 0; X0 + k * g * s <= X1; k++) { const x = X0 + k * g * s; A.push(<line key={k} x1={x} x2={x} y1={y0} y2={y1} stroke={GOLD} strokeOpacity={0.7} strokeWidth={8} />); }
  const land = rp(t, b, 0.5); const mx = 960; const kk = Math.floor((mx - X0) / (g * s)); const bx0 = X0 + kk * g * s;
  return <Svg>
    <clipPath id="a1-moire"><rect x={X0} y={y0} width={X1 - X0} height={y1 - y0} rx={20} /></clipPath>
    <g clipPath="url(#a1-moire)">{B}{A}</g>
    <g opacity={land}><rect x={bx0} y={y0 - 20} width={g * s} height={y1 - y0 + 40} fill={NEG} opacity={0.35} /><line x1={mx} x2={mx + g} y1={y1 + 36} y2={y1 + 36} stroke="#fff" strokeWidth={10} strokeLinecap="round" />
      <Tag x={mx} y={y1 + 90} s="same move · new word" bg={NEG} size={30} /></g>
    <Hero x={X0} y={170} s={`p = ${price.toFixed(0)}`} size={90} />
    <L x={X1} y={170} s={`period ratio = ${s.toFixed(2)}`} a="end" size={34} c={GOLD} />
    <g opacity={rp(t, 0.4)}><L x={X0} y={y1 + 70} s="ticks" a="start" size={28} c="#fff" /><L x={X1} y={y1 + 70} s="percent bins" a="end" size={28} c={GOLD} /></g>
  </Svg>;
};

// 9 · calendar — the word for a 1-tick move steps with the price level: the vocabulary encodes the year
const LVL = (() => { const q = rng(2020); let v = 0; return Array.from({ length: 140 }, (_, i) => (v += nrm(q) * 0.05 + 0.012) + 0 * i); })();
export const Calendar: React.FC<{ t: number }> = ({ t }) => {
  const X0 = 280, X1 = 1600; const n = LVL.length - 1; const X = (i: number) => X0 + (i / n) * (X1 - X0); const lo = Math.min(...LVL), hi = Math.max(...LVL); const price = (i: number) => 100 + ((LVL[i] - lo) / (hi - lo)) * 60;
  const draw = rp(t, 0.05, 1.4, EIO); const m = Math.max(1, Math.floor(n * draw)); const word = (i: number) => Math.round(1200 / price(i)); const wy = (w: number) => 830 - (w - 7) * 60;
  const yrs = [2020, 2021, 2022, 2023, 2024, 2025, 2026]; const cols = [TEAL, LILAC, GOLD, POS, NEG, C.peach, "#fff"];
  const stair: React.ReactNode[] = []; for (let i = 0; i < m; i++) { const yi = Math.floor((i / n) * 6.83); stair.push(<line key={i} x1={X(i)} x2={X(i + 1)} y1={wy(word(i))} y2={wy(word(i))} stroke={cols[Math.min(6, yi)]} strokeWidth={10} strokeLinecap="round" />); }
  return <Svg>
    <path d={poly(Array.from({ length: m + 1 }, (_, i) => [X(i), 470 - (price(i) - 100) * 4.6] as const))} fill="none" stroke="#fff" strokeWidth={3} />
    <L x={X0 - 18} y={470 + 8} s="100" a="end" size={28} /><L x={X0 - 18} y={470 - 60 * 4.6 + 8} s="160" a="end" size={28} /><L x={X0 - 18} y={160} s="price" a="end" size={26} />
    <L x={X0 - 18} y={wy(10)} s="word(1 tick)" a="end" size={26} c={GOLD} />
    {stair}
    {yrs.map((y, i) => <L key={y} x={X0 + ((i + 0.5) / 6.83) * (X1 - X0)} y={900} s={`${y}`} size={26} c={cols[i]} o={c01(draw * 6.83 - i)} />)}
    <g opacity={rp(t, 1.6)}><L x={X1 + 30} y={480} s="word ⇒ year" a="start" size={38} c="#fff" /><L x={X1 + 30} y={526} s="I(word ; date) > 0" a="start" size={30} c={GOLD} /></g>
  </Svg>;
};

// 10 · leak / date / book — causal DAG: the signal path is empty; the date path through the vocabulary does the work
export const LeakDAG: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const N: Record<string, [number, number, string]> = { mkt: [420, 360, "market"], date: [420, 720, "date"], word: [960, 720, "% words"], pred: [1500, 540, "prediction"], book: [960, 220, "bookkeeping"] };
  const node = (k: string, col: string, e: number, hot: number) => { const [x, y, s] = N[k]; return <g key={k} opacity={e}><circle cx={x} cy={y} r={90 + 8 * hot} fill="rgba(4,9,13,0.55)" stroke={col} strokeWidth={3 + 2 * hot} /><L x={x} y={y + 9} s={s} size={26} c={col} /></g>; };
  const edge = (a: string, c: string, col: string, w: number, e: number, dash?: string) => { const [x0, y0] = N[a], [x1, y1] = N[c]; const d = Math.hypot(x1 - x0, y1 - y0); const ux = (x1 - x0) / d, uy = (y1 - y0) / d; const sx = x0 + ux * 96, sy = y0 + uy * 96, ex = x1 - ux * 104, ey = y1 - uy * 104;
    const hx = lerp(sx, ex, e), hy = lerp(sy, ey, e); return <g key={a + c}><line x1={sx} y1={sy} x2={hx} y2={hy} stroke={col} strokeWidth={w} strokeDasharray={dash} />{e > 0.95 && <path d={`M${ex - ux * 18 - uy * 12},${ey - uy * 18 + ux * 12} L${ex},${ey} L${ex - ux * 18 + uy * 12},${ey - uy * 18 - ux * 12}`} fill="none" stroke={col} strokeWidth={w} />}</g>; };
  const d1 = rp(t, b[0], 0.8, EIO), d2 = rp(t, b[1], 0.8, EIO); const x = rp(t, 0.8, 0.5);
  const [mx, my] = N.mkt, [px, py] = N.pred; const cx = (mx + px) / 2, cy = (my + py) / 2;
  return <Svg>
    {edge("mkt", "pred", "rgba(255,255,255,0.5)", 3, rp(t, 0.2, 0.6), "8 8")}
    <g opacity={x}><path d={`M${cx - 26},${cy - 26} L${cx + 26},${cy + 26} M${cx + 26},${cy - 26} L${cx - 26},${cy + 26}`} stroke={NEG} strokeWidth={6} strokeLinecap="round" /></g>
    {edge("date", "word", GOLD, 6, d1)}{edge("word", "pred", GOLD, 6 + 3 * d2, d1)}
    {edge("date", "book", NEG, 5, d2)}{edge("book", "pred", NEG, 5, d2)}
    {node("mkt", "#fff", rp(t, 0.05), 0)}{node("pred", "#fff", rp(t, 0.1), 0)}
    {node("date", GOLD, rp(t, b[0] - 0.2), d1)}{node("word", GOLD, rp(t, b[0] - 0.2), d1)}{node("book", NEG, rp(t, b[1] - 0.2), d2)}
    <L x={1500} y={720} s="Y ⫫ market | date" size={36} c="#fff" o={rp(t, b[1] + 0.6)} />
  </Svg>;
};

// 11 · ticksfix / gone — the edge vs the best simple rule: 28.8% with percent words, −0.3% with tick words
export const Gone: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const X0 = 520, X1 = 1600; const X = (p: number) => X0 + ((p + 5) / 35) * (X1 - X0); const g1 = rp(t, 0.1, 0.6, EIO); const col = rp(t, b, 1.1, EIO); const v = lerp(28.8, -0.3, col);
  return <Svg>
    <line x1={X(0)} x2={X(0)} y1={320} y2={760} stroke="#fff" strokeWidth={2.5} />
    {[-5, 0, 10, 20, 30].map((p) => <L key={p} x={X(p)} y={800} s={`${p}%`} size={26} />)}
    <rect x={X(0)} y={380} width={(X(28.8) - X(0)) * g1} height={110} rx={12} fill={GOLD} opacity={0.35 + 0.5 * (1 - col)} stroke={GOLD} strokeDasharray={col > 0.5 ? "8 8" : undefined} />
    <L x={X0 - 30} y={446} s="% words" a="end" size={32} c={GOLD} /><L x={X(28.8) + 16} y={446} s="28.8%" a="start" size={36} c={GOLD} o={g1} />
    <rect x={Math.min(X(0), X(v))} y={580} width={Math.max(4, Math.abs(X(v) - X(0)))} height={110} rx={12} fill={v < 0 ? NEG : TEAL} opacity={rp(t, 0.4)} />
    <L x={X0 - 30} y={646} s="tick words" a="end" size={32} c={TEAL} o={rp(t, 0.4)} />
    <Hero x={960} y={230} s={`${v >= 0 ? "+" : "−"}${Math.abs(v).toFixed(1)}%`} size={130} a="middle" c={col > 0.98 ? NEG : "#fff"} />
    <L x={960} y={280} s="vs best rule · euro 2025" size={28} />
  </Svg>;
};

// 12 · lopez / pbo — CSCV: the performance matrix split in 16 blocks, C(16,8) = 12,870 train/test recombinations
const PM = (() => { const q = rng(1618); return Array.from({ length: 16 * 24 }, () => nrm(q)); })();
const COMBOS = (() => { const q = rng(870); return Array.from({ length: 24 }, () => { const s = Array.from({ length: 16 }, (_, i) => i); for (let i = 15; i > 0; i--) { const j = Math.floor(q() * (i + 1)); [s[i], s[j]] = [s[j], s[i]]; } return new Set(s.slice(0, 8)); }); })();
export const CSCV: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const X0 = 260, Y0 = 200, cw = 30, rh = 36; const e = rp(t, 0.1, 1.0, EIO); const run = t > b ? Math.floor((t - b) / 0.38) : -1; const S = run >= 0 ? COMBOS[run % COMBOS.length] : null; const cnt = run >= 0 ? Math.min(12870, Math.round(12870 * c01((t - b) / 2.4) ** 2)) : 0;
  return <Svg>
    {Array.from({ length: 16 }, (_, r) => Array.from({ length: 24 }, (_, c) => { const v = PM[r * 24 + c]; const o = c01(e * 40 - (r + c) * 0.9); const tag = S ? (S.has(r) ? TEAL : LILAC) : null;
      return <rect key={`${r}-${c}`} x={X0 + c * cw} y={Y0 + r * rh} width={cw - 3} height={rh - 3} rx={3} fill={tag ?? (v > 0 ? POS : NEG)} opacity={o * (tag ? 0.25 + 0.6 * Math.min(1, Math.abs(v) / 2) : 0.2 + 0.6 * Math.min(1, Math.abs(v) / 2))} />; }))}
    {Array.from({ length: 16 }, (_, r) => <L key={r} x={X0 - 16} y={Y0 + r * rh + 26} s={`${r + 1}`} a="end" size={20} o={0.7 * e} />)}
    <L x={X0} y={Y0 - 22} s="trials →" a="start" size={26} /><L x={X0 - 40} y={Y0 + 16 * rh + 40} s="time blocks" a="start" size={26} />
    <Tag x={1350} y={230} s="López de Prado · AQR" bg={C.peach} size={30} o={rp(t, 0.3)} />
    <g opacity={rp(t, b)}><L x={1150} y={420} s="C(16, 8)" a="start" size={44} c="#fff" /><Hero x={1150} y={560} s={fmt(cnt)} size={130} />
      <g><rect x={1156} y={620} width={28} height={28} rx={6} fill={TEAL} /><L x={1196} y={644} s="in-sample" a="start" size={28} c={TEAL} /><rect x={1400} y={620} width={28} height={28} rx={6} fill={LILAC} /><L x={1440} y={644} s="out-of-sample" a="start" size={28} c={LILAC} /></g>
      <L x={1150} y={740} s="PBO = P( λ < 0 )" a="start" size={40} c={C.peach} /></g>
  </Svg>;
};

// 13 · trials — the logit λ = ln(ω / (1 − ω)) of the in-sample winner's out-of-sample rank; mass left of 0 = PBO
const LAM = (() => { const q = rng(5150); return Array.from({ length: 400 }, () => nrm(q) * 1.1 - 0.5); })();
export const Logit: React.FC<{ t: number }> = ({ t }) => {
  const X0 = 300, X1 = 1620, yb = 760; const X = (l: number) => X0 + ((l + 4) / 8) * (X1 - X0); const n = Math.floor(LAM.length * rp(t, 0.05, 2.0, EIO)); const nb = 32; const bins = new Array(nb).fill(0);
  LAM.slice(0, n).forEach((l) => { const k = Math.floor(((l + 4) / 8) * nb); if (k >= 0 && k < nb) bins[k]++; }); const bw = (X1 - X0) / nb; const sh = rp(t, 1.4, 0.6);
  return <Svg>
    <rect x={X0} y={200} width={X(0) - X0} height={yb - 200} fill={NEG} opacity={0.08 * sh} />
    {bins.map((c, i) => <rect key={i} x={X0 + i * bw + 2} y={yb - c * 9} width={bw - 4} height={c * 9} rx={4} fill={X0 + (i + 0.5) * bw < X(0) ? NEG : POS} opacity={0.8} />)}
    <line x1={X0} x2={X1} y1={yb} y2={yb} stroke={W55} strokeWidth={2} /><line x1={X(0)} x2={X(0)} y1={yb + 10} y2={200} stroke="#fff" strokeWidth={2.5} strokeDasharray="7 7" />
    {[-4, -2, 0, 2, 4].map((l) => <L key={l} x={X(l)} y={yb + 48} s={`${l}`} size={28} />)}
    <L x={X1} y={yb + 48} s="λ" a="end" size={34} c="#fff" />
    <L x={X0} y={170} s="λ = ln( ω / (1 − ω) )" a="start" size={40} c="#fff" o={rp(t, 0.2)} />
    <Tag x={(X0 + X(0)) / 2} y={260} s="PBO" bg={NEG} size={34} o={sh} />
    <L x={X(2.2)} y={260} s="survives out-of-sample" size={28} c={POS} o={sh} />
  </Svg>;
};

// 14 · many / lucky — extreme values: the best of N pure-noise trials drifts out like σ√(2 ln N)
const NOISE = (() => { const q = rng(4040); return Array.from({ length: 1000 }, () => nrm(q)); })();
export const MaxOfN: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const X0 = 300, X1 = 1620, yb = 640; const X = (z: number) => X0 + ((z + 4) / 8) * (X1 - X0); const lgN = rp(t, 0.1, Math.max(1, b + 0.6), EIO) * 3; const N = Math.max(1, Math.round(10 ** lgN));
  let mi = 0; for (let i = 0; i < N; i++) if (NOISE[i] > NOISE[mi]) mi = i; const mx = NOISE[mi]; const em = Math.sqrt(2 * Math.log(Math.max(2, N))); const luck = rp(t, b, 0.5);
  const beta = 1 / Math.max(0.6, em); const gum = Array.from({ length: 81 }, (_, i) => { const z = -1 + i * 0.06; const u = (z - em) / beta; return [z, Math.exp(-u - Math.exp(-u))] as const; }).filter(([, d]) => d > 0.01).map(([z, d]) => [X(z), yb - d * 300] as const);
  return <Svg>
    <path d={smoothPath(Array.from({ length: 81 }, (_, i) => { const z = -4 + i * 0.1; return [X(z), yb - gauss(z) * 220] as const; }))} fill="rgba(255,255,255,0.06)" stroke="#fff" strokeOpacity={0.5} strokeWidth={2} />
    {NOISE.slice(0, N).map((z, i) => { const q = ((i * 7919) % 997) / 997; return <circle key={i} cx={X(z)} cy={yb + 30 + q * 120} r={i === mi ? 12 : 3.5} fill={i === mi ? (luck > 0.5 ? GOLD : "#fff") : "rgba(255,255,255,0.45)"} />; })}
    <line x1={X0} x2={X1} y1={yb} y2={yb} stroke={W55} strokeWidth={2} />
    {[-3, 0, 3].map((z) => <L key={z} x={X(z)} y={yb - 16} s={`${z}σ`} size={24} />)}
    {gum.length > 1 && <path d={smoothPath(gum)} fill="none" stroke={GOLD} strokeWidth={3.5} opacity={rp(t, 0.8)} />}
    <line x1={X(em)} x2={X(em)} y1={yb + 170} y2={yb - 400} stroke={GOLD} strokeDasharray="6 7" strokeWidth={2} />
    <L x={X(em)} y={yb - 416} s="√(2 ln N)" size={32} c={GOLD} />
    <line x1={X(mx)} x2={X(mx)} y1={yb + 30} y2={yb + 170} stroke={luck > 0.5 ? GOLD : "#fff"} strokeWidth={2} opacity={0.6} />
    <Hero x={X0} y={200} s={`N = ${fmt(N)}`} size={90} /><L x={X0 + 4} y={250} s="trials · pure noise" a="start" size={28} />
    <L x={X1} y={140} s="E[max] ≈ σ√(2 ln N)" a="end" size={38} c="#fff" />
    <Tag x={X(mx)} y={yb + 200} s="looks brilliant" bg={GOLD} size={28} o={luck} />
  </Svg>;
};

// 15 · first / check — deflated Sharpe: compare with the expected max SR₀, then audit the data
export const Deflate: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const X0 = 300, X1 = 1300, yb = 620, h = 380; const X = (z: number) => X0 + ((z + 3) / 6) * (X1 - X0); const Phi = (z: number) => 0.5 * (1 + Math.tanh(0.7978845608 * (z + 0.044715 * z ** 3)));
  const draw = rp(t, 0.1, 1.0, EIO); const sr0 = 0.9, obs = 2.4; const scan = rp(t, b + 0.2, 1.6, EIO);
  const cols = 44, rows = 4, cw = 30, gx = 300, gy = 760; const bad = [31, 2]; const found = scan > (bad[0] + 0.5) / cols;
  return <Svg>
    <line x1={X0} x2={X1} y1={yb} y2={yb} stroke={W55} strokeWidth={2} /><line x1={X0} x2={X1} y1={yb - h} y2={yb - h} stroke={W15} strokeDasharray="4 8" />
    <L x={X0 - 14} y={yb - h + 8} s="1" a="end" size={26} /><L x={X0 - 14} y={yb + 8} s="0" a="end" size={26} />
    <path d={smoothPath(Array.from({ length: 61 }, (_, i) => -3 + i * 0.1).filter((z) => z <= -3 + 6 * draw).map((z) => [X(z), yb - Phi(z) * h] as const))} fill="none" stroke="#fff" strokeWidth={4} />
    <g opacity={rp(t, 0.6)}><line x1={X(sr0)} x2={X(sr0)} y1={yb} y2={yb - h - 20} stroke={GOLD} strokeDasharray="6 7" strokeWidth={2.5} /><L x={X(sr0)} y={yb - h - 34} s="SR₀ = E[max]" size={30} c={GOLD} /></g>
    <g opacity={rp(t, 1.1)}><circle cx={X(obs)} cy={yb - Phi(obs) * h} r={14} fill={NEG} /><Tag x={X(obs)} y={yb - Phi(obs) * h - 56} s="too good" bg={NEG} size={28} /></g>
    <g opacity={rp(t, 0.3)}><L x={1380} y={330} s="DSR = Φ( (SR − SR₀) √(T − 1)" a="start" size={34} c="#fff" /><L x={1420} y={380} s="/ √(1 − γ₃SR + (γ₄−1)/4·SR²) )" a="start" size={30} c="#fff" /></g>
    <g opacity={rp(t, b)}>
      {Array.from({ length: rows * cols }, (_, i) => { const r = Math.floor(i / cols), c = i % cols; const isBad = c === bad[0] && r === bad[1]; const seen = (c + 0.5) / cols < scan;
        return <rect key={i} x={gx + c * cw} y={gy + r * 30} width={cw - 4} height={26} rx={4} fill={isBad && found ? NEG : seen ? "rgba(166,235,197,0.55)" : "rgba(255,255,255,0.14)"} />; })}
      <line x1={gx + scan * cols * cw} x2={gx + scan * cols * cw} y1={gy - 16} y2={gy + rows * 30 + 10} stroke="#fff" strokeWidth={3} />
      <L x={gx - 16} y={gy + 70} s="data" a="end" size={28} c="#fff" />
      {found && <Tag x={gx + bad[0] * cw + 14} y={gy - 40} s="% words" bg={NEG} size={28} />}
    </g>
  </Svg>;
};
