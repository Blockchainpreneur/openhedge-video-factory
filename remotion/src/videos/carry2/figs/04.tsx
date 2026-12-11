// Carry v2 · 04_trade — the dollar moves to the collecting side; two coin lattices (+$10,000 coins / −$10,000 perp),
// mirror paths (+20 %, −50 %), coins flowing between the legs (Σ = 0), +1/−1 phasors (Δ = 0), the fan collapsing flat,
// the bill tape, tenants → landlord streams, a causal light-cone (rules before results), a BTC/ETH taijitu, a flattening
// loss surface, the coin cut 75¢/25¢, 3 × 25¢ = 75¢, the leverage dial [2, 5] → 3, 314 rebalances on a 7-turn spiral,
// fee tolls and 0.01 % cells, idle cash at 0 %, and the 15,107-payment lattice.
import React from "react";
import { Svg, L, Hero, P, arc, poly, W30, W15, W55, nrm, rp, lerp, c01, Tag, EIO, POS, NEG, C, display } from "../../gpt2/figs/A01";
import { rng, GOLD, TEAL, LILAC, fmt } from "../../gpt2/hooks";
import { LogoAt } from "../../gpt2/media";
import { SRC } from "../data";
import { Coin, Receipt, LIN, W } from "./03";

const PE = (a: number) => `rgba(242,211,190,${a})`;
const walk = (seed: number, n: number, vol = 1) => { const q = rng(seed); const o = [0]; for (let i = 1; i < n; i++) o.push(o[i - 1] + nrm(q) * vol); return o; };
const money = (v: number) => `${v < 0 ? "−" : "+"}$${fmt(Math.abs(v))}`;

// 1 · collect — my dollar slides from the paying side to the collecting side; payments stream into it
const TEN = (() => { const q = rng(404); return Array.from({ length: 40 }, () => [nrm(q) * 85, nrm(q) * 85] as const); })();
export const CoinSide: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const mv = rp(t, 0.2, Math.max(0.6, b[0] + 0.2), EIO); const cx = lerp(960, 1420, mv), cy = lerp(700, 520, mv); const flow = rp(t, b[0] + 0.2, 0.5);
  return <Svg>
    <line x1={960} x2={960} y1={200} y2={860} stroke={W15} strokeDasharray="4 10" />
    {TEN.map(([dx, dy], k) => <circle key={k} cx={480 + dx} cy={520 + dy} r={9} fill={NEG} opacity={0.8 * rp(t, 0.05 + k * 0.01, 0.3)} />)}
    <Tag x={480} y={790} s="pays" size={34} bg={NEG} />
    <circle cx={1420} cy={520} r={150} fill="none" stroke={PE(0.4)} strokeWidth={2} strokeDasharray="6 8" />
    <g opacity={rp(t, b[0])}><Tag x={1420} y={790} s="collects" size={34} bg={C.peach} /></g>
    {flow > 0 && Array.from({ length: 10 }, (_, k) => { const u = (t * 0.8 + k / 10) % 1; const x = lerp(600, 1300, u), y = 520 - Math.sin(u * Math.PI) * 140; return <circle key={k} cx={x} cy={y} r={9} fill={C.peach} opacity={flow * Math.sin(u * Math.PI)} />; })}
    <Coin x={cx} y={cy} r={100} t={t} />
  </Svg>;
};

// 2 · buy / short — two lattices of 100 coins ($100 each): +$10,000 of Bitcoin, −$10,000 of the perpetual
const LX = [360, 1160], CS = 40, BASE = 800;
const cell = (side: number, i: number) => [LX[side] + (i % 10) * CS + CS / 2, BASE - Math.floor(i / 10) * CS - CS / 2] as const;
const Lattice: React.FC<{ side: number; n: number; e: number; extra?: number }> = ({ side, n, e }) => <g>
  {Array.from({ length: 100 }, (_, i) => { const [x, y] = cell(side, i); const on = i < n; const ce = c01(e * 100 - i * 0.6);
    return side === 0 ? <circle key={i} cx={x} cy={y} r={15} fill={on ? POS : "none"} stroke={on ? POS : W(0.15)} strokeWidth={1.5} opacity={on ? lerp(0.2, 0.9, ce) : 1} />
      : <circle key={i} cx={x} cy={y} r={14} fill="none" stroke={on ? NEG : W(0.15)} strokeWidth={on ? 3 : 1.5} opacity={on ? lerp(0.2, 1, ce) : 1} />; })}
