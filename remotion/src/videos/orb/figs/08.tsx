// ORB · 08_cents — Attack 4: slippage per share, in and out. The ladder 0/½/1/1½/2/3¢ → $6.59M … $1,322 (−96 % on the 2¢ path),
// early retirement vs a quiet dinner (area ∝ dollars), the arithmetic (4¢ of a 15¢ risk = 27 %, 9 of 10 lose), QQQ 100 vs TQQQ 210 shares
// (14 % vs 27 %), leverage scales edge and costs, the independent engine ($43,000 after 8 yrs, −90 %), −90 % needs +900 %, Kahneman (λ ≈ 2).
// Illustrative shapes carry no numbers; printed values are SRC / narration / pure math.
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, rng, Tag, EIO, TEAL, GOLD } from "../../gpt2/hooks";
import { LogoAt, PersonBadge } from "../../gpt2/media";
import { Svg, Lb, Hero, W, pth, dr, P2, usd, EQ, EY, LogFrame, ladderPts } from "./07";
import { SRC } from "../data";

const lin = (u: number) => u;
const Pulse: React.FC<{ x: number; y: number; t: number; at: number; c?: string; r?: number }> = ({ x, y, t, at, c = POS, r = 90 }) => { const f = c01((t - at) / 0.8); return f > 0 && f < 1 ? <circle cx={x} cy={y} r={14 + r * f} fill="none" stroke={c} strokeWidth={3} opacity={1 - f} /> : null; };

const CENT = ["0¢", "½¢", "1¢", "1½¢", "2¢", "3¢"];
const CCOL = [POS, "#D6F0A0", GOLD, "#FFC48A", NEG, "#E0566A"];
const short = (v: number) => v >= 1e6 ? `$${(v / 1e6).toFixed(v === SRC.tight0 ? 2 : 2)}M` : usd(v);
const LADDER_LABEL = ["$6,592,088", "$1.13M", "$268,034", "$88,020", "$18,587", "$1,322"];

// ═════════ 1 · Slippage in and out: you buy above the planned price, sell below it.  b = [per, in, out]
export const InOut: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const q = rng(5); const path = Array.from({ length: 90 }, (_, i) => [420 + i * 12, 520 - i * 2.4 + (q() - 0.5) * 30 - Math.sin(i / 14) * 30] as P2);
  const fin = rp(t, b[1] - 0.2, 0.5, EIO), fout = rp(t, b[2] - 0.2, 0.5, EIO); const A: P2 = [420, 520], B: P2 = [path[89][0], path[89][1]]; const d = 70;
  const tick = (P: P2, dir: number, f: number, s: string) => <g>
    <line x1={P[0] - 90} x2={P[0] + 90} y1={P[1]} y2={P[1]} stroke="#fff" strokeWidth={3} strokeDasharray="8 6" />
    <rect x={P[0] - 90} y={dir < 0 ? P[1] - d * f : P[1]} width={180} height={d * f} fill={NEG} fillOpacity={0.25} />
    <line x1={P[0] - 90} x2={P[0] + 90} y1={P[1] + dir * d * f} y2={P[1] + dir * d * f} stroke={NEG} strokeWidth={4} opacity={f} />
    <circle cx={P[0]} cy={P[1] + dir * d * f} r={14} fill={f > 0 ? NEG : "#fff"} />
    <Tag x={P[0]} y={P[1] + dir * (d * f + 64)} s={s} bg={NEG} size={32} o={f} />
  </g>;
  return <Svg>
    {dr(smoothPath(path), rp(t, 0.1, 1.6), W(0.55), 3)}
    {tick(A, -1, fin, "+¢ in")}{tick(B, 1, fout, "−¢ out")}
    <Tag x={960} y={200} s="per share" size={40} o={rp(t, b[0])} />
    <Lb x={A[0] - 120} y={A[1] + 10} s="buy" a="end" size={32} c="#fff" o={rp(t, 0.3)} />
    <Lb x={B[0] + 120} y={B[1] + 10} s="sell" a="start" size={32} c="#fff" o={rp(t, 0.5)} />
  </Svg>;
};

// ═════════ 2 · The ladder: one curve per slippage level, fanning down on the log axis.  b = [s05, s1, s15] (s0 at 0)
const LadderCurves: React.FC<{ t: number; on: number[]; dim?: number; hot?: number }> = ({ t, on, dim = -1, hot = -1 }) => <>{on.map((at, k) => {
  const pts = ladderPts(k); const e = rp(t, at, 1.3, EIO); if (e <= 0) return null; const end = pts[pts.length - 1]; const o = dim >= 0 && k !== hot ? 0.3 : 1;
  return <g key={k} opacity={o}>
    {dr(pth(pts), e, CCOL[k], k === hot ? 5 : 3.5)}
    <circle cx={end[0]} cy={end[1]} r={9} fill={CCOL[k]} opacity={rp(t, at + 1.2, 0.3)} />
    <Lb x={end[0] + 22} y={end[1] + 10} s={`${CENT[k]}  ${LADDER_LABEL[k]}`} a="start" size={28} c={CCOL[k]} o={rp(t, at + 1.2, 0.3)} />
  </g>; })}</>;
