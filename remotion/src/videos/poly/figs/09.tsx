// POLY v1 · 09_tony — Test 5: swisstony. Rank rings (near the top, no numeral) + unknown-owner monogram; the profile column ($15.4M · $608M · 13,981 · 1.62M)
// around a 2026 year ring; ≈ 6,800 fills / day comb until Aug 26; a 24-h ring with no gap; July +$8.4M (other months = equal dashed stubs, no values);
// matches vs order book; 96% both sides (YES/NO, OVER/UNDER, no prices); Paraguay vs France 474 evenly spaced fills on a neutral dashed band (no price axis),
// +$814,865; buy cheap / sell expensive, > 100 fills per market; market makers (Jane Street logo + Citadel Securities pill, names only); one employee; copy all.
// NO INVENTED DATA: every printed number is SRC.tony or spoken; shapes without data are neutral (dashed / equal stubs / evenly spaced).
import React from "react";
import { POS, NEG, C, display } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, Glow, count, TickRing, W, rp, lerp, c01, rng, EIO, EZ, GOLD, Link, GA, arc, Strike, fmtN, usd, SRC } from "../motifs";
import { QMark } from "../story";
import { LogoAt } from "../../gpt2/media";

const T = SRC.tony;
const lin = (x: number) => x;

export const shake = (t: number, at: number, amp = 14) => (t >= at && t < at + 0.4 ? Math.sin((t - at) * 70) * amp * (1 - (t - at) / 0.4) : 0);
/** One-shot expanding rings (a visual hit). */
export const Hit: React.FC<{ x: number; y: number; t: number; at: number; c?: string; n?: number; R?: number }> = ({ x, y, t, at, c = GOLD, n = 3, R = 240 }) => <g>
  {Array.from({ length: n }, (_, k) => { const e = c01((t - at - k * 0.12) / 0.8); return e > 0 && e < 1 ? <circle key={k} cx={x} cy={y} r={14 + R * e} fill="none" stroke={c} strokeWidth={4 * (1 - e) + 1} opacity={1 - e} /> : null; })}</g>;

/** swisstony = a GOLD node with breathing rings; optional gold name pill at (x+px, y+py). */
export const TonyNode: React.FC<{ x: number; y: number; t: number; e?: number; r?: number; px?: number; py?: number; pill?: boolean }> = ({ x, y, t, e = 1, r = 16, px = 0, py = 80, pill = true }) => e <= 0 ? null : <g opacity={e}>
  {[0, 1, 2].map((k) => { const ph = (t * 0.5 + k / 3) % 1; return <circle key={k} cx={x} cy={y} r={r + 8 + ph * 60} fill="none" stroke={GOLD} strokeOpacity={0.4 * (1 - ph)} strokeWidth={1.4} />; })}
  <circle cx={x} cy={y} r={r + 9} fill="none" stroke={GOLD} strokeWidth={2} />
  <circle cx={x} cy={y} r={r * (0.88 + 0.12 * Math.sin(t * 3))} fill={GOLD} />
  {pill && <Pill x={x + px} y={y + py} s="swisstony" bg={GOLD} size={30} />}
</g>;
/** My copy = a mint dashed node. */
export const CopyNode: React.FC<{ x: number; y: number; t: number; e?: number; r?: number; py?: number; pill?: boolean }> = ({ x, y, t, e = 1, r = 16, py = 80, pill = true }) => e <= 0 ? null : <g opacity={e}>
  <circle cx={x} cy={y} r={r + 10} fill="none" stroke={POS} strokeWidth={2} strokeDasharray="5 5" transform={`rotate(${t * 30} ${x} ${y})`} />
  <circle cx={x} cy={y} r={r * 0.8} fill={POS} opacity={0.85 + 0.15 * Math.sin(t * 3)} />
  {pill && <Pill x={x} y={y + py} s="my copy" bg={POS} size={30} />}
</g>;
/** A Polymarket share token (thin ring + rotating ticks) with a label only — no price. `buy` = gold "bought" dot. */
export const Tok: React.FC<{ x: number; y: number; r?: number; t: number; lab: string; c: string; e?: number; buy?: number }> = ({ x, y, r = 100, t, lab, c, e = 1, buy = 0 }) => e <= 0 ? null : <g opacity={e} transform={`translate(${x},${y + Math.sin(t * 1.6 + x) * 5})`}>
  <circle r={r} fill="none" stroke={c} strokeWidth={2.4} />
  <circle r={r + 12} fill="none" stroke={c} strokeOpacity={0.16} strokeWidth={10} />
  {Array.from({ length: 36 }, (_, k) => { const a = (k / 36) * Math.PI * 2 + t * 0.3; return <line key={k} x1={Math.cos(a) * (r - 12)} y1={Math.sin(a) * (r - 12)} x2={Math.cos(a) * (r - 3)} y2={Math.sin(a) * (r - 3)} stroke={c} strokeOpacity={0.5} />; })}
  <text y={buy > 0 ? 0 : 14} textAnchor="middle" fill={c} fontFamily={display} fontSize={40} letterSpacing="0.06em">{lab}</text>
  {buy > 0 && <g opacity={buy}><circle cy={40} r={9} fill={GOLD} /><circle cy={40} r={9 + 16 * buy} fill="none" stroke={GOLD} strokeOpacity={0.5 * (1 - 0.5 * buy)} /></g>}
