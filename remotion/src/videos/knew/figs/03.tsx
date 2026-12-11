// KNEW v1 · 03_fed — ROUND 1: the Fed. Polymarket is right about the Fed (20/20, 53.5 → 87.5, $659M on "no change" at 99.5 %, one miss at 56 %),
// but the bond market is right too: odds and 10-yr Treasury futures move in the SAME 10 minutes (lead-lag bars TO SCALE), and trading the
// jumps lost money in every version (−$1,443 / −$1,552 / −$615 TO SCALE; best win rate 48 %). Verdict: "bonds already know". Ends on "?".
// Every printed number comes from SRC.fed or the narration. Lanes / desks / windows / seesaw = neutral layout (no values).
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, C, display, Pulse, Link, Fly, arc, TickRing, money, pct, fmtN, Thermo, OddsPts, WhoFirst, Race } from "../motifs";
import { Ladder, QMark, TEST_COL } from "../story";
const TEALC = TEST_COL[0];
import { LogoAt } from "../../gpt2/media";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { DelayClock } from "../../poly/motifs";
import { SRC } from "../data";

const F = SRC.fed;

// ───────── shared small glyphs (also used by figs/04) ─────────
/** Mint check badge that springs in (e = 0..1). */
export const Ck: React.FC<{ x: number; y: number; r?: number; e?: number; c?: string }> = ({ x, y, r = 22, e = 1, c = POS }) => e <= 0 ? null :
  <g transform={`translate(${x},${y}) scale(${e})`}><circle r={r} fill={c} /><path d={`M${-r * 0.45},${r * 0.02} L${-r * 0.12},${r * 0.36} L${r * 0.48},${-r * 0.3}`} fill="none" stroke="#0A0A0A" strokeWidth={r * 0.2} strokeLinecap="round" strokeLinejoin="round" /></g>;
/** Rubber stamp: a bordered word that slams from 1.7× to 1× at `at`, slightly rotated. */
export const Stamp: React.FC<{ x: number; y: number; s: string; t: number; at: number; c?: string; size?: number; rot?: number }> = ({ x, y, s, t, at, c = NEG, size = 48, rot = -6 }) => {
  if (t < at) return null; const e = rp(t, at, 0.3, EIO); const w = s.length * size * 0.62 + size * 1.4, h = size * 1.7;
  return <g transform={`translate(${x},${y}) rotate(${rot}) scale(${lerp(1.7, 1, e)})`} opacity={c01(e * 3)}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={4} />
    <rect x={-w / 2 + 7} y={-h / 2 + 7} width={w - 14} height={h - 14} rx={6} fill="none" stroke={c} strokeOpacity={0.4} strokeWidth={1.5} />
    <text y={size * 0.36} textAnchor="middle" fill={c} fontFamily={display} fontWeight={500} fontSize={size} letterSpacing="0.06em">{s.toUpperCase()}</text>
  </g>;
};
/** Thin crescent moon (election night / a night nobody can model). */
export const Moon: React.FC<{ x: number; y: number; r?: number; o?: number; t: number }> = ({ x, y, r = 60, o = 1, t }) =>
  <g opacity={o} transform={`translate(${x},${y + Math.sin(t * 1.2) * 5})`}>
    <path d={`M0,${-r} A${r},${r} 0 1 0 0,${r} A${r * 0.72},${r} 0 1 1 0,${-r} Z`} fill="rgba(255,255,255,0.08)" stroke="#fff" strokeOpacity={0.8} strokeWidth={2} transform="rotate(-25)" />
  </g>;
/** Overshoot spring 0 → ~1.12 → 1 starting at `at` (back-out easing). */
export const sp = (t: number, at: number, d = 0.45) => { const u = c01((t - at + 0.05) / d); if (u <= 0) return 0; const c1 = 2.2, c3 = c1 + 1, v = u - 1; return 1 + c3 * v * v * v + c1 * v * v; };
/** Pill / label that springs in with overshoot (k = sp(...)) and bobs gently while alive (idle motion). */
export const PillS: React.FC<{ x: number; y: number; s: string; bg?: string; size?: number; k: number; t: number }> = ({ x, y, s, bg, size, k, t }) => k <= 0 ? null :
  <g transform={`translate(${x},${y + Math.sin(t * 1.7 + x * 0.013) * 3}) scale(${k}) translate(${-x},${-y})`}><Pill x={x} y={y} s={s} bg={bg} size={size} o={c01(k * 2.5)} /></g>;
export const LbS: React.FC<{ x: number; y: number; s: string; size?: number; c?: string; a?: "start" | "middle" | "end"; w?: number; k: number; t: number }> = ({ k, t, ...p }) => k <= 0 ? null :
  <g transform={`translate(${p.x},${p.y + Math.sin(t * 1.5 + p.x * 0.011) * 2.5 + (1 - Math.min(1, k)) * 14}) scale(${0.7 + 0.3 * k}) translate(${-p.x},${-p.y})`}><Lb {...p} o={c01(k * 2.5)} /></g>;
/** Landing halo: rings that start OUTSIDE a number (r0) and expand by R — never cross the digits. */
export const Halo: React.FC<{ x: number; y: number; t: number; at: number; c?: string; r0?: number; R?: number; n?: number }> = ({ x, y, t, at, c = "#fff", r0 = 200, R = 200, n = 2 }) => <g>
  {Array.from({ length: n }, (_, k) => { const e = c01((t - at - k * 0.12) / 0.75); return e > 0 && e < 1 ? <circle key={k} cx={x} cy={y} r={r0 + R * e} fill="none" stroke={c} strokeWidth={5 * (1 - e) + 1} opacity={1 - e} /> : null; })}</g>;
/** time relative helper for figures: b index → local s. */
const on = (t: number, at: number, d = 0.35) => rp(t, at - 0.05, d);

// ── s1 · BIG REVEAL: the ladder lights ROUND 1 (The Fed); on "good": Polymarket pill → link → Fed logo, "very good".  b = [good]
export const Round1: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <>
  <Ladder t={t} step={1}>
    <PillS x={1240} y={850} s="Polymarket" size={34} k={sp(t, b[0])} t={t} />
    <Link x1={1350} y1={850} x2={1560} y2={850} t={t} at={b[0] + 0.2} d={0.5} c={POS} />
    <LbS x={1455} y={815} s="very good" size={32} c={POS} k={sp(t, b[0] + 0.9)} t={t} />
  </Ladder>
  <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>{t >= b[1] && <><Rings x={1640} y={850} t={t} at={b[1]} c={TEALC} R={200} n={2} /><Pulse x={1640} y={850} t={t} at={b[1]} c={TEALC} R={120} n={2} /></>}</svg>
  <LogoAt slug="federal-reserve" t={t} at={0.4} x={1640} y={850} h={90} />
