// BOTS v2 · 04_diverse — Upgrade 2: a wider gene pool. v1 monoculture (88.1% long Nasdaq, Dec 2025), 2,105 families, family fan 1,000,000 → 1,842 (run 1);
// the family reunion with one opinion; v2 swaps the knockout for MAP-Elites (Mouret · Clune 2015, card); the map lattice (market / direction / holding time /
// activity) with one elite per cell; their words (quote on a card); Lehman · Stanley 2011 novelty search in a circular maze; the counter-evidence
// (mazes ≠ markets, coral empty "no peer-reviewed trading study" card); trend year may cost; hook "?".
// v2 is schematic only: no v2 counts, results or curves. Every study number sits on a PaperCard. Also exports small helpers used by figs/05 and figs/06.
import React from "react";
import { LogoAt } from "../../gpt2/media";
import { Rings, Rays } from "../../orb2/figs/01";
import { fmtN, slam, shake, Strike } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, Swarm, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C } from "../../bots/motifs";
import { win } from "../../bots/figs/07";
import { Ladder8, PaperCard, QMark } from "../story";
import { SRC, EXT } from "../data";

export { Rings, Rays, fmtN, slam, shake, Strike, win };
export const MINUS = "−";
/** slam-in at (x,y) once t ≥ at. */
export const PopAt: React.FC<{ t: number; at: number; x: number; y: number; children: React.ReactNode; o?: number }> = ({ t, at, x, y, children, o = 1 }) =>
  t < at ? null : <g transform={`translate(${x},${y}) scale(${0.88 + 0.12 * slam(t, at)})`} opacity={o}>{children}</g>;
/** pill that rises in at `at` (and optionally leaves at `out`). */
export const PillAt = (p: { t: number; at: number; out?: number; x: number; y: number; s: string; bg?: string; size?: number; o?: number }) => {
  const e = win(p.t, p.at, p.out); if (e <= 0) return null;
  return <g opacity={e * (p.o ?? 1)} transform={`translate(0,${(1 - rp(p.t, p.at, 0.45)) * 18})`}><Pill x={p.x} y={p.y} s={p.s} bg={p.bg} size={p.size ?? 30} /></g>;
};
/** polar → xy */
export const P = (cx: number, cy: number, r: number, a: number) => [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as const;
/** sampled arc path points */
export const arcPts = (cx: number, cy: number, r: number, a0: number, a1: number, n = 48) => Array.from({ length: n + 1 }, (_, i) => P(cx, cy, r, lerp(a0, a1, i / n)));
/** a faint slowly drifting dotted orbit (idle motion under every figure) */
export const Orbit: React.FC<{ t: number; x: number; y: number; r: number; n?: number; c?: string; o?: number; sp?: number }> = ({ t, x, y, r, n = 36, c = W(0.5), o = 0.5, sp = 0.08 }) =>
  <g opacity={o}>{Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + t * sp; const [px, py] = P(x, y, r + 6 * Math.sin(t * 1.3 + i), a); return <circle key={i} cx={px} cy={py} r={i % 6 === 0 ? 3 : 1.6} fill={c} />; })}</g>;
export const ELITE_COL = [POS, TEAL, GOLD, LILAC, C.peach, "#fff"];
const CX = 960, CY = 470;

// ── r · Ladder8 step 2; the ring of upgrade 2 sprouts a diverse pool of coloured dots on "wider" / "gene pool"
export const Ladder04: React.FC<{ t: number; b: number[] }> = ({ t, b: [bWide, bGene] }) => {
  const r2 = 52 + 44; const sp = rp(t, bGene, 0.8, EZ);
  return <Ladder8 t={t} step={2}>
    <Rings x={520} y={520} t={t} at={bWide} c={POS} R={220} n={2} />
    {Array.from({ length: 36 }, (_, i) => { const a = (i / 36) * Math.PI * 2 + t * 0.4 * (i % 2 ? 1 : -1); const rr = r2 + 20 + 90 * sp * (0.5 + 0.5 * Math.sin(i * 1.7 + t * 2)); const [x, y] = P(520, 520, rr, a);
      return <circle key={i} cx={x} cy={y} r={7 * sp} fill={ELITE_COL[i % 6]} opacity={sp} />; })}
  </Ladder8>;
};