export const LadderFan: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const on = [0, b[0], b[1], b[2]]; const cur = on.filter((x) => t >= x).length - 1; const v = SRC.ladder[cur][1];
  return <Svg>
    <LogFrame t={t} />
    <LadderCurves t={t} on={on} />
    <Hero x={EQ.x0 + 30} y={280} s={short(v)} size={120} c={CCOL[cur]} a="start" />
    <Tag x={EQ.x0 + 90} y={350} s={CENT[cur]} bg={CCOL[cur]} size={34} />
  </Svg>;
};

// ═════════ 3 · Two cents: $18,587, and the account was down 96 % on the way (underwater gauge, its own scale).  b = [dd96]
export const Two96: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const on = [-2, -2, -2, -2, 0]; const g = rp(t, b[0] + 0.2, 1.6, EIO); const gx = 1700, gy0 = 200, gh = 600;
  return <Svg>
    <LogFrame t={t} />
    <g opacity={1 - 0.85 * rp(t, b[0], 0.6)}><LadderCurves t={t} on={on} dim={1} hot={4} /></g>
    <Hero x={EQ.x0 + 30} y={280} s="$18,587" size={120} c={NEG} a="start" o={1 - rp(t, b[0], 0.5)} />
    <Tag x={EQ.x0 + 90} y={350} s="2¢" bg={NEG} size={34} o={1 - rp(t, b[0], 0.5)} />
    <g opacity={rp(t, b[0], 0.5)}>
      <rect x={gx - 50} y={gy0} width={100} height={gh} rx={14} fill="rgba(4,9,13,0.55)" stroke={W(0.5)} strokeWidth={2} />
      <rect x={gx - 50} y={gy0} width={100} height={gh * 0.96 * g} rx={14} fill={NEG} fillOpacity={0.75} />
      {[0, 25, 50, 75, 100].map((p) => <g key={p}><line x1={gx - 70} x2={gx - 50} y1={gy0 + gh * p / 100} y2={gy0 + gh * p / 100} stroke={W(0.5)} /><Lb x={gx - 82} y={gy0 + gh * p / 100 + 9} s={p === 0 ? "0" : `−${p}%`} a="end" size={24} /></g>)}
      <Hero x={1000} y={600} s={`−${Math.round(96 * g)}%`} size={220} c={NEG} />
      <Tag x={1000} y={680} s="drawdown · 2¢" bg={NEG} size={32} />
    </g>
  </Svg>;
};

// ═════════ 4 · Three cents: final equity vs slippage, six exact points on a log axis.  b = [one]
export const Rungs: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const X = (c: number) => 360 + (c / 3) * 1100; const drop = rp(t, b[0] - 0.6, 0.9, EIO);
  const EY = (v: number) => 760 - ((Math.log10(v) - 3) / 4) * 580; const pts = SRC.ladder.map(([c, v]) => [X(c), EY(v)] as P2);
  return <Svg>
    {[3, 4, 5, 6, 7].map((p) => <g key={p}><line x1={300} x2={1540} y1={EY(10 ** p)} y2={EY(10 ** p)} stroke={W(0.14)} /><Lb x={280} y={EY(10 ** p) + 9} s={["$1K", "$10K", "$100K", "$1M", "$10M"][p - 3]} a="end" size={26} /></g>)}
    {SRC.ladder.map(([c], k) => <Lb key={k} x={X(c)} y={808} s={CENT[k]} size={30} c={CCOL[k]} />)}
    {dr(pth(pts.slice(0, 5)), rp(t, 0.1, 1), W(0.4), 2, { strokeDasharray: "6 8" })}
    {dr(pth(pts.slice(4)), drop, NEG, 3, { strokeDasharray: "6 8" })}
    {pts.map((p, k) => { const last = k === 5; const yy = last ? lerp(EY(SRC.ladder[4][1]), p[1], drop) : p[1]; const o = last ? c01(drop * 4) : rp(t, k * 0.1, 0.3);
      return <g key={k} opacity={o}>
        <line x1={p[0]} x2={p[0]} y1={760} y2={yy} stroke={CCOL[k]} strokeWidth={2} strokeOpacity={0.4} />
        <circle cx={p[0]} cy={yy} r={last ? 16 : 12} fill={CCOL[k]} />
        <Lb x={p[0] + (k < 2 ? 24 : 0)} y={yy - 28} s={k === 0 ? "$6.59M" : LADDER_LABEL[k]} a={k < 2 ? "start" : "middle"} size={k === 5 ? 40 : 28} c={CCOL[k]} />
      </g>; })}
    <Pulse x={X(3)} y={EY(SRC.ladder[5][1])} t={t} at={b[0] + 0.3} c={NEG} r={120} />
  </Svg>;
};

