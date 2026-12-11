// carry3 · 09_finale — native figures for the answer: rent is a price. The carried load (small on BTC/ETH, the coin itself at 100 %),
// the load-bearing-walls joke, the 23.2 % stamped as a PRICE tag, paid twice (fees −34.6, broken hedges −3.7), market makers' spread
// (Jane Street + Optiver), the landlord/tenant rule flip, and the autopsy recap. Every printed value is SRC / narration / pure math.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, rng, EIO, GOLD } from "../../gpt2/hooks";
import { Svg, Big, Lb, Pill, pl } from "../../gpt2/figs/A12";
import { LogoAt } from "../../gpt2/media";
import { Coin } from "../../carry2/figs/01";
import { SRC } from "../data";

type Pt = readonly [number, number];
const W = (a: number) => `rgba(255,255,255,${a})`;
const TAU = Math.PI * 2;
const neg = (v: number) => `−${Math.abs(v)}`;
const tx = (x: number, y: number) => `translate(${x},${y})`;

/** A person glyph: head + shoulders, standing at (x, y) = shoulder base. */
export const Person: React.FC<{ x: number; y: number; s?: number; col?: string; o?: number; shades?: boolean }> = ({ x, y, s = 1, col = "#fff", o = 1, shades }) =>
  <g opacity={o} transform={`${tx(x, y)} scale(${s})`}>
    <circle cx={0} cy={-92} r={32} fill={col} />
    <path d="M-62,0 Q-62,-52 0,-52 Q62,-52 62,0 Z" fill={col} />
    {shades && <g><rect x={-26} y={-102} width={22} height={12} rx={4} fill="#04090D" /><rect x={4} y={-102} width={22} height={12} rx={4} fill="#04090D" /><line x1={-4} x2={4} y1={-97} y2={-97} stroke="#04090D" strokeWidth={3} />
      <rect x={-44} y={-132} width={88} height={10} rx={4} fill={col} /><rect x={-26} y={-160} width={52} height={32} rx={6} fill={col} /></g>}
  </g>;

/** A crate (the thing you carry). */
const Crate: React.FC<{ x: number; y: number; s: number; col?: string; o?: number }> = ({ x, y, s, col = C.peach, o = 1 }) =>
  <g opacity={o} transform={tx(x, y)}>
    <rect x={-s / 2} y={-s / 2} width={s} height={s} rx={s * 0.06} fill={col} fillOpacity={0.16} stroke={col} strokeWidth={3} />
    <path d={`M${-s / 2},${-s / 2} L${s / 2},${s / 2} M${s / 2},${-s / 2} L${-s / 2},${s / 2}`} stroke={col} strokeOpacity={0.55} strokeWidth={2} />
    <rect x={-s / 2 + s * 0.12} y={-s / 2 + s * 0.12} width={s * 0.76} height={s * 0.76} fill="none" stroke={col} strokeOpacity={0.4} strokeWidth={1.5} />
  </g>;

/** A coil spring from (x, y0) down to (x, y1), n coils, half-width w. */
const Spring: React.FC<{ x: number; y0: number; y1: number; w?: number; n?: number; col?: string }> = ({ x, y0, y1, w = 60, n = 9, col = POS }) => {
  const pts: Pt[] = [[x, y0], [x, y0 + 10]]; const L = y1 - y0 - 20; for (let i = 0; i < n * 2; i++) pts.push([x + (i % 2 ? w : -w), y0 + 10 + ((i + 0.5) / (n * 2)) * L]); pts.push([x, y1 - 10], [x, y1]);
  return <path d={pl(pts)} fill="none" stroke={col} strokeWidth={4} strokeLinejoin="round" />;
};

/** The villain glyph: a horizontal luggage tag centred at (0,0), w × h, with its hole and string. */
const TagShape: React.FC<{ w: number; h: number; col?: string; fill?: number; draw?: number }> = ({ w, h, col = NEG, fill = 0.14, draw = 1 }) => {
  const n = h * 0.36; const d = `M${-w / 2 + n},${-h / 2} L${w / 2 - 18},${-h / 2} Q${w / 2},${-h / 2} ${w / 2},${-h / 2 + 18} L${w / 2},${h / 2 - 18} Q${w / 2},${h / 2} ${w / 2 - 18},${h / 2} L${-w / 2 + n},${h / 2} L${-w / 2},0 Z`;
  return <g>
    <path d={d} fill={col} fillOpacity={fill * draw} stroke={col} strokeWidth={5} pathLength={1} strokeDasharray={`${draw} 1`} strokeLinejoin="round" />
    <circle cx={-w / 2 + n * 0.75} cy={0} r={h * 0.06} fill="none" stroke={col} strokeWidth={4} opacity={draw} />
  </g>;
};

