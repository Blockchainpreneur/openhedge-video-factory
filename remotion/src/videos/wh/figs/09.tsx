// WH v1 · 09_speed — test 5: the "too late" excuse (lag on a clock ring), the notification (bell sonar) vs the whale's good price, copies delayed 0 / 1 / 5 / 30 min,
// −$496k / −$476k / −$483k / −$509k (each lands when spoken) ≈ the same number; 225,227 trades from 91 whales; the move after the fill: 1 bp = 0.01%,
// 0.39 / 0.46 bps vs the 4.5 bps fee (≈ 1/10); a 3.4-day sample (spiral), decimals struck; speed = the small ring, the big one = "?".
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { Rings } from "../../orb2/figs/01";
import { fmtN, Strike, PHYL } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EIO, GOLD } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { GlowE, fK, GlowC, CLK } from "./07";

const P = (x: number, y: number, r: number, a: number) => [x + Math.cos(a) * r, y + Math.sin(a) * r] as const;
const arcD = (x: number, y: number, r: number, a0: number, a1: number) => `M${P(x, y, r, a0).join(",")} A${r},${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${P(x, y, r, a1).join(",")}`;

// ── late · the classic excuse: the whale dot runs round a clock ring, the copier dot trails it; coral lag arc on "late".
export const LateRing: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bExc, bFail, bLate] = b; const cx = 960, cy = 450, r = 300; const aw = -Math.PI / 2 + t * 0.7; const lag = 0.18 + 0.55 * rp(t, bLate, 0.8, EIO); const ac = aw - lag;
  const fail = rp(t, bFail, 0.4); const [wx, wy] = P(cx, cy, r, aw), [kx, ky] = P(cx, cy, r, ac);
  return <Svg>
    <CLK x={cx} y={cy} r={r} t={t} e={rp(t, 0, 0.8)} o={0.8} />
    <TickRing x={cx} y={cy} r={360} t={t} n={120} major={10} o={0.35} />
    {t >= bLate && <GlowE d={arcD(cx, cy, r + 24, ac, aw)} c={NEG} sw={3} e={rp(t, bLate, 0.5)} />}
    <circle cx={wx} cy={wy} r={12} fill="#fff" /><circle cx={wx} cy={wy} r={22} fill="none" stroke={W(0.5)} strokeWidth={1.5} />
    <circle cx={kx} cy={ky} r={11} fill={fail > 0.5 ? NEG : POS} /><circle cx={kx} cy={ky} r={20} fill="none" stroke={fail > 0.5 ? NEG : POS} strokeWidth={1.5} />
    <Lb x={cx} y={cy - 20} s="whale" size={32} c="#fff" />
    <Lb x={cx} y={cy + 30} s="copier" size={32} c={fail > 0.5 ? NEG : POS} />
    <g opacity={rp(t, bExc, 0.4)}><Pill x={cx} y={120} s="the excuse" /></g>
    <g opacity={rp(t, bLate, 0.4)}><Pill x={cx} y={cy + 110} s="too late" bg={NEG} /></g>
  </Svg>;
};