// ── mono/ndq · v1 Dec 2025: the swarm turns one colour (88.1%), "same bet", "long Nasdaq" + Nasdaq logo
export const Mono04: React.FC<{ t: number; b: number[] }> = ({ t, b: [bDec, bTwFive, b88, bBots, bSame, bLong, bNdq] }) => {
  const sh = SRC.mono.sameTradePct / 100; const k = rp(t, 0.3, b88 - 0.3, EIO); const v = count(t, 0.3, b88 - 0.3, SRC.mono.sameTradePct);
  const sx = 640, sy = 460; const al = rp(t, bSame, 0.8, EZ);
  return <>
    <Svg>
      <TickRing x={sx} y={sy} r={360} t={t} n={120} major={10} c={W(0.3)} e={rp(t, 0, 0.9)} spin={3} />
      <Swarm x={sx} y={sy} r={320} n={950} t={t} e={rp(t, 0, 0.7)} species={[{ c: LILAC, share: sh * k }]} spin={1.2 + 4 * al} />
      {t >= bBots && <Rings x={sx} y={sy} t={t} at={bBots} c={LILAC} R={300} n={2} />}
      {/* "same bet": a field of identical arrows around the swarm */}
      {Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2; const [x, y] = P(sx, sy, 410, a); const up = rp(t, bLong + i * 0.02, 0.4, EZ);
        const ang = lerp(a * 57.3 + 90, -90, al); return <g key={i} transform={`translate(${x},${y}) rotate(${ang})`} opacity={al * 0.85}><path d="M-14,0 H14 M6,-7 L14,0 L6,7" fill="none" stroke={up > 0 ? LILAC : W(0.6)} strokeWidth={2.2} strokeLinecap="round" /></g>; })}
      <PillAt t={t} at={0} x={sx} y={70} s="v1" size={30} />
      <PillAt t={t} at={bDec} x={sx} y={130} s={t >= bTwFive ? "Dec 2025" : "Dec"} size={30} />
      {/* counter */}
      <g opacity={rp(t, 0.2, 0.3)}><Big x={1430} y={400} s={`${v.toFixed(1)}%`} size={150} c={t >= b88 ? LILAC : "#fff"} /></g>
      {t >= b88 && <Rings x={1430} y={350} t={t} at={b88} c={LILAC} R={260} n={2} />}
      <g opacity={rp(t, b88, 0.4)}><Lb x={1430} y={460} s="of my bots" size={30} c={W(0.75)} /></g>
      <PillAt t={t} at={bSame} x={1430} y={540} s="same bet" size={34} />
      <PillAt t={t} at={bLong} x={1430} y={760} s="long Nasdaq" size={36} bg={LILAC} />
      {t >= bLong && <Rings x={1430} y={760} t={t} at={bLong} c={NEG} R={200} n={2} />}
    </Svg>
    <LogoAt slug="nasdaq" t={t} at={bNdq - 0.2} x={1430} y={660} h={62} />
  </>;
};

// ── fam/tree/end · "2,105 families" (roll), then the run-1 family fan: 1,000,000 founders → 1,842 (log-radial collapse)
export const Fam04: React.FC<{ t: number; b: number[] }> = ({ t, b: [bFive, bFams, bLeft, bTree, bMil, bFound, bEnd, b1842] }) => {
  const cx = 1290, cy = 470, RO = 360, RI = 110, NF = 96, NO = 240;
  const kc = rp(t, bEnd, b1842 - bEnd, EIO); const alive = Math.max(4, Math.round(Math.exp(lerp(Math.log(NF), Math.log(4), kc))));
  const R = rng(2105); const us = Array.from({ length: NO }, () => R()); const draw = rp(t, 0, 1.4, EIO);
  const fAng = (j: number) => (j / NF) * Math.PI * 2 - Math.PI / 2; const step = Math.max(1, Math.round(NF / alive));
  const fv = count(t, 0, bFive, SRC.mono.families); const up = rp(t, bTree, 0.7, EZ);
  const tv = t < bEnd ? count(t, bTree + 0.2, bMil - bTree - 0.2, SRC.run1.founders[0]) : count(t, bEnd, b1842 - bEnd, SRC.run1.founders[2], SRC.run1.founders[0]);
  const landed = (t >= bMil && t < bEnd) || t >= b1842; const fade = rp(t, bLeft, 0.8);
  return <Svg>
    <TickRing x={cx} y={cy} r={RO + 34} t={t} n={180} major={15} c={W(0.25)} e={draw} spin={2} />
    {us.map((u, i) => { const a = (i / NO) * Math.PI * 2 - Math.PI / 2; const j = (Math.floor(u * alive) * step) % NF; const fa = fAng(j);
      const [x0, y0] = P(cx, cy, RO, a), [x1, y1] = P(cx, cy, RI, fa); const mid = (a + fa) / 2 + (Math.abs(a - fa) > Math.PI ? Math.PI : 0); const [mx, my] = P(cx, cy, (RI + RO) * 0.42, mid);
      return <g key={i}>{dr(`M${x0},${y0} Q${mx},${my} ${x1},${y1}`, draw, LILAC, 1, { strokeOpacity: 0.26 })}<circle cx={x0} cy={y0} r={2.8} fill={W(0.85)} opacity={draw} /></g>; })}
    {Array.from({ length: NF }, (_, j) => { const [x, y] = P(cx, cy, RI, fAng(j) + t * 0.03); const on = j % step === 0; const gone = !on || (j % 5 === 0 && fade > 0 && t < bEnd);
      return <circle key={`f${j}`} cx={x} cy={y} r={on ? 4.5 : 2.4} fill={gone ? NEG : POS} opacity={gone ? 0.35 + 0.3 * (1 - fade) : 1} />; })}
    <circle cx={cx} cy={cy} r={60 + 4 * Math.sin(t * 2)} fill="none" stroke={W(0.25)} strokeDasharray="2 6" />
    {t >= bMil && <Rings x={cx} y={cy} t={t} at={bMil} c={W(0.9)} R={300} n={2} />}
    {t >= b1842 && <><Rings x={cx} y={cy} t={t} at={b1842} c={GOLD} R={300} n={3} /><Rays x={cx} y={cy} t={t} at={b1842} c={GOLD} n={20} r0={80} r1={200} /></>}
    {/* families counter (rolls on fam, lands on "five"), then lifts to a small badge */}
    <g transform={`translate(${lerp(470, 470, up)},${lerp(460, 200, up)}) scale(${lerp(1, 0.48, up) * (t >= bFive && up === 0 ? 0.88 + 0.12 * slam(t, bFive) : 1)})`}>
      <Big x={0} y={0} s={fmtN(fv)} size={150} c={t >= bFive ? LILAC : "#fff"} />
      <g opacity={rp(t, bFams, 0.4)}><Lb x={0} y={70} s="families" size={up > 0.5 ? 56 : 38} c={W(0.8)} /></g>
    </g>
    <PillAt t={t} at={bLeft} out={bTree} x={470} y={640} s="left · Dec 2025" size={30} />
    {/* founders counter */}
    {t >= bTree + 0.2 && <g transform={`translate(470,${500}) scale(${landed ? 0.9 + 0.1 * slam(t, t >= b1842 ? b1842 : bMil) : 1})`}><Big x={0} y={0} s={fmtN(tv)} size={130} c={t >= b1842 ? GOLD : landed ? "#fff" : W(0.85)} /></g>}
    <g opacity={rp(t, bFound, 0.4)}><Lb x={470} y={570} s="founders" size={34} c={W(0.78)} /></g>
    <PillAt t={t} at={bTree} x={470} y={660} s="v1 · run 1" size={30} />
    <PillAt t={t} at={b1842} x={470} y={740} s="families left" size={30} bg={GOLD} />
  </Svg>;
};

