// CONGRESS v1 · 06_crash — ROUND 4: the crashes. COVID (4 weeks, 44 members, 589 trades; sold −27 / S&P −24 / bought −18 TO SCALE; nobody to cash),
// Liberation Day (Apr 2025, 508 trades; sold → +3.2 % vs S&P over 3 months, before the rebound), the one exception (MTG: 40 buys, Apr 2–9 2025, +28 % vs S&P +20.7 → +7 pts),
// "I can't tell you why" (dates + prices only), Congress = everyone with a brokerage app, hook "?" → "the amounts".
// Every printed number comes from SRC.crash or the narration. Crowds / week cells / phone / table cells = neutral layout (no values). Accuses nobody.
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, display, Pulse, Link, TickRing, arc, Strike, sp, GA, Capitol, PhotoRing, Filing } from "../motifs";
import { Ladder, QMark, TEST_COL } from "../story";
import { Ck, sp as spr, PillS, LbS, Halo } from "../../knew/figs/03";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { SRC } from "../data";

export { Ck, spr, PillS, LbS, Halo, Rings, Rays, slam, shake };
const K = SRC.crash;
const LIL = TEST_COL[3];

// ───────── shared glyphs (also used by figs/07, figs/08) ─────────
/** Golden-angle dot field (a crowd / a set of trades). n dots in radius r; `e` = share drawn (0..1); `jit` = idle jitter px. Positions only, never data. */
export const Phy: React.FC<{ x: number; y: number; r: number; n: number; t: number; e?: number; c?: string; dot?: number; o?: number; jit?: number; spin?: number; lit?: (i: number) => string | undefined }> =
  ({ x, y, r, n, t, e = 1, c = W(0.7), dot = 4, o = 1, jit = 0, spin = 0.04, lit }) => {
  const m = Math.round(n * c01(e));
  return <g opacity={o}>{Array.from({ length: m }, (_, i) => { const a = i * GA + t * spin; const rr = r * Math.sqrt((i + 0.5) / n);
    const jx = jit ? Math.sin(t * 9 + i * 1.7) * jit : 0, jy = jit ? Math.cos(t * 8 + i * 2.3) * jit : 0; const lc = lit ? lit(i) : undefined;
    return <circle key={i} cx={x + Math.cos(a) * rr + jx} cy={y + Math.sin(a) * rr + jy} r={lc ? dot + 1.5 : dot} fill={lc ?? c} />; })}</g>;
};
/** Thin-line artifact card (event + date) that slides in from the right at `at`. */
export const Card: React.FC<{ x: number; y: number; w?: number; title: string; date: string; t: number; at: number; dAt?: number; c?: string; o?: number }> =
  ({ x, y, w = 620, title, date, t, at, dAt, c = NEG, o = 1 }) => {
  const e = rp(t, at, 0.55, EZ); if (e <= 0) return null; const h = 150; const de = rp(t, dAt ?? at + 0.3, 0.4);
  return <g opacity={o * c01(e * 2)} transform={`translate(${x + (1 - e) * 120},${y + Math.sin(t * 1.3) * 3})`}>
    <path d={`M${-w / 2},${-h / 2} H${w / 2 - 34} L${w / 2},${-h / 2 + 34} V${h / 2} H${-w / 2} Z`} fill="rgba(4,9,13,0.6)" stroke={W(0.6)} strokeWidth={1.8} />
    <line x1={-w / 2} x2={-w / 2} y1={-h / 2} y2={h / 2} stroke={c} strokeWidth={5} />
    <text x={-w / 2 + 34} y={-6} fill="#fff" fontFamily={display} fontSize={52} fontWeight={300}>{title}</text>
    <text x={-w / 2 + 36} y={48} fill={W(0.7)} fontFamily={display} fontSize={32} opacity={de} style={{ fontVariantNumeric: "tabular-nums" }}>{date}</text>
  </g>;
};
/** Coral "crash" glyph: a ring with a down arrow. */
export const CrashGlyph: React.FC<{ x: number; y: number; t: number; at: number; r?: number; c?: string }> = ({ x, y, t, at, r = 54, c = NEG }) => {
  const k = spr(t, at); if (k <= 0) return null;
  return <g transform={`translate(${x},${y + Math.sin(t * 2 + x) * 3}) scale(${k})`}>
    <circle r={r} fill="rgba(4,9,13,0.5)" stroke={c} strokeWidth={2.4} />
    <path d={`M0,${-r * 0.5} V${r * 0.45} M${-r * 0.32},${r * 0.14} L0,${r * 0.48} L${r * 0.32},${r * 0.14}`} fill="none" stroke={c} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
  </g>;
};
/** Phone outline (a brokerage app): schematic buy/sell buttons, no values. */
export const Phone: React.FC<{ x: number; y: number; t: number; e: number; glow?: number; s?: number }> = ({ x, y, t, e, glow = 0, s = 1 }) => {
  if (e <= 0) return null; const w = 220, h = 400;
  return <g transform={`translate(${x},${y + Math.sin(t * 1.4) * 4}) scale(${s * (0.85 + 0.15 * e)})`} opacity={c01(e * 2)}>
    {glow > 0 && <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 28} rx={46} fill="none" stroke={POS} strokeOpacity={0.3 * glow * (0.7 + 0.3 * Math.sin(t * 5))} strokeWidth={12} />}
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={36} fill="rgba(4,9,13,0.6)" stroke={glow > 0.5 ? POS : "#fff"} strokeWidth={2.6} />
    <line x1={-28} x2={28} y1={-h / 2 + 22} y2={-h / 2 + 22} stroke={W(0.5)} strokeWidth={4} strokeLinecap="round" />
    <path d={`M${-80},${-40} L${-40},${-70} L${0},${-30} L${40},${-90} L${80},${-60}`} fill="none" stroke={W(0.45)} strokeWidth={2} strokeDasharray="5 7" />
    <rect x={-84} y={40} width={76} height={56} rx={14} fill={POS} fillOpacity={0.14} stroke={POS} strokeWidth={2} />
    <rect x={8} y={40} width={76} height={56} rx={14} fill={NEG} fillOpacity={0.14} stroke={NEG} strokeWidth={2} />
    <line x1={-60} x2={-32} y1={68} y2={68} stroke={POS} strokeWidth={3} /><line x1={-46} x2={-46} y1={54} y2={82} stroke={POS} strokeWidth={3} />
    <line x1={32} x2={60} y1={68} y2={68} stroke={NEG} strokeWidth={3} />
    <circle cx={0} cy={h / 2 - 34} r={14} fill="none" stroke={W(0.5)} strokeWidth={2} />
  </g>;
};
/** Bracket between two y values at x (the gap), with a label pill at its side. */
export const Bracket: React.FC<{ x: number; y1: number; y2: number; t: number; at: number; s: string; c?: string; side?: 1 | -1; size?: number }> = ({ x, y1, y2, t, at, s, c = POS, side = 1, size = 40 }) => {
  const e = rp(t, at, 0.4, EIO); if (e <= 0) return null; const ym = (y1 + y2) / 2; const h = (y2 - y1) / 2 * e;
  return <g>
    <path d={`M${x - side * 16},${ym - h} H${x} V${ym + h} H${x - side * 16}`} fill="none" stroke={c} strokeWidth={3} strokeLinecap="round" />
    <PillS x={x + side * (size * 2.6)} y={ym + size * 0.1} s={s} bg={c} size={size} k={spr(t, at + 0.2)} t={t} />
  </g>;
};
const on = (t: number, at: number, d = 0.35) => rp(t, at - 0.05, d);

