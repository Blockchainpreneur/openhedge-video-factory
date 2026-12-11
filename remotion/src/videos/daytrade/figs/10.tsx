// DAYTRADE v1 · 10_doubt — native figures (filter-free). Printed numbers (SRC or spoken only): 1,000 settings (SRC.arena.settings), 45 of 1,000 made money in both
// periods (SRC.arena.bothPeriods), Bailey et al. · 2014 · Notices of the AMS (context.md 10c), 1 market, gold +$16,255 / −$15,325 (SRC.doubt, bars TO SCALE),
// 5 weekdays, McLean & Pontiff · 2016 · Journal of Finance, 97 patterns, −58% after publication (context.md 8; bars 1.00 vs 0.42 TO SCALE, relative).
// Decorative (no values): the configuration lattice + "overfit odds" gauge (the paper's claim, no numbers), the cockroach, the weekday slots (Monday lit in both
// periods, no values), the coin, the printer, the seal, the checklist, the rectangle glyph.
import React from "react";
import { Svg, Lb, Big, Pill, TickRing, W, rp, lerp, c01, rng, EZ, EIO, POS, NEG, GOLD, TEAL, C, display, count, Link, Pulse, Strike, Grid1000, SignedBars, OrbBox, fmtN, pc, MINUS } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { Rings } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { PPill } from "../../knew/figs/08";

const chk = (x: number, y: number, e: number, r = 26) => e <= 0 ? null : <g transform={`translate(${x},${y}) scale(${e})`}><circle r={r} fill={POS} />
  <path d={`M${-r * 0.45},0 L${-r * 0.1},${r * 0.35} L${r * 0.5},${-r * 0.32}`} fill="none" stroke="#0A0A0A" strokeWidth={r * 0.17} strokeLinecap="round" strokeLinejoin="round" /></g>;

/** Thin-line TEAL paper card (external artifact): venue/date line + up to two title lines; slides in from the left at `at` (paper_slide). */
const Card10: React.FC<{ t: number; at: number; x: number; y: number; w: number; h: number; head: string; children?: React.ReactNode }> = ({ t, at, x, y, w, h, head, children }) => {
  const e = rp(t, at, 0.5, EZ);
  return <g opacity={e} transform={`translate(${lerp(-260, 0, e)},0)`}>
    <rect x={x} y={y} width={w} height={h} rx={18} fill="rgba(4,9,13,0.6)" stroke={TEAL} strokeWidth={2.4} />
    <path d={`M${x + w - 46},${y} L${x + w},${y + 46}`} stroke={TEAL} strokeWidth={2} />
    <text x={x + 36} y={y + 56} fill={TEAL} fontFamily={display} fontSize={30} letterSpacing="0.04em">{head}</text>
    <line x1={x + 36} x2={x + w - 36} y1={y + 80} y2={y + 80} stroke={TEAL} strokeOpacity={0.35} />
    {children}
  </g>;
};

/** atk / surv / surv2 · 1,000 settings went in (field fills, "1,000" lands on "settings"); surv (drone): a scan line tests the field, it dims; surv2: 45 squares light mint,
 *  "45" rolls, "always survives".  b = [settings, surv, thousand2, surv2, something, survives] */
export const Atk10: React.FC<{ t: number; b: [number, number, number, number, number, number] }> = ({ t, b }) => {
  const gx = 140, gy = 230; const v1 = Math.round(count(t, 0, b[0], SRC.arena.settings)); const l1 = t >= b[0];
  const dim = 0.85 * rp(t, b[1], 1.0, EIO); const scan = rp(t, b[1], 1.5, EIO); const sx = lerp(gx, gx + 800, scan);
  const v2 = Math.round(count(t, b[3], 0.8, SRC.arena.bothPeriods)); const l2 = t >= b[3] + 0.8;
  return <Svg>
    <Grid1000 t={t} x={gx} y={gy} cell={20} at={0} d={b[0]} lit={SRC.arena.bothPeriods} litAt={b[3]} c={POS} dim={dim} />
    {scan > 0 && scan < 1 && <g><line x1={sx} x2={sx} y1={gy - 20} y2={gy + 520} stroke="#fff" strokeWidth={2.4} /><line x1={sx} x2={sx} y1={gy - 20} y2={gy + 520} stroke="#fff" strokeOpacity={0.15} strokeWidth={16} /></g>}
    <PPill x={540} y={170} s="test 1,000 things" t={t} at={b[2] - 0.1} size={32} o={1 - rp(t, b[3] - 0.2, 0.3)} />
    <Link x1={960} y1={360} x2={1180} y2={330} t={t} at={0.3} d={0.4} c={W(0.6)} />
    <TickRing x={1480} y={300} r={150} t={t} n={100} major={10} c={W(0.2)} spin={4} />
    <g transform={`translate(1480,300) scale(${l1 ? 0.9 + 0.1 * slam(t, b[0]) : 1}) translate(-1480,-300)`}><Big x={1480} y={340} s={fmtN(v1)} size={130} o={1 - 0.5 * dim} /></g>
    <Lb x={1480} y={410} s="settings in" size={32} c={W(0.8)} o={rp(t, b[0] - 0.1)} />
    {l1 && <Pulse x={1480} y={300} t={t} at={b[0]} c="#fff" R={220} n={2} />}
    <Link x1={960} y1={600} x2={1260} y2={620} t={t} at={b[3]} d={0.4} c={POS} />
    <g opacity={rp(t, b[3] - 0.1, 0.25)}>
      <TickRing x={1480} y={620} r={150} t={t} n={100} major={10} c={POS} o={0.4} spin={-4} />
      <g transform={`translate(1480,620) scale(${l2 ? 0.9 + 0.1 * slam(t, b[3] + 0.8) : 1}) translate(-1480,-620)`}><Big x={1480} y={665} s={String(v2)} size={150} c={POS} /></g>
      <Lb x={1480} y={730} s={`of ${fmtN(SRC.arena.settings)} · profit in both periods`} size={30} c={W(0.85)} />
    </g>
    {l2 && <Rings x={1480} y={620} t={t} at={b[3] + 0.8} c={POS} R={260} n={2} />}
    <PPill x={540} y={830} s="something always survives" t={t} at={b[5] - 0.4} bg={POS} size={36} />
  </Svg>;
};

