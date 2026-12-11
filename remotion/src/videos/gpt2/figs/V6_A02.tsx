// V6 · 02_idea — new native 1920×1080 figures (next-word probability, grammar, the IBM → Renaissance history, "from zero").
import React from "react";
import { rng } from "../hooks";
import { TICKS, wordOf } from "../data";
import { Svg, L, Hero, P, poly, W30, W15, W55, nrm, rp, lerp, c01, Tag, EIO, smoothPath, POS, NEG, C } from "./A01";
const LILAC = "#C9B8F0", TEAL = "#7FD1D9", GOLD = "#E9C77B";
const LIN = (x: number) => x;
const dash = (d: string, e: number, stroke: string, sw = 3, o = 1) => <path d={d} fill="none" stroke={stroke} strokeWidth={sw} pathLength={1} strokeDasharray={`${Math.max(0, e)} 1`} strokeLinecap="round" strokeLinejoin="round" opacity={o} />;

// ── gpt / read — a token sequence; every earlier token is weighed by attention to predict the next slot
const EMB = (() => { const q = rng(611); return Array.from({ length: 11 }, () => Array.from({ length: 7 }, () => 0.2 + q() * 0.8)); })();
const ATT = (() => { const q = rng(97); const s = Array.from({ length: 11 }, (_, i) => 1.6 * q() + (i / 10) * 1.4 + (i === 3 ? 1.4 : 0)); const m = Math.max(...s); const e = s.map((v) => Math.exp(2 * (v - m))); const z = e.reduce((a, v) => a + v, 0); return e.map((v) => v / z); })();
export const Attend: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const N = 11, x0 = 250, dx = 118, y = 560, tw = 92; const X = (i: number) => x0 + i * dx; const sx = X(N), att = rp(t, b, 0.8, EIO);
  return <Svg>
    <L x={x0 - 20} y={170} s="P( xₜ₊₁ | x₁ … xₜ )" a="start" size={48} c="#fff" o={rp(t, 0.3)} />
    <L x={x0 - 20} y={226} s="α = softmax( q·kᵢ / √d )" a="start" size={32} c={C.peach} o={rp(t, b, 0.5)} />
    {/* attention arcs from the next slot back to every earlier token */}
    {Array.from({ length: N }, (_, i) => { const a = ATT[i]; const e = c01(att * 1.6 - (N - 1 - i) * 0.06); const rx = (sx - X(i)) / 2, ry = Math.min(300, rx * 0.5);
      return <path key={i} d={`M${sx},${y - 52} A${rx} ${ry} 0 0 0 ${X(i)},${y - 52}`} fill="none" stroke={C.peach} strokeWidth={1.5 + a * 34} strokeOpacity={0.25 + a * 2.2} pathLength={1} strokeDasharray={`${e} 1`} strokeLinecap="round" />; })}
    {Array.from({ length: N }, (_, i) => { const e = rp(t, 0.05 + i * 0.07, 0.3); const hot = att > 0 ? ATT[i] : 0;
      return <g key={i} opacity={e} transform={`translate(0 ${(1 - e) * 24})`}>
        <rect x={X(i) - tw / 2} y={y - 46} width={tw} height={92} rx={18} fill={`rgba(242,211,190,${0.06 + hot * 1.5})`} stroke={hot > 0.12 ? C.peach : W55} strokeWidth={2} />
        {EMB[i].map((v, k) => <rect key={k} x={X(i) - 33 + k * 10} y={y + 26 - v * 54} width={6} height={v * 54} rx={2} fill="#fff" opacity={0.75} />)}
        <L x={X(i)} y={y + 92} s={i === N - 1 ? "xₜ" : `x${"₁₂₃₄₅₆₇₈₉"[i] ?? ""}`} size={28} c="#fff" o={i < 9 || i === N - 1 ? 1 : 0} />
        <rect x={X(i) - 16} y={y + 120} width={32} height={Math.max(2, ATT[i] * 330 * att)} rx={4} fill={C.peach} opacity={0.85} />
      </g>; })}
    <L x={X(9)} y={y + 92} s="…" size={28} c="#fff" o={rp(t, 1.0)} />
    <g opacity={rp(t, 0.7, 0.4)}>
      <rect x={sx - tw / 2} y={y - 46} width={tw} height={92} rx={18} fill="none" stroke="#fff" strokeWidth={2.5} strokeDasharray="7 7" />
      <circle cx={sx} cy={y} r={46 + 10 * ((t * 1.3) % 1)} fill="none" stroke="#fff" opacity={0.5 * (1 - ((t * 1.3) % 1))} />
      <L x={sx} y={y + 14} s="?" size={44} c="#fff" /><L x={sx} y={y + 92} s="xₜ₊₁" size={28} c={C.peach} />
    </g>
    <L x={x0 - 64} y={y + 160} s="αᵢ" size={32} c={C.peach} o={att} />
  </Svg>;
};

