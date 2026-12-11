// carry2 · 05_crash (2020) — new native figures + small shared primitives (coin, year gauge, 8-hour clock, strike, plug) reused by 06/07.
// Illustrative shapes carry no numbers; every printed value is SRC / CHAPTERS / narration / pure math.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, rng, Tag, EIO, TEAL, GOLD } from "../../gpt2/hooks";
import { LogoAt } from "../../gpt2/media";
import { PAYMENTS } from "../data";

export type P2 = readonly [number, number];
export const W = (a: number) => `rgba(255,255,255,${a})`;
export const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, overflow: "visible" }}>{children}</svg>;
export const Lb = (p: { x: number; y: number; s: string; size?: number; c?: string; a?: "start" | "middle" | "end"; o?: number; w?: number }) =>
  <text x={p.x} y={p.y} fill={p.c ?? C.text2} fontFamily={display} fontSize={p.size ?? 28} fontWeight={p.w ?? 400} textAnchor={p.a ?? "middle"} opacity={p.o ?? 1} style={{ fontVariantNumeric: "tabular-nums" }}>{p.s}</text>;
export const Hero = (p: { x: number; y: number; s: string; size?: number; c?: string; a?: "start" | "middle" | "end"; o?: number }) =>
  <text x={p.x} y={p.y} fill={p.c ?? "#fff"} fontFamily={display} fontSize={p.size ?? 140} fontWeight={300} textAnchor={p.a ?? "middle"} opacity={p.o ?? 1} letterSpacing="-0.04em" style={{ fontVariantNumeric: "tabular-nums" }}>{p.s}</text>;
export const pth = (pts: readonly P2[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
export const dr = (d: string, e: number, stroke: string, sw = 3, extra: React.SVGProps<SVGPathElement> = {}) =>
  <path d={d} fill="none" stroke={stroke} strokeWidth={sw} pathLength={1} strokeDasharray={`${Math.max(0, e)} 1`} strokeLinecap="round" strokeLinejoin="round" {...extra} />;
export const upto = (pts: readonly P2[], e: number) => pts.slice(0, Math.max(2, Math.round(pts.length * c01(e))));
export const walk = (seed: number, n: number, s = 1, m = 0) => { const q = rng(seed); let v = 0; return Array.from({ length: n }, () => (v += m + s * (q() + q() + q() - 1.5))); };
export const money = (v: number) => `$${v.toFixed(2)}`;
export const pct = (v: number, d = 1) => `${v < 0 ? "−" : "+"}${Math.abs(v).toFixed(d)}%`;

/** The dollar: a reeded coin carrying its balance. sy < 1 squashes it (blink). */
export const Coin: React.FC<{ x: number; y: number; r?: number; v: string; t: number; col?: string; o?: number; sy?: number }> = ({ x, y, r = 90, v, t, col = C.peach, o = 1, sy = 1 }) =>
  <g opacity={o} transform={`translate(${x},${y}) scale(1,${sy})`}>
    <circle r={r + 26} fill="none" stroke={col} strokeOpacity={0.18} strokeWidth={1.2} strokeDasharray="2 8" transform={`rotate(${-t * 12})`} />
    <circle r={r} fill="rgba(242,211,190,0.13)" stroke={col} strokeWidth={3} />
    {Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * (r - 3)} y1={Math.sin(a) * (r - 3)} x2={Math.cos(a) * (r - 10)} y2={Math.sin(a) * (r - 10)} stroke={col} strokeOpacity={0.45} strokeWidth={1.3} />; })}
    <circle r={r * 0.8} fill="none" stroke={col} strokeOpacity={0.4} strokeDasharray="3 7" transform={`rotate(${t * 30})`} />
    <text y={r * 0.17} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={r * 0.46} fontWeight={400} letterSpacing="-0.03em" style={{ fontVariantNumeric: "tabular-nums" }}>{v}</text>
  </g>;

/** Year close: the coin inside a 100-tick ring; a mint arc sweeps the year's % of the ring while the balance counts up. b = [start count, end count] (figure-local s). */
export const YearCoin: React.FC<{ t: number; year: string; from: number; to: number; p: number; b: [number, number]; logo?: string; logoAt?: number }> = ({ t, year, from, to, p, b, logo, logoAt = 0 }) => {
  const cx = 960, cy = 470, R = 250; const e = rp(t, 0, 0.6); const u = rp(t, b[0], Math.max(0.4, b[1] - b[0]), EIO); const land = rp(t, b[1], 0.4);
  const a0 = -Math.PI / 2, a1 = a0 + (p / 100) * Math.PI * 2 * u; const big = a1 - a0 > Math.PI ? 1 : 0;
  const arc = u > 0.002 ? `M${cx + Math.cos(a0) * R},${cy + Math.sin(a0) * R} A${R},${R} 0 ${big} 1 ${cx + Math.cos(a1) * R},${cy + Math.sin(a1) * R}` : "";
  return <><Svg>
    <g opacity={e}>
      {Array.from({ length: 100 }, (_, i) => { const a = a0 + (i / 100) * Math.PI * 2; const lit = i < p * u; const r0 = R + 18, r1 = R + (i % 10 ? 32 : 46);
        return <line key={i} x1={cx + Math.cos(a) * r0} y1={cy + Math.sin(a) * r0} x2={cx + Math.cos(a) * r1} y2={cy + Math.sin(a) * r1} stroke={lit ? POS : W(0.3)} strokeWidth={lit ? 3 : 1.4} />; })}
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.12)} strokeWidth={10} />
      {arc && <path d={arc} fill="none" stroke={POS} strokeWidth={10} strokeLinecap="round" />}
      {arc && <circle cx={cx + Math.cos(a1) * R} cy={cy + Math.sin(a1) * R} r={12 + 10 * land} fill={POS} />}
      {land > 0 && <circle cx={cx + Math.cos(a1) * R} cy={cy + Math.sin(a1) * R} r={12 + 70 * land} fill="none" stroke={POS} strokeWidth={3} opacity={1 - land} />}
    </g>
    <Coin x={cx} y={cy} r={150} v={money(lerp(from, to, u))} t={t} o={e} />
    <Hero x={330} y={500} s={year} size={120} c={C.peach} o={rp(t, 0.1)} />
    <Hero x={1590} y={510} s={pct(p * u)} size={120} c={POS} o={rp(t, b[0] - 0.1, 0.3)} />
  </Svg>{logo && <LogoAt slug={logo} t={t} at={logoAt} x={330} y={640} h={58} />}</>;
};

