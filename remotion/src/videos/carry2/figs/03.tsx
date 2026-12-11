// Carry v2 · 03_bill — "2019, the bill": the perpetual (product map → expiry cone → settlement sawtooth → T = ∞),
// Shiller 1993 → Nobel 2013 → BitMEX 2016 orbit → exchange network, the tether, the funding receipt, the 8-hour Dirac comb,
// above/below flows, the potential well (F = −kx), leverage lattice + liquidation floors, 1 bp of 10,000, 1,095 lattice → 10.95 %,
// the crowd, Brazil 97 %, Taiwan < 1 %, the gym receipt and the unsummed Σ.
import React from "react";
import { Svg, L, Hero, P, arc, poly, W30, W15, W55, nrm, rp, lerp, c01, Tag, EIO, smoothPath, POS, NEG, C, display } from "../../gpt2/figs/A01";
import { rng, GOLD, TEAL, fmt } from "../../gpt2/hooks";
import { LogoAt } from "../../gpt2/media";
import { SRC, PAYMENTS, CHAPTERS } from "../data";

export const LIN = (x: number) => x;
export const W = (a: number) => `rgba(255,255,255,${a})`;
const PE = (a: number) => `rgba(242,211,190,${a})`;

/** The v2 dollar: peach coin with a rotating dashed inner ring and its balance. */
export const Coin: React.FC<{ x: number; y: number; r?: number; t: number; val?: string; col?: string; o?: number; s?: number }> = ({ x, y, r = 80, t, val = `$${CHAPTERS[0].bal.toFixed(2)}`, col = C.peach, o = 1, s = 1 }) =>
  <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={r + 16} fill="none" stroke={col} strokeOpacity={0.25} strokeWidth={1.5} />
    <circle r={r} fill={col === C.peach ? "rgba(242,211,190,0.14)" : "rgba(4,9,13,0.5)"} stroke={col} strokeWidth={3} />
    <circle r={r * 0.84} fill="none" stroke={col} strokeOpacity={0.5} strokeDasharray="3 7" transform={`rotate(${t * 40})`} />
    <text y={r * 0.19} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={r * 0.52} fontWeight={400} letterSpacing="-0.02em" style={{ fontVariantNumeric: "tabular-nums" }}>{val}</text>
  </g>;

/** The bill motif: a receipt tape (stroke only, torn zigzag bottom) printing `n` lines; `scroll` moves the paper up. */
export const Receipt: React.FC<{ x: number; y: number; w: number; h: number; n: number; t: number; col?: string; head?: string; rate?: number }> = ({ x, y, w, h, n, t, col = C.peach, head, rate = 3 }) => {
  const lh = 34; const printed = Math.max(0, n); const off = Math.max(0, printed * lh - (h - 110)); const q = rng(77);
  const lines = Array.from({ length: Math.ceil(printed) }, (_, i) => ({ i, len: 0.25 + q() * 0.25, amt: 0.08 + q() * 0.1 }));
  const zig = Array.from({ length: 13 }, (_, k) => [x - w / 2 + (k / 12) * w, y + h + (k % 2 ? 14 : 0)] as const);
  return <g>
    <line x1={x - w / 2 - 30} x2={x + w / 2 + 30} y1={y} y2={y} stroke={W(0.6)} strokeWidth={4} strokeLinecap="round" />
    <path d={`M${x - w / 2},${y} V${y + h} ${zig.map((p) => `L${p[0]},${p[1]}`).join(" ")} L${x + w / 2},${y} `} fill="rgba(4,9,13,0.35)" stroke={W(0.55)} strokeWidth={2} />
    <clipPath id={`rc${x}${y}`}><rect x={x - w / 2} y={y + 6} width={w} height={h - 6} /></clipPath>
    <g clipPath={`url(#rc${x}${y})`}>
      {head && <g transform={`translate(0,${-off})`}><Tag x={x} y={y + 52} s={head} size={26} bg={col} /></g>}
      {lines.map(({ i, len, amt }) => { const yy = y + 110 + i * lh - off; const e = c01(printed - i); if (yy < y - 20) return null;
        return <g key={i} opacity={e}><circle cx={x - w / 2 + 34} cy={yy} r={5} fill={col} /><line x1={x - w / 2 + 54} x2={x - w / 2 + 54 + (w - 120) * len} y1={yy} y2={yy} stroke={W(0.45)} strokeWidth={5} strokeLinecap="round" />
          <line x1={x + w / 2 - 30 - (w * amt)} x2={x + w / 2 - 30} y1={yy} y2={yy} stroke={col} strokeWidth={5} strokeLinecap="round" /></g>; })}
    </g>
    {/* print head pulse */}
    {printed > 0 && <circle cx={x} cy={y} r={10 + 26 * ((t * rate) % 1)} fill="none" stroke={col} strokeWidth={2} opacity={1 - ((t * rate) % 1)} />}
  </g>;
};

const walk = (seed: number, n: number, vol = 1) => { const q = rng(seed); const o = [0]; for (let i = 1; i < n; i++) o.push(o[i - 1] + nrm(q) * vol); return o; };

// 1 · notbtc / perp — the market as a treemap: the Bitcoin cell is not the biggest; the perpetual cell fills with trades
const CELLS: [number, number, number, number][] = [[200, 170, 1090, 860], [1110, 170, 1720, 470], [1110, 490, 1420, 860], [1440, 490, 1720, 690], [1440, 710, 1720, 860]];
const VOL = (() => { const q = rng(31); return Array.from({ length: 260 }, () => [q(), q(), q()] as const); })();
export const ProductMap: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const no = rp(t, b[0], 0.5), pp = rp(t, b[1], 0.6);
  return <>
    <Svg>
      {CELLS.map(([x0, y0, x1, y1], i) => { const e = rp(t, 0.05 + i * 0.08, 0.5); const isP = i === 0, isB = i === 1;
        return <g key={i} opacity={e}>
          <rect x={x0} y={y0} width={(x1 - x0) * lerp(0.6, 1, e)} height={y1 - y0} rx={14} fill={isP ? PE(0.04 + 0.12 * pp) : isB ? PE(0.12 * (1 - no)) : "none"} stroke={isP ? (pp > 0 ? C.peach : W30) : isB ? (no > 0 ? NEG : C.peach) : W15} strokeWidth={isP || isB ? 3 : 1.5} />
        </g>; })}
      {/* trades filling the perpetual cell */}
      {VOL.map(([u, v, s], k) => { const on = rp(t, b[1] + 0.15 + s * 1.4, 0.3); if (on <= 0) return null; const x = lerp(240, 1050, u), y = lerp(210, 820, v);
        return <rect key={k} x={x - 7} y={y - 7} width={14} height={14} rx={3} fill={C.peach} opacity={on * (0.25 + 0.5 * s)} />; })}
      {no > 0 && <line x1={1150} y1={430} x2={lerp(1150, 1680, no)} y2={lerp(430, 210, no)} stroke={NEG} strokeWidth={7} strokeLinecap="round" />}
      <g opacity={pp}><Tag x={645} y={515} s="perpetual" size={40} /><text x={645} y={420} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={150} fontWeight={300}>∞</text></g>
    </Svg>
    <div style={{ position: "absolute", inset: 0, opacity: lerp(1, 0.35, no) }}><LogoAt slug="bitcoin" t={t} at={0.3} x={1415} y={320} h={110} /></div>
  </>;
};