// ── joke/joke2 · "not a population": many dots collapse into ONE speech ring of identical dots — the family reunion with one opinion
export const Reunion04: React.FC<{ t: number; b: number[] }> = ({ t, b: [bNot, bPop, bFam, bReu, bOne, bOp] }) => {
  const N = 110; const g = rp(t, bFam - 0.3, 1.0, EIO); const R = rng(77); const one = rp(t, bOne, 0.5);
  const cx = 820, cy = 450, rr = 230;
  const pts = Array.from({ length: N }, (_, i) => { const a0 = R() * Math.PI * 2, r0 = 120 + R() * 300; const a1 = (i / N) * Math.PI * 2 + t * 0.15; return [P(cx, cy, r0, a0 + t * 0.2 * (i % 2 ? 1 : -1)), P(cx, cy, rr, a1)] as const; });
  return <Svg>
    <TickRing x={cx} y={cy} r={rr + 70} t={t} n={90} major={9} c={W(0.22)} spin={-3} />
    {pts.map(([p0, p1], i) => { const x = lerp(p0[0], p1[0], g), y = lerp(p0[1], p1[1], g); const col = lerp(0, 1, one) > 0.5 ? LILAC : ELITE_COL[i % 6];
      return <circle key={i} cx={x} cy={y} r={4.2} fill={col} opacity={0.9} />; })}
    {/* speech tail */}
    {g > 0 && dr(`M${cx - 120},${cy + rr - 34} L${cx - 220},${cy + rr + 90} L${cx - 40},${cy + rr - 6}`, g, W(0.85), 2.4)}
    <g opacity={one}><Big x={cx} y={cy + 50} s="1" size={160} c={LILAC} /></g>
    {t >= bOne && <Rings x={cx} y={cy} t={t} at={bOne} c={LILAC} R={260} n={2} />}
    {/* pills on the right */}
    <PillAt t={t} at={0} x={1480} y={300} s="population" size={36} />
    <Strike x0={1330} y0={302} x1={1630} y1={296} e={rp(t, bPop, 0.35)} sw={5} />
    <PillAt t={t} at={bReu} x={1480} y={430} s="family reunion" size={36} bg={GOLD} />
    <PillAt t={t} at={bOp} x={1480} y={560} s="1 opinion" size={36} bg={LILAC} />
    <g opacity={rp(t, bNot, 0.3) * (1 - rp(t, bReu, 0.3))}><Lb x={1480} y={390} s="≠" size={80} c={NEG} /></g>
  </Svg>;
};

/** THE MAP — MAP-Elites lattice (schematic: no counts, no values). nx × ny cells centred at (x,y), cell size cw. draw = grid draw-on; fill = staggered
 *  elite reveal 0..1; ring = elite rings 0..1; morph = elites become different shapes 0..1; sides = 4 side-label reveals [bottom, left, top, right]. */
