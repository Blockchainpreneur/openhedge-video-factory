// TN1 · 06_size — Rung 4 "The size". All figure components take T = ACT-local seconds (the act wraps el: (t) => <Fig T={t + at} />), beats are act-local seconds.
// Honesty: 2% = SOURCE tag; 1%/2N derivation, 81.7/59.9/34.9, 4.0%, $1,000/0.77/1.55 = DESK tag; $100,000 = EXAMPLE tag; 1,294.4 = chart label (SOURCE); price lines = SCHEMATIC.
import React from "react";
import { Svg, Lb, Big, Pill, dr, Glow, count, TickRing, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display } from "../../bots/motifs";
import { QMark } from "../../bots/story";
import { Rings } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { Shell, TagPill } from "../story";

export type B = Record<string, number>;
export const G = (d: number) => Math.max(0.05, d);
export const fmtN = (v: number, d = 0) => v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
export const pop = (T: number, at: number) => (T < at ? 0.9 : 0.88 + 0.12 * slam(T, at));
/** opacity window: fades in at a0, out at a1 */
export const win = (T: number, a0: number, a1 = 1e9) => rp(T, a0, 0.35) * (1 - rp(T, a1, 0.35));

/** Idle motion: two dim hex lattices in the corners + a drifting dotted rail at the bottom. */
export const Amb: React.FC<{ T: number; col?: string }> = ({ T, col = POS }) => <g>
  <Shell x={1740} y={170} t={T} r={52} rings={2} col={col} o={0.2} />
  <Shell x={170} y={830} t={T + 3} r={52} rings={2} col={col} o={0.14} />
  <line x1={100} x2={1820} y1={962} y2={962} stroke={W(0.12)} strokeWidth={1.2} />
  {Array.from({ length: 16 }, (_, i) => { const u = (i / 16 + T * 0.05) % 1; return <circle key={i} cx={lerp(100, 1820, u)} cy={962 + 5 * Math.sin(T * 1.6 + i)} r={2.6} fill={W(0.32)} />; })}
</g>;

/** Monogram badge: ring + initials + name pill (no photos exist). */
export const Mono: React.FC<{ T: number; at: number; x: number; y: number; r?: number; ini: string; name: string; col?: string }> = ({ T, at, x, y, r = 110, ini, name, col = C.peach }) => {
  const e = rp(T, at, 0.6, EZ); return <g opacity={c01(e * 2)} transform={`translate(${x},${y})`}>
    <circle r={r} fill="rgba(4,9,13,0.55)" stroke={col} strokeWidth={3} strokeDasharray={`${2 * Math.PI * r * e} 9999`} transform="rotate(-90)" />
    <circle r={r + 16} fill="none" stroke={col} strokeOpacity={0.3} strokeDasharray="2 9" strokeWidth={1.4} transform={`rotate(${T * 12})`} />
    <text y={r * 0.22} textAnchor="middle" fill={col} fontFamily={display} fontSize={r * 0.7} fontWeight={300} letterSpacing="-0.03em">{ini}</text>
    <Pill x={0} y={r + 70} s={name} size={30} />
  </g>;
};

