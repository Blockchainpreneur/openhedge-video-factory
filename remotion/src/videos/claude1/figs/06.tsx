// claude1 · 06_luck — native 1920×1080 figures. The reality check (best of 100 random searches, 300 times = 30,000 random strategies).
// Numbers: SRC only (0.45 median, 1.29 max, −0.13 min, 0.64, 75%, 1 in 4, 1 in 20, 2000, 1925, 300, 30,000, 100).
// The 300 champions are SYNTHETIC dots pinned to SRC: min −0.125, median 0.446, max 1.285, and exactly 226/300 (75.3 %) below Claude's 0.645.
// MaxVsOne · WhitePaper · BestOf · Field (30,000-point phyllotaxis) · Hist (300 champions into the vault → holdout histogram) · Odds (1 in 4 vs 1 in 20)
// FisherHero · Crop · DiceCup.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, rng, EIO, GOLD } from "../../gpt2/hooks";
import { LogoAt, PersonHero } from "../../gpt2/media";
import { SV, Tx, Pill, glowPath } from "../story";
import { SRC } from "../data";
import { F, BK, W, poly, Big, Burst, dr, TickRing, arcD, countTo } from "./04";

const GA = Math.PI * (3 - Math.sqrt(5));
const disc = (cx: number, cy: number, R: number, n: number) => Array.from({ length: n }, (_, i) => { const r = R * Math.sqrt((i + 0.5) / n); const a = i * GA; return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const; });

// ───────── honest: a search that keeps the best of 100 ≠ one random strategy. b = [hundred, keeps, compared, one]
const D100 = disc(560, 450, 220, 100); const MXI = 77;
export const MaxVsOne: F = ({ t, b }) => {
  const n = Math.round(100 * rp(t, b[0] - 0.4, 0.8, EIO)); const kp = rp(t, b[1], 0.6, BK); const cp = rp(t, b[2], 0.5, BK); const one = rp(t, b[3], 0.5, BK); const m = D100[MXI];
  const my = lerp(m[1], 150, EIO(kp)), mx = lerp(m[0], 560, EIO(kp));
  return <SV>
    <circle cx={560} cy={450} r={250} fill="none" stroke={W(0.12)} strokeDasharray="2 9" transform={`rotate(${t * 6} 560 450)`} />
    <TickRing cx={560} cy={450} r={262} n={100} len={8} major={10} o={0.25} upto={n / 100} />
    {D100.slice(0, n).map((p, i) => i === MXI ? null : <circle key={i} cx={p[0]} cy={p[1]} r={5} fill="#fff" opacity={0.45 + 0.4 * ((i * 37) % 10) / 10} />)}
    {n > MXI && <><line x1={m[0]} y1={m[1]} x2={mx} y2={my} stroke={GOLD} strokeOpacity={0.5 * kp} strokeDasharray="3 6" /><circle cx={mx} cy={my} r={kp > 0 ? 12 : 5} fill={kp > 0 ? GOLD : "#fff"} />{kp > 0 && <circle cx={mx} cy={my} r={28} fill="none" stroke={GOLD} opacity={kp} />}</>}
    <Pill x={720} y={150} s="keep the best" size={24} bg={GOLD} o={kp} />
    <Pill x={560} y={780} s="100 tries" size={26} o={rp(t, b[0], 0.4)} />
    <g opacity={cp} transform={`translate(960,450) scale(${cp})`}><line x1={-50} x2={50} y1={-18} y2={-18} stroke={NEG} strokeWidth={6} strokeLinecap="round" /><line x1={-50} x2={50} y1={18} y2={18} stroke={NEG} strokeWidth={6} strokeLinecap="round" /><line x1={-26} x2={26} y1={50} y2={-50} stroke={NEG} strokeWidth={6} strokeLinecap="round" /></g>
    <g opacity={one}>
      <circle cx={1360} cy={450} r={120} fill="none" stroke={W(0.25)} strokeDasharray="2 8" transform={`rotate(${-t * 8} 1360 450)`} />
      <circle cx={1360} cy={450} r={12} fill="#fff" />
      <Pill x={1360} y={780} s="1 random" size={26} />
    </g>
  </SV>;
};