/** bail … bail4 · the paper card (TEAL) slides in on the cue, the four names on their words; "a math proof" on "math"; a lattice of configurations lights up
 *  faster and faster from bail3, the best one ringed; the "overfit odds" gauge (the paper's claim, no values) fills with it; on "overfit" the best ring turns coral.
 *  b = [bailey, borwein, lopez, zhu, math, bail3, bail4, overfit] */
const CFG = (() => { const q = rng(2014); return Array.from({ length: 96 }, (_, i) => ({ i, j: q() })); })();
export const Bail10: React.FC<{ t: number; b: [number, number, number, number, number, number, number, number] }> = ({ t, b }) => {
  const names: [string, number, number, number][] = [["Bailey,", b[0], 120, 130], ["Borwein,", b[1], 330, 130], ["López de Prado,", b[2], 120, 190], ["Zhu", b[3], 520, 190]];
  const fill = c01((t - b[5]) / 3.6); const shown = Math.floor(96 * fill * fill); const ov = rp(t, b[7] - 0.15, 0.4, EZ);
  const best = shown > 0 ? CFG.slice(0, shown).reduce((a, c) => (c.j > a.j ? c : a)) : undefined;
  const P = (i: number) => [1080 + (i % 12) * 58, 220 + Math.floor(i / 12) * 52] as const;
  const gx = 1400, gy = 760, gr = 100; const gf = fill * (0.35 + 0.65 * rp(t, b[6], 1.2));
  return <Svg>
    <Card10 t={t} at={0} x={110} y={170} w={760} h={330} head="2014 · Notices of the AMS">
      {names.map(([s, at, dx, dy]) => <g key={s} opacity={rp(t, at - 0.1, 0.3)} transform={`translate(0,${(1 - rp(t, at - 0.1, 0.3)) * 12})`}>
        <text x={110 + dx - 120 + 36} y={170 + dy + 10} fill="#fff" fontFamily={display} fontSize={44} fontWeight={300}>{s}</text></g>)}
      <g opacity={rp(t, b[4] - 0.15, 0.3)}><text x={146} y={470} fill={TEAL} fontFamily={display} fontSize={34}>∑ ∫ ∴</text></g>
    </Card10>
    {t >= 0 && <Rings x={490} y={335} t={t} at={0.25} c={TEAL} R={460} n={2} />}
    <PPill x={490} y={590} s="a math proof" t={t} at={b[4] - 0.1} bg={TEAL} size={36} />
    {/* configurations tried */}
    <g opacity={0.45 + 0.55 * rp(t, b[5] - 0.3, 0.4)}>
      <Lb x={1400} y={175} s="configurations tried" size={30} c={W(0.8)} />
      {CFG.map((c) => { const [x, y] = P(c.i); const on = c.i < shown; const isB = best && best.i === c.i;
        return <circle key={c.i} cx={x} cy={y} r={isB ? 15 : 11} fill={on ? (isB ? (ov > 0.5 ? NEG : POS) : W(0.5)) : "none"} fillOpacity={on ? (isB ? 0.9 : 0.35) : 0} stroke={on ? (isB ? (ov > 0.5 ? NEG : POS) : W(0.6)) : W(0.18)} strokeWidth={isB ? 2.6 : 1.2} />; })}
      {best && (() => { const [x, y] = P(best.i); return <g><circle cx={x} cy={y} r={28 + 4 * Math.sin(t * 6)} fill="none" stroke={ov > 0.5 ? NEG : POS} strokeWidth={2} />
        <Pill x={x + 100} y={y} s={ov > 0.5 ? "overfit?" : "best"} bg={ov > 0.5 ? NEG : POS} size={28} /></g>; })()}
    </g>
    {/* overfit odds gauge (the paper's claim: more configurations → more likely overfit; no values) */}
    <g opacity={rp(t, b[6] - 0.3, 0.4)}>
      <path d={`M${gx - gr},${gy} A${gr},${gr} 0 0 1 ${gx + gr},${gy}`} fill="none" stroke={W(0.25)} strokeWidth={14} strokeLinecap="round" />
      <path d={`M${gx - gr},${gy} A${gr},${gr} 0 0 1 ${gx + gr},${gy}`} fill="none" stroke={NEG} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={`${gf} 1`} />
      <line x1={gx} y1={gy} x2={gx - Math.cos(gf * Math.PI) * (gr - 24)} y2={gy - Math.sin(gf * Math.PI) * (gr - 24)} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      <circle cx={gx} cy={gy} r={8} fill="#fff" />
      <Lb x={gx} y={gy + 50} s="overfit odds" size={30} c={W(0.85)} />
    </g>
    <PPill x={1400} y={890 - 30} s="more tries, more overfit" t={t} at={b[6] - 0.1} bg={NEG} size={34} />
    {t >= b[7] && best && <Rings x={P(best.i)[0]} y={P(best.i)[1]} t={t} at={b[7]} c={NEG} R={200} n={2} />}
  </Svg>;
};

