// POLY v1 · 12_close — native figures for the close (the CTA figures themselves are the filter-free copies in ../../exits1/figs/11, ../../carry2/figs/13).
// Thin line art, no CSS/SVG filters. Printed numbers: +1 min, $15.35M / $1.03M (SRC.replay), 10× (narration). No referral/invite code anywhere.
// Polymarket / Wall Street / stock market = white pills (no logos). Price paths are NEUTRAL dashed (unknown shapes, no values).
import React from "react";
import { Svg, Lb, Big, Pill, TickRing, W, rp, lerp, c01, rng, EIO, GOLD, POS, NEG, C, Pulse, Link, DelayClock, WalletLattice, mM, SRC } from "../motifs";
import { QMark } from "../story";
import { XStrike, MaskLogo } from "../../exits1/figs/10";
import { OHMark } from "../../exits1/figs/11";

// ═════════ late · "…you know better than to copy it a minute late": the account's trade (mint dot) → the DelayClock gate "+1 min" → a late copy (coral);
//   (no $ callback: next to OpenHedge's account it would read as its numbers).  b = [after, copy, minute, late]
export const Late12: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const ax = 360, ay = 460, cx = 960, cy = 440, kx = 1560;
  return <Svg>
    <circle cx={ax} cy={ay} r={16} fill={POS} /><Pulse x={ax} y={ay} t={t} at={0} c={POS} R={110} n={2} />
    <Pill x={ax} y={ay + 90} s="the account" bg={POS} size={32} o={rp(t, 0.1)} />
    <DelayClock x={cx} y={cy} r={190} t={t} lag={1 / 60} at={b[2] - 0.3} d={0.8} label="+1 min" size={40} e={rp(t, 0.05, 0.5)} />
    <Link x1={ax + 24} y1={ay} x2={cx - 200} y2={cy} t={t} at={0.2} c={POS} bend={0.1} />
    <Link x1={cx + 200} y1={cy} x2={kx - 24} y2={ay} t={t} at={b[1]} c={NEG} bend={0.1} />
    <circle cx={kx} cy={ay} r={14} fill="none" stroke={NEG} strokeWidth={3} opacity={rp(t, b[1] + 0.3)} />
    <Pill x={kx} y={ay + 90} s="late copy" bg={NEG} size={32} o={rp(t, b[3] - 0.1)} />
  </Svg>;
};

// ═════════ part2 · "Now, part two": a big Part 2 pill inside ten faint log rings (the 10× to come), three orbit dots (wallet · crowd · market).  b = [part]
export const Part12: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const cx = 960, cy = 450; const e = rp(t, 0.05, 1.0, EIO);
  return <Svg>
    {Array.from({ length: 10 }, (_, k) => <circle key={k} cx={cx} cy={cy} r={60 * Math.pow(1.24, k + 1) * (0.7 + 0.3 * e)} fill="none" stroke={k === 9 ? GOLD : W(0.12 + k * 0.025)} strokeWidth={k === 9 ? 2.4 : 1.2} strokeDasharray={k % 2 ? "2 8" : undefined} opacity={rp(t, k * 0.05, 0.3)} />)}
    <TickRing x={cx} y={cy} r={250} t={t} n={72} major={6} c={C.peach} e={e} o={0.7} />
    {[GOLD, "#fff", POS].map((col, k) => { const a = t * (0.8 + k * 0.3) + k * 2.1; const r = 330 + k * 60; return <circle key={k} cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r * 0.6} r={10} fill={col} opacity={e} />; })}
    <Pill x={cx} y={cy + 10} s="Part 2" bg={C.peach} size={64} o={rp(t, b[0] - 0.2)} />
  </Svg>;
};