export const MapLattice: React.FC<{ t: number; x: number; y: number; nx?: number; ny?: number; cw?: number; draw: number; fill?: number; ring?: number; morph?: number; sides?: number[]; o?: number; labels?: boolean; glow?: number }> =
  ({ t, x, y, nx = 8, ny = 5, cw = 96, draw, fill = 0, ring = 0, morph = 0, sides = [0, 0, 0, 0], o = 1, labels = true, glow = 0 }) => {
  const w = nx * cw, h = ny * cw, x0 = x - w / 2, y0 = y - h / 2; const R = rng(515);
  const cells = Array.from({ length: nx * ny }, (_, i) => ({ i, cx: x0 + ((i % nx) + 0.5) * cw, cy: y0 + (Math.floor(i / nx) + 0.5) * cw, d: R(), jx: R() - 0.5, jy: R() - 0.5 }));
  const SL = ["market", "direction", "holding time", "activity"];
  const side = (k: number) => { const e = sides[k] ?? 0; if (e <= 0) return null;
    const pos = [[x, y0 + h + 52, 0], [x0 - 52, y, -90], [x, y0 - 52, 0], [x0 + w + 52, y, 90]][k];
    const ln = [`M${x0},${y0 + h} H${x0 + w}`, `M${x0},${y0 + h} V${y0}`, `M${x0},${y0} H${x0 + w}`, `M${x0 + w},${y0} V${y0 + h}`][k];
    return <g key={k}><Glow d={ln} c={TEAL} sw={2.4} e={e} />{labels && <g opacity={rp(e, 0.3, 0.5)} transform={`translate(${pos[0]},${pos[1]}) rotate(${pos[2]})`}><Pill x={0} y={0} s={SL[k]} size={30} bg={TEAL} /></g>}</g>; };
  return <g opacity={o}>
    {Array.from({ length: nx + 1 }, (_, i) => dr(`M${x0 + i * cw},${y0} V${y0 + h}`, c01(draw * 1.4 - i * 0.04), TEAL, 1, { key: `v${i}`, strokeOpacity: 0.45 } as React.SVGProps<SVGPathElement>))}
    {Array.from({ length: ny + 1 }, (_, j) => dr(`M${x0},${y0 + j * cw} H${x0 + w}`, c01(draw * 1.4 - j * 0.06), TEAL, 1, { key: `h${j}`, strokeOpacity: 0.45 } as React.SVGProps<SVGPathElement>))}
    {/* blueprint micro-ticks on the grid nodes */}
    {draw > 0.6 && cells.map((c) => <circle key={`n${c.i}`} cx={c.cx - cw / 2} cy={c.cy - cw / 2} r={1.8} fill={TEAL} opacity={0.6 + 0.3 * Math.sin(t * 2 + c.i)} />)}
    {cells.map((c) => { const k = (c.i % nx + Math.floor(c.i / nx)) / (nx + ny); const e = c01((fill * 1.25 - k) * 5); if (e <= 0) return null;
      const col = ELITE_COL[(c.i * 7) % 6]; const px = c.cx + c.jx * cw * 0.35 + 3 * Math.sin(t * 1.7 + c.i), py = c.cy + c.jy * cw * 0.35 + 3 * Math.cos(t * 1.5 + c.i);
      const sides_ = 3 + (c.i % 4); const rr = 9 + 4 * glow * (0.5 + 0.5 * Math.sin(t * 3 + c.i));
      const poly = path(Array.from({ length: sides_ + 1 }, (_, q) => { const a = (q / sides_) * Math.PI * 2 - Math.PI / 2 + t * 0.6; return [px + Math.cos(a) * rr * 1.4, py + Math.sin(a) * rr * 1.4] as const; }));
      return <g key={c.i} opacity={e}>
        <circle cx={px} cy={py} r={rr * e * (1 - morph)} fill={col} />
        {morph > 0 && <path d={poly} fill={col} fillOpacity={0.25} stroke={col} strokeWidth={2.2} opacity={morph} />}
        {ring > 0 && <circle cx={px} cy={py} r={rr + 9} fill="none" stroke={GOLD} strokeWidth={1.6} opacity={ring * (0.6 + 0.4 * Math.sin(t * 2.5 + c.i))} />}
      </g>; })}
    {[0, 1, 2, 3].map(side)}
  </g>;
};

