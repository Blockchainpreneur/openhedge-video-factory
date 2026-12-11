// KNEW v1 · 08_weekend — native figures (filter-free). Printed numbers: 86 weekends, 18, 16 of 18, 41 hours, 98.5% (Iran odds, 2:00 am), $72.86 / $71.24 (SRC).
// Neutral (no values): the 86-tick ring layout (which weekends are lit is layout only), the price-step "gap" glyph, the Sunday→Monday rule timeline,
// the coin, the cup, the padlock. "16 of 18" (gap direction) and "no better than random" (the Sunday→Monday trade) are never in the same frame as one result.
import React from "react";
import { Svg, Lb, Big, Pill, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, Pulse, Link, arc, POS, NEG, C, display, money, Thermo, WhoFirst } from "../motifs";
import { Ladder, QMark } from "../story";
import { SRC } from "../data";

// hour-of-week (0 = Mon 0:00): schematic CME hours as in WeekDial
export const FRI_CLOSE = 4 * 24 + 17, SUN_OPEN = 6 * 24 + 18, SAT_STRIKE = 5 * 24 + 1 + 10 / 60;
const HW = 168;
export const wpt = (x: number, y: number, h: number, rr: number) => [x + Math.cos(-Math.PI / 2 + (h / HW) * Math.PI * 2) * rr, y + Math.sin(-Math.PI / 2 + (h / HW) * Math.PI * 2) * rr] as const;
const slamK = (t: number, at: number) => (t < at ? 1 : 1 + 0.35 * Math.pow(1 - rp(t, at, 0.35, EIO), 2));

/** HYPER-ANIMATION: easeOutBack overshoot 0→1 (peaks ~1.1) from `at` over d. */
export const ov = (t: number, at: number, d = 0.5) => { const u = c01((t - at) / d); if (u <= 0) return 0; const k = 1.9; return 1 + (k + 1) * Math.pow(u - 1, 3) + k * Math.pow(u - 1, 2); };
/** Spring/overshoot entrance around (x,y): scale ov + fade (never a plain fade). `o` multiplies. */
export const Pop: React.FC<{ x: number; y: number; t: number; at: number; d?: number; o?: number; children: React.ReactNode }> = ({ x, y, t, at, d = 0.5, o = 1, children }) => {
  const s = ov(t, at, d); if (s <= 0 || o <= 0.001) return null;
  return <g opacity={c01((t - at) / (d * 0.4)) * o} transform={`translate(${x},${y}) scale(${s}) translate(${-x},${-y})`}>{children}</g>; };
/** Pill that springs in at `at` (overshoot) instead of fading. */
export const PPill: React.FC<{ x: number; y: number; s: string; t: number; at: number; bg?: string; size?: number; o?: number }> = ({ x, y, s, t, at, bg, size, o = 1 }) =>
  <Pop x={x} y={y} t={t} at={at} o={o}><Pill x={x} y={y} s={s} bg={bg} size={size} /></Pop>;
const W8 = SRC.weekend;
const IR = SRC.iran;

