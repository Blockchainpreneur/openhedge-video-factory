// AISYSTEM v1 · 06_test — Q1 "Machine vs coin": the blind test Jan 2025 – Sep 2026 (version 1, 1 NQ contract).
// Printed numbers (SRC.q1 / SRC.setup / EXT.apr9): +$33,890 (Jan–Mar 2025) · top 0.5% · −$11,425 (Apr 4) · 1:00 pm SELL · 17 min · 1:18 pm post · +12.16% Nasdaq Composite
// · 1 hour · 1 contract · −$27,515 (Apr 9) · 9 trading days +$33,890 → −$43,180 ($77,070 swing) · coin −$88,005 · line of code −$28,515 · AI −$145,575 · 765 inputs · 20 months.
// TO SCALE: the running bar (+33,890 / −43,180, same px/$ in both scenes), the 3 final bars, the 0.5% sliver of the confidence ring.
// Apr 9 = ONLY labelled anchors joined by a DASHED neutral polyline (no y values, no price curve). No invented series.
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, LILAC, POS, NEG, C, Link, Pulse, TickRing, arc, count, Clock, ZeroBars, sm, money, Coin, Gauge, InputGrid } from "../motifs";
import { QMark } from "../story";
import { Pop, Halo, drift, back } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { Chip } from "../../trump/figs/03";
import { Charge, WHalo } from "../../trump/figs/01";
import { LogoAt } from "../../gpt2/media";
import { SRC, EXT } from "../data";

const Q = SRC.q1;
/** px per $ for the running bar (scene jan + scene nine share it → to scale across both). */
const SR = 0.007;

