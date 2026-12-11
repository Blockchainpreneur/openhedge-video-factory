// GPT v7 · 01_cold figures. Exports the recurring motif <GiantCube> (the large model as a gold-edged isometric lattice cube).
import React from "react";
import { Svg, L, Hero, P, poly, W15, W30, W55, rp, lerp, c01, Tag, EIO, POS, NEG, C, display } from "../../gpt2/figs/A01";
import { rng, TEAL, GOLD } from "../../gpt2/hooks";
import { Coin, BACK } from "../../carry2/figs/01";
import { Rings, Rays } from "../../orb2/figs/01";
import { QMark } from "../story";
import { SRC, V7 } from "../data";

export { Rings, Rays };

/** Volume multiples vs the tiny model (parameters): tiny 1, small ≈6.4, medium ≈36.4, large (the giant) ≈190. */
export const CUBE_VOL = { tiny: 1, small: SRC.sizes[1][1] / SRC.sizes[0][1], medium: SRC.sizes[2][1] / SRC.sizes[0][1], large: SRC.sizes[3][1] / SRC.sizes[0][1] };

/**
 * THE GIANT (motif): an isometric lattice cube whose VOLUME ∝ parameters.
 * - `size`  = edge (px) of the TINY reference cube; the lattice cell is that tiny cube, so the lattice counts tinies.
 * - `scale` = VOLUME multiple of the tiny cube (1 = tiny, CUBE_VOL.medium ≈ 36.4 = little brother, 190 = the giant). Edge = size·∛scale (190 → ×5.75).
 * - `glow` 0..1 (soft gold halo), `color` edge colour (GOLD = the giant; use TEAL / "#fff" for the brother), `o` opacity.
 * - `x, y` = centre of the cube (anchor "center") or its lowest vertex (anchor "bottom", for cubes standing on a baseline).
 * - `fs` (default true) renders its own full-screen 1920×1080 svg; `fs={false}` returns a bare <g> to compose inside your svg.
 * - `t` (optional) drives a slow twinkle of the lattice nodes. No fixed ids: safe to draw many in one frame.
 */
export const GiantCube: React.FC<{ t?: number; x?: number; y?: number; size?: number; scale?: number; glow?: number; color?: string; o?: number; anchor?: "center" | "bottom"; fs?: boolean; lattice?: boolean }> =
  ({ t = 0, x = 960, y = 470, size = 60, scale = 190, glow = 0, color = GOLD, o = 1, anchor = "center", fs = true, lattice = true }) => {
  const E = size * Math.cbrt(Math.max(1e-6, scale)); const cy = anchor === "bottom" ? y - E : y; const k = 0.866;
  const p = (a: number, b: number, c: number) => [x + (a - b) * k, cy + (a + b) * 0.5 - c - 0] as const;
  // raw centre of [0,E]^3 projects to (0, 0) after shifting by −(E/2)(…): p(E/2,E/2,E/2) = (x, cy + E/2 − E/2) = (x, cy)
  const q = (a: number, b: number, c: number) => p(a, b, c);
  const face = (pts: (readonly [number, number])[]) => pts.map((v, i) => `${i ? "L" : "M"}${v[0].toFixed(1)},${v[1].toFixed(1)}`).join(" ") + " Z";
  const top = face([q(0, 0, E), q(E, 0, E), q(E, E, E), q(0, E, E)]);
  const right = face([q(E, 0, E), q(E, E, E), q(E, E, 0), q(E, 0, 0)]);
  const left = face([q(0, E, E), q(E, E, E), q(E, E, 0), q(0, E, 0)]);
  const cell = size; const n = Math.floor(E / cell - 1e-6); const lines: React.ReactNode[] = [];
  if (lattice) for (let i = 1; i <= n; i++) { const s = i * cell;
    lines.push(<path key={`t${i}`} d={`M${q(s, 0, E).join(",")} L${q(s, E, E).join(",")} M${q(0, s, E).join(",")} L${q(E, s, E).join(",")}`} />);
    lines.push(<path key={`r${i}`} d={`M${q(E, s, E).join(",")} L${q(E, s, 0).join(",")} M${q(E, 0, s).join(",")} L${q(E, E, s).join(",")}`} />);
    lines.push(<path key={`l${i}`} d={`M${q(s, E, E).join(",")} L${q(s, E, 0).join(",")} M${q(0, E, s).join(",")} L${q(E, E, s).join(",")}`} />); }
  const nodes: React.ReactNode[] = [];
  if (lattice && n >= 1 && n <= 12) { const r = rng(7 + n); for (let i = 1; i <= n; i++) for (let j = 1; j <= n; j++) { const ph = r() * 6.28; const tw = 0.25 + 0.55 * Math.max(0, Math.sin(t * 2.2 + ph));
    const [ax, ay] = q(i * cell, j * cell, E), [bx, by] = q(E, i * cell, j * cell), [cx2, cy2] = q(i * cell, E, j * cell);
    nodes.push(<circle key={`a${i}-${j}`} cx={ax} cy={ay} r={2.4} fill={color} opacity={tw} />, <circle key={`b${i}-${j}`} cx={bx} cy={by} r={2.2} fill={color} opacity={tw * 0.8} />, <circle key={`c${i}-${j}`} cx={cx2} cy={cy2} r={2.2} fill={color} opacity={tw * 0.7} />); } }
  const g = <g opacity={o} style={glow > 0 ? { filter: `drop-shadow(0 0 ${6 + 22 * glow}px ${color})` } : undefined}>
    <path d={left} fill={color} fillOpacity={0.07} /><path d={right} fill={color} fillOpacity={0.12} /><path d={top} fill={color} fillOpacity={0.2} />
    <g fill="none" stroke={color} strokeOpacity={0.35} strokeWidth={1.2}>{lines}</g>
    {nodes}
    <g fill="none" stroke={color} strokeWidth={Math.max(2, Math.min(4, E / 60))} strokeLinejoin="round"><path d={top} /><path d={right} /><path d={left} /></g>
  </g>;
  return fs ? <Svg>{g}</Svg> : g;
};

