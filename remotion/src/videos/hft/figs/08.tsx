// HFT v1 · 08_bybit — the bonus trap: Bybit's archive says every move arrives 40 ms late (every day, vs every other venue) → a 40-ms dial
// ("eternity") → a huge mint window you could drive a (thin outline) truck through → scratch "?" → recorded live with my own clock:
// Bybit's trades reach me 30–40 ms sooner after their timestamp → on my clock the lag shrinks to ≈ 10 ms → two clocks out of phase
// (Lissajous) "TIMESTAMP ARTEFACT" → pitch-deck outline struck → Bybit struck from the 4-venue ring → a magnifier leaves the clock for a map → "?".
// Daily bars, archive rows, deck line and map grid are ILLUSTRATIVE shapes (unlabelled). Printed numbers: 40 ms, 30–40 ms, ≈ 10 ms (SRC).
import React from "react";
import { Svg, Lb, Big, Pill, Glow, dr, path, TickRing, Pulse, StepPair, rp, lerp, c01, rng, EIO, EZ, GOLD, POS, NEG, C, W } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { slam, shake, Strike } from "../../exits1/figs/01";
import { Rings, Rays } from "../../orb2/figs/01";
import { Arrow, XMark } from "./07";

const LATE = `${SRC.bybitArchive} ms`;

// ── gift · Bybit logo (placed by the act); archive rows draw on "archive"; each row's move (white dot) arrives late (coral dot) on "late";
//          "40 ms" slams on "forty".
export const Archive: React.FC<{ t: number; bArch: number; bForty: number; bLate: number }> = ({ t, bArch, bForty, bLate }) => {
  const R = rng(40); const rows = Array.from({ length: 7 }, (_, i) => ({ y: 330 + i * 46, x: 560 + R() * 460 }));
  const late = rp(t, bLate - 0.2, 0.5, EIO);
  // hand-off from 07's "Bybit?" gift box: the box sits at centre, its lid flies off (0.15 → 0.8) and the box dissolves into the archive rows
  const lid = rp(t, 0.15, 0.6, EIO), box = 1 - rp(t, 0.7, 0.6, EIO); const dv = SRC.bybitArchive * rp(t, bForty - 0.25, 0.8, EIO);
  return <Svg>
    {box > 0 && <g opacity={box}>
      <g transform={`translate(960,${420 - 260 * lid}) rotate(${-24 * lid}) scale(${1 + 0.15 * lid})`} opacity={1 - 0.7 * lid}>
        <rect x={-130} y={-30} width={260} height={46} rx={4} fill="none" stroke="#fff" strokeWidth={2.4} />
        <path d="M0,-30 C-30,-80 -90,-70 -60,-34 M0,-30 C30,-80 90,-70 60,-34" fill="none" stroke={C.peach} strokeWidth={2.4} /></g>
      <rect x={846} y={440} width={228} height={200} rx={4} fill="none" stroke="#fff" strokeWidth={2.4} transform={`translate(0,${60 * (1 - box)})`} />
      <line x1={960} x2={960} y1={440} y2={640} stroke={C.peach} strokeWidth={2} />
      {lid > 0.1 && <Rays x={960} y={440} t={t} at={0.25} c={C.peach} n={14} r0={30} r1={200} />}
    </g>}
    {/* supporting: the archive's lag dial counts 0 → 40 on "forty" */}
    <g opacity={rp(t, 0.3, 0.5)} transform={`translate(${60 * (1 - rp(t, 0.3, 0.6, EIO))},0)`}>
      <MsDialS t={t} x={1660} y={470} r={110} v={dv} max={50} c={NEG} />
      <Lb x={1660} y={660} s="archive" size={30} c={W(0.75)} />
      {t >= bForty && <Rings x={1660} y={470} t={t} at={bForty + 0.5} c={NEG} R={200} n={2} />}
    </g>
    {rows.map((r, i) => <g key={i}>
      {dr(`M480,${r.y} L1440,${r.y}`, rp(t, bArch + i * 0.06, 0.6), W(0.3), 1.2, { strokeDasharray: "2 8" })}
      <circle cx={r.x} cy={r.y} r={6} fill="#fff" opacity={rp(t, bArch + 0.3 + i * 0.06, 0.3)} />
      {late > 0 && <><line x1={r.x + 8} x2={r.x + 8 + 150 * late} y1={r.y} y2={r.y} stroke={NEG} strokeWidth={2} /><circle cx={r.x + 8 + 150 * late} cy={r.y} r={6} fill={NEG} /></>}
    </g>)}
    <g opacity={rp(t, bForty - 0.05, 0.25)} transform={`translate(960,760) scale(${t >= bForty ? 0.9 + 0.1 * slam(t, bForty) : 1})`}><Big x={0} y={0} s={LATE} size={120} c={NEG} /></g>
    <g opacity={late}><Lb x={960} y={830} s="late" size={34} c={NEG} /></g>
    {t >= bForty && <Rings x={960} y={720} t={t} at={bForty} c={NEG} R={320} n={2} />}
  </Svg>;
};

