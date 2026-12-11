// TN1 · 05_rule — THE CENTREPIECE: a SCHEMATIC redraw of the source's 1-hour chart. Only the labelled levels exist (20-candle high, close 92,062.7, stop 90,768.3, ATR 647.2, x2 = 1,294.4, −1% −1% = −2%, +6%, net +4%).
// All other candles are dim generic decoration (tag SCHEMATIC). NEVER 876.5 / 92,311.8. Chart figure receives t = spec-local seconds; T = t + b.off = act time. b = absolute act-time beats.
import React from "react";
import { Svg, Lb, Big, Pill, dr, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display, count } from "../../bots/motifs";
import { Shell, TagPill, QMark } from "../story";
import { B, pop, ping, Drift, fmtInt } from "./03";

// ── schematic candle field (y px: smaller = higher). Decorative; only the hero levels carry labels.
const CL: number[] = [380, 372, 390, 402, 388, 374, 396, 410, 398, 384, 370, 358, 366, 352, 340, 322, 350, 372, 388, 376, 362, 350, 344, 338, // 0..23 range (window high forced at idx 15)
  262, 268, 280, 296, 316, 346, 372, 388, // 24 breakout, 25..31 trade 1 stopped
  372, 340, 305, 280, 262, 248, 226, 236, 262, 286, 312, 340, 358, // 32..37 recover, 38 breakout 2, 39..44 stopped
  346, 322, 292, 262, 214, // 45..48 climb, 49 breakout 3
  220, 226, 222, 230, 224, 220, 208, 198, 204, 186, 176, 168, 174, 158, 150, 144, 150, 140, 152, // 50..68 holds then runs
  282, 292, 296]; // 69 breaks the band, 70, 71 after exit
const OV: Record<number, number> = { 24: 300 };
const HOV: Record<number, number> = { 15: 290, 24: 252, 38: 220, 49: 208 };
const LOV: Record<number, number> = { 24: 304, 69: 296 };
const CANDLES = (() => { const R = rng(5); return CL.map((c, i) => { const o = i === 0 ? 370 : OV[i] ?? CL[i - 1]; const top = Math.min(o, c), bot = Math.max(o, c);
  const h = HOV[i] ?? top - (6 + R() * 12), l = LOV[i] ?? bot + (6 + R() * 12); const f = (y: number) => 170 + (y - 140) * 1.25; return { o: f(o), c: f(c), h: f(h), l: f(l) }; }); })();
const STOPD = 95; // 2 ATR on the schematic scale (ATR = 47.5 px)
const HIGH20 = Math.min(...CANDLES.slice(4, 24).map((k) => k.h)); // 290
const BAND = (i: number) => Math.max(...CANDLES.slice(i - 20, i).map((k) => k.l)); // 20-candle low (stepped)
const Y_CLOSE = CANDLES[24].c; // 262
const Y_STOP = Y_CLOSE + STOPD; // 338 = close − 2 ATR (schematic scale: ATR ≈ 38 px)
const Y_STOP2 = CANDLES[38].c + STOPD, Y_STOP3 = CANDLES[49].c + STOPD;
const PX0 = 130, PX1 = 1290;

const burst = (t: number, a: number, x: number, y: number, col: string) => { const e = rp(t, a, 0.75); if (e <= 0 || e >= 1) return null;
  return <g opacity={1 - e}>{[0, 1].map((k) => <circle key={k} cx={x} cy={y} r={30 + (e - k * 0.15) * 150} fill="none" stroke={col} strokeWidth={3} />)}
    {Array.from({ length: 10 }, (_, k) => { const an = k * Math.PI / 5; return <line key={k} x1={x + Math.cos(an) * (24 + e * 40)} y1={y + Math.sin(an) * (24 + e * 40)} x2={x + Math.cos(an) * (44 + e * 110)} y2={y + Math.sin(an) * (44 + e * 110)} stroke={col} strokeWidth={3} strokeLinecap="round" />; })}</g>; };
const Plate: React.FC<{ x: number; y: number; s: string; size?: number; col?: string; o?: number; a?: "start" | "middle" | "end" }> = ({ x, y, s, size = 44, col = "#fff", o = 1, a = "middle" }) => {
  const w = s.length * size * 0.56 + 28; const x0 = a === "middle" ? x - w / 2 : a === "start" ? x - 14 : x - w + 14;
  return <g opacity={o}><rect x={x0} y={y - size * 0.95} width={w} height={size * 1.3} rx={10} fill="rgba(4,9,13,0.82)" stroke={col} strokeOpacity={0.5} strokeWidth={1.6} />
    <text x={x} y={y} textAnchor={a} fill={col} fontFamily={display} fontSize={size} fontWeight={300} style={{ fontVariantNumeric: "tabular-nums" }}>{s}</text></g>; };

