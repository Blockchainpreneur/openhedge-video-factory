// POLY v1 · 03_everybody — TEST 1: who wins. 2,764,117 wallets (lattice + counter) → 66.6% lost (coral flip) / 31.8% made (mint) on a to-scale ring,
// two thirds financing one third (Links), narrower → top 1% = 92.3% of profits (polar arc to scale), food chain (3 nested thin triangles),
// +$1.28B / −$1.28B mirrored rings → "$0" stamp, money relocated (packets coral → mint), opinions → spreadsheets, skill? vs luck? (coin ring) → "?".
// Every printed number is SRC or spoken ("2/3", "1/3", "2.7M flips" are narration). Shapes without a value (bell curve, flows) are neutral/unlabelled.
import React from "react";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, POS, NEG, C, SRC, MINUS, fmtN, arc, GA, Strike, Link, WalletLattice } from "../motifs";
import { QMark } from "../story";
import { Pulse as Hit } from "../../wh/figs/04";

const pct = (v: number) => `${v.toFixed(1)}%`;
/** polar wedge (filled sector) clockwise from 12 o'clock, fractions 0..1 */
const wedge = (cx: number, cy: number, r: number, f0: number, f1: number) => {
  if (f1 - f0 <= 0.0005) return "";
  const a0 = -Math.PI / 2 + f0 * Math.PI * 2, a1 = -Math.PI / 2 + Math.min(f1, 0.9999) * Math.PI * 2; const big = f1 - f0 > 0.5 ? 1 : 0;
  return `M${cx},${cy} L${cx + Math.cos(a0) * r},${cy + Math.sin(a0) * r} A${r},${r} 0 ${big} 1 ${cx + Math.cos(a1) * r},${cy + Math.sin(a1) * r} Z`;
};
/** golden-angle disc of n dots (layout only) */
const Disc: React.FC<{ x: number; y: number; r: number; n: number; c: string; t: number; e?: number; o?: number; spin?: number }> = ({ x, y, r, n, c, t, e = 1, o = 1, spin = 2 }) =>
  <g transform={`translate(${x},${y}) rotate(${t * spin})`} opacity={o}>{Array.from({ length: Math.round(n * c01(e)) }, (_, i) => { const rr = r * Math.sqrt((i + 0.5) / n), a = i * GA;
    return <circle key={i} cx={Math.cos(a) * rr} cy={Math.sin(a) * rr} r={2.2 + 1.2 * (1 - rr / r)} fill={c} opacity={0.5 + 0.35 * Math.sin(t * 2 + i)} />; })}</g>;

// ── guess · the 2.76M wallets as a lattice; counter lands on "million"; "lost money?" + "?" on "lost".  b = [two, million, lost]
export const Guess03: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [two, mil, lost] = b; const v = count(t, two, Math.max(0.3, mil - two + 0.1), SRC.wallets); const q = rp(t, lost, 0.5, EZ);
  return <Svg>
    <WalletLattice t={t} x={640} y={450} cols={40} rows={22} step={22} e={rp(t, 0, 1.4, EIO)} o={0.95} />
    <Link x1={1090} y1={450} x2={1210} y2={450} t={t} at={two} c={W(0.6)} />
    <TickRing x={1500} y={440} r={300} t={t} n={120} major={10} c={W(0.4)} e={rp(t, 0.2, 1.2, EIO)} spin={3} />
    {t >= two - 0.05 && <Big x={1500} y={460} s={fmtN(Math.round(v))} size={104} />}
    <g opacity={rp(t, mil, 0.4)}><Lb x={1500} y={530} s="wallets" size={36} c={W(0.8)} /></g>
    <g opacity={q}><Pill x={1500} y={630} s="lost money?" bg={NEG} size={36} /></g>
    {t >= lost && <QMark t={t} at={lost} x={1500} y={250} size={110} fs={false} color={NEG} />}
    <Hit x={1500} y={140} t={t} at={mil + 0.1} c={W(0.8)} R={160} n={2} />
  </Svg>;
};