// ═════════ price · "It's a price": the tag drops in on its string and swings as a damped pendulum, θ(t) = θ₀e^(−γt)cos ωt.
export const PriceIs: React.FC<{ t: number }> = ({ t }) => {
  const px = 960, py = 40, Lr = 470; const drop = rp(t, 0, 0.45); const th = (-24 * (1 - drop) + 12 * Math.cos(t * 4.2) * Math.exp(-1.6 * t) * drop);
  return <Svg>
    <path d={`M${px + Math.sin(-0.5) * Lr},${py + Math.cos(-0.5) * Lr} A${Lr},${Lr} 0 0 0 ${px + Math.sin(0.5) * Lr},${py + Math.cos(0.5) * Lr}`} fill="none" stroke={W(0.18)} strokeWidth={2} strokeDasharray="3 9" />
    {Array.from({ length: 11 }, (_, k) => { const a = -0.5 + k * 0.1; return <line key={k} x1={px + Math.sin(a) * (Lr + 8)} y1={py + Math.cos(a) * (Lr + 8)} x2={px + Math.sin(a) * (Lr + (k % 5 ? 22 : 36))} y2={py + Math.cos(a) * (Lr + (k % 5 ? 22 : 36))} stroke={W(0.35)} strokeWidth={2} />; })}
    <g transform={`rotate(${th} ${px} ${py})`}>
      <line x1={px} y1={py} x2={px} y2={py + 220} stroke="#fff" strokeWidth={2.5} />
      <g transform={`${tx(px, py + 380)} rotate(90)`}><TagShape w={340} h={250} /></g>
      <text x={px} y={py + 450} textAnchor="middle" fill="#fff" fontFamily={display} fontWeight={300} fontSize={170}>%</text>
    </g>
    <circle cx={px} cy={py} r={8} fill="#fff" />
    <Pill x={px} y={780} s="price" bg={NEG} size={44} o={rp(t, 0.35)} />
    <Lb x={1430} y={300} s="θ₀ e^(−γt) cos ωt" size={30} c={C.peach} o={rp(t, 0.5)} />
  </Svg>;
};

// ═════════ carry · somebody pays you to carry something they don't want: the crate arcs from them to you; coins stream back.  b = [paying, carry, don't]
export const CarryLoad: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const A: Pt = [470, 640], B: Pt = [1450, 640]; const u = rp(t, b[1] - 0.25, 1.0, EIO); const pay = rp(t, b[0], 0.5); const dw = rp(t, b[2], 0.5);
  const cx = lerp(A[0], B[0], u), cy = lerp(A[1] - 250, B[1] - 250, u) - Math.sin(Math.PI * u) * 170; const land = c01((t - b[1] - 0.75) / 0.6);
  return <Svg>
    <path d={`M${A[0]},${A[1] - 250} Q960,${A[1] - 600} ${B[0]},${B[1] - 250}`} fill="none" stroke={W(0.2)} strokeWidth={2} strokeDasharray="4 10" />
    <path d={`M${B[0] - 80},${B[1] + 30} Q960,${B[1] + 190} ${A[0] + 80},${A[1] + 30}`} fill="none" stroke={GOLD} strokeOpacity={0.35 * pay} strokeWidth={3} />
    {pay > 0 && Array.from({ length: 7 }, (_, k) => { const f = ((t - b[0]) * 0.55 + k / 7) % 1; const x = lerp(A[0] + 80, B[0] - 80, f), y = A[1] + 30 + Math.sin(Math.PI * f) * 80;
      return <g key={k} opacity={pay * Math.sin(Math.PI * f)}><circle cx={x} cy={y} r={16} fill={GOLD} /><text x={x} y={y + 7} textAnchor="middle" fill="#04090D" fontFamily={display} fontSize={18} fontWeight={600}>$</text></g>; })}
    <Person x={A[0]} y={A[1]} s={1.5} col="#fff" o={rp(t, 0.05)} />
    <Person x={B[0]} y={B[1]} s={1.5} col={C.peach} o={rp(t, 0.15)} />
    <Crate x={cx} y={cy} s={150} col={u > 0.5 ? C.peach : "#fff"} o={rp(t, 0.1)} />
    {land > 0 && <g opacity={land}><line x1={B[0] + 120} x2={B[0] + 120} y1={B[1] - 320} y2={B[1] - 180} stroke={C.peach} strokeWidth={5} /><path d={`M${B[0] + 106},${B[1] - 196} L${B[0] + 120},${B[1] - 172} L${B[0] + 134},${B[1] - 196}`} fill="none" stroke={C.peach} strokeWidth={5} />
      <Lb x={B[0] + 145} y={B[1] - 240} s="m·g" a="start" size={30} c={C.peach} /></g>}
    {dw > 0 && <g opacity={dw}><line x1={A[0] - 150} x2={A[0] - 150 + 70 * dw} y1={A[1] - 320} y2={A[1] - 320} stroke={NEG} strokeWidth={6} strokeLinecap="round" /><path d={`M${A[0] - 92},${A[1] - 336} L${A[0] - 70},${A[1] - 320} L${A[0] - 92},${A[1] - 304}`} fill="none" stroke={NEG} strokeWidth={6} opacity={dw > 0.9 ? 1 : 0} /></g>}
    <Pill x={960} y={800} s="pays you" bg={GOLD} size={30} o={pay} />
    <Pill x={A[0]} y={800} s="don't want it" size={30} o={dw} />
    <Pill x={B[0]} y={800} s="you carry it" bg={C.peach} size={30} o={rp(t, b[1] + 0.6)} />
  </Svg>;
};