// ── alert · the notification buzzes (bell sonar rings) — the whale already got the good price; the copier enters higher.
const PX = (() => { const R = rng(21); return Array.from({ length: 81 }, (_, i) => { const u = i / 80; return [lerp(820, 1680, u), 660 - 360 * Math.pow(u, 1.15) + (i && i < 80 ? (R() - 0.5) * 22 : 0) + Math.sin(u * 12) * 10] as const; }); })();
export const Notify: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bBuzz, bWhale, bGood] = b; const bx = 470, by = 420; const shk = t >= bBuzz ? Math.sin((t - bBuzz) * 40) * 8 * Math.max(0, 1 - ((t - bBuzz) % 1.2) / 0.5) : 0;
  const wp = PX[10], cp = PX[46]; const good = rp(t, bGood, 0.5);
  return <Svg>
    <GlowC x={bx} y={by} r={150} c={W(0.6)} e={rp(t, 0, 0.8)} />
    <g transform={`translate(${bx},${by}) rotate(${shk})`}>
      <path d="M-62,40 Q-62,-62 0,-72 Q62,-62 62,40 L80,58 H-80 Z" fill="none" stroke="#fff" strokeWidth={2.6} strokeLinejoin="round" />
      <path d="M-16,62 Q0,84 16,62" fill="none" stroke="#fff" strokeWidth={2.6} /><line x1={0} y1={-72} x2={0} y2={-88} stroke="#fff" strokeWidth={2.6} strokeLinecap="round" />
    </g>
    {t >= bBuzz && [0, 1, 2].map((k) => { const ph = ((t - bBuzz) * 0.8 + k / 3) % 1; return <circle key={k} cx={bx} cy={by} r={150 + ph * 140} fill="none" stroke={C.peach} strokeOpacity={0.5 * (1 - ph)} strokeWidth={2} />; })}
    <GlowE d={path(PX)} c={W(0.85)} sw={2.4} e={rp(t, 0.1, 1.4, EIO)} />
    <g opacity={rp(t, bWhale, 0.4)}><circle cx={wp[0]} cy={wp[1]} r={11} fill={GOLD} /><Rings x={wp[0]} y={wp[1]} t={t} at={bWhale} c={GOLD} R={120} n={2} /><Lb x={wp[0]} y={wp[1] + 60} s="whale" size={30} c={GOLD} /></g>
    {good > 0 && <g opacity={good}><Pill x={wp[0] + 40} y={wp[1] + 120} s="good price" bg={GOLD} />
      <circle cx={cp[0]} cy={cp[1]} r={10} fill={POS} /><Lb x={cp[0] + 24} y={cp[1] + 50} s="copier" size={30} c={POS} a="start" />
      <line x1={cp[0] + 140} x2={cp[0] + 140} y1={wp[1]} y2={lerp(wp[1], cp[1], good)} stroke={NEG} strokeWidth={2.4} />
      <line x1={wp[0] + 20} x2={cp[0] + 160} y1={wp[1]} y2={wp[1]} stroke={GOLD} strokeOpacity={0.5} strokeDasharray="2 6" />
      <line x1={cp[0] + 16} x2={cp[0] + 160} y1={cp[1]} y2={cp[1]} stroke={POS} strokeOpacity={0.5} strokeDasharray="2 6" /></g>}
  </Svg>;
};

// ── again / m1 / m5 / m30 / guess · the copies redone 0 / 1 / 5 / 30 minutes late on a 60-minute clock; "?" on "guess".
const DL = [{ m: 0, s: "0" }, { m: 1, s: "1 min" }, { m: 5, s: "5 min" }, { m: 30, s: "30 min" }];
export const DelayClock: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bCopy, bM1, bM5, bM30, bGuess] = b; const cx = 960, cy = 450, r = 300; const bt = [bCopy, bM1, bM5, bM30];
  const arc = rp(t, bM1, 0.4) * 1 + rp(t, bM5, 0.5) * 4 + rp(t, bM30, 0.8, EIO) * 25; const am = (m: number) => -Math.PI / 2 + (m / 60) * Math.PI * 2; const q = rp(t, bGuess, 0.5);
  return <Svg>
    <CLK x={cx} y={cy} r={r} t={t} e={rp(t, 0, 0.9)} arc={arc} c={NEG} hand={q > 0.3 ? undefined : arc} />
    {DL.map((d, i) => { const e = rp(t, bt[i], 0.4); const [x, y] = P(cx, cy, r, am(d.m)); const lr = d.m === 1 ? 390 : 365; const [lx, ly] = P(cx, cy, lr, am(d.m) + (d.m === 0 ? -0.12 : d.m === 1 ? 0.12 : 0));
      return e > 0 && <g key={d.s} opacity={e}><circle cx={x} cy={y} r={i ? 10 : 12} fill={i ? POS : "#fff"} /><Rings x={x} y={y} t={t} at={bt[i]} c={i ? POS : "#fff"} R={90} n={1} />
        <Lb x={lx} y={ly + 10} s={i ? d.s : "whale"} size={32} c={i ? POS : "#fff"} a={d.m === 0 ? "end" : d.m === 30 ? "middle" : "start"} /></g>; })}
    {q > 0 && <g opacity={q}><Big x={cx} y={cy + 60} s="?" size={180} c={C.peach} /></g>}
    <g opacity={rp(t, bGuess, 0.4)}><Pill x={cx} y={880} s="cost of 30 min" bg={NEG} /></g>
  </Svg>;
};

