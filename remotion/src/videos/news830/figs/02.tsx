// NEWS830 v1 · 02_context — the paper trail: real, dated artifacts (EXT, verified) as thin-line NewsCards on a to-scale year trail 2003 → 2025, then back to Oct 13, 2022.
// Printed numbers: 11.4 bp / 1.1 bp / >60% (EXT.savor), +49 bp / 24 h (EXT.lucca), $7,585 · 1 contract · 60 s · 9:33 · +596 (SRC.oct22), S&P 500 −2.4% / +2.6% (EXT.ap22),
// 2019 (EXT.presser.from), 43 days (EXT.shutdown.days). Schematic glyphs (jump / bad news hits harder / month slots) carry NO numbers.
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, POS, NEG, C, display, Link, Pulse, TickRing, arc, count, MINUS, Clock, NewsCard, ZeroBars, pct, money } from "../motifs";
import { QMark } from "../story";
import { Pop, back, drift } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { shake } from "../../exits1/figs/01";
import { LogoAt } from "../../gpt2/media";
import { SRC, EXT } from "../data";
import { WHalo, Charge, Shutter, Glitch, OctPath, octPt, LapRing, Stamp, Clock830 } from "./01";

const O = SRC.oct22;

// ───────────── the paper trail (to-scale years) ─────────────
export const YRS = [2003, 2013, 2015, 2019, 2022, 2025];
const TY = 96; const tx = (y: number) => 260 + (y - 2003) * 62;
/** to-scale year trail at the top. `on` = index of the lit year (YRS), `at` = when the packet arrives from `from` (index). */
export const Trail: React.FC<{ t: number; on?: number; from?: number; at?: number; e?: number }> = ({ t, on, from, at = 0, e = 1 }) => {
  const ee = c01(e); const x0 = tx(2003) - 40, x1 = tx(2025) + 40;
  const pk = on !== undefined && from !== undefined ? rp(t, at - 0.45, 0.45, EIO) : 1; const px = on !== undefined && from !== undefined ? lerp(tx(YRS[from]), tx(YRS[on]), pk) : 0;
  return <g opacity={ee}>
    <line x1={x0} x2={lerp(x0, x1, ee)} y1={TY} y2={TY} stroke={W(0.35)} strokeWidth={1.6} strokeDasharray="3 7" />
    {Array.from({ length: 23 }, (_, i) => <line key={i} x1={tx(2003 + i)} x2={tx(2003 + i)} y1={TY - 6} y2={TY + 6} stroke={W(0.25)} strokeWidth={1.2} />)}
    {YRS.map((y, i) => { const lit = on === i && pk >= 1; const was = false;
      return <g key={y}>
        <circle cx={tx(y)} cy={TY} r={lit ? 11 + 2 * Math.sin(t * 5) : 7} fill={lit ? GOLD : was ? W(0.8) : "none"} stroke={lit ? GOLD : W(0.6)} strokeWidth={1.6} />
        <Lb x={tx(y)} y={TY + 46} s={String(y)} size={28} c={lit ? GOLD : W(0.55)} />
        {lit && <circle cx={tx(y)} cy={TY} r={26 + 4 * Math.sin(t * 3)} fill="none" stroke={GOLD} strokeOpacity={0.4} strokeWidth={1.5} />}
      </g>; })}
    {on !== undefined && from !== undefined && pk > 0 && pk < 1 && <circle cx={px} cy={TY} r={9} fill="#fff" />}
    {on !== undefined && t >= at && <Rings x={tx(YRS[on])} y={TY} t={t} at={at} c={GOLD} R={120} n={2} />}
  </g>;
};

/** a NewsCard that slides in from the left with overshoot at `at` (+ shutter), dims after `dim`. */
const Card: React.FC<{ t: number; at: number; head: string; title: string; x?: number; y?: number; w?: number; c?: string; dim?: number; num?: string }> =
  ({ t, at, head, title, x = 560, y = 300, w = 860, c = POS, dim, num }) => {
  const s = back(t, at, 0.5); if (s <= 0.001) return null; const dx = lerp(-260, 0, Math.min(1, s)) + (s > 1 ? (s - 1) * 60 : 0);
  const h = 120 + title.split("|").length * 46 * 1.2; const o = dim === undefined ? 1 : 1 - 0.4 * rp(t, dim, 0.4);
  return <g opacity={o}><g transform={`translate(${dx},0)`}><NewsCard t={t - at} x={x} y={y} w={w} head={head} title={title} c={c} e={rp(t, at, 0.4)} num={num} /></g>
    <Shutter x={x} y={y} w={w} h={h} t={t} at={at + 0.12} /></g>;
};

