// BN v1 · 03_rules — the turtle rules on the hero chart (`Breakout`): 20-day high + BUY, fixed 2-ATR stop (= two normal days), 10-day-low trail moving up,
// exit = the higher stop, LONG ONLY; 2% of the high-water mark at risk; Revelio Trading (free indicator, open code); 5 markets; his $100,000 → $1,332,967; 3 asks.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { Rings } from "../../orb2/figs/01";
import { Strike } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, Glow, dr, path, fm, TickRing, Monogram, Breakout, bkSeries, W, rp, lerp, c01, rng, EIO, GOLD } from "../motifs";
import { bkMap, MoneyRing } from "./01";
import { SRC } from "../data";

/** Horizontal bracket with end ticks + label. */
const Bracket = (p: { x0: number; x1: number; y: number; s: string; c: string; e: number; up?: boolean }) => p.e <= 0 ? null : <g opacity={p.e}>
  <line x1={p.x0} x2={lerp(p.x0, p.x1, p.e)} y1={p.y} y2={p.y} stroke={p.c} strokeWidth={2} />
  <line x1={p.x0} x2={p.x0} y1={p.y - 10} y2={p.y + 10} stroke={p.c} strokeWidth={2} /><line x1={p.x1} x2={p.x1} y1={p.y - 10} y2={p.y + 10} stroke={p.c} strokeWidth={2} opacity={c01(p.e * 3 - 2)} />
  <Lb x={(p.x0 + p.x1) / 2} y={p.up === false ? p.y + 40 : p.y - 20} s={p.s} c={p.c} size={28} />
</g>;

// ── napkin · a thin napkin (folded corner, dotted grid) with a tiny breakout sketch drawing on it.
export const Napkin03: React.FC<{ t: number }> = ({ t }) => {
  const e = rp(t, 0, 0.7); const x0 = 610, y0 = 170, s = 700; const R = rng(4); const sk = Array.from({ length: 40 }, (_, i) => [x0 + 80 + i * 14, y0 + 470 - (i < 18 ? 20 * Math.sin(i / 2) : (i - 18) * 14) + (R() - 0.5) * 18] as const);
  return <Svg>
    <g opacity={e} transform={`rotate(${-4 + 2 * e} 960 520)`}>
      <path d={`M${x0},${y0} H${x0 + s - 90} L${x0 + s},${y0 + 90} V${y0 + s} H${x0} Z`} fill="rgba(4,9,13,0.5)" stroke={W(0.75)} strokeWidth={2} />
      <path d={`M${x0 + s - 90},${y0} V${y0 + 90} H${x0 + s}`} fill="none" stroke={W(0.5)} strokeWidth={1.6} />
      {Array.from({ length: 12 }, (_, i) => Array.from({ length: 12 }, (_, j) => <circle key={`${i}-${j}`} cx={x0 + 40 + i * 56} cy={y0 + 40 + j * 56} r={1.4} fill={W(0.2)} />))}
      {dr(`M${x0 + 80},${y0 + 430} H${x0 + 330}`, rp(t, 0.5, 0.6), GOLD, 2, { strokeDasharray: "6 7" })}
      <Glow d={path(sk)} c="#fff" sw={2.2} e={rp(t, 0.2, 1.2, EIO)} />
    </g>
  </Svg>;
};