</g>;
export const Legs: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const e0 = rp(t, b[0], 1.2, LIN), e1 = rp(t, b[1], 1.2, LIN);
  return <>
    <Svg>
      <line x1={960} x2={960} y1={260} y2={820} stroke={W30} strokeDasharray="4 10" />
      <Lattice side={0} n={100} e={e0} /><Lattice side={1} n={100} e={e1} />
      <g opacity={rp(t, b[0] + 0.6)}><Hero x={560} y={250} s={money(SRC.notional)} size={84} a="middle" c={POS} /></g>
      <g opacity={rp(t, b[1] + 0.6)}><Hero x={1360} y={250} s={money(-SRC.notional)} size={84} a="middle" c={NEG} /></g>
      <g opacity={rp(t, b[2])}><Tag x={1360} y={880} s="perpetual · short" size={30} bg={NEG} /></g>
      <g opacity={rp(t, b[0] + 0.3)}><Tag x={560} y={880} s="coins · long" size={30} bg={POS} /></g>
    </Svg>
    <LogoAt slug="bitcoin" t={t} at={0.1} x={960} y={160} h={84} />
  </>;
};

// 3 · up / down — the coin path and its mirror (the short) around the entry; their sum stays on the line
const MP = walk(12, 120, 1);
export const Mirror: React.FC<{ t: number; pct: number }> = ({ t, pct }) => {
  const x0 = 260, x1 = 1600, y0 = 540, amp = pct > 0 ? 300 : 330; const run = rp(t, 0.05, 1.6, EIO); const k = Math.max(2, Math.floor(run * 119) + 1);
  const v = (i: number) => { const u = i / 119; return (pct > 0 ? 1 : -1) * (u + 0.12 * (MP[i] - u * MP[119]) / 6); };
  const up = Array.from({ length: k }, (_, i) => [lerp(x0, x1, i / 119), y0 - v(i) * amp] as const), mi = up.map(([x, y]) => [x, 2 * y0 - y] as const);
  const E = up[up.length - 1], M = mi[mi.length - 1]; const done = rp(t, 1.5, 0.4);
  const longC = pct > 0 ? POS : NEG, shortC = pct > 0 ? NEG : POS;
  return <Svg>
    <path d={`${poly(up)} L${E[0]},${y0} L${x0},${y0} Z`} fill={longC} opacity={0.1} /><path d={`${poly(mi)} L${M[0]},${y0} L${x0},${y0} Z`} fill={shortC} opacity={0.1} />
    <path d={poly(up)} fill="none" stroke={longC} strokeWidth={4} /><path d={poly(mi)} fill="none" stroke={shortC} strokeWidth={4} strokeDasharray="10 8" />
    <line x1={x0} x2={lerp(x0, x1, run)} y1={y0} y2={y0} stroke="#fff" strokeWidth={5} />
    <circle cx={E[0]} cy={E[1]} r={12} fill={longC} /><circle cx={M[0]} cy={M[1]} r={12} fill={shortC} />
    <g opacity={done}><Hero x={E[0] + 30} y={E[1] + 30} s={`${pct > 0 ? "+" : "−"}${Math.abs(pct)}%`} size={80} c={longC} /><Hero x={M[0] + 30} y={M[1] + 30} s={`${pct > 0 ? "−" : "+"}${Math.abs(pct)}%`} size={80} c={shortC} /></g>
    <L x={x0 - 24} y={y0 + 10} s="entry" a="end" size={30} c="#fff" />
    <g opacity={rp(t, 0.3)}><Tag x={x0 + 90} y={pct > 0 ? 300 : 780} s="coins" size={30} bg={longC} /><Tag x={x0 + 90} y={pct > 0 ? 780 : 300} s="short" size={30} bg={shortC} /></g>
  </Svg>;
};

// 4 · the coins make / the short loses — coins ($100 each) fly between the two lattices; Σ = 0
export const Transfer: React.FC<{ t: number; n: number; b: [number] }> = ({ t, n, b }) => {
  // n > 0: n coins move short → long (rally); n < 0: |n| coins move long → short (crash)
  const m = Math.abs(n); const from = n > 0 ? 1 : 0, to = n > 0 ? 0 : 1;
  return <Svg>
    <line x1={960} x2={960} y1={220} y2={820} stroke={W30} strokeDasharray="4 10" />
    {[0, 1].map((s) => <g key={s}>{Array.from({ length: 100 }, (_, i) => { const [x, y] = cell(s, i); const leaving = s === from && i >= 100 - m; const gone = leaving && rp(t, 0.3 + ((i - (100 - m)) / m) * 1.2, 0.5) > 0.5;
      const col = s === 0 ? POS : NEG; return <circle key={i} cx={x} cy={y} r={s === 0 ? 15 : 14} fill={s === 0 && !leaving ? col : s === 0 && !gone ? col : "none"} stroke={gone ? W(0.12) : col} strokeWidth={s === 0 ? 1.5 : 3} opacity={gone ? 1 : 0.9} strokeDasharray={gone ? "3 5" : undefined} />; })}</g>)}
    {Array.from({ length: m }, (_, j) => { const si = 100 - m + j; const di = 100 + j; const [sx, sy] = cell(from, si); const [dx, dy] = cell(to, di); const u = rp(t, 0.3 + (j / m) * 1.2, 0.7, EIO);
      if (u <= 0) return null; const x = lerp(sx, dx, u), y = lerp(sy, dy, u) - Math.sin(u * Math.PI) * 160; const col = to === 0 ? POS : NEG;
      return <circle key={j} cx={x} cy={y} r={u >= 1 ? (to === 0 ? 15 : 14) : 13} fill={to === 0 ? col : "none"} stroke={col} strokeWidth={3} />; })}
    <g opacity={rp(t, 0.5)}><Hero x={330} y={600} s={money(n > 0 ? SRC.upPnl : -SRC.crashPnl)} size={60} a="end" c={n > 0 ? POS : NEG} /></g>
    <g opacity={rp(t, b[0])}><Hero x={1590} y={600} s={money(n > 0 ? -SRC.upPnl : SRC.crashPnl)} size={60} a="start" c={n > 0 ? NEG : POS} /></g>
    <g opacity={rp(t, b[0] + 0.5)}><Hero x={960} y={140} s="Σ = 0" size={80} a="middle" /></g>
  </Svg>;
};