// ── q2 · "a hundred and ninety times bigger": the tiny cube lands (hit), then grows to 190× its volume; ×190 lands on "times".
export const Grow190: React.FC<{ t: number; bGrow: number; bX: number; bBig: number }> = ({ t, bGrow, bX, bBig }) => {
  const land = rp(t, 0, 0.35, BACK); const g = rp(t, bGrow, Math.max(0.4, bX - bGrow), EIO); const vol = Math.pow(190, g); const x = rp(t, bX, 0.35, BACK); const big = rp(t, bBig, 0.5);
  const base = 860, cx = 760, s = 64;
  return <Svg>
    <line x1={200} x2={1720} y1={base} y2={base} stroke={W30} strokeWidth={2} />
    {/* ghost tiny at its original spot, so the jump stays readable */}
    <GiantCube fs={false} t={t} x={300} y={base} anchor="bottom" size={s} scale={1} color="#fff" o={0.9 * c01(g * 3)} lattice={false} />
    <L x={300} y={base + 46} s="1×" size={30} c="#fff" o={c01(g * 3)} />
    <g transform={`translate(${cx},${base}) scale(${lerp(0.4, 1, land)}) translate(${-cx},${-base})`}>
      <GiantCube fs={false} t={t} x={cx} y={base} anchor="bottom" size={s} scale={vol} glow={0.25 + 0.6 * big} />
    </g>
    <Rings x={cx} y={base - s} t={t} at={0.02} c={GOLD} R={260} n={3} />
    {g > 0 && g < 1 && <Rings x={cx} y={base - s * Math.cbrt(vol)} t={t} at={bGrow} c={GOLD} R={420} n={2} />}
    <g opacity={x} transform={`translate(${1290},${470}) scale(${lerp(1.4, 1, x)})`}>
      <text x={0} y={0} fill={GOLD} fontFamily={display} fontWeight={300} fontSize={170} letterSpacing="-0.04em" style={{ fontVariantNumeric: "tabular-nums" }}>×{V7.x190}</text>
    </g>
    <L x={1300} y={540} s="volume ∝ parameters" a="start" size={30} o={x} />
    <Rays x={cx} y={base - 330} t={t} at={bBig} c={GOLD} n={18} r0={380} r1={150} />
  </Svg>;
};

