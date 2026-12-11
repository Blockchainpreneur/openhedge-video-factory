// PROP v1 · 11_finale — native figures for the answer (filter-free; no OpenHedge mark in this act, it has photos).
// Printed numbers only: 1973 (spoken) · Nobel 2002 (brief) · $49 / mo, +$887 / yr, $490, −$66,267 / yr (SRC.topstep / SRC.firms) · 2026 (spoken) · promise 1–4.
// Payoff shapes, bells, paths, probability wedge, the guru triangle and the seal are ILLUSTRATIVE geometry (no values on them).
import React from "react";
import { Svg, Lb, Big, Pill, Glow, dr, path, count, TickRing, Payoff, PropPath, Reset, Coin, Bells, Link, money, W, rp, lerp, c01, EIO, GOLD, TEAL, POS, NEG, C, display } from "../motifs";
import { QMark, Promises4 } from "../story";
import { PersonBadge } from "../../gpt2/media";
import { Rings } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { PromiseHit } from "../../gpt7/figs/01";
import { SRC } from "../data";

type P = readonly [number, number];
const sl = (t: number, at: number) => (t >= at ? 0.9 + 0.1 * slam(t, at) : 1);
/** scale-about-a-point wrapper */
const At: React.FC<{ x: number; y: number; k: number; children: React.ReactNode; o?: number }> = ({ x, y, k, children, o = 1 }) =>
  <g opacity={o} transform={`translate(${x},${y}) scale(${k}) translate(${-x},${-y})`}>{children}</g>;
/** thin coral strike line drawing on */
const StrikeL: React.FC<{ x0: number; y0: number; x1: number; y1: number; e: number; sw?: number }> = ({ x0, y0, x1, y1, e, sw = 6 }) =>
  e <= 0 ? null : <line x1={x0} y1={y0} x2={lerp(x0, x1, e)} y2={lerp(y0, y1, e)} stroke={NEG} strokeWidth={sw} strokeLinecap="round" />;
/** a bell curve (shape only): centre x, baseline y, sigma in px, height h */
const bell = (x: number, y: number, s: number, h: number, w: number, N = 120) =>
  Array.from({ length: N + 1 }, (_, i) => { const px = x - w / 2 + (i / N) * w; const z = (px - x) / s; return [px, y - Math.exp(-0.5 * z * z) * h] as P; });

// ═════════ answer · BIG REVEAL: the "?" turns into "!" on the cue; the coin and a wild prop path behind; "a job" struck.  b = [job]
export const Bang11: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  return <Svg>
    <PropPath t={t} x={960} y={560} w={1560} h={440} vol={1.4} seed={11} e={rp(t, 0, 2.4, (x) => x)} o={0.28} />
    <QMark t={t} x={960} y={430} size={320} at={0} bang={0.05} fs={false} />
    {t >= 0.05 && <Rings x={960} y={420} t={t} at={0.05} c={POS} R={420} n={3} />}
    <Coin x={340} y={430} t={t} r={110} e={rp(t, 0.1, 0.4)} />
    <Link t={t} a={[470, 430]} b={[760, 430]} e={rp(t, 0.4, 0.5)} c={GOLD} />
    <Pill x={1520} y={430} s="a job" size={44} o={rp(t, 0.6, 0.3)} />
    <StrikeL x0={1420} y0={455} x1={1620} y1={405} e={rp(t, b[0], 0.3, EIO)} />
    <Pill x={1520} y={560} s="prop account" bg={GOLD} size={32} o={rp(t, 0.5, 0.3)} />
  </Svg>;
};

