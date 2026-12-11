// TA v1 · 02_setup — the opponent (the random twin and its rules), picks vs not-picked, the die with a subscription,
// 362 signals / 32 families as a polar lattice, four indicator glyphs, the 17,768-stock universe, 12,000,000 candles,
// May 2018 → Oct 2026, the bankrupt companies kept in the data, and the stream into the tier list.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { TEAL, LILAC } from "../../gpt2/hooks";
import { Rings, Rays } from "../../orb2/figs/01";
import { fmtN, slam, Strike, PHYL } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, TwinRing, Die, CrossRing, W, rp, lerp, c01, rng, EIO, EZ, GOLD } from "../motifs";
import { TIER_Y } from "../story";
import { IndGlyph } from "./01";
import { SRC } from "../data";

const P = (r: number, a: number) => [Math.cos(a) * r, Math.sin(a) * r] as const;
const arc = (r: number, a0: number, a1: number) => { const [x0, y0] = P(r, a0), [x1, y1] = P(r, a1); return `M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${a1 - a0 > Math.PI ? 1 : 0},1 ${x1.toFixed(1)},${y1.toFixed(1)}`; };

/** Tiny line icons: 0 course (open book), 1 chat bubble, 2 opinion (speech bubble with "!"). */
const Icon: React.FC<{ k: number }> = ({ k }) => {
  if (k === 0) return <g fill="none" stroke="#fff" strokeWidth={2.2} strokeLinejoin="round"><path d="M0,-22 C-14,-30 -30,-30 -40,-24 V22 C-30,16 -14,16 0,24 Z" /><path d="M0,-22 C14,-30 30,-30 40,-24 V22 C30,16 14,16 0,24 Z" /></g>;
  if (k === 1) return <g fill="none" stroke="#fff" strokeWidth={2.2}><rect x={-38} y={-28} width={76} height={50} rx={18} /><path d="M-14,22 L-22,36 L0,22" /><circle cx={-14} cy={-3} r={4} fill="#fff" /><circle cx={14} cy={-3} r={4} fill="#fff" /></g>;
  return <g fill="none" stroke="#fff" strokeWidth={2.2}><path d="M-36,-26 H36 V16 H-4 L-18,32 V16 H-36 Z" strokeLinejoin="round" /><line x1={0} x2={0} y1={-16} y2={0} strokeWidth={3} strokeLinecap="round" /><circle cx={0} cy={7} r={2.5} fill="#fff" /></g>;
};

