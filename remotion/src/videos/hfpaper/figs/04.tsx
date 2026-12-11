// HFPAPER v1 · 04_deal — Ladder Q2 "One real deal": Healthcare Triangle (HCTI) 8-K, Nov 20, 2025 (SRC.hcti).
// Printed numbers: $6,000,000 paid · $7,500,000 note · 20% off · 80% × lowest close · 5 days · 39,473,684 shares · −33% (day 20) · ">99%" (1 year, string only).
// TO SCALE: the two money bars ($6.0M vs $7.5M, same px/$). The 5-day price window is SCHEMATIC dots (no axis, no prices, dashed neutral connector).
// DONT_PRINT respected: no months of cash, no 99.9/99.3, no 73/67, no 100 %.
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, Link, Pulse, TickRing, count, GA, arc, ContractClock, display, MINUS } from "../motifs";
import { QMark } from "../story";
import { Pop, Halo, drift, back } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { Chip } from "../../trump/figs/03";
import { Charge, WHalo } from "../../trump/figs/01";
import { Arrow3 } from "./03";
import { SRC } from "../data";

const H = SRC.hcti;
const fmt = (v: number) => Math.round(v).toLocaleString("en-US");
const Cross: React.FC<{ x0: number; x1: number; y: number; t: number; at: number; c?: string }> = ({ x0, x1, y, t, at, c = NEG }) => { const e = rp(t, at, 0.3, EIO); if (e <= 0) return null;
  return <line x1={x0} y1={y} x2={lerp(x0, x1, e)} y2={y} stroke={c} strokeWidth={6} strokeLinecap="round" />; };
/** thin GOLD filing card (8-K): head line, title, ticker chip. e = entrance. */
const Filing: React.FC<{ t: number; x: number; y: number; w?: number; e: number; head: string; title: string; tick?: number }> = ({ t, x, y, w = 760, e, head, title, tick = 0 }) => {
  const ee = c01(e); if (ee <= 0) return null; const h = 180;
  return <g opacity={c01(ee * 2)} transform={`translate(${x - w / 2},${y - h / 2 + (1 - ee) * 40})`}>
    <rect width={w} height={h} rx={20} fill="rgba(4,9,13,0.74)" stroke={W(0.5)} strokeWidth={2} />
    <path d={`M20,0 H${20 + (w - 40) * ee}`} stroke={GOLD} strokeWidth={3} />
    <rect x={-7} y={-7} width={w + 14} height={h + 14} rx={25} fill="none" stroke={GOLD} strokeOpacity={0.07 + 0.05 * Math.sin(t * 3)} strokeWidth={8} />
    <text x={34} y={56} fill={GOLD} fontFamily={display} fontSize={30} letterSpacing="0.1em">{head}</text>
    <text x={34} y={128} fill="#fff" fontFamily={display} fontSize={52} fontWeight={500}>{title}</text>
    {tick > 0 && <g opacity={c01(tick)} transform={`translate(${w - 110},48) scale(${back(tick * 0.45, 0, 0.45)})`}><Chip x={0} y={0} s={H.ticker} t={t} on={1} c={GOLD} size={30} /></g>}
  </g>;
};

// ── q → hcti · Ladder children (Q2 lit): GOLD rings on the transition, pulse on "what", halo on "real", filing glyph springs at the ladder centre on "like".  b = [q2, real, like]
export const F4Open: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [q2, real, like] = b;
  return <g>
    <Rings x={560} y={500} t={t} at={0.03} c={GOLD} R={620} n={4} />
    <TickRing x={560} y={500} r={430} t={t} n={120} major={10} c={W(0.22)} spin={-3} e={rp(t, 0.1, 1)} />
    <Pulse x={560} y={500} t={t} at={q2} c={GOLD} R={300} n={3} />
    {t >= real && <Halo x={560} y={500} t={t} at={real} c={GOLD} r0={136} R={140} />}
    {t >= like && <g transform={`translate(560,${500 - 400}) scale(${back(t, like)})`}>
      <rect x={-34} y={-44} width={68} height={88} rx={8} fill="rgba(4,9,13,0.7)" stroke={GOLD} strokeWidth={2.6} />
      {[0, 1, 2].map((k) => <line key={k} x1={-20} x2={20 - k * 8} y1={-20 + k * 18} y2={-20 + k * 18} stroke={GOLD} strokeWidth={2} />)}
    </g>}
  </g>;
};

