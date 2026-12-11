// EXITS v1 · 04_v1 — Q1: does any exit beat a random sell? (benchmark v1 = shuffled holding times)
// rule vs die → holding-time rows + permutation braid → 152 spokes "?" → 108 (counter) → Bars152 + nine gold + 2023–2026
// → half-built thumbnail (golden spiral) → too-smooth curve + nervous ECG → cardioid heart + orbiting "photos" → placebo capsule + "?".
// Shared helpers for figs/05 and figs/06 live here too (walk, Burst, Check, Capsule, Spokes152).
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, Die, Bars152, bars152, W, rp, lerp, c01, rng, EIO, GOLD } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";

type P2 = readonly [number, number];
/** Smoothed deterministic random walk → points spanning x0..x1, y in [y0-amp/2, y0+amp/2]. Illustrative only. */
export const walk = (seed: number, n: number, x0: number, x1: number, y0: number, amp: number, drift = 0, win = 3): P2[] => {
  const R = rng(seed); let v = 0; const raw: number[] = [];
  for (let i = 0; i <= n; i++) { v += (R() - 0.5) * 2 + drift; raw.push(v); }
  const sm = raw.map((_, i) => { let s = 0, c = 0; for (let k = -win; k <= win; k++) { const j = i + k; if (j >= 0 && j <= n) { s += raw[j]; c++; } } return s / c; });
  const mn = Math.min(...sm), mx = Math.max(...sm);
  return sm.map((q, i) => [lerp(x0, x1, i / n), y0 + amp / 2 - ((q - mn) / (mx - mn || 1)) * amp] as const);
};
/** y on a walk at fractional index. */
export const yAt = (P: P2[], fi: number) => { const i = Math.max(0, Math.min(P.length - 2, Math.floor(fi))); const u = c01(fi - i); return lerp(P[i][1], P[i + 1][1], u); };
/** Three expanding rings fired at `at` (hit for an SFX cue). */
export const Burst: React.FC<{ t: number; at: number; x: number; y: number; c: string; r?: number }> = ({ t, at, x, y, c, r = 140 }) => {
  const u = t - at; if (u < 0 || u > 1.5) return null;
  return <g>{[0, 1, 2].map((k) => { const ph = c01((u - k * 0.13) / 1.0); if (ph <= 0 || ph >= 1) return null; return <circle key={k} cx={x} cy={y} r={18 + ph * r} fill="none" stroke={c} strokeOpacity={0.65 * (1 - ph)} strokeWidth={3 - k * 0.7} />; })}</g>;
};
export const Check: React.FC<{ x: number; y: number; r?: number; s?: number; c?: string }> = ({ x, y, r = 28, s = 1, c = POS }) => s <= 0 ? null :
  <g transform={`translate(${x},${y}) scale(${s})`}><circle r={r + 10} fill="none" stroke={c} strokeOpacity={0.3} strokeWidth={1.5} /><circle r={r} fill={c} />
    <path d={`M${-r * 0.45},${r * 0.03} L${-r * 0.1},${r * 0.38} L${r * 0.48},${-r * 0.32}`} fill="none" stroke="#0A0A0A" strokeWidth={r * 0.17} strokeLinecap="round" strokeLinejoin="round" /></g>;
