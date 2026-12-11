// TN1 · 03_bet — Rung 1: can it be taught? (40 s). Shapes + only the numbers of numbers.md / the narration. Figures take act-spec-local seconds; `b` = beats relative to the spec start.
// Shared helpers (pop, ping, Check, Drift, Mono, fmtInt) are exported for figs/04 and figs/05.
import React from "react";
import { Svg, Lb, Big, Pill, dr, TickRing, Swarm, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display, count } from "../../bots/motifs";
import { Shell, TagPill, QMark, Ladder5 } from "../story";

export type B = Record<string, number>;
export const pop = (t: number, a: number, d = 0.4) => 0.72 + 0.28 * rp(t, a, d);
export const fmtInt = (v: number) => Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
export const ping = (t: number, a: number, x: number, y: number, R: number, col: string, n = 2) => <g>{Array.from({ length: n }, (_, k) => { const e = rp(t, a + k * 0.16, 0.7); return e > 0 && e < 1 ? <circle key={k} cx={x} cy={y} r={R * (0.3 + e)} fill="none" stroke={col} strokeWidth={2.4} opacity={1 - e} /> : null; })}</g>;
export const Check: React.FC<{ x: number; y: number; t: number; at: number; r?: number; col?: string }> = ({ x, y, t, at, r = 26, col = POS }) => { const e = rp(t, at, 0.35); if (e <= 0) return null;
  return <g transform={`translate(${x},${y}) scale(${0.4 + 0.6 * e})`} opacity={c01(e * 2)}><circle r={r} fill={col} /><path d={`M${-r * 0.42},${r * 0.02} L${-r * 0.1},${r * 0.36} L${r * 0.5},${-r * 0.34}`} fill="none" stroke="#0A0A0A" strokeWidth={r * 0.2} strokeLinecap="round" strokeLinejoin="round" /></g>; };
export const Drift: React.FC<{ t: number; n?: number; seed?: number; y0?: number; y1?: number; col?: string; o?: number }> = ({ t, n = 26, seed = 3, y0 = 120, y1 = 900, col = W(0.5), o = 0.35 }) => {
  const R = rng(seed); return <g opacity={o}>{Array.from({ length: n }, (_, i) => { const x = 80 + R() * 1760, y = y0 + R() * (y1 - y0), sp = 6 + R() * 14, ph = R() * 6; return <circle key={i} cx={x + 14 * Math.sin(t * 0.7 + ph)} cy={y0 + (((y - y0) - t * sp) % (y1 - y0) + (y1 - y0)) % (y1 - y0)} r={1.6 + R() * 2} fill={col} />; })}</g>; };
/** Monogram badge (no stock faces): thin ring + initials + name under it. */
export const Mono: React.FC<{ x: number; y: number; t: number; at: number; ini: string; name: string; r?: number; col?: string; nameSize?: number }> = ({ x, y, t, at, ini, name, r = 130, col = GOLD, nameSize = 50 }) => {
  const e = rp(t, at, 0.6, EZ); if (e <= 0) return null;
  return <g opacity={c01(e * 2.5)}>
    <circle cx={x} cy={y} r={r + 22} fill="rgba(4,9,13,0.55)" />
    {dr(`M${x - r},${y} A${r},${r} 0 1 1 ${x + r},${y} A${r},${r} 0 1 1 ${x - r},${y}`, e, col, 2.6)}
    <TickRing x={x} y={y} r={r + 22} t={t} n={72} major={6} c={col} o={0.55 * e} spin={7} e={e} />
    {[0, 1, 2].map((k) => { const a = t * 0.9 + k * 2.1; return <circle key={k} cx={x + Math.cos(a) * (r + 44)} cy={y + Math.sin(a) * (r + 44)} r={5} fill={col} opacity={0.8 * e} />; })}
    <text x={x} y={y + r * 0.3} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={r * 0.82} fontWeight={300} letterSpacing="0.04em">{ini}</text>
    <text x={x} y={y + r + 92} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={nameSize} fontWeight={300} opacity={rp(t, at + 0.35, 0.4)}>{name}</text>
  </g>;
};

