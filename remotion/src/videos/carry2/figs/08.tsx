// carry2 · 08_wallst (2024) — native 1920×1080 figures + the shared v2 motifs used by acts 08/09/10:
// the dollar coin, the glitching coral twin, and the plug-and-socket click.
// Figures: spot-ETF hex wrapper, hedge-fund streamlines into the ETF, CME futures converging on spot (the basis wedge),
// two isometric buildings with the same +1/−1 geometry, limit cycle vs fixed point (doing nothing), the T-bill log spiral,
// the near-zero T-bill years, the rising T-bill tide 0.4 → 5.1 → 5.0, the dollar above the water, the closing wedge.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, rng, TXT, Tag, EIO, TEAL } from "../../gpt2/hooks";
import { LogoAt } from "../../gpt2/media";
import { CHAPTERS, SRC } from "../data";

// ───────── shared helpers ─────────
export const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, overflow: "visible" }}>{children}</svg>;
export const W = (a: number) => `rgba(255,255,255,${a})`;
export const Lb = (p: { x: number; y: number; s: string; size?: number; c?: string; a?: "start" | "middle" | "end"; o?: number; w?: number }) => <TXT {...p} size={p.size ?? 30} />;
export const Big = (p: { x: number; y: number; s: string; size?: number; c?: string; a?: "start" | "middle" | "end"; o?: number }) =>
  <text x={p.x} y={p.y} fill={p.c ?? "#fff"} fontFamily={display} fontWeight={300} fontSize={p.size ?? 120} letterSpacing="-0.04em" textAnchor={p.a ?? "middle"} opacity={p.o ?? 1} style={{ fontVariantNumeric: "tabular-nums" }}>{p.s}</text>;