// 5 · +1 −1 — two phasors on the unit circle, always opposite: tip-to-tail they return to the origin; Δ = 0
export const Phasor: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 580, R = 270; const th = -0.5 + t * 0.9; const e1 = rp(t, 0.05, 0.5), e2 = rp(t, b[0], 0.5), dz = rp(t, b[1], 0.5);
  const [ax, ay] = P(cx, cy, R * e1, th); const [bx, by] = P(cx, cy, R * e2, th + Math.PI);
  const head = (x0: number, y0: number, x1: number, y1: number, col: string) => { const a = Math.atan2(y1 - y0, x1 - x0); return <path d={`M${x1},${y1} L${x1 - 26 * Math.cos(a - 0.4)},${y1 - 26 * Math.sin(a - 0.4)} M${x1},${y1} L${x1 - 26 * Math.cos(a + 0.4)},${y1 - 26 * Math.sin(a + 0.4)}`} stroke={col} strokeWidth={6} strokeLinecap="round" />; };
  return <Svg>
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W30} strokeWidth={2} />
    <line x1={cx - R - 60} x2={cx + R + 60} y1={cy} y2={cy} stroke={W15} /><line x1={cx} x2={cx} y1={cy - R - 60} y2={cy + R + 60} stroke={W15} />
    <path d={arc(cx, cy, 70, 0, th > 0 ? th : th + Math.PI * 2)} fill="none" stroke={W(0.4)} strokeWidth={2} />
    <line x1={cx} y1={cy} x2={ax} y2={ay} stroke={POS} strokeWidth={7} strokeLinecap="round" />{head(cx, cy, ax, ay, POS)}
    {e2 > 0 && <><line x1={cx} y1={cy} x2={bx} y2={by} stroke={NEG} strokeWidth={7} strokeLinecap="round" />{head(cx, cy, bx, by, NEG)}</>}
    {(() => { const [lx, ly] = P(cx, cy, R * 0.55, th - 0.32); return <Hero x={lx} y={ly + 20} s="+1" size={64} a="middle" c={POS} />; })()}
    {e2 > 0 && (() => { const [lx, ly] = P(cx, cy, R * 0.55, th + Math.PI - 0.32); return <Hero x={lx} y={ly + 20} s="−1" size={64} a="middle" c={NEG} o={e2} />; })()}
    {dz > 0 && <><circle cx={cx} cy={cy} r={14} fill="#fff" /><circle cx={cx} cy={cy} r={14 + 70 * ((t * 1.1) % 1)} fill="none" stroke="#fff" strokeWidth={3} opacity={1 - ((t * 1.1) % 1)} /></>}
    <g opacity={dz}><Hero x={cx} y={190} s="Δ = 0" size={120} a="middle" c={C.peach} /></g>
  </Svg>;
};

// 6 · price stops mattering — a fan of price paths collapses onto one flat line
const FAN = Array.from({ length: 28 }, (_, j) => walk(200 + j, 90, 1));
export const FanCollapse: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const x0 = 260, x1 = 1660, y0 = 540; const col = rp(t, b[0], 1.3, EIO); const draw = rp(t, 0, 0.6);
  return <Svg>
    {FAN.map((w, j) => { const pts = w.map((v, i) => [lerp(x0, x1, i / 89), y0 + v * 22 * (1 - col)] as const).filter((_, i) => i / 89 <= draw + 0.02);
      return pts.length > 1 ? <path key={j} d={poly(pts)} fill="none" stroke={j % 2 ? NEG : POS} strokeWidth={2} opacity={lerp(0.55, 0.05, col)} /> : null; })}
    <line x1={x0} x2={x1} y1={y0} y2={y0} stroke={C.peach} strokeWidth={lerp(2, 7, col)} opacity={lerp(0.3, 1, col)} />
    <circle cx={x0} cy={y0} r={12} fill="#fff" />
    <g opacity={col}><Tag x={x1 - 60} y={y0 - 60} s="price-free" size={32} bg={C.peach} /></g>
  </Svg>;
};

