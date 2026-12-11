// CONGRESS v1 · 03_late — ROUND 1: the deadline. 45 days (Clock45) · 152 of 237 members filed late · 14 % of trades late (after corrections)
// · 872 trades > 1 year late · record "almost 5 years" · flat $200 fine for $5,000 or $5,000,000 (the scale stays level) · late trades kept in a "?" vault.
// Every printed number comes from SRC.late / SRC.data or the narration. Dots, spiral, scale, vault = schematic geometry (no values).
// Also exports small shared glyphs used by figs/04 and figs/05 (Sheet, Phone, Dice, Vault, Podium, on, gl).
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, C, display, Pulse, Link, Fly, arc, TickRing, fmtN, rng, Clock45, count, Glow, dr, Strike } from "../motifs";
import { Ladder, QMark } from "../story";
import { Ck, PillS, LbS, Halo, sp as spg } from "../../knew/figs/03";
import { slam, shake } from "../../exits1/figs/01";
import { Rings, Rays } from "../../orb2/figs/01";
import { SRC } from "../data";

const L = SRC.late;
/** appear helper: 0→1 from `at` (slightly early). */
export const on = (t: number, at: number, d = 0.35) => rp(t, at - 0.05, d);
/** glitch jitter (x offset) for 0.35 s after `at`. */
export const gl = (t: number, at: number, amp = 18) => (t >= at && t < at + 0.35 ? (Math.sin((t - at) * 97) > 0 ? 1 : -1) * amp * (1 - (t - at) / 0.35) : 0);

// ───────── small shared glyphs ─────────
/** One PDF sheet (a filing). */
export const Sheet: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number; rot?: number; dash?: boolean }> = ({ x, y, s = 1, c = W(0.7), o = 1, rot = 0, dash }) =>
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d="M-60,-80 H38 L60,-58 V80 H-60 Z" fill="rgba(4,9,13,0.7)" stroke={c} strokeWidth={2} strokeDasharray={dash ? "6 6" : undefined} />
    {[0, 1, 2, 3].map((j) => <line key={j} x1={-40} x2={j % 2 ? 20 : 40} y1={-40 + j * 28} y2={-40 + j * 28} stroke={c} strokeOpacity={0.5} strokeWidth={1.6} />)}
    <text y={-52} textAnchor="middle" fill={c} fontFamily={display} fontSize={20}>PDF</text>
  </g>;
/** Phone outline with a schematic app line (no values). */
export const Phone: React.FC<{ x: number; y: number; t: number; s?: number; o?: number; c?: string }> = ({ x, y, t, s = 1, o = 1, c = W(0.8) }) => {
  const pts = Array.from({ length: 9 }, (_, i) => [-70 + i * 17.5, 20 - 26 * Math.sin(i * 0.9 + t * 1.6) * 0.5 - i * 4] as const);
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-110} y={-200} width={220} height={400} rx={34} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={2.4} />
    <line x1={-26} x2={26} y1={-178} y2={-178} stroke={c} strokeWidth={4} strokeLinecap="round" />
    <path d={pts.map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join(" ")} fill="none" stroke={W(0.6)} strokeWidth={2.4} strokeDasharray="5 6" />
    <rect x={-70} y={90} width={60} height={40} rx={20} fill={POS} fillOpacity={0.25} stroke={POS} strokeWidth={2} />
    <rect x={10} y={90} width={60} height={40} rx={20} fill={NEG} fillOpacity={0.25} stroke={NEG} strokeWidth={2} />
  </g>;
};
/** A die in a ring = "a random stock". */
export const Dice: React.FC<{ x: number; y: number; t: number; r?: number; o?: number; face?: number; c?: string }> = ({ x, y, t, r = 70, o = 1, face = 5, c = "#fff" }) => {
  const P: Record<number, [number, number][]> = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
  const q = r * 0.62;
  return <g transform={`translate(${x},${y}) rotate(${Math.sin(t * 1.3) * 6})`} opacity={o}>
    <circle r={r + 18} fill="none" stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="3 7" />
    <rect x={-q} y={-q} width={q * 2} height={q * 2} rx={q * 0.3} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={2.4} />
    {(P[((face - 1) % 6) + 1] ?? P[5]).map(([a, b], i) => <circle key={i} cx={a * q * 0.55} cy={b * q * 0.55} r={q * 0.13} fill={c} />)}
  </g>;
};
/** Vault ring with a lock (closed = 1). */
export const Vault: React.FC<{ x: number; y: number; t: number; r?: number; closed?: number; o?: number; c?: string }> = ({ x, y, t, r = 170, closed = 0, o = 1, c = NEG }) =>
  <g opacity={o}>
    <TickRing x={x} y={y} r={r} t={t} n={72} major={6} c={W(0.45)} spin={-3} />
    <circle cx={x} cy={y} r={r - 22} fill="rgba(4,9,13,0.55)" stroke={c} strokeOpacity={0.8} strokeWidth={2.4} />
    <g transform={`translate(${x},${y + r + 6})`}>
      <rect x={-34} y={-6} width={68} height={52} rx={10} fill="rgba(4,9,13,0.8)" stroke="#fff" strokeWidth={2.4} />
      <path d={`M-20,-6 V${-26 + 16 * (1 - closed)} A20,20 0 0 1 20,${-26 + 16 * (1 - closed)} V${-6 - 14 * (1 - closed)}`} fill="none" stroke="#fff" strokeWidth={4} transform={`translate(0,${-14 * (1 - closed)})`} />
    </g>
  </g>;
