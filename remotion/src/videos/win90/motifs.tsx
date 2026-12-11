// WIN90 v1 — shared motifs (orchestrator-owned; act agents import, never edit; copy under a new name into your figs file for variants).
// Style: thin luminous line art (1.5–3 px). POS (mint) = target / win / the hero (the honest number), NEG (coral) = stop / loss / the villain (the candle's hidden order, costs),
// GOLD = break-even (83.3%), LILAC = the coin (random entries), TEAL = the viewer's claim (89–91%).
// No CSS filter and no SVG <filter> anywhere. Glow = stacked strokes. NO INVENTED DATA: only SRC/EXT/narration numbers; never draw price paths as if they were data.
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, fmtN, Pulse, Link, Fly, GA, arc, Strike } from "../poly/motifs";
import { MINUS } from "./data";
export { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, fmtN, Pulse, Link, Fly, GA, arc, Strike, POS, NEG, C, display, MINUS };

/** Percent: pc(81.3) = "81.3%", pc(83, 1) = "83.0%". Signed: sp(-0.6) = "−0.6". */
export const pc = (v: number, d?: number) => `${d === undefined ? String(v) : v.toFixed(d)}%`;
export const sp = (v: number, d = 1) => `${v > 0 ? "+" : v < 0 ? MINUS : ""}${Math.abs(v).toFixed(d)}`;
/** Money: money(-120010) = "−$120,010", money(10, "+") = "+$10". */
export const money = (v: number, plus = "") => `${v < 0 ? MINUS : plus}$${Math.abs(v).toLocaleString("en-US", { maximumFractionDigits: 0 })}`;

/** THE BET — the bracket geometry, to scale. A white entry level at (x..x+w, y). Mint target band `tp` points ABOVE, coral stop band `sl` points BELOW (ppp = px per point).
 *  Bands grow from the level from `at` over `d`. Labels on the right: "+5 pts" / "$10" and "−25 pts" / "$50" (pass lab=false to hide). `cool` = draw the stop band in white (first minute: no coral). */
export const Bracket: React.FC<{ t: number; x?: number; y?: number; w?: number; ppp?: number; tp?: number; sl?: number; at?: number; d?: number; e?: number; o?: number; lab?: boolean; $tp?: string; $sl?: string; cool?: boolean }> =
  ({ t, x = 520, y = 400, w = 880, ppp = 14, tp = 5, sl = 25, at = 0, d = 0.8, e = 1, o = 1, lab = true, $tp, $sl, cool }) => {
  const g1 = rp(t, at, d * 0.6, EZ), g2 = rp(t, at + d * 0.3, d, EZ); const hT = tp * ppp * g1, hS = sl * ppp * g2; const sc = cool ? "#fff" : NEG;
  const sh = 0.5 + 0.5 * Math.sin(t * 2.2);
  return <g opacity={o * c01(e * 2)}>
    <rect x={x} y={y - hT} width={w} height={hT} fill={POS} fillOpacity={0.10 + 0.05 * sh} stroke="none" />
    <line x1={x} x2={x + w} y1={y - hT} y2={y - hT} stroke={POS} strokeWidth={2.4} />
    <rect x={x} y={y} width={w} height={hS} fill={sc} fillOpacity={0.07 + 0.03 * sh} stroke="none" />
    <line x1={x} x2={x + w} y1={y + hS} y2={y + hS} stroke={sc} strokeWidth={2.4} strokeDasharray={cool ? "8 8" : undefined} />
    {Array.from({ length: Math.round(tp + sl) + 1 }, (_, i) => { const yy = y - tp * ppp + i * ppp; const vis = (i <= tp ? g1 : g2); return <line key={i} x1={x - 16} x2={x - (i % 5 ? 6 : 26)} y1={yy} y2={yy} stroke={W(0.45)} strokeWidth={i % 5 ? 1 : 1.8} opacity={vis} />; })}
    <line x1={x - 40} x2={x + w + 20} y1={y} y2={y} stroke="#fff" strokeWidth={3} />
    {[0, 1].map((k) => { const ph = ((t * 0.35) + k / 2) % 1; return <circle key={k} cx={x + ph * w} cy={y} r={5} fill="#fff" opacity={0.8 * (1 - Math.abs(ph - 0.5) * 2)} />; })}
    {lab && <g>
      <Lb x={x + w + 40} y={y - hT / 2 + 4} s={`+${tp} pts`} size={34} c={POS} o={g1} />
      {$tp && <Pill x={x + w + 230} y={y - hT / 2 - 6} s={$tp} o={g1} size={30} />}
      <Lb x={x + w + 40} y={y + hS / 2 + 12} s={`${MINUS}${sl} pts`} size={34} c={sc} o={g2} />
      {$sl && <Pill x={x + w + 250} y={y + hS / 2 + 2} s={$sl} o={g2} size={30} bg={cool ? undefined : NEG} />}
    </g>}
  </g>;
};

