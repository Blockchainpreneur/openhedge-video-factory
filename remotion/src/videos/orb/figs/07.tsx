// ORB · 07_tight — Attack 3: the 5 %-of-ATR stop (no target, TQQQ, ≈15¢), 89 % stopped, half within 2 min, the +45R short of 10 Oct 2018,
// 9 no's then one yes, $6,592,088 with zero slippage (two engines, to the dollar), capacity (304,026 vs 112,232 shares = 2.7×), √-impact,
// "you are the price", the paper's own "no slippage" line.
// Illustrative shapes carry no numbers; printed values are SRC / narration / pure math (axes, formulas).
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, rng, fmt, Tag, EIO, TEAL, GOLD } from "../../gpt2/hooks";
import { LogoAt } from "../../gpt2/media";
import { Svg, Lb, Hero, W, pth, dr, Strike, P2 } from "../../carry2/figs/05";
import { SRC, LADDER_PATHS } from "../data";

export { Svg, Lb, Hero, W, pth, dr, Strike };
export type { P2 };
export const usd = (v: number) => `$${fmt(Math.round(v))}`;
const lin = (u: number) => u;

/** Log-dollar chart frame shared by the equity figures: x = 2018.37 … 2026.8, y = $1K … $10M (log10). */
export const EQ = { x0: 260, x1: 1560, y0: 860, y1: 170 };
export const EX = (u: number) => lerp(EQ.x0, EQ.x1, u);
export const EY = (v: number) => EQ.y0 - ((Math.log10(Math.max(1, v)) - 3) / 4) * (EQ.y0 - EQ.y1);
export const yrU = (y: number) => (y - 2018.37) / (2026.8 - 2018.37);
export const LogFrame: React.FC<{ t: number; lo?: number; hi?: number; glow?: number }> = ({ t, lo = 3, hi = 7, glow = -1 }) => {
  const e = rp(t, 0, 0.6);
  const labs: Record<number, string> = { 3: "$1K", 4: "$10K", 5: "$100K", 6: "$1M", 7: "$10M" };
  return <g opacity={e}>
    {Array.from({ length: hi - lo + 1 }, (_, k) => { const p = lo + k; const y = EY(10 ** p); const hot = p === glow;
      return <g key={p}>
        <line x1={EQ.x0} x2={EQ.x1} y1={y} y2={y} stroke={hot ? C.peach : W(0.14)} strokeWidth={hot ? 2 : 1} />
        {p < hi && [2, 3, 4, 5, 6, 7, 8, 9].map((m) => { const yy = EY(m * 10 ** p); return <line key={m} x1={EQ.x0 - 8} x2={EQ.x0} y1={yy} y2={yy} stroke={W(0.3)} />; })}
        <Lb x={EQ.x0 - 22} y={y + 9} s={labs[p]} a="end" size={26} c={hot ? C.peach : C.text2} />
      </g>; })}
    {[2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026].map((yy) => { const x = EX(yrU(yy)); return <g key={yy}><line x1={x} x2={x} y1={EQ.y0} y2={EQ.y0 + 10} stroke={W(0.4)} /><Lb x={x} y={EQ.y0 + 42} s={String(yy)} size={24} /></g>; })}
  </g>;
};
export const ladderPts = (k: number): P2[] => LADDER_PATHS[k].path.map((v, i, a) => [EX(i / (a.length - 1)), EY(v)] as P2);

const Pulse: React.FC<{ x: number; y: number; t: number; at: number; c?: string; r?: number }> = ({ x, y, t, at, c = POS, r = 90 }) => { const f = c01((t - at) / 0.8); return f > 0 && f < 1 ? <circle cx={x} cy={y} r={14 + r * f} fill="none" stroke={c} strokeWidth={3} opacity={1 - f} /> : null; };

// ═════════ 1 · They test smaller stops: nested stop bands closing in under one entry.  b = [smaller]
const WK = (() => { const q = rng(71); let v = 0; return Array.from({ length: 140 }, () => (v += (q() - 0.5) * 9)); })();
export const SmallerStops: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const ex = 300, ey = 360; const fr = [1, 0.62, 0.38, 0.22, 0.1]; const pathPts = WK.map((v, i) => [ex + i * 9.8, ey + v * 1.1 - Math.sin(i / 20) * 40] as P2);
  const sh = rp(t, b[0] - 0.6, 1.3, EIO); const cur = lerp(0, fr.length - 1, sh); const D = 480;
  return <Svg>
    <line x1={ex - 60} x2={1700} y1={ey} y2={ey} stroke="#fff" strokeWidth={2.5} strokeDasharray="8 8" opacity={rp(t, 0)} />
    <Tag x={ex - 10} y={ey - 46} s="entry" size={28} o={rp(t, 0.1)} />
    {fr.map((f, k) => { const seen = k === 0 ? rp(t, 0.05, 0.4) : c01((cur - k + 1) * 1.5); const d = D * f; const now = Math.abs(cur - k) < 0.5;
      return <g key={k} opacity={seen}>
        <line x1={ex} x2={1660} y1={ey + d} y2={ey + d} stroke={now ? NEG : W(0.22 + k * 0.08)} strokeWidth={now ? 4 : 2} strokeDasharray={now ? undefined : "4 8"} />
        <path d={`M${1680 + k * 34},${ey} L${1680 + k * 34},${ey + d}`} stroke={now ? NEG : W(0.35)} strokeWidth={now ? 5 : 2.5} strokeLinecap="round" />
        <circle cx={1680 + k * 34} cy={ey + d} r={6} fill={now ? NEG : W(0.5)} />
      </g>; })}
    <rect x={ex} y={ey} width={1360} height={D * lerp(1, 0.1, sh)} fill={NEG} fillOpacity={0.1 + 0.1 * sh} />
    {dr(smoothPath(pathPts), rp(t, 0.1, 1.6, lin), "#fff", 3.5)}
    <Lb x={1680 + 4 * 34 + 20} y={ey + D * 0.1 + 12} s="R" a="start" size={40} c={NEG} o={rp(t, b[0] + 0.6)} />
    <Lb x={ex + 20} y={ey + D + 50} s="stop distance ↓" a="start" size={28} o={rp(t, b[0] - 0.4)} />
  </Svg>;
};