// ── guess — logits → softmax → a full circle of probabilities (Σp = 1); one next word is sampled
const LOG = (() => { const q = rng(4401); return Array.from({ length: 40 }, (_, i) => 2.4 * Math.exp(-(((i - 13) / 5) ** 2)) + 1.6 * Math.exp(-(((i - 29) / 3) ** 2)) + nrm(q) * 0.55 - 0.9); })();
const PRB = (() => { const e = LOG.map((z) => Math.exp(1.25 * z)); const s = e.reduce((a, v) => a + v, 0); return e.map((v) => v / s); })();
export const Softmax: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const n = LOG.length, X0 = 190, bw = 20, yb = 560; const mo = rp(t, 0.55, 0.8, EIO); const pmax = Math.max(...PRB);
  const cx = 1390, cy = 500, R0 = 170, R1 = 290; const fill = rp(t, b[0] - 0.3, 1.0, EIO);
  let acc = 0; const segs = PRB.map((p) => { const a0 = acc; acc += p; return [a0, acc] as const; });
  const pick = 13; const spin = rp(t, b[1] - 0.5, 1.0, EIO); const mid = (segs[pick][0] + segs[pick][1]) / 2; const needle = -Math.PI / 2 + (mid + 2 * (1 - spin) * 1.37) * Math.PI * 2; const landed = spin >= 0.999;
  const A = (u: number) => -Math.PI / 2 + u * Math.PI * 2 * fill;
  return <Svg>
    <line x1={X0 - 20} x2={X0 + n * bw + 20} y1={yb} y2={yb} stroke={W55} strokeWidth={2} />
    {LOG.map((z, i) => { const hz = z * 70, hp = (PRB[i] / pmax) * 300; const h = lerp(hz, hp, mo); const e = rp(t, 0.02 + i * 0.008, 0.3);
      return <rect key={i} x={X0 + i * bw + 2} y={h >= 0 ? yb - h * e : yb} width={bw - 4} height={Math.abs(h) * e} rx={3} fill={mo > 0.5 ? (i === pick && landed ? "#fff" : C.peach) : z >= 0 ? POS : NEG} opacity={mo > 0.5 ? 0.35 + 0.65 * (PRB[i] / pmax) : 0.8} />; })}
    <L x={X0 - 20} y={210} s={mo < 0.5 ? "zᵢ  logits" : "pᵢ = exp(zᵢ) / Σ exp(z)"} a="start" size={44} c="#fff" o={rp(t, 0.2)} />
    <L x={X0 + n * bw + 30} y={yb + 10} s="vocab" a="start" size={28} />
    {/* the probabilities wrap into one circle */}
    {segs.map(([a0, a1], i) => { if (fill <= 0) return null; const g = 0.004; const pa = A(a0 + g), pb = A(a1 - g); if (pb <= pa) return null; const pop = i === pick && landed ? 26 : 0;
      const [x0, y0] = P(cx, cy, R0, pa), [x1, y1] = P(cx, cy, R1 + pop, pa), [x2, y2] = P(cx, cy, R1 + pop, pb), [x3, y3] = P(cx, cy, R0, pb); const lg = pb - pa > Math.PI ? 1 : 0;
      return <path key={i} d={`M${x0},${y0} L${x1},${y1} A${R1 + pop} ${R1 + pop} 0 ${lg} 1 ${x2},${y2} L${x3},${y3} A${R0} ${R0} 0 ${lg} 0 ${x0},${y0} Z`} fill={i === pick && landed ? "#fff" : C.peach} opacity={0.18 + 0.82 * (PRB[i] / pmax)} />; })}
    <circle cx={cx} cy={cy} r={R1 + 14} fill="none" stroke={W15} strokeDasharray="3 8" opacity={rp(t, 0.4)} />
    <g opacity={rp(t, b[0], 0.5)}><L x={cx} y={cy + 22} s="Σp = 1" size={56} c="#fff" /></g>
    {spin > 0 && <g><line x1={P(cx, cy, R0 - 6, needle)[0]} y1={P(cx, cy, R0 - 6, needle)[1]} x2={P(cx, cy, R1 + 60, needle)[0]} y2={P(cx, cy, R1 + 60, needle)[1]} stroke="#fff" strokeWidth={3.5} strokeLinecap="round" /><circle cx={P(cx, cy, R0 - 6, needle)[0]} cy={P(cx, cy, R0 - 6, needle)[1]} r={8} fill="#fff" /></g>}
    {landed && <Tag x={P(cx, cy, R1 + 110, needle)[0]} y={P(cx, cy, R1 + 110, needle)[1]} s="xₜ₊₁" size={32} />}
    <line x1={X0 + pick * bw + bw / 2} x2={X0 + pick * bw + bw / 2} y1={yb + 16} y2={yb + 50} stroke="#fff" strokeWidth={3} opacity={landed ? 1 : 0} />
  </Svg>;
};

// ── nasdaq / ask — grammar = a transition matrix P(xₜ₊₁ | xₜ): English letter bigrams vs Nasdaq word bigrams
const ENG = "the quick question is whether a machine that learns the grammar of english can learn anything at all about markets. language is a sequence of letters, and every letter is followed by another with some probability. after q comes u almost always, quite unlike the quiet letters that follow a space. statistics of pairs of letters already carry much of the structure: the order of words, the habits of spelling, the rhythm of a sentence. a quant would ask the same question of prices: which move tends to follow which move, and how often, and whether that frequency is stable enough to be useful in the future quarter after quarter.";
const BIG = (() => { const M = Array.from({ length: 26 }, () => new Array(26).fill(0)); const s = ENG.replace(/[^a-z]/g, " "); for (let i = 0; i + 1 < s.length; i++) { const a = s.charCodeAt(i) - 97, b = s.charCodeAt(i + 1) - 97; if (a >= 0 && a < 26 && b >= 0 && b < 26) M[a][b]++; } return M; })();
const NQB = (() => { const M = Array.from({ length: 32 }, () => new Array(32).fill(0)); for (let i = 0; i + 1 < TICKS.length; i++) M[wordOf(TICKS[i]) >> 1][wordOf(TICKS[i + 1]) >> 1]++; return M; })();
const Matrix: React.FC<{ M: number[][]; x: number; y: number; S: number; col: string; wipe: number }> = ({ M, x, y, S, col, wipe }) => { const n = M.length, cs = S / n; const mx = Math.log(1 + Math.max(...M.map((r) => Math.max(...r))));
  return <g>{M.map((row, i) => row.map((v, j) => { const e = c01(wipe * 2.2 - (i + j) / (2 * n) * 1.2); if (e <= 0) return null; const a = Math.log(1 + v) / mx;
    return <rect key={`${i}-${j}`} x={x + j * cs + 1} y={y + i * cs + 1} width={cs - 2} height={cs - 2} rx={Math.min(4, cs * 0.2)} fill={v > 0 ? col : "rgba(255,255,255,0.05)"} opacity={(v > 0 ? 0.15 + 0.85 * a : 1) * e} />; }))}
    <rect x={x} y={y} width={S} height={S} fill="none" stroke={W30} opacity={c01(wipe * 3)} /></g>; };