const RC = (i: number, rot = 0): [number, number] => { const a = -Math.PI / 2 + (i / 23) * Math.PI * 2 + rot; return [960 + 250 * Math.cos(a), 470 + 250 * Math.sin(a)]; };
const dotCol = (i: number) => (i < 21 ? TEAL : GOLD);
const startPos = (i: number): [number, number] => { const R = rng(40 + i); return [R() < 0.5 ? 100 + R() * 300 : 1520 + R() * 300, 140 + R() * 760]; };

// ── r · Ladder rung 1 + monogram Dennis + "no experience" pill
export const Rung1: React.FC<{ t: number; b: B }> = ({ t, b }) => (
  <>
    <Svg><Shell x={520} y={520} t={t} r={90} rings={3} o={0.22} col={TEAL} /><Drift t={t} n={20} seed={7} /></Svg>
    <Ladder5 t={t} step={1}>
      <Mono x={1260} y={880} t={t} at={0.15} ini="RD" name="" r={44} nameSize={1} />
      <text x={1330} y={894} fill="#fff" fontFamily={display} fontSize={40} fontWeight={300} opacity={rp(t, 0.5, 0.4)}>Richard Dennis</text>
      <Pill x={1620} y={780} s="no experience" size={34} o={rp(t, b.exp - 0.1, 0.35)} />
      {ping(t, b.exp, 1620, 780, 120, GOLD, 2)}
    </Ladder5>
  </>
);

// ── who · 21 men + 2 women = 23 dots assemble into a ring. b: men, two, women
export const Who: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const rot = t * 0.1;
  return <Svg>
    <Shell x={960} y={470} t={t} r={110} rings={3} o={0.16} col={TEAL} />
    <TickRing x={960} y={470} r={312} t={t} n={96} major={8} c={TEAL} o={0.55} spin={6} e={rp(t, 0, 0.8)} />
    {Array.from({ length: 23 }, (_, i) => { const t0 = i < 21 ? 0.05 + i * 0.045 : b.two + (i - 21) * 0.18; const e = rp(t, t0, 0.55, EZ); const [sx, sy] = startPos(i); const [tx, ty] = RC(i, rot * e);
      return <circle key={i} cx={lerp(sx, tx, e)} cy={lerp(sy, ty, e)} r={(i < 21 ? 13 : 17) * (0.6 + 0.4 * e)} fill={dotCol(i)} opacity={0.2 + 0.8 * e} />; })}
    <g opacity={rp(t, 0.05, 0.4)} transform={`scale(${pop(t, 0.05)})`} style={{ transformOrigin: "420px 470px" }}><Big x={420} y={500} s="21" size={150} c={TEAL} /><Lb x={420} y={570} s="men" size={46} c={W(0.85)} /></g>
    <g opacity={rp(t, b.two, 0.4)} transform={`scale(${pop(t, b.two)})`} style={{ transformOrigin: "1500px 470px" }}><Big x={1500} y={500} s="2" size={150} c={GOLD} /><Lb x={1500} y={570} s="women" size={46} c={W(0.85)} /></g>
    {ping(t, 0.05, 420, 470, 130, TEAL, 2)}{ping(t, b.two, 1500, 470, 130, GOLD, 2)}
    <g opacity={rp(t, b.women + 0.45, 0.4)}><Big x={960} y={505} s="23" size={130} /></g>
    <Pill x={960} y={860} s="Dennis's turtles" size={34} o={rp(t, 0.9, 0.4)} />
  </Svg>;
};

