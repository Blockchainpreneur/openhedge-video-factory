// claude1 · 04_search — native 1920×1080 figures (thin luminous line art). Also exports small shared helpers used by figs/05 and figs/06.
// Every printed number = SRC / narration. Curves (scores, equity, BTC window) are ILLUSTRATIVE shapes pinned to SRC values at their labelled points.
// Vocab (3 family orbits + 2 dials + tool call) · Rounds (100-node spiral = one conversation) · Climb (running best → 1.25 hit)
// Equity (log axis $1 → ≈$63, +6,183.6%, then the −62.5% underwater curve) · Pick (momentum orbit) · Rule (32-day rolling-return gauge, 6.5%)
// Why (one-line rationale, 0.06 → 0.065) · Conf (confidence pegged, margin call never visited) · Gorgeous (the glowing line you learn not to trust).
import React from "react";
import { Easing } from "remotion";
import { C, display, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, rng, EIO, GOLD } from "../../gpt2/hooks";
import { LogoAt } from "../../gpt2/media";
import { SV, Tx, Pill, glowPath } from "../story";
import { SRC, BTC_PATH } from "../data";

export type F = React.FC<{ t: number; b: number[] }>;
export const BK = Easing.bezier(0.34, 1.56, 0.64, 1);
export const W = (a: number) => `rgba(255,255,255,${a})`;
export const poly = (pts: readonly (readonly [number, number])[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
/** Hero number (light weight, tabular). */
export const Big: React.FC<{ x: number; y: number; s: string; size?: number; c?: string; a?: "start" | "middle" | "end"; o?: number }> = ({ x, y, s, size = 120, c = "#fff", a = "middle", o = 1 }) =>
  <text x={x} y={y} fill={c} fontFamily={display} fontWeight={300} fontSize={size} letterSpacing="-0.04em" textAnchor={a} opacity={o} style={{ fontVariantNumeric: "tabular-nums" }}>{s}</text>;
/** Expanding ring burst from local time `at`. */
export const Burst: React.FC<{ t: number; at: number; x: number; y: number; r0?: number; r1?: number; c?: string; d?: number }> = ({ t, at, x, y, r0 = 40, r1 = 200, c = POS, d = 0.7 }) => {
  const u = c01((t - at) / d); if (u <= 0 || u >= 1) return null;
  return <circle cx={x} cy={y} r={lerp(r0, r1, u)} fill="none" stroke={c} strokeWidth={4 * (1 - u) + 1} opacity={1 - u} />;
};
/** Draw-on path (pathLength 1). */
export const dr = (d: string, e: number, stroke: string, sw = 2.5, extra: React.SVGProps<SVGPathElement> = {}) => e <= 0 ? null :
  <path d={d} fill="none" stroke={stroke} strokeWidth={sw} pathLength={1} strokeDasharray={`${Math.max(0.0001, e)} 1`} strokeLinecap="round" strokeLinejoin="round" {...extra} />;
/** Radial tick ring. */
export const TickRing: React.FC<{ cx: number; cy: number; r: number; n: number; len?: number; major?: number; o?: number; rot?: number; c?: string; upto?: number }> = ({ cx, cy, r, n, len = 10, major = 0, o = 0.35, rot = 0, c = "#fff", upto = 1 }) =>
  <g>{Array.from({ length: Math.round(n * c01(upto)) }, (_, k) => { const a = -Math.PI / 2 + rot + (k / n) * Math.PI * 2; const mj = major > 0 && k % major === 0; const l = mj ? len * 1.8 : len;
    return <line key={k} x1={cx + r * Math.cos(a)} y1={cy + r * Math.sin(a)} x2={cx + (r + l) * Math.cos(a)} y2={cy + (r + l) * Math.sin(a)} stroke={c} strokeOpacity={mj ? Math.min(1, o * 2) : o} strokeWidth={mj ? 1.8 : 1} />; })}</g>;
export const arcD = (cx: number, cy: number, r: number, a0: number, a1: number) => { const p = (a: number) => `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`; const large = Math.abs(a1 - a0) > Math.PI ? 1 : 0; return `M${p(a0)} A${r} ${r} 0 ${large} ${a1 >= a0 ? 1 : 0} ${p(a1)}`; };
/** Count toward a display string: shows `fmt(v)` while counting, then exactly `txt` from t1 on. */
export const countTo = (t: number, t0: number, t1: number, v: number, txt: string, fmt: (x: number) => string) => t >= t1 ? txt : fmt(v * EIO(c01((t - t0) / Math.max(0.01, t1 - t0))));
const GA = Math.PI * (3 - Math.sqrt(5));

// ─────────────────────────── the three family orbits (an atom) ───────────────────────────
export const FAM = ["momentum", "mean reversion", "breakout"];
const ORB = [{ th: -Math.PI / 2, lx: 960, ly: 82 }, { th: Math.PI / 6, lx: 1250, ly: 660 }, { th: (5 * Math.PI) / 6, lx: 670, ly: 660 }];
const famGlyph = (i: number, x: number, y: number, col: string, o: number) => {
  const d = i === 0 ? `M${x - 18},${y + 14} L${x + 16},${y - 14} M${x + 2},${y - 15} L${x + 16},${y - 14} L${x + 14},${y}` :
    i === 1 ? `M${x - 22},${y} C${x - 14},${y - 22} ${x - 6},${y - 22} ${x},${y} S${x + 14},${y + 22} ${x + 22},${y}` :
      `M${x - 22},${y + 10} L${x - 4},${y + 10} L${x - 4},${y + 4} L${x + 2},${y - 14} L${x + 22},${y - 14}`;
  return <path d={d} fill="none" stroke={col} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" opacity={o} />;
};
/** on[i] = appear progress of orbit i; hi = index to highlight (others dim by `dim`). */
const Atom: React.FC<{ t: number; cx: number; cy: number; a: number; bb: number; on: number[]; hi?: number; dim?: number; grow?: number }> = ({ t, cx, cy, a, bb, on, hi, dim = 0, grow = 0 }) => <g>
  {ORB.map((o, i) => { const e = on[i]; if (e <= 0) return null; const isH = hi === i; const op = hi === undefined ? 1 : isH ? 1 : 1 - dim; const A = a; const B = bb * (1 + (isH ? 0.6 * grow : 0)); const col = isH ? C.peach : "#fff";
    const ell = `M${cx + A},${cy} A${A} ${B} 0 1 1 ${cx - A},${cy} A${A} ${B} 0 1 1 ${cx + A},${cy}`; const rot = (o.th * 180) / Math.PI;
    const ph = t * (0.9 + 0.25 * i) + i * 2.1; const ex = cx + A * Math.cos(ph), ey = cy + B * Math.sin(ph);
    const end = [cx + A * Math.cos(o.th), cy + A * Math.sin(o.th)];
    return <g key={i} opacity={op}>
      <g transform={`rotate(${rot} ${cx} ${cy})`}>{dr(ell, e, col, isH ? 2.6 : 1.6, { strokeOpacity: isH ? 1 : 0.7 })}
        {isH && glowPath(ell, C.peach, 2, 0.6 * grow)}
        {e >= 1 && <><circle cx={ex} cy={ey} r={7} fill={col} /><circle cx={ex} cy={ey} r={16} fill={col} opacity={0.15} /></>}</g>
      <circle cx={end[0]} cy={end[1]} r={34 * e} fill="rgba(4,9,13,0.75)" stroke={col} strokeWidth={1.6} />
      {famGlyph(i, end[0], end[1], isH ? C.peach : POS, e)}
      <Pill x={o.lx} y={o.ly} s={FAM[i]} size={26} o={rp(e, 0.6, 0.4)} bg={isH ? C.peach : "rgba(255,255,255,0.92)"} />
    </g>; })}
</g>;
const brace = (x: number, y0: number, y1: number, dir: number) => { const m = (y0 + y1) / 2, k = 34 * dir;
  return `M${x + k},${y0} Q${x},${y0} ${x},${y0 + 40} L${x},${m - 30} Q${x},${m} ${x - k},${m} Q${x},${m} ${x},${m + 30} L${x},${y1 - 40} Q${x},${y1} ${x + k},${y1}`; };
const Dial: React.FC<{ t: number; x: number; y: number; e: number; lab: string; seed: number }> = ({ t, x, y, e, lab, seed }) => { if (e <= 0) return null; const a = -Math.PI / 2 + 1.6 * Math.sin(t * (1.3 + seed * 0.4) + seed) * e;
  return <g opacity={e}>
    <circle cx={x} cy={y} r={92} fill="rgba(4,9,13,0.5)" stroke={W(0.5)} strokeWidth={1.6} />
    <TickRing cx={x} cy={y} r={98} n={60} len={8} major={5} o={0.35} upto={e} />
    <circle cx={x} cy={y} r={64} fill="none" stroke={C.peach} strokeOpacity={0.35} strokeDasharray="2 6" />
    <line x1={x} y1={y} x2={x + 76 * Math.cos(a)} y2={y + 76 * Math.sin(a)} stroke={C.peach} strokeWidth={3} strokeLinecap="round" />
    <circle cx={x} cy={y} r={7} fill={C.peach} />
    <Tx x={x} y={y + 150} s={lab} size={40} c={C.peach} w={300} />
  </g>; };

// ───────── vocab · fam · nums · tool: everything Claude may say. b = [fam, mom, mean, brk, nums, tool, sentence, no-code, ever]
export const Vocab: F = ({ t, b }) => {
  const cx = 960, cy = 440; const lg = rp(t, 0.1, 0.6); const on = [rp(t, b[1] - 0.15, 0.7, EIO), rp(t, b[2] - 0.15, 0.7, EIO), rp(t, b[3] - 0.15, 0.7, EIO)];
  const pre = rp(t, b[0], 0.6) * (1 - on[0]); const nm = rp(t, b[4], 0.6, EIO); const tc = rp(t, b[5], 0.7, EIO); const sn = rp(t, b[6], 0.5); const nc = rp(t, b[7], 0.4); const ev = rp(t, b[8], 0.35, BK);
  const shake = ev > 0 && t - b[8] < 0.5 ? 6 * Math.sin((t - b[8]) * 60) * (1 - (t - b[8]) / 0.5) : 0;
  return <><SV>
    {[200, 240].map((r, i) => <circle key={r} cx={cx} cy={cy} r={r * (0.9 + 0.1 * lg)} fill="none" stroke={W(0.08)} strokeDasharray="2 9" opacity={lg} transform={`rotate(${t * (i ? -5 : 5)} ${cx} ${cy})`} />)}
    <TickRing cx={cx} cy={cy} r={78} n={72} len={9} major={6} o={0.4} upto={lg} rot={t * 0.1} />
    {pre > 0 && <g opacity={pre}>{[0, 1, 2].map((k) => <circle key={k} cx={cx} cy={cy} r={120 + 40 * k + 12 * Math.sin(t * 4 + k)} fill="none" stroke={C.peach} strokeOpacity={0.3} strokeDasharray="3 8" />)}<Tx x={cx} y={cy + 250} s="3" size={90} c={C.peach} w={300} /></g>}
    <Atom t={t} cx={cx} cy={cy} a={290} bb={92} on={on} />
    {/* the couple of numbers: two dials wired to the atom */}
    {nm > 0 && <g>{dr(`M${430},${cy} L${cx - 300},${cy}`, nm, W(0.35), 1.4, { strokeDasharray: "3 7" })}{dr(`M${1490},${cy} L${cx + 300},${cy}`, nm, W(0.35), 1.4, { strokeDasharray: "3 7" })}</g>}
    <Dial t={t} x={330} y={cy} e={nm} lab="θ₁" seed={1} /><Dial t={t} x={1590} y={cy} e={rp(t, b[4] + 0.25, 0.6, EIO)} lab="θ₂" seed={2} />
    {/* forced tool call: braces close around the whole vocabulary */}
    {tc > 0 && <g>{glowPath(brace(150 + 30 * (1 - tc), 150, 740, 1), C.peach, 2.6, tc)}{glowPath(brace(1770 - 30 * (1 - tc), 150, 740, -1), C.peach, 2.6, tc)}</g>}
    <Pill x={960} y={820} s="tool call" size={30} o={tc} bg={C.peach} />
    <g opacity={sn}><line x1={460} x2={460 + 200 * sn} y1={820} y2={820} stroke="#fff" strokeWidth={2.4} strokeLinecap="round" /><rect x={462 + 200 * sn} y={804} width={3} height={32} fill="#fff" opacity={Math.sin(t * 9) > 0 ? 1 : 0.2} /><Pill x={560} y={770} s="1 sentence" size={24} o={sn} /></g>
    <g opacity={nc} transform={`translate(${1360 + shake},820)`}>
      <text x={0} y={22} textAnchor="middle" fill="#fff" fontFamily={display} fontWeight={300} fontSize={64}>{"</>"}</text>
      {dr("M-70,-16 L70,24", rp(t, b[7] + 0.15, 0.3), NEG, 6)}
      {ev > 0 && dr("M-70,24 L70,-16", ev, NEG, 6)}
      <circle r={90} fill="none" stroke={NEG} strokeOpacity={0.5 * ev} strokeWidth={2} />
    </g>
  </SV><LogoAt slug="claude" t={t} at={0.05} x={cx} y={cy} h={84} /></>;
};

// ─────────────────────────── 100 rounds: one conversation thread on an Archimedean spiral ───────────────────────────
// ILLUSTRATIVE in-sample Sharpe per round, pinned to SRC: round 1 = 0.955, best = 1.25 (round 72), 76 rounds above 1.0.
export const BEST_I = 71;
export const SCORES = (() => { const q = rng(41); const s = Array.from({ length: 100 }, () => 0); s[0] = SRC.bestHoldIS; const above = new Set<number>();
  const cand = Array.from({ length: 99 }, (_, i) => i + 1).filter((i) => i !== BEST_I); for (let i = cand.length - 1; i > 0; i--) { const j = Math.floor(q() * (i + 1)); [cand[i], cand[j]] = [cand[j], cand[i]]; }
  cand.slice(0, SRC.isAbove1 - 1).forEach((i) => above.add(i));
  for (let i = 1; i < 100; i++) { if (i === BEST_I) { s[i] = SRC.isSharpe; continue; } const u = i / 99; s[i] = above.has(i) ? 1.0 + 0.02 + (0.2 * Math.min(1, 0.35 + u)) * q() : 0.62 + 0.36 * q(); }
  return s; })();
const RUN = SCORES.reduce<number[]>((a, v, i) => { a.push(i ? Math.max(a[i - 1], v) : v); return a; }, []);
const SPX = 880, SPY = 450; const spP = (i: number) => { const a = -Math.PI / 2 + i * 0.4; const r = 30 + 3.45 * i; return [SPX + r * Math.cos(a), SPY + r * Math.sin(a)] as const; };
const SPIRAL = Array.from({ length: 100 }, (_, i) => spP(i));
const SPIRAL_D = (() => { const pts: (readonly [number, number])[] = []; for (let k = 0; k <= 99 * 6; k++) { const i = k / 6; const a = -Math.PI / 2 + i * 0.4; const r = 30 + 3.45 * i; pts.push([SPX + r * Math.cos(a), SPY + r * Math.sin(a)]); } return poly(pts); })();
/** b = [hundred-landed, hist, reasons, conversation]; dim: 0..1 (06 reprise). */
export const Rounds: React.FC<{ t: number; b: number[]; q?: number }> = ({ t, b, q }) => {
  const g = rp(t, 0.05, Math.max(0.3, b[0] - 0.1), EIO); const n = Math.round(100 * g); const hs = rp(t, b[1], 0.9, EIO); const pulse = b[2] < 90 ? c01((t - b[2]) / 1.6) : 0; const cv = rp(t, b[3], 0.5);
  const qq = q === undefined ? 0 : rp(t, q, 0.6, BK);
  return <SV>
    <circle cx={SPX} cy={SPY} r={400} fill="none" stroke={W(0.07)} strokeDasharray="2 10" transform={`rotate(${t * 4} ${SPX} ${SPY})`} />
    <TickRing cx={SPX} cy={SPY} r={392} n={100} len={8} major={10} o={0.25} upto={g} />
    {dr(SPIRAL_D, g, W(0.35), 1.4)}
    {cv > 0 && glowPath(SPIRAL_D, C.peach, 1.6, 0.6 * cv)}
    {/* the history it reasons from: chords from every round to the best-so-far */}
    {hs > 0 && SPIRAL.slice(1, n).map((p, k) => { const i = k + 1; const bi = RUN.indexOf(RUN[i - 1]); const pb = SPIRAL[bi]; const e = c01(hs * 1.6 - (i / 100) * 0.6);
      return e > 0 ? <line key={i} x1={p[0]} y1={p[1]} x2={lerp(p[0], pb[0], e)} y2={lerp(p[1], pb[1], e)} stroke={POS} strokeOpacity={0.16} strokeWidth={1} /> : null; })}
    {SPIRAL.slice(0, n).map((p, i) => { const s = SCORES[i]; const best = RUN[i] === s && (i === 0 || s > RUN[i - 1]); const hr = 3 + hs * Math.max(0, (s - 0.6)) * 14;
      return <g key={i}>
        {hs > 0 && <circle cx={p[0]} cy={p[1]} r={hr + 4} fill="none" stroke={best ? POS : W(0.4)} strokeOpacity={0.55 * hs} strokeWidth={1} />}
        <circle cx={p[0]} cy={p[1]} r={best && hs > 0 ? 6 : 4} fill={best && hs > 0 ? POS : "#fff"} opacity={0.9} />
      </g>; })}
    {pulse > 0 && pulse < 1 && (() => { const i = pulse * 99; const p = spP(i); return <><circle cx={p[0]} cy={p[1]} r={14} fill={C.peach} opacity={0.9} /><circle cx={p[0]} cy={p[1]} r={34} fill={C.peach} opacity={0.15} /></>; })()}
    <Big x={1590} y={480} s={`${n}`} size={150} c={C.peach} o={rp(t, 0.1, 0.3) * (1 - qq)} />
    <Pill x={1590} y={540} s="rounds" size={28} o={rp(t, 0.3) * (1 - qq)} />
    <Pill x={1590} y={610} s="1 conversation" size={26} o={cv * (1 - qq)} bg={C.peach} />
    <Pill x={1590} y={680} s="score history" size={26} o={hs * (1 - qq)} bg={POS} />
    {qq > 0 && <g transform={`translate(1590,470) scale(${qq})`}><path d="M-52,-60 C-52,-128 52,-128 52,-66 C52,-26 0,-20 0,22 L0,34" fill="none" stroke={C.peach} strokeWidth={7} strokeLinecap="round" /><circle cy={80} r={10} fill={C.peach} /></g>}
  </SV>;
};

// ───────── climb · s125: running-best Sharpe staircase, lands on 1.25 at the hit. b = [hit]
export const Climb: F = ({ t, b }) => {
  const x0 = 200, x1 = 1320, X = (i: number) => lerp(x0, x1, i / 99), Y = (v: number) => lerp(780, 170, (v - 0.55) / 0.8);
  const hit = b[0]; const n = Math.min(100, t < hit ? 72 * c01((t - 0.15) / (hit - 0.15)) : 72 + 28 * c01((t - hit) / 0.9)); const ni = Math.floor(n);
  const steps: [number, number][] = []; for (let i = 0; i < Math.max(1, ni); i++) { if (i) steps.push([X(i), Y(RUN[i - 1])]); steps.push([X(i), Y(RUN[i])]); } steps.push([X(Math.max(0, n - 1)), Y(RUN[Math.max(0, ni - 1)])]);
  const land = t >= hit; const e = rp(t, 0, 0.5);
  return <SV>
    <line x1={x0} x2={x1} y1={800} y2={800} stroke={W(0.45)} strokeWidth={1.6} opacity={e} />
    {Array.from({ length: 11 }, (_, k) => <line key={k} x1={X(k * 9.9)} x2={X(k * 9.9)} y1={792} y2={808} stroke={W(0.4)} opacity={e} />)}
    <Tx x={x0} y={850} s="1" size={26} c={W(0.6)} o={e} /><Tx x={x1} y={850} s="100" size={26} c={W(0.6)} o={e} />
    <Pill x={x0 + 70} y={130} s="in-sample Sharpe" size={24} o={e} />
    <line x1={x0 - 20} x2={x1 + 40} y1={Y(SRC.isSharpe)} y2={Y(SRC.isSharpe)} stroke={POS} strokeOpacity={0.35 * rp(t, hit, 0.4)} strokeDasharray="4 8" />
    {SCORES.slice(0, ni).map((v, i) => <circle key={i} cx={X(i)} cy={Y(v)} r={4} fill="#fff" opacity={0.55} />)}
    {glowPath(poly(steps), POS, 3)}
    <circle cx={X(Math.max(0, n - 1))} cy={Y(RUN[Math.max(0, ni - 1)])} r={8} fill={POS} />
    {land && <><circle cx={X(BEST_I)} cy={Y(SRC.isSharpe)} r={11} fill={POS} /><circle cx={X(BEST_I)} cy={Y(SRC.isSharpe)} r={26} fill="none" stroke={POS} strokeOpacity={0.6} /></>}
    <Burst t={t} at={hit} x={X(BEST_I)} y={Y(SRC.isSharpe)} r0={20} r1={220} c={POS} />
    <Burst t={t} at={hit + 0.1} x={1630} y={300} r0={60} r1={300} c="#fff" d={0.8} />
    <Big x={1630} y={350} s={land ? SRC.isSharpeTxt : RUN[Math.max(0, ni - 1)].toFixed(2)} size={land ? 160 : 120} c={land ? POS : W(0.75)} o={e} />
    <Pill x={1630} y={420} s="best Sharpe" size={28} o={e} bg={land ? POS : "rgba(255,255,255,0.92)"} />
  </SV>;
};

// ─────────────────────────── the in-sample equity (log10), ILLUSTRATIVE: ends at $62.84, max drawdown exactly −62.5 % ───────────────────────────
export const EQN = 260;
export const EQ = (() => { const K: [number, number][] = [[0, 0], [0.1, 0.5], [0.2, 0.95], [0.33, 0.95 + Math.log10(0.375)], [0.44, 0.88], [0.54, 1.25], [0.6, 1.12], [0.72, 1.55], [0.8, 1.43], [0.9, 1.7], [1, Math.log10(SRC.isDollar)]];
  const q = rng(19); const L = Array.from({ length: EQN }, (_, i) => { const u = i / (EQN - 1); let k = 0; while (k < K.length - 2 && u > K[k + 1][0]) k++; const [ua, va] = K[k], [ub, vb] = K[k + 1]; const w = (u - ua) / (ub - ua); const s = w * w * (3 - 2 * w);
    return lerp(va, vb, s) + 0.022 * Math.sin(Math.PI * u) * (Math.sin(u * 90) * 0.6 + (q() - 0.5)); });
  const dd = () => { let pk = -9, m = 0, mi = 0; L.forEach((v, i) => { pk = Math.max(pk, v); if (pk - v > m) { m = pk - v; mi = i; } }); return [m, mi]; };
  for (let it = 0; it < 6; it++) { const [m, mi] = dd(); const diff = -Math.log10(0.375) - m; for (let i = 0; i < EQN; i++) L[i] -= diff * Math.exp(-(((i - mi) / 3) ** 2)); }
  return L; })();
export const EQ_DD = (() => { let pk = -9; return EQ.map((v) => { pk = Math.max(pk, v); return Math.pow(10, v - pk) - 1; }); })();
export const EQ_TROUGH = EQ_DD.reduce((a, v, i) => (v < EQ_DD[a] ? i : a), 0);
const LOGMAX = 2;
const fmtPct = (x: number) => `+${x.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`;
// ───────── curve · pct · dd: $1 → ≈$63 on a log axis, +6,183.6 %, then the underwater curve −62.5 %. b = [sixty-three, plus, eighty-three, dd, sixty-two, small]
export const Equity: F = ({ t, b }) => {
  const x0 = 170, x1 = 1170; const ddOn = rp(t, b[3], 0.7, EIO); const yT = 150, yB = lerp(640, 560, ddOn);
  const X = (i: number) => lerp(x0, x1, i / (EQN - 1)), Y = (l: number) => lerp(yB, yT, l / LOGMAX);
  const g = rp(t, 0.3, b[0] - 0.3 + 0.25, EIO); const n = Math.max(2, Math.round(g * (EQN - 1)) + 1); const pts = EQ.slice(0, n).map((v, i) => [X(i), Y(v)] as const); const end = pts[pts.length - 1];
  const landed = t >= b[0] + 0.25; const pc = rp(t, b[1], 0.4);
  const uy0 = 640, uy1 = 860; const UY = (d: number) => lerp(uy0, uy1, -d / 0.7); const ug = rp(t, b[3] + 0.2, Math.max(0.4, b[4] - b[3] + 0.3), EIO); const un = Math.max(2, Math.round(ug * (EQN - 1)) + 1);
  const upts = EQ_DD.slice(0, un).map((d, i) => [X(i), UY(d)] as const); const troughOn = un - 1 >= EQ_TROUGH; const sm = rp(t, b[5], 0.6, EIO); const ddLand = t >= b[4] + 0.4;
  const tx = X(EQ_TROUGH), ty = UY(EQ_DD[EQ_TROUGH]);
  return <SV>
    {/* log grid: 1..9, 10..90 (unlabelled) */}
    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((v) => { const y = Y(Math.log10(v)); const mj = v === 1 || v === 10 || v === 100; return <line key={v} x1={x0} x2={x1} y1={y} y2={y} stroke="#fff" strokeOpacity={mj ? 0.22 : 0.07} strokeDasharray={mj ? undefined : "2 8"} opacity={rp(t, 0, 0.6)} />; })}
    <Pill x={x0 + 70} y={yT - 50} s="log scale" size={22} o={rp(t, 0.2)} />
    <Tx x={x0 - 18} y={Y(0) + 10} s="$1" size={30} a="end" c={W(0.8)} o={rp(t, 0.1)} />
    {glowPath(poly(pts), POS, 3)}
    <circle cx={end[0]} cy={end[1]} r={9} fill={POS} />
    <g opacity={rp(t, b[0] + 0.25, 0.3)}><Tx x={x1 + 20} y={Y(EQ[EQN - 1]) + 12} s="≈ $63" size={44} a="start" c={POS} w={500} /></g>
    <Burst t={t} at={b[0] + 0.25} x={X(EQN - 1)} y={Y(EQ[EQN - 1])} r0={14} r1={140} c={POS} />
    {/* the percent */}
    <g opacity={pc * (1 - 0.35 * ddOn)}><Big x={1570} y={lerp(380, 300, ddOn)} s={countTo(t, b[1] + 0.1, b[2] + 0.3, SRC.isReturnPct, "+6,183.6%", fmtPct)} size={96} c={POS} /></g>
    <Burst t={t} at={b[2] + 0.3} x={1570} y={350} r0={60} r1={330} c={POS} />
    {/* underwater */}
    {ddOn > 0 && <g opacity={ddOn}>
      <line x1={x0} x2={x1} y1={uy0} y2={uy0} stroke={W(0.4)} strokeWidth={1.4} />
      <Tx x={x0 - 18} y={uy0 + 10} s="0%" size={26} a="end" c={W(0.6)} />
      <path d={poly(upts) + ` L${upts[upts.length - 1][0].toFixed(1)},${uy0} L${x0},${uy0} Z`} fill={NEG} fillOpacity={0.12} />
      {glowPath(poly(upts), NEG, 2.4)}
      {troughOn && <><circle cx={tx} cy={ty} r={8} fill={NEG} /><line x1={tx} x2={tx} y1={uy0} y2={ty} stroke={NEG} strokeDasharray="3 6" strokeOpacity={0.7} /></>}
    </g>}
    {ddLand && <Burst t={t} at={b[4] + 0.4} x={tx} y={ty} r0={14} r1={160} c={NEG} />}
    <g opacity={ddOn}>
      <Big x={lerp(1570, tx + 40, sm)} y={lerp(640, ty + 12, sm)} s={ddLand ? "−62.5%" : `−${(62.5 * EIO(c01((t - b[3] - 0.2) / Math.max(0.3, b[4] + 0.4 - b[3] - 0.2)))).toFixed(1)}%`} size={lerp(110, 34, sm)} c={NEG} a={sm > 0.5 ? "start" : "middle"} />
      <Pill x={1570} y={720} s="drawdown" size={26} bg={NEG} o={1 - sm} />
    </g>
  </SV>;
};

// ───────── pick: momentum. The momentum orbit swells, the others fade. b = [momentum]
export const Pick: F = ({ t, b }) => { const g = rp(t, b[0], 0.6, BK); const dim = rp(t, 0.2, 0.8);
  return <><SV>
    <TickRing cx={960} cy={440} r={78} n={72} len={9} major={6} o={0.4} rot={t * 0.1} />
    <Atom t={t} cx={960} cy={440} a={290} bb={92} on={[1, 1, 1]} hi={0} dim={0.82 * dim} grow={g} />
    <Burst t={t} at={b[0]} x={960} y={440 - 290} r0={30} r1={220} c={C.peach} />
  </SV><LogoAt slug="claude" t={t} at={0} x={960} y={440} h={84} /></>; };

// ───────── rule: if up > 6.5 % over the last 32 days, hold; else cash. A sliding window over an ILLUSTRATIVE BTC path + a rolling-return gauge.
// b = [six (threshold), thirty-two (window), hold, cash]
const PN = 400; const PX0 = 150, PX1 = 1110; const PY = (v: number) => lerp(520, 180, v);
const RR = BTC_PATH.map((v, i) => (i < 32 ? 0 : Math.exp(1.5 * (v - BTC_PATH[i - 32])) - 1));
const GX = 1510, GY = 520, GR = 240; const GA0 = Math.PI, GA1 = 2 * Math.PI; const gAng = (r: number) => lerp(GA0, GA1, (c01((r + 0.3) / 0.6)));
export const Rule: F = ({ t, b }) => {
  const e = rp(t, 0, 0.6); const th = rp(t, b[0], 0.5); const wn = rp(t, b[1], 0.5); const hd = rp(t, b[2], 0.5); const cs = rp(t, b[3], 0.5);
  const X = (i: number) => lerp(PX0, PX1, i / (PN - 1)); const pg = rp(t, 0.05, 1.2, EIO); const nP = Math.max(2, Math.round(pg * (PN - 1)) + 1);
  const wi = Math.round(lerp(60, PN - 1, c01((t - b[1] - 0.3) / Math.max(1, (b[3] + 1.0) - b[1])))); const r = RR[wi]; const na = gAng(r); const tha = gAng(SRC.threshold);
  const holdNow = r > SRC.threshold;
  return <SV>
    {/* price (illustrative) */}
    {glowPath(poly(BTC_PATH.slice(0, nP).map((v, i) => [X(i), PY(v)] as const)), "#fff", 2, 0.8 * e)}
    <Pill x={PX0 + 50} y={150} s="BTC" size={24} o={e} />
    {/* the 32-day window */}
    {wn > 0 && <g opacity={wn}>
      <rect x={X(wi - 32)} y={160} width={X(wi) - X(wi - 32)} height={380} fill={holdNow && hd > 0 ? POS : "#fff"} fillOpacity={0.08} stroke={holdNow && hd > 0 ? POS : C.peach} strokeWidth={2} rx={6} />
      <circle cx={X(wi - 32)} cy={PY(BTC_PATH[wi - 32])} r={6} fill={C.peach} /><circle cx={X(wi)} cy={PY(BTC_PATH[wi])} r={8} fill={C.peach} />
      <line x1={X(wi - 32)} y1={PY(BTC_PATH[wi - 32])} x2={X(wi)} y2={PY(BTC_PATH[wi])} stroke={C.peach} strokeWidth={2} strokeDasharray="4 5" />
      <Pill x={(X(wi - 32) + X(wi)) / 2} y={600} s="32 days" size={24} bg={C.peach} />
    </g>}
    {/* position strip: hold (mint) / cash (thin) — painted behind the window */}
    {hd > 0 && <g opacity={hd}>{Array.from({ length: Math.max(0, wi - 60) }, (_, k) => { const i = k + 60; const on = RR[i] > SRC.threshold; return <line key={i} x1={X(i)} x2={X(i + 1)} y1={680} y2={680} stroke={on ? POS : W(0.25)} strokeWidth={on ? 10 : 2} />; })}
      <Tx x={PX0 - 10} y={690} s="hold" size={26} c={POS} a="end" /></g>}
    {cs > 0 && <Tx x={PX0 - 10} y={730} s="cash" size={26} c={W(0.7)} a="end" o={cs} />}
    {/* gauge */}
    <g opacity={e}>
      <path d={arcD(GX, GY, GR, GA0, GA1)} fill="none" stroke={W(0.3)} strokeWidth={1.6} />
      {Array.from({ length: 61 }, (_, k) => { const a = lerp(GA0, GA1, k / 60); const mj = k % 10 === 0; return <line key={k} x1={GX + (GR + 6) * Math.cos(a)} y1={GY + (GR + 6) * Math.sin(a)} x2={GX + (GR + (mj ? 24 : 14)) * Math.cos(a)} y2={GY + (GR + (mj ? 24 : 14)) * Math.sin(a)} stroke="#fff" strokeOpacity={mj ? 0.6 : 0.28} />; })}
      {th > 0 && <g opacity={th}>{glowPath(arcD(GX, GY, GR - 16, tha, GA1 - 0.001), POS, 5 * th)}<path d={arcD(GX, GY, GR - 16, GA0 + 0.001, tha)} fill="none" stroke={W(0.25)} strokeWidth={3} />
        <line x1={GX + (GR - 40) * Math.cos(tha)} y1={GY + (GR - 40) * Math.sin(tha)} x2={GX + (GR + 40) * Math.cos(tha)} y2={GY + (GR + 40) * Math.sin(tha)} stroke={POS} strokeWidth={3} />
        <Tx x={GX + (GR + 80) * Math.cos(tha)} y={GY + (GR + 80) * Math.sin(tha) + 8} s="6.5%" size={40} c={POS} w={500} /></g>}
      {wn > 0 && <g opacity={wn}><line x1={GX} y1={GY} x2={GX + (GR - 30) * Math.cos(na)} y2={GY + (GR - 30) * Math.sin(na)} stroke={C.peach} strokeWidth={4} strokeLinecap="round" /><circle cx={GX} cy={GY} r={10} fill={C.peach} /></g>}
      <Tx x={GX} y={GY + 70} s="r₃₂ > 6.5%" size={36} c="#fff" o={th} />
      <Pill x={GX + 150} y={GY + 140} s="hold" size={28} bg={POS} o={hd * (holdNow ? 1 : 0.35)} />
      <Pill x={GX - 150} y={GY + 140} s="cash" size={28} o={cs * (holdNow ? 0.35 : 1)} />
    </g>
  </SV>;
};

// ───────── why: its reasoning in one sentence. b = [one-sentence, fine-tune(typing), threshold(number line), zero(0.06), six(→0.065)]
const QUOTE = "“just above 0.06”";
export const Why: F = ({ t, b }) => {
  const e = rp(t, 0.1, 0.6); const fr = rp(t, b[0], 0.5); const ty = c01((t - b[1]) / 1.4); const nl = rp(t, b[2], 0.6, EIO); const z = rp(t, b[3], 0.4); const nx = rp(t, b[3] + 0.4, 0.6, EIO);
  const s = QUOTE.slice(0, Math.round(QUOTE.length * ty)); const X = (v: number) => lerp(420, 1500, (v - 0.05) / 0.03);
  const w = 760, h = 110, px = 1060, py = 330;
  return <><SV>
    {/* thought dots from the logo to the line */}
    {[0, 1, 2].map((k) => <circle key={k} cx={470 + k * 56} cy={330} r={6 + k * 2} fill={C.peach} opacity={e * (0.4 + 0.6 * ((Math.sin(t * 5 - k) + 1) / 2))} />)}
    <rect x={px - w / 2} y={py - h / 2} width={w * fr} height={h} rx={h / 2} fill="rgba(255,255,255,0.06)" stroke={W(0.6)} strokeWidth={1.6} opacity={fr} />
    <Pill x={px - w / 2 + 110} y={py - h / 2 - 2} s="1 sentence" size={22} o={fr} bg={C.peach} />
    <text x={px - w / 2 + 50} y={py + 18} fill="#fff" fontFamily={display} fontSize={50} fontWeight={400} letterSpacing="-0.01em">{s}{ty > 0 && ty < 1 && Math.sin(t * 12) > 0 ? "|" : ""}</text>
    {/* the threshold number line */}
    {nl > 0 && <g opacity={nl}>
      {dr(`M${X(0.05)},620 L${X(0.08)},620`, nl, W(0.5), 1.6)}
      {Array.from({ length: 31 }, (_, k) => { const v = 0.05 + k * 0.001; const mj = k % 5 === 0; return <line key={k} x1={X(v)} x2={X(v)} y1={620 - (mj ? 22 : 10)} y2={620 + (mj ? 22 : 10)} stroke="#fff" strokeOpacity={mj ? 0.6 : 0.25} opacity={c01(nl * 31 - k * 0.6)} />; })}
    </g>}
    {z > 0 && <g opacity={z}><line x1={X(0.06)} x2={X(0.06)} y1={560} y2={680} stroke={W(0.9)} strokeWidth={2} /><Tx x={X(0.06)} y={740} s="0.06" size={40} c="#fff" w={400} /></g>}
    {z > 0 && (() => { const v = lerp(0.06, SRC.threshold, nx); const x = X(v); return <g>
      <path d={`M${x},600 L${x - 16},572 L${x + 16},572 Z`} fill={C.peach} />
      <circle cx={x} cy={620} r={10} fill={C.peach} />{nx > 0 && glowPath(`M${X(0.06)},620 L${x},620`, C.peach, 3.5)}
      <g opacity={rp(t, b[3] + 0.9, 0.3)}><Tx x={X(SRC.threshold)} y={540} s="0.065" size={48} c={C.peach} w={500} /></g>
    </g>; })()}
    <Burst t={t} at={b[3] + 1.0} x={X(SRC.threshold)} y={620} r0={12} r1={140} c={C.peach} />
  </SV><LogoAt slug="claude" t={t} at={0} x={340} y={330} h={120} /></>;
};

// ───────── conf: the confidence of someone who has never been margin-called. b = [confidence, margin-called]
export const Conf: F = ({ t, b }) => {
  const cx = 960, cy = 610, R = 360; const e = rp(t, 0, 0.5); const sl = rp(t, b[0], 0.5, BK); const mc = rp(t, b[1], 0.5);
  const a = lerp(Math.PI * 1.08, Math.PI * 1.98, sl) + (sl > 0.95 ? 0.012 * Math.sin(t * 47) : 0); const ca1 = Math.PI * 1.14;
  return <SV>
    <path d={arcD(cx, cy, R, Math.PI, 2 * Math.PI)} fill="none" stroke={W(0.3)} strokeWidth={1.6} opacity={e} />
    {Array.from({ length: 91 }, (_, k) => { const aa = Math.PI + (k / 90) * Math.PI; const mj = k % 10 === 0; const lit = aa <= a && k > 9; return <line key={k} x1={cx + (R + 8) * Math.cos(aa)} y1={cy + (R + 8) * Math.sin(aa)} x2={cx + (R + (mj ? 34 : 18)) * Math.cos(aa)} y2={cy + (R + (mj ? 34 : 18)) * Math.sin(aa)} stroke={lit ? C.peach : "#fff"} strokeOpacity={lit ? 0.9 : 0.25} strokeWidth={mj ? 2 : 1.2} opacity={e} />; })}
    {glowPath(arcD(cx, cy, R - 24, Math.PI + 0.001, ca1), NEG, 6, 0.4 + 0.6 * mc)}
    {glowPath(arcD(cx, cy, R - 24, ca1 + 0.05, Math.max(ca1 + 0.051, a)), C.peach, 3, sl)}
    <line x1={cx} y1={cy} x2={cx + (R - 50) * Math.cos(a)} y2={cy + (R - 50) * Math.sin(a)} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={e} />
    <circle cx={cx} cy={cy} r={16} fill={C.peach} opacity={e} />
    <Burst t={t} at={b[0] + 0.45} x={cx + (R - 50) * Math.cos(Math.PI * 1.98)} y={cy + (R - 50) * Math.sin(Math.PI * 1.98)} r0={10} r1={140} c={C.peach} />
    <Pill x={cx} y={cy + 90} s="confidence" size={30} o={e} />
    <Pill x={cx - R * 0.98} y={cy + 60} s="margin call" size={26} bg={NEG} o={0.35 + 0.65 * mc} />
    {mc > 0 && <circle cx={cx + (R - 24) * Math.cos(Math.PI * 1.07)} cy={cy + (R - 24) * Math.sin(Math.PI * 1.07)} r={30 + 50 * c01((t - b[1]) / 0.8)} fill="none" stroke={NEG} strokeOpacity={1 - c01((t - b[1]) / 0.8)} strokeWidth={3} />}
  </SV>;
};

// ───────── gorg: a gorgeous line … that you've learned not to trust. b = [gorgeous, learned, trust]
export const Gorgeous: F = ({ t, b }) => {
  const x0 = 160, x1 = 1760, X = (i: number) => lerp(x0, x1, i / (EQN - 1)), Y = (l: number) => lerp(800, 150, l / 1.85);
  const g = rp(t, 0.05, 1.3, EIO); const n = Math.max(2, Math.round(g * (EQN - 1)) + 1); const pts = EQ.slice(0, n).map((v, i) => [X(i), Y(v)] as const); const d = poly(pts);
  const go = rp(t, b[0], 0.8); const ln = rp(t, b[1], 0.5); const tr = rp(t, b[2], 0.7, EIO); const q = rng(Math.floor(t * 14) + 5);
  const gj = ln > 0 ? (q() - 0.5) * 14 * ln : 0;
  return <SV>
    {/* gorgeous: stacked gold + mint glow, sparkles riding the line */}
    <g opacity={1 - 0.75 * tr}>{glowPath(d, GOLD, 4 + 3 * go, 0.5 + 0.5 * go)}{glowPath(d, "#fff", 1.6, 0.9)}</g>
    {go > 0 && Array.from({ length: 28 }, (_, k) => { const u = ((k / 28) + t * 0.09) % 1; const i = Math.min(n - 1, Math.floor(u * (EQN - 1))); if (i >= n) return null; const p = [X(i), Y(EQ[i])]; const tw = (Math.sin(t * 6 + k * 1.7) + 1) / 2;
      return <g key={k} opacity={go * tw * (1 - tr)}><line x1={p[0] - 9} x2={p[0] + 9} y1={p[1]} y2={p[1]} stroke={GOLD} strokeWidth={1.4} /><line x1={p[0]} x2={p[0]} y1={p[1] - 9} y2={p[1] + 9} stroke={GOLD} strokeWidth={1.4} /></g>; })}
    {/* distrust: a coral ghost copy slips off the line, the glow drains to a dashed outline */}
    {ln > 0 && <g transform={`translate(${gj},${10 * ln + gj * 0.5})`}>{glowPath(d, NEG, 2.2, 0.75 * ln)}</g>}
    {tr > 0 && <path d={d} fill="none" stroke="#fff" strokeOpacity={0.7 * tr} strokeWidth={2} strokeDasharray="6 10" />}
    <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r={10} fill={tr > 0.5 ? NEG : GOLD} />
    {tr > 0 && <g transform={`translate(${X(EQN - 1) - 10},${Y(EQ[EQN - 1]) + 110}) scale(${0.45 * tr})`}><path d="M-52,-60 C-52,-128 52,-128 52,-66 C52,-26 0,-20 0,22 L0,34" fill="none" stroke={NEG} strokeWidth={8} strokeLinecap="round" /><circle cy={80} r={11} fill={NEG} /></g>}
  </SV>;
};
