// v6 · 13_close — new native figures: the fee spiral reflected (backtest vs real money), Beer–Lambert cost gate, CTA with beats.
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, rng, fmt, EIO, TEAL } from "../hooks";
import { SRC } from "../data";
import { Svg, Big, Lb, Pill, pol } from "./A12";
import { Sphere } from "./A13";

const W2 = "rgba(255,255,255,";

// ── d4b · paid in a backtest so you don't pay it with real money: the spiral of fees, and its mirror image across the
//         backtest | real boundary stays empty — only the dashed outline crosses.
const NSP = Math.round(SRC.trades / 40);
const SPD = Array.from({ length: NSP }, (_, k) => { const th = Math.sqrt((k + 200) * 12.57); return [th, 3.2 * th] as const; });
export const MirrorFee: React.FC<{ t: number; bR: number }> = ({ t, bR }) => {
  const mx = 960, cy = 470, cxL = 560, cxR = 2 * mx - cxL; const rot = t * 0.2; const rr = rp(t, bR, 0.9, EIO); const ln = rp(t, 0.1, 0.6, EIO);
  return <Svg>
    <line x1={mx} x2={mx} y1={lerp(cy, 140, ln)} y2={lerp(cy, 820, ln)} stroke="#fff" strokeWidth={3} strokeDasharray="10 10" />
    {SPD.map(([th, r], k) => { const [x, y] = pol(cxL, cy, r, th + rot); return <circle key={k} cx={x} cy={y} r={3.6} fill={NEG} opacity={0.55 + 0.45 * (k / NSP)} />; })}
    {SPD.map(([th, r], k) => { if (k % 3) return null; const e = c01(rr * 1.4 - (k / NSP) * 0.4); if (e <= 0) return null; const [x, y] = pol(cxL, cy, r, th + rot); return <circle key={k} cx={2 * mx - x} cy={y} r={3} fill="none" stroke={W2 + "0.45)"} strokeWidth={1.2} opacity={e} />; })}
    <Big x={cxL} y={cy + 30} s={`−$${fmt(SRC.costs)}`} size={64} c={NEG} />
    <Pill x={cxL} y={120} s="backtest" bg={NEG} />
    <g opacity={rr}><Big x={cxR} y={cy + 40} s="$0" size={150} c={POS} /><Pill x={cxR} y={120} s="real money" bg={POS} /></g>
    <Lb x={mx} y={870} s="x ↦ −x" c={C.peach} size={34} o={rp(t, 0.6)} />
  </Svg>;
};

// ── see · "to see if any of it survives costs": ×10 model emits signal rays; a cost slab attenuates them, I = I₀·e^(−μx)
const RAYS = (() => { const q = rng(515); return Array.from({ length: 28 }, (_, i) => ({ y: 250 + i * 19, d: 0.15 + q() * 1.0, s: q() })); })();
export const CostGate: React.FC<{ t: number }> = ({ t }) => {
  const cx = 420, cy = 520, gx0 = 1040, gx1 = 1240, xe = 1720; const ray = rp(t, 0.15, 0.9, EIO); const pen = rp(t, 0.7, 1.2, EIO);
  return <Svg>
    <Sphere cx={cx} cy={cy} r={150} g={3} yaw={t * 0.5} pit={0.3} col={C.peach} w={1.2} />
    <rect x={gx0} y={220} width={gx1 - gx0} height={600} fill={NEG} opacity={0.16} /><rect x={gx0} y={220} width={gx1 - gx0} height={600} fill="none" stroke={NEG} strokeWidth={2} />
    {Array.from({ length: 12 }, (_, k) => <line key={k} x1={gx0} x2={gx1} y1={240 + k * 50} y2={240 + k * 50 + 40} stroke={NEG} strokeOpacity={0.35} />)}
    {RAYS.map((r, i) => { const y0 = cy + (r.y - 520) * 0.25; const xA = lerp(cx + 150, gx0, ray); const I = Math.exp(-r.d * 3.4); const xin = gx0 + (gx1 - gx0) * c01(pen * 1.2) * Math.min(1, 1 / (r.d * 3.4)); const out = pen > 0.8 && I > 0.06;
      return <g key={i}>
        <line x1={cx + 150} y1={y0} x2={xA} y2={r.y} stroke={C.peach} strokeWidth={2} opacity={0.75} />
        {ray > 0.99 && <line x1={gx0} y1={r.y} x2={xin} y2={r.y} stroke={C.peach} strokeWidth={2} opacity={0.75 * Math.exp(-r.d * 3.4 * c01((xin - gx0) / (gx1 - gx0)))} />}
        {out && <line x1={gx1} y1={r.y} x2={lerp(gx1, xe, rp(t, 1.5 + r.s * 0.3, 0.6))} y2={r.y} stroke="#fff" strokeWidth={2 + 3 * I} opacity={I * 1.5} />}
      </g>; })}
    <Lb x={(gx0 + gx1) / 2} y={190} s="costs" c={NEG} size={32} />
    <Lb x={(gx0 + gx1) / 2} y={880} s="I = I₀ · e^(−μx)" c="#fff" size={36} o={rp(t, 0.6)} />
    <Big x={xe + 90} y={cy + 40} s="?" size={160} c="#fff" o={rp(t, 1.7)} />
    <Pill x={cx} y={cy + 230} s="×10 · Part 2" bg={C.peach} o={rp(t, 0.2)} />
  </Svg>;
};