// ── q3 · the giant vs its little brother: error bars; the giant's is slightly HIGHER (worse) → glitch hit. No error values printed (both round to 1.6 %).
export const ErrorDuel: React.FC<{ t: number; bBars: number; bWorse: number; bBro: number }> = ({ t, bBars, bWorse, bBro }) => {
  const base = 780, s = 52; const gx = 560, bx = 1000; const e1 = rp(t, 0, 0.4, BACK), e2 = rp(t, 0.15, 0.4, BACK); const bars = rp(t, bBars, 0.5, EIO); const worse = rp(t, bWorse, 0.35, BACK);
  const gl = t > bWorse && t < bWorse + 0.5 ? Math.sin(t * 90) * 9 * (1 - (t - bWorse) / 0.5) : 0; const bro = rp(t, bBro, 0.4);
  const X0 = 1300, bw = 150, hB = 420, hG = hB + 46 * worse;
  return <Svg>
    <line x1={180} x2={1760} y1={base} y2={base} stroke={W30} strokeWidth={2} />
    <g opacity={e2}><GiantCube fs={false} t={t} x={bx} y={base} anchor="bottom" size={s} scale={CUBE_VOL.medium} color={TEAL} glow={0.5 * bro} /></g>
    <g opacity={e1} transform={`translate(${gl * 0.6},0)`}><GiantCube fs={false} t={t} x={gx} y={base} anchor="bottom" size={s} scale={CUBE_VOL.large} glow={0.3} /></g>
    <L x={gx} y={base + 50} s="25.5M" size={30} c={GOLD} o={e1} /><L x={bx} y={base + 50} s="4.9M" size={30} c={TEAL} o={e2} />
    <Rings x={gx} y={base - 330} t={t} at={0} c={GOLD} R={300} n={3} />
    <Rings x={bx} y={base - 190} t={t} at={bBro} c={TEAL} R={220} n={2} />
    {/* error columns */}
    <g opacity={bars}>
      <L x={X0 + bw + 20} y={base - hB - 70} s="error" size={30} c="#fff" />
      <rect x={X0} y={base - hB * bars} width={bw} height={hB * bars} rx={10} fill={TEAL} fillOpacity={0.35} stroke={TEAL} strokeWidth={3} />
      <g transform={`translate(${gl},0)`}>
        <rect x={X0 + bw + 40} y={base - hB * bars} width={bw} height={hB * bars} rx={10} fill={GOLD} fillOpacity={0.3} stroke={GOLD} strokeWidth={3} />
        {worse > 0 && <rect x={X0 + bw + 40} y={base - hG} width={bw} height={hG - hB} rx={6} fill={NEG} opacity={0.9} />}
        {gl !== 0 && <><rect x={X0 + bw + 40 + 8} y={base - hG - 4} width={bw} height={hG - hB + 8} fill="none" stroke={TEAL} strokeOpacity={0.7} /><rect x={X0 + bw + 40 - 8} y={base - hG + 4} width={bw} height={hG - hB} fill="none" stroke={NEG} strokeOpacity={0.7} /></>}
      </g>
      <line x1={X0 - 20} x2={X0 + 2 * bw + 60} y1={base - hB} y2={base - hB} stroke="#fff" strokeOpacity={0.5} strokeDasharray="5 7" />
      <g opacity={worse} transform={`translate(${X0 + 2 * bw + 80},${base - hG + 10})`}><path d="M0,40 L0,-30 M-16,-12 L0,-32 L16,-12" fill="none" stroke={NEG} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /></g>
    </g>
  </Svg>;
};

