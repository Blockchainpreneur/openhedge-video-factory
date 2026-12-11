// v6 · 01_promise — new native figures: tesseract (four things), a GPT reading a chart, |r|·sign(r), exposed backtests, the mirage edge.
import React from "react";
import { C, POS, NEG, display } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, rng, fmt, Tag, EIO, TEAL } from "../hooks";
import { TICKS, REAL, REAL_WORDS, SRC } from "../data";
import { Svg, L, Hero, poly, nrm } from "./A01";

const Wa = (a: number) => `rgba(255,255,255,${a})`;

// ── promise · "four things": a tesseract {±1}⁴ rotating in the XW and YZ planes, projected 4D → 3D → 2D
const V4 = Array.from({ length: 16 }, (_, i) => [0, 1, 2, 3].map((b) => ((i >> b) & 1 ? 1 : -1)));
const E4: [number, number][] = []; for (let i = 0; i < 16; i++) for (let b = 0; b < 4; b++) { const j = i ^ (1 << b); if (j > i) E4.push([i, j]); }
export const Tesseract: React.FC<{ t: number; bFour: number }> = ({ t, bFour }) => {
  const cx = 740, cy = 480, S = 330; const a = t * 0.62, b2 = t * 0.31 + 0.4, yaw = 0.5 + t * 0.18;
  const pr = V4.map(([x, y, z, w]) => { const x1 = x * Math.cos(a) - w * Math.sin(a), w1 = x * Math.sin(a) + w * Math.cos(a); const y1 = y * Math.cos(b2) - z * Math.sin(b2), z1 = y * Math.sin(b2) + z * Math.cos(b2);
    const k4 = 1 / (3 - w1); const X = x1 * k4, Y = y1 * k4, Z = z1 * k4; const X2 = X * Math.cos(yaw) + Z * Math.sin(yaw), Z2 = -X * Math.sin(yaw) + Z * Math.cos(yaw); const k3 = 1 / (2.6 - Z2);
    return { x: cx + X2 * k3 * S * 2.6, y: cy + (Y * 0.94 - Z2 * 0.18) * k3 * S * 2.6, d: (w1 + 1) / 2 }; });
  const draw = rp(t, 0.05, 1.1, EIO); const four = rp(t, bFour, 0.6, EIO);
  return <Svg>
    {E4.map(([i, j], k) => { const p = pr[i], q = pr[j]; const inner = V4[i][3] < 0 && V4[j][3] < 0; const wEdge = V4[i][3] !== V4[j][3]; const e = c01(draw * 1.6 - (k / E4.length) * 0.6);
      return <line key={k} x1={p.x} y1={p.y} x2={lerp(p.x, q.x, e)} y2={lerp(p.y, q.y, e)} stroke={wEdge ? C.peach : inner ? TEAL : "#fff"} strokeOpacity={wEdge ? 0.55 : 0.85} strokeWidth={wEdge ? 2 : 3} />; })}
    {pr.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={5 + 5 * p.d} fill={V4[i][3] < 0 ? TEAL : "#fff"} opacity={rp(t, 0.1 + i * 0.04, 0.3)} />)}
    {[0, 1, 2, 3].map((k) => { const e = rp(t, bFour + 0.15 + k * 0.12, 0.4); const p = pr[[0, 5, 10, 15][k]]; return <g key={k} opacity={e}><circle cx={p.x} cy={p.y} r={16 + 10 * (1 - e)} fill="none" stroke={C.peach} strokeWidth={3} /><circle cx={p.x} cy={p.y} r={8} fill={C.peach} /></g>; })}
    <Hero x={1440} y={560} s="4" size={lerp(80, 320, four)} c={C.peach} o={four} a="middle" />
    <L x={1440} y={680} s="{±1}⁴" c="#fff" size={44} o={rp(t, 0.5)} />
    <L x={1440} y={734} s="16 vertices · 32 edges" size={28} o={rp(t, 0.8)} />
  </Svg>;
};