export const Pill = (p: { x: number; y: number; s: string; bg?: string; o?: number; size?: number }) => <Tag {...p} size={p.size ?? 28} />;
export const dr = (d: string, e: number, stroke: string, sw = 3, extra: React.SVGProps<SVGPathElement> = {}) => e <= 0 ? null : <path d={d} fill="none" stroke={stroke} strokeWidth={sw} pathLength={1} strokeDasharray={`${Math.max(0.0001, e)} 1`} strokeLinecap="round" strokeLinejoin="round" {...extra} />;
export const poly = (pts: readonly (readonly [number, number])[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
export const hexPath = (cx: number, cy: number, R: number, rot = -Math.PI / 2) => poly(Array.from({ length: 7 }, (_, k) => [cx + R * Math.cos(rot + (k * Math.PI) / 3), cy + R * Math.sin(rot + (k * Math.PI) / 3)] as const)) + " Z";
export const money = (b: number) => `$${b.toFixed(2)}`;
/** Expanding ring burst starting at local time `at`. */
export const Burst: React.FC<{ t: number; at: number; x: number; y: number; r0?: number; r1?: number; c?: string; d?: number }> = ({ t, at, x, y, r0 = 40, r1 = 180, c = POS, d = 0.7 }) => {
  const u = c01((t - at) / d); if (u <= 0 || u >= 1) return null;
  return <circle cx={x} cy={y} r={lerp(r0, r1, u)} fill="none" stroke={c} strokeWidth={4 * (1 - u) + 1} opacity={1 - u} />;
};

/** The dollar: peach coin with its balance (motif). */
export const Coin: React.FC<{ t: number; x: number; y: number; r?: number; val?: string; o?: number; col?: string; size?: number }> = ({ t, x, y, r = 62, val, o = 1, col = C.peach, size }) => o <= 0 ? null :
  <g opacity={o} transform={`translate(${x},${y})`}>
    <circle r={r} fill="rgba(4,9,13,0.78)" />
    <circle r={r + 14} fill="none" stroke={col} strokeOpacity={0.25} strokeWidth={1.5} />
    <circle r={r} fill={col === C.peach ? "rgba(242,211,190,0.16)" : "rgba(255,255,255,0.08)"} stroke={col} strokeWidth={2.5} />
    <circle r={r - 10} fill="none" stroke={col} strokeOpacity={0.45} strokeDasharray="3 6" transform={`rotate(${t * 40})`} />
    {val && <text y={(size ?? r * 0.55) * 0.36} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={size ?? r * 0.55} fontWeight={400} letterSpacing="-0.02em" style={{ fontVariantNumeric: "tabular-nums" }}>{val}</text>}
  </g>;

/** The greedy twin: the same coin in coral, unstable (deterministic glitch: a pure function of t). */
export const Twin: React.FC<{ t: number; x: number; y: number; r?: number; val?: string; o?: number; amp?: number; size?: number }> = ({ t, x, y, r = 62, val, o = 1, amp = 1, size }) => {
  if (o <= 0) return null; const q = rng(Math.floor(t * 14) * 7919 + 101); q(); const hit = q() < 0.45; const dx = hit ? (q() - 0.5) * 26 * amp : 0; const dy = hit ? (q() - 0.5) * 8 * amp : 0;
  const bands = Array.from({ length: 3 }, () => ({ y: (q() - 0.5) * 1.6 * r, h: 4 + q() * 10, s: (q() - 0.5) * 50 * amp, on: q() < 0.6 && hit }));
  const fs = size ?? r * 0.55;
  return <g opacity={o} transform={`translate(${x + dx},${y + dy})`}>
    {hit && <circle cx={-7 * amp} r={r} fill="none" stroke={TEAL} strokeOpacity={0.45} strokeWidth={2} />}
    {hit && <circle cx={8 * amp} r={r} fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={2} />}
    <circle r={r + 14} fill="none" stroke={NEG} strokeOpacity={0.3} strokeWidth={1.5} strokeDasharray="10 5 2 5" transform={`rotate(${-t * 70})`} />
    <circle r={r} fill="rgba(4,9,13,0.78)" />
    <circle r={r} fill="rgba(255,155,143,0.16)" stroke={NEG} strokeWidth={2.5} />
    <circle r={r - 10} fill="none" stroke={NEG} strokeOpacity={0.5} strokeDasharray="3 6" transform={`rotate(${-t * 90})`} />
    {bands.map((b, k) => b.on ? <rect key={k} x={-r + b.s} y={b.y} width={r * 2} height={b.h} fill={NEG} opacity={0.55} /> : null)}
    {val && <text y={fs * 0.36} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={fs} fontWeight={400} letterSpacing="-0.02em" style={{ fontVariantNumeric: "tabular-nums" }}>{val}</text>}
  </g>;
};

/** Plug-and-socket click (same geometry as the Offer icon, scaled). `at` = local time the plug starts moving; clicks at at+0.55. No code, no keyboard. */
export const Plug: React.FC<{ t: number; at: number; x: number; y: number; s?: number }> = ({ t, at, x, y, s = 2.6 }) => {
  const m = rp(t, at, 0.55, EIO); const click = at + 0.55; const lit = rp(t, click, 0.3);
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M70,-58 L70,58" stroke={W(0.15)} strokeWidth={1} />
    <rect x={18} y={-40} width={52} height={80} rx={14} fill={lit > 0 ? `rgba(166,235,197,${0.12 * lit})` : "none"} stroke={lit > 0 ? POS : "#fff"} strokeWidth={2.5} />
    <circle cx={44} cy={-12} r={5} fill="#fff" /><circle cx={44} cy={12} r={5} fill="#fff" />
    <path d="M70,0 C120,0 110,46 170,46" fill="none" stroke={W(0.5)} strokeWidth={3} />
    <g transform={`translate(${lerp(-110, -6, m)},${(1 - m) * 6 * Math.sin(t * 9)})`}>
      <path d={`M-56,0 C-110,0 -100,46 -${180 + 0},46`} fill="none" stroke={TEAL} strokeWidth={4} />
      <rect x={-56} y={-26} width={44} height={52} rx={10} fill={TEAL} />
      <line x1={-12} y1={-12} x2={14} y2={-12} stroke={TEAL} strokeWidth={6} strokeLinecap="round" />
      <line x1={-12} y1={12} x2={14} y2={12} stroke={TEAL} strokeWidth={6} strokeLinecap="round" />
    </g>
    <Burst t={t} at={click} x={44} y={0} r0={40} r1={120} c={POS} d={0.8} />
    <Burst t={t} at={click + 0.15} x={44} y={0} r0={40} r1={90} c={POS} d={0.7} />
  </g>;
};

/** Word-time helper factory: wt(word, after) = act-local seconds of the first word starting with `w` at/after `after`. */
export const mkWt = (words: [number, string][]) => (w: string, after: number) => (words.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];

type F = React.FC<{ t: number; b: number[] }>;

// ───────── 1 · Jan 2024: spot bitcoin packs into a hexagonal wrapper (the ETF) and starts trading.  b = [bitcoin, ETFs, launch]
const HEX = (() => { const out: { q: number; r: number; ring: number }[] = []; for (let q = -3; q <= 3; q++) for (let r = -3; r <= 3; r++) { const s = -q - r; const ring = Math.max(Math.abs(q), Math.abs(r), Math.abs(s)); if (ring <= 3) out.push({ q, r, ring }); } return out.sort((a, b) => a.ring - b.ring || Math.atan2(a.r, a.q) - Math.atan2(b.r, b.q)); })();
const WALK = (() => { const q = rng(77); let v = 0; return Array.from({ length: 120 }, () => (v += (q() - 0.47) * 9)); })();
export const ETFWrap: F = ({ t, b }) => {
  const cx = 860, cy = 500, s = 40;
  const shell = rp(t, b[1], 0.8, EIO); const go = rp(t, b[2], 1.2, EIO);
  return <>
    <Svg>
      <Big x={170} y={230} s="2024" size={130} c={C.peach} a="start" o={rp(t, 0.05)} />
      <Lb x={176} y={290} s="JAN" size={40} c="#fff" a="start" o={rp(t, 0.3)} />
      {HEX.map((h, i) => { if (i === 0) return null; const x = cx + s * Math.sqrt(3) * (h.q + h.r / 2), y = cy + s * 1.5 * h.r; const e = rp(t, b[0] + 0.1 + i * 0.035, 0.35);
        return <path key={i} d={hexPath(x, y + (1 - e) * 30, s * 0.86)} fill={C.peach} fillOpacity={0.1 + 0.12 * e} stroke={C.peach} strokeOpacity={0.75} strokeWidth={1.6} opacity={e} />; })}
      <path d={hexPath(cx, cy, 330, 0)} fill="none" stroke="#fff" strokeWidth={4} pathLength={1} strokeDasharray={`${shell} 1`} />
      <path d={hexPath(cx, cy, 352, 0)} fill="none" stroke={W(0.25)} strokeWidth={1.5} strokeDasharray="3 9" opacity={shell} transform={`rotate(${t * 4} ${cx} ${cy})`} />
      {shell > 0 && <Pill x={cx} y={cy - 360} s="spot ETF" o={shell} size={32} />}
      <Burst t={t} at={b[2]} x={cx} y={cy} r0={330} r1={520} c={C.peach} d={0.9} />
      {go > 0 && dr(poly(WALK.map((v, i) => [cx + 330 + i * 6.2, cy - v] as const)), go, POS, 3)}
      {go > 0 && <circle cx={cx + 330} cy={cy} r={9} fill={POS} />}
    </Svg>
    <LogoAt slug="bitcoin" t={t} at={b[0] - 0.1} x={cx} y={cy} h={64} />
  </>;
};

// ───────── 2 · hedge funds buy the ETF: streamlines from a fund arc into the wrapper; the long leg +1.  b = [blackrock]
const FUNDS = Array.from({ length: 16 }, (_, i) => { const a = -1.05 + (i / 15) * 2.1; return [420 - Math.cos(a) * 150, 500 + Math.sin(a) * 330] as const; });
export const FundsBuy: F = ({ t, b }) => {
  const hx = 1180, hy = 500, R = 210;
  return <>
    <Svg>
      <path d={hexPath(hx, hy, R, 0)} fill={C.peach} fillOpacity={0.1} stroke="#fff" strokeWidth={3.5} />
      {HEX.slice(1, 19).map((h, i) => { const x = hx + 30 * Math.sqrt(3) * (h.q + h.r / 2), y = hy + 30 * 1.5 * h.r; return <path key={i} d={hexPath(x, y, 25)} fill={C.peach} fillOpacity={0.18} stroke={C.peach} strokeOpacity={0.6} strokeWidth={1.2} />; })}
      {FUNDS.map((p, i) => { const e = rp(t, 0.1 + i * 0.05, 0.4); const ex = hx - R * 0.95, ey = hy + (i - 7.5) * 14; const d = `M${p[0]},${p[1]} C${p[0] + 300},${p[1]} ${ex - 300},${ey} ${ex},${ey}`;
        return <g key={i} opacity={e}>
          {dr(d, rp(t, 0.3 + i * 0.05, 0.9, EIO), W(0.35), 1.8)}
          <circle cx={p[0]} cy={p[1]} r={11} fill="rgba(4,9,13,0.6)" stroke={C.peach} strokeWidth={2.2} />
          {[0, 0.33, 0.66].map((o) => { const u = (t * 0.55 + o + i * 0.07) % 1; if (t < 1.1) return null; const m = 1 - u; const X = m * m * m * p[0] + 3 * m * m * u * (p[0] + 300) + 3 * m * u * u * (ex - 300) + u * u * u * ex; const Y = m * m * m * p[1] + 3 * m * m * u * p[1] + 3 * m * u * u * ey + u * u * u * ey;
            return <circle key={o} cx={X} cy={Y} r={4.5} fill={C.peach} />; })}
        </g>; })}
      <Pill x={330} y={880} s="hedge funds" o={rp(t, 0.5)} />
      <g opacity={rp(t, 1.0, 0.5)}>
        {dr(`M${hx + R + 110},${hy + 110} L${hx + R + 110},${hy - 120}`, rp(t, 1.0, 0.6, EIO), POS, 6)}
        <path d={`M${hx + R + 90},${hy - 100} L${hx + R + 110},${hy - 128} L${hx + R + 130},${hy - 100}`} fill="none" stroke={POS} strokeWidth={6} strokeLinecap="round" opacity={rp(t, 1.5, 0.2)} />
        <Big x={hx + R + 190} y={hy + 20} s="+1" size={80} c={POS} a="start" />
      </g>
      <Lb x={hx} y={hy + R + 70} s="ETF" size={34} c="#fff" o={rp(t, 0.4)} />
    </Svg>
    <LogoAt slug="blackrock" t={t} at={b[0]} x={hx} y={180} h={64} />
  </>;
};

// ───────── 3 · short CME futures: F converges on spot at expiry; the basis wedge is the gap collected.  b = [gap, between]
const SPOT = (() => { const q = rng(41); let v = 0; return Array.from({ length: 81 }, () => (v = v * 0.8 + (q() - 0.5) * 22)); })();
export const CMEShort: F = ({ t, b }) => {
  const x0 = 260, x1 = 1480, yc = 610; const X = (u: number) => lerp(x0, x1, u);
  const S = (i: number) => yc + SPOT[i] + 40 * Math.sin(i / 13); const Fb = (i: number) => S(i) - 230 * Math.exp(0.9 * (1 - i / 80)) / Math.exp(0.9) * (1 - i / 80);
  const d1 = rp(t, 0.1, 1.2, EIO), d2 = rp(t, 0.4, 1.2, EIO); const gap = rp(t, b[0], 1.0, EIO);
  const sp = SPOT.map((_, i) => [X(i / 80), S(i)] as const), fu = SPOT.map((_, i) => [X(i / 80), Fb(i)] as const);
  const nW = Math.round(80 * gap);
  return <>
    <Svg>
      <line x1={x0} x2={x1 + 40} y1={880} y2={880} stroke={W(0.3)} />
      <line x1={x1} x2={x1} y1={250} y2={880} stroke={W(0.35)} strokeDasharray="4 8" />
      <Lb x={x1} y={920} s="expiry" size={28} c={C.text2} />
      {nW > 1 && <path d={`${poly(fu.slice(0, nW + 1))} ${sp.slice(0, nW + 1).reverse().map((p) => `L${p[0]},${p[1]}`).join(" ")} Z`} fill={C.peach} fillOpacity={0.22} />}
      {nW > 1 && fu.slice(0, nW + 1).map((p, i) => i % 4 === 0 ? <line key={i} x1={p[0]} x2={p[0]} y1={p[1]} y2={sp[i][1]} stroke={C.peach} strokeOpacity={0.55} strokeWidth={1.5} /> : null)}
      {dr(poly(sp), d1, POS, 4)}
      {dr(poly(fu), d2, NEG, 4)}
      <g opacity={rp(t, 0.6)}><Pill x={X(0.06)} y={S(0) + 60} s="+1 ETF" bg={POS} /><Pill x={X(0.06)} y={Fb(0) - 50} s="−1 CME future" bg={NEG} /></g>
      <Lb x={960} y={200} s="F = S · e^(r(T − t))" size={40} c="#fff" o={rp(t, 0.8)} />
      {gap > 0.3 && <Pill x={X(0.32)} y={(S(26) + Fb(26)) / 2 + 8} s="gap" bg={C.peach} o={rp(t, b[0] + 0.3)} size={32} />}
      {gap > 0 && Array.from({ length: 10 }, (_, k) => { const u = c01((t - b[0] - 0.3 - k * 0.12) / 0.9); if (u <= 0 || u >= 1) return null; const i = 8 + k * 6; const sx = X(i / 80), sy = (S(i) + Fb(i)) / 2;
        return <circle key={k} cx={lerp(sx, 1690, u)} cy={lerp(sy, yc, u) - Math.sin(u * Math.PI) * 120} r={7} fill={C.peach} />; })}
      <Coin t={t} x={1690} y={yc} r={66} val={money(CHAPTERS[4].bal)} o={rp(t, b[0] + 0.2)} />
      <Burst t={t} at={b[1]} x={1690} y={yc} r0={70} r1={160} c={C.peach} />
    </Svg>
    <LogoAt slug="cme-group" t={t} at={0} x={1690} y={300} h={70} />
  </>;
};

// ───────── 4 · same geometry, nicer building: two isometric buildings, the same +1/−1 = 0 above each.  b = [dollar, nicer]
const iso = (cx: number, cy: number, s: number) => (x: number, y: number, z: number) => [cx + (x - y) * 0.866 * s, cy + (x + y) * 0.5 * s - z * s] as const;
const box = (I: ReturnType<typeof iso>, w: number, d: number, h: number, fillT: string, fillL: string, fillR: string, stroke: string) => {
  const p = (x: number, y: number, z: number) => I(x, y, z).join(",");
  return <g stroke={stroke} strokeWidth={1.6} strokeLinejoin="round">
    <path d={`M${p(0, d, 0)} L${p(w, d, 0)} L${p(w, d, h)} L${p(0, d, h)} Z`} fill={fillL} />
    <path d={`M${p(w, 0, 0)} L${p(w, d, 0)} L${p(w, d, h)} L${p(w, 0, h)} Z`} fill={fillR} />
    <path d={`M${p(0, 0, h)} L${p(w, 0, h)} L${p(w, d, h)} L${p(0, d, h)} Z`} fill={fillT} />
  </g>;
};
const Vec: React.FC<{ x: number; y: number; e: number; l: string; r: string }> = ({ x, y, e, l, r }) => <g opacity={e} transform={`translate(${x},${y})`}>
  <line x1={-70} x2={-70} y1={50} y2={50 - 110 * e} stroke={POS} strokeWidth={6} strokeLinecap="round" /><path d={`M-86,${60 - 110 * e} L-70,${40 - 110 * e} L-54,${60 - 110 * e}`} fill="none" stroke={POS} strokeWidth={6} strokeLinecap="round" />
  <line x1={70} x2={70} y1={-50} y2={-50 + 110 * e} stroke={NEG} strokeWidth={6} strokeLinecap="round" /><path d={`M54,${-60 + 110 * e} L70,${-40 + 110 * e} L86,${-60 + 110 * e}`} fill="none" stroke={NEG} strokeWidth={6} strokeLinecap="round" />
  <line x1={-120} x2={120} y1={0} y2={0} stroke="#fff" strokeWidth={4} />
  <Lb x={-70} y={-90} s={l} size={26} c={POS} /><Lb x={70} y={100} s={r} size={26} c={NEG} />
</g>;
export const TwoBuildings: F = ({ t, b }) => {
  const e1 = rp(t, 0.1, 0.7, EIO); const grow = rp(t, b[1] - 0.2, 1.0, EIO); const h2 = lerp(0.2, 3.4, rp(t, 0.3, 0.9, EIO)) + grow * 2.4;
  const IL = iso(560, 620, 70), IR = iso(1300, 660, 62);
  const fT = "rgba(242,211,190,0.20)", fL = "rgba(255,255,255,0.10)", fR = "rgba(255,255,255,0.05)";
  const col = Array.from({ length: 5 }, (_, k) => k);
  return <Svg>
    <g opacity={e1}>{box(IL, 2.2, 2.2, 1.1, fT, fL, fR, W(0.7))}</g>
    <g opacity={rp(t, 0.3)}>
      {box(IR, 2.6, 2.6, h2, fT, fL, fR, W(0.75))}
      {col.map((k) => { const a = IR(0.3 + k * 0.5, 2.6, 0.15), c2 = IR(0.3 + k * 0.5, 2.6, h2 - 0.4); const a2 = IR(2.6, 0.3 + k * 0.5, 0.15), c3 = IR(2.6, 0.3 + k * 0.5, h2 - 0.4);
        return <g key={k} stroke={W(0.45)} strokeWidth={3}><line x1={a[0]} y1={a[1]} x2={c2[0]} y2={c2[1]} /><line x1={a2[0]} y1={a2[1]} x2={c3[0]} y2={c3[1]} /></g>; })}
      {(() => { const A = IR(0, 2.6, h2), B = IR(2.6, 2.6, h2), Bp = IR(2.6, 0, h2), Tp = IR(1.3, 2.6, h2 + 0.9), Tq = IR(1.3, 0, h2 + 0.9); const o = rp(t, b[1], 0.5);
        return <g opacity={o} stroke={W(0.75)} strokeWidth={1.6} strokeLinejoin="round"><path d={`M${A.join(",")} L${B.join(",")} L${Tp.join(",")} Z`} fill="rgba(242,211,190,0.22)" /><path d={`M${B.join(",")} L${Bp.join(",")} L${Tq.join(",")} L${Tp.join(",")} Z`} fill="rgba(255,255,255,0.08)" /></g>; })()}
    </g>
    <Coin t={t} x={IL(1.1, 1.1, 1.1)[0]} y={IL(1.1, 1.1, 1.1)[1] - 80} r={58} val={money(CHAPTERS[4].bal)} o={rp(t, b[0] - 0.2)} />
    <Vec x={560} y={230} e={rp(t, 0.4, 0.7)} l="+1 spot" r="−1 perp" />
    <Vec x={1640} y={230} e={rp(t, 0.9, 0.7)} l="+1 ETF" r="−1 CME" />
    <Big x={1010} y={270} s="≡" size={120} c={C.peach} o={rp(t, 1.2)} />
  </Svg>;
};

// ───────── 5 · a second rival: the dollar on a limit cycle vs a fixed point that does nothing (ẋ = 0).  b = [rival, nothing]
export const Rival: F = ({ t, b }) => {
  const L0 = [560, 490], R0 = [1380, 490]; const ph = t * 1.4; const lx = L0[0] + Math.cos(ph) * 250, ly = L0[1] + Math.sin(ph) * 160;
  const sp = rp(t, b[1] - 0.1, 1.4, EIO);
  return <Svg>
    <ellipse cx={L0[0]} cy={L0[1]} rx={250} ry={160} fill="none" stroke={C.peach} strokeOpacity={0.5} strokeWidth={2} strokeDasharray="4 8" opacity={rp(t, 0.1)} />
    {Array.from({ length: 14 }, (_, k) => { const a = ph - k * 0.12; return <circle key={k} cx={L0[0] + Math.cos(a) * 250} cy={L0[1] + Math.sin(a) * 160} r={10 - k * 0.6} fill={C.peach} opacity={0.5 - k * 0.035} />; })}
    {Array.from({ length: 12 }, (_, k) => { const a = (k / 12) * Math.PI * 2; const [x, y] = [L0[0] + Math.cos(a) * 330, L0[1] + Math.sin(a) * 220]; return <path key={k} d={`M${x},${y} L${lerp(x, L0[0] + Math.cos(a) * 262, 0.9)},${lerp(y, L0[1] + Math.sin(a) * 168, 0.9)}`} stroke={W(0.2)} strokeWidth={1.5} />; })}
    <Coin t={t} x={lx} y={ly} r={54} val={money(CHAPTERS[4].bal)} />
    <Big x={960} y={520} s="vs" size={70} c={C.text2} o={rp(t, b[0])} />
    {Array.from({ length: 7 }, (_, k) => { const a0 = (k / 7) * Math.PI * 2; const pts = Array.from({ length: 90 }, (_, i) => { const th = (i / 89) * 9; const r = 320 * Math.exp(-0.42 * th); return [R0[0] + Math.cos(a0 + th) * r, R0[1] + Math.sin(a0 + th) * r * 0.75] as const; });
      return <g key={k}>{dr(smoothPath(pts), sp, W(0.55), 2)}</g>; })}
    <g opacity={rp(t, b[0], 0.6)}>
      <circle cx={R0[0]} cy={R0[1]} r={54} fill="rgba(255,255,255,0.08)" stroke="#fff" strokeWidth={2.5} />
      <circle cx={R0[0]} cy={R0[1]} r={6} fill="#fff" />
    </g>
    <Burst t={t} at={b[1] + 1.2} x={R0[0]} y={R0[1]} r0={54} r1={120} c="#fff" />
    <Lb x={R0[0]} y={R0[1] + 330} s="ẋ = 0" size={48} c="#fff" o={rp(t, b[1] + 0.4)} />
    <Lb x={L0[0]} y={L0[1] + 330} s="ẋ ≠ 0" size={48} c={C.peach} o={rp(t, 0.5)} />
    <Pill x={R0[0]} y={170} s="rival" o={rp(t, b[0])} size={32} />
  </Svg>;
};

// ───────── 6 · T-bills: interest for sitting still — a still coin at the centre of a log spiral P·e^(rt).  b = [treasury, interest]
export const TBillSpiral: F = ({ t, b }) => {
  const cx = 900, cy = 540; const th = (u: number) => u * 6 * Math.PI; const R = (a: number) => 70 * Math.exp(0.075 * a);
  const d = rp(t, b[1] - 0.6, 2.2, EIO); const N = 240;
  const pts = Array.from({ length: N + 1 }, (_, i) => { const a = th(i / N); return [cx + Math.cos(a - Math.PI / 2) * R(a), cy + Math.sin(a - Math.PI / 2) * R(a)] as const; });
  return <>
    <Svg>
      {[0, 1, 2].map((k) => <circle key={k} cx={cx} cy={cy} r={R(th(k / 3 + 1 / 3))} fill="none" stroke={W(0.07)} />)}
      {dr(smoothPath(pts), d, TEAL, 3.5)}
      {Array.from({ length: 12 }, (_, k) => { const u = (k + 1) / 12; const a = th(u); const on = d >= u; return on ? <circle key={k} cx={cx + Math.cos(a - Math.PI / 2) * R(a)} cy={cy + Math.sin(a - Math.PI / 2) * R(a)} r={7 + u * 6} fill={TEAL} opacity={0.9} /> : null; })}
      <g opacity={rp(t, 0.2)}><circle cx={cx} cy={cy} r={48} fill="rgba(255,255,255,0.08)" stroke="#fff" strokeWidth={2.5} /><circle cx={cx} cy={cy} r={5} fill="#fff" /></g>
      <Lb x={1560} y={560} s="P · e^(rt)" size={52} c="#fff" o={rp(t, b[1])} />
      <Pill x={1560} y={640} s="T-bill" o={rp(t, b[0] + 0.3)} size={32} />
    </Svg>
    <LogoAt slug="us-treasury" t={t} at={b[0]} x={1560} y={380} h={110} />
  </>;
};

// ───────── 7 · 2020 and 2021: the T-bill bars are almost zero (the dollar's 17.5 / 29.3 as ghosts).  b = [2021, zero]
export const ZeroFloor: F = ({ t, b }) => {
  const y0 = 780, k = 17; const xs = [700, 1220]; const tb = SRC.tbills.slice(0, 2);
  return <Svg>
    <line x1={360} x2={1560} y1={y0} y2={y0} stroke={W(0.45)} strokeWidth={2} />
    {tb.map(([yr, dol, bill], i) => { const e = rp(t, i ? b[0] : 0.1, 0.6); const hD = dol * k * rp(t, (i ? b[0] : 0.1) + 0.2, 0.8, EIO);
      return <g key={yr} opacity={e}>
        <rect x={xs[i] - 70} y={y0 - hD} width={140} height={hD} fill="none" stroke={C.peach} strokeOpacity={0.35} strokeDasharray="5 7" strokeWidth={2} />
        <Lb x={xs[i]} y={y0 - hD - 16} s={`${dol}`} size={28} c={C.peach} o={0.55} />
        <rect x={xs[i] - 70} y={y0 - Math.max(2, bill * k)} width={140} height={Math.max(2, bill * k)} fill={TEAL} />
        <Big x={xs[i]} y={y0 - 90} s={bill.toFixed(1)} size={130} c="#fff" />
        <Lb x={xs[i]} y={y0 + 56} s={yr} size={36} c="#fff" />
      </g>; })}
    {dr(`M360,${y0 + 0.5} L1560,${y0 + 0.5}`, rp(t, 0.2, 2.5), TEAL, 3)}
    <Pill x={960} y={300} s="T-bills ≈ 0" bg="#fff" o={rp(t, b[1] - 0.2)} size={34} />
  </Svg>;
};

// ───────── 8 · the rising T-bill tide: 0.4, 0.1, 2.0 → 5.1 (2023) → 5.0 (2024); then the dollar above the water; then the closing wedge.
const TB = SRC.tbills.slice(0, 5); // 2020..2024
const Tide: React.FC<{ t: number; lv: number[]; vmax: number; o?: number }> = ({ t, lv, vmax, o = 1 }) => {
  const X = (i: number) => 380 + i * 270, Y = (v: number) => 820 - v * (540 / vmax);
  const surf = Array.from({ length: 101 }, (_, k) => { const u = (k / 100) * 4; const i = Math.min(3, Math.floor(u)); const f = u - i; const g = (1 - Math.cos(f * Math.PI)) / 2; const v = lerp(lv[i], lv[i + 1], g);
    return [lerp(X(0) - 60, X(4) + 60, k / 100), Y(v) + 4 * Math.sin(k * 0.5 - t * 3)] as const; });
  return <g opacity={o}>
    {[0, 5, 10, 20, 30].filter((v) => v <= vmax).map((v) => <g key={v}><line x1={300} x2={1700} y1={Y(v)} y2={Y(v)} stroke={W(v ? 0.07 : 0.4)} /><Lb x={280} y={Y(v) + 9} s={`${v}`} size={24} a="end" /></g>)}
    <path d={`${poly(surf)} L${X(4) + 60},820 L${X(0) - 60},820 Z`} fill={TEAL} fillOpacity={0.2} />
    <path d={poly(surf)} fill="none" stroke={TEAL} strokeWidth={3} />
    {TB.map(([yr], i) => <Lb key={yr} x={X(i)} y={866} s={yr} size={30} c="#fff" />)}
  </g>;
};
export const TideRise: F = ({ t, b }) => {
  const u23 = rp(t, b[0], 1.0, EIO), u24 = rp(t, b[1], 0.8, EIO); const fill = rp(t, 0, 0.8, EIO);
  const lv = [TB[0][2] * fill, TB[1][2] * fill, TB[2][2] * fill, lerp(TB[2][2] * fill, TB[3][2], u23), lerp(lerp(TB[2][2] * fill, TB[3][2], u23), TB[4][2], u24)];
  const X = (i: number) => 380 + i * 270, Y = (v: number) => 820 - v * 54;
  return <>
    <Svg>
      <Tide t={t} lv={lv} vmax={10} />
      {TB.map(([yr, , bill], i) => { const on = i < 3 ? rp(t, 0.5) : i === 3 ? u23 : u24; return <g key={yr} opacity={on}><circle cx={X(i)} cy={Y(lv[i])} r={8} fill="#fff" /><Lb x={X(i)} y={Y(lv[i]) - 22} s={bill.toFixed(1)} size={i >= 3 ? 34 : 26} c="#fff" /></g>; })}
      <Big x={X(3) - 40} y={300} s="5.1" size={150} c="#fff" a="end" o={u23 * (1 - 0.6 * u24)} />
      <Big x={X(4) + 60} y={300} s="5.0" size={150} c="#fff" a="end" o={u24} />
    </Svg>
    <LogoAt slug="us-treasury" t={t} at={0.2} x={500} y={250} h={80} />
  </>;
};
export const AboveWater: F = ({ t, b }) => {
  const sc = rp(t, b[2] - 0.25, 0.7, EIO); const vmax = lerp(10, 30, sc);
  const X = (i: number) => 380 + i * 270, Y = (v: number) => 820 - v * (540 / vmax);
  const lv = TB.map((r) => r[2]);
  const coin = (i: number) => i === 3 ? rp(t, b[0] - 0.2, 0.6) : i === 4 ? rp(t, b[1] - 0.2, 0.6) : rp(t, b[2] + 0.1, 0.5);
  const wedge = rp(t, b[2] + 0.4, 0.8, EIO);
  // upper line 2021 → 2024 through the dollar (29.3 → 9.5), lower 2021 → 2024 through the T-bill (0.1 → 5.0); extended until they meet
  const up = (k: number) => lerp(TB[1][1], TB[4][1], k / 3), lo = (k: number) => lerp(TB[1][2], TB[4][2], k / 3);
  const kx = (TB[1][1] - TB[1][2]) / ((TB[1][1] - TB[4][1]) / 3 + (TB[4][2] - TB[1][2]) / 3); const Xk = (k: number) => X(1 + k);
  return <Svg>
    <Tide t={t} lv={lv} vmax={vmax} />
    {wedge > 0 && <path d={`M${Xk(0)},${Y(up(0))} L${Xk(kx)},${Y(up(kx))} L${Xk(0)},${Y(lo(0))} Z`} fill={C.peach} fillOpacity={0.12 * wedge} />}
    {dr(`M${Xk(0)},${Y(up(0))} L${Xk(kx)},${Y(up(kx))}`, wedge, C.peach, 3, { strokeDasharray: undefined })}
    {dr(`M${Xk(0)},${Y(lo(0))} L${Xk(kx)},${Y(lo(kx))}`, wedge, "#fff", 3)}
    {TB.map(([yr, dol], i) => { const e = coin(i); if (e <= 0) return null; const cy = Y(dol * e + lv[i] * (1 - e)) - (dol < lv[i] ? 0 : 0); const r = 38;
      return <g key={yr}>
        <line x1={X(i)} x2={X(i)} y1={Y(lv[i])} y2={cy} stroke={dol >= lv[i] ? C.peach : NEG} strokeWidth={3} strokeDasharray="3 5" opacity={e} />
        <Coin t={t} x={X(i)} y={cy} r={r} o={e} col={dol >= lv[i] ? C.peach : NEG} />
        <Lb x={X(i) + (i === 4 ? 0 : 0)} y={cy + 10} s={dol.toFixed(1)} size={28} c="#fff" o={e} />
      </g>; })}
    <Big x={1760} y={Y(TB[4][1]) + 40} s="9.5" size={130} c={C.peach} a="end" o={coin(4) * (1 - sc)} />
    <Big x={X(3) - 60} y={Y(TB[3][1]) - 40} s="6.0" size={110} c={C.peach} a="end" o={coin(3) * (1 - sc)} />
  </Svg>;
};
