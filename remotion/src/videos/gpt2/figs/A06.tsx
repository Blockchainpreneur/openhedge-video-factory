// 06_results — native 1920×1080 figures
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, rng, fmt, Tag, EIO, LILAC, TEAL, GOLD } from "../hooks";
import { SRC } from "../data";
import { Svg, L, Big, P, arc, wedge, lg, sup, W, gauss, draw, LogAxisX, LIN, PARAMS, SIZE_COL, SIZE_LAB } from "./A05";

type F = { t: number; b?: number[] };

// 1 · The vault opens; tiny vs counting: two entropy rings that coincide
export const VaultTie: React.FC<F> = ({ t, b = [2.05] }) => {
  const cx = 660, cy = 480, R = 250; const spin = (1 - rp(t, 0, 1.6, EIO)) * Math.PI * 3; const open = rp(t, 1.3, 0.6, EIO); const tie = rp(t, b[0], 0.8, EIO);
  const r1 = R * (SRC.tiny / 3.9), r2 = R * (SRC.counting / 3.9);
  return <Svg>
    <g transform={`rotate(${(spin * 180) / Math.PI} ${cx} ${cy})`} opacity={1 - tie * 0.75}>
      {Array.from({ length: 100 }, (_, i) => { const a = (i / 100) * Math.PI * 2; const [x1, y1] = P(a, R + 40, cx, cy), [x2, y2] = P(a, R + (i % 10 ? 52 : 70), cx, cy); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={W(i % 10 ? 0.3 : 0.8)} strokeWidth={i % 10 ? 1.2 : 2.5} />; })}
      {Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2 - Math.PI / 2; const [x, y] = P(a, R + 100, cx, cy); return <L key={i} x={x} y={y + 9} s={String(i * 10)} size={24} />; })}
    </g>
    <path d={`M${cx},${cy - R - 34} l-14,-26 l28,0 Z`} fill={C.peach} />
    <path d={arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + open * Math.PI * 2 - 0.001)} fill="none" stroke={C.peach} strokeWidth={14} opacity={1 - tie * 0.6} />
    <g opacity={tie}><circle cx={cx} cy={cy} r={r2} fill="none" stroke={W(0.95)} strokeWidth={6} /><circle cx={cx} cy={cy} r={r1} fill="none" stroke={TEAL} strokeWidth={3} strokeDasharray="10 8" />
      <L x={cx} y={cy - 10} s="H" c="#fff" size={60} /><L x={cx} y={cy + 40} s="bits / min" size={26} /></g>
    <Tag x={cx} y={cy + R + 140} s="2026" size={30} o={open * (1 - tie)} />
    <g opacity={tie}><Tag x={1200} y={300} s="tiny" bg={TEAL} size={28} /><Big x={1290} y={330} s={fmt(SRC.tiny * rp(t, b[0], 1.0, EIO) || 0, 4)} size={110} c={TEAL} />
      <Tag x={1200} y={520} s="count" size={28} /><Big x={1290} y={550} s={fmt(SRC.counting * rp(t, b[0] + 0.2, 1.0, EIO) || 0, 4)} size={110} /></g>
    <L x={1290} y={680} s="Δ = 0.0003" c={C.peach} size={44} a="start" o={rp(t, b[0] + 1.3)} />
  </Svg>;
};

// 2 · Decimal magnifier: three nested number lines, each ×10 finer — the gap appears only in the 4th decimal
export const DecLens: React.FC<F> = ({ t }) => {
  const x0 = 300, x1 = 1400; const lv = [[3.8, 3.9, 0.01], [3.86, 3.87, 0.001], [3.864, 3.865, 0.0001]]; const ys = [240, 480, 720];
  const vals = [SRC.tiny, SRC.counting]; const cols = [TEAL, "#fff"];
  return <Svg>
    {lv.map(([a, b2, st], k) => { const e = rp(t, 0.1 + k * 0.7, 0.6, EIO); const X = (v: number) => x0 + ((v - a) / (b2 - a)) * (x1 - x0); const y = ys[k]; const n = Math.round((b2 - a) / st);
      const nx = k < 2 ? lv[k + 1] : null;
      return <g key={k} opacity={e}>
        <line x1={x0} x2={lerp(x0, x1, e)} y1={y} y2={y} stroke={W(0.5)} strokeWidth={2} />
        {Array.from({ length: n + 1 }, (_, i) => <line key={i} x1={X(a + i * st)} x2={X(a + i * st)} y1={y} y2={y + (i % 5 === 0 ? 18 : 9)} stroke={W(0.6)} />)}
        <L x={x0} y={y + 52} s={fmt(a, k + 2)} size={26} /><L x={x1} y={y + 52} s={fmt(b2, k + 2)} size={26} />
        {vals.map((v, j) => <g key={j}><circle cx={X(v)} cy={y - 4} r={k === 2 ? 14 : 11} fill={cols[j]} opacity={j === 0 ? 1 : 0.85} />{k === 2 && <L x={X(v)} y={y - 34} s={fmt(v, 4)} c={cols[j]} size={34} />}</g>)}
        {nx && <path d={`M${X(nx[0])},${y + 24} L${x0},${ys[k + 1] - 30} M${X(nx[1])},${y + 24} L${x1},${ys[k + 1] - 30}`} stroke={C.peach} strokeOpacity={0.35 * rp(t, 0.5 + k * 0.7, 0.5)} strokeDasharray="4 6" fill="none" />}
        {nx && <rect x={X(nx[0]) - 4} y={y - 26} width={X(nx[1]) - X(nx[0]) + 8} height={50} rx={8} fill="none" stroke={C.peach} strokeWidth={2} opacity={rp(t, 0.4 + k * 0.7, 0.4)} />}
        <L x={x1 + 60} y={y + 10} s={`×${Math.pow(10, k)}`} size={30} c={C.peach} a="start" o={k ? 1 : 0} />
      </g>; })}
    <g opacity={rp(t, 1.9, 0.5)}><Big x={1560} y={500} s="0.0003" c={C.peach} size={96} /><L x={1566} y={556} s="4th decimal" a="start" size={28} /></g>
  </Svg>;
};

