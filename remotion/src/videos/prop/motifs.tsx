// PROP v1 — shared motifs (orchestrator-owned; act agents import, never edit; copy under a new name into your figs file for variants).
// Style: thin luminous line art (1.5–3 px), POS (mint) / NEG (coral) accents, white pills, negative space. Glow = stacked low-opacity strokes INSIDE the svg.
// No CSS filter and no SVG <filter> anywhere. Illustrative shapes carry no numbers; every printed number comes from SRC or the narration.
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { rp, lerp, c01, rng, Tag, EZ, EIO, GOLD, TEAL, LILAC } from "../gpt2/hooks";
import { W, Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, ZeroBars } from "../bots/motifs";
import { money, pct, Payoff, PAYOFF, DotField } from "../opt/motifs";
export { W, Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, ZeroBars, money, pct, Payoff, PAYOFF, DotField };
export { rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display, Tag };

/** Deterministic random walk (n steps, unit variance per step), seeded. Returns cumulative values starting at 0. */
export const walk = (n: number, seed: number, drift = 0) => { const R = rng(seed); let v = 0; const out = [0];
  for (let i = 0; i < n; i++) { const g = (R() + R() + R() - 1.5) * 2; v += g + drift; out.push(v); } return out; };

/** THE HERO's geometry — the prop account as a random walk between two walls.
 *  Mint target line above (label e.g. "+$3,000"), coral loss limit below (label e.g. "−$2,000"; `trail` makes it climb with the best close).
 *  The walk restarts at 0 every time it touches the limit (a coral RESET dot) and drops a mint PAYOUT dot when it touches the target.
 *  vol = swing size (bigger = wilder; the "less careful" trader). e = draw progress 0..1. Shapes only: never label resets/payouts with counts unless from SRC. */
export const PropPath: React.FC<{ t: number; e?: number; x?: number; y?: number; w?: number; h?: number; vol?: number; seed?: number; drift?: number; trail?: boolean;
  tgt?: string; lim?: string; o?: number; c?: string; steps?: number; walls?: number }> =
  ({ t, e = 1, x = 960, y = 470, w = 1300, h = 520, vol = 1, seed = 3, drift = 0, trail = false, tgt, lim, o = 1, c = "#fff", steps = 260, walls = 1 }) => {
  const up = h * 0.42, dn = h * 0.30; const R = rng(seed); const x0 = x - w / 2;
  const pts: [number, number][] = []; const resets: [number, number][] = []; const pays: [number, number][] = []; const lims: [number, number][] = [];
  let v = 0, best = 0;
  for (let i = 0; i <= steps; i++) {
    const px = x0 + (i / steps) * w; const limv = trail ? Math.min(best - dn, 0) : -dn;
    lims.push([px, y - limv]);
    if (i > 0) { v += ((R() + R() + R() - 1.5) * 2) * vol * h * 0.035 + drift * h * 0.004; best = Math.max(best, v); }
    if (v >= up) { pts.push([px, y - up]); pays.push([px, y - up]); v = up * 0.35; best = v; }
    else if (v <= (trail ? Math.min(best - dn, 0) : -dn)) { pts.push([px, y - (trail ? Math.min(best - dn, 0) : -dn)]); resets.push([px, y - (trail ? Math.min(best - dn, 0) : -dn)]); v = 0; best = 0; }
    else pts.push([px, y - v]);
  }
  const k = Math.max(1, Math.round(steps * c01(e))); const xe = x0 + (k / steps) * w;
  return <g opacity={o}>
    <g opacity={walls}>
      <line x1={x0 - 20} x2={x0 + w + 20} y1={y} y2={y} stroke={W(0.22)} strokeDasharray="2 8" strokeWidth={1.2} />
      <Glow d={`M${x0 - 20},${y - up} H${x0 + w + 20}`} c={POS} sw={2} />
      {trail ? <path d={path(lims)} fill="none" stroke={NEG} strokeWidth={2.2} strokeDasharray="10 8" /> : <path d={`M${x0 - 20},${y + dn} H${x0 + w + 20}`} fill="none" stroke={NEG} strokeWidth={2.2} strokeDasharray="10 8" />}
      {tgt && <Lb x={x0 + w + 30} y={y - up + 10} s={tgt} size={34} c={POS} a="start" />}
      {lim && <Lb x={x0 + w + 30} y={y + dn + 10} s={lim} size={34} c={NEG} a="start" />}
    </g>
    <path d={path(pts.slice(0, k + 1))} fill="none" stroke={c} strokeOpacity={0.14} strokeWidth={9} strokeLinejoin="round" />
    <path d={path(pts.slice(0, k + 1))} fill="none" stroke={c} strokeWidth={2.2} strokeLinejoin="round" />
    {resets.filter((p) => p[0] <= xe).map((p, i) => <g key={`r${i}`}><circle cx={p[0]} cy={p[1]} r={7} fill={NEG} /><circle cx={p[0]} cy={p[1]} r={16 + 3 * Math.sin(t * 4 + i)} fill="none" stroke={NEG} strokeOpacity={0.5} strokeWidth={1.5} /></g>)}
    {pays.filter((p) => p[0] <= xe).map((p, i) => <g key={`p${i}`}><circle cx={p[0]} cy={p[1]} r={8} fill={POS} /><circle cx={p[0]} cy={p[1]} r={18 + 3 * Math.sin(t * 4 + i)} fill="none" stroke={POS} strokeOpacity={0.6} strokeWidth={1.5} /></g>)}
    {(() => { const p = pts[Math.min(k, pts.length - 1)]; return <circle cx={p[0]} cy={p[1]} r={6} fill={c} />; })()}
  </g>;
};