// ═════════ option … open · the option hockey stick: "option" (ding), premium = the fee (Reset links into the floor),
//   loss capped (coral floor glows, drops bounce off it), upside open (mint arm extends with an arrow).  b = [option, premium, fee, capped, upside, open]
export const Option11: React.FC<{ t: number; b: [number, number, number, number, number, number] }> = ({ t, b }) => {
  const X = 960, Y = 520, Wd = 1100, H = 520; const k = (H * 0.44) / 0.8; const fy = Y + 0.2 * k; const xs = X; const xe = X + Wd / 2, ye = Y - 0.8 * k;
  const cap = rp(t, b[3] - 0.2, 0.4); const up = rp(t, b[4] - 0.1, 0.8, EIO); const opt = rp(t, b[0] - 0.1, 0.3);
  const drops = [560, 690, 820].map((x, i) => { const ph = ((t - b[3] + i * 0.33) % 1 + 1) % 1; const yy = lerp(fy + 260, fy + 8, Math.min(1, ph * 1.6)); return { x, y: yy, o: cap * (ph < 0.62 ? 1 : 1 - (ph - 0.62) / 0.38) }; });
  const ext = lerp(0, 220, up); const ax = xe + ext * 0.62, ay = ye - ext * 0.78;
  return <Svg>
    <Payoff t={t} kind="longCall" id="p11opt" x={X} y={Y} w={Wd} h={H} e={rp(t, 0, 0.9, EIO)} />
    <At x={X} y={150} k={sl(t, b[0])}><Big x={X} y={185} s="option" size={110} c={C.peach} o={opt} /></At>
    {t >= b[0] && <Rings x={X} y={150} t={t} at={b[0]} c={C.peach} R={260} n={2} />}
    <Lb x={xs} y={Y + 300} s="strike" size={28} c={W(0.5)} o={rp(t, 0.6)} />
    {/* premium = the fee */}
    <Reset x={300} y={330} t={t} s={1} e={rp(t, b[1] - 0.2, 0.6)} />
    <Link t={t} a={[300, 410]} b={[520, fy - 6]} e={rp(t, b[1], 0.6)} c={NEG} curve={-40} />
    <Pill x={300} y={460} s="premium = fee" size={36} o={rp(t, b[2] - 0.2)} />
    {/* loss capped */}
    <Glow d={`M${X - Wd / 2},${fy} L${xs},${fy}`} c={NEG} sw={5} e={cap} />
    {drops.map((d, i) => <g key={i} opacity={d.o}><line x1={d.x} x2={d.x} y1={d.y + 40} y2={d.y} stroke={NEG} strokeWidth={2.2} /><circle cx={d.x} cy={d.y} r={6} fill={NEG} /></g>)}
    <Pill x={690} y={fy + 300} s="loss capped" bg={NEG} size={40} o={rp(t, b[3] - 0.1)} />
    {/* upside open */}
    <Glow d={`M${xs},${fy} L${xe},${ye}`} c={POS} sw={5} e={up} />
    {up > 0 && <><path d={`M${xe},${ye} L${ax},${ay}`} fill="none" stroke={POS} strokeWidth={4} strokeDasharray="8 8" />
      <path d={`M${ax - 26},${ay + 4} L${ax},${ay} L${ax - 4},${ay + 26}`} fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" opacity={up} /></>}
    <Pill x={1620} y={520} s="upside open" bg={POS} size={40} o={rp(t, b[5] - 0.2)} />
  </Svg>;
};

// ═════════ bs · 1973: Black (white pill, no photo), Scholes, Merton; links into a small option whose value rises: "worth more".
//   b = [1973, black, scholes, merton, option, more]
export const BSM11: React.FC<{ t: number; b: [number, number, number, number, number, number] }> = ({ t, b }) => {
  const xs = [860, 1220, 1580], yb = 400; const px = 400, py = 650; const lk = rp(t, b[4] - 0.3, 0.6);
  return <><Svg>
    <At x={400} y={250} k={sl(t, b[0])}><Big x={400} y={300} s="1973" size={150} c={C.peach} o={rp(t, b[0] - 0.05, 0.25)} /></At>
    {t >= b[0] && <Rings x={400} y={260} t={t} at={b[0]} c={C.peach} R={220} n={2} />}
    {xs.map((x, i) => <Link key={i} t={t} a={[x, yb + 205]} b={[px + 180, py - 40]} e={lk} c={W(0.55)} curve={i === 1 ? 40 : 0} dots={3} />)}
    <Payoff t={t} kind="longCall" id="p11bs" x={px} y={py} w={420} h={260} axis e={rp(t, b[4] - 0.2, 0.6, EIO)} />
    <Pill x={px} y={py + 170} s="worth more" bg={POS} size={40} o={rp(t, b[5] - 0.15)} />
    {t >= b[5] && <Rings x={px + 200} y={py - 110} t={t} at={b[5]} c={POS} R={180} n={2} />}
    {xs.map((x, i) => <circle key={`s${i}`} cx={x} cy={yb} r={140} fill="none" stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="3 9" opacity={rp(t, 0.15 + i * 0.12, 0.4)} />)}
    <TickRing x={400} y={250} r={150} t={t} n={73} major={10} c={W(0.35)} e={rp(t, 0.1, 0.8)} />
    <circle cx={xs[0]} cy={yb} r={124} fill="rgba(4,9,13,0.55)" stroke={C.peach} strokeWidth={2.4} strokeDasharray="4 7" opacity={rp(t, b[1] - 0.3, 0.4)} />
    <text x={xs[0]} y={yb + 26} textAnchor="middle" fill={C.peach} fontFamily={display} fontWeight={300} fontSize={76} opacity={rp(t, b[1] - 0.3, 0.4)}>FB</text>
    <Pill x={xs[0]} y={yb + 170} s="Fischer Black" size={30} o={rp(t, b[1] - 0.2, 0.4)} />
  </Svg>
    <PersonBadge slug="myron-scholes" name="Myron Scholes" t={t} at={b[2] - 0.3} x={xs[1]} y={yb} r={124} />
    <PersonBadge slug="robert-merton" name="Robert Merton" t={t} at={b[3] - 0.3} x={xs[2]} y={yb} r={124} />
  </>;
};

// ═════════ vol · the more the thing underneath swings: a bell under the option widens, its mint tail past the strike grows; a swinging path feeds it.
//   b = [underneath, swings]
export const Vol11: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const X = 1100, Y = 430, Wd = 1000, H = 400; const g = rp(t, b[1] - 0.3, 0.9, EIO); const s = lerp(55, 190, g); const yb = 830;
  const pts = bell(X, yb, s, lerp(260, 150, g), Wd); const tail = pts.filter((p) => p[0] >= X);
  const amp = lerp(0.6, 1.8, g);
  const sw = Array.from({ length: 80 }, (_, i) => { const u = i / 79; return [130 + u * 300, 600 - amp * (60 * Math.sin(u * 16 + t * 3) + 30 * Math.sin(u * 37 + t * 5))] as P; });
  return <Svg>
    <Payoff t={t} kind="longCall" id="p11vol" x={X} y={Y} w={Wd} h={H} />
    <line x1={X - Wd / 2} x2={X + Wd / 2} y1={yb} y2={yb} stroke={W(0.35)} />
    <path d={`${path(tail)} L${X + Wd / 2},${yb} L${X},${yb} Z`} fill={POS} fillOpacity={0.18} />
    <Glow d={path(pts)} c="#fff" sw={2.2} e={rp(t, 0.1, 0.5)} />
    <line x1={X} x2={X} y1={Y - H / 2} y2={yb} stroke={W(0.3)} strokeDasharray="3 8" />
    <Glow d={path(sw)} c={GOLD} sw={2.4} e={rp(t, 0, 0.5)} />
    <Link t={t} a={[450, 600]} b={[X - 260, yb - 60]} e={rp(t, b[0] - 0.2, 0.5)} c={GOLD} curve={40} />
    <Pill x={280} y={790} s="swings" bg={GOLD} size={40} o={rp(t, b[1] - 0.1)} />
    <Pill x={X + 330} y={690} s="option value" bg={POS} size={36} o={rp(t, b[1] + 0.2)} />
    <Pill x={280} y={330} s="underneath" size={34} o={rp(t, b[0] - 0.2)} />
  </Svg>;
};