// ═════════ lead / crowd · "Oil ignored single wallets. But what about the whole crowd?": five single wallets link toward the oil ring, which stays flat (ignored);
//   then the whole crowd fills in as a lattice around them and the oil ring gets a "?".  b = [ignored, single, crowd, whole]
export const Crowd12: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const ox = 1440, oy = 450; const ig = rp(t, b[0], 0.5); const cr = rp(t, b[2] - 0.1, 1.2, EIO);
  const ws = [[560, 260], [480, 380], [600, 470], [470, 580], [580, 680]] as const;
  return <Svg>
    <WalletLattice t={t} x={560} y={470} cols={30} rows={20} step={24} e={cr} o={cr} />
    <TickRing x={ox} y={oy} r={190} t={t} n={60} major={5} c={W(0.6)} spin={3} />
    <circle cx={ox} cy={oy} r={160} fill="rgba(4,9,13,0.55)" stroke={W(0.25)} strokeDasharray="2 7" />
    <Pill x={ox} y={oy - 40} s="oil" size={40} o={rp(t, 0.05)} />
    <Lb x={ox} y={oy + 90} s="?" size={110} c={C.peach} o={rp(t, b[3] - 0.2, 0.4)} />
    {ws.map(([x, y], k) => <g key={k}>
      <Link x1={x + 14} y1={y} x2={lerp(x + 14, ox - 200, 0.92)} y2={lerp(y, oy, 0.92)} t={t} at={0.1 + k * 0.08} d={0.5} c={GOLD} o={1 - 0.7 * ig - 0.3 * cr} />
      <circle cx={x} cy={y} r={11} fill={GOLD} opacity={1 - 0.5 * ig} /><circle cx={x} cy={y} r={20} fill="none" stroke={GOLD} strokeOpacity={0.4} /></g>)}
    <Pill x={1100} y={150} s="ignored" bg={NEG} size={34} o={ig * (1 - cr)} />
    <Pill x={560} y={820} s="single wallets" bg={GOLD} size={34} o={rp(t, b[1] - 0.1) * (1 - cr)} />
    <Pill x={560} y={820} s="the whole crowd" size={36} o={cr} />
    <Link x1={900} y1={470} x2={ox - 200} y2={oy} t={t} at={b[3] - 0.2} c={W(0.8)} bend={-0.1} />
  </Svg>;
};