// ── s4 · BIG REVEAL: ladder lights ROUND 4 (The crashes); on "crashes" two coral crash rings (2020 · 2025) pop under the list.  b = [crashes]
export const Round4: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <Ladder t={t} step={4}>
  <CrashGlyph x={1230} y={880} t={t} at={b[0]} r={44} />
  <PillS x={1360} y={882} s="2020" size={34} k={spr(t, b[0] + 0.12)} t={t} />
  <CrashGlyph x={1540} y={880} t={t} at={b[0] + 0.3} r={44} />
  <PillS x={1670} y={882} s="2025" size={34} k={spr(t, b[0] + 0.42)} t={t} />
  {t >= b[0] && <Pulse x={1230} y={880} t={t} at={b[0]} c={NEG} R={120} n={2} />}
  {t < 0.8 && <Rings x={600} y={500} t={t} at={0} c={LIL} R={420} n={3} />}
</Ladder>;

// ── covid · COVID card + 4 week cells (W1–W4) → coral crash marker; m44: 44 member dots + "44 members"; t589 ROLL 1.2 s "589 trades" with packets into the weeks.
// b = [first, four, weeks, crash, m44, t589, trades]
export const Covid06: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bF, bFo, bWe, bCr, bM, bT, bTr] = b; const CX0 = 560, CW = 190, CY = 760;
  const nT = Math.round(t >= bT + 1.2 ? K.covid.trades : lerp(0, K.covid.trades, rp(t, bT, 1.2, EIO)));
  const nM = Math.round(t >= bM + 0.5 ? K.covid.members : lerp(0, K.covid.members, rp(t, bM, 0.5, EIO)));
  const dp = (i: number) => [600 + (i % 11) * 72, 360 + Math.floor(i / 11) * 60] as const;
  return <Svg>
    <Card x={560} y={180} title="COVID" date="the crash" t={t} at={0} dAt={bF} />
    <TickRing x={1500} y={180} r={70} t={t} n={36} major={3} c={NEG} o={0.6} e={rp(t, 0.2, 0.6)} spin={30} />
    <circle cx={1500} cy={180} r={44 + 3 * Math.sin(t * 3)} fill="none" stroke={NEG} strokeWidth={2} opacity={rp(t, 0.3, 0.4)} />
    {/* 4 weeks before the crash */}
    {[0, 1, 2, 3].map((i) => { const k = spr(t, bF + i * 0.12); const x = CX0 + i * (CW + 14);
      return k > 0 && <g key={i} transform={`translate(${x + CW / 2},${CY}) scale(${k}) translate(${-x - CW / 2},${-CY})`}>
        <rect x={x} y={CY - 45} width={CW} height={90} rx={10} fill="rgba(4,9,13,0.5)" stroke={W(0.55)} strokeWidth={1.8} />
        <Lb x={x + CW / 2} y={CY + 11} s={`week ${i + 1}`} size={30} c={W(0.8)} />
      </g>; })}
    <PillS x={960} y={660} s="4 weeks before" size={32} k={spr(t, bFo)} t={t} />
    {t >= bWe && t < bWe + 1 && <Pulse x={960} y={CY} t={t} at={bWe} c="#fff" R={420} n={2} />}
    {t >= bCr - 0.05 && <g opacity={on(t, bCr)}>
      <line x1={1400} x2={1400} y1={CY - 70} y2={lerp(CY - 70, CY + 70, rp(t, bCr, 0.3))} stroke={NEG} strokeWidth={4} />
      <CrashGlyph x={1490} y={CY} t={t} at={bCr} r={40} />
      <LbS x={1600} y={CY + 11} s="crash" size={32} c={NEG} a="start" k={spr(t, bCr + 0.1)} t={t} />
    </g>}
    {/* 44 members */}
    {Array.from({ length: K.covid.members }, (_, i) => { const [x, y] = dp(i); const k = spr(t, bM + i * 0.011, 0.35); if (k <= 0) return null;
      const lit = t > bT && ((i * 7 + Math.floor((t - bT) * 6)) % 9 === 0);
      return <circle key={i} cx={x} cy={y + Math.sin(t * 2 + i) * 2} r={9 * k} fill={lit ? "#fff" : W(0.55)} />; })}
    {t > bT && Array.from({ length: 18 }, (_, j) => { const ph = ((t - bT) * 0.9 + j / 18) % 1; const [x, y] = dp((j * 5) % 44); const tx = CX0 + ((j % 4) + 0.5) * (CW + 14);
      return <circle key={j} cx={lerp(x, tx, ph)} cy={lerp(y + 12, CY - 46, ph)} r={4} fill="#fff" opacity={(1 - ph) * c01((t - bT) * 3)} />; })}
    <g opacity={on(t, bM)}><Big x={330} y={500} s={`${nM}`} size={130} /><LbS x={330} y={560} s="members" size={32} c={W(0.8)} k={spr(t, bM + 0.2)} t={t} /></g>
    {t >= bT - 0.05 && <g><Big x={1610} y={500} s={`${nT}`} size={130} /><LbS x={1610} y={560} s="trades" size={32} c={W(0.8)} k={spr(t, bTr)} t={t} /></g>}
    {t >= bT + 1.2 && <Halo x={1610} y={460} t={t} at={bT + 1.2} r0={150} R={160} />}
    {t >= bM && t < bM + 1 && <Pulse x={960} y={450} t={t} at={bM} c="#fff" R={420} n={2} />}
  </Svg>;
};

