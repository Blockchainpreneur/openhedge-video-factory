// BOTS v2 · 01_cold — the impossible question (hectic). 37,000,000 bots (v1) saw two things: price + the clock. Version two = 8 upgrades;
// six new senses land one per word; each from a real paper (blank card outlines, no numbers); but every new sense can fool me (the lucky
// backtest: a fan of thin trial lines with ONE gold line on top, a crack). Loop: "smarter bots?" vs "better liars?" + "?".
// Exports shared helpers used by figs/02 and figs/03: SenseGlyph, SENSE_COL, LuckyFan, Crack.
import React from "react";
import { Rings, Rays } from "../../orb2/figs/01";
import { fmtN, slam, shake } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, Glow, path, count, Swarm, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display } from "../../bots/motifs";
import { QMark } from "../../bots/story";
import { UP_COL } from "../story";
import { SRC, SENSES } from "../data";

// ── shared ───────────────────────────────────────────────────────────────────
export const SENSE_COL = [POS, LILAC, C.peach, GOLD, TEAL, "#ffffff"];
/** Thin-line glyph for sense k (0 carry · 1 positioning · 2 volatility · 3 Fed calendar · 4 order flow · 5 crypto), centred at 0,0, ~±48 px. */
export const SenseGlyph: React.FC<{ k: number; t: number; c?: string; e?: number }> = ({ k, t, c, e = 1 }) => {
  const col = c ?? SENSE_COL[k];
  switch (k) {
    case 0: { // carry: two stacked term-structure arcs (front vs next contract), the gap between them
      const fx = -18, nx = 22; const ph = 0.5 + 0.5 * Math.sin(t * 2);
      return <g opacity={e}>
        <path d="M-46,4 Q0,-34 46,4" fill="none" stroke={col} strokeWidth={2.4} />
        <path d="M-46,30 Q0,-8 46,30" fill="none" stroke={col} strokeWidth={1.6} strokeOpacity={0.6} strokeDasharray="4 4" />
        <line x1={fx} x2={nx} y1={-13 - 4 * ph} y2={12} stroke={W(0.6)} strokeWidth={1.2} />
        <circle cx={fx} cy={-13} r={5} fill={col} /><circle cx={nx} cy={12} r={5} fill="none" stroke={col} strokeWidth={2} />
      </g>; }
    case 1: { // positioning: two opposed half-rings (long vs short)
      const a = t * 20;
      return <g opacity={e} transform={`rotate(${a})`}>
        <path d="M-40,-6 A40,40 0 0 1 40,-6" fill="none" stroke={POS} strokeWidth={2.6} />
        <path d="M40,6 A40,40 0 0 1 -40,6" fill="none" stroke={NEG} strokeWidth={2.6} />
        <circle r={22} fill="none" stroke={col} strokeWidth={1.4} strokeDasharray="3 4" />
      </g>; }
    case 2: { // volatility: sine inside a nested envelope
      const pts = Array.from({ length: 61 }, (_, i) => { const u = i / 60; const x = -48 + 96 * u; const env = 10 + 24 * Math.sin(Math.PI * u); return [x, env * Math.sin(u * 22 + t * 6)] as const; });
      const env = (s: number) => path(Array.from({ length: 31 }, (_, i) => { const u = i / 30; return [-48 + 96 * u, s * (10 + 24 * Math.sin(Math.PI * u))] as const; }));
      return <g opacity={e}><path d={env(1)} fill="none" stroke={col} strokeOpacity={0.5} strokeWidth={1.2} strokeDasharray="3 4" /><path d={env(-1)} fill="none" stroke={col} strokeOpacity={0.5} strokeWidth={1.2} strokeDasharray="3 4" />
        <path d={path(pts)} fill="none" stroke={col} strokeWidth={2.2} /></g>; }
    case 3: { // Fed calendar: 8-tick year ring + a hand
      const a = -Math.PI / 2 + t * 0.9;
      return <g opacity={e}><circle r={40} fill="none" stroke={col} strokeWidth={1.6} strokeOpacity={0.7} />
        {Array.from({ length: 8 }, (_, i) => { const b = -Math.PI / 2 + (i / 8) * Math.PI * 2; return <g key={i}><line x1={Math.cos(b) * 32} y1={Math.sin(b) * 32} x2={Math.cos(b) * 48} y2={Math.sin(b) * 48} stroke={col} strokeWidth={2.4} /><circle cx={Math.cos(b) * 40} cy={Math.sin(b) * 40} r={3.4} fill={col} /></g>; })}
        <line x1={0} y1={0} x2={Math.cos(a) * 28} y2={Math.sin(a) * 28} stroke="#fff" strokeWidth={2} strokeLinecap="round" /></g>; }
    case 4: { // order flow: mirrored bid / ask ladder of ticks
      return <g opacity={e}>{Array.from({ length: 7 }, (_, i) => { const y = -36 + i * 12; const lb = 10 + 30 * (0.5 + 0.5 * Math.sin(t * 4 + i * 1.7)), la = 10 + 30 * (0.5 + 0.5 * Math.sin(t * 3.3 + i * 2.3 + 1));
        return <g key={i}><line x1={-4} x2={-4 - lb} y1={y} y2={y} stroke={POS} strokeWidth={3} strokeLinecap="round" /><line x1={4} x2={4 + la} y1={y} y2={y} stroke={NEG} strokeWidth={3} strokeLinecap="round" /></g>; })}
        <line x1={0} x2={0} y1={-44} y2={44} stroke={col} strokeWidth={1.4} /></g>; }
    default: { // crypto: hexagon lattice
      const hex = (cx: number, cy: number, r: number) => path(Array.from({ length: 7 }, (_, i) => { const b = (i / 6) * Math.PI * 2 + Math.PI / 6; return [cx + Math.cos(b) * r, cy + Math.sin(b) * r] as const; }));
      const cells = [[0, 0], ...Array.from({ length: 6 }, (_, i) => { const b = (i / 6) * Math.PI * 2; return [Math.cos(b) * 27.7, Math.sin(b) * 27.7]; })];
      return <g opacity={e}>{cells.map(([x, y], i) => <path key={i} d={hex(x, y, 14)} fill="none" stroke={col} strokeWidth={1.6} strokeOpacity={i === Math.floor(t * 3) % 7 ? 1 : 0.55} />)}</g>; }
  }
};