// ═════════ 2 · 5 % of the 14-day ATR: 14 true ranges → their mean → a 5 % slice.  b = [fourteen, average, range]
const DAYS = (() => { const q = rng(14); let p = 0; return Array.from({ length: 14 }, () => { const o = p; p += (q() - 0.48) * 40; const h = Math.max(o, p) + 10 + q() * 40, l = Math.min(o, p) - 10 - q() * 40; return { o, c: p, h, l }; }); })();
export const AtrBand: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const x0 = 200, dx = 76, mid = 470; const lo = Math.min(...DAYS.map((d) => d.l)), hi = Math.max(...DAYS.map((d) => d.h)); const Y = (v: number) => mid + 230 - ((v - lo) / (hi - lo)) * 460;
  const atr = DAYS.reduce((s, d) => s + (d.h - d.l), 0) / 14; const H = (atr / (hi - lo)) * 460 * 1.9; const av = rp(t, b[1], 0.8, EIO); const sl = rp(t, b[2], 0.6, EIO);
  const bx = 1340, by = mid - H / 2;
  return <Svg>
    {DAYS.map((d, i) => { const x = x0 + i * dx; const e = rp(t, i * 0.06, 0.35); const up = d.c >= d.o; const br = rp(t, b[0] - 0.3 + i * 0.05, 0.3);
      const tx = lerp(x - 25, bx + 50, av), ty = lerp(Y(d.h), by + (i / 14) * H, av), th = lerp(Y(d.l) - Y(d.h), H / 14, av); const tw = lerp(10, 70, av);
      return <g key={i} opacity={e}>
        <g opacity={1 - av}><line x1={x} x2={x} y1={Y(d.h)} y2={Y(d.l)} stroke={W(0.6)} strokeWidth={2} />
          <rect x={x - 14} y={Y(Math.max(d.o, d.c))} width={28} height={Math.max(3, Math.abs(Y(d.o) - Y(d.c)))} rx={3} fill={up ? POS : NEG} fillOpacity={0.85} />
          <Lb x={x} y={Y(d.l) + 40} s={String(i + 1)} size={22} o={br} c={TEAL} /></g>
        <rect x={tx + 20} y={ty} width={tw} height={th} rx={3} fill={TEAL} opacity={br * (1 - 0.6 * av)} stroke={av > 0.9 ? "rgba(4,9,13,0.6)" : "none"} />
      </g>; })}
    <g opacity={av}>
      <rect x={bx + 70} y={by} width={70} height={H} rx={6} fill={TEAL} fillOpacity={0.35} stroke={TEAL} strokeWidth={2.5} />
      <Lb x={bx + 105} y={by - 26} s="ATR₁₄" size={32} c={TEAL} />
      <Lb x={760} y={170} s="ATR₁₄ = (1/14) · Σ TR" size={40} c={W(0.85)} />
    </g>
    <g opacity={sl}>
      <rect x={bx + 70} y={by + H - H * 0.05} width={70} height={H * 0.05} fill={NEG} />
      <path d={`M${bx + 140},${by + H - H * 0.05} L${bx + 240},${by + H - 150} M${bx + 140},${by + H} L${bx + 240},${by + H + 30}`} stroke={NEG} strokeWidth={2} fill="none" />
      <rect x={bx + 240} y={by + H - 150} width={150} height={180} rx={10} fill={NEG} fillOpacity={0.22} stroke={NEG} strokeWidth={3} />
      <Lb x={bx + 315} y={by + H - 40} s="stop" size={30} c="#fff" />
    </g>
    <Hero x={bx - 60} y={by + H - 10} s="5%" size={150} c={NEG} a="end" o={rp(t, b[2] + 0.2, 0.4)} />
    <Hero x={760} y={860} s="14" size={90} c={TEAL} o={rp(t, b[0], 0.4) * (1 - av)} />
  </Svg>;
};

// ═════════ 3 · No target, hold to the close: the 10R target is struck out, the trade rides to 16:00.  b = [hold]
const DAYP = (() => { const q = rng(33); let v = 0; return Array.from({ length: 79 }, (_, i) => (v += (q() - 0.42) * 0.6 + (i < 10 ? 0.15 : 0))); })();
export const NoTarget: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const X = (i: number) => 220 + i * 18.5, Y = (v: number) => 700 - v * 34; const tY = 700 - 10 * 34 * 1.45; const drawn = lerp(0.12, 1, rp(t, b[0] - 0.4, 1.5, lin));
  return <Svg>
    <line x1={200} x2={1720} y1={700} y2={700} stroke="#fff" strokeWidth={2} strokeDasharray="8 8" opacity={rp(t, 0)} />
    <line x1={200} x2={1720} y1={tY} y2={tY} stroke={GOLD} strokeWidth={3} strokeDasharray="14 10" opacity={rp(t, 0) * (1 - 0.6 * rp(t, 0.5))} />
    {Array.from({ length: 11 }, (_, k) => <g key={k} opacity={rp(t, k * 0.03, 0.3)}><line x1={1735} x2={k % 5 ? 1750 : 1765} y1={700 - k * 34 * 1.45} y2={700 - k * 34 * 1.45} stroke={W(0.5)} strokeWidth={2} />{k % 5 === 0 && <Lb x={1780} y={700 - k * 34 * 1.45 + 9} s={`${k}R`} a="start" size={24} />}</g>)}
    <Tag x={1600} y={tY - 40} s="10R" size={30} o={rp(t, 0.1)} />
    <Strike t={t} at={0.35} x={1600} y={tY - 40} s={46} />
    <line x1={200} x2={1720} y1={730} y2={730} stroke={NEG} strokeWidth={3} opacity={rp(t, 0.1) * 0.8} />
    {dr(smoothPath(DAYP.map((v, i) => [X(i), Y(v)] as P2)), drawn, "#fff", 4)}
    <circle cx={X(78 * drawn)} cy={Y(DAYP[Math.min(78, Math.round(78 * drawn))])} r={10} fill={C.peach} />
    {[["9:30", 0], ["12:00", 30], ["16:00", 78]].map(([s, i]) => <Lb key={s as string} x={X(i as number)} y={790} s={s as string} size={26} o={rp(t, 0.2)} />)}
    <line x1={X(78)} x2={X(78)} y1={180} y2={760} stroke={POS} strokeWidth={3} opacity={rp(t, b[0] + 0.9)} />
    <Tag x={X(78)} y={150} s="close" bg={POS} size={30} o={rp(t, b[0] + 0.9)} />
  </Svg>;
};