</g>;
/** 24-hour ring: 24 gold sectors light in order (e 0..1, no night gap); hour labels 0/6/12/18; `hl` = an hour sector to emphasise. */
export const Clock24: React.FC<{ x: number; y: number; r: number; t: number; e: number; hl?: number; hlE?: number }> = ({ x, y, r, t, e, hl = -1, hlE = 0 }) => {
  const a = -Math.PI / 2 + t * 1.1;
  return <g>
    <TickRing x={x} y={y} r={r + 22} t={t} n={96} major={4} c={W(0.35)} spin={1.5} />
    {Array.from({ length: 24 }, (_, k) => { const on = c01(e * 24 - k); if (on <= 0) return null; const isH = k === hl;
      return <g key={k}><Glow d={arc(x, y, r, k / 24 + 0.004, (k + 1) / 24 - 0.004)} c={GOLD} sw={isH ? 3 + 3 * hlE : 2.6} e={on} o={isH ? 1 : 0.85} /></g>; })}
    {hl >= 0 && hlE > 0 && [0, 1].map((j) => { const ph = (t * 0.8 + j / 2) % 1; return <path key={j} d={arc(x, y, r + 10 + ph * 50, hl / 24, (hl + 1) / 24)} fill="none" stroke={GOLD} strokeOpacity={0.6 * (1 - ph) * hlE} strokeWidth={2} />; })}
    {[0, 6, 12, 18].map((h) => { const an = -Math.PI / 2 + (h / 24) * Math.PI * 2; return <Lb key={h} x={x + Math.cos(an) * (r - 46)} y={y + Math.sin(an) * (r - 46) + 10} s={`${h}`} size={30} c={W(0.7)} />; })}
    <line x1={x} y1={y} x2={x + Math.cos(a) * (r - 90)} y2={y + Math.sin(a) * (r - 90)} stroke="#fff" strokeWidth={2} strokeLinecap="round" />
    <circle cx={x} cy={y} r={6} fill="#fff" />
  </g>;
};
/** Order-book glyph: neutral rungs (equal length, flickering) — asks coral above a gold mid line, bids mint below. Not data. */
export const Book: React.FC<{ x: number; y: number; t: number; n?: number; w?: number; gap?: number; o?: number }> = ({ x, y, t, n = 6, w = 280, gap = 36, o = 1 }) => <g opacity={o}>
  {Array.from({ length: n }, (_, k) => [-1, 1].map((s) => { const fl = 0.35 + 0.3 * (0.5 + 0.5 * Math.sin(t * 3.2 + k * 1.7 + s)); const yy = y + s * gap * (k + 1);
    return <line key={`${k}${s}`} x1={x - w / 2} x2={x + w / 2} y1={yy} y2={yy} stroke={s < 0 ? NEG : POS} strokeOpacity={fl} strokeWidth={2} strokeDasharray={k % 2 ? "10 6" : undefined} />; }))}
  <line x1={x - w / 2 - 20} x2={x + w / 2 + 20} y1={y} y2={y} stroke={GOLD} strokeWidth={2.4} />
</g>;

// ── two / who · rank rings (centre = the top): a gold dot spirals in to the second ring on "top" ("near the top" pill, no numeral);
// "Polymarket" pill + "all-time"; on "Nobody" an empty monogram ring with "?" and "owner unknown".  b = [top, poly, allTime, nobody, behind]
export const NearTop: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [top, poly, all, nob, beh] = b; const cx = 600, cy = 520; const RR = [70, 135, 200, 265, 330];
  const climb = rp(t, top - 0.2, 1.2, EIO); const rr = lerp(330, 135, climb); const a = -0.75 + (1 - climb) * 2.4 + t * 0.05;
  const gx = cx + Math.cos(a) * rr, gy = cy + Math.sin(a) * rr; const mono = rp(t, nob, 0.6, EZ); const ap = rp(t, 0, 0.6);
  return <Svg>
    <g opacity={ap}>
      {RR.map((r, i) => <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={W(i === 0 ? 0.55 : 0.3)} strokeWidth={1.3} strokeDasharray={i === 0 ? undefined : "2 7"} />)}
      {Array.from({ length: 300 }, (_, i) => { const r = 150 + 185 * Math.sqrt((i + 0.5) / 300); const an = i * GA + t * 0.04; return <circle key={i} cx={cx + Math.cos(an) * r} cy={cy + Math.sin(an) * r} r={2.2} fill={W(0.32)} />; })}
      <circle cx={cx} cy={cy} r={7} fill="#fff" />
      <Lb x={cx} y={cy + 44} s="top" size={30} c={W(0.75)} />
    </g>
    <Pill x={cx} y={110} s="swisstony" bg={GOLD} size={34} o={ap} />
    <line x1={cx} y1={132} x2={gx} y2={gy - 26} stroke={GOLD} strokeOpacity={0.45} strokeWidth={1.4} strokeDasharray="3 6" />
    <TonyNode x={gx} y={gy} t={t} r={13} pill={false} />
    <Hit x={gx} y={gy} t={t} at={top + 1.0} c={GOLD} R={160} n={2} />
    <g opacity={rp(t, top + 0.8, 0.4)}><Pill x={gx + 170} y={gy - 40} s="near the top" bg={GOLD} size={30} /></g>
    <g opacity={rp(t, poly, 0.4)}><Pill x={1380} y={190} s="Polymarket" size={36} /></g>
    <g opacity={rp(t, all, 0.4)}><Lb x={1380} y={262} s="all-time leaderboard" size={34} c={W(0.85)} /></g>
    <Link x1={gx + 20} y1={gy - 10} x2={1250} y2={200} t={t} at={poly + 0.2} c={W(0.6)} bend={-0.12} />
    {mono > 0 && <g opacity={mono}>
      <TickRing x={1380} y={560} r={165} t={t} n={60} major={5} c={W(0.45)} spin={6} e={mono} />
      <circle cx={1380} cy={560} r={130} fill="none" stroke={C.peach} strokeWidth={2.2} strokeDasharray="6 8" />
      <Lb x={1380} y={612} s="?" size={160} c={C.peach} w={300} />
    </g>}
    <Link x1={gx + 24} y1={gy + 10} x2={1215} y2={560} t={t} at={nob + 0.2} c={C.peach} bend={0.1} />
    <g opacity={rp(t, beh, 0.4)}><Pill x={1380} y={790} s="owner unknown" size={32} /></g>
  </Svg>;
};

