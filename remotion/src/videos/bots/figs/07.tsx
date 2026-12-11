// BOTS v1 · 07_timing — Round 3, beat your twin. Fitness = profit − twin; the "when" clock; species run (short oil → long oil → Nasdaq);
// the broken heart (no attachment); bots vs twins in unseen months ($239 vs −$128 → +$368 / mo of timing); the 1-in-50 coin;
// 2022 (oil $92 → $126 in 2 weeks; $10,521 vs −$401); the balance (run 1 ≈ −$29 / mo vs its twin for 5 years → honest); the vault.
// Also exports helpers reused by figs/08 (usd, win, Bar, Padlock, HexLattice, MonthRing).
import React from "react";
import { LogoAt } from "../../gpt2/media";
import { Rings, Rays } from "../../orb2/figs/01";
import { fmtN, slam } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, Swarm, Twin, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, POS, NEG, C } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";

// ── shared helpers ────────────────────────────────────────────────────────────
export const MINUS = "−";
/** "$5,726" / "−$128" */
export const usd = (v: number) => `${v < 0 ? MINUS : ""}$${fmtN(Math.abs(v))}`;
/** visible window: fades in at a, out at b. */
export const win = (t: number, a: number, b = 1e9, d = 0.4) => rp(t, a, d) * (1 - rp(t, b, d));

/** One bar on a zero axis (y = axis). Value counts from 0 at b0 and lands EXACTLY at b1, then holds. k = px per unit.
 *  Category label sits on the opposite side of the axis from the bar. */
export const Bar: React.FC<{ t: number; x: number; y: number; k: number; v: number; b0: number; b1: number; c: string; lab: string; size?: number; bw?: number; fmt?: (v: number) => string; labC?: string; glow?: boolean }> =
  ({ t, x, y, k, v, b0, b1, c, lab, size = 64, bw = 90, fmt = usd, labC, glow }) => {
  if (t < b0 - 0.3) return null;
  const val = count(t, b0, Math.max(0.05, b1 - b0), v); const h = val * k; const top = y - h; const landed = t >= b1;
  const sc = landed ? 0.88 + 0.12 * slam(t, b1) : 1; const neg = v < 0; const ly = neg ? top + size * 0.95 + 10 : top - 24;
  return <g opacity={rp(t, b0 - 0.3, 0.3)}>
    <rect x={x - bw / 2} y={Math.min(y, top)} width={bw} height={Math.max(1.5, Math.abs(h))} fill={c} fillOpacity={0.14} stroke={c} strokeWidth={2} />
    {glow && <Glow d={`M${x - bw / 2},${top} H${x + bw / 2}`} c={c} sw={3} />}
    <g transform={`translate(${x},${ly}) scale(${sc})`}><Big x={0} y={0} s={fmt(val)} size={size} c={landed ? c : "#fff"} /></g>
    <Lb x={x} y={neg ? y - 22 : y + 48} s={lab} size={30} c={labC ?? W(0.8)} />
  </g>;
};

/** Thin padlock outline. open 0..1 lifts and swings the shackle. */
export const Padlock: React.FC<{ x: number; y: number; s?: number; open?: number; c?: string; e?: number; hole?: boolean }> = ({ x, y, s = 60, open = 0, c = "#fff", e = 1, hole = true }) => {
  const sh = `M${-s * 0.55},0 V${-s * 0.6} A${s * 0.55},${s * 0.55} 0 0 1 ${s * 0.55},${-s * 0.6} V0`;
  return <g transform={`translate(${x},${y})`} opacity={c01(e * 2)}>
    <g transform={`translate(0,${-open * s * 0.45}) rotate(${-open * 28} ${-s * 0.55} 0)`}><Glow d={sh} c={c} sw={2.6} e={e} /></g>
    <Glow d={`M${-s * 0.85},0 H${s * 0.85} V${s * 1.2} H${-s * 0.85} Z`} c={c} sw={2.6} e={e} />
    {hole && <><circle cx={0} cy={s * 0.5} r={s * 0.12} fill="none" stroke={c} strokeWidth={2} opacity={e} />
    <line x1={0} y1={s * 0.62} x2={0} y2={s * 0.86} stroke={c} strokeWidth={2} opacity={e} /></>}
  </g>;
};

/** Ice-thin hex lattice clipped to a circle (frozen state). e = draw progress (cells appear from the centre out). */
export const HexLattice: React.FC<{ x: number; y: number; R: number; cell?: number; e: number; c?: string; o?: number }> = ({ x, y, R, cell = 40, e, c = TEAL, o = 0.4 }) => {
  const hx = cell * Math.sqrt(3), cells: [number, number][] = [];
  for (let j = -Math.ceil(R / (cell * 1.5)) - 1; j <= Math.ceil(R / (cell * 1.5)) + 1; j++) for (let i = -Math.ceil(R / hx) - 1; i <= Math.ceil(R / hx) + 1; i++) {
    const cx = i * hx + (j % 2 ? hx / 2 : 0), cy = j * cell * 1.5; if (Math.hypot(cx, cy) < R - cell * 0.6) cells.push([cx, cy]); }
  const hex = (cx: number, cy: number) => path(Array.from({ length: 7 }, (_, k) => { const a = Math.PI / 6 + (k / 6) * Math.PI * 2; return [cx + Math.cos(a) * cell, cy + Math.sin(a) * cell] as const; }));
  return <g transform={`translate(${x},${y})`} opacity={o}>
    {cells.map(([cx, cy], i) => { const q = Math.hypot(cx, cy) / R; const ee = c01((e * 1.4 - q) * 3); return ee > 0 && dr(hex(cx, cy), ee, c, 1.2, { key: i } as React.SVGProps<SVGPathElement>); })}
  </g>;
};

