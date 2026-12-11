// ORB v2 · 03_rules — "Flat, you go back to bed" (the doji branch ends in a moon and a bed), and
// "Rules this simple usually mean one thing. The edge is fake." (a too-perfect curve that turns out to be a cardboard prop).
import React from "react";
import { Svg, L, Hero, poly, rp, lerp, c01, Tag, EIO, POS, NEG, C, display } from "../../gpt2/figs/A01";
import { TEAL } from "../../gpt2/hooks";
import { Glow, BACK, noise } from "../../orb/figs/01";
import { Rings } from "./01";

const W = (a: number) => `rgba(255,255,255,${a})`;
const dash = (e: number) => ({ pathLength: 1, strokeDasharray: `${c01(e)} 2` });

// ── doji: the candle collapses to a cross; the 3-branch rule lights its middle branch, which ends in a moon over a bed (z z z drift up).
export const BackToBed: React.FC<{ t: number; bBed: number }> = ({ t, bBed }) => {
  const rx = 440, ry = 500; const col = rp(t, 0.25, 0.5, EIO); const lit = rp(t, 0.5, 0.5); const bed = rp(t, bBed - 0.3, 0.5, BACK);
  const leaves: [number, string, string][] = [[160, POS, "▲"], [500, "#fff", ""], [840, NEG, "▼"]];
  const half = lerp(120, 0, col); const bx = 1330, by = 500;
  return <Svg>
    <defs><Glow id="bb-g" s={9} /></defs>
    <g transform={`translate(${rx},${ry})`}>
      <line x1={0} x2={0} y1={-200} y2={200} stroke={W(0.9)} strokeWidth={4} />
      <rect x={-60} y={-half} width={120} height={Math.max(4, half * 2)} rx={8} fill={col < 0.98 ? POS : "#fff"} />
      {col > 0.98 && <line x1={-90} x2={90} y1={0} y2={0} stroke="#fff" strokeWidth={6} />}
      <L x={0} y={270} s="open = close" size={30} o={rp(t, 0.7)} />
    </g>
    {leaves.map(([y, c, g], i) => { const isD = i === 1; const draw = rp(t, 0.05 + i * 0.08, 0.45); const o = isD ? 1 : lerp(1, 0.25, lit);
      const d = `M${rx + 120},${ry} C${rx + 420},${ry} ${980},${y} ${isD ? 1150 : 1240},${y}`;
      return <g key={i} opacity={o}><path d={d} fill="none" stroke={isD ? (lit > 0 ? "#fff" : W(0.6)) : c} strokeWidth={isD ? lerp(3, 7, lit) : 3} {...dash(draw)} />
        {!isD && <><circle cx={1310} cy={y} r={64} fill="rgba(4,9,13,0.5)" stroke={c} strokeWidth={2.5} /><text x={1310} y={y + 24} textAnchor="middle" fill={c} fontFamily={display} fontSize={66}>{g}</text></>}</g>; })}
    {/* the bed + moon on the doji branch */}
    <g transform={`translate(${bx},${by}) scale(${Math.max(0.01, bed)})`} opacity={c01(bed)}>
      <path d="M-170,60 V-60 M-170,-10 H170 V60 M-170,25 H170" fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      <rect x={-150} y={-48} width={80} height={36} rx={16} fill="#fff" fillOpacity={0.85} />
      <path d="M-60,-12 C-30,-52 120,-52 160,-12" fill={TEAL} fillOpacity={0.35} stroke={TEAL} strokeWidth={4} />
      <g transform="translate(110,-210)"><circle r={56} fill="#fff" fillOpacity={0.92} /><circle cx={24} cy={-14} r={50} fill="#04090D" /></g>
    </g>
    {bed > 0.5 && [0, 1, 2].map((k) => { const u = ((t - bBed + k * 0.45) * 0.55) % 1; if (t - bBed + k * 0.45 < 0) return null; return <text key={k} x={bx - 40 + u * 120 + k * 10} y={by - 90 - u * 200} fill={C.peach} fontFamily={display} fontWeight={300} fontSize={40 + k * 14} opacity={(1 - u) * 0.9}>z</text>; })}
    <Rings x={bx} y={by} t={t} at={bBed} c="#fff" R={300} />
    <Tag x={bx} y={by + 150} s="no trade" size={32} o={rp(t, bBed + 0.2)} />
  </Svg>;
};