// ── sold · DROP bars TO SCALE from a neutral 0 % line (16 px per 1 %): sold −27 (coral, crash), S&P −24 (gold, drop_bass), bought −18 (white) + "≈ market".
// b = [sold-word, twenty-seven, next, sp24, twenty-four, bought, about, market]
export const Drop06: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bS, b27, bNx, bSP, b24, bB, bAb, bMk] = b; const y0 = 280, sc = 16; const sh = shake(t, 0, 10) + shake(t, bSP, 14);
  const bars = [{ k: "sold", v: K.covid.sold, c: NEG, x: 620, a0: 0.15, d: b27 - 0.15 + 0.1 }, { k: "S&P 500", v: K.covid.sp, c: GOLD, x: 960, a0: bSP, d: b24 - bSP + 0.1 }, { k: "bought", v: K.covid.bought, c: W(0.85), x: 1300, a0: bB, d: b24 - bSP + 0.1 }];
  return <Svg><g transform={`translate(${sh},0)`}>
    <g opacity={0.45}><Card x={330} y={110} w={420} title="COVID" date="" t={t} at={0} /></g>
    <line x1={420} x2={1500} y1={y0} y2={y0} stroke={W(0.6)} strokeWidth={2} />
    <Lb x={400} y={y0 + 10} s="0%" size={30} c={W(0.7)} a="end" />
    {bars.map((B, i) => { if (t < B.a0 - 0.3) return null; const g = rp(t, B.a0, B.d, EIO); const hh = Math.abs(B.v) * sc * g; const v = t >= B.a0 + B.d ? B.v : Math.round(B.v * g);
      return <g key={i}>
        <LbS x={B.x} y={y0 - 26} s={B.k} size={32} c={B.c} k={spr(t, B.a0 - 0.3)} t={t} />
        <rect x={B.x - 70} y={y0} width={140} height={Math.max(1, hh)} rx={4} fill={B.c} fillOpacity={0.16} stroke={B.c} strokeWidth={2.4} />
        {g > 0 && <Big x={B.x} y={y0 + hh + 74} s={sp(v)} size={72} c={B.c} />}
        {t >= B.a0 + B.d && <Halo x={B.x} y={y0 + hh + 50} t={t} at={B.a0 + B.d} c={B.c} r0={90} R={90} />}
      </g>; })}
    {t >= bSP && <Pulse x={960} y={y0} t={t} at={bSP} c={GOLD} R={300} n={2} />}
    {/* the market's depth as a gold dashed level across all bars */}
    {t >= b24 && <line x1={520} x2={lerp(520, 1215, rp(t, b24 + 0.1, 0.6, EIO))} y1={y0 + 24 * sc} y2={y0 + 24 * sc} stroke={GOLD} strokeWidth={2} strokeDasharray="8 8" />}
    <PillS x={960} y={180} s="next month" size={34} k={spr(t, bNx)} t={t} />
    <PillS x={1580} y={y0 + 12 * sc} s="≈ market" size={34} k={spr(t, bMk - 0.4)} t={t} />
    {t >= bAb && <Link x1={1215} y1={y0 + 24 * sc} x2={1480} y2={y0 + 12 * sc + 10} t={t} at={bAb} d={0.4} c={GOLD} bend={0.3} />}
    {t >= bS && t < bS + 0.9 && <Rings x={620} y={y0} t={t} at={bS} c={NEG} R={260} n={2} />}
  </g></Svg>;
};