export const Chart: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const T = t + b.off;
  const DX = lerp(34, 16.2, rp(T, b.fixed + 1.4, 1.5, EIO)); const X = (i: number) => PX0 + i * DX; const bw = DX * 0.6;
  const TR = (i: number): number => i < 24 ? b.off + i * 0.055 : i === 24 ? b.brk : i <= 31 ? b.t1 + 0.1 + (i - 25) * 0.2 : i <= 37 ? b.t1 + 1.55 + (i - 32) * 0.1 : i === 38 ? b.t2 : i <= 44 ? b.t2 + 0.25 + (i - 39) * 0.22
    : i <= 48 ? b.t3 - 1.1 + (i - 45) * 0.25 : i === 49 ? b.t3 : i <= 55 ? b.t3 + 0.45 + (i - 50) * 0.38 : i <= 68 ? b.runs + (i - 56) * 0.25 : i === 69 ? b.exit : b.exit + 0.25 + (i - 70) * 0.2;
  const nVis = (() => { let n = 0; for (let i = 0; i < CANDLES.length; i++) if (T >= TR(i)) n = i + 1; return n; })();
  const dead = rp(T, b.dead, 0.5) * (1 - rp(T, b.t3 - 0.3, 0.4)); const chartO = 1 - 0.72 * dead;
  const sweep = (T * 0.22) % 1;
  // stop line (trade 1): descends from the close to the stop while the number counts down; lands at b.stopLand
  const sp = rp(T, b.sub + 0.9, b.stopLand - b.sub - 0.9, EIO); const yS = lerp(Y_CLOSE, Y_STOP, sp);
  const zoom = rp(T, b.fixed + 1.4, 1.5);
  const xEnd1 = lerp(PX1 - 10, X(29), zoom); const hit1 = T >= b.t1 + 1.1; const hit2 = T >= b.t2 + 1.1;
  const bandPts = (() => { const pts: string[] = []; for (let i = 50; i <= 69; i++) { if (T < TR(i)) break; const y = BAND(i); pts.push(`${pts.length ? "L" : "M"}${X(i - 0.5).toFixed(1)},${y.toFixed(1)} L${X(i + 0.5).toFixed(1)},${y.toFixed(1)}`); } return pts.join(" "); })();
  const lastX = X(nVis - 1);
  return <Svg>
    <Shell x={720} y={420} t={T} r={110} rings={5} o={0.06} col={POS} />
    <Drift t={T} n={10} seed={44} y0={130} y1={860} o={0.2} />
    {/* chart pane */}
    <g opacity={chartO}>
      <rect x={PX0 - 20} y={120} width={PX1 - PX0 + 40} height={560} rx={16} fill="rgba(4,9,13,0.45)" stroke={W(0.22)} strokeWidth={1.6} />
      {[200, 300, 400, 500, 600].map((y) => <line key={y} x1={PX0 - 20} x2={PX1 + 20} y1={y} y2={y} stroke={W(0.07)} strokeWidth={1.2} strokeDasharray="3 9" />)}
      <rect x={lerp(PX0, PX1, sweep) - 40} y={124} width={80} height={552} fill="#fff" opacity={0.035} />
      {/* candles */}
      {CANDLES.map((k, i) => { const e = rp(T, TR(i), i === 24 || i === 38 || i === 49 || i === 69 ? 0.5 : 0.28, EZ); if (e <= 0) return null; const x = X(i); const hero = i === 24 || i === 38 || i === 49; const post = i > 69;
        const wob = Math.sin(T * 1.7 + i) * 1.2; const col = hero ? POS : W(post ? 0.25 : 0.5);
        const top = Math.min(k.o, k.c), bot = Math.max(k.o, k.c); const ym = (top + bot) / 2;
        return <g key={i} opacity={Math.min(1, e * 2.5)} transform={`translate(0,${wob})`}>
          <line x1={x} x2={x} y1={lerp(ym, k.h, e)} y2={lerp(ym, k.l, e)} stroke={col} strokeWidth={hero ? 3 : 1.8} />
          <rect x={x - bw / 2} y={top} width={bw} height={Math.max(3, (bot - top) * e)} fill={hero ? POS : "rgba(255,255,255,0.05)"} fillOpacity={hero ? 0.35 : 1} stroke={col} strokeWidth={hero ? 3 : 1.6} />
        </g>; })}
      {/* last-candle price tick (idle) */}
      {nVis > 0 && nVis < 70 && <circle cx={lastX + bw} cy={CANDLES[nVis - 1].c + 2 * Math.sin(T * 5)} r={5 + Math.sin(T * 6)} fill={C.peach} opacity={0.85} />}
      {/* 20-candle bracket + high line */}
      {T >= b.high && (() => { const e = rp(T, b.high, 0.9, EIO); const xa = X(3.5), xb = X(23.5); const yb = Math.max(...CANDLES.slice(4, 24).map((k) => k.l)) + 40;
        return <g>
          <path d={`M${xa},${yb - 14} V${yb} H${lerp(xa, xb, e)} V${yb - 14}`} fill="none" stroke={TEAL} strokeWidth={3.4} strokeLinejoin="round" />
          <text x={(xa + xb) / 2} y={yb + 44} textAnchor="middle" fill={TEAL} fontFamily={display} fontSize={36} opacity={rp(T, b.high + 1.5, 0.4)}>20 candles</text>
          <g opacity={1 - 0.75 * rp(T, b.t1, 0.6)}>{dr(`M${xa},${HIGH20} H${lerp(xa, X(24) + 40 + (PX1 - X(24) - 40) * rp(T, b.brk, 0.6), rp(T, b.high + 0.6, 0.9, EIO))}`, 1, POS, 3.4, { strokeDasharray: "3 0" })}</g>
          <circle cx={lerp(xa, X(15), 1)} cy={HIGH20} r={7 + 3 * Math.sin(T * 5)} fill={POS} opacity={rp(T, b.high + 0.7, 0.3)} />
          <text x={xa} y={HIGH20 - 20} fill={POS} fontFamily={display} fontSize={34} opacity={rp(T, b.high + 0.9, 0.4)}>20-candle high</text>
        </g>; })()}
      {ping(T, b.high + 0.7, X(15), HIGH20, 90, POS, 2)}
      {/* breakout: burst + mark + label */}
      {burst(T, b.brk, X(24), Y_CLOSE, POS)}
      {T >= b.brk && <g opacity={rp(T, b.brk + 0.3, 0.3) * (1 - rp(T, b.fixed + 1.2, 0.5))}><path d={`M${X(24)},${CANDLES[24].l + 14} l-14,24 h28Z`} fill={POS} opacity={0.9} transform={`translate(0,${6 * Math.sin(T * 4)})`} /><Pill x={X(24) - 110} y={Y_CLOSE + 4} s="breakout" size={32} o={1} /></g>}
      {T >= b.close && <g opacity={rp(T, b.close, 0.4)} transform={`translate(0,${-6 * (1 - rp(T, b.close, 0.4))})`}>
        <line x1={X(24)} x2={X(24)} y1={Y_CLOSE - 12} y2={246} stroke="#fff" strokeWidth={2} strokeDasharray="3 5" />
        <Plate x={X(24)} y={238} s="92,062.7" size={46} /></g>}
      {ping(T, b.close, X(24), Y_CLOSE, 70, "#fff", 2)}
      {/* ×2 ATR bracket */}
      {T >= b.x2 && T < b.sub + 1.0 && (() => { const e1 = rp(T, b.x2 + 0.3, 0.4), e2 = rp(T, b.x2 + 0.8, 0.4), x = X(24) + 40; const op = 1 - rp(T, b.sub + 0.3, 0.6);
        return <g opacity={op}><line x1={x} x2={x} y1={Y_CLOSE} y2={Y_CLOSE + STOPD / 2 * e1} stroke={LILAC} strokeWidth={5} strokeLinecap="round" />
          <line x1={x} x2={x} y1={Y_CLOSE + STOPD / 2} y2={Y_CLOSE + STOPD / 2 + STOPD / 2 * e2} stroke={LILAC} strokeWidth={5} strokeLinecap="round" strokeDasharray="1 0" />
          {[0, STOPD / 2, STOPD].map((d, i) => <line key={i} x1={x - 12} x2={x + 12} y1={Y_CLOSE + d} y2={Y_CLOSE + d} stroke={LILAC} strokeWidth={3} opacity={i === 2 ? e2 : i === 1 ? e1 : 1} />)}
          <Plate x={x + 30} y={Y_CLOSE + STOPD / 2 + 14} s="1,294.4" size={44} col={LILAC} o={e2} a="start" /></g>; })()}
      {/* stop line trade 1 */}
      {T >= b.sub + 0.9 && <g>
        <path d={`M${X(24)},${yS} H${xEnd1}`} fill="none" stroke={NEG} strokeWidth={3.6} strokeDasharray="14 9" strokeDashoffset={-T * 18} />
        {T < b.fixed + 1.4 && <Plate x={PX1 - 6} y={yS - 18} s="90,768.3" size={44} col={C.peach} o={rp(T, b.stopLand - 0.2, 0.4)} a="end" />}
        {burst(T, b.stopLand, X(24) + 140, Y_STOP, NEG)}
      </g>}
      {/* lock on the stop (set before entry) */}
      {T >= b.fixed && T < b.fixed + 2.4 && <g transform={`translate(${PX1 - 80},${Y_STOP + 52}) scale(${pop(T, b.fixed, 0.4)})`} opacity={rp(T, b.fixed, 0.3)}>
        <rect x={-22} y={-12} width={44} height={36} rx={8} fill="rgba(4,9,13,0.85)" stroke={C.peach} strokeWidth={3} /><path d="M-12,-12 V-24 A12,12 0 0 1 12,-24 V-12" fill="none" stroke={C.peach} strokeWidth={3.4} /><circle cy={6} r={4} fill={C.peach} /></g>}
      {/* trade 1 stopped */}
      {hit1 && <g>{[0].map(() => <g key="x" transform={`translate(${X(29)},${Y_STOP}) scale(${pop(T, b.t1 + 1.1, 0.3)})`}><circle r={26} fill="rgba(4,9,13,0.85)" stroke={NEG} strokeWidth={3.4} /><path d="M-11,-11 L11,11 M11,-11 L-11,11" stroke={NEG} strokeWidth={5} strokeLinecap="round" /></g>)}{ping(T, b.t1 + 1.1, X(29), Y_STOP, 100, NEG, 2)}</g>}
      {/* trade 2 */}
      {T >= b.t2 && <g>{burst(T, b.t2, X(38), CANDLES[38].c, POS)}
        <path d={`M${X(38)},${CANDLES[38].l + 14} l-12,20 h24Z`} fill={POS} opacity={0.85 * rp(T, b.t2 + 0.2, 0.3)} />
        <path d={`M${X(38)},${Y_STOP2} H${Math.min(X(42) + 6, lerp(X(38), X(42) + 6, rp(T, b.t2 + 0.2, 0.9)))}`} stroke={NEG} strokeWidth={3.4} strokeDasharray="12 8" fill="none" />
        {hit2 && <g transform={`translate(${X(42)},${Y_STOP2}) scale(${pop(T, b.t2 + 1.1, 0.3)})`}><circle r={24} fill="rgba(4,9,13,0.85)" stroke={NEG} strokeWidth={3.4} /><path d="M-10,-10 L10,10 M10,-10 L-10,10" stroke={NEG} strokeWidth={5} strokeLinecap="round" /></g>}
        {hit2 && ping(T, b.t2 + 1.1, X(42), Y_STOP2, 90, NEG, 2)}</g>}
      {/* trade 3 */}
      {T >= b.t3 && <g>{burst(T, b.t3 + 0.02, X(49), CANDLES[49].c, POS)}
        <path d={`M${X(49)},${CANDLES[49].l + 14} l-12,20 h24Z`} fill={POS} opacity={0.85 * rp(T, b.t3 + 0.2, 0.3)} />
        <path d={`M${X(49)},${Y_STOP3} H${Math.max(X(49), Math.min(X(Math.min(nVis, 70) - 1) + 8, PX1 - 10))}`} stroke={NEG} strokeWidth={3.4} strokeDasharray="12 8" strokeDashoffset={-T * 16} fill="none" />
        <g transform={`translate(${X(54)},${Y_STOP3 + 40}) scale(${pop(T, b.holds, 0.4)})`} opacity={rp(T, b.holds - 0.1, 0.3) * (1 - rp(T, b.runs + 0.6, 0.5))}>
          <path d="M0,-26 L22,-16 V6 C22,18 10,26 0,32 C-10,26 -22,18 -22,6 V-16Z" fill="rgba(4,9,13,0.85)" stroke={POS} strokeWidth={3} /><path d="M-9,2 L-2,10 L11,-8" fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" /></g>
        {ping(T, b.holds, X(54), Y_STOP3 + 40, 80, POS, 2)}</g>}
      {/* the stepped 20-candle low band + exit */}
      {bandPts && <g><path d={bandPts} fill="none" stroke={NEG} strokeWidth={9} strokeOpacity={0.14} /><path d={bandPts} fill="none" stroke={NEG} strokeWidth={3.6} strokeLinejoin="round" /></g>}
      {T >= b.runs + 1.2 && <g opacity={rp(T, b.runs + 1.2, 0.4) * (1 - rp(T, b.exit + 2.5, 0.6))}><Pill x={X(52)} y={BAND(52) + 70} s="20-candle low" size={32} /></g>}
      {T >= b.exit && <g>{burst(T, b.exit, X(69), BAND(69), C.peach)}
        <g transform={`translate(${X(69)},${BAND(69)}) scale(${pop(T, b.exit, 0.3)})`}><circle r={22} fill={GOLD} opacity={0.9} /><circle r={36 + 3 * Math.sin(T * 6)} fill="none" stroke={GOLD} strokeWidth={2.6} /></g>
        <Pill x={X(69) - 90} y={BAND(69) + 90} s="exit" size={40} o={rp(T, b.exit, 0.3)} /></g>}
    </g>
    {/* ATR sub-pane */}
    {T >= b.atr && (() => { const e = rp(T, b.atr, 0.6); const n = Math.max(1, nVis); const pts: string[] = [];
      for (let i = 0; i < n; i++) { const y = 800 - 34 * (0.55 + 0.4 * Math.sin(i * 0.33 + 0.5) + 0.1 * Math.sin(i * 1.3)); pts.push(`${i ? "L" : "M"}${X(i).toFixed(1)},${y.toFixed(1)}`); }
      const ly = 800 - 34 * (0.55 + 0.4 * Math.sin((n - 1) * 0.33 + 0.5) + 0.1 * Math.sin((n - 1) * 1.3));
      return <g opacity={e * chartO}>
        <rect x={PX0 - 20} y={706} width={PX1 - PX0 + 40} height={170} rx={14} fill="rgba(4,9,13,0.45)" stroke={W(0.22)} strokeWidth={1.6} />
        <path d={pts.join(" ")} fill="none" stroke={LILAC} strokeWidth={9} strokeOpacity={0.15} /><path d={pts.join(" ")} fill="none" stroke={LILAC} strokeWidth={3.4} strokeLinejoin="round" />
        <circle cx={lastX} cy={ly} r={7} fill={LILAC} />
        <text x={PX0} y={746} fill={LILAC} fontFamily={display} fontSize={36}>ATR 20</text>
        {ping(T, b.atr + 0.1, PX0 + 70, 740, 80, LILAC, 2)}
        {T >= b.n && <path d={`M${PX1 + 20},790 C${PX1 + 60},700 1340,560 1370,500`} fill="none" stroke={LILAC} strokeWidth={2.4} strokeDasharray="4 8" strokeDashoffset={-T * 20} opacity={rp(T, b.n, 0.4) * (1 - rp(T, b.x2 + 0.6, 0.4))} />}
      </g>; })()}
    <Pill x={720} y={82} s="1-hour chart" size={34} o={rp(T, b.off, 0.4)} />
    <TagPill x={1090} y={82} t={T} kind="schematic" e={rp(T, b.off + 0.2, 0.4)} size={28} />
    <Panel T={T} b={b} />
  </Svg>;
};