/** 8-hour clock: three marks (00/08/16 h), a hand, a pulse each time the hand crosses a mark. */
export const Clock8: React.FC<{ t: number; x: number; y: number; r: number; speed?: number; col?: string; o?: number }> = ({ t, x, y, r, speed = 0.5, col = POS, o = 1 }) => {
  const turn = t * speed; const ha = -Math.PI / 2 + (turn % 1) * Math.PI * 2;
  return <g opacity={o}>
    <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.45)" stroke={W(0.5)} strokeWidth={2} />
    {Array.from({ length: 24 }, (_, i) => { const a = -Math.PI / 2 + (i / 24) * Math.PI * 2; const k = i % 8 === 0; return <line key={i} x1={x + Math.cos(a) * r * (k ? 0.78 : 0.88)} y1={y + Math.sin(a) * r * (k ? 0.78 : 0.88)} x2={x + Math.cos(a) * r * 0.96} y2={y + Math.sin(a) * r * 0.96} stroke={k ? col : W(0.4)} strokeWidth={k ? 5 : 1.5} />; })}
    {[0, 1, 2].map((k) => { const ph = ((turn * 3 - k) % 3 + 3) % 3; const age = ph < 1 ? (turn * 3 - k) % 1 : 2; const a = -Math.PI / 2 + (k / 3) * Math.PI * 2; const q = ((turn * 3 - k) % 3 + 3) % 3;
      const f = q < 1.2 ? c01(q / 1.2) : 1; void age; return <circle key={k} cx={x + Math.cos(a) * r * 0.87} cy={y + Math.sin(a) * r * 0.87} r={10 + 50 * f} fill="none" stroke={col} strokeWidth={3} opacity={(1 - f) * 0.9} />; })}
    <line x1={x} y1={y} x2={x + Math.cos(ha) * r * 0.82} y2={y + Math.sin(ha) * r * 0.82} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
    <circle cx={x} cy={y} r={8} fill="#fff" />
  </g>;
};

/** A drawn-on X. */
export const Strike: React.FC<{ t: number; at: number; x: number; y: number; s?: number }> = ({ t, at, x, y, s = 160 }) => { const a = rp(t, at, 0.25, EIO), b = rp(t, at + 0.15, 0.25, EIO);
  return <g><line x1={x - s} y1={y - s} x2={lerp(x - s, x + s, a)} y2={lerp(y - s, y + s, a)} stroke={NEG} strokeWidth={10} strokeLinecap="round" opacity={a > 0 ? 1 : 0} />
    <line x1={x + s} y1={y - s} x2={lerp(x + s, x - s, b)} y2={lerp(y - s, y + s, b)} stroke={NEG} strokeWidth={10} strokeLinecap="round" opacity={b > 0 ? 1 : 0} /></g>; };

/** Plug sliding into a socket (s = 0 → 1), click ring after. */
export const PlugSocket: React.FC<{ x: number; y: number; s: number; click: number; k?: number }> = ({ x, y, s, click, k = 1 }) =>
  <g transform={`translate(${x},${y}) scale(${k})`}>
    <rect x={20} y={-80} width={120} height={160} rx={30} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={3} />
    <rect x={34} y={-66} width={92} height={132} rx={22} fill="none" stroke={W(0.3)} strokeWidth={1.5} />
    <rect x={60} y={-34} width={16} height={22} rx={5} fill="#fff" /><rect x={60} y={12} width={16} height={22} rx={5} fill="#fff" />
    <g transform={`translate(${lerp(-260, -10, s)},0)`}>
      <path d="M-120,0 C-220,0 -230,120 -420,120" fill="none" stroke={TEAL} strokeWidth={8} strokeLinecap="round" />
      <rect x={-120} y={-56} width={96} height={112} rx={20} fill={TEAL} />
      <rect x={-24} y={-30} width={58} height={14} rx={7} fill={TEAL} /><rect x={-24} y={16} width={58} height={14} rx={7} fill={TEAL} />
    </g>
    {click > 0 && click < 1 && [0, 0.25].map((d, i) => { const f = c01((click - d) / 0.75); return f > 0 && <circle key={i} cx={80} cy={0} r={90 + 160 * f} fill="none" stroke={POS} strokeWidth={4} opacity={1 - f} />; })}
    {click > 0 && <circle cx={80} cy={-104} r={9} fill={POS} opacity={c01(click * 3)} />}
  </g>;