// ═════ rule + pub · "2%" ring (SOURCE) -> the published rules reach the same 2% another way. b: never, pct, pub, rules, other
export const Rule06: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const mv = rp(T, b.pub, 0.7, EIO); const cx = lerp(700, 360, mv), cy = lerp(470, 470, mv), sc = lerp(1, 0.62, mv);
  const v = count(T, b.pct - 0.95, 1.0, 2); const sv = Math.round(v * 10) / 10;
  const lit = rp(T, b.pct, 0.4);
  const doc = rp(T, b.pub, 0.6, EZ); const route = rp(T, b.other, 0.9, EIO);
  return <Svg><Amb T={T} />
    <g transform={`translate(${cx},${cy}) scale(${sc})`}>
      <TickRing x={0} y={0} r={190} t={T} n={100} major={10} c={W(0.55)} e={rp(T, b.never, 0.9, EIO)} />
      <circle r={150} fill="rgba(4,9,13,0.5)" stroke={POS} strokeWidth={3} strokeOpacity={0.8} />
      <Big x={0} y={52} s={`${Number.isInteger(sv) ? sv : sv.toFixed(1)}%`} size={150} c={POS} />
      {T >= b.pct && <Rings x={0} y={0} t={T} at={b.pct} c={POS} R={300} n={3} />}
    </g>
    <TagPill x={cx} y={lerp(780, 740, mv)} t={T} kind="source" e={rp(T, b.never, 0.5)} />
    <g opacity={rp(T, b.never + 0.3, 0.4)}><Pill x={cx} y={lerp(240, 250, mv)} s="max risk per trade" size={34} /></g>
    {/* the account: 100 cells, 2 light up */}
    <g opacity={rp(T, b.never, 0.5)}>{Array.from({ length: 100 }, (_, i) => { const gx = 1160 + (i % 10) * 56, gy = 290 + Math.floor(i / 10) * 56; const on = i < 2; const ap = rp(T, b.never + (i % 10) * 0.05 + Math.floor(i / 10) * 0.05, 0.3);
      return <rect key={i} x={gx} y={gy} width={44} height={44} rx={7} fill={on ? POS : "none"} fillOpacity={on ? 0.35 + 0.65 * lit : 0} stroke={on && lit > 0.5 ? POS : W(0.28)} strokeWidth={on ? 2.6 : 1.3} opacity={ap * (on ? 1 : 0.55 + 0.25 * Math.sin(T * 2 + i * 0.5))} />; })}</g>
    <g opacity={rp(T, b.never, 0.5)}><Lb x={1420} y={252} s="your account" size={30} c={W(0.7)} /></g>
    {/* published rules doc */}
    <g opacity={doc} transform={`translate(${lerp(760, 760, doc)},${lerp(520, 470, doc)})`}>
      <rect x={-110} y={-170} width={220} height={300} rx={18} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.6} />
      {[0, 1, 2, 3, 4].map((k) => dr(`M-70,${-120 + k * 44} L${k === 4 ? 10 : 70},${-120 + k * 44}`, rp(T, b.pub + 0.2 + k * 0.15, 0.4), W(0.7), 4))}
      <circle cx={70} cy={96} r={16} fill="none" stroke={C.peach} strokeWidth={3} opacity={rp(T, b.rules, 0.4)} />
      <Pill x={0} y={190} s="published rules" size={30} o={rp(T, b.rules, 0.4)} />
    </g>
    {route > 0 && <g>{dr(`M880,470 C1000,470 1040,360 1160,334`, route, C.peach, 3.4)}
      {Array.from({ length: 5 }, (_, i) => { const u = ((T * 0.7 + i / 5) % 1) * route; return <circle key={i} cx={lerp(880, 1160, u)} cy={lerp(470, 334, u) + 20 * Math.sin(u * 3.14)} r={5} fill={C.peach} />; })}
      <Pill x={1040} y={575} s="another route" size={32} o={route} />
      {T >= b.other + 0.7 && <Rings x={1182} y={312} t={T} at={b.other + 0.7} c={POS} R={150} n={2} />}</g>}
  </Svg>;
};