// 2 · expiry — futures paths live inside a cone that closes at T: F(T) = S(T)
const SP = walk(7, 160, 0.9);
export const ExpiryCone: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const x0 = 220, xT = 1480, yc = 540; const n = SP.length; const X = (i: number) => lerp(x0, xT, i / (n - 1)); const S = (i: number) => yc + (SP[i] - SP[0]) * 9;
  const run = rp(t, 0.05, 2.6, EIO); const k = Math.max(2, Math.floor(run * (n - 1)) + 1); const T = rp(t, b[0], 0.6); const met = run > 0.98;
  const gaps = [-260, -170, -90, 110, 220];
  return <Svg>
    {/* the cone */}
    <path d={`M${x0},${yc - 300} L${xT},${S(n - 1)} L${x0},${yc + 300}`} fill={PE(0.05)} stroke={PE(0.35)} strokeWidth={2} strokeDasharray="8 8" />
    {gaps.map((g, j) => { const q = rng(50 + j); const pts = Array.from({ length: k }, (_, i) => { const u = i / (n - 1); return [X(i), S(i) + g * (1 - u) * (1 + 0.18 * Math.sin(i * 0.21 + j * 2) + 0.05 * (q() - 0.5))] as const; });
      return <path key={j} d={smoothPath(pts)} fill="none" stroke={[GOLD, C.peach, TEAL, C.peach, GOLD][j]} strokeWidth={2.5} opacity={0.85} />; })}
    <path d={smoothPath(Array.from({ length: k }, (_, i) => [X(i), S(i)] as const))} fill="none" stroke="#fff" strokeWidth={5} />
    <L x={x0 - 24} y={S(0) + 12} s="S" a="end" size={44} c="#fff" w={300} />
    <L x={x0 - 24} y={yc - 290} s="F" a="end" size={44} c={C.peach} w={300} />
    <g opacity={T}><line x1={xT} x2={xT} y1={860} y2={lerp(860, 150, T)} stroke={GOLD} strokeWidth={3} strokeDasharray="10 8" />
      <g transform={`translate(${xT},120)`}><rect x={-46} y={-44} width={92} height={84} rx={10} fill="none" stroke={GOLD} strokeWidth={3} /><line x1={-46} x2={46} y1={-20} y2={-20} stroke={GOLD} strokeWidth={3} /><line x1={-22} x2={-22} y1={-56} y2={-34} stroke={GOLD} strokeWidth={4} /><line x1={22} x2={22} y1={-56} y2={-34} stroke={GOLD} strokeWidth={4} /><text y={28} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={40}>T</text></g></g>
    {met && <g><circle cx={xT} cy={S(n - 1)} r={14} fill="#fff" /><circle cx={xT} cy={S(n - 1)} r={14 + 50 * ((t * 1.2) % 1)} fill="none" stroke={C.peach} strokeWidth={3} opacity={1 - ((t * 1.2) % 1)} />
      <Tag x={xT + 160} y={S(n - 1) - 4} s="F = S" size={36} /></g>}
  </Svg>;
};

// 3 · settle — the basis |F − S| of successive contracts: a sawtooth that hits 0 at every expiry, bounded
export const Sawtooth: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const x0 = 200, x1 = 1720, y0 = 760, A = 420; const N = 4; const run = rp(t, 0.05, 2.0, EIO); const bd = rp(t, b[0], 0.6); const q = rng(9);
  const pts: [number, number][] = []; const M = 240; const jit = Array.from({ length: M + 1 }, () => q());
  for (let i = 0; i <= M * run; i++) { const u = i / M; const ph = (u * N) % 1; const amp = A * (0.75 + 0.25 * Math.sin(Math.floor(u * N) * 2.3)); pts.push([lerp(x0, x1, u), y0 - amp * Math.pow(1 - ph, 1.25) * (0.9 + 0.1 * jit[i])]); }
  return <Svg>
    <line x1={x0} x2={x1 + 30} y1={y0} y2={y0} stroke={W(0.6)} strokeWidth={2} />
    <L x={x0 - 20} y={y0 + 10} s="0" a="end" size={34} c="#fff" />
    {pts.length > 1 && <path d={poly(pts)} fill="none" stroke={C.peach} strokeWidth={4} strokeLinejoin="round" />}
    {pts.length > 1 && <path d={`${poly(pts)} L${pts[pts.length - 1][0]},${y0} L${x0},${y0} Z`} fill={PE(0.08)} />}
    {Array.from({ length: N }, (_, j) => { const u = (j + 1) / N; const x = lerp(x0, x1, u) - 2; const on = run >= u - 0.01; return <g key={j} opacity={on ? 1 : 0.25}>
      <line x1={x} x2={x} y1={y0 + 10} y2={y0 - 470} stroke={GOLD} strokeOpacity={0.5} strokeDasharray="6 8" /><L x={x} y={y0 + 54} s={`T${"₁₂₃₄"[j]}`} size={34} c={GOLD} />
      {on && <circle cx={x} cy={y0} r={11} fill={GOLD} />}</g>; })}
    <g opacity={bd}><rect x={x0} y={y0 - A - 10} width={(x1 - x0) * bd} height={A + 10} fill="none" stroke={W(0.5)} strokeWidth={2} strokeDasharray="4 8" />
      <path d={`M${x1 + 50},${y0} V${y0 - A - 10}`} stroke="#fff" strokeWidth={3} /><path d={`M${x1 + 40},${y0 - A} l10,-10 l10,10 M${x1 + 40},${y0 - 10} l10,10 l10,-10`} fill="none" stroke="#fff" strokeWidth={3} /></g>
    <Hero x={960} y={200} s="|F − S| → 0" size={84} a="middle" o={rp(t, 0.3)} />
  </Svg>;
};