/** A thin-line cockroach (coral), legs scuttling. */
const Roach: React.FC<{ x: number; y: number; t: number; e: number; s?: number }> = ({ x, y, t, e, s = 1 }) => e <= 0 ? null :
  <g transform={`translate(${x},${y}) scale(${s * e})`} opacity={e} fill="none" stroke={NEG} strokeWidth={3} strokeLinecap="round">
    <ellipse cx={0} cy={20} rx={44} ry={70} fill={NEG} fillOpacity={0.12} />
    <line x1={0} y1={-40} x2={0} y2={88} strokeOpacity={0.5} strokeWidth={1.6} />
    <ellipse cx={0} cy={-62} rx={24} ry={18} />
    {[-1, 1].map((k) => <path key={k} d={`M${k * 8},-78 Q${k * 40},-140 ${k * 90},-${150 + 8 * Math.sin(t * 5 + k)}`} />)}
    {[-1, 1].map((k) => [-10, 20, 50].map((yy, j) => { const w = 10 * Math.sin(t * 14 + j * 2 + k); return <path key={`${k}${j}`} d={`M${k * 40},${yy} L${k * 78},${yy - 20 + w} L${k * 100},${yy + 18 + w}`} />; }))}
  </g>;

/** cock / cock2 · the survivor ring (a small rectangle inside) — "skill" on its word (mint); on cock2 it splits: skill ↔ cockroach (coral) with a "?" between.
 *  b = [survivor, skill, cock2, cockroach] */
export const Cock10: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const sp = rp(t, b[2] - 0.1, 0.6, EIO); const sk = rp(t, b[1] - 0.1, 0.4, EZ); const ro = rp(t, b[3] - 0.15, 0.5, EZ); const lx = lerp(960, 600, sp), rx = lerp(960, 1320, sp);
  const ring = (x: number, c: string, o: number) => <g opacity={o}><circle cx={x} cy={440} r={170} fill="rgba(4,9,13,0.5)" stroke={c} strokeWidth={2.6} />
    <TickRing x={x} y={440} r={196} t={t} n={72} major={6} c={c} o={0.5} spin={x < 960 ? 6 : -6} /></g>;
  return <Svg>
    {ring(rx, sp > 0.5 ? NEG : W(0.7), sp)}
    {ring(lx, sk > 0.5 ? POS : W(0.7), 1)}
    <g transform={`translate(${lx},440)`} opacity={1}><rect x={-70} y={-45} width={140} height={90} fill={POS} fillOpacity={0.12} stroke={sk > 0.5 ? POS : "#fff"} strokeWidth={3} />
      <line x1={70} x2={120} y1={-45} y2={-90} stroke={POS} strokeWidth={3} strokeLinecap="round" opacity={sk} /></g>
    <Roach x={rx} y={430} t={t} e={ro} s={1.1} />
    <PPill x={960} y={140} s="the survivor" t={t} at={b[0] - 0.1} size={34} />
    <PPill x={lx} y={720} s="skill" t={t} at={b[1] - 0.1} bg={POS} size={40} />
    {t >= b[1] && <Rings x={lx} y={440} t={t} at={b[1]} c={POS} R={260} n={2} />}
    <PPill x={rx} y={720} s="cockroach" t={t} at={b[3] - 0.1} bg={NEG} size={40} />
    {t >= b[3] && <Rings x={rx} y={440} t={t} at={b[3]} c={NEG} R={260} n={2} />}
    {sp > 0.5 && <QMark t={t} x={960} y={420} size={140} at={b[2] + 0.2} fs={false} />}
  </Svg>;
};

