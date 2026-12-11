// EXITS v1 · 07_verdict — the fair result: 81/152 → 53% (a coin) → +0.03% = $3 per $10,000 → Holm (1979) → 0;
// the famous four as a dot-whisker plot (±2 SE noise bands, unlabeled widths) → death cross vs the die → López de Prado → trial fan (√n band)
// → the die rolls → flatline → 152 dots sort and split in two (mint / coral).
// Helpers shared with figs/08 and figs/09 are exported (fmtP, Shock2, Ring2, Coin).
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, Glow, path, dr, count, TickRing, Die, CrossRing, Bars152, W, rp, lerp, c01, rng, EIO, EZ, GOLD } from "../motifs";
import { SRC } from "../data";

/** Signed percent with a true minus: fmtP(-0.8, 1) → "−0.8%". `pct=false` drops the "%". */
export const fmtP = (v: number, d: number, pct = true) => `${v > 0.00001 ? "+" : v < -0.00001 ? "−" : ""}${Math.abs(v).toFixed(d)}${pct ? "%" : ""}`;
export const sgn = (v: number, d: number) => fmtP(v, d, false);

/** Hard-hit shock: flash disk + 3 expanding rings at (x,y) from local time `at`. Inside an <svg>. */
export const Shock2: React.FC<{ t: number; at: number; x: number; y: number; c?: string; R?: number }> = ({ t, at, x, y, c = C.peach, R = 420 }) => {
  const f = c01((t - at) / 0.35);
  return <g>
    {f > 0 && f < 1 && <circle cx={x} cy={y} r={30 + 90 * f} fill={c} opacity={0.3 * (1 - f)} />}
    {[0, 1, 2].map((k) => { const e = c01((t - at - k * 0.1) / 0.8); return e > 0 && e < 1 ? <circle key={k} cx={x} cy={y} r={20 + R * e} fill="none" stroke={c} strokeWidth={5 * (1 - e) + 1} opacity={1 - e} /> : null; })}
  </g>;
};
/** Soft continuous pulse rings around a point. */
export const Ring2: React.FC<{ t: number; x: number; y: number; r: number; c: string; o?: number; sp?: number }> = ({ t, x, y, r, c, o = 1, sp = 0.6 }) => <g opacity={o}>
  {[0, 1, 2].map((k) => { const ph = (t * sp + k / 3) % 1; return <circle key={k} cx={x} cy={y} r={r + ph * r * 0.9} fill="none" stroke={c} strokeOpacity={0.4 * (1 - ph)} strokeWidth={1.8} />; })}</g>;
/** Thin-line coin seen edge-on while flipping (rx = |cos|). */
export const Coin: React.FC<{ x: number; y: number; r: number; t: number; spin?: number; c?: string; still?: boolean }> = ({ x, y, r, t, spin = 9, c = GOLD, still = false }) => {
  const k = still ? 1 : Math.max(0.06, Math.abs(Math.cos(t * spin)));
  return <g transform={`translate(${x},${y})`}>
    <ellipse rx={r * k} ry={r} fill="rgba(4,9,13,0.4)" stroke={c} strokeWidth={3} />
    <ellipse rx={r * 0.78 * k} ry={r * 0.78} fill="none" stroke={c} strokeOpacity={0.55} strokeDasharray="3 7" />
    {Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * r * 0.86 * k} y1={Math.sin(a) * r * 0.86} x2={Math.cos(a) * r * 0.94 * k} y2={Math.sin(a) * r * 0.94} stroke={c} strokeOpacity={0.7} />; })}
  </g>;
};

