// 12_why (v6) — new native figures: McLean & Pontiff portraits, the empty next minute, the OpenHedge pipeline,
// convex positions under hard rules, and "reading it is cheaper than repeating it".
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, rng, Tag, EIO } from "../hooks";
import { TICKS } from "../data";
import { Svg, L, Big, P, W, gauss, draw } from "./A05";
import { PersonBadge, LogoAt, hasLogo } from "../media";

/** OpenHedge mark: the logo when the asset exists, otherwise a small white pill. */
export const OHMark: React.FC<{ t: number; at?: number; x: number; y: number; h?: number }> = ({ t, at = 0, x, y, h = 48 }) =>
  hasLogo("openhedge") ? <LogoAt slug="openhedge" t={t} at={at} x={x} y={y} h={h} />
    : <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}><Tag x={x} y={y} s="OpenHedge" size={Math.round(h * 0.62)} o={rp(t, at, 0.5)} /></svg>;

// 1 · McLean & Pontiff: two portraits inside an ellipse of 97 dots (the predictors they studied)
export const DuoHero: React.FC<{ t: number }> = ({ t }) => {
  const cx = 960, cy = 450, rx = 600, ry = 370;
  return <>
    <Svg>
      {Array.from({ length: 97 }, (_, k) => { const a = -Math.PI / 2 + (k / 97) * Math.PI * 2 + t * 0.05; const e = rp(t, 0.15 + k * 0.022, 0.3);
        return <circle key={k} cx={cx + Math.cos(a) * rx} cy={cy + Math.sin(a) * ry} r={k % 10 === 0 ? 6 : 4} fill={C.peach} opacity={e * (k % 10 === 0 ? 0.95 : 0.6)} />; })}
      <ellipse cx={cx} cy={cy} rx={rx - 34} ry={ry - 34} fill="none" stroke={W(0.12)} strokeDasharray="2 10" />
      <L x={cx} y={cy + 22} s="&" size={64} c={W(0.7)} o={rp(t, 0.8)} />
    </Svg>
    <PersonBadge slug="david-mclean" name="David McLean" t={t} at={0.2} x={cx - 300} y={cy - 10} r={200} />
    <PersonBadge slug="jeffrey-pontiff" name="Jeffrey Pontiff" t={t} at={0.9} x={cx + 300} y={cy - 10} r={200} />
  </>;
};