// ── me/mc · v2 swaps the knockout (a tournament bracket, struck coral) for MAP-Elites (lattice blooms); Mouret · Clune 2015 card
export const Swap04: React.FC<{ t: number; b: number[] }> = ({ t, b: [bTwo, bKo, bMap, bMc, b2015] }) => {
  const bx = 160, by = 220, bw = 560, bh = 380; const lv = [8, 4, 2, 1]; const de = rp(t, 0, 1.2, EIO); const ko = rp(t, bKo, 0.4); const mp = rp(t, bMap, 0.9, EIO);
  const down = rp(t, bMc, 0.7, EZ); const lift = lerp(0, -40, down);
  const lines: string[] = []; lv.forEach((n, L) => { if (L === 3) return; for (let i = 0; i < n; i += 2) { const x = bx + L * (bw / 3), x1 = bx + (L + 1) * (bw / 3);
    const ya = by + ((i + 0.5) / n) * bh, yb = by + ((i + 1.5) / n) * bh, ym = (ya + yb) / 2; lines.push(`M${x},${ya} H${(x + x1) / 2} V${yb} M${x},${yb} H${(x + x1) / 2} M${(x + x1) / 2},${ym} H${x1}`); } });
  const kc = ko > 0 ? NEG : W(0.8);
  return <Svg>
    <g transform={`translate(0,${lift})`}>
      {lines.map((d, i) => <g key={i}>{dr(d, c01(de * 1.4 - i * 0.05), kc, 2)}</g>)}
      {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={bx - 14} cy={by + ((i + 0.5) / 8) * bh} r={6} fill={ELITE_COL[i % 6]} opacity={de * (ko > 0 ? 0.35 : 1)} />)}
      <circle cx={bx + bw + 14} cy={by + bh / 2} r={9} fill={GOLD} opacity={de} />
      <PillAt t={t} at={0.1} x={bx + bw / 2} y={by - 50} s="knockout" size={32} />
      {ko > 0 && <g transform={`translate(${shake(t, bKo, 10)},0)`}><Strike x0={bx - 30} y0={by + bh + 20} x1={bx + bw + 30} y1={by - 20} e={ko} sw={5} /></g>}
      <g opacity={mp}>
        <MapLattice t={t} x={1360} y={by + bh / 2} nx={6} ny={4} cw={86} draw={mp} fill={rp(t, bMap + 0.3, 1.2)} labels={false} />
        <Big x={1360} y={by - 40} s="MAP-Elites" size={70} c={TEAL} />
      </g>
      {t >= bMap && <Rings x={1360} y={by + bh / 2} t={t} at={bMap} c={TEAL} R={320} n={2} />}
      {/* swap arrow */}
      {mp > 0 && <Glow d={`M${bx + bw + 60},${by + bh / 2} C${900},${by + bh / 2 - 80} ${980},${by + bh / 2 - 80} ${1080},${by + bh / 2}`} c={TEAL} sw={2.4} e={mp} />}
    </g>
    <PillAt t={t} at={bTwo} x={960} y={120} s="v2 · design" size={30} bg={TEAL} />
    <PaperCard x={960} y={735} t={t} e={rp(t, bMc, 0.9)} who={EXT.mapel.who} year={t >= b2015 ? EXT.mapel.year : ""} caption={EXT.mapel.what} ctx={EXT.mapel.ctx} col={TEAL} w={600} />
    {t >= b2015 && <Rings x={710} y={650} t={t} at={b2015} c={TEAL} R={140} n={2} />}
  </Svg>;
};

// ── grid/cell/div · draw the map: 4 labelled sides on their words; every cell keeps its own best bot (staggered elites, gold rings on "best");
//    their words on a card (quote ≤ 6 words, 2 lines); elites shimmer on "diversity", glow on "high-performing", become different shapes on "qualitatively different"
export const Grid04: React.FC<{ t: number; b: number[] }> = ({ t, b: [bMap, bMkt, bDir, bHold, bOften, bEvery, bCell, bBest, bBot, bDiv, bDiversity, bHigh, bQual, bDiff, bSol] }) => {
  const gx = 800, gy = 450; const sh = rp(t, bDiv, 0.9, EZ);
  return <Svg>
    <Orbit t={t} x={gx} y={gy} r={520} n={60} c={TEAL} o={0.35} />
    <MapLattice t={t} x={lerp(960, gx, sh)} y={gy} nx={8} ny={5} cw={lerp(104, 96, sh)} draw={rp(t, 0, bMap + 0.6, EIO)} fill={rp(t, bEvery, bBot - bEvery + 0.3, EIO)} ring={rp(t, bBest, 0.5)}
      morph={rp(t, bQual, 0.9, EZ)} glow={rp(t, bHigh, 0.5)} sides={[rp(t, bMkt, 0.6), rp(t, bDir, 0.6), rp(t, bHold, 0.6), rp(t, bOften, 0.6)]} />
    {t >= bCell && <Rings x={lerp(960, gx, sh)} y={gy} t={t} at={bCell} c={POS} R={360} n={2} />}
    {t >= bDiversity && <Rings x={gx} y={gy} t={t} at={bDiversity} c={GOLD} R={420} n={2} />}
    {/* legend before the quote */}
    <g opacity={win(t, bBest, bDiv)}><PillAt t={t} at={bBest} x={1600} y={180} s="1 cell · 1 best bot" size={30} bg={GOLD} /></g>
    {/* quote card */}
    {sh > 0 && <g opacity={sh} transform={`translate(${lerp(1640, 1560, sh)},${gy})`}>
      <rect x={-250} y={-200} width={500} height={400} rx={18} fill="rgba(4,9,13,0.55)" stroke={W(0.55)} strokeWidth={1.6} />
      <path d="M-232,-200 H232" stroke={TEAL} strokeWidth={2.5} />
      <Lb x={-220} y={-145} s={EXT.mapel.who} size={28} c={W(0.82)} a="start" />
      <Lb x={-220} y={-108} s={String(EXT.mapel.year)} size={26} c={W(0.5)} a="start" />
      <text x={-220} y={-20} fill={C.peach} fontSize={90} fontWeight={300} fontFamily="Georgia, serif" opacity={0.7}>“</text>
      <g opacity={rp(t, bHigh, 0.4)}><Lb x={-220} y={20} s="high-performing, yet" size={36} c="#fff" a="start" /></g>
      <g opacity={rp(t, bQual, 0.4)}><Lb x={-220} y={72} s="qualitatively" size={36} c={TEAL} a="start" /></g>
      <g opacity={rp(t, bDiff, 0.4)}><Lb x={-220} y={124} s="different solutions”" size={36} c={TEAL} a="start" /></g>
      <g opacity={rp(t, bDiversity, 0.4)}><Pill x={0} y={170} s="their words" size={26} /></g>
    </g>}
    {t >= bSol && <Rings x={1560} y={gy} t={t} at={bSol} c={TEAL} R={300} n={2} />}
  </Svg>;
};

