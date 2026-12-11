// EXITS v1 · 08_split — which kind wins? Sell into strength (mint, the hero arc) vs into weakness (coral, the mirrored drop arc);
// the six families as two dotted lattices filling dot by dot (6/6 · 6/6 · 14/15 | 4/30 · 0/5 · 0/3); pooled +0.38% vs −0.34% with the
// per-year lollipops (SRC); the honest asterisk; fresh data; the per-year polar rose of selling weakness (shared with 09) → 2020.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, Glow, path, dr, count, TickRing, StretchArc, W, rp, lerp, c01, rng, EIO, GOLD } from "../motifs";
import { SRC } from "../data";
import { fmtP, Shock2, Ring2 } from "./07";

// ───────── weak · the mirrored drop arc (coral): the price falls, the breakdown sell dot fires AFTER the drop, the bounce tail drawn faint.
export const DropArc: React.FC<{ x?: number; y?: number; w?: number; h?: number; t: number; e?: number; sell?: number; back?: number }> = ({ x = 960, y = 420, w = 900, h = 360, t, e = 1, sell = 1, back = 0 }) => {
  const N = 90, R = rng(11); const dn = Array.from({ length: N + 1 }, (_, i) => { const u = i / N; return [lerp(-w / 2, w * 0.18, u), -h * 0.3 + Math.pow(u, 1.8) * h * 0.85 + (R() - 0.5) * 14] as const; });
  const low = dn[N]; const tail = Array.from({ length: 31 }, (_, i) => { const u = i / 30; return [low[0] + u * w * 0.32, low[1] - Math.sin(u * Math.PI * 0.5) * h * 0.22 - (i % 3) * 3] as const; });
  const s = rp(t, sell, 0.4);
  return <g transform={`translate(${x},${y})`}>
    <Glow d={path(dn)} c={NEG} sw={2.6} e={e} />
    {back > 0 && dr(path(tail), back, W(0.45), 2)}
    {s > 0 && <g transform={`translate(${low[0]},${low[1]})`} opacity={s}>
      {[0, 1, 2].map((k) => { const ph = ((t - sell) * 0.6 + k / 3) % 1; return <circle key={k} r={18 + ph * 110} fill="none" stroke={NEG} strokeOpacity={0.4 * (1 - ph)} strokeWidth={1.8} />; })}
      <circle r={13} fill={NEG} /><line x1={0} y1={26} x2={0} y2={120} stroke={NEG} strokeWidth={1.5} strokeDasharray="3 6" />
    </g>}
  </g>;
};

// ───────── str / weak · the hero arc alone (str), then both arcs mirrored (weak). mode 0 = strength only, 1 = both.  b = [sell dot]
export const TwoArcs: React.FC<{ t: number; mode: 0 | 1; b: [number] }> = ({ t, mode, b }) => {
  const k = mode ? 1 : 0;
  return <Svg>
    <line x1={960} x2={960} y1={120} y2={820} stroke={W(0.25 * k)} strokeDasharray="4 10" />
    <g opacity={mode ? 0.55 : 1}><StretchArc x={mode ? 500 : 900} y={mode ? 520 : 560} w={mode ? 620 : 1000} h={mode ? 300 : 420} t={mode ? t + 9 : t} e={mode ? 1 : rp(t, 0, Math.max(0.6, b[0] - 0.1), EIO)} sell={mode ? 0 : b[0]} back={mode ? 1 : rp(t, b[0] + 0.5, 1.2)} /></g>
    <Pill x={mode ? 500 : 960} y={860} s="sell into strength" bg={POS} size={mode ? 28 : 32} o={mode ? 0.7 : rp(t, b[0], 0.4)} />
    {mode === 1 && <><DropArc x={1400} y={330} w={620} h={300} t={t} e={rp(t, 0, Math.max(0.6, b[0] - 0.1), EIO)} sell={b[0]} back={rp(t, b[0] + 0.5, 1.2)} />
      <Pill x={1420} y={860} s="sell into weakness" bg={NEG} size={32} o={rp(t, b[0], 0.4)} /></>}
  </Svg>;
};