// 7 · what's left is the bill — the hedged line steps with three receipts a day
export const BillTape: React.FC<{ t: number }> = ({ t }) => {
  const d0 = 220, dw = 220; const n = c01((t - 0.15) / 1.6) * 9;
  return <Svg>
    {[0, 1, 2].map((d) => <g key={d}><line x1={d0 + d * dw + 10} x2={d0 + (d + 1) * dw - 10} y1={760} y2={760} stroke={W(0.4)} strokeWidth={2} />
      <L x={d0 + d * dw + dw / 2} y={810} s={`day ${d + 1}`} size={28} c={W(0.6)} />
      {[0, 1, 2].map((k) => { const i = d * 3 + k; const on = n >= i + 1; const x = d0 + d * dw + 40 + k * 70; return <g key={k}><line x1={x} x2={x} y1={760} y2={760 - (on ? 150 : 20)} stroke={on ? C.peach : W(0.2)} strokeWidth={5} strokeLinecap="round" />{on && <circle cx={x} cy={600} r={9} fill={C.peach} />}</g>; })}</g>)}
    <Tag x={550} y={420} s="× 3 / day" size={40} bg={C.peach} />
    <Receipt x={1360} y={170} w={460} h={660} n={n} t={t} head="the bill" />
  </Svg>;
};

// 8 · tenants → landlord — streams from leveraged longs converge on the dollar
export const Landlord: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const N = 22, lx = 1440, ly = 520; const src = Array.from({ length: N }, (_, i) => { const a = Math.PI * 0.62 + (i / (N - 1)) * Math.PI * 0.76; return [700 + Math.cos(a) * 420, 520 + Math.sin(a) * 380] as const; });
  return <Svg>
    {src.map(([x, y], i) => { const e = rp(t, 0.05 + i * 0.025, 0.4); const d = `M${x},${y} C${(x + lx) / 2},${y} ${(x + lx) / 2},${ly} ${lx - 120},${ly}`;
      return <g key={i} opacity={e}><path d={d} fill="none" stroke={PE(0.3)} strokeWidth={2} />
        <circle cx={x} cy={y} r={13} fill={NEG} />{i % 4 === 1 && <text x={x - 26} y={y + 9} textAnchor="end" fill={NEG} fontFamily={display} fontSize={26} opacity={0.85}>{["20×", "50×", "100×"][(i >> 2) % 3]}</text>}
        {(() => { const u = ((t * 0.7 + i * 0.37) % 1); const bx = (1 - u) ** 3 * x + 3 * (1 - u) ** 2 * u * (x + lx) / 2 + 3 * (1 - u) * u * u * (x + lx) / 2 + u ** 3 * (lx - 120); const by = (1 - u) ** 3 * y + 3 * (1 - u) ** 2 * u * y + 3 * (1 - u) * u * u * ly + u ** 3 * ly;
          return <circle cx={bx} cy={by} r={6} fill={C.peach} opacity={Math.sin(u * Math.PI)} />; })()}</g>; })}
    <Coin x={lx} y={ly} r={110} t={t} />
    <g opacity={rp(t, b[0])}><Tag x={300} y={150} s="tenants" size={36} bg={NEG} /></g>
    <g opacity={rp(t, b[1])}><Tag x={lx} y={ly + 190} s="landlord" size={36} bg={C.peach} /></g>
  </Svg>;
};

// 9 · rules first — a causal light-cone: the rules event sits in the past of every result; results can't reach back
const RES = (() => { const q = rng(71); return Array.from({ length: 40 }, () => [nrm(q) * 0.28, 0.25 + q() * 0.7] as const); })();
export const LightCone: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const ox = 960, oy = 700, H = 460; const e = rp(t, 0.05, 0.7, EIO); const lock = rp(t, b[0], 0.5); const res = rp(t, b[1] - 0.2, 0.9, LIN);
  return <Svg>
    <line x1={ox} x2={ox} y1={oy + 180} y2={oy - H - 40} stroke={W30} /><L x={ox + 24} y={oy - H - 30} s="t" a="start" size={36} c="#fff" />
    <path d={`M${ox - H * e},${oy - H * e} L${ox},${oy} L${ox + H * e},${oy - H * e}`} fill={PE(0.07)} stroke={C.peach} strokeWidth={3} />
    <path d={`M${ox - 180 * e},${oy + 180 * e} L${ox},${oy} L${ox + 180 * e},${oy + 180 * e}`} fill="none" stroke={W(0.3)} strokeWidth={2} strokeDasharray="6 8" />
    {RES.map(([x, y], k) => { const on = rp(t, b[1] - 0.2 + (k / 40) * 1.0, 0.3); const yy = oy - y * H; const xx = ox + x * (oy - yy); return <circle key={k} cx={xx} cy={yy} r={8} fill={W(0.8)} opacity={on * 0.8} />; })}
    <circle cx={ox} cy={oy} r={18} fill={C.peach} />
    <g opacity={lock} transform={`translate(${ox - 120},${oy - 10})`}><rect x={-26} y={-6} width={52} height={42} rx={8} fill={C.peach} /><path d="M-15,-6 V-22 A15 15 0 0 1 15,-22 V-6" fill="none" stroke={C.peach} strokeWidth={6} /></g>
    <Tag x={ox + 150} y={oy + 6} s="rules" size={34} bg={C.peach} />
    <g opacity={res}><Tag x={ox} y={oy - H - 90} s="results" size={34} /></g>
  </Svg>;
};