/** one panel: a small option over a bell (shape only); mint tail = what the option gets. */
const Panel: React.FC<{ t: number; x: number; s: number; id: string; e?: number; o?: number }> = ({ t, x, s, id, e = 1, o = 1 }) => {
  const yb = 760; const pts = bell(x, yb, s, Math.min(300, 9000 / s), 640); const tail = pts.filter((p) => p[0] >= x);
  return <g opacity={o * c01(e * 2)}>
    <Payoff t={t} kind="longCall" id={id} x={x} y={330} w={560} h={240} axis={false} />
    <line x1={x - 330} x2={x + 330} y1={yb} y2={yb} stroke={W(0.35)} />
    <line x1={x} x2={x} y1={240} y2={yb} stroke={W(0.25)} strokeDasharray="3 8" />
    <path d={`${path(tail)} L${x + 320},${yb} L${x},${yb} Z`} fill={POS} fillOpacity={0.2} />
    <Glow d={path(pts)} c="#fff" sw={2.2} e={e} />
  </g>;
};
// ═════════ coin / mixflat · the coin swings (wide bell, big mint tail) — the mix doesn't (narrow bell, almost no tail).  b = [swings, mix, doesnt]
export const CoinMix11: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const m = rp(t, b[1] - 0.3, 0.6, EIO); const flat = rp(t, b[2] - 0.2, 0.7, EIO);
  const lines = Array.from({ length: 9 }, (_, i) => { const y0 = 140 + i * 14; return `M1180,${y0} C1300,${y0} 1340,${210} 1460,${210}`; });
  return <Svg>
    <Panel t={t} x={520} s={lerp(80, 170, rp(t, b[0] - 0.3, 0.6))} id="p11cmA" />
    <Coin x={190} y={300} t={t} r={80} spin={2.2} />
    <Link t={t} a={[230, 380]} b={[380, 640]} e={rp(t, 0.1, 0.5)} c={GOLD} />
    <Pill x={520} y={850} s="coin swings" bg={GOLD} size={40} o={rp(t, b[0] - 0.2)} />
    <g opacity={m}>
      <Panel t={t} x={1400} s={lerp(170, 40, flat)} id="p11cmB" />
      {lines.map((d, i) => <path key={i} d={d} fill="none" stroke={W(0.4)} strokeWidth={1.2} />)}
      <Pill x={1400} y={850} s="mix: flat" size={40} o={flat} />
    </g>
    <line x1={960} x2={960} y1={200} y2={800} stroke={W(0.15)} strokeDasharray="4 10" />
  </Svg>;
};