/** circular maze geometry: ring radii + gap angles (deterministic); used by Novelty04 and NoEv04 */
const MZ = { r: [70, 120, 170, 220, 270], gap: [2.6, 0.9, 4.1, 1.9, 5.2], gw: 0.22 };
export const Maze: React.FC<{ t: number; x: number; y: number; s?: number; e: number; nov?: number; goal?: number; spin?: number; o?: number }> = ({ t, x, y, s = 1, e, nov = 0, goal = 0, spin = 0, o = 1 }) => {
  const rings = MZ.r.map((r, k) => path(arcPts(0, 0, r, MZ.gap[k] + MZ.gw, MZ.gap[k] + Math.PI * 2 - MZ.gw, 64)));
  // novelty path: from outside through each gap, travelling along the corridors, to the centre
  const pts: (readonly [number, number])[] = []; let a = MZ.gap[4]; pts.push(P(0, 0, 320, a));
  for (let k = 4; k >= 0; k--) { const mid = k > 0 ? (MZ.r[k] + MZ.r[k - 1]) / 2 : 30; pts.push(P(0, 0, mid, a)); if (k > 0) { const a1 = MZ.gap[k - 1] + (MZ.gap[k - 1] > a ? 0 : Math.PI * 2); arcPts(0, 0, mid, a, a1, 30).forEach((p) => pts.push(p)); a = MZ.gap[k - 1]; } }
  pts.push([0, 0]);
  // greedy goal path: enters the first gap, then heads straight for the centre and hits the next wall
  const ag = MZ.gap[4]; const gpts = [P(0, 0, 320, ag), P(0, 0, MZ.r[3] + 6, ag)]; const [hx, hy] = gpts[1];
  return <g transform={`translate(${x},${y}) scale(${s}) rotate(${spin})`} opacity={o}>
    {rings.map((d, k) => <g key={k}>{dr(d, c01(e * 1.5 - k * 0.1), W(0.75), 2)}</g>)}
    <circle r={14} fill={GOLD} opacity={e} />
    <circle r={24 + 3 * Math.sin(t * 3)} fill="none" stroke={GOLD} strokeWidth={1.5} opacity={e * 0.7} />
    {goal > 0 && <><Glow d={path(gpts)} c={NEG} sw={2.6} e={goal} />{goal >= 1 && <g transform={`translate(${hx},${hy})`}><path d="M-12,-12 L12,12 M12,-12 L-12,12" stroke={NEG} strokeWidth={4} strokeLinecap="round" /></g>}</>}
    {nov > 0 && <Glow d={path(pts)} c={POS} sw={2.6} e={nov} />}
  </g>;
};