// ── inst … kill · four delays as bars over $0; each value counts from "minus" and lands on its last spoken word; dotted flat line = "same number"; "late" struck on "isn't".
export const DelayBars: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const xs = [420, 780, 1140, 1500]; const y0 = 330, sc = 0.72; const same = rp(t, b[12], 0.8, EIO); const kill = rp(t, b[13], 0.5);
  const avg = SRC.delay.reduce((s, d) => s + Math.abs(d.k), 0) / 4;
  return <Svg>
    <line x1={280} x2={1640} y1={y0} y2={y0} stroke={W(0.55)} strokeWidth={1.5} />
    <Lb x={265} y={y0 + 10} s="$0" size={30} c={W(0.75)} a="end" />
    {SRC.delay.map((d, i) => { const [bl, bm, bv] = [b[i * 3], b[i * 3 + 1], b[i * 3 + 2]]; const he = rp(t, bl, 0.4); const g = rp(t, bm, bv - bm, EIO); const v = count(t, bm, bv - bm, d.k); const hh = Math.abs(d.k) * sc * g;
      return he > 0 && <g key={i} opacity={he}>
        <CLK x={xs[i]} y={170} r={50} t={t} arc={d.m * rp(t, bl, 0.6)} c={NEG} />
        <Lb x={xs[i]} y={270} s={`${d.m} min`} size={32} c="#fff" />
        {t >= bm && <><rect x={xs[i] - 70} y={y0} width={140} height={hh} fill={NEG} fillOpacity={0.14} stroke={NEG} strokeWidth={2} />
          <Big x={xs[i]} y={y0 + hh + 72} s={fK(v)} size={60} c={NEG} /></>}
        <Rings x={xs[i]} y={170} t={t} at={bv} c={NEG} R={110} n={2} />
      </g>; })}
    {same > 0 && <><line x1={300} x2={lerp(300, 1620, same)} y1={y0 + avg * sc} y2={y0 + avg * sc} stroke={GOLD} strokeWidth={2} strokeDasharray="3 7" />
      <g opacity={same}><Pill x={960} y={870} s="≈ same number" bg={GOLD} /></g></>}
    {kill > 0 && <Strike x0={340} y0={170} x1={1580} y1={170} e={kill} />}
  </Svg>;
};

// ── direct / n225 / n91 · measured directly: a golden-angle field of trades fills while 225,227 lands on "twenty-seven"; 91 whales orbit on "ninety-one".
const SUN = PHYL(760, 2, 10.6);
export const Measure: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bTwo, bLand, b91, bAct] = b; const cx = 960, cy = 450; const v = count(t, bTwo, bLand - bTwo, SRC.fills); const sh = Math.round(SUN.length * c01(t < bTwo ? 0.03 : v / SRC.fills));
  const orb = rp(t, b91, 0.9); const act = rp(t, bAct, 0.5);
  return <Svg>
    <TickRing x={cx} y={cy} r={315} t={t} n={144} major={12} o={0.5} e={rp(t, 0, 0.8)} />
    <g transform={`translate(${cx},${cy}) rotate(${t * 3})`}>{SUN.slice(0, sh).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.2 + (i % 7 === 0 ? 1.4 : 0)} fill={i % 11 === 0 ? GOLD : POS} opacity={0.28 + 0.3 * ((i * 37) % 10) / 10} />)}</g>
    {t >= bTwo && <Big x={cx} y={cy + 40} s={fmtN(v)} size={120} />}
    <g opacity={rp(t, bLand, 0.4)}><Lb x={cx} y={cy + 105} s="recent trades" size={32} c={POS} /></g>
    {orb > 0 && Array.from({ length: SRC.whales }, (_, i) => { const a = -Math.PI / 2 + (i / SRC.whales) * Math.PI * 2 - t * 0.08; const [x, y] = P(cx, cy, 385, a); const e = c01(orb * SRC.whales * 1.2 - i * 1.2 + 1);
      const pl = act > 0 && (i * 7 + Math.floor(t * 6)) % 13 === 0;
      return e > 0 && <circle key={i} cx={x} cy={y} r={pl ? 8 : 5.5} fill={pl ? "#fff" : "none"} stroke={W(0.85)} strokeWidth={1.6} opacity={e} />; })}
    <g opacity={orb}><Pill x={cx} y={872} s={`${SRC.whales} whales`} /></g>
    <g opacity={rp(t, 0.3, 0.4) * (1 - rp(t, bTwo, 0.4))}><Pill x={cx} y={cy + 10} s="measured directly" /></g>
  </Svg>;
};

