// KNEW v1 · 05_war — ROUND 3: war. Insider stories (a lone wallet → bets big → hours later bombs fall: no numbers), economics vs military plans,
// 154 war & peace markets, the "+10 pts in 10 min" rule, ~200 jumps (ROLL), oil before / during / after TO SCALE (52 / 61 / 50 vs the dashed 50 % coin line),
// June 23, 2025 (oil −8.6 % from the high by 4 pm as two sourced points + dashed neutral path, ceasefire odds band 8–30 %, Truth Social, Thermo → 81 %),
// "6 hours" + WhoFirst −0.8, strata, score of 3 rounds + "?".
// NO INVENTED DATA: every printed number = SRC.war / narration. Dot clouds, market markers and desks are neutral layout (no values).
import React from "react";
import { Svg, Lb, Big, Pill, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, POS, NEG, C, display, Pulse, Link, Thermo, WhoFirst, pct, GA } from "../motifs";
import { Ladder, QMark, TEST_COL, TESTS } from "../story";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { LogoAt } from "../../gpt2/media";
import { SRC } from "../data";


/** overshoot (back-out) easing: springy entrances, never a plain fade. */
export const BACK = (u: number) => 1 + 2.70158 * Math.pow(u - 1, 3) + 1.70158 * Math.pow(u - 1, 2);
/** springy pop-in about (x,y) from `at`: scale 0.4 → overshoot → 1, quick opacity; idle breathing after. */
export const Pop: React.FC<{ t: number; at: number; x: number; y: number; d?: number; o?: number; children: React.ReactNode }> = ({ t, at, x, y, d = 0.5, o = 1, children }) => {
  const k = rp(t, at, d, BACK); if (t < at) return null; const br = 1 + 0.012 * Math.sin((t - at) * 2.6 + x * 0.01);
  return <g opacity={rp(t, at, 0.14) * o} transform={`translate(${x},${y}) scale(${(0.4 + 0.6 * k) * br}) translate(${-x},${-y})`}>{children}</g>;
};

const WAR = SRC.war;
const J = WAR.june23;

/** landing hit: expanding rings + rays (starts outside r0 so it never crosses a number). */
export const Hit: React.FC<{ x: number; y: number; t: number; at: number; c?: string; R?: number }> = ({ x, y, t, at, c = "#fff", R = 260 }) =>
  <g><Rings x={x} y={y} t={t} at={at} c={c} R={R} n={3} /><Rays x={x} y={y} t={t} at={at} c={c} n={18} r0={R * 0.35} r1={R * 0.5} /></g>;

/** thin oil-drop glyph (gold). */
export const OilDrop: React.FC<{ x: number; y: number; t: number; s?: number; c?: string; o?: number }> = ({ x, y, t, s = 1, c = GOLD, o = 1 }) =>
  <g transform={`translate(${x},${y + Math.sin(t * 1.8) * 4}) scale(${s})`} opacity={o}>
    <circle r={92} fill="none" stroke={c} strokeOpacity={0.16} strokeWidth={8} />
    <path d="M0,-70 C22,-36 44,-10 44,18 C44,46 24,64 0,64 C-24,64 -44,46 -44,18 C-44,-10 -22,-36 0,-70 Z" fill="rgba(4,9,13,0.55)" stroke={c} strokeWidth={2.8} />
    <path d="M-22,20 C-22,36 -12,44 2,46" fill="none" stroke={c} strokeOpacity={0.6} strokeWidth={2.2} strokeLinecap="round" />
  </g>;

/** coin ring that flips from `at` (rx oscillates, settles face-on). */
export const CoinFlip: React.FC<{ x: number; y: number; r: number; t: number; at: number; c?: string; o?: number }> = ({ x, y, r, t, at, c = "#fff", o = 1 }) => {
  const u = Math.max(0, t - at); const ang = 8 * Math.PI * (1 - Math.exp(-u * 1.6)); const rx = Math.max(r * 0.08, r * Math.abs(Math.cos(ang)));
  return <g opacity={o}>
    <ellipse cx={x} cy={y} rx={rx} ry={r} fill="rgba(4,9,13,0.55)" stroke={c} strokeWidth={2.6} />
    <ellipse cx={x} cy={y} rx={rx * 0.72} ry={r * 0.72} fill="none" stroke={c} strokeOpacity={0.45} strokeWidth={1.4} />
    {rx > r * 0.6 && <text x={x} y={y + r * 0.22} textAnchor="middle" fill={c} fontFamily={display} fontSize={r * 0.62} fontWeight={300}>½</text>}
  </g>;
};

/** golden-angle dot cloud (neutral layout, no values). `e` reveal 0..1; `lit` indices drawn in litC. */
export const Phyl: React.FC<{ n: number; x: number; y: number; r: number; t: number; e?: number; c?: string; dot?: number; lit?: number[]; litC?: string; dim?: number }> =
  ({ n, x, y, r, t, e = 1, c = W(0.75), dot = 5, lit = [], litC = POS, dim = 1 }) => {
  const k = Math.round(n * c01(e));
  return <g>{Array.from({ length: k }, (_, i) => { const a = i * GA + t * 0.05; const rr = r * Math.sqrt((i + 0.5) / n); const on = lit.includes(i);
    return <circle key={i} cx={x + Math.cos(a) * rr} cy={y + Math.sin(a) * rr} r={on ? dot * 1.7 : dot} fill={on ? litC : c} opacity={on ? 1 : dim * (0.65 + 0.35 * Math.sin(t * 2 + i))} />; })}</g>;
};

