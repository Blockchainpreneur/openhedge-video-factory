// LEGENDS v1 · 07_winners — the winners: Druckenmiller 24% (8.4× vs 3.6×, 1% luck), Singer 20.2%, Wood 19.2% ("remember"), Burry 29%
// (10.6× vs 3.1×, 1 in 200) → the GameStop story on a log price axis ($4.63 → $45.94 = 9.9×) → lazy copier vs Burry → "copy the winners?"
// Also exports helpers reused by figs/08 and figs/09: HBars, Lattice, Node, Zs, fmt1.
import React from "react";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, Strike } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, POS, NEG, C, Legends25, legendPos, Coin, IndexLine, Receipt, growth } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";

export const IX = (n: string) => SRC.names.indexOf(n as (typeof SRC.names)[number]);
/** Overshoot (back-out) 0→1 with a ~8 % overshoot; for spring-like entrances. */
export const ov = (t: number, at: number, d = 0.55) => { const u = c01((t - at) / d); const k = 1.9; return u <= 0 ? 0 : 1 + (k + 1) * Math.pow(u - 1, 3) + k * Math.pow(u - 1, 2); };
/** Spring-pop wrapper: children scale from 0.6 with overshoot around (x,y), fade in fast; optional exit (out = local s). */
export const PopG: React.FC<{ t: number; at: number; x: number; y: number; out?: number; d?: number; children: React.ReactNode }> = ({ t, at, x, y, out, d = 0.55, children }) => {
  if (t < at) return null; const s = ov(t, at, d); const ex = out === undefined ? 0 : rp(t, out, 0.35, EIO); const k = lerp(0.6, 1, s) * (1 - 0.3 * ex); const bob = Math.sin((t - at) * 1.7 + x * 0.01) * 2;
  return <g opacity={c01((t - at) / 0.15) * (1 - ex)} transform={`translate(${x},${y + bob}) scale(${k}) translate(${-x},${-y})`}>{children}</g>; };
export const fmt1 = (v: number, d = 1) => v.toFixed(d);

/** Horizontal %/yr bars with STRING value labels (so "24%" stays "24%"). rows: l label, s printed value, v length. */
export const HBars: React.FC<{ t: number; rows: { l: string; v: number; s: string; c?: string; sub?: string }[]; land: number[]; x?: number; y?: number; gap?: number; scale?: number;
  ref?: { v: number; l: string; at?: number }; hl?: number; size?: number; lsize?: number }> = ({ t, rows, land, x = 600, y = 440, gap = 140, scale = 32, ref, hl = -1, size = 60, lsize = 36 }) => <g>
  <line x1={x} x2={x} y1={y - 70} y2={y + gap * (rows.length - 1) + 50} stroke={W(0.5)} strokeWidth={1.5} />
  {ref && <g opacity={rp(t, ref.at ?? 0, 0.5)}><line x1={x + ref.v * scale} x2={x + ref.v * scale} y1={y - 80} y2={y + gap * (rows.length - 1) + 60} stroke={W(0.75)} strokeWidth={2} strokeDasharray="6 8" />
    <Lb x={x + ref.v * scale} y={y - 96} s={ref.l} size={28} c={W(0.85)} /></g>}
  {rows.map((r, i) => { const e = rp(t, land[i] ?? 0, 0.7, EZ); const c = r.c ?? (ref ? (r.v >= ref.v ? POS : NEG) : r.v >= 0 ? POS : NEG); const yy = y + i * gap; const L = r.v * scale * e;
    const op = hl < 0 || hl === i ? 1 : 0.42; const dec = r.s.includes(".") ? 1 : 0; const done = t >= (land[i] ?? 0) + 0.7;
    return <g key={i} opacity={c01(e * 3) * op}>
      <Lb x={x - 28} y={yy + (r.sub ? 2 : 12)} s={r.l} size={lsize} c={W(0.92)} a="end" />
      {r.sub && <Lb x={x - 28} y={yy + 38} s={r.sub} size={28} c={W(0.5)} a="end" />}
      <rect x={L < 0 ? x + L : x} y={yy - 20} width={Math.abs(L)} height={40} rx={4} fill={c} fillOpacity={0.14} stroke={c} strokeWidth={i === hl ? 3 : 2} />
      <Lb x={L < 0 ? x + L - 22 : x + L + 22} y={yy + 20} s={done ? r.s : `${r.v * e < 0 ? "−" : ""}${Math.abs(r.v * e).toFixed(dec)}%`} size={size} c={c} a={L < 0 ? "end" : "start"} w={400} />
    </g>; })}
</g>;

