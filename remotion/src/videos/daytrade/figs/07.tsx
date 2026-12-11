// DAYTRADE v1 · 07_fanclub — second surprise: 89% of the profit came from buying; shorts lost −$3,095 in the never-seen years;
// shorting gravity on a ski jump; "NASDAQ FAN CLUB" with a stop-loss; riding until the bull market ends; trend ✓ / exit rule ?;
// MID CTA: the OpenHedge logo ALONE + an abstract index-line glyph with a dashed average band and IN/OUT markers (NO numbers, no third-party names);
// plug and play; hook "?" over the rectangle with a "+" upgrade badge.
// Printed numbers: 89 (SRC.side.fromBuys), −$3,095 (SRC.side.shortsUnseen), 2020–2026 years (SplitYears). Every line/ramp here is a GLYPH (no axis, no values).
// Also exports small shared helpers for figs/08 and figs/09 (Stamp, Toggle, Cell, Car, Human, Mug, ThinCard).
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, LILAC, POS, NEG, C, display, Link, Pulse, TickRing, arc, Glow, path, Strike, MoneyCount, OrbBox, SplitYears } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { sc, slamK, Pop, Halo, back, drift, Rings, Rays, slam } from "../../win90/figs/01";
import { Plug, shake } from "../../exits1/figs/01";
import { LogoAt } from "../../gpt2/media";

export { sc, slamK, Pop, Halo, back, drift, Rings, Rays, slam, shake };