// ── ls/maze · Lehman · Stanley 2011 card (novelty search); circular maze: the greedy goal path hits a wall (✕), the novelty path reaches the centre
export const Novelty04: React.FC<{ t: number; b: number[] }> = ({ t, b: [bStan, bFur, bMazes, bWalk, bRob, bNov, bBeat, bGoal] }) => {
  const mx = 1330, my = 450;
  return <Svg>
    <TickRing x={mx} y={my} r={330} t={t} n={120} major={10} c={W(0.25)} spin={-3} e={rp(t, bFur, 0.8)} />
    <Maze t={t} x={mx} y={my} e={rp(t, bFur, 1.0, EIO)} nov={rp(t, bNov, bBeat - bNov + 0.6, EIO)} goal={rp(t, bGoal - 0.5, 0.6, EIO)} />
    <PaperCard x={500} y={300} t={t} e={rp(t, 0, 0.9)} who={EXT.novel.who} year={t >= bStan ? EXT.novel.year : ""} caption={EXT.novel.what} ctx={EXT.novel.ctx} col={POS} w={560} />
    <PillAt t={t} at={bMazes} x={330} y={560} s="mazes" size={32} />
    <PillAt t={t} at={bWalk} x={560} y={560} s="walking robots" size={32} />
    {/* gait: two phase-shifted pendulum legs */}
    {t >= bWalk && <g transform="translate(560,660)" opacity={rp(t, bWalk, 0.4)}>{[0, 1].map((k) => { const a = 0.45 * Math.sin(t * 5 + k * Math.PI); return <line key={k} x1={0} y1={0} x2={Math.sin(a) * 80} y2={Math.cos(a) * 80} stroke={k ? TEAL : W(0.85)} strokeWidth={2.4} strokeLinecap="round" />; })}<circle r={8} fill="none" stroke={W(0.85)} strokeWidth={2} /></g>}
    {t >= bRob && <Rings x={560} y={660} t={t} at={bRob} c={TEAL} R={120} n={1} />}
    <g opacity={rp(t, bBeat, 0.4)}><Big x={500} y={830} s="novelty > goal" size={64} c={POS} /></g>
    {t >= bBeat && <Rings x={mx} y={my} t={t} at={bBeat} c={POS} R={360} n={2} />}
    <PillAt t={t} at={bNov} x={mx - 230} y={830} s="novelty" size={30} bg={POS} />
    <PillAt t={t} at={bGoal} x={mx + 230} y={830} s="goal" size={30} bg={NEG} />
  </Svg>;
};

// ── but/robots/none · counter-evidence (tapestop: motion slows): mazes ≠ markets; coral empty card "no peer-reviewed trading study"; an empty arrow slot "?"
export const NoEv04: React.FC<{ t: number; b: number[] }> = ({ t, b: [bEvid, bSay, bMazes, bArent, bMkts, bNone, bPeer, bStudy, bLifts, bRet] }) => {
  const slow = 1 - 0.85 * rp(t, 0, 0.8, EIO); const tt = t * slow; const up = rp(t, bNone, 0.8, EZ);
  const R = rng(9); const wig = Array.from({ length: 61 }, (_, i) => [lerp(-150, 150, i / 60), (R() - 0.5) * 60 * Math.sin(Math.PI * i / 60) + 20 * Math.sin(i * 0.4 + t)] as const);
  return <Svg>
    <g transform={`translate(0,${lerp(0, -200, up)}) `} opacity={lerp(1, 0.5, up)}>
      <Maze t={tt} x={520} y={440} s={0.55} e={rp(t, 0, 0.6)} nov={1} spin={tt * 8} />
      <PillAt t={t} at={bMazes} x={520} y={650} s="mazes" size={32} />
      <g opacity={rp(t, bArent, 0.3)}><PopAt t={t} at={bArent} x={960} y={470}><Big x={0} y={0} s="≠" size={150} c={NEG} /></PopAt></g>
      <g opacity={rp(t, bMkts - 0.3, 0.5)}>
        <circle cx={1400} cy={440} r={170} fill="none" stroke={W(0.4)} strokeDasharray="3 6" />
        <path d={path(wig.map(([x, y]) => [1400 + x, 440 + y] as const))} fill="none" stroke="#fff" strokeWidth={2.2} />
      </g>
      <PillAt t={t} at={bMkts} x={1400} y={650} s="markets" size={32} />
    </g>
    <PillAt t={t} at={bEvid} out={bNone} x={960} y={110} s="the evidence" size={32} />
    {/* coral empty card */}
    {up > 0 && <g opacity={up} transform={`translate(960,${lerp(760, 690, up)})`}>
      <rect x={-380} y={-150} width={760} height={300} rx={18} fill="rgba(4,9,13,0.55)" stroke={NEG} strokeWidth={2} />
      <path d="M-360,-150 H360" stroke={NEG} strokeWidth={3} />
      <rect x={-340} y={-110} width={210} height={150} rx={12} fill="none" stroke={W(0.5)} strokeWidth={1.6} strokeDasharray="8 8" />
      <g opacity={rp(t, bLifts, 0.4)}><path d="M-235,10 V-70 M-262,-44 L-235,-72 L-208,-44" fill="none" stroke={W(0.6)} strokeWidth={2.4} strokeDasharray="6 6" strokeLinecap="round" /></g>
      <g opacity={rp(t, bRet, 0.4)}><Lb x={-180} y={-60} s="?" size={60} c={NEG} /></g>
      <g opacity={rp(t, bNone + 0.2, 0.4)}><Lb x={-90} y={-60} s="no" size={64} c={NEG} a="start" w={300} /></g>
      <g opacity={rp(t, bPeer, 0.4)}><Lb x={-90} y={0} s="peer-reviewed" size={40} c="#fff" a="start" /></g>
      <g opacity={rp(t, bStudy, 0.4)}><Lb x={-90} y={50} s="trading study" size={40} c="#fff" a="start" /></g>
      <g opacity={rp(t, bLifts, 0.4)}><Pill x={0} y={110} s="trading returns" size={28} bg={NEG} /></g>
    </g>}
    {t >= bNone && <Rings x={960} y={690} t={t} at={bNone} c={NEG} R={420} n={2} />}
    {/* magnifier scanning for evidence */}
    {(() => { const e = win(t, bEvid - 0.3, bNone); if (e <= 0) return null; const mx = 960 + 380 * Math.sin(tt * 0.9), my = 250;
      return <g opacity={e}><circle cx={mx} cy={my} r={54} fill="none" stroke={W(0.85)} strokeWidth={2.4} /><line x1={mx + 38} y1={my + 38} x2={mx + 80} y2={my + 80} stroke={W(0.85)} strokeWidth={4} strokeLinecap="round" />
        {t >= bSay && <Lb x={mx} y={my + 16} s="?" size={50} c={NEG} />}</g>; })()}
  </Svg>;
};

