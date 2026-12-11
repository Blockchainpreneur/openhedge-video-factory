// LEGENDS v1 — shared motifs (orchestrator-owned; act agents import, never edit; copy under a new name for variants).
// Style: thin luminous line art (1.5–3 px), POS (mint) / NEG (coral) accents, white pills, negative space. Glow = stacked strokes INSIDE the svg (no CSS filters).
// NO INVENTED DATA: every printed number comes from SRC (data.ts) or the narration. Unknown values = dashed/neutral, never a guessed bar.
import React from "react";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display } from "../bots/motifs";
import { SRC } from "./data";

export { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display };

/** "1.0" style percent with true minus. */
export const pct = (v: number, d = 1, plus = false) => `${v < 0 ? "−" : plus && v > 0 ? "+" : ""}${Math.abs(v).toFixed(d)}%`;
export const MINUS = "−";

/** THE FIELD — the 25 legends as 25 small tick-rings on one orbit (index = SRC.names order).
 *  col(i) → colour (default faint white); hl = index drawn big + glowing; labels = show surnames (only when the colouring is sourced);
 *  e = appear 0..1 (staggered); spin = slow orbit rotation (deg/s); o = opacity; dim = opacity for non-highlighted nodes.
 *  `gone` = indices drawn as an empty dashed ring (no data / stopped filing). Pass `lines` to draw links from nodes to a point (e = progress). */
export const legendPos = (i: number, x = 960, y = 470, R = 330, t = 0, spin = 2) => { const a = -Math.PI / 2 + (i / 25) * Math.PI * 2 + (t * spin * Math.PI) / 180; return { x: x + Math.cos(a) * R, y: y + Math.sin(a) * R, a }; };
export const Legends25: React.FC<{ t: number; x?: number; y?: number; R?: number; e?: number; col?: (i: number) => string | undefined; hl?: number; labels?: boolean; spin?: number; o?: number; dim?: number; gone?: number[]; lines?: { to: [number, number]; e: number; c?: string; idx?: number[] }; node?: number }> =
  ({ t, x = 960, y = 470, R = 330, e = 1, col, hl = -1, labels = false, spin = 2, o = 1, dim = 1, gone = [], lines, node = 22 }) => {
  return <g opacity={o}>
    <circle cx={x} cy={y} r={R} fill="none" stroke={W(0.14)} strokeWidth={1.2} strokeDasharray="2 9" />
    <TickRing x={x} y={y} r={R * 0.42} t={t} n={40} major={4} c={W(0.28)} spin={-3} />
    {lines && SRC.names.map((_, i) => { if (lines.idx && !lines.idx.includes(i)) return null; const p = legendPos(i, x, y, R, t, spin); const c = lines.c ?? col?.(i) ?? W(0.4);
      return <g key={`l${i}`}>{dr(`M${p.x},${p.y} L${lines.to[0]},${lines.to[1]}`, c01(lines.e * 1.3 - i * 0.012), c, 1.3, { strokeOpacity: 0.55 })}</g>; })}
    {SRC.names.map((nm, i) => { const p = legendPos(i, x, y, R, t, spin); const ap = c01(e * 1.6 - (i / 25) * 0.6); if (ap <= 0) return null;
      const c = col?.(i) ?? W(0.7); const big = i === hl; const isGone = gone.includes(i); const r = (big ? node * 1.9 : node) * (0.6 + 0.4 * ap);
      const op = big ? 1 : hl >= 0 ? dim : 1;
      return <g key={i} opacity={ap * op}>
        {big && [0, 1].map((j) => { const ph = (t * 0.7 + j / 2) % 1; return <circle key={j} cx={p.x} cy={p.y} r={r + 8 + ph * 46} fill="none" stroke={c} strokeOpacity={0.4 * (1 - ph)} strokeWidth={1.5} />; })}
        <circle cx={p.x} cy={p.y} r={r} fill="rgba(4,9,13,0.7)" stroke={c} strokeWidth={big ? 3 : 1.8} strokeDasharray={isGone ? "4 6" : undefined} />
        {!isGone && <circle cx={p.x} cy={p.y} r={big ? 7 : 3.6} fill={c} />}
        {Array.from({ length: 8 }, (_, k) => { const a = (k / 8) * Math.PI * 2 + t * 0.8; return <line key={k} x1={p.x + Math.cos(a) * (r + 3)} y1={p.y + Math.sin(a) * (r + 3)} x2={p.x + Math.cos(a) * (r + 8)} y2={p.y + Math.sin(a) * (r + 8)} stroke={c} strokeOpacity={0.5} strokeWidth={1} />; })}
        {labels && <Lb x={x + Math.cos(p.a) * (R + (big ? 92 : 62))} y={y + Math.sin(p.a) * (R + (big ? 92 : 62)) + 9} s={nm} size={big ? 36 : 28} c={big ? "#fff" : W(0.62)} />}
      </g>; })}
  </g>;
};