// ── lost / made · lattice flips coral (66.6%) ON the cue, then mint (31.8%); the to-scale ring: coral arc 66.6%, mint 31.8%, the rest dashed neutral.
// b = [percent1, made, percent2]
export const Split03: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [p1, made, p2] = b; const cx = 1380, cy = 450, r = 240; const L = SRC.lostPct / 100, M = SRC.madePct / 100;
  const eL = rp(t, 0, Math.max(0.4, p1), EIO), eM = rp(t, made, Math.max(0.4, p2 - made), EIO);
  const vL = count(t, 0, Math.max(0.4, p1), SRC.lostPct), vM = count(t, made, Math.max(0.4, p2 - made), SRC.madePct);
  return <Svg>
    <WalletLattice t={t} x={540} y={450} cols={32} rows={24} step={22} lost={L} won={t >= made ? M : 0} e={rp(t, 0, 0.5)} o={0.95} />
    <Link x1={900} y1={450} x2={cx - r - 30} y2={450} t={t} at={0.3} c={NEG} />
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={W(0.3)} strokeWidth={1.2} strokeDasharray="3 7" />
    <TickRing x={cx} y={cy} r={r + 26} t={t} n={100} major={10} c={W(0.35)} spin={0} />
    {eL > 0 && <><path d={wedge(cx, cy, r, 0, L * eL)} fill={NEG} fillOpacity={0.1} /><Glow d={arc(cx, cy, r, 0, L * eL)} c={NEG} sw={3} /></>}
    {eM > 0 && <><path d={wedge(cx, cy, r, L, L + M * eM)} fill={POS} fillOpacity={0.1} /><Glow d={arc(cx, cy, r, L, L + M * eM)} c={POS} sw={3} /></>}
    <g opacity={rp(t, 0.3, 0.3)}><Lb x={cx} y={cy - 120} s="lost" size={34} c={NEG} />
    <Big x={cx} y={cy - 30} s={pct(vL)} size={110} c={NEG} /></g>
    <g opacity={rp(t, made, 0.3)}><Big x={cx} y={cy + 110} s={pct(vM)} size={76} c={POS} /><Lb x={cx} y={cy + 160} s="made any" size={30} c={POS} /></g>
    <Hit x={cx} y={cy - r} t={t} at={0} c={NEG} R={160} n={3} />
    <Hit x={cx - r * 0.95} y={cy - r * 0.3} t={t} at={p2} c={POS} R={140} n={2} />
  </Svg>;
};

// ── fin · two thirds (coral disc) financing one third (mint disc): many Links carrying packets coral → mint.  b = [financing, oneThird]
export const Fin03: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [fin, third] = b; const ax = 560, bx = 1380, y = 440, rA = 240, rB = Math.round(240 * Math.sqrt(SRC.madePct / SRC.lostPct));
  return <Svg>
    <Disc x={ax} y={y} r={rA} n={520} c={NEG} t={t} e={rp(t, 0, 0.8)} />
    <Disc x={bx} y={y} r={rB} n={250} c={POS} t={t} e={rp(t, 0, 0.8)} o={0.45 + 0.55 * rp(t, third - 0.4, 0.5)} spin={-2} />
    <circle cx={ax} cy={y} r={rA + 18} fill="none" stroke={NEG} strokeOpacity={0.5} strokeWidth={1.5} />
    <circle cx={bx} cy={y} r={rB + 18} fill="none" stroke={POS} strokeOpacity={0.2 + 0.3 * rp(t, third - 0.4, 0.5)} strokeWidth={1.5} />
    <Big x={ax} y={y - rA - 50} s="2/3" size={84} c={NEG} />
    <g opacity={rp(t, third - 0.4, 0.4)}><Big x={bx} y={y - rB - 50} s="1/3" size={84} c={POS} /></g>
    {[-0.28, -0.14, 0, 0.14, 0.28].map((bd, k) => <Link key={k} x1={ax + rA + 10} y1={y + (k - 2) * 40} x2={bx - rB - 10} y2={y + (k - 2) * 30} bend={bd} t={t} at={fin - 0.3 + k * 0.1} d={0.6} c={k % 2 ? POS : NEG} o={0.85} />)}
    <g opacity={rp(t, fin, 0.4)}><Pill x={960} y={760} s="financing" size={38} /></g>
    <Lb x={ax} y={y + rA + 70} s="players" size={30} c={W(0.6)} />
  </Svg>;
};