// ═════════ 1 · pandemic — 3.5 months into the job (27 Nov 2019 → 13 Mar 2020), then the SIR epidemic curves.  b = [world]
const SIR = (() => { let S = 0.999, I = 0.001, R = 0; const out: [number, number, number][] = []; for (let k = 0; k < 150; k++) { out.push([S, I, R]); { const dS = -0.5 * S * I, dR = 0.1 * I; S += dS * 0.42; I += (-dS - dR) * 0.42; R += dR * 0.42; } } return out; })();
export const Pandemic: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const X0 = 300, X1 = 1620, yb = 250; const mv = rp(t, 0.15, 1.7, EIO); const sir = rp(t, b, 1.8, EIO);
  const sx = (k: number) => lerp(X0, X1, k / (SIR.length - 1)), sy = (v: number) => 830 - v * 440;
  const curve = (j: number) => SIR.map((s, k) => [sx(k), sy(s[j])] as P2);
  const arcs = Array.from({ length: 4 }, (_, k) => { const w = (X1 - X0) / 3.5; const a = X0 + k * w, e = Math.min(X1, a + w); return { a, e, d: rp(t, 0.15 + k * 0.4, 0.4) }; });
  return <Svg>
    <line x1={X0} x2={X1} y1={yb} y2={yb} stroke={W(0.35)} strokeWidth={2} />
    {arcs.map(({ a, e, d }, k) => dr(`M${a},${yb} A${(e - a) / 2},${70 * (e - a) / ((X1 - X0) / 3.5)} 0 0 1 ${e},${yb}`, d, C.peach, 2.5, { key: k, strokeOpacity: 0.75 }))}
    <Lb x={X0} y={yb + 90} s="27 Nov 2019" size={26} o={rp(t, 0.1)} />
    <Lb x={X1} y={yb + 90} s="13 Mar 2020" size={26} c="#fff" o={rp(t, 1.4)} />
    <Tag x={(X0 + X1) / 2} y={140} s="3.5 months" size={30} o={rp(t, 0.6)} />
    <Coin x={lerp(X0, X1, mv)} y={yb} r={50} v="$1.00" t={t} o={rp(t, 0, 0.4) * lerp(1, 0.7, sir)} />
    <g opacity={sir > 0 ? 1 : 0}>
      {[600, 830].map((y) => <line key={y} x1={X0} x2={X1} y1={y} y2={y} stroke={W(0.08)} />)}
      {dr(pth(curve(0)), sir, W(0.75), 3.5)}
      {dr(pth(curve(1)), sir, NEG, 6)}
      {dr(pth(curve(2)), sir, TEAL, 3.5)}
      <g opacity={rp(t, b + 1.6)}><Lb x={X1 + 26} y={sy(SIR[SIR.length - 1][0]) + 10} s="S" a="start" c="#fff" size={34} /><Lb x={X1 + 26} y={sy(SIR[SIR.length - 1][2]) + 10} s="R" a="start" c={TEAL} size={34} />
        {(() => { let m = 0; SIR.forEach((s, k) => { if (s[1] > SIR[m][1]) m = k; }); return <Lb x={sx(m)} y={sy(SIR[m][1]) - 24} s="I" c={NEG} size={34} />; })()}</g>
      <Lb x={X1} y={430} s="dI/dt = βSI − γI" a="end" c="#fff" size={36} o={rp(t, b + 0.9)} />
    </g>
  </Svg>;
};

// ═════════ 2 · 13 March: the price walks, then a cliff; the ground cracks.  b = [bitcoin, collapses]
const CR = (() => { const w = walk(73, 150, 0.9, 0.05); const base = w.map((v) => 360 - v * 4); const last = base[base.length - 1];
  const fall = Array.from({ length: 12 }, (_, k) => last + 330 * (1 - Math.pow(1 - (k + 1) / 12, 2))); return [...base, ...fall].map((y, i) => [200 + i * 8.6, y] as P2); })();
