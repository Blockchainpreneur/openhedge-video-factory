// WIN90 v1 · 07_month — ROUND 4: last month. His comment (early October) → September 2026, inside the data (Jan 2020 → Oct 5, 2026).
// 82 month cells (NEUTRAL calendar grid, no values) · 0 of 82 at 89%+ · best Oct 2023 86% · Sept 1,429 trades 79.6% · regular hours 425 trades 76.7% (300+ ✓)
// · 0.3% of 300-trade windows reach 89 · hot years 2020/2021/2023/2024 · streak histogram TO SCALE (662/93/24/8/1/2/1) · 36 streaks of 5+
// · 9 × $50 = −$450 → 45 wins of $10 to get back to zero · "mine turned into a startup" · hook "?" → a candle (found it).
// Every printed number comes from SRC.month / SRC.data / SRC.claim or the narration. Grid, strip, window bracket, coins = neutral layout (no values).
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, TEAL, POS, NEG, C, display, Pulse, Link, TickRing, fmtN, count, rng, WinDial, money, pc } from "../motifs";
import { Ladder, QMark } from "../story";
import { Ck, PillS, LbS, Halo, sp as spg } from "../../knew/figs/03";
import { slam, shake } from "../../exits1/figs/01";
import { Rings, Rays } from "../../orb2/figs/01";
import { back } from "../../knew/figs/01";
import { on } from "../../congress/figs/03";
import { SRC } from "../data";

const M = SRC.month;

// ───────── small glyphs (also used by figs/08) ─────────
/** Calendar glyph (frame, binder rings, 12 day dots; dot 9 lit mint). */
export const Cal: React.FC<{ x: number; y: number; s?: number; t: number; o?: number; c?: string }> = ({ x, y, s = 1, t, o = 1, c = "#fff" }) =>
  <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-70} y={-60} width={140} height={130} rx={14} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={2.4} />
    <line x1={-70} x2={70} y1={-24} y2={-24} stroke={c} strokeWidth={2} />
    {[-35, 35].map((dx) => <line key={dx} x1={dx} x2={dx} y1={-74} y2={-48} stroke={c} strokeWidth={4} strokeLinecap="round" />)}
    {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={-45 + (i % 4) * 30} cy={-2 + Math.floor(i / 4) * 26} r={i === 9 ? 6 + Math.sin(t * 4) : 4} fill={i === 9 ? POS : W(0.45)} />)}
  </g>;
/** Switch glyph: v = 0 (off) → 1 (on). */
export const Toggle: React.FC<{ x: number; y: number; v: number; c?: string; s?: number; o?: number }> = ({ x, y, v, c = POS, s = 1, o = 1 }) =>
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-50} y={-26} width={100} height={52} rx={26} fill={v > 0.5 ? c : "rgba(4,9,13,0.6)"} fillOpacity={v > 0.5 ? 0.3 : 1} stroke={v > 0.5 ? c : W(0.6)} strokeWidth={2.4} />
    <circle cx={lerp(-24, 24, v)} cy={0} r={19} fill={v > 0.5 ? c : "#fff"} />
  </g>;
/** Coral ✗ badge that springs in (e = 0..1). */
export const Xb: React.FC<{ x: number; y: number; r?: number; e?: number; c?: string }> = ({ x, y, r = 22, e = 1, c = NEG }) => e <= 0 ? null :
  <g transform={`translate(${x},${y}) scale(${e})`}><circle r={r} fill={c} /><path d={`M${-r * 0.38},${-r * 0.38} L${r * 0.38},${r * 0.38} M${r * 0.38},${-r * 0.38} L${-r * 0.38},${r * 0.38}`} stroke="#0A0A0A" strokeWidth={r * 0.2} strokeLinecap="round" /></g>;
/** A small one-minute candle glyph (schematic, no values): level line, dashed mint target, body + wick. */
export const MiniCandle: React.FC<{ x: number; y: number; s?: number; t: number; o?: number; q?: boolean }> = ({ x, y, s = 1, t, o = 1, q }) =>
  <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
    <line x1={-150} x2={150} y1={70} y2={70} stroke="#fff" strokeWidth={2.4} />
    <line x1={-150} x2={150} y1={-90} y2={-90} stroke={POS} strokeWidth={2} strokeDasharray="10 8" />
    <line x1={0} x2={0} y1={-94} y2={74} stroke={W(0.9)} strokeWidth={3} />
    <rect x={-26} y={-28} width={52} height={36} fill="#fff" fillOpacity={0.18 + 0.06 * Math.sin(t * 3)} stroke="#fff" strokeWidth={2.6} />
    {q && <text x={70} y={-10} fill={C.peach} fontFamily={display} fontSize={80} fontWeight={300}>?</text>}
  </g>;
/** The viewer's comment as a thin-line card (his words only; no handle, no avatar). */
export const Comment: React.FC<{ x: number; y: number; o?: number; w?: number }> = ({ x, y, o = 1, w = 640 }) =>
  <g opacity={o} transform={`translate(${x},${y})`}>
    <rect x={0} y={0} width={w} height={200} rx={20} fill="rgba(4,9,13,0.62)" stroke={W(0.7)} strokeWidth={2} />
    <circle cx={44} cy={42} r={12} fill="none" stroke={W(0.6)} strokeWidth={2} />
    <text x={68} y={52} fill={W(0.6)} fontFamily={display} fontSize={28}>a viewer</text>
    <text x={32} y={118} fill="#fff" fontFamily={display} fontSize={40} fontWeight={300}>Risk 25 points to make 5</text>
    <text x={32} y={170} fill="#fff" fontFamily={display} fontSize={40} fontWeight={300}>One minute time frame</text>
  </g>;
