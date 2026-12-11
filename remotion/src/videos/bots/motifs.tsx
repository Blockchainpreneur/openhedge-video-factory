// BOTS v1 — shared motifs (orchestrator-owned; act agents import, never edit; copy under a new name for variants).
// Style: thin luminous line art (1.5–3 px), POS (mint) / NEG (coral) accents, white pills, negative space. Glow = stacked low-opacity strokes INSIDE the svg (no CSS filters).
// Illustrative shapes carry no numbers; every printed number comes from SRC or the narration.
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { rp, lerp, c01, rng, Tag, EZ, EIO, GOLD, TEAL, LILAC } from "../gpt2/hooks";

export const W = (a: number) => `rgba(255,255,255,${a})`;
export const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, overflow: "visible" }}>{children}</svg>;
export const Lb = (p: { x: number; y: number; s: string; size?: number; c?: string; a?: "start" | "middle" | "end"; o?: number; w?: number }) =>
  <text x={p.x} y={p.y} fill={p.c ?? C.text2} fontFamily={display} fontSize={p.size ?? 28} fontWeight={p.w ?? 400} textAnchor={p.a ?? "middle"} opacity={p.o ?? 1} style={{ fontVariantNumeric: "tabular-nums" }}>{p.s}</text>;
export const Big = (p: { x: number; y: number; s: string; size?: number; c?: string; a?: "start" | "middle" | "end"; o?: number }) =>
  <text x={p.x} y={p.y} fill={p.c ?? "#fff"} fontFamily={display} fontSize={p.size ?? 140} fontWeight={300} textAnchor={p.a ?? "middle"} opacity={p.o ?? 1} letterSpacing="-0.04em" style={{ fontVariantNumeric: "tabular-nums" }}>{p.s}</text>;
/** White pill (Geist, size 30 default). */
export const Pill = (p: { x: number; y: number; s: string; bg?: string; o?: number; size?: number }) => <Tag {...p} size={p.size ?? 30} />;
/** Draw-on path. e = 0..1 progress. */
export const dr = (d: string, e: number, stroke: string, sw = 2.5, extra: React.SVGProps<SVGPathElement> = {}) =>
  <path d={d} fill="none" stroke={stroke} strokeWidth={sw} pathLength={1} strokeDasharray={`${Math.max(0, e)} 1`} strokeLinecap="round" strokeLinejoin="round" {...extra} />;
/** Luminous stroke: 3 stacked strokes (wide/faint → thin/bright). */
export const Glow = (p: { d: string; c: string; sw?: number; e?: number; o?: number }) => { const e = p.e ?? 1, sw = p.sw ?? 2.5;
  return <g opacity={p.o ?? 1}>{dr(p.d, e, p.c, sw * 5, { strokeOpacity: 0.07 })}{dr(p.d, e, p.c, sw * 2.4, { strokeOpacity: 0.16 })}{dr(p.d, e, p.c, sw)}</g>; };