// ── s3 · BIG REVEAL: ladder, round 3 lit (coral rings + rays from the ladder centre), score pill from round 2.
export const Round3: React.FC<{ t: number }> = ({ t }) => <Ladder t={t} step={3}>
  <Rings x={600} y={500} t={t} at={0.05} c={NEG} R={460} n={3} />
  <Rays x={600} y={500} t={t} at={0.05} c={NEG} n={22} r0={250} r1={200} />
  <Pop t={t} at={0.8} x={1420} y={850}><Pill x={1420} y={850} s="crowd 0 · 2 rounds" size={34} /></Pop>
</Ladder>;

// ── ins/bet · the insider story: lone wallet → bets big on Polymarket → "hours later" → bombs fall (schematic, no numbers).  b = [stories, bets, hours, bombs]
export const Insider05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bS, bB, bH, bF] = b; const WX = 360, WY = 400, PX = 960, PY = 400, TY = 760, BX = 1580;
  const bet = rp(t, bB - 0.1, 0.4); const grow = rp(t, bB + 0.1, 1.0, EIO); const tl = rp(t, bH - 0.3, 0.8, EIO);
  const fall = (k: number) => rp(t, bF - 0.45 + k * 0.12, 0.45, EIO); const sh = shake(t, bF + 0.1, 16);
  return <Svg><g transform={`translate(${sh},0)`}>
    <TickRing x={WX} y={WY} r={150} t={t} n={60} major={5} o={0.5} e={rp(t, 0, 0.6)} />
    <circle cx={WX} cy={WY} r={112} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={2.4} opacity={rp(t, 0, 0.4)} />
    <g opacity={rp(t, 0.1, 0.4)}>
      <rect x={WX - 58} y={WY - 38} width={116} height={78} rx={14} fill="none" stroke="#fff" strokeWidth={2.6} />
      <path d={`M${WX + 58},${WY - 14} h-30 a14,14 0 0 0 0,28 h30`} fill="none" stroke={POS} strokeWidth={2.4} />
      <circle cx={WX + 30} cy={WY} r={5} fill={POS} />
    </g>
    <Pop t={t} at={0.3} x={WX} y={WY + 200}><Lb x={WX} y={WY + 200} s="one wallet" size={34} c={W(0.85)} /></Pop>
    <Pop t={t} at={bS - 0.25} x={960} y={140}><Pill x={960} y={140} s="insider stories" size={42} /></Pop>
    <Link x1={WX + 124} y1={WY} x2={PX - 150} y2={PY} t={t} at={bB - 0.2} d={0.4} c={POS} />
    <g opacity={bet}>
      {[0, 1, 2].map((k) => <circle key={k} cx={PX} cy={PY} r={140 + k * 36 * grow} fill="none" stroke={POS} strokeOpacity={0.6 - k * 0.18} strokeWidth={k === 0 ? 2.6 + 4 * grow : 1.6} />)}
      <Pill x={PX} y={PY + 12} s="Polymarket" size={40} />
      <Lb x={PX} y={PY + 80} s="bets big" size={34} c={POS} />
    </g>
    {t >= bB && <Hit x={PX} y={PY} t={t} at={bB} c={POS} R={300} />}
    {/* timeline: bet → hours later → bombs */}
    <line x1={WX} x2={BX + 180} y1={TY} y2={TY} stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="3 9" opacity={rp(t, 0.2, 0.6)} />
    <circle cx={PX} cy={PY} r={140} fill="none" stroke={W(0.6)} strokeWidth={2} strokeDasharray="4 12" opacity={rp(t, 0.4, 0.5) * (1 - bet)} transform={`rotate(${t * 18},${PX},${PY})`} />
    <circle cx={BX} cy={560} r={120} fill="none" stroke={W(0.55)} strokeWidth={2} strokeDasharray="4 12" opacity={rp(t, 0.7, 0.5) * (1 - rp(t, bF - 0.6, 0.3))} transform={`rotate(${-t * 14},${BX},560)`} />
    <Pulse x={WX} y={WY} t={t} at={0.2} c="#fff" R={220} n={2} />
    <line x1={PX} x2={lerp(PX, BX, tl)} y1={TY} y2={TY} stroke={W(0.6)} strokeWidth={2} />
    <g opacity={rp(t, bB, 0.3)}><circle cx={PX} cy={TY} r={10} fill={POS} /><Lb x={PX} y={TY + 56} s="bet" size={32} c={POS} /></g>
    <Link x1={PX} y1={PY + 230} x2={PX} y2={TY - 16} t={t} at={bB + 0.2} d={0.3} c={POS} />
    <g opacity={tl}>
      <path d={`M${PX + 10},${TY - 40} V${TY - 54} H${BX - 10} V${TY - 40}`} fill="none" stroke={W(0.7)} strokeWidth={1.8} />
      <Lb x={(PX + BX) / 2} y={TY - 72} s="hours later" size={36} c="#fff" />
    </g>
    {[0, 1, 2].map((k) => { const x = BX - 90 + k * 90; const e = fall(k); if (e <= 0) return null; const y = lerp(90, 560, e);
      return <g key={k}><line x1={x} x2={x} y1={Math.max(90, y - 160)} y2={y} stroke={NEG} strokeWidth={3} strokeLinecap="round" opacity={e < 1 ? 1 : 0.35} />
        <circle cx={x} cy={y} r={e < 1 ? 9 : 6} fill={NEG} /></g>; })}
    <line x1={BX - 180} x2={BX + 180} y1={572} y2={572} stroke={W(0.5)} strokeWidth={1.6} opacity={rp(t, bF - 0.6, 0.3)} />
    {t >= bF && <Hit x={BX} y={560} t={t} at={bF} c={NEG} R={260} />}
    <g opacity={rp(t, bF, 0.3)}>
      <path d={`M${BX - 70},560 Q${BX - 40},500 ${BX},540 Q${BX + 40},490 ${BX + 70},560`} fill={NEG} fillOpacity={0.15} stroke={NEG} strokeWidth={2.4} />
      <circle cx={BX} cy={TY} r={12} fill={NEG} /><Lb x={BX} y={TY + 56} s="bombs fall" size={32} c={NEG} />
      <Link x1={BX} y1={590} x2={BX} y2={TY - 18} t={t} at={bF + 0.1} d={0.3} c={NEG} />
    </g>
  </g></Svg>;
};