// ── ctx · transition: the Oct-2022 day sits in the middle, the paper trail draws back in time ("paper" → blank cards fan, "trail" → year nodes).
// b = [paper, trail]
export const X0Trail: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [paper, trail] = b;
  return <Svg>
    <Trail t={t} e={rp(t, trail - 0.3, 0.7, EIO)} />
    <OctPath t={t} x={640} y={330} w={460} h={300} mint={1} o={0.9} sw={2.6} />
    <Clock830 t={t} x={330} y={480} r={120} e={rp(t, 0, 0.5)} />
    {[0, 1, 2].map((k) => { const s = back(t, paper + k * 0.12, 0.45); if (s <= 0.001) return null; const cx = 1500 + (k - 1) * 70 * s, cy = 500 - k * 26, rot = (k - 1) * 8 * s;
      return <g key={k} transform={`translate(${cx},${cy}) rotate(${rot}) scale(${s})`}>
        <rect x={-150} y={-190} width={300} height={380} rx={18} fill="rgba(4,9,13,0.7)" stroke={W(0.6)} strokeWidth={2} />
        {[0, 1, 2, 3, 4].map((j) => <line key={j} x1={-110} x2={j === 0 ? 40 : 110} y1={-130 + j * 52} y2={-130 + j * 52} stroke={j === 0 ? POS : W(0.3)} strokeWidth={j === 0 ? 6 : 4} strokeLinecap="round" strokeDasharray={j === 0 ? undefined : "14 10"} />)}
      </g>; })}
    {t >= paper && <Rings x={1450} y={480} t={t} at={paper} c="#fff" R={380} n={3} />}
    <Link x1={1250} y1={480} x2={1330} y2={480} t={t} at={trail} d={0.3} c={W(0.6)} />
    <Link x1={1450} y1={290} x2={tx(2022)} y2={TY + 20} t={t} at={trail} d={0.4} c={GOLD} bend={0.2} />
  </Svg>;
};

/** to-scale bp bars (own component: ROLL duration control). */
const BpBar: React.FC<{ t: number; x: number; y0: number; v: number; at: number; d: number; scale: number; c: string; k: string; size?: number; fmt?: (v: number) => string }> =
  ({ t, x, y0, v, at, d, scale, c, k, size = 76, fmt = (q) => `${q.toFixed(1)} bp` }) => {
  if (t < at - 0.02) return null; const g = rp(t, at, d, EIO); const hh = v * scale * g; const bw = 150;
  return <g>
    <rect x={x - bw / 2} y={y0 - hh} width={bw} height={Math.max(1, hh)} fill={c} fillOpacity={0.16} stroke={c} strokeWidth={2.4} rx={4} />
    <rect x={x - bw / 2 + 8} y={y0 - hh} width={bw - 16} height={3} fill={c} opacity={0.5 + 0.5 * Math.sin(t * 4 + x)} />
    <Big x={x} y={y0 - hh - 28} s={fmt(t >= at + d ? v : Math.round(v * g * 10) / 10)} size={size} c={c} />
    <Lb x={x} y={y0 + 48} s={k} size={32} c={W(0.85)} />
  </g>;
};

