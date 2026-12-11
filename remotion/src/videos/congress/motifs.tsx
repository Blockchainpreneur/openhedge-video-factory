// CONGRESS v1 — shared motifs (orchestrator-owned; act agents import, never edit; copy under a new name into your figs file for variants).
// Style: thin luminous line art (1.5–3 px), POS (mint) = beats the S&P / the big filing / the hero, NEG (coral) = trails the S&P / the delay / the villain, GOLD = the S&P 500 benchmark.
// No CSS filter and no SVG <filter> anywhere. Glow = stacked strokes. NO INVENTED DATA: only SRC/EXT/narration numbers; unknown paths dashed neutral.
import React from "react";
import { staticFile } from "remotion";
import { C, display, POS, NEG } from "../../style/tokens";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, fmtN, Pulse, Link, Fly, GA, arc, Strike } from "../poly/motifs";
import { MINUS } from "./data";
export { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, fmtN, Pulse, Link, Fly, GA, arc, Strike, POS, NEG, C, display, MINUS };

/** Signed percent with true minus: sp(4.1) = "+4.1%", sp(-5.5) = "−5.5%", sp(0) = "0%". `d` decimals (default: as given). */
export const sp = (v: number, d?: number) => { const a = Math.abs(v); const s = d === undefined ? (a % 1 === 0 ? a.toFixed(0) : String(Math.round(a * 10) / 10)) : a.toFixed(d); return `${v > 0 ? "+" : v < 0 ? MINUS : ""}${s}%`; };
/** Money: money(200) = "$200", money(-5) = "−$5", money(2.5e9, "B") style helpers kept simple. */
export const money = (v: number, plus = "") => `${v < 0 ? MINUS : plus}$${Math.abs(v).toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
/** Color for a value vs the S&P: mint if > 0, coral if < 0, white if 0. */
export const vc = (v: number) => (v > 0 ? POS : v < 0 ? NEG : "#fff");

/** THE VILLAIN — the 45-day disclosure clock. A ring of 45 day-ticks (major every 5). Mint dot at 12 o'clock = the trade date.
 *  A CORAL arc sweeps clockwise to `day` (days until the filing went public), animated from `at` over `d`. Past 45 days the arc keeps winding on an outer
 *  orbit (each extra lap = +45 days) and the dial turns fully coral ("late"). `label` = pill under the dial. `pub` (local s) = a white "public" dot lands at the hand. */
export const Clock45: React.FC<{ t: number; x?: number; y?: number; r?: number; day: number; at?: number; d?: number; label?: string; e?: number; o?: number; pub?: number; size?: number }> =
  ({ t, x = 960, y = 470, r = 260, day, at = 0, d = 1, label, e = 1, o = 1, pub, size = 34 }) => {
  const cur = rp(t, at, d, EIO) * day; const laps = cur / 45; const late = cur > 45;
  const P = (fr: number, rr: number) => [x + Math.cos(-Math.PI / 2 + fr * Math.PI * 2) * rr, y + Math.sin(-Math.PI / 2 + fr * Math.PI * 2) * rr] as const;
  const hand = P(laps % 1 === 0 && laps > 0 ? 0.9999 : laps % 1, r * 0.84);
  return <g opacity={o * c01(e * 2)}>
    <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.45)" stroke={late ? NEG : W(0.5)} strokeWidth={late ? 2.6 : 1.6} />
    {Array.from({ length: 45 }, (_, i) => { const a = P(i / 45, r - 6), b = P(i / 45, r - (i % 5 ? 18 : 34)); const on = i < cur;
      return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={on ? NEG : W(i % 5 ? 0.3 : 0.65)} strokeWidth={i % 5 ? 1.4 : 2.2} opacity={c01(e * 45 - i * 0.5)} />; })}
    {[15, 30].map((k) => { const p = P(k / 45, r - 66); return <text key={k} x={p[0]} y={p[1] + 10} textAnchor="middle" fill={W(0.55)} fontFamily={display} fontSize={28}>{k}</text>; })}
    {(() => { const p = P(0, r + 34); return <text x={p[0]} y={p[1] - 4} textAnchor="middle" fill={W(0.6)} fontFamily={display} fontSize={28}>day 45</text>; })()}
    {cur > 0.05 && Array.from({ length: Math.ceil(laps) }, (_, k) => { const f1 = Math.min(1, laps - k); const rr = r * 0.84 + k * 26;
      return <g key={k}><path d={arc(x, y, rr, 0, Math.max(0.001, f1 * 0.9999))} fill="none" stroke={NEG} strokeWidth={k ? 2 : 3.4} strokeLinecap="round" opacity={k ? 0.75 : 1} />
        {!k && <path d={arc(x, y, rr, 0, Math.max(0.001, f1 * 0.9999))} fill="none" stroke={NEG} strokeOpacity={0.14} strokeWidth={16} />}</g>; })}
    <line x1={x} y1={y} x2={hand[0]} y2={hand[1]} stroke={late ? NEG : "#fff"} strokeWidth={2.6} strokeLinecap="round" />
    <circle cx={x} cy={y} r={7} fill="#fff" />
    {(() => { const p = P(0, r * 0.84); return <g><circle cx={p[0]} cy={p[1]} r={11} fill={POS} /><circle cx={p[0]} cy={p[1]} r={22 + 3 * Math.sin(t * 4)} fill="none" stroke={POS} strokeOpacity={0.5} strokeWidth={1.5} /></g>; })()}
    {pub !== undefined && t >= pub && <g><circle cx={hand[0]} cy={hand[1]} r={12 * rp(t, pub, 0.3)} fill="#fff" /><Pulse x={hand[0]} y={hand[1]} t={t} at={pub} c="#fff" R={110} n={2} /></g>}
    {label && <Pill x={x} y={y + r + 62} s={label} bg={late ? NEG : undefined} size={size} o={rp(t, at + d * 0.6, 0.3)} />}
  </g>;
};

/** THE HERO's container — one Periodic Transaction Report line, as thin-line geometry. Fields from SRC.data (the real NVDA example) or the props.
 *  `hi` = 0..1 lights the AMOUNT cell mint (the conviction). `e` = draw-on. Width ~760. */
export const Filing: React.FC<{ t: number; x?: number; y?: number; e?: number; hi?: number; asset?: string; type?: string; date?: string; pub?: string; amount?: string; o?: number; s?: number; only?: number[] }> =
  ({ t, x = 960, y = 470, e = 1, hi = 0, asset = "NVDA · call options", type = "Buy", date = "2023-11-22", pub = "2023-12-21", amount = "$1M–$5M", o = 1, s = 1, only }) => {
  const ALL: [string, string][] = [["ASSET", asset], ["TYPE", type], ["TRADED", date], ["PUBLIC", pub], ["AMOUNT", amount]];
  if (only) { const fz = Math.max(1, 1 / s); const w = 760, step = 64 * fz, h = 60 * fz + only.length * step; const k = c01(e);
    // compact mode (scaled-down cards): only the given rows, text kept ≥ 28 px on screen
    return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <path d={`M${-w / 2},${-h / 2} H${w / 2 - 50} L${w / 2},${-h / 2 + 50} V${h / 2} H${-w / 2} Z`} fill="rgba(4,9,13,0.55)" stroke={W(0.6)} strokeWidth={1.8 * fz} pathLength={1} strokeDasharray={`${k} 1`} />
      {only.map((ri, i) => { const [a, b] = ALL[ri]; const ry = -h / 2 + 30 * fz + (i + 0.5) * step; const lit = ri === 4 ? hi : 0; const ei = rp(t, 0.15 + i * 0.12, 0.35);
        return <g key={a} opacity={ei * k}>
          {lit > 0 && <rect x={-w / 2 + 16} y={ry - step / 2 + 6} width={w - 32} height={step - 12} rx={12} fill={POS} fillOpacity={0.12 * lit} stroke={POS} strokeOpacity={lit} strokeWidth={2 * fz} />}
          <text x={-w / 2 + 34} y={ry + 10 * fz} fill={W(0.6)} fontFamily={display} fontSize={28 * fz} letterSpacing="0.06em">{a}</text>
          <text x={w / 2 - 34} y={ry + 11 * fz} textAnchor="end" fill={lit > 0.5 ? POS : "#fff"} fontFamily={display} fontSize={32 * fz} style={{ fontVariantNumeric: "tabular-nums" }}>{b}</text>
        </g>; })}
    </g>; }
  const w = 760, h = 330; const rows = ALL;
  const k = c01(e);
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d={`M${-w / 2},${-h / 2} H${w / 2 - 50} L${w / 2},${-h / 2 + 50} V${h / 2} H${-w / 2} Z`} fill="rgba(4,9,13,0.55)" stroke={W(0.6)} strokeWidth={1.8} pathLength={1} strokeDasharray={`${k} 1`} />
    <path d={`M${w / 2 - 50},${-h / 2} V${-h / 2 + 50} H${w / 2}`} fill="none" stroke={W(0.45)} strokeWidth={1.4} opacity={k} />
    <text x={-w / 2 + 34} y={-h / 2 + 46} fill={W(0.55)} fontFamily={display} fontSize={28} letterSpacing="0.12em" opacity={k}>PERIODIC TRANSACTION REPORT</text>
    {rows.map(([a, b], i) => { const ry = -h / 2 + 100 + i * 48; const ei = rp(t, 0.15 + i * 0.12, 0.35); const isAmt = i === 4; const lit = isAmt ? hi : 0;
      return <g key={a} opacity={ei * k}>
        <line x1={-w / 2 + 30} x2={w / 2 - 30} y1={ry + 16} y2={ry + 16} stroke={W(0.14)} strokeWidth={1} />
        {lit > 0 && <rect x={-w / 2 + 20} y={ry - 30} width={w - 40} height={48} rx={10} fill={POS} fillOpacity={0.12 * lit} stroke={POS} strokeOpacity={lit} strokeWidth={2} />}
        <text x={-w / 2 + 34} y={ry + 4} fill={W(0.5)} fontFamily={display} fontSize={28} letterSpacing="0.08em">{a}</text>
        <text x={w / 2 - 34} y={ry + 4} textAnchor="end" fill={lit > 0.5 ? POS : "#fff"} fontFamily={display} fontSize={32} style={{ fontVariantNumeric: "tabular-nums" }}>{b}</text>
      </g>; })}
  </g>;
};

/** To-scale bars vs the S&P 500 (the zero line). items = [{k: label, v: value in %, c?: color}] → vertical bars from a baseline at y0, `scale` px per 1 %.
 *  `land[i]` = local time bar i grows (0.5 s). Value labels ≥ 48 px above (or below) each bar; labels 28–30 px under the axis. `hl` index dims the others to 40 %.
 *  `luck[i]` (optional) = a small ring badge with the luck-test % beside the value. Everything is sourced; never pass an illustrative value. */
export const VsBars: React.FC<{ t: number; items: { k: string; v: number; c?: string }[]; land: number[]; x?: number; y0?: number; gap?: number; bw?: number; scale?: number; hl?: number; luck?: (number | undefined)[]; base?: string; size?: number; o?: number }> =
  ({ t, items, land, x = 960, y0 = 560, gap = 300, bw = 120, scale = 22, hl, luck, base = "S&P 500", size = 64, o = 1 }) => {
  const n = items.length; const x0 = x - ((n - 1) * gap) / 2;
  return <g opacity={o}>
    <line x1={x0 - gap / 2 - 30} x2={x0 + (n - 1) * gap + gap / 2 + 30} y1={y0} y2={y0} stroke={GOLD} strokeWidth={2} />
    <Lb x={x0 - gap / 2 - 40} y={y0 + 10} s={base} size={28} c={GOLD} a="end" />
    {items.map((it, i) => { const g = rp(t, land[i] ?? 0, 0.55, EZ); if (t < (land[i] ?? 0) - 0.05) return null; const cx = x0 + i * gap; const v = it.v * g; const hh = Math.abs(v) * scale;
      const col = it.c ?? vc(it.v); const dim = hl === undefined || hl === i ? 1 : 0.4; const up = it.v >= 0; const ty = up ? y0 - hh - 26 : y0 + hh + size * 0.85;
      return <g key={i} opacity={dim}>
        <rect x={cx - bw / 2} y={up ? y0 - hh : y0} width={bw} height={Math.max(1, hh)} fill={col} fillOpacity={0.16} stroke={col} strokeWidth={2.4} rx={4} />
        {it.v === 0 && <line x1={cx - bw / 2} x2={cx + bw / 2} y1={y0} y2={y0} stroke="#fff" strokeWidth={4} strokeDasharray="6 6" />}
        <Big x={cx} y={ty} s={sp(Math.round(it.v * g * 10) / 10)} size={size} c={col} />
        <Lb x={cx} y={up ? y0 + 48 : y0 - 22} s={it.k} size={30} c={W(0.8)} />
        {luck && luck[i] !== undefined && t > (land[i] ?? 0) + 0.5 && <g transform={`translate(${cx + bw / 2 + 112},${ty - size * 0.35})`} opacity={rp(t, (land[i] ?? 0) + 0.5, 0.4)}>
          <circle r={40} fill="none" stroke={W(0.3)} strokeWidth={1.4} /><path d={arc(0, 0, 40, 0, Math.max(0.001, (luck[i]! / 100)))} fill="none" stroke={LILAC} strokeWidth={4} />
          <text y={9} textAnchor="middle" fill={LILAC} fontFamily={display} fontSize={26}>{`${luck[i]}%`}</text><text y={66} textAnchor="middle" fill={W(0.6)} fontFamily={display} fontSize={22}>luck</text></g>}
      </g>; })}
  </g>;
};

/** LUCK TEST dial: a 0–100 % ring of 100 ticks; LILAC arc fills to `v` (share of RANDOM runs that did as well); big value in the centre + "of random runs".
 *  Low = the result is real; high = could be luck. Animated from `at` over `d`. */
export const LuckDial: React.FC<{ t: number; v: number; x?: number; y?: number; r?: number; at?: number; d?: number; e?: number; label?: string; size?: number; o?: number }> =
  ({ t, v, x = 1500, y = 430, r = 170, at = 0, d = 0.9, e = 1, label = "of random runs", size = 96, o = 1 }) => {
  const k = rp(t, at, d, EIO); const val = t >= at + d ? v : v * k;
  return <g opacity={o * c01(e * 2)}>
    <TickRing x={x} y={y} r={r} t={t} n={100} major={10} c={W(0.4)} spin={0} e={e} />
    <path d={arc(x, y, r - 14, 0, Math.max(0.001, val / 100))} fill="none" stroke={LILAC} strokeWidth={5} strokeLinecap="round" />
    <path d={arc(x, y, r - 14, 0, Math.max(0.001, val / 100))} fill="none" stroke={LILAC} strokeOpacity={0.15} strokeWidth={18} />
    <Big x={x} y={y + size * 0.3} s={`${Math.round(val * 10) / 10}%`} size={size} c={LILAC} />
    <Lb x={x} y={y + r + 60} s="luck test" size={30} c={LILAC} />
    <Lb x={x} y={y + r + 98} s={label} size={28} c={W(0.6)} />
  </g>;
};

/** Annual-rate fan: rays from a common origin, slope ∝ %/yr (a RATE, not a price path — honest for CAGR figures). rays = [{k, v, c}].
 *  Ray i draws on at `land[i]`; label + value ≥ 48 px at the tip. Use for 31.5 vs 14.2, 11.7 vs 14.2, Dem/Rep, 31.5/20.5/35.8, 22.6/45.6. */
export const RateFan: React.FC<{ t: number; rays: { k: string; v: number; c?: string }[]; land: number[]; x0?: number; y0?: number; len?: number; maxV?: number; hl?: number; size?: number; o?: number }> =
  ({ t, rays, land, x0 = 360, y0 = 800, len = 1000, maxV = 50, hl, size = 64, o = 1 }) => {
  return <g opacity={o}>
    <line x1={x0} x2={x0 + len + 80} y1={y0} y2={y0} stroke={W(0.35)} strokeWidth={1.4} />
    <line x1={x0} x2={x0} y1={y0} y2={y0 - 600} stroke={W(0.18)} strokeWidth={1.2} strokeDasharray="2 8" />
    <Lb x={x0 + len + 60} y={y0 + 46} s="per year" size={28} c={W(0.55)} a="end" />
    {rays.map((r, i) => { const e = rp(t, land[i] ?? 0, 0.8, EIO); if (e <= 0) return null; const ang = Math.atan((r.v / maxV) * 1.15); const L = len / Math.cos(ang) * 0.92;
      const tx = x0 + Math.cos(ang) * L * e, ty = y0 - Math.sin(ang) * L * e; const col = r.c ?? POS; const dim = hl === undefined || hl === i ? 1 : 0.4;
      return <g key={i} opacity={dim}>
        <Glow d={`M${x0},${y0} L${x0 + Math.cos(ang) * L},${y0 - Math.sin(ang) * L}`} c={col} sw={2.4} e={e} />
        <circle cx={tx} cy={ty} r={9} fill={col} />
        {e > 0.95 && <g opacity={rp(t, (land[i] ?? 0) + 0.7, 0.3)}><Big x={tx + 24} y={ty + 18} s={`${r.v}%`} size={size} c={col} a="start" /><Lb x={tx + 26} y={ty + 58} s={r.k} size={30} c={W(0.8)} a="start" /></g>}
      </g>; })}
  </g>;
};

/** The setting — the Capitol as thin-line geometry (dome arcs, drum columns, lantern, base), with a slow radial tick ring behind. Decorative, never data.
 *  e = draw-on, x/y = dome base centre, s = scale. */
export const Capitol: React.FC<{ t: number; x?: number; y?: number; s?: number; e?: number; o?: number; c?: string }> = ({ t, x = 960, y = 640, s = 1, e = 1, o = 1, c = W(0.75) }) => {
  const k = c01(e); const cols = 13; const dd = (d: string, i: number, sw = 2) => dr(d, c01(k * 1.4 - i * 0.05), c, sw);
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <TickRing x={0} y={-170} r={300} t={t} n={90} major={9} c={W(0.22)} spin={1.5} e={k} />
    {dd("M-420,120 H420 M-380,120 V60 H380 V120 M-400,60 H400", 0, 2)}
    {dd("M-200,60 V-30 H200 V60 M-220,-30 H220", 1)}
    {Array.from({ length: cols }, (_, i) => { const cx = -180 + (i * 360) / (cols - 1); return <g key={i}>{dd(`M${cx},-30 V60`, 2 + i * 0.2, 1.4)}</g>; })}
    {dd("M-170,-30 C-170,-230 170,-230 170,-30", 4, 2.4)}
    {dd("M-120,-60 C-120,-200 120,-200 120,-60", 5, 1.4)}
    {dd("M-60,-110 C-60,-190 60,-190 60,-110", 6, 1.2)}
    {dd("M0,-178 V-250 M-26,-250 H26 M-18,-250 C-18,-290 18,-290 18,-250 M0,-290 V-312", 7, 2)}
    {k >= 1 && <circle cx={0} cy={-318} r={5 + 1.5 * Math.sin(t * 3)} fill={POS} />}
  </g>;
};

/** Official portrait in a circle (public/congress/people/<slug>.jpg, public-domain House photos), with a tick ring, an optional orbiting dot and a name pill.
 *  Available slugs: nancy-pelosi, josh-gottheimer, marjorie-taylor-greene, don-beyer, greg-gianforte, kathy-castor, tim-moore. Others → monogram ring.
 *  NEVER place a portrait in the same frame as the OpenHedge logo. */
export const PEOPLE = ["nancy-pelosi", "josh-gottheimer", "marjorie-taylor-greene", "don-beyer", "greg-gianforte", "kathy-castor", "tim-moore"] as const;
export const PhotoRing: React.FC<{ t: number; slug?: string; name: string; x: number; y: number; r?: number; at?: number; c?: string; pill?: boolean; o?: number; size?: number }> =
  ({ t, slug, name, x, y, r = 120, at = 0, c = W(0.7), pill = true, o = 1, size = 32 }) => {
  const e = rp(t, at, 0.55, EZ); if (e <= 0) return null; const has = !!slug && (PEOPLE as readonly string[]).includes(slug); const id = `ph-${slug ?? name.replace(/\W/g, "")}-${Math.round(x)}-${Math.round(y)}`;
  const ini = name.split(" ").map((w) => w[0]).join("").slice(0, 2);
  return <g opacity={o * e} transform={`translate(${x},${y}) scale(${0.85 + 0.15 * e})`}>
    <defs><clipPath id={id}><circle r={r} /></clipPath></defs>
    {has ? <image href={staticFile(`congress/people/${slug}.jpg`)} x={-r} y={-r} width={r * 2} height={r * 2} clipPath={`url(#${id})`} preserveAspectRatio="xMidYMid slice" />
      : <><circle r={r} fill="rgba(4,9,13,0.6)" /><text y={r * 0.22} textAnchor="middle" fill={W(0.85)} fontFamily={display} fontSize={r * 0.62} fontWeight={300}>{ini}</text></>}
    <circle r={r} fill="none" stroke={c} strokeWidth={2.2} />
    <TickRing x={0} y={0} r={r + 14} t={t} n={60} major={5} c={W(0.35)} spin={6} e={e} />
    <circle cx={Math.cos(t * 1.3) * (r + 30)} cy={Math.sin(t * 1.3) * (r + 30)} r={5} fill={c} />
    {pill && <Pill x={0} y={r + 62} s={name} size={size} />}
  </g>;
};