// ── hcti → conv · the 8-K card; date stamp; pay = cash: investors node rings, "$6,000,000" bar grows (to scale) and counts; note = "$7,500,000" bar; oid = pill_down:
// the gap lights GOLD, "20%" pill drops beside it, the investors node becomes a 20 % ring with "20% off".  b = [hcti, triangle, date, twenty, pay, six, dollars, note, seven, million, oid, off, before, happens]
export const F4Filing: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [hcti, tri, date, tw, pay, six, dol, note, seven, mil, oid, off, before, happens] = b;
  const BASE = 840, K = 500 / H.note; const B1 = 1250, B2 = 1600, BW = 150; const hP = H.paid * K, hN = H.note * K;
  const gP = rp(t, pay, Math.max(0.8, dol - pay), EIO), gN = rp(t, note, Math.max(0.8, mil - note), EIO);
  const vP = count(t, pay, Math.max(0.8, dol - pay), H.paid), vN = count(t, note, Math.max(0.8, mil - note), H.note);
  const NX = 520, NY = 620; const o20 = rp(t, oid, 0.45, EZ);
  return <Svg>
    <Filing t={t} x={520} y={200} e={rp(t, hcti, 0.6)} head={`8-K · ${H.date.toUpperCase()}`} title={H.name} tick={rp(t, tri, 0.4)} />
    {t >= hcti && <WHalo x={520} y={200} w={760} h={180} t={t} at={hcti} c={GOLD} />}
    {/* date stamp */}
    {t >= date && <g transform={`translate(520,340) rotate(${-4 * (1 - rp(t, date, 0.4))}) scale(${slam(t, date)})`}><Pill x={0} y={0} s={H.date} size={36} /></g>}
    {t >= tw && <WHalo x={520} y={340} w={300} h={70} t={t} at={tw} c="#fff" R={60} />}
    {/* investors node → 20 % ring */}
    <g opacity={rp(t, hcti + 0.4, 0.6)} transform={`translate(${NX},${NY})`}>
      <TickRing x={0} y={0} r={190} t={t} n={100} major={5} c={GOLD} spin={4} o={0.45} e={rp(t, hcti + 0.4, 1.4)} />
      <circle r={150 + 3 * Math.sin(t * 2)} fill="rgba(4,9,13,0.55)" stroke={o20 > 0 ? W(0.3) : POS} strokeWidth={2.4} />
      {o20 > 0 && <path d={arc(0, 0, 150, 0, (H.oid / 100) * o20)} fill="none" stroke={GOLD} strokeWidth={14} strokeLinecap="round" />}
      {o20 > 0 && <path d={arc(0, 0, 150, 0, (H.oid / 100) * o20)} fill="none" stroke={GOLD} strokeOpacity={0.2} strokeWidth={34} />}
      <text y={12} textAnchor="middle" fill={POS} fontFamily={display} fontSize={34} opacity={1 - o20}>investors</text>
      {t >= oid && <g transform={`scale(${slam(t, oid)})`}><Big x={0} y={40} s={`${H.oid}%`} size={120} c="#fff" /></g>}
      <Lb x={0} y={250} s="off" size={36} c={GOLD} o={rp(t, off, 0.3)} />
    </g>
    {t >= pay && <Rings x={NX} y={NY} t={t} at={pay} c={POS} R={300} n={3} />}
    <Link x1={NX + 160} y1={NY} x2={B1 - BW / 2 - 10} y2={BASE - hP / 2} t={t} at={pay} d={0.4} c={POS} />
    {/* bars to scale */}
    <line x1={B1 - 130} x2={B2 + 130} y1={BASE} y2={BASE} stroke={W(0.6)} strokeWidth={2} opacity={rp(t, pay - 0.5, 0.4)} />
    {t >= pay && <g>
      <rect x={B1 - BW / 2} y={BASE - hP * gP} width={BW} height={Math.max(1, hP * gP)} rx={4} fill="#fff" fillOpacity={0.14} stroke="#fff" strokeWidth={2.4} />
      <rect x={B1 - BW / 2 + 8} y={BASE - hP * gP} width={BW - 16} height={3} fill="#fff" opacity={0.5 + 0.5 * Math.sin(t * 4)} />
      <Big x={B1} y={BASE - hP * gP - 26} s={`$${fmt(vP)}`} size={54} c="#fff" />
      <Lb x={B1} y={BASE + 44} s="paid" size={32} c={W(0.85)} />
      {t >= six && <Halo x={B1} y={BASE - hP - 44} t={t} at={dol} c="#fff" r0={30} R={100} />}
    </g>}
    {t >= note && <g>
      <rect x={B2 - BW / 2} y={BASE - hN * gN} width={BW} height={Math.max(1, hN * gN)} rx={4} fill={GOLD} fillOpacity={0.14} stroke={GOLD} strokeWidth={2.4} />
      <rect x={B2 - BW / 2 + 8} y={BASE - hN * gN} width={BW - 16} height={3} fill={GOLD} opacity={0.5 + 0.5 * Math.sin(t * 4 + 1)} />
      <Big x={B2} y={BASE - hN * gN - 26} s={`$${fmt(vN)}`} size={54} c={GOLD} />
      <Lb x={B2} y={BASE + 44} s="note" size={32} c={GOLD} />
      {t >= seven && <Pulse x={B2} y={BASE - hN / 2} t={t} at={seven} c={GOLD} R={200} n={2} />}
    </g>}
    {/* oid: the 20 % gap */}
    {t >= oid && <g>
      <line x1={B1 + BW / 2} x2={lerp(B1 + BW / 2, B2 + BW / 2 + 40, o20)} y1={BASE - hP} y2={BASE - hP} stroke={W(0.7)} strokeWidth={2} strokeDasharray="6 7" />
      <rect x={B2 - BW / 2} y={BASE - hN} width={BW} height={hN - hP} fill={GOLD} fillOpacity={0.35 * o20 + 0.1 * Math.sin(t * 4) * o20} />
      <path d={`M${B2 + BW / 2 + 22},${BASE - hN} h14 V${BASE - hP} h-14`} fill="none" stroke={GOLD} strokeWidth={3} opacity={o20} />
      <g opacity={o20}><Pill x={B2 + BW / 2 + 110} y={lerp(BASE - hN - 120, BASE - (hN + hP) / 2, o20)} s={`${H.oid}%`} size={36} /></g>
    </g>}
    {/* before anything happens: day 0 */}
    <Pop x={900} y={800} t={t} at={before}><Chip x={900} y={800 + drift(t, 2, 3)} s="day 0" t={t} on={rp(t, happens, 0.3)} c="#fff" size={32} /></Pop>
    {t >= happens && <WHalo x={900} y={800} w={150} h={54} t={t} at={happens} c="#fff" R={60} />}
  </Svg>;
};

