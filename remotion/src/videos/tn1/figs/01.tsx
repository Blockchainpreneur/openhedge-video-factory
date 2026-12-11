// TN1 · 01_cold (29.7 s) — one continuous hectic scene, every beat keyed to a spoken word. NO coral/loss styling (first minute never anticipates failure).
// q1 $1,600 · q2 legend tag + Dennis monogram + $350,000,000 · q3 rule card + staircase · q4 23 dots → ring, chips · q5 5-year ring + $175,000,000 (source tag)
// q6 NineOne neutral + "?" · o1–o3 four promise cards (neutral copy of Promises4: its glyphs use coral) · loop → Ladder5 step 1 (hand-off to act 03).
// Also exports the shared helpers used by figs/02 and figs/09 (Amb, Hits, Mono, Flow, slamS, pk, Hud ...).
import React from "react";
import { Rings, Rays } from "../../orb2/figs/01";
import { fmtN, slam } from "../../exits1/figs/01";
import { QMark, Shell, TagPill, NineOne, Ladder5, PROMISES_TN } from "../story";
import { SRC } from "../data";
import { Svg, Lb, Big, Pill, TickRing, dr, count, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, POS, C, display } from "../../bots/motifs";

export const slamS = (t: number, at: number) => (t >= at ? 0.88 + 0.12 * slam(t, at) : 0);
export const pk = (t: number, at: number, w = 0.4) => (t < at ? 0 : Math.max(0, 1 - (t - at) / w));
export const mv = (a: number[], b: number[], e: number) => a.map((v, i) => lerp(v, b[i], e));

/** Idle motion layer: breathing Shell lattices, slow tick ring, drifting motes. Draw inside <Svg>. */
export const Amb: React.FC<{ t: number; o?: number; sx?: number; sy?: number }> = ({ t, o = 1, sx = 960, sy = 540 }) => <g opacity={o}>
  <Shell x={sx} y={sy} t={t} r={78} rings={4} col={POS} o={0.16} />
  <Shell x={sx - 760} y={sy + 300} t={t + 3} r={54} rings={2} col={TEAL} o={0.12} />
  <Shell x={sx + 780} y={sy - 280} t={t + 6} r={54} rings={2} col={LILAC} o={0.12} />
  <TickRing x={sx} y={sy} r={500} t={t} n={140} major={14} c={W(0.2)} o={0.5} spin={-3} />
  {Array.from({ length: 34 }, (_, k) => { const R = rng(k + 3); const x0 = 90 + R() * 1740, sp = 14 + R() * 30, y0 = R() * 1000;
    return <circle key={k} cx={x0 + 20 * Math.sin(t * 0.7 + k)} cy={(((y0 - t * sp) % 1000) + 1000) % 1000 + 40} r={1.6 + R() * 1.6} fill={k % 3 ? W(0.5) : POS} opacity={0.2 + 0.16 * Math.sin(t * 2 + k)} />; })}
</g>;

/** Ring bursts keyed to word times: [at, x, y, colour, R] (each lives 1 s). */
export type Hit = [number, number, number, string, number];
export const Hits: React.FC<{ t: number; list: Hit[]; rays?: boolean }> = ({ t, list, rays = false }) => <g>
  {list.map(([at, x, y, c, R], k) => t >= at && t < at + 1 ? <g key={k}><Rings x={x} y={y} t={t} at={at} c={c} R={R} n={2} />{rays && <Rays x={x} y={y} t={t} at={at} c={c} n={12} r0={R * 0.3} r1={R * 0.4} />}</g> : null)}
</g>;