</>;

// ── n20 · ROLL 1.20 s: the 20 meetings May 2024 → Sep 2026 (2 rows of 10), each gets its mint check as "N / 20" rolls.  b = [before, twenty]
export const Grid20: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const v = Math.round(t >= 1.2 ? F.right : lerp(0, F.right, rp(t, 0, 1.2, EIO))); const pos = (i: number) => [285 + (i % 10) * 150, 300 + Math.floor(i / 10) * 160] as const;
  return <Svg>
    {Array.from({ length: F.of }, (_, i) => { const [x, y] = pos(i); const e = sp(t, i * 0.025, 0.4); const ok = v >= i + 1; const wv = 1 + 0.18 * Math.sin(Math.PI * c01((t - b[2] - i * 0.04) / 0.35));
      return <g key={i} opacity={c01(e * 2)} transform={`translate(${x},${y}) scale(${e * wv}) translate(${-x},${-y})`}>
        <circle cx={x} cy={y} r={46} fill="rgba(4,9,13,0.5)" stroke={ok ? POS : W(0.35)} strokeWidth={ok ? 2.4 : 1.4} />
        {ok && <circle cx={x} cy={y} r={56 + 3 * Math.sin(t * 3 + i)} fill="none" stroke={POS} strokeOpacity={0.18} strokeWidth={6} />}
        <Ck x={x} y={y} r={24} e={ok ? rp(t, (i / F.of) * 1.2, 0.25, EZ) : 0} />
        {i > 0 && i % 10 !== 0 && <line x1={x - 104} x2={x - 50} y1={y} y2={y} stroke={W(0.25)} strokeWidth={1.2} strokeDasharray="2 6" />}
      </g>; })}
    <LbS x={285} y={225} s={SRC.data.fedFrom} size={30} c={W(0.75)} k={sp(t, 0.2)} t={t} />
    <LbS x={1635} y={540} s={SRC.data.fedTo} size={30} c={W(0.75)} k={sp(t, 0.4)} t={t} />
    <Big x={960} y={760} s={`${v} / ${F.of}`} size={150} c={POS} />
    {t >= 1.2 && <Halo x={960} y={710} t={t} at={1.2} c={POS} R={300} n={2}  r0={280} />}
    <PillS x={960} y={140} s="one day before" size={34} k={sp(t, b[0])} t={t} />
    <PillS x={960} y={850} s="favorite was right" bg={POS} size={36} k={sp(t, b[3])} t={t} />
    {t >= b[1] && <Pulse x={960} y={380} t={t} at={b[1]} c={POS} R={700} n={2} />}
  </Svg>;
};

// ── sep26: Sep 2026 hike. Week before 53.5 % ("coin flip") → day before 87.5 % (pill_up on d87). Each sourced point FLIES into the Thermo.
// b = [raised, w53, coin, fiftythree, d87, eightyseven]  (values fly + land on their spoken words; d87 = pill + rings)
export const Sep26: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const P1 = [900, 800 - 0.535 * 520] as const, P2 = [1500, 800 - 0.875 * 520] as const; const second = t >= b[5] - 0.2;
  return <>
    <Svg>
      <Thermo t={t} x={330} v={second ? F.sep26.dayBefore : F.sep26.weekBefore} from={second ? F.sep26.weekBefore : 0} at={second ? b[5] - 0.2 : b[3] - 0.3} d={0.8} label="hike odds" e={rp(t, b[1], 0.4)} big={t < b[3] - 0.3 ? 1 : 110} />
      <g opacity={c01(sp(t, b[0]) * 2) * (1 - rp(t, b[1], 0.4))} transform={`translate(330,520) scale(${sp(t, b[0])})`}>
        <circle r={110} fill="rgba(4,9,13,0.5)" stroke={GOLD} strokeWidth={2.4} /><circle r={124 + 4 * Math.sin(t * 3)} fill="none" stroke={GOLD} strokeOpacity={0.2} strokeWidth={8} />
        <path d={`M0,${50 - 8 * Math.sin(t * 3)} L0,-50 M-30,-20 L0,-50 L30,-20`} fill="none" stroke={GOLD} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        <Lb x={0} y={170} s="hike" size={34} c={GOLD} />
      </g>
      <g opacity={rp(t, b[1], 0.3)}><OddsPts t={t} pts={[{ x: P1[0], v: F.sep26.weekBefore, lab: "week before" }, { x: P2[0], v: F.sep26.dayBefore, lab: "day before" }]} e={t < b[1] ? 0 : t >= b[4] ? 1 : 0.5} vals={false} /></g>
      {t >= b[3] - 0.6 && t < b[3] + 0.2 && <Fly s={pct(F.sep26.weekBefore)} x1={P1[0]} y1={P1[1] - 30} x2={480} y2={560} t={t} at={b[3] - 0.6} d={0.75} s1={60} s2={90} c={POS} />}
      {t >= b[5] - 0.7 && t < b[5] + 0.1 && <Fly s={pct(F.sep26.dayBefore)} x1={P2[0]} y1={P2[1] - 30} x2={480} y2={380} t={t} at={b[5] - 0.7} d={0.75} s1={70} s2={100} c={POS} />}
      {t >= b[2] && <><circle cx={P1[0]} cy={P1[1]} r={52} fill="none" stroke={GOLD} strokeWidth={2} strokeDasharray="4 6" opacity={on(t, b[2])} /><PillS x={P1[0]} y={P1[1] + 110} s="coin flip" size={32} k={sp(t, b[2])} t={t} /></>}
      {t >= b[4] && <><Rings x={P2[0]} y={P2[1]} t={t} at={b[4]} c={POS} R={220} n={2} /><Pulse x={P2[0]} y={P2[1]} t={t} at={b[4] + 0.6} c={POS} R={120} n={2} /></>}
      <PillS x={P2[0]} y={lerp(P2[1] - 40, P2[1] - 90, on(t, b[4]))} s="day before" bg={POS} size={36} k={sp(t, b[4])} t={t} />
      <PillS x={1200} y={130} s="Sep 2026" size={36} k={sp(t, b[6])} t={t} />
      {t >= b[8] && <Pulse x={330} y={820 - 0.875 * 560} t={t} at={b[8]} c={POS} R={160} n={2} />}
      <g opacity={on(t, b[0])}><Lb x={1390} y={142} s="rate hike" size={34} c={GOLD} a="start" /><path d={`M1360,${150 - 8 * on(t, b[0])} l0,-34 m-12,12 l12,-12 l12,12`} fill="none" stroke={GOLD} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></g>
    </Svg>
    <LogoAt slug="federal-reserve" t={t} at={b[7]} x={1000} y={130} h={64} />
  </>;
};