/** THE SCOREBOARD — win-rate dial 0–100%. 100 ticks (major every 10), the value arc sweeps to `v` (from `at` over `d`) and the centre counts to it (lands exactly, `dec` decimals).
 *  GOLD tick + label = break-even `be` (default 83.3). Optional dashed TEAL tick = the claim (`claim`, e.g. 90). Arc colour = `col` (default: mint if v ≥ be else coral; pass "#fff" in the first minute). */
export const WinDial: React.FC<{ t: number; x?: number; y?: number; r?: number; v: number; at?: number; d?: number; be?: number; claim?: number; col?: string; dec?: number; e?: number; o?: number; label?: string; big?: number; beLab?: boolean }> =
  ({ t, x = 960, y = 470, r = 250, v, at = 0, d = 1.2, be = 83.3, claim, col, dec = 1, e = 1, o = 1, label, big = 150, beLab = true }) => {
  const cur = count(t, at, d, v); const c = col ?? (v >= be ? POS : NEG); const P = (f: number, rr: number) => [x + Math.sin(f * 2 * Math.PI) * rr, y - Math.cos(f * 2 * Math.PI) * rr] as const;
  const bt = P(be / 100, r + 30), bt2 = P(be / 100, r - 30), bl = P(be / 100, r + 78);
  return <g opacity={o * c01(e * 2)}>
    <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.45)" stroke={W(0.18)} strokeWidth={1.4} />
    {Array.from({ length: 100 }, (_, i) => { const a = P(i / 100, r - 8), b = P(i / 100, r - (i % 10 ? 20 : 36)); return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={i < cur ? c : W(i % 10 ? 0.22 : 0.5)} strokeWidth={i % 10 ? 1.3 : 2.2} opacity={c01(e * 100 / 40 - i / 40)} />; })}
    {cur > 0.05 && <g><path d={arc(x, y, r * 0.82, 0, Math.min(0.9999, cur / 100))} fill="none" stroke={c} strokeWidth={4} strokeLinecap="round" />
      <path d={arc(x, y, r * 0.82, 0, Math.min(0.9999, cur / 100))} fill="none" stroke={c} strokeOpacity={0.14} strokeWidth={18} /></g>}
    <line x1={bt[0]} y1={bt[1]} x2={bt2[0]} y2={bt2[1]} stroke={GOLD} strokeWidth={4} strokeLinecap="round" />
    {beLab && <text x={bl[0]} y={bl[1] + 10} textAnchor="end" fill={GOLD} fontFamily={display} fontSize={30}>{`break-even ${be}%`}</text>}
    {claim !== undefined && (() => { const a = P(claim / 100, r + 34), b = P(claim / 100, r - 40), l = P(claim / 100, r + 70); return <g><line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={TEAL} strokeWidth={3} strokeDasharray="6 6" /><text x={l[0] + 8} y={l[1] + 6} textAnchor="start" fill={TEAL} fontFamily={display} fontSize={30}>{`claim ${claim}%`}</text></g>; })()}
    <text x={x} y={y + big * 0.34} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={big} fontWeight={300} letterSpacing="-0.03em">{`${cur.toFixed(dec)}%`}</text>
    {label && <Lb x={x} y={y + big * 0.34 + 62} s={label} size={30} a="middle" c={W(0.75)} />}
  </g>;
};

