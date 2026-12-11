// POLY v1 · 10_replay — the full replay of every swisstony fill. THE HERO CHART = `ReplayBars` (to scale, SRC.replay), THE VILLAIN = `DelayClock`
// (one-hour dial: +10 s is a hairline, +1 min = 1/60, +10 min = 1/6, +1 h = full; the pill carries the reading).
// Copied counter 1,622,644 · mirrored fill streams + the delay gap · $15.35M → "?" → $1.50M · $1.03M · $331K · −$311K · best case / no price impact / $600M ·
// zero delay at the buyer's price → $5.5M · brackets (they're the price / speed, between sourced bar tops) · 10 s → 90% gone · "?".
// NO INVENTED DATA: only SRC.replay / spoken numbers; the price-impact line and the price ticks are neutral glyphs without values.
import React from "react";
import { POS, NEG, C } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, Glow, count, TickRing, W, rp, lerp, c01, rng, EIO, EZ, GOLD, Link, arc, fmtN, SRC, DelayClock, ReplayBars, REPLAY } from "../motifs";
import { QMark } from "../story";
import { TonyNode, CopyNode, Hit, shake } from "./09";

const RP = SRC.replay;
// ReplayBars default geometry (x 960, y 700, w 1500, hMax 480)
const BY = 700, SC = 480 / RP.real; const colX = (i: number) => 960 - 750 + 250 * (i + 0.5); const colH = (i: number) => REPLAY[i].v * SC;
const colTop = (i: number) => (REPLAY[i].v >= 0 ? BY - colH(i) : BY);
const lagOf = (s: number) => Math.min(0.999, s / 3600);

// ── all · 1,622,644 fills copied (lands on "fills"); fills stream from the gold node through the (empty) delay clock into my copy; a ledger lights up.
// b = [fills]
export const Copied: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [fil] = b; const v = count(t, 0.1, fil - 0.4, RP.fillsCopied[3]); const fr = v / RP.fillsCopied[3]; const y = 470;
  return <Svg>
    <Big x={960} y={250} s={fmtN(Math.round(v))} size={130} />
    <Lb x={960} y={305} s="fills copied" size={34} c={W(0.85)} />
    <Hit x={960} y={210} t={t} at={fil - 0.3} c={W(0.8)} R={300} n={2} />
    <TonyNode x={300} y={y} t={t} r={16} py={90} />
    <CopyNode x={1620} y={y} t={t} r={16} py={90} />
    <line x1={340} x2={1580} y1={y} y2={y} stroke={W(0.25)} strokeWidth={1.2} strokeDasharray="3 7" />
    {Array.from({ length: 22 }, (_, k) => { const ph = (t * 0.8 + k / 22) % 1; return <circle key={k} cx={lerp(340, 1580, ph)} cy={y + Math.sin(ph * 20 + k) * 6} r={4} fill={k % 3 ? POS : NEG} opacity={0.85} />; })}
    <DelayClock x={960} y={y} r={70} t={t} lag={0} o={0.8} />
    {Array.from({ length: 6 * 40 }, (_, i) => { const on = i / 240 < fr; return <circle key={i} cx={400 + (i % 40) * 28.7} cy={650 + Math.floor(i / 40) * 30} r={on ? 3.2 : 2} fill={on ? POS : W(0.25)} opacity={on ? 0.85 : 0.6} />; })}
  </Svg>;
};