/** One FOMC meeting as a ring with the Fed logo inside (Jan 2026). */
const Meeting: React.FC<{ t: number; x: number; y: number; r?: number; o?: number }> = ({ t, x, y, r = 170, o = 1 }) => <g opacity={o}>
  <TickRing x={x} y={y} r={r} t={t} n={96} major={8} c={W(0.5)} spin={3} />
  <circle cx={x} cy={y} r={r - 26} fill="rgba(4,9,13,0.55)" stroke={GOLD} strokeOpacity={0.7} strokeWidth={2} />
</g>;

// ── jan → m659 CASH: one meeting ring; "$659M" slams with bettor packets streaming into the ring; "on one meeting".  b = [m659, one]
export const Jan659: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const sc = slam(t, b[0]); const k = t < b[0] ? 0 : 1 / (1 + 0.15 * Math.max(0, sc - 1));
  return <>
    <Svg>
      <Meeting t={t} x={520} y={440} />
      <PillS x={520} y={720} s="Jan 2026" size={36} k={sp(t, b[2])} t={t} />
      {t >= b[3] && Array.from({ length: 8 }, (_, k) => { const ph = ((t - b[3]) * 0.6 + k / 8) % 1; const i = k % 5; const x = lerp(1080, 705, ph), y = lerp(300 + i * 75, 440, ph);
        return <g key={k} opacity={Math.sin(ph * Math.PI) * rp(t, b[3], 0.3)}><circle cx={x} cy={y} r={13} fill="rgba(4,9,13,0.6)" stroke={GOLD} strokeWidth={2} /><text x={x} y={y + 7} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={19}>$</text></g>; })}
      {t >= b[0] && <><Halo x={1330} y={460} t={t} at={b[0]} c={GOLD} R={420} n={3}  r0={270} /><Rays x={1330} y={460} t={t} at={b[0]} c={GOLD} n={22} r0={220} r1={260} /></>}
      <g opacity={c01((t - b[0]) * 6)} transform={`translate(1330,520) scale(${t < b[0] ? 0 : lerp(1.25, 1, rp(t, b[0], 0.35, EIO)) * k})`}><Big x={0} y={0} s="$659M" size={200} /></g>
      {[0, 1, 2, 3, 4].map((i) => <Link key={i} x1={1080} y1={300 + i * 75} x2={705} y2={440} t={t} at={b[0] + 0.2 + i * 0.08} d={0.5} c={GOLD} bend={(i - 2) * 0.04} o={0.55} />)}
      <LbS x={1330} y={640} s="on one meeting" size={36} c="#fff" k={sp(t, b[1])} t={t} />
      {t >= b[1] && <Pulse x={520} y={440} t={t} at={b[1]} c={GOLD} R={260} n={2} />}
    </Svg>
    <LogoAt slug="federal-reserve" t={t} at={0.1} x={520} y={440} h={150} />
  </>;
};

// ── none STAMP "no change" on the meeting; p995: Thermo → 99.5 %, linked to the stamp.  b = [p995, ninetynine]
export const NoChange: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <>
  <Svg>
    <Meeting t={t} x={520} y={400} r={150} />
    <Stamp x={520} y={680} s="no change" t={t} at={0} c="#fff" size={54} />
    {t < 0.6 && <Rings x={520} y={680} t={t} at={0} c="#fff" R={260} n={2} />}
    {t >= b[2] && t < b[2] + 1 && <Rings x={520} y={680} t={t} at={b[2]} c={GOLD} R={300} n={2} />}
    <Thermo t={t} x={1300} v={F.jan26.dayBefore} from={0} at={b[1] - 0.4} d={0.9} label="no change" e={on(t, b[0])} big={t < b[1] - 0.4 ? 1 : 110} />
    <Link x1={800} y1={660} x2={1250} y2={300} t={t} at={b[1] + 0.6} d={0.5} c={POS} bend={-0.1} />
    <LbS x={1300} y={200} s="the crowd" size={32} c={POS} k={sp(t, b[0] + 0.2)} t={t} />
    <Big x={860} y={170} s="$659M" size={64} c={W(0.5)} o={rp(t, 0, 0.3)} />
  </Svg>
  <LogoAt slug="federal-reserve" t={t} at={0} x={520} y={400} h={130} />
</>;

