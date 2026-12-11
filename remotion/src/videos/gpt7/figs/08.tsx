// gpt7 · 08_vol — new native figures: BSFan with word-timed firm logos, central-bank gold (no invented tonnage),
// the mid-CTA plug (nothing to code), the ten-market direction row (shared with 09) and the `twist` (ZN, ZB shoot up).
import React from "react";
import { Easing } from "remotion";
import { C, POS, NEG } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, Tag, EIO, GOLD, TEAL, LILAC } from "../../gpt2/hooks";
import { Svg, L, Hero, Arrow } from "../../gpt2/figs/A08";
import { LogoAt, hasLogo } from "../../gpt2/media";
import { PlugSocket, Strike } from "../../carry2/figs/05";
import { SRC, MKTS10 } from "../data";
import { QMark } from "../story";
import { Shock } from "./07";

const W = (a: number) => `rgba(255,255,255,${a})`;

// ───────── BSFan (copy of gpt2 V6 BSFanV6; firm logos land on their spoken words). b = [jane, optiver, price]
const ncdf = (x: number) => { const k = 1 / (1 + 0.2316419 * Math.abs(x)); const p = 1 - (Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI)) * k * (0.31938153 + k * (-0.356563782 + k * (1.781477937 + k * (-1.821255978 + k * 1.330274429)))); return x >= 0 ? p : 1 - p; };
const bs = (S: number, K: number, s: number, T: number) => { const d1 = (Math.log(S / K) + 0.5 * s * s * T) / (s * Math.sqrt(T)); return S * ncdf(d1) - K * ncdf(d1 - s * Math.sqrt(T)); };
export const BSFan7: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const X0 = 300, XW = 1120, Y0 = 790, S0 = 60, S1 = 140, py = 13; const X = (S: number) => X0 + ((S - S0) / (S1 - S0)) * XW, Y = (c: number) => Y0 - c * py;
  const curve = (s: number) => Array.from({ length: 81 }, (_, i) => { const S = S0 + i; return [X(S), Y(bs(S, 100, s, 0.5))] as [number, number]; });
  const sg = [0.1, 0.2, 0.3, 0.4, 0.5]; const live = 0.1 + 0.4 * (0.5 - 0.5 * Math.cos(Math.max(0, t - b[2]) * 2.2)); const lv = rp(t, b[2], 0.5);
  return <><Svg>
    <line x1={X0} x2={X0 + XW} y1={Y0} y2={Y0} stroke="#fff" strokeOpacity={0.5} /><line x1={X0} x2={X0} y1={Y0} y2={Y(44)} stroke="#fff" strokeOpacity={0.5} />
    <path d={`M${X(S0)},${Y0} L${X(100)},${Y0} L${X(S1)},${Y(40)}`} fill="none" stroke="#fff" strokeWidth={2.5} strokeDasharray="7 7" opacity={0.7} />
    {sg.map((s, i) => { const e = rp(t, 0.1 + i * 0.25, 0.6, EIO); const p = curve(s); return <path key={s} d={smoothPath(p.slice(0, Math.max(2, Math.floor(81 * e))))} fill="none" stroke={[TEAL, POS, C.peach, GOLD, LILAC][i]} strokeWidth={3} opacity={1 - lv * 0.6} />; })}
    <path d={smoothPath(curve(live))} fill="none" stroke="#fff" strokeWidth={6} opacity={lv} />
    <g opacity={lv}><line x1={X(100)} x2={X(100)} y1={Y0} y2={Y(bs(100, 100, live, 0.5))} stroke="#fff" strokeWidth={3} /><circle cx={X(100)} cy={Y(bs(100, 100, live, 0.5))} r={11} fill="#fff" />
      <Hero x={X(100) - 30} y={Y(bs(100, 100, live, 0.5)) - 30} s={`σ = ${Math.round(live * 100)}%`} size={60} a="end" /></g>
    <L x={X(100)} y={Y0 + 46} s="K" c="#fff" size={34} /><L x={X0 + XW} y={Y0 + 46} s="S" a="end" size={34} /><L x={X0 - 20} y={Y(44) - 18} s="C(S, σ)" a="start" size={32} c="#fff" />
    <L x={X(S1) + 20} y={Y(bs(S1, 100, 0.5, 0.5)) + 8} s="σ ↑" a="start" c={LILAC} size={34} o={rp(t, 1.3)} />
    {!hasLogo("jane-street") && <Tag x={1660} y={420} s="Jane Street" size={30} o={rp(t, b[0])} />}
    {!hasLogo("optiver") && <Tag x={1660} y={670} s="Optiver" size={30} o={rp(t, b[1])} />}
    <Hero x={X0 + 40} y={340} s="∂C/∂σ > 0" size={64} a="start" o={rp(t, b[2] + 0.4)} />
  </Svg>
    <LogoAt slug="jane-street" t={t} at={b[0] - 0.1} x={1660} y={395} h={70} />
    <LogoAt slug="optiver" t={t} at={b[1] - 0.1} x={1660} y={645} h={70} />
  </>;
};