export const Grammar: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const S = 540, ax = 200, bx = 1180, y0 = 270; const w1 = rp(t, 0.05, 1.4, LIN), w2 = rp(t, b[1], 1.3, LIN); const q = 16, u = 20; const cs = S / 26; const qu = rp(t, b[0], 0.5);
  return <Svg>
    <L x={960} y={180} s="P( xₜ₊₁ | xₜ )" size={52} c="#fff" o={rp(t, 0.2)} />
    <Matrix M={BIG} x={ax} y={y0} S={S} col={LILAC} wipe={w1} />
    <L x={ax - 16} y={y0 + cs * 0.75} s="a" a="end" size={24} o={w1} /><L x={ax - 16} y={y0 + S} s="z" a="end" size={24} o={w1} />
    <L x={ax + cs / 2} y={y0 - 14} s="a" size={24} o={w1} /><L x={ax + S - cs / 2} y={y0 - 14} s="z" size={24} o={w1} />
    <L x={ax - 50} y={y0 + S / 2} s="xₜ" a="end" size={30} c="#fff" o={w1} /><L x={ax + S / 2} y={y0 - 44} s="xₜ₊₁" size={30} c="#fff" o={w1} />
    <g opacity={qu}><rect x={ax} y={y0 + q * cs} width={S} height={cs} fill="none" stroke="#fff" strokeWidth={1.5} strokeOpacity={0.6} />
      <circle cx={ax + (u + 0.5) * cs} cy={y0 + (q + 0.5) * cs} r={cs * 0.9 + 18 * (1 - qu)} fill="none" stroke="#fff" strokeWidth={3} /><Tag x={ax + (u + 0.5) * cs + 30} y={y0 + (q + 0.5) * cs - 46} s="q → u" size={28} /></g>
    <Tag x={ax + S / 2} y={y0 + S + 60} s="English" bg={LILAC} size={32} o={rp(t, 0.6)} />
    <g opacity={rp(t, b[1] - 0.1, 0.5)}><Hero x={960} y={y0 + S / 2 + 50} s="?" size={150} a="middle" c={C.peach} /></g>
    <Matrix M={NQB} x={bx} y={y0} S={S} col={C.peach} wipe={w2} />
    <g opacity={w2}><L x={bx - 16} y={y0 + 20} s="w0" a="end" size={24} /><L x={bx - 16} y={y0 + S} s="w63" a="end" size={24} /><L x={bx + 16} y={y0 - 14} s="w0" size={24} /><L x={bx + S - 20} y={y0 - 14} s="w63" size={24} /></g>
    <Tag x={bx + S / 2} y={y0 + S + 60} s="NQ" bg={C.peach} size={32} o={rp(t, b[2], 0.5)} />
  </Svg>;
};

// ── old — rewind the time axis from today back to the 1980s; each decade is a hop of a decaying bounce
export const Rewind: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const X0 = 200, X1 = 1720, y = 640, Y0 = 1975, Y1 = 2027; const X = (yr: number) => X0 + ((yr - Y0) / (Y1 - Y0)) * (X1 - X0); const ax = rp(t, 0.05, 0.6, EIO);
  const rw = rp(t, 0.5, 2.0, EIO); const cur = lerp(2026.8, 1984.5, rw); const hops = [2026.8, 2020, 2010, 2000, 1990, 1984.5];
  const band = rp(t, 2.3, 0.5); const gpt = rp(t, b, 0.5);
  return <Svg>
    <line x1={X0} x2={X0 + (X1 - X0) * ax} y1={y} y2={y} stroke={W55} strokeWidth={2} />
    {Array.from({ length: Y1 - Y0 }, (_, k) => Y0 + k).map((yr) => { const big = yr % 10 === 0; return <g key={yr} opacity={c01(ax * 1.3 - (yr - Y0) / (Y1 - Y0))}>
      <line x1={X(yr)} x2={X(yr)} y1={y - (big ? 18 : 8)} y2={y + (big ? 18 : 8)} stroke={big ? "#fff" : W55} strokeWidth={big ? 2.5 : 1.2} />{big && <L x={X(yr)} y={y + 58} s={`${yr}`} size={30} c="#fff" />}</g>; })}
    <rect x={X(1980)} y={y - 120} width={X(1990) - X(1980)} height={240} rx={18} fill={TEAL} opacity={0.16 * band} />
    <rect x={X(1980)} y={y - 120} width={X(1990) - X(1980)} height={240} rx={18} fill="none" stroke={TEAL} strokeWidth={2} opacity={band} />
    <Tag x={(X(1980) + X(1990)) / 2} y={y - 160} s="1980s" bg={TEAL} size={34} o={band} />
    {hops.slice(0, -1).map((h0, i) => { const h1 = hops[i + 1]; const span = hops[0] - hops[5]; const u0 = (hops[0] - h0) / span, u1 = (hops[0] - h1) / span; const e = c01((rw - u0) / (u1 - u0)); if (e <= 0) return null;
      const H = 260 * Math.pow(0.78, i); const rx = (X(h0) - X(h1)) / 2; return <g key={i}>{dash(`M${X(h0)},${y} A${rx} ${H} 0 0 0 ${X(h1)},${y}`, e, C.peach, 3, 0.85)}</g>; })}
    <g opacity={gpt}><line x1={X(2022.9)} x2={X(2022.9)} y1={y - 26} y2={y - 330} stroke="#fff" strokeDasharray="4 7" strokeOpacity={0.6} /><circle cx={X(2022.9)} cy={y} r={12} fill="#fff" /><Tag x={X(2022.9)} y={y - 360} s="ChatGPT" size={32} /></g>
    <circle cx={X(cur)} cy={y} r={13} fill={C.peach} /><circle cx={X(cur)} cy={y} r={13 + 22 * ((t * 1.5) % 1)} fill="none" stroke={C.peach} opacity={1 - ((t * 1.5) % 1)} />
    <L x={X1} y={y + 120} s="t ← t − Δt" a="end" size={36} c="#fff" o={rp(t, 0.4)} />
  </Svg>;
};