// ═════════ calm · on BTC and ETH the load is small: a crate on a spring (Hooke, F = k·x); it shrinks and the spring relaxes.  b = [bitcoin, ethereum, small]
export const SmallLoad: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const x = 960, base = 840, rest = 560; const sh = rp(t, b[2] - 0.15, 0.6, EIO); const s = lerp(190, 70, sh); const comp = 20 + 160 * (s / 190) ** 2;
  const jig = 6 * Math.sin(t * 9) * Math.exp(-3 * Math.max(0, t - b[2])) * (t > b[2] ? 1 : 0); const py = rest + comp + jig;
  return <><Svg>
    <line x1={x - 220} x2={x + 220} y1={base} y2={base} stroke="#fff" strokeWidth={4} />
    {Array.from({ length: 12 }, (_, k) => <line key={k} x1={x - 210 + k * 38} y1={base} x2={x - 230 + k * 38} y2={base + 22} stroke={W(0.4)} strokeWidth={2} />)}
    <Spring x={x} y0={py + 8} y1={base} />
    <rect x={x - 170} y={py} width={340} height={14} rx={7} fill="#fff" />
    <Crate x={x} y={py - s / 2} s={s} col={sh > 0.5 ? POS : C.peach} />
    {/* the ruler measuring the compression x */}
    <line x1={x + 300} x2={x + 300} y1={rest} y2={py} stroke={C.peach} strokeWidth={4} />
    <line x1={x + 280} x2={x + 320} y1={rest} y2={rest} stroke={C.peach} strokeWidth={3} /><line x1={x + 280} x2={x + 320} y1={py} y2={py} stroke={C.peach} strokeWidth={3} />
    <line x1={x + 180} x2={x + 280} y1={rest} y2={rest} stroke={W(0.3)} strokeDasharray="4 6" />
    <Lb x={x + 340} y={(rest + py) / 2 + 10} s="x" a="start" size={34} c={C.peach} />
    <Lb x={x - 420} y={600} s="F = k · x" size={44} c={C.peach} o={rp(t, 0.5)} />
    <Pill x={x} y={360} s="small" bg={POS} size={40} o={rp(t, b[2])} />
  </Svg>
    <LogoAt slug="bitcoin" t={t} at={b[0]} x={760} y={190} h={84} />
    <LogoAt slug="ethereum" t={t} at={b[1]} x={1160} y={190} h={84} /></>;
};

// ═════════ hedge holds + trading is rare: +1 and −1 lock at Δ = 0; then 7 years of funding payments vs the 314 rebalances.  b = [trading, rare]
const REB = (() => { const q = rng(314); return Array.from({ length: SRC.rebalances }, () => q()).sort((a, c) => a - c); })();
export const HedgeRare: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const x0 = 260, x1 = 1660, ty = 760; const l = rp(t, 0.0, 0.45, EIO); const s = rp(t, 0.2, 0.45, EIO); const hold = rp(t, 0.55, 0.4); const sweep = rp(t, b[0] - 0.2, 0.9, (v) => v); const big = rp(t, b[1], 0.4);
  const wob = 22 * Math.sin(t * 10) * Math.exp(-2.5 * t);
  const yr = (y: number) => lerp(x0, x1, (y - (2019 + 330 / 365)) / ((2026 + 291 / 365) - (2019 + 330 / 365)));
  return <Svg>
    <line x1={640} x2={lerp(640, 1280, l)} y1={250} y2={250} stroke={POS} strokeWidth={10} strokeLinecap="round" />
    {l > 0.95 && <path d="M1250,226 L1284,250 L1250,274" fill="none" stroke={POS} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />}
    <line x1={1280} x2={lerp(1280, 640 + wob, s)} y1={300} y2={300} stroke={NEG} strokeWidth={10} strokeLinecap="round" />
    {s > 0.95 && <path d={`M${670 + wob},276 L${636 + wob},300 L${670 + wob},324`} fill="none" stroke={NEG} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />}
    <Lb x={600} y={260} s="+1" a="end" size={34} c={POS} o={l} /><Lb x={1320} y={310} s="−1" a="start" size={34} c={NEG} o={s} />
    <g opacity={hold}><circle cx={960} cy={275} r={lerp(240, 150, hold)} fill="none" stroke={POS} strokeOpacity={0.5} strokeWidth={3} strokeDasharray="6 8" />
      <Lb x={960} y={180} s="Δ = 0" size={40} c="#fff" /><Pill x={960} y={420} s="the hedge holds" bg={POS} size={30} /></g>
    {/* the timeline: 15,107 funding payments as a dense band, the 314 rebalances as ticks */}
    <g opacity={rp(t, b[0] - 0.4, 0.4)}>
      <rect x={x0} y={ty - 6} width={(x1 - x0) * sweep} height={12} fill={GOLD} opacity={0.35} />
      <line x1={x0} x2={x1} y1={ty} y2={ty} stroke={W(0.4)} strokeWidth={2} />
      {[2020, 2021, 2022, 2023, 2024, 2025, 2026].map((y) => <g key={y}><line x1={yr(y)} x2={yr(y)} y1={ty + 8} y2={ty + 20} stroke={W(0.5)} /><Lb x={yr(y)} y={ty + 52} s={`${y}`} size={22} c={W(0.55)} /></g>)}
      {REB.map((f, k) => f <= sweep && <line key={k} x1={lerp(x0, x1, f)} x2={lerp(x0, x1, f)} y1={ty - 14} y2={ty - 50} stroke={C.peach} strokeWidth={2} />)}
      <Lb x={x0} y={ty - 74} s={`${SRC.payments.toLocaleString("en-US")} payments`} a="start" size={24} c={GOLD} />
    </g>
    <g opacity={big}><Big x={1500} y={620} s={`${SRC.rebalances}`} size={120} c={C.peach} /><Lb x={1500} y={520} s="rebalances" size={28} c="#fff" /></g>
  </Svg>;
};