/** Podium with 3 slots (empty = dashed). */
export const Podium: React.FC<{ x: number; y: number; t: number; e?: number; o?: number }> = ({ x, y, t, e = 1, o = 1 }) => {
  const B = [{ dx: -260, h: 150, k: "2" }, { dx: 0, h: 230, k: "1" }, { dx: 260, h: 100, k: "3" }];
  return <g opacity={o}>{B.map((b, i) => { const k = c01(e * 3 - i * 0.6); const by = y - b.h * k;
    return <g key={i} opacity={k}>
      <rect x={x + b.dx - 110} y={by} width={220} height={b.h * k} fill="rgba(4,9,13,0.5)" stroke={W(0.6)} strokeWidth={2} />
      <text x={x + b.dx} y={by + 52} textAnchor="middle" fill={W(0.6)} fontFamily={display} fontSize={40}>{b.k}</text>
      <circle cx={x + b.dx} cy={by - 90 + 4 * Math.sin(t * 2 + i)} r={62} fill="none" stroke={W(0.55)} strokeWidth={2} strokeDasharray="6 8" />
    </g>; })}</g>;
};
/** Mini 45-tick dial with a coral sweep (no labels). f = sweep 0..1. */
export const MiniClock: React.FC<{ x: number; y: number; r?: number; f: number; t: number; o?: number }> = ({ x, y, r = 46, f, t, o = 1 }) =>
  <g opacity={o}>
    {Array.from({ length: 45 }, (_, i) => { const a = -Math.PI / 2 + (i / 45) * Math.PI * 2; return <line key={i} x1={x + Math.cos(a) * r} y1={y + Math.sin(a) * r} x2={x + Math.cos(a) * (r - (i % 5 ? 6 : 11))} y2={y + Math.sin(a) * (r - (i % 5 ? 6 : 11))} stroke={i / 45 < f ? NEG : W(0.4)} strokeWidth={1.4} />; })}
    {f > 0.01 && <path d={arc(x, y, r * 0.7, 0, Math.min(0.9999, f))} fill="none" stroke={NEG} strokeWidth={3} strokeLinecap="round" />}
    <circle cx={x} cy={y - r * 0.7} r={5 + Math.sin(t * 4)} fill={POS} />
  </g>;