// ── sw → lm · JFQA 2013 Savor · Wilson. sw paper_slide (card + 2013 node) · sw2 authors pill · bp114 ROLL 1.0 s "11.4 bp" (ding) · eleven accent ·
// bp11 pill_down "1.1 bp" (to scale) · p60 riser→cash: premium ring fills to 60 % + ">60%" · p60b "yearly stock premium".
// b = [sw, thirteen, sw2, wilson, bp114, days, stocks, eleven, points, bp11, one, p60, percent, p60b, yearly]
export const X1Savor: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [sw, th, sw2, wil, bp114, days, stocks, eleven, points, bp11, one, p60, percent, p60b, yearly] = b; const S = EXT.savor;
  const land = bp114 + 1.0; const BY = 770, SC = 32; const RX = 400, RY = 690, RR = 112;
  const fill = rp(t, p60 - 0.05, 0.7, EIO); const cashK = t >= p60 ? 1 + 0.1 * Math.exp(-(t - p60) * 6) * Math.cos((t - p60) * 22) : 1;
  return <Svg>
    <Trail t={t} on={1} from={4} at={th} />
    <Card t={t} at={sw} head={`${S.venue} · ${S.year}`} title={"How Much Do Investors Care|About Macroeconomic Risk?"} />
    <Pop x={560} y={485} t={t} at={sw2 - 0.05}><Pill x={560} y={485 + drift(t, 0, 3)} s={S.who} size={42} /></Pop>
    {t >= wil && t < bp114 + 0.3 && <Pulse x={560} y={485} t={t} at={wil} c="#fff" R={200} n={2} />}
    {/* the question, still on screen until the numbers arrive */}
    <OctPath t={t} x={1200} y={330} w={500} h={260} sw={2.4} mint={1} o={0.65 * (1 - rp(t, bp114 - 0.3, 0.4))} />
    {t >= sw2 && t < bp114 && <Link x1={760} y1={485} x2={1190} y2={420} t={t} at={sw2 + 0.2} d={0.4} c={W(0.5)} bend={-0.15} />}
    {/* the two bars, to scale (bp per day) */}
    <line x1={1060} x2={lerp(1060, 1740, rp(t, sw2, 0.6, EIO))} y1={BY} y2={BY} stroke={W(0.6)} strokeWidth={2} opacity={rp(t, sw2, 0.3)} />
    <BpBar t={t} x={1200} y0={BY} v={S.ann} at={bp114} d={1.0} scale={SC} c={POS} k="announcement days" />
    {t >= land && <WHalo x={1200} y={BY - S.ann * SC - 52} w={330} h={90} t={t} at={land} c={POS} R={80} />}
    {t >= eleven && <Pulse x={1200} y={BY - S.ann * SC - 52} t={t} at={eleven} c={POS} R={200} n={2} />}
    {t >= points && <Rings x={1200} y={BY - S.ann * SC / 2} t={t} at={points} c={POS} R={260} n={2} />}
    <Pop x={1400} y={235} t={t} at={stocks - 0.05}><Pill x={1400} y={235 + drift(t, 2, 3)} s="stocks · per day" size={36} /></Pop>
    <BpBar t={t} x={1580} y0={BY} v={S.other} at={bp11} d={0.45} scale={SC} c="#fff" k="other days" size={68} />
    {t >= one && <Pulse x={1580} y={BY - 70} t={t} at={one} c="#fff" R={160} n={2} />}
    <Link x1={560} y1={530} x2={1100} y2={BY - 200} t={t} at={days} d={0.4} c={W(0.5)} bend={0.15} />
    {/* the yearly premium ring: > 60 % of it lands on those days */}
    <Charge x={RX} y={RY} t={t} end={p60} d={0.9} c={POS} R={300} />
    <g opacity={Math.max(0.35 * rp(t, sw2, 0.5), rp(t, p60 - 0.9, 0.4))} transform={`translate(${RX},${RY}) scale(${cashK}) translate(${-RX},${-RY})`}>
      <TickRing x={RX} y={RY} r={RR + 14} t={t} n={60} major={6} c={W(0.4)} spin={2} />
      <circle cx={RX} cy={RY} r={RR} fill="rgba(4,9,13,0.5)" stroke={W(0.35)} strokeWidth={10} />
      {fill > 0 && <path d={arc(RX, RY, RR, 0, Math.max(0.001, (S.premium / 100) * fill))} fill="none" stroke={POS} strokeWidth={10} />}
      <Lb x={RX} y={RY + 14} s="yearly" size={30} c={W(0.75)} />
    </g>
    {t >= p60 && <Rings x={RX} y={RY} t={t} at={p60} c={POS} R={340} n={4} />}
    {t >= p60 && Array.from({ length: 9 }, (_, i) => { const u = c01((t - p60) / 0.9); const a = -Math.PI / 2 + (i - 4) * 0.4; const d = 140 + 300 * u;
      return <circle key={i} cx={RX + Math.cos(a) * d} cy={RY + Math.sin(a) * d * 0.7} r={9} fill="none" stroke={POS} strokeWidth={3} opacity={1 - u} />; })}
    <g opacity={rp(t, p60, 0.2)}><Big x={560} y={720} s={`>${S.premium}%`} size={110} c={POS} a="start" /></g>
    {t >= percent && <WHalo x={700} y={680} w={300} h={100} t={t} at={percent} c={POS} R={70} />}
    <g opacity={rp(t, yearly - 0.1, 0.3)}><Lb x={566} y={790} s="of the yearly stock premium" size={32} c={W(0.85)} a="start" /></g>
    {t >= p60b && <Pulse x={RX} y={RY} t={t} at={p60b} c={POS} R={200} n={2} />}
  </Svg>;
};

/** 24-hour ring: an arc sweeps 24 h (full turn from the bottom) and ends on a GOLD "Fed" mark. */
const Ring24: React.FC<{ t: number; x: number; y: number; r: number; at: number; d: number; fed: number; e?: number }> = ({ t, x, y, r, at, d, fed, e = 1 }) => {
  const u = rp(t, at, d, EIO); const ee = c01(e); const A = (f: number) => Math.PI / 2 + f * Math.PI * 2; const hx = x + Math.cos(A(u)) * r, hy = y + Math.sin(A(u)) * r;
  return <g opacity={ee}>
    {Array.from({ length: 24 }, (_, i) => { const a = A(i / 24); const L = i % 6 === 0 ? 22 : 11; return <line key={i} x1={x + Math.cos(a) * (r + 10)} y1={y + Math.sin(a) * (r + 10)} x2={x + Math.cos(a) * (r + 10 + L)} y2={y + Math.sin(a) * (r + 10 + L)} stroke={W(0.5)} strokeWidth={i % 6 === 0 ? 2 : 1.2} />; })}
    <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.45)" stroke={W(0.25)} strokeWidth={1.4} />
    {u > 0.002 && <path d={arc(x, y, r, 0.5, 0.5 + Math.min(0.9999, u))} fill="none" stroke={POS} strokeWidth={6} strokeLinecap="round" />}
    {u > 0.002 && u < 1 && <circle cx={hx} cy={hy} r={10} fill="#fff" />}
    <Big x={x} y={y + 30} s={`${Math.round(u * EXT.lucca.hours)} h`} size={r * 0.62} c={u >= 1 ? POS : "#fff"} />
    {t >= fed - 0.05 && <g><circle cx={x} cy={y + r} r={14 + 2 * Math.sin(t * 5)} fill={GOLD} /><Rings x={x} y={y + r} t={t} at={fed} c={GOLD} R={200} n={3} /></g>}
  </g>;
};