// 10 · half / half — a BTC/ETH taijitu, slowly turning
export const TaiJi: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const cx = 960, cy = 540, R = 270; const rot = 12 * t; const e1 = rp(t, 0.1, 0.6), e2 = rp(t, b[0], 0.6);
  const half = `M${cx},${cy - R} A${R} ${R} 0 0 1 ${cx},${cy + R} A${R / 2} ${R / 2} 0 0 1 ${cx},${cy} A${R / 2} ${R / 2} 0 0 0 ${cx},${cy - R} Z`;
  const rad = (rot * Math.PI) / 180; const bp = [cx + Math.sin(-rad) * (-R / 2) * -1, cy - Math.cos(rad) * (R / 2)] as const; const ep = [2 * cx - bp[0], 2 * cy - bp[1]] as const;
  return <>
    <Svg>
      <g transform={`rotate(${rot} ${cx} ${cy})`}>
        <circle cx={cx} cy={cy} r={R} fill={W(0.04)} stroke={W30} strokeWidth={2} />
        <path d={half} fill={GOLD} opacity={0.32 * e1} stroke={GOLD} strokeWidth={3} strokeOpacity={e1} transform={`rotate(180 ${cx} ${cy})`} />
        <path d={half} fill={LILAC} opacity={0.32 * e2} stroke={LILAC} strokeWidth={3} strokeOpacity={e2} />
      </g>
      <g opacity={e1}><Hero x={cx - R - 60} y={cy + 30} s="50%" size={90} a="end" c={GOLD} /></g>
      <g opacity={e2}><Hero x={cx + R + 60} y={cy + 30} s="50%" size={90} a="start" c={LILAC} /></g>
    </Svg>
    <LogoAt slug="bitcoin" t={t} at={0.15} x={bp[0]} y={bp[1]} h={74} />
    <LogoAt slug="ethereum" t={t} at={b[0]} x={ep[0]} y={ep[1]} h={74} />
  </>;
};

// 11 · always on, nothing to optimize — a loss surface flattens to a plane; the overfit curve is struck
export const Flatten: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const fl = rp(t, b[0], 1.2, EIO); const N = 16, s = 46; const z = (i: number, j: number) => (1 - fl) * (90 * Math.sin(i * 0.7 + t * 0.6) * Math.cos(j * 0.55) + 70 * Math.exp(-((i - 10) ** 2 + (j - 5) ** 2) / 8));
  const pr = (i: number, j: number) => [880 + (i - j) * s * 0.87, 380 + (i + j) * s * 0.45 - z(i, j)] as const;
  const rows = Array.from({ length: N }, (_, i) => poly(Array.from({ length: N }, (_, j) => pr(i, j)))), cols = Array.from({ length: N }, (_, j) => poly(Array.from({ length: N }, (_, i) => pr(i, j))));
  const of = rp(t, b[1] - 0.4, 0.5); const q = rng(8); const pts = Array.from({ length: 9 }, (_, k) => [1440 + k * 40, 300 + (q() - 0.5) * 120] as const);
  return <Svg>
    {rows.map((d, i) => <path key={`r${i}`} d={d} fill="none" stroke={fl > 0.9 ? C.peach : W(0.45)} strokeWidth={1.5} opacity={0.7} />)}
    {cols.map((d, i) => <path key={`c${i}`} d={d} fill="none" stroke={fl > 0.9 ? C.peach : W(0.45)} strokeWidth={1.5} opacity={0.7} />)}
    <g transform="translate(300,200)" opacity={rp(t, 0.05)}><rect x={-80} y={-36} width={160} height={72} rx={36} fill={POS} /><circle cx={44} cy={0} r={28} fill="#0A0A0A" /><text x={-26} y={12} textAnchor="middle" fill="#0A0A0A" fontFamily={display} fontWeight={600} fontSize={30}>ON</text></g>
    <g opacity={of}>{pts.map(([x, y], k) => <circle key={k} cx={x} cy={y} r={7} fill="#fff" />)}<path d={poly(pts)} fill="none" stroke={NEG} strokeWidth={3} />
      <path d="M1420,220 L1800,380 M1420,380 L1800,220" stroke={NEG} strokeWidth={6} strokeLinecap="round" opacity={rp(t, b[1], 0.4)} /></g>
  </Svg>;
};

