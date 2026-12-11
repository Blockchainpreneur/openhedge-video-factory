// HFT v1 · 09_morning — the climax: 4 Aug 2026. OKX (white, Hong Kong) ↔ Binance (GOLD, Tokyo) on the LagArc ("2,879 km", ≥ 14 ms);
// the lag-per-day dot strip (Jun → early Aug, neutral dots, ONE label "median 19 ms") zooms into the 24-h ring of 4 Aug
// (≈ 20 ms until 07:00 UTC, a few ms from 10:00 UTC) and drops to 1–2 ms since; MsDial 19 → 1 ms with the StepPair window closing (boom);
// a trader 10 ms behind: 2.54 → 0.60 bps; years of route engineering (thin route lines) → OKX slides next door → the truck sweeps the routes (whoosh).
// Every printed number comes from SRC; dot positions / route shapes are illustrative and unlabelled.
import React from "react";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake, Strike } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, Glow, dr, TickRing, Pulse, StepPair, LagArc, MsDial, W, rp, lerp, c01, rng, EZ, EIO, GOLD, POS, NEG, LILAC, C } from "../motifs";
import { SRC } from "../data";

// shared geography (same as LagArc defaults, flipped: Tokyo = node A (GOLD) on the right, Hong Kong = node B (white) on the left)
export const HK = [520, 560] as const, TK = [1400, 560] as const;
const BEND = 0.32;
const ctrl = (bend: number) => [(HK[0] + TK[0]) / 2, HK[1] - (TK[0] - HK[0]) * bend] as const;
/** point on the HK→Tokyo quadratic (u = 0 at Hong Kong). */
export const onArc = (u: number, bend = BEND) => { const [mx, my] = ctrl(bend); return [(1 - u) * (1 - u) * HK[0] + 2 * (1 - u) * u * mx + u * u * TK[0], (1 - u) * (1 - u) * HK[1] + 2 * (1 - u) * u * my + u * u * TK[1]] as const; };
export const arcD = (bend = BEND) => { const [mx, my] = ctrl(bend); return `M${HK[0]},${HK[1]} Q${mx},${my} ${TK[0]},${TK[1]}`; };
/** node identical to LagArc's. */
export const Node = ({ x, y, c, o = 1 }: { x: number; y: number; c: string; o?: number }) => <g opacity={o}>
  {[26, 14].map((r, k) => <circle key={r} cx={x} cy={y} r={r} fill={k ? c : "none"} fillOpacity={k ? 0.25 : 0} stroke={c} strokeWidth={k ? 2.4 : 1.4} strokeOpacity={k ? 1 : 0.5} />)}
  <circle cx={x} cy={y} r={5} fill={c} /></g>;
const KM = `${SRC.hkTokyoKmFrame.toLocaleString("en-US")} km`;
const ROUTE_BENDS = [0.46, 0.4, 0.35, 0.3, 0.25, 0.2, 0.16, 0.12, 0.08];
/** shockwave rings */
const shock = (t: number, t0: number, x: number, y: number, r0: number, col: string, span = 260) => t > t0 && [0, 1, 2].map((k) => { const ph = rp(t, t0 + k * 0.1, 0.9, EZ); return ph > 0 && ph < 1 ? <circle key={`${t0}-${k}`} cx={x} cy={y} r={r0 + ph * span} fill="none" stroke={k ? W(0.5) : col} strokeOpacity={0.6 * (1 - ph)} strokeWidth={3 - k * 0.8} /> : null; });

/** dimmed persistent motifs (30–40% opacity) that keep every beat ≥ 2 live figures. */
export const GhostArc = ({ t, x, y, s = 0.42, o = 0.35, pair = 0 }: { t: number; x: number; y: number; s?: number; o?: number; pair?: number }) =>
  <g transform={`translate(${x},${y}) scale(${s}) translate(-960,-560)`} opacity={o}><LagArc t={t} ax={TK[0]} ay={TK[1]} bx={HK[0]} by={HK[1]} bend={BEND} collapse={pair} /></g>;
export const GhostStep = ({ t, x, y, w = 520, lag = 120, o = 0.35 }: { t: number; x: number; y: number; w?: number; lag?: number; o?: number }) =>
  <StepPair x={x} y={y} w={w} h={70} t={t} lag={lag} labels={false} o={o} />;

// ═════════ back · "4 Aug 2026" on a 24-h ring.  b = [august, fourth]
export const Date09: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => <Svg>
  <TickRing x={960} y={450} r={250} t={t} n={96} major={4} c={W(0.45)} e={rp(t, 0, 1.0, EIO)} />
  <circle cx={960} cy={450} r={226} fill="none" stroke={C.peach} strokeOpacity={0.4} strokeWidth={1.2} strokeDasharray="2 7" />
  <g transform={`translate(960,480) scale(${t >= b[0] ? 0.9 + 0.1 * slam(t, b[0]) : 1})`} opacity={rp(t, b[0] - 0.1, 0.25)}><Big x={0} y={0} s="4 Aug" size={140} /></g>
  <Pill x={960} y={600} s="2026" size={32} o={rp(t, b[1] - 0.1)} />
  <GhostArc t={t} x={1560} y={300} o={0.35 * rp(t, 0.1, 0.6)} />
  <g transform={`translate(${-20 * rp(t, 0, 1.6)},0)`}><GhostStep t={t} x={420} y={300} w={420} o={0.4 * rp(t, 0.2, 0.6)} /></g>
  {dr("M1230,330 Q1150,420 1120,450", rp(t, 0.5, 0.6), W(0.35), 1.2, { strokeDasharray: "3 6" })}
