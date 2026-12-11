// carry3 · 08_ftx — new native 1920×1080 figures for "What could still kill it?":
// one node (the exchange pays you; v2's version without the dollar coin), FTX cracks (strong hit), "a very organized way to lose everything",
// "credentials are not collateral" (diplomas on a scale that doesn't move), the tail a backtest can't price (the price tag), back to the start,
// and the riddle overlay (emphasis on q / q2 / whyq without restarting the motif).
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, rng, EIO, GOLD } from "../../gpt2/hooks";
import { LogoAt } from "../../gpt2/media";
import { Svg, W, Lb, Big, Pill, dr, poly, Burst } from "../../carry2/figs/08";

type P2 = readonly [number, number];
const hex = (cx: number, cy: number, R: number) => poly(Array.from({ length: 7 }, (_, k) => { const a = Math.PI / 6 + (k / 6) * Math.PI * 2; return [cx + Math.cos(a) * R, cy + Math.sin(a) * R] as const; })) + " Z";
const PHY = (n: number, k = 17) => Array.from({ length: n }, (_, i) => { const a = i * 2.39996, r = k * Math.sqrt(i); return [Math.cos(a) * r, Math.sin(a) * r] as P2; });

// ───────── 1 · the trade assumes the exchange pays you: tenants → exchange → you; every payment passes one node.  b = [exchange, pays]
export const OneNode3: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const A: P2 = [380, 470], X: P2 = [960, 470], Y: P2 = [1540, 470]; const e = rp(t, 0, 0.5); const ex = rp(t, b[0], 0.5); const pay = rp(t, b[1], 0.5);
  return <Svg>
    {PHY(40).map((d, i) => <circle key={i} cx={A[0] + d[0]} cy={A[1] + d[1]} r={7} fill={POS} opacity={0.85 * rp(t, i * 0.01, 0.3)} />)}
    <line x1={A[0] + 130} x2={X[0] - 120} y1={470} y2={470} stroke={W(0.25)} strokeWidth={3} />
    <line x1={X[0] + 120} x2={Y[0] - 110} y1={470} y2={470} stroke={pay > 0 ? POS : W(0.25)} strokeWidth={3 + 3 * pay} />
    {Array.from({ length: 12 }, (_, k) => { const u = (t * 0.5 + k / 12) % 1; const x = u < 0.5 ? lerp(A[0] + 130, X[0] - 120, u * 2) : lerp(X[0] + 120, Y[0] - 110, (u - 0.5) * 2); return <circle key={k} cx={x} cy={470} r={8} fill={POS} opacity={e} />; })}
    <path d={hex(X[0], X[1], 120)} fill={`rgba(242,211,190,${0.04 + 0.14 * ex})`} stroke={ex > 0 ? C.peach : "#fff"} strokeWidth={3 + 2 * ex} opacity={e} />
    <circle cx={X[0]} cy={X[1]} r={150 + 20 * Math.sin(t * 4)} fill="none" stroke={W(0.3)} strokeDasharray="2 8" opacity={e} />
    <Burst t={t} at={b[0]} x={X[0]} y={X[1]} r0={120} r1={260} c={C.peach} />
    <circle cx={Y[0]} cy={Y[1]} r={100} fill="rgba(4,9,13,0.5)" stroke={pay > 0 ? POS : W(0.4)} strokeWidth={3} opacity={e} />
    <Lb x={Y[0]} y={Y[1] + 12} s="you" size={36} c="#fff" o={e} />
    <Burst t={t} at={b[1] + 0.2} x={Y[0]} y={Y[1]} r0={100} r1={200} c={POS} />
    <Pill x={A[0]} y={690} s="tenants" bg={POS} size={28} o={e} /><Pill x={X[0]} y={690} s="exchange" size={28} o={e} />
    <Pill x={Y[0]} y={690} s="pays you" bg={POS} size={28} o={pay} />
  </Svg>;
};