// ───────────── shared helpers ─────────────
/** A rubber stamp that slams in at `at` (scale 2.2 → 1, rotated), double border, bold caps. */
export const Stamp: React.FC<{ x: number; y: number; s: string; t: number; at: number; c?: string; size?: number; rot?: number; o?: number }> = ({ x, y, s, t, at, c = NEG, size = 80, rot = -6, o = 1 }) => {
  const k = slam(t, at); if (k <= 0) return null; const w = s.length * size * 0.66 + size * 1.2, h = size * 1.7;
  return <g opacity={o * rp(t, at, 0.1)} transform={`translate(${x},${y}) rotate(${rot}) scale(${k})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} fill="rgba(4,9,13,0.7)" stroke={c} strokeWidth={5} />
    <rect x={-w / 2 + 12} y={-h / 2 + 12} width={w - 24} height={h - 24} rx={6} fill="none" stroke={c} strokeOpacity={0.55} strokeWidth={1.6} />
    <text y={size * 0.36} textAnchor="middle" fill={c} fontFamily={display} fontWeight={600} fontSize={size} letterSpacing="0.05em">{s}</text>
  </g>;
};

/** A switch: pill track + knob. Flips ON at `on` (knob slides, track fills `c`), back OFF at `off`. Label to the right. */
export const Toggle: React.FC<{ x: number; y: number; t: number; on: number; off?: number; on2?: number; c?: string; label?: string; size?: number; o?: number }> = ({ x, y, t, on, off, on2, c = POS, label, size = 1, o = 1 }) => {
  const g = c01(rp(t, on, 0.22, EZ) * (off === undefined ? 1 : 1 - rp(t, off, 0.22, EZ)) + (on2 === undefined ? 0 : rp(t, on2, 0.22, EZ))); const w = 120 * size, h = 58 * size;
  return <g opacity={o}>
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2} fill={c} fillOpacity={0.25 * g} stroke={g > 0.5 ? c : W(0.7)} strokeWidth={2.4} />
    <circle cx={lerp(x - w / 2 + h / 2, x + w / 2 - h / 2, g)} cy={y} r={h / 2 - 7} fill={g > 0.5 ? c : "#fff"} />
    {[on, off, on2].map((a, i) => a !== undefined && t >= a ? <Rings key={i} x={x} y={y} t={t} at={a} c={i === 1 ? "#fff" : c} R={110} n={2} /> : null)}
    {label && <Lb x={x + w / 2 + 26} y={y + 12} s={label} size={36} a="start" c={g > 0.5 ? "#fff" : W(0.7)} />}
  </g>;
};

/** A small cell (month / day / weekday slot). `lit` time fills it with `c`; `x` mark optional. */
export const Cell: React.FC<{ x: number; y: number; w: number; h: number; t: number; lit?: number; c?: string; lab?: string; mark?: boolean; o?: number; dash?: boolean }> = ({ x, y, w, h, t, lit, c = NEG, lab, mark, o = 1, dash = true }) => {
  const g = lit === undefined ? 0 : back(t, lit, 0.35); const gl = lit === undefined ? 0 : c01((t - lit) / 0.2);
  return <g opacity={o}>
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={10} fill={c} fillOpacity={0.22 * gl} stroke={gl > 0 ? c : W(0.35)} strokeWidth={gl > 0 ? 2.6 : 1.4} strokeDasharray={gl > 0 || !dash ? undefined : "6 6"}
      transform={g > 0 ? sc(x, y, lerp(1.25, 1, c01(g))) : undefined} />
    {mark && gl > 0 && <g stroke={c} strokeWidth={4} strokeLinecap="round"><line x1={x - w * 0.22 * gl} y1={y - h * 0.22 * gl} x2={x + w * 0.22 * gl} y2={y + h * 0.22 * gl} /><line x1={x + w * 0.22 * gl} y1={y - h * 0.22 * gl} x2={x - w * 0.22 * gl} y2={y + h * 0.22 * gl} /></g>}
    {lab && <Lb x={x} y={y + 10} s={lab} size={28} c={gl > 0 && !mark ? "#fff" : W(0.75)} />}
  </g>;
};

/** A little car glyph (body + cabin + wheels) centred at (x,y), tilted `rot` degrees. */
export const Car: React.FC<{ x: number; y: number; rot?: number; t: number; c?: string; k?: number }> = ({ x, y, rot = 0, t, c = POS, k = 1 }) => {
  const sp = t * 12;
  return <g transform={`translate(${x},${y}) rotate(${rot}) scale(${k})`}>
    <path d="M-46,-12 L-30,-14 L-18,-34 L18,-34 L32,-14 L46,-10 L46,6 L-46,6 Z" fill="rgba(4,9,13,0.75)" stroke={c} strokeWidth={2.6} strokeLinejoin="round" />
    <line x1={0} x2={0} y1={-32} y2={-14} stroke={c} strokeWidth={1.6} />
    {[-26, 26].map((wx) => <g key={wx} transform={`translate(${wx},8) rotate(${sp * 30})`}><circle r={11} fill="#04090D" stroke="#fff" strokeWidth={2.4} /><line x1={-7} x2={7} y1={0} y2={0} stroke="#fff" strokeWidth={1.6} /></g>)}
  </g>;
};

/** A thin-line person (head + shoulders). */
export const Human: React.FC<{ x: number; y: number; k?: number; c?: string; o?: number }> = ({ x, y, k = 1, c = "#fff", o = 1 }) => <g opacity={o} transform={`translate(${x},${y}) scale(${k})`}>
  <circle cy={-60} r={34} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={2.6} />
  <path d="M-70,50 C-70,-6 -36,-18 0,-18 C36,-18 70,-6 70,50" fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={2.6} strokeLinecap="round" />
</g>;

/** The rising trend GLYPH (decorative: no axis, no values). u ∈ [0,1] → point. */
const TX0 = 180, TX1 = 1740, TY0 = 760, TH = 470;
const trendY = (u: number) => TY0 - TH * (0.06 * u + 0.94 * Math.pow(u, 1.7)) + 16 * Math.sin(u * 26) * (0.3 + u);
const tp = (u: number) => [lerp(TX0, TX1, u), trendY(u)] as const;
const TREND = Array.from({ length: 141 }, (_, i) => tp(i / 140));
const tAng = (u: number) => { const a = tp(Math.max(0, u - 0.01)), b = tp(Math.min(1, u + 0.01)); return (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI; };
const Trend: React.FC<{ t: number; e: number; upTo?: number; o?: number; c?: string }> = ({ t, e, upTo = 1, o = 1, c = W(0.55) }) => {
  const pts = TREND.filter((_, i) => i / 140 <= upTo + 1e-6);
  return <g opacity={o}><Glow d={path(pts)} c={c} sw={2} e={e} />
    {[0, 1, 2].map((k) => { const ph = ((t * 0.18) + k / 3) % 1; if (ph > upTo * e) return null; const p = tp(ph); return <circle key={k} cx={p[0]} cy={p[1]} r={4} fill="#fff" opacity={0.7} />; })}</g>;
};

// ── s2 → grav · "Second surprise" pill · b89 PILL_UP: the share ring (89% arc mint, counts and lands) + "from buys" pill rises · b89b up-arrow flies into the ring
// · sh the small remainder arc "shorts" lights + "almost nothing" · sh2 SplitYears (GOLD half lights) · sh3 PILL_DOWN: coral "shorts" pill drops onto the GOLD half, −$3,095 counts and holds.
// b = [surprise, b89, came, buying, sh, nothing, sh2, unseen, sh3, three]
export const F1Buys: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bSur, b89, bCame, bBuy, bSh, bNoth, bSh2, bUn, bSh3, bThree] = b; const v = SRC.side.fromBuys; const cx = 560, cy = 470, R = 230;
  const cur = rp(t, b89, 1.0, EIO) * v; const rem = rp(t, bSh, 0.5, EZ); const dimRing = 1 - 0.45 * rp(t, bSh2, 0.5);
  const up = rp(t, bCame, 0.7, EIO);
  return <Svg>
    <Pop x={260} y={130} t={t} at={bSur - 0.2}><Pill x={260} y={130} s="surprise #2" size={34} bg={C.peach} /></Pop>
    <g opacity={dimRing}>
      <TickRing x={cx} y={cy} r={R + 30} t={t} n={100} major={10} c={W(0.35)} spin={4} e={rp(t, 0, 0.9)} />
      <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.5)" stroke={W(0.16)} strokeWidth={18} />
      {cur > 0.3 && <g><path d={arc(cx, cy, R, 0, cur / 100)} fill="none" stroke={POS} strokeWidth={18} strokeLinecap="round" />
        <path d={arc(cx, cy, R, 0, cur / 100)} fill="none" stroke={POS} strokeOpacity={0.15} strokeWidth={44} /></g>}
      {rem > 0 && <path d={arc(cx, cy, R, (v + 0.6) / 100, lerp(v + 0.6, 99.6, rem) / 100)} fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.85} />}
      <g transform={sc(cx, cy - 10, slamK(t, b89 + 1.0, 0.1))}><Big x={cx} y={cy + 40} s={`${Math.round(cur)}%`} size={150} c={t >= b89 + 1.0 ? POS : "#fff"} /></g>
      {t >= b89 + 1.0 && <Halo x={cx} y={cy} t={t} at={b89 + 1.0} c={POS} r0={R} R={120} />}
      <Lb x={cx} y={cy + 100} s="of the profit" size={30} c={W(0.7)} o={rp(t, b89 + 0.4, 0.4)} />
    </g>
    {/* the buy arrow flies into the ring */}
    {up > 0 && up < 1 && <g transform={`translate(${lerp(1300, cx, up)},${lerp(760, cy - 60, up) - Math.sin(up * Math.PI) * 120})`}><path d="M0,30 L0,-30 M-18,-12 L0,-30 L18,-12" stroke={POS} strokeWidth={5} fill="none" strokeLinecap="round" /></g>}
    <g transform={`translate(0,${lerp(60, 0, rp(t, b89, 0.45, EZ))})`} opacity={rp(t, b89, 0.25) * dimRing}><Pill x={cx} y={cy + R + 92} s="from buys" size={40} bg={POS} /></g>
    {t >= bBuy && <Pulse x={cx} y={cy} t={t} at={bBuy} c={POS} R={300} n={2} />}
    {/* shorts: the remainder */}
    {(() => { const a = -Math.PI / 2 + ((v + 100) / 2 / 100) * Math.PI * 2; const px = cx + Math.cos(a) * (R + 10), py = cy + Math.sin(a) * (R + 10); return <g>
      <Link x1={px} y1={py} x2={1000} y2={240} t={t} at={bSh} d={0.4} c="#fff" bend={0.15} />
      <Pop x={1110} y={230} t={t} at={bSh + 0.2}><Pill x={1110} y={230} s="shorts" size={38} /></Pop>
      <Pop x={1420} y={230} t={t} at={bNoth - 0.1}><Pill x={1420} y={230} s="almost nothing" size={34} /></Pop></g>; })()}
    {/* the never-seen years */}
    <SplitYears t={t} x={960} y={500} w={840} at={bSh2} r={bUn} labL="" labR="never seen" e={rp(t, bSh2, 0.3)} o={0.95} />
    {/* sh3: the coral pill drops onto the GOLD half, the loss counts */}
    {t >= bSh3 && (() => { const g = back(t, bSh3, 0.45); const yy = lerp(330, 430, c01(g)); return <g>
      <g transform={sc(1500, yy, Math.max(0.01, g))}><Pill x={1500} y={yy} s="shorts" size={36} bg={NEG} /></g>
      <Link x1={1500} y1={yy + 30} x2={1440} y2={680} t={t} at={bSh3 + 0.25} d={0.35} c={NEG} />
      <MoneyCount t={t} x={1380} y={800} v={SRC.side.shortsUnseen} at={bThree - 0.2} d={1.3} size={130} c={NEG} />
      {t >= bThree + 1.1 && <Halo x={1380} y={760} t={t} at={bThree + 1.1} c={NEG} r0={150} R={160} />}</g>; })()}
  </Svg>;
};

// ── grav → gen · "Nasdaq · this decade" (rising glyph), the bet "short" (coral down-arrow), grav2 "gravity" (a big down vector, the joke), grav3 the ski jump ramp:
// the dot slides down and LAUNCHES UP over the lip. The −$3,095 rides top-right. b = [nasdaq, decade, grav2, gravity, grav3, ski, jump]
export const F2Gravity: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bNq, bDec, bG2, bGrav, bG3, bSki, bJump] = b;
  // ramp glyph: in-run (cubic) then a lip
  const ramp = (u: number) => [lerp(260, 1180, u), 260 + 520 * Math.pow(Math.sin((u * Math.PI) / 2), 1.6) - (u > 0.82 ? Math.pow((u - 0.82) / 0.18, 2) * 90 : 0)] as const;
  const RP = Array.from({ length: 81 }, (_, i) => ramp(i / 80)); const lip = ramp(1);
  const draw = rp(t, 0.05, 0.9, EIO); const slide = rp(t, bG2, Math.max(0.5, bJump - bG2), (u) => u * u);
  const fly = rp(t, bJump, 0.9, EZ); const fx = lerp(lip[0], 1660, fly), fy = lip[1] - Math.sin(fly * Math.PI * 0.6) * 380;
  const pos = t < bJump ? ramp(slide) : ([fx, fy] as const);
  return <Svg>
    <TickRing x={1500} y={480} r={300} t={t} n={90} major={9} c={W(0.22)} spin={-3} e={rp(t, 0, 0.8)} />
    <Glow d={path(RP)} c="#fff" sw={2.4} e={draw} />
    <line x1={200} x2={lerp(200, 1760, draw)} y1={860} y2={860} stroke={W(0.25)} strokeWidth={1.4} strokeDasharray="4 8" />
    {fly > 0 && <path d={`M${lip[0]},${lip[1]} Q${lerp(lip[0], 1660, 0.45)},${lip[1] - 420} ${fx},${fy}`} fill="none" stroke={POS} strokeWidth={2.4} strokeDasharray="8 8" opacity={0.8} />}
    <circle cx={pos[0]} cy={pos[1] - 16} r={16} fill={POS} /><circle cx={pos[0]} cy={pos[1] - 16} r={30 + 6 * Math.sin(t * 6)} fill="none" stroke={POS} strokeOpacity={0.4} strokeWidth={2} />
    {t >= bJump && <Rays x={lip[0]} y={lip[1] - 20} t={t} at={bJump} c={POS} n={14} r0={30} r1={140} />}
    <Pop x={460} y={150} t={t} at={bNq - 0.1}><Pill x={460} y={150} s="Nasdaq" size={40} /></Pop>
    <Pop x={700} y={150} t={t} at={bDec - 0.1}><Pill x={700} y={150} s="this decade" size={34} /></Pop>
    {/* the bet: short = down */}
    <Pop x={1500} y={330} t={t} at={bNq + 0.2}><g><circle cx={1500} cy={330} r={70} fill="rgba(4,9,13,0.6)" stroke={NEG} strokeWidth={2.6} />
      <path d="M1500,290 L1500,370 M1474,344 L1500,370 L1526,344" stroke={NEG} strokeWidth={5} fill="none" strokeLinecap="round" />
      <Lb x={1500} y={440} s="short" size={34} c={NEG} /></g></Pop>
    {/* gravity vector */}
    {t >= bGrav - 0.2 && (() => { const g = rp(t, bGrav - 0.2, 0.5, EZ); return <g opacity={g * (1 - 0.6 * rp(t, bSki, 0.4))}>
      <line x1={1720} y1={240} x2={1720} y2={lerp(240, 640, g)} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      <path d={`M1696,${lerp(240, 640, g) - 26} L1720,${lerp(240, 640, g)} L1744,${lerp(240, 640, g) - 26}`} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
      <Pill x={1720} y={700} s="gravity" size={34} /></g>; })()}
    <Pop x={lip[0] + 40} y={lip[1] + 70} t={t} at={bSki - 0.1}><Pill x={lip[0] + 40} y={lip[1] + 70} s="ski jump" size={34} bg={POS} /></Pop>
    <g opacity={0.5}><Pill x={1680} y={110} s={`shorts ${"−"}$3,095`} size={28} bg={NEG} /></g>
  </Svg>;
};

// ── gen → car · the rectangle draws + breaks out (mint), "genius" pill struck, club STAMP "NASDAQ FAN CLUB" slams, club2 the stop line draws + "with a stop-loss".
// b = [rectangle, genius, club, fan, club2, stoploss]
export const F3Club: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bRect, bGen, bClub, bFan, bClub2, bStop] = b;
  return <Svg>
    <OrbBox t={t} x={300} y={170} w={1320} h={260} at={0} ext={0.4} brk={bRect + 0.2} stp={bClub2} o={1 - 0.35 * rp(t, bClub, 0.4)} />
    <Pop x={1450} y={150} t={t} at={bGen - 0.15}><Pill x={1450} y={150} s="genius" size={40} /></Pop>
    <Strike x={1450} y={146} w={190} t={t} at={bGen + 0.35} c="#fff" />
    <g transform={`translate(${shake(t, bClub, 12)},0)`}><Stamp x={960} y={680} s="NASDAQ FAN CLUB" t={t} at={bClub} c={POS} size={78} rot={-5} /></g>
    {t >= bClub && <Halo x={960} y={680} t={t} at={bClub} c={POS} r0={260} R={260} />}
    <Pop x={960} y={850} t={t} at={bStop - 0.1}><Pill x={960} y={850} s="with a stop-loss" size={38} bg={NEG} /></Pop>
    <Pulse x={300 + (1320 / 13) * 0.5} y={300} t={t} at={0.3} c={W(0.6)} R={200} n={2} />
  </Svg>;
};

// ── car → bridge · the rectangle waits at the start (clock ring), "prove it's going up" ✓, car2 the car appears and drives up the rising GLYPH line, "works beautifully",
// until2 a dashed wall ahead + "until the bull market ends?" pill; at "ends" the line beyond the wall turns dashed/unknown. b = [waits, prove, up, car2, car, works, until2, bull, ends]
export const F4Car: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bWait, bProve, bUp, bCar2, bCar, bWorks, bUntil, bBull, bEnds] = b; const WALL = 0.86;
  const e = rp(t, 0.05, 1.0, EIO); const u = lerp(0.06, WALL - 0.04, rp(t, bCar2, Math.max(0.5, bEnds - bCar2), (x) => x)); const p = tp(u);
  const s = tp(0.06); const wall = tp(WALL);
  return <Svg>
    <Trend t={t} e={e} upTo={WALL} />
    <path d={path(TREND.filter((_, i) => i / 140 >= WALL))} fill="none" stroke={W(0.3)} strokeWidth={2} strokeDasharray="6 10" opacity={rp(t, bEnds, 0.5)} />
    {/* waiting box + clock */}
    <g opacity={1 - 0.5 * rp(t, bCar2, 0.5)}>
      <rect x={s[0] - 40} y={s[1] - 60} width={80} height={60} fill={POS} fillOpacity={0.1} stroke="#fff" strokeWidth={2.4} />
      <circle cx={s[0]} cy={s[1] - 170} r={58} fill="rgba(4,9,13,0.6)" stroke={W(0.6)} strokeWidth={2} />
      <line x1={s[0]} y1={s[1] - 170} x2={s[0] + Math.cos(t * 3) * 40} y2={s[1] - 170 + Math.sin(t * 3) * 40} stroke={POS} strokeWidth={3} strokeLinecap="round" />
      <Pop x={s[0] + 150} y={s[1] - 170} t={t} at={bWait - 0.1}><Pill x={s[0] + 150} y={s[1] - 170} s="waits" size={34} /></Pop>
    </g>
    <Pop x={560} y={230} t={t} at={bProve - 0.1}><g><circle cx={460} cy={230} r={34} fill={POS} /><path d="M446,231 L456,241 L474,221" fill="none" stroke="#0A0A0A" strokeWidth={5} strokeLinecap="round" /><Pill x={640} y={230} s="going up" size={36} bg={POS} /></g></Pop>
    {t >= bUp && <Pulse x={460} y={230} t={t} at={bUp} c={POS} R={160} n={2} />}
    {t >= bCar2 - 0.1 && <g opacity={rp(t, bCar2 - 0.1, 0.25)}><Car x={p[0]} y={p[1] - 22} rot={tAng(u)} t={t} k={lerp(1.6, 1.25, rp(t, bCar2, 0.4))} />
      {t >= bCar && <Rings x={p[0]} y={p[1]} t={t} at={bCar} c={POS} R={160} n={2} />}</g>}
    {/* works beautifully: sparkles behind the car */}
    {t >= bWorks && Array.from({ length: 10 }, (_, i) => { const uu = u - 0.02 - i * 0.025; if (uu < 0.06) return null; const q = tp(uu); const tw = 0.5 + 0.5 * Math.sin(t * 8 + i);
      return <circle key={i} cx={q[0]} cy={q[1] - 30 - 20 * tw} r={3 + 3 * tw} fill={POS} opacity={0.8 * rp(t, bWorks + i * 0.05, 0.3) * tw} />; })}
    <Pop x={1000} y={830} t={t} at={bWorks + 0.1}><Pill x={1000} y={830} s="works beautifully" size={36} bg={POS} /></Pop>
    {/* the wall */}
    {t >= bUntil - 0.1 && <g opacity={rp(t, bUntil - 0.1, 0.4)}>
      <line x1={wall[0]} x2={wall[0]} y1={wall[1] - 200} y2={wall[1] + 260} stroke={C.peach} strokeWidth={3} strokeDasharray="10 10" />
      <Big x={wall[0] + 70} y={wall[1] - 120} s="?" size={110} c={C.peach} />
      <Pulse x={wall[0]} y={wall[1]} t={t} at={bUntil} c={C.peach} R={180} n={2} /></g>}
    <Pop x={1340} y={160} t={t} at={bBull - 0.15}><Pill x={1340} y={160} s="until the bull market ends?" size={36} bg={C.peach} /></Pop>
  </Svg>;
};

// ── bridge → oh · the same rising glyph + car; "trend ✓" (mint), bridge2 "exit rule ?" with an empty dashed exit gate on the line. No third-party names here (crossfade into the OH logo).
// b = [trend, problem, bridge2, without, exit, rule]
export const F5Bridge: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bTr, bProb, bB2, bWo, bExit, bRule] = b; const u = lerp(0.55, 0.8, rp(t, 0, 5, (x) => x)); const p = tp(u); const g = tp(0.9);
  return <Svg>
    <Trend t={t} e={1} upTo={1} o={0.8} />
    <Car x={p[0]} y={p[1] - 22} rot={tAng(u)} t={t} k={1.25} />
    <Pop x={520} y={230} t={t} at={bTr - 0.1}><g><Pill x={500} y={230} s="trend" size={44} bg={POS} /><g transform="translate(640,230)"><circle r={30} fill={POS} /><path d="M-13,1 L-3,11 L14,-9" fill="none" stroke="#0A0A0A" strokeWidth={5} strokeLinecap="round" /></g></g></Pop>
    <Pop x={560} y={330} t={t} at={bProb - 0.1}><Pill x={560} y={330} s="not the problem" size={32} /></Pop>
    {/* exit gate */}
    {t >= bB2 && <g opacity={rp(t, bB2, 0.4)}>
      <rect x={g[0] - 50} y={g[1] - 180} width={100} height={170} rx={8} fill="none" stroke={C.peach} strokeWidth={2.6} strokeDasharray="8 8" />
      <Big x={g[0]} y={g[1] - 70} s="?" size={90} c={C.peach} />
      <Pulse x={g[0]} y={g[1] - 95} t={t} at={bExit} c={C.peach} R={200} n={3} /></g>}
    <Pop x={1380} y={840} t={t} at={bExit - 0.1}><Pill x={1380} y={840} s="exit rule ?" size={48} bg={C.peach} /></Pop>
    <Link x1={1380} y1={800} x2={g[0]} y2={g[1] - 10} t={t} at={bRule} d={0.4} c={C.peach} bend={0.15} />
    <Pop x={560} y={430} t={t} at={bWo - 0.1}><Pill x={560} y={430} s="without an exit" size={32} bg={NEG} /></Pop>
  </Svg>;
};

// ── oh → comes · MID CTA. OpenHedge logo ALONE (big_reveal at `oh`), "my company" pill; an abstract index-line GLYPH (no axis, no values) draws;
// rule: the dashed AVERAGE band + "average rule" pill, IN markers (mint); vol: two "volume" / "volatility" gauges swing; out: OUT markers + switch off; vol2: back in + switch on.
// NO numbers, NO third-party names in this frame. b = [oh, founded, rule, in, vol, out, vol2]
const IDX = (() => { const N = 170; const v = Array.from({ length: N }, (_, i) => { const u = i / (N - 1); return 0.62 * u + 0.17 * Math.sin(u * 8.2 - 0.4) + 0.045 * Math.sin(u * 31) + 0.02 * Math.sin(u * 67); });
  const W2 = 16; const avg = v.map((_, i) => { const a = Math.max(0, i - W2); const s = v.slice(a, i + 1); return s.reduce((x, y) => x + y, 0) / s.length; });
  const ups: number[] = [], dns: number[] = []; for (let i = W2 + 2; i < N; i++) { const d0 = v[i - 1] - avg[i - 1], d1 = v[i] - avg[i]; if (d0 <= 0 && d1 > 0) ups.push(i); if (d0 >= 0 && d1 < 0) dns.push(i); }
  const lo = Math.min(...v, ...avg), hi = Math.max(...v, ...avg); const X = (i: number) => 200 + (i / (N - 1)) * 1520, Y = (y: number) => 760 - ((y - lo) / (hi - lo)) * 420;
  return { N, line: v.map((y, i) => [X(i), Y(y)] as const), avg: avg.map((y, i) => [X(i), Y(y)] as const), ups, dns }; })();
export const F6OH: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bOh, bFd, bRule, bIn, bVol, bOut, bBack] = b; const draw = rp(t, bOh + 0.2, 2.6, EIO); const band = rp(t, bRule, 1.2, EIO);
  const pre = 1 - rp(t, bOh, 0.3); const sw = (k: number) => Math.sin(t * (3 + k) + k) * 0.5 * rp(t, bVol, 0.4);
  const marks = (ids: number[], at: number, c: string, lab: string) => ids.map((i, j) => { const p = IDX.line[i]; return <Pop key={`${lab}${i}`} x={p[0]} y={p[1]} t={t} at={at + j * 0.12}>
    <g><circle cx={p[0]} cy={p[1]} r={11} fill={c} /><circle cx={p[0]} cy={p[1]} r={22 + 4 * Math.sin(t * 5 + i)} fill="none" stroke={c} strokeOpacity={0.5} strokeWidth={2} />
      <line x1={p[0]} x2={p[0]} y1={p[1] + (lab === "in" ? 24 : -24)} y2={p[1] + (lab === "in" ? 70 : -70)} stroke={c} strokeWidth={1.6} strokeDasharray="3 5" />
      <Pill x={p[0]} y={p[1] + (lab === "in" ? 98 : -98)} s={lab} size={28} bg={c === POS ? POS : undefined} /></g></Pop>; });
  const firstUp = IDX.ups.slice(0, 1), outs = IDX.dns.slice(0, 2), backs = IDX.ups.slice(1, 3);
  return <>
    <Svg>
      {/* pre-reveal: converging ring (build-up into the reveal) */}
      {pre > 0 && <circle cx={960} cy={150} r={lerp(520, 60, rp(t, 0, bOh, EIO))} fill="none" stroke="#fff" strokeOpacity={0.5 * pre} strokeWidth={2} />}
      {t >= bOh && <><Rings x={960} y={150} t={t} at={bOh} c="#fff" R={420} n={4} /><Rays x={960} y={150} t={t} at={bOh} c="#fff" n={20} r0={110} r1={200} /></>}
      <TickRing x={960} y={150} r={120} t={t} n={72} major={6} c={W(0.35)} spin={5} e={rp(t, bOh, 0.8)} />
      {/* average band (dashed) */}
      {band > 0 && <g><path d={path(IDX.avg)} fill="none" stroke={W(0.12)} strokeWidth={34} pathLength={1} strokeDasharray={`${band} 1`} strokeLinecap="round" />
        <path d={path(IDX.avg)} fill="none" stroke="#fff" strokeOpacity={0.75} strokeWidth={2.2} strokeDasharray="10 9" opacity={band} /></g>}
      <Glow d={path(IDX.line)} c={POS} sw={2.4} e={draw} />
      {draw > 0 && draw < 1 && (() => { const p = IDX.line[Math.min(IDX.N - 1, Math.floor(draw * (IDX.N - 1)))]; return <circle cx={p[0]} cy={p[1]} r={8} fill={POS} />; })()}
      <Pop x={400} y={330} t={t} at={bOh + 0.5}><Pill x={400} y={330} s="leveraged index" size={36} /></Pop>
      <Pop x={1560} y={800} t={t} at={bRule + 0.15}><Pill x={1560} y={800} s="average rule" size={36} /></Pop>
      {marks(firstUp, bIn, POS, "in")}
      {marks(outs, bOut, "#fff", "out")}
      {marks(backs, bBack, POS, "in")}
      {/* volume + volatility gauges */}
      {[0, 1].map((k) => { const gx = 330 + k * 300, gy = 860, g = rp(t, bVol + k * 0.25, 0.4, EZ); const a = -Math.PI / 2 + sw(k) * 1.4;
        return <g key={k} opacity={g} transform={sc(gx, gy, lerp(0.6, 1, g))}>
          <path d={`M${gx - 52},${gy} A52,52 0 0 1 ${gx + 52},${gy}`} fill="none" stroke={W(0.6)} strokeWidth={2.2} />
          <line x1={gx} y1={gy} x2={gx + Math.cos(a) * 46} y2={gy + Math.sin(a) * 46} stroke={C.peach} strokeWidth={3} strokeLinecap="round" />
          <Lb x={gx + 72} y={gy + 10} s={k ? "volatility" : "volume"} size={30} a="start" c="#fff" /></g>; })}
      <Toggle x={1560} y={880} t={t} on={bIn} off={bOut} on2={bBack} c={POS} />
    </Svg>
    <LogoAt slug="openhedge" t={t} at={bOh} x={760} y={150} h={86} />
    <Svg><Pop x={960} y={300} t={t} at={bFd - 0.1}><Pill x={960} y={300} s="my company" size={34} /></Pop></Svg>
  </>;
};

// ── comes → hook · PLUG: the plug slides in and CLICKS exactly on `plug` (switch), "</>" appears and is struck on "code", "plug and play". Small OpenHedge logo stays on top.
export const F7Plug: React.FC<{ t: number; click: number; code: number }> = ({ t, click, code }) => <>
  <Plug t={t} click={click} bRun={99} bCode={code} />
  <LogoAt slug="openhedge" t={t} at={0} x={900} y={150} h={64} />
</>;

// ── hook → end · the rectangle again; "the internet" = speech bubbles with "+" pop around it; "smarter?" pill; a LILAC "+" upgrade badge snaps onto the box;
// hook2 TRANSITION: the "?" lands over the rectangle. b = [internet, swears, rectangle, smarter, hook2, tested]
export const F8Hook: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bNet, bSw, bRect, bSm, bH2, bTest] = b; const bub = [[300, 250], [1620, 260], [260, 760], [1660, 740], [960, 160]] as const;
  return <Svg>
    <g opacity={1 - 0.5 * rp(t, bH2, 0.4)}><OrbBox t={t} x={560} y={330} w={800} h={240} at={0} ext={0.3} brk={bRect} lab={false} /></g>
    {bub.map(([x, y], i) => <Pop key={i} x={x} y={y} t={t} at={bNet + i * 0.14}><g transform={`translate(${x},${y + drift(t, i, 6)})`}>
      <path d="M-80,-44 H80 A20,20 0 0 1 100,-24 V24 A20,20 0 0 1 80,44 H-30 L-56,70 L-50,44 H-80 A20,20 0 0 1 -100,24 V-24 A20,20 0 0 1 -80,-44 Z" fill="rgba(4,9,13,0.6)" stroke={W(0.6)} strokeWidth={2} />
      <path d="M0,-18 V18 M-18,0 H18" stroke={LILAC} strokeWidth={4} strokeLinecap="round" /></g></Pop>)}
    <Pop x={960} y={720} t={t} at={bSw - 0.1}><Pill x={960} y={720} s="the internet swears" size={34} /></Pop>
    <Pop x={960} y={820} t={t} at={bSm - 0.15}><Pill x={960} y={820} s="smarter?" size={46} bg={LILAC} /></Pop>
    <Pop x={700} y={350} t={t} at={bSm}><g><circle cx={700} cy={350} r={34} fill={LILAC} /><path d="M700,334 V366 M684,350 H716" stroke="#0A0A0A" strokeWidth={5} strokeLinecap="round" /></g></Pop>
    {t >= bH2 && <QMark t={t} at={bH2} x={760} y={440} size={300} fs={false} />}
    <Pop x={1400} y={600} t={t} at={bTest - 0.1}><Pill x={1400} y={600} s="tested" size={40} /></Pop>
  </Svg>;
};