// ═════════ 5 · Early retirement → quiet family dinner: disc area ∝ dollars ($6,592,088 at 0¢ vs $18,587 at 2¢).  b = [zero, two, retirement, to, family]
export const Dinner: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const R0 = 330, R2 = R0 * Math.sqrt(SRC.ladder[4][1] / SRC.tight0); const cx = 960, cy = 500; const sh = rp(t, b[3] - 0.2, 0.9, EIO); const rr = lerp(R0, R2, sh); const plate = rp(t, b[4], 0.6);
  return <Svg>
    {Array.from({ length: 36 }, (_, k) => { const a = (k / 36) * Math.PI * 2 + t * 0.15; const e = rp(t, b[2], 0.6) * (1 - sh); return <line key={k} x1={cx + Math.cos(a) * (R0 + 30)} y1={cy + Math.sin(a) * (R0 + 30)} x2={cx + Math.cos(a) * (R0 + 30 + (k % 2 ? 40 : 80) * e)} y2={cy + Math.sin(a) * (R0 + 30 + (k % 2 ? 40 : 80) * e)} stroke={GOLD} strokeWidth={3} opacity={e} />; })}
    <circle cx={cx} cy={cy} r={R0} fill="none" stroke={GOLD} strokeWidth={2} strokeDasharray="4 10" opacity={sh} />
    <circle cx={cx} cy={cy} r={rr * rp(t, 0, 0.6)} fill={sh > 0.5 ? NEG : GOLD} fillOpacity={0.22} stroke={sh > 0.5 ? NEG : GOLD} strokeWidth={3} />
    <g opacity={plate}>
      <circle cx={cx} cy={cy} r={110} fill="none" stroke="#fff" strokeWidth={3} /><circle cx={cx} cy={cy} r={80} fill="none" stroke={W(0.4)} strokeWidth={2} />
      <path d={`M${cx - 170},${cy - 80} L${cx - 170},${cy + 110} M${cx - 185},${cy - 80} L${cx - 185},${cy - 20} Q${cx - 170},${cy} ${cx - 155},${cy - 20} L${cx - 155},${cy - 80}`} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d={`M${cx + 170},${cy + 110} L${cx + 170},${cy - 80} Q${cx + 195},${cy - 30} ${cx + 170},${cy + 10}`} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
    <Hero x={cx} y={cy + 30} s="$6,592,088" size={96} c="#fff" o={rp(t, 0.2) * (1 - sh)} />
    <Tag x={cx} y={cy + R0 + 70} s="0¢" bg={GOLD} size={34} o={rp(t, b[0]) * (1 - sh)} />
    <Hero x={cx} y={cy + 230} s="$18,587" size={84} c={NEG} o={sh} />
    <Tag x={cx} y={cy + 310} s="2¢" bg={NEG} size={34} o={sh} />
    <Lb x={1560} y={540} s="area ∝ $" size={36} c={W(0.7)} o={rp(t, 0.6)} />
  </Svg>;
};

// ═════════ 6 · The reason is arithmetic → your risk: 15 one-cent cells.  b = [risk, fifteen]
export const Risk15: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const x0 = 330, cw = 84, y = 480; const fl = rp(t, b[0] - 0.2, 1.4, lin);
  return <Svg>
    <Lb x={960} y={250} s="(2¢ + 2¢) ÷ 15¢" size={90} c={W(0.5)} o={rp(t, 0.1) * (1 - rp(t, b[0], 0.5))} />
    {Array.from({ length: 15 }, (_, k) => { const on = fl * 15 > k; return <g key={k}><rect x={x0 + k * cw + 4} y={y} width={cw - 8} height={120} rx={10} fill={on ? "#fff" : "none"} fillOpacity={0.18} stroke={on ? "#fff" : W(0.25)} strokeWidth={2} />
      <Lb x={x0 + k * cw + cw / 2} y={y + 172} s={`${k + 1}`} size={24} o={on ? 1 : 0.3} /></g>; })}
    <path d={`M${x0},${y - 30} L${x0},${y - 50} L${x0 + 15 * cw},${y - 50} L${x0 + 15 * cw},${y - 30}`} fill="none" stroke="#fff" strokeWidth={3} opacity={rp(t, b[1])} />
    <Hero x={960} y={y - 90} s="15¢" size={150} c="#fff" o={rp(t, b[1] - 0.1, 0.4)} />
    <Tag x={960} y={y + 260} s="risk = 1R" size={32} o={rp(t, b[1] + 0.4)} />
  </Svg>;
};

// ═════════ 7 · 2¢ in, 2¢ out: two coral blocks bite into the 15¢ bar.  b = [two(in), two(out)]
export const Bite: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const x0 = 330, cw = 84, y = 480; const a = rp(t, b[0], 0.5, EIO), c = rp(t, b[1], 0.5, EIO);
  return <Svg>
    {Array.from({ length: 15 }, (_, k) => { const bitten = (k < 2 && a > 0.5) || (k >= 13 && c > 0.5); return <rect key={k} x={x0 + k * cw + 4} y={y} width={cw - 8} height={120} rx={10} fill={bitten ? NEG : "#fff"} fillOpacity={bitten ? 0.8 : 0.18} stroke={bitten ? NEG : "#fff"} strokeWidth={2} />; })}
    <g transform={`translate(${lerp(-400, 0, a)},0)`} opacity={a}><rect x={x0 - 6} y={y - 12} width={2 * cw + 4} height={144} rx={14} fill="none" stroke={NEG} strokeWidth={4} /><Tag x={x0 + cw} y={y - 60} s="2¢ in" bg={NEG} size={34} /></g>
    <g transform={`translate(${lerp(400, 0, c)},0)`} opacity={c}><rect x={x0 + 13 * cw - 2} y={y - 12} width={2 * cw + 4} height={144} rx={14} fill="none" stroke={NEG} strokeWidth={4} /><Tag x={x0 + 14 * cw} y={y - 60} s="2¢ out" bg={NEG} size={34} /></g>
    <Lb x={960} y={y + 230} s="4 / 15" size={80} c={NEG} o={rp(t, b[1] + 0.5)} />
  </Svg>;
};