// ───────── exs / exw · three indicator glyphs in tick rings, appearing on their names. side "str" (RSI · stochastic 80 · Bollinger) or "weak"
// (below an average · crossovers · new 20-day / 52-week lows). b = three beats (+ optional 4th beat for "52-week").
export const Trio: React.FC<{ t: number; side: "str" | "weak"; b: number[] }> = ({ t, side, b }) => {
  const col = side === "str" ? POS : NEG; const xs = [400, 960, 1520], cy = 430, R = 190;
  const labels = side === "str" ? ["RSI overbought", "stochastic > 80", "Bollinger upper"] : ["below the average", "crossovers", "new lows"];
  const glyph = (i: number, e: number, tt: number) => {
    const N = 60; const lin = (f: (u: number) => number) => path(Array.from({ length: N + 1 }, (_, k) => { const u = k / N; return [lerp(-140, 140, u), f(u)] as const; }));
    if (side === "str") {
      if (i === 0) { const a = lerp(-170, -35, rp(tt, 0.2, 1.0, EIO)) * Math.PI / 180; return <g opacity={e}>
        <path d="M-140,40 A140,140 0 0 1 140,40" fill="none" stroke={W(0.5)} strokeWidth={2} />
        <path d={`M${140 * Math.cos(-0.7)},${40 + 140 * Math.sin(-0.7)} A140,140 0 0 1 140,40`} fill="none" stroke={col} strokeWidth={8} strokeOpacity={0.8} />
        {Array.from({ length: 11 }, (_, k) => { const aa = Math.PI + (k / 10) * Math.PI; return <line key={k} x1={Math.cos(aa) * 150} y1={40 + Math.sin(aa) * 150} x2={Math.cos(aa) * 164} y2={40 + Math.sin(aa) * 164} stroke={W(0.6)} />; })}
        <line x1={0} y1={40} x2={Math.cos(a) * 120} y2={40 + Math.sin(a) * 120} stroke="#fff" strokeWidth={4} strokeLinecap="round" /><circle cy={40} r={9} fill="#fff" />
        <Lb x={-150} y={84} s="0" size={26} /><Lb x={150} y={84} s="100" size={26} />
      </g>; }
      if (i === 1) { const y80 = -60; const p = rp(tt, 0.1, 1.2, EIO); return <g opacity={e}>
        <line x1={-150} x2={150} y1={y80} y2={y80} stroke={GOLD} strokeWidth={2} strokeDasharray="5 7" /><Lb x={-150} y={y80 - 14} s="80" size={28} c={GOLD} a="start" />
        {dr(lin((u) => 60 - Math.sin(u * Math.PI * 2.2) * 50 - u * 110), p, "#fff", 2.6)}
        {p > 0.95 && <><circle cx={140} cy={60 - Math.sin(2.2 * Math.PI * 2 / 2) * 0 - Math.sin(Math.PI * 2.2) * 50 - 110} r={10} fill={col} /></>}
      </g>; }
      const p = rp(tt, 0.1, 1.2, EIO); const mid = (u: number) => 30 - u * 60 + Math.sin(u * 5) * 10; return <g opacity={e}>
        {dr(lin((u) => mid(u) - 55), 1, W(0.6), 1.6, { strokeDasharray: "4 6" })}{dr(lin((u) => mid(u) + 55), 1, W(0.6), 1.6, { strokeDasharray: "4 6" })}{dr(lin(mid), 1, W(0.35), 1.4)}
        {dr(lin((u) => mid(u) + Math.sin(u * 13) * 22 - Math.pow(u, 6) * 120), p, "#fff", 2.6)}
        {p > 0.95 && <circle cx={140} cy={mid(1) + Math.sin(13) * 22 - 120} r={10} fill={col} />}
      </g>;
    }
    const p = rp(tt, 0.1, 1.2, EIO);
    if (i === 0) { const ma = (u: number) => -20 + u * 20; const px = (u: number) => -70 + Math.sin(u * 7) * 18 + Math.pow(u, 2) * 150; return <g opacity={e}>
      {dr(lin(ma), 1, GOLD, 2.4)}{dr(lin(px), p, "#fff", 2.6)}{p > 0.95 && <circle cx={140} cy={px(1)} r={10} fill={col} />}</g>; }
    if (i === 1) { const f = (u: number) => -60 + Math.pow(u, 1.6) * 140; const s = (u: number) => 10 - u * 20; return <g opacity={e}>
      {dr(lin(s), p, "#C9C2F2", 2.4)}{dr(lin(f), p, GOLD, 2.4)}{p > 0.6 && <circle cx={lerp(-140, 140, Math.pow(70 / 140, 1 / 1.6) * 0.92)} cy={s(Math.pow(70 / 140, 1 / 1.6) * 0.92)} r={10} fill={col} />}</g>; }
    const lo = 70, hi = -90; const px = (u: number) => -10 + Math.sin(u * 9) * 45 + (u > 0.85 ? (u - 0.85) * 700 : 0) - 0; const l2 = rp(tt, (b[3] ?? 99) - (b[2] ?? 0), 0.4);
    return <g opacity={e}>
      <line x1={-150} x2={150} y1={lo} y2={lo} stroke={GOLD} strokeWidth={2} strokeDasharray="5 7" /><line x1={-150} x2={150} y1={hi} y2={hi} stroke={W(0.4)} strokeWidth={1.5} strokeDasharray="5 7" />
      {dr(lin((u) => Math.min(lo + 40, px(u))), p, "#fff", 2.6)}{p > 0.95 && <circle cx={lerp(-140, 140, 0.88)} cy={lo} r={10} fill={col} />}
      <Lb x={-150} y={lo + 44} s="20-day" size={26} c={GOLD} a="start" o={rp(tt, 0.3, 0.4)} /><Lb x={150} y={lo + 44} s="52-week" size={26} c={GOLD} a="end" o={l2} />
    </g>;
  };
  return <Svg>
    {xs.map((x, i) => { const e = rp(t, b[i], 0.45); const tt = t - b[i]; return <g key={i} opacity={e}>
      <TickRing x={x} y={cy} r={R} t={t} n={72} major={6} c={col} o={0.45} spin={i % 2 ? -3 : 3} e={rp(t, b[i], 0.8)} />
      <g transform={`translate(${x},${cy})`}>{glyph(i, 1, tt)}</g>
      <Pill x={x} y={cy + R + 80} s={labels[i]} size={28} />
    </g>; })}
  </Svg>;
};