// 3 · What it learned fits in a few lines: a weight matrix whose singular values collapse after three (M ≈ Σ σᵢ uᵢ vᵢᵀ)
export const LowRank: React.FC<F> = ({ t, b = [2.87] }) => {
  const n = 20, cs = 22, x0 = 200, y0 = 260; const q = rng(12); const U = [0, 1, 2].map(() => Array.from({ length: n }, () => gauss(q) * 0.45)); const V = [0, 1, 2].map(() => Array.from({ length: n }, () => gauss(q) * 0.45)); const S = [1.6, 1.0, 0.6];
  const noise = Array.from({ length: n * n }, () => gauss(q) * 0.06); const M = (i: number, j: number) => S.reduce((a, s, k) => a + s * U[k][i] * V[k][j], 0) + noise[i * n + j];
  const fill = rp(t, 0, 0.9, LIN) * n; const sv = rp(t, 1.0, 1.0, EIO); const dec = rp(t, b[0], 1.0, EIO); const sig = [10, 6.3, 3.8, ...Array.from({ length: 17 }, (_, i) => 0.55 * Math.exp(-i * 0.08))];
  const cell = (v: number) => ({ fill: v >= 0 ? POS : NEG, opacity: Math.min(1, Math.abs(v) * 1.4) });
  return <Svg>
    {Array.from({ length: n }, (_, i) => i < fill ? Array.from({ length: n }, (_, j) => { const c = cell(M(i, j)); return <rect key={`${i}-${j}`} x={x0 + j * cs} y={y0 + i * cs} width={cs - 2} height={cs - 2} rx={2} fill={c.fill} opacity={c.opacity * (1 - dec * 0.55)} />; }) : null)}
    <L x={x0 + (n * cs) / 2} y={y0 - 30} s="133,952 weights" size={28} c="#fff" o={rp(t, 0.2)} />
    <g opacity={sv * (1 - dec)}>{sig.map((s, i) => <rect key={i} x={760 + i * 34} y={720 - s * 46 * sv} width={24} height={s * 46 * sv} rx={4} fill={i < 3 ? C.peach : W(0.35)} />)}
      <line x1={750} x2={1450} y1={722} y2={722} stroke={W(0.4)} /><L x={760} y={770} s="σ₁ σ₂ σ₃" size={28} c={C.peach} a="start" /><L x={1450} y={770} s="singular values" size={26} a="end" /></g>
    <g opacity={dec}>{[0, 1, 2].map((k) => { const bx = 800 + k * 330, by = 300; const s2 = 11;
      return <g key={k} opacity={rp(t, b[0] + k * 0.3, 0.5)}>
        {U[k].map((v, i) => { const c = cell(v * 2); return <rect key={`u${i}`} x={bx} y={by + 30 + i * s2} width={s2 - 1} height={s2 - 1} fill={c.fill} opacity={c.opacity} />; })}
        {V[k].map((v, j) => { const c = cell(v * 2); return <rect key={`v${j}`} x={bx + 30 + j * s2} y={by} width={s2 - 1} height={s2 - 1} fill={c.fill} opacity={c.opacity} />; })}
        {Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => { const c = cell(S[k] * U[k][i] * V[k][j] * 3); return <rect key={`${i}-${j}`} x={bx + 30 + j * s2} y={by + 30 + i * s2} width={s2 - 1} height={s2 - 1} fill={c.fill} opacity={c.opacity * 0.9} />; }))}
        <L x={bx + 30 + (n * s2) / 2} y={by + 30 + n * s2 + 50} s={`σ${"₁₂₃"[k]} u${"₁₂₃"[k]} v${"₁₂₃"[k]}ᵀ`} size={30} c="#fff" />
        {k < 2 && <L x={bx + 30 + n * s2 + 40} y={by + 30 + (n * s2) / 2 + 14} s="+" size={50} c={C.peach} />}</g>; })}
      <L x={x0 + n * cs + 50} y={y0 + (n * cs) / 2 + 16} s="≈" size={70} c={C.peach} /></g>
  </Svg>;
};

const GAIN = SRC.vsCounting; const GAIN_DRAW = [0, 1.4, 1.6, 1.57]; // large is "slightly worse" than medium: drawn just below, labelled with the reported 1.6%
// 4 · Bigger does better — barely: the y-axis has to shrink 50× before the gain is visible
export const Rescale: React.FC<F> = ({ t, b = [1.88] }) => {
  const x0 = 320, x1 = 1300, yB = 800, yT = 220; const X = (p: number) => x0 + ((lg(p) - 5) / 3) * (x1 - x0); const zoom = rp(t, b[0], 1.0, EIO); const top = lerp(100, 2, zoom);
  const Y = (v: number) => yB - (v / top) * (yB - yT); const ticks = zoom < 0.5 ? [0, 25, 50, 75, 100] : [0, 0.5, 1, 1.5, 2];
  const pts = PARAMS.map((p, i) => [X(p), Y(GAIN_DRAW[i] * rp(t, 0.4 + i * 0.15, 0.6, EIO))] as const);
  return <Svg>
    <g opacity={rp(t, 0, 0.5)}><LogAxisX x0={x0} x1={x1} y={yB} d0={5} d1={8} /><line x1={x0} x2={x0} y1={yB} y2={yT - 20} stroke={W(0.45)} />
      {ticks.map((v) => { const yy = Y(v); return yy >= yT - 5 ? <g key={v}><line x1={x0 - 10} x2={x1} y1={yy} y2={yy} stroke={W(v ? 0.1 : 0.4)} strokeDasharray={v ? "2 10" : undefined} /><L x={x0 - 20} y={yy + 9} s={`${v}%`} a="end" size={26} /></g> : null; })}
      <L x={x0 - 20} y={yT - 50} s="error below counting" a="start" size={26} /></g>
    <path d={smoothPath(pts)} fill="none" stroke={C.peach} strokeWidth={4} />
    {pts.map((p, i) => <g key={i}><circle cx={p[0]} cy={p[1]} r={11} fill={SIZE_COL[i]} /><L x={p[0]} y={yB + 80} s={SIZE_LAB[i]} c={SIZE_COL[i]} size={26} o={rp(t, 0.3 + i * 0.1)} />
      <L x={p[0]} y={p[1] - 26} s={`${fmt(GAIN[i], 1)}%`} c="#fff" size={30} o={rp(t, b[0] + 0.9 + i * 0.1)} /></g>)}
    <Big x={1420} y={460} s={`0–${fmt(top, 0)}%`} size={96} c={zoom > 0.5 ? C.peach : "#fff"} />
    <L x={1426} y={520} s="y-axis" a="start" size={28} />
    <L x={1426} y={620} s="÷ 50" a="start" size={56} c={C.peach} o={zoom} />
  </Svg>;
};