// ── rnd → hold · THE OPPONENT. One figure (the twin keeps orbiting): twin on "random"; three things it lacks struck on "course" / "Discord" / "opinion";
// "shows up" pulse; a crowd of any-stocks filtered on "not just any"; then the four rules light ring elements: same day, about as volatile, same time, two weeks (10 ticks).
const ANY = (() => { const R = rng(31); return Array.from({ length: 160 }, () => [R(), R(), R()] as const); })();
export const Opp02: React.FC<{ t: number; bTwin: number; bNo: number[]; bShows: number; bAny: number; bStock: number; bDay: number; bVol: number; bTime: number; bHold: number; bWeeks: number }> =
  ({ t, bTwin, bNo, bShows, bAny, bStock, bDay, bVol, bTime, bHold, bWeeks }) => {
  const cx = 960, cy = 470, r = 280; const T0 = t + 0.6;
  const noOut = rp(t, bShows + 0.6, 0.5); const anyIn = rp(t, bAny, 0.5), anyOut = rp(t, bStock, 0.7, EIO);
  const sp = 0.18, rr = 0.78 * r; const a0 = -0.9 + T0 * sp; const day = rp(t, bDay, 0.4), vol = rp(t, bVol, 0.5), tim = rp(t, bTime, 0.5), hold = rp(t, bHold, 0.5);
  const rules = [["same day", bDay], ["≈ volatility", bVol], ["same time", bTime], ["2 weeks", bWeeks]] as const;
  const shift = rp(t, bDay - 0.3, 0.6, EIO); const X = lerp(cx, 820, shift);
  return <Svg>
    <g transform={`translate(${X - cx},0)`}>
      <TwinRing x={cx} y={cy} r={r} t={T0} e={rp(t, 0, 0.8)} twin={bTwin + 0.6} link={bShows + 0.6} />
      {t > bShows && <Rings x={cx + P(rr, a0 + Math.PI)[0]} y={cy + P(rr, a0 + Math.PI)[1]} t={t} at={bShows} c={POS} R={200} n={3} />}
      {/* same day: a radial "day" spoke through both riders */}
      {day > 0 && <g transform={`translate(${cx},${cy})`} opacity={day}>{dr(`M${P(rr + 60, a0)[0]},${P(rr + 60, a0)[1]} L${P(rr + 60, a0 + Math.PI)[0]},${P(rr + 60, a0 + Math.PI)[1]}`, day, W(0.6), 1.6)}</g>}
      {/* about as volatile: the shared ring glows */}
      {vol > 0 && <g transform={`translate(${cx},${cy})`}><circle r={rr} fill="none" stroke={TEAL} strokeOpacity={0.2 * vol} strokeWidth={14} /><circle r={rr} fill="none" stroke={TEAL} strokeOpacity={0.9 * vol} strokeWidth={2} /><g opacity={vol}><Lb x={0} y={-rr - 30} s="σ" size={44} c={TEAL} /></g></g>}
      {/* same time: a clock hand sweeps in the centre */}
      {tim > 0 && <g transform={`translate(${cx},${cy})`} opacity={tim}><circle r={70} fill="rgba(4,9,13,0.6)" stroke={W(0.6)} strokeWidth={1.6} />
        {Array.from({ length: 12 }, (_, i) => { const [x0, y0] = P(58, (i / 12) * 6.283), [x1, y1] = P(66, (i / 12) * 6.283); return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={W(0.6)} />; })}
        <line x1={0} y1={0} x2={P(50, -Math.PI / 2 + (t - bTime) * 2.4)[0]} y2={P(50, -Math.PI / 2 + (t - bTime) * 2.4)[1]} stroke={GOLD} strokeWidth={2.4} strokeLinecap="round" /><circle r={4} fill={GOLD} /></g>}
      {/* two weeks: an arc of 10 trading-day ticks on the outer ring */}
      {hold > 0 && <g transform={`translate(${cx},${cy})`}>{dr(arc(r * 1.2, -Math.PI * 0.75, -Math.PI * 0.25), hold, POS, 2.4)}
        {Array.from({ length: 10 }, (_, i) => { const a = lerp(-Math.PI * 0.75, -Math.PI * 0.25, (i + 0.5) / 10); const [x0, y0] = P(r * 1.2 - 10, a), [x1, y1] = P(r * 1.2 + 12, a); return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={POS} strokeWidth={2.4} opacity={rp(t, bHold + 0.1 + i * 0.09, 0.2)} />; })}</g>}
    </g>
    {/* any stock: a loose cloud, filtered down to the twin */}
    {anyIn > 0 && ANY.map(([u, v, k], i) => { const x = lerp(160, 1760, u), y = lerp(120, 820, v); const d = Math.hypot(x - cx, y - cy); if (d < r * 1.25) return null;
      return <circle key={i} cx={x + Math.sin(t * 2 + i) * 4} cy={y} r={3 + k * 2} fill={W(0.6)} opacity={anyIn * (1 - anyOut) * (0.3 + 0.5 * k)} />; })}
    {/* what it does NOT have */}
    {bNo.map((b, k) => { const e = rp(t, b - 0.25, 0.35) * (1 - noOut); const y = 300 + k * 180; const s = rp(t, b + 0.15, 0.3, EIO);
      return e > 0 && <g key={k} opacity={e}><g transform={`translate(330,${y})`}><circle r={64} fill="rgba(4,9,13,0.5)" stroke={W(0.3)} strokeWidth={1.4} /><Icon k={k} /></g>
        <Lb x={430} y={y + 10} s={["course", "Discord", "opinion"][k]} size={32} c="#fff" a="start" />
        <Strike x0={250} y0={y + 50} x1={600} y1={y - 50} e={s} sw={4} /></g>; })}
    {/* the four rules (right column), each checked on its word */}
    {rules.map(([s, b], i) => { const e = rp(t, b, 0.35); const y = 290 + i * 120;
      return e > 0 && <g key={i} opacity={e} transform={`translate(${(1 - e) * 30},0)`}><circle cx={1300} cy={y - 10} r={17} fill={POS} /><path d={`M${1292},${y - 10} L${1298},${y - 3} L${1309},${y - 18}`} fill="none" stroke="#0A0A0A" strokeWidth={3.2} strokeLinecap="round" />
        <Lb x={1338} y={y} s={s} size={40} c="#fff" a="start" w={300} /></g>; })}
  </Svg>;
};