// ── every · 32 day columns, each the same 40-ms lag bar (shape only, one label) lighting on "day"; the three other venues on "other".
export const EveryDay: React.FC<{ t: number; bDay: number; bOther: number }> = ({ t, bDay, bOther }) => {
  const n = SRC.days, x0 = 300, dx = 40, yb = 640, h = 150; const k = n * rp(t, bDay - 0.2, 1.4, EIO); const oth = ["Binance spot", "Binance perp", "OKX"];
  return <Svg>
    {dr(`M${x0 - 20},${yb} L${x0 + dx * (n - 1) + 20},${yb}`, rp(t, 0, 0.4), W(0.5), 1.4)}
    {Array.from({ length: n }, (_, i) => { const x = x0 + i * dx; const lit = c01(k - i);
      return <g key={i}>
        <line x1={x} x2={x} y1={yb} y2={yb + 10} stroke={W(0.4)} />
        <rect x={x - 9} y={yb - h} width={18} height={h} fill={lit > 0.5 ? NEG : "none"} fillOpacity={0.12} stroke={lit > 0.5 ? NEG : W(0.22)} strokeWidth={lit > 0.5 ? 1.8 : 1} strokeDasharray={lit > 0.5 ? undefined : "3 5"} />
      </g>; })}
    <g opacity={rp(t, bDay, 0.4)}><Lb x={x0 + dx * (n - 1) + 40} y={yb - h + 10} s={LATE} size={44} c={NEG} a="start" /><Pill x={960} y={720} s="every day" size={32} /></g>
    {/* supporting: the day counter counts with the lit bars; the 32-day window label; an idle scan cursor */}
    <g opacity={c01(k * 2)} transform={`translate(0,${20 * (1 - c01(k))})`}>
      <Big x={x0 - 10} y={yb - h - 40} s={`${Math.max(1, Math.round(k))}`} size={72} c={k > 0.5 ? NEG : W(0.5)} a="start" />
      <Lb x={x0 + 100} y={yb - h - 42} s="days" size={32} c={W(0.75)} a="start" />
    </g>
    <Lb x={960} y={790} s={SRC.window} size={28} c={W(0.6)} o={rp(t, 0.3, 0.4)} />
    {(() => { const cx = x0 + ((t * 260) % (dx * n)); return <line x1={cx} x2={cx} y1={yb - h - 10} y2={yb + 16} stroke={C.peach} strokeOpacity={0.45} strokeWidth={1.6} />; })()}
    {oth.map((s, i) => { const x = 520 + i * 440, e = rp(t, bOther + i * 0.15, 0.4); return <g key={s} opacity={e}>
      <Pill x={x} y={280} s={s} size={30} />
      <line x1={x} x2={x} y1={310} y2={yb - h - 14} stroke={i < 2 ? GOLD : "#fff"} strokeOpacity={0.5} strokeDasharray="2 7" />
    </g>; })}
  </Svg>;
};

// ── eternity · a 40-ms stopwatch (dial out of 50 ms, mint = the window): the hand sweeps on "forty"; "eternity" pill on "eternity".
export const Eternity: React.FC<{ t: number; bForty: number; bEter: number }> = ({ t, bForty, bEter }) => {
  const v = SRC.bybitArchive * rp(t, bForty - 0.2, 0.8, EIO);
  return <Svg>
    <MsDialS t={t} x={960} y={420} r={230} v={v} max={50} c={POS} />
    <g opacity={rp(t, bForty + 0.4, 0.3)}><Big x={960} y={790} s={LATE} size={110} /></g>
    <g opacity={rp(t, bEter, 0.35)}><Pill x={960} y={110} s="eternity" size={38} /></g>
    {t >= bEter && <Rings x={960} y={420} t={t} at={bEter} c={POS} R={400} n={3} />}
    <g opacity={0.6 * rp(t, 0, 0.35)} transform={`translate(${-40 * (1 - rp(t, 0, 0.5, EIO))},0)`}>
      <MsDialS t={t} x={330} y={420} r={100} v={5} max={50} c={NEG} />
      <Lb x={330} y={600} s="5 ms" size={44} c="#fff" /><Lb x={330} y={650} s={`${SRC.halfGone5ms}`} size={36} c={NEG} />
      {dr("M450,420 L700,420", rp(t, 0.6, 0.6), W(0.4), 1.4, { strokeDasharray: "3 7" })}
    </g>
  </Svg>;
};
/** Local copy of the MsDial geometry without the big label (so the act can place/fade its own labels). ghost = dashed arc of a previous value. */
export const MsDialS: React.FC<{ t: number; x: number; y: number; r: number; v: number; max: number; c?: string; ghost?: number }> = ({ t, x, y, r, v, max, c = NEG, ghost }) => {
  const arc = (val: number) => { const f = c01(val / max); const a0 = -Math.PI / 2, a1 = a0 + f * Math.PI * 2; return { f, a1, d: `M${x + Math.cos(a0) * r},${y + Math.sin(a0) * r} A${r},${r} 0 ${f > 0.5 ? 1 : 0} 1 ${x + Math.cos(a1) * r},${y + Math.sin(a1) * r}` }; };
  const A = arc(v);
  return <g>
    <TickRing x={x} y={y} r={r + 18} t={t} n={100} major={10} c={W(0.35)} spin={0} />
    <circle cx={x} cy={y} r={r} fill="none" stroke={W(0.15)} strokeWidth={1.4} />
    {ghost !== undefined && <path d={arc(ghost).d} fill="none" stroke={NEG} strokeOpacity={0.6} strokeWidth={2} strokeDasharray="4 7" />}
    {A.f > 0.002 && <Glow d={A.d} c={c} sw={3} />}
    <line x1={x} y1={y} x2={x + Math.cos(A.a1) * (r - 14)} y2={y + Math.sin(A.a1) * (r - 14)} stroke="#fff" strokeWidth={2} strokeLinecap="round" />
    <circle cx={x} cy={y} r={5} fill="#fff" />
  </g>;
};