// 5 · −1.6%: the medium model's error disc sits inside the counting rule's; the difference is a hairline annulus (magnified)
export const Annulus: React.FC<F> = ({ t }) => {
  const cx = 620, cy = 500, R = 330, r = R * Math.sqrt(1 - 0.016); const o = rp(t, 0, 0.8, EIO); const sh = rp(t, 0.7, 1.0, EIO); const ri = lerp(R, r, sh); const mag = rp(t, 1.8, 0.7, EIO);
  const ang = -0.6; const [mx, my] = P(ang, R - 2, cx, cy); const lx = 1250, ly = 340, LR = 170, k = 24;
  return <Svg>
    {draw(arc(cx, cy, R, -Math.PI / 2, Math.PI * 1.5 - 0.001), o, "#fff", 3)}
    <circle cx={cx} cy={cy} r={ri} fill={C.peach} fillOpacity={0.12 * sh} stroke={C.peach} strokeWidth={2} opacity={sh} />
    <path d={`${arc(cx, cy, R, 0, Math.PI * 2 - 0.0001)} ${arc(cx, cy, ri, Math.PI * 2 - 0.0001, 0)}`} fill={POS} fillOpacity={0.9 * sh} fillRule="evenodd" />
    <L x={cx} y={cy - 10} s="counting rule" size={28} o={o * (1 - mag * 0.6)} /><L x={cx} y={cy + 30} s="area = error" size={24} o={o * 0.7} />
    <g opacity={mag}><circle cx={mx} cy={my} r={20} fill="none" stroke="#fff" strokeWidth={2.5} /><line x1={mx + 16} y1={my - 12} x2={lx - LR * 0.8} y2={ly + LR * 0.5} stroke={W(0.5)} />
      <clipPath id="anC"><circle cx={lx} cy={ly} r={LR} /></clipPath><circle cx={lx} cy={ly} r={LR} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={3} />
      <g clipPath="url(#anC)"><g transform={`translate(${lx},${ly}) scale(${k}) translate(${-mx},${-my})`}>
        <circle cx={cx} cy={cy} r={R} fill={POS} /><circle cx={cx} cy={cy} r={r} fill="#2a2420" /><circle cx={cx} cy={cy} r={r} fill={C.peach} fillOpacity={0.35} /></g></g>
      <L x={lx} y={ly + LR + 46} s={`×${k}`} size={28} c="#fff" /></g>
    <Big x={1120} y={800} s="−1.6%" size={150} c={POS} o={rp(t, 2.5, 0.5)} />
    <L x={1126} y={856} s="medium vs counting" a="start" size={30} c={C.peach} o={rp(t, 2.7)} />
  </Svg>;
};

// 6 · Slope of gain per decade of parameters: steep, shallow, then below zero
export const SlopeDecay: React.FC<F> = ({ t, b = [3.85] }) => {
  const x0 = 300, x1 = 1300, yB = 790, yT = 250; const X = (p: number) => x0 + ((lg(p) - 5) / 2.6) * (x1 - x0); const Y = (v: number) => yB - (v / 2) * (yB - yT);
  const pts = PARAMS.map((p, i) => [X(p), Y(GAIN_DRAW[i])] as const); const br = rp(t, 0.3, 0.8, EIO); const segs = ["+1.7%", "+0.3%", "< 0"]; const mag = rp(t, b[0], 0.6, EIO);
  return <Svg>
    <g opacity={rp(t, 0, 0.5)}><LogAxisX x0={x0} x1={x1} y={yB} d0={5} d1={7.6} lab={false} sub={false} />{[0, 1, 2].map((v) => <g key={v}><line x1={x0} x2={x1} y1={Y(v)} y2={Y(v)} stroke={W(v ? 0.1 : 0.35)} strokeDasharray={v ? "2 10" : undefined} /><L x={x0 - 18} y={Y(v) + 9} s={`${v}%`} a="end" size={26} /></g>)}</g>
    <g opacity={br}><path d={`M${pts[0][0]},${yB + 60} L${pts[0][0]},${yB + 76} L${lerp(pts[0][0], pts[3][0], br)},${yB + 76} L${lerp(pts[0][0], pts[3][0], br)},${yB + 60}`} fill="none" stroke={GOLD} strokeWidth={2.5} /><L x={(pts[0][0] + pts[3][0]) / 2} y={yB + 116} s="×190 parameters" c={GOLD} size={30} /></g>
    {pts.slice(0, 3).map((p, i) => { const q2 = pts[i + 1]; const e = rp(t, 0.9 + i * 0.6, 0.6, EIO); const a = Math.atan2(q2[1] - p[1], q2[0] - p[0]); const rr = 90;
      return <g key={i} opacity={e}>{draw(`M${p[0]},${p[1]} L${q2[0]},${q2[1]}`, e, i === 2 ? NEG : C.peach, 4)}
        <line x1={p[0]} x2={p[0] + rr + 30} y1={p[1]} y2={p[1]} stroke={W(0.35)} strokeDasharray="4 5" />
        <path d={arc(p[0], p[1], rr, 0, a)} fill="none" stroke={i === 2 ? NEG : "#fff"} strokeWidth={2.5} />
        <L x={i === 0 ? (p[0] + q2[0]) / 2 + 30 : (p[0] + q2[0]) / 2} y={(p[1] + q2[1]) / 2 + (i === 0 ? 40 : 56)} s={`${segs[i]} / decade`} c={i === 2 ? NEG : "#fff"} size={28} a={i === 0 ? "start" : "middle"} /></g>; })}
    {pts.map((p, i) => <g key={i}><circle cx={p[0]} cy={p[1]} r={11} fill={SIZE_COL[i]} /><L x={p[0]} y={yB + 44} s={SIZE_LAB[i]} c={SIZE_COL[i]} size={26} /></g>)}
    <g opacity={mag}><circle cx={pts[3][0]} cy={pts[3][1]} r={70} fill="none" stroke="#fff" strokeWidth={3} /><line x1={pts[3][0] + 50} y1={pts[3][1] - 50} x2={1480} y2={300} stroke={W(0.5)} />
      <Big x={1460} y={400} s="large < medium" size={64} c={NEG} /><L x={1466} y={450} s="slightly worse" a="start" size={28} /></g>
  </Svg>;
};

// 7 · Both years: the gain curve peaks at the medium model in 2025 and in 2026
export const BothYears: React.FC<F> = ({ t }) => {
  const x0 = 380, x1 = 1460; const X = (p: number) => x0 + ((lg(p) - 5) / 2.6) * (x1 - x0); const xm = X(PARAMS[2]);
  const row = (yb: number, col: string, year: string, k: number, sh: number) => { const e = rp(t, 0.2 + k * 0.5, 0.9, EIO); const pts = PARAMS.map((p, i) => [X(p), yb - [0, 0.82, 1, 0.97][i] * sh] as const);
    return <g opacity={rp(t, 0.1 + k * 0.5)}><line x1={x0} x2={x1} y1={yb} y2={yb} stroke={W(0.3)} />{draw(smoothPath(pts), e, col, 4)}{pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={9} fill={SIZE_COL[i]} opacity={c01(e * 4 - i)} />)}<Tag x={x0 - 110} y={yb - sh / 2} s={year} bg={col} size={30} /></g>; };
  return <Svg>
    {row(470, LILAC, "2025", 0, 210)}{row(830, C.peach, "2026", 1, 210)}
    <g opacity={rp(t, 1.6, 0.6)}><line x1={xm} x2={xm} y1={180} y2={860} stroke="#fff" strokeWidth={2.5} strokeDasharray="6 7" /><Tag x={xm} y={170} s="argmax = medium" size={28} /></g>
    {PARAMS.map((p, i) => <L key={i} x={X(p)} y={890} s={SIZE_LAB[i]} c={SIZE_COL[i]} size={24} o={0.8} />)}
  </Svg>;
};