// ═════════ s1 · BIG REVEAL: ladder lights ROUND 1; on "deadline" a pill → link → mini 45-day dial sweeps.  b = [deadline]
export const Round03: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <>
  <Ladder t={t} step={1}>
    <PillS x={1250} y={860} s="45 days" bg={NEG} size={34} k={spg(t, b[0])} t={t} />
    <Link x1={1340} y1={860} x2={1520} y2={860} t={t} at={b[0] + 0.15} d={0.4} c={NEG} />
    <MiniClock x={1590} y={860} r={46} f={rp(t, b[0] + 0.4, 0.9, EIO)} t={t} o={on(t, b[0] + 0.3)} />
  </Ladder>
  <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>{t < 0.8 && <Rings x={600} y={500} t={t} at={0} c={NEG} R={360} n={2} />}</svg>
</>;

// ═════════ rule · TICKING: Clock45 sweeps to day 45 on "forty-five", the day counter counts 0→45 with it; "law" = STOCK Act pill; "report" = public dot → PDF.
// b = [law, fortyfive, days, report]
export const Rule03: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const d0 = b[1] - 0.1, dd = 1.5; const v = Math.round(count(t, d0, dd, SRC.data.deadline));
  return <Svg>
    <Clock45 t={t} x={600} y={470} r={270} day={45} at={d0} d={dd} e={rp(t, 0, 0.9)} pub={b[3] + 0.2} />
    <PillS x={600} y={830} s="45 days" bg={POS} size={40} k={spg(t, b[2])} t={t} />
    <PillS x={1380} y={180} s={`STOCK Act · ${SRC.data.law}`} size={36} k={spg(t, b[0])} t={t} />
    <Link x1={1380} y1={215} x2={1380} y2={280} t={t} at={b[0] + 0.3} d={0.3} c={W(0.5)} packet={false} />
    <Big x={1380} y={480} s={`${v}`} size={210} c={t >= d0 + dd ? POS : "#fff"} />
    <LbS x={1380} y={550} s="days to report" size={40} c={W(0.8)} k={spg(t, b[1] + 0.3)} t={t} />
    {t >= d0 + dd && <Halo x={1380} y={410} t={t} at={d0 + dd} c={POS} r0={170} R={160} n={2} />}
    <Link x1={600} y1={240} x2={1290} y2={720} t={t} at={b[3] + 0.25} d={0.5} c={W(0.7)} bend={-0.18} />
    <g opacity={on(t, b[3] + 0.5)} transform={`translate(0,${(1 - spg(t, b[3] + 0.5)) * 30})`}><Sheet x={1380} y={730} s={0.9} c="#fff" /></g>
    <LbS x={1500} y={740} s="filed" size={32} c={W(0.75)} a="start" k={spg(t, b[3] + 0.8)} t={t} />
  </Svg>;
};

