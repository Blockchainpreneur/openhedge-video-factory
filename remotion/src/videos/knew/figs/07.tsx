// KNEW v1 · 07_almost — ROUND 4: the trade that almost worked. Course-slide glyph; rule chain (≥ 20 pts → oil · +1 min → hold 30 min);
// 59 NEUTRAL dashed slots (no per-trade values) + "+$8,875" ROLL; luck test = 300 neutral dots (no axis, no values), 1 % = 3 of them lit; pitch-deck joke;
// zoom → ONE slot blazes gold "Apr 17, 2026" "+$6,885"; Thermo 35 → 70 "US–Iran meeting"; oil "−$7" in 30 min;
// results TO SCALE on one zero line: +$8,875 · +$1,990 · −$2,780 · −$940 · −$11,335; "anecdote" stamp; "?" → WeekDial peeks in ("once a week").
import React from "react";
import { Svg, Lb, Big, Pill, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, LILAC, POS, NEG, C, display, Pulse, Link, Fly, Thermo, WeekDial, money } from "../motifs";
import { Ladder, QMark } from "../story";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { SRC } from "../data";
import { Pop, BACK, Hit, OilDrop } from "./05";

const A = SRC.almost;

// ── s4 · BIG REVEAL: ladder, round 4 lit (lilac rings + rays), the running score.
export const Round4: React.FC<{ t: number }> = ({ t }) => <Ladder t={t} step={4}>
  <Rings x={600} y={500} t={t} at={0.05} c={LILAC} R={480} n={3} />
  <Rays x={600} y={500} t={t} at={0.05} c={LILAC} n={22} r0={300} r1={200} />
  <Pop t={t} at={0.8} x={1420} y={850}><Pill x={1420} y={850} s="crowd 0 · 3 rounds" size={34} /></Pop>
</Ladder>;

// ── course · a trading-course slide (frame + play + progress + 5 outline stars), "how courses get made".  b = [exactly, courses]
export const Course07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bEx, bCo] = b; const X = 960, Y = 380, FW = 760, FH = 428; const e = rp(t, 0, 0.6, EIO);
  return <Svg>
    <rect x={X - FW / 2} y={Y - FH / 2} width={FW} height={FH} rx={18} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={2.4} pathLength={1} strokeDasharray={`${e} 1`} />
    <rect x={X - FW / 2 - 10} y={Y - FH / 2 - 10} width={FW + 20} height={FH + 20} rx={24} fill="none" stroke={LILAC} strokeOpacity={0.25 + 0.25 * rp(t, bEx - 0.1, 0.3)} strokeWidth={8} />
    <g opacity={rp(t, 0.3, 0.4)}>
      <circle cx={X} cy={Y - 10} r={70} fill="none" stroke="#fff" strokeWidth={2.4} />
      <path d={`M${X - 22},${Y - 46} L${X + 36},${Y - 10} L${X - 22},${Y + 26} Z`} fill="#fff" />
      <line x1={X - FW / 2 + 40} x2={X + FW / 2 - 40} y1={Y + FH / 2 - 40} y2={Y + FH / 2 - 40} stroke={W(0.3)} strokeWidth={6} strokeLinecap="round" />
      <line x1={X - FW / 2 + 40} x2={lerp(X - FW / 2 + 40, X + FW / 2 - 40, c01(t / 4.5))} y1={Y + FH / 2 - 40} y2={Y + FH / 2 - 40} stroke={LILAC} strokeWidth={6} strokeLinecap="round" />
      <Pill x={X - FW / 2 + 140} y={Y - FH / 2 + 50} s="trading course" size={32} bg={LILAC} />
    </g>
    {[0, 1, 2, 3, 4].map((k) => { const sx = X - 200 + k * 100, sy = Y + FH / 2 + 90; const f = rp(t, 0.8 + k * 0.25, 0.3);
      const P = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5; const r = i % 2 ? 14 : 34; return [sx + Math.cos(a) * r, sy + Math.sin(a) * r] as const; });
      return <path key={k} d={path(P) + " Z"} fill={GOLD} fillOpacity={0.5 * f} stroke={GOLD} strokeWidth={2} opacity={rp(t, 0.5 + k * 0.1, 0.3)} />; })}
    <Pop t={t} at={bCo - 0.3} x={X} y={800}><Pill x={X} y={800} s="how courses get made" size={44} /></Pop>
    {t >= bCo && <Pulse x={X} y={800} t={t} at={bCo} c="#fff" R={200} n={2} />}
  </Svg>;
};