// ── lm → abdv · Journal of Finance 2015 (Lucca · Moench, "The Pre-FOMC Announcement Drift"): lm paper_slide · lm2 head pulse · bp49 ROLL 0.9 s "+49 bp" (ding) ·
// h24 ticking: a 24 h arc sweeps the ring · h24b "before the Fed" → GOLD Fed mark.   b = [lm, fifteen, lm2, journal, bp49, points, h24, twenty4, h24b, fed]
export const X2Lucca: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [lm, fif, lm2, jour, bp49, points, h24, tw4, h24b, fed] = b; const L = EXT.lucca; const land = bp49 + 0.9; const RX = 1420, RY = 610;
  const v = Math.round(count(t, bp49, 0.9, L.bp)); const nk = t >= land ? 1 + 0.12 * Math.exp(-(t - land) * 7) : 1;
  return <Svg>
    <Trail t={t} on={2} from={1} at={fif} />
    <Card t={t} at={lm} head={`${L.venue} · ${L.year}`} title={"The Pre-FOMC|Announcement Drift"} />
    {t >= lm2 && t < bp49 && <Pulse x={300} y={230} t={t} at={lm2} c={POS} R={160} n={2} />}
    <Pop x={560} y={485} t={t} at={jour - 0.05}><Pill x={560} y={485 + drift(t, 0, 3)} s={L.who} size={42} /></Pop>
    <g opacity={rp(t, bp49 - 0.05, 0.15)} transform={`translate(${RX},300) scale(${nk}) translate(${-RX},-300)`}><Big x={RX} y={330} s={`+${v} bp`} size={150} c={POS} /></g>
    {t >= land && <WHalo x={RX} y={285} w={480} h={140} t={t} at={land} c={POS} R={90} />}
    {t >= bp49 && <Rings x={RX} y={285} t={t} at={bp49} c={POS} R={380} n={3} />}
    {t >= points && <Pulse x={RX} y={285} t={t} at={points} c={POS} R={220} n={2} />}
    <Ring24 t={t} x={RX} y={RY} r={150} at={h24} d={h24b + 0.4 - h24} fed={fed} e={Math.max(0.35 * rp(t, lm2, 0.4), rp(t, h24 - 0.3, 0.4))} />
    {t >= tw4 && <Pulse x={RX} y={RY} t={t} at={tw4} c="#fff" R={240} n={2} />}
    <Pop x={RX} y={RY + 240} t={t} at={h24b - 0.05}><Pill x={RX} y={RY + 240} s="before the Fed" size={42} bg={GOLD} /></Pop>
    <Link x1={RX - 170} y1={RY} x2={700} y2={520} t={t} at={h24} d={0.4} c={W(0.5)} bend={-0.15} />
    {/* the 8:30 clock rests bottom-left (the thread of the story) */}
    <Clock830 t={t} x={330} y={700} r={105} e={rp(t, 0.1, 0.5)} o={0.7} />
  </Svg>;
};