// ── drive · a huge mint window on a StepPair (others lead, Bybit follows "40 ms" later); a thin truck outline drives through on "truck".
const SPX = 960, SPY = 470, SPW = 1200, SPAT = 0.2, SPLAG = 560; const SXJ = SPX - SPW / 2 + SPW * SPAT; // window from SXJ+10 to SXJ+10+SPLAG
export const Truck: React.FC<{ t: number; bTruck: number; bWin: number }> = ({ t, bTruck, bWin }) => {
  const tx = lerp(220, 1700, rp(t, bTruck - 0.2, 1.6, EIO)); const on = rp(t, bTruck - 0.3, 0.3);
  return <Svg>
    <StepPair x={SPX} y={SPY} w={SPW} h={240} t={t} e={0.3 + 0.7 * rp(t, 0, 0.5, EIO)} at={SPAT} lag={SPLAG} leader="others" follower="Bybit" />
    {/* hand-off: the "eternity" pill rides up and out; road dashes stream under the window (idle) */}
    <g opacity={1 - rp(t, 0.6, 0.5)} transform={`translate(0,${-40 * rp(t, 0.2, 0.8, EIO)})`}><Pill x={960} y={150} s="eternity" size={38} /></g>
    <g opacity={0.5 * rp(t, 0, 0.4)}>{Array.from({ length: 16 }, (_, k) => { const x = 240 + ((k * 100 - t * 240) % 1600 + 1600) % 1600; return <line key={k} x1={x} x2={x + 44} y1={SPY + 205} y2={SPY + 205} stroke={W(0.6)} strokeWidth={2} />; })}</g>
    <g opacity={rp(t, 0.1, 0.3)}>{dr(`M${SXJ + 10},${SPY - 190} L${SXJ + 10},${SPY - 206} L${SXJ + 10 + SPLAG},${SPY - 206} L${SXJ + 10 + SPLAG},${SPY - 190}`, rp(t, 0.1, 0.5), POS, 2.2)}
      <Lb x={SXJ + 10 + SPLAG / 2} y={SPY - 226} s={LATE} size={46} c={POS} w={400} /></g>
    <g opacity={on} transform={`translate(${tx},${SPY + 20})`}>
      <rect x={-90} y={-60} width={120} height={64} rx={4} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={2} />
      <path d="M30,4 L30,-40 L62,-40 L80,-16 L80,4 Z" fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={2} strokeLinejoin="round" />
      <circle cx={-56} cy={8} r={12} fill="rgba(4,9,13,0.9)" stroke="#fff" strokeWidth={2} /><circle cx={56} cy={8} r={12} fill="rgba(4,9,13,0.9)" stroke="#fff" strokeWidth={2} />
    </g>
    {t >= bWin && <Pulse x={SXJ + 10 + SPLAG / 2} y={SPY} t={t} at={bWin} c={POS} R={420} n={2} />}
  </Svg>;
};

// ── real · SCRATCH at 0: the window shakes, a coral strike crosses it, a coral "?".
export const Real: React.FC<{ t: number }> = ({ t }) => {
  const sx = shake(t, 0, 20); const mx = SXJ + 10 + SPLAG / 2;
  return <Svg>
    <g transform={`translate(${sx},0)`}><StepPair x={SPX} y={SPY} w={SPW} h={240} t={t} e={1} at={SPAT} lag={SPLAG} leader="others" follower="Bybit" eat={rp(t, 0, 0.5)} /></g>
    <Strike x0={mx - 300} y0={SPY + 150} x1={mx + 300} y1={SPY - 150} e={rp(t, 0.02, 0.25)} sw={5} />
    <QMark t={t} at={0.15} x={mx} y={SPY - 20} size={220} fs={false} color={NEG} />
  </Svg>;
};