// ── m154 → f162 · the profile: 2026 year ring (gold activity arc Jan 1 → Aug 26) around the gold node; the stat column stacks on the spoken words:
// $15.4M (lands on "million") · $608M bought · 13,981 markets (lattice grows) · 1.62M fills (packets stream).
// b = [twentysix, wallet, fifteen, mil1, six, mil2, almost, thousand, one, mil3]
const MO = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
export const Profile: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [y26, wal, f15, m1, six, m2, alm, thou, one, m3, f162] = b; const cx = 600, cy = 480, R = 320;
  const ring = rp(t, 0, 0.8, EIO); const act = rp(t, y26, 1.2, EIO); const lat = rp(t, alm, Math.max(0.6, thou - alm + 0.3), EIO); const fl = rp(t, one, 0.4);
  const rows = [
    { y: 205, s: `$${count(t, f15, m1 - f15, T.pnl26M).toFixed(1)}M`, lab: "made in 2026", c: GOLD, at: f15 },
    { y: 385, s: `$${Math.round(count(t, six, m2 - six, T.boughtM))}M`, lab: "bought", c: "#fff", at: six },
    { y: 565, s: fmtN(Math.round(count(t, alm, thou + 0.3 - alm, T.markets))), lab: "markets", c: "#fff", at: alm },
    { y: 745, s: `${(count(t, one, m3 - one, T.fills / 1e6 * 100) / 100).toFixed(2)}M`, lab: "fills", c: POS, at: one },
  ];
  const cur = rows.reduce((k, r, i) => (t >= r.at - 0.05 ? i : k), 0);
  const N = 380; const R2 = rng(1398);
  return <Svg>
    {/* year ring */}
    <g opacity={ring}>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.28)} strokeWidth={1.2} />
      {MO.map((m, k) => { const an = -Math.PI / 2 + (k / 12) * Math.PI * 2; return <g key={k}>
        <line x1={cx + Math.cos(an) * (R - 12)} y1={cy + Math.sin(an) * (R - 12)} x2={cx + Math.cos(an) * (R + 12)} y2={cy + Math.sin(an) * (R + 12)} stroke={W(0.55)} strokeWidth={1.5} />
        <Lb x={cx + Math.cos(an + Math.PI / 12) * (R + 40)} y={cy + Math.sin(an + Math.PI / 12) * (R + 40) + 10} s={m} size={28} c={k < 8 ? W(0.8) : W(0.4)} /></g>; })}
    </g>
    {act > 0 && <Glow d={arc(cx, cy, R, 0, (237 / 365) * act)} c={GOLD} sw={3.2} e={1} />}
    <g opacity={rp(t, y26, 0.4)}><Lb x={cx} y={cy - R - 50} s="2026" size={34} c={GOLD} /></g>
    {/* markets lattice (layout only) */}
    {lat > 0 && Array.from({ length: N }, (_, i) => { const r = 60 + 225 * Math.sqrt((i + 0.5) / N); const an = i * GA + t * 0.03; const on = c01(lat * 1.3 - (i / N) * 0.3);
      return on > 0 ? <circle key={i} cx={cx + Math.cos(an) * r} cy={cy + Math.sin(an) * r} r={2.4} fill={W(0.6)} opacity={on} /> : null; })}
    {/* buying rings ($608M) */}
    {t >= six && [0, 1, 2].map((k) => { const ph = ((t - six) * 0.5 + k / 3) % 1; return <circle key={k} cx={cx} cy={cy} r={30 + ph * 260} fill="none" stroke={GOLD} strokeOpacity={0.3 * (1 - ph)} strokeWidth={1.5} />; })}
    {/* fills: packets stream from the node to markets (mint buys / coral sells) */}
    {fl > 0 && Array.from({ length: 36 }, (_, k) => { const i = Math.floor(R2() * N); const r = 60 + 225 * Math.sqrt((i + 0.5) / N); const an = i * GA + t * 0.03; const ph = (t * 0.9 + k / 36) % 1;
      return <circle key={k} cx={cx + Math.cos(an) * r * ph} cy={cy + Math.sin(an) * r * ph} r={3.4} fill={k % 2 ? NEG : POS} opacity={fl * (1 - ph * 0.6)} />; })}
    <TonyNode x={cx} y={cy} t={t} r={16} pill={false} />
    <Hit x={cx} y={cy} t={t} at={0} c={GOLD} R={300} n={3} />
    <Hit x={cx} y={cy} t={t} at={wal} c={GOLD} R={200} n={2} />
    <Hit x={cx} y={cy} t={t} at={f162} c={POS} R={300} n={3} />
    {/* stat column */}
    {rows.map((r, i) => { if (t < r.at - 0.05) return null; const dim = i === cur ? 1 : 0.45;
      return <g key={i} opacity={rp(t, r.at - 0.05, 0.3) * dim}>
        <Big x={1450} y={r.y} s={r.s} size={104} c={r.c} />
        <Lb x={1450} y={r.y + 44} s={r.lab} size={32} c={W(0.8)} />
        <Link x1={cx + R + 14} y1={cy} x2={1225} y2={r.y - 32} t={t} at={r.at} c={i === cur ? r.c : W(0.4)} bend={0.08} o={i === cur ? 1 : 0.5} />
      </g>; })}
    <Hit x={1450} y={170} t={t} at={m1} c={GOLD} R={220} n={2} />
  </Svg>;
};