/** straight arrow (dir 1 = down, −1 = up), centred at (x,y), half-length s. */
const Arrow: React.FC<{ x: number; y: number; dir: number; c: string; s?: number; w?: number; o?: number }> = ({ x, y, dir, c, s = 34, w = 4, o = 1 }) =>
  <path d={`M${x},${y - s * dir} L${x},${y + s * dir} M${x - s * 0.55},${y + s * 0.45 * dir} L${x},${y + s * dir} L${x + s * 0.55},${y + s * 0.45 * dir}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} />;

/** the "</>" glyph of the one-line rule. */
const CodeGlyph: React.FC<{ x: number; y: number; s?: number; c?: string; e?: number }> = ({ x, y, s = 40, c = GOLD, e = 1 }) => { const k = c01(e); if (k <= 0) return null;
  return <g opacity={k} transform={`translate(${x},${y}) scale(${k})`}>
    <path d={`M${-s * 0.55},${-s * 0.5} L${-s},0 L${-s * 0.55},${s * 0.5} M${s * 0.55},${-s * 0.5} L${s},0 L${s * 0.55},${s * 0.5} M${s * 0.2},${-s * 0.6} L${-s * 0.2},${s * 0.6}`} fill="none" stroke={c} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
  </g>; };

// ── s1 → jan · Ladder children (Q1 lit): rings hit on the reveal, gold halo on "machine", the coin springs in beside "Machine vs coin" on "coin".  b = [machine, versus, coin]
export const F6Open: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [mach, vs, coin] = b;
  return <g>
    <Rings x={560} y={500} t={t} at={0.03} c={LILAC} R={620} n={4} />
    <TickRing x={560} y={500} r={430} t={t} n={120} major={10} c={W(0.22)} spin={3} e={rp(t, 0.1, 1)} />
    {t >= mach && <Halo x={560} y={500} t={t} at={mach} c={GOLD} r0={60} R={140} />}
    <Pulse x={560} y={500} t={t} at={vs} c={LILAC} R={300} n={3} />
    <Coin t={t} x={1540} y={186} r={42} spin={0.9} e={back(t, coin, 0.45)} />
    {t >= coin && <Halo x={1540} y={186} t={t} at={coin} c={LILAC} r0={42} R={80} />}
  </g>;
};

// ── jan → apr · the blind test starts: the machine (765-input grid) runs on a 20-month timeline; Jan–Mar glows mint; m33 = ROLL 1.3 s "+$33,890" with the bar
// growing TO SCALE, lands (cash register) and holds; "1 contract" on "one".  b = [twentyfive, jan2, begins, up, up2, mar, m33, dollars, one]
export const F6Jan: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [y25, jan2, begins, up, up2, mar, m33, dol, one] = b;
  const X0 = 200, X1 = 1720, TY = 800; const mx = (m: number) => X0 + ((X1 - X0) * m) / SRC.setup.months;
  const cur = lerp(0, 3, rp(t, begins, Math.max(0.5, mar - begins), EIO));
  const BX = 1300, BY = 560; const v = count(t, m33, 1.3, Q.march); const hh = (t >= m33 ? v : 0) * SR;
  return <>
    <Svg>
      <Pop x={300} y={130} t={t} at={0.05}><Chip x={300} y={130} s="Jan 2025" t={t} on={rp(t, y25, 0.3)} c={GOLD} size={36} /></Pop>
      <Pop x={560} y={130} t={t} at={jan2}><Pill x={560} y={130 + drift(t, 0, 3)} s="test begins" size={32} /></Pop>
      {/* the machine */}
      <g opacity={rp(t, 0.1, 0.6)}><InputGrid t={t} x={520} y={430} cols={33} cell={9} gap={4} o={0.9} /></g>
      <Lb x={520} y={640} s="my AI · 765 inputs" size={30} c={W(0.85)} o={rp(t, 0.4, 0.5)} />
      <Pulse x={520} y={430} t={t} at={begins} c={GOLD} R={300} n={3} />
      {/* 20-month timeline */}
      <line x1={X0} x2={lerp(X0, X1, rp(t, jan2, 0.8, EZ))} y1={TY} y2={TY} stroke={W(0.55)} strokeWidth={2} />
      {Array.from({ length: SRC.setup.months + 1 }, (_, i) => <line key={i} x1={mx(i)} x2={mx(i)} y1={TY - (i % 12 === 0 ? 16 : 8)} y2={TY + (i % 12 === 0 ? 16 : 8)} stroke={W(0.6)} strokeWidth={1.6} opacity={rp(t, jan2 + i * 0.03, 0.3)} />)}
      <Lb x={X0} y={TY + 50} s="Jan 2025" size={28} c={W(0.7)} o={rp(t, jan2, 0.4)} />
      <Lb x={X1} y={TY + 50} s="Sep 2026" size={28} c={W(0.7)} o={rp(t, jan2 + 0.3, 0.4)} />
      <Pop x={960} y={740} t={t} at={jan2 + 0.4}><Pill x={960} y={740} s="20 months · never seen" size={30} /></Pop>
      {t >= begins && <><path d={`M${X0},${TY} H${mx(cur)}`} stroke={t >= up2 ? POS : GOLD} strokeWidth={7} strokeLinecap="round" />
        <path d={`M${X0},${TY} H${mx(cur)}`} stroke={t >= up2 ? POS : GOLD} strokeOpacity={0.18} strokeWidth={20} />
        <circle cx={mx(cur)} cy={TY} r={10 + 2 * Math.sin(t * 5)} fill="#fff" /></>}
      <Pop x={mx(3)} y={TY - 52} t={t} at={mar}><Chip x={mx(3)} y={TY - 52} s="end of March" t={t} on={1} c={POS} size={28} /></Pop>
      {/* "honestly?" → "beautiful" */}
      {t >= up && t < up2 + 0.3 && <Big x={1300} y={470} s="?" size={150} c={W(0.5 + 0.3 * Math.sin(t * 7))} o={1 - rp(t, up2, 0.3)} />}
      {t >= up2 && <Rings x={BX} y={BY} t={t} at={up2} c={POS} R={360} n={4} />}
      {/* the TO-SCALE bar */}
      <g opacity={rp(t, jan2 + 0.2, 0.5)}>
        {t < m33 && <rect x={BX - 70} y={BY - 240} width={140} height={240} rx={4} fill="none" stroke={W(0.35)} strokeWidth={1.6} strokeDasharray="6 8" />}
        {t < m33 && <Lb x={BX} y={BY - 260} s="P&L · 1 contract" size={28} c={W(0.6)} />}
        <line x1={BX - 180} x2={BX + 180} y1={BY} y2={BY} stroke={W(0.7)} strokeWidth={2} />
        <Lb x={BX - 200} y={BY + 10} s="$0" size={28} c={W(0.7)} a="end" />
      </g>
      {t >= m33 && <><rect x={BX - 70} y={BY - hh} width={140} height={Math.max(1, hh)} rx={4} fill={POS} fillOpacity={0.18} stroke={POS} strokeWidth={2.4} />
        <rect x={BX - 62} y={BY - hh} width={124} height={3} fill={POS} opacity={0.5 + 0.5 * Math.sin(t * 4)} />
        <Big x={BX} y={BY - hh - 30} s={sm(Math.round(v))} size={110} c={POS} /></>}
      <Link x1={720} y1={430} x2={BX - 100} y2={BY - 120} t={t} at={mar} d={0.5} c={POS} bend={-0.12} />
      {t >= m33 + 1.3 && <WHalo x={BX} y={BY - hh - 70} w={460} h={130} t={t} at={m33 + 1.3} c={POS} />}
      <Pop x={BX} y={BY + 60} t={t} at={dol}><Pill x={BX} y={BY + 60} s="Jan–Mar 2025" bg={POS} size={30} /></Pop>
      <Pop x={BX} y={BY + 130} t={t} at={one}><Pill x={BX} y={BY + 130 + drift(t, 1, 3)} s="1 contract" size={32} /></Pop>
      {t >= one && <Pulse x={BX} y={BY - hh / 2} t={t} at={one} c={POS} R={240} n={2} />}
    </Svg>
  </>;
};

// ── apr → a9 · April 2025, tariffs. Apr 4: the gauge needle pins BUY (most confident), mint BUY arrows fly into the confidence ring where only the top 0.5 % sliver
// (TO SCALE) is lit; a4v = pill_down: the sliver turns coral and "−$11,425" drops in.  b = [tar, a4, conf, confident, buy, top, percent, a4v, thousand, twentyfive]
export const F6Apr: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [tar, a4, conf, cfd, buy, top, pc, a4v, th, tw5] = b; const RX = 1400, RY = 410, R = 190;
  const nv = (lerp(0, 0.88, rp(t, conf, 0.7, EIO)) + 0.08 * rp(t, cfd, 0.4) + (t > conf ? 0.02 * Math.sin(t * 13) : 0)) * (1 - rp(t, tw5, 0.6, EIO));
  const bad = rp(t, a4v, 0.3); const sl = Q.apr4Top / 100; const drop = rp(t, a4v, 0.45, EZ);
  return <>
    <Svg>
      <Pop x={330} y={130} t={t} at={0.05}><Chip x={330} y={130} s="April 2025" t={t} on={1} c={GOLD} size={36} /></Pop>
      <Pop x={600} y={130} t={t} at={tar}><Chip x={600} y={130} s="tariffs" t={t} on={1} c={NEG} size={36} /></Pop>
      {t >= tar && <Pulse x={600} y={130} t={t} at={tar} c={NEG} R={200} n={2} />}
      <Pop x={840} y={130} t={t} at={a4}><Chip x={840} y={130} s="Apr 4" t={t} on={1} c="#fff" size={36} /></Pop>
      <Gauge t={t} x={600} y={680} r={250} v={nv} e={rp(t, a4 - 0.1, 0.6)} />
      {t >= conf && <Halo x={600 + Math.cos(Math.PI + ((nv + 1) / 2) * Math.PI) * 215} y={680 + Math.sin(Math.PI + ((nv + 1) / 2) * Math.PI) * 215} t={t} at={conf + 0.6} c={POS} r0={20} R={70} />}
      {/* BUY arrows fly up-right */}
      {t >= buy && Array.from({ length: 5 }, (_, i) => { const ph = ((t - buy) * 0.9 + i / 5) % 1; const x = 930 + i * 34 + ph * 120, y = 520 - ph * 260;
        return <Arrow key={i} x={x} y={y} dir={-1} c={bad > 0.5 ? NEG : POS} s={26} w={3.5} o={(1 - ph) * (bad > 0.5 ? 0.5 : 1)} />; })}
      <Pop x={600} y={860} t={t} at={buy}><Pill x={600} y={860} s="BUY · most confident" bg={POS} size={30} /></Pop>
      {/* confidence ring: top 0.5 % sliver TO SCALE */}
      <g opacity={rp(t, conf, 0.6)}>
        <TickRing x={RX} y={RY} r={R} t={t} n={200} major={20} c={W(0.35)} spin={0} e={rp(t, conf, 1.0)} />
        <circle cx={RX} cy={RY} r={R - 40 + 3 * Math.sin(t * 2)} fill="none" stroke={W(0.12)} strokeWidth={1.2} strokeDasharray="2 8" />
        <Lb x={RX} y={RY - R - 58} s="all its signals" size={28} c={W(0.6)} />
      </g>
      {t >= top && <>
        <path d={arc(RX, RY, R - 12, 0, sl)} fill="none" stroke={bad > 0.5 ? NEG : POS} strokeWidth={26} />
        <path d={arc(RX, RY, R - 12, 0, sl)} fill="none" stroke={bad > 0.5 ? NEG : POS} strokeOpacity={0.25} strokeWidth={60} />
        <line x1={RX} y1={RY - R + 6} x2={RX + 90} y2={RY - R - 40} stroke={bad > 0.5 ? NEG : POS} strokeWidth={2} opacity={rp(t, top, 0.3)} />
        <Halo x={RX} y={RY - R + 12} t={t} at={top} c={POS} r0={16} R={80} />
      </>}
      <Big x={RX} y={RY + 40} s="0.5%" size={120} c={bad > 0.5 ? NEG : POS} o={rp(t, top, 0.3)} />
      <Pop x={RX} y={RY + R + 70} t={t} at={pc - 0.3}><Pill x={RX} y={RY + R + 70} s="the top half percent" size={30} /></Pop>
      <Link x1={900} y1={520} x2={RX - R - 30} y2={RY + 40} t={t} at={buy + 0.2} d={0.5} c={bad > 0.5 ? NEG : POS} bend={0.1} />
      {/* a4v pill_down */}
      {t >= a4v && <g transform={`translate(0,${shake(t, a4v + 0.45, 10)})`}><Big x={RX} y={lerp(RY + R + 20, 860, drop)} s={money(Q.apr4)} size={120} c={NEG} o={drop} /></g>}
      {t >= a4v + 0.45 && <WHalo x={RX} y={815} w={520} h={130} t={t} at={a4v + 0.45} c={NEG} />}
      {t >= th && <Pulse x={RX} y={RY} t={t} at={th} c={NEG} R={300} n={3} />}
      <Pop x={840} y={200} t={t} at={tw5}><Pill x={840} y={200} s="1 day" bg={NEG} size={28} /></Pop>
      {t >= tw5 && <Halo x={600} y={680} t={t} at={tw5} c={NEG} r0={40} R={120} />}
    </Svg>
  </>;
};

// ── a9 → nine · Apr 9: the 1:00–3:00 pm clock (hand at 1:00 = SELL), 17-min arc to the 1:18 pm post (Truth Social logo + "90-day pause" pill; riser ends there),
// vert = crash: the DASHED neutral path jumps (anchors only, no y values) + "+12.16% Nasdaq Composite"; hour = coral 60-min hold arc; a9v = heavy slam "−$27,515".
// b = [ninth, a9b, short, sells, nasdaq, min17, post, posted, vert, vertical, hour, hour2, a9v, dollars]
export const F6Apr9: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ninth, a9b, short, sells, nq, min17, post, posted, vert, vtc, hour, hour2, a9v, dol] = b;
  const CX = 500, CY = 450, CR = 210;
  const hand = t < min17 ? 0 : t < hour ? lerp(0, 18, rp(t, min17, post - min17, EIO)) : lerp(18, 60, rp(t, hour, 1.0, EIO));
  const marks = [{ m: 0, k: "1:00 pm", c: NEG }, ...(t >= post ? [{ m: 18, k: "1:18 pm", c: "#fff" }] : [])];
  const arcs = [{ a: 0, b: 17, c: "#fff", e: rp(t, min17, Math.max(0.6, post - min17 - 0.1), EIO), w: 5 }, { a: 0, b: 60, c: NEG, e: rp(t, hour, 1.0, EIO), w: 9 }];
  // anchor chart (no y values): x = minutes after 1:00 pm
  const T0 = 1060, T1 = 1760, LO = 500, HI = 300; const tx = (m: number) => T0 + ((T1 - T0) * m) / 60;
  const seg1 = rp(t, min17, Math.max(0.6, post - min17), EIO); const jump = rp(t, vert, 0.35, EIO); const rest = rp(t, vert + 0.3, 0.9, EZ);
  const sk = shake(t, vert, 16) + shake(t, a9v, 12); const s = slam(t, a9v);
  return <>
    <Svg>
      <Pop x={960} y={92} t={t} at={0.05}><Chip x={960} y={92} s="Apr 9, 2025" t={t} on={rp(t, ninth, 0.3)} c={GOLD} size={36} /></Pop>
      <Clock t={t} x={CX} y={CY} r={CR} e={rp(t, 0, 0.7)} h0={13} marks={marks} arcs={arcs} hand={hand} size={80} time={t < hour} />
      {t >= a9b && <Halo x={CX} y={CY - CR - 20} t={t} at={a9b} c={NEG} r0={20} R={90} />}
      {t >= post && <Halo x={CX + Math.cos(-Math.PI / 2 + (18 / 120) * Math.PI * 2) * CR} y={CY + Math.sin(-Math.PI / 2 + (18 / 120) * Math.PI * 2) * CR} t={t} at={post} c="#fff" r0={20} R={110} />}
      <Pop x={CX} y={CY + CR + 80} t={t} at={min17}><Pill x={CX} y={CY + CR + 80} s="17 min later" size={32} /></Pop>
      {/* anchor chart */}
      <g transform={`translate(${sk},0)`} opacity={rp(t, short - 0.2, 0.5)}>
        <line x1={T0} x2={T1} y1={590} y2={590} stroke={W(0.45)} strokeWidth={1.6} />
        {[0, 18, 60].map((m, i) => <line key={i} x1={tx(m)} x2={tx(m)} y1={582} y2={598} stroke={W(0.6)} strokeWidth={1.6} />)}
        <Lb x={T0} y={634} s="1:00 pm" size={28} c={W(0.65)} />
        <Lb x={T1} y={634} s="2:00 pm" size={28} c={W(0.65)} />
        <circle cx={T0} cy={LO} r={11} fill={NEG} />
        <Pop x={T0} y={LO + 48} t={t} at={sells}><Pill x={T0} y={LO + 48} s="SELL" bg={NEG} size={28} /></Pop>
        {seg1 > 0 && <path d={`M${T0},${LO} L${lerp(T0, tx(18), seg1)},${LO}`} stroke={W(0.75)} strokeWidth={2.4} strokeDasharray="8 8" fill="none" />}
        {t >= post && <><circle cx={tx(18)} cy={LO} r={9} fill="#fff" /><Lb x={tx(18) + 10} y={LO + 52} s="1:18 pm" size={28} c="#fff" /></>}
        {jump > 0 && <path d={`M${tx(18)},${LO} L${lerp(tx(18), tx(20), jump)},${lerp(LO, HI, jump)}`} stroke={W(0.85)} strokeWidth={2.6} strokeDasharray="8 6" fill="none" />}
        {rest > 0 && <path d={`M${tx(20)},${HI} L${lerp(tx(20), T1, rest)},${HI}`} stroke={W(0.75)} strokeWidth={2.4} strokeDasharray="8 8" fill="none" />}
        {rest >= 1 && <circle cx={T1} cy={HI} r={9} fill={NEG} />}
        {t >= vert && <Rings x={tx(20)} y={HI} t={t} at={vert} c="#fff" R={280} n={4} />}
        {/* 1 hour hold bracket */}
        {t >= hour && <><path d={`M${T0},${590} H${lerp(T0, T1, rp(t, hour, 1.0, EIO))}`} stroke={NEG} strokeWidth={6} strokeLinecap="round" opacity={0.85} /></>}
      </g>
      <Pop x={1520} y={235} t={t} at={vtc - 0.4}><Pill x={1520} y={235} s={`+${EXT.apr9.nasdaqComp}% Nasdaq Composite`} bg={POS} size={28} /></Pop>
      <Pop x={1130} y={355} t={t} at={post + 0.05}><Pill x={1130} y={355} s="90-day pause" size={30} /></Pop>
      <Charge x={tx(18)} y={LO} t={t} end={post} d={1.6} c="#fff" R={380} />
      <Pop x={1250} y={700} t={t} at={hour}><Pill x={1250} y={700} s="1 hour" bg={NEG} size={32} /></Pop>
      <Pop x={1580} y={700} t={t} at={hour2}><Pill x={1580} y={700} s="1 contract" size={32} /></Pop>
      {t >= a9v && <g transform={`translate(1410,820) scale(${s}) translate(-1410,-820)`}><Big x={1410} y={845} s={money(Q.apr9)} size={130} c={NEG} /></g>}
      {t >= a9v && <Rings x={1410} y={800} t={t} at={a9v} c={NEG} R={460} n={4} />}
      {t >= dol && <WHalo x={1410} y={800} w={600} h={140} t={t} at={dol} c={NEG} />}
      {t >= posted && t < vert && <Pulse x={tx(18)} y={LO} t={t} at={posted} c="#fff" R={200} n={2} />}
    </Svg>
    <LogoAt slug="nasdaq" t={t} at={nq} x={1200} y={170} h={40} />
    <LogoAt slug="truth-social" t={t} at={post} x={1130} y={425} h={38} />
  </>;
};

// ── nine → full · 9 trading days: nine day chips; the running bar (same px/$ as before, TO SCALE) shows +$33,890 on "from"; on "to" (glitch_down) it rolls
// through $0 to −$43,180 in 1.3 s while the chips pass coral; lands and holds; "$77,070 swing" bracket.  b = [trading, from, plus, to, minus, eighty]
export const F6Nine: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [trd, from, plus, to, minus, eighty] = b; const BX = 760, BY = 500;
  const v = t < from ? 0 : t < to ? count(t, from, 0.5, Q.days9From) : count(t, to, 1.3, Q.days9To, Q.days9From);
  const yv = BY - v * SR; const ytop = BY - Q.days9From * SR, ybot = BY - Q.days9To * SR; const col = v >= 0 ? POS : NEG;
  return <Svg>
    {Array.from({ length: 9 }, (_, i) => { const x = 480 + i * 120; const pass = rp(t, to + i * 0.14, 0.2);
      return <Pop key={i} x={x} y={160} t={t} at={0.05 + i * 0.09}><Chip x={x} y={160} s={String(i + 1)} t={t} on={t >= from ? 1 : 0} c={pass > 0.5 ? NEG : POS} size={34} /></Pop>; })}
    <Lb x={960} y={240} s="trading days" size={30} c={W(0.75)} o={rp(t, trd, 0.4)} />
    <line x1={BX - 180} x2={BX + 180} y1={BY} y2={BY} stroke={W(0.7)} strokeWidth={2} opacity={rp(t, 0, 0.4)} />
    <Lb x={BX - 200} y={BY + 10} s="$0" size={28} c={W(0.7)} a="end" />
    {t >= from && <>
      <rect x={BX - 70} y={Math.min(BY, yv)} width={140} height={Math.max(1, Math.abs(BY - yv))} rx={4} fill={col} fillOpacity={0.18} stroke={col} strokeWidth={2.4} />
      <rect x={BX - 62} y={v >= 0 ? yv : yv - 3} width={124} height={3} fill={col} opacity={0.5 + 0.5 * Math.sin(t * 4)} />
      <line x1={BX + 80} x2={1150} y1={ytop} y2={ytop} stroke={POS} strokeOpacity={0.5} strokeWidth={1.6} strokeDasharray="4 6" />
    </>}
    <g transform={`translate(${shake(t, to, 14)},0)`}>
      {t >= from && <Big x={1400} y={560} s={sm(Math.round(v))} size={130} c={col} />}
    </g>
    {t >= to && <Charge x={BX} y={BY} t={t} end={to + 0.6} d={0.6} c={NEG} R={260} />}
    {t >= to + 1.3 && <Rings x={BX} y={ybot} t={t} at={to + 1.3} c={NEG} R={300} n={3} />}
    {t >= from && <Halo x={BX} y={ytop} t={t} at={from + 0.5} c={POS} r0={30} R={120} />}
    {/* swing bracket */}
    {t >= eighty - 0.3 && <g opacity={rp(t, eighty - 0.3, 0.4)}>
      <path d={`M${BX - 110},${ytop} H${BX - 130} V${ybot} H${BX - 110}`} fill="none" stroke="#fff" strokeWidth={2.4} />
      <Pop x={1400} y={860} t={t} at={eighty - 0.3}><Pill x={1400} y={860} s={`${money(Q.swing)} in 9 trading days`} size={32} /></Pop>
    </g>}
    <Pulse x={BX} y={BY} t={t} at={minus} c={NEG} R={220} n={2} />
    {t >= plus && t < to && <Pulse x={1400} y={520} t={t} at={plus} c={POS} R={220} n={2} />}
    <Pop x={1400} y={690} t={t} at={from + 0.2} out={to - 0.2}><Pill x={1400} y={690} s="end of March" bg={POS} size={30} /></Pop>
  </Svg>;
};

// ── full → end · the full 20 months, TO SCALE around $0: coin −$88,005 (LILAC) · line of code −$28,515 (GOLD) · my AI −$145,575 (coral, slam). Then the car
// joke (car glyph + coral flames, documentation glyph), "everything < $0", and coinl: the Coin rolls in front of the AI bar + LILAC ring "lost to a coin".
// b = [months, coin, coinv, rule, rulev, fifteen, ai, aiv, fiveH, dollars, car, fire, slowly, doc, all, lost, but, didnt, coinl, thC, thR, thA, fiveC] (th* = "thousand" of each number)
export const F6Bars: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [mo, coin, coinv, rule, rulev, fif, ai, aiv, fiveH, dol, car, fire, slowly, doc, all, lost, but, didnt, coinl, thC, thR, thA, fiveC] = b;
  const XS = [430, 760, 1090]; const Y0 = 300; const SC = 0.0029; const aiBot = Y0 + Math.abs(Q.ai) * SC;
  const s = slam(t, aiv); const side = rp(t, car - 0.2, 0.5) * (1 - rp(t, but - 0.3, 0.5));
  const roll = rp(t, coinl, 0.8, EIO); const cx = lerp(XS[0], 1290, roll), cy = lerp(195, 470, roll) - Math.sin(roll * Math.PI) * 120;
  const fl = rp(t, fire, 0.4);
  return <Svg>
    <Pop x={960} y={70} t={t} at={0.05}><Chip x={960} y={70} s="Jan 2025 – Sep 2026" t={t} on={rp(t, mo, 0.3)} c={GOLD} size={32} /></Pop>
    <g transform={`translate(${shake(t, aiv, 12)},0)`}>
      <ZeroBars t={t} items={[{ k: "coin flip", v: Q.coin, c: LILAC }, { k: "line of code", v: Q.rule, c: GOLD }, { k: "my AI", v: Q.ai, c: NEG }]} land={[coinv, rulev, aiv]}
        x={760} y0={Y0} gap={330} bw={140} scale={SC} size={64} />
    </g>
    {/* icons above each bar */}
    {roll <= 0 && <Coin t={t} x={XS[0]} y={195} r={42} spin={0.8} e={back(t, coin, 0.45)} />}
    {t >= coin && <Halo x={XS[0]} y={195} t={t} at={coin} c={LILAC} r0={42} R={90} />}
    <CodeGlyph x={XS[1]} y={195} s={38} e={back(t, rule, 0.45)} />
    {t >= rule && <Halo x={XS[1]} y={195} t={t} at={rule} c={GOLD} r0={40} R={90} />}
    {t >= ai && <g opacity={rp(t, ai, 0.4)}><InputGrid t={t} x={XS[2]} y={195} cols={45} cell={3} gap={1.5} /></g>}
    {t >= ai && <Halo x={XS[2]} y={195} t={t} at={ai} c={NEG} r0={60} R={110} />}
    <Pop x={XS[2]} y={aiBot + 125} t={t} at={fiveH}><Pill x={XS[2]} y={aiBot + 125} s="765 inputs" size={28} /></Pop>
    {t >= aiv && <Rings x={XS[2]} y={aiBot} t={t} at={aiv} c={NEG} R={420} n={4} />}
    {t >= dol && <WHalo x={XS[2]} y={aiBot + 40} w={360} h={110} t={t} at={dol} c={NEG} />}
    <Link x1={XS[0] + 80} y1={Y0 + 60} x2={XS[1] - 80} y2={Y0 + 60} t={t} at={fiveC} d={0.4} c={LILAC} />
    {[thC, thR, thA].map((at, i) => { const v = [Q.coin, Q.rule, Q.ai][i]; const yb = Y0 + Math.abs(v) * SC; const col = [LILAC, GOLD, NEG][i];
      return t >= at ? <WHalo key={i} x={XS[i]} y={yb + 34} w={330} h={86} t={t} at={at} c={col} R={60} /> : null; })}
    {t >= fif && <Pulse x={XS[1]} y={Y0 + Math.abs(Q.rule) * SC} t={t} at={fif} c={GOLD} R={200} n={2} />}
    <Link x1={XS[1] + 80} y1={Y0 + 60} x2={XS[2] - 80} y2={Y0 + 60} t={t} at={aiv + 0.6} d={0.4} c={NEG} />
    {/* the car joke */}
    {side > 0 && <g opacity={side}>
      <g transform={`translate(1600,470)`}>
        <path d="M-150,30 L-150,-10 L-100,-20 L-60,-70 L60,-70 L110,-20 L150,-10 L150,30 Z" fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.6} strokeLinejoin="round" />
        <path d="M-48,-60 L-10,-60 L-10,-22 L-84,-22 Z M8,-60 L50,-60 L88,-22 L8,-22 Z" fill="none" stroke={W(0.6)} strokeWidth={1.8} />
        <circle cx={-90} cy={34} r={28} fill="#04090D" stroke="#fff" strokeWidth={2.6} /><circle cx={90} cy={34} r={28} fill="#04090D" stroke="#fff" strokeWidth={2.6} />
        <circle cx={-90} cy={34} r={10} fill="none" stroke={W(0.5)} strokeWidth={1.6} transform={`rotate(${t * 40} -90 34)`} strokeDasharray="4 4" />
        <circle cx={90} cy={34} r={10} fill="none" stroke={W(0.5)} strokeWidth={1.6} transform={`rotate(${t * 40} 90 34)`} strokeDasharray="4 4" />
        {fl > 0 && Array.from({ length: 7 }, (_, i) => { const x = -120 + i * 40; const sp = t >= slowly ? 2.2 : 6; const h = (40 + 30 * Math.sin(t * sp + i * 1.7)) * fl;
          return <path key={i} d={`M${x - 12},-70 Q${x - 18},${-70 - h * 0.6} ${x},${-70 - h} Q${x + 18},${-70 - h * 0.6} ${x + 12},-70`} fill={NEG} fillOpacity={0.12} stroke={i % 2 ? C.peach : NEG} strokeWidth={2.2} />; })}
      </g>
      <Pop x={1600} y={300} t={t} at={car}><Pill x={1600} y={300} s="a decent car" size={30} /></Pop>
      <Pop x={1600} y={600} t={t} at={fire}><Pill x={1600} y={600} s="on fire · slowly" bg={NEG} size={30} /></Pop>
      {/* documentation glyph */}
      <Pop x={1600} y={740} t={t} at={doc}><g>
        <rect x={1530} y={680} width={140} height={110} rx={8} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.2} />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={1550} x2={1550 + (i === 3 ? 60 : 100) * rp(t, doc + 0.2 + i * 0.12, 0.3)} y1={705 + i * 22} y2={705 + i * 22} stroke={W(0.7)} strokeWidth={2} />)}
        <Lb x={1600} y={840} s="well documented" size={28} c={W(0.85)} />
      </g></Pop>
    </g>}
    {/* everything lost money */}
    {t >= all && <><Pulse x={760} y={Y0} t={t} at={all} c={NEG} R={600} n={3} />
      <Pop x={560} y={760} t={t} at={all + 0.2}><Pill x={560} y={760} s="everything < $0" bg={NEG} size={34} /></Pop></>}
    {t >= lost && <WHalo x={760} y={Y0} w={1080} h={40} t={t} at={lost} c={NEG} R={60} />}
    {t >= but && <Pulse x={XS[2]} y={(Y0 + aiBot) / 2} t={t} at={but} c={NEG} R={260} n={3} />}
    {t >= didnt && <Halo x={XS[0]} y={195} t={t} at={didnt} c={LILAC} r0={42} R={120} />}
    {/* coinl: the coin rolls in front of the AI bar */}
    {roll > 0 && <>
      <Coin t={t} x={cx} y={cy} r={lerp(42, 100, roll)} spin={roll < 1 ? 2.4 : 0.25} />
      {roll >= 1 && <><Rings x={1290} y={470} t={t} at={coinl + 0.8} c={LILAC} R={360} n={4} />
        <circle cx={1290} cy={470} r={130 + 4 * Math.sin(t * 3)} fill="none" stroke={LILAC} strokeWidth={3} />
        <circle cx={1290} cy={470} r={130} fill="none" stroke={LILAC} strokeOpacity={0.18} strokeWidth={16} /></>}
      <Pop x={1520} y={640} t={t} at={coinl + 0.5}><Pill x={1520} y={640} s="lost to a coin" bg={LILAC} size={36} /></Pop>
    </>}
    {t >= coinl + 0.9 && <QMark t={t} x={1790} y={150} size={110} at={coinl + 0.9} fs={false} />}
  </Svg>;
};

