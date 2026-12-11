// NEWS830 v1 — shared motifs (orchestrator-owned; act agents import, never edit; copy under a new name into your figs file for variants).
// Style: thin luminous line art (1.5–3 px). POS (mint) = an edge / the second read / gains, NEG (coral) = losses / the headline rush, GOLD = the release moment (8:30 / 2:00),
// TEAL = rates & currencies, LILAC = luck tests, white = neutral. No CSS filter and no SVG <filter> anywhere. Glow = stacked strokes.
// NO INVENTED DATA: only SRC/EXT/narration numbers; unknown paths dashed neutral or omitted.
import React from "react";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, fmtN, Pulse, Link, Fly, GA, arc, Strike, POS, NEG, C, display, MINUS, money, pct, xr, XMeter, MinuteRing, Slots } from "../trump/motifs";
export { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, fmtN, Pulse, Link, Fly, GA, arc, Strike, POS, NEG, C, display, MINUS, money, pct, xr, XMeter, MinuteRing, Slots };
export { LuckDial } from "../congress/motifs";

/** colour by sign: mint up, coral down, white zero. */
export const vc = (v: number) => (v > 0 ? POS : v < 0 ? NEG : "#fff");
/** signed money: sm(-24765) = "−$24,765", sm(22795) = "+$22,795". */
export const sm = (v: number) => money(v, "+");

/** TO-SCALE bars around a zero line (money or %). items = [{k, v, c?}], `fmt` prints the value (default sm → "+$22,795"), `scale` px per unit,
 *  `land[i]` = time bar i grows (0.55 s), value ≥ 48 px at the bar end, label 30 px on the other side of the axis. `hl` dims the others to 40 %.
 *  `base` = axis label (e.g. "$0", "coin 50%"), `baseC` its colour. Every value sourced; never pass an illustrative one. */
export const ZeroBars: React.FC<{ t: number; items: { k: string; v: number; c?: string }[]; land: number[]; x?: number; y0?: number; gap?: number; bw?: number; scale: number; hl?: number;
  fmt?: (v: number) => string; base?: string; baseC?: string; size?: number; o?: number; ref?: number }> =
  ({ t, items, land, x = 960, y0 = 560, gap = 320, bw = 130, scale, hl, fmt = sm, base = "$0", baseC = W(0.7), size = 64, o = 1, ref = 0 }) => {
  const n = items.length; const x0 = x - ((n - 1) * gap) / 2;
  return <g opacity={o}>
    <line x1={x0 - gap / 2 - 30} x2={x0 + (n - 1) * gap + gap / 2 + 30} y1={y0} y2={y0} stroke={baseC} strokeWidth={2} />
    <Lb x={x0 - gap / 2 - 40} y={y0 + 10} s={base} size={28} c={baseC} a="end" />
    {items.map((it, i) => { const g = rp(t, land[i] ?? 0, 0.55, EZ); if (t < (land[i] ?? 0) - 0.05) return null; const cx = x0 + i * gap; const d = (it.v - ref) * g; const hh = Math.abs(d) * scale;
      const col = it.c ?? vc(it.v - ref); const dim = hl === undefined || hl === i ? 1 : 0.4; const up = d >= 0; const ty = up ? y0 - hh - 26 : y0 + hh + size * 0.85;
      return <g key={i} opacity={dim}>
        <rect x={cx - bw / 2} y={up ? y0 - hh : y0} width={bw} height={Math.max(1, hh)} fill={col} fillOpacity={0.16} stroke={col} strokeWidth={2.4} rx={4} />
        <rect x={cx - bw / 2 + 8} y={up ? y0 - hh : y0 + hh - 3} width={bw - 16} height={3} fill={col} opacity={0.5 + 0.5 * Math.sin(t * 4 + i)} />
        <Big x={cx} y={ty} s={g >= 1 ? fmt(it.v) : fmt(Math.round(ref + d))} size={size} c={col} />
        <Lb x={cx} y={up ? y0 + 48 : y0 - 22} s={it.k} size={30} c={W(0.8)} />
      </g>; })}
  </g>;
};