/** A stack of PDF reports fanning out (the House filings). n = sheets drawn (a drawing count, never labelled as the real count; put the real count in a Big beside it).
 *  `scan` = fraction of sheets drawn as dashed "scans" (coral). e = fan-out 0..1. */
export const PdfStack: React.FC<{ t: number; x?: number; y?: number; n?: number; e?: number; scan?: number; o?: number }> = ({ t, x = 960, y = 480, n = 14, e = 1, scan = 0, o = 1 }) => {
  return <g opacity={o}>{Array.from({ length: n }, (_, i) => { const u = i / (n - 1) - 0.5; const k = c01(e * 1.3 - Math.abs(u) * 0.6); const a = u * 50 * k; const dx = u * 520 * k; const isScan = i < Math.round(n * scan);
    return <g key={i} transform={`translate(${x + dx},${y + Math.abs(u) * 60 * k + Math.sin(t * 1.4 + i) * 4}) rotate(${a})`}>
      <path d="M-90,-120 H60 L90,-90 V120 H-90 Z" fill="rgba(4,9,13,0.75)" stroke={isScan ? NEG : W(0.55)} strokeWidth={1.6} strokeDasharray={isScan ? "6 6" : undefined} />
      {[0, 1, 2, 3, 4, 5].map((j) => <line key={j} x1={-64} x2={j % 2 ? 30 : 60} y1={-70 + j * 30} y2={-70 + j * 30} stroke={isScan ? NEG : W(0.3)} strokeWidth={1.2} strokeOpacity={isScan ? 0.5 : 1} />)}
      <text x={0} y={-90} textAnchor="middle" fill={isScan ? NEG : W(0.5)} fontFamily={display} fontSize={22}>PDF</text>
    </g>; })}</g>;
};

