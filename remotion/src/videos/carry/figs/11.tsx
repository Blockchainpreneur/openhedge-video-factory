// 11_risk — native 1920×1080 figures: the risks no backtest shows (FTX, LTCM, steamroller, carry crashes, taxes).
import React from "react";
import { Easing } from "remotion";
import { C, display, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, rng, fmt, Tag, EIO, EZ, GOLD, TEAL } from "../../gpt2/hooks";
import { Svg, L, Big, P, W, gauss } from "../../gpt2/figs/A05";
import { LogoAt, PersonBadge } from "../../gpt2/media";
import { SRC } from "../data";

type F = React.FC<{ t: number; b?: number[] }>;
const LIN = Easing.linear;
const bb = (b: number[] | undefined, i: number, d = 99) => (b && b[i] !== undefined ? b[i] : d);
const Abs: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ position: "absolute", inset: 0 }}>{children}</div>;
const arrow = (x: number, y: number, dx: number, dy: number, c: string, w = 5) => { const a = Math.atan2(dy, dx); const [x2, y2] = [x + dx, y + dy];
  return <g><line x1={x} y1={y} x2={x2} y2={y2} stroke={c} strokeWidth={w} strokeLinecap="round" /><path d={`M${x2 + Math.cos(a + 2.6) * 26},${y2 + Math.sin(a + 2.6) * 26} L${x2},${y2} L${x2 + Math.cos(a - 2.6) * 26},${y2 + Math.sin(a - 2.6) * 26}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" /></g>; };

// ── 1 · What a backtest sees: the sample histogram inside a window; the tail outside it is unseen.  b = [backtest, show]
const HIST = (() => { const q = rng(9); const bins = new Array(40).fill(0); for (let i = 0; i < 4000; i++) { const v = gauss(q) * 0.16; const k = Math.floor((v + 1) * 20); if (k >= 0 && k < 40) bins[k]++; } const m = Math.max(...bins); return bins.map((v) => v / m); })();
export const Unseen: F = ({ t, b }) => {
  const x0 = 640, x1 = 1520, base = 720, bw = (x1 - x0) / 40; const win = rp(t, bb(b, 0, 1.5), 0.6, EIO), tail = rp(t, bb(b, 1, 2.3), 0.7, EIO);
  return <Svg>
    <line x1={200} x2={x1 + 60} y1={base} y2={base} stroke={W(0.35)} />
    {HIST.map((v, i) => { const e = rp(t, 0.05 + i * 0.02, 0.5, EIO); return <rect key={i} x={x0 + i * bw + 2} y={base - v * 440 * e} width={bw - 4} height={v * 440 * e} fill={C.peach} fillOpacity={0.75} />; })}
    <rect x={x0 - 30} y={220} width={(x1 - x0 + 60) * win} height={base - 200} fill="none" stroke={W(0.7)} strokeWidth={2.5} strokeDasharray="10 8" />
    <Tag x={(x0 + x1) / 2} y={190} s="backtest" size={32} o={win} />
    <g opacity={tail}>{[0.06, 0.1, 0.05, 0.14, 0.08, 0.2].map((v, i) => <rect key={i} x={240 + i * 60} y={base - v * 440} width={44} height={v * 440} fill="none" stroke={NEG} strokeWidth={2.5} strokeDasharray="6 6" />)}
      <rect x={210} y={220} width={390} height={base - 200} fill={NEG} fillOpacity={0.06} /><Big x={405} y={480} s="?" a="middle" size={200} c={NEG} /></g>
    <L x={(x0 + x1) / 2} y={base + 46} s="0" size={26} o={rp(t, 0.4)} /><L x={x1 + 60} y={base + 46} s="return →" a="end" size={26} o={rp(t, 0.4)} />
  </Svg>;
};

// ── 2/3 · The exchange container: coins (+1) and short (−1) inside; funding pulses flow out to you, then stop and the box cracks.
const BX0 = 360, BX1 = 1240, BY0 = 280, BY1 = 720, YOU = [1620, 500] as const;
const Box: React.FC<{ t: number; chan: number; flowFrom: number; stopAt: number; crack: number; brk: number }> = ({ t, chan, flowFrom, stopAt, crack, brk }) => {
  const col = crack > 0 ? NEG : W(0.8); const mid = (BX0 + BX1) / 2; const fall = brk;
  const pulses = Array.from({ length: 24 }, (_, k) => { const t0 = flowFrom + k * 0.22; const tt = Math.min(t, stopAt); const u = (tt - t0) / 0.9; if (u < 0 || u > 1) return null; const frozen = t > stopAt;
    const x = lerp(BX1, YOU[0] - 60, u), y = BY0 + 220 - Math.sin(Math.PI * u) * 120; return <circle key={k} cx={x} cy={y} r={11} fill={frozen ? NEG : POS} opacity={frozen ? 1 - c01((t - stopAt) / 0.8) : 1} />; });
  const zig = Array.from({ length: 9 }, (_, i) => `${i ? "L" : "M"}${mid + (i % 2 ? 26 : -26)},${BY0 - 20 + i * ((BY1 - BY0 + 40) / 8)}`).join("");
  return <Svg>
    <g transform={`translate(${-fall * 40} ${fall * 160}) rotate(${-fall * 6} ${BX0} ${BY1})`}><path d={`M${mid},${BY0} L${BX0 + 30},${BY0} Q${BX0},${BY0} ${BX0},${BY0 + 30} L${BX0},${BY1 - 30} Q${BX0},${BY1} ${BX0 + 30},${BY1} L${mid},${BY1}`} fill={crack ? "rgba(255,155,143,0.06)" : "rgba(255,255,255,0.04)"} stroke={col} strokeWidth={4} />
      <g opacity={1 - fall * 0.6}>{arrow(mid - 220, 600, 0, -220, POS, 8)}<L x={mid - 220} y={650} s="coins +1" size={30} c={POS} /></g></g>
    <g transform={`translate(${fall * 40} ${fall * 180}) rotate(${fall * 7} ${BX1} ${BY1})`}><path d={`M${mid},${BY0} L${BX1 - 30},${BY0} Q${BX1},${BY0} ${BX1},${BY0 + 30} L${BX1},${BY1 - 30} Q${BX1},${BY1} ${BX1 - 30},${BY1} L${mid},${BY1}`} fill={crack ? "rgba(255,155,143,0.06)" : "rgba(255,255,255,0.04)"} stroke={col} strokeWidth={4} />
      <g opacity={1 - fall * 0.6}>{arrow(mid + 220, 380, 0, 220, NEG, 8)}<L x={mid + 220} y={350} s="short −1" size={30} c={NEG} /></g></g>
    <line x1={mid} x2={mid} y1={BY0 + 20} y2={BY1 - 20} stroke={W(0.25)} strokeDasharray="5 8" opacity={1 - crack} />
    <path d={zig} fill="none" stroke={NEG} strokeWidth={5} pathLength={1} strokeDasharray={`${crack} 1`} strokeLinejoin="round" />
    <path d={`M${BX1},${BY0 + 220} Q${(BX1 + YOU[0]) / 2},${BY0 + 100} ${YOU[0] - 60},${BY0 + 220}`} fill="none" stroke={W(0.3)} strokeDasharray="5 8" pathLength={1} style={{ strokeDasharray: `${chan} 1` }} />
    {pulses}
    <circle cx={YOU[0]} cy={YOU[1]} r={46} fill={C.peach} opacity={chan} /><L x={YOU[0]} y={YOU[1] + 96} s="you" size={30} o={chan} />
  </Svg>;
};
export const ExchangePays: F = ({ t, b }) => <>
  <Box t={t} chan={rp(t, 0.3, 0.8)} flowFrom={bb(b, 1, 2.0)} stopAt={99} crack={0} brk={0} />
  <Abs><Svg><Tag x={(BX0 + BX1) / 2} y={BY0 - 50} s="exchange" size={34} o={rp(t, bb(b, 0, 1.3), 0.5)} /></Svg></Abs>
</>;
export const FTXStop: F = ({ t, b }) => { const st = bb(b, 1, 2.5); return <>
  <Box t={t} chan={1} flowFrom={-1.5} stopAt={st} crack={rp(t, st + 0.5, 0.8, EIO)} brk={0} />
  <Abs><Svg><Tag x={(BX0 + BX1) / 2 + 250} y={BY0 - 52} s="Nov 2022" size={32} bg={NEG} o={rp(t, 0.3)} />
    <Tag x={YOU[0] - 120} y={YOU[1] - 170} s="payments stopped" size={30} bg={NEG} o={rp(t, st + 0.2)} /></Svg></Abs>
  <LogoAt slug="ftx" t={t} at={bb(b, 0, 1.8)} x={(BX0 + BX1) / 2 - 150} y={BY0 - 56} h={64} />
</>; };

// ── 4 · Payoff diagram: long (+1) + short (−1) = flat 0; then the venue fails and both halves go to −100 %.  b = [perfectly, lost]
export const HedgeFall: F = ({ t, b }) => {
  const ox = 960, oy = 380, k = 4.2, X = (p: number) => ox + p * 10, Y = (v: number) => oy - v * k; const l1 = rp(t, 0.1, 0.8, EIO), l2 = rp(t, 0.7, 0.8, EIO), sum = rp(t, bb(b, 0, 2.3), 0.7, EIO); const fall = rp(t, bb(b, 1, 4.3), 0.8, EIO);
  const dy = fall * 100 * k;
  return <>
    <Svg>
      <line x1={X(-52)} x2={X(52)} y1={oy} y2={oy} stroke={W(0.4)} /><line x1={ox} x2={ox} y1={Y(60)} y2={Y(-105)} stroke={W(0.4)} />
      {[-50, 50].map((p) => <L key={p} x={X(p)} y={oy + 40} s={`${p > 0 ? "+" : ""}${p}%`} size={26} o={1 - fall} />)}<L x={X(52)} y={oy - 20} s="price" a="end" size={26} o={1 - fall} />
      <line x1={X(-52)} x2={X(52)} y1={Y(-100)} y2={Y(-100)} stroke={NEG} strokeDasharray="6 8" opacity={fall} /><L x={X(-52) - 16} y={Y(-100) + 9} s="−100%" a="end" size={30} c={NEG} o={fall} />
      <g transform={`translate(0 ${dy})`}>
        <path d={`M${X(-50)},${Y(-50)} L${lerp(X(-50), X(50), l1)},${lerp(Y(-50), Y(50), l1)}`} stroke={POS} strokeWidth={5} opacity={1 - fall * 0.5} />
        <path d={`M${X(-50)},${Y(50)} L${lerp(X(-50), X(50), l2)},${lerp(Y(50), Y(-50), l2)}`} stroke={NEG} strokeWidth={5} opacity={1 - fall * 0.5} />
        <path d={`M${X(-50)},${oy} L${lerp(X(-50), X(50), sum)},${oy}`} stroke={fall > 0.05 ? NEG : "#fff"} strokeWidth={9} strokeLinecap="round" />
        <Tag x={X(50) + 110} y={Y(50)} s="coins +1" bg={POS} size={28} o={l1 * (1 - fall)} /><Tag x={X(50) + 110} y={Y(-50)} s="short −1" bg={NEG} size={28} o={l2 * (1 - fall)} />
        <Tag x={X(50) + 110} y={oy} s="= 0" size={32} o={sum * (1 - fall)} />
      </g>
      <Big x={X(50) + 60} y={Y(-100) + 20} s="both" size={90} c={NEG} o={fall} />
    </Svg>
    <LogoAt slug="ftx" t={t} at={0.1} x={300} y={170} h={52} />
  </>;
};

// ── 5 · More zeros: $10,000 → $4,600,000,000 on a log ladder.  b = [more, zeros]
export const Zeros: F = ({ t, b }) => {
  const x0 = 300, x1 = 1620, X = (e: number) => x0 + ((e - 4) / 6) * (x1 - x0), ay = 640; const mv = rp(t, bb(b, 0, 1.7), 1.1, EIO); const e = lerp(4, Math.log10(SRC.ltcmLoss * 1e9), mv);
  const steps = ["$10,000", "$100,000", "$1,000,000", "$10,000,000", "$100,000,000", "$1,000,000,000", "$4,600,000,000"]; const s = steps[Math.min(6, Math.floor(mv * 6.999))]; const z = rp(t, bb(b, 1, 2.4), 0.4);
  return <Svg>
    <line x1={x0} x2={x1} y1={ay} y2={ay} stroke={W(0.5)} strokeWidth={2} />
    {[4, 5, 6, 7, 8, 9, 10].map((k) => <g key={k}><line x1={X(k)} x2={X(k)} y1={ay - 14} y2={ay + 14} stroke={W(0.7)} strokeWidth={2} /><text x={X(k)} y={ay + 60} textAnchor="middle" fill={W(0.7)} fontFamily={display} fontSize={34} fontWeight={300}>10<tspan dy={-16} fontSize={22}>{k}</tspan></text>
      {Array.from({ length: 8 }, (_, j) => k < 10 && <line key={j} x1={X(k + Math.log10(j + 2))} x2={X(k + Math.log10(j + 2))} y1={ay - 7} y2={ay + 7} stroke={W(0.35)} />)}</g>)}
    <rect x={x0} y={ay - 5} width={X(e) - x0} height={10} fill={mv > 0.98 ? NEG : C.peach} rx={5} />
    <circle cx={X(e)} cy={ay} r={18} fill={mv > 0.98 ? NEG : C.peach} />
    <text x={960} y={420} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={150} letterSpacing="-0.04em" style={{ fontVariantNumeric: "tabular-nums" }}>
      {s.split("").map((ch, i) => <tspan key={i} fill={ch === "0" && i > 2 ? lerp(0, 1, z) > 0.5 ? GOLD : "#fff" : mv > 0.98 && i < 2 ? NEG : "#fff"}>{ch}</tspan>)}</text>
    <L x={X(4)} y={ay - 40} s="this trade" size={28} o={rp(t, 0.3)} /><L x={X(Math.log10(4.6e9))} y={ay - 40} s="LTCM" size={30} c={NEG} o={mv} />
  </Svg>;
};

// ── 6 · 1998, LTCM: a convergence trade — two prices pulled together; the spread shrinks to zero.  b = [long-term]
export const Converge: F = ({ t, b }) => {
  const x0 = 520, x1 = 1640, n = 80, X = (i: number) => x0 + (i / (n - 1)) * (x1 - x0); const q = rng(5); const nz = Array.from({ length: n }, () => (q() - 0.5) * 10);
  const g = (i: number) => 150 * (1 - i / (n - 1)) ** 1.3; const A = (i: number) => 470 - g(i) + nz[i], B = (i: number) => 470 + g(i) - nz[i] * 0.8; const dr = rp(t, 0.2, 1.8, EIO); const m = Math.max(2, Math.floor(dr * n));
  const pa = Array.from({ length: m }, (_, i) => `${i ? "L" : "M"}${X(i)},${A(i)}`).join(""), pb = Array.from({ length: m }, (_, i) => `${i ? "L" : "M"}${X(i)},${B(i)}`).join("");
  const area = `${pa} ${Array.from({ length: m }, (_, j) => `L${X(m - 1 - j)},${B(m - 1 - j)}`).join("")} Z`;
  return <Svg>
    <Big x={140} y={360} s={`${SRC.ltcmYear}`} size={170} c={C.peach} o={rp(t, 0.05, 0.5)} />
    <Tag x={290} y={460} s="LTCM" size={36} o={rp(t, bb(b, 0, 1.3), 0.5)} />
    <path d={area} fill={GOLD} fillOpacity={0.14} />
    <path d={pa} fill="none" stroke="#fff" strokeWidth={3.5} /><path d={pb} fill="none" stroke={TEAL} strokeWidth={3.5} />
    {[0.1, 0.35, 0.6, 0.85].map((u, i) => { const ii = Math.round(u * (n - 1)); const e = rp(t, 0.5 + u * 1.8, 0.4); return <g key={i} opacity={e}><line x1={X(ii)} x2={X(ii)} y1={A(ii) + 8} y2={B(ii) - 8} stroke={GOLD} strokeWidth={2.5} /><path d={`M${X(ii) - 9},${A(ii) + 20} L${X(ii)},${A(ii) + 8} L${X(ii) + 9},${A(ii) + 20} M${X(ii) - 9},${B(ii) - 20} L${X(ii)},${B(ii) - 8} L${X(ii) + 9},${B(ii) - 20}`} stroke={GOLD} strokeWidth={2.5} fill="none" /></g>; })}
    <circle cx={x1} cy={470} r={12} fill={GOLD} opacity={rp(t, 2.0)} /><L x={x1} y={430} s="spread → 0" size={28} c={GOLD} o={rp(t, 2.1)} />
  </Svg>;
};

// ── 7 · Small, steady spreads: twelve little convergences, each one a small step up.  b = [small, steady]
export const SmallSteps: F = ({ t, b }) => {
  const N = 12, xs = (i: number) => 300 + i * 115; const close = (i: number) => rp(t, 0.15 + i * 0.17, 0.35, EIO); const sm = rp(t, bb(b, 0, 0.6), 0.5), sd = rp(t, bb(b, 1, 1.1), 0.5);
  let eq = `M${260},${760}`; let lvl = 760; for (let i = 0; i < N; i++) { const c = close(i); eq += ` L${xs(i) + 40},${lvl} L${xs(i) + 40},${lvl - 22 * c}`; lvl -= 22 * c; } eq += ` L${xs(N - 1) + 100},${lvl}`;
  return <Svg>
    {Array.from({ length: N }, (_, i) => { const c = close(i); const gap = lerp(70, 0, c); const x = xs(i); return <g key={i}>
      <path d={`M${x - 40},${330 - 70} Q${x},${330 - gap * 0.6} ${x + 40},${330 - gap}`} fill="none" stroke="#fff" strokeWidth={3} /><path d={`M${x - 40},${330 + 70} Q${x},${330 + gap * 0.6} ${x + 40},${330 + gap}`} fill="none" stroke={TEAL} strokeWidth={3} />
      <circle cx={x + 40} cy={330} r={9} fill={POS} opacity={c} /></g>; })}
    <line x1={260} x2={1720} y1={760} y2={760} stroke={W(0.35)} />
    <path d={eq} fill="none" stroke={POS} strokeWidth={4} />
    <Tag x={600} y={540} s="small" bg={POS} size={32} o={sm} /><Tag x={1200} y={540} s="steady" bg={POS} size={32} o={sd} />
  </Svg>;
};

// ── 8 · Two partners, Nobel 1997, one year before 1998.  b = [myron, robert, nobel, before]
export const NobelPair: F = ({ t, b }) => {
  const nb = rp(t, bb(b, 2, 3.4), 0.6), bf = rp(t, bb(b, 3, 4.8) - 0.3, 0.7, EIO); const ring = rp(t, 0.1, 1.4, EIO);
  return <>
    <Svg>
      <circle cx={960} cy={360} r={330} fill="none" stroke={C.peach} strokeOpacity={0.3} strokeWidth={1.5} pathLength={1} strokeDasharray={`${ring} 1`} transform={`rotate(${-90 + t * 4} 960 360)`} />
      {Array.from({ length: 72 }, (_, i) => { const a = (i / 72) * Math.PI * 2 - t * 0.08; const [x1, y1] = P(a, 344, 960, 360), [x2, y2] = P(a, i % 6 ? 352 : 362, 960, 360); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={W(0.3)} opacity={ring} />; })}
      <g opacity={nb}><Big x={960} y={530} s={`${SRC.ltcmNobel}`} a="middle" size={84} c={GOLD} /></g>
      <g opacity={bf}><line x1={760} x2={lerp(760, 1160, bf)} y1={800} y2={800} stroke={W(0.6)} strokeWidth={3} />
        <circle cx={760} cy={800} r={13} fill={GOLD} /><L x={760} y={858} s={`${SRC.ltcmNobel} · Nobel`} size={28} c={GOLD} />
        <circle cx={1160} cy={800} r={13} fill={NEG} opacity={rp(t, bb(b, 3, 4.8) + 0.3)} /><L x={1160} y={858} s={`${SRC.ltcmYear} · LTCM`} size={28} c={NEG} o={rp(t, bb(b, 3, 4.8) + 0.3)} /></g>
    </Svg>
    <PersonBadge slug="myron-scholes" name="Myron Scholes" t={t} at={bb(b, 0, 1.0) - 0.2} x={640} y={340} r={150} />
    <PersonBadge slug="robert-merton" name="Robert Merton" t={t} at={bb(b, 1, 2.0) - 0.2} x={1280} y={340} r={150} />
    <LogoAt slug="nobel-prize" t={t} at={bb(b, 2, 3.4)} x={960} y={390} h={110} />
  </>;
};

// ── 9 · LTCM equity (shape): smooth climb, then −$4.6B in a few months.  b = [four, months]
const LT = (() => { const q = rng(13); const n = 120; let v = 1; const o: number[] = []; for (let i = 0; i < n; i++) { if (i < 92) v *= 1.012 + (q() - 0.5) * 0.008; else v *= 0.9 + (q() - 0.5) * 0.06; o.push(v); } return o; })();
export const LTCMLoss: F = ({ t, b }) => {
  const x0 = 260, x1 = 1500, n = LT.length, mx = Math.max(...LT), X = (i: number) => x0 + (i / (n - 1)) * (x1 - x0), Y = (v: number) => 800 - (v / mx) * 560; const dr = rp(t, 0.05, 1.2, EIO); const m = Math.max(2, Math.floor(dr * n));
  const d = LT.slice(0, m).map((v, i) => `${i ? "L" : "M"}${X(i)},${Y(v)}`).join(""); const crash = LT.slice(91, m).map((v, j) => `${j ? "L" : "M"}${X(91 + j)},${Y(v)}`).join(""); const ct = rp(t, bb(b, 0, 0.8), 0.9, EZ), mo = rp(t, bb(b, 1, 2.9), 0.6, EIO);
  return <Svg>
    <line x1={x0} x2={x1 + 40} y1={800} y2={800} stroke={W(0.4)} />
    <path d={d} fill="none" stroke="#fff" strokeWidth={3.5} /><path d={crash} fill="none" stroke={NEG} strokeWidth={6} />
    <Big x={1840} y={300} s={`−$${(SRC.ltcmLoss * ct).toFixed(1)}B`} a="end" size={150} c={NEG} o={rp(t, bb(b, 0, 0.8), 0.4)} />
    <g opacity={mo}><path d={`M${X(91)},${830} L${X(91)},${845} L${lerp(X(91), X(n - 1), mo)},${845} L${lerp(X(91), X(n - 1), mo)},${830}`} fill="none" stroke={NEG} strokeWidth={3} /><L x={(X(91) + X(n - 1)) / 2} y={885} s="months" size={28} c={NEG} /></g>
    <L x={X(91)} y={Y(LT[91]) - 40} s={`${SRC.ltcmYear}`} size={30} c={W(0.7)} o={rp(t, 0.8)} />
    <Tag x={x0 + 90} y={160} s="LTCM" size={32} o={rp(t, 0.2)} />
  </Svg>;
};

// ── 10 · The Fed organises a rescue: 14 bank nodes wire into LTCM.  b = [fed, rescue, fourteen]
export const FedRescue: F = ({ t, b }) => {
  const cx = 1000, cy = 480, R = 310, N = SRC.ltcmBanks; const r0 = bb(b, 1, 1.6), r1 = bb(b, 2, 2.4) + 0.3; const shown = (i: number) => rp(t, lerp(r0 - 0.4, r1 - 0.2, i / (N - 1)), 0.3);
  const cnt = Array.from({ length: N }, (_, i) => shown(i)).filter((v) => v > 0.5).length; const fed = rp(t, bb(b, 0, 0.6), 0.6);
  return <>
    <Svg>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.2)} strokeDasharray="3 9" />
      {Array.from({ length: N }, (_, i) => { const e = shown(i); const [x, y] = P(-Math.PI / 2 + (i / N) * Math.PI * 2, R, cx, cy); const u = ((t * 0.9 + i * 0.13) % 1);
        return <g key={i} opacity={e}><line x1={x} y1={y} x2={lerp(x, cx, e)} y2={lerp(y, cy, e)} stroke={POS} strokeWidth={2.5} strokeOpacity={0.6} />
          <circle cx={lerp(x, cx, u)} cy={lerp(y, cy, u)} r={6} fill={POS} opacity={e} /><rect x={x - 22} y={y - 22} width={44} height={44} rx={6} fill="none" stroke="#fff" strokeWidth={3} />
          <path d={`M${x - 14},${y + 12} h28 M${x - 10},${y + 8} v-14 M${x},${y + 8} v-14 M${x + 10},${y + 8} v-14 M${x - 16},${y - 9} L${x},${y - 18} L${x + 16},${y - 9}`} stroke="#fff" strokeWidth={2} fill="none" /></g>; })}
      <circle cx={cx} cy={cy} r={64} fill={NEG} fillOpacity={0.85} /><L x={cx} y={cy + 10} s="LTCM" size={30} c="#0A0A0A" w={600} />
      <path d={`M${370},${300} Q${600},${300} ${cx - 70},${cy - 30}`} fill="none" stroke={GOLD} strokeWidth={2.5} strokeDasharray="6 8" opacity={fed} pathLength={1} style={{ strokeDasharray: `${fed} 1` }} />
      <Big x={1820} y={330} s={`${cnt}`} a="end" size={180} c={POS} o={rp(t, r0 - 0.3)} /><L x={1820} y={390} s="banks" a="end" size={32} o={rp(t, r0 - 0.3)} />
    </Svg>
    <LogoAt slug="federal-reserve" t={t} at={bb(b, 0, 0.6)} x={300} y={300} h={150} label="New York Fed" />
  </>;
};

// ── 11 · Nickels in front of a steamroller: coins picked up one by one, P&L climbs in small steps, then the roller and a cliff.  b = [nickels, steamroller]
export const Steamroller: F = ({ t, b }) => {
  const gy = 780, x0 = 240, x1 = 1700; const ns = bb(b, 1, 4.1); const you = lerp(x0 + 80, 1420, c01(t / (ns + 0.3))); const rx = lerp(-200, 1420, Math.pow(c01((t + 0.4) / (ns + 0.4)), 2.2)); const R = 140; const hit = rp(t, ns, 0.4, EIO);
  const coins = Array.from({ length: 30 }, (_, i) => x0 + 140 + i * 42); const got = coins.filter((x) => x < you).length; const nk = rp(t, bb(b, 0, 3.0), 0.5);
  let pnl = `M${x0},${520}`; for (let i = 0; i < got; i++) pnl += ` L${coins[i]},${520 - i * 7} L${coins[i]},${520 - (i + 1) * 7}`; pnl += ` L${you},${520 - got * 7}`; if (hit > 0) pnl += ` L${you + 10},${lerp(520 - got * 7, 760, hit)}`;
  return <Svg>
    <line x1={x0} x2={x1} y1={gy} y2={gy} stroke={W(0.4)} strokeWidth={2} />
    {coins.map((x, i) => x >= you && <g key={i}><circle cx={x} cy={gy - 14} r={13} fill={GOLD} fillOpacity={0.85} /><circle cx={x} cy={gy - 14} r={8} fill="none" stroke="#0A0A0A" strokeOpacity={0.3} /></g>)}
    <path d={pnl} fill="none" stroke={hit > 0 ? NEG : POS} strokeWidth={4} />
    <line x1={x0} x2={x1} y1={520} y2={520} stroke={W(0.2)} strokeDasharray="4 8" />
    <circle cx={you} cy={gy - 30} r={22} fill={C.peach} opacity={1 - hit} />
    <g transform={`translate(${rx} ${gy - R})`}><circle r={R} fill="rgba(255,255,255,0.06)" stroke="#fff" strokeWidth={5} /><circle r={R - 26} fill="none" stroke={W(0.4)} strokeWidth={2} />
      {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2 + rx / R; return <line key={i} x1={0} y1={0} x2={Math.cos(a) * (R - 26)} y2={Math.sin(a) * (R - 26)} stroke={W(0.5)} strokeWidth={3} />; })}<circle r={16} fill="#fff" /></g>
    <Tag x={1500} y={180} s="nickels" bg={GOLD} size={34} o={nk * (1 - hit)} />
    <Tag x={1500} y={180} s="steamroller" bg={NEG} size={34} o={hit} />
  </Svg>;
};

// ── 12 · Carry crash risk: a negatively skewed return distribution — many small gains, a long left tail.  b = [crash, currency]
const SKEW = (() => { const f = (x: number) => 0.93 * Math.exp(-0.5 * ((x - 0.35) / 0.32) ** 2) / 0.32 + 0.07 * Math.exp(-0.5 * ((x + 2.0) / 0.8) ** 2) / 0.8; const xs = Array.from({ length: 56 }, (_, i) => -4 + i * 0.1); const v = xs.map(f); const m = Math.max(...v); return xs.map((x, i) => [x, v[i] / m] as const); })();
export const NegSkew: F = ({ t, b }) => {
  const X = (x: number) => 1250 + x * 300, base = 760; const cr = rp(t, bb(b, 0, 1.2), 0.6), cu = rp(t, bb(b, 1, 2.3), 0.5);
  return <Svg>
    <line x1={X(-4.1)} x2={X(1.6)} y1={base} y2={base} stroke={W(0.45)} /><line x1={X(0)} x2={X(0)} y1={base} y2={180} stroke={W(0.3)} strokeDasharray="4 8" /><L x={X(0)} y={base + 44} s="0" size={26} />
    {SKEW.map(([x, v], i) => { const e = rp(t, 0.05 + (55 - i) * 0.018, 0.45, EIO); const h = Math.max(v * 540 * e, x < -1 ? 6 * e * (v > 0.003 ? 1 : 0.4) : 0); const tail = x < -0.6;
      return <rect key={i} x={X(x) + 2} y={base - h} width={26} height={h} fill={tail ? lerp(0, 1, cr) > 0.5 ? NEG : C.peach : POS} fillOpacity={tail ? 0.5 + cr * 0.4 : 0.75} />; })}
    <g opacity={cr}><path d={`M${X(-0.7)},${300} L${X(-3.9)},${300}`} stroke={NEG} strokeWidth={3} /><path d={`M${X(-3.9) + 18},${288} L${X(-3.9)},${300} L${X(-3.9) + 18},${312}`} stroke={NEG} strokeWidth={3} fill="none" /><L x={X(-2.3)} y={270} s="crash tail" size={30} c={NEG} /></g>
    <L x={X(0.4)} y={150} s="small gains" size={30} c={POS} o={rp(t, 0.8)} />
    <text x={X(-2.6)} y={560} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={58} fontWeight={300} opacity={cu}>skew {"<"} 0</text>
    <Tag x={X(-2.6)} y={640} s="currency carry" size={30} o={cu} />
  </Svg>;
};

// ── 13 · Up by the stairs, down by the elevator (shape only).  b = [up, down, elevator]
export const Elevator: F = ({ t, b }) => {
  const N = 16, x0 = 300, y0 = 800, sw = 62, sh = 30; const up = rp(t, 0.05, bb(b, 1, 2.5) - 0.1, LIN); const k = up * N; const dn = rp(t, bb(b, 1, 2.5), 0.35, EIO);
  let d = `M${x0},${y0}`; for (let i = 0; i < N; i++) { const e = c01(k - i); if (e <= 0) break; d += ` L${x0 + i * sw + sw * Math.min(1, e * 2)},${y0 - i * sh}`; if (e > 0.5) d += ` L${x0 + (i + 1) * sw},${y0 - i * sh - sh * Math.min(1, (e - 0.5) * 2)}`; }
  const topX = x0 + N * sw, topY = y0 - N * sh; if (dn > 0) d += ` L${topX + 20},${topY} L${topX + 20},${lerp(topY, y0, dn)}`; const sx = topX + 120;
  return <Svg>
    <line x1={x0 - 40} x2={sx + 200} y1={y0} y2={y0} stroke={W(0.4)} />
    <path d={d} fill="none" stroke={dn > 0 ? NEG : POS} strokeWidth={5} strokeLinejoin="round" />
    <rect x={sx} y={topY - 40} width={120} height={y0 - topY + 40} fill="none" stroke={W(0.35)} strokeWidth={2} strokeDasharray="6 6" opacity={rp(t, 0.5)} />
    <g transform={`translate(${sx + 10} ${lerp(topY - 30, y0 - 100, dn)})`}><rect width={100} height={100} rx={6} fill={dn > 0 ? NEG : W(0.15)} stroke="#fff" strokeWidth={3} /><line x1={50} x2={50} y1={8} y2={92} stroke="#0A0A0A" strokeOpacity={0.4} strokeWidth={2} /></g>
    <line x1={sx + 60} x2={sx + 60} y1={70} y2={lerp(topY - 30, y0 - 100, dn)} stroke={W(0.5)} strokeWidth={2} />
    <g opacity={rp(t, bb(b, 0, 1.4), 0.5)}>{arrow(x0 + 300, y0 - 40, 260, -125, POS, 5)}<Tag x={x0 + 330} y={y0 - 230} s="up" bg={POS} size={34} /></g>
    <g opacity={rp(t, bb(b, 2, 3.0) - 0.3, 0.4)}>{arrow(sx + 220, topY + 60, 0, 380, NEG, 6)}<Tag x={sx + 330} y={topY + 260} s="down" bg={NEG} size={34} /></g>
  </Svg>;
};

// ── 14 · Why it pays: a beam balance — the yield pan alone looks free; two risk weights level it.  b = [reason, pays]
export const Balance: F = ({ t, b }) => {
  const px = 960, py = 520, Lb = 520; const w1 = rp(t, bb(b, 0, 0.9), 0.6, EIO), w2 = rp(t, bb(b, 1, 1.7), 0.6, EIO); const ang = lerp(-12, 0, (w1 + w2) / 2) * (Math.PI / 180) * rp(t, 0.1, 0.8);
  const end = (s: number) => [px + s * Lb * Math.cos(ang), py + s * Lb * Math.sin(ang)] as const; const [lx, ly] = end(-1), [rx, ry] = end(1); const pan = (x: number, y: number) => `M${x - 130},${y + 160} Q${x},${y + 230} ${x + 130},${y + 160} Z`;
  return <Svg>
    <path d={`M${px - 60},${py + 330} L${px},${py} L${px + 60},${py + 330} Z`} fill={W(0.85)} />
    <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#fff" strokeWidth={10} strokeLinecap="round" /><circle cx={px} cy={py} r={14} fill={C.peach} />
    {[[lx, ly], [rx, ry]].map(([x, y], i) => <g key={i}><line x1={x} y1={y} x2={x - 120} y2={y + 160} stroke={W(0.5)} /><line x1={x} y1={y} x2={x + 120} y2={y + 160} stroke={W(0.5)} /><path d={pan(x, y)} fill={W(0.12)} stroke={W(0.7)} strokeWidth={2} /></g>)}
    {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={lx} cy={ly + 150 - i * 18} rx={60} ry={14} fill={GOLD} stroke="#0A0A0A" strokeOpacity={0.3} />)}
    <L x={lx} y={ly + 290} s="yield" size={32} c={GOLD} />
    <g transform={`translate(${rx - 60} ${lerp(ry - 300, ry + 160 - 80, w1)})`} opacity={w1}><rect width={80} height={80} rx={10} fill={NEG} />{[[20, 20], [60, 60], [40, 40], [60, 20], [20, 60]].map(([a, c], i) => <circle key={i} cx={a} cy={c} r={6} fill="#0A0A0A" />)}</g>
    <g transform={`translate(${rx + 30} ${lerp(ry - 300, ry + 160 - 90, w2)})`} opacity={w2}><rect width={90} height={90} rx={8} fill="none" stroke={NEG} strokeWidth={5} /><circle cx={45} cy={45} r={22} fill="none" stroke={NEG} strokeWidth={4} /><line x1={45} x2={63} y1={45} y2={45} stroke={NEG} strokeWidth={4} /></g>
    <L x={rx} y={ry + 290} s="risk" size={32} c={NEG} o={w1} />
  </Svg>;
};

// ── 15 · A two-link chain holding your money: lending leverage to gamblers, trusting an exchange.  b = [gamblers, exchange, money]
export const Chain: F = ({ t, b }) => {
  const c1 = [780, 400], c2 = [1180, 400], rx = 250, ry = 105; const l1 = rp(t, 0.05, 0.9, EIO), l2 = rp(t, bb(b, 1, 2.7) - 0.4, 0.9, EIO); const g = rp(t, bb(b, 0, 1.2), 0.5), mon = rp(t, bb(b, 2, 3.9), 0.7, EIO); const crack = rp(t, bb(b, 2, 3.9) + 0.6, 0.5);
  const sway = Math.sin(t * 2.2) * 4 * mon;
  return <Svg>
    <line x1={300} x2={c1[0] - rx} y1={400} y2={400} stroke={W(0.7)} strokeWidth={10} strokeLinecap="round" /><circle cx={290} cy={400} r={34} fill={C.peach} /><L x={290} y={480} s="you" size={30} />
    <ellipse cx={c1[0]} cy={c1[1]} rx={rx} ry={ry} fill="none" stroke={C.peach} strokeWidth={26} pathLength={1} strokeDasharray={`${l1} 1`} />
    <ellipse cx={c2[0]} cy={c2[1]} rx={rx} ry={ry} fill="none" stroke={crack > 0 ? NEG : TEAL} strokeWidth={26} pathLength={1} strokeDasharray={`${l2} 1`} transform={`rotate(${sway} ${c2[0] - rx} ${c2[1]})`} />
    <path d={`M${c1[0] + rx - 13},${c1[1] - 40} L${c1[0] + rx - 13},${c1[1] + 40}`} stroke={C.peach} strokeWidth={26} opacity={l1 > 0.95 ? 1 : 0} />
    <path d={`M${c2[0] + 40},${c2[1] - ry - 20} l18,14 l-22,10 l20,14`} fill="none" stroke="#0A0A0A" strokeWidth={4} opacity={crack} />
    <L x={c1[0] - 60} y={c1[1] + 12} s="leverage" size={34} c={C.peach} o={l1} />
    <g opacity={g}>{SRC.lev.map((v, i) => <Tag key={v} x={c1[0] - 180 + i * 150} y={c1[1] - ry - 70} s={`${v}×`} size={28} bg={GOLD} />)}<L x={c1[0]} y={c1[1] + ry + 70} s="gamblers" size={30} c={GOLD} /></g>
    <L x={c2[0] + 60} y={c2[1] + 12} s="exchange" size={34} c={TEAL} o={l2} />
    <g opacity={mon}><line x1={c2[0] + rx} x2={c2[0] + rx} y1={c2[1]} y2={lerp(c2[1], 640, mon)} stroke={W(0.6)} strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={c2[0] + rx} cy={lerp(c2[1], 640, mon) + 40 + i * 22} rx={70} ry={16} fill={GOLD} stroke="#0A0A0A" strokeOpacity={0.3} />)}
      <L x={c2[0] + rx} y={lerp(c2[1], 640, mon) + 170} s="your money" size={30} c={GOLD} /></g>
  </Svg>;
};

// ── 16 · Taxes: one payment, one slice.  b = [numbers]
export const TaxSlice: F = ({ t, b }) => {
  const cx = 960, cy = 470, R = 230; const cut = rp(t, bb(b, 0, 1.2), 0.7, EIO); const a0 = -Math.PI / 2, a1 = a0 + 1.0; const am = (a0 + a1) / 2; const off = cut * 70;
  const wedge = (dx: number, dy: number, s: number, e: number) => { const [x0, y0] = P(s, R, cx + dx, cy + dy), [x1, y1] = P(e, R, cx + dx, cy + dy); return `M${cx + dx},${cy + dy} L${x0},${y0} A${R} ${R} 0 ${e - s > Math.PI ? 1 : 0} 1 ${x1},${y1} Z`; };
  return <Svg>
    <path d={wedge(0, 0, a1, a0 + Math.PI * 2)} fill={POS} fillOpacity={0.25} stroke={POS} strokeWidth={4} opacity={rp(t, 0.05, 0.5)} />
    <path d={wedge(Math.cos(am) * off, Math.sin(am) * off, a0, a1)} fill={NEG} fillOpacity={0.6} stroke={NEG} strokeWidth={4} opacity={rp(t, 0.05, 0.5)} />
    {Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * Math.PI * 2; const [x1, y1] = P(a, R + 20, cx, cy), [x2, y2] = P(a, R + (i % 5 ? 28 : 38), cx, cy); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={W(0.35)} />; })}
    <L x={cx} y={cy + R + 90} s="1 payment" size={32} />
    <Tag x={cx + 260} y={cy - R - 10} s="tax" bg={NEG} size={34} o={cut} />
  </Svg>;
};

// ── 17 · 15,107 payments as a lattice of cells (rows drawn as dashed lines), each with its tax corner.  p0/p1 = fill fraction at start / after dur
const COLS = 200, PITCH = 7;
export const TaxGrid: React.FC<{ t: number; p0: number; p1: number; dur: number; big?: boolean; snack?: number }> = ({ t, p0, p1, dur, big = false, snack = 99 }) => {
  const N = SRC.payments; const fr = lerp(p0, p1, rp(t, 0.1, dur, LIN)); const n = Math.round(N * fr); const full = Math.floor(n / COLS), rem = n % COLS; const x0 = 260, y0 = big ? 300 : 250;
  const rows = Array.from({ length: full + (rem ? 1 : 0) }, (_, r) => { const len = r < full ? COLS : rem; return <g key={r}><line x1={x0} x2={x0 + len * PITCH} y1={y0 + r * PITCH + 2.5} y2={y0 + r * PITCH + 2.5} stroke={POS} strokeOpacity={0.85} strokeWidth={5} strokeDasharray="5 2" />
    <line x1={x0} x2={x0 + len * PITCH} y1={y0 + r * PITCH + 1} y2={y0 + r * PITCH + 1} stroke={NEG} strokeWidth={2} strokeDasharray="2 5" opacity={rp(t, snack, 0.6)} /></g>; });
  return <Svg>
    {rows}
    <rect x={x0 - 12} y={y0 - 12} width={COLS * PITCH + 22} height={Math.ceil(N / COLS) * PITCH + 22} fill="none" stroke={W(0.25)} strokeDasharray="4 8" />
    <Big x={x0 - 10} y={y0 - 50} s={fmt(n)} size={big ? 150 : 110} c={big && n === N ? "#fff" : POS} />
    <L x={x0 + COLS * PITCH} y={y0 - 60} s="taxable payments" a="end" size={30} />
    <Tag x={x0 + COLS * PITCH - 60} y={y0 + Math.ceil(N / COLS) * PITCH + 70} s="tax · each one" bg={NEG} size={28} o={rp(t, snack, 0.6)} />
  </Svg>;
};
