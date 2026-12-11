// BOTS v2 · 11_forward — Upgrade 8, a frozen calendar. v1's vault (Jan–Sep 2026) opened → the blueprint sits on it → development data;
// Arnott · Harvey · Markowitz quote card; a pre-registration sheet; frozen code; an end-date flag (no date); EMPTY forward-month slots (never filled);
// two "published" stamps (no counter); a clock whose answer hasn't happened. No v2 numbers. Printed: "Jan–Sep 2026" (v1 vault, SRC.locked).
import React from "react";
import { Svg, Lb, Big, Pill, dr, Glow, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, POS, NEG, C, display } from "../../bots/motifs";
import { QMark } from "../../bots/story";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { Padlock, HexLattice, MonthRing } from "../../bots/figs/07";
import { PaperCard, UP_COL } from "../story";
import { EXT, SRC } from "../data";
import { EmptySlots, Blue8 } from "./10";

const NBox: React.FC<{ x: number; y: number; t: number; e: number; c: string }> = ({ x, y, t, e, c }) => <g opacity={e} transform={`translate(${x},${y})`}>
  <rect x={-70} y={-44} width={140} height={88} rx={14} fill="none" stroke={c} strokeWidth={2.4} strokeDasharray="7 6" strokeDashoffset={-t * 12} />
  <text y={20} textAnchor="middle" fill={c} fontFamily={display} fontSize={58} fontWeight={300} fontStyle="italic">N</text></g>;
const pop = (t: number, at: number) => (t < at ? 0.9 : 0.88 + 0.12 * slam(t, at));
const VAULT = SRC.locked.replace(/\s*–\s*/, "–"); // "Jan–Sep 2026"

// ═════════ prob / y26 / open / after · the v1 vault: month ring + padlock (METAL on y26), Jan→Sep light, "2026"; lock swings open on "opened";
//   the 8 blueprint rings descend and sit ON TOP of the opened vault ("designed after").
//   b = [y26, january, september, twenty-six, locked, open, opened, after, designed, afterWord]
export const Vault11: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [y26, jan, sep, tw6, lk, op, opd, af, des, afw] = b; const CX = 960;
  const sink = rp(t, af - 0.1, 1.0, EIO); const CY = lerp(450, 560, sink); const sc = lerp(1, 0.78, sink);
  const lockIn = rp(t, y26, 0.25, EIO); const open = rp(t, opd - 0.15, 0.6, EZ);
  return <Svg>
    <g transform={`translate(${CX},${CY}) scale(${sc}) translate(${-CX},${-450})`}>
      <TickRing x={CX} y={450} r={340} t={t} n={120} major={10} c={W(0.3)} e={rp(t, 0, 0.9, EIO)} spin={2} />
      <MonthRing t={t} x={CX} y={450} r={260} lit={9} b0={jan} b1={sep} c={POS} sw={4} />
      <g transform={`translate(${CX},${410}) scale(${t >= y26 ? 0.88 + 0.12 * slam(t, y26) : 0.9})`}><Padlock x={0} y={0} s={70} open={open} c={open > 0.5 ? GOLD : "#fff"} e={lockIn} /></g>
      <Rings x={CX} y={450} t={t} at={y26} c="#fff" R={300} n={3} />
      <Rays x={CX} y={420} t={t} at={opd} c={GOLD} n={22} r0={120} r1={200} />
      {open > 0 && Array.from({ length: 9 }, (_, i) => { const a = -Math.PI / 2 + ((i + 0.5) / 12) * Math.PI * 2; const d = 30 * open + 6 * Math.sin(t * 2 + i); return <circle key={i} cx={CX + Math.cos(a) * (200 - d)} cy={450 + Math.sin(a) * (200 - d)} r={4} fill={POS} opacity={0.7 * open} />; })}
    </g>
    <g opacity={rp(t, 0) * (1 - rp(t, y26, 0.3))}><Pill x={420} y={200} s="the problem" bg={NEG} size={34} /></g>
    <g opacity={rp(t, y26) * (1 - sink)}><Pill x={420} y={200} s="v1 vault" size={34} /></g>
    <g transform={`translate(${CX},860) scale(${pop(t, tw6)})`} opacity={rp(t, tw6 - 0.1) * (1 - sink)}><Pill x={0} y={0} s={VAULT} bg={POS} size={38} /></g>
    <Rings x={CX} y={410} t={t} at={lk} c={POS} R={160} n={2} />
    <g opacity={rp(t, opd) * (1 - sink)}><Pill x={1450} y={420} s="opened" bg={GOLD} size={34} /></g>
    {/* the blueprint stack descends onto the opened vault */}
    {sink > 0 && UP_COL.map((c, i) => { const y = lerp(-120 - i * 40, 250 - i * 18, rp(t, af + i * 0.06, 0.8, EZ)); return <g key={i}>
      <ellipse cx={CX} cy={y} rx={230 - i * 8} ry={38 - i * 2} fill="none" stroke={c} strokeWidth={2.2} strokeOpacity={0.9} />
      <circle cx={CX + Math.cos(t * 1.2 + i) * (230 - i * 8)} cy={y + Math.sin(t * 1.2 + i) * (38 - i * 2)} r={5} fill={c} /></g>; })}
    <g transform={`translate(1460,200) scale(${pop(t, des)})`}><Pill x={0} y={0} s="v2 blueprint" size={32} o={rp(t, des - 0.1)} /></g>
    <g transform={`translate(1460,270) scale(${pop(t, afw)})`}><Pill x={0} y={0} s="designed after" bg={C.peach} size={32} o={rp(t, afw - 0.1)} /></g>
  </Svg>;
};