// ── jobs · dots migrate into 3 clusters above 3 chips. b: clerks, music, chess
export const Jobs: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const at = [b.clerks, b.music, b.chess]; const cx = [480, 960, 1440]; const jobs = ["Clerks", "Musicians", "Chess players"];
  const glyph = (k: number) => k === 0 ? <g><rect x={-26} y={-26} width={52} height={52} rx={6} fill="none" stroke="#fff" strokeWidth={2.4} />{[-12, 0, 12].map((y) => <line key={y} x1={-14} x2={14} y1={y} y2={y} stroke="#fff" strokeWidth={2.4} />)}</g>
    : k === 1 ? <g><circle cx={-8} cy={16} r={12} fill="#fff" /><path d="M4,16 V-26 L26,-18" fill="none" stroke="#fff" strokeWidth={3.4} strokeLinecap="round" /></g>
    : <g>{[0, 1, 2, 3].map((q) => <rect key={q} x={-28 + (q % 2) * 28} y={-28 + Math.floor(q / 2) * 28} width={28} height={28} fill={(q + Math.floor(q / 2)) % 2 ? "#fff" : "none"} stroke="#fff" strokeWidth={2} />)}</g>;
  return <Svg>
    <Shell x={960} y={470} t={t} r={90} rings={3} o={0.14} col={TEAL} />
    <TickRing x={960} y={470} r={312} t={t} n={96} major={8} c={TEAL} o={0.4 * (1 - rp(t, b.chess, 0.8))} spin={6} />
    {Array.from({ length: 23 }, (_, i) => { const g = i < 8 ? 0 : i < 16 ? 1 : 2; const k = g === 0 ? i : g === 1 ? i - 8 : i - 16; const e = rp(t, at[g] + k * 0.05, 0.7, EIO);
      const [rx, ry] = RC(i, 0.1 * (3 + t)); const a = k * 2.4 + t * 0.6; const rr = 18 + (k % 4) * 15 + 6 * Math.sin(t * 2 + k);
      const tx = cx[g] + Math.cos(a) * rr * 1.3, ty = 330 + Math.sin(a) * rr;
      return <circle key={i} cx={lerp(rx, tx, e)} cy={lerp(ry, ty - Math.sin(e * Math.PI) * 90, e)} r={13} fill={dotCol(i)} opacity={0.9} />; })}
    {jobs.map((j, k) => { const e = rp(t, at[k] - 0.05, 0.45, EZ); return <g key={j} opacity={e} transform={`translate(${cx[k]},640) scale(${0.7 + 0.3 * e})`}>
      <rect x={-205} y={-62} width={410} height={124} rx={62} fill="rgba(4,9,13,0.7)" stroke={TEAL} strokeWidth={2.4} />
      <g transform="translate(-135,0)">{glyph(k)}</g>
      <text x={34} y={16} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={46} fontWeight={300}>{j}</text></g>; })}
    {at.map((a, k) => <g key={k}>{ping(t, a, cx[k], 640, 150, TEAL, 2)}</g>)}
    <Lb x={960} y={850} s="23 people" size={44} c={W(0.8)} o={rp(t, b.chess + 0.5, 0.5)} />
  </Svg>;
};

// ── none · blank-slate: hollow dots, empty slate, rings. b: no, trading, exp, source
export const NoExp: React.FC<{ t: number; b: B }> = ({ t, b }) => (
  <Svg>
    <Drift t={t} n={16} seed={12} />
    {[0, 1, 2, 3].map((k) => { const ph = ((t * 0.5) + k / 4) % 1; return <circle key={k} cx={960} cy={440} r={120 + ph * 330} fill="none" stroke={W(0.45)} strokeOpacity={0.5 * (1 - ph)} strokeWidth={2} strokeDasharray="4 9" />; })}
    <rect x={760} y={290} width={400} height={300} rx={24} fill="rgba(4,9,13,0.6)" stroke={W(0.55)} strokeWidth={2.4} strokeDasharray="10 8" strokeDashoffset={-t * 14} opacity={rp(t, b.trading, 0.5)} />
    {Array.from({ length: 23 }, (_, i) => { const a = i * 2.39996, r = 18 + Math.sqrt(i) * 22; const e = rp(t, i * 0.02, 0.4);
      return <circle key={i} cx={960 + Math.cos(a + t * 0.3) * r} cy={440 + Math.sin(a + t * 0.3) * r * 0.8} r={11} fill="none" stroke={W(0.75)} strokeWidth={2.2} opacity={e} />; })}
    {ping(t, 0.05, 960, 440, 200, "#fff", 3)}
    <g transform={`translate(960,720) scale(${pop(t, b.exp - 0.2)})`} opacity={rp(t, 0.05, 0.4)}><text textAnchor="middle" fill="#fff" fontFamily={display} fontSize={78} fontWeight={300}>no experience</text></g>
    <TagPill x={960} y={140} t={t} kind="source" e={rp(t, b.source - 0.1, 0.4)} />
  </Svg>
);