/** THE VILLAIN — one 1-minute candle (to scale, `ppp` px per point) around a support LEVEL at y. o/h/l/c are points relative to the level (e.g. o 3, h 5, l 0, c 2).
 *  Labels "open/high/low/close" (lab). A dashed mint TARGET line at +tp. `order` draws the hidden intraminute path inside the candle: "A" = high first, then the level (coral; target hit BEFORE the fill),
 *  "B" = level first, then the high (mint; a real win). `od` = draw progress start (local s). `q` = show a coral "?" next to the candle. Glyph only — never a price series. */
export const Candle1m: React.FC<{ t: number; x?: number; y?: number; ppp?: number; o?: number; h?: number; l?: number; c?: number; tp?: number; lab?: boolean; order?: "A" | "B"; od?: number; q?: number; e?: number; op?: number; w?: number }> =
  ({ t, x = 760, y = 620, ppp = 46, o = 3, h = 5, l = 0, c = 2, tp = 5, lab = true, order, od = 0, q, e = 1, op = 1, w = 70 }) => {
  const Y = (p: number) => y - p * ppp; const g = rp(t, 0, 0.6, EZ) * c01(e * 2); const up = c >= o; const col = up ? POS : "#fff";
  const pts: [number, number][] = order === "A" ? [[x - w * 0.8, Y(o)], [x - w * 0.25, Y(h)], [x + w * 0.25, Y(l)], [x + w * 0.8, Y(c)]] : [[x - w * 0.8, Y(o)], [x - w * 0.25, Y(l)], [x + w * 0.25, Y(h)], [x + w * 0.8, Y(c)]];
  const pe = order ? rp(t, od, 1.2, EIO) : 0; const pc2 = order === "A" ? NEG : POS;
  return <g opacity={op * g}>
    <line x1={x - 380} x2={x + 380} y1={Y(0)} y2={Y(0)} stroke="#fff" strokeWidth={2.4} />
    <line x1={x - 380} x2={x + 380} y1={Y(tp)} y2={Y(tp)} stroke={POS} strokeWidth={2} strokeDasharray="10 8" />
    <Lb x={x - 400} y={Y(0) + 10} s="level · entry" size={28} a="end" c={W(0.75)} />
    <Lb x={x - 400} y={Y(tp) + 10} s={`target +${tp}`} size={28} a="end" c={POS} />
    <line x1={x} x2={x} y1={Y(h) - 4} y2={Y(l) + 4} stroke={W(0.9)} strokeWidth={3} />
    <rect x={x - w / 2} y={Math.min(Y(o), Y(c))} width={w} height={Math.max(4, Math.abs(Y(o) - Y(c)))} fill={col} fillOpacity={0.22} stroke={col} strokeWidth={2.6} />
    {lab && <g>
      <Lb x={x + w / 2 + 26} y={Y(h) + 10} s="high" size={28} c={W(0.8)} /><Lb x={x + w / 2 + 26} y={Y(l) + 32} s="low" size={28} c={W(0.8)} />
      <Lb x={x - w / 2 - 22} y={Y(o) + 10} s="open" size={28} a="end" c={W(0.8)} /><Lb x={x + w / 2 + 26} y={Y(c) + 10} s="close" size={28} c={W(0.8)} />
    </g>}
    {order && pe > 0 && <g><path d={path(pts)} fill="none" stroke={pc2} strokeWidth={3.4} strokeLinejoin="round" strokeDasharray={2000} strokeDashoffset={2000 * (1 - pe)} />
      <path d={path(pts)} fill="none" stroke={pc2} strokeOpacity={0.15} strokeWidth={14} strokeDasharray={2000} strokeDashoffset={2000 * (1 - pe)} /></g>}
    {q !== undefined && t >= q && <text x={x + w + 150} y={Y(h * 0.5) + 40} fill={C.peach} fontFamily={display} fontSize={150 * rp(t, q, 0.4)} fontWeight={300}>?</text>}
  </g>;
};

/** THE COIN — random entries as a phyllotaxis field of `n` dots (golden angle). From `at`, dots flip in turn; a fraction `win` of them land mint (target first), the rest white-dim.
 *  The share is drawn exactly (round(win·n) mint dots, spread evenly). Centre ring + `label`. LILAC rim = the coin. */