// 8 · Inside training: the training error keeps falling, the unseen error flattens
const trainE = (x: number) => 0.25 + 0.75 * Math.exp(-x * 0.32); const testE = (x: number) => 0.52 + 0.48 * Math.exp(-x * 0.55) + 0.012 * Math.max(0, x - 6) ** 1.3;
export const Curves: React.FC<F> = ({ t, b = [1.88, 4.18] }) => {
  const x0 = 300, x1 = 1380, yB = 820, yT = 220; const X = (e: number) => x0 + (e / 12) * (x1 - x0); const Y = (v: number) => yB - v * (yB - yT);
  const tr = rp(t, b[0], 1.6, EIO), te = rp(t, b[1], 1.6, EIO); const pt = (f: (x: number) => number) => Array.from({ length: 61 }, (_, i) => [X(i / 5), Y(f(i / 5))] as const);
  const ball = c01(t / 1.8) * 12;
  return <Svg>
    <g opacity={rp(t, 0, 0.6)}><line x1={x0} x2={x1} y1={yB} y2={yB} stroke={W(0.45)} /><line x1={x0} x2={x0} y1={yB} y2={yT - 20} stroke={W(0.45)} />
      {Array.from({ length: 13 }, (_, i) => <line key={i} x1={X(i)} x2={X(i)} y1={yB} y2={yB + 12} stroke={W(0.5)} />)}<L x={x1} y={yB + 50} s="passes over the data" a="end" size={26} /><L x={x0 - 20} y={yT} s="error" a="end" size={26} /></g>
    <circle cx={X(ball)} cy={yB} r={8} fill="#fff" opacity={1 - tr} />
    {draw(smoothPath(pt(trainE)), tr, TEAL, 4.5)}{draw(smoothPath(pt(testE)), te, C.peach, 4.5)}
    <L x={X(12) + 20} y={Y(trainE(12)) + 10} s="train" c={TEAL} size={32} a="start" o={rp(t, b[0] + 1.3)} />
    <L x={X(12) + 20} y={Y(testE(12)) + 10} s="unseen" c={C.peach} size={32} a="start" o={rp(t, b[1] + 1.3)} />
    <path d={`${smoothPath(pt(testE).slice(30))} L${X(12)},${Y(trainE(12))} ${pt(trainE).slice(30).reverse().map((p) => `L${p[0]},${p[1]}`).join(" ")} Z`} fill={NEG} opacity={0.16 * rp(t, b[1] + 1.6, 0.6)} />
    <L x={X(9)} y={(Y(testE(9)) + Y(trainE(9))) / 2 + 10} s="gap" c={NEG} size={30} o={rp(t, b[1] + 1.9)} />
  </Svg>;
};

// 9 · Memorising: after pass 6 the fit bends through every training point (2020–24) and misses the unseen ones
export const Overfit: React.FC<F> = ({ t, b = [2.12] }) => {
  const x0 = 220, x1 = 1460, ym = 520; const q = rng(66); const f = (x: number) => Math.sin(x * 4.2) * 0.35 + x * 0.4;
  const tx = Array.from({ length: 15 }, (_, i) => (i + 0.3 + q() * 0.4) / 15); const ty = tx.map((x) => f(x) + gauss(q) * 0.16); const ux = Array.from({ length: 7 }, (_, i) => (i + 0.6) / 7.3); const uy = ux.map((x) => f(x) + gauss(q) * 0.16);
  const wv = 0.022; const mem = rp(t, b[0], 1.4, EIO); const g = (x: number) => f(x) + mem * tx.reduce((a, xi, i) => a + (ty[i] - f(xi)) * Math.exp(-((x - xi) ** 2) / (2 * wv * wv)), 0);
  const X = (x: number) => x0 + x * (x1 - x0), Y = (v: number) => ym - (v - 0.2) * 420; const un = rp(t, b[0] + 2.2, 0.8, EIO);
  return <Svg>
    <line x1={x0} x2={x1} y1={820} y2={820} stroke={W(0.3)} />
    <path d={smoothPath(Array.from({ length: 300 }, (_, i) => [X(i / 299), Y(g(i / 299))] as const))} fill="none" stroke={mem > 0.3 ? NEG : "#fff"} strokeWidth={3.5} opacity={rp(t, 0.1, 0.6)} />
    {tx.map((x, i) => <circle key={i} cx={X(x)} cy={Y(ty[i])} r={10} fill={TEAL} opacity={rp(t, 0.05 + i * 0.03)} />)}
    {ux.map((x, i) => <g key={i} opacity={un}><line x1={X(x)} x2={X(x)} y1={Y(uy[i])} y2={Y(g(x))} stroke={C.peach} strokeWidth={2.5} strokeDasharray="4 4" /><rect x={X(x) - 10} y={Y(uy[i]) - 10} width={20} height={20} rx={3} fill={C.peach} transform={`rotate(45 ${X(x)} ${Y(uy[i])})`} /></g>)}
    <Tag x={330} y={180} s="after pass 6" size={30} o={rp(t, 0.2)} />
    <g opacity={rp(t, 0.4)}><circle cx={X(0.02)} cy={880} r={9} fill={TEAL} /><L x={X(0.02) + 22} y={889} s="2020 – 2024 · seen" a="start" size={28} c={TEAL} /></g>
    <g opacity={un}><rect x={X(0.45) - 9} y={871} width={18} height={18} rx={3} fill={C.peach} transform={`rotate(45 ${X(0.45)} 880)`} /><L x={X(0.45) + 22} y={889} s="unseen" a="start" size={28} c={C.peach} /></g>
    <L x={1520} y={420} s="fit → memorize" c="#fff" size={36} a="start" o={rp(t, b[0])} />
    <L x={1520} y={480} s="train error → 0" c={TEAL} size={30} a="start" o={rp(t, b[0] + 0.8)} />
    <L x={1520} y={530} s="unseen error ↑" c={C.peach} size={30} a="start" o={un} />
  </Svg>;
};