/** WeekDial variant (identical geometry to motifs WeekDial) + `fut` = futures arc opacity (asleep → dims) + `glow` = extra mint ring glow (pm). */
export const WeekDialF: React.FC<{ t: number; x?: number; y?: number; r?: number; e?: number; now?: number; gap?: number; label?: string; o?: number; days?: boolean; fut?: number; glow?: number }> =
  ({ t, x = 960, y = 470, r = 300, e = 1, now, gap = 1, label, o = 1, days = true, fut = 1, glow = 0 }) => {
  const H = 168; const f = (h: number) => h / H; const close0 = f(4 * 24 + 17), close1 = f(6 * 24 + 18);
  const DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
  const pt = (fr: number, rr: number) => [x + Math.cos(-Math.PI / 2 + fr * Math.PI * 2) * rr, y + Math.sin(-Math.PI / 2 + fr * Math.PI * 2) * rr] as const;
  const ri = r * 0.78; const ro = r;
  return <g opacity={o}>
    <TickRing x={x} y={y} r={r * 1.08} t={t} n={168} major={24} c={W(0.35)} spin={0} e={e} />
    <path d={arc(x, y, ro, 0, Math.max(0.001, 0.999 * c01(e)))} fill="none" stroke={POS} strokeWidth={3} />
    <path d={arc(x, y, ro, 0, Math.max(0.001, 0.999 * c01(e)))} fill="none" stroke={POS} strokeOpacity={0.14 + 0.2 * glow} strokeWidth={14 + 14 * glow} />
    {e >= 1 && [0, 1, 2].map((k) => { const p = pt(((t * 0.08) + k / 3) % 1, ro); return <circle key={k} cx={p[0]} cy={p[1]} r={6 + 3 * glow} fill={POS} />; })}
    <path d={arc(x, y, ri, 0, Math.max(0.001, close0 * c01(e)))} fill="none" stroke="#fff" strokeOpacity={0.8 * fut} strokeWidth={2.4} strokeDasharray={fut < 0.6 ? "3 9" : undefined} />
    {e >= 1 && <path d={arc(x, y, ri, close1, 0.999)} fill="none" stroke="#fff" strokeOpacity={0.8 * fut} strokeWidth={2.4} strokeDasharray={fut < 0.6 ? "3 9" : undefined} />}
    {e >= 1 && <g opacity={gap}>
      <path d={`M${x},${y} L${pt(close0, ri)[0]},${pt(close0, ri)[1]} A${ri},${ri} 0 0 1 ${pt(close1, ri)[0]},${pt(close1, ri)[1]} Z`} fill={NEG} fillOpacity={0.1 + 0.04 * Math.sin(t * 3)} stroke={NEG} strokeOpacity={0.6} strokeWidth={1.4} />
      <path d={arc(x, y, ri, close0, close1)} fill="none" stroke={NEG} strokeWidth={3} strokeDasharray="8 8" />
    </g>}
    {days && DAYS.map((d, i) => { const p = pt((i + 0.5) / 7, r * 1.2); return <text key={d} x={p[0]} y={p[1] + 10} textAnchor="middle" fill={i >= 5 ? C.peach : W(0.6)} fontFamily={display} fontSize={28} opacity={c01(e * 2)}>{d}</text>; })}
    {now !== undefined && (() => { const p = pt(f(now), ri * 0.92); return <g><line x1={x} y1={y} x2={p[0]} y2={p[1]} stroke="#fff" strokeWidth={2.4} strokeLinecap="round" /><circle cx={p[0]} cy={p[1]} r={8} fill="#fff" /><circle cx={x} cy={y} r={6} fill="#fff" /></g>; })()}
    {label && e >= 1 && (() => { const p = pt((close0 + close1) / 2, ri * 0.55); return <Pill x={p[0]} y={p[1] + 10} s={label} bg={NEG} size={34} o={gap} />; })()}
  </g>;
};

/** Mint wedge on the dial from hour h0 to h1 (the time Polymarket was ahead). e = sweep progress. */
export const Wedge: React.FC<{ x: number; y: number; r: number; h0: number; h1: number; e: number; t: number }> = ({ x, y, r, h0, h1, e, t }) => {
  if (e <= 0) return null; const he = lerp(h0, h1, e); const ri = r * 0.78 * 0.92;
  const a = wpt(x, y, h0, ri), b = wpt(x, y, he, ri);
  return <g>
    <path d={`M${x},${y} L${a[0]},${a[1]} A${ri},${ri} 0 0 1 ${b[0]},${b[1]} Z`} fill={POS} fillOpacity={0.16 + 0.04 * Math.sin(t * 4)} stroke={POS} strokeOpacity={0.7} strokeWidth={1.4} />
    <path d={arc(x, y, ri, h0 / HW, he / HW)} fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" />
  </g>;
};

/** Thin padlock glyph (closed when shut = 1). */
export const Lock: React.FC<{ x: number; y: number; s?: number; shut?: number; c?: string; o?: number }> = ({ x, y, s = 1, shut = 1, c = NEG, o = 1 }) =>
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M-24,-10 V-34 A24,24 0 0 1 24,-34 V-10" fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" transform={`translate(0,${-18 * (1 - shut)})`} />
    <rect x={-40} y={-12} width={80} height={64} rx={12} fill="rgba(4,9,13,0.85)" stroke={c} strokeWidth={4} />
    <circle cx={0} cy={14} r={7} fill={c} /><line x1={0} x2={0} y1={18} y2={34} stroke={c} strokeWidth={4} strokeLinecap="round" />
  </g>;

/** Coffee cup line glyph with drifting steam. */
const Cup: React.FC<{ x: number; y: number; t: number; o?: number }> = ({ x, y, t, o = 1 }) =>
  <g transform={`translate(${x},${y})`} opacity={o}>
    <path d="M-42,-14 L42,-14 L34,42 Q32,50 24,50 L-24,50 Q-32,50 -34,42 Z" fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={3} strokeLinejoin="round" />
    <path d="M40,-2 C72,-2 70,32 36,30" fill="none" stroke="#fff" strokeWidth={3} />
    <line x1={-56} x2={56} y1={60} y2={60} stroke="#fff" strokeWidth={3} strokeLinecap="round" />
    {[-18, 0, 18].map((dx, k) => { const ph = ((t * 0.7) + k / 3) % 1; return <path key={k} d={`M${dx},${-24 - ph * 40} q8,-10 0,-20 q-8,-10 0,-20`} fill="none" stroke="#fff" strokeOpacity={0.7 * (1 - ph)} strokeWidth={2.4} strokeLinecap="round" />; })}
  </g>;