// ───────── res · 81 of 152 beat random timing: the house Bars152 (grey while "fair test" is asked, colored on `res`), counter 81 lands on "fifty-two".
// b = [res (color), land (152 spoken), random (zero line glows)]
export const Verdict81: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const col = t >= b[0]; const e = rp(t, 0, Math.max(0.6, b[1] - 0.2), EIO); const n = Math.round(count(t, b[0], b[1] - b[0], SRC.v2.beat));
  const z = rp(t, b[2], 0.5);
  return <Svg>
    <Bars152 t={t} pos={SRC.v2.beat} e={e} grey={!col} y={560} h={340} label={false} />
    {/* zero line = random timing */}
    <g opacity={z}>{Glow({ d: `M180,560 L1740,560`, c: GOLD, sw: 2, e: z })}<Pill x={1600} y={620} s="random timing" bg={GOLD} size={28} /></g>
    <g opacity={rp(t, b[0], 0.3)}>
      <Big x={880} y={260} s={`${n}`} size={150} c={POS} a="end" />
      <Big x={900} y={260} s="/ 152" size={96} c="#fff" a="start" o={rp(t, b[1] - 0.3, 0.4)} />
      <Lb x={900} y={310} s="beat random" a="start" size={30} o={rp(t, b[1], 0.4)} />
    </g>
  </Svg>;
};

// ───────── pct/coin · 53% gauge ring (mint 53 / coral 47, gold tick at 50) → a coin flips beside it on `coin` → "extra steps": a staircase spiral.
// b = [pct land, coin, steps]
export const Coin53: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const sh = rp(t, b[1], 0.6, EIO); const cx = lerp(960, 640, sh), cy = 450, R = 230;
  const g = rp(t, 0, b[0], EIO) * 0.53; const v = Math.round(count(t, 0, b[0], SRC.v2.pct));
  const arc = (a0: number, a1: number, r: number) => { const p = (a: number) => [cx + Math.cos(a * 2 * Math.PI - Math.PI / 2) * r, cy + Math.sin(a * 2 * Math.PI - Math.PI / 2) * r]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return `M${x0},${y0} A${r},${r} 0 ${a1 - a0 > 0.5 ? 1 : 0} 1 ${x1},${y1}`; };
  const st = rp(t, b[2], 1.0, EIO); const steps = 26;
  const stair: [number, number][] = []; const ns = Math.round(steps * st); const ang = (k: number) => (k / steps) * 2 * Math.PI - Math.PI / 2; const rk = (k: number) => R + 64 + k * 4.5;
  for (let k = 0; k < ns; k++) { for (let q = 0; q <= 6; q++) { const a = ang(k + q / 6); stair.push([cx + Math.cos(a) * rk(k), cy + Math.sin(a) * rk(k)]); } const a1 = ang(k + 1); stair.push([cx + Math.cos(a1) * rk(k + 1), cy + Math.sin(a1) * rk(k + 1)]); }
  return <Svg>
    <TickRing x={cx} y={cy} r={R + 30} t={t} n={100} major={10} e={rp(t, 0, 0.8)} o={0.55} spin={2} />
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.12)} strokeWidth={14} />
    {g > 0.001 && Glow({ d: arc(0, Math.min(0.53, g), R), c: POS, sw: 6 })}
    {t > b[0] && Glow({ d: arc(0.53, 0.53 + 0.47 * rp(t, b[0], 0.6), R), c: NEG, sw: 3 })}
    {/* 50% tick */}
    <line x1={cx} y1={cy + R - 34} x2={cx} y2={cy + R + 48} stroke={GOLD} strokeWidth={3} opacity={rp(t, b[0], 0.4)} />
    <Lb x={cx} y={cy + R + 86} s="50%" c={GOLD} size={30} o={rp(t, b[0], 0.4)} />
    <Big x={cx} y={cy + 45} s={`${v}%`} size={140} />
    {stair.length > 1 && dr(path(stair), 1, GOLD, 2, { strokeOpacity: 0.85 })}
    {/* the coin */}
    <g opacity={sh}>
      <Coin x={1340} y={cy} r={190} t={t - b[1]} spin={7} c={GOLD} />
      <Pill x={1340} y={cy + 270} s="coin flip" size={30} />
    </g>
    <Shock2 t={t} at={b[1]} x={1340} y={cy} c={GOLD} R={360} />
  </Svg>;
};