// ── high → long · the hero chart. Band on "highest", "20 days" bracket on "twenty", BUY on "days"; stop on "stop", "2 ATR" on "two", two day-range brackets on "two"/"days";
// trail on "trailing", "10 days" on "ten", up-arrows on "moving"; EXIT on "out", max(stop, trail) on "higher"; LONG ONLY on "long" (a struck short arrow).
export const Rules03: React.FC<{ t: number; bBand: number; b20: number; bBuy: number; bStop: number; bAtr: number; bD1: number; bD2: number; bTrail: number; b10: number; bUp: number; bExit: number; bHi: number; bLong: number }> =
  ({ t, bBand, b20, bBuy, bStop, bAtr, bD1, bD2, bTrail, b10, bUp, bExit, bHi, bLong }) => {
  const x = 170, y = 120, w = 1580, h = 600; const S = bkSeries; const M = bkMap(x, y, w, h); const E = S.entry; const ex = M.X(E), ey = M.Y(S.px[E]); const sy = M.Y(S.stop);
  const hiY = M.Y(S.hi[E]); const trailMax = S.lo.map((l, i) => (i < E ? l : Math.max(...S.lo.slice(E, i + 1))));
  const d1 = rp(t, bD1, 0.4), d2 = rp(t, bD2, 0.4); const up = rp(t, bUp, 0.5); const lg = rp(t, bLong, 0.5);
  return <Svg>
    <Breakout x={x} y={y} w={w} h={h} t={t} e={1} band={bBand} buy={bBuy} stop={bStop} trail={bTrail} exit={bExit} />
    <Bracket x0={M.X(E - 20)} x1={M.X(E)} y={hiY - 120} s="20 days" c={GOLD} e={rp(t, b20, 0.5)} />
    {rp(t, bAtr, 0.4) > 0 && <g opacity={rp(t, bAtr, 0.4)}>
      <line x1={ex - 46} x2={ex - 46} y1={ey} y2={sy} stroke={NEG} strokeWidth={2.4} /><line x1={ex - 58} x2={ex - 34} y1={ey} y2={ey} stroke={NEG} strokeWidth={2} /><line x1={ex - 58} x2={ex - 34} y1={sy} y2={sy} stroke={NEG} strokeWidth={2} /></g>}
    {[d1, d2].map((d, k) => { const bx = ex + 60 + k * 44; const ya = lerp(ey, sy, k / 2), yb = lerp(ey, sy, (k + 1) / 2);
      return d > 0 && <g key={k} opacity={d}>
        <line x1={bx} x2={bx} y1={ya} y2={yb} stroke={W(0.95)} strokeWidth={3} />
        <line x1={bx - 12} x2={bx + 12} y1={ya} y2={ya} stroke={W(0.95)} strokeWidth={2} /><line x1={bx - 12} x2={bx + 12} y1={yb} y2={yb} stroke={W(0.95)} strokeWidth={2} /></g>; })}
    {d2 > 0 && <Lb x={ex + 18} y={sy + 80} s="= 2 normal days" size={28} c={W(0.9)} a="start" o={d2} />}
    <Bracket x0={M.X(E + 44)} x1={M.X(E + 54)} y={M.Y(trailMax[E + 54]) + 64} s="10 days" c={POS} e={rp(t, b10, 0.5)} up={false} />
    {up > 0 && [E + 12, E + 26, E + 40].map((i, k) => { const px = M.X(i), py = M.Y(trailMax[i]) - 26 - 6 * Math.sin(t * 4 + k); const a = c01(up * 3 - k);
      return <path key={i} d={`M${px - 12},${py + 8} L${px},${py - 8} L${px + 12},${py + 8}`} fill="none" stroke={POS} strokeWidth={2.6} opacity={a} strokeLinecap="round" />; })}
    <g opacity={rp(t, bHi, 0.4)}><Pill x={1560} y={70} s="exit = max(stop, trail)" size={30} /></g>
    {lg > 0 && <g opacity={lg}>
      <Pill x={360} y={160} s="LONG ONLY" bg={POS} size={36} />
      <path d="M600,140 L600,200 M584,184 L600,202 L616,184" fill="none" stroke={NEG} strokeWidth={2.6} strokeLinecap="round" />
      <Strike x0={578} y0={132} x1={624} y1={210} e={rp(t, bLong + 0.25, 0.3)} sw={4} />
    </g>}
  </Svg>;
};

