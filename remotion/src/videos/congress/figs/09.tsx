// CONGRESS v1 · 09_pelosi — native figures (filter-free). Round 6: Nancy Pelosi.
// Printed numbers (SRC.pelosi / SRC.open): +11.2% (spoken "eleven"), luck 3%, +7.8%, luck 16%, +2.5% without NVDA, luck 55%, 148 of 158,
// 31.5 / 20.5 / 35.8 %/yr, S&P 14.2 %/yr, NANC 22.6 vs 45.6 %/yr since 2023, 78% call options. Rates = straight rays (a rate, not a path).
// Schematic (unlabelled, no values): the portfolio ring dots, the 7 equal tech rings, the ± "louder" band, the member rings feeding NANC.
import React from "react";
import { Svg, Lb, Big, Pill, Glow, TickRing, W, rp, lerp, c01, EIO, EZ, GOLD, TEAL, LILAC, POS, NEG, C, display, Pulse, Link, arc, count, fmtN,
  Clock45, VsBars, LuckDial, PhotoRing, Capitol } from "../motifs";
import { Ladder, QMark } from "../story";
import { Pop, PPill } from "../../knew/figs/08";
import { Ck } from "../../knew/figs/03";
import { Rings } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { LogoAt } from "../../gpt2/media";
import { SRC } from "../data";

const PE = SRC.pelosi;

/** Coral X badge (the "✗" twin of Ck). */
export const Xk: React.FC<{ x: number; y: number; r?: number; e?: number }> = ({ x, y, r = 22, e = 1 }) => e <= 0 ? null :
  <g transform={`translate(${x},${y}) scale(${e})`}><circle r={r} fill={NEG} /><path d={`M${-r * 0.35},${-r * 0.35} L${r * 0.35},${r * 0.35} M${r * 0.35},${-r * 0.35} L${-r * 0.35},${r * 0.35}`} stroke="#0A0A0A" strokeWidth={r * 0.2} strokeLinecap="round" /></g>;

/** Generic person glyph in a ring (no portrait, no name): head + shoulders. */
export const PersonRing: React.FC<{ t: number; x: number; y: number; r?: number; c?: string; e?: number; dash?: boolean }> = ({ t, x, y, r = 100, c = W(0.7), e = 1, dash = true }) => e <= 0 ? null :
  <g opacity={c01(e * 2)} transform={`translate(${x},${y}) scale(${0.85 + 0.15 * e})`}>
    <circle r={r} fill="rgba(4,9,13,0.55)" stroke={c} strokeWidth={2.2} strokeDasharray={dash ? "6 7" : undefined} />
    <circle cy={-r * 0.22} r={r * 0.26} fill="none" stroke={c} strokeWidth={2.4} />
    <path d={`M${-r * 0.5},${r * 0.62} C${-r * 0.5},${r * 0.12} ${r * 0.5},${r * 0.12} ${r * 0.5},${r * 0.62}`} fill="none" stroke={c} strokeWidth={2.4} strokeLinecap="round" />
    <TickRing x={0} y={0} r={r + 14} t={t} n={60} major={5} c={W(0.3)} spin={-5} />
  </g>;

/** Annual-rate fan (variant of motifs RateFan with non-colliding labels): straight rays from one origin, rise = v·px.
 *  Each ray draws from `at` over `d` (default 0.8) while its value counts and lands exactly; label beside (lab="right") or under ("below"). */