// ═════════ wild · on a coin paying 100 %, you carry the coin itself: the glitching coin drops onto the spring and bottoms it out.  b = [hundred, carry, itself]
export const WildCoin: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const x = 960, base = 860, rest = 560; const ap = rp(t, b[0] - 0.1, 0.5); const fl = rp(t, b[1] - 0.2, Math.max(0.5, b[2] - b[1]), EIO);
  const hit = t > b[2] - 0.2 + 0.05; const after = c01((t - b[2] + 0.15) / 0.3); const comp = lerp(20, 230, after); const shake = hit ? 10 * Math.sin(t * 40) * Math.exp(-5 * Math.max(0, t - b[2] + 0.15)) : 0;
  const py = rest + comp; const r = 140; const cx = lerp(1460, x, fl), cy = lerp(330, py - r, fl) - Math.sin(Math.PI * fl) * 120;
  return <Svg><g transform={tx(shake, 0)}>
    <line x1={x - 220} x2={x + 220} y1={base} y2={base} stroke="#fff" strokeWidth={4} />
    {Array.from({ length: 12 }, (_, k) => <line key={k} x1={x - 210 + k * 38} y1={base} x2={x - 230 + k * 38} y2={base + 22} stroke={W(0.4)} strokeWidth={2} />)}
    <Spring x={x} y0={py + 8} y1={base} col={after > 0.2 ? NEG : POS} n={after > 0.5 ? 7 : 9} />
    <rect x={x - 170} y={py} width={340} height={14} rx={7} fill="#fff" />
    <Crate x={x} y={py - 35} s={70} col={POS} o={1 - fl} />
    {ap > 0 && [0, 1, 2].map((k) => { const f = ((t * 0.8 + k / 3) % 1); return <circle key={k} cx={cx} cy={cy} r={r + 20 + f * 120} fill="none" stroke={NEG} strokeWidth={3} opacity={ap * (1 - f) * 0.7} />; })}
    <Coin x={cx} y={cy} r={r} t={t} s="100%" size={70} col={NEG} glitch={ap * 0.3} o={ap} />
    {after > 0 && after < 1 && <circle cx={x} cy={py} r={120 + 380 * after} fill="none" stroke={NEG} strokeWidth={6} opacity={1 - after} />}
  </g>
    <Pill x={1460} y={520} s="rent" bg={GOLD} size={32} o={ap * (1 - fl)} />
    <Pill x={x} y={180} s="the coin itself" bg={NEG} size={40} o={rp(t, b[2])} />
  </Svg>;
};