// ═════════ 4 · On TQQQ ≈ 15¢: a vernier caliper closes on 15 one-cent ticks.  b = [TQQQ, fifteen]
export const Stop15: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const x = 820, top = 230, s = 30; const close = rp(t, b[1] - 0.5, 0.8, EIO); const jaw = lerp(20, 15, close);
  return <Svg>
    {Array.from({ length: 21 }, (_, k) => { const y = top + k * s; const e = rp(t, k * 0.03, 0.3); const inside = k <= 15 * close && close > 0;
      return <g key={k} opacity={e}><line x1={x - (k % 5 ? 30 : 60)} x2={x} y1={y} y2={y} stroke={inside ? NEG : W(0.55)} strokeWidth={k % 5 ? 2 : 3} />
        {k % 5 === 0 && <Lb x={x - 76} y={y + 9} s={`${k}`} a="end" size={24} />}</g>; })}
    <line x1={x} x2={x} y1={top} y2={top + 20 * s} stroke="#fff" strokeWidth={3} />
    <Lb x={x - 76} y={top - 30} s="¢" a="end" size={28} />
    <path d={`M${x + 10},${top} L${x + 340},${top} L${x + 340},${top - 30}`} stroke="#fff" strokeWidth={5} fill="none" />
    <path d={`M${x + 10},${top + jaw * s} L${x + 340},${top + jaw * s} L${x + 340},${top + jaw * s + 30}`} stroke={close > 0.99 ? NEG : "#fff"} strokeWidth={5} fill="none" />
    <rect x={x + 10} y={top} width={300} height={jaw * s} fill={NEG} fillOpacity={0.12 * close} />
    <Tag x={x + 175} y={top - 50} s="entry" size={28} o={rp(t, 0.2)} />
    <Tag x={x + 175} y={top + jaw * s + 56} s="stop" bg={NEG} size={28} o={rp(t, 0.4)} />
    <Hero x={1560} y={560} s="15¢" size={190} c={NEG} o={rp(t, b[1], 0.4)} />
    <Tag x={1560} y={330} s="TQQQ" size={40} o={rp(t, b[0])} />
  </Svg>;
};

// ═════════ 5 · Stopped out 89 % of the time: 100 trades, 89 fall.  b = [eighty-nine]
const ORD89 = (() => { const q = rng(89); return Array.from({ length: 100 }, (_, i) => ({ i, r: q() })).sort((a, b) => a.r - b.r).map((o) => o.i); })();
const KEEP = new Set(ORD89.slice(89));
export const Stopped89: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const x0 = 330, y0 = 190, s = 60; const cnt = rp(t, b[0] - 0.2, 1.2, lin);
  return <Svg>
    {Array.from({ length: 100 }, (_, i) => { const cx = x0 + (i % 10) * s + s / 2, cy = y0 + Math.floor(i / 10) * s + s / 2; const e = rp(t, i * 0.005, 0.3); const keep = KEEP.has(i);
      const d = keep ? 0 : (ORD89.indexOf(i) / 89) * 1.0; const tau = keep ? 0 : Math.max(0, t - b[0] + 0.2 - d); const hit = tau > 0;
      return <g key={i} opacity={e}>
        <circle cx={cx} cy={cy + 14 * c01(tau * 4)} r={keep ? 17 + 5 * rp(t, b[0] + 1.2) : 17} fill={keep ? POS : hit ? NEG : C.peach} fillOpacity={hit ? 0.75 : 0.85} />
        {hit && <line x1={cx - 20} x2={cx + 20} y1={cy + 34} y2={cy + 34} stroke={NEG} strokeWidth={2} opacity={c01(tau * 3)} />}
        {keep && <Pulse x={cx} y={cy} t={t} at={b[0] + 1.2} />}
      </g>; })}
    <Hero x={1480} y={560} s={`${Math.round(89 * cnt)}%`} size={210} c={NEG} o={rp(t, b[0] - 0.2, 0.3)} />
  </Svg>;
};

// ═════════ 6 · Half of those within two minutes: the stop-out curve of the stopped trades crosses ½ at 2 min.  b = [two]
export const HalfIn2: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const X = (m: number) => 280 + (m / 30) * 1320, Y = (f: number) => 820 - f * 600; const F = (m: number) => 1 - Math.pow(0.5, Math.pow(m / 2, 0.6));
  const pts = Array.from({ length: 151 }, (_, k) => { const m = (k / 150) * 30; return [X(m), Y(1 - F(m))] as P2; }); const cr = rp(t, b[0] - 0.2, 0.5);
  return <Svg>
    <line x1={X(0)} x2={X(30)} y1={Y(0)} y2={Y(0)} stroke={W(0.6)} strokeWidth={2} /><line x1={X(0)} x2={X(0)} y1={Y(0)} y2={Y(1)} stroke={W(0.6)} strokeWidth={2} />
    {[0, 2, 10, 20, 30].map((m) => <Lb key={m} x={X(m)} y={Y(0) + 44} s={`${m}`} size={26} c={m === 2 ? NEG : C.text2} />)}
    <Lb x={X(30)} y={Y(0) + 84} s="min" size={26} />
    {[0, 0.5, 1].map((f) => <Lb key={f} x={X(0) - 20} y={Y(f) + 9} s={f === 0.5 ? "½" : String(f)} a="end" size={30} c={f === 0.5 ? NEG : C.text2} />)}
    <path d={`${pth(pts)} L${X(30)},${Y(0)} L${X(0)},${Y(0)} Z`} fill={NEG} fillOpacity={0.1 * rp(t, 0.6)} />
    {dr(pth(pts), rp(t, 0.1, 1.3, EIO), NEG, 5)}
    <path d={`M${X(0)},${Y(0.5)} L${X(2)},${Y(0.5)} L${X(2)},${Y(0)}`} fill="none" stroke="#fff" strokeWidth={2.5} strokeDasharray="8 7" opacity={cr} />
    <circle cx={X(2)} cy={Y(0.5)} r={12} fill={NEG} opacity={cr} /><Pulse x={X(2)} y={Y(0.5)} t={t} at={b[0]} c={NEG} />
    <Hero x={1300} y={500} s="2 min" size={130} c="#fff" o={cr} />
  </Svg>;
};

// ═════════ 7 · When it runs, it runs: R-multiple distribution, a wall at −1R and a long right tail out to +45R.  b = [runs2]
const TAIL = [7, 4, 2.6, 1.8, 1.2, 0.9, 0.7, 0.5, 0.4, 0.3, 0.25, 0.2, 0.18, 0.15, 0.12, 0.1, 0.09, 0.08, 0.07, 0.06, 0.05, 0.05, 0.04, 0.04];
export const Payoff: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const X = (r: number) => 330 + ((r + 2) / 49) * 1300, base = 800; const tail = rp(t, b[0] - 0.2, 1.4, lin);
  return <Svg>
    <line x1={X(-2)} x2={X(47)} y1={base} y2={base} stroke={W(0.6)} strokeWidth={2} />
    {[-1, 10, 20, 30, 45].map((r) => <Lb key={r} x={X(r)} y={base + 44} s={r === 45 ? "+45R" : r === -1 ? "−1R" : `${r}`} size={r === 45 || r === -1 ? 32 : 26} c={r === 45 ? POS : r === -1 ? NEG : C.text2} />)}
    <rect x={X(-1) - 18} y={base - 560 * rp(t, 0.1, 0.6)} width={36} height={560 * rp(t, 0.1, 0.6)} rx={6} fill={NEG} fillOpacity={0.85} />
    <Lb x={X(-1) + 34} y={base - 570} s="89%" a="start" size={44} c={NEG} o={rp(t, 0.5)} />
    {TAIL.map((h, k) => { const r = 0.5 + k * 1.9; const e = c01((tail * 26 - k) * 0.8); const hh = Math.max(8, h * 22) * e; return <rect key={k} x={X(r) - 12} y={base - hh} width={24} height={hh} rx={4} fill={POS} fillOpacity={0.7} />; })}
    {(() => { const e = rp(t, b[0] + 0.3, 0.5); return <g opacity={e}><rect x={X(45) - 16} y={base - 90} width={32} height={90} rx={5} fill={POS} /><Pulse x={X(45)} y={base - 90} t={t} at={b[0] + 0.5} r={140} /></g>; })()}
    {dr(smoothPath(Array.from({ length: 60 }, (_, k) => { const r = k * 0.78; return [X(r), base - 160 * Math.exp(-r / 4.2) - 10] as P2; })), tail, W(0.5), 2, { strokeDasharray: "4 7" })}
  </Svg>;
};