// ── top · "it gets narrower": concentric rings contract onto a gold core (the top 1%) over the dimmed lattice.  b = [narrower]
export const Narrow03: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [nar] = b; const cx = 960, cy = 450;
  return <Svg>
    <WalletLattice t={t} x={cx} y={cy} cols={48} rows={24} step={22} lost={SRC.lostPct / 100} won={SRC.madePct / 100 - 0.01} top={0.01} e={1} o={0.35 + 0.4 * rp(t, nar, 0.5)} />
    {Array.from({ length: 6 }, (_, k) => { const ph = c01((t * 0.55 + k / 6) % 1); const r = lerp(560, 30, ph);
      return <circle key={k} cx={cx} cy={cy} r={r} fill="none" stroke={k % 2 ? GOLD : W(0.6)} strokeOpacity={0.15 + 0.6 * ph} strokeWidth={1.6} />; })}
    <circle cx={cx} cy={cy} r={14} fill={GOLD} />
    <circle cx={cx} cy={cy} r={34} fill="none" stroke={GOLD} strokeWidth={2.5} />
    <g opacity={rp(t, nar, 0.4)}><Pill x={cx} y={830} s="narrower" size={36} bg={GOLD} /></g>
  </Svg>;
};

// ── p92 (cash) · 100-dot ring with 1 gold dot (top 1%) → Link → profits ring: gold arc 92.3% (to scale) sweeps ON the cue; "92.3%" lands on "percent".
// b = [top, ninety, percent, profits]
export const Top92: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [top, ninety, per, prof] = b; const ax = 500, ay = 450, ar = 230, px = 1360, py = 450, pr = 250; const F = SRC.top1SharePct / 100;
  const sw = rp(t, 0, Math.max(0.6, per), EIO); const v = count(t, Math.max(0, ninety - 0.6), Math.max(0.4, per - ninety + 0.6), SRC.top1SharePct); const g = rp(t, top, 0.4);
  return <Svg>
    {Array.from({ length: 100 }, (_, i) => { const a = (i / 100) * Math.PI * 2 - Math.PI / 2 + t * 0.04; const gold = i === 0 && g > 0.5;
      return <circle key={i} cx={ax + Math.cos(a) * ar} cy={ay + Math.sin(a) * ar} r={gold ? 11 : 4} fill={gold ? GOLD : W(0.55)} />; })}
    <TickRing x={ax} y={ay} r={ar - 40} t={t} n={100} major={10} c={W(0.25)} spin={-3} />
    <g opacity={g}><Big x={ax} y={ay + 30} s="1%" size={110} c={GOLD} /><Lb x={ax} y={ay + 84} s="top wallets" size={30} c={W(0.75)} /></g>
    {(() => { const a = -Math.PI / 2 + t * 0.04; return <Link x1={ax + Math.cos(a) * ar} y1={ay + Math.sin(a) * ar} x2={px - pr * 0.7} y2={py - pr * 0.7} bend={-0.25} t={t} at={top + 0.4} c={GOLD} />; })()}
    <circle cx={px} cy={py} r={pr} fill="none" stroke={W(0.3)} strokeWidth={1.2} strokeDasharray="3 7" />
    <TickRing x={px} y={py} r={pr + 26} t={t} n={100} major={10} c={W(0.35)} spin={0} />
    <path d={wedge(px, py, pr, 0, F * sw)} fill={GOLD} fillOpacity={0.1} />
    {sw > 0 && <Glow d={arc(px, py, pr, 0, F * sw)} c={GOLD} sw={3.2} />}
    {t >= ninety - 0.6 && <Big x={px} y={py + 30} s={pct(v)} size={120} c={GOLD} />}
    <g opacity={rp(t, prof - 0.3, 0.4)}><Lb x={px} y={py + 92} s="of all profits" size={32} c="#fff" /></g>
    <Hit x={px} y={py - pr} t={t} at={0} c={GOLD} R={220} n={3} />
  </Svg>;
};