// ── dir · after a whale's trade, how far does the price keep moving his way? Continuation (mint) and +1 / +5 min brackets.
export const Drift: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bKeep, bWay, bAfter] = b; const tx = 860; const R = rng(4);
  const pre = Array.from({ length: 51 }, (_, i) => { const u = i / 50; return [lerp(260, tx, u), 560 - Math.sin(u * 9) * 40 - u * 30 + (i && i < 50 ? (R() - 0.5) * 18 : 0)] as const; }); pre[50] = [tx, 530];
  const post = Array.from({ length: 41 }, (_, i) => { const u = i / 40; return [lerp(tx, 1500, u), 530 - 40 * Math.pow(u, 0.5) + Math.sin(u * 14) * 8] as const; });
  const k = rp(t, bKeep, 1.2, EIO); const af = rp(t, bAfter, 0.5); const mk = [[1060, 1], [1260, 5]] as const;
  return <Svg>
    <GlowE d={path(pre)} c={W(0.85)} sw={2.4} e={rp(t, 0, 0.8, EIO)} />
    <line x1={tx} x2={tx} y1={250} y2={760} stroke={GOLD} strokeOpacity={0.7} strokeDasharray="2 6" />
    <circle cx={tx} cy={530} r={11} fill={GOLD} /><Rings x={tx} y={530} t={t} at={0.3} c={GOLD} R={120} n={2} />
    <g opacity={rp(t, 0.3, 0.4)}><Pill x={tx} y={220} s="whale trade" bg={GOLD} /></g>
    <GlowE d={path(post)} c={POS} sw={2.6} e={k} />
    <g opacity={rp(t, bWay, 0.4)}><path d="M1500,470 L1540,440 M1540,440 L1510,436 M1540,440 L1536,470" fill="none" stroke={POS} strokeWidth={2.4} strokeLinecap="round" /><Lb x={1560} y={420} s="his way" size={30} c={POS} a="start" /></g>
    {mk.map(([x, m], i) => { const p = post[Math.round(((x - tx) / (1500 - tx)) * 40)]; const e = rp(t, bAfter + i * 0.2, 0.4);
      return <g key={m} opacity={e}><line x1={x} x2={x} y1={p[1] - 20} y2={760} stroke={W(0.6)} strokeDasharray="2 6" /><Lb x={x} y={800} s={`+${m} min`} size={30} c={W(0.85)} />
        <line x1={tx} x2={x} y1={530} y2={530} stroke={W(0.3)} strokeDasharray="2 6" /><line x1={x + 16} x2={x + 16} y1={530} y2={p[1]} stroke={POS} strokeWidth={3} /></g>; })}
    <g opacity={af}><Pill x={1160} y={880} s="move after" /></g>
  </Svg>;
};

// ── bp · 1 bp = 0.01%: a ruler of 100 ticks spanning 1%; one tick lit on "hundredth".
export const BasisPt: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bBasis, bHund, bPct] = b; const x0 = 360, x1 = 1560, y = 560; const lit = rp(t, bHund, 0.4);
  return <Svg>
    <line x1={x0} x2={lerp(x0, x1, rp(t, 0, 0.8, EIO))} y1={y} y2={y} stroke={W(0.7)} strokeWidth={1.6} />
    {Array.from({ length: 101 }, (_, i) => { const x = lerp(x0, x1, i / 100); const e = rp(t, 0.1 + i * 0.006, 0.2); const L = i % 10 === 0 ? 34 : 14;
      return e > 0 && <line key={i} x1={x} x2={x} y1={y} y2={y - L} stroke={i === 0 || i === 1 ? (lit > 0 ? GOLD : W(0.6)) : W(i % 10 === 0 ? 0.75 : 0.4)} strokeWidth={i % 10 === 0 ? 1.8 : 1.1} opacity={e} />; })}
    <Lb x={x0} y={y + 50} s="0" size={30} c={W(0.75)} /><Lb x={x1} y={y + 50} s="1%" size={30} c={W(0.75)} />
    {lit > 0 && <g opacity={lit}><rect x={x0 - 2} y={y - 30} width={(x1 - x0) / 100 + 4} height={30} fill={GOLD} fillOpacity={0.35} stroke={GOLD} strokeWidth={1.5} />
      <path d={`M${x0 + 6},${y - 36} C${x0 + 6},${y - 140} ${x0 + 200},${y - 120} ${x0 + 300},${y - 170}`} fill="none" stroke={GOLD} strokeWidth={1.6} strokeDasharray="2 6" />
      <Rings x={x0 + 6} y={y - 15} t={t} at={bHund} c={GOLD} R={90} n={2} /></g>}
    <g opacity={rp(t, bBasis, 0.4)}><Big x={960} y={330} s="1 bp" size={120} c={GOLD} a="end" /></g>
    <g opacity={rp(t, bPct, 0.4)}><Big x={990} y={330} s="= 0.01%" size={120} a="start" /></g>
    <g opacity={rp(t, bHund, 0.4)}><Lb x={x0 + 320} y={y - 170} s="1 / 100" size={30} c={GOLD} a="start" /></g>
  </Svg>;
};