/** 20×10 lattice of dots (random copies). `lit` indices light in `litC` from `litAt`; others dim after it. Gentle breathing. */
export const Lattice: React.FC<{ t: number; x: number; y: number; cols?: number; rows?: number; gap?: number; lit: number[]; litC: string; litAt: number; e?: number; r?: number }> =
  ({ t, x, y, cols = 20, rows = 10, gap = 38, lit, litC, litAt, e = 1, r = 6 }) => { const L = rp(t, litAt, 0.5); const R = rng(7);
  return <g>{Array.from({ length: cols * rows }, (_, i) => { const cx = x + (i % cols - (cols - 1) / 2) * gap, cy = y + (Math.floor(i / cols) - (rows - 1) / 2) * gap; const ph = R() * 6.28;
    const ap = c01(e * 1.5 - (i / (cols * rows)) * 0.5); if (ap <= 0) return null; const on = lit.includes(i);
    const dx = Math.sin(t * 1.3 + ph) * 2.2, dy = Math.cos(t * 1.1 + ph) * 2.2;
    return <g key={i} opacity={ap}>
      <circle cx={cx + dx} cy={cy + dy} r={on ? lerp(r, r * 1.7, L) : r} fill={on && L > 0 ? litC : "#fff"} opacity={on ? 1 : lerp(0.55, 0.22, L)} />
      {on && L > 0 && [0, 1].map((j) => { const p = ((t - litAt) * 0.8 + j / 2) % 1; return <circle key={j} cx={cx + dx} cy={cy + dy} r={14 + p * 40} fill="none" stroke={litC} strokeOpacity={0.5 * (1 - p) * L} strokeWidth={1.5} />; })}
    </g>; })}</g>; };

/** Small tick-ring node (a single legend / copier), same look as a Legends25 node. */
export const Node: React.FC<{ t: number; x: number; y: number; r?: number; c?: string; o?: number; dashed?: boolean; pulse?: boolean }> = ({ t, x, y, r = 26, c = POS, o = 1, dashed, pulse = true }) => <g opacity={o}>
  {pulse && [0, 1].map((j) => { const ph = (t * 0.7 + j / 2) % 1; return <circle key={j} cx={x} cy={y} r={r + 8 + ph * 40} fill="none" stroke={c} strokeOpacity={0.4 * (1 - ph)} strokeWidth={1.5} />; })}
  <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.75)" stroke={c} strokeWidth={2.6} strokeDasharray={dashed ? "4 6" : undefined} />
  {!dashed && <circle cx={x} cy={y} r={6} fill={c} />}
  {Array.from({ length: 8 }, (_, k) => { const a = (k / 8) * Math.PI * 2 + t * 0.8; return <line key={k} x1={x + Math.cos(a) * (r + 3)} y1={y + Math.sin(a) * (r + 3)} x2={x + Math.cos(a) * (r + 9)} y2={y + Math.sin(a) * (r + 9)} stroke={c} strokeOpacity={0.5} strokeWidth={1} />; })}
</g>;

/** Floating "Z z z" (asleep). */
export const Zs: React.FC<{ t: number; x: number; y: number; e: number; c?: string }> = ({ t, x, y, e, c = W(0.85) }) => e <= 0 ? null : <g opacity={e}>
  {[0, 1, 2].map((k) => { const ph = ((t * 0.5) + k / 3) % 1; return <text key={k} x={x + k * 34 + ph * 30} y={y - k * 40 - ph * 50} fill={c} opacity={1 - ph * 0.8} fontFamily="Geist, sans-serif" fontSize={54 - k * 10} fontWeight={300}>z</text>; })}
</g>;

/** Dark disc so a hero number reads over the field's inner tick ring. */
const Disc = ({ x, y, r }: { x: number; y: number; r: number }) => <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.8)" />;

// ── dru / y24 · field with Druckenmiller lit; badge on the left (HTML, drawn by the act) linked to his node; filings fly from node to centre; 24% counts to "twenty-four".
const FX = 1320, FY = 480, FR = 300;
export const Druck07: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const i = IX("Druckenmiller"); const p = legendPos(i, FX, FY, FR, t); const v = count(t, b[0], b[1] - b[0], SRC.druck); const lk = rp(t, 0.3, 0.9, EIO);
  return <Svg>
    <Legends25 t={t} x={FX} y={FY} R={FR} e={rp(t, 0, 1.0)} hl={i} dim={0.35} col={(k) => (k === i ? POS : undefined)} />
    {dr(`M560,400 Q${(560 + p.x) / 2},${p.y - 120} ${p.x},${p.y}`, lk, POS, 1.6, { strokeOpacity: 0.7 })}
    {t > b[0] - 0.4 && Array.from({ length: 8 }, (_, k) => { const ph = ((t - b[0]) * 0.9 + k / 8) % 1; return <circle key={k} cx={lerp(p.x, FX, ph)} cy={lerp(p.y, FY, ph)} r={4} fill={POS} opacity={0.8 * (1 - ph)} />; })}
    <Disc x={FX} y={FY} r={150} />
    <g opacity={rp(t, b[0] - 0.1, 0.3)} transform={`translate(${FX},${FY + 50}) scale(${t >= b[1] ? 0.9 + 0.1 * slam(t, b[1]) : 1})`}><Big x={0} y={0} s={`${Math.round(v)}%`} size={170} c={t >= b[1] ? POS : "#fff"} /></g>
    <Lb x={FX} y={FY + 100} s="per year" size={30} c={W(0.7)} o={rp(t, b[2], 0.4)} />
    {t >= b[1] && <Rings x={FX} y={FY} t={t} at={b[1]} c={POS} R={260} n={3} />}
  </Svg>;
};

