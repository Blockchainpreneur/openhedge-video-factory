// BOTS v2 · 12_finale — "Both." The "?" becomes "!" at `answer`; edge AND the lucky-backtest fan; the 8-node pipeline with the referee (gold) and the
// frozen calendar (teal lock) as bookends; v1 callback crown "#1 of 37,000,000" → it drops into the LockBox with EMPTY forward-month slots (lock never opens);
// promotion on a backtest struck; two rule seals; Promises4v2 with checks. Printed numbers: 37,000,000 (SRC.botsTotal). No v2 numbers, no EXT numbers.
import React from "react";
import { Svg, Lb, Big, Pill, dr, Glow, count, TickRing, Swarm, Crown, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display } from "../../bots/motifs";
import { QMark } from "../../bots/story";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, Strike, fmtN } from "../../exits1/figs/01";
import { Padlock } from "../../bots/figs/07";
import { PromiseHit } from "../../gpt7/figs/01";
import { LockBox, Promises4v2, UP_COL } from "../story";
import { SRC, SENSES } from "../data";
import { SenseGlyph, LuckFan, EmptySlots, SENSE_COL } from "./10";

const NBox: React.FC<{ x: number; y: number; t: number; e: number; c: string }> = ({ x, y, t, e, c }) => <g opacity={e} transform={`translate(${x},${y})`}>
  <rect x={-70} y={-44} width={140} height={88} rx={14} fill="none" stroke={c} strokeWidth={2.4} strokeDasharray="7 6" strokeDashoffset={-t * 12} />
  <text y={20} textAnchor="middle" fill={c} fontFamily={display} fontSize={58} fontWeight={300} fontStyle="italic">N</text></g>;
const pop = (t: number, at: number) => (t < at ? 0.9 : 0.88 + 0.12 * slam(t, at));

// ═════════ ask / answer / both · "smarter bots?" vs "better liars?"; the "?" turns "!" ON the answer cue (swell + rays); both pills light together (sparkle).
//   b = [liars, answer, both]
export const Ask12: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [li, an, bo] = b; const both = rp(t, bo, 0.5, EZ);
  const link = (x: number, y: number) => <line x1={960} y1={430} x2={lerp(960, x, both)} y2={lerp(430, y + 30, both)} stroke={POS} strokeWidth={2.4} opacity={both} />;
  return <Svg>
    {link(470, 220)}{link(1450, 220)}
    <g transform={`translate(470,220) scale(${t >= bo ? pop(t, bo) : 1})`}><Pill x={0} y={0} s="smarter bots?" bg={both > 0.5 ? POS : "#fff"} size={44} o={rp(t, 0, 0.3)} /></g>
    <g transform={`translate(1450,220) scale(${t >= bo ? pop(t, bo) : 1})`}><Pill x={0} y={0} s="better liars?" bg={both > 0.5 ? POS : "#fff"} size={44} o={rp(t, li - 0.2, 0.3)} /></g>
    <QMark t={t} fs={false} at={-0.6} bang={an} x={960} y={500} size={360} />
    <Rings x={960} y={500} t={t} at={an} c={POS} R={460} n={4} /><Rays x={960} y={500} t={t} at={an} c={POS} n={24} r0={230} r1={260} />
    <Rays x={470} y={220} t={t} at={bo} c={POS} n={14} r0={150} r1={120} /><Rays x={1450} y={220} t={t} at={bo} c={POS} n={14} r0={150} r1={120} />
    <g transform={`translate(960,850) scale(${pop(t, bo)})`}><Pill x={0} y={0} s="both" bg={POS} size={46} o={rp(t, bo - 0.1)} /></g>
  </Svg>;
};