export type Ray = { k: string; v: number; c: string; at: number; d?: number };
export const Fan: React.FC<{ t: number; rays: Ray[]; x0?: number; y0?: number; len?: number; px?: number; size?: number; lab?: "right" | "below"; o?: number; dim?: number[] }> =
  ({ t, rays, x0 = 240, y0 = 820, len = 980, px = 17, size = 64, lab = "right", o = 1, dim = [] }) =>
  <g opacity={o}>
    <line x1={x0 - 20} x2={x0 + len + 60} y1={y0} y2={y0} stroke={W(0.35)} strokeWidth={1.4} />
    <line x1={x0} x2={x0} y1={y0} y2={y0 - 660} stroke={W(0.18)} strokeWidth={1.2} strokeDasharray="2 8" />
    <Lb x={x0 + len + 60} y={y0 + 46} s="per year" size={28} c={W(0.55)} a="end" />
    <circle cx={x0} cy={y0} r={8 + 2 * Math.sin(t * 3)} fill="#fff" />
    {rays.map((r, i) => { const d = r.d ?? 0.8; if (t < r.at) return null; const e = rp(t, r.at, d, EIO); const x1 = x0 + len, y1 = y0 - r.v * px;
      const tx = lerp(x0, x1, e), ty = lerp(y0, y1, e); const val = t >= r.at + d ? r.v : r.v * e; const dm = dim.includes(i) ? 0.4 : 1;
      return <g key={i} opacity={dm}>
        <Glow d={`M${x0},${y0} L${x1},${y1}`} c={r.c} sw={2.6} e={e} />
        <circle cx={tx} cy={ty} r={9} fill={r.c} />
        <circle cx={tx} cy={ty} r={20 + 3 * Math.sin(t * 3 + i)} fill="none" stroke={r.c} strokeOpacity={0.45} strokeWidth={1.5} />
        <Big x={tx + 30} y={ty + size * 0.34} s={`${val.toFixed(1)}%`} size={size} c={r.c} a="start" o={c01((t - r.at) / 0.2)} />
        {lab === "right" ? <Lb x={tx + 30 + size * 2.95} y={ty + 11} s={r.k} size={30} c={W(0.85)} a="start" o={e} />
          : <Lb x={tx + 32} y={ty + size * 0.34 + 42} s={r.k} size={30} c={W(0.85)} a="start" o={e} />}
        {t >= r.at + d && <Rings x={x1} y={y1} t={t} at={r.at + d} c={r.c} R={150} n={2} />}
      </g>; })}
  </g>;

// ── s6 · BIG REVEAL: the ladder lights ROUND 6; Pelosi's portrait lands in the centre on "Nancy", name pill on "Pelosi".  b = [nancy, pelosi]
export const Round6: React.FC<{ t: number; b: number[] }> = ({ t, b }) =>
  <Ladder t={t} step={6}>
    <circle cx={600} cy={500} r={58} fill="#04090D" opacity={rp(t, b[0] - 0.1, 0.3)} />
    <PhotoRing t={t} slug="nancy-pelosi" name="Nancy Pelosi" x={600} y={500} r={52} at={b[0]} pill={false} c={C.peach} />
    {t >= b[0] && <Rings x={600} y={500} t={t} at={b[0]} c={C.peach} R={300} n={3} />}
    <PPill x={1440} y={862} s="Nancy Pelosi" t={t} at={b[1] - 0.1} size={36} />
    <Link x1={1300} y1={862} x2={660} y2={540} t={t} at={b[1]} d={0.5} c={C.peach} bend={0.15} />
  </Ladder>;