// ── food · a neutral dashed bell (unlabelled, struck on "distribution") → a food chain: 3 nested thin triangles, prey → predator packets up.  b = [distribution, food]
export const Food03: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [dist, food] = b; const bx = 420, by = 600; const bell = path(Array.from({ length: 81 }, (_, i) => { const u = (i / 80) * 2 - 1; return [bx + u * 260, by - Math.exp(-u * u * 4.5) * 260] as const; }));
  const fx = 1260, top = 170, base = 770, hw = 420; const tri = (k: number) => { const s = 1 - k * 0.3; const ap = base - (base - top) * s; return `M${fx - hw * s},${base} L${fx},${ap} L${fx + hw * s},${base} Z`; };
  const cols = [NEG, POS, GOLD]; const labs = ["lost", "made", "top 1%"]; const ly = [720, 560, 400];
  return <Svg>
    <g opacity={1 - 0.55 * rp(t, food, 0.5)}>
      <line x1={bx - 300} x2={bx + 300} y1={by} y2={by} stroke={W(0.45)} strokeWidth={1.5} />
      {dr(bell, rp(t, 0, 0.8, EIO), W(0.6), 2, { strokeDasharray: "6 8" })}
      <Lb x={bx} y={by + 60} s="distribution" size={32} c={W(0.7)} />
      <Strike x={bx} y={by - 130} w={420} t={t} at={dist} />
    </g>
    {[0, 1, 2].map((k) => { const e = rp(t, food + k * 0.25, 0.7, EIO); return <g key={k}>
      {dr(tri(k), e, cols[k], 2.4)}
      {dr(tri(k), e, cols[k], 10, { strokeOpacity: 0.1 })}
      <g opacity={rp(t, food + k * 0.25 + 0.3, 0.3)}><Lb x={fx} y={ly[k]} s={labs[k]} size={k === 2 ? 34 : 32} c={cols[k]} /></g>
    </g>; })}
    {[0, 1, 2, 3].map((k) => <Link key={k} x1={fx - 300 + k * 200} y1={base - 10} x2={fx} y2={top + 80} bend={(k - 1.5) * 0.08} t={t} at={food + 0.9 + k * 0.1} c={k % 2 ? POS : NEG} o={0.7} />)}
    <g opacity={rp(t, food, 0.4)}><Pill x={fx} y={850} s="food chain" size={36} /></g>
  </Svg>;
};

// ── won / lostb / zero (stamp) · mirrored rings +$1.28B (mint, clockwise) and −$1.28B (coral, counter-clockwise), Links into a "$0" seal stamp.
// b = [one1, billion1, lostb, one2, billion2, zero, zeroWord]
export const Sum03: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [o1, b1, lb, o2, b2, z, zw] = b; const lx = 500, rx = 1420, y = 390, r = 210;
  const vW = count(t, o1, Math.max(0.3, b1 - o1), SRC.wonB * 100) / 100, vL = count(t, o2, Math.max(0.3, b2 - o2), -SRC.wonB * 100) / 100;
  const eW = rp(t, 0, Math.max(0.5, b1), EIO), eL = rp(t, lb, Math.max(0.5, b2 - lb), EIO); const st = rp(t, z, 0.35, EZ);
  const mirror = (cx: number, e: number, c: string, ccw: boolean) => e > 0 && (ccw
    ? <g transform={`translate(${2 * cx},0) scale(-1,1)`}><Glow d={arc(cx, y, r, 0, 0.999 * e)} c={c} sw={3} /></g>
    : <Glow d={arc(cx, y, r, 0, 0.999 * e)} c={c} sw={3} />);
  return <Svg>
    <TickRing x={lx} y={y} r={r + 24} t={t} n={60} major={5} c={W(0.35)} spin={4} />
    <TickRing x={rx} y={y} r={r + 24} t={t} n={60} major={5} c={W(0.35)} spin={-4} e={rp(t, lb - 0.3, 0.6)} />
    {mirror(lx, eW, POS, false)}{mirror(rx, eL, NEG, true)}
    <Lb x={lx} y={y - 80} s="winners" size={34} c={POS} />
    {t >= o1 - 0.05 && <Big x={lx} y={y + 36} s={`+$${vW.toFixed(2)}B`} size={96} c={POS} />}
    <g opacity={rp(t, lb - 0.3, 0.4)}><Lb x={rx} y={y - 80} s="losers" size={34} c={NEG} />
      {t >= o2 - 0.05 && <Big x={rx} y={y + 36} s={`${MINUS}$${Math.abs(vL).toFixed(2)}B`} size={96} c={NEG} />}</g>
    <Big x={960} y={y + 30} s="+" size={90} c={W(0.5)} o={rp(t, lb, 0.4)} />
    <Link x1={lx + r * 0.5} y1={y + r * 0.9} x2={900} y2={700} t={t} at={z - 0.45} c={POS} bend={0.15} />
    <Link x1={rx - r * 0.5} y1={y + r * 0.9} x2={1020} y2={700} t={t} at={z - 0.45} c={NEG} bend={-0.15} />
    <Hit x={960} y={720} t={t} at={z} c="#fff" R={280} n={3} />
    {st > 0 && <g transform={`translate(960,720) scale(${lerp(1.6, 1, st)})`} opacity={st}>
      <TickRing x={0} y={0} r={110} t={t} n={72} major={6} c={"#fff"} spin={6} />
      <circle r={96} fill="none" stroke="#fff" strokeWidth={2.5} />
      <Pill x={0} y={0} s="$0" size={64} />
    </g>}
    <g opacity={rp(t, z, 0.4)}><Lb x={960} y={575} s="created" size={34} c="#fff" /></g>
    <g opacity={rp(t, zw, 0.3)}><Lb x={960} y={y + 120} s="Σ" size={44} c={W(0.6)} /></g>
  </Svg>;
};