</Svg>;

// ═════════ hk → m14 · OKX engine in Hong Kong, Binance in Tokyo; the arc draws with "2,879 km" on "two thousand nine hundred";
//   news (packet + fibre wavefronts from Tokyo) needs ≥ 14 ms; the ideal straight "perfect cable"; reaches OKX (pulse).
//   b = [okx, engine, hong, tk, tokyo, km, two, kilometers, news, fourteen, perfect, reach]
export const Arc09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const tkOn = rp(t, b[3] - 0.1, 0.5); const e = rp(t, b[5], Math.max(0.4, b[6] - b[5] + 0.15), EIO);
  const news = t >= b[8]; const f14 = rp(t, b[9] - 0.1, 0.35); const perf = rp(t, b[10] - 0.1, 0.7, EIO);
  return <Svg>
    {/* fibre wavefronts from Tokyo after "news" */}
    {news && Array.from({ length: 6 }, (_, k) => { const ph = ((t - b[8]) * 0.55 - k / 6); if (ph < 0) return null; const u = ph % 1; return <circle key={k} cx={TK[0]} cy={TK[1]} r={30 + u * 900} fill="none" stroke={W(0.4)} strokeOpacity={0.5 * (1 - u)} strokeWidth={1.3} />; })}
    {e > 0 ? <LagArc t={t} ax={TK[0]} ay={TK[1]} bx={HK[0]} by={HK[1]} e={e} bend={BEND} mid={KM} packet={news} o={1} />
      : <g><Node x={HK[0]} y={HK[1]} c="#fff" /><Node x={TK[0]} y={TK[1]} c={GOLD} o={tkOn} /></g>}
    {/* engine = a thin server rack above Hong Kong */}
    <g opacity={rp(t, b[1] - 0.1, 0.4)}>{[0, 1, 2, 3].map((k) => <g key={k}><rect x={HK[0] - 40} y={HK[1] - 150 + k * 22} width={80} height={16} rx={3} fill="none" stroke="#fff" strokeOpacity={0.8} strokeWidth={1.4} />
      <circle cx={HK[0] + 28} cy={HK[1] - 142 + k * 22} r={2.6} fill={(Math.floor(t * 4) + k) % 3 ? POS : W(0.3)} /></g>)}
      <line x1={HK[0]} x2={HK[0]} y1={HK[1] - 62} y2={HK[1] - 30} stroke={W(0.4)} strokeDasharray="2 4" /></g>
    <Pill x={HK[0]} y={HK[1] - 200} s="OKX" size={32} o={rp(t, b[0] - 0.1)} />
    <Lb x={HK[0]} y={HK[1] + 76} s="Hong Kong" size={34} c="#fff" o={rp(t, b[2] - 0.1)} />
    <Lb x={TK[0]} y={TK[1] - 56} s="Binance" size={34} c={GOLD} w={500} o={tkOn} />
    <Lb x={TK[0]} y={TK[1] + 76} s="Tokyo" size={34} c="#fff" o={rp(t, b[4] - 0.1)} />
    {t >= b[6] && <Pulse x={960} y={ctrl(BEND)[1] - 10} t={t} at={b[6]} c="#fff" R={160} n={2} />}
    {/* ≥ 14 ms in a perfect cable: the straight chord, coral label */}
    <g opacity={f14}><Lb x={960} y={500} s={`≥ ${SRC.hkTokyoMs} ms`} size={64} c={NEG} w={300} /></g>
    {/* supporting lag dial (dim until "fourteen"), fed by a line from the label */}
    <g opacity={0.35 + 0.65 * f14}><MsDial x={1680} y={220} r={70} t={t} v={SRC.hkTokyoMs * f14} max={20} c={NEG} /></g>
    {f14 > 0 && dr("M1060,470 Q1500,420 1610,250", rp(t, b[9], 0.6, EIO), NEG, 1.6, { strokeDasharray: "4 6" })}
    <GhostStep t={t} x={330} y={230} w={380} lag={90} o={0.3 * rp(t, 0, 0.6)} />
    {t >= b[9] && <Pulse x={960} y={480} t={t} at={b[9]} c={NEG} R={200} n={2} />}
    <g opacity={perf}>{dr(`M${HK[0] + 30},${HK[1]} L${TK[0] - 30},${TK[1]}`, perf, W(0.6), 1.6, { strokeDasharray: "2 8" })}
      <Lb x={960} y={630} s="perfect cable" size={30} c={W(0.75)} /></g>
    {t >= b[11] && <Pulse x={HK[0]} y={HK[1]} t={t} at={b[11]} c="#fff" R={220} n={3} />}
  </Svg>;
};