// ── knows → pick · two dot clouds: an indicator's lens scans the field ("indicator"), lights its picks ("picks"), they gather left; the rest gather right ("didn't pick"); ">" on "beat", "?" on "pick."
const FIELD = (() => { const R = rng(77); return Array.from({ length: 140 }, (_, i) => ({ x: lerp(300, 1620, R()), y: lerp(200, 760, R()), pick: i % 6 === 0, j: R() })); })();
export const Picks: React.FC<{ t: number; bInd: number; bPicks: number; bBeat: number; bNot: number; bQ: number }> = ({ t, bInd, bPicks, bBeat, bNot, bQ }) => {
  const scan = rp(t, bInd, 1.6, EIO); const sx = lerp(300, 1620, scan); const g1 = rp(t, bPicks, 0.9, EIO), g2 = rp(t, bNot, 0.9, EIO);
  const tgt = (d: typeof FIELD[number], i: number) => { const a = i * 2.39996; const rr = Math.sqrt(i + 3) * (d.pick ? 22 : 11); return d.pick ? [560 + Math.cos(a) * rr, 470 + Math.sin(a) * rr] : [1360 + Math.cos(a) * rr, 470 + Math.sin(a) * rr]; };
  return <Svg>
    {FIELD.map((d, i) => { const lit = d.pick && sx > d.x; const g = d.pick ? g1 : g2; const [tx, ty] = tgt(d, i); const x = lerp(d.x, tx, g), y = lerp(d.y, ty, g);
      return <circle key={i} cx={x + Math.sin(t * 1.5 + i) * 3} cy={y} r={lit ? 7 : 4} fill={lit ? GOLD : W(0.55)} opacity={rp(t, d.j * 0.5, 0.4)} />; })}
    {scan > 0 && scan < 1 && <g><line x1={sx} x2={sx} y1={170} y2={790} stroke={GOLD} strokeWidth={1.6} strokeDasharray="4 6" /><circle cx={sx} cy={170} r={10} fill="none" stroke={GOLD} strokeWidth={2} /></g>}
    <g opacity={g1}><circle cx={560} cy={470} r={230} fill="none" stroke={GOLD} strokeOpacity={0.5} strokeDasharray="2 8" /><Lb x={560} y={770} s="picked" size={34} c={GOLD} /></g>
    <g opacity={g2}><circle cx={1360} cy={470} r={230} fill="none" stroke={W(0.4)} strokeDasharray="2 8" /><Lb x={1360} y={770} s="not picked" size={34} c="#fff" /></g>
    <g opacity={rp(t, bBeat, 0.35)}><Big x={960} y={520} s=">" size={150} c={GOLD} /></g>
    {t > bQ && <g opacity={rp(t, bQ, 0.3)}><Lb x={960} y={330} s="?" size={90} c={C.peach} w={300} /></g>}
  </Svg>;
};