// 4 · never — T slides to infinity; with no expiry the gap's √t envelope never has to close
const NW = walk(23, 200, 1);
export const NeverCone: React.FC<{ t: number }> = ({ t }) => {
  const x0 = 200, yc = 540; const run = rp(t, 0.05, 2.2, LIN); const k = Math.max(2, Math.floor(run * 199) + 1); const X = (i: number) => x0 + i * 7.2; const slide = rp(t, 0.2, 1.6, EIO);
  const env = Array.from({ length: k }, (_, i) => [X(i), yc - 26 * Math.sqrt(i)] as const), env2 = Array.from({ length: k }, (_, i) => [X(i), yc + 26 * Math.sqrt(i)] as const);
  const xT = lerp(1480, 2100, slide);
  return <Svg>
    <line x1={x0} x2={1800} y1={yc} y2={yc} stroke={W(0.35)} strokeDasharray="4 8" />
    <path d={`${poly(env)} ${env2.slice().reverse().map((p) => `L${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ")} Z`} fill="rgba(255,155,143,0.08)" stroke={NEG} strokeOpacity={0.6} strokeWidth={2} />
    <path d={poly(Array.from({ length: k }, (_, i) => [X(i), yc + NW[i] * 16] as const))} fill="none" stroke={C.peach} strokeWidth={4} />
    <L x={X(k - 1) + 20} y={yc - 26 * Math.sqrt(k - 1) - 20} s="σ√t" size={40} c={NEG} a="start" o={rp(t, 0.9)} />
    <g opacity={1 - slide * 0.85}><line x1={xT} x2={xT} y1={180} y2={880} stroke={GOLD} strokeWidth={3} strokeDasharray="10 8" /><L x={xT} y={160} s="T" size={44} c={GOLD} /></g>
    <g opacity={rp(t, 1.2, 0.6)}><Hero x={960} y={250} s="T = ∞" size={110} a="middle" c={GOLD} /></g>
  </Svg>;
};

// 5 · 1993 → 2013: twenty yearly ticks between the idea and the Nobel
export const Span20: React.FC<{ t: number }> = ({ t }) => {
  const y = 560, X = (yr: number) => lerp(260, 1660, (yr - 1990) / 28); const fill = rp(t, 0.3, 1.2, LIN);
  return <>
    <Svg>
      <line x1={X(1990)} x2={X(2018)} y1={y} y2={y} stroke={W(0.35)} strokeWidth={2} />
      {Array.from({ length: 21 }, (_, k) => { const on = k / 20 <= fill; return <line key={k} x1={X(1993 + k)} x2={X(1993 + k)} y1={y - (k % 5 === 0 ? 34 : 20)} y2={y + (k % 5 === 0 ? 34 : 20)} stroke={on ? C.peach : W30} strokeWidth={k % 5 === 0 ? 4 : 2.5} />; })}
      <path d={`M${X(1993)},${y - 60} Q${(X(1993) + X(2013)) / 2},${y - 60 - 300 * fill} ${lerp(X(1993), X(2013), fill)},${y - 60}`} fill="none" stroke={C.peach} strokeWidth={3} />
      <circle cx={X(1993)} cy={y} r={14} fill={C.peach} /><circle cx={X(2013)} cy={y} r={14} fill={fill > 0.99 ? GOLD : "none"} stroke={GOLD} strokeWidth={3} />
      <L x={X(1993)} y={y + 90} s="1993" size={44} c="#fff" w={300} /><L x={X(2013)} y={y + 90} s="2013" size={44} c={GOLD} w={300} />
      <g opacity={rp(t, 1.3)}><Hero x={(X(1993) + X(2013)) / 2} y={y + 200} s="20" size={130} a="middle" c={C.peach} /><L x={(X(1993) + X(2013)) / 2} y={y + 245} s="years" size={32} /></g>
      <circle cx={X(2016)} cy={y} r={9} fill="none" stroke={W(0.5)} strokeWidth={2} /><L x={X(2016)} y={y + 70} s="2016" size={30} c={W(0.5)} />
    </Svg>
    <LogoAt slug="nobel-prize" t={t} at={1.2} x={X(2013)} y={y + 170} h={70} />
  </>;
};

// 6 · BitMEX 2016 — the contract becomes an orbit: a loop with no end, settled every 8 hours (3 notches per lap)
export const Orbit2016: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const cx = 960, cy = 580, R = 250; const e = rp(t, 0.05, 0.9, EIO); const a = -Math.PI / 2 + t * 1.9; const lit = rp(t, b[0], 0.5);
  return <>
    <Svg>
      <path d={arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + e * Math.PI * 2 * 0.9999)} fill="none" stroke={C.peach} strokeWidth={5} />
      {[0, 1, 2].map((k) => { const aa = -Math.PI / 2 + (k / 3) * Math.PI * 2; const [x0, y0] = P(cx, cy, R - 24, aa), [x1, y1] = P(cx, cy, R + 24, aa); return <line key={k} x1={x0} y1={y0} x2={x1} y2={y1} stroke="#fff" strokeWidth={4} opacity={lit} />; })}
      {Array.from({ length: 6 }, (_, k) => { const aa = a - k * 0.09; const [x, y] = P(cx, cy, R, aa); return <circle key={k} cx={x} cy={y} r={14 - k * 2} fill={C.peach} opacity={e * (1 - k * 0.15)} />; })}
      <circle cx={cx} cy={cy} r={R - 70} fill="none" stroke={W15} strokeDasharray="2 10" transform={`rotate(${-t * 12} ${cx} ${cy})`} />
      <Hero x={cx} y={cy + 45} s="2016" size={130} a="middle" o={rp(t, 0.2)} />
      <g opacity={lit}><Tag x={cx} y={cy + R + 80} s="crypto perpetual" size={30} /></g>
    </Svg>
    <LogoAt slug="bitmex" t={t} at={1.1} x={cx} y={175} h={80} />
  </>;
};

// 7 · every — one contract → almost every exchange (graph fans out; two known nodes carry logos)
export const Exchanges: React.FC<{ t: number }> = ({ t }) => {
  const cx = 960, cy = 520; const N = 26; const q = rng(88); const nodes = Array.from({ length: N }, (_, i) => { const ring = i % 2 ? 360 : 230; const a = (i / N) * Math.PI * 2 + 0.2 + q() * 0.08; return { x: cx + Math.cos(a) * ring * 1.35, y: cy + Math.sin(a) * ring * 0.95, d: 0.15 + (i / N) * 1.3 }; });
  return <>
    <Svg>
      {nodes.map((n, i) => { const e = rp(t, n.d, 0.4); return <g key={i} opacity={e}>
        <line x1={cx} y1={cy} x2={lerp(cx, n.x, e)} y2={lerp(cy, n.y, e)} stroke={PE(0.4)} strokeWidth={1.6} />
        <circle cx={n.x} cy={n.y} r={i === 5 || i === 14 ? 0 : 16} fill="rgba(4,9,13,0.6)" stroke={C.peach} strokeWidth={2.5} />
        {(() => { const u = (t * 0.8 + i * 0.13) % 1; return <circle cx={lerp(cx, n.x, u)} cy={lerp(cy, n.y, u)} r={4} fill={C.peach} opacity={e * 0.8} />; })()}
      </g>; })}
      <circle cx={cx} cy={cy} r={70} fill="rgba(4,9,13,0.7)" stroke={C.peach} strokeWidth={4} />
      <text x={cx} y={cy + 30} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={90} fontWeight={300}>∞</text>
    </Svg>
    <LogoAt slug="binance" t={t} at={nodes[5].d} x={nodes[5].x} y={nodes[5].y} h={56} />
    <LogoAt slug="hyperliquid" t={t} at={nodes[14].d} x={nodes[14].x} y={nodes[14].y} h={56} />
  </>;
};