// ───────── Central banks buy gold by the ton (copy of gpt2 GoldStacks: towers fill faster; no tonnage or year labels — v7 says only "by the ton")
type Cube = { x: number; y: number; z: number; tw: number };
export const GoldStacks7: React.FC<{ t: number }> = ({ t }) => {
  const a = 24, cx = 700, cy = 640; const P = (x: number, y: number, z: number) => [cx + (x - y) * a * 0.866, cy + (x + y) * a * 0.5 - z * a] as [number, number];
  const towers = [0, 6, 12]; const tops = [16, 6, 9]; const plane = 10; const cubes: Cube[] = [];
  towers.forEach((ox, ti) => { for (let z = 0; z <= plane; z++) for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { if (z === plane && i * 4 + j >= tops[ti]) continue; cubes.push({ x: ox + i, y: j - 6, z, tw: ti }); } });
  cubes.sort((p, q) => p.x + p.y - (q.x + q.y) || p.z - q.z);
  const lay = (ti: number) => rp(t, 0.05 + ti * 0.45, 0.9, Easing.linear) * (plane + 1);
  const poly = (pts: [number, number][]) => pts.map((p) => p.join(",")).join(" ");
  const face = (c: Cube, dz: number) => { const z = c.z + dz; const p = (x: number, y: number, zz: number) => P(x, y, zz);
    return <g key={`${c.x}_${c.y}_${c.z}`}>
      <polygon points={poly([p(c.x, c.y, z + 1), p(c.x + 1, c.y, z + 1), p(c.x + 1, c.y + 1, z + 1), p(c.x, c.y + 1, z + 1)])} fill="#F6E2A8" stroke="#8A6A2A" strokeWidth={0.6} />
      <polygon points={poly([p(c.x, c.y + 1, z), p(c.x + 1, c.y + 1, z), p(c.x + 1, c.y + 1, z + 1), p(c.x, c.y + 1, z + 1)])} fill={GOLD} stroke="#8A6A2A" strokeWidth={0.6} />
      <polygon points={poly([p(c.x + 1, c.y, z), p(c.x + 1, c.y + 1, z), p(c.x + 1, c.y + 1, z + 1), p(c.x + 1, c.y, z + 1)])} fill="#B8924A" stroke="#8A6A2A" strokeWidth={0.6} /></g>; };
  const vis = (c: Cube) => c.z < lay(c.tw); const drop = (c: Cube) => (1 - c01(lay(c.tw) - c.z)) * 2.5;
  // a central-bank glyph (columns + pediment) on the right
  const bx = 1500, by = 470; const g = rp(t, 0.1, 0.6, EIO);
  return <Svg>
    {cubes.filter(vis).map((c) => face(c, drop(c)))}
    <g opacity={g} transform={`translate(0,${(1 - g) * 30})`}>
      <path d={`M${bx - 190},${by - 120} L${bx},${by - 230} L${bx + 190},${by - 120} Z`} fill="rgba(4,9,13,0.6)" stroke={GOLD} strokeWidth={4} />
      {[-150, -75, 0, 75, 150].map((dx) => <rect key={dx} x={bx + dx - 16} y={by - 100} width={32} height={200} rx={5} fill="none" stroke={GOLD} strokeWidth={3.5} />)}
      <rect x={bx - 200} y={by + 108} width={400} height={26} rx={6} fill="none" stroke={GOLD} strokeWidth={4} />
      <circle cx={bx} cy={by - 160} r={18} fill={GOLD} />
    </g>
    <Tag x={bx} y={by + 200} s="central banks" bg={GOLD} size={32} o={rp(t, 0.3)} />
    {[0, 1, 2].map((k) => { const p = rp(t, 0.5 + k * 0.45, 0.6, EIO); const s = P(towers[k] + 2, -4, plane + 2.4); return p > 0 && p < 1 && <path key={k} d={`M${bx - 160},${by - 40} Q${(bx + s[0]) / 2},${s[1] - 200} ${s[0]},${s[1]}`} fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="6 8" opacity={1 - p} />; })}
  </Svg>;
};