// 2 · Where is the edge? The next-minute cone (σ√t, mean ≈ 0) is struck out; a search front spreads from the last price
const NPATH = (() => { let c = 0; return TICKS.slice(40, 160).map((k) => (c += k)); })();
const SEEDS = (() => { const r = rng(55); return Array.from({ length: 60 }, () => ({ a: r() * Math.PI * 2, d: 0.25 + 0.75 * Math.sqrt(r()) })); })();
export const NextMinute: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const X0 = 180, X1 = 1020, yc = 640; const mn = Math.min(...NPATH), mx = Math.max(...NPATH); const Y = (v: number) => yc + 170 - ((v - mn) / (mx - mn)) * 340;
  const d = rp(t, 0, 0.9, EIO); const n = Math.max(2, Math.round(NPATH.length * d)); const pts = NPATH.slice(0, n).map((v, i) => [X0 + (i / (NPATH.length - 1)) * (X1 - X0), Y(v)] as const); const E = pts[pts.length - 1];
  const cone = rp(t, 0.4, 0.6, EIO); const no = rp(t, b[0], 0.5, EIO); const srch = c01((t - b[0] - 0.15) / 1.1);
  const us = Array.from({ length: 21 }, (_, k) => k / 20); const CW = 420, CH = 190;
  const up = us.map((u) => [E[0] + u * CW * cone, E[1] - Math.sqrt(u) * CH * cone] as const), dn = us.map((u) => [E[0] + u * CW * cone, E[1] + Math.sqrt(u) * CH * cone] as const);
  return <Svg>
    <path d={pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ")} fill="none" stroke="#fff" strokeWidth={3.5} strokeLinejoin="round" opacity={lerp(1, 0.55, srch)} />
    <circle cx={E[0]} cy={E[1]} r={10} fill="#fff" />
    <g opacity={cone * lerp(1, 0.35, no)}>
      <path d={`${smoothPath(up)} L${dn[20][0]},${dn[20][1]} ${dn.slice().reverse().map((p) => `L${p[0]},${p[1]}`).join(" ")} Z`} fill={C.peach} fillOpacity={0.16} stroke={C.peach} strokeWidth={2.5} />
      {Array.from({ length: 15 }, (_, i) => { const z = (i - 7) / 2.6; const w = Math.exp(-z * z / 2) * 140; const yy = E[1] + (i - 7) * (CH / 7.6); return <rect key={i} x={E[0] + CW + 20} y={yy - 6} width={w * cone} height={11} rx={5} fill={i < 7 ? POS : i > 7 ? NEG : "#fff"} opacity={0.75} />; })}
      <line x1={E[0]} x2={E[0] + CW} y1={E[1]} y2={E[1]} stroke={C.peach} strokeDasharray="6 7" />
      <Tag x={E[0] + CW / 2} y={E[1] - CH - 50} s="next minute" bg={C.peach} size={30} />
      <L x={E[0] + CW / 2} y={E[1] + CH + 56} s="σ√t" c={C.peach} size={36} o={1 - no} />
    </g>
    <g opacity={no}><path d={`M${E[0] + 80},${E[1] - 130} L${E[0] + 380},${E[1] + 130} M${E[0] + 380},${E[1] - 130} L${E[0] + 80},${E[1] + 130}`} stroke={NEG} strokeWidth={8} strokeLinecap="round" />
      <Big x={E[0] + CW / 2} y={E[1] + CH + 80} s="E[r] ≈ 0" size={64} c={NEG} a="middle" /></g>
    {srch > 0 && [0, 0.33, 0.66].map((o, k) => { const u = c01(srch * 1.4 - o); return u > 0 && u < 1 ? <circle key={k} cx={E[0]} cy={E[1]} r={u * 900} fill="none" stroke={C.peach} strokeWidth={2.5} opacity={(1 - u) * 0.6} /> : null; })}
    {SEEDS.map((s, k) => { const r = s.d * 760; const lit = rp(t, b[0] + 0.15 + (r / 900) * 0.9, 0.25); const [x, y] = P(s.a, r, E[0], E[1]); if (y < 60 || y > 900 || x < 80 || x > 1840) return null;
      return <circle key={k} cx={x} cy={y} r={7} fill={POS} opacity={lit * 0.85} />; })}
    <Big x={1680} y={560} s="?" size={220} c={C.peach} a="middle" o={rp(t, 0.25) * (1 - srch)} />
  </Svg>;
};