// ── edge/econ/mil · "edge here?" Polymarket → economics ring (every desk lit) vs military plans ring (desks dark, struck).  b = [edge, here, econ, desk, mil, dont]
const DESKS = 10;
const RingDesks: React.FC<{ t: number; x: number; y: number; c: string; on: number; lit: boolean; strike?: number; label: string; lab: number; dash?: boolean }> =
  ({ t, x, y, c, on, lit, strike = 0, label, lab, dash }) => <g opacity={c01(on * 3)}>
  <TickRing x={x} y={y} r={190} t={t} n={72} major={6} c={lit ? c : W(0.3)} o={0.6} e={on} />
  <circle cx={x} cy={y} r={160} fill="rgba(4,9,13,0.5)" stroke={c} strokeWidth={lit ? 2.6 : 1.6} strokeDasharray={dash ? "6 9" : undefined} strokeOpacity={lit ? 1 : 0.7} />
  {Array.from({ length: DESKS }, (_, i) => { const a = -Math.PI / 2 + (i / DESKS) * Math.PI * 2 + 0.3; const e = c01(on * DESKS * 1.2 - i * 1.0);
    const dx = x + Math.cos(a) * 262, dy = y + Math.sin(a) * 262; const sx = x + Math.cos(a) * 196, sy = y + Math.sin(a) * 196;
    return e <= 0 ? null : <g key={i} opacity={e}>
      <line x1={sx} y1={sy} x2={dx - Math.cos(a) * 22} y2={dy - Math.sin(a) * 22} stroke={lit ? c : W(0.25)} strokeWidth={1.4} strokeDasharray={lit ? undefined : "3 6"} />
      <rect x={dx - 20} y={dy - 13} width={40} height={26} rx={5} fill={lit ? c : "none"} fillOpacity={lit ? 0.25 : 0} stroke={lit ? c : W(0.35)} strokeWidth={1.8} />
      {lit && <circle cx={dx} cy={dy} r={4 + 1.5 * Math.sin(t * 4 + i)} fill={c} />}
      {strike > 0 && <g opacity={c01(strike * 3 - i * 0.15)}><line x1={dx - 16} y1={dy - 12} x2={dx + 16} y2={dy + 12} stroke={NEG} strokeWidth={3} /><line x1={dx + 16} y1={dy - 12} x2={dx - 16} y2={dy + 12} stroke={NEG} strokeWidth={3} /></g>}
    </g>; })}
  <g opacity={lab}><Pill x={x} y={y + 12} s={label} size={36} bg={lit ? GOLD : undefined} /></g>
</g>;
export const EconMil05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bE, bH, bC, bD, bM, bN] = b; const LX = 560, RX = 1360, Y = 570;
  return <Svg>
    <Pop t={t} at={0} x={960} y={130}><Pill x={960} y={130} s="Polymarket" size={40} /></Pop>
    <Pulse x={960} y={120} t={t} at={0} c={POS} R={220} n={2} />
    <Big x={960} y={270} s="edge?" size={80} c={POS} o={rp(t, bE - 0.15, 0.3) * lerp(1, 0.45, rp(t, bC, 0.4))} />
    {[LX, RX].map((x, i) => <circle key={x} cx={x} cy={Y} r={190} fill="none" stroke={W(0.6)} strokeWidth={2} strokeDasharray="4 12" opacity={rp(t, 0.2 + i * 0.2, 0.4) * (1 - rp(t, i ? bH - 0.2 : bC - 0.1, 0.4))} transform={`rotate(${(i ? -1 : 1) * t * 16},${x},${Y})`} />)}
    <Link x1={960} y1={160} x2={960} y2={190} t={t} at={0.2} d={0.3} c={POS} />
    <RingDesks t={t} x={RX} y={Y} c={NEG} on={rp(t, bH - 0.2, 0.6)} lit={false} strike={rp(t, bN - 0.2, 0.8)} label="military plans" lab={rp(t, bM - 0.1, 0.3)} dash />
    <Link x1={1070} y1={170} x2={RX} y2={Y - 330} t={t} at={bH - 0.2} d={0.5} c={POS} bend={-0.15} />
    <RingDesks t={t} x={LX} y={Y} c={GOLD} on={rp(t, bC - 0.1, bD - bC + 0.2)} lit label="economics" lab={rp(t, bC + 0.3, 0.3)} />
    {t >= bC && <Hit x={LX} y={Y} t={t} at={bC} c={GOLD} R={300} />}
    {t >= bM && <Hit x={RX} y={Y} t={t} at={bM} c={NEG} R={300} />}
    <Pop t={t} at={bD - 0.2} x={LX} y={Y + 70}><Lb x={LX} y={Y + 70} s="every desk" size={30} c={GOLD} /></Pop>
    <Pop t={t} at={bN - 0.1} x={RX} y={Y + 70}><Lb x={RX} y={Y + 70} s="no desk" size={30} c={NEG} /></Pop>
  </Svg>;
};