// ───────── 2 · Nov 2022: FTX stops paying. The container flashes (hit), the flow stops, it cracks and glitches; "you" goes dark.  b = [hit, stops, anyone]
export const FtxCrack: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const cx = 720, cy = 500, R = 230; const st = rp(t, b[1], 0.3); const crk = rp(t, b[1] + 0.1, 0.6, EIO); const ys: P2 = [1480, 500]; const dead = rp(t, b[2], 0.5);
  const tf = Math.min(t, b[1]); const flash = c01(1 - (t - b[0]) / 0.6) * (t >= b[0] ? 1 : 0);
  const crack: P2[] = [[cx - 60, cy - R], [cx - 20, cy - 130], [cx - 70, cy - 40], [cx + 10, cy + 30], [cx - 30, cy + 120], [cx + 20, cy + R]];
  const q = rng(Math.floor(t * 12) * 97 + 13); const gl = st > 0 ? Array.from({ length: 4 }, () => ({ y: cy - R + q() * 2 * R, h: 4 + q() * 14, dx: (q() - 0.5) * 60, on: q() < 0.55 })) : [];
  return <><Svg>
    <path d={hex(cx, cy, R)} fill={`rgba(255,155,143,${0.04 + 0.25 * flash})`} stroke={st > 0 || flash > 0 ? NEG : "#fff"} strokeWidth={3 + 4 * flash} />
    <path d={hex(cx, cy, R + 24)} fill="none" stroke={W(0.18)} strokeDasharray="3 9" />
    {crk > 0 && dr(poly(crack), crk, NEG, 6)}
    {gl.map((g, k) => g.on ? <rect key={k} x={cx - R + g.dx} y={g.y} width={2 * R} height={g.h} fill={NEG} opacity={0.45} /> : null)}
    <line x1={cx + R} x2={ys[0] - 110} y1={cy} y2={cy} stroke={st > 0 ? W(0.15) : POS} strokeWidth={3} strokeDasharray="6 10" />
    {Array.from({ length: 9 }, (_, k) => { const u = ((tf * 0.55 + k / 9) % 1); const fade = 1 - rp(t, b[1] + 0.1, 0.5); return <circle key={k} cx={lerp(cx + R, ys[0] - 110, u)} cy={cy} r={9} fill={POS} opacity={fade * Math.sin(u * Math.PI)} />; })}
    <circle cx={ys[0]} cy={ys[1]} r={100} fill="rgba(4,9,13,0.5)" stroke={dead > 0 ? NEG : POS} strokeWidth={3} opacity={1 - 0.4 * dead} />
    <Lb x={ys[0]} y={ys[1] + 12} s="you" size={36} c="#fff" o={1 - 0.5 * dead} />
    {dead > 0 && <g stroke={NEG} strokeWidth={6} strokeLinecap="round" opacity={dead}><line x1={1110} y1={cy - 40} x2={1190} y2={cy + 40} /><line x1={1190} y1={cy - 40} x2={1110} y2={cy + 40} /></g>}
    <Burst t={t} at={b[0]} x={cx} y={cy} r0={R} r1={R + 330} c={NEG} d={0.8} />
    <g transform={`translate(960,160) scale(${lerp(1.4, 1, rp(t, b[0] - 0.1, 0.3))})`} opacity={rp(t, b[0] - 0.1, 0.25)}><Big x={0} y={30} s="Nov 2022" size={84} c={NEG} /></g>
  </Svg><LogoAt slug="ftx" t={t} at={b[0] - 0.05} x={cx} y={cy} h={84} /></>;
};