/** Jagged "glass crack" lines radiating from (x,y), drawn in over 0.25 s from `at`. */
export const Crack: React.FC<{ x: number; y: number; t: number; at: number; R?: number; seed?: number; c?: string }> = ({ x, y, t, at, R = 260, seed = 7, c = "#fff" }) => {
  if (t < at) return null; const e = rp(t, at, 0.25, EZ); const r = rng(seed); const fade = 1 - 0.55 * rp(t, at + 0.6, 1.2);
  return <g opacity={fade}>{Array.from({ length: 7 }, (_, k) => { const a0 = (k / 7) * Math.PI * 2 + r() * 0.6; let px = x, py = y; const pts: string[] = [`M${x},${y}`];
    for (let j = 1; j <= 5; j++) { const a = a0 + (r() - 0.5) * 0.7; const L = (R / 5) * (0.7 + r() * 0.6); px += Math.cos(a) * L; py += Math.sin(a) * L; pts.push(`L${px.toFixed(1)},${py.toFixed(1)}`); }
    return <path key={k} d={pts.join(" ")} fill="none" stroke={c} strokeWidth={2} strokeOpacity={0.85} pathLength={1} strokeDasharray={`${e} 1`} />; })}</g>;
};

// ═════════ s4 · BIG REVEAL: ladder lights ROUND 4; "last month" pill + calendar.  b = [last]
export const Round07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <>
  <Ladder t={t} step={4}>
    <PillS x={1300} y={862} s="last month" bg={C.peach} size={36} k={spg(t, b[0])} t={t} />
    <Link x1={1420} y1={862} x2={1540} y2={862} t={t} at={b[0] + 0.15} d={0.35} c={C.peach} />
    <g opacity={on(t, b[0] + 0.3)}><Cal x={1620} y={860} s={0.42} t={t} /></g>
  </Ladder>
  <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>{t < 0.8 && <Rings x={600} y={500} t={t} at={0} c={C.peach} R={380} n={3} />}</svg>
</>;

// ═════════ oct → n82 · PAPER SLIDE: the comment card slides in, "early October"; sep WHOOSH_TICK: the cursor steps back one month to September;
// inside CONFIRM: the data span "Jan 2020 → Oct 5, 2026" brackets it.  b = [comment, october, sep, september, twenty-six, inside, data]
const RX = (i: number) => 230 + i * 142; const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"];
export const Month07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bCom, bOct, bSep, bSept, b26, bIn, bData] = b;
  const cx = lerp(-720, 150, rp(t, 0, 0.45, EZ)); const cur = t < bSep ? 9 : lerp(9, 8, rp(t, bSep, 0.4, EZ)); const sepLit = rp(t, bSep + 0.25, 0.3);
  const brk = rp(t, bIn, 0.5, EZ);
  return <Svg>
    <Comment x={cx} y={160} />
    {t >= bCom && <Pulse x={cx + 320} y={260} t={t} at={bCom} c="#fff" R={200} n={2} />}
    <TickRing x={1590} y={250} r={120} t={t} n={90} major={9} c={W(0.4)} spin={-5} e={rp(t, 0.1, 0.8)} />
    <g opacity={on(t, bOct - 0.2)}><Cal x={1590} y={250} s={0.7} t={t} /></g>
    <PillS x={1160} y={250} s="early October" size={40} k={spg(t, bOct)} t={t} />
    <Link x1={800} y1={250} x2={1010} y2={250} t={t} at={bOct + 0.1} d={0.35} c={W(0.7)} />
    {/* 2026 month ruler */}
    {MON.map((m, i) => { const e = back(t, 0.3 + i * 0.05, 0.4); const sep = i === 8; const lit = sep ? sepLit : 0;
      return <g key={m} opacity={c01(e)} transform={`translate(${RX(i) + 60},${600}) scale(${Math.max(0.01, e)}) translate(${-(RX(i) + 60)},${-600})`}>
        <rect x={RX(i)} y={560} width={120} height={80} rx={12} fill={lit > 0 ? POS : "rgba(4,9,13,0.5)"} fillOpacity={lit > 0 ? 0.22 * lit : 1} stroke={lit > 0.5 ? POS : W(0.45)} strokeWidth={lit > 0.5 ? 2.6 : 1.6} />
        <text x={RX(i) + 60} y={611} textAnchor="middle" fill={lit > 0.5 ? "#fff" : W(0.7)} fontFamily={display} fontSize={30}>{m}</text>
      </g>; })}
    <Lb x={RX(0) - 24} y={612} s="2026" size={30} a="end" c={W(0.6)} o={rp(t, 0.3, 0.4)} />
    {/* cursor ring: Oct (the comment) → Sep (last month) */}
    <rect x={RX(0) + cur * 142 - 10} y={550} width={140} height={100} rx={18} fill="none" stroke="#fff" strokeWidth={3} opacity={rp(t, 0.6, 0.3)} />
    <circle cx={RX(9) + 60} cy={520 + Math.sin(t * 3) * 4} r={9} fill="#fff" opacity={on(t, bOct)} />
    {t >= bSep && <Rings x={RX(8) + 60} y={600} t={t} at={bSep + 0.2} c={POS} R={200} n={2} />}
    <PillS x={RX(8) + 60} y={475} s="Sep 2026" bg={POS} size={44} k={spg(t, bSept)} t={t} />
    {t >= b26 && <Pulse x={RX(8) + 60} y={600} t={t} at={b26} c={POS} R={160} n={2} />}
    {/* inside my data */}
    <g opacity={brk}>
      <line x1={lerp(1600, 110, brk)} x2={1600} y1={720} y2={720} stroke={POS} strokeWidth={2.4} />
      <path d="M128,706 L106,720 L128,734" fill="none" stroke={POS} strokeWidth={2.4} />
      <line x1={1600} x2={1600} y1={700} y2={740} stroke={POS} strokeWidth={2.4} />
    </g>
    <LbS x={850} y={790} s={`${SRC.data.from} → ${SRC.data.to}`} size={40} c="#fff" k={spg(t, bIn + 0.1)} t={t} />
    <PillS x={850} y={858} s="my data" size={34} k={spg(t, bData)} t={t} />
    <Ck x={RX(8) + 130} y={565} r={24} e={spg(t, bIn)} />
  </Svg>;
};

