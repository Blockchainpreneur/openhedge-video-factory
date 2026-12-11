// POLY v1 · 01_cold — the impossible question. One GOLD wallet in a crowd lattice, $15.4M this year (2026 ring); every trade public (ledger streaming);
// 1.62M fills replayed (gold stream mirrored by a mint dashed copy); same side · same size (two mirrored rings); the teaser ReplayBars
// ($15.35M → $1.03M, TO SCALE) with the DelayClock (+1 min) squeezing the bar; the loop: the two bars joined by a coral Link and the "?".
// Every printed number: SRC or narration. Lattice dots / ledger marks / stream dots are layout only (never counts).
import React from "react";
import { Svg, Lb, Big, Pill, dr, Glow, count, TickRing, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, SRC, Pulse, Link, DelayClock, ReplayBars, REPLAY, WalletLattice } from "../motifs";
import { QMark } from "../story";
import { shake } from "../../wh/figs/04";

// ── q1 · BOOM: a gold wallet pops out of a crowd lattice, "Polymarket" pill, a gold Link into the counter $15.4M (lands on "million"), 2026 ring on "year".
// b = [polymarket, fifteen, million, year]
export const Wallet01: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [poly, , mil, yr] = b; const lx = 560, ly = 500; const node = rp(t, 0, 0.5, EZ);
  const v = count(t, 0.4, mil - 0.4, 154) / 10; const cx = 1430, cy = 470; const ring = rp(t, yr, 0.8, EIO);
  return <Svg>
    <WalletLattice t={t} x={lx} y={ly} cols={28} rows={22} step={22} o={rp(t, 0, 0.6)} />
    <circle cx={lx} cy={ly} r={70 * node} fill="rgba(4,9,13,0.85)" />
    <circle cx={lx} cy={ly} r={30 * node} fill="none" stroke={GOLD} strokeOpacity={0.25} strokeWidth={12} />
    <circle cx={lx} cy={ly} r={14 * node} fill={GOLD} />
    <Pulse x={lx} y={ly} t={t} at={0} c={GOLD} R={320} n={3} />
    <g opacity={rp(t, 0.15, 0.4)}><Pill x={lx} y={ly + 78} s="1 wallet" size={30} bg={GOLD} /></g>
    <g opacity={rp(t, poly, 0.35)}><Pill x={lx} y={170} s="Polymarket" size={40} /></g>
    <Link x1={lx} y1={200} x2={lx} y2={ly - 34} t={t} at={poly + 0.1} d={0.4} c={W(0.6)} />
    <Link x1={lx + 40} y1={ly} x2={cx - 300} y2={cy} t={t} at={0.35} d={0.6} c={GOLD} bend={-0.12} />
    {/* 2026 year ring around the counter */}
    <TickRing x={cx} y={cy} r={280} t={t} n={120} major={10} c={W(0.5)} o={0.6} spin={3} e={rp(t, 0, 0.8)} />
    {ring > 0 && <Glow d={`M${cx},${cy - 250} A250,250 0 1 1 ${cx - 0.01},${cy - 250}`} c={GOLD} sw={2.4} e={ring} />}
    <Big x={cx} y={cy + 50} s={`$${v.toFixed(1)}M`} size={150} c={GOLD} />
    <g opacity={rp(t, mil, 0.3)}><Lb x={cx} y={cy + 120} s="profit" size={36} c="#fff" /></g>
    <g opacity={rp(t, yr, 0.35)}><Big x={cx} y={cy - 110} s="2026" size={72} c="#fff" /></g>
    <Pulse x={cx} y={cy} t={t} at={mil} c={GOLD} R={260} n={2} />
  </Svg>;
};