/** THE CLOCK — the market clock from 8:00 to 10:00 (120 ticks, one per minute) or any 2-hour window (`h0` = first hour, e.g. 13 for the Fed 2:00 pm).
 *  marks = [{m: minutes after h0:00, k: label, c}] → a long tick + label outside the ring (8:30 release = GOLD, 9:30 open = POS by convention).
 *  arcs = [{a, b, c, e}] → coloured arcs between minute a and b (e = draw-on 0..1), e.g. first read 30→35 (NEG), hold 35→90 (POS).
 *  `hand` = minute the sweep hand points to (animate it yourself), `time` shows the clock text in the centre ("8:30"). */
export const Clock: React.FC<{ t: number; x?: number; y?: number; r?: number; e?: number; h0?: number; marks?: { m: number; k: string; c?: string }[]; arcs?: { a: number; b: number; c: string; e?: number; w?: number }[];
  hand?: number; time?: boolean; size?: number; o?: number }> =
  ({ t, x = 960, y = 480, r = 280, e = 1, h0 = 8, marks = [], arcs = [], hand, time = true, size = 110, o = 1 }) => {
  const A = (m: number) => -Math.PI / 2 + (m / 120) * Math.PI * 2; const P = (m: number, rr: number) => [x + Math.cos(A(m)) * rr, y + Math.sin(A(m)) * rr] as const;
  const ee = c01(e); const hm = hand ?? 0; const [hx, hy] = P(hm, r * 0.86);
  const hh = h0 + Math.floor(hm / 60), mm = Math.floor(hm % 60); const lab = `${((hh - 1) % 12) + 1}:${String(mm).padStart(2, "0")}`;
  return <g opacity={o * c01(ee * 2)}>
    <TickRing x={x} y={y} r={r} t={t} n={120} major={15} c={W(0.35)} spin={0} e={ee} />
    <circle cx={x} cy={y} r={r * 0.72 + 3 * Math.sin(t * 2)} fill="none" stroke={W(0.12)} strokeWidth={1.2} strokeDasharray="2 9" />
    {[0, 60].map((m) => { const [lx, ly] = P(m, r - 40); return <text key={m} x={lx} y={ly + 10} textAnchor="middle" fill={W(0.45)} fontFamily={display} fontSize={28}>{`${((h0 + m / 60 - 1) % 12) + 1}:00`}</text>; })}
    {arcs.map((a, i) => { const k = c01(a.e ?? 1); if (k <= 0) return null; return <g key={i}>
      <path d={arc(x, y, r + 16, a.a / 120, (a.a + (a.b - a.a) * k) / 120)} fill="none" stroke={a.c} strokeWidth={a.w ?? 7} strokeLinecap="round" />
      <path d={arc(x, y, r + 16, a.a / 120, (a.a + (a.b - a.a) * k) / 120)} fill="none" stroke={a.c} strokeOpacity={0.16} strokeWidth={(a.w ?? 7) * 3} /></g>; })}
    {marks.map((mk, i) => { const [a1, b1] = P(mk.m, r - 6), [a2, b2] = P(mk.m, r + 44); const [lx, ly] = P(mk.m, r + 92); const col = mk.c ?? "#fff";
      return <g key={i} opacity={c01(ee * 3 - 1)}><line x1={a1} y1={b1} x2={a2} y2={b2} stroke={col} strokeWidth={3.5} strokeLinecap="round" />
        <circle cx={a2} cy={b2} r={7 + 2 * Math.sin(t * 4 + i)} fill={col} />
        <text x={lx} y={ly + 12} textAnchor="middle" fill={col} fontFamily={display} fontSize={34} fontWeight={500}>{mk.k}</text></g>; })}
    {hand !== undefined && <><line x1={x} y1={y} x2={hx} y2={hy} stroke="#fff" strokeWidth={3} strokeLinecap="round" /><line x1={x} y1={y} x2={hx} y2={hy} stroke="#fff" strokeOpacity={0.14} strokeWidth={11} strokeLinecap="round" />
      <circle cx={hx} cy={hy} r={8} fill="#fff" /></>}
    <circle cx={x} cy={y} r={10} fill={GOLD} />
    {time && hand !== undefined && <text x={x} y={y + size * 0.36 + 70} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={size} fontWeight={300} letterSpacing="-0.02em">{lab}</text>}
  </g>;
};