// ── day / aug · ≈ 6,800 fills / day; a comb of equal daily ticks (no per-day values) sweeps Jan 1 → Aug 26, then a flat dashed "quiet" line;
// a spinning day dial + "every day".  b = [thousand, every, aug, twentysixth]
const DX0 = 170, DX1 = 1750, DY = 650, ND = 273; const dX = (d: number) => DX0 + ((DX1 - DX0) * d) / ND;
const MST = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273]; const MN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"];
export const Daily: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [thou, every, aug, a26] = b; const sw = rp(t, 0.2, Math.max(0.8, a26 - 0.2), lin); const head = 237 * sw; const v = count(t, 0.1, thou + 0.25 - 0.1, T.perDay);
  const q = rp(t, a26, 0.6);
  return <Svg>
    <line x1={DX0} x2={DX1} y1={DY} y2={DY} stroke={W(0.55)} strokeWidth={1.5} />
    {MN.map((m, k) => <g key={m}><line x1={dX(MST[k])} x2={dX(MST[k])} y1={DY} y2={DY + 12} stroke={W(0.5)} /><Lb x={dX((MST[k] + MST[k + 1]) / 2)} y={DY + 50} s={m} size={28} c={k <= 7 ? W(0.8) : W(0.45)} /></g>)}
    {Array.from({ length: 238 }, (_, d) => d <= head ? <g key={d}><line x1={dX(d)} x2={dX(d)} y1={DY - 4} y2={DY - 34} stroke={GOLD} strokeOpacity={0.3} strokeWidth={1} />
      <circle cx={dX(d)} cy={DY - 70} r={1.9} fill={GOLD} opacity={0.45 + 0.35 * (0.5 + 0.5 * Math.sin(t * 3 + d * 0.9))} /></g> : null)}
    {sw < 1 && <g><line x1={dX(head)} x2={dX(head)} y1={DY} y2={DY - 165} stroke={GOLD} strokeWidth={2.6} /><circle cx={dX(head)} cy={DY - 165} r={6} fill={GOLD} /></g>}
    {q > 0 && <g opacity={q}>
      <line x1={dX(237)} x2={lerp(dX(237), dX(273), q)} y1={DY - 6} y2={DY - 6} stroke={W(0.55)} strokeWidth={2} strokeDasharray="4 8" />
      <Lb x={dX(256)} y={DY - 30} s="quiet" size={30} c={W(0.7)} />
    </g>}
    <g opacity={rp(t, aug, 0.4)}><Pill x={dX(237)} y={DY - 215} s="Aug 26" bg={GOLD} size={32} /></g>
    <Hit x={dX(237)} y={DY - 140} t={t} at={a26} c={GOLD} R={140} n={2} />
    <Big x={760} y={290} s={`≈ ${fmtN(Math.round(v))}`} size={130} />
    <Lb x={760} y={345} s="fills / day" size={34} c={W(0.85)} />
    <g transform="translate(1320,250)">
      <TickRing x={0} y={0} r={90} t={t} n={24} major={6} c={W(0.55)} spin={0} />
      <line x1={0} y1={0} x2={Math.cos(t * 9 - Math.PI / 2) * 70} y2={Math.sin(t * 9 - Math.PI / 2) * 70} stroke={GOLD} strokeWidth={2.4} strokeLinecap="round" />
      <circle r={5} fill={GOLD} />
    </g>
    <g opacity={rp(t, every, 0.4)}><Pill x={1320} y={392} s="every day" size={30} /></g>
    <Link x1={1000} y1={270} x2={1215} y2={255} t={t} at={thou + 0.3} c={W(0.5)} />
  </Svg>;
};

// ── sleep · a 24-h ring lit all the way round (no night gap); "bot?" gear on the left, a moon struck on "slept" + "since Jan" on the right.
// b = [bot, somebody, slept, january]
export const NoSleep: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bot, sb, sl, jan] = b; const ge = rp(t, bot, 0.5, EZ), me = rp(t, sb, 0.5, EZ);
  return <Svg>
    <Clock24 x={960} y={450} r={250} t={t} e={rp(t, 0, 1.3, EIO)} />
    <g opacity={rp(t, 1.2, 0.4)}><Lb x={960} y={800} s="always on" size={36} c={GOLD} /></g>
    {ge > 0 && <g opacity={ge} transform={`translate(330,450) rotate(${t * 40})`}>
      <circle r={50} fill="none" stroke="#fff" strokeWidth={2.2} /><circle r={18} fill="none" stroke="#fff" strokeWidth={2} />
      {Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * Math.PI * 2; return <line key={k} x1={Math.cos(a) * 50} y1={Math.sin(a) * 50} x2={Math.cos(a) * 68} y2={Math.sin(a) * 68} stroke="#fff" strokeWidth={5} strokeLinecap="round" />; })}
    </g>}
    <g opacity={ge}><Pill x={330} y={600} s="bot?" size={34} /></g>
    <Link x1={680} y1={450} x2={420} y2={450} t={t} at={bot + 0.1} c={W(0.5)} />
    {me > 0 && <g opacity={me} transform="translate(1590,440)">
      <path d="M10,-58 A58,58 0 1 0 10,58 A44,44 0 1 1 10,-58 Z" fill="none" stroke={C.peach} strokeWidth={2.4} />
      {[[-70, -50], [56, -30], [-40, 66]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={2.5 + Math.sin(t * 3 + k)} fill={C.peach} />)}
    </g>}
    <Strike x={1590} y={440} w={170} t={t} at={sl} />
    <g opacity={rp(t, jan, 0.4)}><Pill x={1590} y={600} s="since Jan" size={34} /></g>
    <Link x1={1240} y1={450} x2={1500} y2={445} t={t} at={sb + 0.1} c={W(0.5)} />
  </Svg>;
};

// ── jul / m84 · Jan–Aug polar ring: July = the ONLY labelled bar (gold, +$8.4M lands on "million"); the other months are equal dashed stubs, no values.
// "World Cup" pill.  b = [world, eight, million]
const sector = (cx: number, cy: number, a0: number, a1: number, r0: number, r1: number) => { const P = (a: number, r: number) => `${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`;
  return `M${P(a0, r0)} L${P(a0, r1)} A${r1},${r1} 0 0 1 ${P(a1, r1)} L${P(a1, r0)} A${r0},${r0} 0 0 0 ${P(a0, r0)} Z`; };