const ZZ: React.FC<{ x: number; y: number; t: number; o: number }> = ({ x, y, t, o }) => <g opacity={o}>{[0, 1, 2].map((k) => { const ph = ((t * 0.5) + k / 3) % 1;
  return <text key={k} x={x + k * 26 + ph * 30} y={y - ph * 70} fill={GOLD} fillOpacity={1 - ph} fontFamily={display} fontSize={30 + k * 8}>z</text>; })}</g>;

// ═════════ s5 · ROUND 5 OF 5 lit + a small week dial (the subject) linked to "Weekends".
export const Round5: React.FC<{ t: number }> = ({ t }) => <Ladder t={t} step={5}>
  <g opacity={rp(t, 0.6, 0.5)}><WeekDialF t={t} x={1700} y={470} r={78} days={false} e={rp(t, 0.6, 0.8, EIO)} /></g>
  <Link x1={1520} y1={722} x2={1680} y2={560} t={t} at={1.0} d={0.5} c={POS} bend={-0.2} />
</Ladder>;

// ═════════ close / pm / two / works · the week clock: futures close Fri afternoon (impact_metal at b[0]), reopen Sun evening; Polymarket never closes (swell);
//   two days the only place to trade; it works (mint spark).  b = [hit, open, pm, two, days, trade, works]
export const Clock08: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const x = 640, y = 470, r = 280; const e = rp(t, 0, 0.9, EIO); const hit = t >= b[0];
  const now = lerp(lerp(96, FRI_CLOSE, rp(t, 0, b[0], EIO)), SUN_OPEN, rp(t, b[1], 1.3, EIO));
  const sc = wpt(x, y, (FRI_CLOSE + SUN_OPEN) / 2, r * 0.78 * 0.55); const pmE = rp(t, b[2], 1.0); const glow = pmE * (0.7 + 0.3 * Math.sin(t * 3));
  const ring = wpt(x, y, 30, r); const works = rp(t, b[6], 0.5, EZ);
  return <Svg>
    <WeekDialF t={t} x={x} y={y} r={r} e={e} now={now} glow={glow} gap={hit ? 1 : 0.4} />
    {hit && <Pulse x={sc[0]} y={sc[1]} t={t} at={b[0]} c={NEG} R={260} n={3} />}
    {/* futures row */}
    <circle cx={1150} cy={300} r={12} fill={GOLD} opacity={rp(t, 0.2)} />
    <Lb x={1180} y={314} s="futures" size={44} c={GOLD} a="start" o={rp(t, 0.2)} />
    <g transform={`translate(1640,300) scale(${slamK(t, b[0])}) translate(-1640,-300)`}>
      <Pill x={1640} y={300} s={t < b[1] + 0.6 ? "closed Fri pm" : "opens Sun pm"} bg={t < b[1] + 0.6 ? NEG : "#fff"} size={34} o={rp(t, b[0], 0.2)} /></g>
    <Link x1={sc[0] + 60} y1={sc[1] - 40} x2={1440} y2={300} t={t} at={b[0] + 0.1} d={0.5} c={NEG} bend={-0.15} />
    {/* Polymarket row */}
    <circle cx={1150} cy={470} r={12} fill={POS} opacity={rp(t, b[2] - 0.2)} />
    <Lb x={1180} y={484} s="Polymarket" size={44} c={POS} a="start" o={rp(t, b[2] - 0.2)} />
    <PPill t={t} at={b[2] + 0.5} x={1640} y={470} s="never closes" bg={POS} size={34} />
    <Link x1={ring[0] + 10} y1={ring[1]} x2={1130} y2={470} t={t} at={b[2]} d={0.6} c={POS} bend={0.12} />
    {/* two days */}
    <g opacity={1 - 0.55 * works}><Pop x={1260} y={650} t={t} at={b[3]}>
      <Big x={1180} y={700} s="2" size={150} c={NEG} a="start" /></Pop>
      <Lb x={1290} y={690} s={t >= b[4] ? "days" : ""} size={56} c="#fff" a="start" w={300} />
    </g>
    <PPill t={t} at={b[5] - 0.2} x={1590} y={760} s="only place to trade" size={32} />
    {/* works: mint spark on the closed sector */}
    {works > 0 && <g>
      <Pulse x={sc[0]} y={sc[1]} t={t} at={b[6]} c={POS} R={200} n={3} />
      <circle cx={sc[0]} cy={sc[1]} r={46 * works} fill={POS} fillOpacity={0.25} stroke={POS} strokeWidth={3} />
      <path d={`M${sc[0] - 18},${sc[1]} L${sc[0] - 4},${sc[1] + 14} L${sc[0] + 20},${sc[1] - 14}`} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={works} />
      <PPill t={t} at={b[6]} x={1640} y={630} s="it works" bg={POS} size={40} />
    </g>}
  </Svg>;
};