/** A news artifact as a thin-line card (paper / headline): `head` small caps line (venue · date), `title` ≤ ~8 words per line ("|" breaks), optional `num` big value
 *  on the right in `c`. e = 0..1 entrance (slide up + draw). Never a screenshot. */
export const NewsCard: React.FC<{ t: number; x: number; y: number; w?: number; head: string; title: string; num?: string; c?: string; e?: number; size?: number; numSize?: number }> =
  ({ t, x, y, w = 980, head, title, num, c = POS, e = 1, size = 46, numSize = 92 }) => {
  const lines = title.split("|"); const h = 120 + lines.length * size * 1.2; const ee = c01(e);
  return <g opacity={c01(ee * 2)} transform={`translate(${x - w / 2},${y - h / 2 + (1 - ee) * 40})`}>
    <rect x={0} y={0} width={w} height={h} rx={22} fill="rgba(4,9,13,0.74)" stroke={W(0.5)} strokeWidth={2} />
    <path d={`M22,0 H${22 + (w - 44) * ee}`} stroke={c} strokeWidth={3} />
    <rect x={-7} y={-7} width={w + 14} height={h + 14} rx={27} fill="none" stroke={c} strokeOpacity={0.07 + 0.05 * Math.sin(t * 3)} strokeWidth={8} />
    <text x={36} y={58} fill={c} fontFamily={display} fontSize={28} letterSpacing="0.08em">{head.toUpperCase()}</text>
    {lines.map((ln, i) => <text key={i} x={36} y={110 + (i + 0.6) * size * 1.2} fill="#fff" fontFamily={display} fontSize={size} fontWeight={500}>{ln}</text>)}
    {num && <text x={w - 36} y={h - 34} textAnchor="end" fill={c} fontFamily={display} fontSize={numSize} fontWeight={500} opacity={rp(t, 0.3, 0.4)}>{num}</text>}
  </g>;
};

/** Two reads of the same news (THE ANSWER device): two concentric rings — inner GOLD "headline" (fast, small), outer POS "report" (slow, large); `flip` 0..1 makes the outer
 *  arrow point the other way (the second read disagrees). Decorative/schematic: never carries numbers itself. */
export const TwoReads: React.FC<{ t: number; x?: number; y?: number; r?: number; e?: number; flip?: number; o?: number; labels?: boolean }> =
  ({ t, x = 960, y = 470, r = 230, e = 1, flip = 0, o = 1, labels = true }) => {
  const ee = c01(e); const a1 = (t * 1.6) % (Math.PI * 2), a2 = (t * 0.35) % (Math.PI * 2); const f = c01(flip);
  const arrow = (rr: number, a: number, col: string, dir: number) => { const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr; const tx = -Math.sin(a) * dir, ty = Math.cos(a) * dir;
    return <g><circle cx={px} cy={py} r={10} fill={col} /><path d={`M${px + tx * 26},${py + ty * 26} L${px - ty * 12},${py + tx * 12} M${px + tx * 26},${py + ty * 26} L${px + ty * 12},${py - tx * 12}`} stroke={col} strokeWidth={3} strokeLinecap="round" /></g>; };
  return <g opacity={o * c01(ee * 2)}>
    <circle cx={x} cy={y} r={r * 0.45} fill="none" stroke={GOLD} strokeOpacity={0.6} strokeWidth={2} strokeDasharray="3 6" />
    <circle cx={x} cy={y} r={r} fill="none" stroke={POS} strokeOpacity={0.6} strokeWidth={2.4} />
    {arrow(r * 0.45, a1, GOLD, 1)}
    {arrow(r, f > 0.5 ? -a2 : a2, POS, f > 0.5 ? -1 : 1)}
    {labels && <><Lb x={x} y={y + 12} s="headline" size={30} c={GOLD} /><Lb x={x} y={y + r + 56} s="the report" size={32} c={POS} /></>}
  </g>;
};