// ───────── typ · the typical difference: a bell (illustrative) around zero; the mean marker sits a hair right of zero; a lens ring magnifies the gap.
// "+0.03%" counts from "plus" and lands on "three". b = [plus, land]
export const Typical03: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const x0 = 960, base = 720, sd = 210, H = 400; const e = rp(t, 0, 0.9, EIO);
  const bell = Array.from({ length: 121 }, (_, i) => { const u = (i - 60) / 20; return [x0 + u * sd, base - Math.exp(-u * u / 2) * H] as const; });
  const v = count(t, b[0], b[1] - b[0], SRC.v2.typical); const mx = x0 + 6; const lens = rp(t, b[0], 0.6, EIO);
  return <Svg>
    <line x1={260} x2={1660} y1={base} y2={base} stroke={W(0.4)} strokeWidth={1.5} />
    {Array.from({ length: 29 }, (_, i) => <line key={i} x1={260 + i * 50} x2={260 + i * 50} y1={base} y2={base + (i % 5 === 0 ? 14 : 7)} stroke={W(0.35)} />)}
    {[1, 2].map((k) => <g key={k} opacity={0.5 * e}><line x1={x0 - k * sd} x2={x0 - k * sd} y1={base} y2={base - H - 20} stroke={W(0.25)} strokeDasharray="2 8" /><line x1={x0 + k * sd} x2={x0 + k * sd} y1={base} y2={base - H - 20} stroke={W(0.25)} strokeDasharray="2 8" /></g>)}
    {Glow({ d: path(bell), c: "#fff", sw: 2, e })}
    <line x1={x0} x2={x0} y1={base + 20} y2={base - H - 40} stroke={W(0.6)} strokeWidth={2} />
    <Lb x={x0} y={base + 56} s="0" size={30} />
    <g opacity={lens}>
      <line x1={mx} x2={mx} y1={base} y2={base - H - 40} stroke={POS} strokeWidth={2.5} />
      <circle cx={x0} cy={base - H - 40} r={70} fill="rgba(4,9,13,0.6)" stroke={POS} strokeWidth={2} />
      <line x1={x0 - 14} x2={x0 - 14} y1={base - H - 90} y2={base - H + 10} stroke={W(0.7)} strokeWidth={2} />
      <line x1={x0 + 14} x2={x0 + 14} y1={base - H - 90} y2={base - H + 10} stroke={POS} strokeWidth={3} />
      <line x1={x0 + 50} y1={base - H + 10} x2={x0 + 120} y2={base - H + 80} stroke={POS} strokeWidth={2} />
    </g>
    <g opacity={lens}>
      <Big x={1340} y={330} s={fmtP(v, 2)} size={130} c={POS} />
      <Lb x={1340} y={390} s="per trade" size={32} o={rp(t, b[1], 0.4)} />
    </g>
  </Svg>;
};

// ───────── three · $3 per $10,000: a 100 × 100 lattice of dots (one per dollar); three of them light up mint.
// b = [ten-thousand (bracket + label)]
export const Dollar3: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const X = 1040, Y = 150, S = 6, N = 100; const e = rp(t, 0, 0.7, EIO); const lit = [[47, 52], [53, 49], [50, 56]];
  return <Svg>
    <defs><pattern id="d3-lat" width={S} height={S} patternUnits="userSpaceOnUse" x={X} y={Y}><circle cx={S / 2} cy={S / 2} r={1.1} fill="#fff" fillOpacity={0.42} /></pattern>
      <clipPath id="d3-clip"><rect x={X} y={Y + (1 - e) * N * S} width={N * S} height={N * S * e} /></clipPath></defs>
    <rect x={X} y={Y} width={N * S} height={N * S} fill="url(#d3-lat)" clipPath="url(#d3-clip)" />
    <rect x={X - 12} y={Y - 12} width={N * S + 24} height={N * S + 24} fill="none" stroke={W(0.3)} strokeWidth={1.2} />
    {lit.map(([i, j], k) => { const o = rp(t, 0.15 + k * 0.18, 0.3); return <g key={k} opacity={o}>
      <circle cx={X + i * S + S / 2} cy={Y + j * S + S / 2} r={5} fill={POS} />
      <Ring2 t={t} x={X + i * S + S / 2} y={Y + j * S + S / 2} r={14} c={POS} />
    </g>; })}
    <Big x={560} y={440} s="$3" size={170} c={POS} o={rp(t, 0.05, 0.4)} />
    <g opacity={rp(t, b[0], 0.5)}>
      <Lb x={560} y={520} s="per" size={34} />
      <Big x={560} y={630} s="$10,000" size={96} />
      <path d={`M${X - 30},${Y} L${X - 44},${Y} L${X - 44},${Y + N * S} L${X - 30},${Y + N * S}`} fill="none" stroke="#fff" strokeWidth={2} />
      <Lb x={X + N * S / 2} y={Y + N * S + 60} s="10,000 × $1" size={28} />
    </g>
  </Svg>;
};