/** The villain of v2 — the lucky backtest: many thin trial lines from one origin, ONE gold line on top. Geometry only (no axis values).
 *  n = trial lines shown (fractional ok), e = draw progress, g = gold highlight 0..1. */
const FAN_N = 160;
const FAN = (() => { const R = rng(37); return Array.from({ length: FAN_N }, () => { let v = 0; const pts: number[] = [0]; for (let s = 1; s <= 48; s++) { v += (R() - 0.5) * 2; pts.push(v); } return pts; }); })();
const FAN_TOP = FAN.reduce((b, p, i) => (p[48] > FAN[b][48] ? i : b), 0);
export const LuckyFan: React.FC<{ t: number; x: number; y: number; w: number; h: number; n: number; e: number; g: number; o?: number }> = ({ t, x, y, w, h, n, e, g, o = 1 }) => {
  const k = Math.max(1, Math.round(48 * c01(e))); const sc = h / FAN[FAN_TOP][48];
  const pts = (p: number[], m: number) => p.slice(0, m + 1).map((v, s) => [x + (s / 48) * w, y - v * sc] as const);
  const order = FAN.map((_, i) => i).filter((i) => i !== FAN_TOP);
  const shown = Math.min(order.length, Math.round(n));
  const top = pts(FAN[FAN_TOP], k); const tip = top[top.length - 1];
  return <g opacity={o}>
    <line x1={x - 20} x2={x + w + 20} y1={y} y2={y} stroke={W(0.2)} strokeWidth={1.2} strokeDasharray="2 8" />
    {order.slice(0, shown).map((i, j) => <path key={i} d={path(pts(FAN[i], k))} fill="none" stroke={W(0.32)} strokeWidth={1} strokeOpacity={0.4 + 0.3 * Math.sin(t * 2 + j)} />)}
    <path d={path(top)} fill="none" stroke={W(0.35)} strokeWidth={1} />
    {g > 0 && <Glow d={path(top)} c={GOLD} sw={2.8} e={g} />}
    {g > 0.95 && <><circle cx={tip[0]} cy={tip[1]} r={8} fill={GOLD} /><circle cx={tip[0]} cy={tip[1]} r={18 + 4 * Math.sin(t * 4)} fill="none" stroke={GOLD} strokeWidth={1.5} strokeOpacity={0.7} /></>}
    <circle cx={x} cy={y} r={6} fill="#fff" />
  </g>;
};
export const fanTip = (x: number, y: number, w: number, h: number) => [x + w, y - h] as const;