// ───────── bb…kel · the two camps as dotted lattices: each family is a row of dots (exact counts), the ones that beat random fill in.
// on[i] = row starts filling, land[i] = denominator spoken (fill complete + fraction shown).
const FAM = [
  { nm: "Bollinger", k: SRC.strength.bollinger, s: 0 }, { nm: "Stochastic", k: SRC.strength.stochastic, s: 0 }, { nm: "RSI", k: SRC.strength.rsi, s: 0 },
  { nm: "MA crossovers", k: SRC.weakness.maCross, s: 1 }, { nm: "Donchian", k: SRC.weakness.donchian, s: 1 }, { nm: "Keltner", k: SRC.weakness.keltner, s: 1 },
] as const;
export const Camps: React.FC<{ t: number; on: number[]; land: number[]; out?: number }> = ({ t, on, land, out = 99 }) => {
  const ys = [340, 530, 720]; const cur = on.reduce((a, x, i) => (t >= x ? i : a), -1); const mg = rp(t, out, 0.9, EIO);
  return <Svg>
    <defs><pattern id="cp-lat" width={30} height={30} patternUnits="userSpaceOnUse"><circle cx={15} cy={15} r={1.2} fill="#fff" fillOpacity={0.14} /></pattern></defs>
    <rect x={100} y={200} width={800} height={600} fill="url(#cp-lat)" opacity={1 - mg} />
    <rect x={1020} y={200} width={800} height={600} fill="url(#cp-lat)" opacity={1 - mg} />
    <line x1={960} x2={960} y1={150} y2={820} stroke={W(0.25)} strokeDasharray="4 10" />
    <Pill x={500} y={150} s="into strength" bg={POS} size={30} o={rp(t, 0, 0.4)} />
    <Pill x={1420} y={150} s="into weakness" bg={NEG} size={30} o={rp(t, on[3] - 0.2, 0.4)} />
    {FAM.map((f, i) => { const e = rp(t, on[i], 0.4); if (e <= 0) return null; const [hit, n] = f.k; const col = f.s ? NEG : POS; const X0 = f.s ? 1040 : 120; const sp = n > 15 ? 25 : 46; const y = ys[i % 3];
      const fill = Math.floor(count(t, on[i] + 0.3, Math.max(0.3, land[i] - on[i] - 0.3), hit + 0.999)); const shown = Math.ceil(n * rp(t, on[i], 0.5));
      const dim = cur === i ? 1 : 0.62; const L = t >= land[i];
      const cx = f.s ? 1420 : 500, cyM = 470;
      return <g key={i} opacity={e * dim}>
        <Lb x={X0} y={y - 46} s={f.nm} a="start" size={32} c="#fff" o={1 - mg} />
        {L && <Big x={X0 + 760} y={y - 34} s={`${hit} / ${n}`} size={60} c={col} a="end" o={rp(t, land[i], 0.3) * (1 - mg)} />}
        {Array.from({ length: shown }, (_, k) => { const on2 = k < Math.min(hit, fill); const px = X0 + 14 + k * sp, py = y + 14;
          const gx = cx + Math.cos(k * 2.4 + i) * (40 + k * 2.2) * 1.4, gy = cyM + Math.sin(k * 2.4 + i) * (40 + k * 2.2);
          return <circle key={k} cx={lerp(px, gx, mg)} cy={lerp(py, gy, mg)} r={n > 15 ? 8 : 12} fill={on2 ? col : "none"} stroke={col} strokeWidth={2} strokeOpacity={on2 ? 1 : 0.55} />; })}
        {cur === i && !L && <Ring2 t={t} x={X0 + 14 + Math.max(0, Math.min(hit, fill) - 1) * sp} y={y + 14} r={16} c={col} />}
      </g>; })}
  </Svg>;
};