/** 12 month sectors on a ring; months [0, lit) light `c` one by one from b0 to b1; the rest dotted. */
export const MonthRing: React.FC<{ t: number; x: number; y: number; r: number; lit: number; b0: number; b1: number; c?: string; letters?: boolean; sw?: number }> = ({ t, x, y, r, lit, b0, b1, c = POS, letters = true, sw = 3 }) => {
  const L = "JFMAMJJASOND";
  return <g>{Array.from({ length: 12 }, (_, i) => { const a0 = -Math.PI / 2 + (i / 12) * Math.PI * 2 + 0.04, a1 = a0 + Math.PI / 6 - 0.08; const am = (a0 + a1) / 2;
    const d = `M${x + Math.cos(a0) * r},${y + Math.sin(a0) * r} A${r},${r} 0 0 1 ${x + Math.cos(a1) * r},${y + Math.sin(a1) * r}`;
    const on = i < lit ? rp(t, lerp(b0, b1, lit > 1 ? i / (lit - 1) : 0), 0.3) : 0;
    return <g key={i}>
      <path d={d} fill="none" stroke={W(0.28)} strokeWidth={1.4} strokeDasharray={i < lit ? undefined : "2 7"} />
      {on > 0 && <Glow d={d} c={c} sw={sw} e={on} />}
      {letters && <Lb x={x + Math.cos(am) * (r + 42)} y={y + Math.sin(am) * (r + 42) + 10} s={L[i]} size={28} c={on > 0 ? c : W(0.45)} />}
    </g>; })}</g>;
};

const CX = 960, CY = 470;

// ── rule/more · fitness formula: "fitness = profit" struck on "doesn't"; "profit − twin" on "more"; the random twin; 12-month ring around the swarm
export const Fitness07: React.FC<{ t: number; bNot: number; bMore: number; bRand: number; bTwelve: number }> = ({ t, bNot, bMore, bRand, bTwelve }) => {
  const sx = 470, sy = 470; const st = rp(t, bNot, 0.5, EIO); const f2 = rp(t, bMore, 0.6);
  return <Svg>
    <Swarm x={sx} y={sy} r={220} n={520} t={t} e={rp(t, 0, 1.0)} elite={0.1 * rp(t, bMore, 0.6)} />
    <MonthRing t={t} x={sx} y={sy} r={285} lit={12} b0={bTwelve} b1={bTwelve + 0.9} letters={false} />
    <g opacity={rp(t, bTwelve, 0.4)}><Lb x={sx} y={sy + 380} s="last 12 months" size={30} c={POS} /></g>
    <g opacity={1 - 0.6 * st} transform={`translate(0,${-f2 * 40})`}>
      <Lb x={1240} y={320} s="fitness = profit" size={76} c="#fff" w={300} />
      {st > 0 && <line x1={980} y1={296} x2={lerp(980, 1500, st)} y2={296} stroke={NEG} strokeWidth={5} strokeLinecap="round" />}
    </g>
    <g opacity={f2} transform={`translate(0,${(1 - f2) * 30})`}>
      <Lb x={1060} y={480} s="fitness =" size={76} c="#fff" w={300} a="end" />
      <Lb x={1085} y={480} s="profit" size={76} c={POS} w={300} a="start" />
      <Lb x={1305} y={480} s="− twin" size={76} c={NEG} w={300} a="start" />
    </g>
    <g opacity={rp(t, bRand, 0.4)}>
      <Twin x={1240} y={700} w={620} h={110} t={t} e={rp(t, bRand, 1.4, EIO)} botEnd={0.9} twinEnd={0.25} seed={9} />
      <Lb x={1580} y={620} s="bot" size={30} c={POS} a="start" />
      <Lb x={1580} y={690} s="random twin" size={30} c={NEG} a="start" />
    </g>
  </Svg>;
};