// ═════════ edge / luck · six sense glyphs → a mint arc "edge"; beside it the lucky-backtest fan grows, one gold line on top ("lucky one").
//   b = [sense, edge, luck, lucky]
export const Edge12: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [sn, ed, lk, ly] = b; const cx = 520, cy = 560, R = 340; const arc = rp(t, ed - 0.2, 0.8, EIO);
  return <Svg>
    {Array.from({ length: 6 }, (_, k) => { const a = Math.PI + (k / 5) * Math.PI; const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R * 0.9;
      return <g key={k}><SenseGlyph k={k} x={x} y={y} t={t} s={1.05} e={rp(t, k * 0.12, 0.6)} o={rp(t, k * 0.12, 0.3)} />
        <Lb x={x} y={y + 84} s={SENSES[k]} size={26} c={SENSE_COL[k]} o={rp(t, k * 0.12 + 0.2, 0.4)} /></g>; })}
    {Array.from({ length: 6 }, (_, k) => { const a = Math.PI + (k / 5) * Math.PI; const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R * 0.9; return <line key={k} x1={x} y1={y + 100} x2={cx} y2={cy - 10} stroke={SENSE_COL[k]} strokeOpacity={0.3 * rp(t, sn, 0.5)} strokeWidth={1.2} strokeDasharray="3 6" />; })}
    {arc > 0 && <Glow d={`M${cx - R - 70},${cy + 20} A${R + 70},${(R + 70) * 0.9} 0 0 1 ${cx + R + 70},${cy + 20}`} c={POS} sw={3} e={arc} />}
    <circle cx={cx} cy={cy} r={12} fill={POS} opacity={rp(t, sn)} /><Rings x={cx} y={cy} t={t} at={ed} c={POS} R={200} n={2} />
    <g transform={`translate(${cx},${cy + 150}) scale(${pop(t, ed)})`}><Pill x={0} y={0} s="chance of edge" bg={POS} size={34} o={rp(t, ed - 0.1)} /></g>
    <LuckFan x={1020} y={500} w={760} h={280} e={rp(t, lk, 1.0, EIO)} gold={rp(t, ly - 0.2, 0.7, EIO)} o={rp(t, lk - 0.2, 0.3)} />
    <g transform={`translate(1400,860) scale(${pop(t, ly)})`}><Pill x={0} y={0} s="a lucky one" bg={GOLD} size={34} o={rp(t, ly - 0.1)} /></g>
    <g opacity={rp(t, lk + 0.2)}><Pill x={1400} y={150} s="more ways" size={32} /></g>
  </Svg>;
};