// ── live · two clocks: Bybit's (left, a coral "rec" dot on "recorded") and MY clock (right, on "own"); a referee link + pill on "referee".
const Dial: React.FC<{ x: number; y: number; r: number; t: number; ph?: number; c?: string; o?: number; rate?: number }> = ({ x, y, r, t, ph = 0, c = "#fff", o = 1, rate = 1.4 }) => {
  const a = -Math.PI / 2 + t * rate + ph;
  return <g opacity={o}>
    <TickRing x={x} y={y} r={r} t={t} n={60} major={5} c={W(0.5)} spin={0} />
    <circle cx={x} cy={y} r={r - 20} fill="none" stroke={W(0.15)} />
    <line x1={x} y1={y} x2={x + Math.cos(a) * (r - 26)} y2={y + Math.sin(a) * (r - 26)} stroke={c} strokeWidth={2.4} strokeLinecap="round" />
    <circle cx={x} cy={y} r={5} fill={c} />
  </g>;
};
export const Clocks: React.FC<{ t: number; bRec: number; bOwn: number; bRef: number }> = ({ t, bRec, bOwn, bRef }) => {
  const own = rp(t, bOwn - 0.2, 0.5); const ref = rp(t, bRef, 0.5);
  return <Svg>
    <Dial x={560} y={450} r={180} t={t} o={rp(t, 0, 0.5)} />
    <Lb x={560} y={720} s="Bybit" size={36} c="#fff" />
    <g opacity={rp(t, bRec, 0.3)}><circle cx={680} cy={250} r={10} fill={NEG} opacity={0.55 + 0.45 * Math.sin(t * 6)} /><Lb x={700} y={260} s="live" size={30} c={NEG} a="start" /></g>
    {/* stream of live trades (neutral ticks) flowing into Bybit's clock from "recorded" */}
    <g opacity={rp(t, bRec - 0.2, 0.4)}>{Array.from({ length: 12 }, (_, k) => { const u = ((t * 0.9 + k / 12) % 1); const x = lerp(90, 370, u);
      return <line key={k} x1={x} x2={x} y1={450 - 14} y2={450 + 14} stroke={NEG} strokeOpacity={0.8 * Math.sin(u * Math.PI)} strokeWidth={2} />; })}
      <line x1={90} x2={370} y1={450} y2={450} stroke={W(0.25)} strokeDasharray="2 6" /></g>
    {/* the second clock is already there as a dim ghost, then lights mint on "own" */}
    <Dial x={1360} y={450} r={180} t={t} c={own > 0.5 ? POS : W(0.6)} o={Math.max(0.4 * rp(t, 0.15, 0.5), own)} />
    <g opacity={own}><Lb x={1360} y={720} s="my clock" size={36} c={POS} /></g>
    {t >= bOwn && <Rings x={1360} y={450} t={t} at={bOwn} c={POS} R={300} n={2} />}
    <g opacity={ref}>{dr("M760,450 L1160,450", ref, W(0.6), 1.6, { strokeDasharray: "3 7" })}<Pill x={960} y={452} s="referee" size={32} /></g>
  </Svg>;
};

// ── sooner · two arrival rows from a common "timestamp" line: others arrive late (white), Bybit 30–40 ms sooner (coral band) — bracket on
//            "thirty … milliseconds", pill on "sooner", "timestamp" label on "timestamp", the others' row pulses on "everyone".
export const Sooner: React.FC<{ t: number; b30: number; bMs: number; bSooner: number; bStamp: number; bElse: number }> = ({ t, b30, bMs, bSooner, bStamp, bElse }) => {
  const x0 = 520, xo = 1400, xb0 = 1000, xb1 = 1100; const yo = 360, yb = 580;
  const br = rp(t, b30, bMs - b30 + 0.3, EIO);
  return <Svg>
    <line x1={x0} x2={x0} y1={240} y2={700} stroke={C.peach} strokeWidth={2} strokeDasharray="4 6" opacity={rp(t, 0, 0.4)} />
    <g opacity={rp(t, bStamp, 0.3)}><Pill x={x0} y={210} s="timestamp" size={32} /></g>
    <Lb x={x0 - 30} y={yo + 10} s="others" size={32} c={W(0.85)} a="end" />
    <Lb x={x0 - 30} y={yb + 10} s="Bybit" size={32} c={NEG} a="end" />
    <Arrow x0={x0} y0={yo} x1={xo} y1={yo} e={0.15 + 0.85 * rp(t, 0, 0.8, EIO)} c="#fff" sw={2.2} />
    <Arrow x0={x0} y0={yb} x1={xb0} y1={yb} e={0.15 + 0.85 * rp(t, 0.1, 0.6, EIO)} c={NEG} sw={2.4} />
    <rect x={xb0} y={yb - 30} width={(xb1 - xb0) * rp(t, 1.0, 0.4)} height={60} fill={NEG} fillOpacity={0.1} stroke={NEG} strokeOpacity={0.5} strokeDasharray="3 5" />
    <line x1={xo} x2={xo} y1={yo - 30} y2={yb + 60} stroke={W(0.35)} strokeDasharray="2 6" opacity={rp(t, 1.2, 0.4)} />
    {dr(`M${xb0},${yb + 70} L${xb0},${yb + 86} L${xo},${yb + 86} L${xo},${yb + 70}`, br, C.peach, 2.4)}
    <g opacity={rp(t, bMs, 0.3)}><Big x={(xb0 + xo) / 2} y={yb + 180} s={`${SRC.bybitSooner[0]}–${SRC.bybitSooner[1]} ms`} size={96} c={C.peach} /></g>
    <g opacity={rp(t, bSooner, 0.3)}><Pill x={(xb0 + xo) / 2} y={yb + 250} s="sooner" size={32} /></g>
    {t >= bElse && <Pulse x={xo} y={yo} t={t} at={bElse} c="#fff" R={200} n={2} />}
    {/* hand-off from "live": my clock (the referee) keeps ticking at the right */}
    <g opacity={rp(t, 0, 0.4)} transform={`translate(${40 * (1 - rp(t, 0, 0.6, EIO))},0)`}>
      <Dial x={1690} y={560} r={100} t={t + 4} c={POS} />
      <Lb x={1690} y={720} s="my clock" size={30} c={POS} />
    </g>
    {/* idle: packets keep flowing along both rows (others white, Bybit coral) */}
    {[0, 1, 2].map((k) => { const u = (t * 0.55 + k / 3) % 1; return <g key={k} opacity={rp(t, 1.2, 0.4)}>
      <circle cx={lerp(x0, xo, u)} cy={yo} r={5} fill="#fff" opacity={Math.sin(u * Math.PI)} />
      <circle cx={lerp(x0, xb0, u)} cy={yb} r={5} fill={NEG} opacity={Math.sin(u * Math.PI)} /></g>; })}
    {t >= 1.3 && <Pulse x={xb0} y={yb} t={t} at={1.3} c={NEG} R={160} n={2} />}
  </Svg>;
};