const M8 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];
export const July84: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [wor, eight, mil] = b; const cx = 680, cy = 470; const hw = (18 * Math.PI) / 180; const g = rp(t, 0.3, 0.9, EZ); const r1J = lerp(140, 390, g);
  const v = count(t, eight, mil - eight, T.julyM * 10) / 10;
  return <Svg>
    <TickRing x={cx} y={cy} r={100} t={t} n={48} major={6} c={W(0.4)} spin={3} />
    <TonyNode x={cx} y={cy} t={t} r={11} pill={false} />
    {M8.map((m, k) => { const ac = ((k - 6) * 45 * Math.PI) / 180; const e = rp(t, k * 0.05, 0.4); const jul = k === 6;
      return <g key={m} opacity={e}>
        {jul ? <path d={sector(cx, cy, ac - hw, ac + hw, 140, r1J)} fill={GOLD} fillOpacity={0.14} stroke={GOLD} strokeWidth={2.6} />
          : <path d={sector(cx, cy, ac - hw, ac + hw, 140, 230)} fill="none" stroke={W(0.42)} strokeWidth={1.4} strokeDasharray="4 6" />}
        <Lb x={cx + Math.cos(ac) * (jul ? 290 : 272)} y={cy + Math.sin(ac) * (jul ? 290 : 272) + 10} s={m} size={jul ? 36 : 28} c={jul ? GOLD : W(0.6)} w={jul ? 500 : 400} />
      </g>; })}
    {g > 0.98 && <Hit x={cx + 390} y={cy} t={t} at={1.2} c={GOLD} R={120} n={2} />}
    <g opacity={rp(t, wor, 0.4)}><Pill x={1470} y={330} s="World Cup" size={36} /></g>
    <Link x1={cx + 400} y1={cy} x2={1230} y2={cy + 20} t={t} at={Math.max(0.6, eight - 0.3)} c={GOLD} />
    {t >= eight - 0.05 && <Big x={1470} y={540} s={`+$${v.toFixed(1)}M`} size={150} c={GOLD} />}
    <g opacity={rp(t, eight, 0.4)}><Lb x={1470} y={600} s="July alone" size={34} c={W(0.85)} /></g>
    <Hit x={1470} y={490} t={t} at={mil} c={GOLD} R={260} n={3} />
  </Svg>;
};

// ── watch / book · the world watches the matches (pitch line-art in a crowd ring) → swisstony watches the order book (neutral rungs, gold node at the mid).
// b = [matches, swiss, order]
export const Watch: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [mat, sw, ord] = b; const f = rp(t, sw, 0.6); const L = lerp(1, 0.35, f), Rr = lerp(0.45, 1, f); const px = 520, py = 450;
  const bx = px + Math.sin(t * 1.3) * 180, by = py + Math.sin(t * 2.1 + 1) * 110;
  return <Svg>
    <g opacity={L * rp(t, 0, 0.5)}>
      {Array.from({ length: 80 }, (_, k) => { const a = (k / 80) * Math.PI * 2 + t * 0.05; return <circle key={k} cx={px + Math.cos(a) * 380} cy={py + Math.sin(a) * 250} r={2.6} fill={W(0.5)} opacity={0.6 + 0.4 * Math.sin(t * 3 + k)} />; })}
      <rect x={px - 280} y={py - 180} width={560} height={360} fill="none" stroke="#fff" strokeWidth={2} />
      <line x1={px} x2={px} y1={py - 180} y2={py + 180} stroke="#fff" strokeWidth={1.5} />
      <circle cx={px} cy={py} r={62} fill="none" stroke="#fff" strokeWidth={1.5} />
      <rect x={px - 280} y={py - 90} width={90} height={180} fill="none" stroke="#fff" strokeWidth={1.5} />
      <rect x={px + 190} y={py - 90} width={90} height={180} fill="none" stroke="#fff" strokeWidth={1.5} />
      <circle cx={bx} cy={by} r={8} fill="#fff" />
      <Pill x={px} y={130} s="the world" size={30} />
      <Lb x={px} y={760} s="matches" size={36} c="#fff" o={rp(t, mat, 0.4)} />
    </g>
    <g opacity={Rr}>
      <Book x={1400} y={460} t={t} n={6} w={300} gap={36} />
      <TonyNode x={1400} y={460} t={t} r={12} pill={false} />
      <Pill x={1400} y={150} s="swisstony" bg={GOLD} size={32} o={rp(t, sw, 0.4)} />
      <Pill x={1400} y={760} s="order book" size={34} o={rp(t, ord, 0.4)} />
    </g>
    <Link x1={810} y1={450} x2={1230} y2={460} t={t} at={sw + 0.2} c={GOLD} />
  </Svg>;
};

// ── odd / p96 · "?" → 100-tick ring, 96% (lands on "percent", mint arc to scale) of its markets; YES and NO tokens both get a gold "bought" dot.
// b = [ninety, percent, markets, both, sides]
export const Both96: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [nin, pct, mk, both, sides, p96c] = b; const cx = 560, cy = 450, r = 240; const n = count(t, nin, pct - nin + 0.15, T.bothPct); const tk = rp(t, 0, 0.6);
  return <Svg>
    <g opacity={1 - rp(t, nin - 0.25, 0.4)}><QMark t={t} at={0.1} x={cx} y={cy - 20} size={220} fs={false} /></g>
    {Array.from({ length: 100 }, (_, k) => { const a = -Math.PI / 2 + (k / 100) * Math.PI * 2; const on = k < Math.round(n);
      return <line key={k} x1={cx + Math.cos(a) * (r + 6)} y1={cy + Math.sin(a) * (r + 6)} x2={cx + Math.cos(a) * (r + (k % 10 ? 22 : 34))} y2={cy + Math.sin(a) * (r + (k % 10 ? 22 : 34))} stroke={on ? POS : W(0.3)} strokeWidth={on ? 2.2 : 1.3} opacity={tk} />; })}
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={W(0.25)} strokeWidth={1.2} opacity={tk} />
    {n > 0.5 && <Glow d={arc(cx, cy, r, 0, n / 100)} c={POS} sw={3} e={1} />}
    {t >= nin - 0.05 && <Big x={cx} y={cy + 45} s={`${Math.round(n)}%`} size={140} c={POS} />}
    <g opacity={rp(t, mk, 0.4)}><Lb x={cx} y={cy + 105} s="of its markets" size={32} c={W(0.85)} /></g>
    <Hit x={cx} y={cy} t={t} at={p96c} c={POS} R={300} n={3} />
    <Tok x={1240} y={450} r={110} t={t} lab="YES" c={POS} e={rp(t, both - 0.6, 0.5)} buy={rp(t, both, 0.5)} />
    <Tok x={1580} y={450} r={110} t={t} lab="NO" c={NEG} e={rp(t, both - 0.5, 0.5)} buy={rp(t, sides, 0.5)} />
    <Link x1={cx + r + 40} y1={cy} x2={1118} y2={450} t={t} at={both - 0.3} c={GOLD} />
    <Link x1={cx + r + 30} y1={cy - 40} x2={1580} y2={326} t={t} at={sides - 0.2} c={GOLD} bend={-0.18} />
    <g opacity={rp(t, both, 0.4)}><Pill x={1410} y={660} s="both sides" bg={GOLD} size={34} /></g>
  </Svg>;
};