// ───────── holm · 152 p-values (illustrative order statistics, log scale) sorted; a few "look great by luck" (mint); the Holm step-down threshold
// (gold staircase α/(m−i+1)) draws on `corr`; "Holm 1979"; on `zero` every dot stays above it → "0".
// b = [152 label, great, corr, holm pill, zero]
export const HOLM_P = (() => { const r = rng(1979); return Array.from({ length: 152 }, (_, i) => Math.min(0.995, Math.pow((i + 0.7) / 153, 1.0) * (0.75 + r() * 0.4))).sort((a, b) => a - b); })();
export const Holm152: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const X0 = 300, X1 = 1640, Yt = 150, Yb = 760; const lx = (i: number) => lerp(X0, X1, i / 151); const ly = (p: number) => lerp(Yt, Yb, -Math.log10(p) / 4);
  const n = Math.round(152 * rp(t, 0, 1.3, EIO)); const great = rp(t, b[1], 0.4); const st = rp(t, b[2], 1.2, EIO); const z = t >= b[4]; const zf = rp(t, b[4], 0.5);
  const thr = (i: number) => 0.05 / (152 - i);
  const stair: [number, number][] = []; for (let i = 0; i < 152; i++) { stair.push([lx(i) - 4, ly(thr(i))], [lx(i) + 4.5, ly(thr(i))]); }
  const lucky = (p: number) => p < 0.03;
  return <Svg>
    <line x1={X0 - 30} x2={X0 - 30} y1={Yt - 20} y2={Yb + 20} stroke={W(0.45)} strokeWidth={1.5} />
    <line x1={X0 - 30} x2={X1 + 20} y1={Yt - 20} y2={Yt - 20} stroke={W(0.2)} strokeDasharray="2 8" />
    {[0, 1, 2, 3, 4].map((k) => <line key={k} x1={X0 - 44} x2={X0 - 30} y1={lerp(Yt, Yb, k / 4)} y2={lerp(Yt, Yb, k / 4)} stroke={W(0.5)} />)}
    <text x={X0 - 70} y={(Yt + Yb) / 2} fill={C.text2} fontFamily={display} fontSize={30} textAnchor="middle" transform={`rotate(-90 ${X0 - 70} ${(Yt + Yb) / 2})`}>p-value</text>
    {HOLM_P.slice(0, n).map((p, i) => { const L = lucky(p) && great > 0 && !z; return <g key={i}>
      <circle cx={lx(i)} cy={ly(p)} r={L ? 6 : 3.6} fill={L ? POS : z && lucky(p) ? NEG : W(0.75)} fillOpacity={L ? 1 : 0.85} />
      {L && <Ring2 t={t + i * 0.2} x={lx(i)} y={ly(p)} r={12} c={POS} o={great} />}
    </g>; })}
    <g opacity={rp(t, b[0], 0.4)}><Pill x={(X0 + X1) / 2} y={Yb + 75} s="152 rules, sorted" size={30} /></g>
    {st > 0 && <g>{Glow({ d: path(stair), c: GOLD, sw: 2.4, e: st })}</g>}
    <g opacity={rp(t, b[3], 0.4)}><Pill x={1440} y={680} s="Holm 1979" bg={GOLD} size={32} /></g>
    {z && <g opacity={zf}>
      <circle cx={960} cy={490} r={125} fill="rgba(4,9,13,0.78)" stroke="#fff" strokeWidth={2.5} />
      <Big x={960} y={545} s="0" size={160} />
      <Lb x={960} y={340} s="significant" size={34} c="#fff" />
    </g>}
    <Shock2 t={t} at={b[4]} x={960} y={490} c="#fff" R={460} />
  </Svg>;
};