// ───────── pool · two tick rings: +0.38% (36 rules, ~5 weeks, 7 of 9 years) | −0.34% (53 rules, 7 of 9 negative), with SRC per-year lollipops.
// b = { plus0, plusLand, rules36, weeks, yrs, yrsLand, minus0, minusLand, r53, neg, negLand, hit }
export type PoolB = { plus0: number; plusLand: number; rules36: number; weeks: number; yrs: number; yrsLand: number; minus0: number; minusLand: number; r53: number; neg: number; negLand: number; hit: number };
export const Lolli9: React.FC<{ t: number; x0: number; vals: readonly number[]; at: number; hlSign: 1 | -1; hl: number; base?: number; k?: number }> = ({ t, x0, vals, at, hlSign, hl, base = 700, k = 70 }) => <g>
  <line x1={x0 - 20} x2={x0 + 8 * 88 + 20} y1={base} y2={base} stroke={W(0.45)} strokeWidth={1.5} opacity={rp(t, at, 0.4)} />
  {vals.map((v, i) => { const e = rp(t, at + i * 0.08, 0.5, EIO); const x = x0 + i * 88; const y = base - v * k * e; const col = v >= 0 ? POS : NEG; const lit = t >= hl && Math.sign(v) === hlSign;
    return <g key={i} opacity={rp(t, at + i * 0.08, 0.3)}>
      <line x1={x} x2={x} y1={base} y2={y} stroke={col} strokeWidth={3} />
      <circle cx={x} cy={y} r={lit ? 11 : 8} fill={col} />
      {lit && <circle cx={x} cy={y} r={20} fill="none" stroke={col} strokeOpacity={0.6} strokeWidth={1.5} />}
      <Lb x={x} y={866} s={`${SRC.yearsX[i]}`} size={26} o={0.8} />
    </g>; })}
</g>;
export const Pooled: React.FC<{ t: number; b: PoolB }> = ({ t, b }) => {
  const P = SRC.pooled; const vP = count(t, b.plus0, b.plusLand - b.plus0, P.strength.v); const vN = count(t, b.minus0, b.minusLand - b.minus0, P.weakness.v);
  const L = { x: 300, y: 300 }, Rr = { x: 1620, y: 300 }; const eR = rp(t, b.minus0 - 1.4, 0.6);
  return <Svg>
    <line x1={960} x2={960} y1={150} y2={820} stroke={W(0.25)} strokeDasharray="4 10" />
    {/* strength */}
    <TickRing x={L.x} y={L.y} r={180} t={t} n={90} major={9} c={POS} o={0.6} e={rp(t, 0, 0.8)} />
    <Big x={L.x} y={L.y + 34} s={fmtP(vP, 2)} size={88} c={POS} o={rp(t, b.plus0 - 0.2, 0.3)} />
    <Pill x={L.x} y={L.y - 70} s="into strength" bg={POS} size={26} o={rp(t, 0, 0.4)} />
    <Pill x={700} y={240} s={`${P.strength.rules} rules`} size={30} o={rp(t, b.rules36, 0.3)} />
    <Pill x={700} y={320} s={`~${P.strength.holdWeeks} weeks`} size={30} o={rp(t, b.weeks, 0.3)} />
    <Pill x={700} y={400} s={`${P.strength.posYears} of ${P.strength.of} years`} bg={POS} size={30} o={rp(t, b.yrsLand, 0.3)} />
    <Lolli9 t={t} x0={130} vals={SRC.strengthByYear} at={b.yrs} hlSign={1} hl={b.yrsLand} />
    <Shock2 t={t} at={b.hit} x={L.x} y={L.y} c={POS} R={360} />
    {/* weakness */}
    <g opacity={eR}>
      <TickRing x={Rr.x} y={Rr.y} r={180} t={t} n={90} major={9} c={NEG} o={0.6} spin={-4} e={rp(t, b.minus0 - 1.4, 0.8)} />
      <Big x={Rr.x} y={Rr.y + 34} s={fmtP(vN, 2)} size={88} c={NEG} o={rp(t, b.minus0 - 0.2, 0.3)} />
      <Pill x={Rr.x} y={Rr.y - 70} s="into weakness" bg={NEG} size={26} />
      <Pill x={1220} y={240} s={`${P.weakness.rules} rules`} size={30} o={rp(t, b.r53, 0.3)} />
      <Pill x={1220} y={400} s={`${P.weakness.negYears} of ${P.weakness.of} negative`} bg={NEG} size={30} o={rp(t, b.negLand, 0.3)} />
      <Lolli9 t={t} x0={1080} vals={SRC.weaknessByYear} at={b.neg} hlSign={-1} hl={b.negLand} />
    </g>
  </Svg>;
};