// ── p1 · how a GPT reads a chart: candles → tick words → stacked attention layers → p(next word); then "from zero"
const CAND = REAL.map((k, i) => ({ k, w: REAL_WORDS[i] })); const CUM = CAND.reduce<number[]>((a, c) => [...a, (a[a.length - 1] ?? 0) + c.k], []);
const PROB = (() => { const r = rng(91); const raw = Array.from({ length: 64 }, (_, i) => Math.exp(-((i - 33) ** 2) / 60) * 0.9 + 0.35 * Math.exp(-((i - 2) ** 2) / 4) + 0.3 * Math.exp(-((i - 61) ** 2) / 4) + 0.05 * r()); const s = raw.reduce((x, y) => x + y, 0); return raw.map((v) => v / s); })();
const PMAX = Math.max(...PROB);
export const ReadChart: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const [bTok, bProb, bZero] = b; const x0 = 170, dx = 66, yMid = 470; const Yc = (v: number) => yMid - (v - 100) * 0.75;
  const pd = rp(t, 0, Math.max(0.4, Math.min(0.9, bTok)), EIO); const LX = [810, 880, 950, 1020, 1090], LY = [720, 610, 500, 390]; const nodes = LY.map((y) => LX.map((x) => [x, y] as const));
  const zero = rp(t, bZero, 1.0, EIO); const flow = rp(t, bTok + 0.6, 0.9, EIO); const pb = rp(t, bProb, 0.9, EIO);
  const BX = 1270, BW = 7.6, BY = 640;
  return <Svg>
    {/* candles → words */}
    {CAND.map((c, i) => { const o = i ? CUM[i - 1] : 0, cl = CUM[i]; const up = c.k >= 0; const x = x0 + i * dx; const e = c01(pd * 8 - i); const tk = rp(t, bTok + i * 0.08, 0.55, EIO);
      const y1 = Yc(Math.max(o, cl)), y2 = Yc(Math.min(o, cl)); const ty = 800;
      return <g key={i} opacity={e}>
        <line x1={x} x2={x} y1={lerp(y1 - 14, ty, tk)} y2={lerp(y2 + 14, ty, tk)} stroke={up ? POS : NEG} strokeWidth={2.5} opacity={1 - tk} />
        <rect x={x - lerp(14, 26, tk)} y={lerp(y1, ty - 26, tk)} width={lerp(28, 52, tk)} height={lerp(Math.max(4, y2 - y1), 52, tk)} rx={lerp(4, 12, tk)} fill={up ? POS : NEG} fillOpacity={lerp(1, 0.22, tk)} stroke={up ? POS : NEG} strokeWidth={2} />
        <text x={x} y={ty + 7} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={20} opacity={tk} style={{ fontVariantNumeric: "tabular-nums" }}>{c.w}</text>
        <text x={x} y={up ? y1 - 22 : y2 + 38} textAnchor="middle" fill={up ? POS : NEG} fontFamily={display} fontSize={20} opacity={1 - tk} style={{ fontVariantNumeric: "tabular-nums" }}>{`${up ? "+" : "−"}${Math.abs(c.k)}`}</text>
      </g>; })}
    <L x={x0 - 30} y={300} s="NQ · ticks / min" a="start" size={26} o={rp(t, 0.2) * (1 - rp(t, bTok, 0.5))} />
    <Tag x={x0 + 3.5 * dx} y={880} s="1 minute = 1 word" size={24} o={rp(t, bTok + 0.6)} />
    {/* token → layer-0 links */}
    {CAND.map((_, i) => { const a = [x0 + i * dx, 774] as const; const nb = nodes[0][Math.min(4, Math.floor(i * 5 / 8))]; return <path key={i} d={`M${a[0]},${a[1]} C${a[0]},${a[1] - 60} ${nb[0] - 80},${nb[1] + 40} ${nb[0]},${nb[1] + 12}`} fill="none" stroke={Wa(0.35)} strokeWidth={1.5} pathLength={1} strokeDasharray={`${flow} 1`} />; })}
    {/* attention layers (causal: node j attends to nodes ≤ j below) */}
    {LY.slice(0, 3).map((_, l) => nodes[l].map((a, i) => nodes[l + 1].map((q, j) => { if (i > j) return null; const e = c01(flow * 3 - l * 0.6 - 0.2) * (1 - zero * 0.85 + zero * c01(zero * 4 - l * 0.8 - (i + j) * 0.05));
      const ph = (t * 1.3 + i * 0.21 + j * 0.13 + l * 0.3) % 1; return <g key={`${l}${i}${j}`} opacity={e}><line x1={a[0]} y1={a[1]} x2={q[0]} y2={q[1]} stroke={i === j ? C.peach : TEAL} strokeOpacity={i === j ? 0.7 : 0.35} strokeWidth={1.5} />
        {(i + j + l) % 3 === 0 && <circle cx={lerp(a[0], q[0], ph)} cy={lerp(a[1], q[1], ph)} r={3.5} fill="#fff" />}</g>; })))}
    {nodes.flat().map(([x, y], k) => { const l = Math.floor(k / 5); const e = c01(flow * 3 - l * 0.6) * (1 - zero) + zero * c01(zero * 4 - l * 0.8); return <circle key={k} cx={x} cy={y} r={11} fill={l === 3 ? C.peach : "#fff"} opacity={0.2 + 0.8 * e} />; })}
    {[0, 1, 2, 3].map((l) => <L key={l} x={LX[0] - 40} y={LY[l] + 9} s={`L${l + 1}`} a="end" size={22} o={c01(flow * 3 - l * 0.6)} />)}
    {/* output: p(next word) over 64 words */}
    <path d={`M${LX[4] + 24},${LY[3]} C${BX - 60},${LY[3]} ${BX - 80},${BY - 60} ${BX - 12},${BY - 40}`} fill="none" stroke={C.peach} strokeWidth={2} strokeDasharray="5 6" opacity={pb} />
    {PROB.map((p, i) => { const h = (p / PMAX) * 260 * pb; const top = p === PMAX; return <rect key={i} x={BX + i * BW} y={BY - h} width={BW - 2} height={h} rx={1.5} fill={top ? C.peach : Wa(0.75)} />; })}
    <line x1={BX - 6} x2={BX + 64 * BW} y1={BY + 2} y2={BY + 2} stroke={Wa(0.45)} opacity={pb} />
    <L x={BX} y={BY + 40} s="w0" a="start" size={22} o={pb} /><L x={BX + 64 * BW} y={BY + 40} s="w63" a="end" size={22} o={pb} />
    <Tag x={BX + 32 * BW} y={BY - 320} s="p(next word)" size={26} o={pb} />
    <L x={BX + 32 * BW} y={BY + 92} s="Σ p = 1" c="#fff" size={30} o={rp(t, bProb + 0.5)} />
    {/* from zero */}
    <g opacity={zero}><Hero x={950} y={250} s={fmt(Math.round(SRC.sizes[3][1] * rp(t, bZero + 0.1, 1.2, EIO)))} size={84} a="middle" />
      <L x={950} y={292} s="parameters · from 0" size={26} c={C.peach} /></g>
  </Svg>;
};