// ═════════ 8 · 27 % of the risk, gone on every trade: a 15-sector disc with 4 coral sectors, then a row of bitten trades.  b = [every]
const sector = (cx: number, cy: number, r: number, a0: number, a1: number) => `M${cx},${cy} L${cx + Math.cos(a0) * r},${cy + Math.sin(a0) * r} A${r},${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${cx + Math.cos(a1) * r},${cy + Math.sin(a1) * r} Z`;
export const Pie27: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const cx = 560, cy = 420, R = 250; const sw = rp(t, 0.2, 0.9, EIO); const row = (k: number) => rp(t, b[0] - 0.3 + k * 0.22, 0.35);
  return <Svg>
    {Array.from({ length: 15 }, (_, k) => { const a0 = -Math.PI / 2 + (k / 15) * Math.PI * 2, a1 = a0 + (Math.PI * 2) / 15; const bit = k < 4; const out = bit ? 22 * sw : 0; const m = (a0 + a1) / 2;
      return <path key={k} d={sector(cx + Math.cos(m) * out, cy + Math.sin(m) * out, R, a0 + 0.01, a1 - 0.01)} fill={bit ? NEG : "#fff"} fillOpacity={bit ? 0.25 + 0.6 * sw : 0.14} stroke={bit ? NEG : W(0.4)} strokeWidth={2} />; })}
    <Hero x={1340} y={470} s={`${Math.round(27 * sw)}%`} size={230} c={NEG} />
    <Lb x={1340} y={540} s="of 1R" size={36} o={sw} />
    {Array.from({ length: 10 }, (_, k) => { const x = 300 + k * 150, y = 800; const e = row(k);
      return <g key={k} opacity={e}><circle cx={x} cy={y} r={44} fill="#fff" fillOpacity={0.14} stroke={W(0.4)} /><path d={sector(x, y, 44, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 4 / 15)} fill={NEG} fillOpacity={0.8} /></g>; })}
  </Svg>;
};

// ═════════ 9 · On a strategy that loses 9 trades out of 10: R-bars, nine −1R (+ the cost tip), one winner.  b = [nine]
export const NineLose: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const base = 400, u = 260; const q = rng(9); const win = 7;
  return <Svg>
    <line x1={240} x2={1680} y1={base} y2={base} stroke={W(0.6)} strokeWidth={2} />
    <Lb x={220} y={base + 9} s="0" a="end" size={26} /><Lb x={220} y={base + u + 9} s="−1R" a="end" size={28} c={NEG} />
    <line x1={240} x2={1680} y1={base + u} y2={base + u} stroke={NEG} strokeWidth={1.5} strokeDasharray="6 8" opacity={0.6} />
    {Array.from({ length: 10 }, (_, k) => { const x = 300 + k * 136; const e = rp(t, k * 0.12, 0.4, EIO); const w = k === win; const tip = rp(t, b[0] - 0.2 + k * 0.06, 0.4); const h = w ? (180 + 60 * q()) : u;
      return <g key={k}>
        <rect x={x} y={w ? base - h * e : base} width={84} height={h * e} rx={6} fill={w ? POS : NEG} fillOpacity={0.7} />
        <rect x={x} y={w ? base - 4 : base + u} width={84} height={(w ? 4 : u * 0.27) * tip} rx={4} fill="#E0566A" />
      </g>; })}
    <Hero x={420} y={230} s="9 / 10" size={120} c={NEG} o={rp(t, b[0], 0.4)} />
    <Tag x={1560} y={base + u + u * 0.27 + 50} s="−27%" bg={NEG} size={28} o={rp(t, b[0] + 0.5)} />
  </Svg>;
};

// ═════════ 10 · TQQQ makes it worse: the same moves, amplified, on a cheaper fund.  b = [TQQQ]
const QW = (() => { const q = rng(3); let v = 0; return Array.from({ length: 120 }, () => (v += (q() - 0.5) * 1.6)); })();
export const Amplify: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const X = (i: number) => 280 + i * 11.2; const a = rp(t, b[0] - 0.1, 0.9, EIO);
  const qp = QW.map((v, i) => [X(i), 300 - v * 10] as P2); const tp = QW.map((v, i) => [X(i), 620 - v * 10 * lerp(1, 2.6, a)] as P2);
  return <><Svg>
    {dr(smoothPath(qp), rp(t, 0, 1.2), "#fff", 3.5)}
    {dr(smoothPath(tp), rp(t, b[0] - 0.2, 1.2), NEG, 3.5)}
    <line x1={280} x2={1620} y1={300} y2={300} stroke={W(0.2)} strokeDasharray="4 8" /><line x1={280} x2={1620} y1={620} y2={620} stroke={W(0.2)} strokeDasharray="4 8" />
    <Tag x={1720} y={300} s="QQQ" size={34} /><Tag x={1720} y={620} s="TQQQ" bg={NEG} size={34} o={rp(t, b[0])} />
  </Svg><LogoAt slug="invesco" t={t} at={0.3} x={1720} y={220} h={40} /><LogoAt slug="proshares" t={t} at={b[0] + 0.2} x={1720} y={540} h={40} /></>;
};