/** Thin-line capsule (the placebo): left half `c1`, right half white, phyllotaxis granules inside. */
export const Capsule: React.FC<{ x: number; y: number; w?: number; h?: number; rot?: number; c1?: string; c2?: string; o?: number; e?: number; t?: number }> = ({ x, y, w = 300, h = 110, rot = -30, c1 = C.peach, c2 = "#fff", o = 1, e = 1, t = 0 }) => {
  const a = w / 2, r = h / 2;
  const L = `M0,${-r} H${-a + r} A${r},${r} 0 0 0 ${-a + r},${r} H0 Z`, Rr = `M0,${-r} H${a - r} A${r},${r} 0 0 1 ${a - r},${r} H0 Z`;
  const N = 34; const gr = (cx: number, col: string) => Array.from({ length: N }, (_, k) => { const rr = Math.sqrt((k + 0.5) / N) * r * 0.62; const an = k * 2.399963 + t * 0.4; return <circle key={k} cx={cx + Math.cos(an) * rr} cy={Math.sin(an) * rr} r={Math.max(1.2, h * 0.022)} fill={col} fillOpacity={0.55 * e} />; });
  return <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
    <rect x={-a - 8} y={-r - 8} width={w + 16} height={h + 16} rx={r + 8} fill="none" stroke={c1} strokeOpacity={0.08} strokeWidth={10} />
    {dr(L, e, c1, 2.4)}{dr(Rr, e, c2, 2.4)}
    <path d={L} fill={c1} fillOpacity={0.07 * e} /><path d={Rr} fill={c2} fillOpacity={0.05 * e} />
    {gr(-a / 2, c1)}{gr(a / 2, c2)}
  </g>;
};

// 1 · rule vs random — one price path, a mint rule sell vs a coral random-date sell (the die)
const PATH1 = walk(41, 120, 240, 1680, 470, 300, 0.05);
export const RuleVsDie: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const e = rp(t, 0, 1.0, EIO); const [rx, ry] = PATH1[92], [dx, dy] = PATH1[50]; const sr = rp(t, 0.5, 0.4), sd = rp(t, b[0], 0.5);
  return <Svg>
    {[330, 400, 470, 540, 610].map((y) => <line key={y} x1={240} x2={1680} y1={y} y2={y} stroke={W(0.07)} strokeDasharray="2 10" />)}
    <Glow d={path(PATH1)} c={W(0.85)} sw={2.2} e={e} />
    <g opacity={sr}><line x1={rx} x2={rx} y1={ry + 18} y2={740} stroke={POS} strokeWidth={2.4} /><circle cx={rx} cy={ry} r={11} fill={POS} />
      <Burst t={t} at={0.5} x={rx} y={ry} c={POS} r={90} /><Pill x={rx} y={790} s="rule" /></g>
    <g opacity={sd}><line x1={dx} x2={dx} y1={dy + 18} y2={740} stroke={NEG} strokeWidth={2.4} strokeDasharray="6 7" /><circle cx={dx} cy={dy} r={11} fill={NEG} />
      <Burst t={t} at={b[0]} x={dx} y={dy} c={NEG} r={90} /><Pill x={dx} y={790} s="random date" />
      <Die x={dx} y={dy - 190} s={120} t={t} face={3} o={sd} /></g>
  </Svg>;
};