// ═════════ walls · renting your flat to a stranger: triple rent, in cash, "are the walls load-bearing?" — the walls light up, a hammer swings.  b = [stranger, triple, cash, asks, walls]
export const Walls: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const X0 = 280, X1 = 920, Y0 = 250, Y1 = 790, apex = 110; const bd = rp(t, 0, 0.8, EIO); const st = rp(t, b[0] - 0.2, 0.5); const tr = rp(t, b[1], 0.6, EIO); const cash = rp(t, b[2] - 0.1, 0.4);
  const ask = rp(t, b[3], 0.4); const wl = rp(t, b[4] - 0.1, 0.4); const sw = rp(t, b[4] + 0.35, 0.35, EIO); const crack = rp(t, b[4] + 0.65, 0.4);
  const walls = [493, 707]; const sx = 1310, sy = 760;
  return <Svg>
    {/* the flat: outline, roof, floors, interior walls */}
    <path d={`M${X0},${Y1} L${X0},${Y0} L${(X0 + X1) / 2},${apex} L${X1},${Y0} L${X1},${Y1} Z`} fill="rgba(4,9,13,0.4)" stroke="#fff" strokeWidth={4} pathLength={1} strokeDasharray={`${bd} 1`} strokeLinejoin="round" />
    <line x1={X0} x2={lerp(X0, X1, bd)} y1={520} y2={520} stroke={W(0.6)} strokeWidth={3} />
    {walls.map((x, k) => <g key={k}>
      <line x1={x} x2={x} y1={Y0} y2={lerp(Y0, Y1, bd)} stroke={wl > 0 ? NEG : W(0.6)} strokeWidth={wl > 0 ? 6 + 6 * wl * (0.6 + 0.4 * Math.sin(t * 9)) : 3} />
      {wl > 0 && <rect x={x - 22} y={Y0} width={44} height={Y1 - Y0} fill={NEG} opacity={0.12 * wl} />}</g>)}
    {[[386, 380], [600, 380], [814, 380], [386, 650], [814, 650]].map(([x, y], k) => <rect key={k} x={x - 44} y={y - 50} width={88} height={100} rx={6} fill="none" stroke={W(0.35)} strokeWidth={2} opacity={bd} />)}
    <rect x={560} y={680} width={80} height={110} rx={6} fill="none" stroke={W(0.5)} strokeWidth={2.5} opacity={bd} />
    {crack > 0 && <path d={pl([[493, 520], [478, 560], [506, 600], [482, 640], [510, 690], [486, 740], [500, 790]].slice(0, Math.max(2, Math.round(7 * crack))) as unknown as Pt[])} fill="none" stroke="#fff" strokeWidth={4} />}
    {/* the sledgehammer, swinging at the left wall */}
    {sw > 0 && <g transform={`rotate(${lerp(-70, 0, sw)} 330 660)`} opacity={rp(t, b[4] + 0.3, 0.2)}>
      <line x1={330} y1={660} x2={470} y2={560} stroke={C.peach} strokeWidth={9} strokeLinecap="round" />
      <rect x={452} y={520} width={46} height={80} rx={6} fill={C.peach} transform="rotate(-36 475 560)" /></g>}
    {/* the stranger */}
    <Person x={sx} y={sy} s={1.7} col="#fff" o={st} shades />
    {/* rent: one bar → three, in cash */}
    <g opacity={st}>
      <line x1={1520} x2={1800} y1={sy} y2={sy} stroke={W(0.5)} strokeWidth={2} />
      {[0, 1, 2].map((k) => { const e = k === 0 ? 1 : c01(tr * 3 - (k - 1) * 1.2); return <rect key={k} x={1560 + k * 76} y={sy - 130 * e} width={60} height={130 * e} rx={6} fill={k ? GOLD : "#fff"} fillOpacity={k ? 0.85 : 0.6} />; })}
      <Lb x={1660} y={sy + 46} s="rent" size={26} c={W(0.7)} />
      <Big x={1660} y={sy - 170} s={tr > 0.5 ? "3×" : "1×"} size={70} c={tr > 0.5 ? GOLD : "#fff"} />
    </g>
    {cash > 0 && Array.from({ length: 6 }, (_, k) => { const f = c01((t - b[2] - k * 0.12) / 0.7); const x = lerp(sx - 130, 1000 + k * 14, f), y = lerp(sy - 20, 470 + k * 26, f) - Math.sin(Math.PI * f) * 60;
      return f > 0 && <g key={k} transform={`translate(${x},${y}) rotate(${(k - 2.5) * 10 + f * 30})`}><rect x={-40} y={-20} width={80} height={40} rx={4} fill={POS} fillOpacity={0.8} /><text x={0} y={9} textAnchor="middle" fill="#04090D" fontFamily={display} fontWeight={600} fontSize={24}>$</text></g>; })}
    <Pill x={1100} y={300} s="in cash" bg={POS} size={30} o={cash} />
    {ask > 0 && <g opacity={ask} transform={`translate(${sx + 40},${sy - 420}) scale(${0.6 + 0.4 * ask})`}>
      <path d="M-90,-60 Q-90,-110 -40,-110 L80,-110 Q130,-110 130,-60 L130,-10 Q130,40 80,40 L-20,40 L-60,80 L-50,40 Q-90,40 -90,-10 Z" fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={3} />
      <text x={20} y={-10} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={90} fontWeight={300}>?</text></g>}
    <Pill x={600} y={850} s="load-bearing?" bg={NEG} size={32} o={wl} />
  </Svg>;
};