// ═════ n + stop2 + same · one N = 1% of the account; stop at 2 N = 2% at risk (DESK). b: n, one, avg, pct, stop2, two, same
export const NBar06: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const x0 = 360, w = 1200, y = 700, h = 70, seg = w / 100; const bar = rp(T, b.n + 0.1, 0.9, EIO);
  const nIn = rp(T, b.one - 0.4, 0.5, EZ); const pctE = rp(T, b.pct, 0.5, EZ); const seg2 = rp(T, b.two, 0.5, EZ); const same = rp(T, b.same, 0.6, EZ);
  const pan = rp(T, b.pct - 0.3, 0.6, EZ); const v = count(T, b.same - 0.1, 0.7, 2, 1); const val = Math.round(v * 10) / 10;
  const bx = (k: number) => 520 + k * 200;
  return <Svg><Amb T={T} />
    <g opacity={win(T, b.n, b.one)}><Pill x={960} y={170} s="size each trade" size={46} /></g>
    {/* account bar */}
    <g opacity={c01(bar * 3)}>
      <rect x={x0} y={y} width={w * bar} height={h} rx={12} fill="rgba(4,9,13,0.5)" stroke={W(0.6)} strokeWidth={2} />
      {Array.from({ length: 101 }, (_, i) => i % 10 === 0 ? <line key={i} x1={x0 + i * seg} x2={x0 + i * seg} y1={y + h} y2={y + h + 14} stroke={W(0.5)} strokeWidth={1.4} opacity={i * seg < w * bar ? 1 : 0} /> : null)}
      <Lb x={x0} y={y + h + 58} s="0" size={30} c={W(0.6)} a="start" /><Lb x={x0 + w} y={y + h + 58} s="100%" size={30} c={W(0.6)} a="end" />
      <Lb x={960} y={y + h + 58} s="your account" size={32} c={W(0.75)} />
    </g>
    <rect x={x0} y={y} width={seg * pctE} height={h} fill={POS} fillOpacity={0.95} />
    <rect x={x0 + seg} y={y} width={seg * seg2} height={h} fill={LILAC} fillOpacity={0.95} />
    {/* N glyph: a candle with its range */}
    <g opacity={nIn} transform="translate(300,360)">
      <line x1={0} x2={0} y1={-90} y2={90} stroke={TEAL} strokeWidth={3} /><line x1={-26} x2={26} y1={-90} y2={-90} stroke={TEAL} strokeWidth={3} /><line x1={-26} x2={26} y1={90} y2={90} stroke={TEAL} strokeWidth={3} />
      <rect x={-18} y={-34} width={36} height={68} fill={TEAL} fillOpacity={0.25} stroke={TEAL} strokeWidth={2.4} />
      <path d="M44,-90 L60,-90 L60,90 L44,90" fill="none" stroke={W(0.6)} strokeWidth={2} />
      <Lb x={-52} y={20} s="N" size={84} c={TEAL} a="end" w={300} />
      {T >= b.one && T < b.one + 1 && <Rings x={0} y={0} t={T} at={b.one} c={TEAL} R={220} n={2} />}
    </g>
    <g opacity={rp(T, b.avg, 0.4)}><Pill x={300} y={540} s="average true range" size={32} /></g>
    {/* zoom panel: the thin 1% slice magnified */}
    {pan > 0 && <g opacity={pan}>
      <path d={`M${x0},${y - 6} L${bx(0) - 20},${505} M${x0 + seg * 2},${y - 6} L${1300},${505}`} stroke={POS} strokeWidth={2} strokeDasharray="6 8" />
      <rect x={470} y={270} width={880} height={235} rx={28} fill="rgba(4,9,13,0.6)" stroke={W(0.35)} strokeWidth={2} />
      <g transform={`translate(${bx(0) - 10},0)`}><rect x={0} y={310} width={170} height={150} rx={16} fill={POS} fillOpacity={0.3} stroke={POS} strokeWidth={3.4} /><Lb x={85} y={405} s="1 N" size={64} c={POS} w={400} /></g>
      <g opacity={seg2} transform={`translate(${bx(1) - 10},${(1 - seg2) * -30})`}><rect x={0} y={310} width={170} height={150} rx={16} fill={LILAC} fillOpacity={0.3} stroke={LILAC} strokeWidth={3.4} /><Lb x={85} y={405} s="1 N" size={64} c={LILAC} w={400} /></g>
      <Big x={bx(seg2 > 0.5 ? 2 : 1) - 10} y={410} s="=" size={90} c={W(0.85)} a="start" />
      <Big x={bx(seg2 > 0.5 ? 2 : 1) + 70} y={412} s={same > 0 ? `${Number.isInteger(val) ? val : val.toFixed(1)}%` : seg2 > 0.5 ? "1% + 1%" : "1%"} size={same > 0 ? 130 : seg2 > 0.5 ? 76 : 96} c={same > 0 ? POS : W(0.95)} a="start" />
    </g>}
    {pctE > 0 && <g opacity={pctE}><Pill x={960} y={170} s="1 N = 1%" size={46} bg={POS} o={1 - rp(T, b.two, 0.3)} /></g>}
    {seg2 > 0 && <g opacity={seg2}><path d={`M${x0 + seg * 0.2},${y + h + 90} L${x0 + seg * 0.2},${y + h + 104} L${x0 + seg * 1.8},${y + h + 104} L${x0 + seg * 1.8},${y + h + 90}`} fill="none" stroke={LILAC} strokeWidth={3} />
      <Lb x={x0 + seg * 3} y={y + h + 150} s="stop = 2 N" size={44} c={LILAC} a="start" /></g>}
    {same > 0 && <g opacity={same}><Lb x={1560} y={570} s="at risk" size={48} c={W(0.9)} a="end" />{T >= b.same && T < b.same + 1.2 && <Rings x={1160} y={400} t={T} at={b.same} c={POS} R={260} n={3} />}</g>}
    <TagPill x={960} y={110} t={T} kind="desk" e={rp(T, b.two, 0.5)} />
  </Svg>;
};