// ── x84/x36 · x106/x31 · log-scale growth of $1: the copy (mint, growth()) vs the index (IndexLine), labelled only with the sourced multiples.
const GX0 = 330, GX1 = 1470, GB = 800, GK = 540; const gy = (v: number) => GB - GK * Math.log10(v);
export const Growth07: React.FC<{ t: number; hero: number; idx: number; b: [number, number, number, number]; tag: string }> = ({ t, hero, idx, b, tag }) => {
  const yH = gy(hero), yI = gy(idx); const pts = growth(GX0, GX1, GB, GB - yH, 80); const eh = rp(t, 0, b[1] + 0.05, EIO); const k = Math.round(80 * eh);
  const hv = count(t, b[0], b[1] - b[0], hero, 1); const ei = rp(t, b[2] - 0.6, b[3] - b[2] + 0.6, EIO); const iv = count(t, b[2], b[3] - b[2], idx, 1); const br = rp(t, b[3], 0.5, EZ);
  return <Svg>
    {[1, 2, 5, 10].map((g) => <g key={g}><line x1={GX0 - 20} x2={GX1 + 20} y1={gy(g)} y2={gy(g)} stroke={W(g === 1 ? 0.3 : 0.1)} strokeDasharray={g === 1 ? undefined : "2 8"} />
      {(g === 1 || g === 10) && <Lb x={GX0 - 36} y={gy(g) + 10} s={`${g}×`} size={28} c={W(0.5)} a="end" />}</g>)}
    {Array.from({ length: SRC.quarters + 1 }, (_, q) => <line key={q} x1={lerp(GX0, GX1, q / SRC.quarters)} x2={lerp(GX0, GX1, q / SRC.quarters)} y1={GB + 10} y2={GB + (q % 4 === 0 ? 26 : 18)} stroke={W(q / SRC.quarters <= eh ? 0.6 : 0.2)} strokeWidth={q % 4 === 0 ? 1.6 : 1} />)}
    <Lb x={GX0} y={GB + 66} s="Q3 2016" size={28} c={W(0.55)} /><Lb x={GX1} y={GB + 66} s="Q2 2026" size={28} c={W(0.55)} />
    <IndexLine t={t} e={ei} x0={GX0} x1={GX1} y={GB} rise={GB - yI} label="S&P 500" end={ei > 0.5 ? `${fmt1(iv)}×` : undefined} />
    <Glow d={path(pts)} c={POS} sw={2.8} e={eh} />
    <circle cx={pts[k][0]} cy={pts[k][1]} r={8} fill={POS} />
    <PopG t={t} at={b[0] - 0.1} x={GX1 + 34} y={yH + 34}><Big x={GX1 + 34} y={yH + 34} s={`${fmt1(hv)}×`} size={104} c={POS} a="start" /></PopG>
    <PopG t={t} at={0.3} x={GX1 - 120} y={yH - 70}><Pill x={GX1 - 120} y={yH - 70} s={tag} size={30} /></PopG>
    {br > 0 && <g opacity={br}><line x1={GX1 + 16} x2={GX1 + 16} y1={yH + 14} y2={lerp(yH + 14, yI - 14, br)} stroke={W(0.5)} strokeWidth={1.5} strokeDasharray="3 5" /></g>}
  </Svg>;
};

// ── luck / notcoin · one200 · 200 random copies; lit ones = random copies that did as well (mint) / beat him (coral). Carry-over multiples top-left.
export const Luck07: React.FC<{ t: number; lit: number[]; litC: string; bLit: number; hero: string; bHero: number; sub: string; who: string; carry: [string, string]; coin?: [number, number, number] }> =
  ({ t, lit, litC, bLit, hero, bHero, sub, who, carry, coin }) => {
  const LX = 1210, LY = 560; const cd = lerp(1, 0.4, rp(t, 1.4, 0.6)); const wx = LX, wy = 250; const lk = rp(t, bLit, 0.7, EIO);
  const pos = (i: number) => [LX + (i % 20 - 9.5) * 38, LY + (Math.floor(i / 20) - 4.5) * 38];
  return <Svg>
    <g opacity={cd}><Big x={190} y={190} s={carry[0]} size={64} c={POS} a="start" /><Lb x={380} y={180} s="vs" size={28} c={W(0.5)} /><Big x={430} y={190} s={carry[1]} size={64} c="#fff" a="start" /></g>
    <Lattice t={t} x={LX} y={LY} lit={lit} litC={litC} litAt={bLit} e={rp(t, 0, 1.1)} />
    <Lb x={LX} y={LY + 240} s="200 random copies" size={30} c={W(0.7)} o={rp(t, 0.4, 0.5)} />
    <Node t={t} x={wx} y={wy} r={30} c={POS} />
    <Lb x={wx + 56} y={wy + 11} s={who} size={34} c="#fff" a="start" />
    {lit.map((i) => { const [x, y] = pos(i); return <g key={i}>{dr(`M${wx},${wy + 30} L${x},${y}`, lk, litC, 1.6, { strokeOpacity: 0.75 })}</g>; })}
    <g opacity={rp(t, bHero - 0.1, 0.3)} transform={`translate(400,520) scale(${t >= bHero ? 0.9 + 0.1 * slam(t, bHero) : 1})`}><Big x={0} y={0} s={hero} size={hero.length > 3 ? 130 : 180} c={litC} /></g>
    <Lb x={400} y={590} s={sub} size={32} c={W(0.8)} o={rp(t, bHero + 0.3, 0.4)} />
    {coin && <g opacity={rp(t, coin[0], 0.4)}>
      <Coin t={t} x={400} y={790} r={82} land={coin[1]} c={NEG} e={rp(t, coin[0], 0.5)} />
      <Strike x0={300} y0={890} x1={500} y1={690} e={rp(t, coin[2], 0.3, EIO)} c={POS} sw={6} />
    </g>}
    {coin && t >= coin[2] && <Rings x={400} y={790} t={t} at={coin[2]} c={POS} R={200} n={2} />}
  </Svg>;
};