// ── cash · IMPACT_METAL: an empty "cash" ring slams in; 44 member dots drift toward it and bounce off its edge; "0" lands on "cash", "nobody" pill on "Nobody".
// b = [moved, cash-word, nobody]
export const Cash06: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bMv, bCa, bNo] = b; const RX = 1220, RY = 430, R = 180; const s = slam(t, 0);
  return <Svg>
    <TickRing x={RX} y={RY} r={R + 30} t={t} n={72} major={6} c={W(0.5)} e={rp(t, 0, 0.6)} />
    <g transform={`translate(${RX},${RY}) scale(${s || 0})`}>
      <circle r={R} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={2.8} />
      <text y={-40} textAnchor="middle" fill={W(0.45)} fontFamily={display} fontSize={64} fontWeight={300}>$</text>
      {t >= bCa && <text y={110} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={150} fontWeight={300} opacity={spr(t, bCa) > 0 ? 1 : 0}>0</text>}
    </g>
    <Lb x={RX} y={RY + R + 95} s="cash" size={40} c="#fff" o={rp(t, 0.2, 0.3)} />
    {t < 0.9 && <><Rings x={RX} y={RY} t={t} at={0} c="#fff" R={320} n={3} /><Rays x={RX} y={RY} t={t} at={0} c="#fff" n={20} r0={R + 20} r1={140} /></>}
    {/* 44 members: drift toward the ring, bounce at its edge, never enter */}
    {Array.from({ length: K.covid.members }, (_, i) => { const a = i * GA; const rr = 150 * Math.sqrt((i + 0.5) / 44); const hx = 520 + Math.cos(a + t * 0.05) * rr, hy = RY + Math.sin(a + t * 0.05) * rr;
      const go = rp(t, bMv + (i % 11) * 0.05, 0.9, EIO) * (1 - rp(t, bMv + 1.0 + (i % 7) * 0.05, 0.9, EIO)); const ang = Math.atan2(RY - hy, RX - hx);
      const ex = RX - Math.cos(ang) * (R + 40 + (i % 5) * 8), ey = RY - Math.sin(ang) * (R + 40 + (i % 5) * 8);
      return <circle key={i} cx={lerp(hx, ex, go * 0.85)} cy={lerp(hy, ey, go * 0.85)} r={8} fill={W(0.7)} opacity={rp(t, 0.1 + i * 0.01, 0.3)} />; })}
    <LbS x={520} y={RY + 220} s="44 members" size={32} c={W(0.75)} k={spr(t, 0.3)} t={t} />
    <PillS x={RX} y={150} s="nobody" size={44} bg={NEG} k={spr(t, bNo)} t={t} />
    {t >= bNo && <Pulse x={RX} y={RY} t={t} at={bNo} c={NEG} R={300} n={2} />}
    {t >= bCa && <Halo x={RX} y={RY} t={t} at={bCa} r0={R + 10} R={140} />}
  </Svg>;
};