// ── abdv → ap · AER 2003 (Andersen · Bollerslev · Diebold · Vega): abdv paper_slide · currencies TEAL pill · jump punch: a step-jump glyph at a GOLD news mark ·
// bad glass_crack: the step splits, coral "bad" step bigger than mint "good" (schematic, no values) · bad2 "bad news hits harder".
// b = [abdv, currencies, jump, news, bad, bad2, harder]
export const X3Abdv: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [abdv, cur, jump, news, bad, bad2, harder] = b; const A = EXT.abdv;
  const GX = 1080, GW = 700, GY = 470, NX = GX + GW * 0.45; const sx = shake(t, jump, 14) + shake(t, bad, 18);
  const st = rp(t, jump, 0.18, EIO); const sp = rp(t, bad, 0.35, EIO);
  const crack = (x: number, y: number, k: number) => <g opacity={rp(t, bad, 0.1)}>{[[-40, -30], [35, -45], [50, 20], [-30, 40], [10, 55]].map(([dx, dy], i) =>
    <path key={i} d={`M${x},${y} L${x + dx * 0.5 * k},${y + dy * 0.4 * k} L${x + dx * k},${y + dy * k}`} fill="none" stroke={NEG} strokeWidth={2} />)}</g>;
  return <Svg><g transform={`translate(${sx},0)`}>
    <Trail t={t} on={0} from={2} at={abdv + 0.3} />
    <Card t={t} at={abdv} head={`${A.venue} · ${A.year}`} title={"Micro Effects of|Macro Announcements"} />
    <Pop x={560} y={485} t={t} at={abdv + 0.25}><Pill x={560} y={485} s="Andersen · Bollerslev · Diebold · Vega" size={28} /></Pop>
    <Pop x={560} y={600} t={t} at={cur - 0.05}><Pill x={560} y={600 + drift(t, 0, 3)} s="€ ¥  currencies" size={44} bg={TEAL} /></Pop>
    {/* the step glyph */}
    <g opacity={rp(t, abdv + 0.1, 0.4)}>
      <line x1={NX} x2={NX} y1={GY - 230} y2={GY + 230} stroke={GOLD} strokeWidth={2} strokeDasharray="4 6" />
      <Lb x={NX} y={GY - 250} s="news" size={32} c={GOLD} o={rp(t, news - 0.1, 0.3) * 0.6 + 0.4} />
      <path d={`M${GX},${GY} L${NX},${GY}`} stroke={TEAL} strokeWidth={3} />
      {sp < 1 && <path d={`M${NX},${GY} L${NX},${GY - 110 * st} L${GX + GW},${GY - 110 * st}`} fill="none" stroke={TEAL} strokeWidth={3} opacity={1 - sp} />}
      {sp > 0 && <><path d={`M${NX},${GY} L${NX},${GY - 90 * sp} L${GX + GW},${GY - 90 * sp}`} fill="none" stroke={POS} strokeWidth={3} />
        <path d={`M${NX},${GY} L${NX},${GY + 200 * sp} L${GX + GW},${GY + 200 * sp}`} fill="none" stroke={NEG} strokeWidth={4} />
        <path d={`M${NX},${GY + 200 * sp} L${GX + GW},${GY + 200 * sp}`} stroke={NEG} strokeOpacity={0.15} strokeWidth={18} />
        <Lb x={GX + GW - 10} y={GY - 90 * sp - 18} s="good news" size={32} c={POS} a="end" o={sp} />
        <Lb x={GX + GW - 10} y={GY + 200 * sp - 18} s="bad news" size={32} c={NEG} a="end" o={sp} />
        {crack(NX + 140, GY + 200 * sp, 1.4)}</>}
      <circle cx={NX} cy={GY} r={9 + 2 * Math.sin(t * 5)} fill={GOLD} />
    </g>
    {t >= jump && <Rings x={NX} y={GY} t={t} at={jump} c={TEAL} R={360} n={3} />}
    {t >= news && t < bad && <Pulse x={NX} y={GY - 110} t={t} at={news} c={GOLD} R={160} n={2} />}
    {t >= bad && <Rings x={NX + 140} y={GY + 200} t={t} at={bad} c={NEG} R={420} n={4} />}
    <Pop x={1430} y={820} t={t} at={bad2 - 0.05}><Pill x={1430} y={820 + drift(t, 1, 3)} s={A.finding} size={46} bg={NEG} /></Pop>
    {t >= harder && <Pulse x={NX} y={GY + 200} t={t} at={harder} c={NEG} R={260} n={2} />}
    <Link x1={750} y1={600} x2={GX - 10} y2={GY} t={t} at={cur} d={0.4} c={TEAL} bend={0.1} />
  </g></Svg>;
};