/** Quadratic dot stream a→b between t0 and t1 (hand-off flow). */
export const Flow: React.FC<{ t: number; a: readonly [number, number]; b: readonly [number, number]; t0: number; t1: number; c: string; n?: number; dur?: number; lift?: number }> = ({ t, a, b, t0, t1, c, n = 10, dur = 0.9, lift = 120 }) => {
  if (t < t0 || t > t1 + 0.5) return null; const mx = (a[0] + b[0]) / 2, my = Math.min(a[1], b[1]) - lift; const fo = 1 - rp(t, t1, 0.4);
  return <g opacity={fo}>
    <path d={`M${a[0]},${a[1]} Q${mx},${my} ${b[0]},${b[1]}`} fill="none" stroke={c} strokeOpacity={0.2} strokeWidth={1.4} strokeDasharray="3 7" />
    {Array.from({ length: n }, (_, k) => { const s = ((t - t0) / dur + k / n) % 1; const u = 1 - s; const x = u * u * a[0] + 2 * u * s * mx + s * s * b[0]; const y = u * u * a[1] + 2 * u * s * my + s * s * b[1];
      return <circle key={k} cx={x} cy={y} r={3 + 3 * Math.sin(s * Math.PI)} fill={c} opacity={0.9 * Math.sin(s * Math.PI)} />; })}</g>;
};

const circ = (x: number, y: number, r: number) => `M${x - r},${y} a${r},${r} 0 1,1 ${2 * r},0 a${r},${r} 0 1,1 ${-2 * r},0`;
/** Monogram badge (no photos exist): thin ring + initials + name pill. */
export const Mono: React.FC<{ x: number; y: number; r?: number; t: number; at: number; ini: string; name?: string; nameAt?: number; col?: string; o?: number; ns?: number }> = ({ x, y, r = 110, t, at, ini, name, nameAt, col = "#fff", o = 1, ns = 34 }) => {
  const e = rp(t, at, 0.7, EZ); const ie = rp(t, at + 0.25, 0.4, EZ);
  return <g opacity={o}>
    <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.55)" opacity={c01(e * 2)} />
    {dr(circ(x, y, r), e, col, 2.6)}
    <TickRing x={x} y={y} r={r + 16} t={t} n={48} major={6} c={col} o={0.55 * e} spin={10} />
    <g transform={`translate(${x},${y + r * 0.34}) scale(${0.7 + 0.3 * ie})`} opacity={ie}><text textAnchor="middle" fill={col} fontFamily={display} fontWeight={300} fontSize={r * 0.95} letterSpacing="0.02em">{ini}</text></g>
    {name && <g transform={`translate(${x},${y + r + 62}) scale(${t >= (nameAt ?? at) ? slamS(t, nameAt ?? at) : 0.9})`} opacity={rp(t, (nameAt ?? at) - 0.05, 0.2)}><Pill x={0} y={0} s={name} size={ns} /></g>}
  </g>;
};

/** Big counter drawn with scale (so the same node can shrink into the HUD). */
export const Cnt: React.FC<{ p: number[]; s: string; size: number; c?: string; o?: number; land?: number; t: number }> = ({ p, s, size, c = "#fff", o = 1, land, t }) =>
  <g transform={`translate(${p[0]},${p[1]}) scale(${p[2] * (land !== undefined && t >= land ? slamS(t, land) : 1)})`} opacity={o}><Big x={0} y={0} s={s} size={size} c={c} /></g>;