// ═════ why → ten losses → three equity bars on ONE 0–100 axis (DESK) → joke. b: why, ten, tiles0, two, five, tenR, est, joke, week, career, land1..3 (landing times)
const LEV = [{ r: 0.02, v: 81.7, lab: "2% each", col: POS }, { r: 0.05, v: 59.9, lab: "5% each", col: GOLD }, { r: 0.1, v: 34.9, lab: "10% each", col: C.peach }];
export const Ten06: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const base = 830, H = 430; const xs = [560, 960, 1360]; const start = [b.two + 0.3, b.five + 0.3, b.tenR - 0.3]; const land = [b.land1, b.land2, b.land3];
  const level = (i: number) => { const s = start[i], d = G(land[i] - s); const u = c01((T - s) / d); const k = u * 10; const kk = Math.floor(k) + EZ(k % 1 || (u >= 1 ? 1 : 0)) ; const steps = Math.min(10, kk); return Math.max(LEV[i].v, 100 * Math.pow(1 - LEV[i].r, steps)); };
  const tileOn = (k: number) => rp(T, b.ten + k * 0.1, 0.25); const joke = rp(T, b.joke, 0.4); const shake = T >= b.joke && T < b.joke + 1 ? Math.sin((T - b.joke) * 60) * 8 * (1 - (T - b.joke)) : 0;
  return <Svg><Amb T={T} />
    <g opacity={win(T, b.why, b.ten - 0.1)}><Pill x={960} y={470} s="why cap it?" size={60} />
      <TickRing x={960} y={470} r={200} t={T} n={80} major={8} c={W(0.5)} e={rp(T, b.why, 0.8)} /></g>
    {/* ten losses */}
    {Array.from({ length: 10 }, (_, k) => { const on = tileOn(k); const act = [0, 1, 2].map((i) => c01((T - start[i]) / G(land[i] - start[i])) * 10).filter((q) => q > 0 && q < 10).map((q) => Math.floor(q))[0]; const hot = act === k;
      return <g key={k} opacity={on} transform={`translate(${360 + k * 133},${hot ? 194 : 200})`}>
        <rect x={-52} y={-44} width={104} height={88} rx={12} fill={NEG} fillOpacity={hot ? 0.8 : 0.25} stroke={NEG} strokeWidth={2.4} />
        <Lb x={0} y={12} s="L" size={44} c={hot ? "#fff" : NEG} w={400} />
      </g>; })}
    <g opacity={rp(T, b.ten, 0.3) * (1 - rp(T, b.two, 0.3) * 0)}><Lb x={960} y={292} s="ten losses in a row" size={32} c={W(0.7)} o={1 - rp(T, b.two + 0.2, 0.4) * 0.3} /></g>
    {/* axis */}
    <g opacity={rp(T, b.two - 0.4, 0.5)}>
      <line x1={400} x2={1520} y1={base} y2={base} stroke={W(0.55)} strokeWidth={1.8} />
      <line x1={400} x2={1520} y1={base - H} y2={base - H} stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="4 9" />
      <Lb x={380} y={base - H + 10} s="100" size={30} c={W(0.7)} a="end" /><Lb x={380} y={base + 10} s="0" size={30} c={W(0.7)} a="end" />
    </g>
    {LEV.map((L, i) => { const e = rp(T, start[i] - 0.3, 0.4); const lv = level(i); const hh = (lv / 100) * H; const landed = T >= land[i]; const dim = i < 2 ? 1 - 0.55 * joke : 1; const sx = i === 2 ? shake : 0;
      return <g key={i} opacity={e * dim} transform={`translate(${sx},0)`}>
        <rect x={xs[i] - 100} y={base - H} width={200} height={H} rx={8} fill="none" stroke={W(0.2)} strokeWidth={1.2} strokeDasharray="3 8" />
        <rect x={xs[i] - 100} y={base - hh} width={200} height={hh} rx={8} fill={i === 2 && joke > 0.5 ? NEG : L.col} fillOpacity={0.2} stroke={i === 2 && joke > 0.5 ? NEG : L.col} strokeWidth={3} />
        <Big x={xs[i]} y={base - H - 28} s={fmtN(lv, 1)} size={84} c={landed ? (i === 2 && joke > 0.5 ? NEG : L.col) : "#fff"} />
        <Lb x={xs[i]} y={base + 56} s={L.lab} size={36} c={W(0.85)} />
        {landed && T < land[i] + 0.9 && <Rings x={xs[i]} y={base - hh} t={T} at={land[i]} c={L.col} R={170} n={2} />}
      </g>; })}
    <TagPill x={960} y={96} t={T} kind="desk" e={rp(T, b.two - 0.3, 0.5)} size={30 + 4 * Math.max(0, 1 - Math.abs(T - b.est - 0.3) * 2)} />
    <g opacity={rp(T, b.est, 0.4) * (1 - joke)}><Pill x={1560} y={110} s="my desk arithmetic" size={30} /></g>
    {/* joke */}
    {joke > 0 && <g>
      <Pill x={xs[2]} y={base - H - 120} s="a bad week" size={38} o={rp(T, b.week, 0.3)} bg={NEG} />
      <path d={`M${xs[2] - 90},${base - 250} l30,-34 l24,40 l30,-44 l26,36 l40,-24`} fill="none" stroke={NEG} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={rp(T, b.week, 0.3)} />
      <Pill x={xs[2]} y={base - H - 190} s="career change" size={44} o={rp(T, b.career, 0.3)} />
      {T >= b.joke && <Rings x={xs[2]} y={base - 150} t={T} at={b.joke} c={NEG} R={300} n={3} />}
    </g>}
  </Svg>;
};