export const Cliff13: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const pre = rp(t, 0, Math.max(0.6, b[1] - 0.1), (x) => x); const fall = rp(t, b[1], 0.45, EIO); const n = Math.round(150 * pre) + Math.round(12 * fall);
  const pts = CR.slice(0, Math.max(2, n)); const head = pts[pts.length - 1]; const bot = CR[CR.length - 1]; const crk = rp(t, b[1] + 0.35, 0.6);
  const q = rng(9); const cracks = Array.from({ length: 11 }, (_, k) => { const a = Math.PI * (0.05 + 0.9 * (k / 10)) ; const segs: P2[] = [[bot[0], bot[1]]]; let x = bot[0], y = bot[1]; for (let j = 0; j < 4; j++) { const L = 30 + 40 * q(); const aa = a + (q() - 0.5) * 0.8; x += Math.cos(aa) * L * (k % 2 ? 1 : -1) * 0.9; y += Math.abs(Math.sin(aa)) * L * 0.5 + 6; segs.push([x, y]); } return segs; });
  return <><Svg>
    {[300, 450, 600, 750].map((y) => <line key={y} x1={200} x2={1720} y1={y} y2={y} stroke={W(0.06)} />)}
    <path d={pth(pts.slice(0, Math.min(pts.length, 151)))} fill="none" stroke="#fff" strokeWidth={4} strokeLinejoin="round" />
    {n > 150 && <path d={pth(pts.slice(149))} fill="none" stroke={NEG} strokeWidth={6} strokeLinejoin="round" />}
    <circle cx={head[0]} cy={head[1]} r={10} fill={n > 150 ? NEG : "#fff"} />
    {crk > 0 && <g opacity={crk}><line x1={bot[0] - 260} x2={bot[0] + 260} y1={bot[1] + 2} y2={bot[1] + 2} stroke={W(0.4)} />
      {cracks.map((c, k) => dr(pth(c), crk, NEG, 2.2, { key: k, strokeOpacity: 0.8 }))}
      {[0, 0.3].map((d, k) => { const f = c01((t - b[1] - 0.35 - d) / 0.9); return f > 0 && f < 1 && <circle key={k} cx={bot[0]} cy={bot[1]} r={20 + 220 * f} fill="none" stroke={NEG} strokeWidth={3} opacity={1 - f} />; })}</g>}
    <Tag x={CR[150][0]} y={200} s="13 Mar 2020" size={32} o={rp(t, 0.25)} />
    <line x1={CR[150][0]} x2={CR[150][0]} y1={230} y2={840} stroke="#fff" strokeOpacity={0.35 * rp(t, 0.25)} strokeDasharray="4 8" />
  </Svg><LogoAt slug="bitcoin" t={t} at={b[0]} x={330} y={170} h={64} /></>;
};

// ═════════ 3 · The bill flips: longs → shorts becomes shorts → longs.  b = [flips, shorts pay]
const PHY = Array.from({ length: 34 }, (_, i) => { const a = i * 2.39996, r = 17 * Math.sqrt(i); return [Math.cos(a) * r, Math.sin(a) * r] as P2; });
export const BillFlip: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const L: P2 = [420, 470], S: P2 = [1500, 470]; const ph = rp(t, b[0], 0.7, EIO); const flipped = ph > 0.5; const col = flipped ? NEG : POS; const sx = Math.abs(Math.cos(ph * Math.PI));
  const pay = rp(t, b[1], 0.5); const e = rp(t, 0, 0.5);
  const arcPt = (u: number, up: boolean): P2 => { const x = lerp(L[0] + 130, S[0] - 130, u); const y = 470 + (up ? -1 : 1) * Math.sin(u * Math.PI) * 190; return [x, y]; };
  return <Svg>
    {[L, S].map((p, k) => <g key={k} opacity={e}>{PHY.map((d, i) => <circle key={i} cx={p[0] + d[0]} cy={p[1] + d[1]} r={7} fill={k === 0 ? C.peach : "#fff"} opacity={0.85} />)}
      <circle cx={p[0]} cy={p[1]} r={125} fill="none" stroke={k === 1 && pay > 0 ? NEG : W(0.3)} strokeWidth={k === 1 ? 2 + 3 * pay : 2} /></g>)}
    {pay > 0 && [0, 0.5].map((d, k) => { const f = ((t - b[1]) * 0.9 + d) % 1; return <circle key={k} cx={S[0]} cy={S[1]} r={125 + 120 * f} fill="none" stroke={NEG} strokeWidth={3} opacity={(1 - f) * pay} />; })}
    <Tag x={L[0]} y={650} s="longs" size={30} o={e} /><Tag x={S[0]} y={650} s="shorts" size={30} o={e} />
    {[true, false].map((up) => <path key={String(up)} d={pth(Array.from({ length: 41 }, (_, k) => arcPt(k / 40, up)))} fill="none" stroke={col} strokeOpacity={0.3} strokeWidth={2} strokeDasharray="3 9" />)}
    {Array.from({ length: 14 }, (_, k) => { const u0 = ((t * 0.45 + k / 14) % 1); const u = flipped ? 1 - u0 : u0; const [x, y] = arcPt(u, k % 2 === 0); return <circle key={k} cx={x} cy={y} r={8} fill={col} opacity={e * Math.sin(u0 * Math.PI) * (Math.abs(ph - 0.5) * 2)} />; })}
    <g transform={`translate(960,470) scale(${sx},1)`} opacity={e}>
      <path d="M-90,-130 L90,-130 L90,110 L70,130 L50,110 L30,130 L10,110 L-10,130 L-30,110 L-50,130 L-70,110 L-90,130 Z" fill="rgba(4,9,13,0.6)" stroke={col} strokeWidth={3} />
      {[-80, -50, -20].map((y) => <line key={y} x1={-60} x2={60} y1={y} y2={y} stroke={W(0.4)} strokeWidth={3} />)}
      <text y={70} textAnchor="middle" fill={col} fontFamily={display} fontSize={64} fontWeight={300}>{flipped ? "F < 0" : "F > 0"}</text>
    </g>
    <Lb x={960} y={760} s="8h" size={34} c="#fff" o={e} />
  </Svg>;
};