// ── plug → nfa · two circles (build / done for you); the right one lights on "OpenHedge dot xyz", then the link cue
export const FinalCTA6: React.FC<{ t: number; bX: number; bC: number}> = ({ t, bX, bC }) => {
  const cy = 450, r = 270, a = 760, b = 1160; const d1 = rp(t, 0.05, 0.7, EIO), d2 = rp(t, Math.max(0.3, bX - 0.6), 0.9, EIO); const h = Math.sqrt(r * r - ((b - a) / 2) ** 2); const lit = rp(t, bX, 0.6, EIO);
  const hex: React.ReactNode[] = []; for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) { const x = a + (i + (j % 2 ? 0.5 : 0)) * 46, y = cy + j * 40; if (Math.hypot(x - a, y - cy) < r - 24) hex.push(<circle key={`${i}${j}`} cx={x} cy={y} r={3} fill={TEAL} opacity={0.35 * rp(t, 0.1 + Math.hypot(i, j) * 0.04) * (1 - 0.5 * lit)} />); }
  const ch = rp(t, bC, 0.5);
  return <Svg>
    {hex}
    {[1, 2, 3, 4].map((k) => <circle key={k} cx={b} cy={cy} r={r * (0.22 * k)} fill="none" stroke={C.peach} strokeOpacity={0.25 + 0.3 * lit} strokeDasharray="3 7" transform={`rotate(${t * 12 * (k % 2 ? 1 : -1)} ${b} ${cy})`} opacity={rp(t, 0.6 + k * 0.15)} />)}
    <path d={`M${(a + b) / 2},${cy - h} A${r},${r} 0 0 1 ${(a + b) / 2},${cy + h} A${r},${r} 0 0 1 ${(a + b) / 2},${cy - h} Z`} fill="#fff" opacity={0.1 * rp(t, 1.0)} />
    <circle cx={a} cy={cy} r={r} fill="none" stroke={TEAL} strokeWidth={4} opacity={1 - 0.5 * lit} pathLength={1} strokeDasharray={`${d1} 1`} transform={`rotate(-90 ${a} ${cy})`} />
    <circle cx={b} cy={cy} r={r} fill={C.peach} fillOpacity={0.08 * lit} stroke={C.peach} strokeWidth={4 + 3 * lit} pathLength={1} strokeDasharray={`${d2} 1`} transform={`rotate(-90 ${b} ${cy})`} />
    <Pill x={a - 90} y={cy} s="OpenHedge Lab" size={34} o={rp(t, 0.2) * (1 - 0.4 * lit)} /><Pill x={b + 90} y={cy} s="OpenHedge.xyz" size={lerp(34, 40, lit)} bg={C.peach} o={rp(t, Math.max(0.3, bX - 0.4))} />
    <Lb x={a - 90} y={cy + 70} s="build · code" o={rp(t, 0.4) * (1 - 0.4 * lit)} /><Lb x={b + 90} y={cy + 76} s="done for you" o={d2} />
    <g opacity={ch}>{[0, 1, 2].map((k) => { const y = cy + r + 30 + k * 26 + ((t - bC) * 40) % 26; return <path key={k} d={`M${960 - 26},${y} L960,${y + 18} L${960 + 26},${y}`} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.9 - k * 0.25} />; })}
      <Pill x={960} y={cy + r + 150} s="code + link in description" /></g>
  </Svg>;
};