// ── conv → shares · the conversion rule "80% × lowest close · 5 days" as a 5-day dotted window (schematic, no prices); low/low2/low3 = the minimum dot slams
// (average line drawn and struck on "average"); more = every dip prints GOLD share squares.  b = [conv, eighty, conv2, lowest, closing, conv3, five, days, low, low2, average, low3, more, dip, prints, shares]
const DOTS = [430, 370, 520, 610, 470]; const MIN = 3;
export const F4Conv: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [conv, eighty, conv2, lowest, closing, conv3, five, days, low, low2, avg, low3, more, dip, prints, shares] = b;
  const DX = (i: number) => 300 + i * 170; const win = rp(t, conv3, 0.6, EIO); const AVG = DOTS.reduce((a, v) => a + v, 0) / DOTS.length;
  const lit = rp(t, more, 0.5) * 0.3 + rp(t, dip, 0.5) * 0.25 + rp(t, prints, 0.5) * 0.25 + rp(t, shares, 0.5) * 0.2;
  const minS = (t >= low ? slam(t, low) : 1) * (t >= low3 ? slam(t, low3) : 1);
  return <Svg>
    {/* formula row */}
    <g transform={`translate(320,250) scale(${back(t, conv, 0.5)})`}><Big x={0} y={0} s={`${H.convPct}%`} size={130} c="#fff" /></g>
    {t >= eighty && <Halo x={320} y={205} t={t} at={eighty} c="#fff" r0={130} R={80} />}
    <Lb x={555} y={232} s="×" size={64} c={W(0.7)} o={rp(t, conv2, 0.3)} />
    <Pop x={830} y={205} t={t} at={conv2}><Pill x={830} y={205 + drift(t, 0, 2)} s="lowest close" size={44} /></Pop>
    {t >= closing && <WHalo x={830} y={205} w={370} h={74} t={t} at={closing} c={POS} R={60} />}
    <Pop x={1160} y={205} t={t} at={conv3}><Chip x={1160} y={205} s={`${H.lookback} days`} t={t} on={rp(t, five, 0.3)} c={GOLD} size={40} /></Pop>
    {/* the 5-day window */}
    {t >= conv && t < conv3 && <rect x={230} y={320} width={820 * rp(t, conv, 0.8, EIO)} height={380} rx={20} fill="none" stroke={W(0.25)} strokeWidth={1.5} strokeDasharray="4 10" />}
    {t >= conv3 && <g>
      <rect x={230} y={320} width={lerp(0, 820, win)} height={380} rx={20} fill="none" stroke={GOLD} strokeOpacity={0.7} strokeWidth={2} strokeDasharray="8 8" />
      <path d={DOTS.map((y, i) => `${i ? "L" : "M"}${DX(i)},${y}`).join(" ")} fill="none" stroke={W(0.45)} strokeWidth={2} strokeDasharray="4 8" opacity={rp(t, five, 0.6)} />
      {DOTS.map((y, i) => { const k = back(t, conv3 + 0.15 + i * 0.16, 0.4); const isMin = i === MIN; const s = isMin ? minS : 1;
        return k > 0 ? <g key={i} transform={`translate(${DX(i)},${y + (isMin ? 0 : drift(t, i, 3))}) scale(${k * s})`}>
          <circle r={isMin && t >= low ? 15 : 11} fill={isMin && t >= low ? POS : "#fff"} opacity={0.85} />
          <line x1={0} x2={0} y1={20} y2={700 - y - 10} stroke={W(0.12)} strokeWidth={1} />
        </g> : null; })}
      {Array.from({ length: 5 }, (_, i) => <Lb key={i} x={DX(i)} y={740} s={`${i + 1}`} size={30} c={W(0.55)} o={rp(t, days + i * 0.08, 0.3)} />)}
      <Lb x={640} y={790} s="previous 5 days" size={30} c={GOLD} o={rp(t, days, 0.4)} />
    </g>}
    {/* the minimum */}
    {t >= low && <g>
      <circle cx={DX(MIN)} cy={DOTS[MIN]} r={40 + 4 * Math.sin(t * 4)} fill="none" stroke={POS} strokeWidth={3} />
      <Rings x={DX(MIN)} y={DOTS[MIN]} t={t} at={low} c={POS} R={220} n={3} />
      <Pop x={DX(MIN)} y={DOTS[MIN] + 80} t={t} at={low}><Pill x={DX(MIN)} y={DOTS[MIN] + 76} s="lowest" size={34} /></Pop>
      {t >= low3 && <Rings x={DX(MIN)} y={DOTS[MIN]} t={t} at={low3} c="#fff" R={300} n={3} />}
    </g>}
    {t >= low2 && <g opacity={1 - rp(t, low3, 0.4)}>
      <line x1={250} x2={lerp(250, 1040, rp(t, low2, 0.4, EIO))} y1={AVG} y2={AVG} stroke={W(0.7)} strokeWidth={2} strokeDasharray="10 8" />
      <Lb x={1065} y={AVG + 11} s="average" size={32} c={W(0.8)} a="start" />
      <Cross x0={1058} x1={1200} y={AVG} t={t} at={avg} />
    </g>}
    {/* every dip prints more shares */}
    {t >= more && <g>
      {Array.from({ length: 96 }, (_, i) => { const k = c01(lit * 96 - i); if (k <= 0) return null; const cx = 1300 + (i % 12) * 34, cy = 340 + Math.floor(i / 12) * 34; const s = back(k * 0.45, 0, 0.45);
        return <rect key={i} x={cx + (24 * (1 - s)) / 2} y={cy + (24 * (1 - s)) / 2} width={24 * s} height={24 * s} rx={3} fill={GOLD} fillOpacity={0.2 + 0.4 * (0.5 + 0.5 * Math.sin(t * 2.4 + i))} stroke={GOLD} strokeWidth={1.3} />; })}
      <Lb x={1490} y={660} s="new shares" size={32} c={GOLD} o={rp(t, prints, 0.4)} />
      <Link x1={DX(MIN) + 40} y1={DOTS[MIN]} x2={1290} y2={500} t={t} at={more} d={0.5} c={GOLD} bend={0.12} />
      {[dip, prints, shares].map((a, i) => t >= a ? <Pulse key={i} x={1490} y={470} t={t} at={a} c={GOLD} R={200} n={1} /> : null)}
      {t >= dip && <Pop x={DX(MIN)} y={DOTS[MIN] + 150} t={t} at={dip}><Arrow3 x={DX(MIN)} y={DOTS[MIN] + 150} dir={1} c={NEG} s={26} w={3.5} /></Pop>}
    </g>}
  </Svg>;
};