// ── dice · the die slams ON the cue (SFX); coral rings on "don't"; the die rolls on "die"; a subscription orbit with "$/mo" and 12 monthly ticks on "subscription".
export const DieSub: React.FC<{ t: number; bDont: number; bDie: number; bSub: number }> = ({ t, bDont, bDie, bSub }) => {
  const cx = 960, cy = 450; const sl = slam(t, 0); const face = t < bDie ? 5 : 1 + (Math.floor((t - bDie) * 8) % 6); const roll = t > bDie && t < bDie + 0.5;
  const sub = rp(t, bSub, 0.7, EIO); const fin = t < bDie + 0.5 ? face : 6;
  return <Svg>
    <Rays x={cx} y={cy} t={t} at={0} c={NEG} n={20} r0={180} r1={200} />
    <Rings x={cx} y={cy} t={t} at={0} c={NEG} R={380} n={3} />
    {t > bDont && <Rings x={cx} y={cy} t={t} at={bDont} c={NEG} R={300} n={2} />}
    <g transform={`translate(${cx},${cy}) scale(${sl})`}><Die x={0} y={0} s={230} t={t} face={roll ? face : fin} spin={roll ? 40 : 10} /></g>
    {sub > 0 && <g transform={`translate(${cx},${cy})`}>
      <circle r={260} fill="none" stroke={GOLD} strokeOpacity={0.8} strokeWidth={2} pathLength={1} strokeDasharray={`${sub} 1`} />
      {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * 6.283 - Math.PI / 2; const [x0, y0] = P(250, a), [x1, y1] = P(274, a); return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={GOLD} strokeWidth={2.4} opacity={rp(t, bSub + i * 0.05, 0.2)} />; })}
      {(() => { const a = -Math.PI / 2 + (t - bSub) * 1.4; const [x, y] = P(260, a); return <g opacity={sub}><circle cx={x} cy={y} r={10} fill={GOLD} /><Pill x={x} y={y - 46} s="$/mo" size={30} /></g>; })()}
    </g>}
  </Svg>;
};

// ── n362 → set · 362 signals as a polar lattice of 32 petals: dots fill while "362" counts (lands on "sixty-two"); petals separate + "32 families" on "thirty-two";
// on "settings" each petal gets a gold dial marker that slides and locks ("actually").
const PET = (() => { const out: { p: number; k: number }[] = []; for (let i = 0; i < 362; i++) out.push({ p: i % 32, k: Math.floor(i / 32) }); return out; })();
export const Lat362: React.FC<{ t: number; bLand: number; bFam: number; bFamLand: number; bSet: number; bUse: number }> = ({ t, bLand, bFam, bFamLand, bSet, bUse }) => {
  const cx = 960, cy = 470; const n = count(t, 0.05, bLand - 0.05, SRC.signals); const shown = Math.round(n); const sep = rp(t, bFam, 0.8, EIO); const nf = count(t, bFam, bFamLand - bFam, SRC.families);
  const set = rp(t, bSet, 0.6); const lock = rp(t, bUse, 0.4); const rot = t * 3;
  return <Svg>
    <TickRing x={cx} y={cy} r={400} t={t} n={32} major={1} e={rp(t, 0, 0.8)} o={0.45} spin={3} />
    <g transform={`translate(${cx},${cy}) rotate(${rot})`}>
      {PET.slice(0, shown).map((d, i) => { const a = (d.p / 32) * 6.283 + (d.k % 2 ? 0.03 : -0.03) * (1 + sep); const rr = 150 + d.k * 20 + sep * 12;
        return <circle key={i} cx={Math.cos(a) * rr} cy={Math.sin(a) * rr} r={3.4} fill={d.p % 4 === 0 ? GOLD : d.p % 4 === 1 ? POS : d.p % 4 === 2 ? TEAL : LILAC} opacity={0.85} />; })}
      {sep > 0 && Array.from({ length: 32 }, (_, p) => { const a = (p / 32) * 6.283; return <path key={p} d={`M${P(140, a - 0.08)[0]},${P(140, a - 0.08)[1]} Q${P(390, a)[0] * 0.98},${P(390, a)[1] * 0.98} ${P(140, a + 0.08)[0]},${P(140, a + 0.08)[1]}`} fill="none" stroke={W(0.25)} strokeWidth={1.2} opacity={sep} />; })}
      {set > 0 && Array.from({ length: 32 }, (_, p) => { const a0 = (p / 32) * 6.283; const target = 0.5 + 0.35 * Math.sin(p * 1.7); const pos = lerp(0.1 + 0.8 * ((p * 0.37) % 1), target, lock) + (1 - lock) * 0.15 * Math.sin(t * 4 + p);
        const [x, y] = P(lerp(160, 380, pos), a0); return <circle key={p} cx={x} cy={y} r={lock > 0.5 ? 6 : 5} fill="none" stroke={lock > 0.5 ? "#fff" : GOLD} strokeWidth={2} opacity={set} />; })}
    </g>
    <circle cx={cx} cy={cy} r={120} fill="rgba(4,9,13,0.65)" stroke={W(0.25)} />
    <Big x={cx} y={cy + 30} s={fmtN(shown)} size={96} />
    <g opacity={rp(t, bLand, 0.35)}><Lb x={cx} y={cy + 80} s="signals" size={28} c={W(0.75)} /></g>
    <g opacity={rp(t, bFam, 0.4)}><Big x={1640} y={480} s={fmtN(nf)} size={120} c={GOLD} /><Lb x={1640} y={540} s="families" size={32} c={GOLD} /></g>
    <g opacity={set}><Pill x={280} y={470} s="settings" /><Lb x={280} y={530} s="as people use them" size={28} c={W(0.7)} o={lock} /></g>
  </Svg>;
};