// ── right/time · "where" ✓ (market) → not enough; the clock hand sweeps into a mint "when" window
export const Clock07: React.FC<{ t: number; bMkt: number; bEnough: number; bTime: number; bRight: number }> = ({ t, bMkt, bEnough, bTime, bRight }) => {
  const r = 250; const sw = rp(t, bTime, 1.2, EIO); const ang = -90 + 360 * 0.85 * sw + 8 * Math.sin(t * 1.3) * (1 - sw); const wA = rp(t, bRight, 0.6);
  const hx = CX + Math.cos((ang * Math.PI) / 180) * (r - 40), hy = CY + Math.sin((ang * Math.PI) / 180) * (r - 40);
  const a0 = -Math.PI / 2 + Math.PI * 2 * 0.8, a1 = -Math.PI / 2 + Math.PI * 2 * 0.9;
  const arc = `M${CX + Math.cos(a0) * r},${CY + Math.sin(a0) * r} A${r},${r} 0 0 1 ${CX + Math.cos(a1) * r},${CY + Math.sin(a1) * r}`;
  const ok = rp(t, bMkt, 0.4) * (1 - rp(t, bEnough, 0.4));
  return <Svg>
    <TickRing x={CX} y={CY} r={r} t={t} n={60} major={5} c={W(0.5)} e={rp(t, 0, 0.8)} spin={0} />
    <circle cx={CX} cy={CY} r={r * 0.62} fill="none" stroke={W(0.14)} strokeDasharray="2 8" />
    {wA > 0 && <><Glow d={arc} c={POS} sw={6} e={wA} /><Rings x={CX + Math.cos((a0 + a1) / 2) * r} y={CY + Math.sin((a0 + a1) / 2) * r} t={t} at={bRight} c={POS} R={120} n={2} /></>}
    <line x1={CX} y1={CY} x2={hx} y2={hy} stroke={wA > 0.5 ? POS : "#fff"} strokeWidth={3} strokeLinecap="round" />
    <circle cx={CX} cy={CY} r={8} fill="#fff" />
    <g opacity={rp(t, 0.1, 0.4)}><Pill x={400} y={CY} s="where" size={36} /></g>
    <g opacity={rp(t, bMkt, 0.4)}><Lb x={400} y={CY + 80} s="right market" size={30} c={W(0.8)} /></g>
    <g opacity={ok}><circle cx={510} cy={CY - 60} r={22} fill={POS} /><path d={`M${499},${CY - 60} L${507},${CY - 52} L${522},${CY - 69}`} fill="none" stroke="#0A0A0A" strokeWidth={4} strokeLinecap="round" /></g>
    <g opacity={rp(t, bEnough, 0.4)}><Lb x={400} y={CY + 130} s="not enough" size={30} c={NEG} /></g>
    <g opacity={rp(t, bTime, 0.4)}><Pill x={1520} y={CY} s="when" size={36} bg={wA > 0.5 ? POS : "#fff"} /></g>
    <g opacity={wA}><Lb x={1520} y={CY + 80} s="right time" size={30} c={POS} /></g>
  </Svg>;
};