// ── ten · on my clock the dial rewinds 40 → ≈ 10 ms ("shrinks" → "ten"); the 40-ms arc stays as a dashed ghost.
export const Shrink: React.FC<{ t: number; bShrink: number; bTen: number }> = ({ t, bShrink, bTen }) => {
  const v = lerp(SRC.bybitArchive, SRC.bybitOwn, rp(t, bShrink, Math.max(0.4, bTen - bShrink), EIO)); const landed = t >= bTen;
  return <Svg>
    <MsDialS t={t} x={960} y={420} r={230} v={v} max={50} c={POS} ghost={SRC.bybitArchive} />
    <g opacity={1 - rp(t, bTen - 0.3, 0.3)}><Big x={960} y={790} s={LATE} size={110} c={W(0.8)} /></g>
    <g opacity={rp(t, bTen, 0.3)} transform={`translate(960,790) scale(${landed ? 0.9 + 0.1 * slam(t, bTen) : 1})`}><Big x={0} y={0} s={`≈ ${SRC.bybitOwn} ms`} size={110} c={POS} /></g>
    <Lb x={960} y={110} s="my clock" size={34} c={POS} />
    <g opacity={0.6}><Lb x={960 + Math.cos(-Math.PI / 2 + 0.8 * Math.PI * 2) * 290} y={420 + Math.sin(-Math.PI / 2 + 0.8 * Math.PI * 2) * 290} s="archive" size={30} c={NEG} /></g>
    {landed && <Rings x={960} y={420} t={t} at={bTen} c={POS} R={360} n={2} />}
    {/* left: the archive's view (3 rows, each move arriving late, coral) dims as the lag shrinks */}
    <g opacity={(0.9 - 0.45 * rp(t, bShrink, 1, EIO)) * rp(t, 0, 0.4)} transform={`translate(${-50 * (1 - rp(t, 0, 0.6, EIO))},0)`}>
      {[0, 1, 2].map((i) => { const y = 340 + i * 70, xd = 190 + i * 40; const lw = 130 * (1 - 0.75 * rp(t, bShrink + i * 0.1, Math.max(0.5, bTen - bShrink), EIO));
        return <g key={i}><line x1={120} x2={560} y1={y} y2={y} stroke={W(0.3)} strokeDasharray="2 8" />
          <circle cx={xd} cy={y} r={6} fill="#fff" /><line x1={xd + 8} x2={xd + 8 + lw} y1={y} y2={y} stroke={NEG} strokeWidth={2} /><circle cx={xd + 8 + lw} cy={y} r={6} fill={NEG} /></g>; })}
      <Pill x={340} y={270} s="archive" size={30} />
    </g>
    {/* right: the measured offset that does the shrinking */}
    <g opacity={rp(t, 0.2, 0.4)} transform={`translate(${50 * (1 - rp(t, 0.2, 0.6, EIO))},0)`}>
      <Lb x={1560} y={400} s={`${SRC.bybitSooner[0]}–${SRC.bybitSooner[1]} ms`} size={48} c={C.peach} />
      <Pill x={1560} y={460} s="sooner" size={30} />
      <Arrow x0={1440} y0={430} x1={1250} y1={430} e={rp(t, bShrink - 0.2, 0.6, EIO)} c={C.peach} sw={2.2} />
    </g>
  </Svg>;
};