// ═════════ tag · THE CALLBACK: the cold open's 23.2 % slams in, already inside the coral tag; "yield" is struck; PRICE is stamped.  b = [yield, price]
export const TagStamp: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 540; const fly = rp(t, 0, 0.22, EIO); const imp = c01((t - 0.22) / 0.7); const shake = t > 0.22 ? 14 * Math.sin(t * 50) * Math.exp(-7 * (t - 0.22)) : 0;
  const nx = lerp(430, cx + 40, fly), ny = lerp(520, cy - 20, fly), ns = lerp(112, 210, fly);
  const yl = rp(t, b[0] - 0.35, 0.35); const ys = rp(t, b[0] + 0.15, 0.3, EIO); const st = rp(t, b[1], 0.16); const stImp = c01((t - b[1] - 0.16) / 0.6);
  return <Svg><g transform={tx(shake, shake * 0.4)}>
    {imp > 0 && imp < 1 && [0, 0.18].map((d, k) => { const f = c01((imp - d) / 0.8); return <circle key={k} cx={cx} cy={cy} r={250 + 520 * f} fill="none" stroke={NEG} strokeWidth={8 * (1 - f) + 1} opacity={1 - f} />; })}
    <g transform={`${tx(cx, cy)} scale(${lerp(1.25, 1, rp(t, 0.18, 0.25))})`} opacity={rp(t, 0.12, 0.12)}>
      <line x1={-390} y1={0} x2={-560} y2={-170} stroke="#fff" strokeWidth={3} />
      <TagShape w={760} h={440} draw={rp(t, 0.15, 0.3)} />
    </g>
    <text x={nx} y={ny + ns * 0.34} textAnchor="middle" fill={NEG} fontFamily={display} fontWeight={300} fontSize={ns} letterSpacing="-0.04em" style={{ fontVariantNumeric: "tabular-nums" }}>{`${SRC.gFunding}%`}</text>
    {st > 0 && <g transform={`translate(${cx + 40},${cy + 150}) rotate(-8) scale(${lerp(1.8, 1, st)})`} opacity={st}>
      <rect x={-200} y={-62} width={400} height={124} rx={14} fill="none" stroke={GOLD} strokeWidth={8} />
      <rect x={-186} y={-48} width={372} height={96} rx={8} fill="none" stroke={GOLD} strokeWidth={2.5} />
      <text x={0} y={30} textAnchor="middle" fill={GOLD} fontFamily={display} fontWeight={600} fontSize={84} letterSpacing="0.12em">PRICE</text></g>}
    {stImp > 0 && stImp < 1 && <circle cx={cx + 40} cy={cy + 150} r={200 + 300 * stImp} fill="none" stroke={GOLD} strokeWidth={5} opacity={1 - stImp} />}
  </g>
    <g opacity={yl}><Pill x={cx} y={190} s="yield" size={40} />
      <line x1={cx - 90} x2={lerp(cx - 90, cx + 90, ys)} y1={190} y2={190} stroke={NEG} strokeWidth={8} strokeLinecap="round" opacity={ys > 0 ? 1 : 0} /></g>
  </Svg>;
};

// ═════════ twice · the greedy one paid the tag twice: rent in +23.2, out ① fees −34.6, ② hedges that broke −3.7 (each from zero).  b = [twice, fees, hedges, broke]
export const PaidTwice: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const base = 470, k = 9; const xi = 540, xf = 1000, xh = 1420; const ei = rp(t, 0.05, 0.6, EIO); const ef = rp(t, b[1] - 0.1, 0.6, EIO); const eh = rp(t, b[2] - 0.1, 0.5, EIO); const br = rp(t, b[3], 0.5, EIO);
  const hIn = SRC.gFunding * k * ei, hF = -SRC.gFees * k * ef, hH = -SRC.gHedge * k * eh;
  const num = (x: number, n: string, at: number) => { const e = rp(t, at, 0.4); return <g opacity={e} transform={`${tx(x, 330)} scale(${0.6 + 0.4 * e})`}><circle r={34} fill="none" stroke={NEG} strokeWidth={4} /><text y={14} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={40} fontWeight={500}>{n}</text></g>; };
  return <Svg>
    <line x1={360} x2={1600} y1={base} y2={base} stroke={W(0.5)} strokeWidth={2} />
    <rect x={xi - 70} y={base - hIn} width={140} height={hIn} rx={8} fill={GOLD} opacity={0.75} />
    <g transform={`translate(${xi},${base - hIn - 70}) rotate(90) scale(0.32)`} opacity={ei}><TagShape w={300} h={200} /></g>
    <Big x={xi + 90} y={base - hIn + 40} s={`+${SRC.gFunding}`} size={54} c={GOLD} a="start" o={ei} />
    <Pill x={xi} y={base + 50} s="rent in" bg={GOLD} size={28} o={ei} />
    <rect x={xf - 70} y={base} width={140} height={hF} rx={8} fill={NEG} opacity={0.8} />
    <Big x={xf} y={base + hF + 70} s={neg(SRC.gFees)} size={64} c={NEG} o={ef} />
    <Pill x={xf} y={base - 50} s="fees" bg={NEG} size={30} o={ef} />
    <rect x={xh - 70} y={base} width={140} height={hH} rx={8} fill={NEG} opacity={0.8} />
    <Big x={xh} y={base + hH + 64} s={neg(SRC.gHedge)} size={54} c={NEG} o={eh} />
    <Pill x={xh} y={base - 50} s="hedges that broke" bg={NEG} size={30} o={eh} />
    {/* the hedge: two chain links that snap on "broke" */}
    <g opacity={eh} transform={tx(xh, 680)}>
      <rect x={-86 - 30 * br} y={-24} width={96} height={48} rx={24} fill="none" stroke={W(0.85)} strokeWidth={6} transform={`rotate(${-20 * br} ${-38 - 30 * br} 0)`} />
      <rect x={-10 + 30 * br} y={-24} width={96} height={48} rx={24} fill="none" stroke={br > 0.2 ? NEG : W(0.85)} strokeWidth={6} transform={`rotate(${25 * br} ${38 + 30 * br} 0)`} />
      {br > 0 && br < 1 && Array.from({ length: 8 }, (_, j) => { const a = (j / 8) * TAU; return <line key={j} x1={Math.cos(a) * 20} y1={Math.sin(a) * 20} x2={Math.cos(a) * (20 + 70 * br)} y2={Math.sin(a) * (20 + 70 * br)} stroke={NEG} strokeWidth={3} opacity={1 - br} />; })}
    </g>
    {num(xf, "1", b[0] - 0.1)}{num(xh, "2", b[0] + 0.15)}
  </Svg>;
};