// ───────── white: Halbert White, "Reality Check", 2000 — an elegant paper glyph (no photo). b = [white, two-thousand, reality, check]
export const WhitePaper: F = ({ t, b }) => {
  const x0 = 520, y0 = 170, w = 470, h = 600; const e = rp(t, 0, 0.7, EIO); const rc = rp(t, b[2], 0.6); const ck = rp(t, b[3], 0.5, EIO);
  const outline = `M${x0},${y0} L${x0 + w - 70},${y0} L${x0 + w},${y0 + 70} L${x0 + w},${y0 + h} L${x0},${y0 + h} Z`;
  const bars = [2, 4, 8, 13, 17, 14, 9, 5, 3, 1];
  return <SV>
    {[330, 400, 470].map((r, i) => <circle key={r} cx={x0 + w / 2} cy={y0 + h / 2} r={r} fill="none" stroke="#fff" strokeOpacity={0.1 - i * 0.025} strokeDasharray={i === 1 ? "2 9" : undefined} transform={`rotate(${t * (i % 2 ? -6 : 6)} ${x0 + w / 2} ${y0 + h / 2})`} />)}
    <path d={outline} fill="rgba(4,9,13,0.55)" stroke="none" opacity={e} />
    {glowPath(outline, "#fff", 2, e)}
    <path d={`M${x0 + w - 70},${y0} L${x0 + w - 70},${y0 + 70} L${x0 + w},${y0 + 70}`} fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={1.6} opacity={e} />
    {dr(`M${x0 + 50},${y0 + 70} L${x0 + 330},${y0 + 70}`, rp(t, 0.3, 0.5), "#fff", 5)}
    {Array.from({ length: 6 }, (_, k) => dr(`M${x0 + 50},${y0 + 130 + k * 30} L${x0 + w - 50 - (k % 3) * 40},${y0 + 130 + k * 30}`, rp(t, 0.4 + k * 0.08, 0.4), W(0.35), 2))}
    {/* the reality-check plot on the paper: a null histogram and a line */}
    {bars.map((v, k) => { const g = rp(t, 0.8 + k * 0.05, 0.4); return <rect key={k} x={x0 + 70 + k * 33} y={y0 + 520 - v * 13 * g} width={24} height={v * 13 * g + 0.01} rx={3} fill={C.peach} opacity={0.75} />; })}
    <line x1={x0 + 60} x2={x0 + w - 60} y1={y0 + 522} y2={y0 + 522} stroke={W(0.5)} opacity={e} />
    <line x1={x0 + 70 + 6.6 * 33} x2={x0 + 70 + 6.6 * 33} y1={y0 + 270} y2={y0 + 530} stroke={POS} strokeWidth={3} opacity={rc} />
    {/* the check */}
    {ck > 0 && glowPath(`M${x0 + 300},${y0 + 130} L${x0 + 360},${y0 + 200} L${x0 + 520},${y0 - 10}`, POS, 7, 1)}
    <Pill x={1420} y={300} s="Halbert White" size={38} o={rp(t, b[0], 0.5)} />
    <Big x={1420} y={500} s={`${SRC.whiteYear}`} size={150} c={C.peach} o={rp(t, b[1], 0.4)} />
    <Pill x={1420} y={590} s="“Reality Check”" size={32} bg={POS} o={rc} />
  </SV>;
};

// ───────── best: compare Claude to the best of 100 random ones. b = [best, hundred]
const D100B = disc(1360, 440, 200, 100);
export const BestOf: F = ({ t, b }) => {
  const e = rp(t, 0, 0.5); const cl = rp(t, b[0], 0.9, EIO); const hn = rp(t, b[1], 0.4); const m = [1360, 440];
  return <><SV>
    <circle cx={560} cy={440} r={130} fill="none" stroke={POS} strokeOpacity={0.6} strokeWidth={2} opacity={e} />
    <TickRing cx={560} cy={440} r={140} n={60} len={10} major={5} o={0.35} upto={e} rot={t * 0.1} />
    {D100B.map((p, i) => <circle key={i} cx={lerp(p[0], m[0], EIO(cl))} cy={lerp(p[1], m[1], EIO(cl))} r={5} fill={cl > 0.95 ? GOLD : "#fff"} opacity={e * (0.4 + 0.5 * ((i * 37) % 10) / 10)} />)}
    {cl > 0.9 && <><circle cx={m[0]} cy={m[1]} r={16} fill={GOLD} /><circle cx={m[0]} cy={m[1]} r={130} fill="none" stroke={GOLD} strokeOpacity={0.6} strokeWidth={2} /></>}
    <Burst t={t} at={b[0] + 0.9} x={m[0]} y={m[1]} r0={20} r1={200} c={GOLD} />
    <Tx x={960} y={458} s="vs" size={54} c={W(0.75)} w={300} o={e} />
    <Pill x={1360} y={720} s="max of 100 random" size={28} bg={GOLD} o={hn} />
  </SV><LogoAt slug="claude" t={t} at={0} x={560} y={440} h={110} /></>;
};