// ───────── fam · the famous four vs their own random timing: dot-whisker rows (±2 SE bands, unlabeled widths that straddle 0).
// on[i] = row appears, land[i] = dot lands on its value (spoken), band = all bands glow "inside the noise".
export const Famous4: React.FC<{ t: number; on: number[]; land: number[]; band: number; hlRow?: number }> = ({ t, on, land, band, hlRow }) => {
  const xz = 1100, k = 300; const X = (v: number) => xz + v * k; const ys = [310, 450, 590, 730]; const se = [0.45, 1.05, 0.4, 0.5];
  const names = ["Close < 200-day", "Death cross", "MACD < signal", "Supertrend (10, 3)"]; const bg = rp(t, band, 0.5);
  const ax = rp(t, 0, 0.8, EIO);
  return <Svg>
    {/* axis */}
    <line x1={X(-2)} x2={lerp(X(-2), X(2), ax)} y1={790} y2={800} stroke={W(0.45)} strokeWidth={1.5} />
    {[-2, -1, 0, 1, 2].map((v) => <g key={v} opacity={ax}><line x1={X(v)} x2={X(v)} y1={790} y2={804} stroke={W(0.5)} /><Lb x={X(v)} y={842} s={`${sgn(v, 0)}%`} size={26} o={0.75} /></g>)}
    {Array.from({ length: 41 }, (_, i) => <line key={i} x1={X(-2 + i * 0.1)} x2={X(-2 + i * 0.1)} y1={790} y2={796} stroke={W(0.3)} opacity={ax} />)}
    {/* zero = random timing */}
    <line x1={xz} x2={xz} y1={lerp(790, 180, ax)} y2={790} stroke={GOLD} strokeWidth={2} />
    <g opacity={rp(t, 0.9, 0.5)}><Pill x={xz} y={150} s="random timing" bg={GOLD} size={28} /></g>
    {names.map((nm, i) => { const e = rp(t, on[i], 0.5); if (e <= 0) return null; const v = SRC.famous[i].v; const L = rp(t, on[i] + 0.2, Math.max(0.3, land[i] - on[i] - 0.2), EIO); const cx = X(v * L); const y = ys[i];
      const dim = hlRow !== undefined && hlRow !== i ? 0.35 : 1; const col = v < -0.05 ? NEG : v > 0.05 ? POS : "#fff"; const landed = t >= land[i];
      return <g key={i} opacity={e * dim}>
        <Lb x={150} y={y + 10} s={nm} a="start" size={32} c="#fff" />
        {/* ±2 SE noise band */}
        <rect x={X(v - se[i])} y={y - 16} width={2 * se[i] * k * rp(t, on[i] + 0.1, 0.6)} height={32} rx={16} fill={col} fillOpacity={0.08 + 0.1 * bg} stroke={col} strokeOpacity={0.35 + 0.5 * bg} strokeWidth={1.5} />
        <line x1={X(v - se[i])} x2={X(v + se[i])} y1={y} y2={y} stroke={col} strokeWidth={2} opacity={rp(t, on[i] + 0.1, 0.6)} />
        <circle cx={cx} cy={y} r={11} fill={col} />
        {bg > 0 && <Ring2 t={t + i} x={cx} y={y} r={18} c={col} o={bg} />}
        {landed && <Big x={cx} y={y - 34} s={sgn(v, v === 0 ? 2 : 1)} size={48} c={col} o={rp(t, land[i], 0.3)} />}
      </g>; })}
    {bg > 0 && <g opacity={bg}><Pill x={X(1.45)} y={150} s="inside the noise" size={28} /></g>}
  </Svg>;
};