// ═════════ 4 · Seismograph: −0.3 % in eight hours, then zoom out to all 7 years — still the deepest.  b = [eight hours, worst]
export const Seismo: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const m = rp(t, b[1], 1.3, EIO); const yb = 380, K = 1150; const sp = lerp(28, 1500 / 599, m), x0 = lerp(300, 210, m);
  const n = Math.round(lerp(52 * rp(t, 0, 1.0, (x) => x), 600, m)); const X = (i: number) => x0 + i * sp; const Y = (v: number) => yb - v * K;
  const spike = PAYMENTS[6]; const sk = rp(t, 0.05, 0.9, EIO); const sx = X(6), sy = lerp(yb, Y(spike), sk);
  const pts: P2[] = []; for (let i = 0; i < n; i++) { const x = X(i); if (x > 1740) break; pts.push([x, i === 6 ? sy : Y(PAYMENTS[i])]); }
  return <Svg>
    <line x1={200} x2={1740} y1={yb} y2={yb} stroke={W(0.4)} strokeWidth={1.5} />
    {[-0.1, -0.2, -0.3].map((v) => <g key={v}><line x1={200} x2={1740} y1={Y(v)} y2={Y(v)} stroke={W(0.07)} /><Lb x={1756} y={Y(v) + 9} s={`${v.toFixed(1).replace("-", "−")}%`} a="start" size={22} /></g>)}
    <Lb x={1756} y={yb + 9} s="0" a="start" size={22} />
    {pts.map(([x, y], i) => <line key={i} x1={x} x2={x} y1={yb} y2={y} stroke={y > yb ? NEG : POS} strokeWidth={lerp(7, 2, m)} strokeLinecap="round" opacity={0.9} />)}
    <path d={pth(pts)} fill="none" stroke={W(0.35)} strokeWidth={1.4} />
    <circle cx={sx} cy={sy} r={12} fill={NEG} />
    <line x1={sx} x2={1740} y1={Y(spike)} y2={Y(spike)} stroke={NEG} strokeDasharray="6 8" strokeWidth={2} opacity={rp(t, b[1] + 0.9)} />
    <Hero x={sx + 40} y={Y(spike) + 40} s={`−${(0.3 * sk).toFixed(1)}%`} size={110} a="start" c={NEG} o={rp(t, 0.1, 0.3)} />
    <Tag x={sx + 120} y={Y(spike) + 100} s="8h" size={30} o={rp(t, b[0]) * (1 - m)} />
    <g opacity={rp(t, b[1] + 0.8)}><path d={`M210,190 L210,170 L1740,170 L1740,190`} fill="none" stroke={W(0.5)} strokeWidth={2} /><Tag x={975} y={170} s="7 years" size={30} /></g>
    <Tag x={sx} y={yb - 90} s="13 Mar 2020" size={28} o={rp(t, 0.3) * (1 - m)} />
  </Svg>;
};

// ═════════ 5 · The hedge has to hold: a shock wave runs through spot and perp; springs keep them together.  b = [hold]
export const HoldSprings: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const xs = Array.from({ length: 121 }, (_, k) => 220 + k * 12.5); const v = 520; const pos = -300 + t * v;
  const d = (x: number, gain: number) => gain * 120 * Math.exp(-(((x - pos) / 190) ** 2)) * Math.sin((x - pos) / 38);
  const hold = rp(t, b, 0.5); const e = rp(t, 0, 0.5);
  const yS = 390, yP = 570; const rail = (y0: number, g: number) => xs.map((x) => [x, y0 + d(x, g)] as P2);
  const sp = Array.from({ length: 17 }, (_, k) => 260 + k * 88);
  return <Svg>
    {sp.map((x) => { const a = yS + d(x, 1) + 14, z = yP + d(x, 1.06) - 14; const N = 9; const zz = Array.from({ length: N + 1 }, (_, j) => [x + (j === 0 || j === N ? 0 : j % 2 ? 14 : -14), lerp(a, z, j / N)] as P2);
      return <path key={x} d={pth(zz)} fill="none" stroke={hold > 0 ? POS : W(0.5)} strokeWidth={2.2 + hold} opacity={e} />; })}
    <path d={smoothPath(rail(yS, 1))} fill="none" stroke="#fff" strokeWidth={6} opacity={e} />
    <path d={smoothPath(rail(yP, 1.06))} fill="none" stroke={C.peach} strokeWidth={6} opacity={e} />
    <Tag x={150} y={yS} s="spot" size={28} o={e} /><Tag x={150} y={yP} s="perp" bg={C.peach} size={28} o={e} />
    {hold > 0 && <circle cx={960} cy={480} r={330 + 30 * hold} fill="none" stroke={POS} strokeOpacity={0.35 * hold} strokeWidth={2} strokeDasharray="2 10" />}
  </Svg>;
};