// ── sin / woo / rem · bars Druckenmiller 24% (dim) / Singer 20.2% / Wood 19.2% vs dashed S&P 13.7%; links from the field nodes; gold "remember" ring on 19.2%.
const PX = 600, PY = 450, PG = 150, PS = 32, SF = { x: 1680, y: 250, R: 140 };
export const Peers07: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const names = ["Druckenmiller", "Singer", "Wood"]; const vals = [SRC.druck, SRC.singer, SRC.wood]; const land = [-1, b[0], b[1]];
  const hl = t >= b[1] ? 2 : t >= b[0] ? 1 : 0; const rem = rp(t, b[2], 0.6, EZ);
  return <Svg>
    <Legends25 t={t} x={SF.x} y={SF.y} R={SF.R} node={11} dim={0.4} hl={IX(names[hl])} col={(k) => (names.map(IX).includes(k) ? POS : undefined)} />
    {names.map((n, j) => { if (t < land[j]) return null; const p = legendPos(IX(n), SF.x, SF.y, SF.R, t); const ex = PX + vals[j] * PS + 8, ey = PY + j * PG;
      return <g key={n}>{dr(`M${p.x},${p.y} Q${p.x - 120},${ey} ${ex + 150},${ey - 26}`, rp(t, land[j], 0.8, EIO), POS, 1.4, { strokeOpacity: j === hl ? 0.7 : 0.2 })}</g>; })}
    <HBars t={t} x={PX} y={PY} gap={PG} scale={PS} hl={hl} land={land} ref={{ v: SRC.spx, l: `S&P 500 ${SRC.spx}%` }}
      rows={[{ l: "Druckenmiller", s: "24%", v: SRC.druck }, { l: "Singer", sub: "Elliott", s: "20.2%", v: SRC.singer }, { l: "Wood", sub: "ARK", s: "19.2%", v: SRC.wood }]} />
    {rem > 0 && (() => { const cx = PX + SRC.wood * PS + 22 + 80, cy = PY + 2 * PG; return <g opacity={rem}>
      <ellipse cx={cx} cy={cy} rx={130 * lerp(1.4, 1, rem)} ry={56 * lerp(1.4, 1, rem)} fill="none" stroke={GOLD} strokeWidth={2.6} strokeDasharray="10 8" strokeDashoffset={-t * 30} />
      <Pill x={cx + 250} y={cy + 8} s="remember" bg={GOLD} size={32} />
      {(() => { const p = legendPos(IX("Wood"), SF.x, SF.y, SF.R, t); return <circle cx={p.x} cy={p.y} r={26 + 4 * Math.sin(t * 4)} fill="none" stroke={GOLD} strokeWidth={2} strokeDasharray="4 5" />; })()}
    </g>; })()}
  </Svg>;
};