// ── ap → ap2 · back to Oct 13, 2022: ap transition (trail packet → 2022, the dashed day returns) · usd cash: coin ring + "1 contract" + 60 s lap,
// "seven thousand…" ROLL → "$7,585" lands · low ticking+blip: the clock hand ticks 8:30 → 9:33 (mint 9:30 open), "low 9:33" pill · rally riser→pill_up "+596 pts".
// b = [ap, october, usd, contract, dropW, seven, dollars, low, lowW, nine, rally, five, ninety, back]
export const X4Oct: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ap, oct, usd, contract, dropW, seven, dollars, low, lowW, nine, rally, five, ninety, backW] = b;
  const X = 700, Y = 250, Wd = 900, H = 440; const P = [0, 1, 2, 3].map((i) => octPt(i, X, Y, Wd, H));
  const e3 = rp(t, rally - 0.05, 0.9, EIO); const mv = rp(t, seven, 1.0, EIO); const v = Math.round(count(t, seven, 1.0, O.usd));
  const hand = t < low ? 30 : lerp(30, 93, Math.floor(rp(t, low, nine + 0.25 - low, EIO) * 63) / 63);
  const cashK = t >= usd ? 1 + 0.12 * Math.exp(-(t - usd) * 6) * Math.cos((t - usd) * 22) : 1;
  const dimUsd = 1 - 0.55 * rp(t, low, 0.4); const dimLow = 1 - 0.4 * rp(t, rally, 0.4);
  const ry = rp(t, rally, 1.0, EIO); const rv = Math.round(count(t, rally, 1.0, O.rally));
  return <>
    <Svg>
      <Trail t={t} on={4} from={0} at={ap + 0.5} />
      <OctPath t={t} x={X} y={Y} w={Wd} h={H} e1={rp(t, 0.05, 0.4)} e2={rp(t, 0.35, 0.4)} e3={e3} mint={t >= rally ? 1 : 0} />
      {t >= oct && <Pulse x={P[0][0]} y={P[0][1]} t={t} at={oct} c={GOLD} R={180} n={2} />}
      <g opacity={rp(t, oct - 0.1, 0.3)}><Lb x={P[0][0]} y={P[0][1] - 46} s="8:30" size={40} c={GOLD} /></g>
      {/* the market clock: 8:30 GOLD, 9:30 open mint, hand ticks to the low */}
      <Clock t={t} x={360} y={640} r={150} e={rp(t, 0.1, 0.5)} hand={hand} time={false} marks={[{ m: 30, k: "8:30", c: GOLD }, { m: 90, k: "9:30", c: POS }]} />
      {t >= low && <Rings x={360} y={640} t={t} at={low} c="#fff" R={300} n={2} />}
      <g opacity={rp(t, low, 0.2)}><Big x={360} y={455} s={`${Math.floor(hand / 60) + 8}:${String(Math.floor(hand % 60)).padStart(2, "0")}`} size={64} c={hand >= 93 ? "#fff" : W(0.8)} /></g>
      {/* usd · cash on one contract */}
      <g opacity={dimUsd}>
        {t >= usd && <Rings x={P[1][0]} y={P[1][1]} t={t} at={usd} c={NEG} R={380} n={3} />}
        <g opacity={rp(t, usd - 0.05, 0.2)} transform={`translate(1060,760) scale(${cashK}) translate(-1060,-760)`}>
          <g opacity={rp(t, seven - 0.05, 0.15)}>
          <circle cx={830} cy={770} r={46} fill="none" stroke={NEG} strokeWidth={3} /><circle cx={830} cy={770} r={30 + 3 * Math.sin(t * 5)} fill="none" stroke={NEG} strokeOpacity={0.6} strokeWidth={2} />
          <Lb x={830} y={782} s="$" size={34} c={NEG} />
          <Big x={900} y={820} s={money(v)} size={150} c={NEG} a="start" /></g>
        </g>
        {t >= seven + 1.0 && <WHalo x={1180} y={765} w={560} h={150} t={t} at={seven + 1.0} c={NEG} R={90} />}
        {t >= dollars && <Pulse x={1180} y={765} t={t} at={dollars} c={NEG} R={260} n={2} />}
        <Pop x={1600} y={720} t={t} at={contract - 0.05}><Pill x={1600} y={720 + drift(t, 0, 3)} s="1 contract" size={40} /></Pop>
        <Pop x={1600} y={810} t={t} at={contract + 0.25}><Pill x={1600} y={810 + drift(t, 1, 3)} s="in 60 s" size={40} /></Pop>
        {t >= dropW && <Rings x={(P[0][0] + P[1][0]) / 2} y={(P[0][1] + P[1][1]) / 2} t={t} at={dropW} c={NEG} R={220} n={2} />}
        <Link x1={P[1][0]} y1={P[1][1] + 20} x2={880} y2={690} t={t} at={usd} d={0.35} c={NEG} />
      </g>
      {/* low · 9:33 */}
      <g opacity={dimLow}>
        {t >= low + 0.3 && <Rings x={P[2][0]} y={P[2][1]} t={t} at={low + 0.3} c="#fff" R={260} n={3} />}
        <Pop x={P[2][0]} y={P[2][1] + 70} t={t} at={lowW - 0.05}><Pill x={P[2][0]} y={P[2][1] + 70} s={`low ${O.low.replace(" am", "")}`} size={44} /></Pop>
        <Link x1={510} y1={600} x2={P[2][0] - 30} y2={P[2][1] + 10} t={t} at={lowW} d={0.4} c={W(0.6)} bend={-0.1} />
      </g>
      {/* rally · +596 off the low */}
      <Charge x={P[2][0]} y={P[2][1]} t={t} end={rally} d={0.9} c={POS} R={340} />
      {t >= rally && <Rings x={P[2][0]} y={P[2][1]} t={t} at={rally} c={POS} R={420} n={3} />}
      <g opacity={rp(t, rally - 0.05, 0.15)} transform={`translate(0,${(1 - ry) * 40})`}><Big x={1640} y={560} s={`+${rv}`} size={130} c={POS} /></g>
      <Pop x={1640} y={625} t={t} at={five - 0.05}><Pill x={1640} y={625} s="pts off the low" size={34} bg={POS} /></Pop>
      {t >= rally + 1.0 && <WHalo x={1640} y={515} w={340} h={110} t={t} at={rally + 1.0} c={POS} R={80} />}
      {t >= ninety && <Pulse x={1640} y={515} t={t} at={ninety} c={POS} R={200} n={2} />}
      {t >= backW && <><Rings x={P[3][0]} y={P[3][1]} t={t} at={backW} c={POS} R={300} n={3} /><Lb x={P[3][0] - 10} y={P[3][1] - 40} s="above 8:30" size={32} c={POS} a="end" o={rp(t, backW, 0.3)} /></>}
    </Svg>
  </>;
};

