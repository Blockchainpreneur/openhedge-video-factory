// V6 · 05_bug — new figures (b3). Reused v5 figures come from figs/A04.
import React from "react";
import { Svg, L, Hero, P, rp, lerp, c01, EIO, NEG, C, display } from "./A01";
const GOLD = "#E9C77B";

// leak / date — causal DAG: the market → prediction path is empty; the date reaches the prediction through the % vocabulary
export const LeakV6: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const N: Record<string, [number, number, string]> = { mkt: [440, 330, "market"], date: [440, 730, "date"], word: [960, 730, "% words"], pred: [1480, 530, "prediction"] };
  const node = (k: string, col: string, e: number, hot: number) => { const [x, y, s] = N[k]; return <g key={k} opacity={e}>
    <circle cx={x} cy={y} r={96 + 10 * hot} fill="rgba(4,9,13,0.55)" stroke={col} strokeWidth={3 + 2 * hot} />
    {hot > 0 && <circle cx={x} cy={y} r={96 + 10 * hot + 30 * ((t * 0.8) % 1)} fill="none" stroke={col} strokeOpacity={0.6 * (1 - ((t * 0.8) % 1))} />}
    <L x={x} y={y + 10} s={s} size={30} c={col} /></g>; };
  const edge = (a: string, c: string, col: string, w: number, e: number, dash?: string) => { const [x0, y0] = N[a], [x1, y1] = N[c]; const d = Math.hypot(x1 - x0, y1 - y0); const ux = (x1 - x0) / d, uy = (y1 - y0) / d;
    const sx = x0 + ux * 104, sy = y0 + uy * 104, ex = x1 - ux * 112, ey = y1 - uy * 112; const hx = lerp(sx, ex, e), hy = lerp(sy, ey, e);
    return <g key={a + c}><line x1={sx} y1={sy} x2={hx} y2={hy} stroke={col} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" />
      {e > 0.95 && <path d={`M${ex - ux * 20 - uy * 13},${ey - uy * 20 + ux * 13} L${ex},${ey} L${ex - ux * 20 + uy * 13},${ey - uy * 20 - ux * 13}`} fill="none" stroke={col} strokeWidth={w} strokeLinecap="round" />}</g>; };
  // particles = information flowing along date → word → prediction (they ARE the signal)
  const d1 = rp(t, b, 0.9, EIO); const x = rp(t, 0.9, 0.5); const flow = rp(t, b + 0.8, 0.5);
  const [mx, my] = N.mkt, [px, py] = N.pred; const cx = (mx + px) / 2, cy = (my + py) / 2;
  const route = (u: number) => { const [ax, ay] = N.date, [bx, by] = N.word; if (u < 0.5) { const k = u * 2; return [lerp(ax + 104, bx - 112, k), lerp(ay, by, k)]; } const k = (u - 0.5) * 2; const dx = px - bx, dy = py - by, dd = Math.hypot(dx, dy); return [lerp(bx + (dx / dd) * 104, px - (dx / dd) * 112, k), lerp(by + (dy / dd) * 104, py - (dy / dd) * 112, k)]; };
  return <Svg>
    {edge("mkt", "pred", "rgba(255,255,255,0.5)", 3, rp(t, 0.2, 0.7), "8 10")}
    <g opacity={x}><path d={`M${cx - 30},${cy - 30} L${cx + 30},${cy + 30} M${cx + 30},${cy - 30} L${cx - 30},${cy + 30}`} stroke={NEG} strokeWidth={7} strokeLinecap="round" /><L x={cx} y={cy - 56} s="r ≈ 0" size={30} c={NEG} /></g>
    {edge("date", "word", GOLD, 6, d1)}{edge("word", "pred", GOLD, 6 + 3 * flow, d1)}
    {flow > 0 && Array.from({ length: 14 }, (_, i) => { const u = (t * 0.45 + i / 14) % 1; const [qx, qy] = route(u); return <circle key={i} cx={qx} cy={qy} r={7} fill={GOLD} opacity={flow * (0.4 + 0.6 * Math.sin(u * Math.PI))} />; })}
    {node("mkt", "#fff", rp(t, 0.05), 0)}{node("pred", "#fff", rp(t, 0.1), flow)}
    {node("date", GOLD, rp(t, b - 0.3), d1)}{node("word", GOLD, rp(t, b - 0.3), d1)}
    <g opacity={rp(t, b + 1.4)}><L x={1480} y={760} s="Y ⫫ market | date" size={40} c="#fff" /><L x={1480} y={810} s="I(Y ; date) > 0" size={30} c={GOLD} /></g>
  </Svg>;
};