// ═════════ m19 → since · ONE continuous figure: lag-per-day dot strip (Jun → early Aug at the 19-ms level, neutral) + "median 19 ms";
//   "half its move" inset; every day lit (clockwork tick); the announcement (mini arc HK ⇢ Tokyo); zoom into the 24-h ring of 4 Aug:
//   "?" → 07:00 UTC ≈ 20 ms → 10:00 UTC a few ms; then the strip returns and the dots after 4 Aug drop to "1–2 ms".
export type StripB = { data: number; june: number; august: number; okx: number; n19: number; half: number; jump: number; every: number; clockwork: number;
  ann: number; announced: number; move: number; tokyo: number; data2: number; exact: number; morning: number; guess: number; aug: number; seven: number; lag: number; twenty: number;
  ten: number; few: number; since: number; one: number; two: number; since2: number };
const SX0 = 200, SX1 = 1720, ND = 76, AUG4 = 64; // day 0 = 1 Jun … day 75 = 15 Aug (SRC.extraWindow ends 15 Aug)
const dX = (i: number) => SX0 + (i / (ND - 1)) * (SX1 - SX0);
const lY = (ms: number) => 760 - ms * 19;
const RX = 1250, RY = 470, RR = 230;
const hA = (h: number) => -Math.PI / 2 + (h / 24) * Math.PI * 2;
const DOTS = (() => { const r = rng(904); return Array.from({ length: ND }, (_, i) => i < AUG4 ? 19 + (r() - 0.5) * 2.6 : 1.5 + (r() - 0.5) * 1.0); })();
export const Strip09: React.FC<{ t: number; b: StripB }> = ({ t, b }) => {
  const z = rp(t, b.exact - 0.3, 1.0, EIO) * (1 - rp(t, b.since + 0.05, 0.8, EIO));
  const M = (x: number, y: number) => [lerp(x, 26 + 0.42 * x, z), lerp(y, 441 + 0.42 * y, z)] as const;
  const ax = rp(t, b.data - 0.1, 0.8, EIO); const fill = rp(t, b.june, Math.max(0.5, b.august - b.june + 0.6), EIO) * AUG4;
  const lit = t >= b.every ? (t - b.every) * 45 : -1; const med = rp(t, b.n19 - 0.15, 0.5);
  const post = rp(t, b.one - 0.1, Math.max(0.4, b.two - b.one + 0.2), EIO) * (ND - AUG4 - 1);
  const ringO = rp(t, b.exact - 0.1, 0.8) * (1 - rp(t, b.since - 0.1, 0.4)); const lblO = 1 - z;
  const annO = rp(t, b.ann, 0.5) * (1 - rp(t, b.data2, 0.5));
  const clockO = rp(t, b.clockwork - 0.1, 0.4) * (1 - rp(t, b.ann, 0.4));
  // ring hand (hours): 0 → 7 by "seven", → 10 by "ten", → 24 after "few"
  const H = t < b.aug ? 0 : lerp(0, 7, rp(t, b.aug, Math.max(0.4, b.seven - b.aug), EIO)) + 3 * rp(t, b.ten - 0.1, 0.6, EIO) + 14 * rp(t, b.few, 1.3, EIO);
  const lagUp = 7 * rp(t, b.lag - 0.1, Math.max(0.4, b.twenty - b.lag), EIO); // 0–7 h ticks drawn on "lag … twenty"
  const p0 = M(SX0, lY(0)), pxE = M(SX1 + 20, lY(0)), pyT = M(SX0, lY(24));
  const a4 = M(dX(AUG4), lY(24)), a4b = M(dX(AUG4), lY(0));
  return <Svg>
    {/* axes */}
    {dr(`M${p0[0]},${p0[1]} L${pxE[0]},${pxE[1]}`, ax, W(0.5), 1.5)}
    {dr(`M${p0[0]},${p0[1]} L${pyT[0]},${pyT[1]}`, ax, W(0.35), 1.2)}
    {[0, 10, 20].map((v) => { const [x, y] = M(SX0, lY(v)), [x2] = M(SX1, lY(v)); return <g key={v} opacity={ax}><line x1={x} x2={x2} y1={y} y2={y} stroke={W(0.1)} strokeDasharray="2 8" />
      <Lb x={x - 14} y={y + 9} s={`${v}`} size={28} c={W(0.5)} a="end" o={lblO} /></g>; })}
    <Lb x={SX0 - 20} y={lY(24) - 24} s="OKX lag, ms" size={28} c={W(0.7)} a="start" o={rp(t, b.okx - 0.1) * lblO} />
    {[["Jun", 0, b.june], ["Jul", 30, b.june + 0.5], ["Aug", 61, b.august]].map(([s, d, at]) => { const [x, y] = M(dX(d as number), lY(0)); return <g key={s as string} opacity={rp(t, (at as number) - 0.1)}>
      <line x1={x} x2={x} y1={y} y2={y + 12} stroke={W(0.6)} /><Lb x={x} y={y + 44} s={s as string} size={28} c={W(0.75)} o={lblO} /></g>; })}
    {/* dots: before 4 Aug at the 19-ms level (shape only), after 4 Aug at the 1–2 ms level */}
    {DOTS.map((v, i) => { const pre = i < AUG4; const on = pre ? c01(fill - i) : c01(post - (i - AUG4 - 1)); if (on <= 0 || i === AUG4) return null;
      const [x, y] = M(dX(i), lY(v)); const m = pre && lit > i; return <g key={i} opacity={on}>
        {m && <circle cx={x} cy={y} r={lerp(9, 6, z)} fill="none" stroke={POS} strokeOpacity={0.4} strokeWidth={1.2} />}
        <circle cx={x} cy={y} r={lerp(5, 3, z)} fill={pre ? (m ? POS : W(0.75)) : POS} /></g>; })}
    {/* median 19 ms (mint = the window) */}
    {med > 0 && (() => { const [x0, y] = M(SX0, lY(SRC.lagBefore)), [x1] = M(dX(AUG4 - 1), lY(SRC.lagBefore)); return <g opacity={med}>
      {dr(`M${x0},${y} L${x1},${y}`, med, POS, 2, { strokeDasharray: "8 7" })}
      <Lb x={x0 + 10} y={y - 40} s={`median ${SRC.lagBefore} ms`} size={44} c={POS} w={400} a="start" o={lblO} /></g>; })()}
    {/* "half its move" inset: GOLD step first, white step after, dashed 50% line */}
    <g opacity={rp(t, b.half - 0.1, 0.4) * (1 - rp(t, b.ann - 0.3, 0.4))} transform="translate(1180,150)">
      <path d={`M0,50 L${t >= b.jump ? 70 : 40},50 L${t >= b.jump ? 74 : 44},-10 L260,-10`} fill="none" stroke={GOLD} strokeWidth={2.4} strokeOpacity={rp(t, b.jump - 0.2, 0.3) * 0.7 + 0.3} />
      <path d="M0,56 L150,56 C175,56 165,-4 200,-4 L260,-4" fill="none" stroke="#fff" strokeWidth={2.2} />
      <line x1={-10} x2={280} y1={26} y2={26} stroke={POS} strokeDasharray="3 6" strokeWidth={1.4} />
      <circle cx={170} cy={26} r={6} fill={POS} />
      <Lb x={300} y={36} s="half its move" size={28} c={W(0.85)} a="start" />
    </g>
    {/* clockwork: a ticking clock */}
    <g opacity={clockO}><TickRing x={760} y={190} r={58} t={t} n={60} major={5} c={W(0.5)} spin={0} />
      {(() => { const a = -Math.PI / 2 + Math.floor((t - b.clockwork) * 4) * (Math.PI / 30); return <line x1={760} y1={190} x2={760 + Math.cos(a) * 48} y2={190 + Math.sin(a) * 48} stroke={C.peach} strokeWidth={2} strokeLinecap="round" />; })()}
      <Lb x={760} y={290} s="every day" size={28} c={POS} /></g>
    {/* announcement: mini arc HK ⇢ Tokyo, a ghost OKX node arriving at Tokyo */}
    <g opacity={annO}>{(() => { const hx = 1100, tx = 1560, y = 160, cy = 70; const d = `M${hx},${y} Q${(hx + tx) / 2},${cy} ${tx},${y}`; const mv = rp(t, b.move - 0.1, 1.0, EIO);
      return <g>
        {dr(d, 1, W(0.3), 1.4, { strokeDasharray: "2 7" })}
        {dr(d, mv, "#fff", 2, { strokeDasharray: "8 8" })}
        <Node x={hx} y={y} c="#fff" />
        {t >= b.announced && [0, 1].map((k) => { const ph = ((t - b.announced) * 0.8 + k / 2) % 1; return <circle key={k} cx={hx} cy={y} r={20 + ph * 70} fill="none" stroke="#fff" strokeOpacity={0.5 * (1 - ph)} />; })}
        <Lb x={hx} y={y + 60} s="OKX" size={28} c="#fff" />
        <g opacity={rp(t, b.tokyo - 0.15, 0.4)}><Node x={tx} y={y} c={GOLD} /><circle cx={tx - 46} cy={y} r={14} fill="none" stroke="#fff" strokeWidth={2} strokeDasharray="3 4" />
          <Lb x={tx} y={y + 60} s="Tokyo" size={28} c={GOLD} /></g>
      </g>; })()}</g>
    {/* 4 Aug marker */}
    <g opacity={rp(t, b.data2 - 0.1, 0.5)}><line x1={a4[0]} x2={a4b[0]} y1={a4[1]} y2={a4b[1]} stroke={C.peach} strokeWidth={1.6} strokeDasharray="4 6" />
      <Lb x={a4[0]} y={a4[1] - 16} s="4 Aug" size={28} c={C.peach} /></g>
    {/* zoom cone into the 24-h ring */}
    <g opacity={ringO * z}>{[-1, 1].map((s) => <line key={s} x1={s < 0 ? a4[0] : a4b[0]} y1={s < 0 ? a4[1] : a4b[1]} x2={RX + RR * Math.cos(Math.PI + s * 0.75)} y2={RY + RR * Math.sin(Math.PI + s * 0.75)} stroke={C.peach} strokeOpacity={0.35} strokeDasharray="3 7" />)}</g>
    {/* 24-h ring of 4 Aug */}
    {ringO > 0 && <g opacity={ringO}>
      <circle cx={RX} cy={RY} r={RR} fill="rgba(4,9,13,0.55)" stroke={W(0.35)} strokeWidth={1.4} />
      {Array.from({ length: 24 }, (_, h) => { const a = hA(h); const L = h % 6 === 0 ? 18 : 8; return <line key={h} x1={RX + Math.cos(a) * RR} y1={RY + Math.sin(a) * RR} x2={RX + Math.cos(a) * (RR + L)} y2={RY + Math.sin(a) * (RR + L)} stroke={W(0.6)} strokeWidth={h % 6 ? 1 : 1.8} />; })}
      {[0, 6, 12, 18].map((h) => <Lb key={h} x={RX + Math.cos(hA(h)) * (RR + 46)} y={RY + Math.sin(hA(h)) * (RR + 46) + 9} s={`${String(h).padStart(2, "0")}`} size={28} c={W(0.55)} />)}
      <Pill x={RX} y={RY - RR - 96} s={SRC.date} size={32} />
      {/* morning arc 00 → 12 */}
      {(() => { const m = rp(t, b.morning - 0.1, 0.9, EIO); if (m <= 0) return null; const r = RR + 26, a1 = hA(12 * m); return <path d={`M${RX},${RY - r} A${r},${r} 0 ${m > 0.5 ? 1 : 0} 1 ${RX + Math.cos(a1) * r},${RY + Math.sin(a1) * r}`} fill="none" stroke={C.peach} strokeWidth={2.2} strokeOpacity={0.8} />; })()}
      {/* lag ticks every 10 min: 0–7 h ≈ 20 ms (long, mint), 7–10 h dashed neutral, ≥ 10 h a few ms (short, mint) */}
      {Array.from({ length: 144 }, (_, k) => { const h = k / 6; const a = hA(h);
        const on = h < 7 ? h < lagUp : h <= H && t >= b.ten - 0.1; if (!on) return null;
        const L = h < 7 ? 20 * 5.5 : h < 10 ? lerp(110, 14, (h - 7) / 3) : 2.5 * 5.5; const neutral = h >= 7 && h < 10;
        return <line key={k} x1={RX + Math.cos(a) * (RR - 6)} y1={RY + Math.sin(a) * (RR - 6)} x2={RX + Math.cos(a) * (RR - 6 - L)} y2={RY + Math.sin(a) * (RR - 6 - L)} stroke={neutral ? W(0.4) : POS} strokeWidth={neutral ? 1 : 1.6} strokeDasharray={neutral ? "2 3" : undefined} />; })}
      {/* hand */}
      {t >= b.aug && <g><line x1={RX} y1={RY} x2={RX + Math.cos(hA(H)) * (RR + 10)} y2={RY + Math.sin(hA(H)) * (RR + 10)} stroke={C.peach} strokeWidth={2.2} strokeLinecap="round" /><circle cx={RX} cy={RY} r={5} fill={C.peach} /></g>}
      {/* "?" then the hour labels */}
      <text x={RX} y={RY + 50} textAnchor="middle" fill={C.peach} fontFamily="Geist" fontWeight={300} fontSize={150} opacity={rp(t, b.guess - 0.1, 0.4) * (1 - rp(t, b.aug, 0.4))}>?</text>
      <g opacity={rp(t, b.seven - 0.1, 0.35)}><Lb x={RX + Math.cos(hA(7)) * (RR + 40)} y={RY + Math.sin(hA(7)) * (RR + 40) + 10} s={SRC.switchFrom} size={32} c="#fff" a="start" w={500} /></g>
      <g opacity={rp(t, b.twenty - 0.15, 0.35)}><Lb x={RX + 60} y={RY - 80} s={`≈ ${SRC.lagUntil7} ms`} size={46} c={POS} w={400} /></g>
      <g opacity={rp(t, b.ten - 0.1, 0.35)}><Lb x={RX + Math.cos(hA(10)) * (RR + 40)} y={RY + Math.sin(hA(10)) * (RR + 40) + 24} s={SRC.switchTo} size={32} c="#fff" a="start" w={500} /></g>
      <g opacity={rp(t, b.few - 0.1, 0.35)}><Lb x={RX - 40} y={RY + 70} s="a few ms" size={44} c={POS} w={400} /></g>
    </g>}
    {/* since: the drop at 4 Aug and "1–2 ms" */}
    {(() => { const d = rp(t, b.one - 0.2, 0.6, EIO); if (d <= 0) return null; const x = dX(AUG4); return <g>
      {dr(`M${x},${lY(SRC.lagBefore)} L${x},${lY(2.6)}`, d, POS, 2.4)}
      <path d={`M${x - 9},${lY(2.6) - 14} L${x},${lY(2.6)} L${x + 9},${lY(2.6) - 14}`} fill="none" stroke={POS} strokeWidth={2.4} opacity={d} />
      <Lb x={dX(70)} y={lY(1.5) - 44} s={`${SRC.lagAfter[0]}–${SRC.lagAfter[1]} ms`} size={44} c={POS} w={400} o={rp(t, b.two - 0.1, 0.35)} />
      <Pill x={dX(70)} y={lY(9)} s="ever since" size={30} o={rp(t, b.since2 - 0.15, 0.35)} />
      {t >= b.one && <Pulse x={x} y={lY(2)} t={t} at={b.one} c={POS} R={160} n={2} />}
    </g>; })()}
  </Svg>;
};