// ═════════ sold / free · diversification sold your volatility: the wide swing flows out along a coral link; it comes back as nothing.
//   b = [sold, volatility, free, nothing]
export const Sold11: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const sq = rp(t, b[0] - 0.4, 1.4, EIO); const s = lerp(170, 40, sq); const x = 520, yb = 700;
  const pts = bell(x, yb, s, Math.min(300, 9000 / s), 640);
  const nth = rp(t, b[3] - 0.2, 0.4);
  return <Svg>
    <line x1={x - 330} x2={x + 330} y1={yb} y2={yb} stroke={W(0.35)} />
    <path d={path(bell(x, yb, 170, 9000 / 170, 640))} fill="none" stroke={W(0.3)} strokeDasharray="6 8" strokeWidth={1.6} />
    <Glow d={path(pts)} c="#fff" sw={2.4} />
    <Pill x={x} y={790} s="diversification" size={34} o={rp(t, 0.1)} />
    {t >= 0 && <Rings x={x} y={500} t={t} at={0} c={NEG} R={300} n={2} />}
    <Link t={t} a={[x + 200, 560]} b={[1260, 420]} e={rp(t, 0, 0.4)} c={NEG} dots={7} curve={-50} />
    <At x={1420} y={420} k={sl(t, b[0])}><Pill x={1420} y={420} s="sold" bg={NEG} size={56} o={rp(t, b[0] - 0.15, 0.25)} /></At>
    <Pill x={1420} y={320} s="your volatility" size={36} o={rp(t, b[1] - 0.1)} />
    <Link t={t} a={[1420, 470]} b={[1420, 610]} e={rp(t, b[2], 0.4)} c={W(0.6)} />
    <g opacity={rp(t, b[2], 0.4)}><circle cx={1420} cy={690} r={70 + 3 * Math.sin(t * 3)} fill="none" stroke={W(0.6)} strokeWidth={2.2} strokeDasharray="6 8" /></g>
    <Pill x={1420} y={820} s="for nothing" size={40} o={nth} />
  </Svg>;
};