// ───────── 3 · "a very organized way to lose everything": hedged pairs in perfect rows, rulers and guides; then they vanish in perfect order.  b = [not, organized, everything]
export const Organized: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const cols = 8, rows = 3, x0 = 420, y0 = 330, dx = 154, dy = 170; const guide = rp(t, b[1], 0.5);
  const wipe = (i: number) => rp(t, b[2] - 0.5 + i * 0.045, 0.25);
  return <Svg>
    {Array.from({ length: rows * cols }, (_, i) => { const c = i % cols, r = Math.floor(i / cols); const x = x0 + c * dx, y = y0 + r * dy; const e = rp(t, 0.05 + i * 0.02, 0.3); const g = wipe(c * rows + r);
      return <g key={i} opacity={e}>
        <rect x={x - 44} y={y - 60} width={88} height={120} rx={10} fill="none" stroke={W(0.25)} strokeDasharray="4 6" />
        <g opacity={1 - g} transform={`translate(0,${g * 30})`}>
          <rect x={x - 32} y={y - 52} width={26} height={52} rx={5} fill={POS} fillOpacity={0.8} />
          <rect x={x + 6} y={y} width={26} height={52} rx={5} fill={NEG} fillOpacity={0.8} />
          <line x1={x - 40} x2={x + 40} y1={y} y2={y} stroke="#fff" strokeWidth={2.5} />
        </g>
      </g>; })}
    <g opacity={guide}>
      {Array.from({ length: cols }, (_, c) => <line key={c} x1={x0 + c * dx} x2={x0 + c * dx} y1={230} y2={y0 + (rows - 1) * dy + 90} stroke={GOLD} strokeOpacity={0.35} strokeDasharray="2 6" />)}
      <line x1={x0 - 80} x2={x0 + (cols - 1) * dx + 80} y1={230} y2={230} stroke={GOLD} strokeWidth={2} />
      {Array.from({ length: 4 * (cols - 1) + 1 }, (_, k) => <line key={k} x1={x0 + k * dx / 4} x2={x0 + k * dx / 4} y1={230} y2={k % 4 === 0 ? 210 : 220} stroke={GOLD} strokeWidth={2} />)}
      <Lb x={x0 - 110} y={y0 + 10} s="Δ = 0" size={30} c="#fff" a="end" />
      <Lb x={x0 - 110} y={y0 + dy + 10} s="Δ = 0" size={30} c="#fff" a="end" />
      <Lb x={x0 - 110} y={y0 + 2 * dy + 10} s="Δ = 0" size={30} c="#fff" a="end" />
    </g>
    {(() => { const u = rp(t, b[2] - 0.5, 24 * 0.045 + 0.2, (x) => x); const sx = lerp(x0 - 80, x0 + (cols - 1) * dx + 80, u); return u > 0 && u < 1 ? <line x1={sx} x2={sx} y1={240} y2={y0 + (rows - 1) * dy + 100} stroke={NEG} strokeWidth={5} strokeLinecap="round" /> : null; })()}
    <Pill x={960} y={860} s="everything" bg={NEG} o={rp(t, b[2] + 0.6)} size={32} />
  </Svg>;
};

// ───────── 4 · "credentials are not collateral": diplomas and a Nobel medal drop onto the left pan; the beam does not move. ≠.  b = [not]
export const NotCollateral: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const cx = 960, py = 330, arm = 450; const th = 0; const L = [cx - arm, py] as const, Rr = [cx + arm, py] as const; const neq = rp(t, b[0], 0.4);
  const drop = (k: number) => { const t0 = 0.15 + k * 0.28; const u = c01((t - t0) / 0.35); return u; };
  return <><Svg>
    <path d={`M${cx},${py} L${cx - 70},860 L${cx + 70},860 Z`} fill="none" stroke={W(0.5)} strokeWidth={2.5} />
    <line x1={L[0]} y1={L[1]} x2={Rr[0]} y2={Rr[1]} stroke="#fff" strokeWidth={6} strokeLinecap="round" transform={`rotate(${th} ${cx} ${py})`} />
    <circle cx={cx} cy={py} r={12} fill="#fff" />
    {/* the level: the bubble never moves */}
    <g transform={`translate(${cx},${py - 60})`} opacity={rp(t, 0.6)}><rect x={-70} y={-16} width={140} height={32} rx={16} fill="none" stroke={W(0.6)} strokeWidth={2} /><circle r={11} fill={POS} /><line x1={-18} x2={-18} y1={-16} y2={16} stroke={W(0.5)} /><line x1={18} x2={18} y1={-16} y2={16} stroke={W(0.5)} /></g>
    {[L, Rr].map(([x, y], k) => <g key={k}><line x1={x} y1={y} x2={x - 130} y2={y + 260} stroke={W(0.45)} /><line x1={x} y1={y} x2={x + 130} y2={y + 260} stroke={W(0.45)} /><path d={`M${x - 160},${y + 260} Q${x},${y + 330} ${x + 160},${y + 260} Z`} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={2.5} /></g>)}
    {/* diplomas: rolled scrolls with a ribbon, stacked */}
    {[0, 1, 2, 3].map((k) => { const u = drop(k); if (u <= 0) return null; const x = L[0] + (k % 2 ? 40 : -40), yT = L[1] + 248 - Math.floor(k / 2) * 34 - (k % 2) * 8; const y = lerp(yT - 380, yT, u * u);
      return <g key={k} transform={`translate(${x},${y}) rotate(${k % 2 ? -6 : 5})`}><rect x={-90} y={-14} width={180} height={28} rx={14} fill="#F4EBDD" fillOpacity={0.9} /><circle cx={-90} cy={0} r={14} fill="none" stroke="#C8B9A0" strokeWidth={3} /><rect x={-10} y={-15} width={20} height={30} fill={NEG} /></g>; })}
    {(() => { const u = drop(4); return u > 0 ? <g transform={`translate(${L[0]},${lerp(L[1] - 200, L[1] + 150, u * u)})`}><circle r={40} fill={GOLD} fillOpacity={0.85} stroke="#fff" strokeWidth={2} /><path d="M-18,-40 L-30,-90 M18,-40 L30,-90" stroke={NEG} strokeWidth={8} /></g> : null; })()}
    <Pill x={L[0]} y={L[1] + 400} s="credentials" bg={GOLD} o={rp(t, 0.3)} size={30} />
    <Pill x={Rr[0]} y={Rr[1] + 400} s="collateral" o={rp(t, 0.5)} size={30} />
    <g opacity={neq} transform={`translate(${cx},${py + 260}) scale(${lerp(1.5, 1, neq)})`}><Big x={0} y={50} s="≠" size={170} c={NEG} /></g>
  </Svg><LogoAt slug="nobel-prize" t={t} at={1.4} x={L[0] - 230} y={L[1] + 120} h={90} /></>;
};