// ═════════ n152 · ROLL 1.3 s: 237 member dots, 152 turn coral as "152" rolls; "of 237"; "late" pill; two3 PUNCH "2 of 3" + 3-segment ring.
// b = [two(237), members, filed, late, two3, three]
const N_OF = L.of, N_LATE = L.members;
const RANK152 = (() => { const r = rng(4152); const a = Array.from({ length: N_OF }, (_, i) => i); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } const rk: number[] = new Array(N_OF); a.forEach((v, k) => { rk[v] = k; }); return rk; })();
export const N152: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const v = Math.round(count(t, 0, 1.3, N_LATE)); const pk = slam(t, b[4]); const k2 = t < b[4] ? 0 : 1 / (1 + 0.18 * Math.max(0, pk - 1));
  const wave = (i: number) => 1 + 0.35 * Math.sin(Math.PI * c01((t - b[3] - (i % 24) * 0.02) / 0.4));
  return <Svg>
    {Array.from({ length: N_OF }, (_, i) => { const x = 150 + (i % 24) * 30, y = 220 + Math.floor(i / 24) * 32; const e = c01(t * 4 - i * 0.006); const late = RANK152[i] < v;
      return <circle key={i} cx={x} cy={y + Math.sin(t * 1.5 + i * 0.4) * 1.5} r={(late ? 9 : 7) * e * (late ? wave(i) : 1)} fill={late ? NEG : "none"} fillOpacity={late ? 0.85 : 0} stroke={late ? NEG : W(0.5)} strokeWidth={1.4} />; })}
    <LbS x={495} y={580} s={`${N_OF} members`} size={34} c={W(0.8)} k={spg(t, b[1])} t={t} />
    <Link x1={860} y1={360} x2={1110} y2={360} t={t} at={0.2} d={0.5} c={NEG} />
    <Big x={1380} y={410} s={fmtN(v)} size={210} c={NEG} />
    {t >= 1.3 && <Halo x={1380} y={340} t={t} at={1.3} c={NEG} r0={190} R={150} n={2} />}
    <g opacity={on(t, b[0])} transform={`translate(0,${(1 - spg(t, b[0])) * 20})`}><Big x={1380} y={500} s={`of ${N_OF}`} size={72} c="#fff" /></g>
    <PillS x={1380} y={600} s="filed a trade late" bg={NEG} size={36} k={spg(t, b[3])} t={t} />
    {t >= b[2] && <MiniClock x={1100} y={600} r={40} f={c01(rp(t, b[2], 0.8) * 1.15)} t={t} o={on(t, b[2])} />}
    <g transform={`translate(1140,770)`} opacity={on(t, b[4])}>{[0, 1, 2].map((j) => { const lit = (j < 1 && t >= b[4]) || (j === 1 && t >= b[5]); return <path key={j} d={arc(0, 0, 58, j / 3 + 0.02, (j + 1) / 3 - 0.02)} fill="none" stroke={lit ? NEG : W(0.35)} strokeWidth={lit ? 12 : 4} strokeLinecap="round" />; })}</g>
    <g transform={`translate(1450,770) scale(${k2 * (t < b[4] ? 0 : Math.min(1.25, pk))})`} opacity={c01((t - b[4]) * 6)}><Pill x={0} y={0} s="2 of 3" size={52} /></g>
    {t >= b[4] && <Rays x={1450} y={770} t={t} at={b[4]} c="#fff" n={16} r0={120} r1={120} />}
  </Svg>;
};

// ═════════ p14 · PILL DOWN: share ring "14%" of all trades (coral arc), a stream of trade dots (1 in 7 coral = schematic), Clock45 passing day 45 → "late";
// corr: "after corrections" pill + check.  b = [all, trades, after, deadline, corr, corrected]
export const P14: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const f = rp(t, 0, 0.8, EIO) * (L.tradesLate / 100); const drop = 1 - spg(t, 0, 0.5);
  return <Svg>
    <TickRing x={720} y={460} r={250} t={t} n={100} major={10} c={W(0.4)} spin={0} e={rp(t, 0, 0.5)} />
    <path d={arc(720, 460, 232, 0, Math.max(0.001, f))} fill="none" stroke={NEG} strokeWidth={16} strokeLinecap="butt" />
    <path d={arc(720, 460, 232, 0, Math.max(0.001, f))} fill="none" stroke={NEG} strokeOpacity={0.15} strokeWidth={40} />
    <g transform={`translate(0,${-drop * 120})`} opacity={c01(1 - drop * 1.5)}><Big x={720} y={520} s={`${Math.round(f * 100)}%`} size={180} c={NEG} /></g>
    <LbS x={720} y={790} s="of all trades" size={36} c={W(0.85)} k={spg(t, b[0])} t={t} />
    {t >= b[1] && Array.from({ length: 14 }, (_, k) => { const ph = ((t - b[1]) * 0.45 + k / 14) % 1; const y = 300 + (k % 7) * 50; const c = k % 7 === 3 ? NEG : W(0.6);
      return <circle key={k} cx={lerp(110, 440, ph)} cy={lerp(y, 460, ph * ph)} r={6} fill={c} opacity={Math.sin(ph * Math.PI) * on(t, b[1])} />; })}
    <Clock45 t={t} x={1440} y={420} r={180} day={53} at={b[2] - 0.5} d={1.1} e={on(t, 0.3, 0.6)} />
    <PillS x={1440} y={700} s="after the deadline" bg={NEG} size={34} k={spg(t, b[3])} t={t} />
    <Link x1={1250} y1={460} x2={990} y2={460} t={t} at={b[3] + 0.2} d={0.4} c={NEG} />
    <PillS x={1440} y={810} s="corrections removed" size={34} k={spg(t, b[4])} t={t} />
    <Ck x={1650} y={810} r={24} e={rp(t, b[5], 0.35, EZ)} />
  </Svg>;
};