// ── lib · TRANSITION: "Liberation Day · Apr 2025" card; a 7-day week + coral crash ring on "Tariff-crash"; t508 ROLL 1.0 s (off 0.6) "508 trades" with packets into the week.
// b = [liberation, april, t508, week, trades]
export const Lib06: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bL, bA, bT, bW, bTr] = b; const r0 = bT + 0.6; const n = Math.round(t >= r0 + 1 ? K.liberation.trades : lerp(0, K.liberation.trades, rp(t, r0, 1, EIO)));
  const X0 = 360, CW = 110, CY = 600;
  return <Svg>
    {t < 0.8 && <Rings x={960} y={230} t={t} at={0} c={NEG} R={500} n={2} />}
    <Card x={960} y={230} w={700} title="Liberation Day" date="Apr 2025" t={t} at={bL - 0.4} dAt={bA} />
    {Array.from({ length: 7 }, (_, i) => { const k = spr(t, bL + 0.3 + i * 0.07); const x = X0 + i * (CW + 10);
      return k > 0 && <g key={i} transform={`translate(${x + CW / 2},${CY}) scale(${k}) translate(${-x - CW / 2},${-CY})`}>
        <rect x={x} y={CY - 50} width={CW} height={100} rx={10} fill="rgba(4,9,13,0.5)" stroke={t > bT ? NEG : W(0.55)} strokeOpacity={t > bT ? 0.8 : 1} strokeWidth={1.8} />
      </g>; })}
    <PillS x={X0 + 3.5 * (CW + 10) - 5} y={CY + 110} s="1 week" size={32} k={spr(t, bW)} t={t} />
    <CrashGlyph x={X0 + 3.5 * (CW + 10) - 5} y={CY - 130} t={t} at={bT} r={46} />
    <LbS x={X0 + 3.5 * (CW + 10) + 60} y={CY - 120} s="tariff crash" size={32} c={NEG} a="start" k={spr(t, bT + 0.15)} t={t} />
    {t > r0 && Array.from({ length: 22 }, (_, j) => { const ph = ((t - r0) * 0.8 + j / 22) % 1; const tx = X0 + ((j % 7) + 0.5) * (CW + 10);
      return <circle key={j} cx={lerp(1560, tx, ph)} cy={lerp(CY - 20 + (j % 3) * 20, CY + (j % 2 ? -20 : 20), ph) - Math.sin(ph * Math.PI) * 60} r={4} fill="#fff" opacity={(1 - ph * 0.6) * c01((t - r0) * 3)} />; })}
    <TickRing x={1560} y={560} r={190} t={t} n={90} major={9} c={W(0.4)} e={rp(t, bA, 0.8)} />
    {t >= bA && <Pulse x={1560} y={560} t={t} at={bA} c={NEG} R={200} n={1} />}
    {t >= r0 - 0.1 && <g><Big x={1560} y={600} s={`${n}`} size={140} /><LbS x={1560} y={660} s="trades" size={32} c={W(0.8)} k={spr(t, bTr)} t={t} /></g>}
    {t >= r0 + 1 && <Halo x={1560} y={560} t={t} at={r0 + 1} r0={210} R={140} />}
  </Svg>;
};

// ── beat · PILL_UP: the stocks they sold → VsBars-style mint bar +3.2 % above the gold S&P line ("three point two"), a 3-month axis,
// rebound = dashed neutral arc (shape unknown) + pill "sold before rebound"; like = a crowd of neutral dots doing the same.  b = [sold, beat, two, over, months, rebound, like, people]
export const Beat06: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bS, bB, b2, bO, bMo, bR, bLk, bPp] = b; const BX = 520, y0 = 620, sc = 60; const g = rp(t, bB, b2 - bB + 0.05, EIO); const hh = SRC.crash.liberation.soldBeat * sc * g;
  const v = t >= b2 ? K.liberation.soldBeat : Math.round(K.liberation.soldBeat * g * 10) / 10;
  const TX0 = 1000, TX1 = 1700, TY = 420;
  return <Svg>
    <g opacity={0.45}><Card x={330} y={110} w={460} title="Liberation Day" date="" t={t} at={0} /></g>
    <line x1={BX - 220} x2={BX + 220} y1={y0} y2={y0} stroke={GOLD} strokeWidth={2.4} />
    <Lb x={BX - 230} y={y0 + 10} s="S&P 500" size={30} c={GOLD} a="end" />
    <PillS x={BX} y={y0 + 70} s="stocks they sold" size={32} k={spr(t, bS - 0.2)} t={t} />
    {g > 0 && <rect x={BX - 80} y={y0 - hh} width={160} height={hh} rx={4} fill={POS} fillOpacity={0.18} stroke={POS} strokeWidth={2.6} />}
    {g > 0 && <Big x={BX} y={y0 - hh - 34} s={sp(v)} size={110} c={POS} />}
    {t >= b2 && <Halo x={BX} y={y0 - hh - 70} t={t} at={b2} c={POS} r0={160} R={160} />}
    {t < 0.8 && <Pulse x={BX} y={y0} t={t} at={0} c={POS} R={260} n={2} />}
    {/* 3-month axis */}
    <line x1={TX0} x2={lerp(TX0, TX1, rp(t, bS, 0.8, EIO))} y1={TY} y2={TY} stroke={W(0.6)} strokeWidth={2} />
    {[0, 1, 2, 3].map((m) => { const x = lerp(TX0, TX1, m / 3); const k = spr(t, (m ? bO : bS) + m * 0.15); return k > 0 && <g key={m}>
      <line x1={x} x2={x} y1={TY - 12 * k} y2={TY + 12 * k} stroke={W(0.7)} strokeWidth={2} />
      <Lb x={x} y={TY + 52} s={m === 0 ? "sold" : `${m}`} size={30} c={m === 0 ? "#fff" : W(0.7)} o={c01(k)} /></g>; })}
    <PillS x={TX1 - 10} y={TY + 120} s="3 months" size={34} k={spr(t, bMo)} t={t} />
    <circle cx={TX0} cy={TY} r={12} fill="#fff" opacity={rp(t, bS, 0.3)} />
    {t >= bR && <path d={`M${TX0},${TY} C${TX0 + 200},${TY + 10} ${TX0 + 360},${TY - 120} ${TX1},${TY - 200}`} fill="none" stroke={W(0.6)} strokeWidth={2.2} strokeDasharray="7 9" pathLength={1} opacity={rp(t, bR, 0.3)} />}
    <PillS x={1360} y={TY - 240} s="sold before rebound" size={34} k={spr(t, bR + 0.3)} t={t} />
    {/* a lot of people did the same */}
    <Phy x={1350} y={760} r={120} n={90} t={t} e={rp(t, bLk, 0.8)} c={W(0.55)} dot={4} jit={1.5} />
    {t >= bLk && <Link x1={1350} y1={640} x2={TX0 + 10} y2={TY + 24} t={t} at={bLk + 0.2} d={0.5} c={W(0.5)} bend={-0.2} />}
    <PillS x={1620} y={830} s="a lot of people" size={32} k={spr(t, bPp)} t={t} />
  </Svg>;
};