// ── bur / y29 · BIG REVEAL: field with Burry lit; rings burst; "best of 25" pill on "best"; 29% counts and lands on "percent".
export const Burry07: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const i = IX("Burry"); const p = legendPos(i, FX, FY, FR, t); const v = count(t, b[1], b[2] - b[1], SRC.burry); const lk = rp(t, 0.2, 0.9, EIO);
  return <Svg>
    <Legends25 t={t} x={FX} y={FY} R={FR} hl={i} dim={0.3} col={(k) => (k === i ? POS : undefined)} />
    <Rings x={p.x} y={p.y} t={t} at={0.05} c={POS} R={420} n={4} /><Rays x={p.x} y={p.y} t={t} at={0.05} c={POS} n={20} r0={60} r1={240} />
    {dr(`M560,380 Q${(560 + p.x) / 2},${p.y - 60} ${p.x},${p.y}`, lk, POS, 1.6, { strokeOpacity: 0.7 })}
    <PopG t={t} at={b[0]} x={400} y={700}><Pill x={400} y={700} s="best of 25" bg={POS} size={34} /></PopG>
    <Disc x={FX} y={FY} r={150} />
    <g opacity={rp(t, b[1] - 0.1, 0.3)} transform={`translate(${FX},${FY + 50}) scale(${t >= b[2] ? 0.9 + 0.1 * slam(t, b[2]) : 1})`}><Big x={0} y={0} s={`${Math.round(v)}%`} size={170} c={t >= b[2] ? POS : "#fff"} /></g>
    <Lb x={FX} y={FY + 100} s="per year" size={30} c={W(0.7)} o={rp(t, b[2], 0.4)} />
    {t >= b[2] && <Rings x={FX} y={FY} t={t} at={b[2]} c={POS} R={260} n={3} />}
  </Svg>;
};

// ── gme → x99 · ONE continuous chart. Log price axis with exactly two gridlines ($4.63, $45.94); time axis 2019–2020 compressed, Aug 2020 → Feb 2021 wide.
// Path = shape only (flat value-stock years → rise → Jan 2021 spike → back down to the sell price on filing day). b = local s of the beats (see L07).
const TX0 = 300, TXA = 780, MPX = 128; // x of Jan 2019, x of Aug 1 2020, px per month after
const tx = (m: number) => m <= 0 ? lerp(TX0, TXA, (m + 19) / 19) : TXA + m * MPX; // m = months since Aug 1 2020 (negative = earlier)
const PB = 720, PK = 300; const py = (p: number) => PB - PK * Math.log10(p / SRC.gme.buy);
const GPATH = (() => { const pts: [number, number][] = [];
  for (let i = 0; i <= 120; i++) { const m = lerp(-19, 6.6, i / 120); let y: number;
    if (m < 0.5) y = PB + 30 * Math.sin(m * 1.3) + (m < -10 ? 10 : 0);
    else if (m < 5) y = lerp(PB, py(SRC.gme.buy * 4.2), Math.pow((m - 0.5) / 4.5, 1.6));
    else if (m < 5.85) y = lerp(py(SRC.gme.buy * 4.2), 190, Math.pow((m - 5) / 0.85, 2.2));
    else y = lerp(190, py(SRC.gme.sell), Math.pow(c01((m - 5.85) / 0.6), 0.6)) + 8 * Math.sin(m * 30) * c01((m - 5.85) * 4) * (1 - c01((m - 6.3) * 4));
    pts.push([tx(m), y]); }
  return pts; })();