// ── p2 · r = |r| · sign(r): the size of the next move is forecastable (σ̂ envelope), the sign is a coin
const R2 = TICKS.slice(8, 188); const SIG2 = (() => { let v = 60 * 60; return R2.map((x) => { const s = Math.sqrt(v); v = 0.86 * v + 0.14 * x * x; return s; }); })();
export const SizeSign: React.FC<{ t: number; bCant: number }> = ({ t, bCant }) => {
  const x0 = 170, x1 = 1130, ym = 520, k = 0.95; const n = R2.length; const X = (i: number) => x0 + (i / (n - 1)) * (x1 - x0); const sw = rp(t, 0, 1.5, EIO); const m = Math.max(2, Math.round(n * sw)); const cant = rp(t, bCant, 0.6, EIO);
  const env = (sg: number) => smoothPath(SIG2.slice(0, m).map((s, i) => [X(i), ym - sg * Math.min(300, s * 1.8 * k)] as const));
  const cx = 1500, cy = 520, R = 190; const spin = t < bCant ? 0 : (t - bCant) * 7 + 2.2 * Math.sin((t - bCant) * 3.1);
  return <Svg>
    <g opacity={1 - cant * 0.45}>
      <line x1={x0} x2={x1} y1={ym} y2={ym} stroke={Wa(0.3)} />
      {R2.slice(0, m).map((v, i) => { const h = Math.max(-300, Math.min(300, v * k)); return <line key={i} x1={X(i)} x2={X(i)} y1={ym} y2={ym - h} stroke={cant > 0.5 ? (v >= 0 ? POS : NEG) : "#fff"} strokeOpacity={0.75} strokeWidth={3} />; })}
      <path d={`${env(1)}`} fill="none" stroke={POS} strokeWidth={4} /><path d={`${env(-1)}`} fill="none" stroke={POS} strokeWidth={4} />
      <L x={x0} y={ym - 330} s="σ̂ₜ₊₁ · predicted size" a="start" c={POS} size={30} o={rp(t, 0.8)} />
    </g>
    <text x={960} y={150} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={64} fill="#fff" opacity={rp(t, 0.2)}>r = <tspan fill={POS}>|r|</tspan> · <tspan fill={cant > 0 ? NEG : Wa(0.35)}>sign(r)</tspan></text>
    {/* the coin: direction */}
    <g opacity={cant}>
      <path d={`M${cx - R},${cy} A${R},${R} 0 0 1 ${cx + R},${cy} Z`} fill={POS} opacity={0.18} /><path d={`M${cx - R},${cy} A${R},${R} 0 0 0 ${cx + R},${cy} Z`} fill={NEG} opacity={0.18} />
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="#fff" strokeWidth={2.5} />
      <g transform={`rotate(${spin * 57.3} ${cx} ${cy})`}><line x1={cx} y1={cy + 40} x2={cx} y2={cy - R + 30} stroke="#fff" strokeWidth={7} strokeLinecap="round" /><path d={`M${cx - 18},${cy - R + 52} L${cx},${cy - R + 20} L${cx + 18},${cy - R + 52} Z`} fill="#fff" /></g>
      <circle cx={cx} cy={cy} r={11} fill="#fff" />
      <L x={cx} y={cy - R - 30} s="↑" c={POS} size={40} /><L x={cx} y={cy + R + 56} s="↓" c={NEG} size={40} />
      <L x={cx} y={cy + R + 120} s="P(↑) ≈ ½" c="#fff" size={44} />
    </g>
  </Svg>;
};