// ── right panel: legend → ATR counter → ×2 → subtraction card → lock → trade log → net
const Panel: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const cx = 1600; const f = (a: number, d = 0.4) => rp(T, a, d);
  const legendO = f(b.high) * (1 - f(b.sub - 0.2));
  const calcO = f(b.n - 0.1) * (1 - f(b.sub - 0.1, 0.35));
  const atrv = count(T, b.n, 0.6, 647.2), dbl = count(T, b.x2 + 0.5, b.x2end - b.x2 - 0.5, 1294.4, 647.2);
  const sub = f(b.sub - 0.05); const cardO = sub * (1 - f(b.t1 - 0.4, 0.4));
  const stopV = count(T, b.sub + 0.9, b.stopLand - b.sub - 0.9, 90768.3, 92062.7);
  const tl = f(b.t1 - 0.2);
  const row = (k: number, y: number, label: string, at: number, chip: string, val: string, vcol: string, vAt: number, o = 1) => <g key={k} opacity={o * f(at, 0.3)}>
    <text x={1395} y={y} fill="#fff" fontFamily={display} fontSize={46} fontWeight={300}>{label}</text>
    <text x={1395} y={y + 48} fill={vcol === POS ? POS : C.peach} fontFamily={display} fontSize={32}>{chip}</text>
    <g opacity={f(vAt, 0.3)} transform={pp(1830, y + 24, pop(T, vAt, 0.4))}><text x={1830} y={y + 24} textAnchor="end" fill={vcol} fontFamily={display} fontSize={104} fontWeight={300} style={{ fontVariantNumeric: "tabular-nums" }}>{val}</text></g>
  </g>;
  const net = T < b.sum ? -count(T, b.dead, 0.35, 2) : lerp(-2, 4, rp(T, b.sum, 0.45, EIO));
  const netS = (v: number) => (v < -0.01 ? "−" + Math.abs(Math.round(v)) : v > 0.01 ? "+" + Math.round(v) : "0") + "%";
  const six = Math.round(count(T, b.six, 0.28, 6));
  return <g>
    <rect x={1350} y={150} width={500} height={700} rx={22} fill="rgba(4,9,13,0.5)" stroke={W(0.2)} strokeWidth={1.6} />
    {/* legend */}
    <g opacity={legendO}>
      {[["20-candle high", POS, b.high], ["breakout close", "#fff", b.brk], ["ATR 20", LILAC, b.atr]].map(([s, col, at], i) => <g key={s as string} opacity={f(at as number, 0.4)} transform={`translate(0,${i * 62})`}>
        <rect x={1380} y={198} width={34} height={6} rx={3} fill={col as string} /><text x={1432} y={212} fill="#fff" fontFamily={display} fontSize={36}>{s as string}</text></g>)}
    </g>
    {/* ATR counter, ×2 */}
    <g opacity={calcO}>
      <g transform={pp(cx, 470, pop(T, b.n, 0.5))}>
        <Lb x={cx} y={385} s="ATR" size={40} c={LILAC} />
        <g opacity={lerp(1, 0.6, f(b.x2, 0.4))}><Big x={cx} y={500} s={atrv.toFixed(1)} size={128} c="#fff" /></g>
      </g>
      {ping(T, b.n + 0.55, cx, 460, 200, LILAC, 2)}
      <g opacity={f(b.x2, 0.35)} transform={pp(cx, 570, pop(T, b.x2, 0.4))}><Big x={cx} y={590} s="× 2" size={72} c={GOLD} /></g>
      <g opacity={f(b.x2 + 0.5, 0.4)}><Big x={cx} y={730} s={fmtDec(dbl)} size={116} c={LILAC} /></g>
      {ping(T, b.x2 + 1.3, cx, 690, 220, LILAC, 2)}
    </g>
    {/* subtraction card */}
    <g opacity={cardO}>
      <text x={cx} y={250} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={76} fontWeight={300} style={{ fontVariantNumeric: "tabular-nums" }} opacity={f(b.sub)}>92,062.7</text>
      <g opacity={f(b.sub + 0.35)}><text x={1395} y={350} fill={LILAC} fontFamily={display} fontSize={76} fontWeight={300}>−</text><text x={1830} y={350} textAnchor="end" fill={LILAC} fontFamily={display} fontSize={76} fontWeight={300} style={{ fontVariantNumeric: "tabular-nums" }}>1,294.4</text></g>
      <line x1={1390} x2={1830} y1={385} y2={385} stroke={W(0.6)} strokeWidth={3} strokeDasharray={`${440 * f(b.sub + 0.6, 0.4)} 440`} />
      <g opacity={f(b.sub + 0.7)} transform={pp(cx, 480, pop(T, b.sub + 0.7, 0.5))}><text x={cx} y={500} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={100} fontWeight={300} style={{ fontVariantNumeric: "tabular-nums" }}>{fmtDec(stopV)}</text></g>
      <Lb x={cx} y={560} s="the stop" size={42} c={C.peach} o={f(b.stopLand - 0.2)} />
      {ping(T, b.stopLand, cx, 480, 230, NEG, 2)}
      {/* lock + pill */}
      <g opacity={f(b.fixed, 0.4)} transform={`translate(1470,680) scale(${pop(T, b.fixed, 0.4)})`}>
        <rect x={-34} y={-18} width={68} height={54} rx={12} fill="rgba(4,9,13,0.8)" stroke={C.peach} strokeWidth={3.4} /><path d="M-18,-18 V-38 A18,18 0 0 1 18,-38 V-18" fill="none" stroke={C.peach} strokeWidth={4.4} /><circle cy={10} r={6} fill={C.peach} /></g>
      {ping(T, b.fixed, 1470, 680, 110, C.peach, 2)}
      <Pill x={1650} y={770} s="set before entry" size={36} o={f(b.fixed + 0.5, 0.4)} />
    </g>
    {/* trade log */}
    <g opacity={tl}>
      {row(1, 250, "Trade 1", b.t1, "stopped out", "−1%", NEG, b.l1, 1)}
      {row(2, 400, "Trade 2", b.t2, "stopped out", "−1%", NEG, b.l2, 1)}
      <g opacity={f(b.t3 - 0.1, 0.3)}>{row(3, 550, "Trade 3", b.t3, "stop holds", `+${six}%`, POS, b.six, 1)}</g>
      {T < b.t3 - 0.1 && <rect x={1380} y={500} width={440} height={110} rx={16} fill="none" stroke={W(0.3)} strokeWidth={2} strokeDasharray="8 8" opacity={f(b.l, 0.4)} />}
      <line x1={1390} x2={1830} y1={650} y2={650} stroke={W(0.5)} strokeWidth={2.4} opacity={f(b.l2 + 0.4, 0.3)} />
      <g opacity={f(b.dead - 0.1, 0.35)}><text x={1395} y={756} fill="#fff" fontFamily={display} fontSize={46} fontWeight={300}>net</text>
        <g transform={pp(1830, 730, pop(T, b.dead, 0.4))}><text x={1830} y={756} textAnchor="end" fill={net < -0.01 ? NEG : POS} fontFamily={display} fontSize={110} fontWeight={300} style={{ fontVariantNumeric: "tabular-nums" }}>{netS(net)}</text></g></g>
      {ping(T, b.dead, 1700, 730, 140, NEG, 2)}{ping(T, b.six + 0.2, 1700, 580, 130, POS, 2)}{ping(T, b.sum, 1700, 730, 160, POS, 2)}
    </g>
    {T >= b.dead && T < b.t3 && <g transform={`translate(1600,830) scale(${pop(T, b.dead + 0.5, 0.4)})`} opacity={f(b.dead + 0.5)}><Pill x={0} y={0} s="the hero looks dead" size={30} bg={C.peach} /></g>}
  </g>;
};
const pp = (x: number, y: number, s: number) => `translate(${x},${y}) scale(${s}) translate(${-x},${-y})`;
const fmtDec = (v: number) => { const r = Math.round(v * 10) / 10; const [i, d] = r.toFixed(1).split("."); return fmtInt(Number(i)) + "." + d; };