// ═════════ n86 / n18 / k16 / of18 · 86 weekends → the 18 biggest odds moves → 16 of 18 opened with the odds (slam at b[8]) + WhoFirst p +0.8.
//   b = [eighty, war, n18, eighteen, moved, k16, sunday, direction, of18]
const R86 = (() => { const q = rng(86); const idx = Array.from({ length: SRC.weekend.weekends }, (_, i) => [q(), i] as const).sort((a, c) => a[0] - c[0]).slice(0, SRC.weekend.top).map((p) => p[1]).sort((a, c) => a - c); return idx; })();
export const Weekends86: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const cx = 500, cy = 470, R = 250; const N = W8.weekends; const e = rp(t, 0, Math.max(0.6, b[0]), EIO); const hl = rp(t, b[2], 0.8, EIO);
  const slots = Array.from({ length: W8.top }, (_, i) => [1020 + (i % 9) * 92, 300 + Math.floor(i / 9) * 100] as const);
  const fly = (i: number) => rp(t, b[5] + i * 0.06, 0.7, EIO);
  const fillAt = (i: number) => b[5] + 0.5 + (i / (W8.top - 1)) * (b[8] - b[5] - 0.7);
  const land = t >= b[8]; const k = slamK(t, b[8]);
  const center = t < b[2] ? Math.round(count(t, 0, Math.max(0.5, b[0]), N)) : Math.round(count(t, b[2], Math.max(0.4, b[3] - b[2]), W8.top, N));
  return <Svg>
    <TickRing x={cx} y={cy} r={R + 56} t={t} n={120} major={10} c={W(0.22)} e={e} />
    {Array.from({ length: N }, (_, i) => { const a = -Math.PI / 2 + (i / N) * Math.PI * 2; const on = i / N <= e; const lit = R86.includes(i);
      const L = lit ? 22 + 26 * hl : 22; const col = lit && hl > 0 ? "#fff" : W(0.5);
      return on ? <line key={i} x1={cx + Math.cos(a) * R} y1={cy + Math.sin(a) * R} x2={cx + Math.cos(a) * (R + L)} y2={cy + Math.sin(a) * (R + L)} stroke={col} strokeWidth={lit && hl > 0 ? 3.4 : 1.8} strokeLinecap="round" opacity={lit && hl > 0 ? 1 : 1 - 0.5 * hl} /> : null; })}
    <Big x={cx} y={cy + 40} s={`${center}`} size={150} c={t < b[2] ? "#fff" : POS} />
    <Lb x={cx} y={cy + 100} s={t < b[2] ? "weekends" : "odds moved most"} size={32} c={W(0.8)} />
    <PPill t={t} at={b[2]} x={cx} y={cy - 110} s={`of ${N} weekends`} size={30} o={0.9} />
    <PPill t={t} at={b[1] - 0.1} x={cx} y={830} s="war & peace markets" size={30} o={1 - 0.6 * hl} />
    {/* 18 slots */}
    <Lb x={1388} y={230} s="Sunday open vs odds" size={30} c={W(0.75)} o={rp(t, b[6] - 0.3)} />
    {slots.map(([sx, sy], i) => { const ii = R86[i]; const a = -Math.PI / 2 + (ii / N) * Math.PI * 2; const fx = cx + Math.cos(a) * (R + 48), fy = cy + Math.sin(a) * (R + 48);
      const f = fly(i); const done = t >= fillAt(i); const ok = i < W8.sameWay;
      return <g key={i} opacity={0.7 * rp(t, 0.5 + i * 0.03, 0.4) + 0.3 * rp(t, b[2] + 0.3 + i * 0.02, 0.4)}>
        <circle cx={sx} cy={sy} r={32} fill="none" stroke={W(0.4)} strokeWidth={1.6} strokeDasharray="4 6" />
        {f > 0 && f < 1 && <circle cx={lerp(fx, sx, f)} cy={lerp(fy, sy, f) - Math.sin(f * Math.PI) * 60} r={7} fill="#fff" />}
        {done && <g transform={`translate(${sx},${sy}) scale(${slamK(t, fillAt(i))})`}>
          <circle r={30} fill={ok ? POS : "rgba(255,255,255,0.12)"} fillOpacity={ok ? 0.9 : 1} stroke={ok ? POS : W(0.6)} strokeWidth={2} />
          {ok ? <path d="M-12,1 L-3,10 L13,-9" fill="none" stroke="#0A0A0A" strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" /> : <line x1={-11} x2={11} y1={0} y2={0} stroke="#fff" strokeWidth={4} strokeLinecap="round" />}
        </g>}
      </g>; })}
    {/* hero: 16 of 18 */}
    <g opacity={rp(t, b[8] - 0.05, 0.2)} transform={`translate(1388,600) scale(${k}) translate(-1388,-600)`}>
      <text x={1388} y={620} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={150} letterSpacing="-0.04em" style={{ fontVariantNumeric: "tabular-nums" }}>
        <tspan fill={POS}>{W8.sameWay}</tspan><tspan fill="#fff" fontSize={90}>{` of ${W8.top}`}</tspan></text>
    </g>
    {land && <Pulse x={1388} y={560} t={t} at={b[8]} c={POS} R={300} n={3} />}
    <Lb x={1388} y={680} s="opened with the odds" size={32} c="#fff" o={rp(t, b[8] + 0.2)} />
    <WhoFirst t={t} p={0.8} at={b[8] + 0.6} x={1300} y={820} w={760} label="markets closed" e={rp(t, b[8] + 0.4, 0.4)} />
  </Svg>;
};

