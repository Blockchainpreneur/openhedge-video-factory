// GPT v7 · 11_finale figures (agent gpt7d): the giant opens and its core is the "?", the toll stream, the AGI horizon,
// the three rules, the agentic pivot. No invented numbers: only SRC / narration values, years and formulas.
import React from "react";
import { Svg, L, Hero, poly, W30, W55, rp, lerp, c01, Tag, EIO, POS, NEG, C, display } from "../../gpt2/figs/A01";
import { smoothPath } from "../../../scenes/common";
import { rng, GOLD, TEAL, LILAC } from "../../gpt2/hooks";
import { Coin, BACK } from "../../carry2/figs/01";
import { GiantCube, CUBE_VOL, Rings, Rays } from "./01";
import { TollGate7d, Pill } from "./10";
import { QMark } from "../story";
import { SRC } from "../data";

type Pt = readonly [number, number];

// ── answer · the giant cube bursts open (hit on the cue): its three faces fly apart and the core is the "?". Then a confidence needle hovers at ½.  b = [doubt]
export const CubeOpen: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const cx = 960, cy = 470, E = 300, k = 0.866; const ex = rp(t, 0.08, 0.7, BACK) * 120; const n = 5, cell = E / n;
  const q = (a: number, bb: number, c: number): Pt => [cx + (a - bb) * k, cy + (a + bb) * 0.5 - c - 0 + E * 0 - (E / 2) * 0];
  // centre the cube: raw centre p(E/2,E/2,E/2) = (cx, cy + E/2 − E/2) → (cx, cy)
  const face = (pts: Pt[], off: Pt) => pts.map((v, i) => `${i ? "L" : "M"}${(v[0] + off[0]).toFixed(1)},${(v[1] + off[1]).toFixed(1)}`).join(" ") + " Z";
  const offT: Pt = [0, -ex], offR: Pt = [ex * 0.87, ex * 0.5], offL: Pt = [-ex * 0.87, ex * 0.5];
  const grid = (A: (s: number) => [Pt, Pt], B: (s: number) => [Pt, Pt], off: Pt, key: string) => Array.from({ length: n - 1 }, (_, i) => { const s = (i + 1) * cell; const [a0, a1] = A(s), [b0, b1] = B(s);
    return <path key={`${key}${i}`} d={`M${a0[0] + off[0]},${a0[1] + off[1]} L${a1[0] + off[0]},${a1[1] + off[1]} M${b0[0] + off[0]},${b0[1] + off[1]} L${b1[0] + off[0]},${b1[1] + off[1]}`} />; });
  const T = [q(0, 0, E), q(E, 0, E), q(E, E, E), q(0, E, E)], Rf = [q(E, 0, E), q(E, E, E), q(E, E, 0), q(E, 0, 0)], Lf = [q(0, E, E), q(E, E, E), q(E, E, 0), q(0, E, 0)];
  const shift = (p: Pt): Pt => [p[0], p[1] - 0]; void shift;
  const sure = rp(t, b[0], 0.5, EIO); const needle = 0.5 + 0.06 * Math.sin(t * 2.6) * sure; const gx = 960, gy = 900;
  return <Svg>
    <g transform={`translate(0,${-E / 2 + E / 2})`}>
      <g opacity={rp(t, 0, 0.15)}>
        <g stroke={GOLD} strokeOpacity={0.35} strokeWidth={1.2} fill="none">
          {grid((s) => [q(s, 0, E), q(s, E, E)], (s) => [q(0, s, E), q(E, s, E)], offT, "t")}
          {grid((s) => [q(E, s, E), q(E, s, 0)], (s) => [q(E, 0, s), q(E, E, s)], offR, "r")}
          {grid((s) => [q(s, E, E), q(s, E, 0)], (s) => [q(0, E, s), q(E, E, s)], offL, "l")}
        </g>
        <path d={face(Lf, offL)} fill={GOLD} fillOpacity={0.07} stroke={GOLD} strokeWidth={3.5} strokeLinejoin="round" />
        <path d={face(Rf, offR)} fill={GOLD} fillOpacity={0.12} stroke={GOLD} strokeWidth={3.5} strokeLinejoin="round" />
        <path d={face(T, offT)} fill={GOLD} fillOpacity={0.2} stroke={GOLD} strokeWidth={3.5} strokeLinejoin="round" />
      </g>
    </g>
    <Rays x={cx} y={cy} t={t} at={0.05} c={GOLD} n={20} r0={120} r1={520} />
    <Rings x={cx} y={cy} t={t} at={0} c={GOLD} R={560} n={3} />
    <QMark t={t} at={0.2} x={cx} y={cy + 20} size={300} fs={false} />
    <g opacity={sure}>
      <path d={`M${gx - 260},${gy} A260 260 0 0 1 ${gx + 260},${gy}`} transform={`translate(0,-40)`} fill="none" stroke="none" />
      <line x1={gx - 300} x2={gx + 300} y1={gy - 30} y2={gy - 30} stroke={W55} strokeWidth={3} />
      {[0, 0.5, 1].map((u) => <g key={u}><line x1={gx - 300 + u * 600} x2={gx - 300 + u * 600} y1={gy - 44} y2={gy - 16} stroke="#fff" strokeWidth={3} /><L x={gx - 300 + u * 600} y={gy + 22} s={u === 0.5 ? "½" : `${u}`} size={30} c="#fff" /></g>)}
      <path d={`M${gx - 300 + needle * 600},${gy - 40} l-14,-26 h28 Z`} fill={C.peach} />
      <L x={gx + 330} y={gy - 20} s="p(up)" a="start" size={28} />
    </g>
  </Svg>;
};