// ── risk · 2% of the high-water mark: an equity curve, its running max (gold steps) on "high-water", a 2% slice of the ring on "risk", repeated on "every".
const EQ = (() => { const R = rng(31); let v = 0; return Array.from({ length: 90 }, (_, i) => (v += 0.9 + (R() - 0.5) * 6 + (i > 30 && i < 42 ? -2.2 : 0))); })();
export const Risk03: React.FC<{ t: number; b2: number; bHW: number; bRisk: number; bEvery: number }> = ({ t, b2, bHW, bRisk, bEvery }) => {
  const x = 150, y = 220, w = 900, h = 480; const mn = Math.min(...EQ), mx = Math.max(...EQ); const X = (i: number) => x + (i / 89) * w, Y = (v: number) => y + h - ((v - mn) / (mx - mn)) * h;
  const hw = EQ.map((_, i) => Math.max(...EQ.slice(0, i + 1))); let st = ""; hw.forEach((v, i) => { st += `${i ? "L" : "M"}${X(i).toFixed(1)},${Y(v).toFixed(1)} ${i < 89 ? `L${X(i + 1).toFixed(1)},${Y(v).toFixed(1)} ` : ""}`; });
  const cx = 1460, cy = 450, r = 230; const sl = rp(t, bRisk, 0.6); const ev = rp(t, bEvery, 0.8); const a0 = -Math.PI / 2, a1 = a0 + Math.PI * 2 * (SRC.rules.riskPct / 100);
  const wedge = (k: number) => `M${cx},${cy} L${cx + Math.cos(a0) * (r + k)},${cy + Math.sin(a0) * (r + k)} A${r + k},${r + k} 0 0 1 ${cx + Math.cos(a1) * (r + k)},${cy + Math.sin(a1) * (r + k)} Z`;
  return <Svg>
    {[0, 1, 2, 3].map((k) => <line key={k} x1={x} x2={x + w} y1={y + (k / 3) * h} y2={y + (k / 3) * h} stroke={W(0.07)} strokeDasharray="2 10" />)}
    <Glow d={path(EQ.map((v, i) => [X(i), Y(v)] as const))} c={W(0.9)} sw={2.2} e={rp(t, 0, 1.0, EIO)} />
    {dr(st, rp(t, bHW, 0.9, EIO), GOLD, 2)}
    <g opacity={rp(t, bHW, 0.4)}><Lb x={x} y={y - 30} s="high-water mark" c={GOLD} size={30} a="start" /></g>
    {ev > 0 && [12, 28, 45, 60, 76].map((i, k) => { const a = c01(ev * 5 - k); return <g key={i} opacity={a}><line x1={X(i)} x2={X(i)} y1={Y(hw[i])} y2={Y(hw[i]) + 36} stroke={NEG} strokeWidth={3} /><circle cx={X(i)} cy={Y(hw[i])} r={5} fill={GOLD} /></g>; })}
    <TickRing x={cx} y={cy} r={r + 30} t={t} n={100} major={10} o={0.55} e={rp(t, 0, 0.6)} />
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={GOLD} strokeOpacity={0.6} strokeWidth={2} />
    {sl > 0 && <g opacity={sl} transform={`translate(${cx},${cy}) scale(${lerp(1.3, 1, sl)}) translate(${-cx},${-cy})`}><path d={wedge(16)} fill={NEG} fillOpacity={0.3} stroke={NEG} strokeWidth={2.4} /></g>}
    <g opacity={rp(t, b2, 0.4)}><Big x={cx} y={cy + 50} s={`${SRC.rules.riskPct}%`} size={150} c={sl > 0 ? NEG : "#fff"} /></g>
    <g opacity={sl}><Lb x={cx} y={cy + r + 90} s="at risk per trade" size={30} c={NEG} /></g>
  </Svg>;
};

// ── rev · Revelio Trading (RT monogram) published the rules: a small indicator chart on "published", "free indicator" on "free", "</>" open code on "open".
export const Revelio03: React.FC<{ t: number; bPub: number; bFree: number; bOpen: number }> = ({ t, bPub, bFree, bOpen }) => {
  const pub = rp(t, bPub, 0.6); const op = rp(t, bOpen, 0.5);
  return <Svg>
    <Monogram x={520} y={400} r={160} t={t} ini="RT" name="Revelio Trading" />
    {pub > 0 && <g opacity={pub}>
      {dr("M720,400 C820,400 860,330 960,330", pub, W(0.5), 1.6, { strokeDasharray: "4 7" })}
      <rect x={990} y={190} width={720} height={300} rx={18} fill="rgba(4,9,13,0.5)" stroke={W(0.6)} strokeWidth={1.8} />
      <Breakout x={1020} y={220} w={660} h={240} t={t - bPub} e={rp(t, bPub, 1.2, EIO)} band={0.3} buy={0.9} stop={1.1} trail={1.3} labels={false} />
    </g>}
    <g opacity={rp(t, bFree, 0.4)}><Pill x={1350} y={560} s="free indicator" bg={POS} size={32} /></g>
    {op > 0 && <g opacity={op}>
      <text x={1350} y={770} textAnchor="middle" fill="#fff" fontFamily={display} fontWeight={300} fontSize={110}>{"</>"}</text>
      <Lb x={1350} y={840} s="open code" size={30} />
      <Rings x={1350} y={735} t={t} at={bOpen} c={POS} R={200} n={2} />
    </g>}
  </Svg>;
};