// ── b1 / b5 / fee / tenth / sub · horizontal bars on a linear bps axis: 0.39 (1 min) and 0.46 (5 min) mint vs the 4.5 bps fee (coral); "≈ 1/10" on "tenth".
export const Bps: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bZ1, bL1, bF5, bZ5, bL5, bFee, bF4, bL45, bEvery, bSpeed, bTenth, bSub, bSame] = b; const x0 = 420, pb = 240;
  const rows = [{ y: 300, lab: "1 min", v: SRC.bps1, c: POS, g0: bZ1, g1: bL1, h: 0, d: 2 }, { y: 420, lab: "5 min", v: SRC.bps5, c: POS, g0: bZ5, g1: bL5, h: bF5, d: 2 }, { y: 560, lab: "fee", v: SRC.feeBps, c: NEG, g0: bF4, g1: bL45, h: bFee, d: 1 }];
  const ten = rp(t, bTenth, 0.8, EIO); const sp = rp(t, bSpeed, 0.4); const same = rp(t, bSame, 0.4);
  return <Svg>
    <line x1={x0} x2={x0 + 5 * pb + 30} y1={660} y2={660} stroke={W(0.55)} strokeWidth={1.5} />
    {Array.from({ length: 6 }, (_, i) => <g key={i}><line x1={x0 + i * pb} x2={x0 + i * pb} y1={660} y2={672} stroke={W(0.6)} /><Lb x={x0 + i * pb} y={708} s={`${i}`} size={28} c={W(0.65)} /></g>)}
    <Lb x={x0 + 5 * pb + 60} y={708} s="bps" size={28} c={W(0.65)} a="start" />
    <line x1={x0} x2={x0} y1={240} y2={660} stroke={W(0.4)} strokeWidth={1.2} />
    {rows.map((r, i) => { const he = rp(t, r.h, 0.4); const v = count(t, r.g0, r.g1 - r.g0, r.v); const w = v * pb;
      const glow = i < 2 ? sp : same > 0 ? 0.5 + 0.5 * Math.sin((t - bSame) * 6) : 0;
      return he > 0 && <g key={i} opacity={he}>
        <Lb x={x0 - 24} y={r.y + 12} s={r.lab} size={32} c={r.c} a="end" />
        {t >= r.g0 && <><rect x={x0} y={r.y - 24} width={Math.max(2, w)} height={48} fill={r.c} fillOpacity={0.14 + 0.12 * glow} stroke={r.c} strokeWidth={2 + glow} />
          <Lb x={x0 + w + 64} y={r.y + 16} s={`${v.toFixed(r.d)} bps`} size={44} c={r.c} a="start" w={300} /></>}
        <Rings x={x0 + r.v * pb} y={r.y} t={t} at={r.g1} c={r.c} R={44} n={2} />
        {i === 2 && t >= bEvery && Array.from({ length: 9 }, (_, k) => { const ph = ((t - bEvery) * 1.4 - k / 9 + 10) % 1; return <line key={k} x1={x0 + (k + 0.5) * 0.5 * pb} x2={x0 + (k + 0.5) * 0.5 * pb} y1={r.y - 34} y2={r.y + 34} stroke={NEG} strokeOpacity={(1 - ph) * 0.7 * (1 - ten)} strokeWidth={2} />; })}
        {i === 2 && ten > 0 && Array.from({ length: 9 }, (_, k) => { const x = x0 + ((k + 1) / 10) * r.v * pb; return <line key={k} x1={x} x2={x} y1={r.y - 24} y2={lerp(r.y - 24, r.y + 24, ten)} stroke={NEG} strokeWidth={1.6} />; })}
        {i === 2 && ten > 0 && <rect x={x0} y={r.y - 30} width={r.v * pb / 10} height={60} fill="none" stroke={POS} strokeWidth={2.6} opacity={ten} />}
      </g>; })}
    {ten > 0 && <g opacity={ten}><line x1={x0 + SRC.feeBps * pb / 10} x2={x0 + SRC.feeBps * pb / 10} y1={266} y2={530} stroke={POS} strokeDasharray="2 6" strokeWidth={1.4} /><Big x={1280} y={850} s="≈ 1/10" size={110} c={POS} /></g>}
    <g opacity={rp(t, bSub, 0.4)}><Pill x={1300} y={200} s="faster subscription" /></g>
    {same > 0 && <g opacity={same}><Pill x={1700} y={500} s="same problem" bg={NEG} /></g>}
  </Svg>;
};