// ── n154/jump/oil · 154 war & peace markets on a ring (count lands on "fifty-four"), the jump rule glyph, oil link.  b = [all, fiftyfour, jump, jumped, ten, within, oil]
export const Markets05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bA, b54, bJ, bJd, bT, bW, bO] = b; const CX = 500, CY = 460, R = 270; const t0 = Math.max(0, bA - 0.3), d = b54 + 0.3 - t0;
  const v = Math.round(count(t, t0, d, WAR.markets)); const dimR = lerp(1, 0.55, rp(t, bJ, 0.5));
  const RX0 = 1000, RX1 = 1370, RYb = 600, RYt = 420; // rule glyph: +10 pts (arrow) within 10 min (bracket)
  return <Svg>
    <g opacity={dimR}>
      <TickRing x={CX} y={CY} r={R + 40} t={t} n={120} major={10} o={0.4} />
      {Array.from({ length: WAR.markets }, (_, i) => { if (i >= v) return null; const a = -Math.PI / 2 + (i / WAR.markets) * Math.PI * 2; const on = i === v - 1 && t < t0 + d;
        const fl = t > t0 + d ? 0.55 + 0.45 * Math.max(0, Math.sin(t * 2.2 + i * 1.7)) : 0.9;
        return <line key={i} x1={CX + Math.cos(a) * (R - 18)} y1={CY + Math.sin(a) * (R - 18)} x2={CX + Math.cos(a) * (R + 14)} y2={CY + Math.sin(a) * (R + 14)} stroke={on ? "#fff" : i % 2 ? NEG : W(0.8)} strokeWidth={2.2} opacity={fl} />; })}
      <Big x={CX} y={CY + 50} s={`${v}`} size={150} />
      {t >= t0 + d && <Hit x={CX} y={CY} t={t} at={t0 + d} c="#fff" R={340} />}
    </g>
    <g opacity={rp(t, 0.2, 0.4) * dimR}><Pill x={CX} y={CY + R + 100} s="war & peace markets" size={36} /></g>
    <Link x1={CX + R + 50} y1={CY + 40} x2={RX0 - 30} y2={RYb} t={t} at={bJ} d={0.5} c={W(0.7)} />
    <Pop t={t} at={bJd - 0.2} x={1180} y={170}><Pill x={1180} y={170} s="+10 pts in 10 min" size={44} /></Pop>
    {/* rule glyph */}
    <g opacity={rp(t, bJ + 0.1, 0.4)}>
      <line x1={RX0 - 20} x2={RX1 + 30} y1={RYb} y2={RYb} stroke={W(0.35)} strokeWidth={1.4} strokeDasharray="3 8" />
      <circle cx={RX0} cy={RYb} r={9} fill="#fff" />
      <line x1={RX0} y1={RYb} x2={lerp(RX0, RX1, rp(t, bJd, 0.5, EIO))} y2={lerp(RYb, RYt, rp(t, bJd, 0.5, EIO))} stroke={W(0.5)} strokeWidth={1.8} strokeDasharray="6 8" />
    </g>
    <g opacity={rp(t, bT - 0.1, 0.3)}>
      <Glow d={`M${RX1},${RYb} V${RYt + 6}`} c={POS} sw={3} e={rp(t, bT - 0.1, 0.35, EIO)} />
      <path d={`M${RX1 - 14},${RYt + 20} L${RX1},${RYt} L${RX1 + 14},${RYt + 20}`} fill="none" stroke={POS} strokeWidth={3} />
      <circle cx={RX1} cy={RYt} r={9} fill={POS} />
      <Big x={RX1 + 34} y={RYt + 110} s="≥10 pts" size={56} c={POS} a="start" />
    </g>
    {t >= bT && <Pulse x={RX1} y={RYt} t={t} at={bT} c={POS} R={120} n={2} />}
    <g opacity={rp(t, bW - 0.1, 0.3)}>
      <path d={`M${RX0},${RYb + 30} V${RYb + 44} H${RX1} V${RYb + 30}`} fill="none" stroke={W(0.75)} strokeWidth={1.8} />
      <Lb x={(RX0 + RX1) / 2} y={RYb + 96} s="10 min" size={40} c="#fff" />
    </g>
    <OilDrop x={1720} y={410} t={t} s={0.9} o={rp(t, bO - 0.2, 0.4)} />
    <Pop t={t} at={bO} x={1720} y={560}><Lb x={1720} y={560} s="oil trading" size={34} c={GOLD} /></Pop>
    <Link x1={RX1 + 20} y1={RYt - 20} x2={1630} y2={400} t={t} at={bO - 0.1} d={0.4} c={GOLD} bend={-0.12} />
  </Svg>;
};