// ═════════ dev · PILL_DOWN: a "v2" tag drops onto the opened vault; on "development" a big "development data" pill slaps across it; a dashed EMPTY
//   "forward" frame waits on the right.  b = [version, development]
export const Dev11: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [vs, dv] = b; const CX = 700, CY = 470; const drop = rp(t, 0, 0.35, EIO); const dd = rp(t, dv - 0.15, 0.3, EIO);
  return <Svg>
    <TickRing x={CX} y={CY} r={300} t={t} n={120} major={10} c={W(0.25)} spin={2} />
    <MonthRing t={t} x={CX} y={CY} r={220} lit={9} b0={-1} b1={-0.5} c={W(0.7)} sw={3} letters={false} />
    <Padlock x={CX} y={CY - 40} s={56} open={1} c={GOLD} />
    <Blue8 x={CX} y={CY - 250} t={t} e={1} r0={16} dr8={9} o={0.9} />
    <g transform={`translate(${CX + 270},${lerp(-60, CY - 210, drop)})`}><Pill x={0} y={0} s="v2" size={40} o={drop} /></g>
    <Rings x={CX + 270} y={CY - 210} t={t} at={0.3} c="#fff" R={160} n={2} />
    <g transform={`translate(${CX},${CY + 120}) rotate(${-6 * (1 - dd)}) scale(${t >= dv ? 0.88 + 0.12 * slam(t, dv) : 1.3})`} opacity={dd}><Pill x={0} y={0} s="development data" size={44} /></g>
    <g opacity={rp(t, vs)}>
      <rect x={1240} y={240} width={460} height={460} rx={26} fill="none" stroke={TEAL} strokeWidth={2.4} strokeDasharray="10 10" strokeDashoffset={-t * 14} />
      <Lb x={1470} y={500} s="?" size={140} c={TEAL} o={0.5 + 0.2 * Math.sin(t * 3)} w={300} />
      <Pill x={1470} y={770} s="forward" bg={TEAL} size={34} />
    </g>
  </Svg>;
};