// 12 · 75¢ / 25¢ — the dollar coin cut into a 270° and a 90° sector
const sector = (cx: number, cy: number, r: number, a0: number, a1: number) => `M${cx},${cy} L${cx + r * Math.cos(a0)},${cy + r * Math.sin(a0)} A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${cx + r * Math.cos(a1)},${cy + r * Math.sin(a1)} Z`;
export const Coin75: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const cut = rp(t, 0.4, 0.6, EIO); const sep = rp(t, 0.9, 0.8, EIO); const R = 230; const a0 = -Math.PI / 2;
  return <>
    <Svg>
      {cut < 1 && <Coin x={960} y={540} r={R} t={t} o={1 - cut} />}
      <g opacity={cut}>
        <path d={sector(960 - 170 * sep, 540, R, a0 + Math.PI / 2, a0 + Math.PI * 2)} fill={PE(0.18)} stroke={C.peach} strokeWidth={4} />
        <path d={sector(960 + 90 * sep, 540 - 60 * sep, R, a0, a0 + Math.PI / 2)} fill={GOLD} fillOpacity={0.12} stroke={GOLD} strokeWidth={3} opacity={0.55} />
      </g>
      <g opacity={sep}><Hero x={720} y={660} s="75¢" size={120} a="middle" /></g>
    </Svg>
    <LogoAt slug="bitcoin" t={t} at={b[0]} x={1460} y={600} h={70} />
    <LogoAt slug="ethereum" t={t} at={b[0] + 0.15} x={1600} y={600} h={70} />
  </>;
};

// 13 · 25¢ of margin carries the short at 3×: three copies of the quarter sector tile a 75¢ short
export const Margin3: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const R = 200, a0 = -Math.PI / 2; const e0 = rp(t, 0.1, 0.5); const cp = [0, 1, 2].map((k) => rp(t, b[1] + k * 0.25, 0.5, EIO));
  return <Svg>
    <g opacity={e0}><path d={sector(470, 560, R, a0, a0 + Math.PI / 2)} fill={GOLD} fillOpacity={0.3} stroke={GOLD} strokeWidth={4} /><Hero x={560} y={790} s="25¢" size={110} a="middle" c={GOLD} /></g>
    <circle cx={1330} cy={560} r={R} fill="none" stroke={W15} strokeDasharray="4 8" />
    {cp.map((e, k) => e > 0 ? <path key={k} d={sector(1330, 560, R, a0 + (k + 1) * Math.PI / 2, a0 + (k + 2) * Math.PI / 2)} transform={`translate(${lerp(-860, 0, e)},0)`} fill={NEG} fillOpacity={0.2} stroke={NEG} strokeWidth={4} opacity={e} /> : null)}
    <g opacity={rp(t, b[0])}><Tag x={1330} y={300} s="short" size={32} bg={NEG} /></g>
    <g opacity={cp[2]}><Hero x={960} y={190} s="3 × 25¢ = 75¢" size={84} a="middle" /></g>
    <g opacity={rp(t, b[1])}><Hero x={1330} y={880} s="3×" size={90} a="middle" c={C.peach} /></g>
  </Svg>;
};