// ── toll / edge / skip · two lanes through the $3 gate: the brother (teal) trades densely and pays every time; the giant (gold) trades
// rarely; its skipped signals go around the gate for free ($0).  b = [three, edge, skip, kept]
export const TollStream: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const gx = 1000, x0 = 330, x1 = 1660, v = 300, dt = 0.36; const lanes = [{ y: 360, col: TEAL, every: 1 }, { y: 760, col: GOLD, every: 5 }];
  const sign = rp(t, b[0] - 0.3, 0.4); const edge = rp(t, b[1], 0.4); const skip = rp(t, b[2], 0.5, EIO); const kept = rp(t, b[3], 0.5);
  const els: React.ReactNode[] = []; const paid = [0, 0]; const free = [0];
  lanes.forEach((ln, li) => { let open = 0;
    for (let k = 0; k < 60; k++) { const t0 = k * dt - 2.2; const x = x0 + (t - t0) * v; if (x < x0 - 5 || x > x1 + 40) { if (x > gx) { if (k % ln.every === 0) paid[li]++; else if (li === 1 && t0 + (gx - x0) / v > b[2] - 1.4) free[0]++; } continue; }
      const traded = k % ln.every === 0; const tc = t0 + (gx - x0) / v; const past = t >= tc;
      if (traded) { if (past) paid[li]++; open = Math.max(open, c01(1 - Math.abs(t - tc) / 0.16));
        els.push(<circle key={`${li}d${k}`} cx={x} cy={ln.y - 34} r={12} fill={ln.col} />);
        const ct = t - tc; if (ct >= 0 && ct < 0.5) els.push(<Coin key={`${li}c${k}`} x={gx + 14} y={ln.y - 40 + ct * ct * 700} r={20} t={t} s="$" size={22} col={NEG} o={1 - ct / 0.5} />);
      } else {
        // the giant's skipped signal: before {skip} it simply fades before the gate; after, it arcs around the gate and lights up mint ($0)
        const bypass = t0 + (gx - x0) / v > b[2] - 1.4; const u = c01((x - (gx - 200)) / 400); const arcY = bypass ? -Math.sin(u * Math.PI) * 250 : 0;
        const o = bypass ? 1 : c01((gx - 90 - x) / 120);
        if (bypass && x > gx && x <= x1) free[0] += 0;
        if (o > 0) els.push(<circle key={`${li}s${k}`} cx={x} cy={ln.y - 34 + arcY} r={9} fill={bypass ? POS : "#fff"} opacity={o * (bypass ? 0.95 : 0.45)} />);
      } }
    els.push(<TollGate7d key={`g${li}`} x={gx} y={ln.y} s={0.9} open={open} t={t} signO={sign} />); });
  const pile = (x: number, y: number, n: number, col: string) => Array.from({ length: Math.min(n, 18) }, (_, k) => <ellipse key={k} cx={x} cy={y - k * 9} rx={34} ry={10} fill={col} fillOpacity={0.35} stroke={col} strokeWidth={2} />);
  return <Svg>
    {lanes.map((ln, li) => <line key={li} x1={x0 - 40} x2={x1} y1={ln.y} y2={ln.y} stroke={W30} strokeWidth={2} />)}
    <path d={`M${gx - 200},${760 - 34} Q${gx},${760 - 34 - 500} ${gx + 200},${760 - 34}`} fill="none" stroke={POS} strokeWidth={3} strokeDasharray="8 10" opacity={skip * 0.8} />
    {els}
    <GiantCube fs={false} t={t} x={190} y={360} size={14} scale={CUBE_VOL.medium} color={TEAL} lattice={false} />
    <GiantCube fs={false} t={t} x={190} y={760 - 20} size={14} scale={CUBE_VOL.large} />
    <g>{pile(1760, 480, paid[0], NEG)}</g>
    <g>{pile(1760, 880, paid[1], NEG)}</g>
    <Pill x={gx - 380} y={230} s={`toll ≈ $${SRC.perTradeCost.toFixed(2)}`} bg={NEG} size={32} o={sign} />
    <Pill x={1520} y={180} s={`edge −$${(-SRC.perTradeEdge).toFixed(2)}`} size={32} o={edge} />
    <Hero x={gx - 330} y={600} s="$0" size={90} a="middle" c={POS} o={skip} />
    <Pill x={1450} y={600} s="skipped = kept" bg={POS} size={32} o={kept} />
  </Svg>;
};