// ── p3 · the ten-second test: 40 backtests rise in-sample, then on the unseen year they become a √t noise cone
const BT = (() => { const q = rng(303); return Array.from({ length: 40 }, (_, k) => { const ins: number[] = [0]; const dr = 1.3 + q() * 1.6; for (let i = 1; i < 70; i++) ins.push(ins[i - 1] + dr + nrm(q) * 3.2); const oos: number[] = [ins[69]]; for (let i = 1; i < 40; i++) oos.push(oos[i - 1] + nrm(q) * 3.4); return { ins, oos, top: k < 4 }; }); })();
export const Exposed: React.FC<{ t: number; bX: number }> = ({ t, bX }) => {
  const x0 = 180, xb = 1080, x1 = 1500, yb = 800, U = 2.4; const X = (i: number) => x0 + (i / 69) * (xb - x0), XO = (i: number) => xb + (i / 39) * (x1 - xb); const Y = (v: number) => yb - v * U;
  const d1 = rp(t, 0.05, 1.2, EIO), d2 = rp(t, bX, 1.4, EIO); const n1 = Math.max(2, Math.round(70 * d1)), n2 = Math.max(2, Math.round(40 * d2));
  const end = BT.reduce((a, b2) => a + b2.ins[69], 0) / BT.length; const sw = c01(t / 4.2);
  return <Svg>
    <line x1={x0} x2={x1 + 30} y1={yb} y2={yb} stroke={Wa(0.4)} /><line x1={x0} x2={x0} y1={yb} y2={170} stroke={Wa(0.4)} />
    <rect x={xb} y={170} width={x1 - xb + 30} height={yb - 170} fill={C.peach} opacity={0.06 * rp(t, 0.6)} />
    <line x1={xb} x2={xb} y1={150} y2={yb + 10} stroke={C.peach} strokeWidth={3} strokeDasharray="8 8" opacity={rp(t, 0.6)} />
    <Tag x={xb + (x1 - xb) / 2} y={140} s="2026 · never seen" bg={C.peach} size={26} o={rp(t, 0.8)} />
    <L x={(x0 + xb) / 2} y={yb + 46} s="backtests · seen data" size={26} o={rp(t, 0.3)} />
    {BT.map((b2, k) => <path key={k} d={poly(b2.ins.slice(0, n1).map((v, i) => [X(i), Y(v)] as const))} fill="none" stroke={POS} strokeWidth={b2.top ? 3 : 1.6} opacity={(b2.top ? 0.95 : 0.4) * (1 - d2 * 0.5)} />)}
    {d2 > 0 && BT.map((b2, k) => <path key={k} d={poly(b2.oos.slice(0, n2).map((v, i) => [XO(i), Y(v)] as const))} fill="none" stroke={b2.top ? NEG : "#fff"} strokeWidth={b2.top ? 3 : 1.4} opacity={b2.top ? 0.95 : 0.35} />)}
    <g opacity={d2}>{[1, -1].map((sg) => <path key={sg} d={smoothPath(Array.from({ length: 30 }, (_, i) => [XO((i / 29) * 39 * d2), Y(end + sg * 3.4 * 2 * Math.sqrt((i / 29) * 39 * d2))] as const))} fill="none" stroke={NEG} strokeWidth={2.5} strokeDasharray="6 6" />)}
      <line x1={xb} x2={x1} y1={Y(end)} y2={Y(end)} stroke={Wa(0.5)} strokeDasharray="3 8" />
      <L x={x1 + 40} y={Y(end) - 120} s="± 2σ√t" c={NEG} size={34} a="start" /></g>
    <g transform="translate(1690 560)" opacity={rp(t, 0.2)}>
      <circle r={110} fill="none" stroke={Wa(0.5)} strokeWidth={2} />{sw > 0.003 && <path d={`M0,0 L0,-100 A100 100 0 ${sw > 0.5 ? 1 : 0} 1 ${100 * Math.sin(sw * 2 * Math.PI)},${-100 * Math.cos(sw * 2 * Math.PI)} Z`} fill={C.peach} opacity={0.25} />}
      {Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * Math.PI * 2; return <line key={k} x1={Math.sin(a) * 92} y1={-Math.cos(a) * 92} x2={Math.sin(a) * 108} y2={-Math.cos(a) * 108} stroke="#fff" strokeWidth={3} />; })}
      <line x1={0} y1={0} x2={100 * Math.sin(sw * 2 * Math.PI)} y2={-100 * Math.cos(sw * 2 * Math.PI)} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      <text y={176} textAnchor="middle" fill="#fff" fontFamily={display} fontWeight={300} fontSize={64}>10 s</text></g>
  </Svg>;
};