/** Archimedean spiral clock: each lap = 45 days, coral spiral grows outward to `days`; 45-tick inner ring; mint trade dot at 12. */
export const LapSpiral: React.FC<{ t: number; x: number; y: number; r0?: number; gap?: number; days: number; at?: number; d?: number; o?: number; e?: number }> = ({ t, x, y, r0 = 80, gap = 22, days, at = 0, d = 1, o = 1, e = 1 }) => {
  const cur = rp(t, at, d, EIO) * days; const laps = cur / 45; const N = Math.max(2, Math.ceil(laps * 48));
  const pt = (u: number) => [x + Math.cos(-Math.PI / 2 + u * Math.PI * 2) * (r0 + gap * u), y + Math.sin(-Math.PI / 2 + u * Math.PI * 2) * (r0 + gap * u)] as const;
  const pts = Array.from({ length: N + 1 }, (_, i) => pt((i / N) * laps)); const D = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" "); const hd = pt(laps);
  return <g opacity={o * c01(e * 2)}>
    {Array.from({ length: 45 }, (_, i) => { const a = -Math.PI / 2 + (i / 45) * Math.PI * 2; return <line key={i} x1={x + Math.cos(a) * (r0 - 14)} y1={y + Math.sin(a) * (r0 - 14)} x2={x + Math.cos(a) * (r0 - (i % 5 ? 24 : 34))} y2={y + Math.sin(a) * (r0 - (i % 5 ? 24 : 34))} stroke={i < cur ? NEG : W(0.45)} strokeWidth={1.4} />; })}
    {laps > 0.01 && <><path d={D} fill="none" stroke={NEG} strokeOpacity={0.15} strokeWidth={12} /><path d={D} fill="none" stroke={NEG} strokeWidth={2.6} strokeLinecap="round" /></>}
    <line x1={x} y1={y} x2={hd[0]} y2={hd[1]} stroke={laps > 1 ? NEG : "#fff"} strokeWidth={2.2} />
    <circle cx={x} cy={y} r={6} fill="#fff" />
    <circle cx={x} cy={y - r0} r={9} fill={POS} /><circle cx={x} cy={y - r0} r={18 + 3 * Math.sin(t * 4)} fill="none" stroke={POS} strokeOpacity={0.5} strokeWidth={1.5} />
    {laps > 0.01 && <circle cx={hd[0]} cy={hd[1]} r={8} fill="#fff" />}
  </g>;
};