// ═════════ ahm / quote · Arnott · Harvey · Markowitz card with the quote (9 words, 2 lines); below: backtest (solid) | now | live (dashed, EMPTY).
//   b = [harvey, markowitz, quote, live, experience]
export const Ahm11: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [hv, mk, qt, lv, ex] = b; const Y = 700, NOW = 960; const run = rp(t, ex, 2.5, (x) => x);
  return <Svg>
    <PaperCard x={960} y={290} t={t} e={rp(t, 0, 1.0)} who={EXT.ahm.who} col={GOLD} w={1180} />
    <g opacity={rp(t, hv - 0.2)}>{[0, 1, 2].map((k) => <circle key={k} cx={420 + k * 30} cy={225} r={5} fill={GOLD} opacity={rp(t, [0, hv, mk][k] - 0.2)} />)}</g>
    <g transform={`translate(960,${300}) scale(${t >= qt ? 0.94 + 0.06 * slam(t, qt) : 1})`} opacity={rp(t, qt - 0.1)}><Lb x={0} y={0} s="“the only true out of sample" size={54} c="#fff" w={300} /></g>
    <g opacity={rp(t, lv - 0.15)}><Lb x={960} y={372} s="is live trading”" size={54} c={GOLD} w={400} /></g>
    {/* timeline */}
    <g opacity={rp(t, 0.4)}>
      {dr(`M260,${Y} H${NOW}`, rp(t, 0.4, 0.9, EIO), W(0.8), 3)}
      {Array.from({ length: 16 }, (_, i) => <line key={i} x1={290 + i * 42} x2={290 + i * 42} y1={Y - 12} y2={Y + 12} stroke={W(0.5)} strokeWidth={1.4} />)}
      <Pill x={610} y={Y + 80} s="backtest" size={30} />
      <line x1={NOW} x2={NOW} y1={Y - 70} y2={Y + 50} stroke={C.peach} strokeWidth={2.5} />
      <Lb x={NOW} y={Y - 90} s="now" size={30} c={C.peach} />
      <line x1={NOW} x2={1680} y1={Y} y2={Y} stroke={POS} strokeOpacity={0.6} strokeWidth={2.4} strokeDasharray="8 10" strokeDashoffset={-t * 20} />
    </g>
    <EmptySlots t={t} x0={1030} y={Y} n={9} dx={74} b={lv - 0.2} step={0.12} w={44} h={64} col={POS} />
    {run > 0 && <circle cx={lerp(NOW, 1680, run)} cy={Y} r={9} fill={POS} opacity={1 - run * 0.6} />}
    <g transform={`translate(1310,${Y + 80}) scale(${pop(t, lv)})`}><Pill x={0} y={0} s="live" bg={POS} size={34} o={rp(t, lv - 0.1)} /></g>
    <Rings x={NOW} y={Y} t={t} at={qt} c={GOLD} R={220} n={2} />
  </Svg>;
};