// ═════════ feb … gap · the February strike on the clock: hand at Sat 1:10 am, mint wedge sweeps to Sun 6 pm = 41 hours (counter lands on "forty-one"),
//   oil asleep (futures arc dims), Wall Street at brunch (cup), the problem (padlock slams at b[8], impact_metal), the gap already in the price at the open.
//   b = [february, h41, fortyone, asleep, brunch, wall, brunchW, prob, can't-buy, saturday, gap, gapW, price]
export const Feb08: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const x = 600, y = 480, r = 270; const ri = r * 0.78; const e = rp(t, 0, 0.8, EIO);
  const sw = rp(t, b[1], Math.max(0.8, b[2] - b[1] + 0.3), EIO); const prob = t >= b[7];
  const nowA = lerp(SAT_STRIKE, SUN_OPEN, sw);
  const now = prob ? lerp(lerp(SUN_OPEN, 5 * 24 + 12, rp(t, b[7], 0.6, EIO)), SUN_OPEN, rp(t, b[10], 1.0, EIO)) : nowA;
  const sleep = rp(t, b[3], 0.6); const fut = 1 - 0.75 * sleep * (1 - rp(t, b[10] + 0.6, 0.6));
  const sc = wpt(x, y, (FRI_CLOSE + SUN_OPEN) / 2, ri * 0.55); const op = wpt(x, y, SUN_OPEN, ri);
  const part1 = 1 - rp(t, b[7] - 0.2, 0.4); // feb/brunch right panel
  const h41 = Math.round(count(t, b[1], Math.max(0.6, b[2] - b[1] + 0.25), W8.closedHours));
  const lockS = rp(t, b[7] - 0.15, 0.25, EIO); const gapE = rp(t, b[10] + 0.3, 1.0, EIO);
  const sx0 = 1110, sx1 = 1440, sx2 = 1760, sy0 = 560, sy1 = 420;
  return <Svg>
    <WeekDialF t={t} x={x} y={y} r={r} e={e} now={now} fut={fut} label={t >= b[2] + 0.3 && t < b[4] ? `${W8.closedHours} hours` : undefined} />
    <g opacity={1 - rp(t, b[7] - 0.2, 0.4) * 0.4}><Wedge x={x} y={y} r={r} h0={SAT_STRIKE} h1={SUN_OPEN} e={sw} t={t} /></g>
    {/* strike tick at Sat 1:10 am */}
    {(() => { const p = wpt(x, y, SAT_STRIKE, r); const q = wpt(x, y, SAT_STRIKE, r * 1.45); return <g opacity={rp(t, b[0]) * part1}>
      <line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={POS} strokeWidth={2} strokeDasharray="3 6" />
      <Pill x={Math.max(200, q[0] - 40)} y={q[1] + 60} s="Sat 1:10 am" bg={POS} size={30} /></g>; })()}
    <ZZ x={wpt(x, y, 140, ri * 1.02)[0] - 20} y={wpt(x, y, 140, ri)[1] - 20} t={t} o={sleep * part1} />
    {/* brunch cup on the closed sector */}
    <Cup x={sc[0]} y={sc[1] - 10} t={t} o={rp(t, b[4], 0.5) * (1 - lockS)} />
    {/* right panel, part 1: odds + 41 hours + asleep/brunch pills */}
    <g opacity={part1}>
      <PPill t={t} at={0.2} x={1240} y={200} s={IR.market} size={30} />
      <g opacity={1 - 0.55 * rp(t, b[1], 0.5)}><Thermo t={t} x={1170} y={760} h={440} v={IR.odds[2].v} from={IR.odds[0].v} at={0.3} d={1.4} big={72} /></g>
      <Big x={1650} y={540} s={`${h41}`} size={160} c={POS} o={rp(t, b[1] - 0.1, 0.3)} />
      <Lb x={1650} y={600} s="hours ahead" size={34} c="#fff" o={rp(t, b[1] + 0.2)} />
      <Link x1={x + r * 0.8} y1={y + r * 0.6} x2={1560} y2={620} t={t} at={b[2] + 0.2} d={0.5} c={POS} bend={0.12} />
      <PPill t={t} at={b[3]} x={1650} y={700} s="oil asleep" bg={GOLD} size={34} o={1 - rp(t, b[5] - 0.2, 0.3)} />
      <PPill t={t} at={b[5] - 0.1} x={1650} y={700} s="Wall Street" bg={GOLD} size={34} />
      <PPill t={t} at={b[6] - 0.1} x={1650} y={780} s="at brunch" size={34} />
    </g>
    {/* the problem: padlock slams on the closed sector */}
    {lockS > 0 && <g transform={`translate(${sc[0]},${sc[1]}) scale(${lerp(1.8, 1, lockS) * slamK(t, b[7])}) translate(${-sc[0]},${-sc[1]})`}>
      <Lock x={sc[0]} y={sc[1]} s={1.1} shut={rp(t, b[7] - 0.05, 0.15)} o={lockS} /></g>}
    {prob && <Pulse x={sc[0]} y={sc[1]} t={t} at={b[7]} c={NEG} R={280} n={3} />}
    <PPill t={t} at={b[8] - 0.1} x={1430} y={250} s="can't buy oil" bg={NEG} size={38} />
    <Lb x={1430} y={330} s="Saturday" size={34} c={C.peach} o={rp(t, b[9] - 0.1)} />
    {/* the gap: neutral step at the Sunday open (no values) */}
    <g opacity={rp(t, b[10])}>
      <circle cx={op[0]} cy={op[1]} r={14} fill="#fff" /><Pulse x={op[0]} y={op[1]} t={t} at={b[10] + 1.0} c="#fff" R={120} n={2} />
      <Link x1={op[0] + 16} y1={op[1] + 10} x2={sx1 - 10} y2={sy1} t={t} at={b[10] + 1.0} d={0.5} c={W(0.7)} bend={0.15} />
      <line x1={sx0} x2={lerp(sx0, sx1, gapE)} y1={sy0} y2={sy0} stroke={W(0.6)} strokeWidth={2.4} strokeDasharray="6 8" />
      {gapE >= 1 && <><line x1={sx1} x2={sx1} y1={sy0} y2={lerp(sy0, sy1, rp(t, b[10] + 1.3, 0.25, EIO))} stroke="#fff" strokeWidth={3} />
        <line x1={sx1} x2={lerp(sx1, sx2, rp(t, b[10] + 1.5, 0.6, EIO))} y1={sy1} y2={sy1} stroke={W(0.6)} strokeWidth={2.4} strokeDasharray="6 8" /></>}
      <Lb x={sx0 + 40} y={sy0 + 50} s="Friday" size={30} c={W(0.7)} />
      <Lb x={sx1 + 150} y={sy1 + 50} s="Sunday open" size={30} c="#fff" o={rp(t, b[10] + 1.2)} />
      <g opacity={rp(t, b[11] - 0.1)}><path d={`M${sx1 - 30},${sy0} H${sx1 - 44} V${sy1} H${sx1 - 30}`} fill="none" stroke={NEG} strokeWidth={3} />
        <PPill t={t} at={b[11] - 0.1} x={sx1 - 110} y={(sy0 + sy1) / 2} s="gap" bg={NEG} size={34} /></g>
      <PPill t={t} at={b[12] - 0.3} x={1440} y={700} s="already in the price" size={36} />
    </g>
  </Svg>;
};