// ═════════ order / ref / cal / six / two · a horizontal pipeline of 8 nodes. GAVEL on ref: node 1 gold (referee); METAL on cal: node 8 teal lock;
//   nodes 2–7 light on "six … hunt"; SEAL on two: an arc binds the two bookends ("keep it honest").
//   b = [order, design, ref, referee, cal, calendar, six, hunt, two, honest]
export const Pipe12: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [or, ds, rf, rw, cl, cw, sx, hn, tw, ho] = b; const Y = 470; const xs = Array.from({ length: 8 }, (_, k) => 240 + k * 205);
  const bind = rp(t, tw, 0.9, EIO);
  return <Svg>
    <line x1={xs[0]} x2={lerp(xs[0], xs[7], rp(t, 0, 0.9, EIO))} y1={Y} y2={Y} stroke={W(0.35)} strokeWidth={2} />
    {Array.from({ length: 10 }, (_, k) => { const u = ((t * 0.12 + k / 10) % 1); return <circle key={k} cx={lerp(xs[0], xs[7], u)} cy={Y} r={4} fill="#fff" opacity={0.5 * rp(t, 0.6)} />; })}
    {xs.map((x, k) => { const app = rp(t, or - 0.4 + k * 0.08, 0.4); const book = k === 0 || k === 7; const mid = !book;
      const lit = k === 0 ? rp(t, rf, 0.3) : k === 7 ? rp(t, cl, 0.3) : rp(t, sx + (k - 1) * ((hn - sx + 0.6) / 6), 0.35); const col = UP_COL[k];
      return <g key={k} opacity={app}>
        <circle cx={x} cy={Y} r={book ? 62 : 44} fill="rgba(4,9,13,0.6)" stroke={lit > 0 ? col : W(0.4)} strokeWidth={lit > 0 ? (book ? 4 : 3) : 1.5} />
        {lit > 0 && <circle cx={x} cy={Y} r={(book ? 62 : 44) + 14} fill="none" stroke={col} strokeOpacity={0.25 * lit} strokeWidth={8} />}
        {mid && <circle cx={x + Math.cos(t * 1.5 + k) * 22} cy={Y + Math.sin(t * 1.5 + k) * 22} r={lit > 0 ? 6 : 3} fill={lit > 0 ? col : W(0.4)} />}
        <Lb x={x} y={Y + (book ? 120 : 100)} s={`${k + 1}`} size={32} c={lit > 0 ? col : W(0.55)} />
      </g>; })}
    {/* referee: gavel */}
    <g opacity={rp(t, rf - 0.2, 0.2)} transform={`translate(${xs[0]},${Y}) rotate(${-40 + 40 * rp(t, rf - 0.15, 0.15, EIO)} 20 20)`}>
      <rect x={-34} y={-22} width={52} height={26} rx={6} fill="none" stroke={GOLD} strokeWidth={3} /><line x1={-8} y1={4} x2={22} y2={34} stroke={GOLD} strokeWidth={4} strokeLinecap="round" /></g>
    <Rings x={xs[0]} y={Y} t={t} at={rf} c={GOLD} R={180} n={3} />
    <g transform={`translate(${xs[0] + 60},${Y + 200}) scale(${pop(t, rw)})`}><Pill x={0} y={0} s="referee first" bg={GOLD} size={32} o={rp(t, rw - 0.1)} /></g>
    {/* calendar: lock */}
    <g transform={`translate(${xs[7]},${Y - 18}) scale(${t >= cl ? pop(t, cl) : 1})`}><Padlock x={0} y={0} s={30} c={TEAL} e={rp(t, cl - 0.1, 0.3)} /></g>
    <Rings x={xs[7]} y={Y} t={t} at={cl} c={TEAL} R={180} n={3} />
    <g transform={`translate(${xs[7] - 90},${Y + 200}) scale(${pop(t, cw)})`}><Pill x={0} y={0} s="frozen calendar last" bg={TEAL} size={32} o={rp(t, cw - 0.1)} /></g>
    <g transform={`translate(960,${Y + 200}) scale(${pop(t, hn)})`}><Pill x={0} y={0} s="6 hunt for edge" bg={POS} size={32} o={rp(t, sx)} /></g>
    <g opacity={rp(t, ds - 0.1) * (1 - rp(t, rf - 0.3, 0.3))}><Pill x={960} y={170} s="order = design" size={34} /></g>
    {bind > 0 && <path d={`M${xs[0]},${Y - 70} C${xs[0] + 200},${Y - 360} ${xs[7] - 200},${Y - 360} ${xs[7]},${Y - 70}`} fill="none" stroke={GOLD} strokeWidth={3} pathLength={1} strokeDasharray={`${bind} 1`} />}
    {bind > 0 && <path d={`M${xs[7]},${Y - 70} C${xs[7] - 200},${Y - 300} ${xs[0] + 200},${Y - 300} ${xs[0]},${Y - 70}`} fill="none" stroke={TEAL} strokeWidth={2} pathLength={1} strokeDasharray={`${bind} 1`} opacity={0.8} />}
    <Rings x={xs[0]} y={Y} t={t} at={tw} c={GOLD} R={140} n={2} /><Rings x={xs[7]} y={Y} t={t} at={tw} c={TEAL} R={140} n={2} />
    <g transform={`translate(960,${Y - 330}) scale(${pop(t, ho)})`}><Pill x={0} y={0} s="keep it honest" bg={GOLD} size={36} o={rp(t, ho - 0.15)} /></g>
  </Svg>;
};