// ═════════ jane · market makers earn the spread: quote channel (bid / ask), Jane Street and Optiver.  b = [jane, optiver]
const MID = (() => { const q = rng(71); let v = 0; return Array.from({ length: 160 }, () => (v += (q() - 0.5) * 22)); })();
export const MakerSpread: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const X0 = 180, X1 = 1500, yc = 540, s = 46; const d = rp(t, 0.05, 1.2, EIO); const n = Math.max(2, Math.round(MID.length * d));
  const P = (i: number, o: number): Pt => [X0 + (i / (MID.length - 1)) * (X1 - X0), yc + MID[i] - o];
  const ask = Array.from({ length: n }, (_, i) => P(i, s)), bid = Array.from({ length: n }, (_, i) => P(i, -s)), mid = Array.from({ length: n }, (_, i) => P(i, 0));
  const E = mid[n - 1]; const br = rp(t, 1.2, 0.5);
  return <><Svg>
    <path d={`${pl(ask)} ${pl(bid.slice().reverse()).replace(/^M/, "L")} Z`} fill={C.peach} opacity={0.12} />
    <path d={pl(ask)} fill="none" stroke={NEG} strokeWidth={3} /><path d={pl(bid)} fill="none" stroke={POS} strokeWidth={3} />
    <path d={pl(mid)} fill="none" stroke={W(0.5)} strokeWidth={1.5} strokeDasharray="4 6" />
    <g opacity={br}><path d={`M${E[0] + 40},${E[1] - s} l14,0 l0,${2 * s} l-14,0`} fill="none" stroke="#fff" strokeWidth={3} />
      <Pill x={E[0] + 150} y={E[1]} s="spread" bg={C.peach} size={30} />
      <Lb x={E[0] + 30} y={E[1] - s - 18} s="ask" a="start" size={26} c={NEG} /><Lb x={E[0] + 30} y={E[1] + s + 36} s="bid" a="start" size={26} c={POS} /></g>
    <Lb x={960} y={880} s="spread = ask − bid" size={34} c={C.peach} o={rp(t, 1.6)} />
  </Svg><LogoAt slug="jane-street" t={t} at={b[0]} x={720} y={170} h={80} /><LogoAt slug="optiver" t={t} at={b[1]} x={1200} y={170} h={80} /></>;
};