// ── hmm — statistics of sound: speech frames quantised to a codebook (k-means Voronoi cells), then counted
type Pt = readonly [number, number];
const clip = (poly: Pt[], a: Pt, b: Pt): Pt[] => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, nx = b[0] - a[0], ny = b[1] - a[1]; const f = (p: Pt) => (p[0] - mx) * nx + (p[1] - my) * ny; const out: Pt[] = [];
  for (let i = 0; i < poly.length; i++) { const p = poly[i], q = poly[(i + 1) % poly.length]; const fp = f(p), fq = f(q); if (fp <= 0) out.push(p); if ((fp <= 0) !== (fq <= 0)) { const s = fp / (fp - fq); out.push([p[0] + (q[0] - p[0]) * s, p[1] + (q[1] - p[1]) * s]); } } return out; };
const CB_BOX = { x0: 200, y0: 210, x1: 1080, y1: 830 };
const CB = (() => { const q = rng(1980); const K = 9; const cen: Pt[] = Array.from({ length: K }, (_, k) => { const a = k * 2.39996 + 0.4, r = 70 + 230 * Math.sqrt((k + 0.5) / K); return [640 + Math.cos(a) * r * 1.35, 520 + Math.sin(a) * r * 0.95]; });
  const pts = Array.from({ length: 300 }, () => { const k = Math.floor(q() * K); return [cen[k][0] + nrm(q) * 52, cen[k][1] + nrm(q) * 42] as Pt; }).filter((p) => p[0] > CB_BOX.x0 + 10 && p[0] < CB_BOX.x1 - 10 && p[1] > CB_BOX.y0 + 10 && p[1] < CB_BOX.y1 - 10);
  const lab = pts.map((p) => { let bi = 0, bd = 1e9; cen.forEach((c, k) => { const d = (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2; if (d < bd) { bd = d; bi = k; } }); return bi; });
  const cells = cen.map((c, k) => { let poly: Pt[] = [[CB_BOX.x0, CB_BOX.y0], [CB_BOX.x1, CB_BOX.y0], [CB_BOX.x1, CB_BOX.y1], [CB_BOX.x0, CB_BOX.y1]]; cen.forEach((d, j) => { if (j !== k) poly = clip(poly, c, d); }); return poly; });
  const cnt = cen.map((_, k) => lab.filter((l) => l === k).length); return { cen, pts, lab, cells, cnt }; })();
const CBC = [TEAL, C.peach, LILAC, GOLD, POS, TEAL, C.peach, LILAC, GOLD];
export const Codebook: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const np = Math.floor(CB.pts.length * rp(t, 0.05, 0.8, EIO)); const vor = rp(t, 0.5, 0.8, EIO); const snap = rp(t, 1.0, 0.6, EIO); const hist = rp(t, b - 0.45, 0.8, EIO);
  const hx = 1260, hb = 760, bw = 50; const mc = Math.max(...CB.cnt);
  return <Svg>
    {CB.cells.map((cell, k) => <path key={k} d={poly(cell)} fill={CBC[k]} fillOpacity={0.07 * snap} stroke="#fff" strokeOpacity={0.55} strokeWidth={1.8} pathLength={1} strokeDasharray={`${vor} 1`} />)}
    {CB.pts.slice(0, np).map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={4.5} fill={snap > 0.5 ? CBC[CB.lab[i]] : "#fff"} opacity={0.85} />)}
    {CB.cen.map((c, k) => <g key={k} opacity={snap}><circle cx={c[0]} cy={c[1]} r={14} fill="#0A0A0A" stroke={CBC[k]} strokeWidth={3} /><circle cx={c[0]} cy={c[1]} r={5} fill={CBC[k]} /></g>)}
    <L x={CB_BOX.x0} y={170} s="x ↦ argminₖ ‖x − cₖ‖" a="start" size={40} c="#fff" o={rp(t, 0.3)} />
    <L x={CB_BOX.x1} y={CB_BOX.y1 + 44} s="speech frames" a="end" size={28} o={rp(t, 0.3)} />
    <line x1={hx - 10} x2={hx + 9 * bw + 10} y1={hb} y2={hb} stroke={W55} strokeWidth={2} opacity={hist} />
    {CB.cnt.map((n, k) => <g key={k}><rect x={hx + k * bw + 6} y={hb - (n / mc) * 380 * hist} width={bw - 12} height={(n / mc) * 380 * hist} rx={5} fill={CBC[k]} opacity={0.85} /><L x={hx + k * bw + bw / 2} y={hb + 40} s={`${k + 1}`} size={24} o={hist} /></g>)}
    <L x={hx - 10} y={300} s="p(oₖ) = nₖ / N" a="start" size={40} c="#fff" o={hist} />
  </Svg>;
};