// ───────── dc · the death cross (house CrossRing) with −0.8 landing on "eight".  b = [land]
export const DeathCross08: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const v = count(t, b[0] - 0.9, 0.9, SRC.famous[1].v);
  return <>
    <Svg>
      <CrossRing x={760} y={440} r={300} t={t} e={rp(t, 0, 1.0, EIO)} hit={0.9} />
      <Pill x={760} y={840} s="death cross" size={30} o={rp(t, 0.3, 0.4)} />
      <g opacity={rp(t, b[0] - 0.9, 0.3)}><Big x={1440} y={490} s={fmtP(v, 1)} size={150} c={NEG} /><Lb x={1440} y={560} s="vs its random timing" size={30} o={rp(t, b[0], 0.4)} /></g>
    </Svg>
  </>;
};

// ───────── lose · "It loses to a random date": the die (villain) slams in on the right; "−0.8" stays under the cross; "<" between.
export const CrossVsDie: React.FC<{ t: number }> = ({ t }) => {
  const sl = rp(t, 0, 0.3, EIO); const lt = rp(t, 0.35, 0.4);
  return <Svg>
    <CrossRing x={560} y={430} r={250} t={t + 3} e={1} hit={-5} />
    <Big x={560} y={810} s={fmtP(SRC.famous[1].v, 1)} size={90} c={NEG} />
    <Lb x={960} y={470} s="<" size={140} c="#fff" o={lt} />
    <g transform={`translate(0,${(1 - sl) * -400})`} opacity={sl}><Die x={1380} y={430} s={260} t={t} face={3} /></g>
    <Shock2 t={t} at={0.3} x={1380} y={430} c={NEG} R={420} />
    <Pill x={1380} y={760} s="random date" size={32} o={lt} />
  </Svg>;
};

// ───────── lopez → trials · "most backtested discoveries are false … nobody counts": a fan of random-walk backtests inside a √n band; the best one
// (gold) is the "discovery"; past the dashed line it goes nowhere (coral); a tally ring of trials with "N = ?".
// b = [discoveries (best lights), false (out-of-sample), counts (tally ring)]
const FAN = (() => Array.from({ length: 48 }, (_, k) => { const r = rng(400 + k); let w = 0; return Array.from({ length: 61 }, () => (w += (r() - 0.5) * 2)); }))();
export const TrialsFan: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const X0 = 200, Xm = 1100, X1 = 1460, Y0 = 470, ky = 26; const e = rp(t, 0, 1.0, EIO);
  let best = 0; FAN.forEach((p, k) => { if (p[60] > FAN[best][60]) best = k; });
  const pt = (p: number[], i: number) => [lerp(X0, Xm, i / 60), Y0 - p[i] * ky] as const;
  const env = (s: number) => Array.from({ length: 61 }, (_, i) => [lerp(X0, Xm, i / 60), Y0 - s * Math.sqrt(i) * 0.58 * 2 * ky / 1.0] as const);
  const bl = rp(t, b[0], 0.5); const oos = rp(t, b[1], 1.0, EIO); const tal = rp(t, b[2], 1.0, EIO);
  const bp = FAN[best]; const end = pt(bp, 60); const r = rng(9);
  const tail = Array.from({ length: 31 }, (_, i) => [lerp(Xm, X1, i / 30), end[1] + (i / 30) * 150 + (r() - 0.5) * 30] as const);
  return <Svg>
    {dr(path(env(1)), e, W(0.4), 1.5, { strokeDasharray: "3 8" })}{dr(path(env(-1)), e, W(0.4), 1.5, { strokeDasharray: "3 8" })}
    <Lb x={X0 + 40} y={Y0 - 300} s="√n" size={34} c={W(0.7)} a="start" o={e} />
    {FAN.map((p, k) => k === best ? null : <g key={k}>{dr(path(p.map((_, i) => pt(p, i))), e, W(0.35 - 0.2 * bl), 1.2)}</g>)}
    {Glow({ d: path(bp.map((_, i) => pt(bp, i))), c: bl > 0 ? GOLD : W(0.5), sw: bl > 0 ? 3 : 1.2, e })}
    {bl > 0 && <g opacity={bl}><circle cx={end[0]} cy={end[1]} r={10} fill={GOLD} /><Ring2 t={t} x={end[0]} y={end[1]} r={18} c={GOLD} /><Pill x={end[0] - 30} y={end[1] - 60} s="discovery" bg={GOLD} size={28} /></g>}
    <line x1={Xm} x2={Xm} y1={140} y2={800} stroke={W(0.45)} strokeDasharray="6 8" opacity={oos} />
    {oos > 0 && Glow({ d: path(tail), c: NEG, sw: 2.6, e: oos })}
    <g opacity={rp(t, b[1] + 0.6, 0.4)}><Lb x={X1 - 10} y={tail[30][1] + 60} s="false" size={34} c={NEG} /></g>
    <g opacity={tal}>
      <TickRing x={1640} y={250} r={120} t={t} n={60} major={5} e={tal} c={W(0.6)} spin={10} />
      <Big x={1640} y={278} s="N = ?" size={66} c="#fff" />
      <Lb x={1640} y={440} s="things tried" size={28} />
    </g>
  </Svg>;
};