// ═════════ n82 → his · POP_BUBBLE_MULTI: 82 neutral month cells pop in (Jan 2020 → Oct 2026), "82" counts with them; guess TENSION: a TEAL scan sweeps, "89%+?";
// zero R→SLAM: "0" slams, "of 82 at 89%+"; best PILL_UP: Oct 2023 cell lights → "best month" · "Oct 2023"; w86 DING: dial lands 86%.
// b = [months, guess, eighty-nine, higher, zero, best, october, twenty-three, w86]
const GX0 = 240, GY0 = 210, CG = 66, CS = 56;
const cellXY = (i: number) => [GX0 + (i % 12) * CG, GY0 + Math.floor(i / 12) * CG] as const;
const BEST = 3 * 12 + 9; // Oct 2023
export const Grid07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bMon, bGuess, b89, , bZero, bBest, bOct, b23, bW86] = b; const n = M.months;
  const sx = shake(t, bZero, 12); const zs = slam(t, bZero); const zk = zs > 0 ? lerp(1, 1.25, (zs - 1) / 1.2) : 0;
  const scan = t >= bGuess && t < bZero + 0.2 ? ((t - bGuess) / 1.3) % 1 : -1; const flash = t >= bZero ? 1 - rp(t, bZero, 0.7) : 0;
  const [bx, by] = cellXY(BEST); const bl = rp(t, bBest, 0.35); const n82 = Math.round(count(t, 0, 0.95, n));
  return <Svg>
    <g transform={`translate(${sx},0)`}>
      {["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"].map((m, i) => <Lb key={i} x={GX0 + i * CG + CS / 2} y={GY0 - 18} s={m} size={28} c={W(0.55)} o={rp(t, 0.1, 0.4)} />)}
      {Array.from({ length: 7 }, (_, r) => <Lb key={r} x={GX0 - 20} y={GY0 + r * CG + 38} s={`${2020 + r}`} size={28} a="end" c={W(0.6)} o={rp(t, 0.05 + r * 0.1, 0.3)} />)}
      {Array.from({ length: n }, (_, i) => { const [x, y] = cellXY(i); const s = back(t, 0.02 + i * 0.011, 0.35); if (s <= 0) return null; const best = i === BEST;
        const br = 0.5 + 0.08 * Math.sin(t * 2 - i * 0.12);
        return <g key={i} transform={`translate(${x + CS / 2},${y + CS / 2}) scale(${s}) translate(${-(x + CS / 2)},${-(y + CS / 2)})`}>
          <rect x={x} y={y} width={CS} height={CS} rx={9} fill={best && bl > 0 ? POS : "rgba(4,9,13,0.55)"} fillOpacity={best && bl > 0 ? 0.35 * bl + 0.1 : 1} stroke={best && bl > 0 ? POS : W(br)} strokeWidth={best && bl > 0 ? 3 : 1.5} />
          {flash > 0 && <rect x={x} y={y} width={CS} height={CS} rx={9} fill="none" stroke={NEG} strokeOpacity={flash} strokeWidth={2} />}
        </g>; })}
      {scan >= 0 && <g><line x1={GX0 - 8 + scan * 800} x2={GX0 - 8 + scan * 800} y1={GY0 - 10} y2={GY0 + 7 * CG} stroke={TEAL} strokeWidth={3} />
        <rect x={GX0 - 8 + scan * 800 - 40} y={GY0 - 10} width={40} height={7 * CG + 10} fill={TEAL} fillOpacity={0.08} /></g>}
    </g>
    {t >= bBest && <Halo x={bx + CS / 2} y={by + CS / 2} t={t} at={bBest} c={POS} r0={40} R={110} />}
    {/* 82 months */}
    <Big x={1200} y={360} s={`${n82}`} size={130} c="#fff" />
    {t >= 0.95 && t < 2 && <Halo x={1200} y={315} t={t} at={0.95} c="#fff" r0={110} R={90} />}
    <LbS x={1200} y={410} s="months" size={32} c={W(0.8)} k={spg(t, bMon)} t={t} />
    <PillS x={1610} y={180} s="89%+ ?" bg={TEAL} size={36} k={spg(t, b89 - 0.1)} t={t} />
    {t < bZero && t >= bGuess && <TickRing x={1610} y={300} r={70 + 6 * Math.sin(t * 6)} t={t} n={60} major={5} c={TEAL} spin={30} o={0.6} />}
    {t >= bZero && <g transform={`translate(1610,300) scale(${zk}) translate(-1610,-300)`}><Big x={1610} y={360} s="0" size={170} c={NEG} /></g>}
    {t >= bZero && <Halo x={1610} y={300} t={t} at={bZero} c={NEG} r0={100} R={140} />}
    <LbS x={1610} y={410} s={`of ${n} at 89%+`} size={32} c="#fff" k={spg(t, bZero + 0.1)} t={t} />
    {/* best month */}
    <Link x1={bx + CS + 6} y1={by + CS / 2} x2={1110} y2={570} t={t} at={bBest + 0.05} d={0.4} c={POS} bend={-0.1} />
    <PillS x={1240} y={575} s="best month" size={34} k={spg(t, bBest)} t={t} />
    <LbS x={1240} y={645} s={M.bestWhen} size={40} c="#fff" k={spg(t, bOct)} t={t} />
    {t >= b23 && <Pulse x={1240} y={630} t={t} at={b23} c={POS} R={120} n={2} />}
    <Link x1={1360} y1={600} x2={1500} y2={630} t={t} at={bW86 - 0.5} d={0.3} c={POS} />
    <g opacity={on(t, bW86 - 0.55)}><WinDial t={t} x={1650} y={650} r={130} v={M.best} at={bW86 - 0.45} d={0.5} dec={0} claim={SRC.claim.win} beLab={false} big={74} /></g>
    {t >= bW86 + 0.05 && <Halo x={1650} y={650} t={t} at={bW86 + 0.05} c={POS} r0={150} R={110} />}
  </Svg>;
};