// ═════════ kahneman · Nobel 2002; we overweight a small chance of a big win: a thin tall sliver (the real odds) and its inflated "felt" outline.
//   b = [nobel, overweight, small, big]
export const Kahneman11: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const ax0 = 960, ax1 = 1760, ya = 760, sx = 1700; const sh = rp(t, b[3] - 0.4, 0.6, EIO); const hgt = lerp(40, 470, sh); const fat = rp(t, b[1] - 0.1, 0.9, EIO); const fw = lerp(10, 150, fat);
  return <><Svg>
    <At x={520} y={760} k={sl(t, b[0])}><Big x={520} y={790} s="Nobel 2002" size={64} c={GOLD} o={rp(t, b[0] - 0.1, 0.3)} /></At>
    {t >= b[0] && <Rings x={520} y={400} t={t} at={b[0]} c={GOLD} R={300} n={2} />}
    <line x1={ax0} x2={ax1} y1={ya} y2={ya} stroke={W(0.45)} strokeWidth={1.4} opacity={rp(t, 0.3)} />
    {Array.from({ length: 17 }, (_, i) => <line key={i} x1={ax0 + i * 50} x2={ax0 + i * 50} y1={ya - 5} y2={ya + 5} stroke={W(0.35)} opacity={rp(t, 0.3)} />)}
    <rect x={ax0 + 10} y={ya - 60} width={sx - ax0 - 90} height={60} rx={6} fill="none" stroke={W(0.35)} strokeWidth={1.5} strokeDasharray="5 7" opacity={rp(t, b[1] - 1.0)} />
    <rect x={sx - fw / 2} y={ya - hgt} width={fw} height={hgt} rx={6} fill={C.peach} fillOpacity={0.1} stroke={C.peach} strokeWidth={2} strokeDasharray="8 6" opacity={fat} />
    <rect x={sx - 5} y={ya - hgt} width={10} height={hgt} rx={3} fill={POS} opacity={rp(t, b[1] - 1.0)} />
    <Pill x={1240} y={ya + 70} s="small chance" size={34} o={rp(t, b[2] - 0.1)} />
    <Link t={t} a={[1340, ya + 50]} b={[sx - 10, ya + 10]} e={rp(t, b[2], 0.4)} c={W(0.6)} curve={30} />
    <Pill x={sx - 170} y={ya - hgt - 40} s="big win" bg={POS} size={36} o={rp(t, b[3] - 0.1)} />
    <Pill x={1240} y={300} s="overweight" bg={C.peach} size={38} o={fat} />
    <Link t={t} a={[1380, 300]} b={[sx - fw / 2 - 10, ya - hgt + 40]} e={rp(t, b[1] + 0.2, 0.5)} c={C.peach} curve={-30} />
  </Svg><PersonBadge slug="daniel-kahneman" name="Daniel Kahneman" t={t} at={0} x={520} y={400} r={170} /></>;
};

/** a ticket glyph: notched rounded rect with "$". */
const Ticket: React.FC<{ x: number; y: number; s?: number; o?: number; rot?: number }> = ({ x, y, s = 1, o = 1, rot = 0 }) =>
  <g opacity={o} transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-90,-50 H90 V-14 A14,14 0 0 0 90,14 V50 H-90 V14 A14,14 0 0 0 -90,-14 Z" fill="rgba(4,9,13,0.6)" stroke={GOLD} strokeWidth={2.6} />
    <line x1={40} x2={40} y1={-44} y2={44} stroke={GOLD} strokeOpacity={0.5} strokeDasharray="4 6" />
    <text x={-22} y={18} textAnchor="middle" fill={GOLD} fontFamily={display} fontWeight={300} fontSize={52}>$</text>
  </g>;