// ── hidden / states — a hidden Markov model unrolled in time: invisible states (behind a veil) emit what you hear
const HPATH = [0, 0, 1, 1, 1, 2, 2, 1, 0];
const HA = [[0.7, 0.25, 0.05], [0.15, 0.65, 0.2], [0.1, 0.3, 0.6]];
const PROF = [[1, 0.85, 0.5, 0.25, 0.15, 0.1, 0.08], [0.3, 0.6, 1, 0.75, 0.4, 0.2, 0.1], [0.1, 0.15, 0.3, 0.55, 0.8, 1, 0.7]];
const HOBS = (() => { const q = rng(2727); return HPATH.map((s) => PROF[s].map((v) => Math.max(0.06, v * (0.75 + q() * 0.5)))); })();
const HCOL = [TEAL, C.peach, LILAC];
export const HiddenMarkov: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const n = HPATH.length, x0 = 400, dx = 160, rows = [255, 345, 435]; const X = (k: number) => x0 + k * dx; const oy = 800, owid = 112;
  const walk = rp(t, 0.25, 3.0, LIN) * (n - 1); const hd = Math.floor(walk); const fr = walk - hd; const veil = 1 - 0.55 * rp(t, b[0], 0.8, EIO);
  const emitAt = (k: number) => Math.max(b[0] + k * 0.07, 0.25 + (k / (n - 1)) * 3.0 + 0.05); const wav = rp(t, b[1], 0.9, EIO);
  return <Svg>
    <defs><pattern id="b2-veil" width={16} height={16} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1={0} y1={0} x2={0} y2={16} stroke="rgba(255,255,255,0.10)" strokeWidth={6} /></pattern></defs>
    <L x={960} y={150} s="P(O, S) = Π a(sₜ₋₁, sₜ) · b(oₜ | sₜ)" size={40} c="#fff" o={rp(t, 0.2)} />
    {/* faint trellis: every possible transition, thickness ∝ aᵢⱼ */}
    {Array.from({ length: n - 1 }, (_, k) => [0, 1, 2].map((i) => [0, 1, 2].map((j) => <path key={`${k}${i}${j}`} d={`M${X(k)},${rows[i]} C${X(k) + dx / 2},${rows[i]} ${X(k) + dx / 2},${rows[j]} ${X(k + 1)},${rows[j]}`} fill="none" stroke="#fff" strokeOpacity={0.06 + HA[i][j] * 0.12} strokeWidth={0.8 + HA[i][j] * 3} opacity={rp(t, 0.05 + k * 0.03, 0.4)} />)))}
    {/* the actual hidden path */}
    {HPATH.slice(0, -1).map((s, k) => { const e = k < hd ? 1 : k === hd ? fr : 0; if (e <= 0) return null; const s2 = HPATH[k + 1];
      return <g key={k}>{dash(`M${X(k)},${rows[s]} C${X(k) + dx / 2},${rows[s]} ${X(k) + dx / 2},${rows[s2]} ${X(k + 1)},${rows[s2]}`, e, HCOL[s2], 4.5)}</g>; })}
    {Array.from({ length: n }, (_, k) => [0, 1, 2].map((i) => { const on = HPATH[k] === i && k <= walk + 0.02; return <circle key={`${k}${i}`} cx={X(k)} cy={rows[i]} r={on ? 17 : 10} fill={on ? HCOL[i] : "rgba(4,9,13,0.6)"} stroke={HCOL[i]} strokeOpacity={on ? 1 : 0.45} strokeWidth={2} opacity={rp(t, 0.05 + k * 0.03, 0.4)} />; }))}
    {walk < n - 1 && <circle cx={lerp(X(hd), X(hd + 1), fr)} cy={lerp(rows[HPATH[hd]], rows[HPATH[Math.min(n - 1, hd + 1)]], EIO(fr))} r={9} fill="#fff" />}
    {/* the veil over the hidden layer */}
    <rect x={X(0) - 70} y={rows[0] - 50} width={X(n - 1) - X(0) + 140} height={rows[2] - rows[0] + 100} rx={24} fill="url(#b2-veil)" opacity={veil} />
    <rect x={X(0) - 70} y={rows[0] - 50} width={X(n - 1) - X(0) + 140} height={rows[2] - rows[0] + 100} rx={24} fill="none" stroke={W30} strokeDasharray="6 8" />
    {rows.map((ry, i) => <L key={i} x={X(0) - 92} y={ry + 10} s={`s${"₁₂₃"[i]}`} a="end" size={30} c={HCOL[i]} o={rp(t, 0.2)} />)}
    <Tag x={X(0) - 160} y={rows[0] - 86} s="hidden" size={28} o={rp(t, 0.3)} />
    {/* emissions: each visited state emits a spectrum (what you hear) */}
    {HPATH.map((s, k) => { const e = rp(t, emitAt(k), 0.45, EIO); if (e <= 0) return null; return <g key={k}>
      {dash(`M${X(k)},${rows[s] + 20} L${X(k)},${oy - 150}`, e, HCOL[s], 2, 0.7)}
      {HOBS[k].map((v, j) => <rect key={j} x={X(k) - owid / 2 + j * 16} y={oy - 8 - v * 130 * e} width={12} height={v * 130 * e} rx={3} fill="#fff" opacity={0.9} />)}
    </g>; })}
    <line x1={X(0) - 70} x2={X(n - 1) + 70} y1={oy - 8} y2={oy - 8} stroke={W55} opacity={rp(t, 0.3)} />
    <L x={X(0) - 92} y={oy - 50} s="oₜ" a="end" size={34} c="#fff" o={rp(t, 0.3)} />
    <Tag x={X(0) - 160} y={oy - 190} s="observed" size={28} o={rp(t, b[0])} />
    {/* the sound itself, assembled from the emissions */}
    <path d={poly(Array.from({ length: 400 }, (_, i) => { const u = i / 399; const k = Math.min(n - 1, Math.floor(u * n)); const amp = HOBS[k].reduce((a, v) => a + v, 0) / 7; return [X(0) - 70 + u * (X(n - 1) - X(0) + 140), 858 - Math.sin(u * 260 + HPATH[k] * 2) * Math.sin(u * 37) * amp * 26] as const; }))}
      fill="none" stroke={C.peach} strokeWidth={2} pathLength={1} strokeDasharray={`${wav} 1`} />
  </Svg>;
};

