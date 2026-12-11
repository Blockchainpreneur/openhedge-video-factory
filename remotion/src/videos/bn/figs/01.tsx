// BN v1 · 01_cold — the impossible question: the breakout turns $100,000 into $684,862 (real costs), a random button picks every entry instead,
// 10 of 10 markets can't beat it, "?" between the mint line and the coral twins; then the RD monogram + "?" (the legend).
// Also exports `bkMap` (the coordinate map of the motifs' `Breakout` chart) for figs 03/04.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { Rings } from "../../orb2/figs/01";
import { Strike } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, Glow, path, fm, count, TickRing, Breakout, Twins, RandomButton, Monogram, bkSeries, W, rp, lerp, c01, EIO, GOLD } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";

/** Same mapping as `Breakout` / `Twins` (index → x, value → y). */
export const bkMap = (x: number, y: number, w: number, h: number) => {
  const S = bkSeries; return { X: (i: number) => x + (i / (S.N - 1)) * w, Y: (v: number) => y + h - ((v - S.mn + 4) / (S.mx - S.mn + 8)) * h };
};

/** Counter ring: "$from" appears at `show`, counts from `go` and lands EXACTLY on `to` at `land`. */
export const MoneyRing: React.FC<{ x: number; y: number; r: number; t: number; show: number; go: number; land: number; from: number; to: number; size?: number; c?: string; sub?: string }> =
  ({ x, y, r, t, show, go, land, from, to, size = 92, c = "#fff", sub }) => {
  const e = rp(t, show, 0.5); if (e <= 0) return null; const v = count(t, go, Math.max(0.2, land - go), to, from); const done = t >= land;
  return <g opacity={e}>
    <TickRing x={x} y={y} r={r} t={t} n={120} major={10} e={e} o={0.6} />
    <circle cx={x} cy={y} r={r - 26} fill="none" stroke={done ? POS : W(0.25)} strokeWidth={done ? 2.4 : 1.2} pathLength={1} strokeDasharray={`${c01((v - from) / (to - from))} 1`} transform={`rotate(-90 ${x} ${y})`} />
    <Big x={x} y={y + size * 0.34} s={`$${fm(v)}`} size={size} c={done ? POS : c} />
    {sub && <Lb x={x} y={y + size * 0.34 + 62} s={sub} size={28} />}
    <Rings x={x} y={y} t={t} at={land} c={POS} R={r + 120} n={3} />
  </g>;
};

// ── q1 + q2 · BOOM: the breakout draws fast, $100,000 → $684,862 lands on "eighty-four"; "real costs" = tiny coral fee ticks along the line.
export const Cold1: React.FC<{ t: number; bHun: number; bInto: number; bLand: number; bExit: number; bReal: number; bCosts: number }> = ({ t, bHun, bInto, bLand, bExit, bReal, bCosts }) => {
  const x = 110, y = 190, w = 1060, h = 520; const M = bkMap(x, y, w, h); const S = bkSeries;
  const fee = rp(t, bReal, 0.6); const ticks = Array.from({ length: 18 }, (_, k) => 6 + k * 8);
  return <Svg>
    <Breakout x={x} y={y} w={w} h={h} t={t} e={rp(t, 0, 2.6, EIO)} band={0.35} buy={bHun} trail={bInto} exit={bExit} labels={false} />
    {fee > 0 && ticks.map((i, k) => { const a = c01(fee * 2 - k / 18); const px = M.X(i), py = M.Y(S.px[i]);
      return <g key={i} opacity={a}><line x1={px} x2={px} y1={py + 10} y2={py + 34} stroke={NEG} strokeWidth={2} /><circle cx={px} cy={py + 40} r={3} fill={NEG} /></g>; })}
    <g opacity={rp(t, bCosts, 0.4)}><Pill x={x + w / 2} y={y + h + 90} s="real costs" bg={NEG} size={32} /></g>
    <MoneyRing x={1480} y={440} r={260} t={t} show={bHun} go={bInto} land={bLand} from={SRC.acct.from} to={SRC.acct.to} size={84} />
  </Svg>;
};