// 8 · leash — the perp drifts on a slack tether; on "leash" the tether goes taut and pulls it toward spot
const SPOT2 = walk(41, 120, 0.6);
export const Tether: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const x0 = 200, x1 = 1720, yc = 600; const S = (u: number) => { const i = Math.min(119, Math.max(0, Math.round(u * 119))); return yc + SPOT2[i] * 9; };
  const taut = rp(t, b[0], 0.9, EIO); const drift = 230 + 60 * Math.sin(t * 1.3) - taut * 150; const ux = 0.62 + 0.04 * Math.sin(t * 0.7);
  const px = lerp(x0, x1, ux), sy = S(ux), py = sy - drift; const sag = (1 - taut) * 120;
  const draw = rp(t, 0.05, 1.0, EIO);
  return <Svg>
    <path d={poly(Array.from({ length: Math.max(2, Math.round(120 * draw)) }, (_, i) => [lerp(x0, x1, i / 119), S(i / 119)] as const))} fill="none" stroke="#fff" strokeWidth={4} />
    <path d={`M${px},${py} Q${px + 120},${(py + sy) / 2 + sag} ${px},${sy}`} fill="none" stroke={taut > 0.05 ? C.peach : W(0.55)} strokeWidth={taut > 0.05 ? 4 : 2.5} strokeDasharray={taut > 0.5 ? undefined : "8 8"} />
    {taut > 0 && Array.from({ length: 5 }, (_, k) => { const yy = lerp(py + 30, sy - 20, k / 4); return <path key={k} d={`M${px - 24},${yy - 10} l24,${16 * taut} l24,${-16 * taut}`} fill="none" stroke={C.peach} strokeWidth={3} opacity={taut * (0.4 + 0.6 * (((t * 2 - k * 0.2) % 1 + 1) % 1))} />; })}
    <circle cx={px} cy={py} r={18} fill={C.peach} /><circle cx={px} cy={py} r={34} fill="none" stroke={C.peach} strokeOpacity={0.4} />
    <circle cx={px} cy={sy} r={10} fill="#fff" />
    <Tag x={px + 140} y={py - 10} s="perp" size={30} bg={C.peach} /><Tag x={x0 + 90} y={S(0) + 70} s="spot" size={30} />
  </Svg>;
};

// 9 · funding — the leash is a payment: the receipt prints (the bill motif)
export const FundingBill: React.FC<{ t: number }> = ({ t }) =>
  <Svg><Receipt x={960} y={180} w={560} h={640} n={c01((t - 0.3) / 1.6) * 12} t={t} head="funding" />
    <g opacity={rp(t, 0.6)}><circle cx={500} cy={500} r={22} fill={C.peach} /><path d={`M530,500 H${lerp(530, 640, rp(t, 0.6, 0.6))}`} stroke={C.peach} strokeWidth={4} /><circle cx={1420} cy={500} r={22} fill="none" stroke={C.peach} strokeWidth={3} /><path d={`M1280,500 H${lerp(1280, 1390, rp(t, 0.8, 0.6))}`} stroke={C.peach} strokeWidth={4} /></g>
  </Svg>;

// 10 · every 8 hours — a Dirac comb Σ δ(t − 8k); on "one side pays the other" each spike becomes a transfer between two rails
export const Comb8h: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const x0 = 220, x1 = 1700, y0 = 640; const hrs = 72; const X = (h: number) => lerp(x0, x1, h / hrs); const run = rp(t, 0.05, 1.4, LIN); const pay = rp(t, b[0], 0.6);
  return <Svg>
    <line x1={x0} x2={x1 + 30} y1={y0} y2={y0} stroke={W(0.6)} strokeWidth={2} />
    {Array.from({ length: 10 }, (_, k) => { const h = k * 8; const on = run * hrs >= h; const x = X(h); const top = y0 - 300; return <g key={k}>
      <L x={x} y={y0 + 50} s={`${h}h`} size={26} c={W(0.6)} />
      {on && <g><line x1={x} x2={x} y1={y0} y2={top} stroke={C.peach} strokeWidth={4} /><circle cx={x} cy={top} r={9} fill={C.peach} />
        {pay > 0 && <g opacity={pay}><circle cx={x} cy={top - 70} r={12} fill={NEG} /><circle cx={x} cy={y0 + 110} r={12} fill={POS} />
          {(() => { const u = ((t * 1.2 + k * 0.1) % 1); return <circle cx={x} cy={lerp(top - 70, y0 + 110, u)} r={7} fill="#fff" />; })()}</g>}</g>}
    </g>; })}
    <path d={`M${X(8)},${y0 + 82} V${y0 + 92} H${X(16)} V${y0 + 82}`} fill="none" stroke={GOLD} strokeWidth={2.5} opacity={rp(t, 0.8)} /><L x={X(12)} y={y0 + 130} s="8h" size={34} c={GOLD} o={rp(t, 0.8)} />
    <Hero x={960} y={220} s="Σ δ(t − 8k)" size={72} a="middle" o={rp(t, 0.4) * (1 - pay)} />
  </Svg>;
};

