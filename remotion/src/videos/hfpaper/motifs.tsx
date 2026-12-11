// HFPAPER v1 — shared motifs (orchestrator-owned; act agents import, never edit; copy under a new name into your figs file for variants).
// Style: thin luminous line art (1.5–3 px). POS (mint) = the short side's gains / the hero (the contract's clock), NEG (coral) = the villain (dilution, the spiral; also
// short-squeeze losses), GOLD = deals / filings, TEAL = the S&P 500 / market, LILAC = the paper / academia, C.peach = cash runway. No CSS filter and no SVG <filter>. Glow = stacked strokes.
// NO INVENTED DATA: only SRC/EXT/narration numbers (data.ts); unknown paths dashed neutral or omitted; DONT_PRINT values never printed.
import React from "react";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, fmtN, Pulse, Link, Fly, GA, arc, Strike, POS, NEG, C, display, MINUS, money, pct, xr, XMeter, MinuteRing, Slots,
  LuckDial, vc, sm, ZeroBars, Clock, NewsCard } from "../aisystem/motifs";
export { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, fmtN, Pulse, Link, Fly, GA, arc, Strike, POS, NEG, C, display, MINUS, money, pct, xr, XMeter, MinuteRing, Slots,
  LuckDial, vc, sm, ZeroBars, Clock, NewsCard };

/** VILLAIN — the dilution spiral: a logarithmic spiral (r = a·e^{bθ}) drawn inward; dots along it = new shares printed as the price falls.
 *  `draw` 0..1 draws the curve from the outside in; `dots` 0..1 pops the share dots; idle slow rotation. Coral by default. */
export const DilutionSpiral: React.FC<{ t: number; x?: number; y?: number; R?: number; draw?: number; dots?: number; o?: number; color?: string }> =
  ({ t, x = 960, y = 470, R = 300, draw = 1, dots = 1, o = 1, color = NEG }) => {
  const turns = 3.2, N = 220, b = Math.log(0.08) / (turns * Math.PI * 2); const rot = t * 0.18;
  const pts = Array.from({ length: N + 1 }, (_, i) => { const th = (i / N) * turns * Math.PI * 2; const r = R * Math.exp(b * th); return [x + Math.cos(th + rot) * r, y + Math.sin(th + rot) * r] as const; });
  const n = Math.max(2, Math.round(pts.length * c01(draw)));
  const d = pts.slice(0, n).map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  return <g opacity={o}>
    <path d={d} fill="none" stroke={color} strokeOpacity={0.18} strokeWidth={9} />
    <path d={d} fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" />
    {pts.filter((_, i) => i % 11 === 5).map((p, i, A) => { const e = rp(dots * A.length, i, 1); return e > 0 ? <circle key={i} cx={p[0]} cy={p[1]} r={(3 + (i / A.length) * 4) * e} fill={color} fillOpacity={0.55 + 0.35 * Math.sin(t * 3 + i)} /> : null; })}
  </g>;
};

/** HERO — the contract clock: a ring with 20 radial ticks (20 trading days) and a mint hand; `day` 0..20 advances the hand and lights ticks; `mark` (day index) puts
 *  a white pin on the ring (e.g. the registration date). Idle breathing halo. */
export const ContractClock: React.FC<{ t: number; x?: number; y?: number; R?: number; day?: number; mark?: number; o?: number; color?: string; label?: string }> =
  ({ t, x = 960, y = 470, R = 170, day = 0, mark, o = 1, color = POS, label }) => {
  const ang = (k: number) => -Math.PI / 2 + (k / 20) * Math.PI * 2;
  return <g opacity={o}>
    <circle cx={x} cy={y} r={R + 18 + 4 * Math.sin(t * 2)} fill="none" stroke={color} strokeOpacity={0.18} strokeWidth={1.2} strokeDasharray="2 7" />
    <circle cx={x} cy={y} r={R} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={1.6} />
    {Array.from({ length: 20 }, (_, k) => { const a = ang(k); const on = k < day; return <line key={k} x1={x + Math.cos(a) * (R - 16)} y1={y + Math.sin(a) * (R - 16)} x2={x + Math.cos(a) * (R + (on ? 10 : 4))} y2={y + Math.sin(a) * (R + (on ? 10 : 4))} stroke={on ? color : "rgba(255,255,255,0.4)"} strokeWidth={on ? 2.6 : 1.4} />; })}
    <path d={arc(x, y, R - 30, 0, Math.max(0.001, Math.min(day, 20) / 20))} fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" />
    <line x1={x} y1={y} x2={x + Math.cos(ang(day)) * (R - 40)} y2={y + Math.sin(ang(day)) * (R - 40)} stroke={color} strokeWidth={3} strokeLinecap="round" />
    <circle cx={x} cy={y} r={6} fill={color} />
    {mark !== undefined && <g transform={`translate(${x + Math.cos(ang(mark)) * (R + 30)},${y + Math.sin(ang(mark)) * (R + 30)})`}><circle r={9} fill="#fff" /><circle r={16 + 3 * Math.sin(t * 4)} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={1.4} /></g>}
    {label && <text x={x} y={y + R + 64} textAnchor="middle" fill="rgba(255,255,255,0.75)" fontFamily={display} fontSize={28} letterSpacing="0.06em">{label}</text>}
  </g>;
};