// 14 · band [2, 5] → reset to 3 — a polar leverage dial; the needle drifts, hits 5, snaps back to 3
export const Dial: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 640, R = 400; const A = (L: number) => Math.PI + ((L - 1) / 5) * Math.PI; const e = rp(t, 0.05, 0.6, EIO);
  const hit = b[0] + 0.4, snap = b[1]; const Lv = t < hit ? lerp(3, 5, c01(t / hit) ** 1.6) + 0.06 * Math.sin(t * 7) : t < snap ? 5 + 0.03 * Math.sin(t * 9) : lerp(5, 3, rp(t, snap, 0.35, EIO)) - 0.25 * c01((t - snap - 0.4) / 1.5);
  const [nx, ny] = P(cx, cy, R - 40, A(Lv)); const flash = c01((t - snap) / 0.8);
  return <Svg>
    <path d={arc(cx, cy, R, Math.PI, Math.PI + Math.PI * e)} fill="none" stroke={W30} strokeWidth={3} />
    <path d={arc(cx, cy, R, A(2), A(5))} fill="none" stroke={C.peach} strokeWidth={22} opacity={0.35 * e} />
    {[1, 2, 3, 4, 5, 6].map((lv) => { const [x0, y0] = P(cx, cy, R - 20, A(lv)), [x1, y1] = P(cx, cy, R + 24, A(lv)), [tx, ty] = P(cx, cy, R + 70, A(lv));
      return <g key={lv} opacity={e}><line x1={x0} y1={y0} x2={x1} y2={y1} stroke={lv === 2 || lv === 5 ? C.peach : lv === 3 ? POS : W55} strokeWidth={lv === 3 ? 5 : 3} /><L x={tx} y={ty + 12} s={`${lv}×`} size={lv === 2 || lv === 3 || lv === 5 ? 40 : 30} c={lv === 2 || lv === 5 ? C.peach : lv === 3 ? POS : W(0.5)} /></g>; })}
    <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="#fff" strokeWidth={6} strokeLinecap="round" /><circle cx={cx} cy={cy} r={18} fill="#fff" />
    {t > hit && t < snap + 0.2 && <circle cx={P(cx, cy, R, A(5))[0]} cy={P(cx, cy, R, A(5))[1]} r={24 + 20 * Math.sin(t * 10)} fill="none" stroke={NEG} strokeWidth={4} />}
    {flash > 0 && flash < 1 && <circle cx={P(cx, cy, R, A(3))[0]} cy={P(cx, cy, R, A(3))[1]} r={20 + 80 * flash} fill="none" stroke={POS} strokeWidth={4} opacity={1 - flash} />}
    <Hero x={cx} y={cy + 150} s={`${Lv.toFixed(1)}×`} size={110} a="middle" c={t > snap + 0.35 ? POS : "#fff"} />
  </Svg>;
};

// 15 · 314 rebalances — events on a 7-turn Archimedean spiral (one turn ≈ one year, 2019 → 2026), counted to 314
const REB = (() => { const q = rng(314); const o: number[] = []; while (o.length < SRC.rebalances) { const u = q(); if (q() < 0.4 + 0.6 * Math.exp(-(((u - 0.2) / 0.08) ** 2)) + 0.4 * Math.exp(-(((u - 0.45) / 0.06) ** 2))) o.push(u); } return o.sort((a, b) => a - b); })();
export const Spiral314: React.FC<{ t: number }> = ({ t }) => {
  const cx = 960, cy = 530, turns = 6.9; const Pp = (u: number) => { const th = -Math.PI / 2 + u * turns * Math.PI * 2; const r = 50 + u * 330; return [cx + Math.cos(th) * r, cy + Math.sin(th) * r] as const; };
  const draw = rp(t, 0.05, 0.8, EIO); const fill = rp(t, 0.4, 1.9, LIN); const n = Math.round(fill * SRC.rebalances);
  return <Svg>
    <path d={poly(Array.from({ length: 400 }, (_, i) => Pp((i / 399) * draw)))} fill="none" stroke={W(0.25)} strokeWidth={2} />
    {REB.slice(0, n).map((u, k) => { const [x, y] = Pp(u); return <circle key={k} cx={x} cy={y} r={k === n - 1 ? 9 : 5.5} fill={C.peach} opacity={0.9} />; })}
    <Hero x={1560} y={580} s={`${n}`} size={130} a="middle" />
    <L x={Pp(0)[0]} y={Pp(0)[1] - 18} s="2019" size={26} c={W(0.6)} />
    {(() => { const [x, y] = Pp(1); return <L x={x + 40} y={y - 20} s="2026" size={30} c="#fff" a="start" o={draw} />; })()}
  </Svg>;
};

// 16 · fees — the trade passes three tolls on Binance; each gate shaves the flow
export const FeeTolls: React.FC<{ t: number }> = ({ t }) => {
  const gates = [700, 1060, 1420]; const y = 560;
  return <>
    <Svg>
      {gates.map((g, k) => { const e = rp(t, 0.2 + k * 0.25, 0.4); return <g key={g} opacity={e}><rect x={g - 14} y={y - 180} width={28} height={140} rx={6} fill="none" stroke={C.peach} strokeWidth={3} /><rect x={g - 14} y={y + 40} width={28} height={140} rx={6} fill="none" stroke={C.peach} strokeWidth={3} /></g>; })}
      {Array.from({ length: 36 }, (_, k) => { const u = ((t * 0.35 + k / 36) % 1); const x = lerp(160, 1780, u); const passed = gates.filter((g) => x > g).length; const r = 14 - passed * 2.4;
        return <circle key={k} cx={x} cy={y + Math.sin(k * 2.1) * 18} r={r} fill={passed === 0 ? "#fff" : C.peach} opacity={0.85} />; })}
      {gates.map((g, k) => { const u = ((t * 0.9 + k * 0.3) % 1); return <circle key={`s${k}`} cx={g + 10} cy={y + 40 + u * 120} r={4} fill={NEG} opacity={(1 - u) * rp(t, 0.6)} />; })}
    </Svg>
    <LogoAt slug="binance" t={t} at={0.1} x={960} y={200} h={80} />
  </>;
};

