// DAYTRADE v1 — shared motifs (orchestrator-owned; act agents import, never edit; copy under a new name into your figs file for variants).
// Style: thin luminous line art (1.5–3 px). POS (mint) = the rectangle / profit / the hero, NEG (coral) = losses / costs / the graveyard (NEVER in 01–02),
// GOLD = the never-seen years (2024–2026, out-of-sample), white = the years used to choose settings (2020–2023), TEAL = external artifacts (papers, news), LILAC = version two.
// No CSS filter and no SVG <filter> anywhere. Glow = stacked strokes. NO INVENTED DATA: only SRC/EXT/narration numbers; never draw a price path or equity curve as if it were data.
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, fmtN, Pulse, Link, Fly, GA, arc, Strike } from "../poly/motifs";
import { MINUS } from "./data";
export { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, fmtN, Pulse, Link, Fly, GA, arc, Strike, POS, NEG, C, display, MINUS };

/** Money: money(-848780) = "−$848,780", money(96825, "+") = "+$96,825". Percent: pc(89) = "89%". */
export const money = (v: number, plus = "") => `${v < 0 ? MINUS : plus}$${Math.abs(v).toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
export const pc = (v: number, d?: number) => `${d === undefined ? String(v) : v.toFixed(d)}%`;

/** A rolling money counter that lands EXACTLY on `v` (from `at` over `d`) and holds. Big Geist light digits, tabular. `plus` = "+" for positives. */
export const MoneyCount: React.FC<{ t: number; x: number; y: number; v: number; at?: number; d?: number; size?: number; c?: string; plus?: string; a?: "start" | "middle" | "end"; o?: number }> =
  ({ t, x, y, v, at = 0, d = 1.2, size = 120, c = "#fff", plus = "+", a = "middle", o = 1 }) => {
  const cur = Math.round(count(t, at, d, v)); const e = rp(t, at, 0.3);
  return <text x={x} y={y} textAnchor={a} fill={c} opacity={o * e} fontFamily={display} fontSize={size} fontWeight={300} letterSpacing="-0.02em" style={{ fontVariantNumeric: "tabular-nums" }}>{money(cur, plus)}</text>;
};

/** THE HERO — the rectangle on one trading day (a GLYPH, never price data). A time axis 9:30 → 4:00 PM (x..x+w, ticks every 30 min), the first 30 minutes shaded,
 *  the box (9:30–10:00) between a high and a low level (schematic heights), dashed extensions of both levels to the close.
 *  Beats (local s): `at` axis+box draw, `ext` level extensions, `brk` the breakout arrow (dir "up" mint / "down" white), `stp` the stop line on the other side of the box
 *  (white dashed when `cool`, coral otherwise), `hold` a bracket "hold → 4:00" along the top. Labels ≥ 28 px. */
export const OrbBox: React.FC<{ t: number; x?: number; y?: number; w?: number; h?: number; at?: number; ext?: number; brk?: number; stp?: number; hold?: number; dir?: "up" | "down"; cool?: boolean; lab?: boolean; e?: number; o?: number }> =
  ({ t, x = 260, y = 300, w = 1400, h = 300, at = 0, ext, brk, stp, hold, dir = "up", cool, lab = true, e = 1, o = 1 }) => {
  const H = 13; // 30-min slots from 9:30 to 16:00 = 13
  const X = (k: number) => x + (k / H) * w; const g = rp(t, at, 0.9, EZ); const gb = rp(t, at + 0.35, 0.7, EZ);
  const top = y + h * 0.32, bot = y + h * 0.68; const bx1 = X(0), bx2 = X(1);
  const ge = ext === undefined ? 0 : rp(t, ext, 1.0, EIO); const gk = brk === undefined ? 0 : rp(t, brk, 0.6, EZ); const gs = stp === undefined ? 0 : rp(t, stp, 0.5, EZ); const gh = hold === undefined ? 0 : rp(t, hold, 1.2, EIO);
  const sc = cool ? "#fff" : NEG; const up = dir === "up"; const breath = 0.5 + 0.5 * Math.sin(t * 2.4);
  const times = ["9:30", "10:00", "", "11:00", "", "12:00", "", "1:00", "", "2:00", "", "3:00", "", "4:00"];
  return <g opacity={o * c01(e * 2)}>
    <line x1={x} x2={x + w * g} y1={y + h} y2={y + h} stroke={W(0.6)} strokeWidth={2} />
    {times.map((s, k) => <g key={k} opacity={c01(g * 1.3 - k / (H + 1))}>
      <line x1={X(k)} x2={X(k)} y1={y + h - (s ? 14 : 8)} y2={y + h + (s ? 14 : 8)} stroke={W(s ? 0.6 : 0.3)} strokeWidth={s ? 2 : 1.2} />
      {lab && s && <text x={X(k)} y={y + h + 50} textAnchor="middle" fill={k <= 1 ? "#fff" : W(0.55)} fontFamily={display} fontSize={28}>{s}</text>}
    </g>)}
    <rect x={bx1} y={y} width={(bx2 - bx1) * g} height={h} fill={W(0.05 + 0.03 * breath)} />
    <rect x={bx1} y={top} width={(bx2 - bx1)} height={bot - top} fill={POS} fillOpacity={0.08 * gb} stroke="#fff" strokeWidth={2.8} strokeDasharray={1200} strokeDashoffset={1200 * (1 - gb)} />
    {[top, bot].map((yy, i) => <line key={i} x1={bx2} x2={lerp(bx2, X(H), ge)} y1={yy} y2={yy} stroke={W(0.45)} strokeWidth={1.6} strokeDasharray="8 8" />)}
    {lab && <g opacity={gb}><Lb x={bx1 - 18} y={top + 10} s="high" size={28} a="end" c={W(0.8)} /><Lb x={bx1 - 18} y={bot + 10} s="low" size={28} a="end" c={W(0.8)} /></g>}
    {gk > 0 && (() => { const x0 = X(1.4), y0 = up ? top : bot, x1 = X(2.6), y1 = up ? top - h * 0.28 : bot + h * 0.28; const xe = lerp(x0, x1, gk), ye = lerp(y0, y1, gk); const c = up ? POS : "#fff";
      return <g><line x1={x0} y1={y0} x2={xe} y2={ye} stroke={c} strokeWidth={3.4} strokeLinecap="round" /><line x1={x0} y1={y0} x2={xe} y2={ye} stroke={c} strokeOpacity={0.15} strokeWidth={14} />
        <circle cx={xe} cy={ye} r={8} fill={c} /><circle cx={x0} cy={y0} r={10 + 30 * gk} fill="none" stroke={c} strokeOpacity={0.5 * (1 - gk)} strokeWidth={2} />
        {lab && <Pill x={x1 + 70} y={y1 - 8} s={up ? "buy" : "sell"} o={gk} size={30} bg={up ? POS : undefined} />}</g>; })()}
    {gs > 0 && (() => { const ys = up ? bot : top; return <g opacity={gs}><line x1={X(1)} x2={lerp(X(1), X(H), gs)} y1={ys} y2={ys} stroke={sc} strokeWidth={2.6} strokeDasharray={cool ? "10 8" : undefined} />
      {lab && <Lb x={X(H) + 16} y={ys + 10} s="stop" size={30} c={sc} />}</g>; })()}
    {gh > 0 && <g><line x1={X(1)} x2={lerp(X(1), X(H), gh)} y1={y - 40} y2={y - 40} stroke={W(0.7)} strokeWidth={2} />
      <line x1={X(1)} x2={X(1)} y1={y - 52} y2={y - 28} stroke={W(0.7)} strokeWidth={2} />
      {gh > 0.98 && <line x1={X(H)} x2={X(H)} y1={y - 52} y2={y - 28} stroke={W(0.7)} strokeWidth={2} />}
      {lab && <Pill x={(X(1) + X(H)) / 2} y={y - 48} s="hold until 4:00" o={c01(gh * 2)} size={30} />}</g>}
  </g>;
};

/** THE FIELD — 1,000 settings as a 40×25 lattice of small squares (one square per setting; decorative positions, exact COUNTS only).
 *  Squares appear staggered from `at` over `d`. `lit` = how many land in colour `c` (spread evenly, exact count), from `litAt`. `hi` = index of one highlighted square (ring + pulse) from `hiAt`.
 *  `dim` (0..1) fades the unlit squares (e.g. the graveyard). First minute: neutral colours only. */
export const Grid1000: React.FC<{ t: number; x?: number; y?: number; cell?: number; at?: number; d?: number; lit?: number; litAt?: number; c?: string; hi?: number; hiAt?: number; hiC?: string; dim?: number; e?: number; o?: number }> =
  ({ t, x = 560, y = 180, cell = 20, at = 0, d = 1.4, lit = 0, litAt = 0, c = POS, hi, hiAt = 0, hiC = POS, dim = 0, e = 1, o = 1 }) => {
  const N = 1000, cols = 40; const isLit = (i: number) => lit > 0 && Math.floor((i + 1) * lit / N) > Math.floor(i * lit / N);
  return <g opacity={o * c01(e * 2)}>
    {Array.from({ length: N }, (_, i) => { const cx = x + (i % cols) * cell, cy = y + Math.floor(i / cols) * cell; const f = rp(t, at + ((i * 7919) % N) / N * d, 0.3);
      const L = isLit(i) ? rp(t, litAt + (i / N) * 0.8, 0.3) : 0; const tw = 0.06 * Math.sin(t * 1.7 + i * 0.37);
      return <rect key={i} x={cx + 2} y={cy + 2} width={cell - 4} height={cell - 4} fill={L > 0 ? c : "#fff"} fillOpacity={L > 0 ? 0.25 + 0.65 * L : (0.16 + tw) * (1 - dim * 0.7) * f} opacity={f} />; })}
    {hi !== undefined && t >= hiAt && (() => { const cx = x + (hi % cols) * cell + cell / 2, cy = y + Math.floor(hi / cols) * cell + cell / 2; const g = rp(t, hiAt, 0.5, EZ);
      return <g><rect x={cx - cell / 2} y={cy - cell / 2} width={cell} height={cell} fill={hiC} opacity={g} />
        {[0, 1, 2].map((k) => { const ph = ((t - hiAt) * 0.7 + k / 3) % 1; return <circle key={k} cx={cx} cy={cy} r={cell * (1 + ph * 5)} fill="none" stroke={hiC} strokeOpacity={0.6 * (1 - ph) * g} strokeWidth={2} />; })}</g>; })()}
  </g>;
};

/** THE ARENA — the nine strategies as nine rings on a circle (names ≥ 28 px). `on` = entrance time per ring (local s). `dead[i]` = time ring i dies (coral cross, dims).
 *  `win` = index of the survivor (mint, pulses) from `winAt`. `cool` (first minute) = everything neutral white/mint, no crosses. Names from SRC.grave.names (index 8 = Opening range breakout). */
export const Arena9: React.FC<{ t: number; names: string[]; x?: number; y?: number; R?: number; r?: number; on?: number[]; dead?: (number | undefined)[]; win?: number; winAt?: number; cool?: boolean; e?: number; o?: number; focus?: number }> =
  ({ t, names, x = 960, y = 470, R = 330, r = 56, on, dead = [], win, winAt = 0, cool, e = 1, o = 1, focus }) => {
  return <g opacity={o * c01(e * 2)}>
    <circle cx={x} cy={y} r={R} fill="none" stroke={W(0.14)} strokeWidth={1.2} strokeDasharray="2 8" transform={`rotate(${t * 4} ${x} ${y})`} />
    {names.map((n, i) => { const a = -Math.PI / 2 + (i / names.length) * Math.PI * 2; const px = x + Math.cos(a) * R, py = y + Math.sin(a) * R;
      const g = rp(t, on ? on[i] ?? 0 : i * 0.08, 0.5, EZ); const dt = dead[i]; const dd = !cool && dt !== undefined ? rp(t, dt, 0.4, EIO) : 0; const w = win === i ? rp(t, winAt, 0.6, EZ) : 0;
      const col = w > 0 ? POS : dd > 0 ? NEG : "#fff"; const fo = focus === undefined || focus === i ? 1 : 0.35; const right = Math.cos(a) >= -0.01;
      return <g key={n} opacity={g * fo * (1 - 0.55 * dd)} transform={`translate(${px},${py}) scale(${0.7 + 0.3 * g})`}>
        <circle r={r} fill="rgba(4,9,13,0.55)" stroke={col} strokeWidth={w > 0 ? 3.2 : 2} />
        <circle r={r * 0.62} fill="none" stroke={col} strokeOpacity={0.4} strokeWidth={1.2} strokeDasharray="3 5" transform={`rotate(${t * (20 + i * 3)})`} />
        {w > 0 && [0, 1].map((k) => { const ph = ((t - winAt) * 0.6 + k / 2) % 1; return <circle key={k} r={r + ph * 70} fill="none" stroke={POS} strokeOpacity={0.5 * (1 - ph) * w} strokeWidth={2} />; })}
        {dd > 0 && <g stroke={NEG} strokeWidth={3} strokeLinecap="round"><line x1={-r * 0.45 * dd} y1={-r * 0.45 * dd} x2={r * 0.45 * dd} y2={r * 0.45 * dd} /><line x1={r * 0.45 * dd} y1={-r * 0.45 * dd} x2={-r * 0.45 * dd} y2={r * 0.45 * dd} /></g>}
        <text x={right ? r + 18 : -r - 18} y={10} textAnchor={right ? "start" : "end"} fill={w > 0 ? POS : W(0.85)} fontFamily={display} fontSize={30}>{n}</text>
      </g>; })}
  </g>;
};

/** THE EXAM — the 2020–2026 timeline split at 2024: 2020–2023 "settings chosen here" (white) | 2024–2026 "never seen" (GOLD). `frz` = time the FROZEN lock snaps onto the split.
 *  `at` draws the axis; `l` / `r` light the two halves. Years labelled ≥ 28 px. */
export const SplitYears: React.FC<{ t: number; x?: number; y?: number; w?: number; at?: number; l?: number; r?: number; frz?: number; e?: number; o?: number; labL?: string; labR?: string }> =
  ({ t, x = 260, y = 560, w = 1400, at = 0, l, r, frz, e = 1, o = 1, labL = "settings chosen", labR = "never seen" }) => {
  const yrs = [2020, 2021, 2022, 2023, 2024, 2025, 2026]; const X = (k: number) => x + (k / 7) * w; const g = rp(t, at, 0.9, EZ);
  const gl = l === undefined ? 0 : rp(t, l, 0.6, EZ), gr = r === undefined ? 0 : rp(t, r, 0.6, EZ), gf = frz === undefined ? 0 : rp(t, frz, 0.45, EZ);
  return <g opacity={o * c01(e * 2)}>
    <rect x={X(0)} y={y - 40} width={(X(4) - X(0)) * gl} height={80} fill="#fff" fillOpacity={0.10} stroke="#fff" strokeOpacity={0.7 * gl} strokeWidth={2} />
    <rect x={X(4)} y={y - 40} width={(X(7) - X(4)) * gr} height={80} fill={GOLD} fillOpacity={0.14} stroke={GOLD} strokeOpacity={0.8 * gr} strokeWidth={2} />
    <line x1={x} x2={x + w * g} y1={y + 40} y2={y + 40} stroke={W(0.6)} strokeWidth={2} />
    {yrs.map((v, k) => <g key={v} opacity={c01(g * 1.4 - k / 8)}><line x1={X(k)} x2={X(k)} y1={y + 30} y2={y + 52} stroke={W(0.6)} strokeWidth={2} />
      <text x={X(k + 0.5)} y={y + 96} textAnchor="middle" fill={k >= 4 ? GOLD : W(0.8)} fontFamily={display} fontSize={32}>{v}</text></g>)}
    {gl > 0 && <Lb x={(X(0) + X(4)) / 2} y={y + 12} s={labL} size={32} a="middle" c="#fff" o={gl} />}
    {gr > 0 && <Lb x={(X(4) + X(7)) / 2} y={y + 12} s={labR} size={32} a="middle" c={GOLD} o={gr} />}
    {gf > 0 && <g transform={`translate(${X(4)},${y - 120}) scale(${lerp(1.6, 1, gf)})`} opacity={gf}>
      <line x1={0} x2={0} y1={40} y2={160} stroke={W(0.8)} strokeWidth={2.4} strokeDasharray="6 6" />
      <rect x={-26} y={-6} width={52} height={42} rx={6} fill="rgba(4,9,13,0.8)" stroke="#fff" strokeWidth={2.6} />
      <path d="M-15,-6 V-22 A15,15 0 0 1 15,-22 V-6" fill="none" stroke="#fff" strokeWidth={2.6} />
      <Pill x={0} y={-62} s="FROZEN" size={30} /></g>}
  </g>;
};

/** SIGNED BARS — horizontal bars TO SCALE from a zero axis at `x0` (px per $ = `k`). Each bar {v, s (label), at}: grows from 0 over 0.8 s, mint if v > 0 else coral
 *  (pass `col` to override, e.g. "#fff" in the first minute), its money value counts and lands exactly at the bar end. Rows at y + i*gap. */
export const SignedBars: React.FC<{ t: number; bars: { v: number; s: string; at: number; col?: string }[]; x0?: number; y?: number; gap?: number; k?: number; e?: number; o?: number; size?: number }> =
  ({ t, bars, x0 = 960, y = 360, gap = 170, k = 0.0007, e = 1, o = 1, size = 56 }) => {
  return <g opacity={o * c01(e * 2)}>
    <line x1={x0} x2={x0} y1={y - 80} y2={y + (bars.length - 1) * gap + 80} stroke={W(0.6)} strokeWidth={2} />
    <text x={x0} y={y - 96} textAnchor="middle" fill={W(0.5)} fontFamily={display} fontSize={28}>$0</text>
    {bars.map((b, i) => { const g = rp(t, b.at, 0.8, EZ); const c = b.col ?? (b.v > 0 ? POS : NEG); const len = Math.abs(b.v) * k * g; const yy = y + i * gap; const right = b.v > 0;
      const xe = right ? x0 + len : x0 - len; const cur = Math.round(count(t, b.at, 0.8, b.v));
      return <g key={i} opacity={rp(t, b.at, 0.25)}>
        <rect x={right ? x0 : xe} y={yy - 26} width={len} height={52} fill={c} fillOpacity={0.22} stroke={c} strokeWidth={2.4} />
        <text x={right ? x0 - 24 : x0 + 24} y={yy + 10} textAnchor={right ? "end" : "start"} fill={W(0.75)} fontFamily={display} fontSize={30}>{b.s}</text>
        <text x={right ? xe + 20 : xe - 20} y={yy + size * 0.36} textAnchor={right ? "start" : "end"} fill={c} fontFamily={display} fontSize={size} fontWeight={300} style={{ fontVariantNumeric: "tabular-nums" }}>{money(cur, "+")}</text>
      </g>; })}
  </g>;
};

/** YEAR SLOTS — 7 slots 2020…2026 (sizes UNKNOWN: frame-approximate, never drawn to scale). `on[i]` = light time per year; years in `up` get a mint rising tick + check, the others
 *  stay a dashed neutral outline (no sign colour, no value). */
export const YearSlots: React.FC<{ t: number; up: number[]; on: number[]; x?: number; y?: number; w?: number; e?: number; o?: number }> =
  ({ t, up, on, x = 360, y = 560, w = 1200, e = 1, o = 1 }) => {
  const yrs = [2020, 2021, 2022, 2023, 2024, 2025, 2026]; const step = w / 7;
  return <g opacity={o * c01(e * 2)}>
    <line x1={x} x2={x + w} y1={y} y2={y} stroke={W(0.5)} strokeWidth={2} />
    {yrs.map((v, i) => { const g = rp(t, on[i] ?? 0, 0.5, EZ); const isUp = up.includes(v); const cx = x + step * (i + 0.5);
      return <g key={v}>
        <rect x={cx - step * 0.32} y={y - 200} width={step * 0.64} height={200} fill={isUp ? POS : "none"} fillOpacity={isUp ? 0.1 * g : 0} stroke={isUp ? POS : W(0.35)} strokeOpacity={isUp ? g : 0.6} strokeWidth={isUp ? 2.4 : 1.4} strokeDasharray={isUp ? undefined : "6 7"} />
        {isUp && g > 0 && <g transform={`translate(${cx},${y - 100}) scale(${g})`}><circle r={30} fill={POS} /><path d="M-13,1 L-3,11 L14,-9" fill="none" stroke="#0A0A0A" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>}
        <text x={cx} y={y + 50} textAnchor="middle" fill={isUp && g > 0.5 ? "#fff" : W(0.5)} fontFamily={display} fontSize={32}>{v}</text>
      </g>; })}
  </g>;
};