// ═════════ his → win · Sept 2026: n1429 ROLL 1.2 s "1,429 trades"; w796 PILL_DOWN dial 79.6% (coral, TEAL claim 90); rth SWITCH "regular hours";
// n425 ROLL 0.9 s "425 trades"; match CONFIRM "his 300+" ✓; w767 PILL_DOWN 76.7%; fits CONFIRM "trade count" ✓; doesnt GLASS_CRACK "win rate" ✗.
// b = [month, n1429, trades, w796, rth, hours, n425, match, three, w767, fits, doesnt]
export const Sept07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bMon, b1429, bTr, b796, bRth, bHrs, b425, bMatch, , b767, bFits, bDoesnt] = b; const XL = 620, XR = 1360;
  const v1 = Math.round(count(t, b1429, 1.2, M.sepTrades)); const v2 = Math.round(count(t, b425, 0.9, M.rthTrades));
  const tg = rp(t, bRth, 0.25, EZ); const cr = shake(t, bDoesnt, 10);
  return <Svg>
    <g opacity={on(t, 0)} transform={`translate(0,${(1 - spg(t, 0)) * -30})`}><Cal x={820} y={130} s={0.55} t={t} /></g>
    {t < 0.8 && <Rings x={820} y={130} t={t} at={0} c="#fff" R={200} n={2} />}
    <PillS x={1010} y={132} s="Sep 2026" bg={POS} size={38} k={spg(t, bMon)} t={t} />
    {/* all hours */}
    <Lb x={XL} y={215} s="all hours" size={30} c={W(0.6)} o={on(t, b1429 - 0.2)} />
    <g opacity={on(t, b1429 - 0.1)}><Big x={XL} y={310} s={fmtN(v1)} size={100} c="#fff" /></g>
    {t >= b1429 + 1.2 && <Halo x={XL} y={275} t={t} at={b1429 + 1.2} c="#fff" r0={150} R={100} />}
    <LbS x={XL} y={355} s="trades" size={30} c={W(0.75)} k={spg(t, bTr)} t={t} />
    <g transform={`translate(${cr},0)`} opacity={on(t, b796 - 0.6, 0.4)}><WinDial t={t} x={XL} y={650} r={175} v={M.sepWin} at={b796} d={0.8} claim={SRC.claim.win} big={92} /></g>
    {/* regular hours */}
    <g opacity={on(t, bRth - 0.05)}><Toggle x={XR - 200} y={205} v={tg} s={0.65} />
      <Lb x={XR + 40} y={215} s="regular hours" size={30} c={tg > 0.5 ? POS : W(0.6)} o={on(t, bHrs - 0.3)} /></g>
    <Link x1={XL + 180} y1={280} x2={XR - 150} y2={280} t={t} at={bRth + 0.1} d={0.4} c={W(0.6)} />
    <g opacity={on(t, b425 - 0.1)}><Big x={XR} y={310} s={fmtN(v2)} size={100} c="#fff" /></g>
    {t >= b425 + 0.9 && <Halo x={XR} y={275} t={t} at={b425 + 0.9} c="#fff" r0={130} R={100} />}
    <LbS x={XR} y={355} s="trades" size={30} c={W(0.75)} k={spg(t, b425 + 0.3)} t={t} />
    <Link x1={XR + 120} y1={285} x2={1600} y2={285} t={t} at={bMatch} d={0.3} c={TEAL} />
    <PillS x={1700} y={285} s="his 300+" bg={TEAL} size={34} k={spg(t, bMatch)} t={t} />
    <Ck x={1700} y={220} r={22} e={spg(t, bMatch + 0.15)} />
    <g transform={`translate(${cr},0)`} opacity={on(t, b767 - 0.6, 0.4)}><WinDial t={t} x={XR} y={650} r={175} v={M.rthWin} at={b767} d={0.8} claim={SRC.claim.win} big={92} /></g>
    {/* verdicts */}
    <PillS x={940} y={420} s="trade count" bg={POS} size={34} k={spg(t, bFits)} t={t} />
    <Ck x={1070} y={420} r={22} e={spg(t, bFits + 0.1)} />
    {t >= bFits && <Pulse x={XR} y={290} t={t} at={bFits} c={POS} R={150} n={2} />}
    {t >= bFits && <Pulse x={XL} y={290} t={t} at={bFits} c={POS} R={150} n={2} />}
    <Crack x={XL} y={650} t={t} at={bDoesnt} R={240} seed={11} />
    <Crack x={XR} y={650} t={t} at={bDoesnt + 0.05} R={240} seed={23} />
    <PillS x={990} y={870} s="win rate" bg={NEG} size={36} k={spg(t, bDoesnt + 0.05)} t={t} />
    <Xb x={1100} y={870} r={22} e={spg(t, bDoesnt + 0.15)} />
  </Svg>;
};