// ───────── honest · a thin gold asterisk (6 spokes, rotating, inside a tick ring); "found after looking" on "after".  b = [after]
export const Asterisk: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const e = rp(t, 0, 0.8, EIO); const rot = t * 8;
  return <Svg>
    <TickRing x={960} y={430} r={300} t={t} n={120} major={10} c={GOLD} o={0.45} e={e} />
    <g transform={`translate(960,430) rotate(${rot})`}>{[0, 1, 2, 3, 4, 5].map((k) => { const a = (k / 6) * Math.PI * 2; return <g key={k}>{Glow({ d: `M0,0 L${Math.cos(a) * 220 * e},${Math.sin(a) * 220 * e}`, c: GOLD, sw: 3 })}</g>; })}
      <circle r={30} fill="rgba(4,9,13,0.7)" stroke={GOLD} strokeWidth={2.5} /></g>
    <Pill x={960} y={840} s="found after looking" size={32} o={rp(t, b[0], 0.4)} />
  </Svg>;
};

// ───────── fresh · a dotted lattice of the data already seen (2018 → 2026, grey), the "today" line, then fresh hollow dots appear beyond it.
// b = [fresh (dots appear), counts (check ring)]
export const Fresh: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const X0 = 160, Xm = 1160, X1 = 1760, Y0 = 220, rows = 12, S = 44; const cols = Math.round((Xm - X0) / S); const fc = Math.round((X1 - Xm) / S);
  const fr = rp(t, b[0], 1.4, (x) => x); const ck = rp(t, b[1], 0.5);
  return <Svg>
    {Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, k) => <circle key={`${r}-${k}`} cx={X0 + k * S + S / 2} cy={Y0 + r * S} r={4} fill={W(0.55)} opacity={rp(t, (k + r) * 0.012, 0.3)} />))}
    <Lb x={X0 + S / 2} y={Y0 + rows * S + 40} s={`${SRC.years[0]}`} size={30} a="start" />
    <Lb x={Xm - S / 2} y={Y0 + rows * S + 40} s={`${SRC.years[1]}`} size={30} a="end" />
    <Pill x={(X0 + Xm) / 2} y={Y0 - 60} s="seen" size={28} o={rp(t, 0.3, 0.4)} />
    <line x1={Xm + 10} x2={Xm + 10} y1={Y0 - 40} y2={Y0 + rows * S} stroke={GOLD} strokeWidth={2} strokeDasharray="6 8" />
    {Array.from({ length: rows }, (_, r) => Array.from({ length: fc }, (_, k) => { const o = c01(fr * fc - k); return o > 0 ? <circle key={`f${r}-${k}`} cx={Xm + 30 + k * S + S / 2} cy={Y0 + r * S} r={5} fill="none" stroke={POS} strokeWidth={2} opacity={o} /> : null; }))}
    <Pill x={(Xm + X1) / 2 + 20} y={Y0 - 60} s="fresh data" bg={POS} size={28} o={rp(t, b[0], 0.4)} />
    <g opacity={ck}><circle cx={(Xm + X1) / 2 + 20} cy={Y0 + rows * S / 2 - 20} r={130} fill="rgba(4,9,13,0.6)" stroke={POS} strokeWidth={2.5} strokeDasharray="8 8" transform={`rotate(${t * 20} ${(Xm + X1) / 2 + 20} ${Y0 + rows * S / 2 - 20})`} />
      <path d={`M${(Xm + X1) / 2 - 30},${Y0 + rows * S / 2 - 20} l36,36 l64,-72`} fill="none" stroke={POS} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${ck} 1`} /></g>
  </Svg>;
};

// ───────── q/covid (08) and the first beats of 09 · the polar rose of selling into weakness per year (SRC.weaknessByYear): zero = dashed circle,
// spokes outward (positive, mint) or inward (negative, coral). `focus` = [[yearIndex, at]…] brightens a spoke + rings; `big` = left counter.
export const ROSE = { cx: 1180, cy: 470, r0: 210, k: 72 };
type Big9 = { i: number; from: number; land: number };
export const Rose9: React.FC<{ t: number; draw?: number; focus?: [number, number][]; bigs?: Big9[]; tag?: { s: string; at: number; i: number; bg?: string }; drop?: number; shock?: [number, string][] }> =
  ({ t, draw = 0, focus = [], bigs = [], tag, drop = -1, shock = [] }) => {
  const { cx, cy, r0, k } = ROSE; const V = SRC.weaknessByYear; const ang = (i: number) => -Math.PI / 2 + (i / 9) * Math.PI * 2;
  const cur = focus.reduce((a, [i, at]) => (t >= at ? i : a), -1); const dropE = drop < 0 ? 1 : rp(t, drop, 0.6, EIO);
  const big = bigs.reduce<Big9 | undefined>((a, x) => (t >= x.from - 0.05 ? x : a), undefined);
  return <Svg>
    <TickRing x={cx} y={cy} r={r0 + 170} t={t} n={108} major={12} o={0.35} e={rp(t, draw, 1)} spin={2} />
    <circle cx={cx} cy={cy} r={r0} fill="none" stroke={W(0.55)} strokeWidth={1.5} strokeDasharray="4 7" />
    {[-1, 1].map((g) => <circle key={g} cx={cx} cy={cy} r={r0 + g * k} fill="none" stroke={W(0.1)} />)}
    {V.map((v, i) => { const a = ang(i); const isPos = v > 0; const grow = rp(t, draw + 0.1 + i * 0.07, 0.6, EIO); const rr = r0 + v * k * grow; const col = isPos ? POS : NEG;
      const f = cur === i; const was = focus.some(([j, at]) => j === i && t >= at); const o = isPos ? 1 : lerp(0.3, 1, dropE);
      const lx = cx + Math.cos(a) * (r0 + 215), ly = cy + Math.sin(a) * (r0 + 215) + 10;
      return <g key={i} opacity={rp(t, draw + i * 0.07, 0.3)}>
        <g opacity={o}>
          <line x1={cx + Math.cos(a) * r0} y1={cy + Math.sin(a) * r0} x2={cx + Math.cos(a) * rr} y2={cy + Math.sin(a) * rr} stroke={col} strokeWidth={f ? 6 : was ? 4 : 3} strokeLinecap="round" />
          <circle cx={cx + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr} r={f ? 12 : 8} fill={col} />
          {f && <Ring2 t={t} x={cx + Math.cos(a) * rr} y={cy + Math.sin(a) * rr} r={20} c={col} />}
        </g>
        <Lb x={lx} y={ly} s={`${SRC.yearsX[i]}`} size={f ? 36 : 27} c={f ? "#fff" : C.text2} w={f ? 500 : 400} />
      </g>; })}
    {big && (() => { const v = V[big.i]; const x = count(t, big.from, big.land - big.from, v); const col = v > 0 ? POS : NEG;
      return <g key={big.i} opacity={rp(t, big.from - 0.05, 0.3)}><Big x={400} y={510} s={fmtP(x, 2)} size={120} c={col} /><Lb x={400} y={580} s={`${SRC.yearsX[big.i]} · per trade`} size={30} /></g>; })()}
    {tag && <Pill x={400} y={360} s={tag.s} bg={tag.bg ?? "#fff"} size={34} o={rp(t, tag.at, 0.4) * (cur === -1 || cur === tag.i ? 1 : 0)} />}
    {shock.map(([s, c2], j) => <Shock2 key={j} t={t} at={s} x={cx} y={cy} c={c2} R={460} />)}
  </Svg>;
};