// ── accts · 23 account tiles light up. b: accts, trade
export const Accts: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const rows = [8, 8, 7]; let n = 0; const sweep = rp(t, 0.1, 1.7, EIO);
  const tiles: { x: number; y: number; i: number }[] = []; rows.forEach((c, r) => { for (let k = 0; k < c; k++) tiles.push({ x: 960 + (k - (c - 1) / 2) * 180, y: 470 + r * 150, i: n++ }); });
  const lit = Math.min(23, Math.floor(c01((t - 0.1) / 1.6) * 23.99));
  return <Svg>
    <Shell x={960} y={540} t={t} r={80} rings={4} o={0.12} col={POS} />
    <Big x={960} y={310} s={String(lit)} size={130} c={POS} />
    <Lb x={960} y={372} s="accounts" size={44} c={W(0.85)} />
    {tiles.map(({ x, y, i }) => { const e = rp(t, 0.1 + i * 0.07, 0.4, EZ); const near = Math.abs(x - lerp(180, 1740, sweep)) < 140 ? 1 : 0;
      return <g key={i} transform={`translate(${x},${y}) scale(${0.85 + 0.15 * e})`}>
        <rect x={-72} y={-52} width={144} height={104} rx={14} fill={e > 0.5 ? "rgba(127,255,182,0.14)" : "rgba(255,255,255,0.04)"} stroke={e > 0.5 ? POS : W(0.3)} strokeWidth={e > 0.5 ? 2.6 : 1.4} strokeDasharray={e > 0.5 ? undefined : "4 6"} />
        <circle cx={-34} cy={0} r={14} fill="none" stroke={e > 0.5 ? POS : W(0.35)} strokeWidth={2} />
        <line x1={-8} x2={50} y1={-10} y2={-10} stroke={e > 0.5 ? "#fff" : W(0.3)} strokeWidth={2.4} /><line x1={-8} x2={34} y1={12} y2={12} stroke={e > 0.5 ? W(0.6) : W(0.25)} strokeWidth={2.4} />
        {near > 0 && e > 0.5 && <rect x={-72} y={-52} width={144} height={104} rx={14} fill="#fff" opacity={0.12} />}
      </g>; })}
    {ping(t, b.trade, 960, 470, 380, POS, 2)}
    <Pill x={960} y={880} s="to trade" size={34} o={rp(t, b.trade - 0.1, 0.4)} />
  </Svg>;
};

// ── five · "$175,000,000" counter + SOURCE tag + 5-year ring. b: yrs, src, one, dollars, total
export const Five: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const v = count(t, b.one, b.dollars - b.one + 0.05, 175_000_000);
  return <Svg>
    <Shell x={1130} y={470} t={t} r={110} rings={3} o={0.14} col={TEAL} />
    <g>{Array.from({ length: 5 }, (_, k) => { const a0 = -Math.PI / 2 + (k / 5) * Math.PI * 2 + 0.07, a1 = -Math.PI / 2 + ((k + 1) / 5) * Math.PI * 2 - 0.07; const e = rp(t, 0.05 + k * 0.3, 0.5);
      const R = 160; const d = `M${400 + R * Math.cos(a0)},${470 + R * Math.sin(a0)} A${R},${R} 0 0 1 ${400 + R * Math.cos(a1)},${470 + R * Math.sin(a1)}`;
      return <g key={k}>{dr(d, 1, W(0.25), 10)}{dr(d, e, GOLD, 10)}</g>; })}</g>
    <TickRing x={400} y={470} r={196} t={t} n={60} major={12} c={GOLD} o={0.5} spin={8} />
    <Big x={400} y={505} s="5" size={150} c={GOLD} o={rp(t, 0.05, 0.4)} /><Lb x={400} y={575} s="years" size={46} c={W(0.9)} o={rp(t, 0.3, 0.4)} />
    {ping(t, 0.05, 400, 470, 190, GOLD, 2)}
    <g transform={`translate(1130,520) scale(${pop(t, b.one, 0.5)})`} opacity={rp(t, b.one - 0.05, 0.3)}><text textAnchor="middle" fill="#fff" fontFamily={display} fontSize={136} fontWeight={300} letterSpacing="-0.03em" style={{ fontVariantNumeric: "tabular-nums" }}>{"$" + fmtInt(v)}</text></g>
    {ping(t, b.dollars, 1130, 480, 330, TEAL, 2)}
    <TagPill x={1130} y={330} t={t} kind="source" e={rp(t, b.src - 0.1, 0.4)} size={34} />
    <Pill x={1130} y={680} s="in total" size={38} o={rp(t, b.total - 0.1, 0.4)} />
    <Lb x={1130} y={780} s="turtles' profit" size={40} c={W(0.7)} o={rp(t, b.total, 0.5)} />
  </Svg>;
};