// ═════════ win → streak · WHOOSH_SLOW: a strip of trades, a "300 trades" window slides along ("his test"); p03 REVEAL: a 333-tick ring with ONE TEAL tick
// = "0.3%" of 300-trade windows reach 89%+; hot POP: the tick flares, "hot streaks"; yrs POP_BUBBLE_MULTI: 4 year slots light on their words;
// land IMPACT_SOFT: the window lands, "you'd be convinced".  b = [stretch, three, his, p03, eighty-nine, hot, streaks, yrs, y20, y21, y23, y24, land, convinced]
const YRS = M.hotYears;
export const Windows07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bStr, bThree, bHis, bP03, b89, bHot, , bYrs, y20, y21, y23, y24, bLand, bConv] = b; const ys = [y20, y21, y23, y24];
  const sw = rp(t, 0, 0.9, EZ); const RXc = 470, RYc = 590, RR = 200; const N = 333; const rot = t * 3;
  const slide = t < bLand ? (t < 0.5 ? lerp(-200, 300, rp(t, 0, 0.5, EZ)) : 300 + ((t - 0.5) * 140) % 1200) : 0; const land = rp(t, bLand, 0.45, EIO);
  const wx = t < bLand ? slide : lerp(300 + ((bLand - 0.5) * 140) % 1200, 1610, land), wy = lerp(195, 640, land), wsc = lerp(1, 1.15, land);
  const hot = t >= bHot ? 0.5 + 0.5 * Math.sin((t - bHot) * 8) : 0; const tickA = (rot * Math.PI) / 180 - Math.PI / 2;
  const tx = RXc + Math.cos(tickA) * (RR + 24), ty = RYc + Math.sin(tickA) * (RR + 24); const ps = slam(t, bP03); const pk = ps > 0 ? lerp(1, 1.2, (ps - 1) / 1.2) : 0;
  return <Svg>
    {/* the strip of trades (neutral) */}
    {Array.from({ length: 110 }, (_, i) => { const x = 140 + i * 15; const e = c01(sw * 110 - i); if (e <= 0) return null;
      return [0, 1, 2].map((r) => <circle key={`${i}-${r}`} cx={x} cy={175 + r * 20} r={2.6} fill="#fff" opacity={0.25 + 0.15 * Math.sin(t * 2 - i * 0.2 + r)} />); })}
    <Lb x={140} y={140} s="every trade" size={28} a="start" c={W(0.55)} o={sw} />
    {/* the 300-trade window */}
    {<g opacity={rp(t, 0, 0.3)} transform={`translate(${wx},${wy}) scale(${wsc})`}>
      <rect x={-80} y={-48} width={160} height={96} rx={10} fill={TEAL} fillOpacity={0.08 + 0.2 * hot * (t < bLand ? 1 : 0)} stroke={t >= bHot ? TEAL : "#fff"} strokeWidth={2.6} />
      {[-80, 80].map((dx) => <line key={dx} x1={dx} x2={dx} y1={-62} y2={62} stroke={t >= bHot ? TEAL : "#fff"} strokeWidth={3} />)}
    </g>}
    {t < bLand && <PillS x={wx} y={100} s="300 trades" size={30} k={spg(t, bThree)} t={t} />}
    {t < bLand && <LbS x={wx} y={290} s="his test" size={30} c={TEAL} k={spg(t, bHis)} t={t} />}
    {/* 0.3% ring: 333 ticks, one lit */}
    <g opacity={lerp(0.45, 1, rp(t, bP03 - 0.2, 0.4)) * rp(t, 0.4, 0.5)}>
      <g transform={`rotate(${rot} ${RXc} ${RYc})`}>
        {Array.from({ length: N }, (_, i) => { const a = (i / N) * Math.PI * 2 - Math.PI / 2; const lit = i === 0 && t >= bP03; const e = c01(rp(t, 0.4, 1.4) * N - i); if (e <= 0) return null;
          const L = lit ? 46 : i % 37 === 0 ? 16 : 9;
          return <line key={i} x1={RXc + Math.cos(a) * RR} y1={RYc + Math.sin(a) * RR} x2={RXc + Math.cos(a) * (RR + L)} y2={RYc + Math.sin(a) * (RR + L)} stroke={lit ? TEAL : W(0.32)} strokeWidth={lit ? 5 : 1.1} />; })}
      </g>
      <circle cx={RXc} cy={RYc} r={RR - 24} fill="rgba(4,9,13,0.4)" stroke={W(0.15)} strokeWidth={1.2} />
      <Lb x={RXc} y={RYc + 12} s="300-trade windows" size={28} c={W(0.6)} />
    </g>
    {t >= bP03 && <Pulse x={tx} y={ty} t={t} at={bP03} c={TEAL} R={90} n={2} />}
    {t >= bHot && <g>{[0, 1, 2].map((k) => { const ph = ((t - bHot) * 1.3 + k / 3) % 1; return <circle key={k} cx={tx} cy={ty} r={10 + ph * 60} fill="none" stroke={TEAL} strokeOpacity={0.8 * (1 - ph)} strokeWidth={2.4} />; })}</g>}
    <Link x1={tx + 20} y1={ty} x2={860} y2={520} t={t} at={bP03 + 0.2} d={0.4} c={TEAL} bend={-0.15} />
    {t >= bP03 && <g transform={`translate(1060,560) scale(${pk}) translate(-1060,-560)`}><Big x={1060} y={620} s={pc(M.windowsAt89)} size={180} c="#fff" /></g>}
    {t >= bP03 && <Halo x={1060} y={555} t={t} at={bP03} c={TEAL} r0={190} R={120} />}
    <LbS x={1060} y={690} s="of 300-trade windows" size={32} c={W(0.8)} k={spg(t, bP03 + 0.25)} t={t} />
    <PillS x={1060} y={770} s="reach 89%+" bg={TEAL} size={36} k={spg(t, b89)} t={t} />
    {/* hot years */}
    <PillS x={1610} y={400} s="hot streaks" bg={TEAL} size={34} k={spg(t, bHot)} t={t} />
    {YRS.map((y, i) => { const yy = 480 + i * 80; const pop = back(t, bYrs + i * 0.07, 0.35); const lit = rp(t, ys[i] - 0.05, 0.25);
      return pop <= 0 ? null : <g key={y} transform={`translate(1610,${yy}) scale(${pop}) translate(-1610,${-yy})`}>
        <rect x={1530} y={yy - 30} width={160} height={60} rx={30} fill={lit > 0.5 ? TEAL : "rgba(4,9,13,0.5)"} fillOpacity={lit > 0.5 ? 0.9 : 1} stroke={TEAL} strokeWidth={2} strokeDasharray={lit > 0.5 ? undefined : "6 6"} />
        <text x={1610} y={yy + 11} textAnchor="middle" fill={lit > 0.5 ? "#0A0A0A" : W(0.6)} fontFamily={display} fontSize={32} fontWeight={500}>{`${y}`}</text>
        {t >= ys[i] && <Pulse x={1610} y={yy} t={t} at={ys[i]} c={TEAL} R={90} n={1} />}
      </g>; })}
    {t >= bLand + 0.45 && <Halo x={1610} y={640} t={t} at={bLand + 0.45} c={TEAL} r0={110} R={120} />}
    <PillS x={1060} y={860} s="you'd be convinced" size={34} k={spg(t, bConv)} t={t} />
  </Svg>;
};