// ── b112 slam (bar slams up) → "eleven" halo → "later" pill · l3 confirm (luck dial 3 %) · real ("genuine" + check).
//   b = [eleven, later, l3, three, real, genuine]
export const Edge09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const bx = 820, y0 = 640, sc = 22; const k = 1 + 0.06 * slam(t, 0.05) * (t < 0.5 ? 1 : 0);
  return <Svg>
    <PhotoRing t={t} slug="nancy-pelosi" name="Nancy Pelosi" x={300} y={330} r={100} at={0} size={30} />
    <Link x1={410} y1={360} x2={bx - 80} y2={y0 - 140} t={t} at={0.15} d={0.45} c={POS} bend={-0.15} />
    <g transform={`translate(${bx},${y0}) scale(${k}) translate(${-bx},${-y0})`}>
      <VsBars t={t} items={[{ k: "her buys", v: PE.edge }]} land={[0.05]} x={bx} y0={y0} scale={sc} bw={140} size={96} gap={340} />
    </g>
    {t >= b[0] && <Pulse x={bx} y={y0 - PE.edge * sc} t={t} at={b[0]} c={POS} R={260} n={2} />}
    <PPill x={bx} y={770} s="1 year later" t={t} at={b[1] - 0.1} size={32} />
    <LuckDial t={t} v={PE.luck} x={1470} y={380} r={170} at={b[3] - 0.6} d={0.6} e={rp(t, b[2] - 0.05, 0.5)} />
    {t >= b[3] && <Pulse x={1470} y={380} t={t} at={b[3]} c={LILAC} R={260} n={2} />}
    <Link x1={bx + 100} y1={y0 - PE.edge * sc - 60} x2={1290} y2={360} t={t} at={b[2]} d={0.5} c={W(0.6)} bend={-0.12} />
    <Pop x={1470} y={800} t={t} at={b[5] - 0.15}><Pill x={1470} y={800} s="genuine" bg={POS} size={38} /><Ck x={1610} y={800} r={26} /></Pop>
    {t >= b[5] && <Rings x={1470} y={800} t={t} at={b[5]} c={POS} R={200} n={2} />}
  </Svg>;
};

// ── pub ticking: the 45-day clock sweeps, white "public" dot on "public" → p78 pill_down: a second bar appears at 11.2 and DROPS to 7.8 ("drops"),
//   l16 glitch (dial 16 %), cost: coral bracket = the part the delay eats.  b = [public, p78, drops, l16, sixteen, cost]
export const Delay09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const y0 = 640, sc = 22, bx0 = 760, bx1 = 1060; const dropE = rp(t, b[1] + 0.1, 0.9, EIO); const v2 = t >= b[1] + 1.0 ? PE.after : lerp(PE.edge, PE.after, dropE);
  const show2 = t >= b[1] - 0.05; const sx = shake(t, b[3], 16);
  const yTop = y0 - PE.edge * sc, yLow = y0 - PE.after * sc; const ce = rp(t, b[5], 0.5, EIO);
  return <Svg>
    <Clock45 t={t} x={300} y={410} r={170} day={45} at={0} d={b[0]} pub={b[0]} size={30} />
    <PPill x={300} y={672} s="public" t={t} at={b[0]} size={32} />
    <Link x1={300} y1={250} x2={bx1 - 40} y2={yTop - 90} t={t} at={b[0] + 0.25} d={0.6} c="#fff" bend={-0.2} />
    <VsBars t={t} items={show2 ? [{ k: "at the trade", v: PE.edge }, { k: "after public", v: Math.round(v2 * 10) / 10 }] : [{ k: "at the trade", v: PE.edge }]}
      land={[-1, -1]} x={show2 ? 910 : bx0} y0={y0} gap={300} bw={120} scale={sc} size={72} hl={show2 ? 1 : undefined} />
    {t >= b[1] + 1.0 && <Pulse x={bx1} y={yLow} t={t} at={b[1] + 1.0} c={POS} R={200} n={2} />}
    {/* cost: coral bracket beside the second bar = the gap 11.2 → 7.8 (no extra number) */}
    {ce > 0 && <g opacity={ce}>
      <line x1={bx0 + 70} x2={1190} y1={yTop} y2={yTop} stroke={NEG} strokeWidth={2} strokeDasharray="5 7" />
      <path d={`M1190,${yTop} H1215 V${lerp(yTop, yLow, ce)} H1190`} fill="none" stroke={NEG} strokeWidth={4} strokeLinecap="round" />
      <rect x={1205} y={yTop} width={20} height={(yLow - yTop) * ce} fill={NEG} fillOpacity={0.25} />
    </g>}
    <PPill x={1060} y={250} s="the delay eats it" t={t} at={b[5] + 0.3} bg={NEG} size={32} />
    <g transform={`translate(${sx},0)`}>
      <LuckDial t={t} v={PE.afterLuck} x={1620} y={400} r={150} size={84} at={b[4] - 0.55} d={0.55} e={rp(t, b[3] - 0.05, 0.4)} />
    </g>
  </Svg>;
};