// 10 · Data-limited scaling: repeated data saturates — D′ = U + U·R*(1 − e^(−R/R*))
export const Repeat: React.FC<F> = ({ t, b = [3.65] }) => {
  const x0 = 300, x1 = 1300, yB = 820, yT = 200, Rs = 15.4; const E = 40; const X = (e: number) => x0 + (e / E) * (x1 - x0); const Y = (d: number) => yB - (d / E) * (yB - yT) * 1.0;
  const eff = (e: number) => 1 + Rs * (1 - Math.exp(-(e - 1) / Rs)); const dr = rp(t, 0.4, 1.8, EIO); const hi = rp(t, b[0], 0.7, EIO);
  return <Svg>
    <g opacity={rp(t, 0, 0.5)}><line x1={x0} x2={x1} y1={yB} y2={yB} stroke={W(0.45)} /><line x1={x0} x2={x0} y1={yB} y2={yT - 10} stroke={W(0.45)} />
      {[1, 10, 20, 30, 40].map((e) => <g key={e}><line x1={X(e)} x2={X(e)} y1={yB} y2={yB + 12} stroke={W(0.5)} /><L x={X(e)} y={yB + 46} s={`${e}`} size={26} /></g>)}<L x={x1} y={yB + 90} s="epochs" a="end" size={26} /><L x={x0 - 20} y={yT} s="useful data" a="end" size={26} /></g>
    {draw(`M${X(1)},${Y(1)} L${X(E)},${Y(E)}`, dr, W(0.5), 2.5, { strokeDasharray: undefined })}
    <L x={X(28)} y={Y(28) - 20} s="fresh data" size={28} c={W(0.7)} o={dr} />
    {draw(smoothPath(Array.from({ length: 80 }, (_, i) => { const e = 1 + (i / 79) * (E - 1); return [X(e), Y(eff(e))] as const; })), dr, C.peach, 4.5)}
    <line x1={x0} x2={x1} y1={Y(1 + Rs)} y2={Y(1 + Rs)} stroke={C.peach} strokeDasharray="5 7" opacity={0.5 * dr} />
    <g opacity={hi}><rect x={X(1)} y={yT} width={X(4) - X(1)} height={yB - yT} fill={POS} opacity={0.12} /><L x={(X(1) + X(4)) / 2} y={yT - 16} s="1–4" c={POS} size={32} /></g>
    <L x={1380} y={330} s="D′ = U + U·R*(1 − e^(−R/R*))" c="#fff" size={34} a="start" o={rp(t, 0.6)} />
    <L x={1380} y={390} s="R = repeats" a="start" size={26} o={rp(t, 0.9)} />
    <Big x={1380} y={560} s="≈ fresh" size={96} c={POS} o={hi} />
  </Svg>;
};

// 11 · Each extra pass costs the same compute; the part that still teaches decays as e^(−k/R*)
export const NoiseTax: React.FC<F> = ({ t }) => {
  const n = 16, x0 = 300, w = 58, yB = 800, H = 500; const Rs = 4;
  return <Svg>
    {Array.from({ length: n }, (_, k) => { const e = rp(t, 0.1 + k * 0.1, 0.4, EIO); const v = Math.exp(-k / Rs); const x = x0 + k * (w + 8);
      return <g key={k} opacity={e}><rect x={x} y={yB - H * e} width={w} height={H * e * (1 - v)} rx={4} fill={NEG} opacity={0.55} /><rect x={x} y={yB - H * v * e} width={w} height={H * v * e} rx={4} fill={POS} opacity={0.9} /></g>; })}
    <line x1={x0 - 10} x2={x0 + n * (w + 8)} y1={yB + 4} y2={yB + 4} stroke={W(0.5)} />
    <L x={x0} y={yB + 46} s="pass 1" a="start" size={26} /><L x={x0 + n * (w + 8) - 8} y={yB + 46} s={`pass ${n}`} a="end" size={26} />
    <g opacity={rp(t, 1.3)}><circle cx={1480} cy={420} r={12} fill={POS} /><L x={1504} y={430} s="learning" a="start" size={32} c={POS} /><circle cx={1480} cy={490} r={12} fill={NEG} /><L x={1504} y={500} s="memorizing noise" a="start" size={32} c={NEG} /></g>
    <L x={1460} y={640} s="same compute / pass" a="start" size={28} o={rp(t, 1.8)} />
    <L x={x0} y={yB - H - 30} s="compute" a="start" size={26} o={rp(t, 0.3)} />
  </Svg>;
};

// 12 · Plateau: the tangent to gain(log N) turns flat near 5M parameters
export const Plateau: React.FC<F> = ({ t }) => {
  const x0 = 300, x1 = 1300, yB = 780, yT = 260; const X = (d: number) => x0 + ((d - 5) / 2.6) * (x1 - x0); const g = (d: number) => 1.6 * (1 - Math.exp(-(d - 5.0) * 2.2)) - 0.03 * Math.max(0, d - 6.7) ** 2; const Y = (v: number) => yB - (v / 2) * (yB - yT);
  const dr = rp(t, 0.1, 0.9, EIO); const s = lerp(5.15, 7.4, rp(t, 0.6, 2.2, EIO)); const dg = (g(s + 0.01) - g(s - 0.01)) / 0.02; const sx = X(s), sy = Y(g(s)); const kpx = (dg / 2) * (yB - yT) / ((x1 - x0) / 2.6); const len = 230;
  const d5 = lg(5e6);
  return <Svg>
    <g opacity={rp(t, 0, 0.5)}><LogAxisX x0={x0} x1={x1} y={yB} d0={5} d1={7.6} sub={false} /><line x1={x0} x2={x0} y1={yB} y2={yT - 20} stroke={W(0.45)} /><L x={x0 - 20} y={yT} s="gain" a="end" size={26} /></g>
    {draw(smoothPath(Array.from({ length: 60 }, (_, i) => { const d = 5 + (i / 59) * 2.6; return [X(d), Y(g(d))] as const; })), dr, C.peach, 4)}
    <line x1={sx - len} x2={sx + len} y1={sy + kpx * len} y2={sy - kpx * len} stroke="#fff" strokeWidth={3} opacity={rp(t, 0.6)} />
    <circle cx={sx} cy={sy} r={12} fill="#fff" opacity={rp(t, 0.6)} />
    <L x={sx} y={sy + 60} s="tangent" c="#fff" size={28} o={rp(t, 0.7)} />
    <g opacity={rp(t, 2.0)}><line x1={X(d5)} x2={X(d5)} y1={yB} y2={yT - 10} stroke={GOLD} strokeWidth={2.5} strokeDasharray="6 7" /><Tag x={X(d5)} y={yT - 30} s="≈ 5M" bg={GOLD} size={30} /></g>
    <L x={1380} y={600} s="∂ gain / ∂ log N → 0" c="#fff" size={40} a="start" o={rp(t, 1.0)} />
  </Svg>;
};