// ── same / next · its fills (gold rims) mirrored by my copy (same outcome = same colour, same size); on "next" my row slides right by the coral delay gap,
// "next real trader" fills my order; small DelayClock "my delay".  b = [outcome, size, buys, next, delay]
const SIDE = (() => { const R = rng(1622); return Array.from({ length: 16 }, () => R() < 0.5); })();
export const Mirror: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [out, size, buys, nx, del] = b; const gap = 46 * rp(t, nx, 0.8, EIO); const scroll = (t * 28) % 90; const top = 320, bot = 560;
  const pd = 1 - 0.5 * rp(t, nx, 0.4);
  return <Svg>
    <Lb x={250} y={top + 10} s="its fills" size={30} c={GOLD} a="end" />
    <Lb x={250} y={bot + 10} s="my copy" size={30} c={POS} a="end" />
    {SIDE.map((sell, i) => { const x = 330 + i * 90 - scroll; if (x < 300 || x > 1600) return null; const c = sell ? NEG : POS; const e = rp(t, i * 0.05, 0.3);
      return <g key={i} opacity={e}>
        <line x1={x} y1={top + 16} x2={x + gap} y2={bot - 16} stroke={gap > 2 ? NEG : W(0.3)} strokeOpacity={gap > 2 ? 0.55 : 1} strokeWidth={1.2} strokeDasharray="3 5" />
        <circle cx={x} cy={top} r={12} fill={c} /><circle cx={x} cy={top} r={18} fill="none" stroke={GOLD} strokeWidth={1.6} />
        <circle cx={x + gap} cy={bot} r={12} fill={c} opacity={0.9} /><circle cx={x + gap} cy={bot} r={18} fill="none" stroke={POS} strokeWidth={1.4} strokeDasharray="3 3" />
      </g>; })}
    {gap > 2 && <g>
      <path d={`M${870},${bot + 40} V${bot + 52} H${870 + gap} V${bot + 40}`} fill="none" stroke={NEG} strokeWidth={2.4} />
    </g>}
    <g opacity={rp(t, out, 0.4) * pd}><Pill x={560} y={150} s="same outcome" size={32} /></g>
    <g opacity={rp(t, size, 0.4) * pd}><Pill x={960} y={150} s="same size" size={32} /></g>
    <g opacity={rp(t, buys, 0.4) * pd}><Pill x={1360} y={150} s="buys · sells" size={32} /></g>
    <g opacity={rp(t, nx + 0.6, 0.4)}>
      <line x1={500} x2={1420} y1={760} y2={760} stroke={W(0.4)} strokeWidth={1.4} />
      <circle cx={lerp(500, 1420, (t * 0.25) % 1)} cy={760} r={6} fill="#fff" />
      <Pill x={960} y={820} s="next real trader" size={32} />
    </g>
    <Link x1={870 + 46} y1={bot + 20} x2={940} y2={752} t={t} at={nx + 0.8} c={W(0.7)} />
    <DelayClock x={1700} y={420} r={80} t={t} lag={1 / 60} at={del - 0.3} label="my delay" size={30} e={rp(t, nx, 0.5)} />
  </Svg>;
};