const gAt = (m: number) => { const x = tx(m); let k = 0; while (k < GPATH.length - 1 && GPATH[k + 1][0] < x) k++; return k; };
export const Gme07: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  // draw progress in months, keyed to the beats
  const m = t < b.sell ? lerp(-19, 0.5, rp(t, 0.3, b.buy - 0.3, EIO)) : t < b.jan ? lerp(0.5, 5, rp(t, b.sell, 3, EIO)) : t < b.red ? lerp(5, 5.6, rp(t, b.jan, 3, EIO)) : t < b.s4594 ? lerp(5.6, 5.9, rp(t, b.red, b.moon - b.red, EIO)) : lerp(5.9, 6.55, rp(t, b.s4594, b.sold - b.s4594 + 0.2, EIO));
  const k = gAt(m); const tip = GPATH[k]; const buyM = 0.5, sellM = 6.55; const bx = tx(buyM), sx = tx(sellM);
  const q4 = rp(t, b.sells, 0.6, EZ); const lag = rp(t, b.late, b.feb - b.late, EIO); const x99 = rp(t, b.x99, 0.4); const sq = rp(t, b.red, 0.5);
  const push = 1 + 0.035 * rp(t, b.red, 2, EIO);
  return <Svg>
    <g transform={`translate(960,480) scale(${push}) translate(-960,-480)`}>
      {/* axes */}
      <line x1={TX0} x2={1720} y1={850} y2={850} stroke={W(0.35)} strokeWidth={1.4} />
      {[["2019", tx(-19)], ["2020", tx(-7)], ["Aug 2020", tx(0)], ["Jan 2021", tx(5)]].map(([s, x]) => <g key={s as string} opacity={s === "Jan 2021" ? rp(t, b.january, 0.4) : rp(t, s === "Aug 2020" ? b.august : 0.3, 0.4)}>
        <line x1={x as number} x2={x as number} y1={850} y2={866} stroke={W(0.6)} strokeWidth={1.5} /><Lb x={x as number} y={904} s={s as string} size={28} c={s === "Jan 2021" || s === "Aug 2020" ? "#fff" : W(0.55)} /></g>)}
      {/* own band 2019–2020 */}
      <g opacity={rp(t, b.own, 0.6) * (1 - 0.6 * rp(t, b.buy, 0.6))}><rect x={tx(-19)} y={630} width={tx(0) - tx(-19)} height={150} rx={8} fill={POS} fillOpacity={0.05} stroke={POS} strokeOpacity={0.4} strokeDasharray="4 7" />
        {Array.from({ length: 7 }, (_, q) => { const x = lerp(tx(-19) + 40, tx(0) - 40, q / 6); const on = rp(t, b.own + 0.3 + q * 0.35, 0.4);
          return <g key={q} opacity={on}><Receipt t={t} x={x} y={520 - on * 10 + Math.sin(t * 1.5 + q) * 4} s={0.16} e={on} /><line x1={x} x2={x} y1={560} y2={640} stroke={POS} strokeOpacity={0.4} strokeDasharray="2 4" /></g>; })}
        <PopG t={t} at={b.value - 1.6} x={(tx(-19) + tx(0)) / 2} y={600}><Pill x={(tx(-19) + tx(0)) / 2} y={600} s="Burry owns · value stock" size={30} /></PopG></g>
      {/* Q4 2020 sold band */}
      {q4 > 0 && <g opacity={q4}><rect x={tx(2)} y={180} width={(tx(5) - tx(2)) * q4} height={670} fill={NEG} fillOpacity={0.07} stroke={NEG} strokeOpacity={0.45} strokeDasharray="3 6" />
        <Pill x={(tx(2) + tx(5)) / 2} y={160} s="Q4 2020 · Burry sells" bg={NEG} size={30} /></g>}
      {/* price gridlines (sourced levels only) */}
      <g opacity={rp(t, b.four, 0.4)}><line x1={TX0} x2={1720} y1={py(SRC.gme.buy)} y2={py(SRC.gme.buy)} stroke={W(0.4)} strokeDasharray="6 8" /></g>
      <g opacity={rp(t, b.ff, 0.4)}><line x1={TX0} x2={1720} y1={py(SRC.gme.sell)} y2={py(SRC.gme.sell)} stroke={W(0.4)} strokeDasharray="6 8" /></g>
      {/* the price */}
      <Glow d={path(GPATH.slice(0, k + 1))} c="#fff" sw={2.4} />
      <circle cx={tip[0]} cy={tip[1]} r={7} fill="#fff" />
      {t >= b.red && t < b.red + 1.5 && <Rays x={tx(5.85)} y={190} t={t} at={b.moon - 0.1} c={GOLD} n={16} r0={30} r1={140} />}
      {sq > 0 && t < b.s4594 + 1 && <Lb x={tx(5.85) + 40} y={230} s="Jan 2021" size={30} c={GOLD} a="start" o={sq * (1 - rp(t, b.s4594, 0.5))} />}
      {/* Aug 2020 13F receipt dropping onto the line */}
      {t >= b.aug && <g opacity={rp(t, b.aug, 0.4) * (1 - 0.5 * rp(t, b.sell, 0.6))}>
        <Receipt t={t} x={tx(0.4)} y={lerp(160, 300, rp(t, b.aug, 0.7, EZ))} s={0.42} e={rp(t, b.aug, 0.8)} />
        {dr(`M${tx(0.4)},${380} L${bx},${py(SRC.gme.buy) - 18}`, rp(t, b.shows, 0.5), W(0.6), 1.4, { strokeDasharray: "3 6" })}
        <Lb x={tx(0.4) + 70} y={250} s="Aug 2020 13F" size={30} c="#fff" a="start" o={rp(t, b.august, 0.4)} /></g>}
      {/* buy marker */}
      {t >= b.buy && <g><circle cx={bx} cy={py(SRC.gme.buy)} r={16 * rp(t, b.buy, 0.3)} fill={POS} /><Rings x={bx} y={py(SRC.gme.buy)} t={t} at={b.buy} c={POS} R={120} n={2} />
        <Lb x={bx + 26} y={py(SRC.gme.buy) + 66} s={`$${SRC.gme.buy}`} size={56} c={POS} a="start" w={400} o={rp(t, b.four, 0.3)} />
        <Lb x={bx + 20} y={py(SRC.gme.buy) - 70} s="copier buys" size={28} c={W(0.75)} a="end" o={rp(t, b.buys, 0.3)} /></g>}
      {/* filing lag: end of Q4 → Feb 2021 filing */}
      {lag > 0 && <g opacity={c01(lag * 3) * (1 - 0.6 * x99)}>
        <path d={`M${tx(5)},790 L${tx(5)},808 L${lerp(tx(5), tx(6.55), lag)},808 L${lerp(tx(5), tx(6.55), lag)},790`} fill="none" stroke={C.peach} strokeWidth={2.4} />
        <Receipt t={t} x={tx(6.55) - 60} y={640} s={0.34} e={lag} clock={lag} c={C.peach} />
        <Lb x={tx(6.55)} y={904} s="Feb 2021" size={30} c={C.peach} o={rp(t, b.feb, 0.3)} /></g>}
      {/* copier holding through January */}
      {t >= b.jan && t < b.s4594 + 0.5 && <g opacity={rp(t, b.jan, 0.4)}><circle cx={tip[0]} cy={tip[1]} r={20} fill="none" stroke={POS} strokeWidth={2.4} />
        <Pill x={tip[0] - 150} y={tip[1] + 6} s="still holding" bg={POS} size={28} o={rp(t, b.holding, 0.3) * (1 - rp(t, b.red + 0.3, 0.3))} /></g>}
      {/* sell marker */}
      {t >= b.sold && <g><circle cx={sx} cy={py(SRC.gme.sell)} r={16 * rp(t, b.sold, 0.3)} fill={POS} /><Rings x={sx} y={py(SRC.gme.sell)} t={t} at={b.sold} c={POS} R={140} n={3} />
        <Lb x={sx + 24} y={py(SRC.gme.sell) + 56} s="copier sells" size={28} c={W(0.75)} a="start" /></g>}
      <PopG t={t} at={b.ff} x={1400} y={330}><Big x={1400} y={330} s={`$${SRC.gme.sell}`} size={84} c="#fff" a="end" /></PopG>
      {t >= b.ff && dr(`M1410,310 L${sx - 14},${py(SRC.gme.sell) - 8}`, rp(t, b.ff, 0.5, EIO), W(0.6), 1.4, { strokeDasharray: "3 6" })}
    </g>
    {/* 9.9× hero + ratio bracket */}
    {x99 > 0 && <g opacity={x99}>
      <path d={`M1770,${py(SRC.gme.buy)} L1790,${py(SRC.gme.buy)} L1790,${py(SRC.gme.sell)} L1770,${py(SRC.gme.sell)}`} fill="none" stroke={POS} strokeWidth={2.6} />
      <g transform={`translate(560,440) scale(${0.9 + 0.1 * slam(t, b.x99)})`}><Big x={0} y={0} s={`${SRC.gme.x}×`} size={190} c={POS} /></g>
      <Lb x={560} y={505} s="the money" size={32} c={W(0.8)} o={rp(t, b.money, 0.3)} />
      <Rings x={560} y={380} t={t} at={b.x99} c={POS} R={300} n={3} />
    </g>}
  </Svg>;
};