// ── nv impact_metal: the portfolio ring slams, NVDA ring pulled out on "Nvidia" → p25 drop_bass: bar 7.8 → 2.5 → l55 glitch: dial 55 % → one: "one stock".
//   b = [nvidia, p25, five, l55, one(cue), one(word)]
export const Nvda09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const px = 330, py = 400, pr = 170; const k = t < 0.6 ? 1 + 0.08 * slam(t, 0.02) : 1; const pull = rp(t, b[0] - 0.1, 0.8, EIO);
  const nx = lerp(px + pr * 0.55, 560, pull), ny = lerp(py - pr * 0.55, 160, pull);
  const y0 = 640, sc = 22, bx1 = 1060; const show2 = t >= b[1] - 0.05; const dropE = rp(t, b[1] + 0.1, 0.9, EIO); const v2 = t >= b[1] + 1.0 ? PE.exNvda : lerp(PE.after, PE.exNvda, dropE);
  const sx = shake(t, b[3], 16);
  return <Svg>
    <g transform={`translate(${px},${py}) scale(${k}) translate(${-px},${-py})`}>
      <circle cx={px} cy={py} r={pr} fill="rgba(4,9,13,0.5)" stroke={W(0.45)} strokeWidth={1.8} strokeDasharray="6 8" />
      <TickRing x={px} y={py} r={pr + 14} t={t} n={90} major={9} c={W(0.3)} spin={4} />
      {Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2 + t * 0.25; const rr = pr * (0.35 + 0.45 * ((i * 7) % 5) / 4);
        return <circle key={i} cx={px + Math.cos(a) * rr} cy={py + Math.sin(a) * rr} r={7} fill="none" stroke={W(0.5)} strokeWidth={1.5} />; })}
      <Lb x={px} y={py + pr + 60} s="her portfolio" size={30} c={W(0.7)} />
    </g>
    <Link x1={px + pr * 0.55} y1={py - pr * 0.55} x2={nx} y2={ny} t={t} at={b[0]} d={0.6} c={NEG} />
    <g transform={`translate(${nx},${ny}) scale(${1 + 0.15 * slam(t, b[0] + 0.7)})`}>
      <circle r={74} fill="rgba(4,9,13,0.8)" stroke={POS} strokeWidth={3} /><circle r={86 + 4 * Math.sin(t * 4)} fill="none" stroke={POS} strokeOpacity={0.35} strokeWidth={6} />
      <text y={14} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={40} fontWeight={500}>NVDA</text>
    </g>
    {t >= b[0] && <Rings x={nx} y={ny} t={t} at={b[0] + 0.7} c={POS} R={160} n={2} />}
    <VsBars t={t} items={show2 ? [{ k: "with NVDA", v: PE.after }, { k: "without NVDA", v: Math.round(v2 * 10) / 10 }] : [{ k: "with NVDA", v: PE.after }]}
      land={[-1, -1]} x={show2 ? 910 : 760} y0={y0} gap={300} bw={120} scale={sc} size={72} hl={show2 ? 1 : undefined} />
    {t >= b[1] + 1.0 && <Pulse x={bx1} y={y0 - PE.exNvda * sc} t={t} at={b[1] + 1.0} c={POS} R={180} n={2} />}
    <g transform={`translate(${sx},0)`}>
      <LuckDial t={t} v={PE.exNvdaLuck} x={1620} y={400} r={150} size={84} at={b[3]} d={0.8} e={rp(t, b[1], 0.5)} label="match it" />
    </g>
    <PPill x={910} y={200} s="one stock" t={t} at={b[4]} bg={NEG} size={38} />
    <Link x1={800} y1={200} x2={nx + 80} y2={ny + 20} t={t} at={b[5]} d={0.4} c={NEG} />
    {t >= b[5] && <Pulse x={nx} y={ny} t={t} at={b[5]} c={NEG} R={200} n={2} />}
  </Svg>;
};