// ═════════ next / rule / rand · the next best thing: at the Sunday open trade with the weekend odds, hold until Monday → no better than random (blip_error at b[8]).
//   b = [next, rule, sunday, trade, direction, hold, monday, rand, random]
export const Rule08: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const ax = 440, bx = 1480, ly = 470; const rand = t >= b[7]; const shake = rand ? Math.sin((t - b[7]) * 60) * 10 * (1 - rp(t, b[7], 0.4)) : 0;
  const coin = Math.abs(Math.cos((t - b[7]) * 7)); const hold = rp(t, b[5], Math.max(0.6, b[6] - b[5]), EIO);
  return <Svg>
    <g transform={`translate(${shake},0)`}>
      {/* tester ring */}
      <TickRing x={1560} y={200} r={80} t={t} n={60} major={5} c={rand ? NEG : W(0.6)} spin={30} e={rp(t, 0, 0.6)} />
      <circle cx={1560} cy={200} r={50 + 4 * Math.sin(t * 3)} fill="none" stroke={rand ? NEG : POS} strokeOpacity={0.5} strokeWidth={2} />
      <WeekDialF t={t} x={300} y={230} r={110} days={false} e={rp(t, 0, 0.8, EIO)} now={lerp(SUN_OPEN, 168 + 15, rp(t, b[5], Math.max(0.6, b[6] - b[5]), EIO)) % 168} />
      <Link x1={380} y1={300} x2={ax} y2={ly - 40} t={t} at={b[2]} d={0.4} c={W(0.6)} bend={0.1} />
      <PPill t={t} at={b[0] - 0.2} x={1560} y={330} s="next best thing" size={32} o={1 - rp(t, b[1], 0.4) * 0.6} />
      {/* timeline Sunday open → Monday */}
      <line x1={ax} x2={bx} y1={ly} y2={ly} stroke={W(0.25)} strokeWidth={1.4} strokeDasharray="3 9" opacity={rp(t, b[1])} />
      <g opacity={rp(t, b[2] - 0.1)}><circle cx={ax} cy={ly} r={16} fill="#fff" /><circle cx={ax} cy={ly} r={34} fill="none" stroke="#fff" strokeOpacity={0.4} />
        <Lb x={ax} y={ly + 80} s="Sunday open" size={34} c="#fff" /></g>
      <g opacity={rp(t, b[3] - 0.1)}>
        <path d={`M${ax + 40},${ly - 40} L${ax + 140},${ly - 140}`} stroke={POS} strokeWidth={4} strokeLinecap="round" />
        <path d={`M${ax + 112},${ly - 142} L${ax + 142},${ly - 142} L${ax + 142},${ly - 112}`} fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" />
      </g>
      <PPill t={t} at={b[4] - 0.1} x={ax + 210} y={ly - 190} s="with the weekend odds" bg={POS} size={32} />
      {hold > 0 && <line x1={ax + 20} x2={lerp(ax + 20, bx - 20, hold)} y1={ly} y2={ly} stroke={POS} strokeWidth={3} />}
      {hold > 0 && hold < 1 && <circle cx={lerp(ax + 20, bx - 20, hold)} cy={ly} r={9} fill={POS} />}
      <PPill t={t} at={b[5] - 0.1} x={(ax + bx) / 2} y={ly + 80} s="hold" size={30} />
      <g opacity={rp(t, b[6] - 0.1)}><circle cx={bx} cy={ly} r={16} fill="#fff" /><circle cx={bx} cy={ly} r={34} fill="none" stroke="#fff" strokeOpacity={0.4} />
        <Lb x={bx} y={ly + 80} s="Monday" size={34} c="#fff" /></g>
      {t >= b[6] && <Link x1={ax} y1={ly - 30} x2={bx} y2={ly - 30} t={t} at={b[6]} d={0.4} c={W(0.6)} bend={0.08} />}
      {/* result: coin + no better than random */}
      <g opacity={rp(t, b[7], 0.2)}>
        <g transform={`translate(640,720)`}><ellipse rx={64 * coin + 3} ry={64} fill="rgba(4,9,13,0.6)" stroke={NEG} strokeWidth={3} />
          <ellipse rx={(64 * coin + 3) * 0.72} ry={46} fill="none" stroke={NEG} strokeOpacity={0.5} strokeWidth={1.4} /></g>
        <Pulse x={1040} y={720} t={t} at={b[7]} c={NEG} R={260} n={2} />
        <PPill t={t} at={b[7]} x={1080} y={720} s="no better than random" bg={NEG} size={44} />
      </g>
    </g>
  </Svg>;
};