// ── big/oil/hold · the rule chain: ≥ 20 pts (jump ruler) → oil · +1 min (clock) → hold 30 min (half-hour wedge).  b = [twenty, oil, one, hold, thirty]
const Clock: React.FC<{ x: number; y: number; r: number; t: number; frac: number; c?: string; o?: number }> = ({ x, y, r, t, frac, c = POS, o = 1 }) => <g opacity={o}>
  <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={2.2} />
  {Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * Math.PI * 2; const L = i % 5 ? 6 : 14; return <line key={i} x1={x + Math.cos(a) * (r - L)} y1={y + Math.sin(a) * (r - L)} x2={x + Math.cos(a) * r} y2={y + Math.sin(a) * r} stroke={W(i % 5 ? 0.35 : 0.7)} strokeWidth={1.3} />; })}
  {frac > 0.002 && <path d={`M${x},${y} L${x},${y - r + 18} A${r - 18},${r - 18} 0 ${frac > 0.5 ? 1 : 0} 1 ${x + Math.sin(frac * Math.PI * 2) * (r - 18)},${y - Math.cos(frac * Math.PI * 2) * (r - 18)} Z`} fill={c} fillOpacity={0.3} stroke={c} strokeWidth={2} />}
  <line x1={x} y1={y} x2={x + Math.sin(frac * Math.PI * 2) * (r - 24)} y2={y - Math.cos(frac * Math.PI * 2) * (r - 24)} stroke="#fff" strokeWidth={3} strokeLinecap="round" />
  <circle cx={x} cy={y} r={6} fill="#fff" />
  <circle cx={x} cy={y} r={r + 14 + 3 * Math.sin(t * 3)} fill="none" stroke={c} strokeOpacity={0.2} strokeWidth={6} />