// ═════════ ticket / price · the firms sell the ticket (it flies firm → you), and its price decides everything (the Reset grows on a tick ring).
//   b = [ticket, price, decides]
export const Ticket11: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const fly = rp(t, b[0] - 0.5, 0.9, EIO); const tx = lerp(330, 700, fly), ty = 450 - Math.sin(fly * Math.PI) * 120; const pr = rp(t, b[1] - 0.2, 0.6, EIO);
  return <Svg>
    <circle cx={260} cy={450} r={110} fill="none" stroke={W(0.6)} strokeWidth={2} /><Lb x={260} y={462} s="firms" size={36} c="#fff" />
    <circle cx={900} cy={450} r={90} fill="none" stroke={W(0.6)} strokeWidth={2} /><Lb x={900} y={462} s="you" size={36} c="#fff" />
    <Link t={t} a={[370, 450]} b={[810, 450]} e={rp(t, 0, 0.5)} c={W(0.5)} />
    <Ticket x={tx} y={ty} s={0.9} rot={-8 + 8 * fly} />
    <Pill x={560} y={650} s="sell the ticket" bg={GOLD} size={36} o={rp(t, b[0] - 0.1)} />
    <TickRing x={1430} y={450} r={lerp(150, 250, pr)} t={t} n={72} major={6} c={NEG} o={0.6 * pr} />
    <Reset x={1430} y={450} t={t} s={lerp(0.9, 2.2, pr)} e={rp(t, 0.2, 0.6)} />
    <Link t={t} a={[1000, 450]} b={[1430 - lerp(120, 240, pr), 450]} e={pr} c={NEG} />
    <Pill x={1430} y={170} s="the price" bg={NEG} size={44} o={pr} />
    <Pill x={1430} y={790} s="decides everything" size={40} o={rp(t, b[2] - 0.1)} />
  </Svg>;
};

// ═════════ cheap / expensive · Reset "$49 / mo" → the coin gets paid "+$887 / yr"; CRASH: Reset "$490" → the same coin "−$66,267 / yr".
//   b = [paid, expensive, same, sixty]
export const CheapExp11: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const L = 520, R = 1380; const ex = rp(t, b[1] - 0.05, 0.3); const v = count(t, b[3] - 0.15, 0.7, SRC.firms.apexList); const sh = shake(t, b[1], 16);
  const pd = rp(t, b[0] - 0.15, 0.3);
  return <Svg>
    <line x1={960} x2={960} y1={140} y2={840} stroke={W(0.15)} strokeDasharray="4 10" />
    {/* cheap */}
    <Pill x={L} y={130} s="cheap resets" bg={POS} size={36} o={rp(t, 0, 0.3)} />
    <Reset x={L - 170} y={300} t={t} s={0.9} spin={40} />
    <Big x={L + 80} y={322} s={`$${SRC.topstep.monthly} / mo`} size={60} a="start" o={rp(t, 0.15, 0.3)} />
    <Link t={t} a={[L - 170, 370]} b={[L - 170, 470]} e={rp(t, 0.3, 0.4)} c={W(0.6)} />
    <Coin x={L - 170} y={560} t={t} r={80} />
    <Link t={t} a={[L - 80, 560]} b={[L + 60, 560]} e={rp(t, b[0] - 0.4, 0.4)} c={POS} />
    <At x={L + 230} y={560} k={sl(t, b[0])}><Big x={L + 230} y={590} s={`${money(SRC.firms.topstep, "+")}`} size={100} c={POS} o={pd} /></At>
    <Lb x={L + 230} y={650} s="/ yr" size={34} c={POS} o={pd} />
    {t >= b[0] && <Rings x={L + 230} y={560} t={t} at={b[0]} c={POS} R={200} n={2} />}
    {/* expensive */}
    <g transform={`translate(${sh},0)`} opacity={ex}>
      <Pill x={R} y={130} s="expensive resets" bg={NEG} size={36} />
      <At x={R - 200} y={300} k={sl(t, b[1])}><Reset x={R - 200} y={300} t={t} s={1.25} spin={120} /></At>
      <Big x={R - 50} y={322} s={`$${SRC.firms.apexListFee}`} size={76} c={NEG} a="start" />
      {t >= b[1] && <Rings x={R - 200} y={300} t={t} at={b[1]} c={NEG} R={320} n={3} />}
      <Link t={t} a={[R - 200, 390]} b={[R - 200, 470]} e={rp(t, b[1] + 0.3, 0.4)} c={W(0.6)} />
      <Coin x={R - 200} y={560} t={t} r={80} o={rp(t, b[2] - 0.2, 0.4)} />
      <Pill x={R - 200} y={680} s="same coin" bg={GOLD} size={32} o={rp(t, b[2] - 0.1)} />
      <Link t={t} a={[R - 110, 560]} b={[R - 10, 560]} e={rp(t, b[3] - 0.4, 0.4)} c={NEG} />
      <At x={R + 200} y={560} k={sl(t, b[3] + 0.55)}><Big x={R + 200} y={590} s={money(Math.round(v))} size={100} c={NEG} o={rp(t, b[3] - 0.2, 0.2)} /></At>
      <Lb x={R + 200} y={650} s="/ yr" size={34} c={NEG} o={rp(t, b[3] - 0.2, 0.2)} />
    </g>
  </Svg>;
};