// ── rsi → sup · four famous indicators, each lands in its ring on its word (names as pills; no default parameters printed). Golden cross = CrossRing golden.
export const Four: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const xs = [330, 750, 1170, 1590], y = 450; const names = ["RSI", "Bollinger Bands", "golden cross", "Supertrend"]; const cur = b.filter((x) => t >= x).length - 1;
  return <Svg>
    {xs.map((x, i) => { const e = rp(t, b[i], 0.5); const f = cur === i ? 1 : 0.45;
      return e > 0 && <g key={i} opacity={e * f}>
        <circle cx={x} cy={y} r={170} fill="rgba(4,9,13,0.5)" stroke={cur === i ? W(0.6) : W(0.2)} strokeWidth={cur === i ? 2 : 1.2} />
        {cur === i && <Rings x={x} y={y} t={t} at={b[i]} c={i === 2 ? POS : C.peach} R={240} n={2} />}
        {i === 2 ? <CrossRing x={x} y={y} r={140} t={t - b[2]} golden hit={0.3} /> : <IndGlyph k={[0, 1, 2, 3][i]} x={x} y={y} s={120} e={rp(t, b[i], 0.9, EIO)} sw={3} />}
        <g transform={`translate(0,${(1 - e) * 20})`}><Pill x={x} y={y + 240} s={names[i]} /></g>
      </g>; })}
  </Svg>;
};