</g>;
export const Rules07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [b20, bOil, bOne, bHold, b30] = b; const X1 = 400, X2 = 960, X3 = 1520, Y = 400; const RT = 560, RB = 240; // ruler: 0..100 pts
  const ar = rp(t, b20 - 0.1, 0.4, EIO); const ay0 = RT - 0.3 * (RT - RB), ay1 = ay0 - 0.2 * (RT - RB);
  return <Svg>
    {/* ≥ 20 pts */}
    <g opacity={rp(t, 0, 0.4)}>
      <line x1={X1 - 60} x2={X1 - 60} y1={RB} y2={RT} stroke={W(0.55)} strokeWidth={1.6} />
      {Array.from({ length: 11 }, (_, i) => <line key={i} x1={X1 - 60 - (i % 5 ? 8 : 16)} x2={X1 - 60} y1={RT - i * (RT - RB) / 10} y2={RT - i * (RT - RB) / 10} stroke={W(0.45)} strokeWidth={1.3} />)}
      <Lb x={X1 - 84} y={RB + 10} s="100" size={28} c={W(0.5)} a="end" /><Lb x={X1 - 84} y={RT + 10} s="0" size={28} c={W(0.5)} a="end" />
      <line x1={X1 - 60} x2={X1 + 40} y1={ay0} y2={ay0} stroke={W(0.35)} strokeWidth={1.2} strokeDasharray="3 6" />
    </g>
    {ar > 0 && <g><Glow d={`M${X1},${ay0} V${lerp(ay0, ay1, ar)}`} c={POS} sw={3} />
      <path d={`M${X1 - 14},${lerp(ay0, ay1, ar) + 18} L${X1},${lerp(ay0, ay1, ar)} L${X1 + 14},${lerp(ay0, ay1, ar) + 18}`} fill="none" stroke={POS} strokeWidth={3} /></g>}
    <Pop t={t} at={b20 - 0.1} x={X1} y={660}><Big x={X1} y={660} s="≥20 pts" size={72} c={POS} /></Pop>
    <Pop t={t} at={0.2} x={X1} y={720}><Lb x={X1} y={720} s="big jumps only" size={32} c={W(0.75)} /></Pop>
    {t >= b20 && <Hit x={X1} y={ay1} t={t} at={b20 + 0.2} c={POS} R={180} />}
    {[X2, X3].map((x, i) => <circle key={x} cx={x} cy={Y} r={130} fill="none" stroke={W(0.5)} strokeWidth={2} strokeDasharray="4 12" opacity={rp(t, 0.3 + i * 0.2, 0.4) * (1 - rp(t, i ? bHold - 0.2 : bOil - 0.2, 0.3))} transform={`rotate(${(i ? -1 : 1) * t * 18},${x},${Y})`} />)}
    <Link x1={X1 + 80} y1={Y + 120} x2={X3 - 140} y2={Y + 120} t={t} at={0.4} d={1.2} c={W(0.3)} o={1 - rp(t, bOil - 0.2, 0.3)} />
    {/* oil · +1 min */}
    <Link x1={X1 + 80} y1={Y} x2={X2 - 160} y2={Y} t={t} at={bOil - 0.2} d={0.4} c={GOLD} />
    <g opacity={rp(t, bOil - 0.2, 0.4)}>
      <Clock x={X2} y={Y} r={130} t={t} frac={rp(t, bOne, 0.4, EIO) / 60} c={GOLD} />
      <OilDrop x={X2} y={Y - 230} t={t} s={0.5} />
    </g>
    <Pop t={t} at={bOne - 0.1} x={X2} y={660}><Big x={X2} y={660} s="+1 min" size={72} c={GOLD} /></Pop>
    <Pop t={t} at={bOil} x={X2} y={720}><Lb x={X2} y={720} s="trade oil" size={32} c={GOLD} /></Pop>
    {t >= bOne && <Pulse x={X2} y={Y} t={t} at={bOne} c={GOLD} R={180} n={2} />}
    {/* hold 30 min */}
    <Link x1={X2 + 150} y1={Y} x2={X3 - 150} y2={Y} t={t} at={bHold - 0.2} d={0.4} c={POS} />
    <g opacity={rp(t, bHold - 0.2, 0.4)}><Clock x={X3} y={Y} r={130} t={t} frac={rp(t, b30 - 0.1, 0.8, EIO) * 0.5} c={POS} /></g>
    <Pop t={t} at={b30 - 0.1} x={X3} y={660}><Big x={X3} y={660} s="30 min" size={72} c={POS} /></Pop>
    <Pop t={t} at={bHold} x={X3} y={720}><Lb x={X3} y={720} s="hold" size={32} c={W(0.75)} /></Pop>
  </Svg>;
};

/** 59 neutral dashed slots (no per-trade values). `hi` = index drawn gold. */
const SLOT = 50, GAP = 12, COLS = 10;
const slotXY = (i: number, x0: number, y0: number) => [x0 + (i % COLS) * (SLOT + GAP), y0 + Math.floor(i / COLS) * (SLOT + GAP)] as const;
const Slots: React.FC<{ t: number; x0: number; y0: number; e?: number; hi?: number; hiE?: number; dim?: number }> = ({ t, x0, y0, e = 1, hi = -1, hiE = 0, dim = 1 }) => <g>
  {Array.from({ length: A.trades }, (_, i) => { const [x, y] = slotXY(i, x0, y0); const k = c01(e * A.trades * 1.2 - i); if (k <= 0) return null; const h = i === hi && hiE > 0;
    return <g key={i} opacity={h ? 1 : k * dim}>
      <rect x={x} y={y} width={SLOT} height={SLOT} rx={8} fill={h ? GOLD : "none"} fillOpacity={h ? 0.35 * hiE : 0} stroke={h ? GOLD : W(0.5 + 0.1 * Math.sin(t * 2 + i))} strokeWidth={h ? 3 : 1.6} strokeDasharray={h ? undefined : "5 5"} />
      {h && <rect x={x - 8} y={y - 8} width={SLOT + 16} height={SLOT + 16} rx={12} fill="none" stroke={GOLD} strokeOpacity={0.3 * hiE} strokeWidth={10} />}
    </g>; })}