// 11 · above / below — the premium P − S: above → longs pay shorts; below → shorts pay longs
const LONGS = (() => { const q = rng(61); return Array.from({ length: 34 }, () => [nrm(q) * 55, nrm(q) * 55] as const); })();
export const AboveBelow: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const up = rp(t, b[0] - 0.4, 0.7, EIO), dn = rp(t, b[2] - 0.2, 0.8, EIO); const py = 540 - 170 * up + 300 * dn; const f1 = rp(t, b[1], 0.4) * (1 - rp(t, b[2] - 0.2, 0.3)), f2 = rp(t, b[3], 0.4);
  const Lx = 330, Rx = 1590, cy = 470; const dir = f2 > 0 ? -1 : 1; const flow = Math.max(f1, f2);
  return <Svg>
    <line x1={700} x2={1220} y1={540} y2={540} stroke="#fff" strokeWidth={4} /><L x={1250} y={550} s="S" a="start" size={44} c="#fff" w={300} />
    <line x1={960} x2={960} y1={540} y2={py} stroke={py < 540 ? POS : NEG} strokeWidth={3} strokeDasharray="6 6" />
    <circle cx={960} cy={py} r={20} fill={C.peach} /><L x={1000} y={py + 12} s="P" a="start" size={44} c={C.peach} w={300} />
    <Hero x={960} y={170} s={dn > 0.5 ? "P < S" : "P > S"} size={84} a="middle" o={Math.max(up * (1 - rp(t, b[2] - 0.3, 0.3)), dn)} />
    {LONGS.map(([dx, dy], k) => <g key={k}><circle cx={Lx + dx} cy={cy + dy} r={8} fill={POS} opacity={0.85} /><circle cx={Rx + dy} cy={cy + dx} r={8} fill={NEG} opacity={0.85} /></g>)}
    <Tag x={Lx} y={cy + 190} s="longs" size={32} /><Tag x={Rx} y={cy + 190} s="shorts" size={32} />
    {flow > 0 && Array.from({ length: 9 }, (_, k) => { const u = ((t * 0.7 + k / 9) % 1); const uu = dir > 0 ? u : 1 - u; const x = lerp(Lx + 120, Rx - 120, uu); const y = cy + 260 + Math.sin(uu * Math.PI) * 80;
      return <circle key={k} cx={x} cy={y} r={11} fill={C.peach} opacity={flow * Math.sin(u * Math.PI)} />; })}
    {flow > 0 && <path d={`M${Lx + 120},${cy + 260} Q960,${cy + 420} ${Rx - 120},${cy + 260}`} fill="none" stroke={PE(0.35)} strokeWidth={2} strokeDasharray="4 8" opacity={flow} />}
    {flow > 0 && <path d={dir > 0 ? `M${Rx - 150},${cy + 250} l30,14 l-30,16` : `M${Lx + 150},${cy + 250} l-30,14 l30,16`} fill="none" stroke={C.peach} strokeWidth={4} opacity={flow} />}
  </Svg>;
};

// 12 · spring — a potential well U = ½kx²: the further the displacement, the harder the pull (F = −kx)
export const Well: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 960, by = 800, hw = 560, H = 520; const U = (x: number) => by - H * (x / hw) ** 2; const draw = rp(t, 0.05, 0.9, EIO);
  const A = lerp(0.35, 0.92, rp(t, b[0], 1.0, EIO)) * hw * 0.96; const x = A * Math.cos(t * 2.4); const F = -x; const strong = rp(t, b[1], 0.5);
  const pts = Array.from({ length: 81 }, (_, i) => { const xx = lerp(-hw, hw, i / 80); return [cx + xx, U(xx)] as const; }).filter((_, i) => i / 80 <= draw);
  const bx = cx + x, byy = U(x) - 26; const sl = -2 * H * x / (hw * hw); const tl = 140;
  return <Svg>
    {pts.length > 1 && <path d={poly(pts)} fill="none" stroke="#fff" strokeWidth={4} />}
    <line x1={cx} x2={cx} y1={by + 30} y2={by - H - 20} stroke={W15} strokeDasharray="4 8" />
    <line x1={cx - hw - 40} x2={cx + hw + 40} y1={by + 30} y2={by + 30} stroke={W30} />
    <L x={cx} y={by + 80} s="0" size={34} c="#fff" />
    <line x1={bx - tl} x2={bx + tl} y1={U(x) + sl * tl} y2={U(x) - sl * tl} stroke={GOLD} strokeWidth={2} opacity={0.7} />
    <circle cx={bx} cy={byy} r={26} fill={C.peach} />
    <line x1={bx} x2={bx + F * 0.5} y1={byy - 60} y2={byy - 60} stroke={NEG} strokeWidth={lerp(4, 9, strong)} strokeLinecap="round" />
    <path d={`M${bx + F * 0.5},${byy - 60} l${F > 0 ? -18 : 18},-12 M${bx + F * 0.5},${byy - 60} l${F > 0 ? -18 : 18},12`} transform={`translate(${F > 0 ? 0 : 0},0)`} fill="none" stroke={NEG} strokeWidth={lerp(4, 9, strong)} strokeLinecap="round" />
    <line x1={cx} x2={bx} y1={by + 30} y2={by + 30} stroke={C.peach} strokeWidth={6} />
    <L x={(cx + bx) / 2} y={by + 76} s="x" size={36} c={C.peach} o={Math.abs(x) > 60 ? 1 : 0} />
    <Hero x={1500} y={220} s="F = −k·x" size={70} a="middle" o={rp(t, 0.4)} />
    <Hero x={420} y={220} s="U = ½kx²" size={70} a="middle" o={rp(t, 0.8)} c={W(0.75)} />
  </Svg>;
};

// 13 · lev — one dollar of margin, borrowed cells pile up: a 10×10 lattice (100×) fills to 20×
export const LevGrid: React.FC<{ t: number }> = ({ t }) => {
  const gx = 980, gy = 230, s = 62; const n = Math.max(1, Math.round(lerp(1, 20, rp(t, 0.9, 2.1, EIO))));
  return <Svg>
    <Coin x={460} y={540} r={110} t={t} o={rp(t, 0.05)} />
    <path d={`M590,540 H${lerp(590, 940, rp(t, 0.5, 0.5))}`} stroke={C.peach} strokeWidth={3} strokeDasharray="6 8" />
    {Array.from({ length: 100 }, (_, i) => { const r = Math.floor(i / 10), c = i % 10; const x = gx + c * s, y = gy + (9 - r) * s; const on = i < n;
      return <rect key={i} x={x + 4} y={y + 4} width={s - 8} height={s - 8} rx={8} fill={i === 0 ? C.peach : on ? PE(0.22) : "none"} stroke={i === 0 ? C.peach : on ? C.peach : W(0.14)} strokeWidth={on ? 2.5 : 1.2} strokeDasharray={on ? undefined : "3 6"} opacity={rp(t, 0.1 + r * 0.03, 0.4)} />; })}
    <Hero x={gx + 5 * s} y={gy - 40} s={`${n}×`} size={110} a="middle" c={C.peach} />
  </Svg>;
};