/** THE VILLAIN — luck, as a thin-line coin that flips (ellipse squash). `flip` = flips per second; `land` (local s) = stops face-on. */
export const Coin: React.FC<{ t: number; x: number; y: number; r?: number; flip?: number; land?: number; c?: string; o?: number; e?: number }> = ({ t, x, y, r = 90, flip = 1.6, land, c = NEG, o = 1, e = 1 }) => {
  const tt = land !== undefined && t > land ? land : t; const ph = Math.cos(tt * flip * Math.PI * 2); const sx = land !== undefined && t > land ? 1 : Math.max(0.06, Math.abs(ph));
  return <g transform={`translate(${x},${y})`} opacity={o * c01(e)}>
    <g transform={`scale(${sx},1)`}>
      <circle r={r} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={2.6} />
      <circle r={r * 0.78} fill="none" stroke={c} strokeWidth={1.2} strokeDasharray="2 5" />
      {Array.from({ length: 36 }, (_, k) => { const a = (k / 36) * Math.PI * 2; return <line key={k} x1={Math.cos(a) * r * 0.86} y1={Math.sin(a) * r * 0.86} x2={Math.cos(a) * r * 0.95} y2={Math.sin(a) * r * 0.95} stroke={c} strokeOpacity={0.6} strokeWidth={1} />; })}
      <text y={r * 0.2} textAnchor="middle" fill={c} fontFamily={display} fontWeight={300} fontSize={r * 0.62} opacity={ph > 0 ? 1 : 0.5}>{ph > 0 ? "H" : "T"}</text>
    </g>
    <ellipse cx={0} cy={r + 26} rx={r * 0.8 * sx + 8} ry={6} fill={c} opacity={0.12} />
  </g>;
};

/** THE HERO — "a fund run by nobody": the index as one calm luminous line (growth of $1). Pure exponential shape (illustrative path);
 *  the printed end value must come from SRC (pass `end`). x0..x1 span, base y, rise = pixel height at the end. */
export const growth = (x0: number, x1: number, y: number, rise: number, n = 80, wob = 0, seed = 3) => { const R = rng(seed);
  return Array.from({ length: n + 1 }, (_, i) => { const u = i / n; return [lerp(x0, x1, u), y - rise * ((Math.exp(2.2 * u) - 1) / (Math.exp(2.2) - 1)) + (wob ? (R() - 0.5) * wob * Math.sin(Math.PI * u) : 0)] as const; }); };
/** Growth line that peaks and falls (e.g. Cathie Wood: up to `peakRise` at `peakU`, then down to `endRise`). Shape only; labels from SRC. */
export const peakPath = (x0: number, x1: number, y: number, peakRise: number, peakU: number, endRise: number, n = 90) =>
  Array.from({ length: n + 1 }, (_, i) => { const u = i / n; const h = u <= peakU ? peakRise * Math.pow(u / peakU, 2.2) : lerp(peakRise, endRise, Math.pow((u - peakU) / (1 - peakU), 0.7)); return [lerp(x0, x1, u), y - h] as const; });
export const IndexLine: React.FC<{ t: number; e?: number; x0?: number; x1?: number; y?: number; rise?: number; label?: string; end?: string; c?: string; o?: number }> =
  ({ t, e = 1, x0 = 260, x1 = 1660, y = 820, rise = 420, label = "S&P 500", end, c = W(0.9), o = 1 }) => {
  const pts = growth(x0, x1, y, rise); const k = Math.max(1, Math.round((pts.length - 1) * c01(e))); const p = pts[k];
  return <g opacity={o}>
    <line x1={x0 - 30} x2={x1 + 40} y1={y} y2={y} stroke={W(0.3)} strokeWidth={1.2} />
    {dr(path(pts), e, c, 2.2)}
    <circle cx={p[0]} cy={p[1]} r={6 + Math.sin(t * 3)} fill={c} />
    <g opacity={c01(e * 2 - 1)}><Pill x={p[0]} y={p[1] - 46} s={label} size={26} />{end && <Lb x={p[0] + 24} y={p[1] + 14} s={end} size={44} c={c} a="start" w={400} />}</g>
  </g>;
};