// ── anec · three trades = an anecdote. b: trades, anec, evid (spec-relative)
export const Anec: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cols = [NEG, NEG, POS];
  return <Svg>
    <Shell x={760} y={470} t={t} r={110} rings={4} o={0.1} col={GOLD} />
    <Drift t={t} n={14} seed={13} />
    {cols.map((c, i) => { const e = rp(t, i * 0.14, 0.45, EZ); return <g key={i} transform={`translate(${460 + i * 300},470) scale(${0.5 + 0.5 * e})`} opacity={e}>
      <circle r={96} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={3.4} /><circle r={26 + 3 * Math.sin(t * 4 + i)} fill={c} /><text y={-122} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={44}>{i + 1}</text>
      {ping(t, i * 0.14, 0, 0, 120, c, 1)}</g>; })}
    <g transform={`translate(760,740) scale(${pop(t, 0.1, 0.4)})`}><Big x={0} y={0} s="3 trades" size={92} /></g>
    <g opacity={rp(t, b.anec - 0.1, 0.35)} transform={`translate(760,850) scale(${pop(t, b.anec, 0.4)})`}><Pill x={0} y={0} s="an anecdote" size={46} bg={GOLD} /></g>
    <g opacity={rp(t, b.evid - 0.1, 0.35)} transform={`translate(1230,850) scale(${pop(t, b.evid, 0.4)})`}><Pill x={0} y={0} s="not evidence" size={46} bg={C.peach} /></g>
    {ping(t, b.anec, 760, 740, 260, GOLD, 2)}
    {/* the net from the chart, carried over (same place as the panel) */}
    <g opacity={0.95}><text x={1395} y={756} fill="#fff" fontFamily={display} fontSize={46} fontWeight={300}>net</text><text x={1830} y={756} textAnchor="end" fill={POS} fontFamily={display} fontSize={110} fontWeight={300}>+4%</text></g>
  </Svg>;
};