// ───────── 5 · a backtest can't price that risk: the backtest window sees a bell of returns; the tail outside it is dark; the price tag clamps onto it.  b = [can't, you]
const bell = (x: number) => Math.exp(-x * x / 2);
export const PriceTag: React.FC<{ x: number; y: number; s?: number; o?: number; rot?: number }> = ({ x, y, s = 1, o = 1, rot = -12 }) => <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
  <path d="M-70,-44 L60,-44 L100,0 L60,44 L-70,44 Z" fill="rgba(255,155,143,0.18)" stroke={NEG} strokeWidth={4} strokeLinejoin="round" />
  <circle cx={62} cy={0} r={9} fill="none" stroke={NEG} strokeWidth={3} />
  <text x={-8} y={20} textAnchor="middle" fill={NEG} fontSize={56} fontWeight={500}>%</text>
</g>;
export const TailPrice: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const X = (s: number) => 1060 + s * 110, y0 = 760; const nb = 25; const e = rp(t, 0, 0.8, EIO); const dark = rp(t, b[0], 0.5); const tag = rp(t, b[1], 0.6, EIO);
  const tx = X(-7.2);
  return <Svg>
    <line x1={X(-8.6)} x2={X(5)} y1={y0} y2={y0} stroke={W(0.45)} strokeWidth={2} />
    {Array.from({ length: nb }, (_, k) => { const s = -3 + (k + 0.5) * (6 / nb); const h = 430 * bell(s) * e; return <rect key={k} x={X(s) - 18} y={y0 - h} width={36} height={h} rx={3} fill="#fff" fillOpacity={0.55} />; })}
    <path d={`M${X(-3.1)},${y0 + 30} L${X(-3.1)},${y0 - 480} L${X(3.1)},${y0 - 480} L${X(3.1)},${y0 + 30}`} fill="none" stroke={C.peach} strokeWidth={3} strokeDasharray="8 8" opacity={rp(t, 0.2)} />
    <Pill x={X(0)} y={y0 - 520} s="backtest" bg={C.peach} o={rp(t, 0.3)} size={32} />
    {/* the tail it never saw */}
    <g opacity={0.35 + 0.65 * dark}>
      <rect x={tx - 26} y={y0 - 150} width={52} height={150} rx={4} fill={NEG} fillOpacity={0.15 + 0.5 * dark} stroke={NEG} strokeWidth={3} strokeDasharray={dark > 0.5 ? undefined : "6 6"} />
      <path d={`M${X(-8.4)},${y0 - 4} Q${X(-6)},${y0 - 18} ${X(-3.1)},${y0 - 6}`} fill="none" stroke={NEG} strokeWidth={2} strokeDasharray="4 6" />
    </g>
    <Big x={tx} y={y0 - 190} s="?" size={110} c={NEG} o={dark * (1 - tag)} />
    <Burst t={t} at={b[0]} x={tx} y={y0 - 75} r0={60} r1={200} c={NEG} />
    {/* the price tag clamps on */}
    {tag > 0 && <path d={`M${tx},${y0 - 150} C${tx},${y0 - 260} ${tx + 40},${y0 - 300} ${tx + 60},${lerp(y0 - 520, y0 - 330, tag)}`} fill="none" stroke={NEG} strokeWidth={2.5} opacity={tag} />}
    <PriceTag x={tx + 60} y={lerp(y0 - 620, y0 - 380, tag)} s={1.2} o={tag} />
    <Burst t={t} at={b[1] + 0.6} x={tx + 60} y={y0 - 380} r0={80} r1={220} c={NEG} />
  </Svg>;
};