// ── joke RECORD SCRATCH: "$659M" scratches (jitter + scratch line) → link → a committee ring → flat line "nothing"; "flawlessly" = mint check + 99.5 %.
// b = [nothing, didNothing, flawlessly]
export const Joke659: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const sx = shake(t, 0, 26); const fl = rp(t, b[0] - 0.6, 0.9, EIO);
  return <Svg>
    <g transform={`translate(${sx},0)`}>
      <Big x={360} y={500} s="$659M" size={130} />
      {t < 0.5 && <line x1={180} x2={540} y1={470 - 30 * Math.sin(t * 30)} y2={440 + 20 * Math.sin(t * 25)} stroke={C.peach} strokeWidth={3} opacity={1 - t * 2} />}
      <LbS x={360} y={570} s="to predict" size={32} c={W(0.7)} k={sp(t, b[3])} t={t} />
    </g>
    <Link x1={570} y1={460} x2={760} y2={460} t={t} at={b[3] + 0.1} d={0.4} c={W(0.7)} />
    {/* the committee: a ring of seats, all still */}
    <g opacity={rp(t, b[4] - 0.3, 0.4)}>{Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2 + t * 0.15; const k = sp(t, b[4] - 0.3 + i * 0.03); return <circle key={i} cx={900 + Math.cos(a) * 90} cy={460 + Math.sin(a) * 90} r={9 * k} fill="none" stroke={GOLD} strokeWidth={2} />; })}
      <circle cx={900} cy={460} r={40} fill="none" stroke={GOLD} strokeOpacity={0.6} strokeWidth={1.5} /></g>
    <LbS x={900} y={610} s="committee" size={30} c={GOLD} k={sp(t, b[4])} t={t} />
    <Link x1={1010} y1={460} x2={1140} y2={460} t={t} at={b[0] - 0.8} d={0.4} c={W(0.7)} />
    {/* rate: flat line before → after */}
    <line x1={1160} x2={lerp(1160, 1760, fl)} y1={460} y2={460} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
    <line x1={1160} x2={1760} y1={460} y2={460} stroke="#fff" strokeOpacity={0.12} strokeWidth={14} />
    <Lb x={1160} y={420} s="rate" size={28} c={W(0.6)} a="start" o={fl} />
    <PillS x={1460} y={540} s="nothing" size={40} k={sp(t, b[0])} t={t} />
    {t >= b[1] && <Pulse x={1460} y={460} t={t} at={b[1]} c="#fff" R={200} n={2} />}
    <Ck x={1460} y={300} r={44} e={rp(t, b[2], 0.35, EZ)} />
    <g transform={`translate(1460,190) scale(${sp(t, b[2])}) translate(-1460,-190)`}><Big x={1460} y={210} s={pct(F.jan26.dayBefore)} size={72} c={POS} /></g>
  </Svg>;
};

// ── miss GLASS CRACK: the 20/20 row (dim) → one meeting cracks coral, "1 miss"; Sep 2024 · cut half point.  b = [sep24, half]
export const Miss: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const cr = rp(t, 0, 0.25, EIO); const cracks = [[0, -150, -30, -60, 20, 10, -10, 90, 30, 160], [-150, 20, -60, 0, 20, 10], [20, 10, 90, -40, 160, -70], [20, 10, 70, 80, 120, 150]];
  return <>
    <Svg>
      <g opacity={0.45}>{Array.from({ length: F.of }, (_, i) => <g key={i}><circle cx={390 + i * 60} cy={130} r={20} fill="none" stroke={i === 3 ? NEG : POS} strokeWidth={1.6} /></g>)}</g>
      <Pill x={1660} y={210} s="20 / 20" bg={POS} size={30} o={0.7} />
      <Link x1={570} y1={152} x2={850} y2={330} t={t} at={0.1} d={0.4} c={NEG} />
      <g transform={`translate(${shake(t, 0, 18)},0)`}>
        <circle cx={960} cy={500} r={180} fill="rgba(4,9,13,0.55)" stroke={NEG} strokeWidth={3} />
        <circle cx={960} cy={500} r={196} fill="none" stroke={NEG} strokeOpacity={0.15} strokeWidth={14} />
        {cracks.map((c, i) => { let d = `M${960 + c[0]},${500 + c[1]}`; for (let j = 2; j < c.length; j += 2) d += ` L${960 + c[j]},${500 + c[j + 1]}`;
          return <path key={i} d={d} fill="none" stroke={NEG} strokeWidth={2.4} pathLength={1} strokeDasharray={`${cr} 1`} strokeLinejoin="round" />; })}
      </g>
      {t >= 0 && <Rays x={960} y={500} t={t} at={0} c={NEG} n={18} r0={200} r1={160} />}
      <PillS x={960} y={770} s="1 miss" bg={NEG} size={40} k={sp(t, b[2])} t={t} />
      <PillS x={480} y={500} s="Sep 2024" size={36} k={sp(t, b[0])} t={t} />
      <Link x1={590} y1={500} x2={770} y2={500} t={t} at={b[0] + 0.2} d={0.4} c={W(0.7)} />
      <g opacity={c01(sp(t, b[1]) * 2)} transform={`translate(1220,520) scale(${sp(t, b[1])}) translate(-1220,-520)`}><Lb x={1220} y={470} s="cut" size={34} c={GOLD} a="start" /><Big x={1220} y={560} s="½ point" size={72} c="#fff" a="start" /></g>
    </Svg>
    <LogoAt slug="federal-reserve" t={t} at={b[3]} x={1300} y={340} h={80} />
  </>;
};

// ── fav → flip → p56 PILL DOWN: a seesaw ½ vs ¼ (favourite = side down, schematic) flips on "changed its mind"; Thermo 56 % quarter, "5 min before";
// buzz: "right all week" (mint check on ½) vs "wrong at the buzzer" (coral).  b = [favored, flip, mind, p56, fiftysix, right, wrong]
export const Flip: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const deg = lerp(lerp(0, -11, rp(t, b[0] - 0.3, 0.8, EIO)), 11, rp(t, b[2] - 1.2, 1.0, EIO)) + 0.6 * Math.sin(t * 2);
  const end = (s: 1 | -1) => { const a = deg * Math.PI / 180; return [700 + s * 320 * Math.cos(a), 560 + s * 320 * Math.sin(a)] as const; };
  const L = end(-1), R = end(1); const down = t >= b[2] ? 1 : 0;
  return <Svg>
    <path d="M700,566 L660,650 L740,650 Z" fill="rgba(4,9,13,0.5)" stroke={W(0.7)} strokeWidth={2} />
    <line x1={L[0]} y1={L[1]} x2={R[0]} y2={R[1]} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
    {([[L, "½", GOLD], [R, "¼", W(0.8)]] as const).map(([P, s, c], i) => { const hot = i === down && t >= b[0];
      return <g key={s}><circle cx={P[0]} cy={P[1] - 72} r={70} fill="rgba(4,9,13,0.6)" stroke={hot ? POS : c} strokeWidth={hot ? 3.5 : 2} />
        {hot && <circle cx={P[0]} cy={P[1] - 72} r={84} fill="none" stroke={POS} strokeOpacity={0.2} strokeWidth={10} />}
        <text x={P[0]} y={P[1] - 50} textAnchor="middle" fill="#fff" fontFamily={display} fontWeight={300} fontSize={68}>{s}</text></g>; })}
    <Lb x={380} y={720} s="half point" size={32} c={GOLD} />
    <Lb x={1020} y={720} s="quarter point" size={32} c={W(0.8)} />
    <Pill x={700} y={150} s={t < b[1] ? "favorite · day before" : "decision morning"} size={34} o={rp(t, 0, 0.3)} />
    {t >= b[1] && t < b[1] + 0.7 && <Rings x={700} y={560} t={t} at={b[1]} c="#fff" R={300} n={2} />}
    <Ck x={380} y={330} r={34} e={rp(t, b[5], 0.35, EZ)} />
    <LbS x={380} y={260} s="all week" size={32} c={POS} k={sp(t, b[5])} t={t} />
    <Thermo t={t} x={1480} v={F.sep24.flipPct} at={b[4] - 0.5} d={0.9} label="quarter point" e={on(t, b[3])} big={t < b[4] - 0.5 ? 1 : 110} c={t >= b[6] ? NEG : POS} />
    <PillS x={1480} y={170} s={F.sep24.flipWhen} bg={C.peach} size={34} k={sp(t, b[3] + 0.3)} t={t} />
    <Link x1={R[0] + 90} y1={R[1] - 80} x2={1420} y2={560} t={t} at={b[3] + 0.4} d={0.5} c={W(0.6)} />
    {t >= b[7] && <Pulse x={1480} y={880} t={t} at={b[7]} c={POS} R={140} n={2} />}
    {t >= b[6] && <><Halo x={1480} y={500} t={t} at={b[6]} c={NEG} R={320} n={2}  r0={320} /><PillS x={1130} y={830} s="wrong at the buzzer" bg={NEG} size={32} k={sp(t, b[6])} t={t} /></>}
  </Svg>;
};