// ═════════ streak → nine · TRANSITION: losing-streak histogram grows TO SCALE (662/93/24/8/1/2/1); "his 5" TEAL ✓; s4sep TICK "4 · September";
// s9 IMPACT_HEAVY "9 · full sample"; n36 ROLL 1.0 s: zoom on 5+ (same counts, own scale) + "36" streaks of 5+.  b = [five, fits, s4sep, four, s9, nine, n36, streaks]
const HIST = M.streakHist; const HMAX = 420 / 662; const BX = (k: number) => 160 + (k - 3) * 96; const BW = 72; const BASE = 760;
const IX = (k: number) => 1110 + (k - 5) * 118; const IS = 10;
export const Streak07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bFive, bFits, bS4, , bS9, , bN36] = b; const sh = shake(t, bS9, 14); const n36 = Math.round(count(t, bN36, 1.0, M.streaks5plus));
  const ins = rp(t, bN36 - 0.1, 0.4, EZ); const hi5 = rp(t, bN36, 0.4);
  return <Svg>
    <g transform={`translate(${sh},0)`}>
      <line x1={130} x2={lerp(130, 860, rp(t, 0, 0.5, EZ))} y1={BASE} y2={BASE} stroke={W(0.6)} strokeWidth={2} />
      {HIST.map(([k, v], i) => { const g = rp(t, 0.15 + i * 0.08, 0.7, EZ); const h = Math.max(2, v * HMAX * g); const x = BX(k);
        const is4 = k === M.streakSep && t >= bS4, is9 = k === M.streakMax && t >= bS9, five = k >= 5 && hi5 > 0;
        const col = is9 ? NEG : five ? NEG : is4 ? "#fff" : W(0.55);
        return <g key={k}>
          <rect x={x} y={BASE - h} width={BW} height={h} fill={col} fillOpacity={five || is9 ? 0.55 : is4 ? 0.35 : 0.16 + 0.04 * Math.sin(t * 2 + i)} stroke={col} strokeWidth={1.8} />
          <Lb x={x + BW / 2} y={BASE - h - 14} s={fmtN(v)} size={28} c={W(0.85)} o={g} />
          <Lb x={x + BW / 2} y={BASE + 40} s={`${k}`} size={30} c={W(0.7)} o={rp(t, 0.1, 0.4)} />
        </g>; })}
      <Lb x={495} y={848} s="losing streak (trades)" size={30} c={W(0.6)} o={rp(t, 0.3, 0.4)} />
      {/* his 5 */}
      <Link x1={BX(5) + BW / 2} y1={505} x2={BX(5) + BW / 2} y2={552} t={t} at={bFive + 0.1} d={0.3} c={TEAL} packet={false} />
      <PillS x={BX(5) + BW / 2} y={480} s="his 5" bg={TEAL} size={32} k={spg(t, bFive)} t={t} />
      <Ck x={BX(5) + BW / 2 + 95} y={480} r={21} e={spg(t, bFits)} />
      <Link x1={BX(4) + BW + 6} y1={622} x2={BX(4) + BW + 6} y2={BASE - 30} t={t} at={bS4 + 0.1} d={0.25} c="#fff" packet={false} />
      <PillS x={BX(4) + BW / 2 + 200} y={600} s="4 · September" size={30} k={spg(t, bS4)} t={t} />
      {t >= bS4 && <Pulse x={BX(4) + BW / 2} y={BASE - 59} t={t} at={bS4} c="#fff" R={90} n={2} />}
      <PillS x={BX(9) + BW / 2 - 20} y={515} s="9 · full sample" bg={NEG} size={30} k={spg(t, bS9)} t={t} />
      {t >= bS9 && <Rings x={BX(9) + BW / 2} y={BASE} t={t} at={bS9} c={NEG} R={160} n={3} />}
    </g>
    {/* zoom on 5+ */}
    <Link x1={BX(9) + BW + 10} y1={BASE - 30} x2={1056} y2={700} t={t} at={bN36 - 0.1} d={0.35} c={NEG} bend={0.12} />
    <g opacity={ins}>
      <rect x={1060} y={480} width={640} height={350} rx={18} fill="rgba(4,9,13,0.45)" stroke={W(0.4)} strokeWidth={1.6} strokeDasharray="6 8" />
      {HIST.filter(([k]) => k >= 5).map(([k, v], i) => { const g = rp(t, bN36 + i * 0.15, 0.6, EZ); const h = Math.max(2, v * IS * g);
        return <g key={k}>
          <rect x={IX(k)} y={BASE - h} width={80} height={h} fill={NEG} fillOpacity={0.5} stroke={NEG} strokeWidth={1.8} />
          <Lb x={IX(k) + 40} y={BASE - h - 14} s={fmtN(v)} size={30} c="#fff" o={g} />
          <Lb x={IX(k) + 40} y={BASE + 40} s={`${k}`} size={30} c={W(0.7)} />
        </g>; })}
    </g>
    <TickRing x={1380} y={290} r={100} t={t} n={72} major={6} c={NEG} spin={-6} e={ins} o={0.5} />
    <g opacity={ins}><Big x={1380} y={345} s={`${n36}`} size={140} c={NEG} /></g>
    {t >= bN36 + 1.0 && <Halo x={1380} y={290} t={t} at={bN36 + 1.0} c={NEG} r0={125} R={70} />}
    <LbS x={1380} y={455} s="streaks of 5+" size={32} c="#fff" k={spg(t, bN36 + 0.3)} t={t} />
  </Svg>;
};