// ── exc/mtg · one dot leaves the crowd → RISER→SHUTTER: PhotoRing marjorie-taylor-greene lands on the cue; 40 buy dots orbit + "40 buys" + window pill;
// p28 DING: "3 months later" + gold S&P +20.7 then mint +28 % TO SCALE (13 px per 1 %); ahead: bracket "+7 pts".  b = [exception, mtg, bought, forty, week, p28, up, twenty-eight, seven]
export const Mtg06: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bE, bM, bBo, b40, bWk, bP, bUp, b28, b7] = b; const PX = 430, PY = 360, y0 = 660, sc = 13;
  const n40 = Math.round(t >= b40 + 0.2 ? SRC.crash.mtg.buys : lerp(0, SRC.crash.mtg.buys, rp(t, bBo, b40 + 0.2 - bBo, EIO)));
  const gS = rp(t, bP + 0.3, 0.7, EIO), gM = rp(t, bUp, b28 - bUp + 0.05, EIO); const hS = K.mtg.sp * sc * gS, hM = K.mtg.up * sc * gM;
  const fly = rp(t, bE, bM - bE, EIO); const fx = lerp(1300, PX, fly), fy = lerp(560, PY, fly) - Math.sin(fly * Math.PI) * 120;
  return <Svg>
    {/* the crowd, one exception */}
    <TickRing x={1300} y={560} r={185} t={t} n={72} major={6} c={W(0.35)} o={1 - rp(t, bP - 0.4, 0.5)} e={rp(t, 0, 0.6)} />
    <Phy x={1300} y={560} r={150} n={120} t={t} c={W(0.5)} dot={4} o={1 - rp(t, bP - 0.4, 0.5)} jit={1} />
    {t >= bE && t < bM && <Pulse x={1300} y={560} t={t} at={bE} c={POS} R={260} n={2} />}
    {t >= bE && t < bM + 0.3 && <circle cx={fx} cy={fy} r={12} fill={POS} />}
    <PillS x={1300} y={780} s="one exception" size={34} k={spr(t, bE) * (1 - rp(t, bP - 0.4, 0.3))} t={t} />
    {t >= bM - 0.05 && t < bM + 0.25 && <rect x={0} y={0} width={1920} height={1080} fill="#fff" opacity={0.35 * (1 - rp(t, bM, 0.25))} />}
    <PhotoRing t={t} slug="marjorie-taylor-greene" name="Marjorie Taylor Greene" x={PX} y={PY} r={150} at={bM} c={POS} pill={false} />
    <PillS x={PX} y={630} s="Marjorie Taylor Greene" size={32} k={spr(t, bM + 0.1)} t={t} />
    {t >= bM && <Rings x={PX} y={PY} t={t} at={bM} c={POS} R={260} n={2} />}
    {/* 40 buys */}
    {Array.from({ length: n40 }, (_, i) => { const a = -Math.PI / 2 + (i / 40) * Math.PI * 2 + t * 0.15; return <circle key={i} cx={PX + Math.cos(a) * 205} cy={PY + Math.sin(a) * 205} r={6} fill={POS} />; })}
    {t >= bBo && <g><Big x={PX} y={740} s={`${n40} buys`} size={64} c={POS} /></g>}
    <PillS x={PX} y={820} s={K.mtg.window} size={34} k={spr(t, bWk)} t={t} />
    {/* bars to scale */}
    <g opacity={rp(t, bP - 0.3, 0.4)}>
      <line x1={900} x2={1440} y1={y0} y2={y0} stroke={W(0.6)} strokeWidth={2} />
      <Lb x={890} y={y0 + 10} s="0%" size={30} c={W(0.7)} a="end" />
    </g>
    <PillS x={1165} y={y0 + 140} s="3 months later" size={34} k={spr(t, bP)} t={t} />
    {t >= bP && t < bP + 1 && <Pulse x={1230} y={y0} t={t} at={bP} c={POS} R={320} n={2} />}
    {gS > 0 && <g><rect x={1190} y={y0 - hS} width={140} height={hS} rx={4} fill={GOLD} fillOpacity={0.16} stroke={GOLD} strokeWidth={2.4} />
      <Big x={1260} y={y0 - hS - 26} s={sp(t >= bP + 1 ? K.mtg.sp : Math.round(K.mtg.sp * gS * 10) / 10)} size={56} c={GOLD} />
      <Lb x={1260} y={y0 + 50} s="S&P 500" size={30} c={GOLD} /></g>}
    {gM > 0 && <g><rect x={1000} y={y0 - hM} width={140} height={hM} rx={4} fill={POS} fillOpacity={0.18} stroke={POS} strokeWidth={2.6} />
      <Big x={1070} y={y0 - hM - 26} s={sp(t >= b28 ? K.mtg.up : Math.round(K.mtg.up * gM))} size={84} c={POS} />
      <Lb x={1070} y={y0 + 50} s="her 40 buys" size={30} c={W(0.85)} /></g>}
    {t >= b28 && <Halo x={1070} y={y0 - hM - 50} t={t} at={b28} c={POS} r0={120} R={130} />}
    {t >= b7 && <line x1={1140} x2={1190} y1={y0 - hM} y2={y0 - hM} stroke={POS} strokeWidth={1.6} strokeDasharray="4 6" opacity={rp(t, b7, 0.3)} />}
    <Bracket x={1400} y1={y0 - hM} y2={y0 - hS} t={t} at={b7} s={`+${K.mtg.ahead} pts`} size={40} />
  </Svg>;
};