// ───────── mid CTA · plug: the plug clicks in on the cue; "</>" and the keyboard are struck on "code"; a second pulse on "plug".  b = [code, plug]
export const PlugNoCode: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const s = rp(t, 0, 0.18, EIO); const click = c01((t - 0.12) / 0.8); const kb = rp(t, 0, 0.35);
  const p2 = c01((t - b[1]) / 0.8); const run = rp(t, 0.5, 1.6, Easing.linear);
  const band = [1, 1, 0, 1, 1, 1, 0, 0, 1, 1, 1, 1]; const bx0 = 980, bw = 52;
  return <><Svg>
    <g opacity={kb * (1 - 0.5 * rp(t, b[0] + 0.3, 0.4))}>
      <text x={520} y={420} textAnchor="middle" fill="#fff" fontFamily="JetBrains Mono" fontSize={170}>{"</>"}</text>
      {Array.from({ length: 3 }, (_, r) => Array.from({ length: 11 - r }, (_, k) => <rect key={`${r}-${k}`} x={290 + r * 22 + k * 44} y={500 + r * 46} width={36} height={36} rx={7} fill="none" stroke={W(0.6)} strokeWidth={2} />))}
      <rect x={380} y={640} width={290} height={36} rx={7} fill="none" stroke={W(0.6)} strokeWidth={2} />
    </g>
    <Strike t={t} at={b[0]} x={520} y={500} s={210} />
    <PlugSocket x={1180} y={420} s={s} click={click} k={1.5} />
    {p2 > 0 && p2 < 1 && <circle cx={1180 + 120} cy={420} r={140 + 220 * p2} fill="none" stroke={POS} strokeWidth={4} opacity={1 - p2} />}
    {/* once plugged in: the in/out regime band of the 90-day-average rule runs by itself */}
    <g opacity={rp(t, 0.4, 0.4)}>
      <line x1={bx0} x2={bx0 + band.length * bw} y1={760} y2={760} stroke={W(0.3)} />
      {band.map((on, k) => { const e = c01(run * band.length - k); return <rect key={k} x={bx0 + k * bw + 3} y={on ? 700 : 740} width={bw - 6} height={on ? 56 : 16} rx={6} fill={on ? POS : W(0.25)} opacity={e} />; })}
      <circle cx={bx0 + run * band.length * bw} cy={760} r={8} fill="#fff" opacity={run < 1 ? 1 : 0} />
    </g>
  </Svg>
    <OHLogo7 t={t} at={-1} />
  </>;
};