// 14 · 20× 50× 100× — liquidation floors at −1/L: −5 %, −2 %, −1 %; the price path touches the thinnest one
const LP = walk(19, 140, 0.55);
export const LiqFloors: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const x0 = 380, x1 = 1640, y0 = 250, pp = 110; const Y = (pct: number) => y0 + pct * pp; const run = rp(t, 0.05, 2.6, LIN); const k = Math.max(2, Math.floor(run * 139) + 1);
  const path = Array.from({ length: k }, (_, i) => [lerp(x0, x1, i / 139), Y(Math.max(-0.2, LP[i] * 0.17 + (i / 139) * 0.9))] as const);
  const fl: [number, number, string][] = [[20, 0.1, GOLD], [50, b[0], C.peach], [100, b[1], NEG]];
  const hit = path.findIndex((p) => p[1] >= Y(1)); const hitOn = hit > 0 && b[1] < t;
  return <Svg>
    <line x1={x0} x2={x1} y1={y0} y2={y0} stroke="#fff" strokeWidth={3} /><L x={x0 - 24} y={y0 + 10} s="entry" a="end" size={30} c="#fff" />
    {fl.map(([lv, at, col]) => { const e = rp(t, at, 0.5); const d = 100 / lv; return <g key={lv} opacity={e}>
      <line x1={x0} x2={lerp(x0, x1, e)} y1={Y(d)} y2={Y(d)} stroke={col} strokeWidth={lv === 100 ? 4 : 3} strokeDasharray="12 8" />
      <Hero x={x0 - 24} y={Y(d) + 26} s={`${lv}×`} size={70} a="end" c={col} />
      <L x={x1 + 20} y={Y(d) + 10} s={`−${d}%`} a="start" size={34} c={col} />
      <path d={`M${x1 - 30},${y0 + 6} V${Y(d) - 6}`} stroke={col} strokeOpacity={0.35} strokeWidth={2} transform={`translate(${-(lv === 20 ? 0 : lv === 50 ? 40 : 80)},0)`} />
    </g>; })}
    <path d={poly(path)} fill="none" stroke="#fff" strokeWidth={3.5} strokeLinejoin="round" />
    {hitOn && hit < path.length && <g><circle cx={path[hit][0]} cy={Y(1)} r={16} fill={NEG} /><circle cx={path[hit][0]} cy={Y(1)} r={16 + 60 * c01((t - b[1]) % 1.2)} fill="none" stroke={NEG} strokeWidth={3} opacity={1 - c01((t - b[1]) % 1.2)} /></g>}
    <g opacity={rp(t, 0.6)}><Tag x={1500} y={150} s="d = 1 / L" size={34} /></g>
  </Svg>;
};

// 15 · longs pay — the distribution of 8-hour payments leans positive (illustrative shape): longs pay most of the time
const HIST = (() => { const bins = 26, lo = -0.03, hi = 0.1; const h = Array(bins).fill(0); PAYMENTS.forEach((v) => { const i = Math.floor(((v - lo) / (hi - lo)) * bins); if (i >= 0 && i < bins) h[i]++; }); return { h, lo, hi, bins }; })();
export const Skew: React.FC<{ t: number }> = ({ t }) => {
  const x0 = 300, x1 = 1620, yb = 780; const mx = Math.max(...HIST.h); const bw = (x1 - x0) / HIST.bins; const X0 = lerp(x0, x1, (0 - HIST.lo) / (HIST.hi - HIST.lo));
  return <Svg>
    {HIST.h.map((v, i) => { const xm = HIST.lo + ((i + 0.5) / HIST.bins) * (HIST.hi - HIST.lo); const e = rp(t, 0.05 + i * 0.03, 0.5); const h = (v / mx) * 520 * e; const neg = xm < 0;
      return <rect key={i} x={x0 + i * bw + 4} y={yb - h} width={bw - 8} height={h} rx={5} fill={neg ? NEG : C.peach} opacity={0.85} />; })}
    <line x1={x0 - 30} x2={x1 + 30} y1={yb} y2={yb} stroke={W(0.6)} strokeWidth={2} />
    <line x1={X0} x2={X0} y1={yb + 20} y2={200} stroke="#fff" strokeWidth={2.5} strokeDasharray="6 8" /><L x={X0} y={yb + 56} s="0" size={34} c="#fff" />
    <g opacity={rp(t, 0.9)}><Tag x={1180} y={180} s="longs pay" size={36} bg={C.peach} /><Tag x={X0 - 170} y={680} s="shorts pay" size={28} bg={NEG} /></g>
  </Svg>;
};

// 16 · rate — 0.01 % is one cell of a 100×100 lattice (10,000 cells = 100 %), paid every 8 hours on Binance
const LAT = (() => { const s: string[] = []; for (let r = 0; r < 100; r++) for (let c = 0; c < 100; c++) s.push(`M${300 + c * 6.2},${250 + r * 6.2}h0`); return s.join(""); })();
export const OneBp: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const lat = rp(t, 0.4, 0.8); const one = rp(t, b[0], 0.6); const cx = 300 + 62 * 6.2, cy = 250 + 37 * 6.2; const e8 = rp(t, b[1], 0.5);
  return <>
    <Svg>
      <path d={LAT} stroke="#fff" strokeOpacity={0.35 * lat} strokeWidth={3.6} strokeLinecap="round" />
      <rect x={294} y={244} width={626} height={626} fill="none" stroke={W(0.3 * lat)} />
      <g opacity={one}><circle cx={cx} cy={cy} r={6} fill={C.peach} /><circle cx={cx} cy={cy} r={lerp(80, 22, one)} fill="none" stroke={C.peach} strokeWidth={3} />
        <line x1={cx + 22} y1={cy} x2={1110} y2={480} stroke={C.peach} strokeWidth={2} strokeDasharray="4 6" />
        <circle cx={1270} cy={480} r={160} fill="none" stroke={C.peach} strokeWidth={3} /><rect x={1220} y={430} width={100} height={100} rx={10} fill={C.peach} />
        <Hero x={1270} y={780} s="0.01%" size={130} a="middle" /></g>
      <L x={607} y={930} s="10,000 = 100%" size={30} c={W(0.6)} o={lat} />
      <g opacity={e8}><Tag x={1600} y={300} s="every 8h" size={32} bg={C.peach} />
        {[0, 1, 2].map((k) => <circle key={k} cx={1520 + k * 80} cy={360} r={12 + 6 * Math.max(0, Math.sin(t * 5 - k))} fill={C.peach} opacity={0.8} />)}</g>
    </Svg>
    <LogoAt slug="binance" t={t} at={0.1} x={1270} y={190} h={64} />
  </>;
};