// 13 · A coincidence: two signals phase-lock — a Lissajous figure collapsing to the diagonal
export const Lissajous: React.FC<F> = ({ t }) => {
  const cx = 760, cy = 500, A = 300; const m = rp(t, 0.6, 2.4, EIO); const a = lerp(3, 1, m), bb = lerp(2, 1, m), ph = lerp(Math.PI / 2, 0, m) + t * 0.0;
  const pts = Array.from({ length: 600 }, (_, i) => { const s = (i / 599) * Math.PI * 2 * 2; return [cx + A * Math.sin(a * s + ph), cy - A * Math.sin(bb * s)] as const; });
  return <Svg>
    <rect x={cx - A} y={cy - A} width={2 * A} height={2 * A} fill="none" stroke={W(0.15)} />
    <line x1={cx - A - 30} x2={cx + A + 30} y1={cy} y2={cy} stroke={W(0.2)} /><line x1={cx} x2={cx} y1={cy - A - 30} y2={cy + A + 30} stroke={W(0.2)} />
    <path d={pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ")} fill="none" stroke={C.peach} strokeWidth={3} opacity={rp(t, 0, 0.6)} />
    <L x={cx} y={cy + A + 70} s="speech" c={TEAL} size={32} /><L x={cx - A - 40} y={cy + 10} s="markets" c={GOLD} size={32} a="end" />
    <L x={1260} y={430} s={`${fmt(a, 1)} : ${fmt(bb, 1)}`} c="#fff" size={84} a="start" />
    <L x={1262} y={490} s="x = sin(at + φ), y = sin(bt)" a="start" size={28} />
  </Svg>;
};

// 14 · 1990s: two nodes move from IBM's speech group to Renaissance
export const IBMGraph: React.FC<F> = ({ t }) => {
  const cA = [470, 500], cB = [1350, 500]; const q = rng(9); const nodes = (c: number[], n: number, r: number) => Array.from({ length: n }, (_, i) => { const a = i * 2.39996, rr = r * Math.sqrt((i + 0.5) / n); return [c[0] + Math.cos(a) * rr, c[1] + Math.sin(a) * rr] as const; });
  const NA = nodes(cA, 34, 170), NB = nodes(cB, 26, 150); const mv = rp(t, 1.0, 1.8, EIO); const who = [NA[3], NA[7]];
  const edges = (N: readonly (readonly [number, number])[], col: string) => N.map((p, i) => { const j = Math.floor(q() * N.length); return <line key={i} x1={p[0]} y1={p[1]} x2={N[j][0]} y2={N[j][1]} stroke={col} strokeOpacity={0.22} />; });
  return <Svg>
    <g opacity={rp(t, 0, 0.6)}>{edges(NA, TEAL)}{NA.map((p, i) => i === 3 || i === 7 ? null : <circle key={i} cx={p[0]} cy={p[1]} r={7} fill={TEAL} opacity={0.75} />)}<Tag x={cA[0]} y={cA[1] + 240} s="IBM · speech" bg={TEAL} size={30} /></g>
    <g opacity={rp(t, 0.2, 0.6)}>{edges(NB, GOLD)}{NB.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={7} fill={GOLD} opacity={0.75} />)}<Tag x={cB[0]} y={cB[1] + 240} s="Renaissance" bg={GOLD} size={30} /></g>
    {who.map((p, k) => { const tx = cB[0] - 70 + k * 140, ty = cB[1] - 70 + k * 140; const mx = (p[0] + tx) / 2, my = 150 + k * 80; const e = c01(mv * 1.15 - k * 0.15); const u = 1 - e;
      const x = u * u * p[0] + 2 * u * e * mx + e * e * tx, y = u * u * p[1] + 2 * u * e * my + e * e * ty;
      return <g key={k}>{draw(`M${p[0]},${p[1]} Q${mx},${my} ${tx},${ty}`, e, "#fff", 2, { strokeDasharray: undefined, opacity: 0.35 })}<circle cx={x} cy={y} r={14} fill="#fff" /><circle cx={x} cy={y} r={26} fill="none" stroke="#fff" strokeOpacity={0.4} />
        <L x={x} y={k ? y + 56 : y - 36} s={k ? "Robert Mercer" : "Peter Brown"} c="#fff" size={28} o={rp(t, 0.5)} /></g>; })}
    <Big x={910} y={880} s="1990s" size={90} a="middle" o={rp(t, 2.0)} />
  </Svg>;
};