// ═════════ n872 · ROLL 1.2 s: a 45-day spiral winds past one year (≈ 8 laps) while "872" rolls; "> 1 year late" pill;
// rec GLITCH: a to-scale year ruler — 45 days (mint tick) · 1 year · the record bar runs to almost 5 years ("almost 5 years").
// b = [trades, year, late, rec, almost, five, years]
export const N872: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const v = Math.round(count(t, 0, 1.2, L.overYear)); const mv = rp(t, b[3], 0.6, EIO); const g = gl(t, b[3], 22);
  const X0 = 220, PX = 280; const rec = rp(t, b[3] + 0.1, 1.4, EIO) * (L.recordYears - 0.12); const yr = 800;
  return <Svg>
    <g transform={`translate(${lerp(0, -40, mv)},${lerp(0, -60, mv)})`}><LapSpiral t={t} x={560} y={430} r0={90} gap={22} days={365} at={0} d={2.4} e={rp(t, 0, 0.4)} /></g>
    <LbS x={520} y={720 - lerp(0, 60, mv)} s="1 lap = 45 days" size={30} c={W(0.6)} k={spg(t, 0.6)} t={t} />
    <g transform={`translate(${lerp(1380, 1500, mv)},${lerp(400, 230, mv)}) scale(${lerp(1, 0.55, mv)})`}><Big x={0} y={0} s={fmtN(v)} size={210} c={NEG} /><Lb x={0} y={70} s="trades" size={lerp(44, 56, mv)} c={W(0.8)} o={on(t, b[0])} /></g>
    {t >= 1.2 && t < b[3] && <Halo x={1380} y={330} t={t} at={1.2} c={NEG} r0={200} R={150} n={2} />}
    <g opacity={1 - mv}><PillS x={1380} y={580} s="over 1 year late" bg={NEG} size={38} k={spg(t, b[2])} t={t} /></g>
    {t >= b[1] && t < b[3] && <Pulse x={560} y={430} t={t} at={b[1]} c={NEG} R={260} n={2} />}
    {t >= b[3] - 0.05 && <g transform={`translate(${g},0)`} opacity={on(t, b[3])}>
      <line x1={X0} x2={X0 + PX * 5 + 40} y1={yr} y2={yr} stroke={W(0.4)} strokeWidth={1.6} />
      {[0, 1, 2, 3, 4, 5].map((k) => <g key={k}><line x1={X0 + k * PX} x2={X0 + k * PX} y1={yr - 12} y2={yr + 12} stroke={W(0.5)} strokeWidth={1.6} /><text x={X0 + k * PX} y={yr + 50} textAnchor="middle" fill={W(0.6)} fontFamily={display} fontSize={28}>{k ? `${k} yr` : "0"}</text></g>)}
      <rect x={X0} y={yr - 34} width={Math.max(2, rec * PX)} height={26} rx={5} fill={NEG} fillOpacity={0.25} stroke={NEG} strokeWidth={2.4} />
      <line x1={X0 + (45 / 365) * PX} x2={X0 + (45 / 365) * PX} y1={yr - 70} y2={yr} stroke={POS} strokeWidth={4} />
      <Lb x={X0 + (45 / 365) * PX + 6} y={yr - 80} s="45 days" size={28} c={POS} a="start" />
      <line x1={X0 + PX} x2={X0 + PX} y1={yr - 60} y2={yr} stroke="#fff" strokeWidth={3} />
    </g>}
    {t >= b[3] && <Rings x={X0 + rec * PX} y={yr - 21} t={t} at={b[3] + 1.5} c={NEG} R={140} n={2} />}
    <g opacity={on(t, b[4])} transform={`translate(${gl(t, b[5], 10)},0)`}><Big x={1250} y={620} s={`almost ${L.recordYears} years`} size={84} c={NEG} /></g>
    <PillS x={1250} y={480} s="the record" size={36} k={spg(t, b[3] + 0.1)} t={t} />
    <Link x1={1250} y1={650} x2={X0 + rec * PX} y2={yr - 40} t={t} at={b[6]} d={0.4} c={NEG} />
  </Svg>;
};