// ── ren / brown / mercer — 1993: two researchers move from IBM's speech group to Renaissance
const NODES = (c: readonly [number, number], n: number, r: number) => Array.from({ length: n }, (_, i) => { const a = i * 2.39996, rr = r * Math.sqrt((i + 0.5) / n); return [c[0] + Math.cos(a) * rr * 1.15, c[1] + Math.sin(a) * rr * 0.9] as const; });
const CA = [470, 650] as const, CBn = [1450, 650] as const; const NA = NODES(CA, 38, 175), NB = NODES(CBn, 30, 160);
const EA = (() => { const q = rng(19); return NA.map((_, i) => [i, Math.floor(q() * NA.length)] as const); })(); const EB = (() => { const q = rng(23); return NB.map((_, i) => [i, Math.floor(q() * NB.length)] as const); })();
export const MIG_DEST = [[1290, 215], [1610, 215]] as const;
export const Migrate: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const who = [NA[5], NA[9]]; const hl = rp(t, b[0], 0.4); const fly = rp(t, b[0] + 0.25, 1.1, EIO);
  return <Svg>
    <g opacity={rp(t, 0, 0.5)}>{EA.map(([i, j], k) => <line key={k} x1={NA[i][0]} y1={NA[i][1]} x2={NA[j][0]} y2={NA[j][1]} stroke={TEAL} strokeOpacity={0.22} />)}
      {NA.map((p, i) => i === 5 || i === 9 ? null : <circle key={i} cx={p[0]} cy={p[1]} r={7} fill={TEAL} opacity={0.75} />)}<Tag x={CA[0]} y={CA[1] + 200} s="speech" bg={TEAL} size={30} /></g>
    <g opacity={rp(t, 0.2, 0.5)}>{EB.map(([i, j], k) => <line key={k} x1={NB[i][0]} y1={NB[i][1]} x2={NB[j][0]} y2={NB[j][1]} stroke={GOLD} strokeOpacity={0.22} />)}
      {NB.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={7} fill={GOLD} opacity={0.75} />)}</g>
    {who.map((p, k) => { const [tx, ty] = MIG_DEST[k]; const mx = (p[0] + tx) / 2 - 60, my = 90 + k * 50; const e = c01(fly * 1.15 - k * 0.15); const u = 1 - e;
      const x = u * u * p[0] + 2 * u * e * mx + e * e * tx, y = u * u * p[1] + 2 * u * e * my + e * e * ty; const land = rp(t, b[1 + k], 0.4);
      return <g key={k}>{dash(`M${p[0]},${p[1]} Q${mx},${my} ${tx},${ty}`, e, "#fff", 2, 0.35)}
        <circle cx={p[0]} cy={p[1]} r={10 + 26 * hl * (1 - fly)} fill="none" stroke="#fff" strokeWidth={2} opacity={hl * (1 - e)} />
        <circle cx={x} cy={y} r={14} fill="#fff" opacity={1 - land} /></g>; })}
    <Hero x={960} y={560} s="1993" size={130} a="middle" c={C.peach} o={rp(t, 0.35, 0.5)} />
    <path d={`M${CA[0] + 230},${CA[1]} L${CBn[0] - 230},${CBn[1]}`} stroke="#fff" strokeOpacity={0.4} strokeWidth={2} strokeDasharray="4 9" opacity={rp(t, 0.5)} />
    <path d={`M${CBn[0] - 248},${CBn[1] - 9} L${CBn[0] - 230},${CBn[1]} L${CBn[0] - 248},${CBn[1] + 9}`} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={2} opacity={rp(t, 0.5)} />
  </Svg>;
};