// ── m21 → stay · the species run: 3 of 4 short oil (Mar 2021) → ~90% long oil for a year → oil sideways → 6 months → Nasdaq → to 2025
export const Species07: React.FC<{ t: number; b: { mar: number; four: number; short: number; long: number; ninety: number; year: number; side: number; sideways: number; six: number; ndq: number; stay: number; y25: number } }> = ({ t, b }) => {
  const sN = SRC.run2.shortOilMar2021Pct / 100 * rp(t, b.mar, b.four - b.mar, EIO) * (1 - rp(t, b.long, 0.75));
  const sP = 0.9 * rp(t, b.long, b.ninety - b.long) * (1 - 0.45 * rp(t, b.sideways, 1.5)) * (1 - rp(t, b.six, b.ndq - b.six));
  const sT = 0.9 * rp(t, b.six, b.ndq - b.six, EIO);
  const sx = 700, sy = 470, px = 1480;
  const A = win(t, 0, b.long), B = win(t, b.long, b.side), Cc = win(t, b.side, b.six), D = win(t, b.six);
  const yr = rp(t, b.year, 1.3, EIO) * (1 - rp(t, b.side, 0.4));
  const oilPts = Array.from({ length: 61 }, (_, i) => { const u = i / 60; const lift = u < 0.35 ? u / 0.35 : 1; return [1230 + u * 500, 440 - 110 * Math.sin((lift * Math.PI) / 2) + (u > 0.35 ? 9 * Math.sin(u * 40) : 0)] as const; });
  const six = (k: number) => rp(t, lerp(b.six, b.ndq - 0.2, k / 5), 0.25);
  return <>
    <Svg>
      <Swarm x={sx} y={sy} r={330} n={900} t={t} species={[{ c: TEAL, share: sT }, { c: POS, share: sP }, { c: NEG, share: sN }]} />
      {yr > 0 && <Glow d={`M${sx},${sy - 375} A375,375 0 1 1 ${sx - 0.1},${sy - 375}`} c={POS} sw={2.4} e={yr} />}
      {yr > 0.05 && <g opacity={rp(t, b.year, 0.4) * (1 - rp(t, b.side, 0.4))}><Pill x={sx} y={sy + 410} s="1 year" size={30} bg={POS} /></g>}
      <g opacity={A}>
        <g opacity={rp(t, b.mar, 0.4)}><Lb x={px} y={250} s="Mar 2021" size={48} c="#fff" /></g>
        {t >= b.four && <g transform={`translate(${px},500) scale(${0.88 + 0.12 * slam(t, b.four)})`}><Big x={0} y={0} s="3 of 4" size={140} c={NEG} /></g>}
        <g opacity={rp(t, b.four + 0.2, 0.4)}><Lb x={px} y={570} s={`${SRC.run2.shortOilMar2021Pct}%`} size={34} c={NEG} /></g>
        <g opacity={rp(t, b.short, 0.4)}><Pill x={px} y={660} s="short oil" size={34} bg={NEG} /></g>
      </g>
      <g opacity={B}>
        {t >= b.ninety && <g transform={`translate(${px},500) scale(${0.88 + 0.12 * slam(t, b.ninety)})`}><Big x={0} y={0} s="~90%" size={140} c={POS} /></g>}
        <g opacity={rp(t, b.ninety + 0.5, 0.4)}><Pill x={px} y={620} s="long oil" size={34} bg={POS} /></g>
      </g>
      <g opacity={Cc}>
        <Pill x={px} y={250} s="oil" size={34} />
        <Glow d={path(oilPts)} c={W(0.9)} sw={2.4} e={rp(t, b.side, 1.6, EIO)} />
        <line x1={1230} x2={1730} y1={560} y2={560} stroke={W(0.25)} strokeDasharray="2 8" />
        <g opacity={rp(t, b.sideways, 0.5)}><path d="M1420,610 H1730" stroke={W(0.6)} strokeWidth={2} strokeDasharray="6 8" /><path d="M1715,600 L1730,610 L1715,620" fill="none" stroke={W(0.6)} strokeWidth={2} /><Lb x={1575} y={660} s="sideways" size={30} c={W(0.8)} /></g>
      </g>
      <g opacity={D}>
        {[0, 1, 2, 3, 4, 5].map((k) => <g key={k}><circle cx={px - 150 + k * 60} cy={570} r={14} fill="none" stroke={W(0.35)} strokeWidth={1.4} />{six(k) > 0 && <circle cx={px - 150 + k * 60} cy={570} r={9 * six(k)} fill={TEAL} />}</g>)}
        <g opacity={rp(t, b.six, 0.4)}><Lb x={px} y={630} s="6 months" size={30} c={TEAL} /></g>
        <g opacity={rp(t, b.stay, 0.4)}>
          <line x1={px - 180} x2={lerp(px - 180, px + 180, rp(t, b.stay, b.y25 - b.stay, EIO))} y1={720} y2={720} stroke={TEAL} strokeWidth={2.5} strokeLinecap="round" />
          <circle cx={px - 180} cy={720} r={6} fill={TEAL} />
        </g>
        {t >= b.y25 && <g transform={`translate(${px + 180},790) scale(${0.9 + 0.1 * slam(t, b.y25)})`}><Big x={0} y={0} s="2025" size={64} c="#fff" /></g>}
      </g>
    </Svg>
    {D > 0 && <div style={{ position: "absolute", inset: 0, opacity: D }}><LogoAt slug="nasdaq" t={t} at={b.ndq} x={px} y={420} h={78} /></div>}
  </>;
};

// ── loyal/shares · the bots' heart breaks (no attachment to a position); "me": an intact heart tied to a falling share line
const heart = (x: number, y: number, s: number, side: -1 | 1 | 0) => {
  const L = `M${x},${y + s * 0.95} C${x - s * 1.25},${y + s * 0.1} ${x - s * 0.95},${y - s * 0.85} ${x},${y - s * 0.3}`;
  const R = `M${x},${y - s * 0.3} C${x + s * 0.95},${y - s * 0.85} ${x + s * 1.25},${y + s * 0.1} ${x},${y + s * 0.95}`;
  return side === -1 ? L : side === 1 ? R : `${L} ${R.replace("M", "L")}`;
};
export const Loyal07: React.FC<{ t: number; bAtt: number; bPos: number; bShares: number; bCant: number }> = ({ t, bAtt, bPos, bShares, bCant }) => {
  const br = rp(t, bAtt + 0.3, 0.8, EZ); const hx = 620, hy = 430; const me = rp(t, bShares, 0.5);
  const fall = Array.from({ length: 50 }, (_, i) => { const u = i / 49; return [1180 + u * 520, 330 + u * 330 + 18 * Math.sin(u * 17)] as const; });
  const zig = `M${hx},${hy - 42} L${hx - 14},${hy + 5} L${hx + 12},${hy + 40} L${hx - 6},${hy + 110}`;
  return <Svg>
    <g transform={`translate(${-br * 46},${br * 12}) rotate(${-br * 12} ${hx} ${hy + 120})`}><Glow d={heart(hx, hy, 125, -1)} c={br > 0.3 ? W(0.85) : POS} sw={2.6} e={rp(t, 0, 0.8)} /></g>
    <g transform={`translate(${br * 46},${br * 12}) rotate(${br * 12} ${hx} ${hy + 120})`}><Glow d={heart(hx, hy, 125, 1)} c={br > 0.3 ? W(0.85) : POS} sw={2.6} e={rp(t, 0, 0.8)} /></g>
    {br > 0 && br < 1 && dr(zig, br, NEG, 2)}
    <g opacity={rp(t, bPos, 0.4)}><Pill x={hx} y={680} s="position" size={32} /><Lb x={hx} y={750} s="bots" size={30} c={W(0.8)} /></g>
    <g opacity={me}>
      <Glow d={path(fall)} c={NEG} sw={2.4} e={rp(t, bShares, 1.4, EIO)} />
      <g transform={`translate(1240,${300 + 40 * rp(t, bShares, 1.4)})`}><Glow d={heart(0, 0, 38, 0)} c={C.peach} sw={2.4} /></g>
      <line x1={1240} y1={340 + 40 * rp(t, bShares, 1.4)} x2={1200} y2={345} stroke={C.peach} strokeWidth={1.4} strokeDasharray="3 5" />
      <Lb x={1240} y={240} s="me" size={34} c={C.peach} />
      <g opacity={rp(t, bCant, 0.4)}><Pill x={1440} y={760} s="shares" size={32} /></g>
    </g>
  </Svg>;
};