// ── others · three claims as tick markers on ONE dollar axis. b: hundred, fifty, dis
export const Others: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const X = (v: number) => 200 + (v / 200) * 1520; const AY = 730; const dis = rp(t, b.dis, 0.5);
  const jit = (k: number) => dis * 7 * Math.sin(t * 6 + k * 2.1) * (1 - rp(t, b.dis + 1.6, 1.2));
  const mk: { v: number; at: number; l1: string; l2?: string; col: string; y: number; open: boolean }[] = [
    { v: 175, at: 0.1, l1: "$175M · 5 yrs", l2: "(source)", col: TEAL, y: 250, open: false },
    { v: 100, at: b.hundred, l1: "$100M+", col: GOLD, y: 520, open: true },
    { v: 150, at: b.fifty, l1: "$150M+ · 4 yrs", col: LILAC, y: 390, open: true }];
  return <Svg>
    <Drift t={t} n={14} seed={18} />
    <line x1={150} x2={1770} y1={AY} y2={AY} stroke={W(0.45)} strokeWidth={2} />
    {Array.from({ length: 9 }, (_, k) => <line key={k} x1={X(k * 25)} x2={X(k * 25)} y1={AY - 8} y2={AY + 8} stroke={W(0.35)} strokeWidth={1.6} />)}
    {dis > 0 && <g opacity={dis}><path d={`M${X(100)},${AY + 46} V${AY + 62} H${lerp(X(100), X(175), dis)} V${AY + 46}`} fill="none" stroke={C.peach} strokeWidth={3.4} strokeDasharray="8 7" strokeDashoffset={-t * 30} /></g>}
    {mk.map((m, k) => { const e = rp(t, m.at, 0.5, EZ); const x = X(m.v) + jit(k); return <g key={k} opacity={e}>
      <line x1={x} x2={x} y1={AY} y2={lerp(AY, m.y + 24, e)} stroke={m.col} strokeWidth={3} />
      <circle cx={x} cy={AY} r={12} fill={m.col} />
      {m.open && <path d={`M${x + 22},${AY - 24} H${x + 22 + 90 * e}`} stroke={m.col} strokeWidth={3} strokeDasharray="3 8" />}
      <text x={x} y={m.y} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={46} fontWeight={300} transform={`scale(1)`}>{m.l1}</text>
      {m.l2 && <text x={x} y={m.y + 42} textAnchor="middle" fill={m.col} fontFamily={display} fontSize={34}>{m.l2}</text>}
      {ping(t, m.at, x, AY, 90, m.col, 2)}
    </g>; })}
    <TagPill x={960} y={140} t={t} kind="source" e={rp(t, 0.1, 0.4)} size={34} />
    <g opacity={dis} transform={`translate(960,${AY + 110}) scale(${pop(t, b.dis, 0.4)})`}><Pill x={0} y={0} s="sources disagree" size={46} bg={C.peach} o={1} /></g>
  </Svg>;
};