// 15 · Speech recognition: a waveform and its short-time Fourier transform
export const Spectro: React.FC<F> = ({ t }) => {
  const x0 = 240, x1 = 1680, nt = 72, nf = 22; const p = rp(t, 0.05, 1.8, LIN); const cw = (x1 - x0) / nt;
  const env = (u: number) => (0.22 + 0.78 * Math.abs(Math.sin(u * Math.PI * 4.3))) * (0.65 + 0.35 * Math.sin(u * 7.1 + 1));
  const f1 = (u: number) => 3 + 3 * Math.sin(u * 9) + 2 * Math.sin(u * 3.3), f2 = (u: number) => 11 + 4 * Math.sin(u * 6 + 2);
  const wave = Array.from({ length: 700 }, (_, i) => { const u = i / 699; return [x0 + u * (x1 - x0), 300 - env(u) * (Math.sin(u * 400) * 0.6 + Math.sin(u * 910) * 0.4) * 110] as const; });
  return <Svg>
    <clipPath id="spC"><rect x={x0} y={100} width={(x1 - x0) * p} height={800} /></clipPath>
    <g clipPath="url(#spC)"><path d={wave.map((q, i) => `${i ? "L" : "M"}${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ")} fill="none" stroke="#fff" strokeWidth={1.6} />
      {Array.from({ length: nt }, (_, i) => { const u = (i + 0.5) / nt; const e = env(u); return Array.from({ length: nf }, (_, j) => { const v = e * (Math.exp(-((j - f1(u)) ** 2) / 4) + 0.7 * Math.exp(-((j - f2(u)) ** 2) / 6) + 0.15 * Math.exp(-j / 6));
        return v > 0.05 ? <rect key={`${i}-${j}`} x={x0 + i * cw} y={840 - (j + 1) * 17} width={cw - 1.5} height={15} fill={v > 0.6 ? C.peach : TEAL} opacity={Math.min(1, v)} /> : null; }); })}</g>
    <line x1={x0 + (x1 - x0) * p} x2={x0 + (x1 - x0) * p} y1={170} y2={850} stroke={C.peach} strokeWidth={2} opacity={p < 1 ? 0.8 : 0} />
    <L x={x0 - 20} y={310} s="x(t)" a="end" size={30} c="#fff" /><L x={x0 - 20} y={680} s="f" a="end" size={30} c="#fff" />
    <L x={x1} y={150} s="|STFT(t, f)|²" a="end" size={40} c="#fff" o={rp(t, 0.6)} />
  </Svg>;
};

// 16 · A hidden-Markov model: three hidden states, transitions, emissions — then the Viterbi path through the trellis
export const HMM: React.FC<F> = ({ t, b = [2.83] }) => {
  const S = [[380, 330], [700, 330], [540, 610]] as const; const cols = [TEAL, C.peach, LILAC]; const A = [[0.7, 0.2, 0.1], [0.15, 0.7, 0.15], [0.2, 0.2, 0.6]];
  const path = [0, 0, 1, 1, 1, 2, 0, 1]; const st = Math.floor(t * 2.2) % 8; const cur = path[st]; const tr = rp(t, b[0], 0.6, EIO); const vit = rp(t, b[0] + 0.4, 1.5, EIO);
  const tx0 = 1060, ty0 = 300, dx = 100, dy = 140;
  return <Svg>
    {S.map((p, i) => S.map((q2, j) => { if (i === j) return null; const mx = (p[0] + q2[0]) / 2 + (q2[1] - p[1]) * 0.25, my = (p[1] + q2[1]) / 2 - (q2[0] - p[0]) * 0.25; return <path key={`${i}${j}`} d={`M${p[0]},${p[1]} Q${mx},${my} ${q2[0]},${q2[1]}`} fill="none" stroke={W(0.5)} strokeWidth={1 + A[i][j] * 10} opacity={rp(t, 0.2 + i * 0.1) * 0.6} markerEnd="url(#hA)" />; }))}
    <defs><marker id="hA" viewBox="0 0 10 10" refX="22" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill={W(0.7)} /></marker></defs>
    {S.map((p, i) => <g key={i} opacity={rp(t, i * 0.12)}><path d={`M${p[0] - 20},${p[1] - 50} C${p[0] - 70},${p[1] - 140} ${p[0] + 70},${p[1] - 140} ${p[0] + 20},${p[1] - 50}`} fill="none" stroke={W(0.4)} strokeWidth={1 + A[i][i] * 8} />
      <circle cx={p[0]} cy={p[1]} r={56} fill={cols[i]} fillOpacity={cur === i ? 0.9 : 0.2} stroke={cols[i]} strokeWidth={3} /><L x={p[0]} y={p[1] + 12} s={`s${"₁₂₃"[i]}`} c={cur === i ? "#0A0A0A" : "#fff"} size={36} w={500} />
      {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={p[0] - 50 + k * 20} y={p[1] + 76 + (i === 2 ? 0 : 0)} width={15} height={8 + Math.abs(Math.sin(i * 3 + k * 1.3)) * 34} rx={3} fill={cols[i]} opacity={0.6} />)}</g>)}
    <L x={540} y={890} s="P(x) = Σ π A B" c="#fff" size={34} o={rp(t, 0.8)} />
    <g opacity={tr}>{Array.from({ length: 8 }, (_, k) => [0, 1, 2].map((s) => <circle key={`${k}${s}`} cx={tx0 + k * dx} cy={ty0 + s * dy} r={13} fill={cols[s]} opacity={0.35} />))}
      {Array.from({ length: 7 }, (_, k) => [0, 1, 2].map((s) => [0, 1, 2].map((s2) => <line key={`${k}${s}${s2}`} x1={tx0 + k * dx} y1={ty0 + s * dy} x2={tx0 + (k + 1) * dx} y2={ty0 + s2 * dy} stroke={W(0.08)} />)))}
      {draw(path.map((s, k) => `${k ? "L" : "M"}${tx0 + k * dx},${ty0 + s * dy}`).join(" "), vit, "#fff", 5)}
      {path.map((s, k) => <circle key={k} cx={tx0 + k * dx} cy={ty0 + s * dy} r={13} fill={cols[s]} opacity={c01(vit * 8 - k)} />)}
      <L x={tx0 + 3.5 * dx} y={ty0 - 60} s="Viterbi path" c="#fff" size={32} /><L x={tx0 + 3.5 * dx} y={ty0 + 2 * dy + 80} s="t →" size={28} /></g>
  </Svg>;
};

// 17 · Medallion: ~66% a year before fees, 1988–2018 — on a log axis, constant growth is a straight staircase
export const Medallion: React.FC<F> = ({ t, b = [5.62] }) => {
  const x0 = 300, x1 = 1320, yB = 820, yT = 200, n = 30; const dec = 7; const X = (k: number) => x0 + (k / n) * (x1 - x0); const Y = (v: number) => yB - (lg(v) / dec) * (yB - yT);
  const grow = rp(t, 0.6, 3.8, LIN) * n; const yrs = rp(t, b[0], 0.6, EIO);
  return <Svg>
    <g opacity={rp(t, 0.2, 0.5)}>{Array.from({ length: dec + 1 }, (_, d) => <g key={d}><line x1={x0} x2={x1} y1={Y(Math.pow(10, d))} y2={Y(Math.pow(10, d))} stroke={W(d ? 0.08 : 0.4)} /><L x={x0 - 18} y={Y(Math.pow(10, d)) + 9} s={`10${sup(d)}`} a="end" size={26} /></g>)}<L x={x0 - 18} y={yT - 50} s="×" a="end" size={30} /></g>
    {Array.from({ length: n }, (_, k) => { const e = c01(grow - k); if (e <= 0) return null; const v = Math.pow(1.66, k + 1); const w = (x1 - x0) / n - 6;
      return <rect key={k} x={X(k) + 3} y={Y(v)} width={w} height={(yB - Y(v)) * e} rx={3} fill={C.peach} opacity={0.25 + 0.6 * e} transform={`translate(0 ${(yB - Y(v)) * (1 - e)})`} />; })}
    {draw(`M${X(0)},${Y(1)} L${X(n)},${Y(Math.pow(1.66, n))}`, rp(t, 3.6, 1.0, EIO), GOLD, 3)}
    <Big x={1400} y={400} s={`${Math.round(66 * rp(t, 0, 1.2, EIO))}%`} size={170} c={GOLD} />
    <L x={1408} y={460} s="a year · reportedly" a="start" size={30} />
    <Tag x={1490} y={530} s="before fees" size={28} o={rp(t, 1.2)} />
    <L x={1408} y={660} s="(1.66)ⁿ" a="start" size={46} c="#fff" o={rp(t, 2.0)} />
    <g opacity={yrs}><L x={X(0)} y={yB + 50} s="1988" size={34} c="#fff" /><L x={X(n)} y={yB + 50} s="2018" size={34} c="#fff" /><L x={X(n / 2)} y={yB + 50} s="Medallion" size={30} c={GOLD} /></g>
  </Svg>;
};

// 18 · The edge: right 50.75% of the time — a 2.7° sliver of the circle
export const Coin: React.FC<F> = ({ t }) => {
  const cx = 620, cy = 500, R = 300; const a0 = -Math.PI / 2; const sw = rp(t, 0.1, 1.0, EIO); const win = 0.5075; const aw = a0 + win * Math.PI * 2 * sw; const mag = rp(t, 1.3, 0.6, EIO);
  const half = a0 + Math.PI; const [hx, hy] = P(half, R, cx, cy);
  return <Svg>
    <path d={wedge(cx, cy, R, a0, aw)} fill={POS} fillOpacity={0.75} />
    <path d={wedge(cx, cy, R, aw, a0 + Math.PI * 2 * sw)} fill={NEG} fillOpacity={0.6} />
    <line x1={cx} y1={cy - R - 30} x2={cx} y2={cy + R + 30} stroke="#fff" strokeWidth={2} strokeDasharray="6 6" opacity={rp(t, 0.6)} />
    <g opacity={mag}><circle cx={hx} cy={hy} r={44} fill="none" stroke="#fff" strokeWidth={3} /><line x1={hx + 40} y1={hy + 16} x2={1090} y2={750} stroke={W(0.5)} />
      <g transform="translate(1100 760)"><path d={`M0,0 L${260},0`} stroke="#fff" strokeWidth={2} strokeDasharray="6 6" /><path d={`M0,0 L${260 * Math.cos(0.0471 * 8)},${-260 * Math.sin(0.0471 * 8)}`} stroke="#fff" strokeWidth={2} />
        <path d={`M0,0 L260,0 A260 260 0 0 0 ${260 * Math.cos(0.0471 * 8)},${-260 * Math.sin(0.0471 * 8)} Z`} fill={POS} fillOpacity={0.75} /><L x={300} y={-40} s="2.7°" c={POS} size={40} a="start" /><L x={300} y={0} s="× 8" size={26} a="start" /></g></g>
    <Big x={1060} y={380} s="50.75%" size={150} c={POS} o={rp(t, 0.3)} />
    <L x={1066} y={440} s="right" a="start" size={30} c={POS} o={rp(t, 0.5)} /><L x={1260} y={440} s="49.25% wrong" a="start" size={30} c={NEG} o={rp(t, 0.8)} />
  </Svg>;
};

// 19 · Law of large numbers: running win-rate of p = 0.5075 on log n; the ±2σ/√n funnel separates from 50%
export const LLN: React.FC<F> = ({ t, b = [3.42] }) => {
  const x0 = 260, x1 = 1400, ym = 520, d0 = 3, d1 = 7; const p = 0.5075; const X = (n: number) => x0 + ((lg(n) - d0) / (d1 - d0)) * (x1 - x0); const Y = (v: number) => ym - (v - 0.5) * 6000; const cv = (v: number) => Math.max(0.46, Math.min(0.555, v));
  const paths = React.useMemo(() => [1, 2, 3, 4, 5, 6].map((sd) => { const q = rng(300 + sd * 17); let n = 0, k = 0; const o: [number, number][] = []; for (let i = 0; i <= 140; i++) { const n2 = Math.round(Math.pow(10, (i / 140) * d1)); const m = n2 - n; if (m > 0) { if (m < 30) { for (let j = 0; j < m; j++) k += q() < p ? 1 : 0; } else k += Math.round(m * p + gauss(q) * Math.sqrt(m * p * (1 - p))); n = n2; } o.push([n, k / n]); } return o; }), []);
  const dr = rp(t, 0.2, 2.6, LIN); const env = (s: number) => Array.from({ length: 60 }, (_, i) => { const n = Math.pow(10, d0 + (i / 59) * (d1 - d0)); return [X(n), Y(cv(p + s * 2 * 0.5 / Math.sqrt(n)))] as const; });
  const sep = Math.pow(2 * 0.5 / 0.0075, 2); const bi = rp(t, b[0], 0.6, EIO);
  return <Svg>
    <clipPath id="llC"><rect x={x0} y={ym - 300} width={(x1 - x0) * dr} height={600} /></clipPath>
    <g opacity={rp(t, 0, 0.5)}><LogAxisX x0={x0} x1={x1} y={860} d0={d0} d1={d1} sub={false} /><L x={x1 + 30} y={868} s="trades" a="start" size={26} /></g>
    <line x1={x0} x2={x1} y1={Y(0.5)} y2={Y(0.5)} stroke={W(0.6)} strokeWidth={2} /><L x={x0 - 16} y={Y(0.5) + 9} s="50%" a="end" size={28} c="#fff" />
    <line x1={x0} x2={x1} y1={Y(p)} y2={Y(p)} stroke={POS} strokeWidth={2} strokeDasharray="6 6" /><L x={x0 - 16} y={Y(p) + 9} s="50.75%" a="end" size={28} c={POS} />
    <g clipPath="url(#llC)"><path d={`${smoothPath(env(1))} ${[...env(-1)].reverse().map((q) => `L${q[0]},${q[1]}`).join(" ")} Z`} fill={POS} opacity={0.1} />
      {[1, -1].map((s) => <path key={s} d={smoothPath(env(s))} fill="none" stroke={POS} strokeWidth={2} opacity={0.6} />)}
      {paths.map((o, i) => <path key={i} d={o.filter(([n]) => n >= 1000).map(([n, v], j) => `${j ? "L" : "M"}${X(n).toFixed(1)},${Y(cv(v)).toFixed(1)}`).join(" ")} fill="none" stroke={i ? W(0.45) : "#fff"} strokeWidth={i ? 1.4 : 2.6} />)}</g>
    <L x={1460} y={300} s="±2σ/√n" c={POS} size={44} a="start" o={rp(t, 0.8)} />
    <g opacity={rp(t, 2.4)}><line x1={X(sep)} x2={X(sep)} y1={ym - 300} y2={860} stroke={GOLD} strokeDasharray="5 7" strokeWidth={2} /><L x={X(sep)} y={ym - 314} s="2σ/√n < 0.75%" c={GOLD} size={28} /></g>
    <g opacity={bi}><rect x={X(1e6)} y={ym - 300} width={X(1e7) - X(1e6)} height={600} fill={POS} opacity={0.08} /><Big x={1460} y={540} s="millions" size={90} c={POS} /><L x={1466} y={600} s="of trades" a="start" size={30} /></g>
  </Svg>;
};