// ── yes / ou / op · gold node → YES / NO and OVER / UNDER (all four bought, no prices); a level balance beam = "no opinion", "who wins?" struck.
// b = [no, over, under, noop, opinion, wins]
export const Pairs: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [no, ov, un, noop, op, wins] = b; const nx = 300, ny = 460;
  const toks = [
    { x: 790, y: 290, lab: "YES", c: POS, at: 0 }, { x: 1090, y: 290, lab: "NO", c: NEG, at: no },
    { x: 790, y: 630, lab: "OVER", c: POS, at: ov }, { x: 1090, y: 630, lab: "UNDER", c: NEG, at: un },
  ];
  const lev = rp(t, noop, 1.2, EIO); const ang = (1 - lev) * 0.16 * Math.sin(t * 4); const bx = 1580, by = 440, hw = 160;
  const ex = Math.cos(ang) * hw, ey = Math.sin(ang) * hw;
  return <Svg>
    <TonyNode x={nx} y={ny} t={t} r={16} py={90} />
    {toks.map((k, i) => <g key={k.lab}>
      <Tok x={k.x} y={k.y} r={96} t={t} lab={k.lab} c={k.c} e={rp(t, k.at - 0.1, 0.45)} buy={rp(t, k.at + 0.25, 0.4)} />
      <Link x1={nx + 30} y1={ny} x2={k.x - (i % 2 ? 0 : 100)} y2={k.y + (i % 2 ? (k.y < ny ? -100 : 100) : 0)} t={t} at={k.at} c={GOLD} bend={i % 2 ? (k.y < ny ? -0.22 : 0.22) : 0} o={0.8} />
    </g>)}
    <g opacity={rp(t, noop - 0.2, 0.5)}>
      <path d={`M${bx},${by} L${bx - 34},${by + 90} L${bx + 34},${by + 90} Z`} fill="none" stroke={W(0.75)} strokeWidth={2} />
      <line x1={bx - ex} y1={by - ey} x2={bx + ex} y2={by + ey} stroke="#fff" strokeWidth={2.4} strokeLinecap="round" />
      {[-1, 1].map((s) => { const x = bx + s * ex, y = by + s * ey; return <g key={s}>
        <line x1={x} y1={y} x2={x} y2={y + 46} stroke={W(0.6)} strokeWidth={1.4} />
        <path d={`M${x - 40},${y + 46} Q${x},${y + 86} ${x + 40},${y + 46}`} fill="none" stroke={s < 0 ? POS : NEG} strokeWidth={2.2} />
        <circle cx={x} cy={y + 62} r={7} fill={s < 0 ? POS : NEG} /></g>; })}
      <Pill x={bx} y={270} s="no opinion" size={34} />
    </g>
    <g opacity={rp(t, op, 0.4)}><Pill x={bx} y={690} s="who wins?" size={32} /></g>
    <Strike x={bx} y={690} w={210} t={t} at={wins} />
  </Svg>;
};