// ── loop · the mirage: a cloud whose correlation climbs to r = 0.25, snaps to ±1 tick rows, then becomes a question
const NQ = 240; const MZ = (() => { const q = rng(77); return Array.from({ length: NQ }, () => [nrm(q), nrm(q)] as const); })();
const QPTS = (() => { const cx = 960, cy = 360, r = 140; const pts: [number, number][] = []; const na = 150, ns = 50, nd = NQ - na - ns;
  for (let i = 0; i < na; i++) { const a = -Math.PI - 0.55 + (i / (na - 1)) * (Math.PI * 1.5 + 0.55); pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
  for (let i = 0; i < ns; i++) pts.push([cx, cy + r + (i / (ns - 1)) * 110]);
  for (let i = 0; i < nd; i++) { const a = i * 2.39996, rr = 26 * Math.sqrt((i + 0.5) / nd); pts.push([cx + rr * Math.cos(a), cy + r + 200 + rr * Math.sin(a)]); } return pts; })();
export const Mirage: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const [bEdge, bIsnt, bWhy] = b; const cx = 1060, cy = 540, sx = 250, sy = 120; const r = 0.25 * rp(t, 0.3, Math.max(0.6, bEdge - 0.3), EIO); const snap = rp(t, bIsnt, 0.5, EIO); const why = rp(t, bWhy, 1.4, EIO);
  const pts = MZ.map(([a, z], i) => { const y0 = r * a + Math.sqrt(1 - r * r) * z; const yS = lerp(y0, (y0 >= 0 ? 1 : -1) * 1.1, snap); const x = cx + a * sx * 0.8, y = cy - yS * sy * 0.8; return [lerp(x, QPTS[i][0], why), lerp(y, QPTS[i][1], why)] as const; });
  const slope = r * (1 - snap); const lineO = (1 - why);
  return <Svg>
    <g opacity={1 - why}><line x1={cx - 3.2 * sx} x2={cx + 3.2 * sx} y1={cy} y2={cy} stroke={Wa(0.3)} /><line x1={cx} x2={cx} y1={cy + 2.4 * sy} y2={cy - 2.4 * sy} stroke={Wa(0.3)} />
      <L x={cx + 3.2 * sx} y={cy + 44} s="model's call" a="end" size={26} /><L x={cx + 18} y={cy - 2.4 * sy + 6} s="next minute" a="start" size={26} />
      {snap > 0 && [1, -1].map((s) => <L key={s} x={cx - 3.2 * sx} y={cy - s * 1.1 * sy * 0.8 + 9} s={s > 0 ? "+1 tick" : "−1 tick"} a="start" size={26} c={NEG} o={snap} />)}</g>
    {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={lerp(5, 6.5, why)} fill={why > 0.5 ? C.peach : snap > 0.5 ? NEG : POS} opacity={0.85} />)}
    <line x1={cx - 3 * sx} x2={cx + 3 * sx} y1={cy + slope * 3 * sy * 0.8} y2={cy - slope * 3 * sy * 0.8} stroke={snap > 0.3 ? NEG : POS} strokeWidth={5} strokeLinecap="round" opacity={rp(t, 0.4) * lineO} />
    <g opacity={rp(t, 0.5) * (1 - why)}>
      <text x={330} y={250} textAnchor="middle" fill={snap > 0.3 ? NEG : POS} fontFamily={display} fontWeight={300} fontSize={110} letterSpacing="-0.04em" style={{ fontVariantNumeric: "tabular-nums" }}>{`r = ${fmt(r, 2)}`}</text>
      {snap > 0.01 && <line x1={110} x2={110 + 440 * snap} y1={216} y2={216} stroke={NEG} strokeWidth={7} strokeLinecap="round" />}
      <L x={330} y={306} s="ZN · 1 min ahead" size={28} /></g>
    <Tag x={330} y={390} s="edge?" bg={POS} size={30} o={rp(t, bEdge - 0.2) * (1 - snap)} />
  </Svg>;
};