// ═════════ w19 → night · MsDial 19 → 1 ms (boom on "one") with the StepPair window shrinking; "overnight" = a night arc round the dial.
//   b = [window, nineteen, w1(cue), one, night]
export const Dial09: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const up = rp(t, b[0], Math.max(0.4, b[1] - b[0]), EIO); const snap = rp(t, b[2], Math.max(0.3, b[3] - b[2]), EIO);
  const v = lerp(0, SRC.lagBefore, up) * (1 - snap) + SRC.lagAfter[0] * snap;
  const label = t < b[1] - 0.1 ? undefined : snap < 0.5 ? `${SRC.lagBefore} ms` : `${SRC.lagAfter[0]} ms`;
  const dx = shake(t, b[2], 12); const ng = rp(t, b[4] - 0.1, 0.9, EIO);
  const dcx = 560, dcy = 400, r = 190; const nr = r + 64; const na = -Math.PI / 2 + ng * Math.PI * 1.5;
  return <Svg>
    <g transform={`translate(${dx},0)`}>
      <MsDial x={dcx} y={dcy} r={r} t={t} v={v} max={20} s={label} c={POS} e={1} />
      {snap > 0 && <Lb x={dcx} y={dcy + r + 160} s="the window" size={30} c={W(0.75)} />}
      <StepPair x={1330} y={400} w={700} h={180} t={t} e={rp(t, 0, 0.8, EIO)} lag={lerp(300, 16, snap)} />
    </g>
    {/* the 19-ms dot strip (dim, shape only) feeds the dial; after "one" its tail drops to the 1–2 ms level */}
    <g opacity={0.45}>{Array.from({ length: 30 }, (_, i) => { const lo = i >= 24 && snap > 0; const yy = lo ? 850 : 790 + (((i * 37) % 7) - 3); return <circle key={i} cx={980 + i * 22} cy={yy} r={4} fill={lo ? POS : W(0.8)} />; })}
      <Lb x={960} y={800} s={`${SRC.lagBefore} ms`} size={28} c={W(0.7)} a="end" /></g>
    {dr(`M980,780 Q760,740 ${dcx + 120},${dcy + 160}`, up, POS, 1.4, { strokeDasharray: "3 7" })}
    {snap > 0 && <><Rings x={dcx} y={dcy} t={t} at={b[2]} c={POS} R={360} n={3} /><Rays x={dcx} y={dcy} t={t} at={b[2]} c={POS} n={24} r0={r + 30} r1={240} />{shock(t, b[2], 1330, 400, 80, POS, 300)}</>}
    {ng > 0 && <g>
      <path d={`M${dcx},${dcy - nr} A${nr},${nr} 0 ${ng > 1 / 3 ? 1 : 0} 1 ${dcx + Math.cos(na) * nr},${dcy + Math.sin(na) * nr}`} fill="none" stroke={LILAC} strokeWidth={2} strokeOpacity={0.8} strokeDasharray="2 6" />
      <g transform={`translate(${dcx + Math.cos(na) * nr},${dcy + Math.sin(na) * nr})`}><path d="M-6,-16 A16,16 0 1 0 -6,16 A12,12 0 1 1 -6,-16 Z" fill="none" stroke={LILAC} strokeWidth={2} /></g>
      <Pill x={960} y={110} s="overnight" bg={LILAC} size={32} o={rp(t, b[4], 0.3)} />
    </g>}
  </Svg>;
};