// ── "Rules this simple … The edge is fake. ": five rule glyphs → one too-perfect curve; on "one thing" a lens hovers it;
// on "fake" the curve is revealed as a thin cardboard prop: it tips over on its strut and glitches.
export const FakeEdge: React.FC<{ t: number; bOne: number; bFake: number }> = ({ t, bOne, bFake }) => {
  const x0 = 560, x1 = 1680, y0 = 760; const dr = rp(t, 0.6, 1.0, EIO); const pts = Array.from({ length: 81 }, (_, i) => { const u = i / 80; return [lerp(x0, x1, u), y0 - 520 * Math.pow(u, 1.5)] as const; });
  const vis = pts.filter((_, i) => i / 80 <= dr); const tip = (vis[vis.length - 1] ?? pts[0]);
  const icons = rp(t, 0, 0.5, BACK); const flow = rp(t, 0.35, 0.5, EIO); const lens = rp(t, bOne, 0.4, BACK) * (1 - rp(t, bFake - 0.1, 0.2));
  const tip3 = rp(t, bFake, 0.7, EIO); const gl = rp(t, bFake, 0.2) * (1 - rp(t, bFake + 0.9, 0.4)); const n1 = noise(t, 2), n2 = noise(t, 3.7);
  const sY = lerp(1, 0.12, tip3); const area = `${poly(vis)} L${tip[0]},${y0} L${x0},${y0} Z`;
  const prop = (dx: number, c: string, o: number, k: string) => <g key={k} opacity={o} transform={`translate(${dx},${y0}) scale(1,${sY}) skewX(${12 * tip3}) translate(0,${-y0})`}>
    {vis.length > 1 && <path d={area} fill={c} fillOpacity={0.12} />}
    {vis.length > 1 && <path d={poly(vis)} fill="none" stroke={c} strokeWidth={7} strokeLinejoin="round" />}
  </g>;
  return <Svg>
    <defs><Glow id="fe-g" s={9} /></defs>
    {/* five rule glyphs flowing into the curve's start */}
    {[0, 1, 2, 3, 4].map((k) => { const y = 250 + k * 120; const x = 230; const e = c01(icons * 1.4 - k * 0.1);
      return <g key={k} opacity={e * (1 - 0.6 * flow)}>
        <circle cx={x} cy={y} r={40} fill="rgba(4,9,13,0.5)" stroke={W(0.6)} strokeWidth={2} />
        <text x={x} y={y + 14} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={36} fontWeight={300}>{["9:30", "", "↕", "1R", "10R"][k]}</text>
        {k === 1 && <rect x={x - 12} y={y - 26} width={24} height={52} rx={4} fill={POS} />}
        <path d={`M${x + 40},${y} C${x + 200},${y} ${x0 - 160},${y0} ${x0},${y0}`} fill="none" stroke={C.peach} strokeOpacity={0.5} strokeWidth={2} {...dash(flow)} />
      </g>; })}
    <line x1={x0} x2={x1 + 40} y1={y0} y2={y0} stroke={W(0.5)} strokeWidth={2} />
    {/* the strut behind the prop, visible once it tips */}
    <g opacity={tip3}><path d={`M${x1 - 40},${y0} L${lerp(x1 - 40, x1 - 260, tip3)},${lerp(y0, y0 - 300, 1 - tip3)} `} stroke={W(0.6)} strokeWidth={4} />
      {[0.25, 0.5, 0.75].map((u) => <line key={u} x1={lerp(x0, x1, u)} x2={lerp(x0, x1, u) - 40} y1={y0} y2={y0 + 26} stroke={W(0.6)} strokeWidth={3} />)}</g>
    {gl > 0 && prop(26 * n1 * gl, TEAL, 0.5 * gl, "g1")}
    {gl > 0 && prop(-20 * n2 * gl, "#fff", 0.35 * gl, "g2")}
    <g filter={tip3 < 0.05 ? "url(#fe-g)" : undefined}>{prop(0, tip3 > 0.05 ? NEG : C.peach, 1, "m")}</g>
    {vis.length > 1 && tip3 < 0.05 && <circle cx={tip[0]} cy={tip[1]} r={12} fill="#fff" />}
    {/* the lens: "one thing" */}
    {lens > 0 && <g opacity={c01(lens)} transform={`translate(${lerp(x0, x1, 0.62)},${y0 - 520 * Math.pow(0.62, 1.5)})`}>
      <circle r={120 * lens} fill="none" stroke="#fff" strokeWidth={5} /><line x1={85} y1={85} x2={150} y2={150} stroke="#fff" strokeWidth={14} strokeLinecap="round" />
      <Hero x={0} y={-150} s="1" size={110} a="middle" c="#fff" /></g>}
    <Rings x={lerp(x0, x1, 0.5)} y={y0 - 120} t={t} at={bFake} c={NEG} R={460} n={4} />
    <g opacity={rp(t, bFake + 0.25)}><Tag x={lerp(x0, x1, 0.5)} y={y0 - 230} s="fake" bg={NEG} size={44} /></g>
    <g opacity={rp(t, 1.0) * (1 - tip3)}><Tag x={x1 - 120} y={200} s="edge" bg={C.peach} size={32} /></g>
  </Svg>;
};