// 17 · ticks — the year as a lattice: 365 day-columns × 3 payments = 1,095 marks
const DAYP = (d: number, k: number) => { const band = Math.floor(d / 73), col = d % 73; return [200 + col * 21, 330 + band * 100 + k * 18] as const; };
export const Year1095: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const d3 = rp(t, 0.1, 0.6); const sweep = rp(t, b[0], 1.9, LIN); const nDays = sweep > 0 ? Math.max(1, Math.round(sweep * 365)) : 1; const k3 = Math.floor(d3 * 3 + 0.001);
  const lit: string[] = [], dim: string[] = [];
  for (let d = 0; d < 365; d++) for (let k = 0; k < 3; k++) { const [x, y] = DAYP(d, k); ((d < nDays && (sweep > 0 || k < k3)) ? lit : dim).push(`M${x},${y}h0`); }
  const cnt = sweep > 0 ? nDays * 3 : k3;
  return <Svg>
    <path d={dim.join("")} stroke="#fff" strokeOpacity={0.14} strokeWidth={9} strokeLinecap="round" />
    <path d={lit.join("")} stroke={C.peach} strokeWidth={10} strokeLinecap="round" />
    <Hero x={960} y={230} s={fmt(cnt)} size={120} a="middle" />
    <L x={200} y={880} s="× 3 / day" a="start" size={34} c={C.peach} o={d3} />
    <L x={1716} y={880} s="× 365 days" a="end" size={34} c={C.peach} o={rp(t, b[0] + 0.3)} />
  </Svg>;
};

// 18 · eleven — the 1,095 marks stack into one column: 0.01 % × 3 × 365 = 10.95 % ≈ 11 %
export const Eleven: React.FC<{ t: number }> = ({ t }) => {
  const x = 520, yb = 820, pp = 52; const rise = rp(t, 0.1, 1.1, EIO); const h = SRC.baseApr * pp * rise;
  return <Svg>
    <line x1={x - 120} x2={x - 120} y1={yb} y2={yb - 12 * pp} stroke={W30} />
    {[0, 5, 10].map((v) => <g key={v}><line x1={x - 130} x2={x - 110} y1={yb - v * pp} y2={yb - v * pp} stroke={W55} /><L x={x - 145} y={yb - v * pp + 10} s={`${v}%`} a="end" size={28} c={W(0.6)} /></g>)}
    <rect x={x - 80} y={yb - h} width={160} height={h} fill={PE(0.2)} stroke={C.peach} strokeWidth={3} />
    {Array.from({ length: 73 }, (_, k) => { const yy = yb - (k / 73) * SRC.baseApr * pp; return yy >= yb - h ? <line key={k} x1={x - 80} x2={x + 80} y1={yy} y2={yy} stroke={C.peach} strokeOpacity={0.35} /> : null; })}
    <line x1={x + 100} x2={x + 220} y1={yb - SRC.baseApr * pp} y2={yb - SRC.baseApr * pp} stroke={C.peach} strokeDasharray="4 6" opacity={rise} />
    <g opacity={rp(t, 0.2)}><text x={1280} y={330} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={62} fontWeight={300} style={{ fontVariantNumeric: "tabular-nums" }}>{`${SRC.base8h.toFixed(2)}% × ${SRC.perDay} × 365`}</text></g>
    <g opacity={rp(t, 0.6)}><text x={1280} y={420} textAnchor="middle" fill={W(0.75)} fontFamily={display} fontSize={56} fontWeight={300}>{`= ${SRC.baseApr}%`}</text></g>
    <g opacity={rp(t, 1.0)}><Hero x={1280} y={650} s="≈ 11%" size={190} a="middle" c={C.peach} /><L x={1280} y={710} s="a year" size={34} /></g>
  </Svg>;
};

// 19 · who / crowd — a crowd of traders streams payments into the bill; a lens scans them (the research)
const CROWD = (() => { const q = rng(303); return Array.from({ length: 220 }, () => [q(), q()] as const); })();
export const Crowd: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const lens = rp(t, b[1], 1.6, EIO); const lx = lerp(420, 1500, lens), ly = 650; const qm = 1 - rp(t, b[0], 0.4);
  return <Svg>
    {CROWD.map(([u, v], k) => { const x = lerp(220, 1700, u), y = lerp(520, 830, v); const e = rp(t, 0.05 + u * 0.5, 0.4); const inL = lens > 0 && (x - lx) ** 2 + (y - ly) ** 2 < 150 ** 2;
      return <g key={k} opacity={e}><circle cx={x} cy={y - 10} r={7} fill={inL ? NEG : W(0.7)} /><path d={`M${x - 10},${y + 12} Q${x},${y - 4} ${x + 10},${y + 12}`} fill="none" stroke={inL ? NEG : W(0.5)} strokeWidth={2.5} /></g>; })}
    {Array.from({ length: 14 }, (_, k) => { const [u, v] = CROWD[k * 13]; const sx = lerp(220, 1700, u), sy = lerp(520, 830, v); const p = (((t * 0.6 + k / 14) % 1) + 1) % 1;
      return <circle key={k} cx={lerp(sx, 960, p)} cy={lerp(sy, 300, p)} r={6} fill={C.peach} opacity={rp(t, 0.4) * Math.sin(p * Math.PI)} />; })}
    <Receipt x={960} y={110} w={260} h={200} n={c01(t / 3) * 3} t={t} rate={2} />
    <text x={960} y={470} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={160} fontWeight={300} opacity={qm * rp(t, 0.05)}>?</text>
    {lens > 0 && <g><circle cx={lx} cy={ly} r={150} fill="none" stroke="#fff" strokeWidth={4} /><line x1={lx + 106} y1={ly + 106} x2={lx + 180} y2={ly + 180} stroke="#fff" strokeWidth={10} strokeLinecap="round" /></g>}
  </Svg>;
};

// 20 · Brazil — 300+ trading days fill a calendar lattice
export const BrazilDays: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const fill = rp(t, 0.2, Math.max(0.8, b[0] + 0.6), LIN); const n = Math.round(fill * 300); const gx = 620, gy = 290, s = 34;
  return <Svg>
    {Array.from({ length: 300 }, (_, i) => { const c = i % 20, r = Math.floor(i / 20); return <rect key={i} x={gx + c * s} y={gy + r * s} width={s - 8} height={s - 8} rx={6} fill={i < n ? PE(0.75) : "none"} stroke={i < n ? C.peach : W(0.15)} strokeWidth={1.5} />; })}
    <Tag x={960} y={210} s="Brazil" size={40} />
    <g opacity={rp(t, b[0])}><Hero x={gx - 40} y={gy + 290} s="300+" size={110} a="end" c={C.peach} /><L x={gx - 40} y={gy + 340} s="days" a="end" size={34} /></g>
  </Svg>;
};