// ═════════ pm · "When Polymarket's price moves, does Wall Street follow?": two nodes with NEUTRAL dashed price paths (no values), a link with packets, "?".
//   b = [polymarkets, moves, wall, follow]
const wig = (x0: number, y0: number, w: number, seed: number, amp: number) => { const q = rng(seed); let v = 0; return Array.from({ length: 50 }, (_, i) => { v = v * 0.8 + (q() - 0.5) * amp; return [x0 + (i / 49) * w, y0 + v] as const; }); };
const PA = wig(330, 470, 460, 11, 34), PB = wig(1130, 470, 460, 23, 34);
const pth = (p: readonly (readonly [number, number])[]) => p.map((q, i) => `${i ? "L" : "M"}${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ");
export const PM12: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const mv = rp(t, b[1] - 0.2, 0.6, EIO); const ws = rp(t, b[2] - 0.2, 0.5); const fl = rp(t, b[3] - 0.1, 0.5);
  const da = rp(t, 0.1, 1.0, EIO), db = rp(t, b[3], 1.0, EIO);
  const sl = (p: typeof PA, e: number) => p.slice(0, Math.max(2, Math.round(p.length * e)));
  return <Svg>
    <TickRing x={560} y={470} r={270} t={t} n={72} major={6} c={W(0.35)} spin={3} />
    <TickRing x={1360} y={470} r={270} t={-t} n={72} major={6} c={W(0.35)} spin={3} e={ws} />
    <path d={pth(sl(PA, da))} fill="none" stroke={W(0.75)} strokeWidth={2.4} strokeDasharray="7 6" />
    {mv > 0 && <path d={`M790,470 L790,${470 - 90 * mv}`} stroke={POS} strokeWidth={4} strokeLinecap="round" />}
    {mv > 0.6 && <path d="M776,396 L790,380 L804,396" fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />}
    <g opacity={ws}><path d={pth(sl(PB, db))} fill="none" stroke={W(0.75)} strokeWidth={2.4} strokeDasharray="7 6" /></g>
    <Pill x={560} y={170} s="Polymarket" size={40} o={rp(t, b[0] - 0.1)} />
    <Lb x={560} y={790} s="price moves" size={32} c={POS} o={mv} />
    <Pill x={1360} y={170} s="Wall Street" size={40} o={ws} />
    <Lb x={1360} y={790} s="follows?" size={32} c={W(0.8)} o={fl} />
    <Link x1={820} y1={350} x2={1100} y2={350} t={t} at={b[3] - 0.2} c={GOLD} bend={-0.2} />
    <Big x={960} y={260} s="?" size={130} c={C.peach} o={fl} />
  </Svg>;
};

// ═════════ ten · "Ten times bigger: not one wallet, the entire market's price, against the stock market": 10 log rings → "10×"; one wallet struck;
//   the entire market (a lattice ring) and the stock market, linked.  b = [bigger, not, entire, price, stock]
export const Ten12: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const cx = 700, cy = 450; const e = rp(t, 0.05, 1.0, EIO); const en = rp(t, b[2] - 0.1, 0.8, EIO);
  return <Svg>
    <circle cx={cx} cy={cy} r={36} fill="none" stroke={POS} strokeWidth={3} />
    {Array.from({ length: 10 }, (_, k) => { const r = 36 + (k + 1) * 32 * e; return <circle key={k} cx={cx} cy={cy} r={r} fill="none" stroke={k === 9 ? GOLD : W(0.18 + k * 0.03)} strokeWidth={k === 9 ? 3 : 1.4} strokeDasharray={k % 2 ? "2 8" : undefined} opacity={rp(t, k * 0.06, 0.3)} />; })}
    {Array.from({ length: 120 }, (_, k) => { const a = (k / 120) * Math.PI * 2 + t * 0.15; const r = 395 + (k % 3) * 12; return <circle key={k} cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r} r={3.2} fill={POS} opacity={0.75 * c01(en * 1.3 - k / 240)} />; })}
    <circle cx={cx} cy={cy} r={170} fill="rgba(4,9,13,0.72)" />
    <Big x={cx} y={cy + 55} s="10×" size={160} c="#fff" o={rp(t, 0.1, 0.3)} />
    <Pill x={cx} y={cy + 240} s="bigger" bg={GOLD} size={32} o={rp(t, b[0] - 0.1)} />
    <g opacity={rp(t, b[1] - 0.2)}><Pill x={1500} y={260} s="one wallet" bg={GOLD} size={34} /><XStrike t={t} at={b[1] + 0.3} x={1500} y={252} s={46} sw={5} /></g>
    <Pill x={1500} y={450} s="entire market" bg={POS} size={36} o={rp(t, b[2] - 0.1)} />
    <Lb x={1500} y={510} s="its price" size={30} c={W(0.75)} o={rp(t, b[3] - 0.1)} />
    <Pill x={1500} y={650} s="stock market" size={36} o={rp(t, b[4] - 0.1)} />
    <Link x1={cx + 410} y1={cy} x2={1340} y2={450} t={t} at={b[2]} c={POS} />
    <Link x1={1500} y1={545} x2={1500} y2={615} t={t} at={b[4] - 0.2} d={0.4} c={W(0.8)} />
  </Svg>;
};

// ═════════ q · "Can you trade what Polymarket knows first?": the "?" between a Polymarket pill (mint pulse = first) and the stock market; an arc link over the "?".
//   b = [polymarket, knows, first]
export const Q12: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => (
  <Svg>
    <TickRing x={960} y={440} r={330} t={t} n={90} major={9} c={C.peach} e={rp(t, 0, 0.9, EIO)} o={0.55} />
    <QMark t={t} fs={false} at={0.05} x={960} y={440} size={300} />
    <Pill x={330} y={440} s="Polymarket" size={38} o={rp(t, b[0] - 0.2)} />
    <Pulse x={330} y={440} t={t} at={b[2] - 0.1} c={POS} R={200} />
    <Pill x={1600} y={440} s="stock market" size={38} o={rp(t, b[1] - 0.3)} />
    <Link x1={420} y1={390} x2={1500} y2={390} t={t} at={b[1] - 0.2} d={0.8} c={POS} bend={-0.25} />
    <Pill x={330} y={540} s="first" bg={POS} size={32} o={rp(t, b[2] - 0.1)} />
  </Svg>
);

// ═════════ real · OpenHedge's public Hyperliquid account (orchestrator, replaces exits1 RealHL11, whose equity curve + ledger sizes are ILLUSTRATIVE = invented).
//   No curve, no sizes: OpenHedge mark → Link → Hyperliquid logo; a tick ring with the ONE spoken number "+1,600%" (narration); neutral dashed ledger rows (shape only).
//   b = [openhedge, public, hyperliquid, sixteen]
export const RealHLP: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const [oh, pub, hl, six] = b; const cx = 960, cy = 470;
  return <><Svg>
    <OHMark x={380} y={300} h={96} o={rp(t, oh - 0.2, 0.5)} />
    <Link x1={470} y1={330} x2={cx - 250} y2={cy - 40} t={t} at={pub} c={POS} bend={-0.15} />
    <TickRing x={cx} y={cy} r={220} t={t} n={90} major={9} c={W(0.5)} e={rp(t, pub - 0.2, 0.9, EIO)} spin={3} />
    <circle cx={cx} cy={cy} r={180} fill="none" stroke={POS} strokeOpacity={0.35} strokeWidth={2} opacity={rp(t, six - 0.2, 0.5)} />
    <Pulse x={cx} y={cy} t={t} at={six} c={POS} R={260} n={3} />
    <Big x={cx} y={cy + 26} s="+1,600%" size={76} c={POS} o={rp(t, six - 0.1, 0.4)} />
    <Pill x={cx} y={cy + 300} s="public account" size={34} o={rp(t, pub)} />
    <Link x1={cx + 230} y1={cy - 40} x2={1440} y2={300} t={t} at={hl} c={W(0.7)} bend={0.15} />
    <g opacity={rp(t, hl + 0.3, 0.6)}>{Array.from({ length: 7 }, (_, k) => { const y = 430 + k * 56 - ((t * 30) % 56);
      return <g key={k} opacity={y < 420 || y > 790 ? 0 : 0.55}><circle cx={1300} cy={y} r={7} fill="none" stroke={W(0.6)} strokeWidth={1.5} />
        <line x1={1330} x2={1620} y1={y} y2={y} stroke={W(0.45)} strokeWidth={2} strokeDasharray="3 8" /></g>; })}</g>
    <Pill x={1460} y={850} s="on-chain" size={32} o={rp(t, hl + 0.5)} />
  </Svg><MaskLogo file="hyperliquid.png" x={1440} y={250} h={56} ar={1114 / 225} o={rp(t, hl, 0.6)} /></>;
};

// ═════════ promise · "Past results aren't a promise" (orchestrator; replaces orb2 PastCone, whose jittered equity curve is invented data).
//   Neutral geometry only: a dashed white "past" segment, a "now" tick, then a widening fan of dashed futures (mint up, white flat, coral down) and the pill.
export const PastP: React.FC<{ t: number }> = ({ t }) => {
  const x0 = 360, xn = 980, x1 = 1600, y = 560; const e = rp(t, 0.05, 0.6, EIO); const f = rp(t, 0.5, 1.0, EIO);
  const fan = [-260, -130, 0, 130, 260];
  return <Svg>
    <line x1={x0} x2={lerp(x0, xn, e)} y1={y} y2={y} stroke={W(0.6)} strokeWidth={2.4} strokeDasharray="4 8" />
    <Lb x={(x0 + xn) / 2} y={y + 60} s="past" size={30} c={W(0.7)} o={e} />
    <line x1={xn} x2={xn} y1={y - 320} y2={y + 320} stroke={W(0.3)} strokeDasharray="2 7" opacity={e} />
    <Lb x={xn} y={y + 370} s="now" size={30} c="#fff" o={e} />
    {fan.map((dy, k) => <line key={k} x1={xn} y1={y} x2={lerp(xn, x1, f)} y2={y + dy * f} stroke={dy < 0 ? POS : dy > 0 ? NEG : W(0.7)} strokeOpacity={0.75} strokeWidth={2} strokeDasharray="3 9" />)}
    <TickRing x={xn} y={y} r={40} t={t} n={24} major={6} c={W(0.6)} e={e} spin={10} />
    <Lb x={1680} y={y + 12} s="?" size={90} c={C.peach} o={f} />
    <Pill x={960} y={170} s="past results aren't a promise" size={40} o={rp(t, 0.2)} />
  </Svg>;
};