// ── shares → short · ROLL 1.5 s to 39,473,684 (white, big) under a filling GOLD share lattice, impact_heavy at the landing (rings + shake); the digit groups light on
// "million" / "thousand" / "eighty-four"; joke = pause-flash: "footnote" struck → "forecast" pill with a coral down arrow.  b = [shares, impact, million, thousand, e84, sharesW, joke, footnote, forecast]
export const F4Shares: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [sh, imp, mil, th, e84, shW, joke, foot, fore] = b;
  const v = count(t, sh, imp - sh, H.sharesIssuable); const CY = 560; const fill = rp(t, 0, imp, EIO);
  // digit-group underline spans (approx. tabular widths at 150 px: digit ≈ 0.56 em, comma ≈ 0.27 em, tracking −0.04 em)
  const dw = 150 * 0.52, cw = 150 * 0.24; const total = 8 * dw + 2 * cw; const x0 = 960 - total / 2;
  const groups: [number, number, number][] = [[x0, x0 + 2 * dw, mil], [x0 + 2 * dw + cw, x0 + 5 * dw + cw, th], [x0 + 5 * dw + 2 * cw, x0 + 8 * dw + 2 * cw, e84]];
  return <Svg>
    {/* the share lattice (decorative, no count implied) */}
    <g opacity={0.6}>{Array.from({ length: 3 * 40 }, (_, i) => { const k = c01(fill * 120 - i); const cx = 960 - 20 * 22 + (i % 40) * 22, cy = 230 + Math.floor(i / 40) * 22;
      return <rect key={i} x={cx} y={cy} width={15} height={15} rx={2} fill={GOLD} fillOpacity={k * (0.25 + 0.35 * (0.5 + 0.5 * Math.sin(t * 2 + i * 0.4)))} stroke={k > 0 ? GOLD : W(0.12)} strokeWidth={1} />; })}</g>
    <Filing t={t} x={330} y={130} w={420} e={rp(t, 0, 0.5)} head="8-K" title={H.ticker} />
    <g transform={`translate(${shake(t, imp, 16)},0)`}>
      <g transform={`translate(960,${CY - 50}) scale(${t >= imp ? slam(t, imp) : 1}) translate(-960,${-(CY - 50)})`}>
        <Big x={960} y={CY} s={fmt(v)} size={150} c="#fff" />
      </g>
      {groups.map(([a, z, at], i) => { const e = rp(t, at, 0.4, EZ); return e > 0 ? <g key={i}>
        <line x1={a} x2={lerp(a, z, e)} y1={CY + 30} y2={CY + 30} stroke={GOLD} strokeWidth={5} strokeLinecap="round" />
        <line x1={a} x2={lerp(a, z, e)} y1={CY + 30} y2={CY + 30} stroke={GOLD} strokeOpacity={0.2} strokeWidth={16} strokeLinecap="round" />
      </g> : null; })}
    </g>
    {t >= imp && <><Halo x={960} y={CY - 50} t={t} at={imp} c="#fff" r0={440} R={300} /><WHalo x={960} y={CY - 50} w={820} h={170} t={t} at={imp} c={GOLD} /></>}
    <Lb x={960} y={CY + 90} s="shares" size={44} c={GOLD} o={rp(t, sh + 0.2, 0.4)} />
    {t >= shW && <Halo x={960} y={CY + 76} t={t} at={shW} c={GOLD} r0={60} R={80} />}
    {/* joke: footnote → forecast */}
    {t >= joke && t < joke + 0.5 && <rect x={0} y={0} width={1920} height={1080} fill="#fff" opacity={0.07 * (1 - rp(t, joke, 0.5))} />}
    <Pop x={600} y={790} t={t} at={joke}><Lb x={600} y={800} s="footnote" size={44} c={W(0.7)} /></Pop>
    <Cross x0={500} x1={700} y={786} t={t} at={foot} />
    <Pop x={1330} y={790} t={t} at={fore}><Pill x={1330} y={790 + drift(t, 1, 3)} s="forecast" size={48} /></Pop>
    {t >= fore && <><Pop x={1530} y={790} t={t} at={fore + 0.15}><Arrow3 x={1530} y={790} dir={1} c={NEG} s={36} w={4.5} /></Pop><WHalo x={1330} y={790} w={260} h={80} t={t} at={fore} c="#fff" /></>}
  </Svg>;
};