// ── q4 · two loss bars: brother −$53,122 vs giant −$37,791; the gap bracketed "$15,331 less" with coins spilling out.
export const LossGap: React.FC<{ t: number; bGap: number; bLess: number }> = ({ t, bGap, bLess }) => {
  const Z = 230, k = 540 / 53122; const bxA = 500, bxB = 960, bw = 300; const dA = rp(t, 0, 0.45, BACK), dB = rp(t, 0.12, 0.45, BACK); const gap = rp(t, bGap, 0.45, EIO); const less = rp(t, bLess, 0.5);
  const yA = Z + 53122 * k * dA, yB = Z + 37791 * k * dB; const yA1 = Z + 53122 * k, yB1 = Z + 37791 * k;
  return <Svg>
    <line x1={300} x2={1500} y1={Z} y2={Z} stroke="#fff" strokeOpacity={0.6} strokeWidth={2} /><L x={290} y={Z + 10} s="$0" a="end" size={30} c="#fff" />
    <GiantCube fs={false} t={t} x={bxA + bw / 2} y={Z - 20} anchor="bottom" size={14} scale={CUBE_VOL.medium} color={TEAL} lattice={false} />
    <GiantCube fs={false} t={t} x={bxB + bw / 2} y={Z - 20} anchor="bottom" size={14} scale={CUBE_VOL.large} />
    <rect x={bxA} y={Z} width={bw} height={yA - Z} rx={8} fill={NEG} fillOpacity={0.55} stroke={NEG} strokeWidth={3} />
    <rect x={bxB} y={Z} width={bw} height={yB - Z} rx={8} fill={NEG} fillOpacity={0.4} stroke={GOLD} strokeWidth={3} />
    <Hero x={bxA + bw / 2} y={yA - 34} s={`−$${(53122).toLocaleString("en-US")}`} size={64} a="middle" c="#fff" o={dA} />
    <Hero x={bxB + bw / 2} y={yB - 34} s={`−$${(37791).toLocaleString("en-US")}`} size={64} a="middle" c="#fff" o={dB} />
    <Rings x={bxA + bw / 2} y={yA} t={t} at={0.3} c={NEG} R={200} n={2} />
    <g opacity={gap}>
      <line x1={bxA + bw} x2={bxB + bw + 40} y1={yA1} y2={yA1} stroke="#fff" strokeOpacity={0.5} strokeDasharray="6 8" />
      <rect x={bxB} y={yB1} width={bw} height={(yA1 - yB1) * gap} fill={POS} fillOpacity={0.18} stroke={POS} strokeDasharray="6 6" strokeWidth={2} />
      <path d={`M${bxB + bw + 40},${yB1} h18 V${yA1} h-18`} fill="none" stroke={POS} strokeWidth={4} />
      <Hero x={bxB + bw + 90} y={(yB1 + yA1) / 2 + 24} s={`$${V7.largeVsBest.toLocaleString("en-US")}`} size={96} c={POS} />
      <L x={bxB + bw + 96} y={(yB1 + yA1) / 2 + 76} s="less" a="start" size={36} c={POS} />
    </g>
    {Array.from({ length: 7 }, (_, i) => { const r = rng(1000 + i * 7919); r(); r(); const e = rp(t, bLess - 0.9 + i * 0.12, 0.6, BACK); const x = 1350 + r() * 380, y = 330 + r() * 160 - (1 - e) * 60;
      return e > 0 ? <Coin key={i} x={x} y={y + (1 - e) * 200} r={34} t={t} s="$" col={POS} o={e * (0.5 + 0.5 * less)} /> : null; })}
  </Svg>;
};

// ── q5 · "Worse brain. Smaller loss.": giant with its error arrow UP (coral) | its loss bar shrinking, arrow DOWN (mint) → the "?" lands between.
export const Paradox: React.FC<{ t: number; bLoss: number; bQ: number }> = ({ t, bLoss, bQ }) => {
  const up = rp(t, 0.05, 0.5, BACK); const lo = rp(t, bLoss, 0.5, BACK); const shrink = rp(t, bLoss + 0.1, 0.6, EIO); const q = rp(t, bQ, 0.5);
  const Z = 300, k = 460 / 53122; const lx = 1420, bw = 170;
  return <Svg>
    <g opacity={1 - 0.45 * q}>
      <GiantCube fs={false} t={t} x={430} y={800} anchor="bottom" size={44} scale={190} glow={0.3} />
      <g transform={`translate(700,${lerp(640, 470, up)})`} opacity={up}><path d="M0,170 L0,-120 M-40,-70 L0,-124 L40,-70" fill="none" stroke={NEG} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /></g>
      <L x={700} y={860} s="error" size={32} c={NEG} o={up} />
      <g opacity={lo}>
        <line x1={lx - 60} x2={lx + bw + 60} y1={Z} y2={Z} stroke="#fff" strokeOpacity={0.5} strokeWidth={2} />
        <rect x={lx} y={Z} width={bw} height={lerp(53122, 37791, shrink) * k} rx={8} fill={NEG} fillOpacity={0.45} stroke={GOLD} strokeWidth={3} />
        <rect x={lx} y={Z + 37791 * k} width={bw} height={Math.max(0, lerp(53122, 37791, shrink) - 37791) * k} fill="none" />
        <line x1={lx - 30} x2={lx + bw + 30} y1={Z + 53122 * k} y2={Z + 53122 * k} stroke={TEAL} strokeDasharray="6 8" strokeWidth={2} opacity={0.8} />
        <g transform={`translate(${lx - 110},${lerp(380, 560, shrink)})`}><path d="M0,-150 L0,120 M-40,70 L0,124 L40,70" fill="none" stroke={POS} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /></g>
        <L x={lx + bw / 2} y={Z + 37791 * k + 60} s="loss" size={32} c={POS} />
      </g>
    </g>
    <QMark t={t} at={bQ} x={1010} y={470} size={380} fs={false} />
  </Svg>;
};

