// WIN90 v1 · 04_test — ROUND 2: the test. Nasdaq-100 futures, 1-minute, Jan 2020 → Oct 5, 2026, 2,387,332 candles · anti-lookahead (a pivot is tradable only after its
// 10 right candles close = "10 minutes later") · rules (first touch only, one position, roll days skipped, stop + target in the same minute = LOSS) ·
// 97,169 trades · WinDial 81.3 % coral under the gold 83.3 → "below break-even", "before fees" · money TO SCALE: −$120,010 + −$129,587 = −$249,597 ·
// 7 year slots 2020…2026 (equal dashed outlines, NO per-year number) + "worst so far" · Brazil 97 % / Taiwan < 1 % study cards · hook coin + "?".
// Every printed number comes from SRC / the narration. Candle glyphs, the pivot's 21 slots, the lattice and dot grids are schematic (no prices, no values).
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, LILAC, POS, NEG, TEAL, C, display, Pulse, Link, TickRing, count, fmtN, arc, rng, GA, Bracket, money, pc, MINUS } from "../motifs";
import { Ladder, QMark } from "../story";
import { LogoAt } from "../../gpt2/media";
import { Ck, Stamp, PillS, LbS, Halo } from "../../knew/figs/03";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { spr, on, gl, CommentCard } from "./06";
import { SRC } from "../data";

const D = SRC.data, T = SRC.test;