// ── lazy · Burry (magnifier = research, exits before the spike) vs the copier (asleep, rides the squeeze). A shared mini spike links both.
const SPK = Array.from({ length: 81 }, (_, i) => { const u = i / 80; const y = u < 0.55 ? 860 - 60 * Math.pow(u / 0.55, 1.8) : u < 0.78 ? lerp(800, 600, Math.pow((u - 0.55) / 0.23, 2.2)) : lerp(600, 740, Math.pow((u - 0.78) / 0.22, 0.6)); return [lerp(420, 1500, u), y] as [number, number]; });
export const Lazy07: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const [res, early, cop, noth, squ] = b; const bx = 600, cx = 1320, y = 360; const e1 = rp(t, early, 0.5), e3 = rp(t, squ, 0.6, EZ);
  const mg = (t * 0.9) % (Math.PI * 2);
  return <Svg>
    <Glow d={path(SPK)} c={W(0.7)} sw={2} e={rp(t, 0, 1.2, EIO)} o={0.6} />
    {/* Burry: research ring + magnifier */}
    <g opacity={rp(t, 0, 0.4)}><Node t={t} x={bx} y={y} r={110} c={C.peach} pulse={false} />
      <g transform={`translate(${bx + Math.cos(mg) * 16},${y + Math.sin(mg) * 10})`}><circle r={40} fill="none" stroke="#fff" strokeWidth={3} /><line x1={28} y1={28} x2={66} y2={66} stroke="#fff" strokeWidth={6} strokeLinecap="round" /></g>
      <Lb x={bx} y={y - 150} s="Burry" size={40} c="#fff" /></g>
    <PopG t={t} at={res} x={bx} y={y + 160}><Pill x={bx} y={y + 160} s="research" size={32} /></PopG>
    {e1 > 0 && <g opacity={e1}>{dr(`M${SPK[30][0]},${SPK[30][1]} L${bx},${y + 200}`, e1, C.peach, 1.6, { strokeDasharray: "4 6" })}<circle cx={SPK[30][0]} cy={SPK[30][1]} r={10} fill={C.peach} /><Pill x={bx} y={y + 230} s="sold early" bg={C.peach} size={30} /></g>}
    {/* copier: closed eyes + Z z z */}
    <g opacity={rp(t, cop - 0.3, 0.4)}><Node t={t} x={cx} y={y} r={110} c={POS} pulse={e3 > 0} />
      <path d={`M${cx - 50},${y - 6} Q${cx - 30},${y + 10} ${cx - 10},${y - 6} M${cx + 10},${y - 6} Q${cx + 30},${y + 10} ${cx + 50},${y - 6}`} fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
      <path d={`M${cx - 26},${y + 46} L${cx + 26},${y + 46}`} stroke="#fff" strokeWidth={2.4} strokeLinecap="round" />
      <Lb x={cx} y={y - 150} s="copier" size={40} c="#fff" /></g>
    <Zs t={t} x={cx + 120} y={y - 90} e={rp(t, noth, 0.5)} />
    <PopG t={t} at={noth} x={cx} y={y + 160}><Pill x={cx} y={y + 160} s="did nothing" size={32} /></PopG>
    {e3 > 0 && <g opacity={e3}>{dr(`M${SPK[70][0]},${SPK[70][1]} L${cx},${y + 200}`, e3, POS, 1.8)}<circle cx={SPK[70][0]} cy={SPK[70][1]} r={10} fill={POS} />
      <Big x={cx + 230} y={y + 300} s={`${SRC.gme.x}×`} size={110} c={POS} a="start" /><Rings x={cx} y={y} t={t} at={squ} c={POS} R={300} n={3} /></g>}
  </Svg>;
};