/** THE 13F — a receipt: thin card with a zig-zag bottom, row ticks (no fake text), "13F" header; `clock` (0..1) sweeps a 45-day ring beside it. */
export const Receipt: React.FC<{ t: number; x: number; y: number; s?: number; e?: number; clock?: number; c?: string; rows?: number; o?: number; stamp?: string; stampE?: number }> =
  ({ t, x, y, s = 1, e = 1, clock, c = "#fff", rows = 9, o = 1, stamp, stampE = 0 }) => {
  const w = 260, h = 340; const zz = Array.from({ length: 13 }, (_, i) => `${w / 2 - (i * w) / 12},${h / 2 + (i % 2 ? 14 : 0)}`).join(" L"); // right → left so Z closes the left edge
  const d = `M${-w / 2},${-h / 2} L${w / 2},${-h / 2} L${w / 2},${h / 2} L${zz} Z`;
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d={d} fill="rgba(4,9,13,0.72)" stroke="none" />
    <Glow d={d} c={c} sw={2} e={e} />
    <text x={-w / 2 + 26} y={-h / 2 + 52} fill={c} fontFamily={display} fontSize={36} fontWeight={400} opacity={c01(e * 2 - 0.6)}>13F</text>
    {Array.from({ length: rows }, (_, i) => { const ry = -h / 2 + 92 + i * 24; const lw = [0.8, 0.55, 0.7, 0.45, 0.62, 0.5, 0.74, 0.4, 0.58][i % 9];
      return <g key={i} opacity={c01(e * 2.2 - 0.8 - i * 0.05)}><line x1={-w / 2 + 26} x2={-w / 2 + 26 + (w - 110) * lw} y1={ry} y2={ry} stroke={W(0.55)} strokeWidth={2} strokeLinecap="round" /><line x1={w / 2 - 66} x2={w / 2 - 26} y1={ry} y2={ry} stroke={W(0.35)} strokeWidth={2} strokeLinecap="round" /></g>; })}
    {clock !== undefined && <g transform={`translate(${w / 2 + 120},${-h / 2 + 80})`}>
      <TickRing x={0} y={0} r={62} t={t} n={45} major={15} c={W(0.5)} spin={0} />
      {(() => { const ck = Math.min(0.999, clock); return dr(`M0,-62 A62,62 0 ${ck > 0.5 ? 1 : 0} 1 ${Math.sin(ck * Math.PI * 2) * 62},${-Math.cos(ck * Math.PI * 2) * 62}`, 1, C.peach, 3); })()}
      <Lb x={0} y={12} s={`${Math.round(45 * clock)}d`} size={34} c={C.peach} />
    </g>}
    {stamp && stampE > 0 && <g transform={`rotate(-12) scale(${lerp(1.4, 1, stampE)})`} opacity={stampE}><rect x={-150} y={-36} width={300} height={72} rx={10} fill="none" stroke={POS} strokeWidth={3} /><Lb x={0} y={13} s={stamp} size={34} c={POS} w={500} /></g>}
  </g>;
};

/** Horizontal %/yr bars with an S&P reference line. rows: {l, v, c?, d? (decimals, default 1: use d:0 for 24 / 29 / 6 / 5)}; negative rows put their label right of the axis; land[i] = local s each bar grows; hl = index emphasised (others dim to 0.45).
 *  scale = px per percentage point. Values come ONLY from SRC. ref = S&P value (dashed vertical line + label). */
export const RateBars: React.FC<{ t: number; rows: { l: string; v: number; c?: string; d?: number }[]; land: number[]; x?: number; y?: number; gap?: number; scale?: number; ref?: { v: number; l: string; at?: number }; hl?: number; size?: number }> =
  ({ t, rows, land, x = 760, y = 300, gap = 110, scale = 26, ref, hl = -1, size = 56 }) => <g>
    <line x1={x} x2={x} y1={y - 70} y2={y + gap * (rows.length - 1) + 50} stroke={W(0.5)} strokeWidth={1.5} />
    {ref && <g opacity={rp(t, ref.at ?? 0, 0.5)}><line x1={x + ref.v * scale} x2={x + ref.v * scale} y1={y - 80} y2={y + gap * (rows.length - 1) + 60} stroke={W(0.75)} strokeWidth={2} strokeDasharray="6 8" />
      <Lb x={x + ref.v * scale} y={y - 96} s={ref.l} size={28} c={W(0.85)} /></g>}
    {rows.map((r, i) => { const e = rp(t, land[i] ?? 0, 0.7, EZ); const c = r.c ?? (ref ? (r.v >= ref.v ? POS : NEG) : r.v >= 0 ? POS : NEG); const yy = y + i * gap; const L = r.v * scale * e; const op = hl < 0 || hl === i ? 1 : 0.45;
      return <g key={i} opacity={c01(e * 3) * op}>
        <Lb x={r.v < 0 ? x + 28 : x - 28} y={yy + 12} s={r.l} size={34} c={W(0.9)} a={r.v < 0 ? "start" : "end"} />
        <rect x={L < 0 ? x + L : x} y={yy - 20} width={Math.abs(L)} height={40} rx={4} fill={c} fillOpacity={0.14} stroke={c} strokeWidth={i === hl ? 3 : 2} />
        <Lb x={L < 0 ? x + L - 22 : x + L + 22} y={yy + 19} s={pct(t >= (land[i] ?? 0) + 0.7 ? r.v : r.v * e, r.d ?? 1)} size={size} c={c} a={L < 0 ? "end" : "start"} w={400} />
      </g>; })}
  </g>;