// ── learned · the bot climbs above its random twin
export const Learned07: React.FC<{ t: number; bLearn: number }> = ({ t, bLearn }) => {
  const e = rp(t, 0.1, 2.2, EIO);
  return <Svg>
    <Twin x={CX} y={560} w={1240} h={300} t={t} e={e} botEnd={0.95} twinEnd={-0.35} seed={21} />
    <g opacity={rp(t, 1.6, 0.4)}><Lb x={1610} y={250} s="bot" size={32} c={POS} a="start" /><Lb x={1610} y={690} s="twin" size={32} c={NEG} a="start" /></g>
    <Rings x={CX + 620} y={560 - 0.95 * 300} t={t} at={bLearn + 0.6} c={POS} R={160} n={2} />
  </Svg>;
};

// ── m239 → m368 · unseen months; bots +$239 / mo vs twins −$128 / mo; the gap bracket "+$368 / mo" (CASH on m368) labelled "timing"
export const Gap07: React.FC<{ t: number; bSeen: number; bEvo: number; b239: [number, number]; b128: [number, number]; bGap: number; b368: number; bTiming: number }> = ({ t, bSeen, bEvo, b239, b128, bGap, b368, bTiming }) => {
  const ax = 540, k = 1.2, xb = 620, xt = 960; const topB = ax - SRC.run2.perMonth * k, botT = ax - SRC.run2.twinPerMonth * k;
  const br = rp(t, bGap, 0.7, EIO); const bx = 1150; const v = count(t, bGap, b368 - bGap, SRC.run2.timing); const landed = t >= b368;
  return <Svg>
    <Padlock x={430} y={105} s={26} open={rp(t, bSeen, 0.6)} c={W(0.8)} e={rp(t, 0, 0.5)} />
    {Array.from({ length: 12 }, (_, i) => { const e = rp(t, 0.1 + i * 0.08, 0.3); const lit = rp(t, bSeen + i * 0.04, 0.3);
      return <g key={i} opacity={e}><circle cx={520 + i * 80} cy={120} r={18} fill="none" stroke={lit > 0 ? POS : W(0.55)} strokeWidth={1.6} strokeDasharray={lit > 0.5 ? undefined : "3 4"} />{lit > 0 && <circle cx={520 + i * 80} cy={120} r={7 * lit} fill={POS} />}</g>; })}
    <g opacity={rp(t, bSeen, 0.4)}><Lb x={520 + 11 * 80 + 44} y={130} s="never seen" size={30} c={POS} a="start" /></g>
    <line x1={420} x2={1100} y1={ax} y2={ax} stroke={W(0.55)} strokeWidth={1.5} />
    <Lb x={410} y={ax + 10} s="0" size={28} c={W(0.5)} a="end" />
    <g opacity={win(t, bEvo, b239[0] - 0.3, 0.3)}><Lb x={xb} y={ax + 48} s="evolved bots" size={30} c={POS} /><circle cx={xb} cy={ax} r={8} fill={POS} /><Rings x={xb} y={ax} t={t} at={bEvo} c={POS} R={120} n={2} /></g>
    <Bar t={t} x={xb} y={ax} k={k} v={SRC.run2.perMonth} b0={b239[0]} b1={b239[1]} c={POS} lab="evolved bots" size={72} glow />
    <Bar t={t} x={xt} y={ax} k={k} v={SRC.run2.twinPerMonth} b0={b128[0]} b1={b128[1]} c={NEG} lab="twins" size={72} />
    <g opacity={rp(t, b239[0], 0.4)}><Lb x={(xb + xt) / 2} y={860} s="per month" size={28} c={W(0.6)} /></g>
    {br > 0 && <>
      <line x1={xb + 50} x2={bx} y1={topB} y2={topB} stroke={GOLD} strokeWidth={1.2} strokeDasharray="2 6" opacity={br} />
      <line x1={xt + 50} x2={bx} y1={botT} y2={botT} stroke={GOLD} strokeWidth={1.2} strokeDasharray="2 6" opacity={br} />
      {dr(`M${bx - 16},${topB} H${bx} V${botT} H${bx - 16}`, br, GOLD, 3)}
      <Rays x={bx} y={(topB + botT) / 2} t={t} at={bGap} c={GOLD} n={18} r0={30} r1={110} />
      <Rings x={bx} y={(topB + botT) / 2} t={t} at={bGap} c={GOLD} R={260} n={3} />
      <g transform={`translate(${bx + 40},${(topB + botT) / 2 + 34}) scale(${landed ? 0.88 + 0.12 * slam(t, b368) : 1})`}>
        <Big x={0} y={0} s={`+$${fmtN(v)} / mo`} size={100} c={landed ? GOLD : "#fff"} a="start" />
      </g>
      <g opacity={rp(t, bTiming, 0.4)}><Pill x={bx + 260} y={(topB + botT) / 2 + 110} s="timing" size={36} bg={GOLD} /></g>
    </>}
  </Svg>;
};