// ─────────────────────────── the 30,000-point field: global golden-angle phyllotaxis; replicate k = points [100k, 100k+100) ───────────────────────────
const FX = 760, FY = 460, FR = 380; const NF = SRC.nullStrats;
const fp = (i: number) => { const r = FR * Math.sqrt((i + 0.5) / NF); const a = i * GA; return [FX + r * Math.cos(a), FY + r * Math.sin(a)] as const; };
const CHUNKS = Array.from({ length: 60 }, (_, j) => { let s = ""; for (let i = j * 500; i < (j + 1) * 500; i++) { const [x, y] = fp(i); s += `M${x.toFixed(1)} ${y.toFixed(1)}h0.01`; } return s; });
const CHAMP = Array.from({ length: SRC.nullReps }, (_, k) => fp(k * 100 + ((k * 37) % 100)));
const FieldDots: React.FC<{ m: number; o: number; col?: string }> = ({ m, o, col = "#fff" }) => <g opacity={o}>{CHUNKS.map((d, j) => { const e = c01(m / 5 - j); return e > 0 ? <path key={j} d={d} stroke={col} strokeWidth={1.5} strokeLinecap="round" opacity={0.85 * e} /> : null; })}</g>;
const fmt0 = (x: number) => Math.round(x).toLocaleString("en-US");
// rep · total: the best-of-100 procedure, 300 times → 30,000 random strategies (hit on the cue). b = [three-hundred, times, total, random]
export const Field: F = ({ t, b }) => {
  const m = 300 * rp(t, 0.3, b[0] + 0.3 - 0.3, EIO); const tot = t >= b[2]; const fl = tot ? c01(1 - (t - b[2]) / 0.6) : 0;
  return <SV>
    <circle cx={FX} cy={FY} r={FR + 26} fill="none" stroke={W(0.12)} strokeDasharray="2 9" transform={`rotate(${t * 5} ${FX} ${FY})`} />
    <TickRing cx={FX} cy={FY} r={FR + 36} n={300} len={8} major={30} o={0.25} upto={m / 300} />
    <FieldDots m={m} o={1} col={tot ? C.peach : "#fff"} />
    {fl > 0 && <circle cx={FX} cy={FY} r={FR * (1 + 0.3 * (1 - fl))} fill={C.peach} opacity={0.12 * fl} />}
    <Burst t={t} at={b[2]} x={FX} y={FY} r0={FR * 0.6} r1={FR * 1.4} c={C.peach} d={0.9} />
    {/* the arithmetic */}
    <Tx x={1530} y={250} s="best of 100" size={40} c={W(0.8)} o={rp(t, 0.1)} />
    <Big x={1530} y={420} s={t >= b[0] + 0.3 ? "× 300" : `× ${Math.round(m)}`} size={tot ? 90 : 130} c={tot ? W(0.75) : "#fff"} o={rp(t, 0.2)} />
    <g opacity={rp(t, b[2], 0.25)}><Big x={1530} y={650} s={countTo(t, b[2] - 0.01, b[2], NF, "30,000", fmt0)} size={150} c={C.peach} /></g>
    <Pill x={1530} y={720} s="random strategies" size={28} bg={C.peach} o={rp(t, b[3], 0.4)} />
    <Burst t={t} at={b[2] + 0.05} x={1530} y={570} r0={60} r1={320} c="#fff" d={0.8} />
  </SV>;
};