// ── why · TENSION: a dashed neutral "why" ring, struck on "tell"; dates: a DATE | PRICE | WHY table (cells neutral, WHY column empty + struck) + "dates ✓" "prices ✓".
// b = [can't, tell, traded, dates, dates-word, prices]
export const Why06: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bC, bTl, bTr, bD, bDw, bPr] = b; const mv = rp(t, bD - 0.2, 0.7, EIO); const RX = lerp(960, 300, mv), RY = lerp(420, 240, mv), RS = lerp(1, 0.55, mv);
  const cols = [{ k: "DATE", x: 700 }, { k: "PRICE", x: 1060 }, { k: "WHY", x: 1420 }]; const TY = 330;
  return <Svg>
    <g transform={`translate(${RX},${RY}) scale(${RS})`}>
      <circle r={200} fill="rgba(4,9,13,0.4)" stroke={W(0.55)} strokeWidth={2.2} strokeDasharray="10 12" transform={`rotate(${t * 18})`} opacity={rp(t, 0, 0.4)} />
      <TickRing x={0} y={0} r={232} t={t} n={60} major={5} c={W(0.35)} e={rp(t, 0, 0.7)} />
      <text y={30} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={96} fontWeight={300} opacity={rp(t, 0.1, 0.4)}>why</text>
      <Strike x={0} y={0} w={260} t={t} at={bTl} />
    </g>
    {t >= bC && t < bC + 1.2 && <Pulse x={960} y={420} t={t} at={bC} c={W(0.7)} R={360} n={2} />}
    {/* scattered trade dots (positions only) on "traded", fading into the table */}
    <Phy x={960} y={760} r={110} n={70} t={t} e={rp(t, bTr, 0.6)} c={W(0.45)} dot={3.5} o={1 - mv} jit={1} />
    {/* the table */}
    {cols.map((c, i) => { const k = spr(t, bD + 0.4 + i * 0.15); if (k <= 0) return null; const why = i === 2;
      return <g key={c.k} opacity={c01(k)}>
        <Lb x={c.x} y={TY} s={c.k} size={34} c={why ? NEG : "#fff"} />
        {Array.from({ length: 6 }, (_, r) => { const e = rp(t, bD + 0.3 + r * 0.08 + i * 0.1, 0.3); return <rect key={r} x={c.x - 150} y={TY + 30 + r * 70} width={300 * e} height={52} rx={8}
          fill={why ? "none" : "rgba(255,255,255,0.05)"} stroke={why ? NEG : W(0.4)} strokeOpacity={why ? 0.6 : 1} strokeWidth={1.6} strokeDasharray={why ? "6 8" : undefined} />; })}
      </g>; })}
    {t >= bD && <Strike x={1420} y={TY - 10} w={150} t={t} at={bPr + 0.4} />}
    {t >= bDw && <g><Ck x={620} y={TY + 490} e={spr(t, bDw)} /><LbS x={655} y={TY + 501} s="dates" size={34} c={POS} a="start" k={spr(t, bDw)} t={t} /></g>}
    {t >= bPr && <g><Ck x={980} y={TY + 490} e={spr(t, bPr)} /><LbS x={1015} y={TY + 501} s="prices" size={34} c={POS} a="start" k={spr(t, bPr)} t={t} /></g>}
    {t >= bDw && <Pulse x={700} y={TY + 200} t={t} at={bDw} c={POS} R={200} n={1} />}
  </Svg>;
};