// ── clock · two dials out of phase + their Lissajous figure (x = sin θ, y = sin(θ + φ)): φ opens from 0 (a line = in sync) to an ellipse;
//            "TIMESTAMP ARTEFACT" stamp slams on "clock".
export const Phase: React.FC<{ t: number; bStamps: number; bClock: number }> = ({ t, bStamps, bClock }) => {
  const phi = 1.1 * rp(t, 0.2, 1.8, EIO); const th = t * 1.6; const cx = 960, cy = 430, A = 190;
  const lis = Array.from({ length: 121 }, (_, i) => { const u = (i / 120) * Math.PI * 2; return [cx + A * Math.sin(u), cy - A * Math.sin(u + phi)] as const; });
  const px = cx + A * Math.sin(th), py = cy - A * Math.sin(th + phi); const st = rp(t, bClock - 0.05, 0.2);
  return <Svg>
    <Dial x={400} y={430} r={140} t={t} rate={1.6} ph={0} c={NEG} />
    <Dial x={1520} y={430} r={140} t={t} rate={1.6} ph={phi} c="#fff" />
    <g opacity={rp(t, bStamps, 0.3)}><Lb x={400} y={640} s="Bybit" size={32} c={NEG} /><Lb x={1520} y={640} s="others" size={32} c="#fff" /></g>
    <line x1={cx - A - 30} x2={cx + A + 30} y1={cy} y2={cy} stroke={W(0.2)} strokeDasharray="2 7" /><line x1={cx} x2={cx} y1={cy - A - 30} y2={cy + A + 30} stroke={W(0.2)} strokeDasharray="2 7" />
    <Glow d={path(lis)} c={C.peach} sw={2.2} />
    <circle cx={px} cy={py} r={7} fill="#fff" />
    <line x1={px} x2={px} y1={py} y2={cy + A + 30} stroke={NEG} strokeOpacity={0.35} strokeDasharray="2 5" /><line x1={px} x2={cx + A + 30} y1={py} y2={py} stroke={W(0.3)} strokeDasharray="2 5" />
    {st > 0 && <g opacity={st} transform={`translate(${cx},770) rotate(-5) scale(${0.9 + 0.1 * slam(t, bClock)})`}>
      <rect x={-330} y={-52} width={660} height={92} rx={10} fill="rgba(4,9,13,0.75)" stroke={NEG} strokeWidth={3} />
      <rect x={-342} y={-64} width={684} height={116} rx={14} fill="none" stroke={NEG} strokeOpacity={0.4} strokeWidth={1.4} />
      <Lb x={0} y={10} s="TIMESTAMP ARTEFACT" size={48} c={NEG} w={500} />
    </g>}
    {t >= bClock && <Rings x={cx} y={770} t={t} at={bClock} c={NEG} R={420} n={2} />}
  </Svg>;
};

// ── fund · a thin pitch-deck outline (rising line inside, unlabelled) draws; "fund" pill on "pitching"; struck coral on "fund … now".
const DECK = (() => { const R = rng(9); let w = 0; return Array.from({ length: 40 }, (_, i) => { w = w * 0.7 + (R() - 0.4) * 10; return [720 + i * 13, 600 - i * 6 - w] as const; }); })();
export const Deck: React.FC<{ t: number; bArch: number; bPitch: number; bFund: number }> = ({ t, bArch, bPitch, bFund }) => {
  const e = rp(t, 0, 0.6, EIO); const fl = rp(t, bArch, 0.9, EIO);
  return <Svg>
    {/* left: the archive (rows with late coral moves) feeds the deck on "archive"; right: audience dots light on "you" */}
    <g opacity={rp(t, 0, 0.4)} transform={`translate(${-50 * (1 - rp(t, 0, 0.6, EIO))},0)`}>
      {[0, 1, 2, 3].map((i) => { const y = 340 + i * 62, xd = 160 + ((i * 53) % 120); return <g key={i}>
        <line x1={110} x2={520} y1={y} y2={y} stroke={W(0.3)} strokeDasharray="2 8" />
        <circle cx={xd} cy={y} r={6} fill="#fff" /><line x1={xd + 8} x2={xd + 130} y1={y} y2={y} stroke={NEG} strokeWidth={2} /><circle cx={xd + 130} cy={y} r={6} fill={NEG} /></g>; })}
      <Pill x={315} y={270} s="archive" size={30} o={0.5 + 0.5 * rp(t, bArch - 0.1, 0.3)} />
    </g>
    {fl > 0 && <Arrow x0={540} y0={430} x1={630} y1={430} e={fl} c={C.peach} sw={2.2} />}
    {fl > 0 && fl < 1 && <circle cx={lerp(540, 630, fl)} cy={430} r={7} fill={C.peach} />}
    <g opacity={rp(t, bPitch - 0.1, 0.4)}>{Array.from({ length: 12 }, (_, k) => { const x = 1420 + (k % 4) * 70, y = 380 + Math.floor(k / 4) * 70; const on = rp(t, bPitch + k * 0.05, 0.3);
      return <circle key={k} cx={x} cy={y + 4 * Math.sin(t * 2 + k)} r={10} fill={on > 0.5 ? W(0.5) : "none"} stroke="#fff" strokeOpacity={0.7} strokeWidth={1.6} />; })}</g>
    {dr("M640,260 L1280,260 L1280,660 L640,660 Z", e, "#fff", 2.2)}
    {dr("M960,660 L960,740 M880,740 L1040,740", e, W(0.6), 1.6)}
    <Glow d={path(DECK)} c={POS} sw={2.2} e={rp(t, 0.6, 1.0, EIO)} />
    {[0, 1, 2].map((k) => <line key={k} x1={1290 - 210} x2={1290 - 210 + 120 - k * 30} y1={320 + k * 34} y2={320 + k * 34} stroke={W(0.4)} strokeWidth={3} strokeLinecap="round" opacity={rp(t, 0.8 + k * 0.1, 0.3)} />)}
    <g opacity={rp(t, bPitch, 0.35)}><Pill x={960} y={200} s="fund" size={38} /></g>
    <g opacity={rp(t, 0.9, 0.4)}><Lb x={700} y={330} s={LATE} size={46} c={POS} a="start" /></g>
    <Strike x0={600} y0={700} x1={1320} y1={220} e={rp(t, bFund + 0.25, 0.35)} sw={6} />
    {t >= bFund + 0.4 && <Rings x={960} y={460} t={t} at={bFund + 0.4} c={NEG} R={380} n={2} />}
  </Svg>;
};