// ═════════ write / list · a pre-registration sheet: scribbles on "write … down", then 5 lines tick on the spoken words; a 4-step protocol column.
//   b = [write, rule, down, list, conditions, costs, fitness, pass]
const ITEMS = ["markets", "conditions", "costs", "fitness", "pass / fail"];
export const Prereg11: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [wr, ru, dn, ls, cn, co, fi, ps] = b; const X = 480, Yt = 170, Wd = 560, H = 640; const at = [ls, cn, co, fi, ps];
  const cur = at.filter((a) => t >= a - 0.05).length - 1; const sheet = rp(t, 0, 0.8, EIO);
  const scrib = rp(t, wr, Math.max(0.6, dn - wr + 0.4), (x) => x);
  const pen = cur >= 0 ? [X + 150 + 260 * rp(t, at[cur], 0.6), Yt + 140 + cur * 100] : [X + 80 + 360 * ((scrib * 3) % 1), Yt + 140 + Math.floor(scrib * 3) * 100];
  return <Svg>
    <rect x={X} y={Yt} width={Wd} height={H} rx={20} fill="rgba(4,9,13,0.55)" stroke={W(0.7)} strokeWidth={2.2} pathLength={1} strokeDasharray={`${sheet} 1`} />
    <line x1={X + 40} x2={X + Wd - 40} y1={Yt + 70} y2={Yt + 70} stroke={W(0.3)} opacity={sheet} />
    <g opacity={sheet}><Lb x={X + 40} y={Yt + 52} s="written first" size={28} c={W(0.7)} a="start" /></g>
    {ITEMS.map((s, i) => { const y = Yt + 140 + i * 100; const on = rp(t, at[i], 0.35); const sc = c01(scrib * 3 - i) * (1 - on);
      return <g key={s}>
        <rect x={X + 40} y={y - 22} width={44} height={44} rx={8} fill="none" stroke={on > 0 ? POS : W(0.5)} strokeWidth={2} opacity={sheet} />
        {on > 0 && <path d={`M${X + 50},${y} L${X + 60},${y + 11} L${X + 76},${y - 12}`} fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${on} 1`} />}
        {sc > 0 && i < 3 && dr(`M${X + 110},${y} q20,-14 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0`, sc, W(0.5), 2)}
        <g opacity={on} transform={`translate(${(1 - on) * 30},0)`}><Lb x={X + 110} y={y + 12} s={s} size={40} c={on > 0 && i === cur ? "#fff" : W(0.8)} a="start" /></g>
      </g>; })}
    <g transform={`translate(${pen[0]},${pen[1] - 30}) rotate(30)`} opacity={rp(t, wr - 0.2) * (1 - rp(t, ps + 1, 0.4))}><path d="M0,0 L-9,-50 L9,-50 Z" fill="none" stroke={GOLD} strokeWidth={2.4} /><line x1={0} x2={0} y1={-50} y2={-120} stroke={GOLD} strokeWidth={2.4} /></g>
    {/* protocol column */}
    {["write", "freeze", "end date", "log"].map((s, i) => { const y = 260 + i * 150; const on = i === 0 ? rp(t, wr - 0.1) : 0; return <g key={s} opacity={rp(t, 0.2 + i * 0.1, 0.4)}>
      <circle cx={1360} cy={y} r={34} fill="rgba(4,9,13,0.5)" stroke={on > 0 ? GOLD : W(0.35)} strokeWidth={on > 0 ? 3 : 1.5} />
      <Lb x={1360} y={y + 12} s={`${i + 1}`} size={32} c={on > 0 ? GOLD : W(0.6)} />
      <Lb x={1420} y={y + 12} s={s} size={34} c={on > 0 ? "#fff" : W(0.55)} a="start" />
      {i < 3 && <line x1={1360} x2={1360} y1={y + 40} y2={y + 110} stroke={W(0.25)} strokeDasharray="3 6" />}
    </g>; })}
    <Rings x={1360} y={260} t={t} at={wr} c={GOLD} R={120} n={2} />
    <Rings x={X + 62} y={Yt + 140 + Math.max(0, cur) * 100} t={t} at={at[Math.max(0, cur)]} c={POS} R={90} n={1} />
    <g opacity={rp(t, ru)}><Pill x={X + Wd / 2} y={Yt + H + 50} s="every rule" bg={GOLD} size={32} /></g>
  </Svg>;
};

// ═════════ freeze / end / log · ICE over the code braces; METAL: an end-date flag plants on the calendar (no date); EMPTY dashed months appear one by one
//   along the timeline into the future (never filled); "?" in them on "exist".  b = [code, end, endWord, log, month, exist]
export const Freeze11: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [cd, en, ew, lg, mo, ex] = b; const ice = rp(t, 0, 1.1, EIO); const flag = rp(t, en, 0.35, EIO); const Y = 760, NOW = 250;
  return <Svg>
    {/* code + ice */}
    <g transform={`translate(${shake(t, 0, 10)},0)`}>
      <text x={520} y={400} textAnchor="middle" fill={ice > 0.5 ? TEAL : "#fff"} fontFamily="JetBrains Mono" fontSize={200} opacity={rp(t, 0, 0.3)}>{"{ }"}</text>
      <HexLattice x={520} y={330} R={210} cell={34} e={ice} c={TEAL} o={0.6} />
      {ice > 0 && <circle cx={520} cy={330} r={214} fill="none" stroke={TEAL} strokeWidth={2} strokeOpacity={0.7 * ice} />}
    </g>
    <Rings x={520} y={330} t={t} at={0} c={TEAL} R={300} n={3} />
    <g transform={`translate(520,600) scale(${pop(t, cd)})`}><Pill x={0} y={0} s="code frozen" bg={TEAL} size={34} o={rp(t, cd - 0.1)} /></g>
    {/* calendar + flag */}
    <g opacity={rp(t, en - 0.3, 0.4)}>
      <rect x={1180} y={180} width={420} height={330} rx={18} fill="rgba(4,9,13,0.5)" stroke={W(0.6)} strokeWidth={2} />
      <line x1={1180} x2={1600} y1={240} y2={240} stroke={W(0.4)} />
      {Array.from({ length: 28 }, (_, i) => <rect key={i} x={1206 + (i % 7) * 56} y={262 + Math.floor(i / 7) * 58} width={40} height={40} rx={6} fill="none" stroke={i === 25 ? GOLD : W(0.3)} strokeWidth={i === 25 ? 2.4 : 1.2} strokeDasharray={i === 25 ? undefined : "3 5"} />)}
      <g transform={`translate(${1206 + 4 * 56 + 20},${262 + 3 * 58 + 20}) scale(${t >= en ? 0.88 + 0.12 * slam(t, en) : 1})`}>
        <line x1={0} x2={0} y1={0} y2={lerp(0, -150, flag)} stroke={GOLD} strokeWidth={4} strokeLinecap="round" />
        <path d={`M0,${-150 * flag} L${70 * flag},${-125 * flag} L0,${-100 * flag} Z`} fill={GOLD} fillOpacity={0.3} stroke={GOLD} strokeWidth={2.4} />
      </g>
      <Rings x={1426} y={436} t={t} at={en} c={GOLD} R={200} n={2} />
    </g>
    <g transform={`translate(1390,580) scale(${pop(t, ew)})`}><Pill x={0} y={0} s="end date" bg={GOLD} size={34} o={rp(t, ew - 0.1)} /></g>
    {/* forward timeline */}
    <g opacity={rp(t, lg - 0.3, 0.4)}>
      <line x1={NOW} x2={1760} y1={Y} y2={Y} stroke={W(0.35)} strokeWidth={1.6} strokeDasharray="4 8" />
      <line x1={NOW} x2={NOW} y1={Y - 70} y2={Y + 50} stroke={C.peach} strokeWidth={2.5} />
      <Lb x={NOW} y={Y + 90} s="now" size={30} c={C.peach} />
    </g>
    <EmptySlots t={t} x0={NOW + 80} y={Y} n={14} dx={100} b={lg} step={0.22} w={60} h={84} col={TEAL} q={ex} />
    <g transform={`translate(960,${Y - 100}) scale(${pop(t, mo)})`}><Pill x={0} y={0} s="month by month" bg={TEAL} size={32} o={rp(t, mo - 0.1)} /></g>
  </Svg>;
};

// ═════════ pubf / count · two STAMPS: "failures · published" (coral ✕ marks inside) and "versions tried · published" (unlabelled tally strokes, no count).
//   b = [failures, count, versions, tried]
export const Publish11: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [fl, cn, vs, tr] = b; const Y = 450;
  const shk = (t0: number, a: number) => t > t0 && t < t0 + 0.35 ? Math.sin((t - t0) * 60) * a * (1 - (t - t0) / 0.35) : 0;
  const seal = (x: number, t0: number, col: string, inner: React.ReactNode, l1: string, l2: string, l2at: number) => {
    const hit = c01((t - t0) / 0.16); const sc = t < t0 ? 1.3 : lerp(1.3, 1, hit * hit); const op = t < t0 ? 0 : c01((t - t0) / 0.1); const sx = x + shk(t0, 7);
    return <g>
      {[0, 1, 2].map((k) => { const ph = rp(t, t0 + k * 0.1, 0.9, EZ); return ph > 0 && ph < 1 ? <circle key={k} cx={x} cy={Y} r={250 + ph * 230} fill="none" stroke={k ? W(0.5) : col} strokeOpacity={0.6 * (1 - ph)} strokeWidth={3 - k * 0.8} /> : null; })}
      <g transform={`translate(${sx},${Y}) scale(${sc}) translate(${-x},${-Y})`} opacity={op}>
        <TickRing x={x} y={Y} r={262} t={t} n={96} major={8} c={col} spin={1.5} />
        <circle cx={x} cy={Y} r={240} fill="rgba(4,9,13,0.5)" stroke={col} strokeWidth={3} />
        <circle cx={x} cy={Y} r={222} fill="none" stroke={col} strokeWidth={1.2} strokeDasharray="2 6" />
        {inner}
        <Lb x={x} y={Y + 60} s={l1} size={50} c="#fff" w={400} />
        <Lb x={x} y={Y + 124} s={l2} size={44} c={col} w={400} o={rp(t, l2at - 0.15, 0.35)} />
      </g></g>; };
  const xs = <g>{Array.from({ length: 7 }, (_, k) => { const a = (k / 7) * Math.PI * 2 + t * 0.4; const x = 600 + Math.cos(a) * 80, y = Y - 70 + Math.sin(a) * 50; return <g key={k} opacity={rp(t, fl - 0.1 + k * 0.06, 0.3)}><path d={`M${x - 10},${y - 10} L${x + 10},${y + 10} M${x + 10},${y - 10} L${x - 10},${y + 10}`} stroke={NEG} strokeWidth={3} strokeLinecap="round" /></g>; })}</g>;
  const tally = <NBox x={1320} y={Y - 80} t={t} e={rp(t, vs - 0.2, 0.4)} c={GOLD} />;
  return <Svg>
    {seal(600, 0, NEG, xs, "failures", "published", fl)}
    {seal(1320, cn, GOLD, tally, "versions tried", "published", tr)}
  </Svg>;
};

// ═════════ joke / joke2 · the one test I can't cheat: a clock whose hands race; the future half is dashed and EMPTY; "?" on "answer".
//   b = [test, cheat, joke2, answer, yet]
export const Clock11: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ts, ch, j2, an, yt] = b; const CX = 960, CY = 450, R = 270; const fut = rp(t, j2, 0.7, EIO); const sp = t < yt ? 1 : 0.2;
  const h1 = t * 2.2 * sp + (t >= yt ? yt * 2.2 * 0.8 : 0), h2 = t * 0.4;
  return <Svg>
    <circle cx={CX} cy={CY} r={R} fill="rgba(4,9,13,0.45)" stroke={W(0.7)} strokeWidth={2.2} pathLength={1} strokeDasharray={`${rp(t, 0, 0.8, EIO)} 1`} />
    {Array.from({ length: 12 }, (_, i) => { const a = -Math.PI / 2 + (i / 12) * Math.PI * 2; return <line key={i} x1={CX + Math.cos(a) * (R - 26)} y1={CY + Math.sin(a) * (R - 26)} x2={CX + Math.cos(a) * (R - 6)} y2={CY + Math.sin(a) * (R - 6)} stroke={W(0.7)} strokeWidth={i % 3 === 0 ? 4 : 2} />; })}
    {fut > 0 && <path d={`M${CX},${CY - R - 20} A${R + 20},${R + 20} 0 0 1 ${CX},${CY + R + 20}`} fill="none" stroke={TEAL} strokeWidth={3} strokeDasharray="10 9" strokeDashoffset={-t * 16} opacity={fut} />}
    <line x1={CX} y1={CY} x2={CX + Math.cos(h1 - Math.PI / 2) * (R - 50)} y2={CY + Math.sin(h1 - Math.PI / 2) * (R - 50)} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
    <line x1={CX} y1={CY} x2={CX + Math.cos(h2 - Math.PI / 2) * (R - 110)} y2={CY + Math.sin(h2 - Math.PI / 2) * (R - 110)} stroke={GOLD} strokeWidth={6} strokeLinecap="round" />
    <circle cx={CX} cy={CY} r={10} fill={GOLD} />
    <g opacity={rp(t, an - 0.1)}><Lb x={CX + R + 160} y={CY + 50} s="?" size={160} c={TEAL} w={300} /></g>
    <Rings x={CX} y={CY} t={t} at={an} c={TEAL} R={330} n={2} />
    <g transform={`translate(480,300) scale(${pop(t, ts)})`}><Pill x={0} y={0} s="1 test" size={34} o={rp(t, ts - 0.1)} /></g>
    <g transform={`translate(480,380) scale(${pop(t, ch)})`}><Pill x={0} y={0} s="can't cheat" bg={POS} size={34} o={rp(t, ch - 0.1)} /></g>
    <g opacity={fut}><Pill x={CX + R + 160} y={CY + 140} s="not happened" bg={TEAL} size={30} /></g>
  </Svg>;
};

// ═════════ hook · back to the question: the 8 blueprint rings breathe faintly behind a big "?".
export const Hook11: React.FC<{ t: number }> = ({ t }) => <>
  <Svg><Blue8 x={960} y={470} t={t} e={rp(t, 0, 1.0)} r0={250} dr8={30} o={0.35} /></Svg>
  <QMark t={t} at={0.05} x={960} y={470} size={340} />
</>;

export { Big, Glow, rng, display };