// ── n200/chk/before/during/after · ~200 jumps (ROLL 1.2 s) → oil before / during / after TO SCALE vs the dashed 50 % coin line.
// b = [chk, beforeW, duringW, afterW, guess, before, fiftytwo, nothing, during, sixtyone, oilsame, after, fifty, coin, commission]
const BY = 820, PXP = 9; const BH = (v: number) => v * PXP; const BXS = [830, 1180, 1530]; const BW = 160;
export const Bars05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bChk, bBw, bDw, bAw, bG, bB, b52, bNo, bD, b61, bOs, bA, b50, bCoin, bCom] = b;
  const n = Math.round(count(t, 0, 1.2, WAR.events));
  const vals = [WAR.before, WAR.during, WAR.after]; const starts = [bB, bD, bA]; const lands = [b52 + 0.3, b61 + 0.3, b50 + 0.3];
  const words = [bBw, bDw, bAw]; const names = ["before", "during", "after"]; const cols = [W(0.8), POS, W(0.8)];
  const chk = rp(t, bChk - 0.1, 0.5);
  return <Svg>
    {/* ~200 jumps */}
    <Phyl n={WAR.events} x={300} y={420} r={170} t={t} e={rp(t, 0, 1.2)} c={W(0.7)} dot={4.2} dim={lerp(1, 0.6, chk)} />
    <Big x={300} y={720} s={`~${n}`} size={110} />
    <Lb x={300} y={786} s="jumps" size={34} c={W(0.75)} />
    {t >= 1.2 && <Hit x={300} y={420} t={t} at={1.2} c="#fff" R={260} />}
    <OilDrop x={300} y={150} t={t} s={0.5} o={chk} />
    <Lb x={360} y={162} s="crude oil" size={30} c={GOLD} a="start" o={chk} />
    {/* axis + coin line */}
    <g opacity={chk}>
      <line x1={700} x2={1660} y1={BY} y2={BY} stroke={W(0.6)} strokeWidth={1.8} />
      <line x1={700} x2={1680} y1={BY - BH(50)} y2={BY - BH(50)} stroke={W(0.55)} strokeWidth={1.6} strokeDasharray="8 8" />
      <Lb x={688} y={BY - BH(50) + 10} s="50%" size={30} c={W(0.7)} a="end" />
      <Lb x={688} y={BY + 10} s="0" size={30} c={W(0.5)} a="end" />
    </g>
    <Link x1={480} y1={420} x2={700} y2={BY - 40} t={t} at={bChk} d={0.5} c={W(0.6)} />
    {BXS.map((x, i) => { const w = rp(t, words[i] - 0.15, 0.3); const e = rp(t, starts[i], lands[i] - starts[i], EIO); const v = t >= lands[i] ? vals[i] : lerp(0, vals[i], e);
      const h = BH(v); const q = w * (1 - rp(t, starts[i] - 0.1, 0.3)); const isD = i === 1; const pop = isD ? rp(t, bD - 0.05, 0.25) : 0;
      return <g key={i}>
        <line x1={x - BW / 2} x2={x + BW / 2} y1={BY} y2={BY} stroke={cols[i]} strokeWidth={4} opacity={w} strokeDasharray="10 8" />
        {q > 0 && <Big x={x} y={BY - 170} s="?" size={110} c={C.peach} o={q * (0.6 + 0.4 * Math.sin(t * 5 + i + (t > bG ? t * 3 : 0)))} />}
        {h > 0 && <g>
          <rect x={x - BW / 2} y={BY - h} width={BW} height={h} fill={cols[i]} fillOpacity={isD ? 0.28 : 0.14} stroke={cols[i]} strokeWidth={2.4} />
          <rect x={x - BW / 2 - 6} y={BY - h - 6} width={BW + 12} height={h + 12} fill="none" stroke={cols[i]} strokeOpacity={0.12} strokeWidth={8} />
          <Big x={x} y={BY - h - 26} s={pct(Math.round(v))} size={isD ? 84 : 68} c={isD ? POS : "#fff"} />
        </g>}
        {t >= lands[i] && <Pulse x={x} y={BY - BH(vals[i])} t={t} at={lands[i]} c={cols[i]} R={140} n={2} />}
        {isD && pop > 0 ? <g transform={`translate(${x},${BY + 56}) scale(${0.6 + 0.4 * pop + 0.15 * Math.sin(pop * Math.PI)}) translate(${-x},${-(BY + 56)})`}><Pill x={x} y={BY + 56} s="during" size={36} bg={POS} /></g>
          : <Lb x={x} y={BY + 60} s={names[i]} size={36} c={cols[i]} o={w} />}
      </g>; })}
    {t >= lands[1] && <Hit x={BXS[1]} y={BY - BH(WAR.during)} t={t} at={lands[1]} c={POS} R={220} />}
    <g opacity={rp(t, bNo - 0.1, 0.3) * lerp(1, 0.4, rp(t, bD, 0.4))}><Pill x={BXS[0]} y={BY - BH(WAR.before) - 130} s="nothing reliable" size={32} /></g>
    <OilDrop x={1180} y={110} t={t} s={0.38} o={rp(t, bOs - 0.1, 0.3)} />
    <Pop t={t} at={bOs} x={1330} y={122}><Pill x={1330} y={122} s="same 10 min" size={36} /></Pop>
    {t >= bOs && <Link x1={360} y1={150} x2={1130} y2={110} t={t} at={bOs} d={0.5} c={GOLD} bend={-0.05} />}
    {/* coin flip + commission */}
    <CoinFlip x={1760} y={BY - BH(50)} r={56} t={t} at={bCoin} o={rp(t, bCoin - 0.15, 0.25)} />
    {t >= bCoin && <Hit x={1760} y={BY - BH(50)} t={t} at={bCoin} c="#fff" R={200} />}
    <Pop t={t} at={bCoin} x={1760} y={BY - BH(50) + 106}><Lb x={1760} y={BY - BH(50) + 106} s="coin flip" size={32} c="#fff" /></Pop>
    <g opacity={rp(t, bCom - 0.1, 0.3)}>
      <path d={`M${BXS[2] + 20},${BY - BH(50)} L${BXS[2] + BW / 2},${BY - BH(50)} L${BXS[2] + BW / 2},${BY - BH(50) + 26} Z`} fill={NEG} />
      <Lb x={1760} y={BY - BH(50) + 150} s="− commission" size={32} c={NEG} />
    </g>
  </Svg>;
};