// ═════════ fine → f200 COIN+STAMP ($200 coin flips in) · flat pill · k5 POP "$5,000" pan · m5 SLAM "$5,000,000" pan · both get "$200", beam stays LEVEL;
// joke RECORD SCRATCH: "fine" struck → "a subscription" + renewal ring.  b = [f200, dollars, flat, k5, five(thousand), m5, million, joke, fine., subscription]
export const Fine03: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const flip = rp(t, b[0] - 0.35, 0.35, EIO); const cs = t < b[0] - 0.35 ? 1 : Math.abs(Math.cos(flip * Math.PI)) * (flip < 0.5 ? 1 : 1);
  const won = t >= b[0] - 0.17; const sc = slam(t, b[0]); const sx = shake(t, b[7], 24) + shake(t, b[5], 14);
  const beamY = 560, LX = 520, RX = 1400, wob = Math.sin(t * 1.6) * 2.5; const panY = 800; const ex = lerp(0.3 * rp(t, 0.3, 0.8), 1, rp(t, b[3] - 0.4, 0.6, EZ));
  const rBig = 110, rSmall = rBig / Math.sqrt(L.big / L.small); // to scale by area
  return <Svg>
    <g transform={`translate(${sx},0)`}>
      {/* coin */}
      <g transform={`translate(960,250) scale(${cs},1)`}>
        <TickRing x={0} y={0} r={150} t={t} n={60} major={5} c={GOLD} spin={8} e={rp(t, 0, 0.5)} />
        <circle r={128} fill="rgba(4,9,13,0.6)" stroke={won ? GOLD : W(0.5)} strokeWidth={2.4} />
        {!won && <text y={50} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={150} fontWeight={300}>?</text>}
        {won && <g transform={`scale(${Math.min(1.2, sc || 1)})`}><Big x={0} y={38} s={`$${L.fine}`} size={110} c={GOLD} /></g>}
      </g>
      {t >= b[0] && <Rays x={960} y={250} t={t} at={b[0]} c={GOLD} n={20} r0={170} r1={140} />}
      {t >= b[9] && <g transform={`rotate(${(t - b[9]) * 160},960,250)`} opacity={on(t, b[9])}><path d={arc(960, 250, 188, 0.05, 0.42)} fill="none" stroke={POS} strokeWidth={3} strokeLinecap="round" /><path d={arc(960, 250, 188, 0.55, 0.92)} fill="none" stroke={POS} strokeWidth={3} strokeLinecap="round" /><circle cx={960 + 188 * Math.sin(0.42 * Math.PI * 2)} cy={250 - 188 * Math.cos(0.42 * Math.PI * 2)} r={8} fill={POS} /></g>}
      <g opacity={1 - on(t, b[2])}><PillS x={960} y={455} s="filing late?" bg={NEG} size={40} k={spg(t, 0.25)} t={t} /></g>
      <g opacity={1 - on(t, b[7])}><PillS x={960} y={455} s="flat" size={44} k={spg(t, b[2])} t={t} /></g>
      {t >= b[7] && t < b[9] + 0.3 && <g opacity={1 - on(t, b[9])}><Big x={960} y={475} s="fine" size={72} c="#fff" /><Strike x={960} y={455} w={190} t={t} at={b[8]} /></g>}
      <PillS x={960} y={455} s="a subscription" bg={POS} size={44} k={spg(t, b[9])} t={t} />
      {/* scale */}
      <g opacity={ex}>
        <path d={`M960,${beamY} L920,${panY + 40} H1000 Z`} fill="none" stroke={W(0.6)} strokeWidth={2} />
        <g transform={`rotate(${wob * 0.2},960,${beamY})`}>
          <line x1={LX} x2={RX} y1={beamY} y2={beamY} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
          <circle cx={960} cy={beamY} r={9} fill="#fff" />
          {[LX, RX].map((px, i) => <g key={i}>
            <line x1={px} x2={px - 120} y1={beamY} y2={panY} stroke={W(0.5)} strokeWidth={1.4} /><line x1={px} x2={px + 120} y1={beamY} y2={panY} stroke={W(0.5)} strokeWidth={1.4} />
            <path d={`M${px - 140},${panY} Q${px},${panY + 60} ${px + 140},${panY}`} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={2.4} />
          </g>)}
          {t >= b[4] && <circle cx={LX} cy={panY - 6 - rSmall} r={rSmall * spg(t, b[4])} fill={POS} />}
          {t >= b[6] && <g><circle cx={RX} cy={panY - 6 - rBig} r={rBig * Math.min(1.15, spg(t, b[6]))} fill={POS} fillOpacity={0.18} stroke={POS} strokeWidth={2.6} /></g>}
        </g>
        <LbS x={LX} y={beamY - 44} s={money(L.small)} size={60} c="#fff" k={spg(t, b[4])} t={t} />
        <LbS x={RX} y={beamY - 44} s={money(L.big)} size={60} c="#fff" k={spg(t, b[6])} t={t} />
        <PillS x={LX - 230} y={700} s={`$${L.fine}`} bg={GOLD} size={36} k={spg(t, b[4] + 0.75)} t={t} />
        <PillS x={RX + 230} y={700} s={`$${L.fine}`} bg={GOLD} size={36} k={spg(t, b[6] + 0.75)} t={t} />
        <Fly s={`$${L.fine}`} x1={860} y1={400} x2={LX - 230} y2={712} t={t} at={b[4]} d={0.7} s1={60} s2={36} c={GOLD} />
        <Fly s={`$${L.fine}`} x1={1060} y1={400} x2={RX + 230} y2={712} t={t} at={b[6]} d={0.7} s1={60} s2={36} c={GOLD} />
        {t >= b[6] + 0.8 && t < b[7] && <line x1={LX - 160} x2={RX + 160} y1={beamY - 2} y2={beamY - 2} stroke={POS} strokeWidth={1.5} strokeDasharray="4 8" opacity={0.7} />}
        {t >= b[6] + 0.8 && <LbS x={960} y={beamY + 70} s="level" size={30} c={POS} k={spg(t, b[6] + 0.8)} t={t} />}
      </g>
    </g>
  </Svg>;
};
const money = (v: number) => `$${v.toLocaleString("en-US")}`;