// ── sp shutter: her ring + an (unnamed) spouse ring; 158 dots → n148 ROLL 1.0 s off 0.2 lights 148 → joke pop "copy him", mint pulse on "him".
//   b = [husband's, n148, fifty-eight, joke, him]
export const Spouse09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const N = PE.trades, M = PE.spouse; const r0 = b[1] + 0.2; const v = Math.round(count(t, r0, 1.0, M)); const landed = t >= r0 + 1.0;
  const cx = 1280, cy = 400; const GA = Math.PI * (3 - Math.sqrt(5));
  return <Svg>
    {t < 0.5 && <Rings x={cx} y={cy} t={t} at={0} c="#fff" R={360} n={2} />}
    <PhotoRing t={t} slug="nancy-pelosi" name="Nancy Pelosi" x={330} y={290} r={92} at={0} pill={false} />
    <PersonRing t={t} x={330} y={620} r={92} c={TEAL} e={rp(t, b[0] - 0.4, 0.5)} />
    <Link x1={330} y1={390} x2={330} y2={520} t={t} at={b[0] - 0.3} d={0.4} c={W(0.5)} />
    <PPill x={330} y={790} s="her husband" t={t} at={b[0]} bg={TEAL} size={32} />
    {Array.from({ length: N }, (_, i) => { const rr = 14 * Math.sqrt(i + 0.5) * 1.55; const a = i * GA + t * 0.04; const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
      const e = rp(t, 0.05 + (i / N) * 0.6, 0.3); const lit = i < v;
      return <circle key={i} cx={x} cy={y} r={lit ? 8 : 6} fill={lit ? TEAL : "none"} stroke={lit ? TEAL : W(0.4)} strokeWidth={1.4} opacity={e} />; })}
    <TickRing x={cx} y={cy} r={300} t={t} n={120} major={10} c={W(0.25)} spin={3} />
    <Link x1={430} y1={620} x2={cx - 310} y2={cy + 60} t={t} at={r0} d={0.5} c={TEAL} bend={0.12} />
    <g opacity={rp(t, r0 - 0.1, 0.2)}>
      <Big x={cx - 30} y={810} s={fmtN(v)} size={110} c={TEAL} a="end" />
      <Lb x={cx - 10} y={790} s={`of ${N} trades`} size={40} c={W(0.85)} a="start" />
    </g>
    {landed && <Pulse x={cx} y={cy} t={t} at={r0 + 1.0} c={TEAL} R={360} n={2} />}
    <PPill x={620} y={460} s="copy him" t={t} at={b[3]} bg={POS} size={40} />
    {t >= b[4] && <Rings x={330} y={620} t={t} at={b[4]} c={POS} R={220} n={3} />}
  </Svg>;
};