// ── agi · "two years away" for longer than the dataset: the data bar grows 2020 → 2026 while the AGI marker stays 2 years ahead.  b = [two, longer]
export const AgiHorizon: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const X0 = 240, X1 = 1680, y = 560; const Y0 = 2020, Y1 = 2030; const X = (yr: number) => X0 + ((yr - Y0) / (Y1 - Y0)) * (X1 - X0);
  const now = lerp(2020, 2026.8, rp(t, 0.2, Math.max(1, b[1] - 0.2), (x) => x)); const agi = now + 2; const two = rp(t, b[0], 0.4); const lon = rp(t, b[1], 0.5, EIO);
  const ghosts = [2022, 2023, 2024, 2025, 2026, 2027, 2028].filter((g) => g < agi - 0.3);
  return <Svg>
    <line x1={X0} x2={X1} y1={y} y2={y} stroke={W55} strokeWidth={2} />
    {Array.from({ length: 11 }, (_, k) => Y0 + k).map((yr) => <g key={yr}><line x1={X(yr)} x2={X(yr)} y1={y - 10} y2={y + 10} stroke={W55} /><L x={X(yr)} y={y + 48} s={`${yr}`} size={24} c={yr <= 2026 ? "#fff" : undefined} o={yr % 2 === 0 || yr === 2026 ? 1 : 0.55} /></g>)}
    <rect x={X0} y={y - 70} width={X(now) - X0} height={50} rx={10} fill={TEAL} fillOpacity={0.35} stroke={TEAL} strokeWidth={3} />
    <L x={X0 + 10} y={y - 92} s="my dataset" a="start" size={30} c={TEAL} o={rp(t, 0.3)} />
    {ghosts.map((g) => <g key={g} opacity={0.25}><path d={`M${X(g)},${y - 200} l-22,-36 h44 Z`} fill={C.peach} /></g>)}
    <g transform={`translate(${X(agi)},${y - 200})`}><path d="M0,0 l-30,-50 h60 Z" fill={C.peach} /><line x1={0} x2={0} y1={0} y2={180} stroke={C.peach} strokeWidth={3} strokeDasharray="6 8" /><Pill x={0} y={-90} s="AGI" bg={C.peach} size={40} /></g>
    <g opacity={two}><path d={`M${X(now)},${y - 260} V${y - 280} H${X(agi)} V${y - 260}`} fill="none" stroke="#fff" strokeWidth={3} /><L x={(X(now) + X(agi)) / 2} y={y - 300} s="2 yrs" size={40} c="#fff" /></g>
    <g opacity={lon}><path d={`M${X0},${y + 90} V${y + 110} H${X(2026.8)} V${y + 90}`} fill="none" stroke={TEAL} strokeWidth={3} /><L x={(X0 + X(2026.8)) / 2} y={y + 160} s="2020 → 2026" size={40} c={TEAL} /></g>
  </Svg>;
};