/** THE VILLAIN — the reset: a coral circular arrow (buy a new attempt), spinning. label = optional price pill below (from SRC: "$49 / mo", "$490", "$119"). */
export const Reset: React.FC<{ x: number; y: number; t: number; s?: number; e?: number; label?: string; c?: string; spin?: number }> = ({ x, y, t, s = 1, e = 1, label, c = NEG, spin = 60 }) => {
  const r = 60; const a0 = -Math.PI / 2 + 0.5, a1 = a0 + Math.PI * 2 * 0.82 * c01(e);
  const P = (a: number) => [Math.cos(a) * r, Math.sin(a) * r] as const; const [ex, ey] = P(a1);
  const arc = `M${P(a0)[0]},${P(a0)[1]} A${r},${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${ex},${ey}`;
  const ta = a1 + Math.PI / 2; const ah = (d: number) => `${ex + Math.cos(ta + d) * 18},${ey + Math.sin(ta + d) * 18}`;
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={c01(e * 3)}>
    <g transform={`rotate(${t * spin})`}>
      {dr(arc, 1, c, 3.2)}{dr(arc, 1, c, 14, { strokeOpacity: 0.12 })}
      {e > 0.95 && <path d={`M${ah(-2.6)} L${ex},${ey} L${ah(2.6)}`} fill="none" stroke={c} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />}
    </g>
    <text y={16} textAnchor="middle" fill={c} fontFamily={display} fontSize={46} fontWeight={300}>$</text>
    {label && <Tag x={0} y={r + 52} s={label} size={28} />}
  </g>;
};