// ───────── ten markets on a direction axis (r). Shared with 09 (BondsOut).
export const RX10 = (i: number) => 250 + i * 118; export const RY0 = 680; export const RYr = (r: number) => RY0 - r * 1600;
export const DotRow: React.FC<{ t: number; e: number; bond: number; bondO?: number; hl?: number; dim8?: number; pulse8?: number }> = ({ t, e, bond, bondO = 1, hl = 0, dim8 = 0, pulse8 = 0 }) => <g>
  <line x1={190} x2={RX10(9) + 70} y1={RY0} y2={RY0} stroke={W(0.6)} strokeWidth={2} opacity={e} />
  <line x1={190} x2={190} y1={RY0 + 20} y2={RYr(0.3)} stroke={W(0.35)} strokeWidth={2} opacity={e} />
  <L x={172} y={RY0 + 10} s="0" a="end" size={30} o={e} /><L x={172} y={RYr(0.3) + 10} s="r" a="end" size={34} c="#fff" o={e} />
  {MKTS10.map((m, i) => { const isB = i >= 8; const r = SRC.corr[m] * (isB ? bond : 1); const x = RX10(i), y = RYr(r); const ee = c01(e * 1.6 - i * 0.06); const o = isB ? bondO : 1 - dim8 * 0.5;
    const pp = pulse8 > 0 && !isB ? c01((pulse8 - i * 0.04) % 1) : 0;
    return <g key={m} opacity={ee * o}>
      {isB && bond > 0.02 && <line x1={x} x2={x} y1={RY0} y2={y} stroke={POS} strokeWidth={5} strokeLinecap="round" opacity={0.75} />}
      <circle cx={x} cy={y} r={isB ? 18 : 13} fill={isB && bond > 0.5 ? POS : "#fff"} />
      {isB && hl > 0 && <circle cx={x} cy={y} r={36 + 8 * Math.sin(t * 5)} fill="none" stroke={POS} strokeWidth={3} strokeDasharray="5 6" opacity={hl} />}
      {pp > 0 && pp < 1 && <circle cx={x} cy={y} r={14 + 30 * pp} fill="none" stroke="#fff" strokeWidth={2.5} opacity={1 - pp} />}
      <Tag x={x} y={RY0 + 84} s={m} size={24} bg={isB ? TEAL : "#fff"} />
    </g>; })}
</g>;

/** twist · on the cue the ten dots slam in and ZN, ZB shoot up the direction axis; on "two" they are ringed; on "exploded" they burst; then the "?". b = [two, exploded] */
export const TwistDots: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const e = rp(t, 0, 0.3, EIO); const up = rp(t, 0.05, 0.6, EIO); const hl = rp(t, b[0], 0.4); const bx = c01((t - b[1]) / 0.7);
  return <Svg>
    <DotRow t={t} e={e} bond={up + 0.12 * rp(t, b[1], 0.25) * (1 - rp(t, b[1] + 0.25, 0.4))} hl={hl} dim8={hl} />
    {[8, 9].map((i) => { const x = RX10(i), y = RYr(SRC.corr[MKTS10[i]] * up); return <g key={i}>
      <Shock t={t} at={0.05} x={x} y={y} c={POS} R={260} />
      {bx > 0 && bx < 1 && Array.from({ length: 12 }, (_, k) => { const a = (k / 12) * Math.PI * 2; const r0 = 30 + 140 * bx, r1 = r0 + 60; return <line key={k} x1={x + Math.cos(a) * r0} y1={y + Math.sin(a) * r0} x2={x + Math.cos(a) * r1} y2={y + Math.sin(a) * r1} stroke={POS} strokeWidth={4} strokeLinecap="round" opacity={1 - bx} />; })}
    </g>; })}
    <QMark t={t} at={b[1] + 0.35} x={1640} y={330} size={240} fs={false} />
  </Svg>;
};

/** small OpenHedge mark for the mid CTA (kept inside x ≤ 1840). */
export const OHLogo7: React.FC<{ t: number; at: number }> = ({ t, at }) => <LogoAt slug="openhedge" t={t} at={at} x={1610} y={110} h={52} />;