/** Thin-line artifact card (source title + one sub line) that slides in from the right at `at`. */
export const ArtCard: React.FC<{ x: number; y: number; w?: number; title: string; sub: string; t: number; at: number; c?: string; o?: number }> = ({ x, y, w = 720, title, sub, t, at, c = W(0.6), o = 1 }) => {
  const e = rp(t, at, 0.55, EZ); if (e <= 0) return null; const h = 150;
  return <g opacity={o * c01(e * 2)} transform={`translate(${x + (1 - e) * 200},${y + Math.sin(t * 1.3 + x) * 3})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill="rgba(4,9,13,0.62)" stroke={c} strokeWidth={2} />
    <line x1={-w / 2 + 30} x2={-w / 2 + 30} y1={-h / 2 + 28} y2={h / 2 - 28} stroke={c} strokeWidth={3} />
    <text x={-w / 2 + 60} y={-12} fill="#fff" fontFamily={display} fontSize={34} fontWeight={400}>{title}</text>
    <text x={-w / 2 + 60} y={40} fill={W(0.7)} fontFamily={display} fontSize={30} opacity={rp(t, at + 0.25, 0.35)}>{sub}</text>
  </g>;
};

/** One schematic candle glyph (no price): body between yo/yc, wick yh..yl. */
const Cdl: React.FC<{ x: number; yh: number; yl: number; yo: number; yc: number; c?: string; w?: number; o?: number }> = ({ x, yh, yl, yo, yc, c = W(0.8), w = 22, o = 1 }) =>
  <g opacity={o}><line x1={x} x2={x} y1={yh} y2={yl} stroke={c} strokeWidth={2} />
    <rect x={x - w / 2} y={Math.min(yo, yc)} width={w} height={Math.max(3, Math.abs(yo - yc))} fill={c} fillOpacity={0.2} stroke={c} strokeWidth={2} /></g>;

/** WinDial variant (copied from motifs WinDial): before `at` the centre shows a "?" instead of "0.0%"; optional coral gap arc between v and be (`gap` 0..1). */
export const WinDialQ: React.FC<{ t: number; x?: number; y?: number; r?: number; v: number; at: number; d?: number; be?: number; col?: string; dec?: number; e?: number; o?: number; big?: number; gap?: number }> =
  ({ t, x = 960, y = 470, r = 250, v, at, d = 1.2, be = 83.3, col, dec = 1, e = 1, o = 1, big = 150, gap = 0 }) => {
  const cur = t < at ? 0 : count(t, at, d, v); const c = col ?? (v >= be ? POS : NEG); const P = (f: number, rr: number) => [x + Math.sin(f * 2 * Math.PI) * rr, y - Math.cos(f * 2 * Math.PI) * rr] as const;
  const bt = P(be / 100, r + 30), bt2 = P(be / 100, r - 30), bl = P(be / 100, r + 78);
  return <g opacity={o * c01(e * 2)}>
    <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.45)" stroke={W(0.18)} strokeWidth={1.4} />
    {Array.from({ length: 100 }, (_, i) => { const a = P(i / 100, r - 8), b = P(i / 100, r - (i % 10 ? 20 : 36)); return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={i < cur ? c : W(i % 10 ? 0.22 : 0.5)} strokeWidth={i % 10 ? 1.3 : 2.2} opacity={c01(e * 100 / 40 - i / 40)} />; })}
    {cur > 0.05 && <g><path d={arc(x, y, r * 0.82, 0, Math.min(0.9999, cur / 100))} fill="none" stroke={c} strokeWidth={4} strokeLinecap="round" />
      <path d={arc(x, y, r * 0.82, 0, Math.min(0.9999, cur / 100))} fill="none" stroke={c} strokeOpacity={0.14} strokeWidth={18} /></g>}
    {gap > 0 && <path d={arc(x, y, r * 0.82, v / 100, v / 100 + (be - v) / 100 * gap)} fill="none" stroke={NEG} strokeWidth={22} strokeOpacity={0.55} />}
    <line x1={bt[0]} y1={bt[1]} x2={bt2[0]} y2={bt2[1]} stroke={GOLD} strokeWidth={5} strokeLinecap="round" />
    <text x={bl[0]} y={bl[1] + 10} textAnchor="end" fill={GOLD} fontFamily={display} fontSize={30}>{`break-even ${be}%`}</text>
    {t < at ? <text x={x} y={y + big * 0.34} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={big} fontWeight={300} opacity={0.6 + 0.25 * Math.sin(t * 3)}>?</text>
      : <text x={x} y={y + big * 0.34} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={big} fontWeight={300} letterSpacing="-0.03em">{`${cur.toFixed(dec)}%`}</text>}
  </g>;
};

// ═════════ s2 · BIG REVEAL: the ladder lights ROUND 2 (The test).
export const Round04: React.FC<{ t: number }> = ({ t }) => <>
  <Ladder t={t} step={2}>
    <g opacity={rp(t, 0.5, 0.4)}>{Array.from({ length: 12 }, (_, i) => { const ph = ((t * 0.5 + i / 12) % 1); return <rect key={i} x={1060 + ph * 740} y={880 - 30} width={10} height={30} rx={2} fill="none" stroke={W(0.5)} strokeWidth={1.4} opacity={Math.sin(ph * Math.PI)} />; })}</g>
  </Ladder>
  <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>{t < 0.9 && <Rings x={600} y={500} t={t} at={0} c={TEAL} R={420} n={3} />}</svg>
</>;

// ═════════ data · WHOOSH_DIGITAL: Nasdaq logo + "Nasdaq-100 futures" card; every DATA_STREAM: a lattice of candle glyphs streams in ("1-minute");
// from TICK: the timeline 2020 → 2026 draws, "Jan 2020" / "Oct 5, 2026"; n24 ROLL 1.2 s: "2,387,332" candles (lattice lights with it) → lands + halo + "≈ 2.4M".
// b = [futures, every, oneMinute, from, january, october, twentySix, n24, million]
export const Data04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bFu, bEv, b1m, bFr, bJa, bOc, b26, bN, bMi] = b; const v = Math.round(count(t, bN, 1.2, D.candlesExact)); const lit = v / D.candlesExact;
  const TY = 770, X0 = 220, X1 = 1700; const tl = rp(t, bFr, 0.9, EIO); const yrs = T.years;
  const COLS = 46, ROWS = 4;
  return <>
    <Svg>
      <TickRing x={960} y={500} r={470} t={t} n={160} major={10} o={0.18} spin={2} />
      {t < 0.8 && <Rings x={960} y={200} t={t} at={0} c="#fff" R={600} n={2} />}
      <PillS x={960} y={250} s="Nasdaq-100 futures" size={44} k={spr(t, Math.min(bFu, 0.3))} t={t} />
      {/* candle lattice (decorative glyph grid, identical glyphs — not data) */}
      <g opacity={rp(t, bEv, 0.4)}>
        {Array.from({ length: COLS * ROWS }, (_, i) => { const col = i % COLS, row = Math.floor(i / COLS); const ph = ((t - bEv) * 0.12 + col / COLS) % 1; const x = 120 + ph * 1680; const y = 350 + row * 44;
          const idx = (col * ROWS + row) / (COLS * ROWS); const on2 = t >= bN && idx < lit; const ap = rp(t, bEv + col * 0.02, 0.3);
          return <g key={i} opacity={ap * (0.25 + 0.75 * Math.sin(ph * Math.PI))}><line x1={x} x2={x} y1={y - 16} y2={y + 16} stroke={on2 ? POS : W(0.5)} strokeWidth={1.4} />
            <rect x={x - 5} y={y - 8 + (row % 2) * 4} width={10} height={12} fill="none" stroke={on2 ? POS : W(0.5)} strokeWidth={1.4} /></g>; })}
      </g>
      <PillS x={300} y={330} s="1-minute" size={36} bg={POS} k={spr(t, b1m)} t={t} />
      {/* timeline */}
      <line x1={X0} x2={lerp(X0, X1, tl)} y1={TY} y2={TY} stroke="#fff" strokeWidth={2.6} />
      {yrs.map((y, i) => { const x = lerp(X0, X1, i / 6); const e = c01(tl * 7 - i); return <g key={y} opacity={e}><line x1={x} x2={x} y1={TY - 14} y2={TY + 14} stroke={W(0.7)} strokeWidth={2} />
        <text x={x} y={TY + 52} textAnchor="middle" fill={W(0.6)} fontFamily={display} fontSize={28}>{y}</text></g>; })}
      <PillS x={X0 + 40} y={TY - 60} s={D.from} size={34} k={spr(t, bJa)} t={t} />
      <PillS x={X1 - 60} y={TY - 60} s={D.to} size={34} k={spr(t, bOc)} t={t} />
      {t >= b26 && <circle cx={X1} cy={TY} r={10 + 3 * Math.sin(t * 5)} fill={POS} />}
      {t >= bFr && tl < 1 && <circle cx={lerp(X0, X1, tl)} cy={TY} r={8} fill="#fff" />}
      {/* the counter */}
      {t >= bN - 0.05 && <g transform={`translate(960,${600}) scale(${spr(t, bN, 0.4)})`}>
        <rect x={-430} y={-125} width={860} height={160} rx={30} fill="rgba(4,9,13,0.7)" stroke="none" />
        <Big x={0} y={0} s={fmtN(v)} size={150} c={t >= bN + 1.2 ? "#fff" : W(0.85)} />
      </g>}
      {t >= bN && <Lb x={960} y={680} s="candles" size={34} c={W(0.8)} o={rp(t, bN + 0.1, 0.3)} />}
      {t >= bN + 1.2 && <Halo x={960} y={560} t={t} at={bN + 1.2} r0={440} R={140} n={3} />}
      {t >= bN + 1.2 && <Rays x={960} y={560} t={t} at={bN + 1.2} c={POS} n={20} r0={300} r1={160} />}
      <PillS x={1560} y={600} s={`≈ ${D.candles}M`} size={40} bg={POS} k={spr(t, Math.max(bMi, bN + 1.25))} t={t} />
    </Svg>
    <LogoAt slug="nasdaq" t={t} at={0} x={960} y={130} h={64} />
  </>;
};

// ═════════ peek · TENSION: 21 candle slots (schematic), the centre one highest = a pivot high (dashed level), "one detail" + a "?" lens;
// ten TICK: the 10 right candles appear one by one, each lighting a tick of a 10-tick ring ("10" counts); later CLOCK: the ring sweeps → "10 minutes later";
// trad SWITCH: a switch flips, the level turns solid mint and extends right → "tradable"; "close" → the ring closes mint.
// b = [detail, ten, tenWord, right, later, minutes, trad, level, tradable, close]
const PIV = (() => { const r = rng(9041); return Array.from({ length: 21 }, (_, i) => { const d = Math.abs(i - 10); const yh = 300 + d * 15 + (d ? 18 + r() * 40 : 0); const body = 40 + r() * 60;
  const yo = yh + 20 + r() * 30; const yc = yo + (r() > 0.5 ? body : body * 0.6); return { yh, yl: Math.max(yo, yc) + 20 + r() * 40, yo: r() > 0.5 ? yo : yc, yc: r() > 0.5 ? yc : yo }; }); })();
export const Pivot04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bDe, bTen, bTw, bRi, bLa, bMi, bTr, bLv, bTd, bCl] = b; const X = (i: number) => 280 + i * 46; const LY = PIV[10].yh;
  const nR = Math.round(c01((t - bTen) / 2.0) * 10 * (t >= bTen ? 1 : 0)); const CX = 1520, CY = 560, CR = 150;
  const sweep = rp(t, bLa, 1.8, EIO); const live = t >= bTr; const ext = rp(t, bLv, 0.6, EIO); const sw = rp(t, bTr, 0.25, EIO);
  return <Svg>
    <TickRing x={760} y={480} r={430} t={t} n={120} major={10} o={0.16} spin={-2} />
    {PIV.map((p, i) => { const right = i > 10; const e = right ? (i - 10 <= nR ? rp(t, bTen + (i - 11) * 0.2, 0.25) : 0) : rp(t, 0.05 + i * 0.03, 0.3);
      return <g key={i} transform={`translate(0,${(1 - e) * 20})`}><Cdl x={X(i)} {...p} c={i === 10 ? "#fff" : right ? W(0.85) : W(0.55)} o={e} /></g>; })}
    <circle cx={X(10)} cy={LY - 14} r={9} fill={live ? POS : "#fff"} opacity={on(t, 0.4)} />
    <line x1={X(10)} x2={lerp(X(10) + 30, 1800, live ? ext : 0)} y1={LY - 14} y2={LY - 14} stroke={live ? POS : W(0.6)} strokeWidth={live ? 3 : 2} strokeDasharray={live ? undefined : "8 8"} opacity={on(t, 0.4)} />
    {!live && <line x1={X(10)} x2={X(20) + 30} y1={LY - 14} y2={LY - 14} stroke={W(0.6)} strokeWidth={2} strokeDasharray="8 8" opacity={on(t, 0.4)} />}
    <LbS x={X(10)} y={LY - 50} s="pivot high" size={30} c="#fff" k={spr(t, 0.5)} t={t} />
    {/* the "?" lens on the pivot (peek) */}
    {t < bTen + 0.3 && <g opacity={1 - rp(t, bTen, 0.3)}><circle cx={X(10)} cy={LY + 60} r={110 + 6 * Math.sin(t * 3)} fill="none" stroke={C.peach} strokeWidth={2.4} strokeDasharray="6 8" />
      <text x={X(10) + 120} y={LY + 10} fill={C.peach} fontFamily={display} fontSize={110} fontWeight={300} opacity={rp(t, 0.1, 0.4)}>?</text></g>}
    {t < 0.8 && <Rings x={X(10)} y={LY + 60} t={t} at={0} c={C.peach} R={360} n={2} />}
    <PillS x={X(10)} y={170} s="one detail" size={38} k={spr(t, bDe)} t={t} />
    {/* bracket over the right 10 candles */}
    {t >= bRi && <g opacity={on(t, bRi)}><path d={`M${X(11) - 14},${820} V${838} H${X(20) + 14} V${820}`} fill="none" stroke={W(0.7)} strokeWidth={2} />
      <Lb x={(X(11) + X(20)) / 2} y={878} s="10 on its right" size={30} c={W(0.85)} /></g>}
    {/* 10-tick ring = 10 candles = 10 minutes */}
    <g opacity={on(t, bTen - 0.1)}>
      <TickRing x={CX} y={CY} r={CR + 30} t={t} n={60} major={6} o={0.35} spin={live ? 10 : 3} />
      {Array.from({ length: 10 }, (_, k) => { const a0 = k / 10 + 0.01, a1 = (k + 1) / 10 - 0.01; const litT = k < nR; const done = t >= bCl;
        return <path key={k} d={arc(CX, CY, CR, a0, a1)} fill="none" stroke={done ? POS : litT ? "#fff" : W(0.25)} strokeWidth={litT ? 12 : 4} strokeLinecap="round" />; })}
      {sweep > 0 && <path d={arc(CX, CY, CR - 28, 0, Math.min(0.9999, sweep))} fill="none" stroke={TEAL} strokeWidth={4} strokeLinecap="round" />}
      {sweep > 0 && (() => { const a = -Math.PI / 2 + sweep * Math.PI * 2; return <line x1={CX} y1={CY} x2={CX + Math.cos(a) * (CR - 40)} y2={CY + Math.sin(a) * (CR - 40)} stroke={TEAL} strokeWidth={3} strokeLinecap="round" />; })()}
      <Big x={CX} y={CY + 44} s={`${t < bLa ? nR : 10}`} size={130} c={t >= bCl ? POS : "#fff"} />
    </g>
    <LbS x={CX} y={CY + 230} s={t < bLa ? "candles" : "minutes later"} size={34} c={W(0.85)} k={spr(t, t < bLa ? bTen + 0.2 : bMi)} t={t} />
    {t >= bTw && t < bTw + 1 && <Halo x={CX} y={CY} t={t} at={bTw} r0={CR + 50} R={100} />}
    {t >= bLa && <Pulse x={CX} y={CY} t={t} at={bLa} c={TEAL} R={240} n={2} />}
    {/* the switch */}
    <g transform={`translate(${1320},${LY - 80})`} opacity={on(t, bTr - 0.2)}>
      <rect x={-50} y={-24} width={100} height={48} rx={24} fill={live ? POS : "rgba(4,9,13,0.6)"} fillOpacity={live ? 0.3 : 1} stroke={live ? POS : "#fff"} strokeWidth={2.4} />
      <circle cx={lerp(-26, 26, sw)} cy={0} r={17} fill={live ? POS : "#fff"} />
    </g>
    {t >= bTr && <Rings x={1320} y={LY - 80} t={t} at={bTr} c={POS} R={220} n={2} />}
    <PillS x={1560} y={LY - 70} s="tradable" size={40} bg={POS} k={spr(t, bTd)} t={t} />
    {t >= bCl && <><Halo x={CX} y={CY} t={t} at={bCl} c={POS} r0={CR + 40} R={120} /><Ck x={CX + 140} y={CY - 140} r={28} e={spr(t, bCl)} /></>}
  </Svg>;
};

// ═════════ once/one/roll BLIPS: rule pills stack on the left (each with an icon); the 5/25 bracket on the right with a first-touch dot;
// both GLITCH: one tall 1-minute candle spans target AND stop (wicks flash mint/coral); loss STAMP "LOSS" on the cue + "same minute = loss" pill;
// story RISER→: a dim "?" lands beside the candle ("remember").  b = [first, one, roll, both, stop, target, same, loss, lossWord, story, whole]
export const Rules04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bFi, bOne, bRo, bBo, bSt, bTg, bSa, bLo, bLw, bSy, bWh] = b; const BX = 960, BW = 640, LY = 330, PPP = 11; const gx = gl(t, bBo, 24);
  const CXc = BX + 360; const cdl = rp(t, bBo, 0.3, EZ); const sh = shake(t, bLo, 12);
  const touch = rp(t, 0.1, Math.max(0.4, bFi - 0.1), EIO);
  const rows: [string, number, string?][] = [["first touch only", 0], ["one position", bOne], ["roll days skipped", bRo], ["same minute = loss", bLo + 0.25, NEG]];
  return <Svg>
    <TickRing x={BX + BW / 2} y={LY + 120} r={420} t={t} n={120} major={10} o={0.15} spin={3} />
    {rows.map(([s, at, bg], i) => { const y = 230 + i * 150; const k = spr(t, at);
      return <g key={i}>
        <g opacity={c01(k * 2)} transform={`translate(${130},${y})`}>
          {i === 0 && <g><line x1={-40} x2={40} y1={0} y2={0} stroke="#fff" strokeWidth={2.4} /><circle cx={-12} cy={0} r={9} fill={POS} /><circle cx={22} cy={-22} r={7} fill="none" stroke={W(0.5)} strokeWidth={2} /><line x1={12} y1={-32} x2={32} y2={-12} stroke={NEG} strokeWidth={3} /></g>}
          {i === 1 && <g><circle r={30} fill="none" stroke="#fff" strokeWidth={2.4} /><text y={12} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={34}>1</text></g>}
          {i === 2 && <g>{Array.from({ length: 5 }, (_, j) => <rect key={j} x={-44 + j * 18} y={-14} width={14} height={28} rx={3} fill="none" stroke={j === 2 ? W(0.4) : "#fff"} strokeWidth={1.8} strokeDasharray={j === 2 ? "3 3" : undefined} />)}</g>}
          {i === 3 && <g><line x1={0} x2={0} y1={-34} y2={34} stroke="#fff" strokeWidth={2.4} /><line x1={-20} x2={20} y1={-34} y2={-34} stroke={POS} strokeWidth={3} /><line x1={-20} x2={20} y1={34} y2={34} stroke={NEG} strokeWidth={3} /></g>}
        </g>
        <PillS x={210 + s.length * 9.4} y={y} s={s} size={34} bg={bg} k={k} t={t} />
        {t >= at && t < at + 0.6 && <Rings x={130} y={y} t={t} at={at} c={bg ?? "#fff"} R={120} n={2} />}
      </g>; })}
    <g transform={`translate(${gx + sh},0)`}>
      <Bracket t={t} x={BX} y={LY} w={BW} ppp={PPP} at={0} d={0.7} lab />
      {/* first-touch dot travelling down onto the level */}
      {t < bBo && <g opacity={1 - rp(t, bBo - 0.3, 0.3)}>
        <circle cx={BX + 120} cy={lerp(LY - 200, LY, touch)} r={10} fill={touch >= 1 ? POS : "#fff"} />
        {touch >= 1 && <Pulse x={BX + 120} y={LY} t={t} at={bFi} c={POS} R={110} n={2} />}
        {t >= bFi && <g opacity={on(t, bFi + 0.5)}><circle cx={BX + 300} cy={LY - 70} r={9} fill="none" stroke={W(0.5)} strokeWidth={2} />
          <line x1={BX + 285} y1={LY - 85} x2={BX + 315} y2={LY - 55} stroke={NEG} strokeWidth={3} /></g>}
      </g>}
      {/* the one-minute candle that hits both */}
      {t >= bBo && <g opacity={c01(cdl * 2)} transform={`translate(${CXc},${LY}) scale(${lerp(1.3, 1, cdl)}) translate(${-CXc},${-LY})`}>
        <line x1={CXc} x2={CXc} y1={LY - 5 * PPP} y2={LY + 25 * PPP} stroke="#fff" strokeWidth={3} />
        <rect x={CXc - 32} y={LY - 30} width={64} height={150} fill="#fff" fillOpacity={0.15} stroke="#fff" strokeWidth={2.6} />
        <circle cx={CXc} cy={LY + 25 * PPP} r={12} fill={NEG} opacity={on(t, bSt)} />
        <circle cx={CXc} cy={LY - 5 * PPP} r={12} fill={POS} opacity={on(t, bTg)} />
      </g>}
      {t >= bSt && <Pulse x={CXc} y={LY + 25 * PPP} t={t} at={bSt} c={NEG} R={120} n={2} />}
      {t >= bTg && <Pulse x={CXc} y={LY - 5 * PPP} t={t} at={bTg} c={POS} R={120} n={2} />}
      {t >= bSa && <g opacity={on(t, bSa)}><path d={`M${CXc - 150},${LY - 5 * PPP} H${CXc - 170} V${LY + 25 * PPP} H${CXc - 150}`} fill="none" stroke={W(0.8)} strokeWidth={2} />
        <Pill x={CXc - 280} y={LY + 10 * PPP} s="1 minute" size={30} /></g>}
    </g>
    {t >= bBo && t < bBo + 0.35 && <rect x={BX} y={LY + 40 + gx * 3} width={BW} height={5} fill={NEG} opacity={0.5} />}
    <Stamp x={CXc} y={LY + 120} s="loss" t={t} at={bLo} size={64} />
    {t >= bLo && <><Rings x={CXc} y={LY + 120} t={t} at={bLo} c={NEG} R={380} n={3} />{t < bLw + 0.6 && t >= bLw && <Halo x={CXc} y={LY + 120} t={t} at={bLw} c={NEG} r0={160} R={100} />}</>}
    {t >= bSy && <g opacity={0.6}><QMark t={t} at={bSy} x={1720} y={130} size={140} fs={false} /></g>}
    <LbS x={1720} y={238} s="remember" size={30} c={W(0.7)} k={spr(t, bSy + 0.4)} t={t} />
    {t >= bWh && <Pulse x={1720} y={110} t={t} at={bWh} c={C.peach} R={180} n={2} />}
  </Svg>;
};

// ═════════ guess TENSION: the dial with a "?" and the gold 83.3 tick, "above?" / "below?" arrows; n97 ROLL 1.4 s: "97,169" trades (dot field fills);
// w813 RISER→SLAM: the dial sweeps to 81.3 coral (lands ~"eighty-one") + rings + shake; below PILL_DOWN: coral gap arc 81.3→83.3 + "below break-even";
// fees IMPACT_SOFT: "before fees"; thank RECORD_SCRATCH: the comment line "Thank me later" skids in + "postponed".
// b = [above, below?, n97, trades, w813, below, fees, thank, postpone]
export const Score04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bAb, bBq, bN, bTr, bW, bBe, bFe, bTh, bPo] = b; const DX = 650, DY = 450; const v = Math.round(count(t, bN, 1.4, T.trades)); const sh = shake(t, bW, 16) + shake(t, bTh, 10);
  const FX = 1390, FY = 250, FR = 140, NF = 320; const fill = t < bN ? 0 : c01(v / T.trades);
  return <Svg>
    <g transform={`translate(${shake(t, bW, 16)},0)`}>
      <WinDialQ t={t} x={DX} y={DY} r={250} v={T.win} at={bW} d={0.8} gap={rp(t, bBe, 0.5, EIO)} e={rp(t, 0, 0.7)} big={130} />
    </g>
    {t >= bW && <><Rings x={DX} y={DY} t={t} at={bW} c={NEG} R={460} n={3} /><Rays x={DX} y={DY} t={t} at={bW + 0.8} c={NEG} n={20} r0={280} r1={120} /></>}
    {t < bW && <g>
      <g opacity={on(t, bAb)} transform={`translate(${1010},${250 - 10 * Math.sin(t * 3)})`}><path d="M0,30 L0,-20 M-16,-4 L0,-20 L16,-4" fill="none" stroke={POS} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" /></g>
      <PillS x={1010} y={320} s="above?" size={34} bg={POS} k={spr(t, bAb)} t={t} />
      <g opacity={on(t, bBq)} transform={`translate(${1010},${630 + 10 * Math.sin(t * 3)})`}><path d="M0,-30 L0,20 M-16,4 L0,20 L16,4" fill="none" stroke="#fff" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" /></g>
      <PillS x={1010} y={560} s="below?" size={34} k={spr(t, bBq)} t={t} />
    </g>}
    {/* trades: dot field + counter */}
    <g opacity={on(t, bN - 0.1)}>
      <circle cx={FX} cy={FY} r={FR + 24} fill="none" stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="3 8" transform={`rotate(${t * 6} ${FX} ${FY})`} />
      {Array.from({ length: Math.round(NF * fill) }, (_, i) => { const rr = FR * Math.sqrt((i + 0.5) / NF), a = i * GA + t * 0.06; return <circle key={i} cx={FX + Math.cos(a) * rr} cy={FY + Math.sin(a) * rr} r={4} fill={t >= bW + 0.8 ? (i % 6 === 5 ? NEG : W(0.6)) : W(0.75)} />; })}
      <Big x={FX} y={FY + FR + 140} s={fmtN(v)} size={110} c={t >= bN + 1.4 ? "#fff" : W(0.85)} />
      <Lb x={FX} y={FY + FR + 190} s="trades" size={32} c={W(0.75)} o={on(t, bTr)} />
    </g>
    {t >= bN + 1.4 && t < bN + 2.6 && <Halo x={FX} y={FY + FR + 100} t={t} at={bN + 1.4} r0={200} R={100} />}
    {t >= bN && t < bN + 1.4 && Array.from({ length: 10 }, (_, j) => { const ph = ((t - bN) * 1.6 + j / 10) % 1; return <circle key={j} cx={lerp(1840, FX, ph)} cy={lerp(120 + j * 60, FY, ph)} r={4} fill="#fff" opacity={1 - ph} />; })}
    <Link x1={DX + 270} y1={DY} x2={FX - FR - 40} y2={FY + 40} t={t} at={bW - 0.2} d={0.4} c={NEG} bend={0.15} />
    <PillS x={DX} y={820} s="below break-even" bg={NEG} size={40} k={spr(t, bBe)} t={t} />
    {t >= bBe && <Pulse x={DX} y={820} t={t} at={bBe} c={NEG} R={200} n={2} />}
    <PillS x={FX} y={640} s="before fees" size={38} k={spr(t, bFe)} t={t} />
    {t >= bFe && <Rings x={FX} y={640} t={t} at={bFe} c="#fff" R={240} n={2} />}
    <g transform={`translate(${sh * 2},0)`}><CommentCard x={FX} y={790} w={600} t={t} at={bTh} lines={["Thank me later"]} /></g>
    <PillS x={FX + 170} y={812} s="postponed" size={30} k={spr(t, bPo)} t={t} />
  </Svg>;
};

// ═════════ money TRANSITION: a $0 axis + "1 micro contract"; m120 ROLL 1.2 s: bar 1 grows TO SCALE with "−$120,010" (trading); costs CASH_REGISTER:
// "commissions" + "slippage" pills, $ ticks; m129 ROLL 1.2 s: bar 2 "−$129,587" (costs); broker POP: a broker ring fed by a Link from bar 2 + "broker's favorite client";
// total RISER→ m249 CRASH: bars 1 and 2 slide end-to-end into row 3 (120,010 + 129,587 = 249,597 exactly) → the total slams "−$249,597".
// b = [micro, m120, beforeCosts, costs, commissions, slippage, m129, broker, favorite, total, m249, dollars]
export const Money04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bMi, b120, bBc, bCo, bCm, bSl, b129, bBr, bFa, bTo, b249, bDo] = b; const AX = 300, SC = 1000 / -T.total;
  const v1 = count(t, b120, 1.2, -T.gross), v2 = count(t, b129, 1.2, -T.costs); const Y1 = 250, Y2 = 430, Y3 = 650, BH = 64, BKY = 250;
  const mv = rp(t, bTo, b249 - bTo, EIO); const sh = shake(t, b249, 22); const s3 = slam(t, b249);
  const bar = (x: number, y: number, w: number, o = 1, solid = false) => <rect x={x} y={y - BH / 2} width={Math.max(0, w)} height={BH} fill={NEG} fillOpacity={solid ? 0.32 : 0.2} stroke={NEG} strokeWidth={2.4} opacity={o} />;
  const w1 = v1 * SC, w2 = v2 * SC;
  return <Svg>
    <g transform={`translate(${sh},0)`}>
      <line x1={AX} x2={AX} y1={160} y2={lerp(160, 740, rp(t, 0, 0.6, EIO))} stroke="#fff" strokeWidth={3} />
      <Lb x={AX - 20} y={150} s="$0" size={34} c="#fff" a="end" o={on(t, 0.2)} />
      {[Y1, Y2, Y3].map((y, i) => <line key={i} x1={AX} x2={lerp(AX, AX + 1000, rp(t, 0.2 + i * 0.15, 0.7, EIO))} y1={y} y2={y} stroke={W(0.22)} strokeWidth={1.4} strokeDasharray="3 9" />)}
      {/* row 1: trading */}
      <LbS x={AX + 20} y={Y1 - 50} s="trading" size={30} c={W(0.75)} a="start" k={spr(t, 0.3)} t={t} />
      {t >= b120 && bar(AX, Y1, w1, 1 - 0.6 * mv)}
      {t >= b120 && <Big x={AX + w1 + 30} y={Y1 + 24} s={money(-Math.round(v1))} size={64} a="start" c={t >= b120 + 1.2 ? "#fff" : W(0.85)} o={1 - 0.5 * mv} />}
      {t >= b120 + 1.2 && t < b120 + 2.2 && <Halo x={AX + w1} y={Y1} t={t} at={b120 + 1.2} c={NEG} r0={60} R={120} />}
      <LbS x={AX + w1 + 30} y={Y1 + 76} s="before costs" size={30} c={W(0.6)} a="start" k={spr(t, bBc) * (1 - mv)} t={t} />
      {/* row 2: costs */}
      <LbS x={AX + 20} y={Y2 - 50} s="costs" size={30} c={W(0.75)} a="start" k={spr(t, 0.45)} t={t} />
      {t >= b129 && bar(AX, Y2, w2, 1 - 0.6 * mv)}
      {t >= b129 && <Big x={AX + w2 + 30} y={Y2 + 24} s={money(-Math.round(v2))} size={64} a="start" c={t >= b129 + 1.2 ? "#fff" : W(0.85)} o={1 - 0.5 * mv} />}
      {t >= b129 + 1.2 && t < b129 + 2.2 && <Halo x={AX + w2} y={Y2} t={t} at={b129 + 1.2} c={NEG} r0={60} R={120} />}
      {t >= bCo && t < b129 + 1.2 && Array.from({ length: 8 }, (_, j) => { const ph = ((t - bCo) * 0.9 + j / 8) % 1; return <text key={j} x={AX + 60 + j * 70} y={lerp(Y2 - 140, Y2, ph)} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={32} opacity={Math.sin(ph * Math.PI)}>$</text>; })}
      {/* row 3: the total (bars 1 + 2 slide end-to-end) */}
      {t >= bTo && <g>{bar(lerp(AX, AX, mv), lerp(Y1, Y3, mv), w1, 1, t >= b249)}{bar(lerp(AX, AX + w1, mv), lerp(Y2, Y3, mv), w2, 1, t >= b249)}</g>}
      {t >= b249 && <line x1={AX + w1} x2={AX + w1} y1={Y3 - BH / 2} y2={Y3 + BH / 2} stroke="#fff" strokeOpacity={0.5} strokeWidth={1.4} strokeDasharray="4 4" />}
      <LbS x={AX + 20} y={Y3 - 50} s="total" size={30} c={W(0.75)} a="start" k={spr(t, 0.6)} t={t} />
      {t >= b249 && <g transform={`translate(${AX + 1000 + 40},${Y3 + 28}) scale(${s3})`}><Big x={0} y={0} s={money(T.total)} size={84} a="start" c={NEG} /></g>}
    </g>
    {t >= b249 && <><Rings x={AX + 1000} y={Y3} t={t} at={b249} c={NEG} R={520} n={4} /><Rays x={AX + 1000} y={Y3} t={t} at={b249} c={NEG} n={22} r0={120} r1={200} /></>}
    {t >= bDo && <Pulse x={AX + 1000} y={Y3} t={t} at={bDo} c={NEG} R={260} n={2} />}
    {/* micro contract + costs pills + broker */}
    <TickRing x={960} y={480} r={460} t={t} n={140} major={10} o={0.14} spin={2} e={rp(t, 0, 0.8)} />
    {t < 0.8 && <Rings x={AX} y={160} t={t} at={0} c="#fff" R={500} n={2} />}
    <PillS x={760} y={130} s="1 micro contract" size={36} k={spr(t, Math.min(bMi, 0.25))} t={t} />
    {t >= bMi && t < bMi + 0.7 && <Rings x={760} y={130} t={t} at={bMi} c="#fff" R={200} n={2} />}
    <LbS x={1060} y={140} s="$2 / point" size={30} c={W(0.65)} k={spr(t, bMi + 0.3)} t={t} />
    <PillS x={1130} y={Y2 + 100} s="commissions" size={32} k={spr(t, bCm)} t={t} />
    <PillS x={1400} y={Y2 + 100} s="slippage" size={32} k={spr(t, bSl)} t={t} />
    {t >= bCo && t < bCo + 0.7 && <Rings x={1260} y={Y2 + 100} t={t} at={bCo} c={NEG} R={260} n={2} />}
    <g opacity={on(t, bBr) * (1 - mv)}>
      <TickRing x={1650} y={BKY} r={90} t={t} n={48} major={6} o={0.6} spin={12} />
      <path d={`M${1610},${BKY + 30} V${BKY - 20} M${1650},${BKY + 30} V${BKY - 20} M${1690},${BKY + 30} V${BKY - 20} M${1595},${BKY - 20} H${1705} L${1650},${BKY - 54} Z`} fill="none" stroke="#fff" strokeWidth={2.4} strokeLinejoin="round" />
    </g>
    {t >= bBr && <Link x1={AX + w2 + 300} y1={Y2} x2={1550} y2={BKY} t={t} at={bBr} d={0.4} c={NEG} o={1 - mv} />}
    <PillS x={1560} y={BKY + 150} s="broker's favorite client" size={34} k={spr(t, bFa) * (1 - mv)} t={t} />
  </Svg>;
};

// ═════════ years POP_BUBBLE_MULTI: 7 year slots 2020…2026 pop in — every slot a dashed coral outline of the SAME neutral length (sizes unknown, NO numbers);
// y20 PLUCK_DOWN: 2020 lights, the next ones light in turn; y26 IMPACT_HEAVY: 2026 lights + "worst so far"; consist POP: "consistent" + check.
// b = [y20, y26, consist, least]
export const Years04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [b20, b26, bCo, bLe] = b; const ZY = 330, H = 260, SW = 130; const yrs = T.years; const X = (i: number) => 330 + i * 210; const sh = shake(t, b26, 14);
  const litAt = (i: number) => (i === 0 ? b20 : i === 6 ? b26 : b20 + (i * (b26 - b20 - 0.08)) / 6);
  return <Svg>
    <TickRing x={960} y={480} r={460} t={t} n={140} major={10} o={0.14} spin={2} />
    <PillS x={960} y={140} s={`${money(T.total)} total`} size={36} bg={NEG} k={spr(t, 0.1)} t={t} />
    <g transform={`translate(${sh},0)`}>
      <line x1={220} x2={lerp(220, 1700, rp(t, 0, 0.5, EIO))} y1={ZY} y2={ZY} stroke="#fff" strokeWidth={2.6} />
      {yrs.map((y, i) => { const e = spr(t, 0.05 + i * 0.08); const lit = rp(t, litAt(i), 0.25); const last = i === 6;
        return <g key={y} opacity={c01(e * 2)}>
          <rect x={X(i) - SW / 2} y={ZY} width={SW} height={H * Math.min(1, e)} rx={6} fill={NEG} fillOpacity={0.22 * lit} stroke={NEG} strokeOpacity={0.5 + 0.5 * lit} strokeWidth={lit > 0.5 ? 2.6 : 1.8} strokeDasharray="8 7" />
          <text x={X(i)} y={ZY + H + 60} textAnchor="middle" fill={lit > 0.5 ? "#fff" : W(0.55)} fontFamily={display} fontSize={36}>{y}</text>
          {lit > 0 && lit < 1 && <circle cx={X(i)} cy={ZY + H / 2} r={30 + 60 * lit} fill="none" stroke={NEG} strokeOpacity={1 - lit} strokeWidth={2} />}
          {last && t >= b26 && <circle cx={X(i)} cy={ZY + H / 2} r={110 + 6 * Math.sin(t * 4)} fill="none" stroke={NEG} strokeWidth={2.4} />}
        </g>; })}
    </g>
    <Lb x={X(3)} y={ZY - 30} s="lost money" size={32} c={NEG} o={on(t, b20)} />
    {t >= b26 && <><Rings x={X(6)} y={ZY + H / 2} t={t} at={b26} c={NEG} R={380} n={3} /><Rays x={X(6)} y={ZY + H / 2} t={t} at={b26} c={NEG} n={18} r0={140} r1={140} /></>}
    <PillS x={X(6) - 60} y={ZY - 90} s="worst so far" size={36} k={spr(t, b26 + 0.1)} t={t} />
    <g transform={`translate(${960 - 150},${ZY + H + 150})`}><Ck x={0} y={-10} r={28} e={spr(t, bCo)} /></g>
    <PillS x={1000} y={ZY + H + 140} s="consistent" size={40} k={spr(t, bCo)} t={t} />
    {t >= bCo && <Pulse x={960} y={ZY + H + 140} t={t} at={bCo} c="#fff" R={200} n={2} />}
    <LbS x={1240} y={ZY + H + 150} s="at least" size={30} c={W(0.6)} a="start" k={spr(t, bLe)} t={t} />
  </Svg>;
};

// ═════════ brz PAPER_SLIDE: study card "Chague, De-Losso, Giovannetti · 2019 / Brazil · day traders" + a 100-dot grid + "300+ days";
// p97 PILL_DOWN: 97 of 100 dots turn coral, "97%" "lost money"; tw PAPER_SLIDE: card "Barber, Lee, Liu, Odean · 2014 / Taiwan · day traders" +
// a 100-dot grid where at most one dashed ring pulses: "< 1%" "reliably profitable".  b = [brazil, three, p97, lost, tw, fewer, one, fees]
export const Studies04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bBr, b300, bP, bLo, bTw, bFe, bOn, bFs] = b; const LX = 520, RX = 1400, GY = 380, S = 32;
  const k97 = Math.round(rp(t, bP, 0.6, EIO) * 97);
  const grid = (cx: number, at: number, litN: number, tw: boolean) => Array.from({ length: 100 }, (_, i) => { const x = cx - 4.5 * S + (i % 10) * S, y = GY + Math.floor(i / 10) * S; const e = rp(t, at + i * 0.006, 0.25);
    const lit = !tw && i < litN; const ring = tw && i === 99 && t >= bOn;
    return <g key={i} opacity={e}>{ring ? <circle cx={x} cy={y} r={11 + 3 * Math.sin(t * 5)} fill="none" stroke={POS} strokeWidth={2} strokeDasharray="3 3" />
      : <circle cx={x} cy={y} r={lit ? 10 : 7} fill={lit ? NEG : "none"} stroke={lit ? NEG : W(0.45)} strokeWidth={1.4} />}</g>; });
  return <Svg>
    <ArtCard x={LX} y={200} w={760} title="Chague, De-Losso, Giovannetti · 2019" sub="Brazil · day traders" t={t} at={0} c={W(0.6)} />
    {t < 0.8 && <Rings x={LX} y={200} t={t} at={0} c="#fff" R={480} n={2} />}
    {grid(LX, bBr - 0.4, k97, false)}
    <PillS x={LX + 250} y={340} s="300+ days" size={30} k={spr(t, b300)} t={t} />
    {t >= bP && <g transform={`translate(${LX},${780}) scale(${spr(t, bP)})`}><Big x={0} y={0} s="97%" size={120} c={NEG} /></g>}
    <LbS x={LX} y={850} s="lost money" size={34} c={NEG} k={spr(t, bLo)} t={t} />
    {t >= bP && t < bP + 1 && <Halo x={LX} y={GY + 4.5 * S} t={t} at={bP} c={NEG} r0={240} R={120} />}
    <ArtCard x={RX} y={200} w={720} title="Barber, Lee, Liu, Odean · 2014" sub="Taiwan · day traders" t={t} at={bTw} c={W(0.6)} />
    {t >= bTw && t < bTw + 0.8 && <Rings x={RX} y={200} t={t} at={bTw} c="#fff" R={480} n={2} />}
    {t >= bTw && grid(RX, bTw + 0.1, 0, true)}
    {t >= bFe && <g transform={`translate(${RX},${780}) scale(${spr(t, bFe)})`}><Big x={0} y={0} s="< 1%" size={120} c="#fff" /></g>}
    <LbS x={RX} y={850} s="reliably profitable" size={34} c={W(0.85)} k={spr(t, bOn)} t={t} />
    {t >= bOn && <Pulse x={RX + 4.5 * S} y={GY + 9 * S} t={t} at={bOn} c={POS} R={120} n={2} />}
    {t >= bFs && <Pulse x={RX} y={780} t={t} at={bFs} c="#fff" R={200} n={2} />}
    <Link x1={LX + 220} y1={GY + 4.5 * S} x2={RX - 220} y2={GY + 4.5 * S} t={t} at={bTw + 0.3} d={0.5} c={W(0.5)} />
  </Svg>;
};

// ═════════ hook RISER→: a coin (LILAC, spinning) beside the "?" — the next round is the coin.  b = [every]
export const Hook04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const sx = Math.abs(Math.cos(t * 3.2)); const e = spr(t, 0.05);
  return <Svg>
    <TickRing x={640} y={460} r={230} t={t} n={90} major={9} c={LILAC} o={0.5} spin={10} />
    <g transform={`translate(640,460) scale(${e})`}>
      <ellipse rx={150 * Math.max(0.08, sx)} ry={150} fill="rgba(4,9,13,0.6)" stroke={LILAC} strokeWidth={3} />
      <ellipse rx={118 * Math.max(0.06, sx)} ry={118} fill="none" stroke={LILAC} strokeOpacity={0.5} strokeWidth={1.6} strokeDasharray="4 6" />
    </g>
    {t < 0.9 && <Rings x={640} y={460} t={t} at={0} c={LILAC} R={440} n={3} />}
    <QMark t={t} at={0.15} x={1260} y={440} size={340} fs={false} />
    <PillS x={1260} y={820} s="every trader" size={36} k={spr(t, b[0])} t={t} />
  </Svg>;
};
void pc; void MINUS; void Pill;