// 2 · v1 benchmark — holding times as rows; shuffled by a permutation braid; each trade sold at a borrowed (random) time
const HN = 12;
const HL = (() => { const R = rng(77); return Array.from({ length: HN }, () => 140 + Math.pow(R(), 1.2) * 800); })();
const HP = (() => { const R = rng(19); const a = Array.from({ length: HN }, (_, i) => i); for (let i = HN - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; })();
export const HoldShuffle: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const x0 = 300, Y = (i: number) => 250 + i * 46; const sh = rp(t, b[1] + 0.25, 0.9, EIO); const xa = 1330, xb = 1590;
  return <Svg>
    <Pill x={340} y={170} s="v1" size={34} o={rp(t, 0, 0.4)} />
    <Lb x={420} y={182} s="holding times" a="start" size={32} c="#fff" o={rp(t, b[0], 0.5)} />
    {Array.from({ length: HN }, (_, i) => { const y = Y(i); const e = rp(t, b[0] + 0.05 * i, 0.6, EIO); const len = lerp(HL[i], HL[HP[i]], sh) * e; const sell = rp(t, b[2] + 0.05 * i, 0.3);
      return <g key={i}>
        <circle cx={x0} cy={y} r={6} fill="#fff" opacity={rp(t, 0.1 + i * 0.04, 0.3)} />
        {e > 0 && <Glow d={`M${x0},${y} H${x0 + len}`} c={sh > 0 && sh < 1 ? GOLD : W(0.8)} sw={2} />}
        {e > 0.98 && <line x1={x0 + len} x2={x0 + len} y1={y - 12} y2={y + 12} stroke={W(0.7)} strokeWidth={1.6} />}
        {sell > 0 && <circle cx={x0 + len} cy={y} r={9 * sell} fill={NEG} />}
        <Burst t={t} at={b[2] + 0.05 * i} x={x0 + len} y={y} c={NEG} r={46} />
      </g>; })}
    {Array.from({ length: HN }, (_, i) => { const e = rp(t, b[1] + 0.04 * i, 0.7, EIO); const ya = Y(HP[i]), yb = Y(i);
      return <g key={i} opacity={rp(t, b[1], 0.3)}>
        <circle cx={xa} cy={Y(i)} r={5} fill={W(0.8)} /><circle cx={xb} cy={Y(i)} r={5} fill={W(0.8)} />
        <Glow d={`M${xa},${ya} C${(xa + xb) / 2},${ya} ${(xa + xb) / 2},${yb} ${xb},${yb}`} c={GOLD} sw={1.6} e={e} />
      </g>; })}
    <Big x={(xa + xb) / 2} y={200} s="σ" size={96} c={GOLD} o={rp(t, b[1], 0.5)} />
    <Die x={1745} y={500} s={92} t={t} face={4} o={rp(t, b[3], 0.5)} />
  </Svg>;
};

// 3 · the 152 rules as radial spokes; "?" → 152 → counter to 108 (mint) with 44 coral
const V108 = bars152(SRC.v1.beat, 3);
const NNEG = SRC.rules - SRC.v1.beat;
export const Spokes152: React.FC<{ t: number; b: [number, number]; q?: boolean }> = ({ t, b, q = true }) => {
  const cx = 960, cy = 470, r0 = 190; const sp = Math.round(SRC.rules * rp(t, 0, 1.2, EIO)); const rot = t * 3;
  const res = t >= b[1]; const n = res ? Math.round(count(t, b[1], 0.85, SRC.v1.beat)) : 0; const neg = rp(t, b[1], 0.6);
  const s152 = rp(t, b[0], 0.4) * (1 - rp(t, b[1], 0.25)); const sq = q ? 1 - rp(t, b[0], 0.3) : 0;
  return <Svg>
    <circle cx={cx} cy={cy} r={420} fill="none" stroke={W(0.12)} strokeDasharray="2 9" />
    <TickRing x={cx} y={cy} r={160} t={t} n={152} major={19} c={W(0.35)} e={rp(t, 0, 1)} />
    <g transform={`rotate(${rot} ${cx} ${cy})`}>
      {V108.slice(0, sp).map((v, i) => { const a = -Math.PI / 2 + (i / SRC.rules) * Math.PI * 2; const L = 40 + Math.abs(v) * 80; const pos = i >= NNEG;
        const col = !res ? W(0.5) : pos ? (i - NNEG < n ? POS : W(0.35)) : NEG; const o = !res || pos ? 1 : 0.35 + 0.65 * neg;
        return <line key={i} x1={cx + Math.cos(a) * r0} y1={cy + Math.sin(a) * r0} x2={cx + Math.cos(a) * (r0 + L)} y2={cy + Math.sin(a) * (r0 + L)} stroke={col} strokeWidth={2.2} strokeLinecap="round" opacity={o} />; })}
    </g>
    <Big x={cx} y={cy + 70} s="?" size={200} c={C.peach} o={sq} />
    <Big x={cx} y={cy + 50} s={`${SRC.rules}`} size={150} o={s152} />
    {res && <g opacity={rp(t, b[1], 0.25)}><Big x={cx} y={cy + 36} s={`${n}`} size={150} c={POS} /><Lb x={cx} y={cy + 92} s={`/ ${SRC.rules}`} size={38} c="#fff" /></g>}
    <Burst t={t} at={b[1]} x={cx} y={cy} c={POS} r={300} />
  </Svg>;
};