// ─────────────────────────── the 300 champions' vault Sharpes (synthetic, pinned to SRC) ───────────────────────────
const invN = (p: number) => { // Acklam
  const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239], bb = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572], cc = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783], d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
  const pl = 0.02425; if (p < pl) { const q = Math.sqrt(-2 * Math.log(p)); return (((((cc[0] * q + cc[1]) * q + cc[2]) * q + cc[3]) * q + cc[4]) * q + cc[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
  if (p > 1 - pl) { const q = Math.sqrt(-2 * Math.log(1 - p)); return -(((((cc[0] * q + cc[1]) * q + cc[2]) * q + cc[3]) * q + cc[4]) * q + cc[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
  const q = p - 0.5, r = q * q; return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((bb[0] * r + bb[1]) * r + bb[2]) * r + bb[3]) * r + bb[4]) * r + 1); };
export const NULLV = (() => { const N = SRC.nullReps; const z = Array.from({ length: N }, (_, i) => invN((i + 0.5) / N)); const zc = (invN(225.5 / N + 0.5 / N) + invN(225.5 / N - 0.5 / N)) / 2; // between rank 225 and 226
  const anchors: [number, number][] = [[z[0], SRC.nullMin], [0, SRC.nullMedian], [zc, SRC.claude], [z[N - 1], SRC.nullMax]];
  // smooth monotone cubic through the four anchors (Lagrange) — no density kink at the median
  return z.map((v) => anchors.reduce((acc, [zi, yi], i) => acc + yi * anchors.reduce((p, [zj], j) => (j === i ? p : p * (v - zj) / (zi - zj)), 1), 0)); })();
const HX = (v: number) => lerp(160, 1440, (v + 0.2) / 1.55); const HY0 = 790; const BINW = 0.05;
const HPOS = (() => { const cnt: Record<number, number> = {}; return NULLV.map((v) => { const k = Math.floor((v + 0.2) / BINW); cnt[k] = (cnt[k] ?? 0) + 1; return [HX(-0.2 + (k + 0.5) * BINW), HY0 - 12 - (cnt[k] - 1) * 16.5] as const; }); })();
const ASSIGN = (() => { const q = rng(77); const a = Array.from({ length: SRC.nullReps }, (_, i) => i); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(q() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; })(); // champion k → value index ASSIGN[k]
const VX = 1520, VY = 200;
// champs … notall: 300 champions → into the vault → holdout histogram; median, luckiest, unluckiest, Claude (hit), 75 %.
// b = [vault, med, four(0.45), lucky, nine(1.29), unlucky, three(−0.13), claude, beats, seventy, notall, seventy2]
export const Hist: F = ({ t, b }) => {
  const e = rp(t, 0, 0.5); const fo = 1 - rp(t, 0.1, 0.9); const vt = b[0];
  const vr = rp(t, vt - 1.0, 0.6) * (1 - rp(t, b[1] + 1.0, 0.6)); const ax = rp(t, vt + 0.4, 0.6);
  const md = rp(t, b[1], 0.6); const mdl = t >= b[2] + 0.25; const lk = rp(t, b[3], 0.5); const lkl = t >= b[4] + 0.2; const ul = rp(t, b[5], 0.5); const ull = t >= b[6] + 0.2;
  const cl = rp(t, b[7], 0.3, EIO); const bt = rp(t, b[8], 0.6); const sv = t >= b[9] + 0.3; const na = rp(t, b[10], 0.4); const s2 = b[11] < 90 ? c01(1 - Math.abs(t - b[11] - 0.3) / 0.5) : 0;
  const iMax = NULLV.length - 1; const xC = HX(SRC.claude);
  const top = Math.min(...HPOS.map((p) => p[1]));
  return <><SV>
    <FieldDots m={300} o={0.35 * fo} />
    {/* the vault the champions pass through */}
    {vr > 0 && <g opacity={vr}><circle cx={VX} cy={VY} r={70} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeOpacity={0.6} strokeWidth={1.6} /><TickRing cx={VX} cy={VY} r={76} n={73} len={10} major={73} o={0.4} rot={t * 0.3} /><circle cx={VX} cy={VY} r={50} fill="none" stroke={C.peach} strokeOpacity={0.6} strokeDasharray="3 6" transform={`rotate(${-t * 40} ${VX} ${VY})`} /><path d={`M${VX - 14},${VY + 2} L${VX - 14},${VY - 14} A14 14 0 0 1 ${VX + 14},${VY - 14} L${VX + 14},${VY + 2}`} fill="none" stroke="#fff" strokeWidth={3} /><rect x={VX - 22} y={VY} width={44} height={32} rx={6} fill="none" stroke="#fff" strokeWidth={2.4} /></g>}
    {/* axis */}
    <g opacity={ax}>
      <line x1={HX(-0.2)} x2={HX(1.35)} y1={HY0} y2={HY0} stroke={W(0.5)} strokeWidth={1.6} />
      {Array.from({ length: 32 }, (_, k) => <line key={k} x1={HX(-0.2 + k * BINW)} x2={HX(-0.2 + k * BINW)} y1={HY0} y2={HY0 + (k % 2 ? 8 : 14)} stroke="#fff" strokeOpacity={0.3} />)}
      <line x1={HX(0)} x2={HX(0)} y1={HY0 - 6} y2={HY0 + 22} stroke={W(0.7)} strokeWidth={2} /><Tx x={HX(0)} y={HY0 + 56} s="0" size={26} c={W(0.7)} />
      <Pill x={HX(1.12)} y={HY0 + 52} s="vault Sharpe" size={22} />
    </g>
    {/* Claude's line: 75 % shaded */}
    {bt > 0 && <rect x={HX(-0.2)} y={top - 30} width={xC - HX(-0.2)} height={HY0 - top + 30} fill={POS} opacity={0.08 * bt} />}
    {/* champions */}
    {CHAMP.map((p0, k) => { const vi = ASSIGN[k]; const [hx, hy] = HPOS[vi]; const d0 = vt - 0.6 + (k / 300) * 0.9; const f = rp(t, d0, 0.9, EIO); const app = rp(t, 0.1 + (k % 30) * 0.01, 0.4);
      const u1 = c01(f * 2), u2 = c01(f * 2 - 1); const x = f < 0.5 ? lerp(p0[0], VX, EIO(u1)) : lerp(VX, hx, EIO(u2)); const y = f < 0.5 ? lerp(p0[1], VY, EIO(u1)) : lerp(VY, hy, EIO(u2));
      const v = NULLV[vi]; const isL = vi === iMax && lk > 0, isU = vi === 0 && ul > 0; const right = v > SRC.claude && na > 0;
      const col = isL ? GOLD : isU ? NEG : right ? (Math.sin(t * 9 + k) > 0 ? "#fff" : C.peach) : f >= 1 ? (bt > 0 && v < SRC.claude ? POS : C.peach) : GOLD;
      return <circle key={k} cx={x} cy={y} r={isL || isU ? 10 : f > 0.45 && f < 0.55 ? 3 : 6.5} fill={col} opacity={app * (f >= 1 ? 0.92 : 1)} />; })}
    <g opacity={c01(1 - rp(t, vt - 0.6, 0.5))}><Big x={1560} y={470} s={`${SRC.nullReps}`} size={140} c={GOLD} o={e} /><Pill x={1560} y={540} s="champions" size={28} bg={GOLD} o={e} /></g>
    {/* median */}
    {md > 0 && <g opacity={md}><line x1={HX(SRC.nullMedian)} x2={HX(SRC.nullMedian)} y1={HY0} y2={lerp(HY0, top - 60, md)} stroke="#fff" strokeWidth={2.4} strokeDasharray="8 8" />
      {mdl && <Tx x={HX(SRC.nullMedian) - 16} y={top - 70} s={SRC.nullMedianTxt} size={48} a="end" c="#fff" w={400} />}<Pill x={HX(SRC.nullMedian) - 90} y={top - 130} s="median" size={22} o={mdl ? 1 : 0} /></g>}
    {lk > 0 && <g opacity={lk}><circle cx={HPOS[iMax][0]} cy={HPOS[iMax][1]} r={26} fill="none" stroke={GOLD} strokeWidth={2} />{lkl && <Tx x={HPOS[iMax][0]} y={HPOS[iMax][1] - 50} s={SRC.nullMaxTxt} size={48} c={GOLD} w={400} />}</g>}
    <Burst t={t} at={b[4] + 0.2} x={HPOS[iMax][0]} y={HPOS[iMax][1]} r0={14} r1={120} c={GOLD} />
    {ul > 0 && <g opacity={ul}><circle cx={HPOS[0][0]} cy={HPOS[0][1]} r={26} fill="none" stroke={NEG} strokeWidth={2} />{ull && <Tx x={HPOS[0][0] + 10} y={HPOS[0][1] - 50} s={SRC.nullMinTxt} size={48} c={NEG} w={400} />}</g>}
    <Burst t={t} at={b[6] + 0.2} x={HPOS[0][0]} y={HPOS[0][1]} r0={14} r1={120} c={NEG} />
    {/* Claude lands (hit on the cue) */}
    {cl > 0 && <g>{glowPath(`M${xC},${lerp(top - 200, HY0, 0)} L${xC},${lerp(top - 200, HY0 + 10, cl)}`, POS, 5)}
      <Tx x={xC + 20} y={top - 120} s={SRC.claudeTxt} size={60} c={POS} a="start" w={500} /></g>}
    <Burst t={t} at={b[7] + 0.25} x={xC} y={HY0} r0={20} r1={260} c={POS} d={0.8} />
    {bt > 0 && <g><Big x={1680} y={470} s={sv ? SRC.pctileTxt : `${Math.round(75 * EIO(c01((t - b[8]) / Math.max(0.2, b[9] + 0.3 - b[8]))))}%`} size={160 * (1 + 0.08 * s2)} c={POS} o={bt} /><Pill x={1680} y={540} s="beaten" size={28} bg={POS} o={bt} /></g>}
    <Burst t={t} at={b[9] + 0.3} x={1680} y={420} r0={60} r1={280} c={POS} d={0.8} />
    {na > 0 && <g opacity={na}><rect x={xC} y={top - 30} width={HX(1.35) - xC} height={HY0 - top + 30} fill={NEG} opacity={0.06} /><Pill x={1680} y={620} s="not all" size={26} bg={NEG} /></g>}
  </SV><LogoAt slug="claude" t={t} at={b[7]} x={xC - 8} y={top - 230} h={60} /></>;
};

// ───────── plain · fisher: 1 in 4 (pure random search) vs 1 in 20 (the bar). b = [one, four, random, bar, twenty]
export const Odds: F = ({ t, b }) => {
  const L = { x: 560, y: 400, R: 150 }, Rr = { x: 1360, y: 400, R: 210 }; const e = rp(t, 0, 0.5); const lit = rp(t, b[0], 0.4, BK); const f4 = t >= b[1] + 0.2; const rs = rp(t, b[2], 0.4);
  const br = rp(t, b[3], 0.5); const n20 = Math.round(20 * c01((t - b[3] - 0.2) / Math.max(0.5, b[4] - b[3] - 0.4))); const tw = t >= b[4]; const fade = 1 - 0.55 * br;
  const roll = t > b[2] && t < b[2] + 1.2 ? Math.floor((t - b[2]) * 8) % 4 : 0;
  return <SV>
    <g opacity={fade}>
      <circle cx={L.x} cy={L.y} r={L.R} fill="none" stroke={W(0.35)} strokeWidth={1.4} opacity={e} />
      <TickRing cx={L.x} cy={L.y} r={L.R + 24} n={40} len={8} major={10} o={0.3} upto={e} rot={t * 0.1} />
      {lit > 0 && glowPath(arcD(L.x, L.y, L.R, -Math.PI / 2, -Math.PI / 2 + (Math.PI / 2) * lit), POS, 4)}
      {Array.from({ length: 4 }, (_, k) => { const a = -Math.PI / 2 + (k / 4) * Math.PI * 2 + Math.PI / 4; const on = k === roll && lit > 0; return <circle key={k} cx={L.x + L.R * Math.cos(a)} cy={L.y + L.R * Math.sin(a)} r={on ? 20 : 14} fill={on ? POS : "rgba(4,9,13,0.8)"} stroke={on ? POS : "#fff"} strokeWidth={2} opacity={rp(t, 0.1 + k * 0.1, 0.3)} />; })}
      <Big x={L.x} y={L.y + 320} s="1 in 4" size={110} c={POS} o={f4 ? 1 : 0} />
      <Burst t={t} at={b[1] + 0.2} x={L.x} y={L.y} r0={L.R} r1={L.R * 1.8} c={POS} />
      <Pill x={L.x} y={L.y} s="random search" size={22} o={rs} />
    </g>
    {br > 0 && <g opacity={br}>
      <circle cx={Rr.x} cy={Rr.y} r={Rr.R} fill="none" stroke={W(0.35)} strokeWidth={1.4} />
      <TickRing cx={Rr.x} cy={Rr.y} r={Rr.R + 24} n={100} len={8} major={5} o={0.3} rot={-t * 0.08} />
      {Array.from({ length: n20 }, (_, k) => { const a = -Math.PI / 2 + (k / 20) * Math.PI * 2; const on = k === 0 && tw; return <circle key={k} cx={Rr.x + Rr.R * Math.cos(a)} cy={Rr.y + Rr.R * Math.sin(a)} r={on ? 20 : 11} fill={on ? GOLD : "rgba(4,9,13,0.8)"} stroke={on ? GOLD : "#fff"} strokeWidth={2} />; })}
      {tw && glowPath(arcD(Rr.x, Rr.y, Rr.R, -Math.PI / 2 - Math.PI / 20, -Math.PI / 2 + Math.PI / 20), GOLD, 5)}
      <Big x={Rr.x} y={Rr.y + 380} s="1 in 20" size={110} c={GOLD} o={tw ? 1 : 0} />
      <Burst t={t} at={b[4]} x={Rr.x} y={Rr.y - Rr.R} r0={20} r1={200} c={GOLD} />
      <Pill x={Rr.x} y={Rr.y} s="the bar" size={26} bg={GOLD} />
    </g>}
  </SV>;
};

// ───────── fisher: Ronald Fisher, 1925, testing crops. b = [crops]
export const FisherHero: F = ({ t, b }) => <PersonHero slug="ronald-fisher" name="Ronald Fisher" role="1 in 20 · testing crops" year={`${SRC.fisherYear}`} t={t}>
  <svg width={640} height={170} style={{ marginTop: 28, overflow: "visible", opacity: rp(t, b[0], 0.5) }}>
    {Array.from({ length: 13 }, (_, k) => { const x = 20 + k * 48; const sw = 6 * Math.sin(t * 2 + k * 0.6); return <g key={k}><path d={`M${x},160 Q${x + sw / 2},100 ${x + sw},40`} fill="none" stroke={GOLD} strokeWidth={2} />{[0, 1, 2].map((j) => <ellipse key={j} cx={x + sw} cy={40 - j * 12} rx={4} ry={7} fill={GOLD} opacity={0.8} />)}</g>; })}
  </svg>
</PersonHero>;

// ───────── crop: Bitcoin is just a more volatile crop. b = [volatile]
export const Crop: F = ({ t, b }) => {
  const e = rp(t, 0, 0.5); const vo = rp(t, b[0], 0.6); const base = 800; const BTCK = 8;
  return <><SV>
    <line x1={180} x2={1740} y1={base} y2={base} stroke={W(0.4)} opacity={e} />
    {Array.from({ length: 13 }, (_, k) => { const x = 240 + k * 120; const isB = k === BTCK; const amp = isB ? lerp(30, 170, vo) : 16; const sw = amp * Math.sin(t * (isB ? 2.2 + 3 * vo : 1.6) + k * 0.7) + (isB ? amp * 0.35 * Math.sin(t * 7.3) : 0); const h = 430; const tipx = x + sw, tipy = base - h + Math.abs(sw) * 0.25;
      const d = `M${x},${base} Q${x + sw * 0.15},${base - h * 0.55} ${tipx},${tipy}`; const col = isB ? C.peach : GOLD;
      return <g key={k} opacity={e * rp(t, 0.05 + k * 0.03, 0.4)}>{isB ? glowPath(d, col, 3) : <path d={d} fill="none" stroke={col} strokeOpacity={0.75} strokeWidth={2} />}
        {!isB && [0, 1, 2, 3].map((j) => <ellipse key={j} cx={tipx - j * sw * 0.04} cy={tipy + j * 16} rx={5} ry={9} fill={GOLD} opacity={0.7} transform={`rotate(${sw * 0.2} ${tipx} ${tipy + j * 16})`} />)}
        {[0.3, 0.5, 0.7].map((u, j) => { const px = lerp(x, tipx, u * u), py = lerp(base, tipy, u); return <path key={j} d={`M${px},${py} q${(j % 2 ? -1 : 1) * 26},-14 ${(j % 2 ? -1 : 1) * 34},-38`} fill="none" stroke={col} strokeOpacity={0.5} strokeWidth={1.4} />; })}
        {isB && <circle cx={tipx} cy={tipy - 10} r={46} fill="none" stroke={C.peach} strokeOpacity={0.6} />}
      </g>; })}
    <Pill x={240 + BTCK * 120} y={base + 50} s="volatile" size={24} bg={C.peach} o={vo} />
  </SV>{(() => { const x = 240 + BTCK * 120; const amp = lerp(30, 170, vo); const sw = amp * Math.sin(t * (2.2 + 3 * vo) + BTCK * 0.7) + amp * 0.35 * Math.sin(t * 7.3); return <LogoAt slug="bitcoin" t={t} at={0.1} x={x + sw} y={800 - 430 + Math.abs(sw) * 0.25 - 10} h={60} />; })()}</>;
};

// ───────── dice: the smartest model I can rent did a bit better than a dice cup with patience. b = [smartest, better, dice, patience]
const PIPS: Record<number, [number, number][]> = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
const Die: React.FC<{ x: number; y: number; s: number; rot: number; v: number; o: number }> = ({ x, y, s, rot, v, o }) => <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
  <rect x={-s / 2} y={-s / 2} width={s} height={s} rx={s * 0.2} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.2} />
  {PIPS[v].map(([a, c], k) => <circle key={k} cx={a * s * 0.26} cy={c * s * 0.26} r={s * 0.08} fill={C.peach} />)}</g>;
export const DiceCup: F = ({ t, b }) => {
  const cx = 1180, cy = 430; const sm = rp(t, b[0], 0.5); const bt = rp(t, b[1], 0.4); const dc = rp(t, b[2], 0.4); const pa = c01((t - b[3]) / 1.6);
  const shake = 9 * Math.sin(t * 22) * (dc > 0 ? 1 : 0.4); const pour = rp(t, b[2] + 0.1, 0.6, EIO);
  return <><SV>
    {/* patience: a ring of throws filling up */}
    <TickRing cx={cx} cy={cy} r={300} n={100} len={12} major={10} o={0.25} upto={1} rot={0} />
    <TickRing cx={cx} cy={cy} r={300} n={100} len={12} major={10} o={0.9} c={C.peach} upto={pa} rot={0} />
    {pa > 0 && <Pill x={cx} y={cy + 380} s="patience" size={26} bg={C.peach} o={rp(t, b[3], 0.4)} />}
    <g transform={`translate(${cx + shake * (1 - pour)},${cy - 40}) rotate(${-8 + shake * 0.4 - 70 * pour})`}>
      {glowPath("M-110,-120 L110,-120 L80,140 L-80,140 Z", "#fff", 2.4)}
      <ellipse cx={0} cy={-120} rx={110} ry={20} fill="none" stroke={W(0.6)} strokeWidth={1.6} />
      {[0, 1, 2].map((k) => <line key={k} x1={-96 + k * 8} x2={96 - k * 8} y1={-60 + k * 60} y2={-60 + k * 60} stroke={W(0.18)} />)}
    </g>
    {[3, 5, 6].map((v, k) => { const q = rng(k * 7919 + 77); q(); const fx = cx - 150 - k * 70 + 10 * q(), fy = cy + 180 + 30 * q(); const p = rp(t, b[2] + 0.2 + k * 0.1, 0.6, EIO);
      return <Die key={k} x={lerp(cx - 120, fx, p)} y={lerp(cy - 140, fy, p) - Math.sin(p * Math.PI) * 120} s={64} rot={360 * p * (k % 2 ? -1 : 1) + 15 * k} v={t > b[2] + 1 ? v : 1 + (Math.floor(t * 12 + k * 3) % 6)} o={p > 0 ? 1 : 0} />; })}
    <g opacity={bt}><Tx x={720} y={450} s=">" size={110} c={W(0.75)} w={300} /><Pill x={720} y={520} s="a bit" size={24} /></g>
  </SV><LogoAt slug="claude" t={t} at={b[0]} x={420} y={420} h={130} /></>;
};