// ── ex → k814 · Paraguay vs France, O/U 1.5: 474 EVENLY spaced fills sweep a neutral dashed band over a 0–3 h axis (NEUTRAL white: side/timing per fill not sourced,
// no price values; counter = dots revealed, lands on 474), "in 3 h"; then +$814,865 (lands on "thousand") on one match.
// b = [paraguay, france, ou, four, fills, three, hours, plus, eight, thousand, one]
const BX0 = 200, BX1 = 1440, BY = 370;
const FILLS = (() => { const R = rng(474); return Array.from({ length: T.ex.fills }, (_, i) => ({ x: BX0 + ((BX1 - BX0) * (i + 0.5)) / T.ex.fills, y: BY + (R() - 0.5) * 120, sell: false })); })(); // side/timing per fill unknown → neutral
export const Match: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [par, fr, ou, four, fil, three, hrs, plus, eight, thou, one] = b; const sw = rp(t, four, Math.max(0.6, fil - four), lin); const n = Math.round(T.ex.fills * sw);
  const band = rp(t, 0.2, 0.6, EIO); const v = count(t, eight, thou + 0.3 - eight, T.ex.pnl); const hx = lerp(BX0, BX1, sw);
  return <Svg>
    <g opacity={rp(t, par, 0.4)}><Pill x={700} y={120} s="Paraguay" size={36} /></g>
    <g opacity={rp(t, fr, 0.4)}><Lb x={880} y={132} s="vs" size={32} c={W(0.75)} /><Pill x={1040} y={120} s="France" size={36} /></g>
    <g opacity={rp(t, ou, 0.4)}><Pill x={1320} y={120} s="O/U 1.5" bg={GOLD} size={36} /></g>
    <g opacity={band}>
      {[BY - 80, BY + 80].map((y) => <line key={y} x1={BX0} x2={lerp(BX0, BX1, band)} y1={y} y2={y} stroke={W(0.35)} strokeWidth={1.4} strokeDasharray="6 8" />)}
      <line x1={BX0} x2={lerp(BX0, BX1, band)} y1={BY} y2={BY} stroke={W(0.18)} strokeWidth={1} strokeDasharray="2 8" />
    </g>
    {FILLS.map((f, i) => i < n ? <circle key={i} cx={f.x} cy={f.y} r={3} fill={W(0.75)} opacity={0.85} /> : null)}
    {sw > 0 && sw < 1 && <line x1={hx} x2={hx} y1={BY - 95} y2={BY + 95} stroke={GOLD} strokeWidth={2.4} />}
    <g opacity={rp(t, three, 0.4)}>
      <line x1={BX0} x2={BX1} y1={510} y2={510} stroke={W(0.5)} strokeWidth={1.4} />
      {[0, 1, 2, 3].map((h) => <g key={h}><line x1={lerp(BX0, BX1, h / 3)} x2={lerp(BX0, BX1, h / 3)} y1={510} y2={522} stroke={W(0.6)} /><Lb x={lerp(BX0, BX1, h / 3)} y={556} s={`${h} h`} size={28} c={W(0.75)} /></g>)}
    </g>
    {t >= four - 0.05 && <><Big x={1650} y={400} s={`${n}`} size={120} /><Lb x={1650} y={450} s="fills" size={34} c={W(0.85)} /></>}
    <g opacity={rp(t, hrs, 0.4)}><Lb x={1650} y={510} s="in 3 h" size={44} c={GOLD} /></g>
    <Hit x={1650} y={360} t={t} at={fil} c={W(0.8)} R={150} n={2} />
    {/* O/U 1.5 line on a 0–3 goals axis (rule of the market, not data); fades when the profit lands */}
    <g opacity={rp(t, ou, 0.5) * (1 - rp(t, plus - 0.4, 0.4))}>
      <line x1={700} x2={1220} y1={720} y2={720} stroke={W(0.55)} strokeWidth={1.5} />
      {[0, 1, 2, 3].map((g) => <g key={g}><line x1={700 + g * 173} x2={700 + g * 173} y1={712} y2={728} stroke={W(0.7)} /><Lb x={700 + g * 173} y={770} s={`${g}`} size={30} c={W(0.75)} /></g>)}
      <line x1={960} x2={960} y1={640} y2={735} stroke={GOLD} strokeWidth={2.4} strokeDasharray="5 5" />
      <Lb x={940} y={665} s="under" size={30} c={W(0.8)} a="end" />
      <Lb x={980} y={665} s="over" size={30} c={W(0.8)} a="start" />
      <Lb x={1250} y={730} s="goals" size={28} c={W(0.6)} a="start" />
    </g>
    <Link x1={BX1} y1={BY + 90} x2={1200} y2={660} t={t} at={plus} c={POS} />
    {t >= eight - 0.05 && <Big x={960} y={750} s={`+${usd(v)}`} size={130} c={POS} />}
    <g opacity={rp(t, one, 0.4)}><Pill x={960} y={826} s="one match" size={30} /></g>
    <Hit x={960} y={700} t={t} at={thou + 0.3} c={POS} R={320} n={3} />
    <Hit x={BX1} y={BY} t={t} at={plus} c={POS} R={200} n={2} />
  </Svg>;
};

// ── cheap / hund · a neutral dashed swing (no axis values): buy at the troughs (mint), sell at the crests (coral), arcs carry each buy to its sell;
// a market ring gathers > 100 fill ticks ("> 100" fills / market).  b = [cheap, sell, expensive, more, hundred, fills]
const WX0 = 150, WX1 = 1050, WY = 450, WA = 120, WP = 360; const wy = (x: number) => WY - WA * Math.sin(((x - WX0) / WP) * Math.PI * 2);
export const Spread: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ch, sel, exp, more, hun, fil] = b; const wave = Array.from({ length: 181 }, (_, i) => { const x = lerp(WX0, WX1, i / 180); return [x, wy(x)] as const; });
  const D = wave.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" "); const tr = [420, 780], cr = [240, 600, 960];
  const gx = WX0 + ((t * 160) % (WX1 - WX0)); const rg = rp(t, more, Math.max(0.6, fil - more), EIO);
  return <Svg>
    <path d={D} fill="none" stroke={W(0.45)} strokeWidth={2} strokeDasharray="8 8" opacity={rp(t, 0, 0.6)} />
    <circle cx={gx} cy={wy(gx)} r={7} fill={GOLD} />
    {tr.map((x, k) => <g key={x} opacity={rp(t, ch - 0.2 + k * 0.15, 0.4)}><circle cx={x} cy={wy(x)} r={11} fill={POS} /><circle cx={x} cy={wy(x)} r={20 + 6 * Math.sin(t * 3 + k)} fill="none" stroke={POS} strokeOpacity={0.5} /></g>)}
    {cr.map((x, k) => <g key={x} opacity={rp(t, sel + k * 0.12, 0.4)}><circle cx={x} cy={wy(x)} r={11} fill={NEG} /><circle cx={x} cy={wy(x)} r={20 + 6 * Math.sin(t * 3 + k)} fill="none" stroke={NEG} strokeOpacity={0.5} /></g>)}
    {tr.map((x, k) => <Link key={x} x1={x} y1={wy(x) - 16} x2={x + 180} y2={wy(x + 180) + 16} t={t} at={sel + 0.2 + k * 0.15} c={GOLD} bend={-0.25} />)}
    <g opacity={rp(t, ch, 0.4)}><Lb x={420} y={650} s="buy · cheap" size={34} c={POS} /></g>
    <g opacity={rp(t, exp, 0.4)}><Lb x={600} y={280} s="sell · expensive" size={34} c={NEG} /></g>
    <Link x1={WX1 + 20} y1={WY} x2={1255} y2={WY} t={t} at={more} c={W(0.6)} />
    <g opacity={rp(t, more - 0.3, 0.5)}>
      <circle cx={1460} cy={450} r={190} fill="none" stroke={W(0.3)} strokeWidth={1.2} />
      {Array.from({ length: 128 }, (_, k) => { const a = -Math.PI / 2 + (k / 128) * Math.PI * 2 + t * 0.05; const on = c01(rg * 128 - k);
        return on > 0 ? <line key={k} x1={1460 + Math.cos(a) * 196} y1={450 + Math.sin(a) * 196} x2={1460 + Math.cos(a) * (196 + 22 * on)} y2={450 + Math.sin(a) * (196 + 22 * on)} stroke={k % 2 ? NEG : POS} strokeWidth={2} /> : null; })}
    </g>
    <g opacity={rp(t, hun, 0.4)}><Big x={1460} y={485} s="> 100" size={104} /></g>
    <g opacity={rp(t, fil, 0.4)}><Lb x={1460} y={720} s="fills per market" size={34} c={W(0.85)} /></g>
    <Hit x={1460} y={450} t={t} at={hun} c={W(0.8)} R={260} n={2} />
  </Svg>;
};