// ── out · the 4-venue ring (Binance spot · Binance perp = GOLD, OKX white, Bybit); Bybit struck + fades on "out" → a 3-venue triangle;
//          a small latency-chart outline with 3 unlabelled bars on "latency".
export const Out: React.FC<{ t: number; bOut: number; bChart: number }> = ({ t, bOut, bChart }) => {
  const cx = 820, cy = 460, R = 250; const V = [{ s: "Binance spot", c: GOLD, a: -Math.PI / 2 }, { s: "Binance perp", c: GOLD, a: 0 }, { s: "OKX", c: "#fff", a: Math.PI / 2 }, { s: "Bybit", c: NEG, a: Math.PI }];
  const P = V.map((v) => [cx + Math.cos(v.a) * R, cy + Math.sin(v.a) * R] as const); const out = rp(t, bOut, 0.5);
  const quad = path([...P, P[0]]); const tri = path([P[0], P[1], P[2], P[0]]); const ch = rp(t, bChart, 0.6, EIO);
  return <Svg>
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.18)} strokeDasharray="1 7" />
    <g opacity={1 - out}><Glow d={quad} c={W(0.6)} sw={1.6} e={rp(t, 0, 0.8)} /></g>
    {out > 0 && <Glow d={tri} c={POS} sw={2.2} e={out} />}
    {V.map((v, i) => { const [x, y] = P[i]; const isB = i === 3; const o = isB ? 1 - 0.6 * out : 1; const lx = x + (i === 1 ? 40 : i === 3 ? -72 : 0), ly = y + (i === 0 ? -40 : i === 2 ? 60 : 10);
      return <g key={v.s} opacity={o}>
        <circle cx={x} cy={y} r={20} fill="none" stroke={v.c} strokeWidth={1.4} strokeOpacity={0.5} /><circle cx={x} cy={y} r={9} fill={v.c} />
        <Lb x={lx} y={ly} s={v.s} size={32} c={v.c} a={i === 1 ? "start" : i === 3 ? "end" : "middle"} />
      </g>; })}
    <XMark x={P[3][0]} y={P[3][1]} s={34} e={rp(t, bOut, 0.4)} c={NEG} sw={5} />
    {t >= bOut && <Rings x={P[3][0]} y={P[3][1]} t={t} at={bOut} c={NEG} R={220} n={2} />}
    {<g opacity={0.4 + 0.6 * ch}>
      {dr("M1360,640 L1720,640 M1360,640 L1360,360", Math.max(rp(t, 0.1, 0.6, EIO), ch), W(0.55), 1.4)}
      {[GOLD, GOLD, "#fff", NEG].map((c, k) => { const h = [170, 210, 140, 190][k] * (k === 3 ? 1 - ch : 0.25 + 0.75 * ch) * rp(t, 0.2, 0.6, EIO); if (h <= 0.5) return null; return <rect key={k} x={1390 + k * 82} y={640 - h} width={46} height={h} fill="none" stroke={c} strokeWidth={1.8} strokeDasharray="4 5" />; })}
      <Lb x={1540} y={690} s="latency" size={28} c={W(0.7)} />
    </g>}
  </Svg>;
};

// ── not + maps · a magnifier over a clock (✕ on "clock"), then it slides onto a dotted lat/long globe and finds two nodes close together on "map";
//                 the act-end "?" rises at the side.
export const Lens: React.FC<{ t: number; x: number; y: number; r?: number; o?: number }> = ({ t, x, y, r = 120, o = 1 }) => <g opacity={o}>
  <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.35)" stroke="#fff" strokeWidth={2.6} />
  <circle cx={x} cy={y} r={r + 12} fill="none" stroke="#fff" strokeOpacity={0.14} strokeWidth={12} />
  <line x1={x + r * 0.72} y1={y + r * 0.72} x2={x + r * 0.72 + 80} y2={y + r * 0.72 + 80} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
  <circle cx={x} cy={y} r={r - 10 + 3 * Math.sin(t * 3)} fill="none" stroke="#fff" strokeOpacity={0.1} />
</g>;
const Globe: React.FC<{ t: number; x: number; y: number; R: number; e: number }> = ({ t, x, y, R, e }) => <g opacity={e}>
  <circle cx={x} cy={y} r={R} fill="none" stroke={W(0.55)} strokeWidth={1.6} />
  {Array.from({ length: 6 }, (_, k) => { const ph = (k / 6) * Math.PI + t * 0.25; const rx = R * Math.abs(Math.cos(ph)); return <ellipse key={k} cx={x} cy={y} rx={rx} ry={R} fill="none" stroke={W(0.45)} strokeWidth={1.4} strokeDasharray="1 5" />; })}
  {[-0.66, -0.33, 0, 0.33, 0.66].map((f, k) => <ellipse key={`p${k}`} cx={x} cy={y + f * R} rx={R * Math.sqrt(1 - f * f)} ry={R * 0.08 * Math.sqrt(1 - f * f)} fill="none" stroke={W(0.45)} strokeWidth={1.4} strokeDasharray="1 5" />)}