// 4 · Bars152 with 108 above zero; the nine gold; a test lattice fills; 2023–2026 window
export const Nine: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const x = 180, w = 1560, bw = w / 152; const xl = x + 143 * bw, xr = x + w; const hl = rp(t, 0.3, 0.5);
  const yx = (k: number) => 300 + k * 44;
  return <Svg>
    <Bars152 t={t} pos={SRC.v1.beat} e={rp(t, 0, 0.5)} hl={hl > 0 ? SRC.v1.allTests : 0} h={520} />
    <g opacity={hl}><path d={`M${xl},262 V246 H${xr} V262`} fill="none" stroke={GOLD} strokeWidth={2.4} /><Big x={(xl + xr) / 2} y={222} s={`${SRC.v1.allTests}`} size={120} c={GOLD} /></g>
    <Lb x={300} y={180} s="significance tests" a="start" size={30} c="#fff" o={rp(t, b[0], 0.4)} />
    {Array.from({ length: 9 * 4 }, (_, k) => { const c = Math.floor(k / 4), r = k % 4; const f = rp(t, b[0] + k * 0.05, 0.25);
      return <g key={k} opacity={rp(t, b[0], 0.4)}><circle cx={310 + c * 40} cy={215 + r * 30} r={8} fill="none" stroke={W(0.35)} strokeWidth={1.2} /><circle cx={310 + c * 40} cy={215 + r * 30} r={8 * f} fill={GOLD} /></g>; })}
    <g opacity={rp(t, b[1], 0.5)}>
      <line x1={yx(0)} x2={yx(8)} y1={385} y2={385} stroke={W(0.4)} />
      {SRC.yearsX.map((yr, k) => <line key={yr} x1={yx(k)} x2={yx(k)} y1={378} y2={392} stroke={W(0.6)} />)}
      <Lb x={yx(0)} y={425} s="2018" size={26} /><Lb x={yx(8)} y={425} s="2026" size={26} />
      {dr(`M${yx(5)},385 H${yx(8)}`, rp(t, b[2], 0.6), GOLD, 6)}
    </g>
    <Pill x={760} y={330} s="2023–2026" size={32} o={rp(t, b[2], 0.4)} />
  </Svg>;
};