// ───────── 6 · back to the start: the six questions rewind along the arc to the cold open.  b = [start]
export const BackToStart: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const N = 6, x0 = 330, x1 = 1590; const yy = (u: number) => 620 - Math.sin(u * Math.PI) * 220; const P = (u: number) => [lerp(x0, x1, u), yy(u)] as const;
  const rw = rp(t, 0.1, Math.max(0.6, b[0]), EIO); const u = 1 - rw; const [hx, hy] = P(u);
  const arc = Array.from({ length: 61 }, (_, k) => P(k / 60));
  return <Svg>
    <path d={poly(arc)} fill="none" stroke={W(0.2)} strokeWidth={2} strokeDasharray="4 10" />
    {dr(poly(arc.filter((_, k) => k / 60 <= u + 1e-6)), 1, C.peach, 4)}
    {Array.from({ length: N }, (_, i) => { const [x, y] = P(i / (N - 1)); const passed = i / (N - 1) > u + 0.01; return <g key={i}>
      <circle cx={x} cy={y} r={40} fill="rgba(4,9,13,0.55)" stroke={passed ? W(0.3) : C.peach} strokeWidth={2.5} />
      <Lb x={x} y={y + 11} s={`Q${i + 1}`} size={30} c={passed ? W(0.4) : "#fff"} /></g>; })}
    <circle cx={hx} cy={hy} r={16} fill="#fff" />
    <g transform={`translate(960,820) rotate(${-rw * 540})`} opacity={rp(t, 0)}><path d="M-46,0 A46 46 0 1 1 0,46" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" /><path d="M-62,-14 L-46,6 L-28,-12" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>
    <g opacity={rp(t, b[0] + 0.1, 0.4)}><circle cx={x0} cy={yy(0)} r={70} fill="none" stroke={C.peach} strokeWidth={3} /><Big x={x0} y={yy(0) - 100} s="?" size={110} c={C.peach} /></g>
    <Burst t={t} at={b[0] + 0.1} x={x0} y={yy(0)} r0={40} r1={160} c={C.peach} />
  </Svg>;
};

// ───────── 7 · overlay for the riddle (no new numbers): frames on the greedy side (q), the boring side (q2), and the "?" burst (whyq).  b = [collected, lost, q2, never, whyq]
export const RiddleMarks: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const box = (x: number, y: number, w: number, h: number) => `M${x + 16},${y} L${x + w - 16},${y} Q${x + w},${y} ${x + w},${y + 16} L${x + w},${y + h - 16} Q${x + w},${y + h} ${x + w - 16},${y + h} L${x + 16},${y + h} Q${x},${y + h} ${x},${y + h - 16} L${x},${y + 16} Q${x},${y} ${x + 16},${y} Z`;
  const fade = 1 - rp(t, b[4] - 0.3, 0.5);
  return <Svg>
    <g opacity={fade}>
      {dr(box(205, 405, 450, 185), rp(t, b[0], 0.6, EIO), NEG, 3)}
      {dr(box(245, 600, 370, 80), rp(t, b[1], 0.5, EIO), NEG, 3)}
      {dr(box(1265, 405, 450, 185), rp(t, b[2], 0.6, EIO), POS, 3)}
      {dr(box(1315, 595, 350, 115), rp(t, b[3], 0.5, EIO), POS, 3)}
    </g>
    <Burst t={t} at={b[4]} x={960} y={470} r0={150} r1={520} c={C.peach} d={1.0} />
    <Burst t={t} at={b[4] + 0.18} x={960} y={470} r0={150} r1={420} c={GOLD} d={0.9} />
    {(() => { const f = c01(1 - (t - b[4]) / 0.7) * (t >= b[4] ? 1 : 0); return f > 0 ? <circle cx={960} cy={470} r={240} fill={C.peach} opacity={0.18 * f} /> : null; })()}
  </Svg>;
};