export const path = (pts: readonly (readonly [number, number])[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");

/** Counter that lands EXACTLY on `to` at `t0+d` and holds. fmtf formats the value. */
export const count = (t: number, t0: number, d: number, to: number, from = 0) => (t >= t0 + d ? to : lerp(from, to, rp(t, t0, d, EIO)));

/** Concentric ring with radial ticks (the house geometry). n ticks, every `major`-th longer. Rotates slowly with t. */
export const TickRing: React.FC<{ x: number; y: number; r: number; t: number; n?: number; major?: number; c?: string; o?: number; e?: number; spin?: number }> =
  ({ x, y, r, t, n = 120, major = 10, c = W(0.5), o = 1, e = 1, spin = 4 }) => {
  const rot = t * spin; const k = Math.round(n * c01(e));
  return <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
    <circle r={r} fill="none" stroke={c} strokeWidth={1.2} strokeOpacity={0.6} pathLength={1} strokeDasharray={`${c01(e)} 1`} />
    {Array.from({ length: k }, (_, i) => { const a = (i / n) * Math.PI * 2; const L = i % major === 0 ? 16 : 7; return <line key={i} x1={Math.cos(a) * r} y1={Math.sin(a) * r} x2={Math.cos(a) * (r + L)} y2={Math.sin(a) * (r + L)} stroke={c} strokeWidth={i % major === 0 ? 1.6 : 1} />; })}
  </g>;
};


/** THE HERO — the population: golden-angle swarm of bots (phyllotaxis). Deterministic per-dot flag f in [0,1).
 *  die = fraction of dots that turn coral and fade (the worst half dying); elite = fraction lit mint + larger (best 10%);
 *  species = optional colour shares [{c, share}] (sums ≤ 1) to paint a monoculture (e.g. 0.9 long oil); the rest stay white.
 *  champ = index of one dot drawn GOLD with a small tick ring (the champion; pair with <Crown/>). breathe = gentle radial pulse.
 *  n is a drawing count: never label it as the real number of bots. */
export const Swarm: React.FC<{ x?: number; y?: number; r?: number; n?: number; t: number; e?: number; die?: number; elite?: number; species?: { c: string; share: number }[]; champ?: number; o?: number; spin?: number; seed?: number; breathe?: number }> =
  ({ x = 960, y = 480, r = 340, n = 1100, t, e = 1, die = 0, elite = 0, species, champ = -1, o = 1, spin = 1.2, seed = 11, breathe = 0.012 }) => {
  const ga = Math.PI * (3 - Math.sqrt(5)); const R = rng(seed); const f = Array.from({ length: n }, () => R()); const g = Array.from({ length: n }, () => R());
  const shown = Math.round(n * c01(e)); const pulse = 1 + breathe * Math.sin(t * 1.6);
  const cum: number[] = []; let s = 0; (species ?? []).forEach((sp) => { s += sp.share; cum.push(s); });
  return <g transform={`translate(${x},${y}) rotate(${t * spin}) scale(${pulse})`} opacity={o}>
    {Array.from({ length: shown }, (_, i) => { const rr = r * Math.sqrt((i + 0.5) / n), a = i * ga; const q = rr / r; const cx = Math.cos(a) * rr, cy = Math.sin(a) * rr;
      if (i === champ) return <g key={i}><circle cx={cx} cy={cy} r={6} fill={GOLD} /><circle cx={cx} cy={cy} r={14 + 3 * Math.sin(t * 3)} fill="none" stroke={GOLD} strokeWidth={1.5} strokeOpacity={0.7} /></g>;
      const dead = f[i] < die; const el = !dead && f[i] > 1 - elite;
      let col = W(0.85); let op = 0.3 + 0.4 * (1 - q); let rad = 2.3 + 1.8 * (1 - q);
      if (species) { const k = cum.findIndex((c) => g[i] < c); if (k >= 0) { col = species[k].c; op = 0.75 + 0.25 * (1 - q); rad *= 1.1; } }
      if (dead) { col = NEG; op = 0.75 * (1 - c01((die - f[i]) * 3)) + 0.22; rad *= 0.9; }
      if (el) { col = POS; op = 1; rad = 4.2; }
      return <circle key={i} cx={cx} cy={cy} r={rad} fill={col} opacity={op} />; })}
  </g>;
};

/** THE VILLAIN — luck, personified as the RANDOM TWIN: the bot's luminous mint curve and its twin's coral dashed curve over the same window.
 *  e = draw progress 0..1; botEnd / twinEnd = where each curve ends, in units of h above the start line (+ up, − down; shapes only, never labelled with invented values).
 *  seed changes the wiggle; `shared` (0..1) = how much of the market's drift both share. Add printed numbers only from SRC at the curve ends. */
export const Twin: React.FC<{ x?: number; y?: number; w?: number; h?: number; t: number; e?: number; botEnd?: number; twinEnd?: number; seed?: number; o?: number; twinO?: number; dots?: boolean }> =
  ({ x = 960, y = 480, w = 1100, h = 300, t, e = 1, botEnd = 0.5, twinEnd = 0.3, seed = 5, o = 1, twinO = 1, dots = true }) => {
  const N = 110; const Rb = rng(seed), Rt = rng(seed + 17);
  const mk = (end: number, Rr: () => number, amp: number) => { let acc = 0; return Array.from({ length: N + 1 }, (_, i) => { const u = i / N; acc += (Rr() - 0.5) * amp; const damp = Math.sin(Math.PI * u); return [lerp(-w / 2, w / 2, u), -(end * u * h) - acc * damp * h * 0.08] as const; }); };
  const b = mk(botEnd, Rb, 1.0), tw = mk(twinEnd, Rt, 1.2); const k = Math.max(1, Math.round(N * c01(e)));
  const bl = b[k], tl = tw[k];
  return <g transform={`translate(${x},${y})`} opacity={o}>
    <line x1={-w / 2 - 20} x2={w / 2 + 20} y1={0} y2={0} stroke={W(0.22)} strokeDasharray="2 8" strokeWidth={1.2} />
    <g opacity={twinO}><path d={path(tw.slice(0, k + 1))} fill="none" stroke={NEG} strokeOpacity={0.12} strokeWidth={9} strokeLinecap="round" />
      <path d={path(tw.slice(0, k + 1))} fill="none" stroke={NEG} strokeWidth={2.2} strokeDasharray="10 9" strokeLinecap="round" /></g>
    <Glow d={path(b)} c={POS} sw={2.6} e={e} />
    {dots && <><circle cx={bl[0]} cy={bl[1]} r={6} fill={POS} /><circle cx={tl[0]} cy={tl[1]} r={5} fill="none" stroke={NEG} strokeWidth={2} opacity={twinO} /></>}
  </g>;
};

/** The champion marker: a gold dot inside a slowly turning tick ring with a thin 3-point crown above it. e = appear; `fall` (local s) = the crown tips and
 *  turns coral (the champion's live year); `lift` (local s) = the crown rises off (finale callback, pair with a Swarm ring). size = ring radius. */
export const Crown: React.FC<{ x: number; y: number; t: number; e?: number; size?: number; fall?: number; lift?: number; o?: number }> = ({ x, y, t, e = 1, size = 46, fall = -1, lift = -1, o = 1 }) => {
  const fl = fall < 0 ? 0 : rp(t, fall, 0.8, EZ); const lf = lift < 0 ? 0 : rp(t, lift, 1.2, EZ); const col = fl > 0.5 ? NEG : GOLD; const s = size;
  const crown = `M${-s * 0.55},${-s * 1.25} L${-s * 0.55},${-s * 1.75} L${-s * 0.27},${-s * 1.48} L0,${-s * 1.9} L${s * 0.27},${-s * 1.48} L${s * 0.55},${-s * 1.75} L${s * 0.55},${-s * 1.25} Z`;
  return <g transform={`translate(${x},${y})`} opacity={o * c01(e * 2)}>
    <TickRing x={0} y={0} r={s * c01(e)} t={t} n={36} major={9} c={col} o={0.85} spin={14} />
    <circle r={s * 0.22} fill={col} />
    <g transform={`translate(0,${-lf * s * 1.6}) rotate(${fl * 28})`} opacity={1 - 0.6 * lf}><Glow d={crown} c={col} sw={2.2} e={c01(e * 1.4 - 0.2)} /></g>
  </g>;
};

/** Bot DNA ring: 6 slots on a circle (MARKET · IF · AND · AND · THEN · HOLD) as arc sectors; vals[i] = text that lands in slot i at at[i] (local s). */
export const DNA_SLOTS = ["MARKET", "IF", "AND", "AND", "THEN", "HOLD"] as const;
export const DnaRing: React.FC<{ t: number; x?: number; y?: number; r?: number; vals: string[]; at: number[]; e?: number; c?: string }> = ({ t, x = 960, y = 470, r = 300, vals, at, e = 1, c = POS }) => {
  const n = 6; const gap = 0.05;
  const arc = (a0: number, a1: number, rr: number) => `M${Math.cos(a0) * rr},${Math.sin(a0) * rr} A${rr},${rr} 0 0 1 ${Math.cos(a1) * rr},${Math.sin(a1) * rr}`;
  return <g transform={`translate(${x},${y})`}>
    <TickRing x={0} y={0} r={r * 0.62} t={t} n={136} major={17} c={W(0.35)} e={e} spin={3} />
    {DNA_SLOTS.map((L, i) => { const a0 = -Math.PI / 2 + (i / n) * Math.PI * 2 + gap, a1 = -Math.PI / 2 + ((i + 1) / n) * Math.PI * 2 - gap; const am = (a0 + a1) / 2;
      const on = rp(t, at[i] ?? 99, 0.5); const lx = Math.cos(am) * (r + 70), ly = Math.sin(am) * (r + 70);
      return <g key={i} opacity={c01(e * 2)}>
        {dr(arc(a0, a1, r), 1, W(0.25), 1.4)}
        {on > 0 && <Glow d={arc(a0, a1, r)} c={c} sw={3} e={on} />}
        <text x={Math.cos(am) * (r - 38)} y={Math.sin(am) * (r - 38) + 8} textAnchor="middle" fill={on > 0 ? c : W(0.5)} fontFamily={display} fontSize={22} letterSpacing="0.1em">{L}</text>
        {vals[i] && <g opacity={on}><Tag x={lx} y={ly} s={vals[i]} size={28} /></g>}
      </g>; })}
  </g>;
};

/** Bars over a zero axis with labels (for $k results). vals in the unit given; `fmt` formats each label; `land` = local times each bar grows. */
export const ZeroBars: React.FC<{ t: number; vals: number[]; labels: string[]; land: number[]; x?: number; y?: number; w?: number; scale?: number; fmt: (v: number) => string; col?: (i: number, v: number) => string; hl?: number }> =
  ({ t, vals, labels, land, x = 960, y = 360, w = 1300, scale = 0.6, fmt, col, hl = -1 }) => {
  const n = vals.length; const gap = w / n;
  return <g>
    <line x1={x - w / 2 - 20} x2={x + w / 2 + 20} y1={y} y2={y} stroke={W(0.55)} strokeWidth={1.5} />
    {vals.map((v, i) => { const e = rp(t, land[i] ?? 0, 0.6, EZ); const cx = x - w / 2 + gap * (i + 0.5); const hh = v * scale * e; const c = col ? col(i, v) : v >= 0 ? POS : NEG;
      return <g key={i} opacity={c01(e * 3)}>
        <rect x={cx - gap * 0.18} y={hh < 0 ? y : y - hh} width={gap * 0.36} height={Math.abs(hh)} fill={c} fillOpacity={0.16} stroke={c} strokeWidth={i === hl ? 3 : 2} />
        <Lb x={cx} y={y - 22} s={labels[i]} size={28} c={W(0.8)} />
        <Lb x={cx} y={y - hh * (hh < 0 ? 1 : 1) + (hh < 0 ? 56 : -20)} s={fmt(v)} size={40} c={c} w={400} />
      </g>; })}
  </g>;
};


export { rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display };