// ═════════ 11 · Same exposure, about twice the shares: 100 vs 210 on a level beam.  b = [twice]
export const Shares210: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const beamY = 760, L = 560, Rx = 1360; const tilt = Math.sin(Math.max(0, 1.2 - t) * 4) * 4 * c01(1.2 - t);
  const dots = (n: number, cx: number, cols: number, col: string, e0: number) => Array.from({ length: n }, (_, i) => { const r = Math.floor(i / cols), c = i % cols; const e = rp(t, e0 + i * 0.004, 0.25);
    return <circle key={i} cx={cx + (c - (cols - 1) / 2) * 25} cy={beamY - 30 - r * 24 - (1 - e) * 60} r={10} fill={col} opacity={e} />; });
  return <Svg>
    <g transform={`rotate(${tilt} 960 ${beamY})`}>
      <line x1={L - 260} x2={Rx + 260} y1={beamY} y2={beamY} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
      {dots(100, L, 10, "#fff", 0.1)}{dots(210, Rx, 15, NEG, 0.6)}
    </g>
    <path d={`M960,${beamY} L920,${beamY + 80} L1000,${beamY + 80} Z`} fill="none" stroke="#fff" strokeWidth={3} />
    <Lb x={960} y={beamY + 130} s="$ exposure =" size={30} />
    <Tag x={L} y={300} s="QQQ · 100" size={34} /><Tag x={Rx} y={300} s="TQQQ · 210" bg={NEG} size={34} o={rp(t, 0.6)} />
    <Hero x={960} y={250} s="≈2×" size={130} c={NEG} o={rp(t, b[0], 0.4)} />
  </Svg>;
};

// ═════════ 12 · Every cent hurts about twice as much: shared ¢ axis, 4¢ of 29¢ = 14 % vs 4¢ of 15¢ = 27 %.  b = [twice]
export const PerCent: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const x0 = 360, k = 36; const rows: [string, number, string, number][] = [["QQQ", SRC.qqqStopCents, "14%", 330], ["TQQQ", SRC.stopCents, "27%", 600]];
  return <Svg>
    {Array.from({ length: 31 }, (_, c) => <g key={c}><line x1={x0 + c * k} x2={x0 + c * k} y1={820} y2={c % 5 ? 832 : 842} stroke={W(0.5)} />{c % 5 === 0 && <Lb x={x0 + c * k} y={878} s={`${c}¢`} size={24} />}</g>)}
    {rows.map(([s, cents, p, y], i) => { const e = rp(t, 0.1 + i * 0.4, 0.8, EIO); const bite = rp(t, 0.9 + i * 0.4, 0.4); const w = cents * k * e;
      return <g key={s}>
        <Tag x={x0 - 110} y={y + 50} s={s} bg={i ? NEG : "#fff"} size={32} />
        <rect x={x0} y={y} width={w} height={100} rx={10} fill="#fff" fillOpacity={0.14} stroke="#fff" strokeWidth={2} />
        <rect x={x0} y={y} width={4 * k * bite} height={100} rx={10} fill={NEG} fillOpacity={0.85} />
        <Lb x={x0 + w + 24} y={y + 66} s={`${cents}¢`} a="start" size={40} c="#fff" o={e} />
        <Lb x={x0 + 4 * k / 2} y={y + 150} s="4¢" size={30} c={NEG} o={bite} />
        <Hero x={1700} y={y + 80} s={p} size={110} c={i ? NEG : "#fff"} o={bite} />
      </g>; })}
    <Hero x={1700} y={210} s="≈2×" size={100} c={NEG} o={rp(t, b[0], 0.4)} />
  </Svg>;
};

// ═════════ 13 · Leverage multiplies the edge and the costs: two vectors scaled by L.  b = [edge, costs]
export const LevVec: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const O: P2 = [560, 640]; const ae = -0.55, ac = 0.45; const le = lerp(180, 520, rp(t, b[0] - 0.4, 0.8, EIO)), lc = lerp(120, 350, rp(t, b[1] - 0.4, 0.8, EIO));
  const tipE: P2 = [O[0] + Math.cos(ae) * le, O[1] + Math.sin(ae) * le], tipC: P2 = [O[0] + Math.cos(ac) * lc, O[1] + Math.sin(ac) * lc];
  const arrow = (tip: P2, col: string, a: number) => <g><line x1={O[0]} y1={O[1]} x2={tip[0]} y2={tip[1]} stroke={col} strokeWidth={7} strokeLinecap="round" />
    <path d={`M${tip[0]},${tip[1]} L${tip[0] - Math.cos(a - 0.4) * 34},${tip[1] - Math.sin(a - 0.4) * 34} L${tip[0] - Math.cos(a + 0.4) * 34},${tip[1] - Math.sin(a + 0.4) * 34} Z`} fill={col} /></g>;
  return <Svg>
    {[180, 360, 540].map((r) => <circle key={r} cx={O[0]} cy={O[1]} r={r} fill="none" stroke={W(0.1)} strokeDasharray="3 9" />)}
    <line x1={O[0] - 100} x2={O[0] + 1000} y1={O[1]} y2={O[1]} stroke={W(0.3)} />
    <line x1={O[0]} y1={O[1]} x2={O[0] + Math.cos(ae) * 180} y2={O[1] + Math.sin(ae) * 180} stroke={W(0.35)} strokeWidth={14} strokeLinecap="round" />
    <line x1={O[0]} y1={O[1]} x2={O[0] + Math.cos(ac) * 120} y2={O[1] + Math.sin(ac) * 120} stroke={W(0.35)} strokeWidth={14} strokeLinecap="round" />
    {arrow(tipE, POS, ae)}{arrow(tipC, NEG, ac)}
    <Lb x={tipE[0] + 30} y={tipE[1]} s="L · edge" a="start" size={40} c={POS} />
    <Lb x={tipC[0] + 30} y={tipC[1] + 30} s="L · cost" a="start" size={40} c={NEG} o={rp(t, b[1] - 0.3)} />
    <Hero x={1500} y={330} s="× L" size={150} c="#fff" o={rp(t, 0.2)} />
  </Svg>;
};