// ───────── die · "roll a die": the die slams in (hit on the cue), tumbles along a cycloid over a dotted timeline, lands on "die" and drops a sell tick.
// b = [land]
export const DieRoll: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const Y = 720, X0 = 300, X1 = 1300, R = 70; const u = rp(t, 0.35, Math.max(0.6, b[0] - 0.35), EIO); const x = lerp(X0, X1, u);
  const ang = (x - X0) / R; const hopAt = (xx: number) => Math.abs(Math.sin(((xx - X0) / R) * 0.5)) * 120;
  const cyc = Array.from({ length: 81 }, (_, i) => { const xx = lerp(X0, x, i / 80); return [xx, Y - 110 - hopAt(xx)] as const; });
  const landed = t >= b[0]; const sk = rp(t, b[0], 0.4); const hop = landed ? 0 : hopAt(x); void ang;
  return <Svg>
    {Array.from({ length: 49 }, (_, i) => <circle key={i} cx={200 + i * 32} cy={Y + 30} r={i % 7 === 0 ? 3 : 1.8} fill={W(i % 7 === 0 ? 0.6 : 0.35)} />)}
    <line x1={180} x2={1740} y1={Y + 30} y2={Y + 30} stroke={W(0.2)} />
    {u > 0.01 && <path d={path(cyc)} fill="none" stroke={W(0.3)} strokeWidth={1.5} strokeDasharray="3 9" />}
    <Die x={x} y={Y - 110 - hop + (landed ? 0 : 0)} s={180} t={landed ? 0 : t * 3} face={landed ? 4 : 1 + (Math.floor(t * 7) % 6)} spin={landed ? 0 : 160} />
    <Shock2 t={t} at={0} x={x} y={Y - 110} c={NEG} R={380} />
    {landed && <g opacity={sk}><line x1={X1} x2={X1} y1={Y + 30} y2={Y + 130} stroke={NEG} strokeWidth={4} /><circle cx={X1} cy={Y + 30} r={9} fill={NEG} /><Pill x={X1 + 180} y={Y + 110} s="sell" size={30} /></g>}
    <Shock2 t={t} at={b[0]} x={X1} y={Y - 110} c={NEG} R={300} />
    <Big x={1560} y={360} s="?" size={200} c={C.peach} o={rp(t, 0.2, 0.4) * (1 - sk)} />
  </Svg>;
};