/** mkt / bull · the 10 markets (SRC tickers): NQ lights on "one", the others dim, "1 market"; bull: horns + rising chevrons over NQ, "historic bull run".
 *  b = [one, market, bull, historic] */
export const Mkt10: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const T = SRC.arena.tickers; const x0 = 240, dx = 160, y = 480; const one = rp(t, b[0] - 0.1, 0.4, EZ); const bu = rp(t, b[2] - 0.1, 0.5, EZ);
  return <Svg>
    {T.map((s, i) => { const x = x0 + i * dx; const e = rp(t, i * 0.05, 0.35, EZ); const nq = i === 0;
      return <g key={s} opacity={e * (nq ? 1 : 1 - 0.65 * one)} transform={`translate(${x},${y}) scale(${0.7 + 0.3 * e + (nq ? 0.25 * one : 0)})`}>
        <circle r={58} fill="rgba(4,9,13,0.55)" stroke={nq && one > 0.5 ? POS : W(0.6)} strokeWidth={nq && one > 0.5 ? 3.2 : 1.8} />
        <circle r={40} fill="none" stroke={nq && one > 0.5 ? POS : W(0.3)} strokeDasharray="3 6" transform={`rotate(${t * (16 + i * 3)})`} />
        <text y={11} textAnchor="middle" fill={nq && one > 0.5 ? POS : W(0.85)} fontFamily={display} fontSize={30}>{s}</text></g>; })}
    {t >= b[0] && <Rings x={x0} y={y} t={t} at={b[0]} c={POS} R={240} n={2} />}
    <PPill x={x0 + 40} y={640} s="1 market" t={t} at={b[1] - 0.15} bg={POS} size={40} />
    {/* bull: horns + chevrons rising over NQ */}
    {bu > 0 && <g opacity={bu}>
      {[-1, 1].map((k) => <path key={k} d={`M${x0 + k * 40},${y - 70} Q${x0 + k * 120},${y - 90} ${x0 + k * 110},${y - 170}`} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={`${bu} 1`} />)}
      {[0, 1, 2, 3].map((k) => { const ph = ((t - b[2]) * 0.8 + k / 4) % 1; const yy = y - 120 - ph * 220; return <path key={k} d={`M${x0 + 300},${yy + 30} L${x0 + 340},${yy} L${x0 + 380},${yy + 30}`} fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" opacity={(1 - ph) * 0.9} />; })}
    </g>}
    {t >= b[2] && <Rings x={x0} y={y - 120} t={t} at={b[2]} c="#fff" R={200} n={2} />}
    <PPill x={960} y={210} s="historic bull run" t={t} at={b[3] - 0.15} size={44} />
  </Svg>;
};

/** gold … g15 · the runner-up market: gold (GC, neutral ring); +$16,255 at normal costs (mint, to scale) lands on "fifty-five"; tick: "+1 tick" slippage glyph;
 *  g15 (pill_down): −$15,325 coral bar drops (to scale), shake + rings.  b = [runner, goldW, sixteen, normal, tickW, g15] */
export const Gold10: React.FC<{ t: number; b: [number, number, number, number, number, number] }> = ({ t, b }) => {
  const K = 0.028, x0 = 960, y0 = 520, gap = 190; const sh = shake(t, b[5] + 0.3, 12); const tk = rp(t, b[4] - 0.15, 0.4, EZ);
  return <Svg>
    <g opacity={rp(t, 0, 0.4)}>
      <circle cx={760} cy={220} r={66} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={2.4} />
      <circle cx={760} cy={220} r={46} fill="none" stroke={W(0.35)} strokeDasharray="3 6" transform={`rotate(${t * 20} 760 220)`} />
      <text x={760} y={231} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={32}>GC</text>
      <text x={760} y={330} textAnchor="middle" fill={W(0.85)} fontFamily={display} fontSize={32}>gold</text>
    </g>
    {t >= b[1] && <Rings x={760} y={220} t={t} at={b[1]} c="#fff" R={200} n={2} />}
    <PPill x={1040} y={220} s="runner-up" t={t} at={b[0] - 0.1} size={40} />
    <g transform={`translate(${sh},0)`}>
      <SignedBars t={t} x0={x0} y={y0} gap={gap} k={K} size={60} bars={[{ v: SRC.doubt.goldBase, s: "normal costs", at: b[2] }, { v: SRC.doubt.goldPlus1, s: "+1 tick slippage", at: b[5] }]} />
    </g>
    {t >= b[2] + 0.8 && <Rings x={x0 + SRC.doubt.goldBase * K} y={y0} t={t} at={b[2] + 0.8} c={POS} R={200} n={2} />}
    {t >= b[5] && <Rings x={x0 - Math.abs(SRC.doubt.goldPlus1) * K} y={y0 + gap} t={t} at={b[5]} c={NEG} R={260} n={3} />}
    {/* one tick of slippage: two price ticks on a vertical axis, the gap shaded */}
    {tk > 0 && <g opacity={tk} transform={`translate(1660,${y0 + gap + 90})`}>
      <line x1={0} x2={0} y1={-90} y2={90} stroke={W(0.6)} strokeWidth={2} />
      <line x1={-30} x2={30} y1={-30} y2={-30} stroke="#fff" strokeWidth={3} /><line x1={-30} x2={30} y1={30 * tk} y2={30 * tk} stroke={NEG} strokeWidth={3} />
      <rect x={-30} y={-30} width={60} height={30 + 30 * tk} fill={NEG} fillOpacity={0.2} />
      <Pill x={0} y={-130} s="+1 tick" bg={NEG} size={32} /></g>}
    <Link x1={1560} y1={y0 + gap} x2={1630} y2={y0 + gap + 60} t={t} at={b[4]} d={0.3} c={NEG} />
  </Svg>;
};

/** mond … acc · Mondays: five weekday slots in two periods (2020–2023 white, 2024–2026 GOLD), a magnifier sweeps and lands on "Mon" ("found them by looking");
 *  "5 weekdays"; Mon lights coral in the first period on "One", in the second on "twice" ("×2"); acc: a coin flips, "accident?".  NO values.
 *  b = [mondays, look, looking, five, one, twice, acc, accident] */
export const Mond10: React.FC<{ t: number; b: [number, number, number, number, number, number, number, number] }> = ({ t, b }) => {
  const D = ["Mon", "Tue", "Wed", "Thu", "Fri"]; const x0 = 420, dx = 210, sw = 170, rows = [330, 500];
  const mg = rp(t, b[1] - 0.1, b[2] - b[1] + 0.1, EIO); const mx = lerp(x0 + 4 * dx, x0, mg) + sw / 2, my = rows[0] + 10;
  const r2 = rp(t, b[3] - 0.1, 0.4, EZ); const c1 = rp(t, b[4] - 0.1, 0.35, EZ), c2 = rp(t, b[5] - 0.1, 0.35, EZ); const coin = rp(t, b[6] - 0.1, 0.4, EZ);
  return <Svg>
    {rows.map((y, r) => <g key={r} opacity={r === 0 ? rp(t, 0, 0.4) : r2}>
      <text x={x0 - 30} y={y + 10} textAnchor="end" fill={r ? GOLD : W(0.85)} fontFamily={display} fontSize={30}>{r ? "2024–2026" : "2020–2023"}</text>
      {D.map((d, i) => { const x = x0 + i * dx; const mon = i === 0; const lit = mon ? (r === 0 ? c1 : c2) : 0; const e = rp(t, (r ? b[3] : 0) + i * 0.08, 0.35, EZ);
        return <g key={d} opacity={e * (lit > 0 ? 1 : (c1 > 0 ? 0.55 : 1))}>
          <rect x={x} y={y - 55} width={sw} height={110} rx={14} fill={lit > 0.5 ? NEG : "rgba(4,9,13,0.5)"} fillOpacity={lit > 0.5 ? 0.25 : 1} stroke={lit > 0.5 ? NEG : r ? GOLD : W(0.55)} strokeOpacity={lit > 0.5 ? 1 : 0.7} strokeWidth={lit > 0.5 ? 3 : 1.6} strokeDasharray={lit > 0.5 ? undefined : "6 6"} />
          <text x={x + sw / 2} y={y + 11} textAnchor="middle" fill={lit > 0.5 ? NEG : W(0.85)} fontFamily={display} fontSize={32}>{d}</text></g>; })}
    </g>)}
    {t >= b[4] && <Rings x={x0 + sw / 2} y={rows[0]} t={t} at={b[4]} c={NEG} R={180} n={2} />}
    {t >= b[5] && <Rings x={x0 + sw / 2} y={rows[1]} t={t} at={b[5]} c={NEG} R={180} n={2} />}
    <PPill x={x0 - 140} y={rows[1] + 150} s="×2" t={t} at={b[5]} bg={NEG} size={44} />
    {/* magnifier */}
    {mg > 0 && <g opacity={1 - rp(t, b[3] - 0.2, 0.3)} transform={`translate(${mx},${my - 20})`}>
      <circle r={78} fill="none" stroke="#fff" strokeWidth={4} /><circle r={78} fill="#fff" fillOpacity={0.05} />
      <line x1={56} y1={56} x2={120} y2={120} stroke="#fff" strokeWidth={10} strokeLinecap="round" /></g>}
    <PPill x={960} y={170} s="Mondays?" t={t} at={0.05} bg={C.peach} size={40} />
    <PPill x={960} y={700} s="found by looking" t={t} at={b[2] - 0.2} size={34} o={1 - rp(t, b[3] - 0.2, 0.3)} />
    <PPill x={960} y={700} s="5 weekdays" t={t} at={b[3] - 0.05} size={36} o={1 - rp(t, b[6] - 0.3, 0.3)} />
    {/* acc: a coin flips */}
    {coin > 0 && <g transform={`translate(1640,420) scale(${Math.cos((t - b[6]) * 7) * coin},${coin})`}>
      <circle r={80} fill="rgba(4,9,13,0.5)" stroke={GOLD} strokeWidth={3} /><circle r={60} fill="none" stroke={GOLD} strokeOpacity={0.5} strokeDasharray="3 6" />
      <text y={14} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={40}>?</text></g>}
    <PPill x={1640} y={580} s="accident?" t={t} at={b[7] - 0.15} size={36} />
    <PPill x={1000} y={830} s="same day, twice" t={t} at={b[5] + 0.1} bg={NEG} size={32} o={1 - rp(t, b[6] + 0.3, 0.3)} />
  </Svg>;
};

/** mp / mp2 · McLean & Pontiff (2016, Journal of Finance): 97 dots ring a rolling "97" ("published patterns"); bars TO SCALE (relative returns 1.00 before vs 0.42 after
 *  publication); mp2 (glass_crack): cracks shoot across the "before" bar, the "after" bar drops; "−58%" lands on "fifty-eight".  b = [ninety, patterns, mp2, publication, fifty] */
const CRACK = (() => { const q = rng(58); return Array.from({ length: 9 }, (_, k) => { const a = -Math.PI / 2 + (k - 4) * 0.38 + (q() - 0.5) * 0.2; let x = 0, y = 0; const pts: [number, number][] = [[0, 0]];
  for (let s = 0; s < 4; s++) { const L = 30 + q() * 40; x += Math.cos(a + (q() - 0.5) * 0.8) * L; y += Math.sin(a + (q() - 0.5) * 0.8) * L; pts.push([x, -Math.abs(y)]); } return pts; }); })();
export const MP10: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const v = Math.round(count(t, b[0] - 0.3, 0.8, 97)); const dots = rp(t, b[0] - 0.3, 0.8, EIO); const cx = 490, cy = 650, R = 160;
  const bx = [1250, 1590], base = 800, H = 440; const bf = rp(t, b[1] - 0.2, 0.6, EZ); const af = rp(t, b[3] - 0.1, 0.7, EZ); const cr = rp(t, b[2], 0.35, EIO);
  const after = 1 - 0.58; const sh = shake(t, b[2], 10);
  return <Svg>
    <Card10 t={t} at={0} x={110} y={150} w={760} h={250} head="2016 · Journal of Finance">
      <text x={146} y={310} fill="#fff" fontFamily={display} fontSize={48} fontWeight={300}>McLean &amp; Pontiff</text>
    </Card10>
    {Array.from({ length: 97 }, (_, i) => { const a = -Math.PI / 2 + (i / 97) * Math.PI * 2 + t * 0.05; const on = i < Math.round(97 * dots);
      return <circle key={i} cx={cx + Math.cos(a) * R} cy={cy + Math.sin(a) * R} r={5} fill={on ? "#fff" : "none"} opacity={on ? 0.8 : 0} />; })}
    <Big x={cx} y={cy + 45} s={String(v)} size={130} o={rp(t, b[0] - 0.35, 0.2)} />
    <PPill x={cx} y={cy + 230 - 20} s="published patterns" t={t} at={b[1] - 0.1} bg={TEAL} size={32} />
    <g transform={`translate(${sh},0)`}>
      <line x1={1100} x2={1760} y1={base} y2={base} stroke={W(0.6)} strokeWidth={2} opacity={bf} />
      <Lb x={1430} y={base - H - 60} s="returns" size={30} c={W(0.7)} o={bf} />
      <rect x={bx[0] - 90} y={base - H * bf} width={180} height={H * bf} fill="#fff" fillOpacity={0.12} stroke="#fff" strokeWidth={2.4} />
      <Lb x={bx[0]} y={base + 44} s="before" size={30} c={W(0.85)} o={bf} />
      {cr > 0 && <g transform={`translate(${bx[0]},${base - H * 0.55})`} opacity={1 - 0.6 * af}>{CRACK.map((p, k) => <path key={k} d={p.map((q, i) => `${i ? "L" : "M"}${q[0] * cr},${q[1] * cr * 1.4}`).join(" ")} fill="none" stroke="#fff" strokeWidth={2} />)}
        {CRACK.map((p, k) => <path key={`b${k}`} d={p.map((q, i) => `${i ? "L" : "M"}${-q[0] * cr * 0.8},${-q[1] * cr}`).join(" ")} fill="none" stroke={W(0.7)} strokeWidth={1.4} />)}</g>}
      <g opacity={rp(t, b[2] - 0.1, 0.3)}>
        <rect x={bx[1] - 90} y={base - H * lerp(1, after, af)} width={180} height={H * lerp(1, after, af)} fill={NEG} fillOpacity={0.2} stroke={NEG} strokeWidth={2.4} />
        <line x1={bx[1] - 90} x2={bx[1] + 90} y1={base - H} y2={base - H} stroke={W(0.45)} strokeDasharray="6 6" opacity={af} />
        <Lb x={bx[1]} y={base + 44} s="after publication" size={30} c={W(0.85)} />
      </g>
    </g>
    {t >= b[2] && <Rings x={bx[0]} y={base - H * 0.55} t={t} at={b[2]} c="#fff" R={260} n={3} />}
    <g opacity={rp(t, b[4] - 0.15, 0.25)} transform={`translate(${bx[1]},${base - H * after - 80}) scale(${t >= b[4] ? 0.9 + 0.1 * slam(t, b[4]) : 1})`}><Big x={0} y={0} s={`${MINUS}${pc(58)}`} size={110} c={NEG} /></g>
  </Svg>;
};

/** cand / cand2 · "money printer" (line-art printer, bills sliding out) struck on "printer"; cand2 (seal_press): the CANDIDATE seal slams on the right.  b = [printer, cand2] */
export const Cand10: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const st = rp(t, b[0], 0.35, EIO); const sl = rp(t, b[1], 0.35, EIO); const sk = t >= b[1] ? lerp(1.7, 1, sl) : 0; const px = 600, py = 450;
  return <Svg>
    <g opacity={rp(t, 0, 0.4) * (1 - 0.5 * st)}>
      <rect x={px - 150} y={py - 60} width={300} height={140} rx={18} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={2.6} />
      <rect x={px - 100} y={py - 150} width={200} height={90} fill="none" stroke={W(0.6)} strokeWidth={2} />
      {[0, 1, 2].map((k) => { const ph = ((t * 0.9) + k / 3) % 1; return <g key={k} opacity={(1 - ph) * (1 - st)} transform={`translate(0,${ph * 140})`}>
        <rect x={px - 80} y={py + 60} width={160} height={70} rx={6} fill={POS} fillOpacity={0.12} stroke={POS} strokeWidth={2} />
        <text x={px} y={py + 108} textAnchor="middle" fill={POS} fontFamily={display} fontSize={36}>$</text></g>; })}
      <circle cx={px + 110} cy={py - 20} r={8} fill={POS} opacity={0.5 + 0.5 * Math.sin(t * 6)} />
    </g>
    <PPill x={px} y={250} s="money printer" t={t} at={0.1} size={40} />
    <Strike x={px} y={250} w={300} t={t} at={b[0]} c="#fff" />
    <Strike x={px} y={py + 20} w={380} t={t} at={b[0] + 0.1} c="#fff" />
    {sk > 0 && <g transform={`translate(1290,460) scale(${sk}) rotate(${-8 * (1 - sl) - 4})`} opacity={c01(sl * 3)}>
      <circle r={250} fill={POS} fillOpacity={0.06} stroke={POS} strokeWidth={4} />
      <circle r={222} fill="none" stroke={POS} strokeOpacity={0.6} strokeWidth={1.4} strokeDasharray="4 6" />
      <TickRing x={0} y={0} r={270} t={t} n={72} major={6} c={POS} o={0.5} spin={3} />
      <rect x={-60} y={-130} width={120} height={70} fill="none" stroke={POS} strokeWidth={2.4} />
      <Big x={0} y={30} s="CANDIDATE" size={66} c={POS} />
      <Lb x={0} y={100} s="not a verdict" size={28} c={W(0.75)} /></g>}
    {t >= b[1] && <Rings x={1290} y={460} t={t} at={b[1]} c={POS} R={420} n={3} />}
  </Svg>;
};