// ═════════ 6 · So I measured it: a vernier caliper closes on the spot/perp gap.  b = [perpetual]
export const Caliper: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const slide = rp(t, 0.15, 1.2, EIO); const xA = 640, xB = lerp(1420, 712, slide); const y0 = 300; const e = rp(t, 0, 0.4); const lab = rp(t, b, 0.5);
  return <Svg><g opacity={e}>
    <rect x={380} y={y0 - 44} width={1240} height={60} rx={6} fill="rgba(4,9,13,0.45)" stroke={W(0.6)} strokeWidth={2} />
    {Array.from({ length: 121 }, (_, k) => { const x = 400 + k * 10; return <line key={k} x1={x} x2={x} y1={y0 - 44} y2={y0 - 44 + (k % 10 ? (k % 5 ? 12 : 20) : 30)} stroke={W(0.7)} strokeWidth={k % 10 ? 1.2 : 2} />; })}
    {Array.from({ length: 13 }, (_, k) => <Lb key={k} x={400 + k * 100} y={y0 - 60} s={String(k)} size={22} />)}
    <path d={`M${xA - 60},${y0 + 16} L${xA},${y0 + 16} L${xA},${y0 + 340} L${xA - 30},${y0 + 340} L${xA - 60},${y0 + 160} Z`} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={2.5} />
    <g transform={`translate(${xB},0)`}>
      <path d={`M0,${y0 + 16} L170,${y0 + 16} L170,${y0 + 90} L60,${y0 + 90} L60,${y0 + 160} L30,${y0 + 340} L0,${y0 + 340} Z`} fill="rgba(4,9,13,0.5)" stroke={C.peach} strokeWidth={2.5} />
      {Array.from({ length: 11 }, (_, k) => <line key={k} x1={8 + k * 9} x2={8 + k * 9} y1={y0 + 16} y2={y0 + 16 + (k % 5 ? 14 : 24)} stroke={C.peach} strokeWidth={k === 7 && slide > 0.98 ? 4 : 1.5} />)}
    </g>
    <rect x={xA + 6} y={y0 + 200} width={20} height={220} rx={4} fill="#fff" />
    <rect x={xA + 32} y={y0 + 200} width={20} height={220} rx={4} fill={C.peach} />
    <g opacity={lab}><Tag x={xA - 140} y={y0 + 470} s="spot" size={28} /><Tag x={xA + 200} y={y0 + 470} s="perp" bg={C.peach} size={28} />
      <line x1={xA + 16} x2={xA - 90} y1={y0 + 420} y2={y0 + 455} stroke={W(0.5)} /><line x1={xA + 42} x2={xA + 150} y1={y0 + 420} y2={y0 + 455} stroke={W(0.5)} /></g>
    <Hero x={1300} y={y0 + 300} s="Δ" size={150} c={C.peach} o={rp(t, 1.2)} />
  </g></Svg>;
};

// ═════════ 7 · Gap histogram: the ±0.15 % band, 98 % inside.  b = [0.15, 98]
const HB = Array.from({ length: 41 }, (_, i) => { const x = -0.3 + i * 0.015; return { x, h: Math.exp(-((x / 0.0645) ** 2) / 2) }; });
export const GapHist: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const X = (v: number) => 960 + v * 2600, yb = 780; const grow = rp(t, 0, 1.0, EIO); const band = rp(t, b[0], 0.6, EIO); const ninety = rp(t, b[1], 0.8, EIO);
  return <Svg>
    <rect x={X(-0.15)} y={270} width={(X(0.15) - X(-0.15)) * band} height={yb - 270} fill={POS} fillOpacity={0.08 + 0.1 * ninety} stroke={POS} strokeOpacity={0.6 * band} strokeDasharray="6 8" />
    {HB.map(({ x, h }, i) => { const inside = Math.abs(x) <= 0.15 + 1e-9; const hh = Math.max(4, h * 440 * rp(t, 0.05 + Math.abs(x) * 2, 0.6, EIO) * grow);
      return <rect key={i} x={X(x) - 15} y={yb - hh} width={30} height={hh} rx={4} fill={inside ? (ninety > 0 ? POS : "#fff") : NEG} opacity={inside ? 0.85 : 0.9} />; })}
    <line x1={X(-0.3) - 30} x2={X(0.3) + 30} y1={yb} y2={yb} stroke={W(0.5)} strokeWidth={2} />
    <Lb x={X(0)} y={yb + 44} s="0" size={26} />
    <g opacity={band}><Lb x={X(-0.15)} y={yb + 44} s="−0.15%" size={30} c="#fff" /><Lb x={X(0.15)} y={yb + 44} s="+0.15%" size={30} c="#fff" /></g>
    <Hero x={960} y={220} s={`${Math.round(98 * ninety)}%`} size={130} c={POS} o={rp(t, b[1], 0.3)} />
  </Svg>;
};