// ═════════ nine → joke · 9 coral losses × $50; m450 DROP_BASS: they collapse into "−$450"; back COIN: a "+$10" coin; w45 ROLL 1.2 s: 45 coins fill, "45" "wins to zero".
// b = [losses, fifty, m450, back, win, w45, wins, zero]
export const Wins07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bLoss, bFifty, bM450, bBack, , bW45, bWins, bZero] = b; const col = rp(t, bM450, 0.45, EIO); const ms = slam(t, bM450); const mk = ms > 0 ? lerp(1, 1.2, (ms - 1) / 1.2) : 0;
  const n45 = Math.round(count(t, bW45, 1.2, M.winsToZero)); const spin = Math.abs(Math.cos((t - bBack) * 5 * (1 - rp(t, bBack, 0.8))));
  return <Svg>
    {Array.from({ length: 9 }, (_, i) => { const x0 = 170 + (i % 3) * 100, y0 = 220 + Math.floor(i / 3) * 100; const s = back(t, bLoss + i * 0.07, 0.35); if (s <= 0) return null;
      const x = lerp(x0, 170 + i * 33.3, col), y = lerp(y0, 470, col), w = lerp(82, 30, col);
      return <g key={i} transform={`translate(${x + w / 2},${y + 41}) scale(${s}) translate(${-(x + w / 2)},${-(y + 41)})`}>
        <rect x={x} y={y} width={w} height={82} rx={10} fill={NEG} fillOpacity={0.3} stroke={NEG} strokeWidth={2.2} />
        {col < 0.3 && <text x={x + w / 2} y={y + 51} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={28} opacity={rp(t, bFifty + i * 0.04, 0.25) * (1 - col / 0.3)}>$50</text>}
      </g>; })}
    {[0, 0.35].map((d) => <Pulse key={d} x={317} y={372} t={t} at={d} c={NEG} R={260} n={1} />)}
    <PillS x={320} y={570} s="× $50" bg={NEG} size={34} k={spg(t, bFifty) * (1 - rp(t, bM450, 0.25))} t={t} />
    <LbS x={320} y={180} s="9 losses" size={32} c={NEG} k={spg(t, bLoss)} t={t} />
    {t >= bM450 && <g transform={`translate(320,640) scale(${mk}) translate(-320,-640)`}><Big x={320} y={680} s={money(-M.nineLoss$)} size={120} c={NEG} /></g>}
    {t >= bM450 && <Halo x={320} y={640} t={t} at={bM450} c={NEG} r0={170} R={110} />}
    {/* one coin = +$10 */}
    <Link x1={480} y1={640} x2={850} y2={380} t={t} at={bBack - 0.1} d={0.4} c={W(0.6)} bend={-0.15} />
    {t >= bBack && <g transform={`translate(960,340) scale(${back(t, bBack, 0.4)})`}>
      <ellipse rx={78 * Math.max(0.15, spin)} ry={78} fill={POS} fillOpacity={0.18} stroke={POS} strokeWidth={3} />
      <text y={16} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={44} opacity={spin > 0.6 ? 1 : 0}>+$10</text>
    </g>}
    <LbS x={960} y={470} s="one win" size={30} c={POS} k={spg(t, bBack + 0.3)} t={t} />
    {/* 45 coins */}
    {Array.from({ length: M.winsToZero }, (_, i) => { const x = 1200 + (i % 9) * 60, y = 230 + Math.floor(i / 9) * 60; const lit = i < n45 && t >= bW45;
      return <circle key={i} cx={x} cy={y + (lit ? Math.sin(t * 3 + i * 0.5) * 2 : 0)} r={lit ? 22 : 18} fill={lit ? POS : "none"} fillOpacity={lit ? 0.3 : 0} stroke={lit ? POS : W(0.25)} strokeWidth={lit ? 2.4 : 1.4} opacity={lit ? 1 : 0.5 * on(t, 0.3)} />; })}
    <g opacity={on(t, bW45 - 0.1)}><Big x={1440} y={640} s={`${n45}`} size={150} c={POS} /></g>
    {t >= bW45 + 1.2 && <Halo x={1440} y={590} t={t} at={bW45 + 1.2} c={POS} r0={120} R={70} />}
    <LbS x={1440} y={705} s="wins to get back" size={32} c="#fff" k={spg(t, bWins)} t={t} />
    {/* back to zero */}
    <g opacity={rp(t, bZero - 0.1, 0.3)}>
      <line x1={lerp(960, 200, rp(t, bZero - 0.1, 0.5, EZ))} x2={lerp(960, 1720, rp(t, bZero - 0.1, 0.5, EZ))} y1={790} y2={790} stroke="#fff" strokeWidth={2.4} />
      <Pill x={960} y={790} s="$0" size={36} />
    </g>
    {t >= bZero && <Pulse x={960} y={790} t={t} at={bZero} c="#fff" R={160} n={2} />}
  </Svg>;
};