// ── easy TRANSITION: both right about the Fed (two checks) → fast: the race, both lanes tied, "who's faster?".  b = [too, fast, faster]
export const Easy: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const rt = Math.max(0, t - b[1]);
  return <>
    <Svg>
      <Race t={rt} fa={1.6} fb={1.6} x0={430} x1={1440} y={330} gapY={240} lb="bond market" e={rp(t, 0, 0.5)} />
      <Ck x={1530} y={330} r={30} e={rp(t, 0.6, 0.35, EZ)} />
      <Ck x={1530} y={570} r={30} e={rp(t, b[0], 0.35, EZ)} />
      <LbS x={1580} y={341} s="right" size={30} c={POS} a="start" k={sp(t, 0.6)} t={t} />
      <LbS x={1580} y={581} s="right" size={30} c={GOLD} a="start" k={sp(t, b[0])} t={t} />
      <PillS x={640} y={160} s="easy" bg={POS} size={36} k={sp(t, b[3]) * (1 - rp(t, b[1], 0.3))} t={t} />
      {t >= b[4] && <Pulse x={430} y={570} t={t} at={b[4]} c={GOLD} R={160} n={2} />}
      <PillS x={960} y={790} s="who's faster?" size={44} k={sp(t, b[2])} t={t} />
      {t >= b[1] + 1.6 && <PillS x={1440} y={230} s="tie" size={32} k={sp(t, b[1] + 1.6)} t={t} />}
    </Svg>
    <LogoAt slug="federal-reserve" t={t} at={0.2} x={960} y={160} h={70} />
  </>;
};

// ── win → n86 ROLL 1.40 s: 30-day ruler before each meeting, filled with 10-minute windows; "86,400" rolls; cmp: odds row vs 10-yr futures row (empty slots + scanner);
// guess: "who leads?".  b = [tenminute, thirty, n86, cmp, guess]
export const Windows: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const X0 = 260, X1 = 1600;
  const v = t < b[2] ? 0 : t >= b[2] + 1.4 ? F.windows : Math.round(lerp(0, F.windows, rp(t, b[2], 1.4, EIO)));
  const mv = rp(t, b[3] + 0.3, 0.7, EIO); const fill = rp(t, b[0] - 0.2, 1.6, EIO); const scan = 460 + ((Math.max(0, t - b[3]) * 320) % 1200);
  return <Svg>
    <line x1={X0} x2={X1} y1={280} y2={280} stroke={W(0.6)} strokeWidth={1.6} />
    {Array.from({ length: 31 }, (_, i) => <line key={i} x1={X0 + i * (X1 - X0) / 30} x2={X0 + i * (X1 - X0) / 30} y1={262} y2={298} stroke={W(i % 10 ? 0.35 : 0.7)} strokeWidth={1.4} opacity={rp(t, i * 0.02, 0.3)} />)}
    {Array.from({ length: 180 }, (_, i) => { const x = X0 + (i + 0.5) * (X1 - X0) / 180; return x < lerp(X0, X1, fill) ? <line key={i} x1={x} x2={x} y1={250} y2={272} stroke={POS} strokeOpacity={0.55} strokeWidth={1.2} /> : null; })}
    {t >= b[5] && <Pulse x={1660} y={280} t={t} at={b[5]} c={GOLD} R={120} n={2} />}
    <circle cx={1660} cy={280} r={24} fill="none" stroke={GOLD} strokeWidth={2.4} /><circle cx={1660} cy={280} r={8} fill={GOLD} />
    <Lb x={1660} y={345} s="meeting" size={28} c={GOLD} />
    <LbS x={930} y={345} s="30 days" size={32} c="#fff" k={sp(t, b[1])} t={t} />
    <LbS x={X0} y={225} s="10-min windows" size={28} c={POS} a="start" k={sp(t, b[0])} t={t} />
    {/* the counter: centre → top-right after cmp */}
    <g transform={`translate(${lerp(960, 1450, mv)},${lerp(580, 175, mv)}) scale(${lerp(1, 0.5, mv)})`} opacity={rp(t, b[2] - 0.1, 0.2)}>
      <Big x={0} y={0} s={fmtN(v)} size={180} c="#fff" />
    </g>
    {t >= b[2] + 1.4 && t < b[2] + 2.4 && <Halo x={960} y={520} t={t} at={b[2] + 1.4} c="#fff" R={360} n={2}  r0={340} />}
    <g opacity={1 - rp(t, b[3], 0.4)}>{Array.from({ length: F.of }, (_, i) => { const k = sp(t, b[5] + i * 0.03); const x = 420 + i * 57;
      return k > 0 ? <circle key={i} cx={x} cy={405 + Math.sin(t * 2 + i * 0.5) * 4} r={14 * k} fill="none" stroke={GOLD} strokeWidth={2} /> : null; })}
      <Lb x={1600} y={417} s="× 20" size={34} c={GOLD} o={rp(t, b[5] + 0.4, 0.3)} a="start" /></g>
    <g opacity={rp(t, b[2] + 1.4, 0.4) * (1 - mv)}>
      <Pill x={960} y={700} s="20 meetings × 30 days" size={36} />
    </g>
    {/* cmp: two rows of empty 10-minute slots (values not shown) + a scanner */}
    <g opacity={rp(t, b[3], 0.5)}>
      <Lb x={430} y={530} s="odds" size={34} c={POS} a="end" />
      <Lb x={430} y={690} s="10-yr futures" size={34} c={GOLD} a="end" />
      {Array.from({ length: 40 }, (_, i) => <g key={i}><rect x={460 + i * 30} y={500} width={24} height={40} rx={3} fill="none" stroke={POS} strokeOpacity={0.45} strokeWidth={1.2} strokeDasharray="3 3" />
        <rect x={460 + i * 30} y={660} width={24} height={40} rx={3} fill="none" stroke={GOLD} strokeOpacity={0.45} strokeWidth={1.2} strokeDasharray="3 3" /></g>)}
      <line x1={scan} x2={scan} y1={480} y2={720} stroke="#fff" strokeOpacity={0.7} strokeWidth={2} />
      <circle cx={scan} cy={520} r={7} fill={POS} /><circle cx={scan} cy={680} r={7} fill={GOLD} />
      <Lb x={1020} y={612} s="vs" size={30} c={W(0.6)} />
      {t >= b[6] && <Rings x={440} y={680} t={t} at={b[6]} c={GOLD} R={220} n={2} />}
    </g>
    <PillS x={960} y={820} s="who leads?" size={44} k={sp(t, b[4])} t={t} />
    {t >= b[7] && <g transform={`translate(1190,820) scale(${sp(t, b[7])})`}><Big x={0} y={36} s="?" size={100} c={C.peach} /></g>}
  </Svg>;
};