// ── luck · a thin coin flips (FLIP on cue), lands; "1 in 50": a ring of 50 dots with one coral
export const Coin07: React.FC<{ t: number; bLuck: number; bOne: number }> = ({ t, bLuck, bOne }) => {
  const cx = 640, cy = 460, R = 170; const spin = rp(t, 0, bLuck + 0.4, EZ); const ph = spin * Math.PI * 9; const sq = Math.abs(Math.cos(ph)); const hop = Math.sin(spin * Math.PI) * 120;
  const n = 50, rx = 1330, ry = 460, rr = 210; const one = rp(t, bOne, 0.5);
  return <Svg>
    <g transform={`translate(${cx},${cy - hop})`}>
      <ellipse rx={R * Math.max(0.04, sq)} ry={R} fill="none" stroke={GOLD} strokeOpacity={0.12} strokeWidth={14} />
      <ellipse rx={R * Math.max(0.04, sq)} ry={R} fill="none" stroke={GOLD} strokeWidth={2.6} />
      <ellipse rx={R * 0.78 * Math.max(0.04, sq)} ry={R * 0.78} fill="none" stroke={GOLD} strokeWidth={1.2} strokeDasharray="2 6" />
      <g transform={`scale(${Math.max(0.04, sq)},1)`} opacity={sq}><Lb x={0} y={34} s="?" size={110} c={GOLD} w={300} /></g>
    </g>
    <ellipse cx={cx} cy={cy + R + 40} rx={140 * (1 - 0.4 * Math.sin(spin * Math.PI))} ry={10} fill="none" stroke={W(0.2)} />
    <g opacity={rp(t, bLuck, 0.4)}><Pill x={cx} y={cy + R + 110} s="pure luck?" size={32} /></g>
    <g opacity={rp(t, bOne - 0.6, 0.5)}>
      {Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + (i / n) * Math.PI * 2 + t * 0.05; const hit = i === 0;
        return <circle key={i} cx={rx + Math.cos(a) * rr} cy={ry + Math.sin(a) * rr} r={hit ? lerp(6, 13, one) : 6} fill={hit && one > 0 ? NEG : W(0.45)} />; })}
      <circle cx={rx} cy={ry} r={rr + 40} fill="none" stroke={W(0.12)} strokeDasharray="1 7" />
    </g>
    {t >= bOne && <g transform={`translate(${rx},${ry + 30}) scale(${0.88 + 0.12 * slam(t, bOne)})`}><Big x={0} y={0} s={SRC.run2.luck} size={84} c="#fff" /></g>}
    <Rings x={rx + Math.cos(-Math.PI / 2 + t * 0.05) * rr} y={ry + Math.sin(-Math.PI / 2 + t * 0.05) * rr} t={t} at={bOne} c={NEG} R={90} n={2} />
  </Svg>;
};