// ═════════ 14 · The independent engine measures the stop from the planned price, not the fill.  b = [measures, planned]
export const Planned: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const k = 30, yP = 300, yF = yP - 2 * k; const x1 = 560, x2 = 1260; const e1 = rp(t, 0.3, 0.7, EIO), e2 = rp(t, b[0], 0.7, EIO); const pl = rp(t, b[1] - 0.2, 0.4);
  const brk = (x: number, y0: number, e: number, col: string) => <g opacity={e}><rect x={x - 70} y={y0} width={140} height={15 * k * e} rx={8} fill={col} fillOpacity={0.15} stroke={col} strokeWidth={3} />
    <line x1={x - 110} x2={x + 110} y1={y0 + 15 * k * e} y2={y0 + 15 * k * e} stroke={col} strokeWidth={5} /><Lb x={x + 100} y={y0 + 15 * k / 2} s="15¢" a="start" size={34} c={col} /></g>;
  return <Svg>
    <line x1={300} x2={1620} y1={yP} y2={yP} stroke="#fff" strokeWidth={3} strokeDasharray="10 8" />
    <line x1={300} x2={1620} y1={yF} y2={yF} stroke={NEG} strokeWidth={3} />
    <Tag x={1700} y={yP} s="planned" size={30} o={0.5 + 0.5 * pl} /><Tag x={1700} y={yF} s="fill" bg={NEG} size={30} />
    <Lb x={300} y={yF + k + 12} s="2¢" a="end" size={30} c={NEG} />
    {brk(x1, yF, e1, C.peach)}{brk(x2, yP, e2, TEAL)}
    <Tag x={x1 - 230} y={yF + 15 * k} s="mine" bg={C.peach} size={32} o={e1} /><Tag x={x2 + 260} y={yP + 15 * k} s="independent" bg={TEAL} size={32} o={e2} />
    <circle cx={x2} cy={yP} r={14} fill="#fff" opacity={pl} /><Pulse x={x2} y={yP} t={t} at={b[1]} c={TEAL} />
  </Svg>;
};

// ═════════ 15 · At 2¢ the independent engine: $25,000 → $43,000 after 8 years.  b = [forty-three, eight]
const P43 = (() => { const q = rng(43); const n = 160; const out: number[] = []; let w = 0; for (let i = 0; i <= n; i++) { const u = i / n; w = w * 0.9 + (q() - 0.5) * 0.1; const dip = -2.3 * Math.exp(-((u - 0.55) ** 2) / 0.03); out.push(Math.exp(Math.log(25000) + u * Math.log(43000 / 25000) + 0.9 * Math.sin(u * Math.PI * 1.1) * 0.6 + dip + w * Math.sin(Math.PI * u))); } out[n] = 43000; return out; })();
const X8 = (u: number) => 300 + u * 1260; const Y43 = (v: number) => 820 - ((Math.log10(v) - 3) / 3) * 620;
export const Ends43: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const d = rp(t, 0.2, b[0] + 0.1, EIO); const pts = P43.map((v, i) => [X8(i / 160), Y43(v)] as P2); const k = Math.round(d * 160);
  return <Svg>
    {[3, 4, 5, 6].map((p) => <g key={p}><line x1={300} x2={1560} y1={Y43(10 ** p)} y2={Y43(10 ** p)} stroke={W(0.14)} /><Lb x={280} y={Y43(10 ** p) + 9} s={["$1K", "$10K", "$100K", "$1M"][p - 3]} a="end" size={26} /></g>)}
    {Array.from({ length: 9 }, (_, y) => <g key={y} opacity={rp(t, b[1] - 0.6 + y * 0.06, 0.3)}><line x1={X8(y / 8)} x2={X8(y / 8)} y1={820} y2={834} stroke={W(0.5)} /><Lb x={X8(y / 8)} y={872} s={`${y}`} size={26} c={y === 8 ? TEAL : C.text2} /></g>)}
    <Lb x={1600} y={872} s="yrs" a="start" size={26} o={rp(t, b[1])} />
    <line x1={300} x2={1560} y1={Y43(25000)} y2={Y43(25000)} stroke="#fff" strokeDasharray="6 8" strokeOpacity={0.5} />
    {dr(pth(pts), d, TEAL, 4)}
    <circle cx={pts[k][0]} cy={pts[k][1]} r={10} fill={TEAL} />
    <Lb x={320} y={Y43(25000) + 44} s="$25,000" a="start" size={30} c="#fff" />
    <Hero x={1560} y={Y43(43000) - 50} s="$43,000" size={100} c={TEAL} a="end" o={rp(t, b[0] - 0.1, 0.4)} />
    <Tag x={1700} y={170} s="2¢" bg={NEG} size={34} />
  </Svg>;
};