// 5 · the half-designed thumbnail: golden-spiral construction; left half inked, then the frame closes in mint + check
const PHI = (1 + Math.sqrt(5)) / 2;
const SPIRAL = Array.from({ length: 160 }, (_, i) => { const th = -i * 0.06; const r = 330 * Math.exp((th) * Math.log(PHI) / (Math.PI / 2)); return [1170 + Math.cos(th + 0.6) * r, 470 + Math.sin(th + 0.6) * r] as const; });
export const ThumbHalf: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const X0 = 480, Y0 = 200, Wd = 960, Ht = 540; const frame = `M${X0 + 26},${Y0} H${X0 + Wd - 26} A26,26 0 0 1 ${X0 + Wd},${Y0 + 26} V${Y0 + Ht - 26} A26,26 0 0 1 ${X0 + Wd - 26},${Y0 + Ht} H${X0 + 26} A26,26 0 0 1 ${X0},${Y0 + Ht - 26} V${Y0 + 26} A26,26 0 0 1 ${X0 + 26},${Y0} Z`;
  const half = rp(t, b[0], 0.6), vd = rp(t, b[1], 0.6); const curve = Array.from({ length: 50 }, (_, i) => { const u = i / 49; return [lerp(560, 1360, u), 660 - Math.pow(u, 2.2) * 330] as const; });
  return <Svg>
    <defs><clipPath id="thL"><rect x={0} y={0} width={960} height={1080} /></clipPath><clipPath id="thF"><rect x={X0} y={Y0} width={Wd} height={Ht} rx={26} /></clipPath></defs>
    {dr(frame, rp(t, 0, 0.9, EIO), W(0.4), 1.4, { strokeDasharray: "6 8" })}
    {[1, 2].map((k) => <g key={k} opacity={0.5 * rp(t, 0.3, 0.6)}><line x1={X0 + (Wd * k) / 3} x2={X0 + (Wd * k) / 3} y1={Y0} y2={Y0 + Ht} stroke={W(0.18)} strokeDasharray="3 9" /><line x1={X0} x2={X0 + Wd} y1={Y0 + (Ht * k) / 3} y2={Y0 + (Ht * k) / 3} stroke={W(0.18)} strokeDasharray="3 9" /></g>)}
    <g clipPath="url(#thF)">{dr(path(SPIRAL), rp(t, 0.4, 1.4, EIO), GOLD, 1.6, { strokeOpacity: 0.7 })}</g>
    <g clipPath="url(#thL)" opacity={half}><Glow d={frame} c={"#fff"} sw={2.2} e={half} /></g>
    <g opacity={half}><Glow d={path(curve.slice(0, 26))} c={POS} sw={3} e={half} /></g>
    <Big x={700} y={420} s={`${SRC.v1.beat}`} size={140} c={POS} o={rp(t, 0.5, 0.5)} />
    <Lb x={700} y={466} s={`/ ${SRC.rules}`} size={34} c="#fff" o={rp(t, 0.5, 0.5)} />
    <g opacity={vd}><Glow d={frame} c={POS} sw={2.6} e={vd} /><Glow d={path(curve)} c={POS} sw={3} e={vd} /></g>
    <TickRing x={X0 + Wd} y={Y0} r={92} t={t} n={60} major={5} c={POS} e={rp(t, b[2], 0.8)} />
    <Check x={X0 + Wd} y={Y0} r={56} s={vd} />
    <Burst t={t} at={b[1]} x={X0 + Wd} y={Y0} c={POS} r={200} />
  </Svg>;
};

// 6 · too good — a perfectly smooth curve on a perfect lattice; then a nervous coral ECG underneath
export const TooPerfect: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cu = Array.from({ length: 80 }, (_, i) => { const u = i / 79; return [lerp(300, 1560, u), 680 - ((Math.exp(3 * u) - 1) / (Math.exp(3) - 1)) * 430] as const; });
  const nv = rp(t, b[1], 0.4); const end = cu[cu.length - 1];
  const ecg = Array.from({ length: 330 }, (_, i) => { const x = 300 + i * 4; const ph = (((x - 300) / 230 - t * 1.4) % 1 + 1) % 1;
    const y = ph < 0.3 ? Math.sin(ph * 40) * 4 : ph < 0.34 ? -((ph - 0.3) / 0.04) * 60 : ph < 0.38 ? -60 + ((ph - 0.34) / 0.04) * 95 : ph < 0.42 ? 35 - ((ph - 0.38) / 0.04) * 35 : Math.sin(ph * 25) * 5;
    return [x, 800 + y] as const; });
  return <Svg>
    {Array.from({ length: 14 * 6 }, (_, k) => { const c = k % 14, r = Math.floor(k / 14); return <circle key={k} cx={300 + c * 97} cy={250 + r * 86} r={2.2} fill={W(0.25)} opacity={rp(t, k * 0.01, 0.3)} />; })}
    <Glow d={path(cu)} c={POS} sw={3} e={rp(t, 0, 1.1, EIO)} />
    {cu.filter((_, i) => i % 8 === 0).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4} fill={POS} opacity={rp(t, 0.6 + i * 0.05, 0.3)} />)}
    <g opacity={rp(t, b[0], 0.4)}><circle cx={end[0]} cy={end[1]} r={12} fill={GOLD} /><Burst t={t} at={b[0]} x={end[0]} y={end[1]} c={GOLD} r={110} /><Pill x={1500} y={170} s={`${SRC.v1.beat} / ${SRC.rules}`} size={32} /></g>
    {nv > 0 && <g opacity={nv}><Glow d={path(ecg)} c={NEG} sw={2} /><circle cx={end[0]} cy={end[1]} r={30 + 6 * Math.sin(t * 14)} fill="none" stroke={NEG} strokeWidth={2} /></g>}
  </Svg>;
};