// ── short → one · ContractClock: short at next open (day 1), hand sweeps to day 20 → k33 pill_down "−33%" (coral, slams, holds); y1 riser = a 1-year ring draws
// and charges; k99 crash ">99%" slams (shake, coral rings) inside a ring that drains; joke2 = pause-flash, the drained arc closes on "all".
// b = [short, morning, d20, k33, y1, k99, joke2, up, all, it]
export const F4Clock: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [short, morn, d20, k33, y1, k99, joke2, up, all, it] = b;
  const CX = 620, CY = 470, R = 220; const day = t < morn ? 0 : t < d20 ? lerp(0, 1, rp(t, morn, 0.4, EIO)) : lerp(1, 20, rp(t, d20, Math.max(1, k33 - d20), EIO));
  const RX = 1420, RY = 590, RR = 220; const dim = rp(t, k99, 0.5, EIO);
  const drain = rp(t, k99, 0.6, EIO); const closeAll = rp(t, all, 0.5, EIO);
  return <Svg>
    <g transform={`translate(${shake(t, k99, 12)},0)`}>
      <ContractClock t={t} x={CX} y={CY} R={R} day={day} mark={t >= morn ? 1 : undefined} label="20 trading days" />
      {/* 1-year ring */}
      {t >= y1 - 1 && <g>
        {Array.from({ length: 12 }, (_, i) => { const e = rp(t, y1 - 1 + i * 0.08, 0.3); return <path key={i} d={arc(CX, CY, R + 80, i / 12 + 0.005, (i + 1) / 12 - 0.005)} fill="none" stroke={NEG} strokeOpacity={0.6 * e} strokeWidth={4} />; })}
        <Lb x={CX - 270} y={CY - 250} s="1 year" size={34} c={NEG} o={rp(t, y1, 0.3)} />
      </g>}
    </g>
    <Pop x={CX} y={110} t={t} at={short}><Chip x={CX} y={110} s="short at open" t={t} on={rp(t, morn, 0.3)} c={NEG} size={36} /></Pop>
    {t >= short && <Rings x={CX} y={CY} t={t} at={short} c={NEG} R={360} n={2} />}
    {t >= morn && <Halo x={CX + Math.cos(-Math.PI / 2 + Math.PI / 10) * (R + 30)} y={CY + Math.sin(-Math.PI / 2 + Math.PI / 10) * (R + 30)} t={t} at={morn} c="#fff" r0={18} R={70} />}
    {t >= d20 && <Pulse x={CX} y={CY} t={t} at={d20} c={POS} R={260} n={2} />}
    {/* −33 % */}
    {t >= k33 && <g opacity={1 - 0.45 * dim} transform={`translate(${RX},200) scale(${slam(t, k33) * lerp(1, 0.8, dim)})`}>
      <Big x={0} y={50} s={`${MINUS}${Math.abs(H.d20)}%`} size={140} c={NEG} />
      <Lb x={0} y={108} s="day 20" size={34} c={W(0.8)} />
    </g>}
    {t >= k33 && <WHalo x={RX} y={210} w={460} h={190} t={t} at={k33} c={NEG} R={90} />}
    <g opacity={0.35 * rp(t, short, 0.8) * (1 - rp(t, k99, 0.3))}><TickRing x={RX} y={RY} r={RR} t={t} n={120} major={10} c={W(0.5)} spin={3} e={rp(t, short, 1.4, EIO)} /></g>
    <Charge x={RX} y={RY} t={t} end={y1} d={1} c={NEG} R={190} />
    {/* >99 % */}
    {t >= k99 && <g>
      <circle cx={RX} cy={RY} r={RR} fill="rgba(4,9,13,0.5)" stroke={W(0.25)} strokeWidth={1.6} />
      <path d={arc(RX, RY, RR, lerp(0, 0.992, drain), 0.999)} fill="none" stroke="#fff" strokeOpacity={0.8 * (1 - closeAll)} strokeWidth={10} strokeLinecap="round" />
      <path d={arc(RX, RY, RR, 0, lerp(0.0, 0.992, drain) + 0.007 * closeAll)} fill="none" stroke={NEG} strokeWidth={10} strokeLinecap="round" />
      <path d={arc(RX, RY, RR, 0, lerp(0.0, 0.992, drain) + 0.007 * closeAll)} fill="none" stroke={NEG} strokeOpacity={0.2} strokeWidth={30} />
      <g transform={`translate(${RX},${RY}) scale(${slam(t, k99)})`}><Big x={0} y={45} s={`${H.y1}%`} size={130} c={NEG} /></g>
      <Halo x={RX} y={RY} t={t} at={k99} c={NEG} r0={RR + 10} R={90} />
      {t >= up && <Pop x={RX + RR * Math.cos(-Math.PI / 2 - 0.05) + 40} y={RY - RR - 40} t={t} at={up}><Arrow3 x={RX + 30} y={RY - RR - 46} dir={-1} c="#fff" s={22} w={3} /></Pop>}
      {t >= all && <Halo x={RX} y={RY} t={t} at={all} c={NEG} r0={RR} R={140} />}
      {t >= it && <Pulse x={RX} y={RY} t={t} at={it} c={NEG} R={260} n={2} />}
    </g>}
    {t >= joke2 && t < joke2 + 0.5 && <rect x={0} y={0} width={1920} height={1080} fill="#fff" opacity={0.07 * (1 - rp(t, joke2, 0.5))} />}
  </Svg>;
};