// ── cost · trend year: a field of identical arrows (all one way, dimmed pill); the diverse lattice's off-trend elites dim coral → "may cost"
export const Cost04: React.FC<{ t: number; b: number[] }> = ({ t, b: [bTrend, bDiv, bCost] }) => {
  const tr = rp(t, bTrend, 0.7, EZ); const cs = rp(t, bCost, 0.6);
  return <Svg>
    {Array.from({ length: 48 }, (_, i) => { const x = 160 + (i % 8) * 70, y = 260 + Math.floor(i / 8) * 70 + 6 * Math.sin(t * 2 + i); const a = lerp((i * 47) % 360, -35, tr);
      return <g key={i} transform={`translate(${x + ((t * 30 + i * 9) % 20)},${y}) rotate(${a})`} opacity={0.5 + 0.5 * tr}><path d="M-16,0 H16 M8,-7 L16,0 L8,7" fill="none" stroke={tr > 0.5 ? POS : W(0.6)} strokeWidth={2} strokeLinecap="round" /></g>; })}
    <PillAt t={t} at={bTrend} x={400} y={150} s="trend year" size={34} o={0.55} />
    <MapLattice t={t} x={1320} y={460} nx={6} ny={5} cw={92} draw={1} fill={1} morph={1} sides={[1, 1, 1, 1]} labels={false} o={1 - 0.55 * cs} glow={rp(t, bDiv, 0.4)} />
    {cs > 0 && Array.from({ length: 30 }, (_, i) => { if (i % 3 === 0) return null; const x = 1320 - 276 + ((i % 6) + 0.5) * 92, y = 460 - 230 + (Math.floor(i / 6) + 0.5) * 92;
      return <circle key={i} cx={x} cy={y} r={34} fill="none" stroke={NEG} strokeWidth={1.6} opacity={cs * 0.7} strokeDasharray="3 5" />; })}
    <PillAt t={t} at={bDiv} x={1320} y={150} s="diversity" size={34} bg={TEAL} />
    <PillAt t={t} at={bCost} x={1320} y={800} s="may cost" size={36} bg={NEG} />
    {t >= bCost && <Rings x={1320} y={460} t={t} at={bCost} c={NEG} R={360} n={2} />}
  </Svg>;
};

// ── hook/hook2 · options: every cell's elite pops; RISER ends on hook2 → "?" and each cell blinks a small "?" on "real"
export const Hook04: React.FC<{ t: number; b: number[] }> = ({ t, b: [bOpt, bHow, bReal] }) => {
  const sh = rp(t, bHow, 0.7, EZ);
  return <Svg>
    <MapLattice t={t} x={lerp(960, 640, sh)} y={460} nx={8} ny={5} cw={lerp(104, 84, sh)} draw={1} fill={1} morph={1} ring={rp(t, bOpt, 0.4)} glow={1} sides={[1, 1, 1, 1]} labels={false} />
    {t >= bOpt && <Rings x={lerp(960, 640, sh)} y={460} t={t} at={bOpt} c={GOLD} R={420} n={2} />}
    <PillAt t={t} at={bOpt} out={bHow} x={960} y={790} s="options" size={36} bg={GOLD} />
    {t >= bReal && Array.from({ length: 40 }, (_, i) => { const x = 640 - 336 + ((i % 8) + 0.5) * 84, y = 460 - 210 + (Math.floor(i / 8) + 0.5) * 84; const bl = Math.sin(t * 6 + i * 1.3) > 0.3;
      return <text key={i} x={x} y={y + 12} textAnchor="middle" fill={C.peach} fontSize={34} opacity={bl ? 0.9 : 0.2}>?</text>; })}
    {t >= bHow && <QMark t={t} x={1460} y={440} size={340} at={bHow} fs={false} />}
    <PillAt t={t} at={bReal} x={1460} y={800} s="real?" size={34} />
  </Svg>;
};