// ═════════ crown / v1 / champ / box / until · CALLBACK: v1's crown (sparkle) → the swarm, 37,000,000 lands on "million" → "#1 of 37,000,000" →
//   METAL: the crown drops into the LockBox → ROLL: EMPTY forward-month slots roll in under it (the lock never opens).
//   b = [crownWord, v1, million, champ, champion, box, locked, until, forward]
export const Crown12: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [cw, v1, mi, ch, cn, bx, lk, un, fw] = b; const CX = 960, CY = 450;
  const sw = rp(t, v1 - 0.1, 0.9, EIO); const into = rp(t, bx - 0.05, 0.7, EIO); const gone = rp(t, bx - 0.2, 0.5);
  const n = count(t, v1 + 0.1, Math.max(0.4, mi - v1 - 0.1), SRC.botsTotal); const cy = lerp(CY, 470, into); const csz = lerp(70, 30, into);
  return <Svg>
    <g opacity={1 - gone}>
      <Swarm x={CX} y={CY + 30} r={290} n={900} t={t} e={Math.max(sw, rp(t, 0, 0.8))} o={lerp(0.3, 1, sw) * lerp(1, 0.35, rp(t, ch, 0.5))} />
      <TickRing x={CX} y={CY + 30} r={320} t={t} n={120} major={10} c={W(0.35)} e={Math.max(sw, 0.5 * rp(t, 0, 0.8))} />
    </g>
    {t < bx + 0.7 && <g opacity={1 - rp(t, bx + 0.3, 0.4)}><Crown x={CX} y={cy} t={t} size={csz} e={rp(t, 0, 0.6)} /></g>}
    <Rays x={CX} y={CY} t={t} at={cw - 0.3} c={GOLD} n={18} r0={110} r1={180} />
    <Rings x={CX} y={CY} t={t} at={ch} c={GOLD} R={260} n={2} />
    <g opacity={rp(t, v1 - 0.1) * (1 - gone)} transform={`translate(${CX},128) scale(${t >= mi ? 0.88 + 0.12 * slam(t, mi) : 1})`}><Big x={0} y={0} s={fmtN(n)} size={100} c={t >= mi ? "#fff" : W(0.85)} /></g>
    <g opacity={rp(t, v1) * (1 - gone)}><Pill x={CX - 420} y={100} s="v1" size={32} /></g>
    <g transform={`translate(${CX},${lerp(CY + 270, 190, into)}) scale(${pop(t, cn) * lerp(1, 0.85, into)})`} opacity={rp(t, cn - 0.1)}><Pill x={0} y={0} s={`#1 of ${fmtN(SRC.botsTotal)}`} bg={GOLD} size={38} /></g>
    <g opacity={rp(t, bx + 0.2, 0.6)}><TickRing x={CX} y={470} r={300} t={t} n={96} major={8} c={TEAL} o={0.5} spin={-3} e={rp(t, bx + 0.2, 1.0, EIO)} /></g>
    {/* the locked box */}
    <LockBox x={CX} y={470} t={t} e={rp(t, bx, 0.8)} size={170} months={0} />
    <Rings x={CX} y={470} t={t} at={lk} c="#fff" R={330} n={3} /><Rings x={CX} y={470} t={t} at={bx} c={GOLD} R={300} n={3} />
    <g transform={`translate(${CX + 360},300) scale(${pop(t, lk)})`}><Pill x={0} y={0} s="locked" size={34} o={rp(t, lk - 0.1)} /></g>
    <g opacity={rp(t, bx)}><Pill x={CX - 380} y={300} s="v2" size={34} /></g>
    <EmptySlots t={t} x0={CX - 380} y={800} n={10} dx={86} b={un} step={0.16} w={56} h={76} col={TEAL} />
    <g transform={`translate(${CX},${690}) scale(${pop(t, fw)})`}><Pill x={0} y={0} s="forward months" bg={TEAL} size={32} o={rp(t, fw - 0.1)} /></g>
  </Svg>;
};