// ── days / dec · the sample is only 3.4 days: an Archimedean spiral of 3.4 turns (1 turn = 1 day) while "3.4 days" lands; the decimals of 0.39 / 0.46 struck on "decimals".
export const Days: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bThree, bLand, bDec, bStrike] = b; const cx = 640, cy = 450; const v = count(t, bThree, bLand - bThree, SRC.days); const turns = t < bThree ? 0 : v;
  const N = Math.max(2, Math.round(turns * 80)); const sp = Array.from({ length: N + 1 }, (_, i) => { const th = (i / N) * turns * Math.PI * 2; const rr = 120 + th * 11; return [cx + Math.cos(th - Math.PI / 2) * rr, cy + Math.sin(th - Math.PI / 2) * rr] as const; });
  const dec = rp(t, bDec, 0.5); const st = rp(t, bStrike, 0.4);
  return <Svg>
    <TickRing x={cx} y={cy} r={380} t={t} n={96} major={8} o={0.35} e={rp(t, 0, 0.8)} />
    {turns > 0.01 && <GlowE d={path(sp)} c={GOLD} sw={2.4} />}
    {Array.from({ length: Math.floor(turns) }, (_, k) => { const th = (k + 1) * Math.PI * 2; const rr = 120 + th * 11; return <circle key={k} cx={cx} cy={cy - rr} r={6} fill={GOLD} />; })}
    {t >= bThree && <Big x={cx} y={cy + 40} s={v.toFixed(1)} size={130} />}
    <g opacity={rp(t, bLand, 0.4)}><Lb x={cx} y={cy + 100} s="days" size={36} c={GOLD} /></g>
    <g opacity={rp(t, 0.2, 0.4)}><Pill x={cx} y={120} s="sample" bg={GOLD} /></g>
    {dec > 0 && <g opacity={dec}>
      {[[`${SRC.bps1}`, 360], [`${SRC.bps5}`, 560]].map(([s, y]) => <g key={s as string}><Big x={1400} y={y as number} s={s as string} size={120} c={POS} />
        <Strike x0={1360} y0={(y as number) - 40} x1={1530} y1={(y as number) - 40} e={st} sw={5} /></g>)}
      <Lb x={1400} y={680} s="bps" size={32} c={W(0.7)} /></g>}
  </Svg>;
};

// ── size / small / big · the size is clear: speed = a small mint ring (≈ 0.4 bps), fee = a ring 10× wider (4.5 bps); "small problem"; then the big one = "?".
export const SizeQ: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bClear, bSmall, bBig] = b; const cx = 960, cy = 450; const R = 300; const r = R * ((SRC.bps1 + SRC.bps5) / 2) / SRC.feeBps; const big = rp(t, bBig, 0.6); const sm = rp(t, bSmall, 0.4);
  return <>
    <Svg>
      <g opacity={1 - big}>
        <GlowC x={cx} y={cy} r={R} c={NEG} e={rp(t, 0, 0.9)} />
        <GlowC x={cx} y={cy} r={r} c={POS} e={rp(t, 0.3, 0.6)} sw={2.6} />
        <Rings x={cx} y={cy} t={t} at={bClear} c={W(0.9)} R={360} n={2} />
        <Lb x={cx + R + 30} y={cy + 10} s="fee" size={34} c={NEG} a="start" />
        <Lb x={cx} y={cy + r + 50} s="speed" size={32} c={POS} />
        <g opacity={sm}><Pill x={cx} y={cy + r + 120} s="small problem" bg={POS} /></g>
      </g>
    </Svg>
    {t >= bBig && <QMark t={t} at={bBig} />}
  </>;
};