// ═════════ 16 · With a 90 % drawdown on the way: the underwater curve (its own scale, trough = −90 %).  b = [ninety]
const DD = (() => { let pk = 0; return P43.map((v) => { pk = Math.max(pk, v); return v / pk - 1; }); })(); const DDmin = Math.min(...DD);
export const Under90: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const Y = (d: number) => 260 + (d / DDmin) * 0.9 * 560; const pts = DD.map((d, i) => [X8(i / 160), Y(d)] as P2); const ki = DD.indexOf(DDmin); const fill = rp(t, 0.1, 1.2, EIO);
  return <Svg>
    {[0, 25, 50, 75, 90].map((p) => <g key={p}><line x1={300} x2={1560} y1={260 + p / 100 * 560} y2={260 + p / 100 * 560} stroke={p === 90 ? NEG : W(0.12)} strokeDasharray={p === 90 ? "8 8" : undefined} /><Lb x={280} y={260 + p / 100 * 560 + 9} s={p ? `−${p}%` : "0"} a="end" size={26} c={p === 90 ? NEG : C.text2} /></g>)}
    <path d={`${pth(pts.slice(0, Math.max(2, Math.round(161 * fill))))} L${pts[Math.max(1, Math.round(160 * fill))][0]},260 L300,260 Z`} fill={NEG} fillOpacity={0.3} />
    {dr(pth(pts), fill, NEG, 3)}
    <g opacity={rp(t, b[0] - 0.2, 0.4)}><circle cx={pts[ki][0]} cy={pts[ki][1]} r={13} fill={NEG} /><Pulse x={pts[ki][0]} y={pts[ki][1]} t={t} at={b[0]} c={NEG} /></g>
    <Hero x={1500} y={760} s="−90%" size={170} c={NEG} a="end" o={rp(t, b[0] - 0.2, 0.4)} />
  </Svg>;
};

// ═════════ 17 · −90 % needs +900 %: the recovery hyperbola g = 1/(1−d) − 1.  b = [nine(hundred), zero]
export const Recover: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const X = (d: number) => 320 + d * 1300, Y = (g: number) => 840 - g / 10 * 640; const G = (d: number) => 1 / (1 - d) - 1;
  const pts = Array.from({ length: 200 }, (_, k) => { const d = (k / 199) * 0.915; return [X(d), Y(G(d))] as P2; }); const hit = rp(t, b[0] - 0.3, 0.5);
  const sq = rp(t, b[1] - 0.5, 0.8, EIO);
  return <Svg>
    <line x1={X(0)} x2={X(1)} y1={Y(0)} y2={Y(0)} stroke={W(0.6)} strokeWidth={2} /><line x1={X(0)} x2={X(0)} y1={Y(0)} y2={Y(10.3)} stroke={W(0.6)} strokeWidth={2} />
    <line x1={X(1)} x2={X(1)} y1={Y(0)} y2={Y(10.3)} stroke={W(0.3)} strokeDasharray="6 8" />
    {[0, 0.25, 0.5, 0.75, 0.9].map((d) => <Lb key={d} x={X(d)} y={Y(0) + 44} s={d ? `−${Math.round(d * 100)}%` : "0"} size={26} c={d === 0.9 ? NEG : C.text2} />)}
    {[1, 3, 9].map((g) => <Lb key={g} x={X(0) - 20} y={Y(g) + 9} s={`+${g * 100}%`} a="end" size={26} c={g === 9 ? POS : C.text2} />)}
    <Lb x={960} y={Y(5.5)} s="g = 1 / (1 − d) − 1" size={46} c={W(0.85)} o={rp(t, 0.5)} />
    {dr(pth(pts), rp(t, 0.1, 1.6, EIO), C.peach, 5)}
    {[0.5, 0.75].map((d, k) => <g key={d} opacity={rp(t, 0.9 + k * 0.3)}><path d={`M${X(d)},${Y(0)} L${X(d)},${Y(G(d))} L${X(0)},${Y(G(d))}`} fill="none" stroke={W(0.4)} strokeDasharray="5 7" /><circle cx={X(d)} cy={Y(G(d))} r={8} fill={C.peach} /></g>)}
    <g opacity={hit}><path d={`M${X(0.9)},${Y(0)} L${X(0.9)},${Y(9)} L${X(0)},${Y(9)}`} fill="none" stroke="#fff" strokeWidth={2.5} strokeDasharray="8 7" />
      <circle cx={X(0.9)} cy={Y(9)} r={15} fill={POS} /><Pulse x={X(0.9)} y={Y(9)} t={t} at={b[0]} /></g>
    <Hero x={X(0.9) - 40} y={Y(9) + 20} s="+900%" size={120} c={POS} a="end" o={hit} />
    <g opacity={sq}><rect x={440} y={300} width={200} height={200} fill="none" stroke="#fff" strokeWidth={2.5} strokeDasharray="5 6" />
      <rect x={440} y={500 - 200 * lerp(0.1, 1, sq)} width={200} height={200 * lerp(0.1, 1, sq)} fill={POS} fillOpacity={0.3} />
      <rect x={440} y={480} width={200} height={20} fill={NEG} fillOpacity={0.9} /><Lb x={420} y={498} s="10%" a="end" size={26} c={NEG} /><Lb x={420} y={320} s="100%" a="end" size={26} /></g>
  </Svg>;
};