// ───────── dead · "time of death": an ECG trace in a tick ring whose beats shrink to a flat line on "death".  b = [death]
export const Flatline: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const X0 = 240, X1 = 1680, Y = 460; const head = rp(t, 0, b[0] + 0.2, (x) => x); const hx = lerp(X0, X1, head);
  const pts = Array.from({ length: 361 }, (_, i) => { const x = lerp(X0, X1, i / 360); const u = i / 360; const amp = Math.max(0, 1 - u / 0.8); const ph = (u * 7) % 1;
    const spike = ph > 0.45 && ph < 0.55 ? Math.sin((ph - 0.45) / 0.1 * Math.PI * 2) * 160 * amp : Math.sin(ph * Math.PI * 2) * 10 * amp; return [x, Y - spike] as const; }).filter((p) => p[0] <= hx);
  const flat = t >= b[0];
  return <Svg>
    <TickRing x={960} y={Y} r={360} t={t} n={120} major={10} o={0.35} spin={-3} />
    {Glow({ d: path(pts), c: flat ? NEG : POS, sw: 2.6 })}
    {pts.length > 0 && <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r={8} fill="#fff" />}
    {flat && <g opacity={rp(t, b[0], 0.4)}><Pill x={960} y={880} s="flat" bg={NEG} size={30} /></g>}
  </Svg>;
};

// ───────── but/split · 152 dots in golden-angle phyllotaxis; on "sorted" they slide into a ranked strip; on `split` they part into two
// phyllotaxis clusters: sell into strength (36, mint, left) and into weakness (53, coral, right); the other 63 dim in the middle (unlabeled).
// b = [sorted, split]
export const Split152: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const GA = Math.PI * (3 - Math.sqrt(5)); const so = rp(t, b[0], 1.3, EIO); const sp = rp(t, b[1], 1.0, EIO);
  const kind = (i: number) => (i % 152 < 36 ? 1 : i < 89 ? 2 : 0);
  const idxIn: number[] = [0, 0, 0]; const slots = Array.from({ length: 152 }, (_, i) => { const k = kind(i); return idxIn[k]++; });
  return <Svg>
    {Array.from({ length: 152 }, (_, i) => {
      const a = i * GA, r = 22 * Math.sqrt(i + 0.5); const p0 = [960 + Math.cos(a + t * 0.05) * r, 450 + Math.sin(a + t * 0.05) * r];
      const p1 = [lerp(300, 1620, i / 151), 450 + Math.sin(i * 0.4) * 6];
      const k = kind(i), j = slots[i]; const cx = k === 1 ? 520 : k === 2 ? 1400 : 960; const rr = (k === 0 ? 14 : 26) * Math.sqrt(j + 0.5); const aj = j * GA;
      const p2 = [cx + Math.cos(aj) * rr, (k === 0 ? 450 : 440) + Math.sin(aj) * rr];
      const x = lerp(lerp(p0[0], p1[0], so), p2[0], sp), y = lerp(lerp(p0[1], p1[1], so), p2[1], sp);
      const col = sp > 0 ? (k === 1 ? POS : k === 2 ? NEG : W(0.5)) : W(0.8); const o = k === 0 ? lerp(1, 0.35, sp) : 1;
      return <circle key={i} cx={x} cy={y} r={k === 0 ? lerp(6, 4, sp) : 6 + 2 * sp} fill={col} opacity={o * rp(t, i * 0.004, 0.3)} />; })}
    <g opacity={sp}>
      <circle cx={520} cy={440} r={200} fill="none" stroke={POS} strokeOpacity={0.5} strokeDasharray="2 7" />
      <circle cx={1400} cy={440} r={230} fill="none" stroke={NEG} strokeOpacity={0.5} strokeDasharray="2 7" />
    </g>
    <Shock2 t={t} at={b[1]} x={960} y={450} c="#fff" R={520} />
  </Svg>;
};