// ═════ nine + many + surv · 30% win-rate ring, nine coral losses, 4.0% (DESK), a long trade strip with a 9-streak, "still here". b: win, pct, nine, four, many, meet, surv, still
const CELLS = (() => { let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; return Array.from({ length: 60 }, (_, i) => (i >= 20 && i < 29 ? 0 : r() < 0.3 ? 1 : 0)); })();
export const Nine06: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const win0 = rp(T, b.win, 0.6, EZ); const wr = count(T, b.pct - 0.5, 0.6, 30); const four = count(T, b.four - 0.9, 1.0, 4.0);
  const strip = rp(T, b.many - 1.2, 0.6); const off = (T * 70) % (60 * 34); const hot = rp(T, b.meet, 0.4); const st = rp(T, b.surv, 0.6, EZ);
  return <Svg><Amb T={T} />
    {/* 30 of 100 dots */}
    <g opacity={win0} transform="translate(340,340)">
      {Array.from({ length: 100 }, (_, i) => { const a = (i / 100) * Math.PI * 2 - Math.PI / 2; const on = i < 30 && rp(T, b.pct - 0.4 + i * 0.012, 0.2) > 0.5; return <circle key={i} cx={Math.cos(a) * 176} cy={Math.sin(a) * 176} r={on ? 7 : 4.5} fill={on ? POS : W(0.45)} opacity={0.5 + 0.5 * Math.abs(Math.sin(T * 1.5 + i * 0.3))} />; })}
      <Big x={0} y={34} s={`${Math.round(wr)}%`} size={100} c={POS} />
      <Lb x={0} y={86} s="win rate" size={34} c={W(0.8)} />
      <TickRing x={0} y={0} r={212} t={T} n={60} major={6} c={W(0.3)} />
    </g>
    {/* nine losses */}
    {Array.from({ length: 9 }, (_, k) => { const e = rp(T, b.nine + k * 0.11, 0.3, EZ); return <g key={k} opacity={e} transform={`translate(${650 + k * 72},${340 - (1 - e) * 40})`}>
      <rect x={-30} y={-30} width={60} height={60} rx={9} fill={NEG} fillOpacity={0.3} stroke={NEG} strokeWidth={2.4} /><Lb x={0} y={11} s="L" size={34} c={NEG} w={400} /></g>; })}
    <g opacity={rp(T, b.nine, 0.4)}><Lb x={950} y={430} s="nine losses in a row" size={34} c={W(0.8)} /></g>
    <g opacity={rp(T, b.four - 0.9, 0.3)} transform={`translate(1600,340)`}>
      <Big x={0} y={36} s={`${fmtN(four, 1)}%`} size={130} c={C.peach} /><Lb x={0} y={92} s="chance" size={36} c={W(0.85)} />
      {T >= b.four && <Rings x={0} y={0} t={T} at={b.four} c={C.peach} R={230} n={3} />}</g>
    <TagPill x={960} y={130} t={T} kind="desk" e={rp(T, b.win, 0.5)} />
    {/* long strip of trades */}
    <g opacity={strip}>
      <line x1={80} x2={1840} y1={700} y2={700} stroke={W(0.25)} strokeWidth={1.4} />
      {Array.from({ length: 70 }, (_, k) => { const idx = k % 60; const x = 100 + k * 34 - off % (60 * 34) + (off > 60 * 34 ? 0 : 0); const xx = ((x - 80 + 60 * 34 * 3) % (60 * 34)) + 80; const w = CELLS[idx] === 1; const inS = idx >= 20 && idx < 29;
        return xx < 1830 && xx > 90 ? <rect key={k} x={xx} y={w ? 630 : 678} width={22} height={w ? 70 : 22} rx={4} fill={w ? POS : inS ? NEG : W(0.35)} fillOpacity={w ? 0.9 : inS ? 0.4 + 0.6 * hot : 0.8} /> : null; })}
      {(() => { const sx = ((100 + 20 * 34 - off + 60 * 34 * 3) % (60 * 34)) + 80; return hot > 0 && sx > 100 && sx < 1500 ? <g opacity={hot}><path d={`M${sx - 8},742 L${sx - 8},758 L${sx + 9 * 34 - 12},758 L${sx + 9 * 34 - 12},742`} fill="none" stroke={NEG} strokeWidth={3} /><Lb x={sx + 4.5 * 34} y={806} s="9 in a row" size={36} c={NEG} /></g> : null; })()}
    </g>
    {/* still here */}
    {st > 0 && <g opacity={st} transform="translate(960,330)"><circle r={118} fill="rgba(4,9,13,0.6)" stroke={POS} strokeWidth={4} />
      <path d="M-44,2 L-12,34 L48,-34" fill="none" stroke={POS} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${rp(T, b.surv + 0.2, 0.5)} 1`} />
      <Rings x={0} y={0} t={T} at={b.surv} c={POS} R={300} n={3} /><Pill x={0} y={190} s="still here" size={46} o={rp(T, b.still, 0.3)} /></g>}
  </Svg>;
};

// ═════ size · formula "money at risk ÷ stop distance = size". b: size, risk, div, stop
export const Formula06: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const bx = [420, 960, 1500];
  return <Svg><Amb T={T} />
    <g opacity={rp(T, b.size, 0.4)}><Pill x={960} y={170} s="position size" size={48} /></g>
    {/* risk */}
    <g opacity={rp(T, b.risk - 0.2, 0.4)} transform={`translate(${bx[0]},470)`}><rect x={-170} y={-130} width={340} height={260} rx={26} fill="rgba(4,9,13,0.55)" stroke={C.peach} strokeWidth={3} />
      <line x1={-100} x2={100} y1={0} y2={0} stroke={C.peach} strokeWidth={3} strokeDasharray="10 7" /><circle cx={0} cy={-50} r={28} fill="none" stroke={C.peach} strokeWidth={3} /><Lb x={0} y={-40} s="$" size={34} c={C.peach} /><Lb x={0} y={190} s="money at risk" size={34} c="#fff" /></g>
    <g opacity={rp(T, b.div - 0.1, 0.3)}><Big x={690} y={512} s="÷" size={150} c={W(0.9)} /></g>
    {/* stop distance */}
    <g opacity={rp(T, b.stop - 0.3, 0.4)} transform={`translate(${bx[1] + 60},470)`}><rect x={-170} y={-130} width={340} height={260} rx={26} fill="rgba(4,9,13,0.55)" stroke={LILAC} strokeWidth={3} />
      <line x1={-100} x2={100} y1={-80} y2={-80} stroke={POS} strokeWidth={3} /><line x1={-100} x2={100} y1={80} y2={80} stroke={NEG} strokeWidth={3} strokeDasharray="9 7" />
      <path d="M0,-70 L0,70 M-12,-52 L0,-72 L12,-52 M-12,52 L0,72 L12,52" fill="none" stroke="#fff" strokeWidth={3} /><Lb x={0} y={190} s="stop distance" size={34} c="#fff" /></g>
    <g opacity={rp(T, b.stop + 0.9, 0.3)}><Big x={1330} y={512} s="=" size={150} c={W(0.9)} /></g>
    <g opacity={rp(T, b.stop + 1.1, 0.4, EZ)} transform={`translate(${bx[2] + 60},470) scale(${pop(T, b.stop + 1.1)})`}><rect x={-150} y={-130} width={300} height={260} rx={26} fill="rgba(4,9,13,0.55)" stroke={POS} strokeWidth={3} />
      {[0, 1, 2].map((k) => <rect key={k} x={-80 + k * 56} y={-50 + (k % 2) * 40} width={46} height={46} rx={8} fill={POS} fillOpacity={0.4 + 0.2 * k} stroke={POS} strokeWidth={2} />)}<Lb x={0} y={190} s="size" size={44} c={POS} /></g>
    {[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={lerp(300, 1700, (T * 0.12 + k / 6) % 1)} cy={720 + 8 * Math.sin(T * 2 + k)} r={4} fill={W(0.4)} />)}
    {T >= b.stop && <Rings x={1020} y={470} t={T} at={b.stop} c={LILAC} R={250} n={2} />}
    <TickRing x={960} y={470} r={470} t={T} n={140} major={14} c={W(0.2)} e={rp(T, b.size, 1.2, EIO)} />
  </Svg>;
};

// ═════ example · $100,000 (EXAMPLE) → $1,000 → ÷ 1,294.4 → 0.77 units → $2,000 → 1.55 units; then "same chart, two sizes". b: ex, hund, one, thou, u1, div, four, unitsL, tw, two, five, land2, same2, schem, stop, only
const PRICE = (() => { const p: [number, number][] = []; for (let i = 0; i <= 60; i++) { const u = i / 60; p.push([740 + u * 600, 520 - 150 * u + 34 * Math.sin(u * 11) + 14 * Math.sin(u * 31)]); } return p; })();
export const Ex06: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const ring = rp(T, b.ex, 0.8, EIO); const dim = 1 - 0.7 * rp(T, b.same2, 0.5);
  const v1 = count(T, b.one + 0.5, 0.9, 1000); const dv = count(T, b.u1 + 0.3, 1.3, 1294.4); const u1 = count(T, b.unitsL - 1.2, 1.2, 0.77);
  const sw = rp(T, b.tw, 0.4); const v2 = count(T, b.tw, 0.7, 2000, 1000); const u2 = count(T, b.land2 - 1.2, 1.2, 1.55, 0.77);
  const ax = 1700, base = 800; const sc = 250; // units axis 0..2 => 500px? 1 unit = 250 px
  const bar1 = rp(T, b.unitsL - 1.2, 1.2, EIO), bar2 = rp(T, b.land2 - 1.2, 1.2, EIO);
  const sch = rp(T, b.same2, 0.6, EZ);
  return <Svg><Amb T={T} />
    {/* account ring */}
    <g opacity={dim} transform="translate(330,450)"><TickRing x={0} y={0} r={200} t={T} n={100} major={10} c={W(0.5)} e={ring} />
      <circle r={158} fill="rgba(4,9,13,0.5)" stroke={LILAC} strokeWidth={3} opacity={ring} />
      <Big x={0} y={26} s={`$${fmtN(count(T, b.hund - 1.0, 1.0, 100000))}`} size={64} c="#fff" o={ring} /><Lb x={0} y={78} s="account" size={30} c={W(0.8)} o={ring} />
      {T >= b.hund && T < b.hund + 1 && <Rings x={0} y={0} t={T} at={b.hund} c={LILAC} R={260} n={2} />}</g>
    <TagPill x={330} y={720} t={T} kind="example" e={rp(T, b.ex, 0.4)} size={28} /><TagPill x={330} y={790} t={T} kind="desk" e={rp(T, b.ex, 0.5)} size={28} />
    {/* rows */}
    <g opacity={dim}>
      <g opacity={rp(T, b.one, 0.3)}><Lb x={720} y={330} s={sw > 0.5 ? "2% =" : "1% ="} size={60} c={W(0.7)} a="start" /><Big x={900} y={348} s={`$${fmtN(sw > 0 ? v2 : v1)}`} size={104} c={sw > 0.5 ? GOLD : POS} a="start" /></g>
      <g opacity={rp(T, b.div, 0.3)}><Lb x={720} y={470} s="÷" size={80} c={W(0.8)} a="start" /><Big x={820} y={486} s={fmtN(dv, 1)} size={84} c="#fff" a="start" /><Lb x={1180} y={470} s="stop distance" size={32} c={W(0.7)} a="start" />
        <TagPill x={1370} y={394} t={T} kind="source" e={rp(T, b.div, 0.4)} size={26} /></g>
      <g opacity={rp(T, b.unitsL - 1.3, 0.3)}><Lb x={720} y={640} s="=" size={80} c={W(0.8)} a="start" /><Big x={800} y={668} s={fmtN(sw > 0.5 ? u2 : u1, 2)} size={130} c={sw > 0.5 ? GOLD : POS} a="start" /><Lb x={1160} y={668} s="units" size={44} c={W(0.85)} a="start" /></g>
    </g>
    {/* units bars, one axis */}
    <g opacity={rp(T, b.unitsL - 1.5, 0.4)}>
      <line x1={ax - 160} x2={ax + 150} y1={base} y2={base} stroke={W(0.5)} strokeWidth={1.6} />
      <rect x={ax - 130} y={base - sc * 0.77 * bar1} width={100} height={sc * 0.77 * bar1} fill={POS} fillOpacity={0.3} stroke={POS} strokeWidth={3} />
      <Lb x={ax - 80} y={base + 44} s="1%" size={32} c={W(0.8)} />
      {sw > 0 && <g opacity={sw}><rect x={ax + 20} y={base - sc * 1.55 * bar2} width={100} height={sc * 1.55 * bar2} fill={GOLD} fillOpacity={0.3} stroke={GOLD} strokeWidth={3} /><Lb x={ax + 70} y={base + 44} s="2%" size={32} c={W(0.8)} /></g>}
      <Lb x={ax - 80} y={base - sc * 0.77 * bar1 - 16} s={fmtN(u1, 2)} size={44} c={POS} /><Lb x={ax + 70} y={base - sc * 1.55 * bar2 - 16} s={sw > 0 ? fmtN(u2, 2) : ""} size={44} c={GOLD} />
    </g>
    {T >= b.unitsL && T < b.unitsL + 1 && <Rings x={ax - 80} y={base - sc * 0.77} t={T} at={b.unitsL} c={POS} R={180} n={2} />}
    {T >= b.land2 && T < b.land2 + 1 && <Rings x={ax + 70} y={base - sc * 1.55} t={T} at={b.land2} c={GOLD} R={190} n={2} />}
    {/* same chart, two sizes (schematic) */}
    {sch > 0 && <g opacity={sch}>
      <path d={PRICE.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ")} fill="none" stroke={W(0.7)} strokeWidth={3} strokeLinecap="round" />
      <line x1={700} x2={1400} y1={640} y2={640} stroke={NEG} strokeWidth={3} strokeDasharray="12 9" opacity={rp(T, b.stop, 0.4)} />
      <Lb x={1410} y={652} s="stop" size={32} c={NEG} a="start" o={rp(T, b.stop, 0.4)} />
      <g opacity={rp(T, b.only, 0.5)}>
        {[0, 1].map((k) => <g key={k} transform={`translate(${k ? 1160 : 880},${690})`}>{k ? <><rect x={0} y={0} width={70} height={70} rx={8} fill={GOLD} fillOpacity={0.4} stroke={GOLD} strokeWidth={2.4} /><rect x={80} y={0} width={38} height={70} rx={8} fill={GOLD} fillOpacity={0.4} stroke={GOLD} strokeWidth={2.4} /></> : <rect x={0} y={0} width={54} height={70} rx={8} fill={POS} fillOpacity={0.4} stroke={POS} strokeWidth={2.4} />}</g>)}
        <Lb x={907} y={806} s="0.77" size={44} c={POS} /><Lb x={1219} y={806} s="1.55" size={44} c={GOLD} /></g>
      <TagPill x={1000} y={250} t={T} kind="schematic" e={sch} size={28} />
      <g opacity={rp(T, b.schem, 0.3)}><Pill x={760} y={250} s="same chart" size={34} /></g>
      <g opacity={rp(T, b.stop, 0.3)}><Pill x={1260} y={250} s="same stop" size={34} /></g>
      <g opacity={rp(T, b.only, 0.3)}><Pill x={1000} y={900} s="only size changes" size={36} /></g>
    </g>}
  </Svg>;
};

// ═════ hook · "when should you NOT trade?"
export const Hook06: React.FC<{ T: number; b: B }> = ({ T, b }) => <Svg><Amb T={T} />
  <TickRing x={960} y={470} r={330} t={T} n={120} major={10} c={W(0.4)} e={rp(T, b.hook, 0.8, EIO)} />
  <QMark t={T} at={b.hook} x={960} y={470} size={380} fs={false} />
  <g opacity={rp(T, b.hook + 0.4, 0.4)}><Pill x={960} y={820} s="when NOT to trade" size={44} /></g>
  {T >= b.not && <Rings x={960} y={470} t={T} at={b.not} c={NEG} R={420} n={3} />}
  <g opacity={rp(T, b.hook, 0.5)}><line x1={160} x2={760} y1={470} y2={470} stroke={W(0.3)} strokeWidth={2} strokeDasharray="6 10" /><line x1={1160} x2={1760} y1={470} y2={470} stroke={W(0.3)} strokeWidth={2} strokeDasharray="6 10" /></g>
</Svg>;