// ── port → k315 ROLL 1.2 s → ding (mint ray "copying her" 31.5 %/yr) · nq pop (Nasdaq-100 20.5, logo) · guess "?" · mag: 7 equal rings ·
//   k358 slam (big tech 35.8 wins) · tech: gold S&P 14.2 on "market" → "beat the market ✓", "beat big tech ✗".
//   b = [k315, nq, guess, mag, seven, equal, k358, tech, market, big]
export const Port09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const x0 = 240, y0 = 850, len = 980, px = 19;
  const rays: Ray[] = [
    { k: "copying her", v: PE.copy, c: POS, at: b[0], d: 1.2 },
    { k: "", v: PE.nq, c: W(0.85), at: b[1] - 0.05, d: 0.7 },
    { k: "7 biggest tech", v: PE.mag7, c: "#fff", at: b[6], d: 0.6 },
    { k: "S&P 500", v: SRC.open.sp, c: GOLD, at: b[8] - 0.4, d: 0.6 },
  ];
  const qe = rp(t, b[2] - 0.1, 0.5) * (1 - rp(t, b[6] - 0.3, 0.4));
  const k58 = t >= b[6] + 0.6 ? 1 + 0.12 * slam(t, b[6] + 0.6) / 2.2 : 1;
  return <><Svg>
    <PPill x={360} y={140} s="after disclosure" t={t} at={0.3} size={32} />
    <g transform={`translate(${x0 + len},${y0 - PE.mag7 * px}) scale(${k58}) translate(${-(x0 + len)},${-(y0 - PE.mag7 * px)})`}>
      <Fan t={t} rays={rays} x0={x0} y0={y0} len={len} px={px} dim={t >= b[6] ? [0, 1, 3].filter((i) => !(i === 3 && t > b[8])) : []} />
    </g>
    {/* 7 biggest tech, equal amounts: 7 identical rings */}
    {Array.from({ length: 7 }, (_, i) => { const x = 680 + i * 62, y = 230; const e = rp(t, b[4] - 0.1 + i * 0.07, 0.35, EZ);
      return <g key={i} opacity={e * (t > b[6] + 1.5 ? 0.5 : 1)} transform={`translate(${x},${y + Math.sin(t * 2 + i) * 4}) scale(${e})`}>
        <circle r={24} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.2} /><circle r={9} fill="#fff" opacity={0.7} /></g>; })}
    <PPill x={865} y={150} s="equal weight" t={t} at={b[5] - 0.1} size={30} />
    <Link x1={865} y1={262} x2={1100} y2={y0 - PE.mag7 * px * 0.9} t={t} at={b[6] - 0.4} d={0.4} c="#fff" bend={-0.2} />
    <g opacity={qe}><QMark t={t} x={1560} y={110} size={120} at={b[2]} fs={false} /><Pill x={1560} y={190} s="guess" size={30} /></g>
    {/* port: her ring links into the fan origin before the first ray (no OpenHedge logo in this act) */}
    <PhotoRing t={t} slug="nancy-pelosi" name="Nancy Pelosi" x={300} y={400} r={80} at={0.2} pill={false} o={1 - 0.6 * rp(t, b[3], 0.5)} />
    <Link x1={300} y1={490} x2={x0} y2={y0 - 12} t={t} at={0.6} d={0.6} c={POS} />
    <PPill x={300} y={560} s="as a portfolio" t={t} at={0.5} size={30} />
    {t < b[0] + 0.2 && <TickRing x={x0} y={y0} r={60} t={t} n={40} major={5} c={W(0.5)} spin={30} e={rp(t, 0.8, 0.6)} />}
    <Pop x={1520} y={690} t={t} at={b[8] - 0.1}><Pill x={1520} y={690} s="beat the market" bg={POS} size={32} /><Ck x={1700} y={690} r={22} /></Pop>
    <Pop x={1520} y={770} t={t} at={b[9] - 0.1}><Pill x={1520} y={770} s="beat big tech" size={32} /><Xk x={1690} y={770} r={22} /></Pop>
  </Svg>
    {t >= b[1] && <LogoAt slug="nasdaq" t={t} at={b[1] + 0.45} x={x0 + len + 30 + 64 * 2.95 + 66} y={y0 - PE.nq * px - 2} h={38} />}
  </>;
};