// ── o2 insert · "what it can and can't predict": volatility band (can ✓) vs direction ↑↓ (can't ✕).
export const DirVol: React.FC<{ t: number; bCant: number }> = ({ t, bCant }) => {
  const X0 = 180, X1 = 980, cy = 470; const r = rng(91); let v = 0; const sig = (u: number) => 26 + 70 * Math.pow(Math.sin(u * 2.6 + 0.4), 2);
  const pts = Array.from({ length: 160 }, (_, i) => { const u = i / 159; v = Math.max(-sig(u) * 1.1, Math.min(sig(u) * 1.1, v * 0.9 + (r() - 0.5) * sig(u) * 0.9)); return [lerp(X0, X1, u), cy + v] as const; });
  const draw = rp(t, 0, 0.8, EIO); const n = Math.max(2, Math.floor(pts.length * draw)); const band = rp(t, 0, 0.8, EIO); const ck = rp(t, 0.5, 0.35, BACK); const x = rp(t, bCant, 0.35, BACK);
  const env = (s: number) => Array.from({ length: 81 }, (_, i) => { const u = (i / 80) * band; return [lerp(X0, X1, u), cy + s * sig(u) * 1.25] as const; });
  return <Svg>
    <path d={poly([...env(-1), ...env(1).reverse()]) + " Z"} fill={TEAL} fillOpacity={0.16} stroke={TEAL} strokeWidth={2} />
    <path d={poly(pts.slice(0, n))} fill="none" stroke="#fff" strokeWidth={2.5} />
    <L x={X0} y={cy - 190} s="σ" a="start" size={56} c={TEAL} o={band} />
    <g transform={`translate(${(X0 + X1) / 2},${cy + 250}) scale(${ck})`}><circle r={40} fill={POS} /><path d="M-17,1 L-4,14 L19,-12" fill="none" stroke="#0A0A0A" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /></g>
    <g transform="translate(1440,470)" opacity={rp(t, 0.15, 0.4)}>
      <path d="M-90,120 L-90,-140 M-130,-90 L-90,-144 L-50,-90" fill="none" stroke={POS} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M90,-140 L90,120 M50,70 L90,124 L130,70" fill="none" stroke={NEG} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      <g transform={`translate(0,250) scale(${x})`}><circle r={40} fill={NEG} /><path d="M-15,-15 L15,15 M15,-15 L-15,15" stroke="#0A0A0A" strokeWidth={7} strokeLinecap="round" /></g>
      {x > 0 && <line x1={-200} y1={-180} x2={lerp(-200, 200, x)} y2={lerp(-180, 170, x)} stroke={NEG} strokeWidth={9} strokeLinecap="round" opacity={0.85} />}
    </g>
  </Svg>;
};