/** Thin jagged crack radiating from (x,y); e = draw 0..1. */
const CRK = (() => { const R = rng(9); return Array.from({ length: 6 }, (_, b) => { const a0 = (b / 6) * Math.PI * 2 + R(); let px = 0, py = 0; const pts: [number, number][] = [[0, 0]]; for (let s = 0; s < 7; s++) { const a = a0 + (R() - 0.5) * 0.9; const L = 22 + R() * 40; px += Math.cos(a) * L; py += Math.sin(a) * L; pts.push([px, py]); } return pts; }); })();
export const Crack: React.FC<{ x: number; y: number; e: number; s?: number; c?: string }> = ({ x, y, e, s = 1, c = "#fff" }) => e <= 0 ? null :
  <g transform={`translate(${x},${y}) scale(${s})`}>{CRK.map((p, i) => <path key={i} d={path(p)} fill="none" stroke={c} strokeWidth={1.8} strokeOpacity={0.85} pathLength={1} strokeDasharray={`${c01(e * 1.3 - i * 0.05)} 1`} strokeLinejoin="round" />)}</g>;

const slamS = (t: number, at: number) => (t >= at ? 0.88 + 0.12 * slam(t, at) : 1);

// ── q1 · SLAM: the v1 swarm blooms; 37,000,000 counts and lands on "million" (holds 1.7 s); "trading bots" + "v1".
export const Bloom37: React.FC<{ t: number; bLand: number; bBots: number }> = ({ t, bLand, bBots }) => {
  const v = count(t, 0.05, bLand - 0.05, SRC.botsTotal); const landed = t >= bLand;
  return <Svg>
    <Rings x={600} y={460} t={t} at={0} c={POS} R={520} n={4} /><Rays x={600} y={460} t={t} at={0} c={POS} n={24} r0={60} r1={300} />
    <TickRing x={600} y={460} r={372} t={t} n={120} major={10} c={W(0.4)} e={rp(t, 0, 0.8)} spin={-6} />
    <Swarm x={600} y={460} r={330} t={t} e={rp(t, 0, 1.0, EIO)} />
    <g transform={`translate(1350,500) scale(${landed ? slamS(t, bLand) : 1})`}><Big x={0} y={0} s={fmtN(v)} size={128} c={landed ? POS : "#fff"} /></g>
    {landed && <Rings x={600} y={460} t={t} at={bLand} c={POS} R={420} n={3} />}
    <g opacity={rp(t, bBots - 0.35, 0.3)}><Pill x={1350} y={600} s="trading bots" size={36} /></g>
    <g opacity={rp(t, 0.2, 0.3)}><Pill x={1350} y={330} s="v1" size={34} /></g>
  </Svg>;
};