// ── audit · EMPTY dashed slot "audit: none found". b: audit, found
export const Audit: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const sw = rp(t, 0.2, 1.3, EIO);
  return <Svg>
    <Drift t={t} n={12} seed={31} />
    <rect x={560} y={300} width={800} height={340} rx={28} fill="rgba(4,9,13,0.55)" stroke={W(0.65)} strokeWidth={3} strokeDasharray="14 10" strokeDashoffset={-t * 24} opacity={rp(t, 0, 0.4)} />
    {[[560, 300], [1360, 300], [560, 640], [1360, 640]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill={W(0.7)} />)}
    <line x1={lerp(580, 1340, sw)} x2={lerp(580, 1340, sw)} y1={310} y2={630} stroke={C.peach} strokeWidth={3} opacity={0.8 * (1 - rp(t, 1.3, 0.3))} />
    <g transform={`translate(${960 + Math.cos(t * 2.4) * 250},${470 + Math.sin(t * 3.1) * 90})`} opacity={rp(t, 0.1, 0.4)}><circle r={46} fill="none" stroke="#fff" strokeWidth={4} /><line x1={32} y1={32} x2={70} y2={70} stroke="#fff" strokeWidth={6} strokeLinecap="round" /></g>
    <g transform={`translate(960,490) scale(${pop(t, b.audit, 0.4)})`} opacity={rp(t, b.audit - 0.15, 0.3)}><text textAnchor="middle" fill="#fff" fontFamily={display} fontSize={62} fontWeight={300}>audit: none found</text></g>
    {ping(t, b.found + 0.7, 960, 470, 330, C.peach, 2)}
    <Pill x={960} y={800} s="not audited" size={40} bg={C.peach} o={rp(t, b.found + 0.6, 0.4)} />
  </Svg>;
};

// ── parker · monogram badge. b: parker, hedge, src
export const Parker: React.FC<{ t: number; b: B }> = ({ t, b }) => (
  <Svg>
    <Shell x={960} y={400} t={t} r={120} rings={3} o={0.14} col={GOLD} />
    <Mono x={960} y={380} t={t} at={0.05} ini="JP" name="Jerry Parker" r={150} />
    <g opacity={rp(t, b.hedge - 0.1, 0.4)} transform={`translate(1400,420) scale(${pop(t, b.hedge, 0.4)})`}>
      <rect x={-90} y={-70} width={180} height={140} rx={16} fill="rgba(4,9,13,0.6)" stroke={GOLD} strokeWidth={2.6} />
      <circle r={36} fill="none" stroke={GOLD} strokeWidth={2.6} /><circle r={6} fill={GOLD} />
      {[0, 1, 2, 3].map((k) => <line key={k} x1={0} y1={0} x2={Math.cos(t * 1.5 + k * 1.57) * 30} y2={Math.sin(t * 1.5 + k * 1.57) * 30} stroke={GOLD} strokeWidth={2.4} />)}
    </g>
    <Pill x={1400} y={580} s="hedge fund" size={40} o={rp(t, b.hedge, 0.4)} />
    {ping(t, b.hedge, 1400, 420, 150, GOLD, 2)}
    <TagPill x={960} y={830} t={t} kind="source" e={rp(t, b.src - 0.1, 0.4)} size={34} />
  </Svg>
);

// ── disc · two circles: discipline bigger than talent. b: verdict, disc, beats, talent
export const Disc: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const d = rp(t, b.disc, 0.7, EZ), tl = rp(t, b.talent - 0.1, 0.6, EZ), be = rp(t, b.beats, 0.4);
  return <Svg>
    <Drift t={t} n={14} seed={55} />
    <circle cx={680} cy={470} r={lerp(30, 250, d) + 6 * Math.sin(t * 2.4)} fill="rgba(127,255,182,0.1)" stroke={POS} strokeWidth={3.4} />
    <TickRing x={680} y={470} r={lerp(30, 250, d) + 24} t={t} n={80} major={8} c={POS} o={0.5 * d} spin={6} />
    <circle cx={1370} cy={470} r={lerp(30, 120, tl)} fill="rgba(233,199,123,0.08)" stroke={GOLD} strokeWidth={2.6} strokeDasharray="8 8" />
    <text x={680} y={490} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={74} fontWeight={300} opacity={d}>discipline</text>
    <text x={1370} y={484} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={48} fontWeight={300} opacity={tl}>talent</text>
    <g opacity={be} transform={`translate(1030,470) scale(${pop(t, b.beats, 0.4)})`}><path d="M-34,-40 L34,0 L-34,40" fill="none" stroke={POS} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /><Lb x={0} y={86} s="beats" size={40} c={W(0.9)} /></g>
    {ping(t, b.disc, 680, 470, 260, POS, 2)}
    <TagPill x={960} y={130} t={t} kind="source" e={rp(t, b.verdict - 0.1, 0.4)} size={34} />
    <Pill x={960} y={830} s="the source's verdict" size={36} o={rp(t, b.verdict, 0.4)} />
  </Svg>;
};