// ── y22/oil · the best year 2022 on a year row; oil $92 → $126 in 2 weeks (14 day ticks)
export const Y22: React.FC<{ t: number; bYear: number; bOil: number; b92: number; b126: number; bTwo: number }> = ({ t, bYear, bOil, b92, b126, bTwo }) => {
  const years = [2020, 2021, 2022, 2023, 2024, 2025]; const x0 = 560, x1 = 1500, yLo = 640, yHi = 320; const [o0, o1] = SRC.run2.oil2022;
  const R = rng(2022); const pts = Array.from({ length: 81 }, (_, i) => { const u = i / 80; const base = lerp(o0, o1, Math.pow(u, 1.3)); const w = i === 0 || i === 80 ? 0 : (R() - 0.5) * 3.2 * Math.sin(Math.PI * u);
    return [lerp(x0, x1, u), lerp(yLo, yHi, (base + w - o0) / (o1 - o0))] as const; });
  const e = rp(t, b92, b126 - b92, EIO); const tip = pts[Math.round(80 * e)]; const hy = rp(t, bYear, 0.5); const mv = rp(t, bOil, 0.7, EIO);
  return <Svg>
    <g transform={`translate(0,${-320 * mv})`}>
    {years.map((y, i) => { const on = y === 2022 ? hy : 0; const x = 560 + i * 160;
      return <g key={y} opacity={rp(t, i * 0.08, 0.3)}><circle cx={x} cy={470} r={on > 0 ? lerp(6, 14, on) : 5} fill={on > 0 ? POS : W(0.45)} />{on > 0 && <circle cx={x} cy={470} r={30} fill="none" stroke={POS} strokeOpacity={0.5 * on} />}
        <Lb x={x} y={lerp(530, 545, on)} s={String(y)} size={lerp(30, 56, on * (1 - 0.3 * mv))} c={on > 0 ? POS : W(0.6)} /></g>; })}
    <line x1={500} x2={1420} y1={470} y2={470} stroke={W(0.2)} strokeDasharray="2 8" />
    <g opacity={hy}><Lb x={560 + 2 * 160} y={600} s="best year" size={30} c={POS} /></g>
    </g>
    <g opacity={rp(t, bOil, 0.4)}>
      <line x1={x0} x2={x1} y1={yLo + 60} y2={yLo + 60} stroke={W(0.4)} strokeWidth={1.2} />
      {Array.from({ length: 15 }, (_, i) => <line key={i} x1={lerp(x0, x1, i / 14)} x2={lerp(x0, x1, i / 14)} y1={yLo + 60} y2={yLo + 70} stroke={W(0.5)} strokeWidth={1.2} />)}
      <Pill x={x0 - 110} y={yLo - 10} s="oil" size={32} />
      <line x1={x0} x2={x1 + 40} y1={yLo} y2={yLo} stroke={W(0.18)} strokeDasharray="2 8" />
      <line x1={x0} x2={x1 + 40} y1={yHi} y2={yHi} stroke={W(0.18)} strokeDasharray="2 8" />
    </g>
    {e > 0 && <><Glow d={path(pts)} c={GOLD} sw={2.6} e={e} /><circle cx={tip[0]} cy={tip[1]} r={7} fill={GOLD} /></>}
    {t >= b92 && <g transform={`translate(${x0},${yLo + 130}) scale(${0.9 + 0.1 * slam(t, b92)})`}><Big x={0} y={0} s={`$${o0}`} size={64} c="#fff" /></g>}
    {t >= b126 && <><g transform={`translate(${x1 + 80},${yHi + 20}) scale(${0.88 + 0.12 * slam(t, b126)})`}><Big x={0} y={0} s={`$${o1}`} size={96} c={GOLD} a="start" /></g><Rings x={x1} y={yHi} t={t} at={b126} c={GOLD} R={200} n={2} /></>}
    <g opacity={rp(t, bTwo, 0.4)}>{dr(`M${x0},${yLo + 95} V${yLo + 105} H${x1} V${yLo + 95}`, rp(t, bTwo, 0.5), W(0.7), 1.6)}<Pill x={(x0 + x1) / 2} y={yLo + 150} s="2 weeks" size={32} /></g>
  </Svg>;
};

// ── pop/tw · 2022 per bot: population $10,521 vs twins −$401
export const Pop22: React.FC<{ t: number; bPop: [number, number]; bPer: number; bTw: [number, number] }> = ({ t, bPop, bPer, bTw }) => {
  const ax = 640, k = 0.032;
  return <Svg>
    <g opacity={rp(t, 0, 0.4)}><Pill x={CX} y={120} s="2022" size={34} bg={POS} /></g>
    <Swarm x={1500} y={380} r={150} n={260} t={t} elite={0.3} e={rp(t, 0, 0.8)} />
    <line x1={420} x2={1300} y1={ax} y2={ax} stroke={W(0.55)} strokeWidth={1.5} />
    <Bar t={t} x={640} y={ax} k={k} v={SRC.run2.y2022} b0={bPop[0]} b1={bPop[1]} c={POS} lab="population" size={110} bw={110} glow />
    <Bar t={t} x={1080} y={ax} k={k} v={SRC.run2.y2022twin} b0={bTw[0]} b1={bTw[1]} c={NEG} lab="twins" size={72} bw={110} />
    <g opacity={rp(t, bPer, 0.4)}><Pill x={640} y={ax + 120} s="per bot" size={30} /></g>
    {t >= bPop[1] && <Rings x={640} y={ax - SRC.run2.y2022 * k} t={t} at={bPop[1]} c={POS} R={260} n={3} />}
  </Svg>;
};