// ═════════ p10 → b060 · a trader 10 ms behind Binance: GOLD jump, trader dot 10 ms later; bars 2.54 → 0.60 bps.
//   b = [trader, ten, behind, b254(cue), profit, four, b060(cue), six, zero]
export const Bars09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const tl = rp(t, 0, 0.6, EIO); const x0 = 160, x1 = 780, y = 470, xj = 330, xt = 470;
  const bx = 1080, bw = 150, base = 760, k = 150; // px per bps
  const g1 = rp(t, b[3] + 0.2, Math.max(0.5, b[5] - b[3] - 0.2), EIO); const g2 = rp(t, b[6] + 0.1, Math.max(0.5, b[7] - b[6] - 0.1), EIO);
  const h1 = SRC.p10Before * k * g1, h2 = SRC.p10After * k * g2;
  const v1 = t >= b[5] ? SRC.p10Before : SRC.p10Before * g1, v2 = t >= b[7] ? SRC.p10After : SRC.p10After * g2;
  return <Svg>
    {/* left: the timeline, Binance jump then the trader 10 ms later */}
    {dr(`M${x0},${y + 90} L${x1},${y + 90}`, tl, W(0.45), 1.4)}
    <path d={`M${x0},${y + 40} L${xj},${y + 40} L${xj + 8},${y - 60} L${x1},${y - 60}`} fill="none" stroke={GOLD} strokeWidth={2.6} opacity={tl} />
    <Lb x={x1 - 10} y={y - 80} s="Binance" size={30} c={GOLD} a="end" o={tl} />
    <g opacity={rp(t, b[0] - 0.1, 0.35)}><line x1={xt} x2={xt} y1={y - 110} y2={y + 90} stroke="#fff" strokeOpacity={0.5} strokeDasharray="3 5" />
      <circle cx={xt} cy={y - 60} r={11} fill="#fff" /><circle cx={xt} cy={y - 60} r={24} fill="none" stroke={W(0.4)} />
      <Lb x={xt} y={y - 130} s="trader" size={30} c="#fff" /></g>
    <g opacity={rp(t, b[1] - 0.1, 0.35)}>{dr(`M${xj + 4},${y + 120} L${xj + 4},${y + 134} L${xt},${y + 134} L${xt},${y + 120}`, rp(t, b[1] - 0.1, 0.4), NEG, 2.4)}
      <Lb x={(xj + xt) / 2} y={y + 180} s="10 ms" size={46} c={NEG} w={400} /></g>
    <Pill x={(x0 + x1) / 2} y={y + 260} s="behind Binance" size={30} o={rp(t, b[2] - 0.1)} />
    {/* right: profit per trade */}
    <g opacity={rp(t, b[3] - 0.1, 0.4)}>
      <line x1={bx - 60} x2={bx + 2 * bw + 150} y1={base} y2={base} stroke={W(0.5)} strokeWidth={1.4} />
      <Lb x={bx - 60} y={base - SRC.p10Before * k - 90} s="bps / trade" size={28} c={W(0.65)} a="start" o={rp(t, b[4] - 0.1)} />
      <rect x={bx} y={base - h1} width={bw} height={h1} fill={POS} fillOpacity={0.12} stroke={POS} strokeWidth={2.4} />
      <Lb x={bx + bw / 2} y={base - h1 - 22} s={v1.toFixed(2)} size={56} c="#fff" w={300} />
      <Lb x={bx + bw / 2} y={base + 44} s="before" size={28} c={W(0.7)} />
    </g>
    <g opacity={rp(t, b[6] - 0.1, 0.4)}>
      <rect x={bx + bw + 90} y={base - h2} width={bw} height={Math.max(1, h2)} fill={POS} fillOpacity={0.08} stroke={POS} strokeOpacity={0.8} strokeWidth={2} />
      <Lb x={bx + 1.5 * bw + 90} y={base - h2 - 22} s={v2.toFixed(2)} size={56} c="#fff" w={300} />
      <Lb x={bx + 1.5 * bw + 90} y={base + 44} s="after" size={28} c={W(0.7)} />
      {dr(`M${bx + bw + 10},${base - SRC.p10Before * k} L${bx + 2 * bw + 90},${base - SRC.p10Before * k}`, rp(t, b[6], 0.6), W(0.3), 1.2, { strokeDasharray: "3 6" })}
    </g>
    {g2 > 0 && dr(`M${bx + bw / 2},${base - h1 - 70} Q${bx + bw + 60},${base - h1 - 140} ${bx + 1.5 * bw + 90},${base - h2 - 80}`, rp(t, b[6] + 0.2, 0.8, EIO), NEG, 2, { strokeDasharray: "6 6" })}
    <GhostArc t={t} x={470} y={250} s={0.36} o={0.3} />
    <Pill x={bx + bw + 45} y={base - SRC.p10Before * k - 150} s="about 4× smaller" bg={NEG} size={30} o={rp(t, b[8] + 0.2)} />
  </Svg>;
};