// ───────────────────────── promise cards (neutral copy of story.Promises4: no coral) ─────────────────────────
const XS = [330, 750, 1170, 1590], PY = 560;
const P4N: React.FC<{ t: number; on: number[]; dk: number; hit: number[]; o?: number }> = ({ t, on, dk, hit, o = 1 }) => {
  const icon = (i: number) => {
    const u = (t * 0.45) % 1;
    switch (i) {
      case 0: { const pts: [number, number][] = [[-44, 30], [-44, -10], [-14, -10], [-14, -34], [16, -34], [16, -50], [44, -50]]; const L = [0, 40, 70, 94, 124, 140, 168]; const s = u * 168; let k = 0; while (k < 5 && s > L[k + 1]) k++;
        const f = (s - L[k]) / (L[k + 1] - L[k]); const px = lerp(pts[k][0], pts[k + 1][0], f), py = lerp(pts[k][1], pts[k + 1][1], f);
        return <g><path d="M-44,30 L-44,-10 L-14,-10 L-14,-34 L16,-34 L16,-50 L44,-50" fill="none" stroke={POS} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /><circle cx={px} cy={py} r={7} fill="#fff" /><circle cx={44} cy={-50} r={6} fill={POS} /></g>; }
      case 1: return <g><line x1={-46} x2={46} y1={-22} y2={-22} stroke={POS} strokeWidth={2.5} /><line x1={-46} x2={46} y1={26} y2={26} stroke={W(0.75)} strokeWidth={2.5} strokeDasharray="6 5" strokeDashoffset={-t * 20} /><path d={`M0,${-18 + 6 * Math.sin(t * 4)} V22`} stroke="#fff" strokeWidth={2.5} /><path d="M-8,14 L0,24 L8,14" fill="none" stroke="#fff" strokeWidth={2.5} /></g>;
      case 2: return <g>{Array.from({ length: 9 }, (_, k) => <rect key={k} x={-52 + k * 8} y={14} width={6} height={20 + 10 * c01(1 - Math.abs(k - ((t * 6) % 12 - 1)) / 1.6)} fill={W(0.55 + 0.35 * c01(1 - Math.abs(k - ((t * 6) % 12 - 1)) / 1.6))} />)}<rect x={26} y={-46} width={12} height={80} fill={POS} /></g>;
      default: { const sl = 0.5 + 0.5 * Math.sin(t * 2.2); return <g><rect x={-34} y={-46} width={68} height={56} rx={12} fill="none" stroke="#fff" strokeWidth={2.5} /><line x1={-14} x2={-14} y1={10} y2={44} stroke="#fff" strokeWidth={5} strokeLinecap="round" /><line x1={14} x2={14} y1={10} y2={44} stroke="#fff" strokeWidth={5} strokeLinecap="round" /><path d={`M0,-46 V${-78 + 8 * sl}`} stroke={C.peach} strokeWidth={4} strokeLinecap="round" /></g>; }
    }
  };
  return <g opacity={o}>{PROMISES_TN.map((p, i) => { const e = rp(t, on[i] ?? 99, 0.5); const d = i === 0 ? dk : 0; const x = i === 0 ? lerp(XS[0], 150, d) : XS[i]; const y = (i === 0 ? lerp(PY, 330, d) : PY) + (1 - e) * 40; const sc = i === 0 ? lerp(1, 0.42, d) : 1;
    const h = pk(t, hit[i] ?? 99, 0.5); const spin = 6 + 24 * h;
    return <g key={p} opacity={e} transform={`translate(${x},${y}) scale(${sc * (1 + 0.05 * h)})`}>
      <circle r={128} fill="rgba(4,9,13,0.5)" stroke={h > 0 ? POS : W(0.28)} strokeWidth={h > 0 ? 3 : 1.5} />
      <TickRing x={0} y={0} r={142} t={t} n={60} major={6} c={POS} o={0.45 + 0.4 * h} spin={spin} />
      <text y={-160} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={40} fontWeight={300}>{i + 1}</text>
      {icon(i)}
      <text y={190} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={30} opacity={1 - d}>{p}</text>
    </g>; })}</g>;
};