// ── q3 · DICE: the random button pressed on "random"; coral twins (same holding time, random entries) fan out on "picked"; pills on "instead".
export const Button01: React.FC<{ t: number; bRand: number; bPick: number; bInstead: number }> = ({ t, bRand, bPick, bInstead }) => <Svg>
  <g opacity={rp(t, 0, 0.4)}><RandomButton x={310} y={430} r={130} t={t} press={bRand} /></g>
  <Twins x={600} y={200} w={1220} h={480} t={t} at={bPick} n={16} gap={0.07} />
  <g opacity={rp(t, bInstead, 0.4)}><Pill x={1000} y={790} s="breakout" bg={POS} size={30} /><Pill x={1420} y={790} s="random entry" bg={NEG} size={30} /></g>
  <g opacity={rp(t, bRand, 0.4)}><Lb x={310} y={660} s="random button" size={30} c={NEG} /></g>
</Svg>;

// ── q4 · 10 futures markets on a ring; "10 / 10" on the second "ten"; each node coral-crossed on "couldn't".
export const Ten01: React.FC<{ t: number; bTen: number; bTen2: number; bCouldnt: number }> = ({ t, bTen, bTen2, bCouldnt }) => {
  const cx = 960, cy = 420, R = 290; const mk = SRC.data.futMarkets;
  return <Svg>
    <TickRing x={cx} y={cy} r={R - 120} t={t} n={100} major={10} e={rp(t, 0, 0.6)} o={0.5} />
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.18)} strokeDasharray="2 8" />
    {mk.map((m, i) => { const a = (i / 10) * Math.PI * 2 - Math.PI / 2; const px = cx + Math.cos(a) * R * 1.35, py = cy + Math.sin(a) * R; const e = rp(t, bTen + i * 0.06, 0.4); const xx = rp(t, bCouldnt + i * 0.07, 0.3);
      return e > 0 && <g key={m} opacity={e}>
        <circle cx={px} cy={py} r={44} fill="rgba(4,9,13,0.55)" stroke={xx > 0 ? NEG : W(0.7)} strokeWidth={2.2} />
        <path d={`M${px - 22},${py + 12} L${px - 6},${py - 2} L${px + 6},${py + 4} L${px + 22},${py - 16}`} fill="none" stroke={POS} strokeWidth={2} opacity={1 - 0.6 * xx} />
        <Strike x0={px - 30} y0={py - 30} x1={px + 30} y1={py + 30} e={xx} sw={3} /><Strike x0={px + 30} y0={py - 30} x1={px - 30} y1={py + 30} e={xx} sw={3} />
        <Lb x={px} y={py + (Math.sin(a) > 0.3 ? 86 : -62)} s={m} size={26} c={W(0.85)} />
      </g>; })}
    <g opacity={rp(t, bTen2, 0.35)}><Big x={cx} y={cy + 44} s="10 / 10" size={120} c={t > bCouldnt ? NEG : "#fff"} /></g>
  </Svg>;
};

// ── q5 · RISER: "where did the money come from?" — a big "?" between the mint line (left) and the coral twins (right); $ on "money".
export const Money01: React.FC<{ t: number; bWhere: number; bMoney: number }> = ({ t, bWhere, bMoney }) => {
  const ln = Array.from({ length: 60 }, (_, i) => { const u = i / 59; return [lerp(160, 700, u), 700 - 380 * u * u - 26 * Math.sin(u * 14) * (1 - u)] as const; });
  return <Svg>
    <Glow d={path(ln)} c={POS} sw={2.6} e={rp(t, 0, 0.8, EIO)} />
    <Twins x={1220} y={260} w={560} h={420} t={t} at={0.1} n={12} gap={0.04} real={false} />
    <QMark t={t} at={bWhere} x={960} y={420} size={340} fs={false} />
    <g opacity={rp(t, bMoney, 0.4)}><Pill x={960} y={800} s={`$${fm(SRC.acct.to)}`} bg={GOLD} size={36} /></g>
  </Svg>;
};

// ── loop · "First, the legend." — the RD monogram + a "?".
export const Loop01: React.FC<{ t: number; bLeg: number }> = ({ t, bLeg }) => <Svg>
  <Monogram x={860} y={420} r={150} t={t} ini="RD" />
  <QMark t={t} at={bLeg} x={1190} y={330} size={200} fs={false} />
  <g opacity={rp(t, bLeg, 0.4)}><Lb x={860} y={690} s="the legend" size={30} c={C.peach} /></g>
</Svg>;

void display;