</g>;
const HI = 37; // which slot lights: layout only (the trade order is not in the source)

// ── n59/k8875 · 59 neutral slots → ROLL "+$8,875" (1.4 s) "after costs".  b = [k8875, costs]
export const Trades07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bK, bCo] = b; const n = Math.round(count(t, 0, 0.8, A.trades)); const v = Math.round(count(t, bK, 1.4, A.pnl));
  return <Svg>
    <Slots t={t} x0={190} y0={200} e={rp(t, 0, 0.8)} dim={lerp(1, 0.55, rp(t, bK, 0.4))} />
    <Big x={490} y={700} s={`${n}`} size={130} />
    <Lb x={490} y={770} s="trades" size={36} c={W(0.8)} />
    <Link x1={820} y1={380} x2={1020} y2={420} t={t} at={bK - 0.3} d={0.4} c={POS} />
    <Pop t={t} at={bK - 0.1} x={1380} y={480}><Big x={1380} y={480} s={money(v, "+")} size={160} c={POS} /></Pop>
    {t >= bK + 1.4 && <><Hit x={1380} y={420} t={t} at={bK + 1.4} c={POS} R={420} /><Pulse x={1380} y={420} t={t} at={bK + 1.4} c={POS} R={420} n={2} /></>}
    <Pop t={t} at={bCo - 0.2} x={1380} y={600}><Pill x={1380} y={600} s="after costs" size={40} /></Pop>
    <g opacity={0.5 * rp(t, 0.3, 0.4)}><Pill x={1380} y={180} s="≥20 pts · +1 min · 30 min" size={30} /></g>
  </Svg>;
};

// ── luck/p1 · 300 random entry-time versions (neutral dots, shuffling) vs the real run; p1 PILL UP "only 1%" (= 3 of 300 lit).  b = [three, times, p1]
const LC = 25, LR = 12, LS = 26; const LX0 = 200, LY0 = 250;
const LIT = [LC - 1, LC - 2, 2 * LC - 1]; // 1 % of 300 = 3 (top-right corner of the layout)
export const Luck07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [b3, bTm, bP] = b; const n = Math.round(count(t, 0.2, bTm + 0.1, A.luckRuns)); const R = rng(17);
  const jit = Array.from({ length: A.luckRuns }, () => [R() - 0.5, R() - 0.5]);
  const shuf = t < bTm + 0.3 ? 1 : lerp(1, 0, rp(t, bTm + 0.3, 0.5)); const pop = rp(t, bP - 0.05, 0.25);
  return <Svg>
    {Array.from({ length: A.luckRuns }, (_, i) => { const show = i < n; if (!show) return null;
      const cx = LX0 + (i % LC) * LS + jit[i][0] * 14 * shuf * Math.sin(t * 3 + i), cy = LY0 + Math.floor(i / LC) * LS + jit[i][1] * 14 * shuf * Math.cos(t * 3 + i);
      const lit = LIT.includes(i) && pop > 0; return <circle key={i} cx={cx} cy={cy} r={lit ? 9 : 5.5} fill={lit ? POS : W(0.6)} opacity={lit ? 1 : lerp(1, 0.55, pop)} />; })}
    <Big x={LX0 + (LC - 1) * LS / 2} y={LY0 + LR * LS + 120} s={`${n}`} size={120} />
    <Lb x={LX0 + (LC - 1) * LS / 2} y={LY0 + LR * LS + 180} s="random entries" size={34} c={W(0.8)} />
    {/* the real run */}
    <TickRing x={1450} y={420} r={120} t={t} n={60} major={5} c={POS} o={0.6} />
    <circle cx={1450} cy={420} r={16} fill={POS} />
    <Lb x={1450} y={600} s="real run" size={34} c={W(0.8)} />
    <Big x={1450} y={690} s={money(A.pnl, "+")} size={64} c={POS} o={0.85} />
    <Link x1={LX0 + LC * LS} y1={LY0 + 60} x2={1320} y2={420} t={t} at={0.3} d={0.5} c={W(0.5)} />
    {pop > 0 && <g transform={`translate(1450,250) scale(${0.6 + 0.4 * pop + 0.15 * Math.sin(pop * Math.PI)}) translate(-1450,-250)`}><Pill x={1450} y={250} s={`only ${A.luckPct}%`} size={52} /></g>}
    {t >= bP && <Hit x={1450} y={250} t={t} at={bP} c="#fff" R={260} />}
    {LIT.map((i, k) => <Link key={i} x1={LX0 + (i % LC) * LS + 10} y1={LY0 + Math.floor(i / LC) * LS} x2={1330} y2={260} t={t} at={bP + 0.2 + k * 0.1} d={0.4} c={POS} />)}
  </Svg>;
};