// ── june…post/p81 · June 23, 2025: missile on a US base in Qatar → oil from noon high to 4 pm (−8.6 %, two sourced points, dashed neutral between),
// ceasefire odds band 8–30 % all afternoon, Truth Social just after 6, Thermo 30 → 81 at 6:10 pm.
// b = [date, qatar, noon, four, down, cease, eight, thirty, post, p81, eightyone]
const TX = (h: number) => 300 + (h - 12) * 163; const AY = 720; const OY0 = 280, OPP = 26; const ODY = 700, ODH = 420;
const odY = (v: number) => ODY - (v / 100) * ODH;
export const June05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bDt, bQ, bNo, bF, bDn, bC, b8, b30, bP, b81, b81w] = b;
  const X4 = TX(16), X6 = TX(18 + 10 / 60); const O4 = OY0 + J.oilDown * OPP;
  const mv = rp(t, bNo - 0.2, 0.7, EIO); const sh = shake(t, bQ, 18); const mis = rp(t, bQ - 0.55, 0.55, EIO);
  const QX = lerp(960, 1730, mv), QY = lerp(400, 130, mv), QS = lerp(1, 0.36, mv);
  const band = rp(t, bC + 0.1, 1.1, EIO); const fallE = rp(t, bF - 0.05, 0.35, EIO);
  return <><Svg>
    <Pop t={t} at={bDt - 0.2} x={960} y={96}><Pill x={960} y={96} s="June 23, 2025" size={40} /></Pop>
    {/* Qatar strike, then parked top-right */}
    <g transform={`translate(${sh},0)`}>
      <g opacity={lerp(1, 0.6, mv)} transform={`translate(${QX},${QY}) scale(${QS})`}>
        <g opacity={rp(t, 0.4, 0.5)}>
          {[110, 76, 42].map((r, k) => <circle key={k} r={r} fill="none" stroke={k === 2 ? NEG : "#fff"} strokeWidth={2.2} strokeOpacity={0.8 - k * 0.15} />)}
          <line x1={-140} x2={140} y1={0} y2={0} stroke={W(0.35)} strokeWidth={1.2} /><line y1={-140} y2={140} x1={0} x2={0} stroke={W(0.35)} strokeWidth={1.2} />
          {mis > 0 && <path d={`M${-720},${-280} Q${-360},${-420} 0,0`} fill="none" stroke={NEG} strokeWidth={3} pathLength={1} strokeDasharray={`${mis} 1`} strokeLinecap="round" />}
        </g>
        <g opacity={1 - mv}><g opacity={rp(t, 0.6, 0.3)}><Pill x={0} y={190} s="US base · Qatar" size={38} /></g><g opacity={rp(t, bQ - 0.6, 0.2)}><Pill x={-720} y={-230} s="Iran" size={34} bg={NEG} /></g></g>
      </g>
      {t >= bQ && t < bQ + 1 && <Hit x={960} y={400} t={t} at={bQ} c={NEG} R={380} />}
    </g>
    {/* time axis */}
    <g opacity={mv}>
      <line x1={TX(12) - 40} x2={TX(18.6)} y1={AY} y2={AY} stroke={W(0.55)} strokeWidth={1.6} />
      {[12, 13, 14, 15, 16, 17, 18].map((h) => <line key={h} x1={TX(h)} x2={TX(h)} y1={AY - 8} y2={AY + 8} stroke={W(0.5)} strokeWidth={1.4} />)}
      <Lb x={TX(12)} y={AY + 50} s="noon" size={30} c={W(0.75)} />
    </g>
    {/* oil: noon high → 4 pm (two sourced points; unknown path dashed neutral) */}
    <g opacity={mv}>
      <circle cx={TX(12)} cy={OY0} r={10} fill={GOLD} /><circle cx={TX(12)} cy={OY0} r={22 + 3 * Math.sin(t * 4)} fill="none" stroke={GOLD} strokeOpacity={0.5} />
      <Lb x={TX(12) - 30} y={OY0 + 12} s="oil" size={36} c={GOLD} a="end" />
      <line x1={TX(12)} x2={TX(18.6)} y1={OY0} y2={OY0} stroke={GOLD} strokeOpacity={0.25} strokeWidth={1.2} strokeDasharray="2 8" />
    </g>
    {fallE > 0 && <g>
      <line x1={TX(12)} y1={OY0} x2={lerp(TX(12), X4, fallE)} y2={lerp(OY0, O4, fallE)} stroke={W(0.5)} strokeWidth={1.8} strokeDasharray="6 8" />
      <line x1={X4} x2={X4} y1={OY0} y2={lerp(OY0, O4, fallE)} stroke={GOLD} strokeWidth={2} strokeOpacity={0.6} />
      <circle cx={X4} cy={lerp(OY0, O4, fallE)} r={11} fill={GOLD} />
      <line x1={X4} x2={X4} y1={O4 + 20} y2={AY} stroke={W(0.25)} strokeWidth={1.2} strokeDasharray="3 7" />
      <Lb x={X4} y={AY + 50} s="4 pm" size={30} c={W(0.75)} />
    </g>}
    {t >= bF && t < bF + 1 && <Hit x={X4} y={O4} t={t} at={bF + 0.3} c={GOLD} R={200} />}
    <Pop t={t} at={bDn - 0.1} x={X4 + 34} y={O4 + 20}><Big x={X4 + 34} y={O4 + 20} s={`−${J.oilDown}%`} size={76} c={GOLD} a="start" /></Pop>
    <Pop t={t} at={bDn + 0.1} x={X4 + 38} y={O4 + 62}><Lb x={X4 + 38} y={O4 + 62} s="from the high" size={30} c={W(0.7)} a="start" /></Pop>
    {/* ceasefire odds band 8–30 % (all afternoon) */}
    <g opacity={rp(t, bC - 0.1, 0.3)}>
      <Lb x={TX(12) - 30} y={odY(J.ceaseHi) - 26} s="ceasefire odds" size={30} c={POS} a="start" />
      <rect x={TX(12)} y={odY(J.ceaseHi)} width={(X6 - 16 - TX(12)) * band} height={odY(J.ceaseLo) - odY(J.ceaseHi)} fill={POS} fillOpacity={0.13} />
      <line x1={TX(12)} x2={TX(12) + (X6 - 16 - TX(12)) * band} y1={odY(J.ceaseLo)} y2={odY(J.ceaseLo)} stroke={POS} strokeWidth={2} strokeDasharray="6 6" opacity={rp(t, b8 - 0.1, 0.3) * 0.6 + 0.4} />
      <line x1={TX(12)} x2={TX(12) + (X6 - 16 - TX(12)) * band} y1={odY(J.ceaseHi)} y2={odY(J.ceaseHi)} stroke={POS} strokeWidth={2} strokeDasharray="6 6" opacity={rp(t, b30 - 0.1, 0.3) * 0.6 + 0.4} />
    </g>
    <Pop t={t} at={b30} x={620} y={odY(19) + 22}><Big x={620} y={odY(19) + 22} s={`${J.ceaseLo}–${J.ceaseHi}%`} size={60} c={POS} /></Pop>
    {/* 6:10 pm: post → 81 */}
    <g opacity={rp(t, bP, 0.4)}>
      <line x1={X6} x2={X6} y1={210} y2={AY} stroke={W(0.45)} strokeWidth={1.4} strokeDasharray="4 8" />
    </g>
    {t >= b81 && <g>
      <line x1={X6 - 16} y1={odY(J.ceaseHi)} x2={X6} y2={lerp(odY(J.ceaseHi), odY(J.odds), rp(t, b81, b81w + 0.3 - b81, EIO))} stroke={W(0.5)} strokeWidth={1.8} strokeDasharray="6 8" />
      <circle cx={X6} cy={lerp(odY(J.ceaseHi), odY(J.odds), rp(t, b81, b81w + 0.3 - b81, EIO))} r={11} fill={POS} />
      <Link x1={X6 + 18} y1={odY(J.odds)} x2={1530} y2={odY(J.odds)} t={t} at={b81w + 0.3} d={0.4} c={POS} />
    </g>}
    {t >= b81 && <g transform={`translate(${X6},${AY + 50}) scale(${1 + 0.25 * (1 - rp(t, b81, 0.3))})`}><Pill x={0} y={0} s={J.at} size={34} bg={POS} /></g>}
    <Thermo t={t} x={1580} y={ODY} h={ODH} v={J.odds} from={J.ceaseHi} at={b81} d={b81w + 0.3 - b81} big={88} e={rp(t, bP, 0.5)} label="ceasefire odds" />
    {t >= b81w + 0.3 && <Pulse x={1580} y={odY(J.odds)} t={t} at={b81w + 0.3} c={POS} R={160} n={2} />}
  </Svg>
    {t >= bP - 0.05 && <LogoAt slug="truth-social" t={t} at={bP} x={X6 - 30} y={160} h={52} />}
  </>;
};