// ── q2+q3 · "They saw two things: price and the clock." Two dashed rings draw on "two"/"things"; "2" slams; ring 1 becomes a polar
// price wiggle on "price" (mint), ring 2 a clock (ticks + sweeping hand) on "clock". These are the ONLY two senses.
const PRICE_R = (() => { const R = rng(5); let w = 0; return Array.from({ length: 181 }, () => { w = w * 0.8 + (R() - 0.5) * 0.9; return w; }); })();
export const TwoSenses: React.FC<{ t: number; bTwo: number; bThings: number; bPrice: number; bClock: number }> = ({ t, bTwo, bThings, bPrice, bClock }) => {
  const cx = 720, cy = 460; const r1 = 270, r2 = 345;
  const pr = rp(t, bPrice, 0.6, EIO); const ck = rp(t, bClock, 0.5, EZ);
  const wig = PRICE_R.map((w, i) => { const a = -Math.PI / 2 + (i / 180) * Math.PI * 2; const rr = r1 + w * 16 * pr; return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr] as const; });
  const run = wig[Math.floor((t * 30) % 180)];
  const hand = -Math.PI / 2 + t * 1.6;
  const p1 = [cx + Math.cos(-0.35) * (r1 + 20), cy + Math.sin(-0.35) * (r1 + 20)], p2 = [cx + Math.cos(0.3) * (r2 + 14), cy + Math.sin(0.3) * (r2 + 14)];
  return <Svg>
    <Swarm x={cx} y={cy} r={210} t={t + 2} n={800} />
    <circle cx={cx} cy={cy} r={r1} fill="none" stroke={W(0.4)} strokeWidth={1.4} strokeDasharray="3 7" pathLength={1} opacity={rp(t, bTwo - 0.15, 0.3)} />
    <circle cx={cx} cy={cy} r={r2} fill="none" stroke={W(0.4)} strokeWidth={1.4} strokeDasharray="3 7" opacity={rp(t, bThings - 0.1, 0.3)} />
    {pr > 0 && <><Glow d={path(wig)} c={POS} sw={2.4} e={pr} /><circle cx={run[0]} cy={run[1]} r={6} fill={POS} opacity={pr} /></>}
    {ck > 0 && <g opacity={ck}>
      {Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * Math.PI * 2; const L = i % 5 === 0 ? 18 : 7; return <line key={i} x1={cx + Math.cos(a) * r2} y1={cy + Math.sin(a) * r2} x2={cx + Math.cos(a) * (r2 + L)} y2={cy + Math.sin(a) * (r2 + L)} stroke={TEAL} strokeWidth={i % 5 === 0 ? 2.2 : 1.1} />; })}
      <circle cx={cx} cy={cy} r={r2} fill="none" stroke={TEAL} strokeWidth={2} />
      <line x1={cx} y1={cy} x2={cx + Math.cos(hand) * (r2 - 8)} y2={cy + Math.sin(hand) * (r2 - 8)} stroke={TEAL} strokeWidth={2} strokeOpacity={0.8} strokeLinecap="round" />
    </g>}
    <g transform={`translate(1480,420) scale(${slamS(t, bTwo)})`} opacity={rp(t, bTwo - 0.05, 0.2)}><Big x={0} y={0} s="2" size={170} /></g>
    <g opacity={rp(t, bThings, 0.3)}><Lb x={1480} y={480} s="inputs" size={32} c={W(0.75)} /></g>
    <g opacity={pr}><line x1={p1[0]} y1={p1[1]} x2={1370} y2={590} stroke={POS} strokeWidth={1.4} strokeDasharray="3 5" /><Pill x={1480} y={590} s="price" size={36} /></g>
    <g opacity={ck}><line x1={p2[0]} y1={p2[1]} x2={1370} y2={690} stroke={TEAL} strokeWidth={1.4} strokeDasharray="3 5" /><Pill x={1480} y={690} s="clock" size={36} /></g>
    {t >= bPrice && <Rings x={cx} y={cy} t={t} at={bPrice} c={POS} R={200} n={2} />}
    {t >= bClock && <Rings x={cx} y={cy} t={t} at={bClock} c={TEAL} R={260} n={2} />}
  </Svg>;
};