// 3 · The OpenHedge pipeline (v5 Pipeline with the logo mark): 100 funds → filter → agent → trades; the next-minute guess is struck out
export const PipelineOH: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const fx = 300, nodes = Array.from({ length: 100 }, (_, i) => [fx + (i % 10) * 26, 260 + Math.floor(i / 10) * 50] as const);
  const F2 = [820, 500], AG = [1160, 500], TR = [1520, 500]; const e1 = rp(t, 0.2, 0.8, EIO), e2 = rp(t, 0.7, 0.6, EIO), e3 = rp(t, 1.1, 0.6, EIO); const no = rp(t, b[0], 0.6, EIO);
  const flow = (t * 0.9) % 1;
  return <>
    <Svg>
      {nodes.map((p, i) => <g key={i}><circle cx={p[0]} cy={p[1]} r={6} fill={C.peach} opacity={rp(t, i * 0.004, 0.3) * 0.9} />{i % 7 === 0 && <line x1={p[0]} y1={p[1]} x2={lerp(p[0], F2[0], e1)} y2={lerp(p[1], F2[1], e1)} stroke={C.peach} strokeOpacity={0.25} />}</g>)}
      <L x={fx + 117} y={790} s="100 funds" c={C.peach} size={30} o={rp(t, 0.2)} />
      <g opacity={e1}><path d={`M${F2[0] - 60},${F2[1] - 70} L${F2[0] + 60},${F2[1] - 70} L${F2[0] + 14},${F2[1] + 10} L${F2[0] + 14},${F2[1] + 70} L${F2[0] - 14},${F2[1] + 60} L${F2[0] - 14},${F2[1] + 10} Z`} fill={W(0.1)} stroke="#fff" strokeWidth={2.5} /><L x={F2[0]} y={F2[1] + 120} s="filter" size={30} c="#fff" /></g>
      {draw(`M${F2[0] + 70},${F2[1]} L${AG[0] - 80},${AG[1]}`, e2, "#fff", 3)}
      <g opacity={e2}><circle cx={AG[0]} cy={AG[1]} r={70} fill={C.peach} fillOpacity={0.2} stroke={C.peach} strokeWidth={3} />{Array.from({ length: 6 }, (_, k) => { const [x, y] = P((k / 6) * Math.PI * 2 + t * 0.6, 44, AG[0], AG[1]); return <circle key={k} cx={x} cy={y} r={7} fill={C.peach} />; })}<L x={AG[0]} y={AG[1] + 120} s="agent" size={30} c={C.peach} /></g>
      {draw(`M${AG[0] + 80},${AG[1]} L${TR[0] - 50},${TR[1]}`, e3, "#fff", 3)}
      <g opacity={e3}><path d={`M${TR[0] - 30},${TR[1] + 30} L${TR[0]},${TR[1] - 30} L${TR[0] + 30},${TR[1] + 30} Z`} fill={POS} /><L x={TR[0]} y={TR[1] + 120} s="trades" size={30} c={POS} /></g>
      {e3 > 0.5 && [0, 1, 2].map((k) => { const u = (flow + k / 3) % 1; return <circle key={k} cx={lerp(F2[0] + 70, TR[0] - 50, u)} cy={F2[1]} r={6} fill="#fff" opacity={0.9} />; })}
      <g opacity={no} transform={`translate(${AG[0]} 230)`}><path d="M-120,40 L0,40" stroke="#fff" strokeWidth={2.5} /><path d="M0,40 L110,-30 M0,40 L110,110" stroke={W(0.6)} strokeWidth={2} strokeDasharray="5 6" /><path d="M0,40 L110,-30 L110,110 Z" fill={W(0.08)} />
        <path d="M30,-20 L90,100 M90,-20 L30,100" stroke={NEG} strokeWidth={6} strokeLinecap="round" /><L x={50} y={-48} s="next minute" c={NEG} size={28} /></g>
    </Svg>
    <OHMark t={t} at={b[1] ?? 0.2} x={1160} y={760} h={56} />
  </>;
};