// ── same ZAP LINK: lead-lag bars TO SCALE (r by lag, SRC.fed.leadLag), only "same 10 min" lit (0.06); odds + futures pills link into it; WhoFirst p 0 "same 10 min".
// b = [ten]
export const Same: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const Y = 500, S = 300 / 0.06; const LL = F.leadLag;
  return <Svg>
    <line x1={240} x2={1680} y1={Y} y2={Y} stroke={W(0.55)} strokeWidth={1.5} />
    <Lb x={220} y={Y - 290} s="r" size={30} c={W(0.6)} a="end" />
    {LL.map((p, i) => { const x = 360 + i * 200; const lit = p.r === 0.06; const e = rp(t, lit ? 0.5 : 0.1 + i * 0.06, 0.5, EZ); const h = p.r * S * e;
      return <g key={p.lag} opacity={lit ? 1 : 0.55}>
        {p.r > 0 ? <rect x={x - 42} y={Y - h} width={84} height={h} fill={lit ? POS : "#fff"} fillOpacity={lit ? 0.22 : 0.1} stroke={lit ? POS : W(0.8)} strokeWidth={lit ? 3 : 1.6} />
          : <line x1={x - 42} x2={x + 42} y1={Y} y2={Y} stroke={W(0.8)} strokeWidth={3} />}
        <Lb x={x} y={Y + 45} s={p.lag} size={28} c={lit ? "#fff" : W(0.8)} />
        <Lb x={x} y={Y - h - 22} s={p.r === 0 ? "0" : p.r.toFixed(2)} size={lit ? 56 : 44} c={lit ? POS : "#fff"} o={c01(e * 2)} w={lit ? 500 : 300} />
      </g>; })}
    {t >= 0.5 && <Pulse x={960} y={Y - 300} t={t} at={1.0} c={POS} R={160} n={2} />}
    <PillS x={330} y={120} s="odds" bg={POS} size={34} k={sp(t, 0)} t={t} />
    <PillS x={1590} y={120} s="10-yr futures" bg={GOLD} size={34} k={sp(t, 0)} t={t} />
    <Link x1={400} y1={130} x2={880} y2={175} t={t} at={0.1} d={0.5} c={POS} />
    <Link x1={1480} y1={130} x2={1040} y2={175} t={t} at={0.1} d={0.5} c={GOLD} />
    <WhoFirst t={t} p={0} at={b[0] - 0.4} y={790} label="same 10 min" e={rp(t, 0.6, 0.4)} />
  </Svg>;
};

// ── jobs: "Jul 3, 2025 · 8:30 am" jobs report — both lanes react at the same marker; after DROP TAPESTOP: packets slow to a stop, "after" → 0.
// b = [report, react, after]
export const Jobs: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const ta = b[2]; const dist = (tt: number) => (tt < ta ? tt * 260 : ta * 260 + 260 * (1 - Math.exp(-2.6 * (tt - ta))) / 2.6);
  const X0 = 420, X1 = 1640, MX = 900; const lane = (y: number, c: string, lab: string) => <g>
    <line x1={X0} x2={X1} y1={y} y2={y} stroke={c} strokeOpacity={0.35} strokeWidth={1.6} strokeDasharray="4 8" />
    <Lb x={X0 - 30} y={y + 11} s={lab} size={32} c={c} a="end" />
    {[0, 1, 2].map((k) => <circle key={k} cx={X0 + ((dist(t) + k * 400) % (X1 - X0))} cy={y} r={7} fill={c} />)}
  </g>;
  return <>
    <Svg>
      {lane(430, POS, "odds")}{lane(610, GOLD, "10-yr futures")}
      <PillS x={MX} y={190} s={F.jobs} size={36} k={sp(t, 0)} t={t} />
      <LbS x={MX} y={262} s="jobs report" size={32} c={W(0.8)} k={sp(t, b[0])} t={t} />
      <line x1={MX} x2={MX} y1={300} y2={lerp(300, 690, rp(t, b[0], 0.5, EIO))} stroke="#fff" strokeWidth={2.4} />
      {t >= b[1] && <><Pulse x={MX} y={430} t={t} at={b[1]} c={POS} R={150} n={2} /><Pulse x={MX} y={610} t={t} at={b[1]} c={GOLD} R={150} n={2} />
        <Rings x={MX} y={520} t={t} at={b[1]} c="#fff" R={260} n={2} /></>}
      <PillS x={MX} y={760} s="together" size={36} k={sp(t, b[1] + 0.3)} t={t} />
      <g opacity={on(t, ta)}>
        <rect x={MX + 20} y={380} width={X1 - MX - 20} height={280} fill={NEG} fillOpacity={0.05} stroke={NEG} strokeOpacity={0.4} strokeDasharray="4 8" />
        <Lb x={1280} y={360} s="after" size={32} c={NEG} />
        <Big x={1280} y={548} s="0" size={80} c={NEG} />
        {t >= b[3] && <Halo x={1280} y={520} t={t} at={b[3]} c={NEG} R={240} n={2}  r0={70} />}
      </g>
    </Svg>
  </>;
};