// ── need · three dot clusters 1,000 / 10,000 / 1,000,000 (as said). b: hundreds, src, k1, k2, k3 (landing times = word starts)
export const Need: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cl = [{ x: 480, r: 100, n: 36, at: b.k1, v: 1_000, lab: "1,000" }, { x: 940, r: 150, n: 100, at: b.k2, v: 10_000, lab: "10,000" }, { x: 1450, r: 215, n: 260, at: b.k3, v: 1_000_000, lab: "1,000,000" }];
  return <Svg>
    <Shell x={960} y={470} t={t} r={90} rings={5} o={0.07} col={GOLD} />
    {cl.map((c, k) => { const R = rng(30 + k); const e = rp(t, k === 0 ? b.hundreds : c.at - 0.9, 0.9, EZ); const lv = count(t, c.at - 0.4, 0.4, c.v);
      return <g key={k}>
        <circle cx={c.x} cy={460} r={c.r + 20} fill="none" stroke={W(0.2)} strokeWidth={1.6} strokeDasharray="3 9" opacity={e} />
        {Array.from({ length: c.n }, (_, i) => { const a = R() * 6.283, rr = Math.sqrt(R()) * c.r * e; const ap = rp(t, (k === 0 ? b.hundreds : c.at - 0.9) + (i / c.n) * 0.6, 0.3);
          return <circle key={i} cx={c.x + Math.cos(a + t * 0.2 * (k + 1)) * rr} cy={460 + Math.sin(a + t * 0.2 * (k + 1)) * rr} r={k === 2 ? 4.5 : k === 1 ? 6 : 8} fill={GOLD} opacity={0.85 * ap} />; })}
        {k === 0 && t < c.at - 0.95 && <Big x={c.x} y={770} s="hundreds" size={72} c="#fff" o={rp(t, b.hundreds, 0.4)} />}
        <g transform={`translate(${c.x},770) scale(${pop(t, c.at - 0.4, 0.4)})`} opacity={rp(t, c.at - 0.9, 0.4)}><Big x={0} y={0} s={fmtInt(lv)} size={k === 2 ? 76 : 88} c="#fff" /></g>
        <Lb x={c.x} y={830} s="trades" size={40} c={W(0.8)} o={k === 0 ? rp(t, b.hundreds, 0.4) : rp(t, c.at - 0.4, 0.4)} />
        {ping(t, c.at - 0.4, c.x, 460, c.r + 40, GOLD, 2)}
      </g>; })}
    <Pill x={960} y={150} s="you'd want hundreds" size={44} o={rp(t, b.hundreds - 0.1, 0.4)} />
    <TagPill x={1500} y={150} t={t} kind="source" e={rp(t, b.src - 0.1, 0.4)} size={32} />
  </Svg>;
};