// 4 · Asymmetric positions under hard rules: convex payoff (capped loss, open upside) → right-skewed P&L; then a hard floor and a size cap
export const ConvexRules: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const cx = 760, cy = 520, sx = 110, sy = 110; const m = rp(t, 0.4, 0.9, EIO); const pay = (x: number) => lerp(x, Math.log(1 + Math.exp(2.2 * x)) / 2.2 * 1.6 - 0.6, m);
  const xs = Array.from({ length: 121 }, (_, i) => -3.5 + (i / 120) * 6.5); const pdf = (x: number) => Math.exp(-x * x / 2);
  const sk = rp(t, 0.9, 0.9, EIO); const hr = rp(t, b[0], 0.6, EIO); const cap = 2.6;
  const hist = Array.from({ length: 30 }, (_, i) => { const y = -1 + i * 0.15; let s = 0; for (const x of xs) { const v = pay(x); if (v >= y && v < y + 0.15) s += pdf(x); } return [y, s]; }); const hm = Math.max(...hist.map((h) => h[1]));
  return <>
    <Svg>
      <line x1={cx - 3.6 * sx} x2={cx + 3.6 * sx} y1={cy} y2={cy} stroke={W(0.4)} /><line x1={cx} x2={cx} y1={cy + 2 * sy} y2={cy - 3.4 * sy} stroke={W(0.4)} />
      <path d={smoothPath(xs.map((x) => [cx + x * sx, cy + 1.6 * sy - pdf(x) * 120] as const))} fill="none" stroke={W(0.35)} strokeWidth={2} /><L x={cx - 3.6 * sx} y={cy + 1.6 * sy + 34} s="market move" a="start" size={26} />
      {draw(smoothPath(xs.map((x) => [cx + x * sx, cy - Math.max(-2, Math.min(4.2, pay(x))) * sy] as const)), rp(t, 0, 0.6, EIO), C.peach, 5)}
      <g opacity={m}><L x={cx - 1.2 * sx} y={cy - 2.4 * sy} s="f″(x) > 0" c="#fff" size={38} /></g>
      <g opacity={sk}>{hist.map(([y, s], i) => <rect key={i} x={1340} y={cy - (y + 0.15) * sy} width={(s / hm) * 300 * sk} height={0.15 * sy - 3} rx={3} fill={y < 0 ? NEG : POS} opacity={0.8} />)}
        <line x1={1340} x2={1340} y1={cy - 3.4 * sy} y2={cy + 1.4 * sy} stroke={W(0.4)} /><L x={1340} y={cy + 1.4 * sy + 40} s="P&L distribution" a="start" size={26} /><L x={1700} y={cy - 2.6 * sy} s="skew > 0" c={POS} size={32} a="end" /></g>
      <g opacity={hr}>
        <line x1={cx - 3.6 * sx} x2={cx + 3.6 * sx} y1={cy + 0.6 * sy} y2={cy + 0.6 * sy} stroke={NEG} strokeWidth={4} />
        <rect x={cx - 3.6 * sx} y={cy + 0.6 * sy} width={7.2 * sx * hr} height={0.3 * sy} fill={NEG} opacity={0.14} />
        {[-1, 1].map((sg) => <g key={sg}><line x1={cx + sg * cap * sx} x2={cx + sg * cap * sx} y1={cy + 2 * sy} y2={cy - 3.4 * sy} stroke={NEG} strokeWidth={3} strokeDasharray="10 8" /><path d={`M${cx + sg * cap * sx},${cy - 3.2 * sy} l${-sg * 18},-12 l0,24 Z`} fill={NEG} /></g>)}
        <Tag x={cx} y={cy - 3.4 * sy - 30} s="hard rules" bg={NEG} size={32} />
        <L x={cx - 3.6 * sx - 16} y={cy + 0.6 * sy + 10} s="max loss" c={NEG} size={28} a="end" /><L x={cx + cap * sx + 16} y={cy - 3.0 * sy} s="|size| ≤ cap" c={NEG} size={28} a="start" />
      </g>
    </Svg>
    <OHMark t={t} at={0.2} x={1560} y={110} h={44} />
  </>;
};