</g>;
export const NotClock: React.FC<{ t: number; bWin: number; bClock: number }> = ({ t, bWin, bClock }) => <Svg>
  {/* hand-off from "out": the 3-venue triangle shrinks into the left margin */}
  <g opacity={0.5 * rp(t, 0, 0.2)} transform={`translate(${lerp(820, 300, rp(t, 0, 0.45, EIO))},460) scale(${lerp(1, 0.45, rp(t, 0, 0.45, EIO))})`}>
    <Glow d={path([[0, -250], [250, 0], [0, 250], [0, -250]])} c={POS} sw={2.6} />
    {[[0, -250, GOLD], [250, 0, GOLD], [0, 250, "#fff"]].map(([x, y, c], k) => <circle key={k} cx={x as number} cy={y as number} r={14} fill={c as string} />)}
  </g>
  <Dial x={760} y={460} r={110} t={t} c={NEG} />
  <Lens t={t} x={760} y={460} r={150} />
  <XMark x={760} y={460} s={60} e={rp(t, bClock, 0.4)} c={NEG} sw={5} />
  {t >= bClock && <Rings x={760} y={460} t={t} at={bClock} c={NEG} R={240} n={2} />}
  <Pill x={760} y={240} s="the real window" bg={POS} size={32} o={rp(t, bWin - 0.1, 0.3)} />
  <g opacity={0.6 * rp(t, 0.1, 0.6)}><Globe t={t} x={1420} y={460} R={230} e={1} /></g>
  {dr("M930,460 Q1100,330 1250,400", rp(t, bClock + 0.2, 0.7, EIO), C.peach, 2, { strokeDasharray: "4 8" })}
</Svg>;
export const MapFind: React.FC<{ t: number; bMap: number }> = ({ t, bMap }) => {
  const gx = 1020, gy = 470, R = 300; const tx = gx + 120, ty = gy - 90; const mv = rp(t, 0, Math.max(0.5, bMap - 0.1), EIO); const lx = lerp(560, tx, mv), ly = lerp(460, ty, mv);
  const hit = rp(t, bMap, 0.4);
  return <Svg>
    <Globe t={t} x={gx} y={gy} R={R} e={rp(t, 0, 0.5)} />
    <g opacity={hit}><circle cx={tx - 22} cy={ty + 6} r={9} fill="#fff" /><circle cx={tx + 22} cy={ty - 6} r={9} fill={GOLD} />
      <path d={`M${tx - 22},${ty + 6} Q${tx},${ty - 26} ${tx + 22},${ty - 6}`} fill="none" stroke={NEG} strokeWidth={2} /></g>
    <Lens t={t} x={lx} y={ly} r={110} />
    {t >= bMap && <Pulse x={tx} y={ty} t={t} at={bMap} c={C.peach} R={260} n={3} />}
    <Pill x={tx} y={ty - 70} s="map" bg={POS} size={34} o={rp(t, bMap - 0.1, 0.3)} />
    {/* the ✕'d clock left behind, dim */}
    <g opacity={0.4 * (1 - rp(t, 0.2, 1.2))}><Dial x={420} y={460} r={80} t={t} c={NEG} /><XMark x={420} y={460} s={44} e={1} c={NEG} sw={4} /></g>
    <QMark t={t} at={0.2} x={1660} y={420} size={180} fs={false} />
  </Svg>;
};

/** Persistent rail for act 08 (t = ACT time; b* = act times of real, live, shrinks, ten): the Bybit clock chip, a mini lag dial (40 → ≈ 10 ms on "ten")
 *  and the hero StepPair ghost (others → Bybit) whose window = the lag: it draws in, is eaten coral on "real", recovers, then shrinks with the dial. */
export const Rail08: React.FC<{ t: number; bForty: number; bReal: number; bLive: number; bShrink: number; bTen: number }> = ({ t, bForty, bReal, bLive, bShrink, bTen }) => {
  const v = lerp(SRC.bybitArchive, SRC.bybitOwn, rp(t, bShrink, Math.max(0.4, bTen - bShrink), EIO)); const lt = t >= bTen - 0.2;
  const eat = rp(t, bReal, 0.5) * (1 - rp(t, bLive, 0.8));
  return <Svg><g opacity={0.55}>
    <TickRing x={120} y={92} r={28} t={t} n={12} major={3} c={NEG} spin={0} />
    <line x1={120} y1={92} x2={120 + Math.cos(t * 1.5) * 22} y2={92 + Math.sin(t * 1.5) * 22} stroke={NEG} strokeWidth={2} strokeLinecap="round" />
    <Lb x={168} y={102} s="Bybit" size={28} c={W(0.8)} a="start" />
    <MsDialS t={t} x={330} y={92} r={30} v={v * rp(t, bForty - 0.2, 0.8, EIO)} max={50} c={lt ? POS : NEG} />
    <Lb x={396} y={102} s={lt ? `≈ ${SRC.bybitOwn} ms` : LATE} size={28} c={lt ? POS : NEG} a="start" o={rp(t, bForty + 0.3, 0.3)} />
  </g>
  <StepPair x={1560} y={110} w={440} h={56} t={t} e={rp(t, 0.1, 1, EIO)} at={0.25} lag={v * 4.5 * (0.3 + 0.7 * rp(t, bForty - 0.2, 0.8, EIO))} eat={eat} labels={false} o={0.5} /></Svg>;
};