// ═════════ rule · who pays you, and why? Rent flows left → right into the landlord's house; then the two nodes swap seats:
//            you end up on the paying side. "You're the tenant."  b = [if, who, why, landlord, you're, tenant]
export const RuleFlip: React.FC<{ t: number; b: [number, number, number, number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 500, RX = 440, RY = 230; const f = rp(t, b[4] - 0.15, 0.45, EIO);
  const A: Pt = [cx + RX * Math.cos(Math.PI + Math.PI * f), cy + RY * Math.sin(Math.PI + Math.PI * f)];
  const B: Pt = [cx + RX * Math.cos(Math.PI * f), cy + RY * Math.sin(Math.PI * f)];
  const ring = rp(t, 0, 0.7, EIO); const flow = rp(t, b[0] - 0.2, 0.5); const who = rp(t, b[1], 0.35) * (1 - rp(t, b[4] - 0.2, 0.3)); const why = rp(t, b[2], 0.35) * (1 - rp(t, b[4] - 0.2, 0.3));
  const house = rp(t, b[3] - 0.1, 0.5, EIO); const ten = rp(t, b[5], 0.18); const tenImp = c01((t - b[5] - 0.18) / 0.6); const flipped = f > 0.5;
  const L: Pt = [cx - RX, cy], R: Pt = [cx + RX, cy];
  return <Svg>
    <circle cx={cx} cy={cy} r={470} fill="none" stroke={C.peach} strokeOpacity={0.22} strokeWidth={2} strokeDasharray="3 10" pathLength={1} transform={`rotate(${-90 + t * 6} ${cx} ${cy})`} opacity={ring} />
    <ellipse cx={cx} cy={cy} rx={RX} ry={RY} fill="none" stroke={W(0.15)} strokeWidth={2} strokeDasharray="4 10" opacity={rp(t, b[4] - 0.4, 0.3)} />
    {/* rent flow: always left → right on screen */}
    <line x1={L[0] + 110} x2={R[0] - 150} y1={cy} y2={cy} stroke={flipped ? NEG : GOLD} strokeOpacity={0.35 * flow} strokeWidth={4} />
    {flow > 0 && Array.from({ length: 6 }, (_, k) => { const u = ((t * 0.6 + k / 6) % 1); const x = lerp(L[0] + 110, R[0] - 150, u);
      return <circle key={k} cx={x} cy={cy} r={14} fill={flipped ? NEG : GOLD} opacity={flow * Math.sin(Math.PI * u) * (f > 0.15 && f < 0.85 ? 0.2 : 1)} />; })}
    {/* the landlord's house sits on the right seat */}
    <g opacity={house}>
      <path d={`M${R[0] - 130},${cy + 130} L${R[0] - 130},${cy - 90} L${R[0]},${cy - 200} L${R[0] + 130},${cy - 90} L${R[0] + 130},${cy + 130} Z`} fill="rgba(242,211,190,0.06)" stroke={C.peach} strokeWidth={4} strokeLinejoin="round" pathLength={1} strokeDasharray={`${house} 1`} />
      <Pill x={R[0]} y={cy - 250} s="landlord" bg={C.peach} size={32} />
    </g>
    {/* the payer ("them") and you */}
    <g transform={tx(A[0], A[1])}><circle r={86} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={3} /><text y={14} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={40}>them</text></g>
    <g transform={tx(B[0], B[1])}><circle r={86} fill="rgba(242,211,190,0.16)" stroke={flipped ? NEG : C.peach} strokeWidth={4} /><text y={14} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={40}>you</text></g>
    <Pill x={A[0]} y={A[1] - 140} s="who?" bg={GOLD} size={34} o={who} />
    <Pill x={cx} y={cy - 80} s="why?" bg={GOLD} size={34} o={why} />
    {ten > 0 && <g transform={`translate(${L[0]},${cy + 190}) rotate(-7) scale(${lerp(1.8, 1, ten)})`} opacity={ten}>
      <rect x={-190} y={-52} width={380} height={104} rx={12} fill="none" stroke={NEG} strokeWidth={7} />
      <text x={0} y={25} textAnchor="middle" fill={NEG} fontFamily={display} fontWeight={600} fontSize={68} letterSpacing="0.1em">TENANT</text></g>}
    {tenImp > 0 && tenImp < 1 && <circle cx={L[0]} cy={cy + 190} r={180 + 260 * tenImp} fill="none" stroke={NEG} strokeWidth={5} opacity={1 - tenImp} />}
    <Pill x={cx} y={120} s="the rule" size={34} o={ring} />
  </Svg>;
};

// ═════════ d2 · the autopsy: the greedy one paid more in fees (−34.6) than it ever collected (+23.2).  b = [fees, collected]
export const FeesVsRent: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const x0 = 520, k = 24; const ef = rp(t, b[0] - 0.2, 0.6, EIO); const ec = rp(t, b[1] - 0.25, 0.6, EIO); const v = rp(t, b[1] + 0.45, 0.4);
  const xf = x0 - SRC.gFees * k * ef, xc = x0 + SRC.gFunding * k * ec;
  return <Svg>
    <line x1={x0} x2={x0} y1={300} y2={700} stroke={W(0.6)} strokeWidth={3} />
    <rect x={x0} y={360} width={xf - x0} height={90} rx={10} fill={NEG} fillOpacity={0.75} />
    <Lb x={x0 - 24} y={416} s="fees" a="end" size={32} c={NEG} o={ef} />
    <Big x={xf + 24} y={430} s={neg(SRC.gFees)} size={60} c={NEG} a="start" o={ef} />
    <rect x={x0} y={530} width={Math.max(0, xc - x0)} height={90} rx={10} fill={GOLD} fillOpacity={0.75} />
    <Lb x={x0 - 24} y={586} s="collected" a="end" size={32} c={GOLD} o={ec} />
    <Big x={xc + 24} y={600} s={`+${SRC.gFunding}`} size={60} c={GOLD} a="start" o={ec} />
    <g opacity={v}><line x1={x0 + SRC.gFunding * k} x2={x0 + SRC.gFunding * k} y1={330} y2={650} stroke="#fff" strokeWidth={2} strokeDasharray="6 6" />
      <rect x={x0 + SRC.gFunding * k} y={350} width={(-SRC.gFees - SRC.gFunding) * k} height={110} fill="none" stroke="#fff" strokeWidth={3} strokeDasharray="8 6" /></g>
    <Pill x={960} y={760} s="fees > rent" bg={NEG} size={36} o={v} />
  </Svg>;
};