/** fwd … liar2 · the forward test: a "now" timeline (backtest dashed | live mint with a moving dot); a 4-item checklist ticks on its words (real time · tiny size ·
 *  zero ego · weekly compare); a week dial links backtest ↔ live; "≠" on "disagree"; the backtest pill gets a coral LIAR stamp on "liar".
 *  b = [forward, real, real2, real3, wk, disagree, liar2, liarWord] */
export const Fwd10: React.FC<{ t: number; b: [number, number, number, number, number, number, number, number] }> = ({ t, b }) => {
  const nowX = 960, ty = 180; const tl = rp(t, 0, 0.7, EIO); const lv = rp(t, b[0] - 0.2, 0.5, EZ); const dotX = nowX + ((t * 90) % 700);
  const items: [string, number][] = [["real time", b[1]], ["tiny size", b[2]], ["zero ego", b[3]], ["weekly compare", b[4]]];
  const ne = rp(t, b[5] - 0.1, 0.35, EZ); const lr = rp(t, b[7] - 0.1, 0.35, EIO); const lk = t >= b[7] ? lerp(1.6, 1, lr) : 0;
  return <Svg>
    <line x1={240} x2={lerp(240, nowX, tl)} y1={ty} y2={ty} stroke="#fff" strokeWidth={3} strokeDasharray="10 8" />
    <Lb x={600} y={ty - 24} s="backtest" size={30} c={W(0.8)} o={tl} />
    <line x1={nowX} x2={nowX} y1={ty - 40} y2={ty + 40} stroke="#fff" strokeWidth={2.4} opacity={tl} /><Lb x={nowX} y={ty + 74} s="now" size={28} c="#fff" o={tl} />
    {lv > 0 && <g opacity={lv}><line x1={nowX} x2={lerp(nowX, 1680, lv)} y1={ty} y2={ty} stroke={POS} strokeWidth={4} />
      <circle cx={Math.min(dotX, 1680)} cy={ty} r={10} fill={POS} /><Pulse x={Math.min(dotX, 1680)} y={ty} t={t} at={b[0]} c={POS} R={50} n={2} />
      <Pill x={1320} y={ty - 50} s="forward test" bg={POS} size={34} /></g>}
    {/* checklist */}
    {items.map(([s, at], i) => { const y = 340 + i * 120; const e = rp(t, at - 0.3, 0.3); const ck = rp(t, at, 0.35, EZ);
      return <g key={s} opacity={c01(e * 1.5)}>
        <rect x={200} y={y - 40} width={80} height={80} rx={14} fill="rgba(4,9,13,0.5)" stroke={ck > 0.5 ? POS : W(0.6)} strokeWidth={2.4} />
        {chk(240, y, ck, 30)}
        <Lb x={320} y={y + 14} s={s} size={42} c={ck > 0.5 ? "#fff" : W(0.6)} a="start" />
        {t >= at && <Rings x={240} y={y} t={t} at={at} c={POS} R={120} n={1} />}</g>; })}
    {/* backtest vs live */}
    <g opacity={rp(t, b[4] - 0.2, 0.4)}>
      <TickRing x={1380} y={560} r={92} t={t} n={7} major={1} c={W(0.6)} spin={30} />
      <text x={1380} y={572} textAnchor="middle" fill={W(0.8)} fontFamily={display} fontSize={30}>week</text>
      <Pill x={1380} y={380} s="backtest" size={36} />
      <Pill x={1380} y={740} s="live" bg={POS} size={36} />
      <Link x1={1380} y1={410} x2={1380} y2={470} t={t} at={b[4]} d={0.3} c={W(0.6)} /><Link x1={1380} y1={650} x2={1380} y2={710} t={t} at={b[4] + 0.2} d={0.3} c={POS} />
    </g>
    {ne > 0 && <g transform={`translate(1640,560) scale(${ne})`}><Big x={0} y={36} s="≠" size={130} c={NEG} /></g>}
    {t >= b[5] && <Rings x={1640} y={560} t={t} at={b[5]} c={NEG} R={200} n={2} />}
    {lk > 0 && <g transform={`translate(1580,380) rotate(-10) scale(${lk})`} opacity={c01(lr * 3)}>
      <rect x={-90} y={-40} width={180} height={80} rx={10} fill="rgba(4,9,13,0.6)" stroke={NEG} strokeWidth={4} />
      <text y={16} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={46} fontWeight={500} letterSpacing="0.08em">LIAR</text></g>}
    {t >= b[7] && <Rings x={1580} y={380} t={t} at={b[7]} c={NEG} R={240} n={2} />}
    <PPill x={1380} y={860} s="they disagree" t={t} at={b[5] - 0.1} size={30} o={1 - rp(t, b[6] - 0.1, 0.3)} />
    <PPill x={1380} y={860} s="trust the live one" t={t} at={b[6] + 0.1} bg={POS} size={30} />
  </Svg>;
};