// ═════════ years · route engineering: the HK→Tokyo arc gets thin optimised routes, each straighter than the last ("shaving milliseconds").
//   b = [years, shaving, route, tokyo]
export const Routes09: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const n = ROUTE_BENDS.length;
  return <Svg>
    <LagArc t={t} ax={TK[0]} ay={TK[1]} bx={HK[0]} by={HK[1]} e={rp(t, 0, 0.6, EIO)} bend={BEND} packet={t >= b[3]} o={0.55} />
    {ROUTE_BENDS.map((bd, k) => { const s = b[0] - 0.2 + k * Math.max(0.2, (b[2] - b[0]) / n); const e = rp(t, s, 0.5, EIO); if (e <= 0) return null; const newest = k === n - 1;
      return <g key={k}>{dr(arcD(bd), e, newest ? POS : W(0.35 + 0.05 * k), newest ? 2.4 : 1.2, newest ? {} : { strokeDasharray: "4 6" })}</g>; })}
    {/* shaving: small tick marks along the newest route */}
    <g opacity={rp(t, b[1] - 0.1, 0.4)}>{Array.from({ length: 9 }, (_, k) => { const [x, y] = onArc((k + 1) / 10, ROUTE_BENDS[n - 1]); return <line key={k} x1={x} x2={x} y1={y - 12} y2={y + 12} stroke={POS} strokeWidth={1.4} />; })}</g>
    <Pill x={960} y={200} s="shaving ms" size={30} o={rp(t, b[1] - 0.1)} />
    <Lb x={960} y={640} s={`${SRC.lagBefore} ms`} size={44} c={NEG} w={300} o={0.5 * rp(t, 0.3)} />
    <GhostStep t={t} x={960} y={780} w={700} lag={lerp(140, 110, rp(t, b[1], 2))} o={0.35} />
    <Lb x={HK[0]} y={HK[1] + 76} s="Hong Kong" size={34} c="#fff" />
    <Lb x={TK[0]} y={TK[1] + 76} s="Tokyo" size={34} c="#fff" />
    <Lb x={HK[0]} y={HK[1] - 50} s="OKX" size={30} c="#fff" o={rp(t, b[2] - 0.1)} />
    <Lb x={TK[0]} y={TK[1] - 50} s="Binance" size={30} c={GOLD} o={rp(t, b[2] - 0.1)} />
  </Svg>;
};