// 21 · 97 % lost — 100 traders; 97 fall coral, 3 stay mint
export const Grid97: React.FC<{ t: number }> = ({ t }) => {
  const gx = 260, gy = 230, s = 66; const q = rng(97); const order = Array.from({ length: 100 }, (_, i) => ({ i, k: q() })).sort((a, b) => a.k - b.k).map((o) => o.i); const keep = new Set(order.slice(0, 3));
  return <Svg>
    {Array.from({ length: 100 }, (_, i) => { const c = i % 10, r = Math.floor(i / 10); const rank = order.indexOf(i); const f = keep.has(i) ? 0 : rp(t, 0.3 + (rank / 100) * 1.3, 0.4); const x = gx + c * s + s / 2, y = gy + r * s + s / 2 + f * 14;
      return <circle key={i} cx={x} cy={y} r={22} fill={keep.has(i) ? POS : f > 0 ? NEG : W(0.6)} opacity={keep.has(i) ? 1 : lerp(0.85, 0.75, f)} />; })}
    {Array.from({ length: 100 }, (_, i) => keep.has(i) ? <circle key={`k${i}`} cx={gx + (i % 10) * s + s / 2} cy={gy + Math.floor(i / 10) * s + s / 2} r={34 + 8 * Math.sin(t * 4)} fill="none" stroke={POS} strokeWidth={2.5} /> : null)}
    <g opacity={rp(t, 0.9)}><Hero x={1420} y={560} s={`${SRC.brazilLost}%`} size={200} a="middle" c={NEG} /><Tag x={1420} y={640} s="lost money" size={34} bg={NEG} /></g>
  </Svg>;
};

// 22 · Taiwan — fifteen years of traders: a strip of 15 annual strata, a dense cloud of accounts above
const TW = (() => { const q = rng(15); return Array.from({ length: 360 }, () => [q(), nrm(q)] as const); })();
export const Taiwan15: React.FC<{ t: number }> = ({ t }) => {
  const x0 = 260, x1 = 1660, run = rp(t, 0.1, 1.6, LIN); const X = (u: number) => lerp(x0, x1, u);
  return <Svg>
    {TW.map(([u, v], k) => u <= run ? <circle key={k} cx={X(u)} cy={520 + v * 80} r={5} fill={W(0.6)} /> : null)}
    {Array.from({ length: 15 }, (_, k) => { const on = (k + 1) / 15 <= run + 0.001; return <g key={k}><rect x={X(k / 15) + 3} y={760} width={(x1 - x0) / 15 - 6} height={40} rx={6} fill={on ? PE(0.6) : "none"} stroke={on ? C.peach : W(0.2)} />
      <L x={X((k + 0.5) / 15)} y={850} s={`${k + 1}`} size={26} c={on ? "#fff" : W(0.35)} /></g>; })}
    <Tag x={960} y={210} s="Taiwan" size={40} />
    <g opacity={rp(t, 1.4)}><Hero x={1660} y={300} s="15" size={120} a="end" c={C.peach} /><L x={1660} y={345} s="years" a="end" size={32} /></g>
  </Svg>;
};

// 23 · < 1 % — 100 accounts all coral; only a sliver of one dot (less than one in a hundred) turns mint
export const Under1: React.FC<{ t: number }> = ({ t }) => {
  const gx = 260, gy = 230, s = 66; const sl = rp(t, 0.8, 0.8); const ci = 44; const cx = gx + (ci % 10) * s + s / 2, cy = gy + Math.floor(ci / 10) * s + s / 2;
  return <Svg>
    {Array.from({ length: 100 }, (_, i) => <circle key={i} cx={gx + (i % 10) * s + s / 2} cy={gy + Math.floor(i / 10) * s + s / 2} r={22} fill={NEG} opacity={lerp(0.3, 0.75, rp(t, 0.05 + (i / 100) * 0.5, 0.3))} />)}
    {sl > 0 && <path d={`M${cx},${cy} L${cx},${cy - 22} A22 22 0 0 1 ${cx + 22 * Math.sin(2.2 * sl)},${cy - 22 * Math.cos(2.2 * sl)} Z`} fill={POS} />}
    <circle cx={cx} cy={cy} r={40} fill="none" stroke={POS} strokeWidth={2.5} opacity={sl} />
    <g opacity={rp(t, 1.0)}><Hero x={1420} y={560} s={`< ${SRC.taiwanPct}%`} size={190} a="middle" c={POS} /><Tag x={1420} y={640} s="after fees" size={34} bg={POS} /></g>
  </Svg>;
};

// 24 · gym — the bill as a gym membership: a dumbbell, the receipt printing small lines, faster and faster
export const Gym: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const fast = rp(t, b[1], 0.6); const n = c01(t / 0.6) * 3 + Math.max(0, t - 0.6) * lerp(4.5, 8, fast);
  return <Svg>
    <g transform="translate(470,520)" opacity={rp(t, 0.05)}>
      <line x1={-150} x2={150} y1={0} y2={0} stroke="#fff" strokeWidth={14} strokeLinecap="round" />
      {[-1, 1].map((sd) => <g key={sd}><rect x={sd * 150 - 22} y={-90} width={44} height={180} rx={10} fill="none" stroke={C.peach} strokeWidth={4} /><rect x={sd * 196 - 16} y={-60} width={32} height={120} rx={8} fill="none" stroke={C.peach} strokeWidth={4} /></g>)}
    </g>
    <Receipt x={1250} y={150} w={480} h={700} n={n} t={t} head="the bill" rate={lerp(2, 6, fast)} />
    <g opacity={rp(t, b[0])}><Tag x={470} y={760} s="small" size={34} /></g>
    <g opacity={fast}><Tag x={470} y={840} s="very often" size={34} bg={C.peach} /></g>
  </Svg>;
};

// 25 · nobody adds it up — a dense pulse train; the Σ that would total it stays empty
export const NoSum: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const x0 = 200, x1 = 1720, y0 = 800; const run = rp(t, 0.05, 1.2, LIN); const N = 300; const qm = rp(t, b[0], 0.5);
  const spikes: string[] = []; for (let i = 0; i < N * run; i++) { const x = lerp(x0, x1, i / N); spikes.push(`M${x.toFixed(1)},${y0} v-${(26 + 22 * Math.abs(Math.sin(i * 1.7))).toFixed(1)}`); }
  return <Svg>
    <line x1={x0} x2={x1} y1={y0} y2={y0} stroke={W(0.5)} />
    <path d={spikes.join("")} stroke={C.peach} strokeWidth={2.5} />
    <Hero x={760} y={560} s="Σ" size={300} a="middle" o={rp(t, 0.2)} />
    <rect x={900} y={300} width={260} height={300} rx={18} fill="none" stroke={W(0.6)} strokeWidth={3} strokeDasharray="10 10" opacity={rp(t, 0.4)} />
    <text x={1030} y={500} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={lerp(150, 190, qm) + 8 * Math.sin(t * 6) * qm} fontWeight={300} opacity={qm}>?</text>
  </Svg>;
};