// ═════════ keep · late trades (coral dots) fly into a "?" vault, it locks on "mind"; hook RISER: "?" on the vault, a video timeline runs to "the very end",
// "number" = an EMPTY dashed slot (the number comes later; never shown here).  b = [late, mind, hook, back, very, number, expect]
const KP = (() => { const r = rng(90121); return Array.from({ length: 22 }, () => [r(), r()] as const); })();
export const Keep03: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const VX = 1180, VY = 400; const cl = rp(t, b[1], 0.35, EIO); const run = rp(t, b[3], b[4] + 0.5 - b[3], EIO);
  return <Svg>
    {KP.map(([ra, rb], k) => { const sx = 140 + ra * 520, sy = 180 + rb * 480; const ph = c01((t - 0.2 - k * 0.07) / 0.9); const e = EIO(ph);
      const x = lerp(sx, VX, e), y = lerp(sy, VY, e) - Math.sin(e * Math.PI) * 80; return ph >= 1 ? null : <circle key={k} cx={x + Math.sin(t * 2 + k) * 4} cy={y} r={7 * (1 - 0.6 * e)} fill={NEG} opacity={on(t, 0) * (1 - e * 0.4)} />; })}
    <MiniClock x={400} y={420} r={90} f={1} t={t} o={0.45 * (1 - rp(t, 1.2, 0.8))} />
    <LbS x={400} y={600} s="late trades" size={36} c={NEG} k={spg(t, b[0])} t={t} />
    <Vault x={VX} y={VY} t={t} r={180} closed={cl} />
    {t >= b[1] && <Pulse x={VX} y={VY} t={t} at={b[1]} c={NEG} R={240} n={2} />}
    <QMark t={t} at={b[2]} fs={false} x={VX} y={VY - 20} size={220} />
    <g opacity={on(t, b[3])}>
      <line x1={260} x2={1660} y1={790} y2={790} stroke={W(0.35)} strokeWidth={2} />
      {Array.from({ length: 11 }, (_, k) => <line key={k} x1={260 + k * 140} x2={260 + k * 140} y1={778} y2={802} stroke={k === 2 ? NEG : W(0.45)} strokeWidth={k === 2 ? 3 : 1.4} />)}
      <circle cx={260 + 2 * 140} cy={790} r={8} fill={NEG} />
      <line x1={540} x2={lerp(540, 1660, run)} y1={790} y2={790} stroke={NEG} strokeWidth={3} />
      <circle cx={lerp(540, 1660, run)} cy={790} r={9} fill="#fff" />
      <Lb x={540} y={850} s="now" size={28} c={W(0.6)} />
      <Lb x={1660} y={850} s="the end" size={30} c={W(0.85)} o={on(t, b[4])} />
    </g>
    {t >= b[5] - 0.05 && <g opacity={on(t, b[5])} transform={`translate(1660,${700 - 10 * spg(t, b[5])})`}>
      <rect x={-110} y={-42} width={220} height={84} rx={42} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.4} strokeDasharray="8 8" />
      <text y={16} textAnchor="middle" fill={W(0.8)} fontFamily={display} fontSize={46}>?</text></g>}
    {t >= b[6] && <Pulse x={1660} y={700} t={t} at={b[6]} c="#fff" R={160} n={2} />}
    <Link x1={VX} y1={VY + 240} x2={1600} y2={680} t={t} at={b[5] + 0.2} d={0.5} c={NEG} />
  </Svg>;
};