// ── q2 · every trade, public: the gold wallet streams fills into a ledger grid (Link packets), "every trade" on "trade", "public" pill + scan on "public".
// b = [trade, public]
export const Ledger01: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [trade, pub] = b; const nx = 260, ny = 470; const cols = 15, rows = 9, x0 = 600, dx = 78, y0 = 210, dy = 66;
  const scan = rp(t, pub, 0.9, EIO);
  return <Svg>
    <circle cx={nx} cy={ny} r={30} fill="none" stroke={GOLD} strokeOpacity={0.3} strokeWidth={12} />
    <circle cx={nx} cy={ny} r={14} fill={GOLD} />
    <Big x={nx} y={ny + 110} s="$15.4M" size={60} c={GOLD} o={0.6} />
    {[1, 4, 7].map((r, k) => <Link key={r} x1={nx + 30} y1={ny} x2={x0 - 30} y2={y0 + r * dy} t={t} at={0.05 + k * 0.1} d={0.5} c={GOLD} bend={(k - 1) * 0.15} o={0.8} />)}
    {Array.from({ length: rows * cols }, (_, i) => { const c = i % cols, r = Math.floor(i / cols); const at = 0.1 + c * 0.07 + r * 0.025; const e = rp(t, at, 0.25);
      if (e <= 0) return null; const x = x0 + c * dx, y = y0 + r * dy; const fresh = c01(1 - (t - at) / 0.5); const lit = scan > 0 && Math.abs(x - lerp(x0 - 60, x0 + cols * dx, scan)) < 50;
      return <g key={i} opacity={e}>
        <line x1={x - 20} x2={x + 20} y1={y} y2={y} stroke={fresh > 0 ? GOLD : lit ? "#fff" : W(0.55)} strokeWidth={2} strokeLinecap="round" />
        <circle cx={x - 26} cy={y} r={3.2} fill={fresh > 0 ? GOLD : W(0.7)} />
      </g>; })}
    {scan > 0 && scan < 1 && <line x1={lerp(x0 - 60, x0 + cols * dx, scan)} x2={lerp(x0 - 60, x0 + cols * dx, scan)} y1={y0 - 30} y2={y0 + rows * dy - 30} stroke="#fff" strokeWidth={2} opacity={0.8} />}
    <g opacity={rp(t, trade, 0.3)}><Lb x={x0 + (cols - 1) * dx / 2} y={160} s="every trade" size={36} c="#fff" /></g>
    <g opacity={rp(t, pub, 0.3)}><Pill x={x0 + (cols - 1) * dx / 2} y={y0 + rows * dy + 30} s="public" size={44} /></g>
    <Pulse x={x0 + (cols - 1) * dx / 2} y={y0 + rows * dy + 30} t={t} at={pub} c={W(0.8)} R={220} n={2} />
  </Svg>;
};

// ── q3 · replayed all 1.62M fills: gold stream (its fills) mirrored by a mint dashed stream (my replay), counter races to 1.62M on "million".
// b = [replayed, million]
export const Replay01: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [rep, mil] = b; const yA = 250, yB = 720; const v = count(t, 0.3, Math.max(0.4, mil - 0.3 + 0.1), SRC.tony.fills);
  const mir = rp(t, rep, 0.6, EIO);
  const xs = Array.from({ length: 26 }, (_, k) => 120 + ((k * 66 + t * 300) % 1716));
  return <Svg>
    <line x1={100} x2={1840} y1={yA} y2={yA} stroke={GOLD} strokeOpacity={0.35} strokeWidth={1.4} />
    <line x1={100} x2={lerp(100, 1840, mir)} y1={yB} y2={yB} stroke={POS} strokeOpacity={0.5} strokeWidth={1.4} strokeDasharray="6 8" />
    {xs.map((x, k) => <g key={k}>
      <circle cx={x} cy={yA} r={6} fill={GOLD} opacity={0.9 * rp(t, 0, 0.4)} />
      {mir > 0 && <line x1={x} x2={x} y1={yA + 12} y2={lerp(yA + 12, yB - 12, mir)} stroke={W(0.14)} strokeDasharray="2 6" />}
      {mir > 0.95 && <circle cx={x} cy={yB} r={6} fill="none" stroke={POS} strokeWidth={2} />}
    </g>)}
    <Lb x={110} y={yA - 30} s="its fills" size={32} c={GOLD} a="start" />
    <g opacity={mir}><Lb x={110} y={yB + 56} s="my replay" size={32} c={POS} a="start" /></g>
    <circle cx={960} cy={500} r={230} fill="rgba(4,9,13,0.75)" />
    <TickRing x={960} y={500} r={210} t={t} n={90} major={9} c={W(0.5)} o={0.7} spin={20} />
    <Big x={960} y={545} s={`${(v / 1e6).toFixed(2)}M`} size={150} />
    <Lb x={960} y={615} s="fills" size={36} c="#fff" />
    <g opacity={rp(t, rep, 0.3)}><Pill x={960} y={390} s="replay" size={32} bg={POS} /></g>
    <Pulse x={960} y={500} t={t} at={mil + 0.1} c={W(0.8)} R={300} n={2} />
  </Svg>;
};