// ── rule1 · language: bigger model → smarter. Skill rises with parameters (log axis).  b = [smarter]
const AxesN: React.FC<{ o?: number; ylab: string }> = ({ o = 1, ylab }) => { const X0 = 300, X1 = 1600, Yb = 800; return <g opacity={o}>
  <line x1={X0} x2={X1} y1={Yb} y2={Yb} stroke={W55} strokeWidth={2} /><line x1={X0} x2={X0} y1={Yb} y2={200} stroke={W55} strokeWidth={2} />
  <L x={X1} y={Yb + 50} s="model size →" a="end" size={30} /><L x={X0 + 14} y={196} s={ylab} a="start" size={30} />
</g>; };
const sizesX = [0, 1, 2, 3].map((i) => 300 + 150 + i * 360);
export const RuleLang: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const d = rp(t, 0.1, 1.4, EIO); const pts = Array.from({ length: 50 }, (_, k) => { const u = k / 49; return [lerp(320, 1580, u), 780 - 520 * (1 - Math.exp(-u * 1.9)) / (1 - Math.exp(-1.9))] as Pt; });
  const sm = rp(t, b[0], 0.4, BACK);
  return <Svg>
    <AxesN ylab="language skill" />
    <path d={smoothPath(pts.slice(0, Math.max(2, Math.round(50 * d))))} fill="none" stroke={LILAC} strokeWidth={6} strokeLinecap="round" />
    {sizesX.map((x, i) => { const u = (x - 320) / 1260; const yy = 780 - 520 * (1 - Math.exp(-u * 1.9)) / (1 - Math.exp(-1.9)); const e = rp(t, 0.2 + i * 0.3, 0.4, BACK);
      return <g key={i} opacity={e}><GiantCube fs={false} t={t} x={x} y={yy - 18} anchor="bottom" size={9} scale={[1, CUBE_VOL.small, CUBE_VOL.medium, CUBE_VOL.large][i]} color={LILAC} lattice={false} /></g>; })}
    <Pill x={1000} y={150} s="language" bg={LILAC} size={36} o={rp(t, 0.1)} />
    <g opacity={sm} transform={`translate(1450,${lerp(330, 250, sm)})`}><path d="M0,40 V-40 M-22,-18 L0,-42 L22,-18" fill="none" stroke={POS} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /><Pill x={0} y={90} s="smarter" bg={POS} size={34} /></g>
  </Svg>;
};

// ── rule2 · markets: bigger → more confident → more trades → more fees. The edge line stays at 0; the fee curve climbs, coins fall.  b = [confident, fees]
export const RuleFees: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const Yb = 800; const cf = rp(t, b[0] - 0.3, 1.0, EIO); const fe = rp(t, b[1] - 0.3, 0.9, EIO);
  const curve = (h: number, p: number) => Array.from({ length: 40 }, (_, k) => { const u = k / 39; return [lerp(320, 1580, u), Yb - 30 - h * Math.pow(u, p)] as Pt; });
  const conf = curve(380, 0.8), fee = curve(560, 1.6);
  return <Svg>
    <AxesN ylab="per year" />
    <line x1={300} x2={1600} y1={Yb - 30} y2={Yb - 30} stroke="#fff" strokeWidth={3} strokeDasharray="10 8" opacity={rp(t, 0.1)} />
    <L x={1620} y={Yb - 20} s="edge ≈ 0" a="start" size={30} c="#fff" o={rp(t, 0.2)} />
    <path d={smoothPath(conf.slice(0, Math.max(2, Math.round(40 * cf))))} fill="none" stroke={GOLD} strokeWidth={5} strokeLinecap="round" opacity={cf > 0 ? 1 : 0} />
    <L x={conf[39][0] + 20} y={conf[39][1] + 10} s="confidence" a="start" size={30} c={GOLD} o={cf} />
    <path d={`${smoothPath(fee.slice(0, Math.max(2, Math.round(40 * fe))))}`} fill="none" stroke={NEG} strokeWidth={6} strokeLinecap="round" opacity={fe > 0 ? 1 : 0} />
    <L x={fee[39][0] - 10} y={fee[39][1] - 24} s="fees paid" a="end" size={32} c={NEG} o={fe} />
    {Array.from({ length: 10 }, (_, k) => { const r = rng(40 + k * 7919); r(); const tt = t - b[1] - k * 0.12; if (tt < 0) return null; const u = 0.35 + 0.65 * r(); const x = lerp(320, 1580, u); const yt = Yb - 30 - 560 * Math.pow(u, 1.6);
      return <Coin key={k} x={x} y={Math.min(Yb - 40, yt + tt * tt * 900)} r={20} t={t} s="$" size={22} col={NEG} o={c01(1.2 - tt)} />; })}
    <Pill x={1000} y={150} s="markets" bg={NEG} size={36} o={rp(t, 0.1)} />
  </Svg>;
};