export const CoinField: React.FC<{ t: number; x?: number; y?: number; R?: number; n?: number; win: number; at?: number; d?: number; e?: number; o?: number; label?: string }> =
  ({ t, x = 960, y = 470, R = 300, n = 240, win, at = 0, d = 1.6, e = 1, o = 1, label }) => {
  const k = Math.round(win * n); const isWin = (i: number) => Math.floor((i + 1) * k / n) > Math.floor(i * k / n);
  return <g opacity={o * c01(e * 2)}>
    <circle cx={x} cy={y} r={R + 26} fill="none" stroke={LILAC} strokeOpacity={0.55} strokeWidth={2} strokeDasharray="3 9" transform={`rotate(${t * 8} ${x} ${y})`} />
    {Array.from({ length: n }, (_, i) => { const rr = R * Math.sqrt((i + 0.5) / n), a = i * GA + t * 0.05; const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
      const f = rp(t, at + (i / n) * d, 0.25); const w = isWin(i);
      return <circle key={i} cx={px} cy={py} r={lerp(3, w ? 7 : 5, f)} fill={f > 0.5 ? (w ? POS : W(0.35)) : W(0.18)} opacity={0.4 + 0.6 * f} />; })}
    {label && <Pill x={x} y={y + R + 80} s={label} size={30} />}
  </g>;
};

/** THE NUMBER LINE — a horizontal win-rate axis from `lo` to `hi` (%), ticks every 1 (major every 5, labelled). `marks` = { v, s, c, at, up? , band?: [lo,hi] } drop in on their `at` (local s).
 *  A band draws a translucent span (e.g. the claim 89–91). Labels alternate above/below by `up`. */
export const NumLine: React.FC<{ t: number; x?: number; y?: number; w?: number; lo?: number; hi?: number; marks: { v: number; s: string; c?: string; at: number; up?: boolean; band?: [number, number] }[]; e?: number; o?: number }> =
  ({ t, x = 200, y = 560, w = 1520, lo = 70, hi = 100, marks, e = 1, o = 1 }) => {
  const X = (v: number) => x + ((v - lo) / (hi - lo)) * w; const g = rp(t, 0, 0.8, EZ) * c01(e * 2);
  return <g opacity={o}>
    <line x1={x} x2={x + w * g} y1={y} y2={y} stroke={W(0.7)} strokeWidth={2.4} />
    {Array.from({ length: hi - lo + 1 }, (_, i) => { const v = lo + i; const mj = v % 5 === 0; return <g key={i} opacity={c01(g * 1.2 - i / (hi - lo + 1))}>
      <line x1={X(v)} x2={X(v)} y1={y - (mj ? 16 : 8)} y2={y + (mj ? 16 : 8)} stroke={W(mj ? 0.6 : 0.3)} strokeWidth={mj ? 2 : 1.2} />
      {mj && <text x={X(v)} y={y + 52} textAnchor="middle" fill={W(0.5)} fontFamily={display} fontSize={28}>{v}</text>}</g>; })}
    {marks.map((m, i) => { const f = rp(t, m.at, 0.5, EZ); if (f <= 0) return null; const c = m.c ?? "#fff"; const up = m.up ?? i % 2 === 0; const ly = up ? y - 120 : y + 140;
      return <g key={i} opacity={f}>
        {m.band && <rect x={X(m.band[0])} y={y - 22} width={X(m.band[1]) - X(m.band[0])} height={44} fill={c} fillOpacity={0.22} stroke={c} strokeWidth={1.6} />}
        <line x1={X(m.v)} x2={X(m.v)} y1={y} y2={up ? y - 80 : y + 92} stroke={c} strokeWidth={2} strokeDasharray="4 5" />
        <circle cx={X(m.v)} cy={y} r={12 * f} fill={c} /><circle cx={X(m.v)} cy={y} r={12 + 14 * (1 - f) + 4 * Math.sin(t * 3 + i)} fill="none" stroke={c} strokeOpacity={0.5} strokeWidth={1.5} />
        <text x={X(m.v)} y={ly} textAnchor="middle" fill={c} fontFamily={display} fontSize={56} fontWeight={300}>{m.s}</text>
      </g>; })}
  </g>;
};