// ── trade → rule → hold: odds jump → (+1 min) → 10-yr Treasury futures; "commissions", "slippage" (real costs); holds 10 min / 30 min / 1 hour.
// b = [rule, oneMinute, later, commissions, slippage, ten, thirty, hour]
export const Trade: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <>
  <Svg>
    <g opacity={rp(t, 0, 0.4)}>
      <circle cx={330} cy={400} r={90} fill="rgba(4,9,13,0.5)" stroke={POS} strokeWidth={2.4} />
      {t >= b[8] && <Pulse x={330} y={400} t={t} at={b[8]} c={POS} R={160} n={2} />}
      {t >= b[9] && <Rings x={330} y={360} t={t} at={b[9]} c={POS} R={200} n={2} />}
      <path d={`M330,${450 - 10 * Math.sin(t * 3) - 40 * Math.sin(Math.PI * c01((t - b[9]) / 0.5))} L330,${350 - 40 * Math.sin(Math.PI * c01((t - b[9]) / 0.5))} M300,380 L330,350 L360,380`} fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      <Lb x={330} y={540} s="odds jump" size={32} c={POS} />
    </g>
    <Link x1={430} y1={400} x2={750} y2={400} t={t} at={b[0] + 0.3} d={0.5} c={POS} />
    <PillS x={1120} y={250} s="buy or sell" size={34} k={sp(t, b[10])} t={t} />
    <DelayClock x={860} y={400} r={100} t={t} lag={1 / 60} at={b[1]} d={0.4} e={rp(t, b[0] + 0.6, 0.4)} label="+1 min" size={34} />
    <Link x1={970} y1={400} x2={1290} y2={400} t={t} at={b[2]} d={0.5} c={GOLD} />
    <LbS x={1400} y={540} s="10-yr futures" size={32} c={GOLD} k={sp(t, b[2] + 0.2)} t={t} />
    {t >= b[2] + 0.3 && <Pulse x={1400} y={400} t={t} at={b[2] + 0.3} c={GOLD} R={140} n={2} />}
    <PillS x={700} y={660} s="commissions" bg={NEG} size={34} k={sp(t, b[3])} t={t} />
    <PillS x={1060} y={660} s="slippage" bg={NEG} size={34} k={sp(t, b[4])} t={t} />
    <Link x1={700} y1={630} x2={770} y2={570} t={t} at={b[3] + 0.2} d={0.4} c={NEG} />
    <Link x1={1060} y1={630} x2={960} y2={570} t={t} at={b[4] + 0.2} d={0.4} c={NEG} />
    <LbS x={480} y={800} s="hold" size={34} c={W(0.75)} a="end" k={sp(t, b[5])} t={t} />
    <PillS x={640} y={790} s="10 min" size={38} k={sp(t, b[5])} t={t} />
    <PillS x={900} y={790} s="30 min" size={38} k={sp(t, b[6])} t={t} />
    <PillS x={1160} y={790} s="1 hour" size={38} k={sp(t, b[7])} t={t} />
  </Svg>
  <LogoAt slug="us-treasury" t={t} at={b[11]} x={1400} y={400} h={150} />
</>;

/** The 3 hold versions of the Fed trade, TO SCALE (SRC.fed.trade). */
const LostBars: React.FC<{ t: number; x0: number; y: number; gap: number; hMax: number; land: number[]; vals?: boolean; o?: number }> = ({ t, x0, y, gap, hMax, land, vals = true, o = 1 }) => {
  const S = hMax / 1552; return <g opacity={o}>
    <line x1={x0 - gap * 0.6} x2={x0 + gap * 2.6} y1={y} y2={y} stroke={W(0.6)} strokeWidth={1.5} />
    {F.trade.map((r, i) => { const e = rp(t, land[i] ?? 0, 0.6, EZ); const h = -r.pnl * S * e; const x = x0 + i * gap;
      return <g key={r.hold} opacity={c01(e * 3)}>
        <rect x={x - gap * 0.25} y={y} width={gap * 0.5} height={Math.max(1, h)} fill={NEG} fillOpacity={0.18} stroke={NEG} strokeWidth={2.2} />
        <Lb x={x} y={y - 22} s={r.hold} size={30} c={W(0.85)} />
        {vals && <Lb x={x} y={y + h + 52} s={money(r.pnl)} size={46} c={NEG} />}
      </g>; })}
  </g>;
};

// ── lost PILL DOWN: bars TO SCALE −$1,443 / −$1,552 / −$615, "48 trades each"; p48: best win rate ring 48 % vs the 50 % mark.  b = [p48, fortyeight]
export const Lost: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const wr = t >= b[1] + 0.4 ? F.bestWin : lerp(0, F.bestWin, rp(t, b[0], b[1] + 0.4 - b[0], EIO));
  return <Svg>
    <PillS x={600} y={lerp(40, 120, rp(t, 0, 0.35, EIO))} s="lost in every version" bg={NEG} size={36} k={sp(t, 0)} t={t} />
    <LostBars t={t} x0={340} y={260} gap={260} hMax={400} land={[0.2, 0.45, 0.7]} />
    <PillS x={600} y={820} s={`${F.trades} trades each`} size={34} k={sp(t, 1.0)} t={t} />
    <Link x1={980} y1={470} x2={1200} y2={470} t={t} at={b[0]} d={0.4} c={W(0.6)} />
    <g opacity={on(t, b[0])}>
      <circle cx={1440} cy={460} r={200} fill="none" stroke={W(0.2)} strokeWidth={10} />
      <path d={arc(1440, 460, 200, 0, Math.max(0.001, wr / 100))} fill="none" stroke={POS} strokeWidth={10} strokeLinecap="round" />
      <line x1={1440} x2={1440} y1={640} y2={690} stroke="#fff" strokeWidth={3} />
      <Lb x={1460} y={715} s="50%" size={28} c={W(0.75)} a="start" />
      <Big x={1440} y={505} s={`${Math.round(wr)}%`} size={120} c={POS} />
      <Lb x={1440} y={790} s="best win rate" size={32} c="#fff" />
      {t >= b[2] && <Pulse x={1440} y={460} t={t} at={b[2]} c={POS} R={160} n={2} />}
    </g>
  </Svg>;
};