// ── desk / mm · "gambler" struck → the book with swisstony at the mid → "market makers": Jane Street logo + "Citadel Securities" pill (names only, no claims).
// b = [gambler, mm, market, jane, citadel]
export const Makers: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [gam, mm, mk, jane, cit] = b; const gd = lerp(1, 0.4, rp(t, gam + 0.6, 0.5)); const bk = rp(t, 0.2, 0.6);
  return <>
    <Svg>
      <g opacity={rp(t, 0, 0.4) * gd}>
        <circle cx={330} cy={300} r={120} fill="none" stroke={W(0.3)} strokeWidth={1.2} strokeDasharray="3 7" transform={`rotate(${t * 20} 330 300)`} />
        <Pill x={330} y={300} s="gambler" size={36} />
      </g>
      <Strike x={330} y={300} w={220} t={t} at={gam} />
      <g opacity={bk}>
        <Book x={900} y={460} t={t} n={6} w={280} gap={36} />
        <TonyNode x={900} y={460} t={t} r={12} pill={false} />
        <Pill x={900} y={745} s="swisstony" bg={GOLD} size={30} />
      </g>
      <Link x1={1060} y1={460} x2={1330} y2={268} t={t} at={mk} c={W(0.5)} bend={0.1} packet={false} />
      <g opacity={rp(t, mm + 0.2, 0.4)}>
        <Pill x={1500} y={250} s="market makers" size={36} />
        <path d={`M1340,300 V610 M1340,300 H1360 M1340,610 H1360`} fill="none" stroke={W(0.4)} strokeWidth={1.5} />
      </g>
      <g opacity={rp(t, cit, 0.4)}><Pill x={1500} y={560} s="Citadel Securities" size={34} /></g>
    </Svg>
    <LogoAt slug="jane-street" t={t} at={jane} x={1500} y={410} h={100} />
  </>;
};

// ── one · a single person glyph in a gold ring ("1 employee") and the 24-h ring with the 12–13 h sector lit too ("no lunch break").  b = [employee, no, lunch]
export const OneEmp: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [emp, no, lun] = b; const px = 560, py = 450; const pe = rp(t, 0, 0.5, EZ);
  return <Svg>
    <g opacity={pe}>
      <TickRing x={px} y={py} r={170} t={t} n={60} major={5} c={W(0.45)} spin={5} />
      <circle cx={px} cy={py} r={140} fill="none" stroke={GOLD} strokeWidth={2.4} />
      <circle cx={px} cy={py - 40} r={36} fill="none" stroke={GOLD} strokeWidth={2.6} />
      <path d={`M${px - 72},${py + 72} Q${px},${py - 14} ${px + 72},${py + 72}`} fill="none" stroke={GOLD} strokeWidth={2.6} strokeLinecap="round" />
    </g>
    <g opacity={rp(t, emp - 0.1, 0.4)}><Pill x={px} y={690} s="1 employee" bg={GOLD} size={34} /></g>
    <Hit x={px} y={py} t={t} at={emp} c={GOLD} R={220} n={2} />
    <Clock24 x={1320} y={450} r={210} t={t} e={rp(t, 0.1, 1.0, EIO)} hl={12} hlE={rp(t, lun, 0.5)} />
    <Link x1={px + 180} y1={py} x2={1085} y2={450} t={t} at={no - 0.3} c={GOLD} />
    <g opacity={rp(t, no, 0.4)}><Pill x={1320} y={770} s="no lunch break" size={32} /></g>
  </Svg>;
};

// ── copy · the gold node streams every fill into my mint copy node ("all of it"); a small "?" closes the act.  b = [copied, all]
export const CopyAll: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [cop, all] = b; const ax = 520, bx = 1400, y = 450; const s = rp(t, 0.05, 0.5);
  return <Svg>
    <TonyNode x={ax} y={y} t={t} r={18} py={95} />
    <CopyNode x={bx} y={y} t={t} r={18} e={rp(t, 0.2, 0.5)} py={95} />
    <Hit x={bx} y={y} t={t} at={cop} c={POS} R={200} n={2} />
    <Link x1={ax + 40} y1={y} x2={bx - 40} y2={y} t={t} at={0.05} c={GOLD} d={0.5} />
    {s >= 1 && Array.from({ length: 14 }, (_, k) => { const ph = (t * 0.7 + k / 14) % 1; return <circle key={k} cx={lerp(ax + 40, bx - 40, ph)} cy={y + Math.sin(ph * Math.PI * 6 + k) * 10} r={4} fill={k % 2 ? NEG : POS} opacity={0.85} />; })}
    <g opacity={rp(t, all, 0.4)}><Pill x={960} y={300} s="all of it" size={38} /></g>
    <QMark t={t} at={all + 0.2} x={960} y={640} size={150} fs={false} />
  </Svg>;
};