// ═════════ 8 · Polar gap map: 7 years around the circle, radius = log |gap|; one outlier at 1.8 %.  b = [one point eight]
const GR = (g: number) => Math.max(12, 40 + 150 * Math.log10(g / 0.01));
const GP = (() => { const q = rng(404); const N = 900; return Array.from({ length: N }, (_, i) => { const z = (q() + q() + q() + q() - 2) * 1.73; let g = 0.025 * Math.exp(0.87 * z); g = Math.min(0.9, g); return { a: (i / N) * Math.PI * 2, g }; }); })();
export const GapPolar: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cx = 860, cy = 500; const sw = rp(t, 0, 1.6, (x) => x); const out = rp(t, b, 0.6, EIO); const oa = -Math.PI / 2 + 0.12 * Math.PI * 2;
  return <Svg>
    {[0.01, 0.1, 1].map((g) => <g key={g}><circle cx={cx} cy={cy} r={GR(g)} fill="none" stroke={W(0.16)} strokeDasharray="2 8" /><Lb x={cx - GR(g) - 8} y={cy + 8} s={`${g}%`} a="end" size={22} /></g>)}
    <circle cx={cx} cy={cy} r={GR(0.15)} fill={POS} fillOpacity={0.06} stroke={POS} strokeWidth={3} opacity={rp(t, 0.3)} />
    {GP.map((p, i) => { const a = -Math.PI / 2 + p.a; if (p.a > sw * Math.PI * 2) return null; const r = GR(p.g); return <circle key={i} cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r} r={3.2} fill={p.g <= 0.15 ? POS : NEG} opacity={0.75} />; })}
    <line x1={cx} y1={cy} x2={cx + Math.cos(-Math.PI / 2 + sw * Math.PI * 2) * 500} y2={cy + Math.sin(-Math.PI / 2 + sw * Math.PI * 2) * 500} stroke={W(0.5)} strokeWidth={2} opacity={sw < 1 ? 1 : 0} />
    <Tag x={cx} y={cy - GR(0.15) - 32} s="±0.15%" bg={POS} size={26} o={rp(t, 0.4)} />
    <Hero x={1330} y={720} s="98%" size={110} c={POS} a="start" o={rp(t, 0.6)} /><line x1={cx + GR(0.15) * 0.75} y1={cy + GR(0.15) * 0.68} x2={1320} y2={690} stroke={POS} strokeWidth={1.5} opacity={rp(t, 0.6)} />
    {out > 0 && <g><line x1={cx} y1={cy} x2={cx + Math.cos(oa) * GR(1.8) * out} y2={cy + Math.sin(oa) * GR(1.8) * out} stroke={NEG} strokeWidth={3} />
      <circle cx={cx + Math.cos(oa) * GR(1.8)} cy={cy + Math.sin(oa) * GR(1.8)} r={14 * out} fill={NEG} />
      <circle cx={cx + Math.cos(oa) * GR(1.8)} cy={cy + Math.sin(oa) * GR(1.8)} r={14 + 40 * ((t * 1.2) % 1)} fill="none" stroke={NEG} opacity={1 - ((t * 1.2) % 1)} />
      <Hero x={cx + Math.cos(oa) * GR(1.8) + 50} y={cy + Math.sin(oa) * GR(1.8) + 30} s={`${(1.8 * out).toFixed(1)}%`} size={88} a="start" c={NEG} /></g>}
  </Svg>;
};

// ═════════ 9 · Coins fell, the short gained, the dollar barely blinked: two opposite vectors on the coin, Σ = 0.  b = [coins, short, blinked]
const BT = walk(21, 120, 1, 0.55);
export const Blink: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 470; const d1 = rp(t, b[0], 0.8, EIO), d2 = rp(t, b[1], 0.8, EIO), sum = rp(t, b[1] + 0.8, 0.6);
  const bl = c01(1 - Math.abs((t - b[2] - 0.15) / 0.15)); const sy = 1 - 0.92 * bl;
  const mx = Math.max(...BT); const tr = (sgn: number) => BT.map((v, i) => [200 + i * 12.9, cy + sgn * (v / mx) * 300] as P2);
  return <Svg>
    {dr(pth(tr(1)), d1, NEG, 4, { strokeOpacity: 0.7 })}
    {dr(pth(tr(-1)), d2, POS, 4, { strokeOpacity: 0.7 })}
    {dr(`M200,${cy} L1740,${cy}`, sum, "#fff", 3)}
    <line x1={cx} x2={cx} y1={cy + 120} y2={cy + 120 + 200 * d1} stroke={NEG} strokeWidth={10} strokeLinecap="round" />
    <path d={`M${cx - 22},${cy + 100 + 200 * d1} L${cx},${cy + 132 + 200 * d1} L${cx + 22},${cy + 100 + 200 * d1}`} fill={NEG} opacity={d1 > 0.05 ? 1 : 0} />
    <line x1={cx} x2={cx} y1={cy - 120} y2={cy - 120 - 200 * d2} stroke={POS} strokeWidth={10} strokeLinecap="round" />
    <path d={`M${cx - 22},${cy - 100 - 200 * d2} L${cx},${cy - 132 - 200 * d2} L${cx + 22},${cy - 100 - 200 * d2}`} fill={POS} opacity={d2 > 0.05 ? 1 : 0} />
    <Tag x={cx + 120} y={cy + 300} s="coins" bg={NEG} size={28} o={d1} /><Tag x={cx + 120} y={cy - 300} s="short" bg={POS} size={28} o={d2} />
    <Coin x={cx} y={cy} r={110} v="$1.00" t={t} sy={sy} />
    <Hero x={1420} y={cy - 30} s="Σ = 0" size={84} c="#fff" a="start" o={sum} />
  </Svg>;
};