// ═════════ joke / joke2 · a promotion arrow with the crown slot on top; a coral ✕ "backtest" stamps it; "me" gets the same ✕. The locked box waits.
//   b = [promoted, backtest, joke2, me]
export const Promo12: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [pr, bt, j2, me] = b; const up = rp(t, pr - 0.2, 0.6, EIO); const x = 760;
  const xmark = (cx: number, cy: number, at: number, s: number) => { const e = rp(t, at, 0.25, EIO); return e > 0 ? <g transform={`translate(${cx},${cy}) scale(${t >= at ? 0.88 + 0.12 * slam(t, at) : 1})`}>
    <circle r={s} fill="none" stroke={NEG} strokeWidth={3} opacity={e} />
    <path d={`M${-s * 0.5},${-s * 0.5} L${s * 0.5},${s * 0.5} M${s * 0.5},${-s * 0.5} L${-s * 0.5},${s * 0.5}`} stroke={NEG} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={`${e} 1`} /></g> : null; };
  return <Svg>
    {/* stairs + arrow */}
    {[0, 1, 2, 3].map((k) => <rect key={k} x={x - 300 + k * 110} y={720 - k * 90} width={110} height={10 + k * 90} fill="none" stroke={W(0.3)} strokeWidth={1.4} opacity={rp(t, k * 0.08, 0.4)} />)}
    {dr(`M${x - 250},700 L${x + 140},330`, up, "#fff", 4)}
    {up > 0.95 && <path d={`M${x + 140},330 l-36,6 m36,-6 l-4,36`} stroke="#fff" strokeWidth={4} strokeLinecap="round" fill="none" />}
    <circle cx={x + 200} cy={250} r={40} fill="none" stroke={GOLD} strokeWidth={2} strokeDasharray="5 6" opacity={rp(t, 0.2)} />
    <g opacity={rp(t, 0.2)}><Crown x={x + 200} y={262} t={t} size={22} /></g>
    <circle cx={lerp(x - 250, x + 140, up)} cy={lerp(700, 330, up)} r={12} fill="#fff" />
    <g transform={`translate(${x - 120},180) scale(${pop(t, pr)})`}><Pill x={0} y={0} s="promoted?" size={34} o={rp(t, pr - 0.1)} /></g>
    {xmark(x - 40, 520, bt, 110)}
    <g transform={`translate(${x - 40},700) scale(${pop(t, bt)})`}><Pill x={0} y={0} s="backtest" bg={NEG} size={34} o={rp(t, bt)} /></g>
    {/* me */}
    <g opacity={rp(t, j2 - 0.1)}><circle cx={1380} cy={520} r={16} fill={C.peach} /><TickRing x={1380} y={520} r={60} t={t} n={24} major={6} c={C.peach} spin={8} /></g>
    {xmark(1380, 520, me, 100)}
    <g transform={`translate(1380,700) scale(${pop(t, me)})`}><Pill x={0} y={0} s="me too" bg={C.peach} size={34} o={rp(t, j2)} /></g>
    <g opacity={0.8}><LockBox x={1560} y={230} t={t} e={rp(t, 0, 0.6)} size={70} months={6} /></g>
  </Svg>;
};