// ═════════ 18 · Kahneman: losses hurt about twice as much as equal gains please (prospect-theory value function, λ = 2).  b = [losses, twice, gains]
export const ValueFn: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const cx = 1120, cy = 480, sx = 560, sy = 260; const v = (x: number) => x >= 0 ? Math.pow(x, 0.85) : -2 * Math.pow(-x, 0.85);
  const gains = Array.from({ length: 80 }, (_, k) => { const x = (k / 79); return [cx + x * sx, cy - v(x) * sy * 0.6] as P2; });
  const loss = Array.from({ length: 80 }, (_, k) => { const x = -(k / 79) * 0.75; return [cx + x * sx, cy - v(x) * sy * 0.6] as P2; });
  const lb = rp(t, b[0] - 0.2, 0.9, EIO), gb = rp(t, 0.2, 0.9, EIO); const tw = rp(t, b[1] - 0.2, 0.6, EIO); const x1 = 0.5;
  const gy = cy - v(x1) * sy * 0.6, ly = cy - v(-x1) * sy * 0.6;
  return <><Svg>
    <line x1={cx - sx * 0.8} x2={cx + sx} y1={cy} y2={cy} stroke={W(0.5)} strokeWidth={2} /><line x1={cx} x2={cx} y1={cy - 330} y2={cy + 420} stroke={W(0.5)} strokeWidth={2} />
    <Lb x={cx + sx} y={cy + 40} s="gain" a="end" size={28} c={POS} /><Lb x={cx - sx * 0.8} y={cy - 18} s="loss" a="start" size={28} c={NEG} />
    <Lb x={cx + 18} y={cy - 300} s="v(x)" a="start" size={30} c="#fff" />
    {dr(smoothPath(gains), gb, POS, 5)}{dr(smoothPath(loss), lb, NEG, 5)}
    <g opacity={tw}>
      <line x1={cx + x1 * sx} x2={cx + x1 * sx} y1={cy} y2={gy} stroke={POS} strokeWidth={10} strokeLinecap="round" />
      <line x1={cx - x1 * sx} x2={cx - x1 * sx} y1={cy} y2={lerp(cy, ly, tw)} stroke={NEG} strokeWidth={10} strokeLinecap="round" />
      <Lb x={cx - x1 * sx - 30} y={(cy + ly) / 2 + 10} s="≈2×" a="end" size={60} c={NEG} />
    </g>
    <Lb x={cx + sx * 0.55} y={cy + 230} s="λ ≈ 2" size={54} c="#fff" o={rp(t, b[2] - 0.3, 0.5)} />
  </Svg>
    <PersonBadge slug="daniel-kahneman" name="Daniel Kahneman" role="Nobel 2002" t={t} at={0} x={330} y={330} r={150} />
    <LogoAt slug="nobel-prize" t={t} at={0.4} x={330} y={760} h={70} /></>;
};

// ═════════ 19 · Nobody sits through that: holders (dots) ride the −90 % path and drop off; empty comment bubbles remain.  b = [comments]
const HOLD = (() => { const q = rng(77); return Array.from({ length: 40 }, () => ({ dx: (q() - 0.5) * 220, dy: (q() - 0.5) * 120, th: -0.05 - q() * 0.8 })); })();
export const Nobody: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const Y = (d: number) => 300 + (d / DDmin) * 0.9 * 520; const ride = rp(t, 0.1, 2.6, lin); const ki = DD.indexOf(DDmin); const i = Math.round(ride * ki);
  const pts = DD.slice(0, ki + 1).map((d, j) => [X8(j / 160) - 0, Y(d)] as P2); const cur = pts[Math.min(i, pts.length - 1)]; const dcur = DD[Math.min(i, ki)] / DDmin * -0.9;
  return <Svg>
    {dr(pth(pts), ride, NEG, 3)}
    {HOLD.map((h, k) => { const off = dcur < h.th;
      return <circle key={k} cx={cur[0] + h.dx} cy={cur[1] - 110 + h.dy} r={12} fill={C.peach} opacity={off ? 0 : 0.9} />; })}
    <Hero x={pts[ki][0] + 70} y={pts[ki][1] + 30} s="−90%" size={90} c={NEG} a="start" o={c01((ride - 0.95) * 10)} />
    {[0, 1, 2].map((k) => { const e = rp(t, b[0] - 1.0 + k * 0.25, 0.4); const x = 1320 + k * 190, y = 380 + (k % 2) * 60;
      return <g key={k} opacity={e} transform={`translate(${x},${y + (1 - e) * 20})`}><rect x={-80} y={-46} width={160} height={92} rx={24} fill="rgba(255,255,255,0.9)" /><path d="M-40,46 L-56,76 L-16,46 Z" fill="rgba(255,255,255,0.9)" />
        {[-34, 0, 34].map((dx) => <circle key={dx} cx={dx} cy={0} r={9} fill="#0A0A0A" opacity={0.6} />)}</g>; })}
  </Svg>;
};