// ── move · money relocated: packets travel from the coral pool through the market ring into the mint pool; "$0" in the market; "relocates".
// b = [money, relocates]
export const Move03: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [mon, rel] = b; const cx = 960, cy = 430; const lx = 380, rx = 1540;
  const P = (u: number, k: number) => [lerp(lx + 150, rx - 150, u), cy + Math.sin(u * Math.PI) * ((k % 3) - 1) * 110] as const;
  const flow = rp(t, 0.3, 0.6);
  return <Svg>
    <Disc x={lx} y={cy} r={170} n={240} c={NEG} t={t} o={0.85} />
    <Disc x={rx} y={cy} r={170} n={240} c={POS} t={t} spin={-2} o={0.85} />
    <TickRing x={cx} y={cy} r={150} t={t} n={90} major={9} c={W(0.6)} spin={5} />
    <circle cx={cx} cy={cy} r={130} fill="none" stroke={W(0.25)} strokeDasharray="2 6" />
    <Lb x={cx} y={cy - 40} s="market" size={30} c={W(0.75)} />
    <g opacity={rp(t, mon - 0.4, 0.4)}><Big x={cx} y={cy + 40} s="$0" size={88} /></g>
    {Array.from({ length: 18 }, (_, k) => { const u = ((t * 0.32 + k / 18) % 1); const [x, y] = P(u, k); const c = u < 0.5 ? NEG : POS;
      return <circle key={k} cx={x} cy={y} r={6} fill={c} opacity={flow * (0.4 + 0.6 * Math.sin(u * Math.PI))} />; })}
    {dr(`M${lx + 180},${cy} L${rx - 180},${cy}`, flow, W(0.25), 1.2, { strokeDasharray: "3 8" })}
    <g opacity={rp(t, rel, 0.4)}><Pill x={cx} y={760} s="relocates" size={38} /></g>
    <Hit x={rx} y={cy} t={t} at={rel} c={POS} R={220} n={2} />
  </Svg>;
};