// ───────────────────────── the 23 dots (21 mint + 2 lilac) ─────────────────────────
const DOTS = Array.from({ length: 23 }, (_, i) => { const R = rng(i * 7 + 3); return { x0: 140 + R() * 1640, y0: 250 + R() * 640, ph: R() * 6 }; });
const ICO: React.FC<{ k: number; x: number; y: number; e: number; t: number }> = ({ k, x, y, e, t }) => <g transform={`translate(${x},${y}) scale(${0.6 + 0.4 * e})`} opacity={e}>
  <circle r={44} fill="rgba(4,9,13,0.6)" stroke={W(0.6)} strokeWidth={2} />
  {k === 0 && <g stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round"><rect x={-16} y={-20} width={26} height={34} rx={3} /><rect x={-10} y={-26} width={26} height={34} rx={3} /><line x1={-4} x2={10} y1={-12} y2={-12} /><line x1={-4} x2={10} y1={-4} y2={-4} /></g>}
  {k === 1 && <g stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round"><circle cx={-8} cy={14} r={8} fill="#fff" /><line x1={0} x2={0} y1={14} y2={-22} /><path d={`M0,-22 q16,${4 + 3 * Math.sin(t * 5)} 14,18`} /></g>}
  {k === 2 && <g>{[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => (r + c) % 2 ? <rect key={`${r}${c}`} x={-24 + c * 12} y={-24 + r * 12} width={12} height={12} fill="#fff" opacity={0.8} /> : null))}</g>}
</g>;

export const Cold: React.FC<{ t: number; B: Record<string, number> }> = ({ t, B }) => {
  // ── HUD counters: $1,600 → $350,000,000 (legend) and $175,000,000 (source)
  const e2 = rp(t, 2.168, 0.7, EIO), eh = rp(t, 6.953, 0.8, EIO), e3 = rp(t, 17.55, 0.7, EIO);
  const c1 = mv(mv([960, 430, 1], [470, 330, 0.72], e2), [250, 100, 0.35], eh);
  const c2 = mv([1330, 330, 0.8], [760, 100, 0.43], eh);
  const c3 = mv([1450, 600, 1], [1420, 100, 0.5], e3);
  const v1 = count(t, 0, B.dol, SRC.stake), v2 = count(t, B.turned, B.mil - B.turned, 350_000_000), v3 = count(t, B.one, B.mil2 - B.one, 175_000_000);
  const arrow = rp(t, B.rich, 0.5); const ay = lerp(292, 80, eh);
  const ax0 = lerp(700, 365, eh), ax1 = lerp(960, 545, eh);
  const legTag = mv([1330, 455], [770, 168], eh); const srcTag = mv([1450, 700], [1420, 168], e3);
  // ── rule staircase (thin line across the top band) + traveler
  const stair = "M300,300 L460,300 L460,280 L660,280 L660,262 L880,262 L880,246 L1120,246 L1120,230 L1380,230 L1380,214 L1700,214 L1700,200 L1840,200";
  const stE = rp(t, B.rule, 1.2, EIO); const stO = t < B.q4 ? 1 : 0.35 * (1 - rp(t, B.o1 - 0.3, 0.4));
  const tu = (t * 0.16) % 1; const stPts = [[300, 300], [460, 300], [460, 280], [660, 280], [660, 262], [880, 262], [880, 246], [1120, 246], [1120, 230], [1380, 230], [1380, 214], [1700, 214], [1700, 200], [1840, 200]];
  const sIdx = Math.min(12, Math.floor(tu * 13)); const sf = tu * 13 - sIdx; const tx = lerp(stPts[sIdx][0], stPts[sIdx + 1][0], sf), ty = lerp(stPts[sIdx][1], stPts[sIdx + 1][1], sf);
  // ── phase windows
  const gA2 = rp(t, 2.168, 0.4) * (1 - rp(t, 7.0, 0.5));
  const gB = rp(t, B.q4, 0.2) * (1 - rp(t, 12.6, 0.3));
  const em = rp(t, B.q5, 0.8, EIO); const ringO = (1 - rp(t, 17.4, 0.5));
  const rc = [lerp(960, 380, em), lerp(600, 620, em), lerp(165, 105, em)];
  const gC = rp(t, B.q5, 0.3) * (1 - rp(t, 17.4, 0.5));
  const gD = rp(t, B.q6, 0.3) * (1 - rp(t, 20.7, 0.4));
  const gE = rp(t, B.o1 - 0.3, 0.4); const gL = rp(t, B.loop, 0.4);
  const dk = rp(t, B.q4, 0.7, EIO) * (1 - rp(t, B.o1 - 0.2, 0.6, EIO));
  const chipE = (at: number) => rp(t, at - 0.05, 0.3, EZ);
  return <><Svg>
    <Amb t={t} o={1 - 0.5 * gL} />
    {/* rule staircase */}
    <g opacity={stO * (1 - gL)}>{dr(stair, stE, POS, 2.4)}<path d={stair} fill="none" stroke={W(0.12)} strokeWidth={1.2} strokeDasharray="3 8" opacity={stE} />
      {stE > 0.95 && <><circle cx={tx} cy={ty} r={7} fill="#fff" /><circle cx={tx} cy={ty} r={16} fill="none" stroke={POS} strokeOpacity={0.5} /></>}</g>
    {/* q1: TickRing + counter burst */}
    <g opacity={1 - eh}><TickRing x={960} y={375} r={330} t={t} n={90} major={9} c={W(0.35)} o={0.6} e={rp(t, 0, 1.0, EIO)} spin={8} /></g>
    <Cnt p={c1} s={`$${fmtN(v1)}`} size={160} land={B.dol} t={t} o={rp(t, 0, 0.2)} />
    {/* q2 phase: empty slot → $350M, arrow, legend tag, Dennis badge */}
    <g opacity={gA2}>
      <rect x={1330 - 330} y={235} width={660} height={130} rx={24} fill="none" stroke={W(0.4)} strokeWidth={2.4} strokeDasharray="10 9" strokeDashoffset={-t * 14} opacity={1 - rp(t, B.turned, 0.3)} />
      <text x={1330} y={330} textAnchor="middle" fill={W(0.4)} fontFamily={display} fontSize={110} fontWeight={300} opacity={(1 - rp(t, B.turned, 0.3)) * rp(t, B.says, 0.3)}>?</text>
      <Mono x={960} y={650} r={90} t={t} at={B.rich} ini="RD" name="Richard Dennis" nameAt={B.den} col={GOLD} />
      <Flow t={t} a={[660, 560]} b={[1330, 400]} t0={B.rich} t1={B.mil} c={GOLD} n={10} lift={80} />
    </g>
    <Cnt p={c2} s={`$${fmtN(v2)}`} size={130} land={B.mil} t={t} c={t >= B.mil ? GOLD : "#fff"} o={rp(t, B.turned - 0.1, 0.25)} />
    <g opacity={arrow}><line x1={ax0} x2={ax1 - 24} y1={ay} y2={ay} stroke="#fff" strokeWidth={4} strokeDasharray="14 10" strokeDashoffset={-t * 30} /><path d={`M${ax1 - 40},${ay - 16} L${ax1 - 10},${ay} L${ax1 - 40},${ay + 16}`} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      {[0, 1, 2].map((k) => { const u = ((t * 0.9 + k / 3) % 1); return <circle key={k} cx={lerp(ax0, ax1 - 30, u)} cy={ay} r={5} fill={GOLD} opacity={Math.sin(u * Math.PI)} />; })}</g>
    <TagPill x={legTag[0]} y={legTag[1]} t={t} kind="legend" e={rp(t, B.legend, 0.4)} size={lerp(30, 26, eh)} />
    {/* rule card enters at q3 (neutral copy), docks at q4 */}
    <P4N t={t} on={[B.q3, B.o1, B.o2, B.o3]} dk={dk} hit={[B.rule, B.stop, B.arith, B.plug]} o={1} />
    <g opacity={dk}><text x={150} y={420} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={28}>The rule</text></g>
    {/* q4: 23 dots → ring, chips */}
    {(() => { const cx = rc[0], cy = rc[1], R = rc[2]; const vis = rp(t, B.taught - 0.1, 0.2) * (t < 17.4 ? 1 : ringO); const ringLine = rp(t, 9.5, 0.6);
      return <g opacity={vis}>
        {dr(circ(cx, cy, R), ringLine, W(0.5), 1.6)}
        {DOTS.map((d, i) => { const e = rp(t, B.taught + i * 0.04, 0.6, EZ); const a = (i / 23) * Math.PI * 2 - Math.PI / 2 + t * 0.12; const px = lerp(d.x0, cx + Math.cos(a) * R, e), py = lerp(d.y0, cy + Math.sin(a) * R, e);
          const grp = i % 3; const p = pk(t, [B.clerks, B.music, B.chess][grp], 0.6); const lil = i >= 21;
          return <circle key={i} cx={px} cy={py} r={(lil ? 10 : 7) * (0.85 + 0.15 * Math.sin(t * 3 + d.ph)) + 6 * p} fill={lil ? LILAC : POS} opacity={0.9} />; })}
        <g transform={`translate(${cx},${cy + 24 * 1}) scale(${lerp(1, 0.65, em) * (t >= 9.5 ? slamS(t, 9.5) : 1)})`} opacity={rp(t, 9.5, 0.25)}><Big x={0} y={0} s="23" size={110} c="#fff" /></g>
        <g opacity={rp(t, 9.7, 0.3)}><Lb x={cx} y={cy + 76 * lerp(1, 0.75, em)} s="21 + 2" size={40} c={W(0.85)} /></g>
      </g>; })()}
    <g opacity={gB}>
      {[["Clerks", B.clerks, 560, 440, 0], ["Musicians", B.music, 1360, 440, 1], ["Chess players", B.chess, 960, 850, 2]].map(([s, at, x, y, k]) => { const a = at as number, X = x as number, Y = y as number;
        return <g key={s as string}><ICO k={k as number} x={X} y={Y - 80} e={chipE(a)} t={t} />
          <g transform={`translate(${X},${Y}) scale(${t >= a ? slamS(t, a) : 0.9})`} opacity={rp(t, a - 0.05, 0.2)}><Pill x={0} y={0} s={s as string} size={40} /></g>
          {t >= a && <Flow t={t} a={[X, Y - 40]} b={[960, 600]} t0={a} t1={a + 0.8} c={k === 2 ? LILAC : POS} n={8} lift={60} />}</g>; })}
    </g>
    {/* q5: 5-year ring + $175,000,000 */}
    <g opacity={gC}>
      <TickRing x={960} y={620} r={150} t={t} n={60} major={12} c={W(0.5)} o={0.8} spin={-6} e={rp(t, B.q5, 0.5)} />
      {[0, 1, 2, 3, 4].map((k) => { const a0 = -Math.PI / 2 + (k / 5) * Math.PI * 2 + 0.06, a1 = -Math.PI / 2 + ((k + 1) / 5) * Math.PI * 2 - 0.06; const on = rp(t, B.q5 + 0.05 + k * 0.28, 0.35);
        const d = `M${960 + Math.cos(a0) * 190},${620 + Math.sin(a0) * 190} A190,190 0 0 1 ${960 + Math.cos(a1) * 190},${620 + Math.sin(a1) * 190}`;
        return <g key={k}>{dr(d, 1, W(0.2), 2)}{on > 0 && dr(d, on, TEAL, 5)}</g>; })}
      <g transform={`translate(960,672) scale(${t >= B.years ? slamS(t, B.years) : 0.9})`} opacity={rp(t, B.q5 - 0.05, 0.2)}><Big x={0} y={0} s="5" size={150} c="#fff" /></g>
      <g opacity={rp(t, B.years, 0.3)}><Lb x={960} y={735} s="years" size={44} c="#fff" /></g>
      <rect x={1450 - 330} y={520} width={660} height={110} rx={24} fill="none" stroke={W(0.4)} strokeWidth={2.4} strokeDasharray="10 9" strokeDashoffset={-t * 14} opacity={(1 - rp(t, B.one, 0.3)) * rp(t, B.later, 0.3)} />
      <Flow t={t} a={[380, 620]} b={[960, 620]} t0={B.q5} t1={B.says2} c={POS} n={9} lift={140} />
      <Flow t={t} a={[1100, 620]} b={[1450, 560]} t0={B.one} t1={B.mil2} c={TEAL} n={12} lift={100} />
      {t >= B.q5 && <Rings x={960} y={620} t={t} at={B.q5} c={TEAL} R={300} n={3} />}
    </g>
    <Cnt p={c3} s={`$${fmtN(v3)}`} size={110} land={B.mil2} t={t} c={t >= B.mil2 ? TEAL : "#fff"} o={rp(t, B.one - 0.1, 0.25)} />
    <TagPill x={srcTag[0]} y={srcTag[1]} t={t} kind="source" e={rp(t, B.says2, 0.4)} size={lerp(30, 26, e3)} />
    {/* q6: NineOne neutral + "?" */}
    <g opacity={gD}>
      <NineOne x={330} y={760} t={t} t0={B.nine} step={0.1} win={B.still} coral={false} w={1000} labels={false} />
      <g transform={`translate(780,690) scale(${t >= B.nine ? slamS(t, B.nine) : 0.9})`} opacity={rp(t, B.nine - 0.05, 0.2)}><Big x={0} y={0} s="9" size={150} c={W(0.9)} /></g>
      <g transform={`translate(1255,415) scale(${t >= B.still ? slamS(t, B.still) : 0.9})`} opacity={rp(t, B.still - 0.05, 0.25)}><Big x={0} y={0} s="1" size={110} c={POS} /></g>
      <g opacity={rp(t, B.ten, 0.3)}><Pill x={780} y={860} s="9 of 10" size={40} /></g>
      <QMark t={t} x={1620} y={520} size={300} at={B.q6} fs={false} />
      <Hits t={t} list={[[B.lose, 780, 760, W(0.8), 200], [B.nine, 460, 770, W(0.8), 220], [B.trades, 800, 770, W(0.8), 220], [B.out, 1000, 770, W(0.8), 200], [B.ten, 1255, 640, POS, 260], [B.rich2, 1620, 520, C.peach, 360]]} />
      <Hits t={t} rays list={[[B.still, 1255, 600, POS, 340]]} />
    </g>
    {/* o phase: promises persist; hits keyed to words */}
    <g opacity={gE * (1 - gL)}>
      <Hits t={t} list={[[B.o1, XS[1], PY, POS, 230], [B.stop, XS[1], PY, "#fff", 260], [B.formula, XS[1], PY, POS, 300], [B.o2, XS[2], PY, POS, 230], [B.arith, XS[2], PY, "#fff", 260], [B.nine2, XS[2], PY, POS, 260], [B.losses, XS[2], PY, "#fff", 300],
        [B.o3, XS[3], PY, POS, 230], [B.plug, XS[3], PY, C.peach, 260], [B.opt, XS[3], PY, "#fff", 260], [B.no, XS[3], PY, POS, 300], [B.code, XS[3], PY, C.peach, 320]]} />
      <Flow t={t} a={[XS[0], PY - 120]} b={[XS[1], PY - 120]} t0={B.o1} t1={B.o2} c={POS} n={10} lift={60} />
      <Flow t={t} a={[XS[1], PY - 120]} b={[XS[2], PY - 120]} t0={B.o2} t1={B.o3} c={POS} n={10} lift={60} />
      <Flow t={t} a={[XS[2], PY - 120]} b={[XS[3], PY - 120]} t0={B.o3} t1={B.loop} c={POS} n={10} lift={60} />
      <TickRing x={960} y={PY} r={780} t={t} n={160} major={16} c={W(0.2)} o={0.5} spin={4} />
    </g>
    {/* loop: hand-off into the Ladder (rung 1) with its "?" */}
    {t >= B.loop && <Hits t={t} rays list={[[B.loop, 520, 520, C.peach, 300]]} />}
  </Svg>{t >= B.loop && <Ladder5 t={t - B.loop} step={1} o={gL} />}</>;
};
void GOLD; void TEAL; void LILAC; void Rays; void Pill; void EIO;