// ── o3 insert · "a ten-second test for any AI backtest": a 10-tick stopwatch dial sweeps once; around it the year ring 2020–2026 with 2026 LOCKED (snaps on "backtest").
export const TenSec: React.FC<{ t: number; bLock: number }> = ({ t, bLock }) => {
  const cx = 960, cy = 480, R = 210; const sweep = c01(t / 2.2); const a = -Math.PI / 2 + sweep * Math.PI * 2; const lk = rp(t, bLock, 0.35, BACK); const yrs = rp(t, 0.2, 0.9, EIO);
  const Ya = (k: number) => -Math.PI / 2 + (k / 7) * Math.PI * 2; const RR = R + 80;
  const yArc = (k: number) => { const a0 = Ya(k) + 0.03, a1 = Ya(k) + (Math.PI * 2 / 7) * yrs - 0.03; if (a1 <= a0) return ""; const [x0, y0] = P(cx, cy, RR, a0), [x1, y1] = P(cx, cy, RR, a1); return `M${x0},${y0} A${RR} ${RR} 0 0 1 ${x1},${y1}`; };
  const [lx, ly] = P(cx, cy, RR, Ya(6) + Math.PI / 7);
  return <Svg>
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.4)" stroke="#fff" strokeWidth={3} />
    {Array.from({ length: 10 }, (_, i) => { const aa = -Math.PI / 2 + (i / 10) * Math.PI * 2; const [x0, y0] = P(cx, cy, R - 30, aa), [x1, y1] = P(cx, cy, R - 6, aa); const on = sweep * 10 >= i; return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={on ? C.peach : W55} strokeWidth={on ? 7 : 3} strokeLinecap="round" />; })}
    <path d={`M${cx},${cy} L${P(cx, cy, R - 10, -Math.PI / 2)[0]},${P(cx, cy, R - 10, -Math.PI / 2)[1]} A${R - 10} ${R - 10} 0 ${sweep > 0.5 ? 1 : 0} 1 ${P(cx, cy, R - 10, a)[0]},${P(cx, cy, R - 10, a)[1]} Z`} fill={C.peach} fillOpacity={0.12} />
    <line x1={cx} y1={cy} x2={P(cx, cy, R - 40, a)[0]} y2={P(cx, cy, R - 40, a)[1]} stroke={C.peach} strokeWidth={6} strokeLinecap="round" /><circle cx={cx} cy={cy} r={10} fill="#fff" />
    <Hero x={cx} y={cy + 150} s="10 s" size={60} a="middle" />
    {Array.from({ length: 7 }, (_, k) => <path key={k} d={yArc(k)} fill="none" stroke={k === 6 ? C.peach : k === 5 ? "#C9B8F0" : TEAL} strokeWidth={k === 6 ? 26 + 8 * lk : 22} opacity={k === 6 ? 0.5 + 0.5 * lk : 0.7} />)}
    {Array.from({ length: 7 }, (_, k) => { const [x, y] = P(cx, cy, RR + 78, Ya(k) + Math.PI / 7); return <L key={k} x={x} y={y + 10} s={`${2020 + k}`} size={k === 6 ? 32 : 26} c={k === 6 ? C.peach : "#fff"} o={c01(yrs * 7 - k)} />; })}
    <g transform={`translate(${lx},${ly}) scale(${lerp(1.8, 1, lk)})`} opacity={lk}>
      <path d="M -18 0 L -18 -22 A 18 18 0 0 1 18 -22 L 18 0" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
      <rect x={-28} y={-4} width={56} height={44} rx={10} fill="#fff" /><circle cy={14} r={5} fill="#0A1418" />
    </g>
    <Rings x={lx} y={ly} t={t} at={bLock} c={C.peach} R={160} n={2} />
  </Svg>;
};

// ── loop · "my AI was a genius. For one evening.": a flash wrapper (strobe hit on entry) for any full-screen figure.
export const Flash: React.FC<{ t: number; children: React.ReactNode }> = ({ t, children }) => {
  const st = t < 0.35 ? (Math.floor(t * 24) % 2 ? 0.35 : 1) : 1; const dx = t < 0.35 ? Math.sin(t * 80) * 10 : 0;
  return <div style={{ position: "absolute", inset: 0, opacity: st, transform: `translateX(${dx}px)` }}>{children}<Svg><Rings x={960} y={470} t={t} at={0} c={GOLD} R={520} n={3} /></Svg></div>;
};

// Re-export a promise hit (rings on one of the 4 promise icons from story.tsx Promises4: xs = 330, 750, 1170, 1590; y = 470).
export const PromiseHit: React.FC<{ t: number; i: number; at: number }> = ({ t, i, at }) => <Svg><Rings x={[330, 750, 1170, 1590][i]} y={470} t={t} at={at} c={C.peach} R={240} n={3} /></Svg>;
void W15; void Tag;