// 7 · the dating profile — a parametric heart; orbiting "photos" all showing perfect rising curves (the unflattering ones vanish)
const HEART = Array.from({ length: 200 }, (_, i) => { const s = (i / 199) * Math.PI * 2; return [960 + 16 * Math.pow(Math.sin(s), 3) * 11, 430 - (13 * Math.cos(s) - 5 * Math.cos(2 * s) - 2 * Math.cos(3 * s) - Math.cos(4 * s)) * 11] as const; });
export const Dating: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const N = 7; const bad = [2, 5];
  return <Svg>
    <Glow d={path(HEART)} c={C.peach} sw={2.4} e={rp(t, 0, 1.0, EIO)} />
    <TickRing x={960} y={440} r={235} t={t} n={96} major={8} c={W(0.3)} e={rp(t, 0.2, 0.9)} />
    {Array.from({ length: N }, (_, k) => { const a = (k / N) * Math.PI * 2 - Math.PI / 2 + t * 0.12; const x = 960 + Math.cos(a) * 600, y = 450 + Math.sin(a) * 300; const isBad = bad.includes(k);
      const on = rp(t, b[0] + k * 0.08, 0.4); const o = on * (isBad ? 1 - rp(t, b[1], 0.4) : 1); const fl = rp(t, b[2] + k * 0.05, 0.6, EIO);
      const curve = isBad ? `M${x - 52},${y - 40} C${x - 10},${y - 40} ${x + 10},${y + 40} ${x + 52},${y + 40}` : `M${x - 52},${y + 40} C${x},${y + 40} ${x + 30},${y + 10} ${x + 52},${y - 44}`;
      return o <= 0 ? null : <g key={k} opacity={o}>
        <rect x={x - 75} y={y - 75} width={150} height={150} rx={18} fill="rgba(4,9,13,0.4)" stroke={isBad ? NEG : W(0.55)} strokeWidth={1.6} />
        <Glow d={curve} c={isBad ? NEG : POS} sw={2.6} e={isBad ? 1 : Math.max(0.35, fl)} />
      </g>; })}
  </Svg>;
};

// 8 · the placebo — capsule; an upload ring paused at half; the "?" (act end)
export const PlaceboEnd: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const up = rp(t, b[0], 1.0, EIO) * 0.5; const fade = 1 - rp(t, b[1], 0.4); const cx = 1500, cy = 300, r = 86;
  return <Svg>
    <Capsule x={800} y={480} w={560} h={200} t={t} e={rp(t, 0, 0.9, EIO)} />
    <Burst t={t} at={b[2]} x={800} y={480} c={C.peach} r={360} />
    <g opacity={rp(t, b[0], 0.4) * fade}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={W(0.2)} strokeWidth={6} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={"#fff"} strokeWidth={6} pathLength={1} strokeDasharray={`${up} 1`} transform={`rotate(-90 ${cx} ${cy})`} strokeLinecap="round" />
      <path d={`M${cx},${cy + 36} V${cy - 34} M${cx - 26},${cy - 8} L${cx},${cy - 34} L${cx + 26},${cy - 8}`} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <QMark t={t} at={b[1]} x={cx} y={cy - 10} size={240} fs={false} />
  </Svg>;
};
