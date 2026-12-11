// KNEW v1 — shared motifs (orchestrator-owned; act agents import, never edit; copy under a new name into your figs file for variants).
// Style: thin luminous line art (1.5–3 px), POS (mint) = Polymarket odds / the crowd, white/GOLD = futures / Wall Street, NEG (coral) = closed market, loss, the villain.
// No CSS filter and no SVG <filter> anywhere. Glow = stacked strokes. NO INVENTED DATA: only SRC/EXT/narration numbers; unknown paths dashed neutral.
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, fmtN, Pulse, Link, Fly, YesNo, GA, arc, Strike } from "../poly/motifs";
import { MINUS } from "./data";
export { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, fmtN, Pulse, Link, Fly, YesNo, GA, arc, Strike, POS, NEG, C, display, MINUS };

/** Money with true minus: money(-1443) = "−$1,443", money(8875, "+") = "+$8,875". */
export const money = (v: number, plus = "") => `${v < 0 ? MINUS : plus}$${Math.abs(v).toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
/** Percent: pct(98.5) = "98.5%", pct(61) = "61%". */
export const pct = (v: number) => `${v % 1 === 0 ? v.toFixed(0) : v.toFixed(1)}%`;

/** THE VILLAIN — the market clock. A week ring (Mon at 12 o'clock, clockwise, 7 day sectors with labels).
 *  Outer MINT ring = Polymarket (always open, packets circulating). Inner WHITE arc = futures open; the CORAL sector = futures closed
 *  (Fri 5 pm → Sun 6 pm, schematic CME hours). `now` = hour-of-week (0 = Mon 0:00) for a hand; `gap` 0..1 highlights the closed sector; `label` pill in the gap.
 *  e = draw progress. Use it for: 01 (41 hours closed), 02 (`always`), 08 (weekends), 09 (callback). */
export const WeekDial: React.FC<{ t: number; x?: number; y?: number; r?: number; e?: number; now?: number; gap?: number; label?: string; o?: number; days?: boolean }> =
  ({ t, x = 960, y = 470, r = 300, e = 1, now, gap = 1, label, o = 1, days = true }) => {
  const H = 168; const f = (h: number) => h / H; const close0 = f(4 * 24 + 17), close1 = f(6 * 24 + 18);
  const DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
  const pt = (fr: number, rr: number) => [x + Math.cos(-Math.PI / 2 + fr * Math.PI * 2) * rr, y + Math.sin(-Math.PI / 2 + fr * Math.PI * 2) * rr] as const;
  const ri = r * 0.78; const ro = r;
  return <g opacity={o}>
    <TickRing x={x} y={y} r={r * 1.08} t={t} n={168} major={24} c={W(0.35)} spin={0} e={e} />
    {/* Polymarket: full mint ring, always on */}
    <path d={arc(x, y, ro, 0, Math.max(0.001, 0.999 * c01(e)))} fill="none" stroke={POS} strokeWidth={3} />
    <path d={arc(x, y, ro, 0, Math.max(0.001, 0.999 * c01(e)))} fill="none" stroke={POS} strokeOpacity={0.14} strokeWidth={14} />
    {e >= 1 && [0, 1, 2].map((k) => { const p = pt(((t * 0.08) + k / 3) % 1, ro); return <circle key={k} cx={p[0]} cy={p[1]} r={6} fill={POS} />; })}
    {/* futures: open arc (white) from Sun 18:00 → Fri 17:00, closed sector coral */}
    <path d={arc(x, y, ri, 0, Math.max(0.001, close0 * c01(e)))} fill="none" stroke="#fff" strokeOpacity={0.8} strokeWidth={2.4} />
    {e >= 1 && <path d={arc(x, y, ri, close1, 0.999)} fill="none" stroke="#fff" strokeOpacity={0.8} strokeWidth={2.4} />}
    {e >= 1 && <g opacity={gap}>
      <path d={`M${x},${y} L${pt(close0, ri)[0]},${pt(close0, ri)[1]} A${ri},${ri} 0 0 1 ${pt(close1, ri)[0]},${pt(close1, ri)[1]} Z`} fill={NEG} fillOpacity={0.1 + 0.04 * Math.sin(t * 3)} stroke={NEG} strokeOpacity={0.6} strokeWidth={1.4} />
      <path d={arc(x, y, ri, close0, close1)} fill="none" stroke={NEG} strokeWidth={3} strokeDasharray="8 8" />
    </g>}
    {days && DAYS.map((d, i) => { const p = pt((i + 0.5) / 7, r * 1.2); return <text key={d} x={p[0]} y={p[1] + 10} textAnchor="middle" fill={i >= 5 ? C.peach : W(0.6)} fontFamily={display} fontSize={28} opacity={c01(e * 2)}>{d}</text>; })}
    {now !== undefined && (() => { const p = pt(f(now), ri * 0.92); return <g><line x1={x} y1={y} x2={p[0]} y2={p[1]} stroke="#fff" strokeWidth={2.4} strokeLinecap="round" /><circle cx={p[0]} cy={p[1]} r={8} fill="#fff" /><circle cx={x} cy={y} r={6} fill="#fff" /></g>; })()}
    {label && e >= 1 && (() => { const p = pt((close0 + close1) / 2, ri * 0.55); return <Pill x={p[0]} y={p[1] + 10} s={label} bg={NEG} size={34} o={gap} />; })()}
  </g>;
};

/** THE HERO — the odds thermometer: a vertical tube 0–100 % with ticks every 10, mint fill to `v` (animated from `from` between at..at+d), big value beside it.
 *  Use for every sourced probability (35 → 79 → 98.5; 53.5 → 87.5; 61 → 83; 8–30 → 81). */
export const Thermo: React.FC<{ t: number; x: number; y?: number; h?: number; v: number; from?: number; at?: number; d?: number; label?: string; c?: string; e?: number; big?: number; side?: "right" | "left" }> =
  ({ t, x, y = 820, h = 560, v, from = 0, at = 0, d = 0.8, label, c = POS, e = 1, big = 110, side = "right" }) => {
  const k = rp(t, at, d, EIO); const val = t >= at + d ? v : lerp(from, v, k); const top = y - h; const fy = y - (val / 100) * h; const w = 46;
  return <g opacity={c01(e * 2)}>
    <rect x={x - w / 2} y={top - 10} width={w} height={h + 20} rx={w / 2} fill="rgba(4,9,13,0.5)" stroke={W(0.55)} strokeWidth={2} />
    {Array.from({ length: 11 }, (_, i) => <g key={i}><line x1={x - w / 2 - (i % 5 ? 10 : 20)} x2={x - w / 2 - 2} y1={y - (i / 10) * h} y2={y - (i / 10) * h} stroke={W(i % 5 ? 0.35 : 0.7)} strokeWidth={1.4} />
      {i % 5 === 0 && <text x={x - w / 2 - 30} y={y - (i / 10) * h + 10} textAnchor="end" fill={W(0.55)} fontFamily={display} fontSize={28}>{i * 10}</text>}</g>)}
    <rect x={x - w / 2 + 8} y={fy} width={w - 16} height={Math.max(0, y - fy)} rx={(w - 16) / 2} fill={c} opacity={0.9} />
    <rect x={x - w / 2 - 6} y={fy - 6} width={w + 12} height={Math.max(0, y - fy) + 12} rx={(w + 12) / 2} fill="none" stroke={c} strokeOpacity={0.15} strokeWidth={10} />
    <circle cx={x} cy={fy} r={10 + 2 * Math.sin(t * 4)} fill="#fff" />
    <Big x={side === "right" ? x + 60 : x - 60} y={fy + big * 0.35} s={pct(Math.round(val * 10) / 10)} size={big} c={c} a={side === "right" ? "start" : "end"} />
    {label && <Lb x={x} y={y + 60} s={label} size={30} c={W(0.75)} />}
  </g>;
};

/** Sourced probability points on a time axis, with the path between them DASHED NEUTRAL (unknown). pts = [{x: px, v: 0..100, lab?: time label}].
 *  The box: x from pts, y = y0 (0 %) to y0 − h (100 %). e = reveal (0..1 across points). Dots mint, value labels ≥ 44 px when `vals`. */
export const OddsPts: React.FC<{ t: number; pts: { x: number; v: number; lab?: string }[]; y0?: number; h?: number; e?: number; c?: string; vals?: boolean; size?: number }> =
  ({ t, pts, y0 = 800, h = 520, e = 1, c = POS, vals = true, size = 52 }) => {
  const P = pts.map((p) => [p.x, y0 - (p.v / 100) * h] as const); const n = Math.max(1, Math.ceil(c01(e) * pts.length));
  return <g>
    <line x1={pts[0].x - 60} x2={pts[pts.length - 1].x + 60} y1={y0} y2={y0} stroke={W(0.35)} strokeWidth={1.3} />
    <line x1={pts[0].x - 60} x2={pts[pts.length - 1].x + 60} y1={y0 - h} y2={y0 - h} stroke={W(0.18)} strokeWidth={1.2} strokeDasharray="2 8" />
    <text x={pts[0].x - 74} y={y0 - h + 10} textAnchor="end" fill={W(0.5)} fontFamily={display} fontSize={28}>100%</text>
    {P.slice(0, n).map((p, i) => i === 0 ? null : <line key={`l${i}`} x1={P[i - 1][0]} y1={P[i - 1][1]} x2={p[0]} y2={p[1]} stroke={W(0.45)} strokeWidth={1.6} strokeDasharray="6 8" />)}
    {P.slice(0, n).map((p, i) => <g key={i}>
      <circle cx={p[0]} cy={p[1]} r={9} fill={c} /><circle cx={p[0]} cy={p[1]} r={20 + 3 * Math.sin(t * 4 + i)} fill="none" stroke={c} strokeOpacity={0.5} strokeWidth={1.5} />
      {vals && <Big x={p[0]} y={p[1] - 34} s={pct(pts[i].v)} size={size} c={c} />}
      {pts[i].lab && <Lb x={p[0]} y={y0 + 46} s={pts[i].lab!} size={30} c={W(0.7)} />}
    </g>)}
  </g>;
};

/** WHO MOVES FIRST — the scoreboard needle. A horizontal scale: left = "futures first", centre = "same time", right = "odds first".
 *  p = −1..1 target (animated from 0 between at..at+d), label = verdict pill under the needle (e.g. "same 10 min", "futures 10–30 min ahead"). */
export const WhoFirst: React.FC<{ t: number; p: number; at?: number; d?: number; x?: number; y?: number; w?: number; label?: string; e?: number; c?: string }> =
  ({ t, p, at = 0, d = 0.9, x = 960, y = 760, w = 1100, label, e = 1, c }) => {
  const k = rp(t, at, d, EIO); const px = x + lerp(0, p, k) * w / 2; const col = c ?? (p < -0.2 ? GOLD : p > 0.2 ? POS : "#fff");
  return <g opacity={c01(e * 2)}>
    <line x1={x - w / 2} x2={x + w / 2} y1={y} y2={y} stroke={W(0.45)} strokeWidth={1.6} />
    {Array.from({ length: 21 }, (_, i) => <line key={i} x1={x - w / 2 + (i / 20) * w} x2={x - w / 2 + (i / 20) * w} y1={y - (i % 10 ? 8 : 18)} y2={y + (i % 10 ? 8 : 18)} stroke={W(i % 10 ? 0.3 : 0.7)} strokeWidth={1.4} />)}
    <Lb x={x - w / 2} y={y + 56} s="futures first" size={30} c={GOLD} />
    <Lb x={x} y={y + 56} s="same time" size={30} c={W(0.7)} />
    <Lb x={x + w / 2} y={y + 56} s="odds first" size={30} c={POS} />
    <path d={`M${px},${y - 30} L${px - 16},${y - 58} L${px + 16},${y - 58} Z`} fill={col} />
    <circle cx={px} cy={y} r={10 + 2 * Math.sin(t * 5)} fill={col} />
    <circle cx={px} cy={y} r={26} fill="none" stroke={col} strokeOpacity={0.4} strokeWidth={1.5} />
    {label && <Pill x={px} y={y - 92} s={label} size={34} o={rp(t, at + d * 0.7, 0.3)} />}
  </g>;
};

/** Two lanes racing: top lane "Polymarket" (mint), bottom lane "futures" (GOLD). Each lane has a runner dot that reaches the finish at its own time
 *  (fa / fb = local s). Purely schematic ORDER (who arrives first), never a measured path. */
export const Race: React.FC<{ t: number; fa: number; fb: number; x0?: number; x1?: number; y?: number; gapY?: number; e?: number; la?: string; lb?: string }> =
  ({ t, fa, fb, x0 = 360, x1 = 1560, y = 420, gapY = 200, e = 1, la = "Polymarket", lb = "futures" }) => {
  const lane = (yy: number, fin: number, col: string, lab: string) => { const u = c01(t / Math.max(0.1, fin)); const px = lerp(x0, x1, EIO(u)); const done = t >= fin;
    return <g>
      <line x1={x0} x2={x1} y1={yy} y2={yy} stroke={col} strokeOpacity={0.3} strokeWidth={1.5} strokeDasharray="3 9" />
      <line x1={x0} x2={px} y1={yy} y2={yy} stroke={col} strokeWidth={2.6} />
      <circle cx={px} cy={yy} r={12} fill={col} />{done && <Pulse x={x1} y={yy} t={t} at={fin} c={col} R={90} n={2} />}
      <Lb x={x0 - 30} y={yy + 10} s={lab} size={32} c={col} a="end" />
    </g>; };
  return <g opacity={c01(e * 2)}>
    <line x1={x1} x2={x1} y1={y - 60} y2={y + gapY + 60} stroke={W(0.6)} strokeWidth={2} />
    {lane(y, fa, POS, la)}{lane(y + gapY, fb, GOLD, lb)}
  </g>;
};
