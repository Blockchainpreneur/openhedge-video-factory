// TRUMP v1 — shared motifs (orchestrator-owned; act agents import, never edit; copy under a new name into your figs file for variants).
// Style: thin luminous line art (1.5–3 px), POS (mint) = a real reaction / an edge, NEG (coral) = losses / noise, white = posts, GOLD = futures.
// No CSS filter and no SVG <filter> anywhere. Glow = stacked strokes. NO INVENTED DATA: only SRC/EXT/narration numbers; unknown paths dashed neutral.
import React from "react";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, fmtN, Pulse, Link, Fly, GA, arc, Strike, POS, NEG, C, display } from "../poly/motifs";
import { MINUS } from "./data";
export { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, fmtN, Pulse, Link, Fly, GA, arc, Strike, POS, NEG, C, display, MINUS };

/** Money with true minus: money(-49305) = "−$49,305", money(41575, "+") = "+$41,575". */
export const money = (v: number, plus = "") => `${v < 0 ? MINUS : plus}$${Math.abs(v).toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
/** Percent: pct(5.6) = "5.6%", pct(-3.6) = "−3.6%", pct(1.14, "+") = "+1.14%" (keeps the decimals you pass via `d`). */
export const pct = (v: number, plus = "", d?: number) => `${v < 0 ? MINUS : plus}${d !== undefined ? Math.abs(v).toFixed(d) : String(Math.abs(v))}%`;
/** Ratio vs normal: xr(1.24) = "1.24×", xr(1) = "1.00×". */
export const xr = (v: number) => `${v.toFixed(2)}×`;

/** THE HERO — the "× normal" meter (the ruler of the whole video). A 240° gauge with a LOG scale from `lo` to `hi` (default 0.5 → 12),
 *  marks at 1.0 (normal, white), 3.0 (big, GOLD) and 10.0 (extreme, coral). Needle animates from `from` to `v` between at..at+d, big value under it.
 *  Use for every ratio: 1.01 vs 0.99, 1.24 / 1.35 / 1.33, 1.18, 1.17 vs 0.99, 1.00 (bonds/yen). `c` = needle colour. `label` small caption. */
export const XMeter: React.FC<{ t: number; x?: number; y?: number; r?: number; v: number; from?: number; at?: number; d?: number; lo?: number; hi?: number; c?: string; label?: string; e?: number; big?: number; showVal?: boolean }> =
  ({ t, x = 960, y = 520, r = 260, v, from = 1, at = 0, d = 0.9, lo = 0.5, hi = 12, c = POS, label, e = 1, big = 96, showVal = true }) => {
  const A0 = -210, A1 = 30; const L = (q: number) => (Math.log(Math.max(lo, Math.min(hi, q))) - Math.log(lo)) / (Math.log(hi) - Math.log(lo));
  const ang = (q: number) => ((A0 + (A1 - A0) * L(q)) * Math.PI) / 180;
  const k = rp(t, at, d, EIO); const val = t >= at + d ? v : lerp(from, v, k); const wob = t >= at + d ? 0.01 * Math.sin(t * 5) : 0;
  const pt = (q: number, rr: number) => [x + Math.cos(ang(q)) * rr, y + Math.sin(ang(q)) * rr] as const;
  const ap = (q0: number, q1: number, rr: number) => { const [x0, y0] = pt(q0, rr), [x1, y1] = pt(q1, rr); const large = Math.abs(ang(q1) - ang(q0)) > Math.PI ? 1 : 0; return `M${x0},${y0} A${rr},${rr} 0 ${large} 1 ${x1},${y1}`; };
  const ee = c01(e);
  const ticks = [0.5, 0.75, 1, 1.5, 2, 3, 4, 5, 7, 10, 12];
  const [nx, ny] = pt(val * (1 + wob), r * 0.86);
  return <g opacity={c01(ee * 2)}>
    <path d={ap(lo, lo + (hi - lo) * 0.0001 + (hi - lo) * ee, r)} fill="none" stroke={W(0.4)} strokeWidth={2} />
    <path d={ap(1, Math.min(3, lerp(1, 3, ee)), r)} fill="none" stroke={W(0.75)} strokeWidth={3} />
    {ee >= 1 && <path d={ap(3, 10, r)} fill="none" stroke={GOLD} strokeOpacity={0.7} strokeWidth={3} />}
    {ee >= 1 && <path d={ap(10, hi, r)} fill="none" stroke={NEG} strokeWidth={4} />}
    {ticks.map((q, i) => { const [a, b] = pt(q, r + 6), [c2, d2] = pt(q, r + (q === 1 || q === 3 || q === 10 ? 30 : 16)); return <line key={i} x1={a} y1={b} x2={c2} y2={d2} stroke={q === 10 ? NEG : q === 3 ? GOLD : W(q === 1 ? 0.95 : 0.4)} strokeWidth={q === 1 || q === 3 || q === 10 ? 3 : 1.4} opacity={c01(ee * 3 - i * 0.1)} />; })}
    {[1, 3, 10].map((q) => { const [lx, ly] = pt(q, r + 62); return <text key={q} x={lx} y={ly + 10} textAnchor="middle" fill={q === 10 ? C.peach : q === 3 ? GOLD : "#fff"} fontFamily={display} fontSize={30} opacity={c01(ee * 2 - 0.5)}>{q.toFixed(1)}</text>; })}
    {/* breathing inner ring */}
    <circle cx={x} cy={y} r={r * 0.62 + 4 * Math.sin(t * 2)} fill="none" stroke={c} strokeOpacity={0.14} strokeWidth={1.5} strokeDasharray="2 9" />
    <line x1={x} y1={y} x2={nx} y2={ny} stroke={c} strokeWidth={3.2} strokeLinecap="round" />
    <line x1={x} y1={y} x2={nx} y2={ny} stroke={c} strokeOpacity={0.16} strokeWidth={12} strokeLinecap="round" />
    <circle cx={nx} cy={ny} r={9 + 2 * Math.sin(t * 5)} fill="#fff" />
    <circle cx={x} cy={y} r={12} fill={c} />
    {showVal && <Big x={x} y={y + r * 0.62} s={xr(Math.round(val * 100) / 100)} size={big} c={c} />}
    {label && <Lb x={x} y={y + r * 0.62 + 56} s={label} size={30} c={W(0.75)} />}
  </g>;
};

/** A post as a thin-line QUOTE CARD (never an app screenshot; no avatar, no handle). Header = date · time (≥ 28 px), body = the quoted words (≤ ~8 words per line, wraps on "|").
 *  `type` 0..1 types the body in. `hl` = substring drawn in mint (e.g. "125%") — never the whole text. w/h in px. */
export const PostCard: React.FC<{ t: number; x: number; y: number; w?: number; head: string; body: string; size?: number; type?: number; e?: number; hl?: string; c?: string }> =
  ({ t, x, y, w = 760, head, body, size = 48, type = 1, e = 1, hl, c = "#fff" }) => {
  const lines = body.split("|"); const total = body.replace(/\|/g, "").length; let left = Math.floor(c01(type) * total);
  const h = 110 + lines.length * size * 1.22 + 20; const ee = c01(e);
  return <g opacity={c01(ee * 2)} transform={`translate(${x - w / 2},${y - h / 2})`}>
    <rect x={0} y={0} width={w} height={h} rx={26} fill="rgba(4,9,13,0.72)" stroke={W(0.55)} strokeWidth={2} />
    <rect x={-6} y={-6} width={w + 12} height={h + 12} rx={30} fill="none" stroke={c} strokeOpacity={0.08 + 0.05 * Math.sin(t * 3)} strokeWidth={8} />
    <circle cx={44} cy={52} r={10} fill={POS} opacity={0.6 + 0.4 * Math.sin(t * 4)} />
    <text x={70} y={62} fill={W(0.7)} fontFamily={display} fontSize={30} letterSpacing="0.04em">{head}</text>
    <line x1={30} x2={w - 30} y1={88} y2={88} stroke={W(0.2)} strokeWidth={1.2} />
    {lines.map((ln, i) => { const n = Math.max(0, Math.min(ln.length, left)); left -= ln.length; const shown = ln.slice(0, n);
      const parts = hl && shown.includes(hl) ? shown.split(hl) : [shown];
      return <text key={i} x={36} y={110 + (i + 0.85) * size * 1.22} fill={c} fontFamily={display} fontSize={size} fontWeight={500}>
        {parts.map((p, j) => <React.Fragment key={j}>{p}{j < parts.length - 1 && <tspan fill={POS}>{hl}</tspan>}</React.Fragment>)}
        {n < ln.length && n > 0 && <tspan fill={POS}>▍</tspan>}
      </text>; })}
  </g>;
};

/** THE VILLAIN — the first minute (the algorithms). A 60-tick ring; a fast GOLD "algo" packet laps it several times while a slow white "you" dot crawls.
 *  `run` 0..1 drives both (algo ≈ 6 laps, you ≈ 0.25 lap). `label` pill under it. Use: 03 (1:18 candle), 09 (follow the first minute), 12 (rule). */
export const MinuteRing: React.FC<{ t: number; x?: number; y?: number; r?: number; run?: number; e?: number; label?: string; you?: boolean; secs?: boolean }> =
  ({ t, x = 960, y = 470, r = 220, run, e = 1, label, you = true, secs = true }) => {
  const u = run ?? ((t * 0.12) % 1); const ee = c01(e);
  const pt = (f: number, rr: number) => [x + Math.cos(-Math.PI / 2 + f * Math.PI * 2) * rr, y + Math.sin(-Math.PI / 2 + f * Math.PI * 2) * rr] as const;
  const ga = (u * 6) % 1, ya = u * 0.25; const [gx, gy] = pt(ga, r); const [yx, yy] = pt(ya, r * 0.8);
  return <g opacity={c01(ee * 2)}>
    <TickRing x={x} y={y} r={r + 22} t={t} n={60} major={5} c={W(0.4)} spin={0} e={ee} />
    <circle cx={x} cy={y} r={r} fill="none" stroke={GOLD} strokeOpacity={0.35} strokeWidth={1.6} />
    <path d={arc(x, y, r, Math.max(0, ga - 0.18), Math.max(0.001, ga))} fill="none" stroke={GOLD} strokeWidth={4} strokeLinecap="round" />
    <circle cx={gx} cy={gy} r={11} fill={GOLD} />
    {you && <><circle cx={x} cy={y} r={r * 0.8} fill="none" stroke={W(0.25)} strokeWidth={1.2} strokeDasharray="3 8" />
      <path d={arc(x, y, r * 0.8, 0, Math.max(0.001, ya))} fill="none" stroke="#fff" strokeWidth={2.4} />
      <circle cx={yx} cy={yy} r={9} fill="#fff" /></>}
    {secs && <text x={x} y={y + 20} textAnchor="middle" fill={W(0.85)} fontFamily={display} fontSize={56} fontWeight={300}>{`:${String(Math.floor(u * 60)).padStart(2, "0")}`}</text>}
    {label && <Pill x={x} y={y + r + 80} s={label} size={32} />}
  </g>;
};

/** Neutral slots: n empty dashed cells in a grid (unknown per-item values: 48 TACO events, 7,926 trades as a field, 12,045 posts as dots).
 *  `lit` = how many are lit (mint/coral fill) in reading order; e = reveal 0..1. Never prints values. */
export const Slots: React.FC<{ t: number; n: number; cols: number; x: number; y: number; cell?: number; gap?: number; lit?: number; c?: string; e?: number; round?: boolean }> =
  ({ t, n, cols, x, y, cell = 26, gap = 10, lit = 0, c = POS, e = 1, round = true }) => {
  const shown = Math.ceil(c01(e) * n);
  return <g>{Array.from({ length: shown }, (_, i) => { const cx = x + (i % cols) * (cell + gap), cy = y + Math.floor(i / cols) * (cell + gap); const on = i < lit;
    const b = 0.5 + 0.5 * Math.sin(t * 2 + i * 0.37);
    return round ? <circle key={i} cx={cx} cy={cy} r={cell / 2} fill={on ? c : "none"} fillOpacity={on ? 0.75 + 0.25 * b : 0} stroke={on ? c : W(0.35)} strokeWidth={1.3} strokeDasharray={on ? undefined : "3 4"} />
      : <rect key={i} x={cx - cell / 2} y={cy - cell / 2} width={cell} height={cell} rx={4} fill={on ? c : "none"} fillOpacity={on ? 0.75 : 0} stroke={on ? c : W(0.35)} strokeWidth={1.3} strokeDasharray={on ? undefined : "3 4"} />; })}</g>;
};