// 17 · 0.10 % · 0.05 % · 0.02 % — fees as rows of 0.01 % cells
export const FeeCells: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const rows: [number, string, number, string][] = [[SRC.fees.spot, "coins", 0.05, POS], [SRC.fees.perp, "future", b[0], NEG], [SRC.fees.slip, "slippage", b[1], GOLD]];
  const cs = 82; const x0 = 620;
  return <Svg>
    {rows.map(([f, lab, at, col], r) => { const n = Math.round(f / 0.01); const y = 250 + r * 220; const e = rp(t, at, 0.5);
      return <g key={lab} opacity={e}>
        <Hero x={x0 - 40} y={y + 62} s={`${f.toFixed(2)}%`} size={84} a="end" c={col} />
        {Array.from({ length: n }, (_, k) => <rect key={k} x={x0 + k * cs} y={y} width={cs - 12} height={cs - 12} rx={10} fill={col} fillOpacity={0.22} stroke={col} strokeWidth={3} opacity={rp(t, at + 0.1 + k * 0.06, 0.3)} />)}
        <Tag x={x0 + n * cs + 100} y={y + 36} s={lab} size={30} bg={col} />
      </g>; })}
    <L x={x0 + 35} y={930} s="□ = 0.01%" size={28} c={W(0.6)} a="start" o={rp(t, 0.5)} />
  </Svg>;
};

// 18 · no discounts, spare cash earns nothing — a struck discount tag; idle cash flat at 0 %
export const IdleZero: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const st = rp(t, 0.3, 0.4); const e = rp(t, b[0], 0.6); const run = rp(t, b[0] + 0.2, 1.2, LIN);
  return <Svg>
    <g transform="translate(420,330)" opacity={rp(t, 0.05)}><path d="M-120,-60 H80 L140,0 L80,60 H-120 Z" fill="none" stroke="#fff" strokeWidth={4} /><circle cx={84} cy={0} r={10} fill="none" stroke="#fff" strokeWidth={3} />
      <text x={-20} y={22} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={60} fontWeight={300}>−%</text>
      <line x1={-150} y1={70} x2={170} y2={-70} stroke={NEG} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={`${st} 1`} /></g>
    <g opacity={e}>
      <circle cx={420} cy={700} r={90} fill="none" stroke={W(0.7)} strokeWidth={3} strokeDasharray="6 6" />
      <text x={420} y={722} textAnchor="middle" fill={W(0.8)} fontFamily={display} fontSize={64} fontWeight={300}>$</text>
      <line x1={560} x2={lerp(560, 1640, run)} y1={700} y2={700} stroke="#fff" strokeWidth={5} />
      {[2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026].map((yr, k) => <g key={yr} opacity={run * 7 >= k ? 1 : 0.2}><line x1={560 + k * 154} x2={560 + k * 154} y1={690} y2={710} stroke={W(0.6)} /><L x={560 + k * 154} y={750} s={`${yr}`} size={24} c={W(0.55)} /></g>)}
      <Hero x={1300} y={560} s="0%" size={200} a="middle" c={C.peach} />
    </g>
  </Svg>;
};

// 19 · 15,107 funding payments — every one a dot in the lattice (151 columns of 100), all in the test
const PAYPTS = Array.from({ length: SRC.payments }, (_, i) => { const c = Math.floor(i / 100), r = i % 100; return `M${(200 + c * 10.1).toFixed(1)},${(230 + r * 6.2).toFixed(1)}h0`; });
const PAYALL = PAYPTS.join("");
export const Pay15107: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const fill = rp(t, 0.15, Math.max(1, b[0] - 0.3), LIN); const n = Math.round(fill * SRC.payments); const all = rp(t, b[0], 0.6);
  return <Svg>
    <path d={PAYALL} stroke="#fff" strokeOpacity={0.12} strokeWidth={4.5} strokeLinecap="round" />
    <path d={PAYPTS.slice(0, n).join("")} stroke={all > 0 ? POS : C.peach} strokeOpacity={lerp(0.9, 1, all)} strokeWidth={4.5} strokeLinecap="round" />
    <Hero x={960} y={180} s={fmt(n)} size={120} a="middle" c={all > 0.5 ? POS : "#fff"} />
    {all > 0 && <g transform={`translate(1640,150) scale(${all})`}><circle r={40} fill={POS} /><path d="M-17,1 L-4,14 L19,-12" fill="none" stroke="#0A0A0A" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /></g>}
    <L x={200} y={900} s="2019" a="start" size={28} c={W(0.6)} /><L x={1716} y={900} s="2026" a="end" size={28} c={W(0.6)} />
  </Svg>;
};