// ── from / to · opinions (coral speech arcs) → spreadsheets (mint thin grid filling), Links carry packets.  b = [opinions, to, spreadsheets]
export const Opin03: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [op, to, sh] = b; const ox = 520, oy = 420, gx = 1400, gy = 420; const g = rp(t, to, 0.5);
  return <Svg>
    {[0, 1, 2].map((k) => { const e = rp(t, k * 0.2, 0.6, EIO); const r = 70 + k * 55; const wob = Math.sin(t * 2 + k) * 6;
      return dr(`M${ox - r * 0.8},${oy + r * 0.35 + wob} A${r},${r} 0 1 1 ${ox + r * 0.8},${oy + r * 0.35 - wob}`, e, NEG, 2.4 - k * 0.4, { strokeOpacity: 1 - k * 0.25 }); })}
    {dr(`M${ox - 40},${oy + 70} L${ox - 90},${oy + 150} L${ox + 10},${oy + 92}`, rp(t, 0.4, 0.4), NEG, 2.4)}
    <g opacity={rp(t, op - 0.5, 0.4)}><Lb x={ox} y={oy + 260} s="opinions" size={38} c={NEG} /></g>
    <g opacity={g}>
      {Array.from({ length: 7 }, (_, i) => <line key={`h${i}`} x1={gx - 240} x2={gx + 240} y1={gy - 180 + i * 60} y2={gy - 180 + i * 60} stroke={POS} strokeOpacity={0.6} strokeWidth={1.4} />)}
      {Array.from({ length: 5 }, (_, i) => <line key={`v${i}`} x1={gx - 240 + i * 120} x2={gx - 240 + i * 120} y1={gy - 180} y2={gy + 180} stroke={POS} strokeOpacity={0.6} strokeWidth={1.4} />)}
      {Array.from({ length: 24 }, (_, i) => { const f = rp(t, to + 0.3 + i * 0.05, 0.25); const cx = gx - 180 + (i % 4) * 120, cy = gy - 150 + Math.floor(i / 4) * 60;
        return <line key={i} x1={cx - 40} x2={cx - 40 + 80 * f} y1={cy} y2={cy} stroke={POS} strokeWidth={3} strokeLinecap="round" opacity={0.85} />; })}
    </g>
    <g opacity={rp(t, sh - 0.3, 0.4)}><Lb x={gx} y={oy + 260} s="spreadsheets" size={38} c={POS} /></g>
    {[-0.2, 0, 0.2].map((bd, k) => <Link key={k} x1={ox + 190} y1={oy - 20 + k * 40} x2={gx - 260} y2={gy - 20 + k * 40} bend={bd} t={t} at={to + k * 0.12} c={k === 1 ? GOLD : POS} />)}
    <Hit x={gx} y={gy} t={t} at={to} c={POS} R={260} n={2} />
  </Svg>;
};

// ── luck / skill / flip · the gold top 1% in the lattice ("skill?") vs a coin ring flipping ("luck?"), "2.7M flips" lands on "million",
// one gold dot lights on "somebody"; "?" on "win".  b = [top, skill, flip, million, somebody, win]
export const Luck03: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [top, sk, fl, mil, some, win] = b; const lx = 520, ly = 420, kx = 1400, ky = 360; const ce = rp(t, fl, 0.5);
  const spin = t >= fl ? (t - fl) * 9 : 0; const sx = Math.cos(spin); const v = count(t, fl + 0.3, Math.max(0.4, mil - fl - 0.3), 27) / 10;
  return <Svg>
    <WalletLattice t={t} x={lx} y={ly} cols={24} rows={20} step={20} lost={SRC.lostPct / 100} won={SRC.madePct / 100 - 0.01} top={0.01} e={1} o={0.5 + 0.5 * rp(t, top, 0.4)} />
    <g opacity={rp(t, top, 0.4)}><Pill x={lx} y={170} s="top 1%" bg={GOLD} size={34} /></g>
    <g opacity={rp(t, sk, 0.4)}><Pill x={lx} y={790} s="skill?" bg={POS} size={40} /></g>
    <g opacity={ce}>
      <TickRing x={kx} y={ky} r={175} t={t} n={60} major={5} c={W(0.35)} spin={6} />
      <g transform={`translate(${kx},${ky}) scale(${Math.max(0.06, Math.abs(sx))},1)`}>
        <circle r={130} fill="none" stroke={sx >= 0 ? GOLD : W(0.8)} strokeWidth={3} />
        <circle r={110} fill="none" stroke={sx >= 0 ? GOLD : W(0.8)} strokeOpacity={0.4} strokeWidth={1.4} />
      </g>
      {t >= fl + 0.3 && <Big x={kx} y={ky + 330} s={`${v.toFixed(1)}M`} size={96} />}
      <g opacity={rp(t, mil, 0.3)}><Lb x={kx + 130} y={ky + 330} s="flips" size={34} c={W(0.8)} a="start" /></g>
      <Pill x={kx} y={790} s="luck?" bg={C.peach} size={40} />
    </g>
    {t >= some && <><circle cx={lx} cy={ly} r={9 + 3 * Math.sin(t * 6)} fill={GOLD} /><Hit x={lx} y={ly} t={t} at={some} c={GOLD} R={200} n={2} /></>}
    {t >= win - 0.2 && <QMark t={t} at={win - 0.2} x={960} y={430} size={200} fs={false} />}
  </Svg>;
};
