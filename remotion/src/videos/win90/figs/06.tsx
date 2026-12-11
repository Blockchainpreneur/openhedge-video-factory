// WIN90 v1 · 06_edge — mid CTA. The shape of the bet: "$10" (mint) vs "$50" (coral) bars TO SCALE (5/25 bracket at $2/pt), 5 small wins + 1 big loss
// (exact bracket arithmetic, schematic order), concave payoff shape (shape only, no values) vs its convex mirror; "win rate ✓ / without the math ✗";
// the OpenHedge logo ALONE + 100 abstract dots (top 100 hedge funds: NO names, NO logos) → filter ring → a few convex payoff shapes (mint) + "hard rules";
// Plug ("you plug it in", no code); back to the comment (thin-line card, "a viewer", his words) + a neutral calendar glyph "last month" + "?".
// No Renaissance / CME / TradingView / Nasdaq in any frame of this act. No returns, no referral code, never "done for you".
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, POS, NEG, TEAL, display, Pulse, Link, TickRing, Glow, path, count, arc, MINUS, money } from "../motifs";
import { QMark } from "../story";
import { LogoAt } from "../../gpt2/media";
import { Ck, sp as spr, PillS, LbS, Halo } from "../../knew/figs/03";
import { Rings, Rays } from "../../orb2/figs/01";
import { shake } from "../../exits1/figs/01";
import { SRC } from "../data";

export { spr };
const M = SRC.math;
/** appear helper: 0→1 from `at` (slightly early). */
export const on = (t: number, at: number, d = 0.35) => rp(t, at - 0.05, d);
/** glitch jitter (x offset) for 0.35 s after `at`. */
export const gl = (t: number, at: number, amp = 18) => (t >= at && t < at + 0.35 ? (Math.sin((t - at) * 97) > 0 ? 1 : -1) * amp * (1 - (t - at) / 0.35) : 0);