// ═════════ rule / stamp / stamp2 · two seals: "more data · = more edge" (sense glyphs) then "count · the tries" (tally strokes).  b = [stamp, stamp2, tries]
export const Seal12: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [s1, s2, tr] = b; const Y = 470;
  const shk = (t0: number, a: number) => t > t0 && t < t0 + 0.35 ? Math.sin((t - t0) * 60) * a * (1 - (t - t0) / 0.35) : 0;
  const seal = (x: number, t0: number, col: string, top: React.ReactNode, l1: string, l2: string, l2at: number, pre: number) => {
    const hit = c01((t - t0) / 0.16); const sc = t < t0 ? 1.3 + 0.02 * Math.sin(t * 4) : lerp(1.3, 1, hit * hit); const op = t < t0 ? 0.3 * rp(t, pre, 0.5) : 1; const sx = x + shk(t0, 7);
    return <g>
      {[0, 1, 2].map((k) => { const ph = rp(t, t0 + k * 0.1, 0.9, EZ); return ph > 0 && ph < 1 ? <circle key={k} cx={x} cy={Y} r={250 + ph * 240} fill="none" stroke={k ? W(0.5) : col} strokeOpacity={0.6 * (1 - ph)} strokeWidth={3 - k * 0.8} /> : null; })}
      <g transform={`translate(${sx},${Y}) scale(${sc}) translate(${-x},${-Y})`} opacity={op}>
        <TickRing x={x} y={Y} r={262} t={t} n={96} major={8} c={col} spin={1.5} />
        <circle cx={x} cy={Y} r={240} fill="rgba(4,9,13,0.5)" stroke={col} strokeWidth={3} />
        <circle cx={x} cy={Y} r={222} fill="none" stroke={col} strokeWidth={1.2} strokeDasharray="2 6" />
        {top}
        <Lb x={x} y={Y + 50} s={l1} size={54} c="#fff" w={400} />
        <Lb x={x} y={Y + 118} s={l2} size={48} c={col} w={400} o={t < t0 ? 0 : rp(t, l2at - 0.15, 0.35)} />
      </g></g>; };
  const senses = <g>{[0, 1, 2, 3, 4, 5].map((k) => <SenseGlyph key={k} k={k} x={620 - 125 + k * 50} y={Y - 90} s={0.42} t={t} />)}</g>;
  const tally = <NBox x={1300} y={Y - 80} t={t} e={rp(t, s2, 0.3)} c={GOLD} />;
  return <Svg>
    <Pill x={960} y={110} s="the rule" size={34} o={rp(t, 0)} />
    {seal(620, s1, POS, senses, "more data", "= more edge", s1 + 0.6, 0)}
    {seal(1300, s2, GOLD, tally, "count", "the tries", tr, s1 + 0.4)}
    <g opacity={rp(t, s2 - 0.2)}><Lb x={960} y={Y + 30} s="only if" size={36} c={W(0.85)} /></g>
  </Svg>;
};

// ═════════ prom / p1–p4 · Promises4v2 with checks on the spoken words; PromiseHit rings; small labels under (good mint / bad coral).
//   win = [p1, p2, p3, p4], chk = check times, b = [good, bad]
export const Prom12: React.FC<{ t: number; win: number[]; chk: number[]; b: number[] }> = ({ t, win, chk, b }) => {
  const cur = win.filter((w) => t >= w).length - 1; const [gd, bd] = b;
  return <>
    <Promises4v2 t={t} on={[0.15, 0.3, 0.45, 0.6]} check={chk} focus={cur >= 0 && cur < 3 ? cur : cur === 3 && t < chk[3] + 0.4 ? 3 : undefined} />
    {win.map((w, i) => <PromiseHit key={i} t={t} i={i} at={chk[i]} />)}
    <Svg>
      <g opacity={rp(t, win[0])}>{UP_COL.map((c, k) => <circle key={k} cx={330 - 84 + k * 24} cy={760} r={7} fill={c} opacity={rp(t, win[0] + k * 0.06, 0.3)} />)}</g>
      <g transform={`translate(690,770) scale(${pop(t, gd)})`}><Pill x={0} y={0} s="good" bg={POS} size={30} o={rp(t, gd - 0.1)} /></g>
      <g transform={`translate(820,770) scale(${pop(t, bd)})`}><Pill x={0} y={0} s="bad" bg={NEG} size={30} o={rp(t, bd - 0.1)} /></g>
      <g transform={`translate(1170,770) scale(${pop(t, chk[2])})`}><Pill x={0} y={0} s="first" bg={GOLD} size={30} o={rp(t, chk[2] - 0.1)} /></g>
      <g opacity={rp(t, win[3])}><Pill x={1590} y={770} s="no code" bg={TEAL} size={30} /></g>
    </Svg>
  </>;
};

export { LILAC, Strike };