/** hook · "back to the question from the start": a rewind arrow sweeps around the "?", a small rectangle under it.  b = [back, question] */
export const Hook10: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const rw = rp(t, b[0] - 0.1, 0.8, EIO); const R = 250, cx = 960, cy = 400;
  const a1 = -Math.PI / 2 - rw * Math.PI * 1.6; const ex = cx + Math.cos(a1) * R, ey = cy + Math.sin(a1) * R;
  return <Svg>
    <QMark t={t} x={cx} y={cy - 20} size={300} at={0} fs={false} />
    {rw > 0 && <g><path d={`M${cx},${cy - R} A${R},${R} 0 ${rw > 0.625 ? 1 : 0} 0 ${ex},${ey}`} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      <circle cx={ex} cy={ey} r={10} fill="#fff" /></g>}
    {t >= b[1] && <Rings x={cx} y={cy} t={t} at={b[1]} c={C.peach} R={420} n={3} />}
    <g opacity={rp(t, 0.2, 0.5)}><OrbBox t={t} x={560} y={690} w={800} h={170} at={0.2} ext={0.8} brk={1.2} lab={false} o={0.8} /></g>
    <PPill x={cx} y={130} s="back to the start" t={t} at={b[0] - 0.1} size={36} />
  </Svg>;
};