// ═════════ callback · the guru triangle returns: guru ↔ you ↔ prop firm with money links; "run by idiots?" struck; IMPACT: "arithmetic".
//   b = [guru, firms, idiots, arith]
export const Guru11: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const G: P = [960, 250], Y: P = [520, 620], F: P = [1400, 620]; const ar = rp(t, b[3] - 0.05, 0.3);
  const node = (p: P, s: string, e: number, col = "#fff") => <g opacity={e}><circle cx={p[0]} cy={p[1]} r={92} fill="rgba(4,9,13,0.55)" stroke={col} strokeWidth={2.4} /><Lb x={p[0]} y={p[1] + 12} s={s} size={36} c={col} /></g>;
  return <Svg>
    {node(G, "guru", rp(t, b[0] - 0.3, 0.4), C.peach)}
    {node(Y, "you", rp(t, 0, 0.4))}
    {node(F, "prop firm", rp(t, 0.1, 0.4), ar > 0 ? POS : "#fff")}
    <Link t={t} a={[Y[0] + 70, Y[1] - 60]} b={[G[0] - 70, G[1] + 60]} e={rp(t, b[0], 0.5)} c={C.peach} />
    <Link t={t} a={[Y[0] + 92, Y[1]]} b={[F[0] - 92, F[1]]} e={rp(t, 0.2, 0.5)} c={NEG} />
    <Link t={t} a={[F[0] - 70, F[1] - 60]} b={[G[0] + 70, G[1] + 60]} e={rp(t, b[0] + 0.3, 0.5)} c={GOLD} />
    <Lb x={960} y={660} s="$" size={44} c={NEG} o={rp(t, 0.5)} />
    <g opacity={rp(t, b[1] - 0.1) * (1 - 0.6 * ar)}><Pill x={F[0]} y={790} s="run by idiots?" size={40} />
      <StrikeL x0={F[0] - 170} y0={805} x1={F[0] + 170} y1={775} e={rp(t, b[2] + 0.05, 0.3, EIO)} /></g>
    <TickRing x={F[0]} y={F[1]} r={130} t={t} n={72} major={6} c={POS} e={ar} />
    {t >= b[3] && <Rings x={F[0]} y={F[1]} t={t} at={b[3]} c={POS} R={360} n={3} />}
    <At x={F[0]} y={380} k={sl(t, b[3])}><Pill x={F[0]} y={380} s="arithmetic" bg={POS} size={56} o={ar} /></At>
  </Svg>;
};