// ── mk · the five markets he tested, each lands on its word (S&P 500, Nasdaq, gold, silver, Bitcoin) on one orbit.
export const Markets03: React.FC<{ t: number; on: number[] }> = ({ t, on }) => {
  const mk = SRC.revelio.markets; const col = [W(0.9), W(0.9), GOLD, "#D7DEE6", "#F7B267"];
  return <Svg>
    <ellipse cx={960} cy={520} rx={720} ry={250} fill="none" stroke={W(0.15)} strokeDasharray="2 9" />
    {mk.map((m, i) => { const a = Math.PI * (1 - i / 4); const px = 960 + Math.cos(a) * 720, py = 520 - Math.sin(a) * 250; const e = rp(t, on[i], 0.45);
      return e > 0 && <g key={m} opacity={e} transform={`translate(${px},${py + (1 - e) * 30})`}>
        <TickRing x={0} y={0} r={128} t={t} n={48} major={6} c={col[i]} o={0.5} />
        <circle r={108} fill="rgba(4,9,13,0.55)" stroke={col[i]} strokeWidth={2.4} />
        <text y={11} textAnchor="middle" fill={col[i]} fontFamily={display} fontSize={34} fontWeight={400}>{m}</text>
      </g>; })}
    {on.map((b, i) => <Rings key={i} x={960 + Math.cos(Math.PI * (1 - i / 4)) * 720} y={520 - Math.sin(Math.PI * (1 - i / 4)) * 250} t={t} at={b} c={C.peach} R={200} n={2} />)}
  </Svg>;
};

// ── claim · his backtest: an exponential curve draws; $100,000 on "hundred" → counts on "into" → lands EXACTLY on $1,332,967 on "million".
export const Claim03: React.FC<{ t: number; bHun: number; bInto: number; bLand: number }> = ({ t, bHun, bInto, bLand }) => {
  const R = rng(12); let v = 0; const pts = Array.from({ length: 80 }, (_, i) => { v += 0.8 + (R() - 0.45) * 3; return [180 + i * 13, 760 - Math.pow(i / 79, 2.2) * 470 - v * 0.6] as const; });
  return <Svg>
    {[0, 1, 2, 3, 4].map((k) => <line key={k} x1={180} x2={1210} y1={300 + k * 115} y2={300 + k * 115} stroke={W(0.07)} strokeDasharray="2 10" />)}
    <Glow d={path(pts)} c={GOLD} sw={2.4} e={rp(t, bInto, Math.max(0.3, bLand - bInto), EIO)} />
    <MoneyRing x={1490} y={450} r={270} t={t} show={bHun} go={bInto} land={bLand} from={SRC.revelio.from} to={SRC.revelio.to} size={70} sub="his backtest" />
  </Svg>;
};

// ── ask · three comment rings on "three"; they link to one test ring on "test".
export const Ask03: React.FC<{ t: number; b3: number; bTest: number }> = ({ t, b3, bTest }) => {
  const P: [number, number][] = [[520, 300], [420, 560], [640, 760]]; const ts = rp(t, bTest, 0.6);
  const bubble = (x: number, y: number) => `M${x - 70},${y - 40} Q${x - 70},${y - 70} ${x - 40},${y - 70} H${x + 40} Q${x + 70},${y - 70} ${x + 70},${y - 40} V${y + 10} Q${x + 70},${y + 40} ${x + 40},${y + 40} H${x - 10} L${x - 40},${y + 68} L${x - 30},${y + 40} Q${x - 70},${y + 40} ${x - 70},${y + 10} Z`;
  return <Svg>
    {P.map(([x, y], k) => { const e = rp(t, b3 + k * 0.18, 0.4); return e > 0 && <g key={k} opacity={e}>
      <path d={bubble(x, y)} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={2.4} strokeLinejoin="round" />
      {[-24, 0, 24].map((dx) => <circle key={dx} cx={x + dx} cy={y - 15} r={5} fill="#fff" />)}
      {ts > 0 && dr(`M${x + 80},${y} C${x + 300},${y} 1000,450 1180,450`, ts, C.peach, 1.6, { strokeDasharray: "4 7" })}
    </g>; })}
    <g opacity={rp(t, b3, 0.4)}><Big x={960} y={200} s="3" size={120} c={C.peach} /></g>
    {ts > 0 && <g opacity={ts}><TickRing x={1380} y={450} r={220} t={t} n={96} major={8} o={0.6} />
      <circle cx={1380} cy={450} r={180} fill="rgba(4,9,13,0.5)" stroke={POS} strokeWidth={2.6} />
      <path d="M1320,450 L1365,495 L1450,400" fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${rp(t, bTest + 0.3, 0.5)} 1`} />
      <Lb x={1380} y={730} s="test it" size={32} c={POS} /></g>}
  </Svg>;
};

// ── road overlay · a big "5" before the ladder draws (fades as node 1 lands).
export const Five03: React.FC<{ t: number; bFive: number; out: number }> = ({ t, bFive, out }) => <g opacity={rp(t, bFive, 0.4) * (1 - rp(t, out - 0.3, 0.4))}>
  <TickRing x={960} y={470} r={200} t={t} n={100} major={20} c={GOLD} o={0.6} />
  <Big x={960} y={530} s="5" size={180} c={GOLD} /><text x={960} y={620} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={34}>tests</text>
</g>;

void fm;