// ── q4+q5 · "Version two: eight upgrades." "v2" slams at 0; 8 coloured rings snap in on "eight" (big reveal); "8" + "upgrades".
export const EightUp: React.FC<{ t: number; bTwo: number; bEight: number; bUp: number }> = ({ t, bTwo, bEight, bUp }) => {
  const cx = 760, cy = 460;
  return <Svg>
    <Swarm x={cx} y={cy} r={150} t={t + 4} n={500} o={0.9} />
    <TickRing x={cx} y={cy} r={420} t={t} n={160} major={20} c={W(0.35)} e={rp(t, 0, 0.6)} spin={-8} />
    <g opacity={1 - rp(t, bEight, 0.3)}><circle cx={cx} cy={cy} r={300 + 20 * Math.sin(t * 3)} fill="none" stroke={TEAL} strokeOpacity={0.4} strokeWidth={1.4} strokeDasharray="4 10" strokeDashoffset={t * 30} />
      <Lb x={cx} y={cy + 250} s="price · clock" size={30} c={W(0.6)} /></g>
    {t >= 0.02 && <Rings x={1520} y={150} t={t} at={0.02} c="#fff" R={260} n={3} />}
    <circle cx={cx} cy={cy} r={168} fill="none" stroke={POS} strokeOpacity={0.5} strokeWidth={1.2} />
    <circle cx={cx} cy={cy} r={178} fill="none" stroke={TEAL} strokeOpacity={0.5} strokeWidth={1.2} />
    {UP_COL.map((col, i) => { const e = rp(t, bEight + i * 0.05, 0.3, EZ); const r = 200 + i * 28; const off = (t * (i % 2 ? 40 : -40)) % 100;
      return <g key={i} opacity={e}><circle cx={cx} cy={cy} r={r * lerp(1.25, 1, e)} fill="none" stroke={col} strokeWidth={2.2} strokeDasharray={i % 2 ? "14 8" : undefined} strokeDashoffset={off} />
        <circle cx={cx + Math.cos(t * (0.5 + i * 0.08) + i) * r} cy={cy + Math.sin(t * (0.5 + i * 0.08) + i) * r} r={5} fill={col} /></g>; })}
    {t >= bEight && <><Rings x={cx} y={cy} t={t} at={bEight} c="#fff" R={520} n={4} /><Rays x={cx} y={cy} t={t} at={bEight} c={GOLD} n={32} r0={420} r1={160} /></>}
    <g transform={`translate(1520,150) scale(${slamS(t, 0.02)})`} opacity={rp(t, 0, 0.15)}><Pill x={0} y={0} s="v2" size={60} /></g>
    <g opacity={rp(t, bTwo, 0.3) * (1 - 0.5 * rp(t, bEight, 0.3))}><Lb x={1520} y={250} s="version two" size={30} c={W(0.75)} /></g>
    <g transform={`translate(1520,520) scale(${slamS(t, bEight)})`} opacity={rp(t, bEight - 0.03, 0.15)}><Big x={0} y={0} s="8" size={200} c={GOLD} /></g>
    <g opacity={rp(t, bUp, 0.3)}><Pill x={1520} y={620} s="upgrades" size={38} /></g>
  </Svg>;
};