// ── cycle · trend → rest → breakout → trend. b: trend, rest, brk, again, rides (spec-relative)
export const Cycle: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cx = 960, cy = 500, R = 250; const ang = [-90, 30, 150]; const names = ["trend", "rest", "breakout"]; const cols = [POS, GOLD, TEAL];
  const keys: [number, number][] = [[0, -210], [b.trend, -90], [b.rest, 30], [b.brk, 150], [b.again, 270]];
  const pos = (tt: number): number => { if (tt >= b.again) return 270 + (tt - b.again) * 85; for (let i = 0; i < keys.length - 1; i++) if (tt <= keys[i + 1][0]) { const [t0, a0] = keys[i], [t1, a1] = keys[i + 1]; return lerp(a0, a1, rp(tt, t0, Math.max(0.05, t1 - t0), EIO)); } return 270; };
  const a = (pos(t) * Math.PI) / 180; const P = (deg: number): [number, number] => [cx + R * Math.cos((deg * Math.PI) / 180), cy + R * Math.sin((deg * Math.PI) / 180)];
  const glyph = (k: number) => k === 0 ? <path d="M-34,24 L-8,0 L8,10 L34,-22" fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" /> : k === 1 ? <path d="M-34,0 L-14,-8 L6,6 L34,-2" fill="none" stroke={GOLD} strokeWidth={5} strokeLinecap="round" /> : <path d="M-34,16 H-6 V-18 H34" fill="none" stroke={TEAL} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />;
  const hit = (k: number) => k === 0 ? Math.max(rp(t, b.trend, 0.4) * (1 - rp(t, b.rest, 0.5)), rp(t, b.again, 0.4)) : k === 1 ? rp(t, b.rest, 0.4) * (1 - rp(t, b.brk, 0.5)) : rp(t, b.brk, 0.4) * (1 - rp(t, b.again, 0.5));
  return <Svg>
    <Shell x={cx} y={cy} t={t} r={90} rings={3} o={0.1} col={POS} />
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.3)} strokeWidth={2} strokeDasharray="4 9" />
    <TickRing x={cx} y={cy} r={R + 38} t={t} n={96} major={8} c={GOLD} o={0.5} spin={-10} e={rp(t, 0, 0.8)} />
    {[0, 1, 2].map((k) => { const [x, y] = P(ang[k]); const e = rp(t, 0.1 + k * 0.2, 0.4); const h = hit(k);
      return <g key={k} opacity={e}>
        <circle cx={x} cy={y} r={80 + 8 * h} fill="rgba(4,9,13,0.75)" stroke={cols[k]} strokeWidth={2.4 + 2 * h} />
        <g transform={`translate(${x},${y})`}>{glyph(k)}</g>
        <text x={x} y={k === 0 ? y - 110 : y + 136} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={54} fontWeight={300}>{names[k]}</text>
        {ping(t, [b.trend, b.rest, b.brk][k], x, y, 130, cols[k], 2)}
      </g>; })}
    {[0, 1, 2].map((k) => { const a0 = ang[k] + 24, a1 = ang[k] + 96; const p0 = P(a0), p1 = P(a1); return <path key={k} d={`M${p0[0]},${p0[1]} A${R},${R} 0 0 1 ${p1[0]},${p1[1]}`} fill="none" stroke={W(0.55)} strokeWidth={3} markerEnd="" />; })}
    <circle cx={cx + R * Math.cos(a)} cy={cy + R * Math.sin(a)} r={15} fill="#fff" /><circle cx={cx + R * Math.cos(a)} cy={cy + R * Math.sin(a)} r={28} fill="none" stroke="#fff" strokeOpacity={0.4} strokeWidth={2} />
    <text x={cx} y={cy + 20} textAnchor="middle" fill={W(0.85)} fontFamily={display} fontSize={60} fontWeight={300} opacity={rp(t, b.again, 0.5)}>again</text>
    <g opacity={rp(t, b.rides - 0.1, 0.4)} transform={`translate(${cx},${cy + 330}) scale(${pop(t, b.rides, 0.4)})`}><Pill x={0} y={0} s="the rule rides the loop" size={44} bg={POS} /></g>
  </Svg>;
};

// ── hook · "why one percent? why not ten?" b: one, why, ten
export const WhyOne: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const e1 = rp(t, b.one - 0.1, 0.4, EZ), e10 = rp(t, b.ten - 0.35, 0.5, EZ);
  return <>
    <Svg>
      <Shell x={960} y={470} t={t} r={100} rings={3} o={0.1} col={C.peach} />
      <line x1={300} x2={1620} y1={780} y2={780} stroke={W(0.5)} strokeWidth={2} />
      <rect x={470} y={780 - 30 * e1} width={120} height={30 * e1} rx={4} fill={POS} /><Big x={530} y={700 - 30 * e1 + 30} s="1%" size={110} c={POS} o={e1} />
      <rect x={1330} y={780 - 300 * e10} width={120} height={300 * e10} rx={4} fill={NEG} fillOpacity={0.85} /><Big x={1390} y={740 - 300 * e10} s="10%" size={110} c={C.peach} o={e10} />
      {ping(t, b.one, 530, 760, 120, POS, 2)}{ping(t, b.ten - 0.3, 1390, 760, 160, NEG, 2)}
    </Svg>
    <QMark t={t} at={b.why} size={300} x={960} y={400} />
  </>;
};