// ── ap2 → pc · AP, Oct 13, 2022 "Biggest comeback in years": ap2 "AP" + node · comeback paper_slide card · m24 pill_down: S&P 500 −2.4% bar (to scale) · p26 pill_up +2.6% bar.
// b = [ap2, comeback, years, m24, down, p26, six]
export const X5Comeback: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ap2, cb, yrs, m24, down, p26, six] = b; const A = EXT.ap22; const BX = 1370, BY0 = 540, SC = 80;
  return <Svg>
    <Trail t={t} on={4} />
    <OctPath t={t} x={170} y={600} w={420} h={220} sw={2.2} mint={1} o={0.45} />
    <Pop x={560} y={290} t={t} at={ap2 - 0.05} out={cb - 0.15}><Pill x={560} y={290} s="AP" size={64} /></Pop>
    {t >= ap2 && t < cb && <Pulse x={560} y={290} t={t} at={ap2} c="#fff" R={220} n={2} />}
    <Card t={t} at={cb} head={`${A.outlet} · ${A.date}`} title={"Biggest comeback in years"} y={290} />
    {t >= yrs && <WHalo x={560} y={290} w={860} h={175} t={t} at={yrs} c={POS} R={60} />}
    <Pop x={BX - 150} y={330} t={t} at={m24 - 0.05}><Pill x={BX - 150} y={330 + drift(t, 2, 3)} s="S&P 500" size={44} /></Pop>
    <ZeroBars t={t} items={[{ k: "low", v: A.spLow }, { k: "close", v: A.spClose }]} land={[m24, p26]} x={BX} y0={BY0} gap={300} bw={140} scale={SC} fmt={(q) => pct(q, "+")} base="0%" size={72} />
    {t >= m24 && <Rings x={BX - 150} y={BY0 + 100} t={t} at={m24} c={NEG} R={300} n={3} />}
    {t >= down && <Pulse x={BX - 150} y={BY0 - A.spLow * SC} t={t} at={down} c={NEG} R={180} n={2} />}
    {t >= p26 && <Rings x={BX + 150} y={BY0 - 120} t={t} at={p26} c={POS} R={340} n={3} />}
    {t >= six && <WHalo x={BX + 150} y={BY0 - A.spClose * SC - 50} w={250} h={80} t={t} at={six} c={POS} R={70} />}
    <Link x1={990} y1={300} x2={BX - 290} y2={330} t={t} at={m24} d={0.35} c={W(0.5)} />
  </Svg>;
};

/** broadcast "live" glyph: a dot with expanding arcs. */
const Live: React.FC<{ t: number; x: number; y: number; at: number }> = ({ t, x, y, at }) => { const e = back(t, at, 0.4); if (e <= 0.001) return null;
  return <g transform={`translate(${x},${y}) scale(${e})`}>
    <circle r={16} fill={NEG} opacity={0.6 + 0.4 * Math.sin(t * 6)} />
    {[0, 1, 2].map((k) => { const ph = ((t * 0.8) + k / 3) % 1; return <g key={k} opacity={1 - ph}><path d={arc(0, 0, 30 + ph * 60, 0.08, 0.42)} fill="none" stroke="#fff" strokeWidth={2.5} /><path d={arc(0, 0, 30 + ph * 60, 0.58, 0.92)} fill="none" stroke="#fff" strokeWidth={2.5} /></g>; })}
  </g>; };

// ── pc → shut · shutter+impact: Bond Buyer card (2018) + node 2019 · pc2 Fed logo · "live press conference" broadcast glyph + pill.
// b = [pc, nineteen, pc2, decision, live, press]
export const X6Presser: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [pc, nin, pc2, dec, live, press] = b; const P = EXT.presser;
  return <>
    <Svg>
      <Trail t={t} on={3} from={4} at={nin} />
      <Card t={t} at={pc} head={`${P.outlet} · ${P.date}`} title={"Press conference|after every meeting"} />
      <Pop x={560} y={530} t={t} at={nin - 0.05}><Pill x={560} y={530 + drift(t, 0, 3)} s={`since ${P.from}`} size={48} bg={GOLD} /></Pop>
      {t >= pc && <Rings x={560} y={300} t={t} at={pc} c="#fff" R={520} n={3} />}
      <TickRing x={1400} y={400} r={170} t={t} n={72} major={6} c={TEAL} o={0.55} e={rp(t, pc2 - 0.2, 0.5)} />
      {t >= pc2 && <Rings x={1400} y={400} t={t} at={pc2} c={TEAL} R={380} n={3} />}
      {t >= dec && <Pulse x={1400} y={400} t={t} at={dec} c={TEAL} R={260} n={2} />}
      <Live t={t} x={1400} y={700} at={live - 0.05} />
      <Pop x={1400} y={820} t={t} at={press - 0.05}><Pill x={1400} y={820 + drift(t, 1, 3)} s="live press conference" size={42} /></Pop>
      <Link x1={1400} y1={590} x2={1400} y2={660} t={t} at={live} d={0.3} c={W(0.6)} />
      <Link x1={990} y1={300} x2={1220} y2={390} t={t} at={pc2} d={0.35} c={TEAL} />
      <Clock830 t={t} x={330} y={740} r={95} o={0.55} />
    </Svg>
    <LogoAt slug="federal-reserve" t={t} at={pc2 - 0.1} x={1400} y={400} h={150} />
  </>;
};

/** month slot (a jobs report): solid mint when it came out, dashed/empty when not. */
const Slot: React.FC<{ x: number; y: number; t: number; gone: number; hl?: boolean; e: number }> = ({ x, y, t, gone, hl, e }) => {
  if (e <= 0.001) return null; const g = c01(gone);
  return <g transform={`translate(${x},${y}) scale(${e})`}>
    <rect x={-60} y={-80} width={120} height={160} rx={14} fill={POS} fillOpacity={0.12 * (1 - g)} stroke={g > 0.5 ? NEG : hl ? POS : W(0.5)} strokeWidth={hl ? 3 : 2} strokeDasharray={g > 0.5 ? "8 8" : undefined} />
    {[0, 1, 2].map((j) => <line key={j} x1={-36} x2={j === 2 ? 10 : 36} y1={-36 + j * 30} y2={-36 + j * 30} stroke={hl ? POS : W(0.45)} strokeWidth={4} strokeLinecap="round" opacity={1 - g} />)}
    {g > 0.5 && <path d="M-26,-26 L26,26 M26,-26 L-26,26" stroke={NEG} strokeOpacity={0.5} strokeWidth={2} />}
    {hl && <circle r={100 + 4 * Math.sin(t * 3)} fill="none" stroke={g > 0.5 ? NEG : POS} strokeOpacity={0.35} strokeWidth={1.5} strokeDasharray="3 7" />}
  </g>;
};