// ── etf paper_slide: NANC card slides in, "nicknamed after her" → e226 pill_down (teal ray 22.6) → e456 pill_up (mint ray 45.6) → dems: member rings feed NANC.
//   b = [nicknamed, e226, e456, dems, democrats, not]
export const Etf09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const cx = 360, cy = 330; const sl = rp(t, 0, 0.55, EIO);
  const rays: Ray[] = [{ k: "NANC ETF", v: PE.etf, c: TEAL, at: b[1] - 0.05, d: 0.8 }, { k: "simple copy", v: PE.copySameWindow, c: POS, at: b[2] - 0.05, d: 0.9 }];
  return <Svg>
    <g transform={`translate(${lerp(-500, 0, sl)},0)`} opacity={sl}>
      <rect x={cx - 220} y={cy - 130} width={440} height={260} rx={18} fill="rgba(4,9,13,0.6)" stroke={W(0.65)} strokeWidth={2} />
      <line x1={cx - 190} x2={cx + 190} y1={cy - 60} y2={cy - 60} stroke={W(0.2)} />
      <Lb x={cx - 190} y={cy - 80} s="ETF" size={28} c={W(0.6)} a="start" />
      <Big x={cx} y={cy + 50} s="NANC" size={110} c={TEAL} />
      <Lb x={cx} y={cy + 108} s={`since ${PE.etfFrom}`} size={30} c={W(0.75)} />
    </g>
    <PPill x={cx} y={520} s="nicknamed after her" t={t} at={b[0] - 0.1} size={32} />
    <Fan t={t} rays={rays} x0={760} y0={800} len={780} px={12} size={64} lab="below" />
    <PPill x={1150} y={140} s={`since ${PE.etfFrom}`} t={t} at={b[2] + 0.5} size={30} />
    {/* dems: 8 unnamed member rings feed the NANC card */}
    {Array.from({ length: 8 }, (_, i) => { const x = 160 + i * 58, y = 680; const e = rp(t, b[3] + i * 0.06, 0.35, EZ);
      return <g key={i} opacity={e}><circle cx={x} cy={y + Math.sin(t * 2 + i) * 4} r={20} fill="rgba(4,9,13,0.6)" stroke={TEAL} strokeWidth={2} />
        <Link x1={x} y1={y - 22} x2={cx} y2={cy + 132} t={t} at={b[3] + 0.2 + i * 0.06} d={0.4} c={TEAL} o={0.5} packet={false} /></g>; })}
    <PPill x={cx} y={780} s="copies Democrats" t={t} at={b[4] - 0.1} bg={TEAL} size={32} />
    <PPill x={cx} y={850} s="not her" t={t} at={b[5] - 0.1} bg={NEG} size={30} />
  </Svg>;
};