// ── stocks · the universe: a dot lattice fills while 17,768 counts (lands just after "sixty-eight"); the Nasdaq logo is a sibling div (see act).
const LAT = (() => { const out: [number, number][] = []; for (let r = 0; r < 34; r++) for (let c = 0; c < 100; c++) out.push([260 + c * 14.1, 330 + r * 14]); return out; })();
const LATR = (() => { const R = rng(3); return LAT.map(() => R()); })();
export const Universe: React.FC<{ t: number; bLand: number; bUS: number; fall?: number; keep?: number; honest?: number; fill?: boolean }> = ({ t, bLand, bUS, fall = -1, keep = -1, honest = -1, fill = false }) => {
  const n = fill ? SRC.stocks : count(t, 0.1, bLand - 0.1, SRC.stocks); const shown = Math.round(LAT.length * c01(n / SRC.stocks));
  const f = fall < 0 ? 0 : rp(t, fall, 1.2, EIO); const k = keep < 0 ? 0 : rp(t, keep, 1.0, EIO); const h = honest < 0 ? 0 : rp(t, honest, 0.5);
  const dead = (i: number) => LATR[i] < 0.03;
  return <Svg>
    {LAT.slice(0, shown).map(([x, y], i) => { if (dead(i) && f > 0) { const d = LATR[i] / 0.03; const fx = lerp(x, 960 + Math.cos(d * 40) * 90 * Math.sqrt(d + 0.1), k), fy = lerp(y + f * (70 + d * 60), 175 + Math.sin(d * 40) * 60 * Math.sqrt(d + 0.1), k);
        return <circle key={i} cx={fx} cy={fy} r={3.4} fill={NEG} opacity={1 - 0.4 * f * (1 - k)} />; }
      return <circle key={i} cx={x} cy={y} r={2.1} fill={LATR[i] < 0.5 ? W(0.55) : POS} opacity={0.35 + 0.4 * LATR[i]} />; })}
    {fall < 0 && <><Big x={960} y={260} s={fmtN(n)} size={140} /><g opacity={rp(t, bUS, 0.4)}><Pill x={960} y={830} s="US stocks" /></g></>}
    {fall >= 0 && <><g opacity={1 - k}><Big x={960} y={260} s={fmtN(SRC.stocks)} size={110} o={0.8} /></g>
      <g opacity={rp(t, fall, 0.4)}><Pill x={960} y={850} s="bankrupt · included" bg={NEG} /></g>
      {k > 0 && <g opacity={k}><circle cx={960} cy={175} r={130} fill="none" stroke={h > 0 ? GOLD : NEG} strokeWidth={2} strokeDasharray="3 6" /></g>}
      {h > 0 && <><Rings x={960} y={175} t={t} at={honest} c={GOLD} R={260} n={3} /><g opacity={h}><Lb x={1130} y={185} s="kept" size={36} c={GOLD} a="start" /></g></>}</>}
  </Svg>;
};

// ── cand · 12,000,000 daily candles: a scrolling row of thin candles beneath the counter (lands on "million").
const CND = (() => { const R = rng(41); let p = 0; return Array.from({ length: 60 }, () => { const o = p; p += (R() - 0.48) * 30; const hi = Math.max(o, p) + R() * 18, lo = Math.min(o, p) - R() * 18; return { o, c: p, hi, lo }; }); })();
export const Candles: React.FC<{ t: number; bLand: number; bDaily: number }> = ({ t, bLand, bDaily }) => {
  const n = count(t, 0.05, bLand - 0.05, SRC.candles); const br = rp(t, bDaily, 0.4); const off = (t * 40) % 26;
  return <Svg>
    <g transform={`translate(${-off},0)`}>{CND.map((d, i) => { const x = 180 + i * 26; const up = d.c >= d.o; const col = up ? POS : NEG; const yy = (v: number) => 600 - v;
      return <g key={i} opacity={(0.35 + 0.55 * br) * rp(t, i * 0.012, 0.3)}><line x1={x} x2={x} y1={yy(d.hi)} y2={yy(d.lo)} stroke={col} strokeWidth={1.4} /><rect x={x - 6} y={yy(Math.max(d.o, d.c))} width={12} height={Math.max(2, Math.abs(d.c - d.o))} fill="none" stroke={col} strokeWidth={1.8} /></g>; })}</g>
    <Big x={960} y={330} s={fmtN(n)} size={140} />
    <g opacity={br}><Lb x={960} y={400} s="daily candles" size={34} c={W(0.8)} /></g>
  </Svg>;
};