// ── shut → why · impact_metal: AP Nov 19, 2025 card + node 2025 · d43 ROLL 0.9 s "43 days" → stamp "SHUTDOWN" · miss glitch: the October jobs-report slot goes dashed/empty ·
// joke: the monthly slots pulse in turn ("every month") · joke2 record_scratch: "SKIPPED" stamp.
// b = [shut, d43, shutdown, miss, october, jobs, never, joke, month, joke2]
export const X7Shut: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [shut, d43, shutW, miss, oct, jobs, never, joke, month, joke2] = b; const S = EXT.shutdown; const land = d43 + 0.9;
  const v = Math.round(count(t, d43, 0.9, S.days)); const nk = t >= land ? 1 + 0.12 * Math.exp(-(t - land) * 7) : 1; const sx = shake(t, shut, 14) + shake(t, joke2, 16);
  const xs = [760, 920, 1080, 1240, 1400, 1560, 1720]; const OI = 3;
  return <Svg><g transform={`translate(${sx},0)`}>
    <Trail t={t} on={5} from={3} at={shut + 0.3} />
    <Card t={t} at={shut} head={`${S.outlet} · ${S.date}`} title={"No full October|jobs report"} />
    {t >= shut && <Rings x={560} y={300} t={t} at={shut} c="#fff" R={520} n={3} />}
    <g opacity={rp(t, d43 - 0.05, 0.15)} transform={`translate(1420,330) scale(${nk}) translate(-1420,-330)`}><Big x={1360} y={380} s={String(v)} size={170} a="end" /><Lb x={1390} y={380} s="days" size={64} c="#fff" a="start" /></g>
    {t >= land && <WHalo x={1440} y={320} w={440} h={140} t={t} at={land} c="#fff" R={90} />}
    <Stamp x={1450} y={480} t={t} at={land} s="SHUTDOWN" c={C.peach} size={40} rot={-6} />
    {/* the jobs-report slots, one per month (schematic) */}
    {xs.map((x, i) => { const e = c01(back(t, miss - 0.2 + i * 0.05, 0.4)); const hl = i === OI && t >= oct; const gone = i === OI ? rp(t, never, 0.3) : 0;
      const pz = t >= month ? 1 + 0.12 * Math.exp(-Math.pow(((t - month) * 3 - i * 0.35) % 2.5, 2) * 30) : 1;
      return <g key={i} opacity={i === OI ? 1 : 0.55}><Slot x={x} y={690} t={t} gone={gone} hl={hl} e={e * (i === OI ? 1 : pz)} /></g>; })}
    <Glitch t={t} at={miss} c={NEG} />
    <Glitch t={t} at={never} c={NEG} />
    <g opacity={rp(t, oct, 0.3)}><Lb x={xs[OI]} y={820} s="October" size={34} c={t >= never ? NEG : POS} /></g>
    <Pop x={xs[OI]} y={560} t={t} at={jobs - 0.05} out={never + 0.6}><Pill x={xs[OI]} y={560} s="jobs report" size={34} bg={POS} /></Pop>
    {t >= never && <Rings x={xs[OI]} y={690} t={t} at={never} c={NEG} R={300} n={3} />}
    {t >= joke && <Pulse x={xs[OI]} y={690} t={t} at={joke} c={W(0.7)} R={220} n={2} />}
    <Stamp x={xs[OI]} y={690} t={t} at={joke2} s="SKIPPED" c={NEG} size={44} rot={-9} />
    <Link x1={xs[OI]} y1={590} x2={1300} y2={430} t={t} at={miss} d={0.35} c={W(0.5)} bend={0.2} />
  </g></Svg>;
};

// ── why · tension_pulse: the 8:30 clock returns big, the "?" lands over it. b = [why, eight]
export const X8Why: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [why, eight] = b;
  return <Svg>
    <Trail t={t} on={4} e={0.6} />
    <OctPath t={t} x={1250} y={380} w={520} h={300} mint={1} o={0.5} sw={2.4} />
    <Clock t={t} x={620} y={500} r={260} e={rp(t, 0, 0.5)} hand={30} time={false} marks={[{ m: 30, k: "8:30", c: GOLD }]} />
    {t >= why && <Rings x={620} y={500} t={t} at={why} c={C.peach} R={520} n={3} />}
    {t >= eight && <Pulse x={620} y={500} t={t} at={eight} c={GOLD} R={360} n={3} />}
    <QMark t={t} x={620} y={500} size={300} at={why + 0.2} fs={false} />
    <Link x1={900} y1={500} x2={1240} y2={480} t={t} at={why + 0.3} d={0.4} c={W(0.5)} />
  </Svg>;
};