// ═════════ rule / stamp / edge · "one rule" → SEAL PRESS "predictable" (+ "≠ profitable" on "create") over the narrow mix bell at break-even;
//   then a second press "edge first · mix second" as the bell slides to the profit side.  b = [stamp, predictable, create, edge, mixing]
export const Stamp11: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 330, r = 205; const s1 = rp(t, b[0] - 0.05, 0.25, EIO); const s2 = rp(t, b[3] - 0.15, 0.25, EIO); const ph2 = s2 > 0.5;
  const press = (s: number) => lerp(1.5, 1, s); const k = ph2 ? press(s2) : press(s1);
  const col = ph2 ? POS : C.peach; const mu = lerp(0, 0.55, rp(t, b[3], 0.9, EIO));
  return <Svg>
    <Pill x={cx} y={80} s="one rule" size={36} o={rp(t, 0, 0.3)} />
    <TickRing x={cx} y={cy} r={r + 28} t={t} n={120} major={10} c={col} o={0.5 * c01(s1 * 2)} />
    <g opacity={c01(s1 * 1.5)} transform={`translate(${cx},${cy}) scale(${k}) rotate(${ph2 ? 0 : -6}) translate(${-cx},${-cy})`}>
      <circle cx={cx} cy={cy} r={r} fill="rgba(4,9,13,0.6)" stroke={col} strokeWidth={4} />
      <circle cx={cx} cy={cy} r={r - 16} fill="none" stroke={col} strokeWidth={1.5} strokeDasharray="3 6" />
      {!ph2 ? <>
        <Lb x={cx} y={cy - 5} s="predictable" size={54} c="#fff" o={rp(t, b[1] - 0.15, 0.25)} />
        <Lb x={cx} y={cy + 65} s="≠ profitable" size={54} c={NEG} o={rp(t, b[2] - 0.1, 0.3)} /></> : <>
        <Lb x={cx} y={cy - 5} s="edge first" size={56} c={POS} />
        <Lb x={cx} y={cy + 65} s="mix second" size={50} c="#fff" o={rp(t, b[4] - 0.1, 0.3)} /></>}
    </g>
    {t >= b[0] && t < b[3] && <Rings x={cx} y={cy} t={t} at={b[0]} c={C.peach} R={380} n={3} />}
    {t >= b[3] && <Rings x={cx} y={cy} t={t} at={b[3]} c={POS} R={380} n={3} />}
    <Bells t={t} x={cx} y={880} w={1100} h={240} mu={mu} narrow={1} col={ph2 ? POS : W(0.85)} e={rp(t, b[1] - 0.3, 0.6)} labels={false} />
    <Lb x={cx} y={615} s="break-even" size={28} c={W(0.6)} o={rp(t, b[1] - 0.3, 0.6)} />
  </Svg>;
};

// ═════════ prom … next · the four promises, each checked on its cue with rings; its answer pill lands on the spoken word.
//   cue = [p1, p2, p3, p4, next], word = [option, reset, nasdaq, 2026, plug]  (all local to {prom})
export const Proms11: React.FC<{ t: number; cue: [number, number, number, number, number]; word: [number, number, number, number, number] }> = ({ t, cue, word }) => {
  const xs = [330, 750, 1170, 1590]; const focus = t < cue[0] ? undefined : t < cue[1] ? 0 : t < cue[2] ? 1 : t < cue[3] ? 2 : 3;
  const ans: [number, string, string][] = [[word[0], "an option", POS], [word[1], "the reset", NEG], [word[2], "Nasdaq breakout", GOLD], [word[4], "plug and play", TEAL]];
  return <>
    <Promises4 t={t + 2} on={[0, 0, 0, 0]} check={[cue[0] + 2, cue[1] + 2, cue[2] + 2, cue[3] + 2]} focus={focus} />
    {[0, 1, 2, 3].map((i) => t >= cue[i] && t < cue[i] + 1.2 ? <PromiseHit key={i} t={t} i={i} at={cue[i]} /> : null)}
    <Svg>
      {ans.map(([w, s, c], i) => <g key={i} opacity={(focus === i ? 1 : 0.4) * rp(t, w - 0.1, 0.3)}>
        <Link t={t} a={[xs[i], 690]} b={[xs[i], 740]} e={rp(t, w - 0.1, 0.3)} c={c} dots={2} />
        <Pill x={xs[i]} y={780} s={s} bg={c} size={36} /></g>)}
      <Pill x={xs[2]} y={850} s={`until ${2026}`} size={32} o={(focus === 2 ? 1 : 0.4) * rp(t, word[3] - 0.1, 0.3)} />
      {t >= cue[4] && <><circle cx={xs[3]} cy={470} r={150 + 12 * Math.sin((t - cue[4]) * 6)} fill="none" stroke={C.peach} strokeWidth={3} opacity={rp(t, cue[4], 0.3)} />
        <Pill x={xs[3]} y={200} s="next" bg={C.peach} size={44} o={rp(t, cue[4], 0.3)} /></>}
    </Svg>
  </>;
};
export { TEAL, dr };