// ═════════ strike / o7286 / o7124 / right / lost · the February strike trade: right about the war (98.5%), oil $72.86 Sunday open → $71.24 Monday afternoon
//   (two sourced points, path between DASHED NEUTRAL coral), "lost money" drops (tapestop at b[6]).  b = [feb, o7286, seventy, sunday, o7124, seventy-one, right, lost, money]
export const Strike08: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const x1 = 820, x2 = 1500; const yOf = (p: number) => 380 + (IR.sundayOpen - p) * (220 / (IR.sundayOpen - IR.mondayPm));
  const y1 = yOf(IR.sundayOpen), y2 = yOf(IR.mondayPm); const d2 = rp(t, b[4], 0.6, EIO); const y2a = lerp(y1, y2, d2);
  const lostE = rp(t, b[7], 0.7, EZ); const ly = lerp(690, 810, lostE);
  return <Svg>
    {/* the war bet: right */}
    <PPill t={t} at={0.1} x={300} y={220} s={IR.market} size={30} />
    <Thermo t={t} x={230} y={760} h={440} v={IR.odds[2].v} from={IR.odds[2].v} big={64} e={rp(t, 0, 0.6)} />
    <PPill t={t} at={b[6] - 0.1} x={420} y={830} s="right about the war" bg={POS} size={34} />
    {/* oil: two sourced points */}
    <g opacity={rp(t, b[1] - 0.2)}>
      <circle cx={x1} cy={y1} r={12} fill="#fff" /><circle cx={x1} cy={y1} r={28 + 3 * Math.sin(t * 4)} fill="none" stroke="#fff" strokeOpacity={0.5} />
      <Pop x={x1} y={y1 - 80} t={t} at={b[2] - 0.15}><Big x={x1} y={y1 - 50} s={money(IR.sundayOpen)} size={96} /></Pop>
      <Lb x={x1} y={y1 + 70} s="Sunday open" size={32} c="#fff" o={rp(t, b[3] - 0.2)} />
    </g>
    <Link x1={480} y1={330} x2={x1 - 40} y2={y1} t={t} at={b[1] + 0.2} d={0.5} c={POS} bend={-0.15} />
    {d2 > 0 && <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2a} stroke={NEG} strokeWidth={2.4} strokeDasharray="8 10" />
      <circle cx={x2} cy={y2a} r={12} fill={NEG} />
      {t >= b[4] + 0.6 && <circle cx={x2} cy={y2} r={30 + 3 * Math.sin(t * 4)} fill="none" stroke={NEG} strokeOpacity={0.5} />}
      <Lb x={x2 + 34} y={y2a + 10} s="Monday afternoon" size={30} c="#fff" a="start" o={d2} />
      <Pop x={x2} y={y2 + 80} t={t} at={b[5] - 0.15}><Big x={x2} y={y2 + 110} s={money(IR.mondayPm)} size={96} c={NEG} /></Pop>
    </g>}
    {/* lost money drops */}
    <g opacity={c01(lostE * 2)}>
      <Pill x={x2} y={ly} s="lost money" bg={NEG} size={40} />
      {t >= b[7] + 0.4 && <Pulse x={x2} y={810} t={t} at={b[7] + 0.4} c={NEG} R={200} n={2} />}
    </g>
    <Link x1={620} y1={830} x2={x2 - 110} y2={810} t={t} at={b[7] + 0.2} d={0.6} c={NEG} bend={0.08} />
  </Svg>;
};