// ── h6 · RISER→SLAM: "6 hours" bracket slams between oil (noon) and the odds jump (6:10 pm); WhoFirst −0.8; geo: strata + an ammonite.  b = [six, geo]
export const Six05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bSix, bGeo] = b; const AX = 420, BX = 1500, Y = 330; const s = slam(t, 0);
  return <Svg>
    <line x1={AX} x2={BX} y1={Y} y2={Y} stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="3 8" />
    <Link x1={AX + 20} y1={Y} x2={BX - 20} y2={Y} t={t} at={0} d={0.35} c={GOLD} />
    <circle cx={AX} cy={Y} r={14} fill={GOLD} /><Big x={AX} y={Y - 40} s="oil" size={56} c={GOLD} /><Lb x={AX} y={Y + 56} s="noon" size={32} c={W(0.75)} />
    <circle cx={BX} cy={Y} r={14} fill={POS} /><Big x={BX} y={Y - 40} s={pct(J.odds)} size={56} c={POS} /><Lb x={BX} y={Y + 56} s={J.at} size={32} c={W(0.75)} />
    <path d={`M${AX},${Y - 120} V${Y - 136} H${BX} V${Y - 120}`} fill="none" stroke="#fff" strokeWidth={2.2} opacity={rp(t, 0, 0.25)} />
    <g transform={`translate(960,${Y - 136}) scale(${0.6 + 0.4 * Math.min(1, s)}) translate(-960,${-(Y - 136)})`} opacity={rp(t, 0, 0.12)}>
      <Pill x={960} y={Y - 136} s={`${J.earlierHours} hours`} size={56} />
    </g>
    <Hit x={960} y={Y - 136} t={t} at={0} c="#fff" R={360} />
    {t >= bSix && <Pulse x={960} y={Y - 136} t={t} at={bSix} c="#fff" R={200} n={2} />}
    <WhoFirst t={t} p={-0.8} at={0.15} d={0.8} y={640} w={1100} label="oil 6 hours earlier" />
    {/* strata */}
    {Array.from({ length: 7 }, (_, k) => { const y = 762 + k * 18; const e = rp(t, bGeo - 0.1 + k * 0.08, 0.7, EIO);
      const pts = Array.from({ length: 60 }, (_, i) => [260 + i * 24, y + 5 * Math.sin(i * 0.35 + k * 1.3) + 3 * Math.sin(i * 0.9 + k)] as const);
      return e > 0 ? <path key={k} d={path(pts)} fill="none" stroke={k % 2 ? C.peach : W(0.5)} strokeWidth={1.6} strokeOpacity={0.7} pathLength={1} strokeDasharray={`${e} 1`} /> : null; })}
    <g opacity={rp(t, bGeo + 0.5, 0.4)} transform={`translate(1760,815) rotate(${t * 8})`}>
      <path d={(() => { const P: [number, number][] = []; for (let i = 0; i < 120; i++) { const a = i * 0.16; const r = 4 + i * 0.34; P.push([Math.cos(a) * r, Math.sin(a) * r]); } return path(P); })()} fill="none" stroke={C.peach} strokeWidth={2} />
    </g>
  </Svg>;
};