// ── notmagic · two struck-out glyphs. b: magic, secret, ind
export const NotMagic: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const s1 = rp(t, b.magic + 0.2, 0.4), s2 = rp(t, b.ind + 0.1, 0.4); const st = (cx: number, e: number) => dr(`M${cx - 130},${400 - 130 + 40} L${cx + 130},${400 + 130 + 40}`, e, NEG, 9);
  return <Svg>
    <Drift t={t} n={14} seed={91} />
    <g opacity={rp(t, 0, 0.4)}>
      <circle cx={560} cy={470} r={185} fill="rgba(4,9,13,0.5)" stroke={W(0.4)} strokeWidth={2} />
      <g transform={`translate(560,470) rotate(${t * 20})`}>{Array.from({ length: 8 }, (_, k) => <path key={k} d="M0,-100 L10,-14 L96,0 L10,14 L0,100 L-10,14 L-96,0 L-10,-14Z" transform={`rotate(${k * 22.5}) scale(${k % 2 ? 0.55 : 1})`} fill="none" stroke={GOLD} strokeWidth={2.4} opacity={0.9} />)}</g>
      {st(560, s1)}
    </g>
    <g opacity={rp(t, b.secret - 0.1, 0.4)}>
      <circle cx={1360} cy={470} r={185} fill="rgba(4,9,13,0.5)" stroke={W(0.4)} strokeWidth={2} />
      <rect x={1240} y={400} width={240} height={140} rx={10} fill="none" stroke={LILAC} strokeWidth={2.6} />
      <path d={`M1250,${490 + Math.sin(t * 3) * 6} q20,-70 40,0 t40,0 t40,0 t40,0 t40,0 t40,0`} fill="none" stroke={LILAC} strokeWidth={3} />
      {st(1360, s2)}
    </g>
    <Lb x={560} y={760} s="magic" size={64} c="#fff" o={rp(t, 0.05, 0.4)} />
    <Lb x={1360} y={760} s="secret indicator" size={58} c="#fff" o={rp(t, b.secret, 0.4)} />
    {ping(t, b.magic + 0.2, 560, 470, 220, NEG, 2)}{ping(t, b.ind + 0.1, 1360, 470, 220, NEG, 2)}
  </Svg>;
};

// ── four · four blank cards flip, then "?". b: four, board, hook
export const FourCards: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const xs = [390, 770, 1150, 1530]; const dim = 1 - 0.65 * rp(t, b.hook, 0.4);
  return <>
    <Svg>
      <Shell x={960} y={470} t={t} r={110} rings={3} o={0.12} col={POS} />
      {xs.map((x, k) => { const f = rp(t, b.four + k * 0.2, 0.55, EIO); const sx = Math.abs(Math.cos(f * Math.PI)); const face = f > 0.5;
        return <g key={k} opacity={dim * rp(t, k * 0.1, 0.3)} transform={`translate(${x},${470 + 8 * Math.sin(t * 2 + k)}) scale(${Math.max(0.04, sx)},1)`}>
          <rect x={-150} y={-210} width={300} height={420} rx={22} fill={face ? "rgba(127,255,182,0.07)" : "rgba(255,255,255,0.05)"} stroke={face ? POS : W(0.5)} strokeWidth={2.6} strokeDasharray={face ? "12 9" : undefined} />
          {face && <text y={22} textAnchor="middle" fill={W(0.85)} fontFamily={display} fontSize={110} fontWeight={300}>{k + 1}</text>}
        </g>; })}
      <Pill x={960} y={800} s="four sentences" size={44} o={dim * rp(t, b.four + 0.2, 0.4)} />
    </Svg>
    <QMark t={t} at={b.hook} size={420} x={960} y={470} />
  </>;
};