/** THE HERO — the coin flip: a thin luminous coin spinning about its vertical axis (H / T faces alternate). r = radius. */
export const Coin: React.FC<{ x: number; y: number; t: number; r?: number; spin?: number; e?: number; c?: string; o?: number }> = ({ x, y, t, r = 90, spin = 1.4, e = 1, c = GOLD, o = 1 }) => {
  const ph = t * spin * Math.PI; const sx = Math.max(0.06, Math.abs(Math.cos(ph))); const face = Math.cos(ph) >= 0 ? "H" : "T";
  return <g transform={`translate(${x},${y})`} opacity={o * c01(e * 2)}>
    <ellipse rx={r * sx} ry={r} fill="rgba(4,9,13,0.55)" stroke={c} strokeOpacity={0.15} strokeWidth={12} />
    <ellipse rx={r * sx} ry={r} fill="none" stroke={c} strokeWidth={2.6} />
    <ellipse rx={r * sx * 0.78} ry={r * 0.78} fill="none" stroke={c} strokeOpacity={0.5} strokeWidth={1.2} />
    <text y={r * 0.2} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={r * 0.62} fill={c} transform={`scale(${sx},1)`}>{face}</text>
  </g>;
};

/** Diversification as two bell curves on one axis: the wide one (single strategy, white) and the narrow one (the mix).
 *  mu = shared mean in units of the axis half-width (+ = profit side, − = loss side; illustrative). narrow = 0..1 morph of the mix (0 = same as wide).
 *  col = colour of the mix (POS when profitable, NEG when losing). Break-even vertical at x. Labels ≥ 28 px. Shapes only. */
export const Bells: React.FC<{ t: number; x?: number; y?: number; w?: number; h?: number; mu?: number; narrow?: number; col?: string; e?: number; labels?: boolean }> =
  ({ t, x = 960, y = 700, w = 1200, h = 440, mu = 0, narrow = 1, col = POS, e = 1, labels = true }) => {
  const N = 140; const sw = 0.42, sn = lerp(0.42, 0.14, narrow);
  const g = (s: number) => Array.from({ length: N + 1 }, (_, i) => { const u = -1 + (2 * i) / N; const z = (u - mu * 0.5) / s; const amp = (0.42 / s) * h * 0.32; return [x + u * w / 2, y - Math.exp(-0.5 * z * z) * Math.min(h, amp)] as const; });
  const breathe = 1 + 0.01 * Math.sin(t * 1.5);
  return <g opacity={c01(e * 2)}>
    <line x1={x - w / 2 - 20} x2={x + w / 2 + 20} y1={y} y2={y} stroke={W(0.4)} strokeWidth={1.3} />
    <line x1={x} x2={x} y1={y + 10} y2={y - h - 10} stroke={W(0.5)} strokeWidth={1.3} strokeDasharray="4 7" />
    {labels && <Lb x={x} y={y - h - 26} s="break-even" size={28} c={W(0.7)} />}
    <path d={path(g(sw))} fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={2} />
    <g transform={`translate(0,${y * (1 - breathe)}) scale(1,${breathe})`}><Glow d={path(g(sn))} c={col} sw={2.6} e={e} /></g>
  </g>;
};

/** A dynamic LINK between two elements: a thin line that draws from A to B (e = 0..1) with particles flowing along it (the value "travelling").
 *  Use it to connect a chart to its counter, a rule to its consequence, a firm to its result. curve = sideways bow in px. */
export const Link: React.FC<{ t: number; a: readonly [number, number]; b: readonly [number, number]; e?: number; c?: string; curve?: number; dots?: number; o?: number }> =
  ({ t, a, b, e = 1, c = W(0.7), curve = 0, dots = 4, o = 1 }) => {
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; const dx = b[0] - a[0], dy = b[1] - a[1]; const L = Math.hypot(dx, dy) || 1;
  const cx = mx - (dy / L) * curve, cy = my + (dx / L) * curve; const d = `M${a[0]},${a[1]} Q${cx},${cy} ${b[0]},${b[1]}`;
  const q = (u: number) => [(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * cx + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * cy + u * u * b[1]] as const;
  return <g opacity={o}>{dr(d, e, c, 1.6, { strokeOpacity: 0.8 })}
    {e >= 1 && Array.from({ length: dots }, (_, i) => { const u = ((t * 0.55 + i / dots) % 1); const p = q(u); return <circle key={i} cx={p[0]} cy={p[1]} r={3.5} fill={c} opacity={Math.sin(u * Math.PI)} />; })}
  </g>;
};