// ── joke · the pitch deck: a slide with the two numbers, a coral laser dot wandering, page thumbnails.  b = [slides]
export const Deck07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bS] = b; const X = 960, Y = 400, FW = 860, FH = 480; const e = rp(t, 0, 0.5, EIO);
  const lx = X + 260 * Math.sin(t * 1.7), ly = Y + 120 * Math.sin(t * 2.3 + 1);
  return <Svg>
    <rect x={X - FW / 2} y={Y - FH / 2} width={FW} height={FH} rx={14} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={2.4} pathLength={1} strokeDasharray={`${e} 1`} />
    <line x1={X - FW / 2 + 40} x2={X - FW / 2 + 320} y1={Y - FH / 2 + 56} y2={Y - FH / 2 + 56} stroke={W(0.4)} strokeWidth={8} strokeLinecap="round" opacity={e} />
    <Pop t={t} at={0.2} x={X} y={Y + 30}><Big x={X} y={Y + 30} s={money(A.pnl, "+")} size={140} c={POS} /></Pop>
    <Pop t={t} at={0.5} x={X} y={Y + 140}><Pill x={X} y={Y + 140} s={`only ${A.luckPct}%`} size={44} /></Pop>
    <circle cx={lx} cy={ly} r={9} fill={NEG} /><circle cx={lx} cy={ly} r={22} fill="none" stroke={NEG} strokeOpacity={0.4} strokeWidth={2} />
    {[0, 1, 2, 3].map((k) => <rect key={k} x={X - 330 + k * 175} y={Y + FH / 2 + 50} width={130} height={74} rx={8} fill="none" stroke={W(0.4)} strokeWidth={1.4} strokeDasharray="4 5" opacity={rp(t, 0.3 + k * 0.12, 0.3)} />)}
    <Pop t={t} at={0.1} x={X - FW / 2 + 120} y={Y - FH / 2 - 30}><Pill x={X - FW / 2 + 120} y={Y - FH / 2 - 30} s="pitch deck" size={34} bg={LILAC} /></Pop>
    {t >= bS && <Pulse x={X} y={Y} t={t} at={bS} c={LILAC} R={420} n={2} />}
  </Svg>;
};