// ═════════ 8a · 10 Oct 2018: TQQQ short, 15¢ stop above the entry; the day falls.  b = [october, one]
const SHORT = (() => { const q = rng(1010); let p = 0; return Array.from({ length: 78 }, (_, i) => { const o = p; const dft = i < 4 ? -0.4 : i > 60 ? -1.2 : -0.35 + (i > 25 && i < 45 ? 0.32 : 0); p = o + dft + (q() - 0.5) * 1.1; return { o, c: p, h: Math.max(o, p) + q() * 0.5, l: Math.min(o, p) - q() * 0.5 }; }); })();
const SHmin = SHORT[77].c;
export const ShortDay: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const X = (i: number) => 260 + i * 17.5, Y = (v: number) => 230 + (v / SHmin) * 560; const n = Math.round(78 * rp(t, 0.2, 2.8, lin)); const R = -560 / 45;
  return <><Svg>
    <line x1={240} x2={1650} y1={Y(0)} y2={Y(0)} stroke="#fff" strokeWidth={2} strokeDasharray="8 8" />
    <rect x={240} y={Y(0) + R} width={1410} height={-R} fill={NEG} fillOpacity={0.25} />
    <line x1={240} x2={1650} y1={Y(0) + R} y2={Y(0) + R} stroke={NEG} strokeWidth={3} />
    <Tag x={1720} y={Y(0) + R - 6} s="15¢" bg={NEG} size={26} />
    {SHORT.slice(0, n).map((d, i) => { const up = d.c > d.o; return <g key={i}><line x1={X(i)} x2={X(i)} y1={Y(d.h)} y2={Y(d.l)} stroke={W(0.55)} strokeWidth={1.5} />
      <rect x={X(i) - 6} y={Y(Math.max(d.o, d.c))} width={12} height={Math.max(2, Math.abs(Y(d.o) - Y(d.c)))} fill={up ? POS : NEG} rx={2} /></g>; })}
    <Tag x={420} y={150} s="10 Oct 2018" size={38} o={rp(t, b[0] - 0.3)} />
    <Tag x={720} y={150} s="short" bg={NEG} size={38} o={rp(t, b[0])} />
    <Tag x={930} y={150} s="TQQQ" size={38} o={rp(t, b[0] + 0.2)} />
    {[["9:30", 0], ["16:00", 77]].map(([s, i]) => <Lb key={s as string} x={X(i as number)} y={880} s={s as string} size={26} />)}
  </Svg></>;
};

// ═════════ 8b · +45R: the fall measured in units of the 15¢ risk, 45 rungs.  b = [forty-five]
export const R45: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const x = 820, top = 150, h = 15.5; const n = Math.round(45 * rp(t, b[0] - 0.4, 1.6, lin));
  const ghost = SHORT.map((d, i) => [260 + i * 7, top + (d.c / SHmin) * 45 * h] as P2);
  return <Svg>
    {dr(smoothPath(ghost), 1, W(0.35), 3)}
    {Array.from({ length: 45 }, (_, k) => { const on = k < n; return <rect key={k} x={x} y={top + k * h + 1.5} width={on ? 120 : 40} height={h - 3} rx={3} fill={k === 0 ? NEG : on ? POS : W(0.1)} fillOpacity={on ? 0.85 - k * 0.008 : 1} />; })}
    {[1, 10, 20, 30, 45].map((k) => <Lb key={k} x={x - 24} y={top + k * h - 2} s={`${k}`} a="end" size={24} c={k === 45 ? POS : C.text2} o={n >= k ? 1 : 0.25} />)}
    <Lb x={x + 140} y={top + h - 1} s="1R = 15¢" a="start" size={28} c={NEG} />
    <Hero x={1430} y={560} s={`+${n}R`} size={230} c={POS} />
    <Lb x={1430} y={660} s="1 day" size={34} c={C.text2} o={rp(t, b[0] + 1.6)} />
  </Svg>;
};