// ── rule3 · the only trade with no fees is the one you don't take: the taken trade pays the gate; the skipped one stays, $0.  b = [no fees, don't take]
export const RuleSkip: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const gx = 960; const go = rp(t, 0.1, 1.2, EIO); const xA = lerp(420, 1500, go); const pay = c01((t - 0.62) / 0.5);
  const zero = rp(t, b[0], 0.4, BACK); const stop = rp(t, b[1], 0.4, EIO);
  return <Svg>
    <line x1={300} x2={1620} y1={420} y2={420} stroke={W30} strokeWidth={2} />
    <line x1={300} x2={1620} y1={800} y2={800} stroke={W30} strokeWidth={2} />
    <TollGate7d x={gx} y={420} s={0.85} open={c01(1 - Math.abs(xA - gx) / 90)} t={t} />
    <circle cx={xA} cy={386} r={16} fill="#fff" />
    {pay > 0 && pay < 1 && <Coin x={gx + 14} y={380 + pay * pay * 260} r={22} t={t} s="$" size={22} col={NEG} o={1 - pay} />}
    <Hero x={1560} y={300} s="−$3" size={70} a="middle" c={NEG} o={rp(t, 0.8)} />
    <TollGate7d x={gx} y={800} s={0.85} t={t} o={0.85} />
    <g opacity={1 - 0.3 * stop}><circle cx={lerp(420, 700, rp(t, 0.1, 0.8, EIO))} cy={766} r={16} fill="none" stroke="#fff" strokeWidth={3} strokeDasharray="5 5" /></g>
    <g opacity={stop}><path d={`M760,${766 - 40} V${766 + 40}`} stroke={POS} strokeWidth={6} strokeLinecap="round" /><L x={760} y={850} s="not taken" size={28} c={POS} /></g>
    <Hero x={1560} y={720} s="$0" size={110} a="middle" c={POS} o={zero} />
    <Rings x={1560} y={690} t={t} at={b[0]} c={POS} R={220} n={2} />
  </Svg>;
};

// ── pivot · the arrow heads for the unseen year, then swerves to "agentic".  b = [agentic]
export const Pivot: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const d = rp(t, 0.05, Math.max(0.8, b[0] + 0.1), EIO); const ag = rp(t, b[0], 0.4, BACK);
  const path = Array.from({ length: 80 }, (_, k) => { const u = k / 79; const x = lerp(260, 1350, u); const sw = Math.max(0, (u - 0.5) / 0.5); return [x - sw * sw * 120, 560 - sw * sw * 360] as Pt; });
  const sh = path.slice(0, Math.max(2, Math.round(80 * d))); const h = sh[sh.length - 1], p = sh[Math.max(0, sh.length - 3)]; const ang = Math.atan2(h[1] - p[1], h[0] - p[0]);
  return <Svg>
    <g opacity={rp(t, 0, 0.3)}>{[60, 110, 160].map((r) => <circle key={r} cx={1600} cy={560} r={r} fill="none" stroke={C.peach} strokeWidth={3} strokeOpacity={0.7} />)}<circle cx={1600} cy={560} r={20} fill={C.peach} />
      <L x={1600} y={770} s="2026 · unseen" size={32} c="#fff" /></g>
    <path d={poly(path.slice(0, 41))} fill="none" stroke={W30} strokeWidth={3} strokeDasharray="8 10" />
    <path d={`M${lerp(260, 1350, 0.5)},560 L1440,560`} fill="none" stroke={W30} strokeWidth={3} strokeDasharray="8 10" />
    <path d={poly(sh)} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
    <g transform={`translate(${h[0]},${h[1]}) rotate(${(ang * 180) / Math.PI})`}><path d="M0,0 L-30,-18 L-30,18 Z" fill="#fff" /></g>
    <g opacity={ag} transform={`translate(1230,${lerp(200, 160, ag)})`}><Pill x={0} y={0} s="agentic" bg={LILAC} size={48} /></g>
    <Rays x={1230} y={160} t={t} at={b[0]} c={LILAC} n={14} r0={110} r1={260} />
  </Svg>;
};

/** qmark → wasans: the "?" returns full-screen and morphs into "!" with a burst on the cue.  b = [bang, answer] */
export const QBang7: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => <>
  <QMark t={t} at={0} bang={b[0]} size={420} />
  <Svg><Rings x={960} y={470} t={t} at={b[0]} c={POS} R={600} n={4} /><Rays x={960} y={470} t={t} at={b[0]} c={POS} n={24} r0={220} r1={560} />
    <Rings x={960} y={470} t={t} at={b[1]} c={C.peach} R={500} n={2} /></Svg>
</>;