// ── look/apr/k6885/meet/fell · WHOOSH zoom into the slots → ONE slot blazes gold "Apr 17, 2026" → CASH "+$6,885" flies out;
// Thermo 35 → 70 "US–Iran meeting"; DROP oil "−$7" "in 30 min".  b = [apr, april, k6885, meet, thirtyfive, seventy, fell, half]
export const Look07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bA, bAp, bK, bM, b35, b70, bF, bH] = b; const z = lerp(0.62, 1.08, rp(t, 0, 0.7, EIO)); const GX = 420, GY = 420;
  const x0 = 190, y0 = 200; const [sx, sy] = slotXY(HI, x0, y0); const cxs = sx + SLOT / 2, cys = sy + SLOT / 2;
  const SX = GX + (cxs - 490) * z, SY = GY + (cys - 380) * z; // the gold slot after the zoom
  const hiE = rp(t, bA - 0.1, 0.4); const VX = 930, VY = 290;
  const lens = rp(t, 0.2, bA - 0.2, EIO); const LXs = lerp(GX - 220, SX, lens) + 40 * Math.sin(t * 2.2) * (1 - lens), LYs = lerp(GY - 120, SY, lens) + 30 * Math.cos(t * 1.9) * (1 - lens);
  return <Svg>
    <g opacity={1 - rp(t, bK - 0.5, 0.4)}><Big x={1440} y={330} s={money(A.pnl, "+")} size={96} c={POS} o={0.45} /><Lb x={1440} y={390} s="all 59 trades" size={32} c={W(0.6)} /></g>
    <g opacity={rp(t, 0, 0.3) * (1 - rp(t, bA + 0.6, 0.5))}><circle cx={LXs} cy={LYs} r={70} fill="none" stroke="#fff" strokeWidth={2.4} /><circle cx={LXs} cy={LYs} r={80} fill="none" stroke="#fff" strokeOpacity={0.2} strokeWidth={8} />
      <line x1={LXs + 50} y1={LYs + 50} x2={LXs + 110} y2={LYs + 110} stroke="#fff" strokeWidth={6} strokeLinecap="round" /></g>
    <g transform={`translate(${GX},${GY}) scale(${z}) translate(-490,-380)`}><Slots t={t} x0={x0} y0={y0} hi={HI} hiE={hiE} dim={lerp(1, 0.45, hiE)} /></g>
    {t >= bA && <Pulse x={SX} y={SY} t={t} at={bA} c={GOLD} R={160} n={2} />}
    <Pop t={t} at={bAp - 0.2} x={GX} y={GY + 270}><Pill x={GX} y={GY + 270} s={A.apr17.date.replace("April", "Apr")} size={40} bg={GOLD} /></Pop>
    <Fly s={money(A.apr17.pnl, "+")} x1={SX} y1={SY} x2={VX} y2={VY} t={t} at={bK - 0.35} d={0.35} s1={30} s2={120} c={GOLD} />
    {t >= bK && <Big x={VX} y={VY} s={money(A.apr17.pnl, "+")} size={120} c={GOLD} />}
    {t >= bK && <Hit x={VX} y={VY - 40} t={t} at={bK} c={GOLD} R={360} />}
    <Pop t={t} at={bK + 0.2} x={VX} y={VY + 60}><Lb x={VX} y={VY + 60} s="one trade" size={34} c={W(0.8)} /></Pop>
    {t >= bK && <Link x1={SX + 30} y1={SY - 10} x2={VX - 200} y2={VY + 30} t={t} at={bK} d={0.4} c={GOLD} bend={0.1} />}
    {/* the morning: odds of a US–Iran meeting */}
    <Thermo t={t} x={1300} y={800} h={460} v={A.apr17.to} from={A.apr17.from} at={b35 + 0.1} d={b70 + 0.3 - (b35 + 0.1)} big={96} e={rp(t, bM, 0.5)} label="US–Iran meeting" />
    {t >= b70 + 0.3 && <Pulse x={1300} y={800 - 4.6 * A.apr17.to} t={t} at={b70 + 0.3} c={POS} R={140} n={2} />}
    {/* oil fell $7 in half an hour */}
    <Link x1={1440} y1={420} x2={1620} y2={400} t={t} at={bF - 0.2} d={0.4} c={GOLD} />
    <OilDrop x={1700} y={380} t={t} s={0.8} o={rp(t, bF - 0.2, 0.3)} />
    {t >= bF && <g><Glow d={`M1700,470 V${lerp(470, 590, rp(t, bF, 0.35, EIO))}`} c={GOLD} sw={3} />
      <path d={`M1684,${lerp(470, 590, rp(t, bF, 0.35, EIO)) - 18} L1700,${lerp(470, 590, rp(t, bF, 0.35, EIO))} L1716,${lerp(470, 590, rp(t, bF, 0.35, EIO)) - 18}`} fill="none" stroke={GOLD} strokeWidth={3} /></g>}
    {t >= bF && <Hit x={1700} y={600} t={t} at={bF + 0.1} c={GOLD} R={200} />}
    <Pop t={t} at={bF + 0.4} x={1700} y={700}><Big x={1700} y={700} s={`−$${A.apr17.oilFell}`} size={96} c={GOLD} /></Pop>
    <Pop t={t} at={bH - 0.2} x={1700} y={780}><Pill x={1700} y={780} s="in 30 min" size={36} /></Pop>
  </Svg>;
};