// ═════════ joke → hook · POP: "good month" ✓ on his Sept; "we've all had one" (5 small calendars); "mine" → a ring bursts into "a startup".  b = [good, all, mine, startup]
export const Joke07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bGood, bAll, bMine, bStart] = b; const grow = rp(t, bStart, 0.5, EZ);
  return <Svg>
    {t < 0.8 && <Rings x={480} y={420} t={t} at={0} c={POS} R={260} n={2} />}
    <g opacity={on(t, 0)}><Cal x={480} y={400} s={1.3} t={t} c={POS} /></g>
    <Lb x={480} y={560} s="Sep 2026 · his test" size={30} c={W(0.8)} o={on(t, 0.2)} />
    <PillS x={480} y={650} s="good month" bg={POS} size={38} k={spg(t, bGood)} t={t} />
    <Ck x={630} y={310} r={26} e={spg(t, bGood + 0.1)} />
    {[0, 1, 2, 3, 4].map((i) => { const x = 820 + i * 95, y = 250 + Math.sin(i * 1.3) * 30; const s = back(t, bAll + i * 0.08, 0.35);
      return s <= 0 ? null : <g key={i} transform={`translate(${x},${y}) scale(${s}) translate(${-x},${-y})`}><Cal x={x} y={y} s={0.42} t={t + i} c={W(0.7)} /><Ck x={x + 30} y={y - 30} r={13} /></g>; })}
    <LbS x={1010} y={380} s="we've all had one" size={32} c={W(0.75)} k={spg(t, bAll + 0.2)} t={t} />
    {/* mine → a startup */}
    <TickRing x={1480} y={520} r={lerp(46, 170, grow)} t={t} n={72} major={6} c={grow > 0 ? C.peach : W(0.6)} spin={8} e={on(t, bMine)} />
    <circle cx={1480} cy={520} r={lerp(30, 150, grow) + 3 * Math.sin(t * 3)} fill={C.peach} fillOpacity={0.08 + 0.1 * grow} stroke={C.peach} strokeWidth={2.4} opacity={on(t, bMine)} />
    <LbS x={1480} y={530} s="mine" size={32} c="#fff" k={spg(t, bMine) * (1 - grow)} t={t} />
    {t >= bStart && <Rays x={1480} y={520} t={t} at={bStart} c={C.peach} n={18} r0={150} r1={200} />}
    <PillS x={1480} y={760} s="a startup" bg={C.peach} size={40} k={spg(t, bStart)} t={t} />
    <Link x1={600} y1={650} x2={1380} y2={600} t={t} at={bMine} d={0.5} c={W(0.5)} bend={0.1} />
  </Svg>;
};

// ═════════ hook → end · R→: "90%" (his claim, TEAL) → "?"; found IMPACT_PUNCH: a one-minute candle slams in ("I think I found it").  b = [ninety, come, found, it]
export const Hook07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bN, bCome, bFound, bIt] = b; const fs = slam(t, bFound); const fk = fs > 0 ? lerp(1, 1.25, (fs - 1) / 1.2) : 0;
  return <Svg>
    <TickRing x={430} y={460} r={190} t={t} n={100} major={10} c={TEAL} spin={5} e={rp(t, 0, 0.8)} o={0.6} />
    <g opacity={on(t, bN - 0.1)}><Big x={430} y={520} s={pc(SRC.claim.win)} size={160} c={TEAL} /></g>
    <LbS x={430} y={720} s="his claim" size={32} c={TEAL} k={spg(t, bN + 0.2)} t={t} />
    <Link x1={630} y1={460} x2={820} y2={460} t={t} at={bCome} d={0.35} c={C.peach} />
    <QMark t={t} x={960} y={440} size={300} fs={false} />
    <Link x1={1100} y1={460} x2={1290} y2={460} t={t} at={bIt} d={0.3} c={POS} />
    {t >= bFound && <g transform={`translate(1500,470) scale(${fk}) translate(-1500,-470)`}><MiniCandle x={1500} y={470} s={1.1} t={t} /></g>}
    {t >= bFound && <Rings x={1500} y={470} t={t} at={bFound} c="#fff" R={300} n={3} />}
    {t >= bFound && <Pulse x={1500} y={470} t={t} at={bFound + 0.1} c={POS} R={240} n={2} />}
  </Svg>;
};