// ── q4 · same side, same size: two mirrored rings (theirs gold, mine mint); arrows on "side", radii match on "size", "=" between.
// b = [side, size]
export const Same01: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [side, size] = b; const lx = 600, rx = 1320, cy = 450; const sd = rp(t, side, 0.4, EZ); const sz = rp(t, size, 0.6, EZ); const rR = lerp(100, 170, sz);
  const arrow = (x: number, c: string, e: number) => <g opacity={e} transform={`translate(${x},${cy + (1 - e) * 30 + Math.sin(t * 2) * 4})`}>
    <line x1={0} x2={0} y1={60} y2={-60} stroke={c} strokeWidth={4} strokeLinecap="round" />
    <path d="M-28,-30 L0,-62 L28,-30" fill="none" stroke={c} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /></g>;
  return <Svg>
    <Lb x={960} y={130} s="1.62M fills" size={34} c={W(0.5)} />
    <TickRing x={lx} y={cy} r={170} t={t} n={72} major={6} c={GOLD} o={0.9} spin={6} />
    <TickRing x={rx} y={cy} r={rR} t={t} n={72} major={6} c={POS} o={0.9} spin={-6} />
    <circle cx={rx} cy={cy} r={rR} fill="none" stroke={POS} strokeWidth={2} strokeDasharray="5 7" />
    {arrow(lx, GOLD, sd)}{arrow(rx, POS, sd)}
    <Lb x={lx} y={cy - 210} s="its trade" size={32} c={GOLD} />
    <Lb x={rx} y={cy - 210} s="my copy" size={32} c={POS} />
    <Link x1={lx + 175} y1={cy - 120} x2={rx - 175} y2={cy - 120} t={t} at={side} d={0.4} c={W(0.6)} bend={0.08} />
    <g opacity={sz}><Big x={960} y={cy + 40} s="=" size={120} c={W(0.85)} /></g>
    <g opacity={sd}><Pill x={960} y={720} s="same side" size={36} /></g>
    <g opacity={sz}><Pill x={960} y={800} s="same size" size={36} /></g>
    <Pulse x={rx} y={cy} t={t} at={size + 0.3} c={POS} R={200} n={2} />
  </Svg>;
};

// shared teaser layout: ReplayBars x/y/w/hMax and the column geometry (to compute Link anchors)
const RB = { x: 620, y: 720, w: 1080, hMax: 440 };
const colX = (i: number) => RB.x - RB.w / 2 + (RB.w / REPLAY.length) * (i + 0.5);
const topY = (i: number) => RB.y - Math.max(0, REPLAY[i].v) * (RB.hMax / SRC.replay.real);
const CX = 1500;