// ── out…k11335 + anec · results TO SCALE on one zero line (each lands on its spoken number) → "anecdote" stamp.
// b = [k1990, three, k2780, h1, k940, h4, k11335, anec, sheet, ninety, eighty, forty, thirtyfive]
const Y0 = 448, SC = 0.0302, WX = [320, 650, 980, 1310, 1640], WW = 150;
export const Water07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bK1, bTh, bK2, bH1, bK3, bH4, bK4, bAn, bSh, l1, l2, l3, l4] = b;
  const st = [-1, bK1, bK2, bK3, bK4]; const ld = [0, l1 + 0.25, l2 + 0.25, l3 + 0.25, l4 + 0.3]; const labAt = [-1, -0.2, bTh, bH1, bH4];
  const sh = shake(t, bK2, 14) + shake(t, bK4, 24); const cur = t >= bK4 ? 4 : t >= bK3 ? 3 : t >= bK2 ? 2 : t >= bK1 ? 1 : 0;
  return <Svg><g transform={`translate(${sh},0)`}>
    <line x1={170} x2={1790} y1={Y0} y2={Y0} stroke={W(0.6)} strokeWidth={1.8} />
    <Lb x={160} y={Y0 + 10} s="$0" size={30} c={W(0.6)} a="end" />
    {A.waterfall.map((w, i) => { const x = WX[i]; const e = i === 0 ? 1 : rp(t, st[i], Math.max(0.3, ld[i] - st[i]), i === 4 ? EZ : EIO); if (t < st[i] - 0.05 && i > 0) {
        return <g key={i} opacity={rp(t, labAt[i] - 0.1, 0.3)}><rect x={x - WW / 2} y={w.v >= 0 ? Y0 - 60 : Y0} width={WW} height={60} fill="none" stroke={W(0.35)} strokeDasharray="5 6" />
          <Lb x={x} y={w.v >= 0 ? Y0 + 50 : Y0 - 26} s={w.k} size={30} c={W(0.75)} /></g>; }
      const v = t >= ld[i] ? w.v : lerp(i === 0 ? w.v : 0, w.v, e); const h = Math.abs(v) * SC; const pos = w.v >= 0; const col = pos ? POS : NEG; const on = i === cur;
      const op = on ? 1 : 0.5;
      return <g key={i} opacity={op}>
        <rect x={x - WW / 2} y={pos ? Y0 - h : Y0} width={WW} height={h} fill={col} fillOpacity={0.22} stroke={col} strokeWidth={2.4} />
        <rect x={x - WW / 2 - 6} y={(pos ? Y0 - h : Y0) - 6} width={WW + 12} height={h + 12} fill="none" stroke={col} strokeOpacity={0.12} strokeWidth={8} />
        <Big x={x} y={pos ? Y0 - h - 24 : Y0 + h + 64} s={money(Math.round(v), "+")} size={on ? 64 : 52} c={col} />
        <Lb x={x} y={pos ? Y0 + 50 : Y0 - 26} s={w.k} size={30} c={W(0.8)} />
        {i > 0 && t >= ld[i] && <Pulse x={x} y={pos ? Y0 - h : Y0 + h} t={t} at={ld[i]} c={col} R={130} n={2} />}
      </g>; })}
    {/* "take that one trade out": a gold chip leaves the first bar */}
    {t < 2.2 && <rect x={lerp(WX[0] - 25, 900, rp(t, 0.1, 1.2, EIO))} y={lerp(Y0 - A.pnl * SC - 25, 120, rp(t, 0.1, 1.2, EIO))} width={50} height={50} rx={8} fill={GOLD} fillOpacity={0.4} stroke={GOLD} strokeWidth={2.4} opacity={1 - rp(t, 1.4, 0.6)} />}
    <Link x1={WX[0] + 80} y1={Y0 - 60} x2={WX[1] - 80} y2={Y0 - 30} t={t} at={bK1 - 0.2} d={0.4} c={W(0.5)} />
    {t >= bK1 && <Hit x={WX[1]} y={Y0 - A.waterfall[1].v * SC} t={t} at={bK1} c={POS} R={160} />}
    {t >= bK2 && <Hit x={WX[2]} y={Y0} t={t} at={bK2} c={NEG} R={180} />}
    {t >= bK2 && t < bK2 + 0.3 && <rect x={WX[2] - WW / 2 - 20} y={Y0 + 20 + 30 * Math.sin(t * 90)} width={WW + 40} height={6} fill={NEG} opacity={0.7} />}
    {t >= bK4 && <><Hit x={WX[4]} y={Y0 + 120} t={t} at={bK4} c={NEG} R={420} /><Rays x={WX[4]} y={Y0 + 160} t={t} at={bK4 + 0.05} c={NEG} n={24} r0={120} r1={260} /></>}
    {/* stamp */}
    {t >= bAn && (() => { const k = rp(t, bAn, 0.22, EIO); const s = lerp(1.9, 1, k); return <g transform={`translate(1460,250) rotate(-8) scale(${s})`} opacity={k}>
      <rect x={-200} y={-62} width={400} height={124} rx={16} fill="rgba(4,9,13,0.6)" stroke={NEG} strokeWidth={5} />
      <rect x={-186} y={-48} width={372} height={96} rx={10} fill="none" stroke={NEG} strokeWidth={1.6} />
      <text x={0} y={24} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={66} fontWeight={400} letterSpacing="0.04em">anecdote</text>
    </g>; })()}
    {t >= bAn && <Hit x={1460} y={250} t={t} at={bAn + 0.18} c={NEG} R={300} />}
    <g opacity={rp(t, bSh - 0.2, 0.3)}>
      <rect x={1040} y={190} width={140} height={110} rx={8} fill="rgba(4,9,13,0.5)" stroke={W(0.6)} strokeWidth={1.8} />
      {[1, 2, 3].map((k) => <line key={k} x1={1040} x2={1180} y1={190 + k * 27.5} y2={190 + k * 27.5} stroke={W(0.4)} strokeWidth={1.2} />)}
      {[1, 2].map((k) => <line key={k} x1={1040 + k * 46.7} x2={1040 + k * 46.7} y1={190} y2={300} stroke={W(0.4)} strokeWidth={1.2} />)}
      <Link x1={1185} y1={245} x2={1255} y2={250} t={t} at={bSh} d={0.3} c={NEG} />
    </g>
  </g></Svg>;
};

// ── hook/yes · "?" (is Polymarket ever first?) → "Yes." the WeekDial peeks in from the right ("once a week").  b = [yes, once]
export const Hook07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bY, bO] = b; const k = rp(t, bY - 0.2, 0.7, EIO);
  return <Svg>
    <g opacity={lerp(1, 0.45, k)}><QMark t={t} at={0} x={lerp(960, 600, k)} y={420} size={lerp(320, 260, k)} fs={false} /></g>
    <g opacity={rp(t, 0.4, 0.3) * lerp(1, 0.5, k)}><Pill x={lerp(960, 600, k)} y={780} s="ever first?" size={44} /></g>
    {k > 0 && <WeekDial t={t} x={lerp(2300, 1440, k)} y={450} r={220} e={rp(t, bY, 0.8)} o={k} />}
    <Pop t={t} at={bY - 0.05} x={1440} y={140}><Big x={1440} y={140} s="Yes." size={96} c={POS} /></Pop>
    <Pop t={t} at={bO - 0.2} x={1440} y={830}><Pill x={1440} y={830} s="once a week" size={44} bg={POS} /></Pop>
  </Svg>;
};