/** The viewer's comment as a thin-line card (no handle, no avatar). `lines` = his words (≤ 8 words per line). Slides in from `dir` (1 = from the right). */
export const CommentCard: React.FC<{ x: number; y: number; t: number; at: number; lines: string[]; w?: number; dir?: number; o?: number; hl?: number }> = ({ x, y, t, at, lines, w = 820, dir = 1, o = 1, hl }) => {
  const e = rp(t, at, 0.55, EZ); if (e <= 0) return null; const h = 110 + lines.length * 62;
  return <g opacity={o * c01(e * 2)} transform={`translate(${x + dir * (1 - e) * 260},${y + Math.sin(t * 1.3) * 3})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={22} fill="rgba(4,9,13,0.62)" stroke={W(0.55)} strokeWidth={2} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={22} fill="none" stroke={TEAL} strokeOpacity={0.18} strokeWidth={9} />
    <path d={`M${-w / 2 + 70},${h / 2} l-18,34 l52,-34`} fill="rgba(4,9,13,0.62)" stroke={W(0.55)} strokeWidth={2} strokeLinejoin="round" />
    <text x={-w / 2 + 40} y={-h / 2 + 50} fill={TEAL} fontFamily={display} fontSize={28} letterSpacing="0.08em">A VIEWER</text>
    {lines.map((s, i) => <text key={i} x={-w / 2 + 40} y={-h / 2 + 112 + i * 62} fill={hl === i ? TEAL : "#fff"} fontFamily={display} fontSize={42} fontWeight={300} opacity={rp(t, at + 0.2 + i * 0.15, 0.35)}>{s}</text>)}
  </g>;
};

/** Payoff shape glyph (SHAPE ONLY, no values): concave = many small gains + a rare big loss (coral); convex = small losses + a rare big gain (mint). */
export const payoff = (x: number, y: number, w: number, h: number, convex: boolean, k = 0) => Array.from({ length: 48 }, (_, i) => {
  const u = i / 47; const kink = 0.8 + k * 0.04; const tail = u < kink ? 0 : Math.pow((u - kink) / (1 - kink), 1.7);
  const v = convex ? -h * 0.12 + tail * (h + k * 30) : h * 0.12 - tail * (h + k * 30); return [x + u * w, y - v] as const; });

// ── shape · TRANSITION: the mint "+$10" bar grows; fifty IMPACT_HEAVY: the coral "−$50" bar slams down 5× longer (to scale) + shake;
// neg PLUCK_DOWN: 6 trade slots = 5 small mint wins + 1 big coral loss; opp GLITCH_DOWN: the concave payoff shape draws (coral) + its convex mirror (mint, dashed) = "asymmetric".
// b = [fifty, small, rare, big, opp, opposite, asymmetric]
export const Shape06: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bF, bS, bR, bBg, bO, bOp, bAs] = b; const PPP = 6, BY = 450; const g1 = rp(t, 0.05, 0.5, EZ); const g2 = rp(t, bF, 0.25, EIO); const sh = shake(t, bF, 16);
  const strip = 1 - rp(t, bO - 0.1, 0.4); const gx = gl(t, bO, 22);
  const SX = 1040, SY = 330;
  return <Svg>
    <TickRing x={470} y={BY} r={330} t={t} n={120} major={10} o={0.25} e={rp(t, 0, 0.8)} />
    <g transform={`translate(${sh},0)`}>
      <line x1={250} x2={700} y1={BY} y2={BY} stroke="#fff" strokeWidth={3} />
      <rect x={300} y={BY - M.win$ * PPP * g1} width={140} height={M.win$ * PPP * g1} fill={POS} fillOpacity={0.25} stroke={POS} strokeWidth={2.6} />
      <rect x={510} y={BY} width={140} height={M.lose$ * PPP * g2} fill={NEG} fillOpacity={0.22} stroke={NEG} strokeWidth={2.6} />
      <g transform={`translate(370,${BY - 110}) scale(${spr(t, 0.1)})`}><Big x={0} y={0} s={money(M.win$, "+")} size={72} c={POS} /></g>
      <LbS x={370} y={BY - 200} s="win" size={34} c={POS} k={spr(t, 0.3)} t={t} />
      {t >= bF && <g transform={`translate(580,${BY + M.lose$ * PPP + 80}) scale(${spr(t, bF, 0.35)})`}><Big x={0} y={0} s={money(-M.lose$)} size={72} c={NEG} /></g>}
      <LbS x={580} y={BY - 30} s="lose" size={34} c={NEG} k={spr(t, bF)} t={t} />
    </g>
    {t >= bF && <><Rings x={580} y={BY + 150} t={t} at={bF} c={NEG} R={340} n={3} /><Rays x={580} y={BY + 300} t={t} at={bF} c={NEG} n={16} r0={60} r1={140} /></>}
    {t < 0.8 && <Rings x={370} y={BY} t={t} at={0} c={POS} R={420} n={2} />}
    <PillS x={470} y={150} s={`${MINUS}${SRC.claim.sl} pts  vs  +${SRC.claim.tp} pts`} size={32} k={spr(t, 0.4)} t={t} />
    {/* 6 trade slots: 5 small wins, 1 big loss (to the same scale) */}
    <g opacity={strip}>
      <line x1={SX - 20} x2={SX + 720} y1={SY} y2={SY} stroke={W(0.6)} strokeWidth={2} />
      {Array.from({ length: 6 }, (_, i) => { const loss = i === 4; const at = loss ? bBg : bS + i * 0.12; const e = rp(t, at, loss ? 0.3 : 0.35, loss ? EIO : EZ); const x = SX + i * 120;
        const hh = (loss ? M.lose$ : M.win$) * PPP * e; const c = loss ? NEG : POS;
        return <g key={i} opacity={c01(e * 3)}><rect x={x} y={loss ? SY : SY - hh} width={70} height={hh} fill={c} fillOpacity={0.25} stroke={c} strokeWidth={2.2} /></g>; })}
      <PillS x={SX + 230} y={SY - 130} s="small wins" bg={POS} size={34} k={spr(t, bS + 0.2)} t={t} />
      <PillS x={SX + 600} y={SY + 360} s="rare big loss" bg={NEG} size={34} k={spr(t, bBg)} t={t} />
      {t >= bR && <circle cx={SX + 515} cy={SY + 150} r={70 + 6 * Math.sin(t * 4)} fill="none" stroke={NEG} strokeOpacity={0.6} strokeWidth={2} strokeDasharray="6 7" />}
      {t >= bBg && <Pulse x={SX + 515} y={SY + 300} t={t} at={bBg} c={NEG} R={200} n={2} />}
    </g>
    {/* payoff shapes: concave (his bet) vs convex (the mirror) */}
    <g opacity={rp(t, bO - 0.1, 0.3)} transform={`translate(${gx},0)`}>
      <line x1={1000} x2={1780} y1={470} y2={470} stroke={W(0.35)} strokeWidth={1.4} strokeDasharray="3 8" />
      <line x1={1000} x2={1000} y1={180} y2={760} stroke={W(0.35)} strokeWidth={1.4} />
      <Glow d={path(payoff(1020, 470, 740, 280, false))} c={NEG} sw={3} e={rp(t, bO, 0.8, EIO)} />
      <Glow d={path(payoff(1020, 470, 740, 280, true))} c={POS} sw={2.2} e={rp(t, bOp, 0.8, EIO)} o={0.55} />
      <Lb x={1770} y={800} s="his bet" size={30} c={NEG} a="end" o={on(t, bO + 0.4)} />
      <Lb x={1770} y={160} s="the mirror" size={30} c={POS} a="end" o={on(t, bOp + 0.4)} />
    </g>
    {t >= bO && t < bO + 0.35 && <rect x={1000} y={455 + gx} width={780} height={6} fill={NEG} opacity={0.6} />}
    <PillS x={1390} y={860} s="asymmetric?" bg={POS} size={36} k={spr(t, bAs)} t={t} />
    {t >= bAs && <Pulse x={1700} y={200} t={t} at={bAs} c={POS} R={180} n={2} />}
  </Svg>;
};

// ── bridge · GAVEL: a gavel strikes; left the claim ring (TEAL 90%) "high win rate" + ✓ ("isn't the problem"); right the expectancy formula ("the math");
// on "without" the link between them breaks (coral ✗); "is" → coral "without the math" pill.  b = [problem, without, math, is]
export const Bridge06: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bP, bW, bM, bI] = b; const LX = 520, LY = 450, RX = 1360, RY = 450; const hit = rp(t, 0, 0.18, EIO); const sw = lerp(-40, 0, hit);
  const f = rp(t, 0.1, 0.9, EIO) * (SRC.claim.win / 100);
  return <Svg>
    {/* gavel */}
    <g transform={`translate(960,190) rotate(${sw} 60 -40)`} opacity={1 - rp(t, 1.6, 0.5)}>
      <rect x={-70} y={-70} width={140} height={56} rx={10} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.6} />
      <line x1={0} y1={-42} x2={150} y2={-42} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
    </g>
    <line x1={860} x2={1060} y1={250} y2={250} stroke="#fff" strokeWidth={3} opacity={1 - rp(t, 1.6, 0.5)} />
    {t >= 0.18 && <Rings x={960} y={250} t={t} at={0.18} c="#fff" R={420} n={3} />}
    {/* the claim ring */}
    <TickRing x={LX} y={LY} r={230} t={t} n={100} major={10} c={W(0.35)} e={rp(t, 0, 0.6)} />
    <path d={arc(LX, LY, 205, 0, Math.max(0.001, f))} fill="none" stroke={TEAL} strokeWidth={10} strokeLinecap="round" />
    <path d={arc(LX, LY, 205, 0, Math.max(0.001, f))} fill="none" stroke={TEAL} strokeOpacity={0.14} strokeWidth={30} />
    <Big x={LX} y={LY + 45} s={`${Math.round(f * 100)}%`} size={130} />
    <LbS x={LX} y={LY + 300} s="high win rate" size={36} c={TEAL} k={spr(t, 0.3)} t={t} />
    <Ck x={LX + 190} y={LY - 190} r={30} e={spr(t, bP)} />
    <PillS x={LX} y={LY + 370} s="not the problem" size={34} k={spr(t, bP + 0.15)} t={t} />
    {/* the math */}
    <g opacity={on(t, bW - 0.5)} transform={`translate(0,${(1 - spr(t, bW - 0.5)) * 30})`}>
      <rect x={RX - 300} y={RY - 120} width={600} height={240} rx={24} fill="rgba(4,9,13,0.55)" stroke={t >= bM ? "#fff" : W(0.4)} strokeWidth={2} />
      <text x={RX} y={RY - 20} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={48} fontWeight={300}>{`E = ${SRC.claim.tp}·w ${MINUS} ${SRC.claim.sl}·(1${MINUS}w)`}</text>
      <Lb x={RX} y={RY + 70} s="points per trade" size={30} c={W(0.7)} />
    </g>
    <LbS x={RX} y={RY - 180} s="the math" size={40} c="#fff" k={spr(t, bM)} t={t} />
    {t >= bM && <Pulse x={RX} y={RY} t={t} at={bM} c="#fff" R={260} n={2} />}
    <Link x1={LX + 250} y1={LY} x2={RX - 310} y2={RY} t={t} at={bW - 0.3} d={0.35} c={t >= bW ? NEG : W(0.6)} packet={t < bW} />
    {t >= bW && <g transform={`translate(${(LX + RX) / 2 - 30},${LY}) scale(${spr(t, bW)})`}>
      <line x1={-26} y1={-26} x2={26} y2={26} stroke={NEG} strokeWidth={7} strokeLinecap="round" /><line x1={26} y1={-26} x2={-26} y2={26} stroke={NEG} strokeWidth={7} strokeLinecap="round" /></g>}
    <PillS x={RX} y={LY + 300} s="without the math" bg={NEG} size={38} k={spr(t, bI)} t={t} />
    {t >= bI && <Rings x={RX} y={LY + 300} t={t} at={bI} c={NEG} R={260} n={2} />}
  </Svg>;
};

// ── agent · BIG REVEAL: the OpenHedge logo ALONE (mint tick ring + rays) + "agent" + "my company"; top DATA_STREAM: logo rises, 100 abstract dots count in
// ("top 100 hedge funds" — no names, no logos); filt LASER_ZAP: links from 5 of 100 dots into the filter ring; asym DING_SPARKLE: a few convex payoff shapes (mint) +
// "most asymmetric"; "hard rules".  b = [agent, founded, way, top, hundred, filt, asym, asymmetric, hard]
const KEEP = [7, 23, 41, 66, 88];
export const Agent06: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bAg, bFo, bWy, bTop, b100, bFi, bAs, bAsy, bHr] = b;
  const mv = rp(t, bTop - 0.3, 0.7, EIO); const LH = 110; const ly = lerp(420, 150, mv), ls = lerp(1, 0.62, mv);
  const DX = 420, DY = 560, DR = 190; const n = Math.round(count(t, bTop, b100 + 0.3 - bTop, 100)); const fil = rp(t, bFi - 0.1, 0.9, EIO); const FX = 960, FY = 560;
  return <>
    <Svg>
      <g opacity={1 - mv}>
        <TickRing x={960} y={420} r={330} t={t} n={100} major={10} c={POS} o={0.5} e={rp(t, 0, 0.9)} />
        {t < 1 && <><Rings x={960} y={420} t={t} at={0} c={POS} R={520} n={3} /><Rays x={960} y={420} t={t} at={0} c={POS} n={24} r0={360} r1={200} /></>}
        <PillS x={960} y={610} s="the agent" size={40} bg={POS} k={spr(t, bAg)} t={t} />
        <PillS x={960} y={700} s="my company" size={40} k={spr(t, bFo)} t={t} />
        {t >= bWy && <Pulse x={960} y={420} t={t} at={bWy} c={POS} R={420} n={2} />}
      </g>
      <g opacity={rp(t, bTop - 0.1, 0.3)}>
        <TickRing x={DX} y={DY} r={DR + 40} t={t} n={100} major={10} o={0.35} />
        {Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + (i / 100) * Math.PI * 2 + t * 0.03; const keep = KEEP.includes(i); const dim = keep ? 1 : lerp(0.9, 0.22, fil);
          return <circle key={i} cx={DX + Math.cos(a) * DR} cy={DY + Math.sin(a) * DR} r={keep && fil > 0.5 ? 9 : 6} fill={keep && fil > 0.5 ? POS : "#fff"} opacity={dim} />; })}
        <Big x={DX} y={DY + 45} s={`${n}`} size={130} />
        <Pill x={DX} y={DY + DR + 100} s="top 100 hedge funds" size={36} />
      </g>
      {t >= bTop && t < b100 + 0.4 && Array.from({ length: 14 }, (_, j) => { const ph = ((t - bTop) * 1.2 + j / 14) % 1; const sy = 220 + (j % 7) * 90;
        return <circle key={j} cx={lerp(-20, DX - DR, ph)} cy={lerp(sy, DY, ph)} r={5} fill="#fff" opacity={(1 - ph) * 0.9} />; })}
      {t >= b100 + 0.3 && t < bFi && <Halo x={DX} y={DY} t={t} at={b100 + 0.3} r0={DR + 60} R={120} />}
      <g opacity={rp(t, bFi - 0.2, 0.3)}>
        <TickRing x={FX} y={FY} r={120} t={t} n={48} major={4} c={POS} o={0.7} spin={20} />
        <path d={`M${FX - 70},${FY - 60} H${FX + 70} L${FX + 14},${FY + 10} V${FY + 70} L${FX - 14},${FY + 56} V${FY + 10} Z`} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={2.4} strokeLinejoin="round" />
        <Lb x={FX} y={FY + 190} s="filter" size={36} c="#fff" />
      </g>
      {KEEP.map((k, i) => { const a = -Math.PI / 2 + (k / 100) * Math.PI * 2 + t * 0.03; return <Link key={k} x1={DX + Math.cos(a) * DR} y1={DY + Math.sin(a) * DR} x2={FX - 120} y2={FY} t={t} at={bFi + i * 0.08} d={0.5} c={POS} bend={0.05 * (i - 2)} />; })}
      {t >= bFi && <><Pulse x={FX} y={FY} t={t} at={bFi + 0.3} c={POS} R={160} n={2} />{t < bFi + 0.4 && <line x1={DX + DR} y1={DY} x2={FX - 120} y2={FY} stroke="#fff" strokeWidth={4 * (1 - rp(t, bFi, 0.4))} />}</>}
      <Link x1={FX + 125} y1={FY} x2={1290} y2={FY} t={t} at={bAs - 0.1} d={0.4} c={POS} />
      <g opacity={rp(t, bAs - 0.1, 0.3)}>
        {[0, 1, 2].map((k) => <Glow key={k} d={path(payoff(1320, 660, 380, 230 + k * 30, true, k))} c={POS} sw={2.4} e={rp(t, bAs + k * 0.25, 0.9, EIO)} o={1 - k * 0.2} />)}
        <line x1={1320} x2={1700} y1={660} y2={660} stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="3 8" />
      </g>
      {t >= bAs && <><Pulse x={1500} y={520} t={t} at={bAs} c={POS} R={220} n={2} /><Rays x={1500} y={520} t={t} at={bAs} c={POS} n={18} r0={120} r1={160} /></>}
      <PillS x={1510} y={330} s="most asymmetric" size={40} bg={POS} k={spr(t, bAsy - 0.15)} t={t} />
      <PillS x={1510} y={790} s="hard rules" size={40} k={spr(t, bHr - 0.15)} t={t} />
      {t >= bHr && <Pulse x={1510} y={790} t={t} at={bHr} c="#fff" R={160} n={2} />}
    </Svg>
    {/* the OpenHedge logo — alone in its frame */}
    <div style={{ position: "absolute", inset: 0, transformOrigin: "960px 420px", transform: `translate(0px,${ly - 420}px) scale(${ls * (0.9 + 0.1 * rp(t, 0, 0.5))})` }}>
      <LogoAt slug="openhedge" t={t} at={0} x={960 - 1.8 * LH} y={420} h={LH} />
    </div>
  </>;
};

// ── plug overlay · a second hit on "plug it in" (the Plug figure itself clicks on the cue).  b = [plug-word]
export const PlugHit06: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <Svg>
  {t >= b[0] && <><Rings x={1060} y={440} t={t} at={b[0]} c={POS} R={380} n={3} /><Pulse x={1060} y={440} t={t} at={b[0]} c={POS} R={300} n={2} /></>}
</Svg>;

// ── back · WHOOSH_REVERSE: the comment card slides back in (from the left); month RISER lands: a neutral 30-cell calendar glyph slams in + "last month" pill;
// "tested" → TEAL "tested" tick; "?" grows beside it.  b = [month, tested, last]
export const Back06: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bM, bT, bL] = b; const CX = 1420, CY = 470; const k = spr(t, bM, 0.4);
  return <Svg>
    <TickRing x={560} y={430} r={380} t={t} n={120} major={10} o={0.2} spin={-3} />
    <CommentCard x={560} y={420} t={t} at={0} dir={-1} w={800} lines={["Risk 25 points to make 5", "One minute time frame"]} hl={t >= bL ? 1 : undefined} />
    {t < 0.9 && <Rings x={560} y={420} t={t} at={0.1} c={TEAL} R={520} n={2} />}
    {t >= bM - 0.05 && <g transform={`translate(${CX},${CY}) scale(${k})`}>
      <rect x={-250} y={-200} width={500} height={400} rx={22} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.4} />
      <line x1={-250} x2={250} y1={-130} y2={-130} stroke={W(0.6)} strokeWidth={1.6} />
      {[-150, 150].map((x) => <line key={x} x1={x} x2={x} y1={-225} y2={-180} stroke="#fff" strokeWidth={6} strokeLinecap="round" />)}
      {Array.from({ length: 30 }, (_, i) => { const cx = -210 + (i % 7) * 70, cy = -95 + Math.floor(i / 7) * 62; const lit = rp(t, bM + 0.15 + i * 0.03, 0.2);
        return <rect key={i} x={cx - 22} y={cy - 20} width={44} height={40} rx={8} fill={TEAL} fillOpacity={0.25 * lit} stroke={lit > 0.5 ? TEAL : W(0.35)} strokeWidth={1.6} />; })}
    </g>}
    {t >= bM && <><Rings x={CX} y={CY} t={t} at={bM} c={TEAL} R={420} n={3} /><Rays x={CX} y={CY} t={t} at={bM} c={TEAL} n={18} r0={300} r1={160} /></>}
    <PillS x={CX} y={CY + 290} s="last month" size={44} k={spr(t, bM + 0.2)} t={t} />
    {t >= bT && <g opacity={0.9}><QMark t={t} at={bT} x={CX + 330} y={CY - 260} size={170} fs={false} /></g>}
  </Svg>;
};
void Ck;