// ── q6…q11 · the six new senses land one per word around the swarm (punch each): glyph slams + label pill + connector + rings.
export const SENSE_POS: [number, number][] = [-150, -90, -30, 30, 90, 150].map((d) => { const a = (d * Math.PI) / 180; return [960 + 600 * Math.cos(a), 450 + 290 * Math.sin(a)]; });
export const SixSenses: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const cx = 960, cy = 450; const lit = beats.filter((b) => t >= b).length;
  return <Svg>
    {UP_COL.map((col, i) => <circle key={i} cx={cx} cy={cy} r={172 + i * 12} fill="none" stroke={col} strokeOpacity={0.35} strokeWidth={1.2} strokeDasharray={i % 2 ? "6 6" : undefined} strokeDashoffset={(t * 30 * (i % 2 ? 1 : -1)) % 12} />)}
    <Swarm x={cx} y={cy} r={150} t={t + 5} n={500} species={lit > 0 ? [{ c: SENSE_COL[lit - 1], share: 0.12 + 0.04 * lit }] : undefined} />
    <g opacity={0.9}><Pill x={160} y={80} s="v2" size={34} /></g>
    {SENSES.map((L, k) => { const b = beats[k]; const e = rp(t, b - 0.06, 0.25, EZ); if (e <= 0) return null; const [gx, gy] = SENSE_POS[k]; const col = SENSE_COL[k];
      const a = Math.atan2(gy - cy, gx - cx); const sx = cx + Math.cos(a) * 262, sy = cy + Math.sin(a) * 262; const ex = gx - Math.cos(a) * 72, ey = gy - Math.sin(a) * 72;
      const ln = rp(t, b, 0.35, EIO); const pu = ((t - b) * 0.8) % 1; const cur = t >= b && (k === 5 || t < beats[k + 1]);
      const above = k === 1;
      return <g key={L}>
        <line x1={sx} y1={sy} x2={lerp(sx, ex, ln)} y2={lerp(sy, ey, ln)} stroke={col} strokeWidth={1.4} strokeOpacity={0.7} strokeDasharray="3 5" />
        {ln >= 1 && <circle cx={lerp(sx, ex, pu)} cy={lerp(sy, ey, pu)} r={4} fill={col} />}
        <g transform={`translate(${gx},${gy}) scale(${slamS(t, b) * (0.6 + 0.4 * e)})`} opacity={e}>
          <circle r={66} fill="rgba(4,9,13,0.6)" stroke={col} strokeWidth={cur ? 2.6 : 1.4} strokeOpacity={cur ? 1 : 0.6} />
          <SenseGlyph k={k} t={t} />
        </g>
        <g opacity={e}><Pill x={gx} y={above ? gy - 100 : gy + 104} s={L} size={30} /></g>
        {t >= b && <Rings x={gx} y={gy} t={t} at={b} c={col} R={220} n={3} />}
      </g>; })}
  </Svg>;
};

// ── q12 · "Each one from a real paper." A stack of thin card outlines slides in (paper), fans out on "real"; "real papers" pill on "paper".
// Cards are blank outlines (sense glyph + text stubs), never a number.
export const Papers: React.FC<{ t: number; bReal: number; bPaper: number }> = ({ t, bReal, bPaper }) => {
  const fan = rp(t, bReal - 0.2, 0.6, EZ); const slide = rp(t, 0, 0.45, EZ);
  return <Svg>
    <g opacity={0.35}><Swarm x={960} y={1010} r={170} t={t + 6} n={400} /></g>
    {SENSES.map((L, k) => { const rot = lerp(0, -40 + k * 16, fan); const col = SENSE_COL[k]; const wob = Math.sin(t * 1.8 + k) * 1.2;
      return <g key={L} transform={`translate(${lerp(1500, 960, slide)},1120) rotate(${rot + wob}) translate(0,${-660 - k * 2 * (1 - fan)})`}>
        <rect x={-120} y={-160} width={240} height={320} rx={16} fill="rgba(4,9,13,0.82)" stroke={W(0.6)} strokeWidth={1.6} />
        <line x1={-100} x2={100} y1={-160} y2={-160} stroke={col} strokeWidth={3} />
        <g transform="translate(0,-82) scale(0.8)"><SenseGlyph k={k} t={t} /></g>
        {[0, 1, 2, 3].map((j) => <line key={j} x1={-90} x2={j === 3 ? 10 : 90} y1={-6 + j * 30} y2={-6 + j * 30} stroke={W(0.45)} strokeWidth={2} />)}
        <text x={0} y={130} textAnchor="middle" fill={col} fontFamily={display} fontSize={26}>{L}</text>
      </g>; })}
    <g transform={`translate(960,110) scale(${slamS(t, bPaper)})`} opacity={rp(t, bPaper - 0.05, 0.2)}><Pill x={0} y={0} s="real papers" size={40} /></g>
    {t >= bPaper && <Rings x={960} y={420} t={t} at={bPaper} c={C.peach} R={520} n={3} />}
  </Svg>;
};