// ── opt: one last caveat → p78c pill_down (78 % ring of her buys = call options) → stock: "priced as stock" line → both whoosh: a ± band widening both ways (schematic).
//   b = [p78c, call, stock, both, louder, ways]
export const Opt09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const cx = 470, cy = 410, r = 190; const f = rp(t, b[0], 0.7, EIO); const v = Math.round(count(t, b[0], 0.7, PE.calls));
  const lx0 = 960, lx1 = 1720, ly = 430; const le = rp(t, b[2] - 0.1, 0.6, EIO); const be = rp(t, b[3], 1.0, EIO);
  const band = (sg: number) => Array.from({ length: 41 }, (_, i) => { const u = i / 40; return `${i ? "L" : "M"}${lerp(lx0, lx1, u).toFixed(1)},${(ly - sg * 230 * Math.sqrt(u) * be).toFixed(1)}`; }).join(" ");
  return <Svg>
    <PPill x={cx} y={120} s="one last caveat" t={t} at={0.1} size={32} />
    <circle cx={cx} cy={cy} r={r} fill="rgba(4,9,13,0.5)" stroke={W(0.3)} strokeWidth={14} />
    <TickRing x={cx} y={cy} r={r + 22} t={t} n={100} major={10} c={W(0.35)} spin={3} />
    {f > 0 && <><path d={arc(cx, cy, r, 0, Math.max(0.001, f * PE.calls / 100))} fill="none" stroke={C.peach} strokeWidth={14} strokeLinecap="round" />
      <path d={arc(cx, cy, r, 0, Math.max(0.001, f * PE.calls / 100))} fill="none" stroke={C.peach} strokeOpacity={0.15} strokeWidth={34} /></>}
    <Big x={cx} y={cy + 40} s={`${v}%`} size={120} c={C.peach} o={rp(t, b[0] - 0.1, 0.2)} />
    <Lb x={cx} y={cy + 92} s="of her buys" size={30} c={W(0.75)} o={rp(t, b[0] + 0.3)} />
    {t >= b[0] + 0.7 && <Rings x={cx} y={cy} t={t} at={b[0] + 0.7} c={C.peach} R={260} n={2} />}
    <PPill x={cx} y={720} s="call options" t={t} at={b[1] - 0.1} bg={C.peach} size={36} />
    {/* call option = a hockey-stick payoff (shape only, no values), drawn on p78c, fades when the stock line arrives */}
    <g opacity={rp(t, b[0] + 0.3, 0.5) * (1 - 0.8 * rp(t, b[2] - 0.2, 0.5))}>
      <line x1={1000} x2={1680} y1={560} y2={560} stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="4 8" />
      <path d={`M1000,560 L${lerp(1000, 1320, rp(t, b[0] + 0.3, 0.6, EIO))},560`} fill="none" stroke={C.peach} strokeWidth={4} strokeLinecap="round" />
      {t > b[0] + 0.9 && <path d={`M1320,560 L${lerp(1320, 1660, rp(t, b[0] + 0.9, 0.6, EIO))},${lerp(560, 240, rp(t, b[0] + 0.9, 0.6, EIO))}`} fill="none" stroke={C.peach} strokeWidth={4} strokeLinecap="round" />}
      <circle cx={1320} cy={560} r={8 + 2 * Math.sin(t * 4)} fill={C.peach} />
      <Lb x={1340} y={610} s="option payoff" size={28} c={W(0.65)} />
    </g>
    <Link x1={cx + r + 30} y1={cy} x2={lx0 - 10} y2={ly} t={t} at={b[2]} d={0.5} c="#fff" />
    {be > 0 && <path d={`${band(1)} L${lx1},${ly + 230 * be} ${band(-1).replace(/^M/, "L").split(" ").reverse().join(" ")} Z`} fill={C.peach} fillOpacity={0.06} stroke="none" />}
    {be > 0 && <><path d={band(1)} fill="none" stroke={POS} strokeWidth={2.4} strokeDasharray="7 8" /><path d={band(-1)} fill="none" stroke={NEG} strokeWidth={2.4} strokeDasharray="7 8" /></>}
    <line x1={lx0} x2={lerp(lx0, lx1, le)} y1={ly} y2={ly} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
    <circle cx={lx0} cy={ly} r={9} fill="#fff" opacity={le} />
    <PPill x={1340} y={ly + 50} s="priced as stock" t={t} at={b[2]} size={30} />
    <PPill x={1590} y={150} s="louder" t={t} at={b[4] - 0.1} bg={POS} size={32} />
    <PPill x={1590} y={720} s="both ways" t={t} at={b[5] - 0.1} bg={NEG} size={32} />
    {be > 0.98 && [0, 1].map((k) => <circle key={k} cx={lx1} cy={ly + (k ? 230 : -230)} r={8 + 2 * Math.sin(t * 5 + k)} fill={k ? NEG : POS} />)}
  </Svg>;
};

// ── hook riser: the Capitol returns, "?" swells, "copy Congress?" on "copy", "or not?" on "not".  b = [copy, not]
export const Hook09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <Svg>
  <Capitol t={t} x={960} y={770} s={0.75} e={rp(t, 0, 1.2)} o={0.4} />
  <QMark t={t} x={960} y={360} size={300} at={0} fs={false} />
  <PPill x={760} y={820} s="copy Congress?" t={t} at={b[0] - 0.1} size={38} />
  <PPill x={1180} y={820} s="or not?" t={t} at={b[1] - 0.1} bg={C.peach} size={38} />
</Svg>;