// rule / rule1 — Rule #1 as a geometric stamp: a guilloché seal (hypotrochoids) with a ring of 72 ticks; the one sentence lands as a pill.
const hypo = (R: number, r: number, d: number, k: number, n = 720) => { const pts: string[] = []; const turns = r / gcd(R, r); for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2 * turns; const x = (R - r) * Math.cos(a) + d * Math.cos(((R - r) / r) * a); const y = (R - r) * Math.sin(a) - d * Math.sin(((R - r) / r) * a); pts.push(`${i ? "L" : "M"}${(x * k).toFixed(1)},${(y * k).toFixed(1)}`); } return pts.join(" "); };
function gcd(a: number, b: number): number { return b ? gcd(b, a % b) : a; }
const G1 = hypo(10, 3, 5, 26), G2 = hypo(12, 5, 4, 22), G3 = hypo(9, 4, 6, 20);
export const RuleStamp: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 420; const d0 = rp(t, 0.05, 1.3, EIO), d1 = rp(t, 0.35, 1.3, EIO), d2 = rp(t, 0.65, 1.3, EIO);
  const slam = rp(t, b[0], 0.35, EIO); const sc = lerp(1.18, 1, slam); const conf = rp(t, b[1], 0.5); const rot = -6 + t * 1.2;
  const pillO = rp(t, b[0], 0.3); const pillS = lerp(1.25, 1, rp(t, b[0], 0.35, EIO)); const disc = rp(t, b[2], 0.6);
  const ring = 72;
  const s1 = "A brilliant backtest is a ", s2 = "confession", s3 = ", not a discovery."; const fs = 38; const w = (s1.length + s2.length + s3.length) * fs * 0.47 + fs * 2;
  const petal = conf > 0 ? NEG : GOLD;
  return <Svg>
    <g transform={`translate(${cx},${cy}) rotate(${rot}) scale(${sc})`}>
      {Array.from({ length: ring }, (_, i) => { const a = (i / ring) * Math.PI * 2; const [x0, y0] = P(0, 0, 300, a), [x1, y1] = P(0, 0, i % 6 ? 312 : 326, a); return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke="#fff" strokeOpacity={c01(d0 * ring - i) * 0.7} strokeWidth={i % 6 ? 1.4 : 3} />; })}
      <circle r={286} fill="none" stroke={C.peach} strokeWidth={3} pathLength={1} strokeDasharray={`${d0} 1`} />
      <circle r={344} fill="none" stroke={C.peach} strokeOpacity={0.4} strokeWidth={1.4} strokeDasharray="2 9" opacity={d0} />
      <path d={G1} fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={1.4} pathLength={1} strokeDasharray={`${d0} 1`} />
      <path d={G2} fill="none" stroke={petal} strokeOpacity={0.85} strokeWidth={2.2} pathLength={1} strokeDasharray={`${d1} 1`} transform={`rotate(${t * 4})`} />
      <path d={G3} fill="none" stroke={C.peach} strokeOpacity={0.65} strokeWidth={1.8} pathLength={1} strokeDasharray={`${d2} 1`} transform={`rotate(${-t * 3})`} />
      <circle r={112} fill="rgba(4,9,13,0.72)" stroke={petal} strokeWidth={3} opacity={d1} />
    </g>
    <g opacity={d1}><Hero x={cx} y={cy + 52} s="#1" size={150} a="middle" c={conf > 0 ? "#fff" : C.peach} /></g>
    {/* the one allowed sentence, as a stamped pill */}
    <g opacity={pillO} transform={`translate(${cx},${830}) scale(${pillS}) rotate(${lerp(-3, -1.5, slam)})`}>
      <rect x={-w / 2} y={-fs * 0.95} width={w} height={fs * 1.9} rx={fs * 0.95} fill="#fff" />
      <rect x={-w / 2 - 10} y={-fs * 0.95 - 10} width={w + 20} height={fs * 1.9 + 20} rx={fs * 0.95 + 10} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={1.5} />
      <text x={0} y={fs * 0.36} textAnchor="middle" fontFamily={display} fontWeight={500} fontSize={fs} fill="#0A0A0A">{s1}<tspan fill={conf > 0 ? "#C4413A" : "#0A0A0A"} fontWeight={conf > 0 ? 700 : 500}>{s2}</tspan><tspan fillOpacity={lerp(1, 0.55, disc)}>{s3}</tspan></text>
    </g>
  </Svg>;
};