// ── rig → fair · the balance: "rigged?"; run 1 (never cared about the twin) ≈ −$29 / mo vs its twin over 5 years → level beam, "honest"
export const Balance07: React.FC<{ t: number; bRig: number; bR1: number; bCared: number; bM29: number; b29: number; bFive: number; bFair: number; bIsnt: number; bHonest: number }> =
  ({ t, bRig, bR1, bCared, bM29, b29, bFive, bFair, bIsnt, bHonest }) => {
  const px = CX, py = 380, L = 450; const wob = 9 * Math.sin(t * 3.2) * Math.exp(-Math.max(0, t - bRig) * 0.3) * (1 - rp(t, bM29, 0.8));
  const tilt = wob + 2.5 * rp(t, bM29, 0.8) * (1 - rp(t, bFair, 0.8)); const a = (tilt * Math.PI) / 180;
  const lx = px - Math.cos(a) * L, ly = py - Math.sin(a) * L, rx = px + Math.cos(a) * L, ry = py + Math.sin(a) * L;
  const pan = (x: number, y: number, c: string) => <g><line x1={x} y1={y} x2={x - 110} y2={y + 170} stroke={c} strokeWidth={1.4} /><line x1={x} y1={y} x2={x + 110} y2={y + 170} stroke={c} strokeWidth={1.4} />
    <Glow d={`M${x - 130},${y + 170} Q${x},${y + 240} ${x + 130},${y + 170} Z`} c={c} sw={2.2} /><circle cx={x} cy={y} r={5} fill={c} /></g>;
  const lvl = rp(t, bFair, 0.8); const r1 = rp(t, bR1, 0.4);
  return <Svg>
    <path d={`M${px},${py} L${px - 90},${py + 380} H${px + 90} Z`} fill="none" stroke={W(0.5)} strokeWidth={1.6} />
    <TickRing x={px} y={py} r={34} t={t} n={24} major={6} c={lvl > 0.5 ? POS : W(0.6)} spin={10} />
    <Glow d={`M${lx},${ly} L${rx},${ry}`} c={lvl > 0.5 ? POS : "#fff"} sw={2.6} />
    {pan(lx, ly, r1 > 0.5 ? "#fff" : POS)}
    {pan(rx, ry, NEG)}
    <g opacity={rp(t, 0.1, 0.4)}><Lb x={rx} y={ry + 300} s="twin" size={32} c={NEG} /></g>
    <g opacity={rp(t, 0.1, 0.4) * (1 - r1)}><Lb x={lx} y={ly + 300} s="bots" size={32} c={POS} /></g>
    <g opacity={r1}><Pill x={lx} y={ly + 300} s="run 1" size={32} /></g>
    <g opacity={rp(t, bCared, 0.4) * (1 - rp(t, bM29, 0.4))}>
      <path d={`M${lx - 90},${ly - 110} c30,-30 60,30 90,0 s60,-30 90,0`} fill="none" stroke={NEG} strokeWidth={2.2} strokeDasharray="7 6" />
      <circle cx={lx} cy={ly - 110} r={62} fill="none" stroke={NEG} strokeWidth={2} />
      <line x1={lx - 44} y1={ly - 154} x2={lx + 44} y2={ly - 66} stroke={NEG} strokeWidth={3.5} strokeLinecap="round" />
    </g>
    <g opacity={rp(t, bRig, 0.4) * (1 - rp(t, bM29, 0.4))}><Pill x={px} y={160} s="rigged?" size={36} /></g>
    {t >= b29 && <g transform={`translate(${px},190) scale(${0.88 + 0.12 * slam(t, b29)})`}><Big x={0} y={0} s={`${MINUS}$${Math.abs(SRC.run1.vsTwinPerMonth)} / mo`} size={100} c={W(0.92)} /></g>}
    <g opacity={rp(t, b29 + 0.5, 0.4) * (1 - rp(t, bFair, 0.4))}><Lb x={px} y={250} s="≈ 0" size={34} c={W(0.7)} /></g>
    <g opacity={rp(t, bFive, 0.4)}>
      {[0, 1, 2, 3, 4].map((k) => { const e = rp(t, bFive + k * 0.12, 0.3); return <g key={k}><circle cx={px - 240 + k * 120} cy={830} r={16} fill="none" stroke={W(0.5)} strokeWidth={1.4} /><circle cx={px - 240 + k * 120} cy={830} r={9 * e} fill={W(0.85)} /></g>; })}
      <Lb x={px + 330} y={840} s="5 years" size={30} c={W(0.8)} a="start" />
    </g>
    <g opacity={rp(t, bIsnt, 0.4) * (1 - rp(t, bHonest, 0.4))}><Pill x={px} y={285} s="rigged?" size={36} /><line x1={px - 90} x2={lerp(px - 90, px + 90, rp(t, bIsnt + 0.2, 0.4))} y1={275} y2={275} stroke={NEG} strokeWidth={5} strokeLinecap="round" /></g>
    <g opacity={rp(t, bHonest, 0.4)}><Pill x={rx} y={ry - 90} s="honest" size={36} bg={POS} /></g>
    {lvl > 0 && <Rings x={px} y={py} t={t} at={bFair} c={POS} R={200} n={2} />}
  </Svg>;
};

// ── vault · the vault dial glows (RISER) around a padlock; "?" inside
export const Vault07: React.FC<{ t: number; bOpen: number }> = ({ t, bOpen }) => {
  const g = rp(t, 0, 1.5, EIO);
  return <Svg>
    {[0, 1, 2].map((k) => <TickRing key={k} x={CX} y={CY} r={180 + k * 70} t={t} n={[48, 72, 96][k]} major={[6, 9, 12][k]} c={k === 1 ? POS : W(0.45 + 0.3 * g)} e={rp(t, k * 0.12, 0.6)} spin={(k % 2 ? -1 : 1) * (6 + 30 * g)} />)}
    <circle cx={CX} cy={CY} r={380} fill="none" stroke={POS} strokeOpacity={0.08 + 0.12 * g} strokeWidth={18} />
    <Rings x={CX} y={CY} t={t} at={0.2} c={POS} R={420} n={3} />
    <Padlock x={CX} y={CY - 40} s={80} open={rp(t, bOpen, 0.8)} c={POS} e={rp(t, 0, 0.7)} hole={false} />
    <QMark t={t} x={CX} y={CY + 14} size={96} at={0.4} fs={false} />
  </Svg>;
};