// ── real → best · ONE ReplayBars spec: $15.35M gold (counter lands on "million") → guess "?" + clock "+10 s" → s10 CRASH (coral ghost of the gold bar
// collapses) → $1.50M · +1 min $1.03M · +10 min $331K · +1 h −$311K (each lands on its first spoken word) → "best case" pill.
export type ReplayB = { real: number; fifteen: number; million: number; guess: number; ten: number; how: number; s10: number; l2: number; m1: number; l3: number; m10: number; l4: number; h1: number; l5: number; best: number };
export const Replay: React.FC<{ t: number; b: ReplayB }> = ({ t, b }) => {
  const st = [
    { at: b.ten, lag: lagOf(10), lab: "+10 s", col: 2, land: b.l2 },
    { at: b.m1, lag: lagOf(60), lab: "+1 min", col: 3, land: b.l3 },
    { at: b.m10, lag: lagOf(600), lab: "+10 min", col: 4, land: b.l4 },
    { at: b.h1, lag: lagOf(3600), lab: "+1 h", col: 5, land: b.l5 },
  ];
  const k = st.reduce((a, s, i) => (t >= s.at ? i : a), -1); const cur = k >= 0 ? st[k] : null;
  const lag = cur ? lerp(k > 0 ? st[k - 1].lag : 0, cur.lag, rp(t, cur.at, 0.8, EIO)) : 0;
  const dx = shake(t, b.l2, 16) + shake(t, b.l5, 18);
  const stage = t < b.s10 ? -1 : st.reduce((a, s, i) => (t >= (i === 0 ? b.s10 : s.at) ? i : a), 0);
  const hl = t >= b.best ? -1 : stage < 0 ? 0 : st[stage].col;
  const landed = st.filter((s) => t >= s.land); const lastL = landed[landed.length - 1];
  const ghostE = t >= b.s10 && t < b.l2 + 1.4 ? 1 - rp(t, b.l2 + 0.7, 0.6) : 0; const ghostH = lerp(colH(0), colH(2), rp(t, b.l2, 0.6, EIO));
  const slot = t >= b.how - 0.2 && t < b.l2 ? rp(t, b.how - 0.2, 0.4) : 0;
  const pillS = t >= b.best ? "best case" : t >= b.s10 ? "my copy" : "real profit"; const pillC = t >= b.best ? "#fff" : t >= b.s10 ? POS : "#fff";
  const pillKey = t >= b.best ? b.best : t >= b.s10 ? b.s10 : b.real + 0.6;
  return <Svg>
    <g transform={`translate(${dx},0)`}>
      {/* empty column slots (keys only, no heights) until each bar lands */}
      {REPLAY.map((c, i) => { const land = [b.fifteen, 1e9, b.l2, b.l3, b.l4, b.l5][i]; if (t >= land) return null; const e = rp(t, 0.1 + i * 0.12, 0.4);
        return <g key={i} opacity={e * (i === 1 ? 0.45 : 0.8)}><line x1={colX(i) - 50} x2={colX(i) + 50} y1={BY} y2={BY} stroke={W(0.7)} strokeWidth={2} strokeDasharray="4 5" />
          <Lb x={colX(i)} y={BY + 46} s={c.k} size={30} c={W(0.85)} /></g>; })}
      <Link x1={560} y1={160} x2={colX(0) + 10} y2={BY - 30} t={t} at={0.4} c={GOLD} bend={0.12} o={1 - rp(t, b.fifteen, 0.4)} />
      <ReplayBars t={t} show={[0, 2, 3, 4, 5]} land={[b.fifteen, b.l2, b.l3, b.l4, b.l5]} hl={hl} />
      {slot > 0 && <g opacity={slot}><line x1={colX(2)} x2={colX(2)} y1={BY - 4} y2={BY - colH(0)} stroke={W(0.35)} strokeWidth={1.4} strokeDasharray="3 8" />
        <Lb x={colX(2)} y={BY - 60} s="?" size={72} c={W(0.6)} /></g>}
      {ghostE > 0 && <g opacity={ghostE}>
        <rect x={colX(2) - 50} y={BY - ghostH} width={100} height={ghostH} fill="none" stroke={NEG} strokeWidth={2.2} strokeDasharray="6 6" />
        <Link x1={colX(0) + 50} y1={BY - colH(0)} x2={colX(2) - 50} y2={BY - ghostH} t={t} at={b.s10} c={NEG} d={0.4} />
      </g>}
      <Hit x={colX(2)} y={BY - colH(0)} t={t} at={b.l2} c={NEG} R={220} n={3} />
      {st.map((s, i) => t >= s.land - 0.2 && i === k ? <Link key={i} x1={1580} y1={410} x2={colX(s.col) + 30} y2={colTop(s.col) - 70} t={t} at={s.land - 0.2} c={i === 3 ? NEG : W(0.6)} bend={-0.1} /> : null)}
      {st.map((s, i) => <Hit key={i} x={colX(s.col)} y={colTop(s.col)} t={t} at={s.land + 0.3} c={i === 3 ? NEG : POS} R={i === 3 ? 260 : 160} n={i === 3 ? 3 : 2} />)}
    </g>
    <TonyNode x={560} y={130} t={t} r={13} px={185} py={0} e={rp(t, 0, 0.5)} />
    <g opacity={rp(t, pillKey, 0.4)} key={pillS}><Pill x={1060} y={140} s={pillS} bg={pillC} size={32} /></g>
    {/* hero value: $15.35M → ? → the latest landed copy result */}
    {t < b.guess && t >= b.fifteen - 0.05 && <Big x={1060} y={300} s={`$${(Math.round(count(t, b.fifteen, b.million - b.fifteen, RP.realM * 100)) / 100).toFixed(2)}M`} size={120} c={GOLD} />}
    {t >= b.guess && !lastL && <QMark t={t} at={b.guess} x={1060} y={250} size={190} fs={false} />}
    {lastL && <Big x={1060} y={300} s={REPLAY[lastL.col].lab} size={120} c={REPLAY[lastL.col].v < 0 ? NEG : POS} o={rp(t, lastL.land, 0.3)} />}
    {lastL && <Lb x={1060} y={350} s={`${lastL.lab} late`} size={32} c={W(0.8)} o={rp(t, lastL.land, 0.3)} />}
    <Hit x={1060} y={260} t={t} at={b.million} c={GOLD} R={260} n={2} />
    {cur && <DelayClock x={1580} y={240} r={100} t={t} lag={lag} at={-9} label={cur.lab} size={34} e={rp(t, b.ten, 0.5)} />}
  </Svg>;
};