// ── hobby: 48 % "almost half" → "after costs" coral → stamp "a hobby"; bars dim on the side (to scale).  b = [half, costs, hobby]
export const Hobby: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <Svg>
  <circle cx={760} cy={450} r={240} fill="none" stroke={W(0.2)} strokeWidth={12} />
  <path d={arc(760, 450, 240, 0, F.bestWin / 100)} fill="none" stroke={POS} strokeWidth={12} strokeLinecap="round" />
  <path d={arc(760, 450, 240, F.bestWin / 100, 0.5)} fill="none" stroke={C.peach} strokeWidth={12} strokeOpacity={0.5 + 0.4 * Math.sin(t * 5)} />
  <line x1={760} x2={760} y1={680} y2={740} stroke="#fff" strokeWidth={3} />
  {t >= b[3] && <Halo x={760} y={700} t={t} at={b[3]} c="#fff" R={160} n={2}  r0={40} />}
  <Lb x={790} y={735} s="50%" size={28} c={W(0.7)} a="start" />
  <Big x={760} y={505} s={pct(F.bestWin)} size={150} c={POS} />
  <LbS x={760} y={800} s="almost half" size={36} c="#fff" k={sp(t, b[0])} t={t} />
  <LostBars t={t + 5} x0={1330} y={180} gap={170} hMax={170} land={[0, 0, 0]} vals={false} o={0.4} />
  <PillS x={1500} y={480} s="after costs" bg={NEG} size={38} k={sp(t, b[1])} t={t} />
  <Link x1={1380} y1={490} x2={1010} y2={460} t={t} at={b[1] + 0.2} d={0.5} c={NEG} />
  <Stamp x={1500} y={650} s="a hobby" t={t} at={b[2] - 0.1} size={52} />
</Svg>;

// ── verdict VERDICT: seal ring slam → Polymarket pill → (expensive, coral packets) → Treasury "bonds"; hero pill "bonds already know".  b = [expensive, bonds]
export const Verdict: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <>
  <Svg>
    {t < 0.8 && <><Rings x={960} y={430} t={t} at={0} c="#fff" R={520} n={3} /><Rays x={960} y={430} t={t} at={0} c={C.peach} n={24} r0={120} r1={260} /></>}
    <TickRing x={960} y={430} r={lerp(320, 110, rp(t, 0, 0.5, EIO))} t={t} n={60} major={5} c={W(0.5)} o={1 - 0.6 * rp(t, 0.6, 0.5)} />
    <PillS x={420} y={430} s="Polymarket" size={44} k={sp(t, 0.2)} t={t} />
    <Link x1={570} y1={430} x2={1340} y2={430} t={t} at={0.5} d={0.6} c={NEG} />
    {t >= 1.1 && [0, 1, 2].map((k) => { const ph = ((t - 1.1) * 0.5 + k / 3) % 1; return <text key={k} x={lerp(590, 1320, ph)} y={418} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={34} opacity={Math.sin(ph * Math.PI)}>$</text>; })}
    <LbS x={960} y={360} s="expensive" size={40} c={NEG} k={sp(t, b[0])} t={t} />
    <LbS x={1480} y={570} s="bonds" size={36} c={GOLD} k={sp(t, 0.6)} t={t} />
    {t >= b[1] && <Halo x={960} y={720} t={t} at={b[1]} c="#fff" R={300} n={2}  r0={280} />}
    <PillS x={960} y={720} s="bonds already know" size={56} k={sp(t, b[1])} t={t} />
    {t >= b[2] && <Pulse x={1480} y={430} t={t} at={b[2]} c={GOLD} R={200} n={2} />}
  </Svg>
  <LogoAt slug="us-treasury" t={t} at={0.6} x={1480} y={430} h={150} />
</>;

// ── hook: "economics" — every desk on Wall Street lights its economist (desk lattice, layout only) → next: "?" + a moon (a night nobody can model).
// b = [economics, desk, economist, next]
export const Hook03: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const dim = 1 - 0.7 * rp(t, b[3], 0.5);
  return <>
    <Svg>
      <g opacity={dim}>
        <PillS x={330} y={590} s="economics" bg={GOLD} size={36} k={sp(t, b[0])} t={t} />
        {Array.from({ length: 24 }, (_, i) => { const x = 820 + (i % 6) * 160, y = 260 + Math.floor(i / 6) * 150; const lit = rp(t, b[1] + (i / 24) * 1.2, 0.3);
          return <g key={i} opacity={rp(t, i * 0.02, 0.3)}>
            <rect x={x - 50} y={y} width={100} height={46} rx={6} fill="rgba(4,9,13,0.5)" stroke={W(0.45)} strokeWidth={1.4} />
            <circle cx={x} cy={y - 22} r={14} fill={lit > 0.5 ? GOLD : "none"} stroke={GOLD} strokeOpacity={0.5 + 0.5 * lit} strokeWidth={1.6} />
          </g>; })}
        <Link x1={430} y1={420} x2={740} y2={420} t={t} at={b[0] + 0.3} d={0.5} c={GOLD} />
        <PillS x={1220} y={170} s="Wall Street" bg={GOLD} size={34} k={sp(t, b[5])} t={t} />
        <LbS x={1220} y={880 - 20} s="every desk" size={32} c={GOLD} k={sp(t, b[1])} t={t} />
        {t >= b[2] && <Pulse x={1220} y={480} t={t} at={b[2]} c={GOLD} R={480} n={2} />}
      </g>
      <Moon x={1600} y={190} r={60} t={t} o={rp(t, b[3] + 0.2, 0.5)} />
      {t >= b[4] && <Pulse x={1600} y={190} t={t} at={b[4]} c="#fff" R={140} n={2} />}
      {t >= b[3] && <QMark t={t} at={b[3]} x={960} y={470} size={320} fs={false} />}
    </Svg>
    <div style={{ position: "absolute", inset: 0, opacity: dim }}><LogoAt slug="federal-reserve" t={t} at={0} x={330} y={420} h={150} /></div>
  </>;
};