// ═════════ next → truck · OKX slides along the arc to sit next door to Binance; on {truck} (whoosh) the route bundle is swept away;
//   "beaten" strike; a thin truck outline glides to Tokyo on "moving truck".  b = [exchange, moved, door, binance, truck(cue), beaten, moving]
export const Move09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const sl = rp(t, b[1] - 0.05, Math.max(0.6, b[3] - b[1] + 0.3), EIO); const [px, py] = onArc(0.92 * sl); const settle = rp(t, b[3] + 0.2, 0.4, EIO);
  const nx = lerp(px, TK[0] - 74, settle), ny = lerp(py, TK[1], settle);
  const sw = rp(t, b[4] - 0.05, 0.55, EIO); const front = lerp(380, 1640, sw); const id = "mv09clip";
  const trk = rp(t, b[6] - 0.2, 1.1, EIO); const tx = lerp(240, 1180, trk), ty = 790;
  return <Svg>
    <defs><clipPath id={id}><rect x={front} y={0} width={1920} height={1080} /></clipPath></defs>
    {/* the route bundle (from "years"), swept left→right on the whoosh */}
    <defs><clipPath id={id + "L"}><rect x={0} y={0} width={front} height={1080} /></clipPath></defs>
    <g clipPath={sw > 0 ? `url(#${id})` : undefined}>
      {ROUTE_BENDS.map((bd, k) => <g key={k}>{dr(arcD(bd), 1, k === ROUTE_BENDS.length - 1 ? POS : W(0.3 + 0.04 * k), k === ROUTE_BENDS.length - 1 ? 2 : 1.1, { strokeDasharray: "4 6" })}</g>)}
    </g>
    {sw > 0 && <g clipPath={`url(#${id}L)`} opacity={0.55}>
      {ROUTE_BENDS.map((bd, k) => <g key={k}>{dr(arcD(bd), 1, NEG, 1.1, { strokeDasharray: "3 9" })}</g>)}
    </g>}
    {sw > 0 && sw < 1 && Array.from({ length: 9 }, (_, k) => { const yy = 260 + k * 40; const L = 120 + (k % 3) * 60; return <line key={k} x1={front - L} x2={front} y1={yy} y2={yy} stroke={k % 2 ? W(0.6) : C.peach} strokeWidth={2} strokeLinecap="round" opacity={0.8 * (1 - sw)} />; })}
    {t >= b[4] && <><Rays x={TK[0]} y={TK[1]} t={t} at={b[4]} c={GOLD} n={20} r0={40} r1={200} />{shock(t, b[4], TK[0], TK[1], 30, GOLD, 240)}</>}
    {/* the distance arc fades as OKX leaves */}
    <Glow d={arcD()} c={NEG} sw={2.4} o={1 - 0.8 * sl} />
    {dr(arcD(), sl * 0.92, "#fff", 3)}
    <Node x={TK[0]} y={TK[1]} c={GOLD} />
    <Node x={HK[0]} y={HK[1]} c={W(0.35)} o={sl > 0 ? 0.6 : 0} />
    <g opacity={1}>{t >= b[0] && t < b[1] + 0.3 && [0, 1].map((k) => { const ph = ((t - b[0]) * 0.9 + k / 2) % 1; return <circle key={k} cx={HK[0]} cy={HK[1]} r={20 + ph * 60} fill="none" stroke="#fff" strokeOpacity={0.5 * (1 - ph)} />; })}
      <Node x={nx} y={ny} c="#fff" /><Lb x={nx - 30 * settle} y={ny - 46 - 40 * settle} s="OKX" size={30} c="#fff" /></g>
    <Lb x={HK[0]} y={HK[1] + 76} s="Hong Kong" size={34} c={W(lerp(1, 0.4, sl))} />
    <Lb x={TK[0]} y={TK[1] + 76} s="Tokyo" size={34} c="#fff" />
    <Lb x={TK[0] + 40} y={TK[1] - 46} s="Binance" size={30} c={GOLD} a="start" />
    <Pill x={TK[0] - 40} y={TK[1] - 150} s="next door" bg={GOLD} size={32} o={rp(t, b[2] - 0.1)} />
    {t >= b[3] + 0.2 && <Pulse x={TK[0] - 37} y={TK[1]} t={t} at={b[3] + 0.2} c={GOLD} R={200} n={2} />}
    {/* beaten: a coral strike over where the routes were */}
    <Strike x0={830} y0={480} x1={1090} y1={330} e={rp(t, b[5] - 0.1, 0.35)} sw={4} />
    {/* moving truck: thin outline glyph */}
    {trk > 0 && <g transform={`translate(${tx},${ty})`} opacity={c01(trk * 4)} fill="none" stroke="#fff" strokeWidth={2} strokeLinejoin="round">
      <rect x={-70} y={-56} width={96} height={56} rx={4} />
      <path d="M26,-40 L56,-40 L72,-20 L72,0 L26,0" />
      <circle cx={-44} cy={8} r={10} /><circle cx={50} cy={8} r={10} />
      {[0, 1, 2].map((k) => <line key={k} x1={-110 - k * 30} x2={-86 - k * 30} y1={-40 + k * 16} y2={-40 + k * 16} stroke={W(0.5)} strokeLinecap="round" />)}
    </g>}
    {trk > 0 && <line x1={180} x2={1500} y1={ty + 20} y2={ty + 20} stroke={W(0.2)} strokeDasharray="3 8" />}
  </Svg>;
};
export { Big, c01 };