// ── impact / s600 · best case: "no price impact" assumed; my orders (mint) push a neutral dashed price line up against me (coral, no values); $600M lands on "million".
// b = [orders, move, against, six, million, very]
export const Impact: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ord, mv, ag, six, mil, very] = b; const p = rp(t, mv, 1.6, EIO); const v = count(t, six, mil - six + 0.1, 600); const X0 = 600, X1 = 1300, Y = 330;
  const pts = Array.from({ length: 61 }, (_, i) => { const u = i / 60; return [lerp(X0, X1, u), Y - p * 150 * Math.pow(u, 1.6)] as const; });
  const D = pts.map((q, i) => `${i ? "L" : "M"}${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ");
  return <Svg>
    <ReplayBars t={t} show={[0, 1, 2, 3, 4, 5]} land={[-1, -1, -1, -1, -1, -1]} o={0.28} />
    <Pill x={700} y={110} s="best case" size={32} />
    <g opacity={rp(t, 0.1, 0.4)}><Pill x={1150} y={110} s="no price impact" size={32} /></g>
    <line x1={X0} x2={X1} y1={Y} y2={Y} stroke={W(0.45)} strokeWidth={2} strokeDasharray="6 8" />
    <Lb x={X0 - 20} y={Y + 10} s="price" size={30} c={W(0.7)} a="end" />
    {p > 0 && <path d={D} fill="none" stroke={NEG} strokeWidth={2.6} strokeDasharray="8 6" />}
    {p > 0.6 && <path d={`M${X1},${Y - 150 * p} l-14,22 m14,-22 l14,22`} fill="none" stroke={NEG} strokeWidth={2.6} strokeLinecap="round" />}
    {Array.from({ length: 10 }, (_, k) => { const x = X0 + 30 + k * 70; const e = rp(t, ord + k * 0.08, 0.3); const u = (x - X0) / (X1 - X0); const yy = Y - p * 150 * Math.pow(u, 1.6);
      return <g key={k} opacity={e}><circle cx={x} cy={440} r={9} fill={POS} /><line x1={x} y1={428} x2={x} y2={yy + 8} stroke={POS} strokeOpacity={0.45} strokeWidth={1.4} strokeDasharray="2 5" /></g>; })}
    <g opacity={rp(t, ord, 0.4)}><Lb x={X0 + 345} y={490} s="my orders" size={30} c={POS} /></g>
    <g opacity={rp(t, ag, 0.4)}><Lb x={X1 + 30} y={Y - 110} s="against me" size={32} c={NEG} a="start" /></g>
    {t >= six - 0.05 && <Big x={1610} y={400} s={`$${Math.round(v)}M`} size={120} c={NEG} />}
    <g opacity={rp(t, six, 0.4)}><Lb x={1610} y={452} s="of orders" size={30} c={W(0.8)} /></g>
    <Link x1={1300} y1={440} x2={1480} y2={420} t={t} at={six} c={NEG} />
    <Hit x={1610} y={360} t={t} at={very} c={NEG} R={240} n={2} />
  </Svg>;
};

// ── zero / buyer / m55 / come / rest · zero delay ("0 s"); two neutral price ticks: buyer's price above its price (no values); $5.5M lands on "five";
// then brackets between the sourced bar tops: $15.35M → $5.5M = "they're the price", $5.5M → $1.50M = "speed".
// b = [zero, buyer, swiss, got, five, come, rest, speed]
export const Zero: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [zer, buy, sw, got, five, come, rest, spd, comeW] = b; const hl = t >= come ? -1 : t >= five ? 1 : 0; const tk = 1 - 0.65 * rp(t, come, 0.5);
  const xA = colX(1) + 92, xB = colX(2) + 98; const bA = rp(t, come, 0.7, EIO), bB = rp(t, rest, 0.7, EIO);
  return <Svg>
    <ReplayBars t={t} show={[0, 2, 3, 4, 5, 1]} land={[-1, -1, -1, -1, -1, five]} hl={hl} />
    <DelayClock x={1580} y={240} r={100} t={t} lag={0} at={zer} label="0 s" size={34} e={rp(t, 0, 0.5)} />
    <g opacity={tk}>
      <line x1={1000} x2={1000} y1={110} y2={330} stroke={W(0.4)} strokeWidth={1.4} />
      <g opacity={rp(t, buy, 0.4)}><line x1={970} x2={1030} y1={150} y2={150} stroke="#fff" strokeWidth={3} /><Lb x={1050} y={160} s="buyer's price" size={32} c="#fff" a="start" /></g>
      <g opacity={rp(t, sw, 0.4)}><line x1={970} x2={1030} y1={290} y2={290} stroke={GOLD} strokeWidth={3} /><Lb x={1050} y={300} s="its price" size={32} c={GOLD} a="start" /></g>
      <g opacity={rp(t, got, 0.4)}><path d="M955,156 H945 V284 H955" fill="none" stroke={NEG} strokeWidth={2.4} /></g>
    </g>
    <Link x1={968} y1={156} x2={colX(1) + 40} y2={colTop(1) - 70} t={t} at={five - 0.3} c={W(0.7)} bend={0.15} o={tk} />
    <Hit x={colX(1)} y={colTop(1)} t={t} at={five + 0.3} c={POS} R={200} n={2} />
    {bA > 0 && <g opacity={bA}>
      <line x1={colX(0) + 50} x2={xA} y1={colTop(0)} y2={colTop(0)} stroke={C.peach} strokeWidth={1.4} strokeDasharray="3 6" />
      <path d={`M${xA - 10},${colTop(0)} H${xA} V${lerp(colTop(0), colTop(1), bA)} H${xA - 10}`} fill="none" stroke={C.peach} strokeWidth={2.6} />
      <Lb x={xA + 24} y={380} s="they're the price" size={34} c={C.peach} a="start" o={rp(t, comeW, 0.4)} />
    </g>}
    {bB > 0 && <g opacity={bB}>
      <line x1={colX(1) + 50} x2={xB} y1={colTop(1)} y2={colTop(1)} stroke={POS} strokeWidth={1.4} strokeDasharray="3 6" />
      <path d={`M${xB - 10},${colTop(1)} H${xB} V${lerp(colTop(1), colTop(2), bB)} H${xB - 10}`} fill="none" stroke={POS} strokeWidth={2.6} />
      <Lb x={xB + 24} y={575} s="speed" size={40} c={POS} a="start" o={rp(t, spd, 0.4) * 0.6 + 0.4} />
    </g>}
  </Svg>;
};

// ── nine · the real profit as a full gold ring ($15.35M); a coral sweep eats 90% of it (to scale: 1 − $1.50M/$15.35M) on "nine tenths"; DelayClock "+10 s";
// "90%" lands on "tenths", "gone".  b = [nine, tenths, gone]
export const Gone: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [nine, ten, gone] = b; const cx = 720, cy = 460, r = 260; const fr = 1 - RP.s10 / RP.real; const sw = rp(t, 0.3, Math.max(0.8, nine - 0.3), EIO) * fr;
  const v = count(t, nine, ten + 0.2 - nine, RP.gonePct); const a1 = -Math.PI / 2 + sw * Math.PI * 2;
  const wedge = sw > 0.001 ? `M${cx},${cy} L${cx},${cy - r} A${r},${r} 0 ${sw > 0.5 ? 1 : 0} 1 ${cx + Math.cos(a1) * r},${cy + Math.sin(a1) * r} Z` : "";
  const la = -Math.PI / 2 + ((fr + 1) / 2) * Math.PI * 2;
  return <Svg>
    <TickRing x={cx} y={cy} r={292} t={t} n={120} major={10} c={W(0.35)} spin={2} />
    <Glow d={arc(cx, cy, r, 0, 0.9999)} c={GOLD} sw={3} e={1} o={1 - 0.5 * c01(sw / fr)} />
    {wedge && <path d={wedge} fill={NEG} fillOpacity={0.1} stroke="none" />}
    {sw > 0.001 && <Glow d={arc(cx, cy, r, 0, sw)} c={NEG} sw={4} e={1} />}
    <Big x={cx} y={cy + 20} s={REPLAY[0].lab} size={90} c={GOLD} o={1 - 0.5 * c01(sw / fr)} />
    <Lb x={cx} y={cy + 70} s="real profit" size={30} c={W(0.8)} />
    <g opacity={rp(t, nine + 0.4, 0.4)}><Lb x={cx + Math.cos(la) * (r + 70) + 10} y={cy + Math.sin(la) * (r + 70)} s={REPLAY[2].lab} size={44} c={POS} a="end" /></g>
    <Hit x={cx} y={cy} t={t} at={0} c={NEG} R={360} n={3} />
    <DelayClock x={1500} y={250} r={110} t={t} lag={lagOf(10)} at={0.1} label="+10 s" size={34} />
    {t >= nine - 0.05 && <Big x={1500} y={650} s={`${Math.round(v)}%`} size={150} c={NEG} />}
    <g opacity={rp(t, gone, 0.4)}><Lb x={1500} y={712} s="gone" size={44} c={NEG} /></g>
    <Link x1={cx + r + 40} y1={cy + 60} x2={1330} y2={580} t={t} at={nine} c={NEG} />
    <Hit x={1500} y={600} t={t} at={ten + 0.2} c={NEG} R={260} n={2} />
  </Svg>;
};

// ── q · "?" over the dim replay; the delay clock waits (+1 min).
export const FinalQ: React.FC<{ t: number }> = ({ t }) => <Svg>
  <ReplayBars t={t} show={[0, 1, 2, 3, 4, 5]} land={[-1, -1, -1, -1, -1, -1]} o={0.25} />
  <DelayClock x={1620} y={230} r={90} t={t} lag={lagOf(60)} at={-9} label="+1 min" size={30} o={0.8} />
  <TonyNode x={1250} y={130} t={t} r={13} px={150} py={0} />
  <QMark t={t} at={0.05} x={960} y={360} size={300} fs={false} />
</Svg>;