// ── medal / years — Medallion ~66 %/yr before fees, 1988–2018: compounding on a log axis is a straight line; the years ruler sweeps
const lg = Math.log10; const sup = (d: number) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d];
export const MedallionV6: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const x0 = 300, x1 = 1320, yB = 800, yT = 200, n = 30, dec = 7; const X = (k: number) => x0 + (k / n) * (x1 - x0); const Y = (v: number) => yB - (lg(v) / dec) * (yB - yT);
  const grow = rp(t, 0.3, 4.2, LIN) * n; const cnt = rp(t, b[0] - 0.8, 1.0, EIO); const yrs = rp(t, b[2], 1.6, EIO); const yr = Math.round(1988 + 30 * yrs);
  return <Svg>
    <g opacity={rp(t, 0.1, 0.5)}>{Array.from({ length: dec + 1 }, (_, d) => <g key={d}><line x1={x0} x2={x1} y1={Y(Math.pow(10, d))} y2={Y(Math.pow(10, d))} stroke={`rgba(255,255,255,${d ? 0.08 : 0.4})`} /><L x={x0 - 18} y={Y(Math.pow(10, d)) + 9} s={`10${sup(d)}`} a="end" size={26} /></g>)}<L x={x0 - 18} y={yT - 50} s="×" a="end" size={30} /></g>
    {Array.from({ length: n }, (_, k) => { const e = c01(grow - k); if (e <= 0) return null; const v = Math.pow(1.66, k + 1); const w = (x1 - x0) / n - 6; const lit = yrs > 0 && k < 30 * yrs;
      return <rect key={k} x={X(k) + 3} y={Y(v) + (yB - Y(v)) * (1 - e)} width={w} height={(yB - Y(v)) * e} rx={3} fill={lit ? GOLD : C.peach} opacity={0.25 + 0.6 * e} />; })}
    {dash(`M${X(0)},${Y(1)} L${X(n)},${Y(Math.pow(1.66, n))}`, rp(t, 3.4, 1.0, EIO), GOLD, 3)}
    <Hero x={1410} y={400} s={`${Math.round(66 * cnt)}%`} size={170} c={GOLD} />
    <L x={1418} y={460} s="a year · reportedly" a="start" size={30} o={rp(t, 0.6)} />
    <Tag x={1500} y={530} s="before fees" size={28} o={rp(t, b[1] - 0.2)} />
    <L x={1418} y={660} s="(1.66)ⁿ" a="start" size={46} c="#fff" o={rp(t, b[0] + 0.4)} />
    <Tag x={1490} y={735} s="Medallion" bg={GOLD} size={30} o={rp(t, 0.15)} />
    <g opacity={rp(t, b[2] - 0.1, 0.4)}>
      <line x1={x0} x2={X(30 * yrs)} y1={yB + 26} y2={yB + 26} stroke={GOLD} strokeWidth={4} />
      {Array.from({ length: 31 }, (_, k) => k <= 30 * yrs + 1e-6 && <line key={k} x1={X(k)} x2={X(k)} y1={yB + 18} y2={yB + (k % 10 === 2 ? 42 : 34)} stroke="#fff" strokeOpacity={0.7} />)}
      <L x={X(0)} y={yB + 80} s="1988" size={34} c="#fff" /><L x={X(n)} y={yB + 80} s="2018" size={34} c="#fff" o={c01(yrs * 3 - 2)} />
      {yrs < 0.999 && <L x={X(30 * yrs)} y={yB - (yB - Y(Math.pow(1.66, Math.max(1, 30 * yrs)))) - 26} s={`${yr}`} size={30} c={GOLD} />}
    </g>
  </Svg>;
};