// ── q13 · CRACK: "But every new sense can fool me." The six-sense ring cracks at 0 (shake); the lucky-backtest fan grows (more lines on
// "new sense"); ONE gold line lifts on top on "fool" + "lucky backtest" pill.
export const FoolMe: React.FC<{ t: number; bNew: number; bFool: number }> = ({ t, bNew, bFool }) => {
  const sx = shake(t, 0, 16); const ox = 560, oy = 560, fw = 1140, fh = 330; const tip = fanTip(ox, oy, fw, fh);
  const n = lerp(30, 159, rp(t, bNew, 0.8, EIO)); const g = rp(t, bFool - 0.1, 0.5, EIO);
  return <Svg>
    <g transform={`translate(${sx},0)`}>
      <circle cx={340} cy={460} r={170} fill="none" stroke={W(0.55)} strokeWidth={1.6} />
      {SENSES.map((_, k) => { const a = -Math.PI / 2 + (k / 6) * Math.PI * 2 + t * 0.3; return <g key={k} transform={`translate(${340 + Math.cos(a) * 170},${460 + Math.sin(a) * 170}) scale(0.42)`}><circle r={60} fill="rgba(4,9,13,0.8)" stroke={SENSE_COL[k]} strokeWidth={3} /><SenseGlyph k={k} t={t} /></g>; })}
      <Swarm x={340} y={460} r={90} t={t} n={240} o={0.6} />
      <Crack x={340} y={460} e={rp(t, 0, 0.35, EZ)} s={1.15} />
    </g>
    <line x1={510} y1={500} x2={ox} y2={oy} stroke={W(0.5)} strokeWidth={1.4} strokeDasharray="3 5" />
    <LuckyFan t={t} x={ox} y={oy} w={fw} h={fh} n={n} e={rp(t, 0.1, 1.0, EIO)} g={g} />
    {g > 0.9 && <Rings x={tip[0]} y={tip[1]} t={t} at={bFool + 0.3} c={GOLD} R={220} n={3} />}
    <g opacity={rp(t, bFool, 0.3)}><Pill x={Math.min(1660, tip[0])} y={Math.max(90, tip[1] - 80)} s="lucky backtest" size={34} /></g>
    <g opacity={rp(t, bNew, 0.3)}><Lb x={ox + 300} y={200} s="every try = a line" size={28} c={W(0.6)} /></g>
  </Svg>;
};

// ── loop + loop2 · "smarter bots?" (mint swarm + six senses orbiting) vs "better liars?" (lucky fan, gold on top); "?" lands on loop2.
export const Liars: React.FC<{ t: number; bSmart: number; bLoop2: number; bBetter: number; bLiars: number }> = ({ t, bSmart, bLoop2, bBetter, bLiars }) => {
  const lx = 520, ly = 430;
  return <Svg>
    <Swarm x={lx} y={ly} r={170} t={t + 7} n={520} species={[{ c: POS, share: rp(t, bSmart, 0.5) }]} />
    {SENSES.map((_, k) => { const a = (k / 6) * Math.PI * 2 + t * 0.6; return <g key={k} transform={`translate(${lx + Math.cos(a) * 230},${ly + Math.sin(a) * 230}) scale(0.36)`}><circle r={60} fill="rgba(4,9,13,0.8)" stroke={SENSE_COL[k]} strokeWidth={3} /><SenseGlyph k={k} t={t} /></g>; })}
    <g opacity={rp(t, bSmart - 0.1, 0.3)} transform={`translate(${lx},730) scale(${slamS(t, bSmart)})`}><Pill x={0} y={0} s="smarter bots?" size={38} /></g>
    <g opacity={rp(t, 0, 0.4) * lerp(0.45, 1, rp(t, bLoop2, 0.4))}><LuckyFan t={t} x={1180} y={500} w={560} h={220} n={110} e={1} g={rp(t, bBetter, 0.5)} /></g>
    <g opacity={rp(t, bBetter - 0.1, 0.3)} transform={`translate(1460,730) scale(${slamS(t, bBetter)})`}><Pill x={0} y={0} s="better liars?" size={38} bg={NEG} /></g>
    {t > bLoop2 - 0.1 && <QMark t={t} at={bLoop2 - 0.1} x={960} y={400} size={240} fs={false} />}
    {t >= bLiars && <Rings x={1460} y={500} t={t} at={bLiars} c={NEG} R={300} n={3} />}
  </Svg>;
};