// ═════════ hook / why · two separately labelled results (16 of 18 = the gap direction; no money = the trade) → "?" (riser ends at b[2]).
//   b = [eighteen, no, why]
export const Hook08: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const q = rp(t, b[2] - 0.6, 0.6); const dim = 1 - 0.5 * q;
  return <><Svg>
    <g opacity={dim}>
      <text x={500} y={420} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={140} letterSpacing="-0.04em" opacity={rp(t, 0, 0.3)} style={{ fontVariantNumeric: "tabular-nums" }}>
        <tspan fill={POS}>{W8.sameWay}</tspan><tspan fill="#fff" fontSize={84}>{` of ${W8.top}`}</tspan></text>
      <Lb x={500} y={490} s="gap direction" size={32} c="#fff" o={rp(t, b[0] - 0.2)} />
      <PPill t={t} at={b[1] - 0.1} x={1420} y={370} s="no money" bg={NEG} size={52} />
      <Lb x={1420} y={460} s="the trade" size={32} c="#fff" o={rp(t, b[1])} />
      <Link x1={760} y1={380} x2={1240} y2={370} t={t} at={b[1]} d={0.5} c={NEG} bend={-0.1} />
    </g>
    <QMark t={t} x={960} y={640} size={260} at={b[2] - 0.5} fs={false} />
    <PPill t={t} at={b[2] + 0.2} x={960} y={200} s="good for what?" size={36} />
  </Svg></>;
};