// ═════════ 10 · Panic → rally: the price V, the bill turns positive again, the leverage rings return.  b = [rally, leverage]
const VP = (() => { const w = walk(33, 90, 0.8); return w.map((v, i) => { const u = i / 89; const shape = u < 0.25 ? -u * 4 * 0.45 : -0.45 + (u - 0.25) / 0.75 * 1.0; return [200 + i * 9, 520 - shape * 330 - v * 5] as P2; }); })();
export const Rally: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const d = rp(t, 0, b[0] + 0.6, (x) => x); const pts = upto(VP, d); const h = pts[pts.length - 1]; const lev = rp(t, b[1], 0.6, EIO);
  const q = rng(61); const pulses = Array.from({ length: 36 }, (_, i) => { const u = i / 35; return (u < 0.15 ? -0.4 : 0.1 + 0.9 * u) * (0.6 + 0.6 * q()); });
  return <Svg>
    <path d={pth(pts)} fill="none" stroke="#fff" strokeWidth={4} strokeLinejoin="round" />
    <circle cx={h[0]} cy={h[1]} r={9} fill="#fff" />
    {[20, 50, 100].map((L, k) => { const r = (2000 / L) * lev; return <g key={L} opacity={rp(t, b[1] + k * 0.25, 0.4)}><circle cx={h[0]} cy={h[1]} r={r} fill="none" stroke={NEG} strokeWidth={2} strokeDasharray="4 6" />
      <Lb x={h[0] - r - 12} y={h[1] + 10} s={`${L}×`} a="end" c={NEG} size={k === 2 ? 22 : 28} o={k === 2 ? 0 : 1} /></g>; })}
    <Hero x={h[0] + 40} y={h[1] - 120} s="100×" size={70} c={NEG} a="start" o={rp(t, b[1] + 0.5)} />
    <line x1={1110} x2={1740} y1={560} y2={560} stroke={W(0.4)} />
    {pulses.map((v, i) => { const e = rp(t, 0.3 + i * 0.07, 0.3); return <line key={i} x1={1130 + i * 17} x2={1130 + i * 17} y1={560} y2={560 - v * 220 * e} stroke={v < 0 ? NEG : POS} strokeWidth={9} strokeLinecap="round" />; })}
    <Clock8 t={t} x={1430} y={260} r={70} speed={0.7} o={rp(t, 0.6)} />
  </Svg>;
};

// ═════════ 12–14 · No forecast / no chart pattern / just rent
const FW = walk(5, 70, 1, 0.2);
export const NoForecast: React.FC<{ t: number }> = ({ t }) => {
  const pts = FW.map((v, i) => [300 + i * 9, 520 - v * 9] as P2); const h = pts[pts.length - 1]; const c = rp(t, 0, 0.4, EIO);
  const up = Array.from({ length: 21 }, (_, k) => [h[0] + k * 30 * c, h[1] - Math.sqrt(k / 20) * 230 * c] as P2), dn = up.map(([x, y]) => [x, 2 * h[1] - y] as P2);
  return <Svg><path d={pth(pts)} fill="none" stroke="#fff" strokeWidth={4} />
    <path d={`${pth(up)} L${dn.slice().reverse().map((p) => `${p[0]},${p[1]}`).join(" L")} Z`} fill={C.peach} fillOpacity={0.14} stroke={C.peach} strokeWidth={2.5} />
    <Lb x={h[0] + 300} y={h[1] + 12} s="σ√t" size={44} c={C.peach} /><Strike t={t} at={0.35} x={h[0] + 300} y={h[1]} s={170} /></Svg>;
};
const HS = [0, 1, 2, 3, 2.2, 1.6, 3.2, 5, 6.4, 5, 3.4, 1.8, 3, 3.8, 3, 1.8, 0.8, 0.2];
export const NoPattern: React.FC<{ t: number }> = ({ t }) => {
  const q = rng(12); const cs = HS.map((v, i) => { const o = i ? HS[i - 1] : v - 0.4; const hi = Math.max(o, v) + 0.4 * q(), lo = Math.min(o, v) - 0.4 * q(); return { o, c: v, hi, lo }; });
  const X = (i: number) => 460 + i * 58, Y = (v: number) => 700 - v * 72;
  return <Svg>{cs.map((k, i) => { const e = rp(t, i * 0.025, 0.25); return <g key={i} opacity={e}><line x1={X(i)} x2={X(i)} y1={Y(k.hi)} y2={Y(k.lo)} stroke={W(0.7)} strokeWidth={2} />
      <rect x={X(i) - 16} y={Y(Math.max(k.o, k.c))} width={32} height={Math.max(4, Math.abs(Y(k.o) - Y(k.c)))} fill={k.c >= k.o ? POS : NEG} rx={3} /></g>; })}
    <line x1={X(0)} x2={X(17)} y1={Y(1.7)} y2={Y(1.7)} stroke={GOLD} strokeWidth={3} strokeDasharray="10 8" opacity={rp(t, 0.3)} />
    <Strike t={t} at={0.45} x={X(8.5)} y={Y(3)} s={230} /></Svg>;
};
export const JustRent: React.FC<{ t: number }> = ({ t }) => <Svg>
  <Clock8 t={t} x={960} y={450} r={250} speed={0.55} o={rp(t, 0, 0.4)} />
  <Tag x={960} y={790} s="rent" bg={POS} size={40} o={rp(t, 0.2)} />
</Svg>;