// ── q5 / q6 / q7 · CASH: the real bar $15.35M grows on the cue (gold Link into "$15.35M"); CRASH on q6: the 1-min bar $1.03M lands, shake + coral pulse,
// the value flies into "$1.03M"; TICK on q7: the DelayClock sweeps +1 min and a coral Link squeezes the small bar ("1 min late" on "minute").
// b = [million, q6, one, q7, minute]
export const Tease01: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [mil, q6, one, q7, minute] = b; const show = t >= q6 ? [0, 3] : [0]; const sh = shake(t, q6, 16);
  const v1 = count(t, 0.05, Math.max(0.3, mil + 0.2 - 0.05), SRC.replay.realM * 100) / 100; const fl = rp(t, q6 + 0.2, 0.6, EIO); const clk = rp(t, q7, 0.4);
  return <Svg><g transform={`translate(${sh},0)`}>
    <ReplayBars t={t} show={show} land={[0, q6]} {...RB} hl={t >= q6 ? 3 : 0} />
    <Pulse x={colX(0)} y={topY(0)} t={t} at={0} c={GOLD} R={220} n={2} />
    <Link x1={colX(0) + 40} y1={topY(0) - 10} x2={CX - 260} y2={300} t={t} at={0.2} d={0.5} c={GOLD} bend={-0.06} o={0.8} />
    <Big x={CX} y={330} s={`$${v1.toFixed(2)}M`} size={120} c={GOLD} />
    <Lb x={CX} y={385} s="it made" size={32} c={W(0.8)} />
    {t >= q6 && <Pulse x={colX(3)} y={RB.y - 20} t={t} at={q6} c={NEG} R={260} n={3} />}
    {t >= q6 + 0.2 && fl < 1 && <Big x={lerp(colX(3), CX, fl)} y={lerp(topY(3) - 20, 560, fl) - Math.sin(fl * Math.PI) * 80} s="$1.03M" size={lerp(48, 120, fl)} c={POS} />}
    {fl >= 1 && <Big x={CX} y={560} s="$1.03M" size={120} c={POS} />}
    <g opacity={rp(t, one, 0.3)}><Lb x={CX} y={615} s="I made" size={32} c={W(0.8)} /></g>
    <Pulse x={CX} y={530} t={t} at={one} c={POS} R={200} n={2} />
    {clk > 0 && <DelayClock x={440} y={440} r={100} t={t} lag={1 / 60} at={q7 + 0.1} d={0.6} label="+1 min" e={clk} size={32} />}
    <Link x1={530} y1={480} x2={colX(3)} y2={topY(3) - 70} t={t} at={q7 + 0.5} d={0.5} c={NEG} bend={-0.2} />
    <g opacity={rp(t, minute, 0.3)}><Lb x={CX} y={690} s="1 min late" size={40} c={NEG} /></g>
  </g></Svg>;
};

// ── loop · RISER → HIT: both bars, a coral Link from the $15.35M top down to the $1.03M top on "how", the DelayClock pulses on "minute",
// the "?" slams between the bars on the impact (≈ "erase"). b = [how, minute, erase, hit]
export const Loop01: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [how, minute, erase, hit] = b;
  return <Svg>
    <ReplayBars t={t} show={[0, 3]} land={[-9, -9]} {...RB} />
    <Link x1={colX(0) + 40} y1={topY(0)} x2={colX(3)} y2={topY(3) - 70} t={t} at={how} d={0.8} c={NEG} bend={-0.25} />
    <Big x={CX} y={330} s="$15.35M" size={110} c={GOLD} o={0.75} />
    <Big x={CX} y={540} s="$1.03M" size={110} c={POS} o={0.75} />
    <Link x1={CX} y1={360} x2={CX} y2={450} t={t} at={erase} d={0.4} c={NEG} />
    <DelayClock x={CX - 120} y={740} r={80} t={t} lag={1 / 60} at={0} d={0.01} o={0.9} />
    <Lb x={CX - 10} y={752} s="+1 min" size={40} c={NEG} a="start" />
    <Pulse x={CX - 120} y={740} t={t} at={minute} c={NEG} R={160} n={2} />
    {t >= hit && <QMark t={t} at={hit} x={430} y={470} size={220} fs={false} />}
  </Svg>;
};

// ── o1–o3 overlay: the four promises are chained by Links (packets flow from one promise into the next; the focused link is peach-bright).
export const PromLinks: React.FC<{ t: number; focus?: number }> = ({ t, focus }) => {
  const xs = [330, 750, 1170, 1590];
  return <Svg>{[0, 1, 2].map((i) => <Link key={i} x1={xs[i] + 132} y1={470} x2={xs[i + 1] - 132} y2={470} t={t} at={0.3 + i * 0.15} d={0.4}
    c={focus !== undefined && (i === focus || i + 1 === focus) ? "#F2D3BE" : W(0.45)} bend={0.25} />)}</Svg>;
};
void dr;