// 5 · Reading vs repeating: an isometric research lattice (cost ∝ n³) against one read-out consensus vector
const VEC = (() => { const r = rng(808); return Array.from({ length: 22 }, () => gauss(r) * 0.55 + (r() < 0.2 ? 0.9 : 0)); })();
export const ReadNotRepeat: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const s = 30, c30 = Math.cos(Math.PI / 6), ox = 520, oy = 840, N = 11; const Q = (x: number, y: number, z: number) => [ox + (x - y) * c30 * s, oy - (x + y) * 0.5 * s - z * s] as const;
  const g = rp(t, 0.1, 2.0, EIO); const h = N * g; const dim = lerp(1, 0.35, rp(t, b[0] + 0.3, 0.6));
  const face = (pts: (readonly [number, number])[], fill: string) => <path d={`${pts.map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join(" ")} Z`} fill={fill} stroke="#fff" strokeOpacity={0.6} strokeWidth={1.5} />;
  const lines: React.ReactNode[] = []; for (let k = 1; k < N; k++) { const a = Q(k, 0, 0), bb = Q(k, 0, h), c = Q(0, k, 0), d = Q(0, k, h), e = Q(k, 0, h), f = Q(k, N, h), p = Q(0, k, h), q = Q(N, k, h);
    lines.push(<line key={`a${k}`} x1={a[0]} y1={a[1]} x2={bb[0]} y2={bb[1]} />, <line key={`b${k}`} x1={c[0]} y1={c[1]} x2={d[0]} y2={d[1]} />, <line key={`c${k}`} x1={e[0]} y1={e[1]} x2={f[0]} y2={f[1]} />, <line key={`d${k}`} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} />); }
  for (let z = 1; z < Math.floor(h); z++) { const a = Q(N, 0, z), bb = Q(0, 0, z), c = Q(0, N, z); lines.push(<path key={`z${z}`} d={`M${a[0]},${a[1]} L${bb[0]},${bb[1]} L${c[0]},${c[1]}`} fill="none" />); }
  const vx0 = 1180, vw = 560, vy = 600, mxv = Math.max(...VEC.map(Math.abs)); const bw = vw / VEC.length; const vb = rp(t, 0.5, 1.0, EIO); const scan = rp(t, b[0] - 0.2, 1.6, EIO);
  return <>
    <Svg>
      <g opacity={dim}>
        {face([Q(0, 0, 0), Q(N, 0, 0), Q(N, 0, h), Q(0, 0, h)], "rgba(242,211,190,0.20)")}
        {face([Q(0, 0, 0), Q(0, N, 0), Q(0, N, h), Q(0, 0, h)], "rgba(242,211,190,0.11)")}
        {face([Q(0, 0, h), Q(N, 0, h), Q(N, N, h), Q(0, N, h)], "rgba(255,255,255,0.16)")}
        <g stroke="#fff" strokeOpacity={0.2} strokeWidth={1}>{lines}</g>
        <Tag x={ox} y={oy + 46} s="repeat" size={30} o={rp(t, 0.3)} />
        <Big x={ox} y={Q(0, 0, h)[1] - N * s - 40} s="$ billions" size={64} a="middle" c={C.peach} o={rp(t, 0.8)} />
        <L x={Q(N, 0, 0)[0] + 50} y={Q(N, 0, h / 2)[1]} s="∝ n³" size={34} c="#fff" a="start" o={rp(t, 1.2)} />
      </g>
      <g opacity={vb}>
        <line x1={vx0 - 10} x2={vx0 + vw} y1={vy} y2={vy} stroke={W(0.5)} />
        {VEC.map((v, j) => { const hh = (Math.abs(v) / mxv) * 200 * vb; const lit = scan * VEC.length > j; return <rect key={j} x={vx0 + j * bw + 2} y={v >= 0 ? vy - hh : vy} width={bw - 4} height={hh} rx={3} fill={v >= 0 ? POS : NEG} opacity={lit ? 1 : 0.4} />; })}
        {scan > 0 && scan < 1 && <line x1={vx0 + scan * vw} x2={vx0 + scan * vw} y1={vy - 240} y2={vy + 240} stroke="#fff" strokeWidth={3} />}
        <Tag x={vx0 + vw / 2} y={vy + 290} s="read" size={30} />
        <L x={vx0 + vw / 2} y={vy - 260} s="w̄ = Σ wᵢ / 100" size={34} c="#fff" o={rp(t, 0.9)} />
      </g>
      <g opacity={rp(t, b[0], 0.5)}><Big x={1110} y={200} s="read ≪ repeat" size={96} a="middle" c="#fff" /></g>
    </Svg>
    <OHMark t={t} at={b[0] + 0.4} x={vx0 + vw / 2} y={110} h={48} />
  </>;
};