// ── one → 05 · one stock proves nothing: HCTI chip collapses to one GOLD dot; three empty dashed chart frames (no data), a check on one ("agrees");
// all = transition: GOLD deal dots burst into a field + "every deal" pill + the small "?".  b = [one, stock, nothing, one2, chart, agrees, them, all, every, deal]
export const F4End: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [one, stock, nothing, one2, chart, agrees, them, all, every, deal] = b; const go = rp(t, all, 0.5, EIO);
  return <Svg>
    <g opacity={1 - go}>
      <Pop x={960} y={200} t={t} at={one}><Chip x={960} y={200} s={H.ticker} t={t} on={1} c={GOLD} size={44} /></Pop>
      <g transform={`translate(960,330) scale(${back(t, stock)})`}><circle r={16 + 2 * Math.sin(t * 4)} fill={GOLD} /></g>
      {t >= stock && <Pulse x={960} y={330} t={t} at={stock} c={GOLD} R={120} n={2} />}
      <g opacity={0.4}><TickRing x={960} y={330} r={230} t={t} n={120} major={10} c={GOLD} spin={5} e={rp(t, one, 1.2, EIO)} /></g>
      <Lb x={960} y={410} s="1 stock" size={36} c="#fff" o={rp(t, stock, 0.3)} />
      <Cross x0={880} x1={1040} y={398} t={t} at={nothing} />
      {[540, 960, 1380].map((x, i) => { const k = back(t, one2 + i * 0.18); if (k <= 0) return null; const yy = 640;
        return <g key={i} transform={`translate(${x},${yy + drift(t, i, 3)}) scale(${k})`}>
          <rect x={-160} y={-110} width={320} height={220} rx={14} fill="rgba(4,9,13,0.55)" stroke={W(0.45)} strokeWidth={2} strokeDasharray="8 8" />
          <line x1={-130} x2={130} y1={80} y2={80} stroke={W(0.3)} strokeWidth={1.4} />
          <line x1={-130} x2={-130} y1={-80} y2={80} stroke={W(0.3)} strokeWidth={1.4} />
          {i === 1 && t >= chart && <rect x={-166} y={-116} width={332} height={232} rx={18} fill="none" stroke={POS} strokeWidth={2.6} opacity={rp(t, chart, 0.3)} />}
          {i === 1 && t >= agrees && <g transform={`translate(130,-100) scale(${back(t, agrees)})`}><circle r={26} fill={POS} /><path d="M-11,1 L-3,9 L12,-8" fill="none" stroke="#0A0A0A" strokeWidth={4.5} strokeLinecap="round" /></g>}
        </g>; })}
      {t >= them && <Halo x={960} y={640} t={t} at={them} c={POS} r0={180} R={90} />}
    </g>
    {/* every deal */}
    {t >= all && <g>
      <Rings x={960} y={480} t={t} at={all} c={GOLD} R={700} n={4} />
      {Array.from({ length: 260 }, (_, i) => { const a = i * GA + t * 0.15; const rr = Math.sqrt(i + 1) * 21; const k = rp(t, all + (i / 260) * 0.9, 0.4, EZ);
        return k > 0 ? <circle key={i} cx={960 + Math.cos(a) * rr * k} cy={480 + Math.sin(a) * rr * k} r={3.4} fill={GOLD} opacity={(0.4 + 0.5 * Math.sin(t * 3 + i)) * k} /> : null; })}
      <Pop x={960} y={140} t={t} at={every}><Pill x={960} y={140} s="every deal" size={48} /></Pop>
    </g>}
    <QMark t={t} x={1660} y={780} size={160} at={deal} fs={false} />
  </Svg>;
};