// ── hook/who · 3 rounds scored (crowd never first) → "?".  b = [crowd, once, who]
const VERD = ["same time", "futures first", "oil first"];
export const Hook05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bCr, bO, bW] = b; const q = rp(t, bW - 0.1, 0.5);
  return <Svg>
    <g opacity={lerp(1, 0.3, q)}>
      {[0, 1, 2].map((i) => { const x = 520 + i * 440, y = 400; const e = rp(t, i * 0.25, 0.5); const col = TEST_COL[i];
        return <g key={i} opacity={e}>
          <TickRing x={x} y={y} r={170} t={t} n={60} major={5} c={col} o={0.5} />
          <circle cx={x} cy={y} r={140} fill="rgba(4,9,13,0.5)" stroke={col} strokeWidth={2.4} />
          <Lb x={x} y={y - 20} s={VERD[i]} size={30} c="#fff" />
          <g opacity={rp(t, bCr + i * 0.15, 0.3)} transform={`translate(${x},${y + 45})`}>
            <line x1={-16} y1={-16} x2={16} y2={16} stroke={NEG} strokeWidth={4} strokeLinecap="round" /><line x1={16} y1={-16} x2={-16} y2={16} stroke={NEG} strokeWidth={4} strokeLinecap="round" />
          </g>
          <Lb x={x} y={y + 230} s={TESTS[i]} size={34} c={col} />
          {i < 2 && <Link x1={x + 180} y1={y} x2={x + 260} y2={y} t={t} at={0.3 + i * 0.25} d={0.3} c={W(0.5)} />}
        </g>; })}
    </g>
    <Pop t={t} at={bO - 0.1} x={960} y={760}><Pill x={960} y={760} s="crowd first: 0 of 3" size={44} bg={NEG} /></Pop>
    {t >= bO && <Hit x={960} y={760} t={t} at={bO} c={NEG} R={240} />}
    {t >= bW - 0.1 && <QMark t={t} at={bW - 0.1} x={960} y={400} size={300} fs={false} />}
  </Svg>;
};