/** Size ladder — the disclosed amount ranges as stacked horizontal bands on a log scale, small at the bottom, "$250K+" at the top glowing MINT (the conviction).
 *  Only labels the bands the source names: "$1K–$15K" (80 % of purchases) and "$250K+" (180 trades). `lit` = 0 small / 1 big highlight. e = draw. */
export const SizeLadder: React.FC<{ t: number; x?: number; y?: number; e?: number; lit?: 0 | 1 | -1; o?: number }> = ({ t, x = 560, y = 520, e = 1, lit = -1, o = 1 }) => {
  const bands = [{ lab: "$1K–$15K", w: 220, h: 300, k: 0 }, { lab: "", w: 300, h: 70, k: -1 }, { lab: "", w: 380, h: 50, k: -1 }, { lab: "$250K+", w: 460, h: 44, k: 1 }];
  let yy = y + 260;
  return <g opacity={o}>{bands.map((b, i) => { const k = c01(e * 4 - i); yy -= b.h + 14; const on = b.k === lit; const col = b.k === 1 ? POS : b.k === 0 ? W(0.8) : W(0.35);
    return <g key={i} opacity={k}>
      <rect x={x - b.w / 2} y={yy} width={b.w * k} height={b.h} rx={6} fill={col} fillOpacity={on ? 0.22 : 0.06} stroke={col} strokeWidth={on ? 2.6 : 1.4} strokeDasharray={b.k === -1 ? "5 7" : undefined} />
      {on && <rect x={x - b.w / 2 - 8} y={yy - 8} width={b.w + 16} height={b.h + 16} rx={10} fill="none" stroke={col} strokeOpacity={0.25 + 0.1 * Math.sin(t * 4)} strokeWidth={8} />}
      {b.lab && <Lb x={x + b.w / 2 + 24} y={yy + b.h / 2 + 11} s={b.lab} size={34} c={col} a="start" />}
    </g>; })}</g>;
};