// ═════════ 9 · Rejected nine times out of ten, then one spectacular yes.  b = [nine, one]
export const NineNo: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const xs = Array.from({ length: 10 }, (_, k) => 200 + k * 132); const yes = rp(t, b[1], 0.8, EIO);
  return <Svg>
    {xs.map((x, k) => { const last = k === 9; const e = rp(t, k * 0.05, 0.3); const no = rp(t, b[0] + k * 0.13, 0.25); const R = last ? lerp(54, 150, yes) : 54; const cx = last ? lerp(x, 1580, yes) : x, cy = last ? lerp(500, 440, yes) : 500;
      return <g key={k} opacity={e * (last ? 1 : 1 - 0.5 * yes)}>
        <circle cx={cx} cy={cy} r={R} fill={last && yes > 0 ? "rgba(166,235,197,0.18)" : "rgba(4,9,13,0.5)"} stroke={last ? (yes > 0 ? POS : W(0.5)) : no > 0 ? NEG : W(0.5)} strokeWidth={3} />
        {!last && no > 0 && <path d={`M${x - 24 * no},${500 - 24 * no} L${x + 24 * no},${500 + 24 * no} M${x + 24 * no},${500 - 24 * no} L${x - 24 * no},${500 + 24 * no}`} stroke={NEG} strokeWidth={7} strokeLinecap="round" />}
        {last && yes > 0 && <path d={`M${cx - 60},${cy + 4} L${cx - 15},${cy + 50} L${cx + 70},${cy - 55}`} fill="none" stroke={POS} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${yes} 1`} />}
        {last && yes > 0 && Array.from({ length: 24 }, (_, j) => { const a = (j / 24) * Math.PI * 2; const r0 = R + 20, r1 = R + 20 + 70 * yes * (j % 2 ? 0.6 : 1); return <line key={j} x1={cx + Math.cos(a) * r0} y1={cy + Math.sin(a) * r0} x2={cx + Math.cos(a) * r1} y2={cy + Math.sin(a) * r1} stroke={POS} strokeWidth={3} opacity={0.8} />; })}
      </g>; })}
    <Hero x={760} y={760} s="9 / 10" size={120} c={NEG} o={rp(t, b[0] + 1.0)} />
    <Hero x={1580} y={790} s="+45R" size={110} c={POS} o={rp(t, b[1] + 0.5)} />
  </Svg>;
};

// ═════════ 10 · Trading strategy or startup round: the same power-law payoff (one outlier pays for everything).  b = [trading, startup]
export const PowerLaw: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const N = 10, x0 = 520, dx = 92, base = 760; const st = rp(t, b[1], 0.6);
  return <Svg>
    <line x1={x0 - 60} x2={x0 + N * dx + 20} y1={base} y2={base} stroke={W(0.6)} strokeWidth={2} />
    {Array.from({ length: N }, (_, k) => { const win = k === N - 1; const h = win ? 500 * rp(t, 0.6, 0.8, EIO) : 40; const e = rp(t, k * 0.06, 0.3);
      return <g key={k} opacity={e}><rect x={x0 + k * dx} y={win ? base - h : base} width={60} height={h} rx={6} fill={win ? POS : NEG} fillOpacity={0.8} /></g>; })}
    {dr(smoothPath(Array.from({ length: 40 }, (_, k) => { const u = k / 39; return [x0 + u * (N - 0.4) * dx + 30, base - 500 * Math.pow(u, 7)] as P2; })), rp(t, 0.9, 1.0), W(0.5), 2, { strokeDasharray: "4 8" })}
    <Tag x={700} y={150} s="trading strategy" size={36} o={rp(t, b[0])} />
    <Tag x={1240} y={150} s="startup round" bg={GOLD} size={36} o={st} />
    <Lb x={975} y={168} s="≈" size={64} c="#fff" o={st} />
    <Lb x={x0 + 9 * dx + 30} y={base + 50} s="1" size={32} c={POS} o={rp(t, 0.8)} />
    <Lb x={x0 + 4 * dx + 30} y={base + 80} s="9" size={32} c={NEG} o={rp(t, 0.4)} />
    <line x1={x0} x2={x0 + 8 * dx + 60} y1={base + 46} y2={base + 46} stroke={NEG} strokeWidth={2} opacity={rp(t, 0.4)} />
  </Svg>;
};

// ═════════ 11 · Zero slippage, it reproduces: the slippage dial pinned at 0¢, then a check.  b = [reproduces]
export const ZeroDial: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const cx = 960, cy = 640, R = 380; const marks: [number, string][] = [[0, "0¢"], [0.5, "½¢"], [1, "1¢"], [1.5, "1½¢"], [2, "2¢"], [3, "3¢"]];
  const A = (c: number) => Math.PI + (c / 3) * Math.PI; const sweep = rp(t, 0, 1.0, EIO); const nd = A(0) + Math.sin(sweep * Math.PI) * 0.5 * (1 - sweep); const ok = rp(t, b[0], 0.5);
  return <Svg>
    <path d={`M${cx - R},${cy} A${R},${R} 0 0 1 ${cx + R},${cy}`} fill="none" stroke={W(0.18)} strokeWidth={26} />
    {Array.from({ length: 31 }, (_, k) => { const a = A(k / 10); return <line key={k} x1={cx + Math.cos(a) * (R - 40)} y1={cy + Math.sin(a) * (R - 40)} x2={cx + Math.cos(a) * (R - (k % 5 ? 56 : 76))} y2={cy + Math.sin(a) * (R - (k % 5 ? 56 : 76))} stroke={W(0.5)} strokeWidth={k % 5 ? 1.5 : 3} />; })}
    {marks.map(([c, s]) => { const a = A(c); return <Lb key={s} x={cx + Math.cos(a) * (R + 60)} y={cy + Math.sin(a) * (R + 60) + 10} s={s} size={32} c={c === 0 ? POS : C.text2} />; })}
    <line x1={cx} y1={cy} x2={cx + Math.cos(nd) * (R - 90)} y2={cy + Math.sin(nd) * (R - 90)} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
    <circle cx={cx} cy={cy} r={16} fill="#fff" />
    <g opacity={ok} transform={`translate(${cx},${cy - 170}) scale(${0.6 + 0.4 * ok})`}><circle r={70} fill={POS} /><path d="M-30,2 L-8,24 L32,-20" fill="none" stroke="#0A0A0A" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /></g>
  </Svg>;
};

// ═════════ 12 · $25,000 → $6,592,088 on a log axis (zero slippage).  b = [becomes, eighty-eight]
export const Equity66: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const pts = ladderPts(0); const u = rp(t, b[0] - 0.6, b[1] - b[0] + 0.9, EIO); const k = Math.round(u * (pts.length - 1)); const v = LADDER_PATHS[0].path[k];
  const val = u >= 1 ? SRC.tight0 : Math.max(SRC.start, v); const glow = Math.floor(Math.log10(val));
  return <Svg>
    <LogFrame t={t} glow={glow} />
    <path d={`${pth(pts.slice(0, k + 1))} L${pts[k][0]},${EQ.y0} L${pts[0][0]},${EQ.y0} Z`} fill={POS} fillOpacity={0.08} />
    {dr(pth(pts), u, POS, 4)}
    <circle cx={pts[k][0]} cy={pts[k][1]} r={11} fill={POS} /><Pulse x={pts[200][0]} y={pts[200][1]} t={t} at={b[1] + 0.3} />
    <circle cx={pts[0][0]} cy={pts[0][1]} r={9} fill="#fff" />
    <Lb x={pts[0][0] + 20} y={pts[0][1] + 50} s="$25,000" a="start" size={32} c="#fff" />
    <Hero x={EQ.x0 + 20} y={300} s={usd(val)} size={130} c={POS} a="start" />
    <Tag x={1700} y={EY(SRC.tight0) + 70} s="0¢" bg={POS} size={30} o={rp(t, b[1])} />
  </Svg>;
};

// ═════════ 13 · A second engine lands on the same number, to the dollar: two traces merge; digit-by-digit equality.  b = [rules, same, dollar]
export const TwoEngines: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const pts = ladderPts(0); const d1 = rp(t, 0.1, 2.2, EIO), d2 = rp(t, 0.5, 2.2, EIO); const off = 90 * (1 - rp(t, b[0], 1.2, EIO));
  const p2 = pts.map(([x, y], i) => [x, y + off * Math.sin((i / 200) * Math.PI) * (1 - i / 200 * 0.2)] as P2); const digits = "6,592,088".split(""); const eq = rp(t, b[1] - 0.2, b[2] - b[1] + 0.4, lin);
  return <Svg>
    <g transform="translate(0,-70) scale(1,0.62)" opacity={0.9}>
      {dr(pth(pts), d1, POS, 4)}{dr(pth(p2), d2, TEAL, 4, { strokeDasharray: undefined })}
    </g>
    <Tag x={330} y={170} s="engine 1" bg={POS} size={28} /><Tag x={330} y={230} s="engine 2" bg={TEAL} size={28} o={rp(t, 0.5)} />
    {digits.map((ch, i) => { const x = 680 + i * 70; const lit = eq * digits.length > i; const isD = ch !== ",";
      return <g key={i}>
        <text x={x} y={630} textAnchor="middle" fill={POS} fontFamily={display} fontSize={104} fontWeight={300} style={{ fontVariantNumeric: "tabular-nums" }}>{ch}</text>
        <text x={x} y={775} textAnchor="middle" fill={TEAL} fontFamily={display} fontSize={104} fontWeight={300} opacity={rp(t, 0.8)} style={{ fontVariantNumeric: "tabular-nums" }}>{ch}</text>
        {isD && <g opacity={lit ? 1 : 0.15}><line x1={x - 16} x2={x + 16} y1={666} y2={666} stroke="#fff" strokeWidth={4} /><line x1={x - 16} x2={x + 16} y1={680} y2={680} stroke="#fff" strokeWidth={4} /></g>}
      </g>; })}
    <Lb x={636} y={630} s="$" a="end" size={104} c={POS} w={300} /><Lb x={636} y={775} s="$" a="end" size={104} c={TEAL} w={300} o={rp(t, 0.8)} />
    {(() => { const ok = rp(t, b[2] + 0.2, 0.4); return <g opacity={ok} transform={`translate(1400,672) scale(${0.6 + 0.4 * ok})`}><circle r={56} fill={POS} /><path d="M-24,2 L-6,20 L26,-16" fill="none" stroke="#0A0A0A" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></g>; })()}
  </Svg>;
};

// ═════════ 14 · It could never happen: the order size grows with the account and crosses the market's one-minute ceiling.  b = [never]
export const Ceiling: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const pts = ladderPts(0).map(([x, y]) => [x, y + 40] as P2); const cy = EY(SRC.tight0 / 2.7) + 40; const d = rp(t, 0, 1.4, EIO); const cross = pts.findIndex((p) => p[1] < cy);
  const hit = rp(t, b[0], 0.4);
  return <Svg>
    <line x1={EQ.x0} x2={EQ.x1 + 120} y1={cy} y2={cy} stroke="#fff" strokeWidth={4} strokeDasharray="16 10" />
    <rect x={EQ.x0} y={cy - 260} width={EQ.x1 + 120 - EQ.x0} height={260} fill={NEG} fillOpacity={0.08 * hit} />
    {dr(pth(pts), d, C.peach, 5)}
    {cross > 0 && <g opacity={hit}><circle cx={pts[cross][0]} cy={cy} r={18} fill={NEG} /><Pulse x={pts[cross][0]} y={cy} t={t} at={b[0]} c={NEG} r={140} /></g>}
    <Tag x={EQ.x0 + 150} y={cy + 50} s="1 minute of market" size={28} o={rp(t, 0.2)} />
    <Tag x={EQ.x0 + 120} y={EY(30000) - 20} s="your order" bg={C.peach} size={28} o={rp(t, 0.4)} />
  </Svg>;
};

// ═════════ 15–17 · Capacity lattice: 304 cells (1,000 shares each) = your one order; the market's minute = 112 cells; 2.7 tiles.
const COLS = 19, ROWS = 16, CS = 40, GX = 170, GY = 200; // 19 × 16 = 304
const cellXY = (i: number) => { const c = Math.floor(i / ROWS), r = i % ROWS; return [GX + c * CS, GY + r * CS] as const; };
const Grid: React.FC<{ t: number; fill: number; mkt: number; tile: number; o?: number }> = ({ fill, mkt, tile }) =>
  <g>{Array.from({ length: COLS * ROWS }, (_, i) => { const [x, y] = cellXY(i); const on = i < fill; const inM = i < mkt; const blk = Math.floor(i / 112);
    const col = tile > 0 ? (blk === 0 ? "#fff" : blk === 1 ? C.peach : NEG) : inM ? "#fff" : NEG;
    return <rect key={i} x={x + 3} y={y + 3} width={CS - 6} height={CS - 6} rx={5} fill={on ? col : W(0.06)} fillOpacity={on ? (inM && tile === 0 ? 0.9 : 0.7) : 1} />; })}</g>;
export const OrderCells: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const f = rp(t, 0.2, b[1] - 0.2, lin); const n = Math.round(304 * f); const v = f >= 1 ? SRC.orderShares : Math.round(SRC.orderShares * f);
  return <Svg>
    <Grid t={t} fill={n} mkt={0} tile={0} />
    <rect x={GX} y={GY} width={COLS * CS} height={ROWS * CS} fill="none" stroke={W(0.3)} strokeDasharray="4 8" />
    <Tag x={GX + 140} y={GY - 50} s="1 order" bg={NEG} size={30} o={rp(t, 0.3)} />
    <Lb x={GX + COLS * CS} y={GY - 36} s="▢ = 1,000 shares" a="end" size={26} o={rp(t, 0.6)} />
    <Hero x={1480} y={560} s={fmt(v)} size={150} c={NEG} o={rp(t, 0.2, 0.3)} />
    <Lb x={1480} y={640} s="shares" size={36} o={rp(t, b[0])} />
    <Tag x={1480} y={350} s="TQQQ · 9:35" size={30} o={rp(t, 0.5)} />
  </Svg>;
};
export const MinuteCells: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const f = rp(t, 0.3, b[1] - 0.3, lin); const m = Math.round(112 * f); const v = f >= 1 ? SRC.minuteShares : Math.round(SRC.minuteShares * f); const sw = c01(t / 6.4);
  const cx = 1480, cy = 330, R = 120; const a = -Math.PI / 2 + sw * Math.PI * 2;
  return <><Svg>
    <Grid t={t} fill={304} mkt={m} tile={0} />
    {f > 0 && <rect x={GX} y={GY} width={Math.ceil(m / ROWS) * CS} height={ROWS * CS} fill="none" stroke="#fff" strokeWidth={3} />}
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.5)" stroke={W(0.5)} strokeWidth={2} />
    {Array.from({ length: 60 }, (_, k) => { const aa = -Math.PI / 2 + (k / 60) * Math.PI * 2; const big = k % 15 === 0; return <line key={k} x1={cx + Math.cos(aa) * (R - (big ? 18 : 9))} y1={cy + Math.sin(aa) * (R - (big ? 18 : 9))} x2={cx + Math.cos(aa) * R} y2={cy + Math.sin(aa) * R} stroke={k / 60 <= sw ? C.peach : W(0.4)} strokeWidth={big ? 3 : 1.5} />; })}
    <path d={`M${cx},${cy} L${cx},${cy - R + 4} A${R - 4},${R - 4} 0 ${sw > 0.5 ? 1 : 0} 1 ${cx + Math.cos(a) * (R - 4)},${cy + Math.sin(a) * (R - 4)} Z`} fill={C.peach} fillOpacity={0.15} />
    <line x1={cx} y1={cy} x2={cx + Math.cos(a) * (R - 20)} y2={cy + Math.sin(a) * (R - 20)} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
    <Lb x={cx} y={cy + R + 46} s="1 min" size={30} c={C.peach} />
    <Hero x={cx} y={730} s={fmt(v)} size={130} c="#fff" o={rp(t, 0.3, 0.3)} />
    <Lb x={cx} y={800} s="shares · whole market" size={30} o={rp(t, 0.6)} />
    <Tag x={GX + 140} y={GY - 50} s="TQQQ" size={30} />
  </Svg><LogoAt slug="nasdaq" t={t} at={b[0]} x={1480} y={590} h={50} /></>;
};
export const Times27: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const tl = rp(t, 0.2, 0.6); const br = (k: number, x0: number, x1: number, s: string, col: string) => { const e = rp(t, 0.4 + k * 0.4, 0.4);
    return <g key={k} opacity={e}><path d={`M${x0 + 4},${GY + ROWS * CS + 18} L${x0 + 4},${GY + ROWS * CS + 34} L${x1 - 4},${GY + ROWS * CS + 34} L${x1 - 4},${GY + ROWS * CS + 18}`} fill="none" stroke={col} strokeWidth={3} />
      <Lb x={(x0 + x1) / 2} y={GY + ROWS * CS + 76} s={s} size={32} c={col} /></g>; };
  return <Svg>
    <Grid t={t} fill={304} mkt={112} tile={tl} />
    {[1, 2].map((k) => <line key={k} x1={GX + 7 * k * CS} x2={GX + 7 * k * CS} y1={GY - 10} y2={GY + ROWS * CS + 10} stroke="#fff" strokeWidth={3} opacity={tl} />)}
    {br(0, GX, GX + 7 * CS, "1", "#fff")}{br(1, GX + 7 * CS, GX + 14 * CS, "2", C.peach)}{br(2, GX + 14 * CS, GX + 19 * CS, "2.7", NEG)}
    <Hero x={1480} y={590} s="2.7×" size={240} c={NEG} o={rp(t, b[0] - 0.2, 0.4)} />
  </Svg>;
};

// ═════════ 18 · Market impact grows like the square root of order size.  b = [square, size]
export const SqrtImpact: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const X = (q: number) => 300 + (q / 3) * 1250, Y = (v: number) => 820 - v * 330; const f = (q: number) => Math.sqrt(q);
  const curve = Array.from({ length: 121 }, (_, k) => { const q = (k / 120) * 3; return [X(q), Y(f(q))] as P2; }); const lineP = [[X(0), Y(0)], [X(3), Y(3 * 0.42)]] as P2[];
  const hot = rp(t, b[0] - 0.3, 0.5); const pt = rp(t, b[1] - 0.4, 0.8, EIO); const q = lerp(0.05, SRC.orderX, pt);
  return <Svg>
    <line x1={X(0)} x2={X(3.1)} y1={Y(0)} y2={Y(0)} stroke={W(0.6)} strokeWidth={2} /><line x1={X(0)} x2={X(0)} y1={Y(0)} y2={Y(1.9)} stroke={W(0.6)} strokeWidth={2} />
    {[0, 1, 2, 3].map((k) => <Lb key={k} x={X(k)} y={Y(0) + 44} s={`${k}×`} size={28} />)}
    <Lb x={X(3.1)} y={Y(0) - 18} s="Q / V" a="end" size={30} c="#fff" /><Lb x={X(0) + 18} y={Y(1.9) + 10} s="ΔP" a="start" size={30} c="#fff" />
    {dr(pth(lineP), rp(t, 0.2, 1), W(0.3), 2, { strokeDasharray: "6 8" })}
    {Array.from({ length: 8 }, (_, k) => { const qq = 0.375 * (k + 1); return <line key={k} x1={X(qq)} x2={X(qq)} y1={Y(0)} y2={Y(f(qq))} stroke={GOLD} strokeOpacity={0.25 + 0.2 * hot} strokeWidth={2} />; })}
    {dr(smoothPath(curve), rp(t, 0.3, 1.4, EIO), GOLD, 5)}
    <Lb x={1180} y={240} s="ΔP ∝ σ √(Q / V)" size={52} c={GOLD} o={rp(t, 0.6)} />
    <line x1={X(1)} x2={X(1)} y1={Y(0)} y2={Y(1.85)} stroke="#fff" strokeWidth={2} strokeDasharray="4 6" opacity={rp(t, 1.2)} />
    <g opacity={pt}><circle cx={X(q)} cy={Y(f(q))} r={14} fill={NEG} /><line x1={X(q)} x2={X(q)} y1={Y(0)} y2={Y(f(q))} stroke={NEG} strokeWidth={3} strokeDasharray="6 6" />
      <Tag x={X(SRC.orderX)} y={Y(f(SRC.orderX)) - 56} s="2.7×" bg={NEG} size={32} /></g>
    <Pulse x={X(SRC.orderX)} y={Y(f(SRC.orderX))} t={t} at={b[1] + 0.4} c={NEG} />
  </Svg>;
};

// ═════════ 19 · You are the price: a market order eats the ask ladder level by level; the last print is yours.  b = [you]
export const EatBook: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const LA = 8, mid = 600, h = 44; const asks = Array.from({ length: LA }, (_, k) => 150 + 60 * Math.abs(Math.sin(k * 1.7)) + k * 16); const bids = [170, 210, 150, 230];
  const eat = rp(t, 0.3, 2.0, lin) * LA; const py = mid - 8 - Math.min(LA, eat) * h; const you = rp(t, b[0], 0.5);
  return <Svg>
    <line x1={980} x2={980} y1={mid - LA * h - 30} y2={mid + 4 * h + 10} stroke={W(0.25)} />
    {asks.map((a, k) => { const y = mid - 8 - (k + 1) * h + 4; const left = c01(eat - k); const w = a * 2.4; return <g key={k}>
      <rect x={1000} y={y} width={w * (1 - left)} height={h - 8} rx={5} fill={NEG} fillOpacity={0.55} />
      {left > 0 && <rect x={1000 + w * (1 - left)} y={y} width={w * left} height={h - 8} rx={5} fill="none" stroke={W(0.3)} strokeDasharray="3 5" />}
      <line x1={960} x2={968} y1={y + (h - 8) / 2} y2={y + (h - 8) / 2} stroke={W(0.4)} /></g>; })}
    {bids.map((a, k) => <rect key={k} x={960 - a * 2.4} y={mid + 8 + k * h} width={a * 2.4} height={h - 8} rx={5} fill={POS} fillOpacity={0.45} />)}
    <Lb x={1000} y={mid - LA * h - 40} s="ask" a="start" size={30} c={NEG} /><Lb x={940} y={mid + 4 * h + 40} s="bid" a="end" size={30} c={POS} />
    <rect x={600} y={py} width={140} height={mid - py} rx={10} fill={C.peach} fillOpacity={0.3} stroke={C.peach} strokeWidth={3} />
    <Tag x={440} y={mid - 40} s="your order" bg={C.peach} size={30} />
    <line x1={560} x2={1720} y1={py} y2={py} stroke="#fff" strokeWidth={4} />
    <line x1={560} x2={1720} y1={mid - 8} y2={mid - 8} stroke={W(0.4)} strokeWidth={2} strokeDasharray="6 8" />
    <circle cx={980} cy={py} r={12} fill="#fff" />
    <Tag x={1640} y={py - 44} s="price" size={32} o={1 - you} />
    <Tag x={1640} y={py - 44} s="you" bg={NEG} size={40} o={you} />
    <Pulse x={980} y={py} t={t} at={b[0]} c={NEG} r={160} />
  </Svg>;
};

// ═════════ 20 · The paper's own table: rows draw on; one row lights up.  b = [table]
export const PaperTable: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const x0 = 380, x1 = 1540, y0 = 210, rh = 68, N = 9; const hl = rp(t, b[0], 0.5); const W2 = [0, 340, 760, 1160];
  const q = rng(7);
  const bars = Array.from({ length: N }, () => [0.35 + 0.5 * q(), 0.4 + 0.5 * q(), 0.3 + 0.6 * q()]);
  return <><Svg>
    {Array.from({ length: N + 1 }, (_, k) => <line key={k} x1={x0} x2={lerp(x0, x1, rp(t, k * 0.06, 0.5))} y1={y0 + k * rh} y2={y0 + k * rh} stroke={W(k === 0 || k === N ? 0.7 : 0.25)} strokeWidth={k === 0 || k === N ? 2.5 : 1.2} />)}
    {[1, 2].map((c) => <line key={c} x1={x0 + W2[c]} x2={x0 + W2[c]} y1={y0} y2={lerp(y0, y0 + N * rh, rp(t, 0.3, 0.6))} stroke={W(0.2)} />)}
    {bars.map((r, k) => r.map((w, c) => <rect key={`${k}${c}`} x={x0 + W2[c] + 20} y={y0 + k * rh + 24} width={(W2[c + 1] - W2[c] - 40) * w * rp(t, 0.3 + k * 0.08, 0.4)} height={18} rx={9} fill={k === 1 && hl > 0 ? (c === 2 ? NEG : "#fff") : W(0.22)} fillOpacity={k === 1 && hl > 0 ? 0.9 : 1} />))}
    <rect x={x0 - 12} y={y0 + rh + 4} width={x1 - x0 + 24} height={rh - 8} rx={10} fill="none" stroke={NEG} strokeWidth={3} opacity={hl} />
    <Tag x={x0 + 120} y={y0 - 46} s="Table 1" size={30} o={rp(t, 0.2)} />
    <Tag x={x1 - 160} y={y0 - 46} s="Zarattini · Aziz 2023" size={26} o={rp(t, 0.4)} />
  </Svg><LogoAt slug="ssrn" t={t} at={0.6} x={960} y={164} h={44} /></>;
};

// ═════════ 21 · "No slippage in fills": planned price = fill (0¢), struck; the real fill walks away.  b = [no, fills]
export const NoSlipFill: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const y = 520, xa = 560, xb = 1360; const sep = rp(t, b[1] + 0.2, 0.7, EIO);
  return <Svg>
    <line x1={300} x2={1620} y1={y} y2={y} stroke={W(0.4)} strokeWidth={2} strokeDasharray="6 8" />
    <circle cx={xa} cy={y} r={22} fill="#fff" /><Tag x={xa} y={y + 70} s="order" size={30} />
    <circle cx={xb} cy={y - 230 * sep} r={22} fill={sep > 0 ? NEG : "#fff"} /><Tag x={xb} y={y + 70} s="fill" size={30} />
    {sep > 0 && <path d={`M${xb + 50},${y} L${xb + 50},${y - 230 * sep}`} stroke={NEG} strokeWidth={3} markerEnd="" />}
    {sep > 0 && <Lb x={xb + 80} y={y - 110 * sep + 10} s="Δ > 0" a="start" size={40} c={NEG} o={sep} />}
    <path d={`M${xa + 30},${y} L${xb - 30},${y}`} stroke="#fff" strokeWidth={4} />
    <Lb x={960} y={y - 40} s="Δ = 0¢" size={64} c="#fff" o={rp(t, 0.2)} />
    <Strike t={t} at={b[0]} x={960} y={y - 60} s={70} />
    <Tag x={960} y={260} s="no slippage" size={40} o={rp(t, 0.3)} />
  </Svg>;
};

// ═════════ 22 · Credit to them: one paper of many gets the check; the rest stay question marks.  b = [plenty]
export const Credit: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const ok = rp(t, 0.3, 0.6);
  return <Svg>
    {[0, 1, 2, 3, 4, 6, 7, 8, 9, 10, 5].map((k) => { const hero = k === 5; const x = 960 + (k - 5) * 140, y = hero ? 440 : 480; const e = hero ? 1 : rp(t, b[0] + Math.abs(k - 5) * 0.1, 0.4); const rot = (k - 5) * 2.5;
      return <g key={k} opacity={e} transform={`rotate(${rot} ${x} ${y})`}>
        <rect x={x - (hero ? 110 : 60)} y={y - (hero ? 150 : 85)} width={hero ? 220 : 120} height={hero ? 300 : 170} rx={10} fill="rgba(4,9,13,0.55)" stroke={hero ? POS : W(0.35)} strokeWidth={hero ? 3 : 1.5} />
        {Array.from({ length: hero ? 7 : 4 }, (_, j) => <rect key={j} x={x - (hero ? 80 : 42)} y={y - (hero ? 110 : 60) + j * (hero ? 34 : 30)} width={(hero ? 160 : 84) * (j % 3 === 2 ? 0.6 : 1)} height={8} rx={4} fill={W(0.25)} />)}
        {!hero && <Lb x={x} y={y + 70} s="?" size={46} c={W(0.6)} />}
      </g>; })}
    <g opacity={ok} transform={`translate(1040,310) scale(${0.6 + 0.4 * ok})`}><circle r={46} fill={POS} /><path d="M-20,2 L-5,17 L22,-14" fill="none" stroke="#0A0A0A" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></g>
  </Svg>;
};