// ── app · Congress (dim Capitol) and everyone else (a dot crowd) both link into ONE phone (a brokerage app) that glows on "app".  b = [Congress, traded, everyone, else, app]
export const App06: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bCg, bTr, bEv, bEl, bAp] = b;
  return <Svg>
    <Capitol t={t} x={420} y={560} s={0.55} e={rp(t, 0, 1.1)} o={0.75} />
    <PillS x={420} y={720} s="Congress" size={36} k={spr(t, bCg)} t={t} />
    <Phone x={960} y={420} t={t} e={spr(t, 0.2)} glow={rp(t, bAp, 0.4)} />
    <Phy x={1500} y={460} r={150} n={110} t={t} e={rp(t, bEv - 0.1, 0.7)} c={W(0.6)} dot={4} jit={1.2} />
    <PillS x={1500} y={720} s="everyone else" size={36} k={spr(t, bEl - 0.2)} t={t} />
    <Link x1={600} y1={440} x2={840} y2={420} t={t} at={bTr} d={0.5} c="#fff" bend={-0.15} />
    <Link x1={1340} y1={440} x2={1080} y2={420} t={t} at={bEl} d={0.5} c="#fff" bend={0.15} />
    <PillS x={960} y={720} s="brokerage app" size={40} k={spr(t, bAp)} t={t} />
    {t >= bAp && <><Rings x={960} y={420} t={t} at={bAp} c={POS} R={320} n={2} /><Pulse x={960} y={420} t={t} at={bAp} c={POS} R={260} n={2} /></>}
    {t >= bTr && <Pulse x={420} y={460} t={t} at={bTr} c="#fff" R={200} n={1} />}
  </Svg>;
};

// ── hook · RISER: "?" + a jittering noise field; "signal" probes it; yes SWELL: dots in the field align into a mint ring; "amounts" → an AMOUNT cell lights mint.
// b = [signal, yes, hiding, amounts]
export const Hook06: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bSg, bY, bH, bA] = b; const NX = 1330, NY = 400; const al = rp(t, bY, 1.0, EIO);
  return <Svg>
    <QMark t={t} at={0} x={560} y={420} size={320} fs={false} />
    {Array.from({ length: 160 }, (_, i) => { const a = i * GA; const rr = 200 * Math.sqrt((i + 0.5) / 160); const sig = i % 4 === 0;
      const px = NX + Math.cos(a) * rr + Math.sin(t * 11 + i * 1.3) * 5, py = NY + Math.sin(a) * rr + Math.cos(t * 10 + i * 2.1) * 5;
      const ra = (i / 160) * Math.PI * 2 + t * 0.3; const qx = NX + Math.cos(ra) * 150, qy = NY + Math.sin(ra) * 150;
      return <circle key={i} cx={sig ? lerp(px, qx, al) : px} cy={sig ? lerp(py, qy, al) : py} r={sig && al > 0.5 ? 5.5 : 3.5} fill={sig && al > 0.3 ? POS : W(0.5)} opacity={rp(t, i * 0.004, 0.3)} />; })}
    {t >= bSg && <circle cx={NX} cy={NY} r={150} fill="none" stroke={W(0.6)} strokeWidth={1.6} strokeDasharray="4 10" opacity={rp(t, bSg, 0.3) * (1 - al)} transform={`rotate(${t * 40},${NX},${NY})`} />}
    <PillS x={NX} y={160} s="signal?" size={36} k={spr(t, bSg)} t={t} />
    {t >= bY && <><Rings x={NX} y={NY} t={t} at={bY} c={POS} R={360} n={3} /><Pulse x={NX} y={NY} t={t} at={bY} c={POS} R={260} n={2} /></>}
    {/* the AMOUNT cell (hand-off to round 5) */}
    {t >= bH - 0.3 && (() => { const k = spr(t, bH - 0.3); const lit = rp(t, bA, 0.4); return <g transform={`translate(${NX},${740}) scale(${k})`}>
      <rect x={-260} y={-40} width={520} height={80} rx={12} fill={POS} fillOpacity={0.05 + 0.15 * lit} stroke={lit > 0.5 ? POS : W(0.6)} strokeWidth={2.4} />
      <text x={-230} y={11} fill={W(0.6)} fontFamily={display} fontSize={30} letterSpacing="0.08em">AMOUNT</text>
      <text x={230} y={12} textAnchor="end" fill={lit > 0.5 ? POS : "#fff"} fontFamily={display} fontSize={38}>$ ? ? ?</text>
    </g>; })()}
    <PillS x={560} y={820} s="the amounts" size={44} bg={POS} k={spr(t, bA)} t={t} />
    {t >= bA && <Halo x={NX} y={740} t={t} at={bA} c={POS} r0={280} R={120} />}
  </Svg>;
};

export { arc, Filing };