// ── mgmt · "rewards doing less work … besides management": a work dial draining (coral) while a reward ring fills (mint); a gold "2%" fee ring pops on "management".
export const Mgmt07: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const work = 1 - rp(t, 0.6, b[0] + 0.4, EIO); const rew = rp(t, 0.6, b[0] + 0.6, EIO); const fee = rp(t, b[1], 0.5, EZ);
  const arc = (cx: number, cy: number, r: number, f: number) => `M${cx},${cy - r} A${r},${r} 0 ${f > 0.5 ? 1 : 0} 1 ${cx + Math.sin(f * 6.2831) * r},${cy - Math.cos(f * 6.2831) * r}`;
  return <Svg>
    <TickRing x={620} y={440} r={190} t={t} n={60} major={5} o={0.4} />
    {work > 0.005 && <Glow d={arc(620, 440, 160, Math.min(0.999, work))} c={NEG} sw={4} />}
    <Lb x={620} y={455} s="work" size={44} c={NEG} />
    <TickRing x={1300} y={440} r={190} t={t} n={60} major={5} o={0.4} spin={-4} />
    {rew > 0.005 && <Glow d={arc(1300, 440, 160, Math.min(0.999, rew))} c={POS} sw={4} />}
    <Lb x={1300} y={455} s="reward" size={44} c={POS} />
    <Lb x={960} y={460} s="↓  ↑" size={56} c={W(0.5)} />
    <PopG t={t} at={b[0] - 0.4} x={960} y={760}><Pill x={960} y={760} s="less work" size={34} /></PopG>
    {fee > 0 && <g opacity={fee} transform={`translate(960,210) scale(${0.85 + 0.15 * fee})`}>
      <circle r={78} fill="rgba(4,9,13,0.75)" stroke={GOLD} strokeWidth={2.6} />
      {Array.from({ length: 24 }, (_, k) => { const a = (k / 24) * Math.PI * 2 + t * 0.3; return <line key={k} x1={Math.cos(a) * 66} y1={Math.sin(a) * 66} x2={Math.cos(a) * 78} y2={Math.sin(a) * 78} stroke={GOLD} strokeWidth={1.5} />; })}
      <Lb x={0} y={18} s={`${SRC.fee.mgmt}%`} size={52} c={GOLD} />
      <Lb x={130} y={14} s="management" size={30} c={GOLD} a="start" />
    </g>}
  </Svg>;
};

// ── hook · the four sourced beaters light mint; links converge into one "copy" point on "copy"; pill on "winners"; "?" on "right".
export const Hook07: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const win = ["Druckenmiller", "Singer", "Wood", "Burry"].map(IX); const cx = 960, cy = 480;
  return <Svg>
    <Legends25 t={t} x={cx} y={cy} R={330} dim={0.45} col={(k) => (win.includes(k) && t > 0.3 ? POS : undefined)} lines={{ to: [cx, cy], e: rp(t, b[0], 0.9, EIO), c: POS, idx: win }} />
    {win.map((i) => { const p = legendPos(i, cx, cy, 330, t); const a = Math.atan2(p.y - cy, p.x - cx); return <Lb key={i} x={p.x + Math.cos(a) * 50} y={p.y + Math.sin(a) * 50 + 10} s={SRC.names[i]} size={30} c={POS} o={rp(t, 0.3, 0.5)} a={Math.cos(a) > 0.3 ? "start" : Math.cos(a) < -0.3 ? "end" : "middle"} />; })}
    <circle cx={cx} cy={cy} r={18 * rp(t, b[0] + 0.5, 0.4)} fill={POS} />
    <PopG t={t} at={b[1]} x={cx} y={900}><Pill x={cx} y={900} s="copy the winners" bg={POS} size={36} /></PopG>
    {t > b[2] - 0.1 && <circle cx={cx} cy={cy - 20} r={120 * rp(t, b[2] - 0.1, 0.4)} fill="rgba(4,9,13,0.85)" />}
    {t > b[2] - 0.1 && <QMark t={t} at={b[2]} x={cx} y={cy - 20} size={240} fs={false} />}
  </Svg>;
};

void EZ; void TickRing;