// ── mine / zero / see — built from zero: an isometric stack of layers assembles on an empty plate; then we probe what it learned
const WG = (() => { const q = rng(6060); return Array.from({ length: 7 }, () => Array.from({ length: 36 }, () => nrm(q))); })();
export const FromZero: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 640, s = 52; const c30 = Math.cos(Math.PI / 6), s30 = 0.5; const iso = (x: number, y: number, z: number) => [cx + (x - y) * c30 * s, cy + (x + y) * s30 * s - z * s] as const;
  const G = 6, H = 0.42, gap = 0.36; const N = 6; const o0 = rp(t, 0.0, 0.4);
  const slabs: React.ReactNode[] = [];
  for (let l = 0; l < N; l++) { const at = 0.25 + l * 0.22; const e = rp(t, at, 0.45, EIO); if (e <= 0) continue; const z = l * (H + gap) + (1 - e) * 3.2; const h = -G / 2;
    const top = [iso(h, h, z + H), iso(-h, h, z + H), iso(-h, -h, z + H), iso(h, -h, z + H)]; const L1 = [iso(-h, -h, z + H), iso(h, -h, z + H), iso(h, -h, z), iso(-h, -h, z)]; const R1 = [iso(-h, h, z + H), iso(-h, -h, z + H), iso(-h, -h, z), iso(-h, h, z)];
    const lit = l === N - 1 ? rp(t, b[1], 0.6) : 0;
    slabs.push(<g key={l} opacity={e}>
      <path d={poly(L1) + " Z"} fill="rgba(242,211,190,0.16)" stroke={C.peach} strokeOpacity={0.5} strokeWidth={1.5} />
      <path d={poly(R1) + " Z"} fill="rgba(242,211,190,0.08)" stroke={C.peach} strokeOpacity={0.5} strokeWidth={1.5} />
      <path d={poly(top) + " Z"} fill="rgba(4,9,13,0.7)" stroke={C.peach} strokeWidth={2} />
      {WG[l].map((w, k) => { const i = k % G, j = Math.floor(k / G); const a = h + i + 0.12, bb = h + j + 0.12, d = 0.76; const pp = [iso(a, bb, z + H), iso(a + d, bb, z + H), iso(a + d, bb + d, z + H), iso(a, bb + d, z + H)];
        return <path key={k} d={poly(pp) + " Z"} fill={w >= 0 ? POS : NEG} opacity={(0.15 + 0.5 * Math.min(1, Math.abs(w) / 2)) * (1 + lit)} />; })}
    </g>); }
  const plate = [iso(-3.6, -3.6, -0.3), iso(3.6, -3.6, -0.3), iso(3.6, 3.6, -0.3), iso(-3.6, 3.6, -0.3)];
  const zt = (N - 1) * (H + gap) + H; const [px, py] = iso(0, 0, zt + 4.2); const see = rp(t, b[1], 0.5); const zero = rp(t, b[0], 0.5);
  return <Svg>
    <path d={poly(plate) + " Z"} fill="none" stroke={W30} strokeDasharray="6 8" opacity={o0} />
    {Array.from({ length: 9 }, (_, i) => { const u = -3.6 + i * 0.9; return <g key={i} opacity={0.4 * o0}><path d={poly([iso(u, -3.6, -0.3), iso(u, 3.6, -0.3)])} stroke={W15} /><path d={poly([iso(-3.6, u, -0.3), iso(3.6, u, -0.3)])} stroke={W15} /></g>; })}
    {slabs}
    <circle cx={iso(0, 0, -0.3)[0]} cy={iso(0, 0, -0.3)[1]} r={10} fill="#fff" opacity={1 - rp(t, 0.3, 0.3)} />
    <g opacity={zero}><Hero x={360} y={520} s="0" size={180} a="middle" c={C.peach} /><L x={360} y={580} s="θ₀ · from scratch" size={30} c="#fff" /></g>
    <g opacity={see}>
      {Array.from({ length: 12 }, (_, k) => { const i = (k * 5) % G, j = Math.floor((k * 7) % 36 / G); const [qx, qy] = iso(-G / 2 + i + 0.5, -G / 2 + j + 0.5, zt); return <line key={k} x1={px} y1={py + 40} x2={qx} y2={qy} stroke="#fff" strokeOpacity={0.35} strokeWidth={1.5} />; })}
      <circle cx={px} cy={py} r={44} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={3} /><circle cx={px} cy={py} r={44 + 30 * ((t * 1.2) % 1)} fill="none" stroke="#fff" opacity={1 - ((t * 1.2) % 1)} />
      <L x={px} y={py + 16} s="?" size={48} c="#fff" />
    </g>
    <L x={1560} y={520} s="f(x; θ)" size={48} c="#fff" o={rp(t, 0.6)} /><L x={1560} y={570} s="GPT · mine" size={30} c={C.peach} o={rp(t, 0.8)} />
  </Svg>;
};

// ── chart — a price chart is also a sequence: each one-minute candle drops into a word token; the next slot is unknown
const CUM = (() => { const o = [0]; TICKS.slice(0, 14).forEach((k) => o.push(o[o.length - 1] + k)); return o; })();
export const ChartSeq: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const N = 14, x0 = 300, dx = 86, tw = 70, ty = 720; const X = (i: number) => x0 + i * dx; const lo = Math.min(...CUM), hi = Math.max(...CUM); const Y = (v: number) => 470 - ((v - lo) / (hi - lo)) * 300;
  return <Svg>
    <L x={x0 - 30} y={150} s="P( wₜ₊₁ | w₁ … wₜ )" a="start" size={44} c="#fff" o={rp(t, b - 0.2)} />
    {Array.from({ length: N }, (_, i) => { const e = rp(t, 0.05 + i * 0.05, 0.3); const o = CUM[i], c = CUM[i + 1]; const up = c >= o; const col = up ? POS : NEG; const drop = rp(t, 0.85 + i * 0.07, 0.5, EIO); const w = wordOf(TICKS[i]);
      const yTop = Math.min(Y(o), Y(c)), yBot = Math.max(Y(o), Y(c)); const by = lerp(yTop, ty - 30, drop);
      return <g key={i} opacity={e}>
        <line x1={X(i)} x2={X(i)} y1={yTop - 16} y2={yBot + 16} stroke={col} strokeWidth={2.5} opacity={1 - 0.6 * drop} />
        <rect x={X(i) - 16} y={yTop} width={32} height={Math.max(4, yBot - yTop)} rx={4} fill={col} opacity={1 - 0.6 * drop} />
        {drop > 0 && <g opacity={drop}>{dash(`M${X(i)},${yBot + 18} L${X(i)},${by - 8}`, drop, "#fff", 1.5, 0.3)}
          <rect x={X(i) - tw / 2} y={by} width={tw} height={60} rx={14} fill="rgba(4,9,13,0.55)" stroke={col} strokeWidth={2.5} />
          <L x={X(i)} y={by + 40} s={`w${w}`} size={26} c="#fff" /></g>}
      </g>; })}
    <g opacity={rp(t, b, 0.4)}><rect x={X(N) - tw / 2} y={ty - 30} width={tw} height={60} rx={14} fill="none" stroke="#fff" strokeWidth={2.5} strokeDasharray="6 6" />
      <circle cx={X(N)} cy={ty} r={40 + 14 * ((t * 1.3) % 1)} fill="none" stroke="#fff" opacity={0.5 * (1 - ((t * 1.3) % 1))} /><L x={X(N)} y={ty + 12} s="?" size={38} c="#fff" /></g>
    <L x={X(0) - 40} y={ty + 10} s="w" a="end" size={32} c={C.peach} o={rp(t, 0.9)} />
    <L x={X(N) + 70} y={480} s="1 candle = 1 min" a="start" size={28} o={rp(t, 0.3)} />
  </Svg>;
};