// ── yrs · May 2018 → Oct 2026: a year axis; the sweep starts on "May" and lands on "twenty-six".
export const Span: React.FC<{ t: number; bMay: number; bOct: number; bEnd: number }> = ({ t, bMay, bOct, bEnd }) => {
  const x0 = 220, x1 = 1700, y = 520; const yr = (v: number) => lerp(x0, x1, (v - 2018.33) / (2026.75 - 2018.33)); const sw = rp(t, bMay, bEnd - bMay, EIO);
  const R = rng(8); let w = 0; const pl = Array.from({ length: 121 }, (_, i) => { const u = i / 120; w = w * 0.92 + (R() - 0.5) * 0.9; return [lerp(x0, x1, u), y - 120 - u * 90 - Math.sin(u * 7) * 40 + w * 26] as const; });
  return <Svg>
    <line x1={x0} x2={x1} y1={y} y2={y} stroke={W(0.25)} />
    <line x1={x0} x2={lerp(x0, x1, sw)} y1={y} y2={y} stroke={GOLD} strokeWidth={2.4} />
    <Glow d={path(pl)} c={W(0.8)} sw={2} e={sw} />
    {Array.from({ length: 8 }, (_, i) => { const v = 2019 + i; const x = yr(v); return <g key={v} opacity={rp(t, bMay + (x - x0) / (x1 - x0) * (bEnd - bMay), 0.3)}><line x1={x} x2={x} y1={y - 10} y2={y + 10} stroke={W(0.6)} /><Lb x={x} y={y + 50} s={`${v}`} size={26} c={W(0.6)} /></g>; })}
    <g opacity={rp(t, bMay, 0.3)}><circle cx={x0} cy={y} r={9} fill={GOLD} /><Big x={x0} y={y + 150} s="May 2018" size={64} a="start" /></g>
    <g opacity={rp(t, bOct, 0.3)}><circle cx={x1} cy={y} r={9} fill={GOLD} /><Big x={x1} y={y + 150} s="Oct 2026" size={64} a="end" /></g>
    {t > bEnd && <Rings x={x1} y={y} t={t} at={bEnd} c={GOLD} R={160} n={2} />}
  </Svg>;
};

// ── tier (WHOOSH on the cue) · the 362 dots swirl, converge on "all", then drop into five empty rows on "tier list".
const SW = PHYL(362, 20, 15);
export const IntoTiers: React.FC<{ t: number; bAll: number; bList: number }> = ({ t, bAll, bList }) => {
  const cx = 960, cy = 470; const sw = rp(t, 0, 0.9, EZ); const cv = rp(t, bAll, 0.8, EIO); const dropE = rp(t, bList, 0.9, EIO); const rows = rp(t, bList - 0.2, 0.5);
  return <Svg>
    {rows > 0 && TIER_Y.map((y, i) => <rect key={i} x={360} y={y - 52} width={1280} height={104} rx={52} fill="none" stroke={W(0.2 * rows)} strokeWidth={1.3} />)}
    {SW.map(([x, y], i) => { const a = Math.atan2(y, x) + (1 - sw) * 2.5 + t * 0.3 * (1 - cv); const r0 = Math.hypot(x, y) * lerp(1.4, 1, sw) * lerp(1, 0.25, cv);
      const px = cx + Math.cos(a) * r0, py = cy + Math.sin(a) * r0; const row = i % 5; const tx = 500 + ((i * 37) % 1100), ty = TIER_Y[row];
      return <circle key={i} cx={lerp(px, tx, dropE)} cy={lerp(py, ty, dropE)} r={3.6} fill={[C.peach, POS, TEAL, LILAC, NEG][row]} opacity={0.85} />; })}
    <Rays x={cx} y={cy} t={t} at={0} c={W(0.6)} n={24} r0={80} r1={300} />
  </Svg>;
};

/** bottom-up arrow along the left of the tier stack (drawn on "from"). */
export const UpArrow: React.FC<{ t: number; at: number }> = ({ t, at }) => { const e = rp(t, at, 0.9, EIO); const y = lerp(820, 250, e);
  return e > 0 ? <g>{dr("M250,820 L250,250", e, C.peach, 2.4)}<path d={`M236,${y + 22} L250,${y} L264,${y + 22}`} fill="none" stroke={C.peach} strokeWidth={2.4} strokeLinecap="round" /></g> : null; };
void display;
