// TN1 · 07_filter — Rung 5 "The filter". Figures take T = ACT-local seconds. Price lines/candles are SCHEMATIC (tagged); 20/55 = SOURCE then published rules (web);
// the OpenHedge logo stays ALONE (the S&P 500 is a text glyph); the product is described by SHAPE only (no results); $350,000,000 always carries THE LEGEND SAYS.
import React from "react";
import { Svg, Lb, Big, Pill, dr, Glow, count, TickRing, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display } from "../../bots/motifs";
import { QMark } from "../../bots/story";
import { Rings } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { Shell, TagPill } from "../story";
import { Amb, B, G, fmtN, pop, win } from "./06";

const pth = (pts: readonly (readonly [number, number])[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
const MAW = 26;
/** deterministic schematic price (+ moving average of itself) across [x0,x1] */
const mkPrice = (x0: number, x1: number, yb: number, rise: number, amp: number, n = 150) => {
  const y = Array.from({ length: n + 1 }, (_, i) => { const u = i / n; return yb - rise * u + amp * Math.sin(u * 9) + amp * 0.38 * Math.sin(u * 29 + 1) + amp * 0.2 * Math.sin(u * 53); });
  const ma = y.map((_, i) => { let s = 0, k = 0; for (let j = Math.max(0, i - MAW); j <= i; j++) { s += y[j]; k++; } return s / k; });
  const px = (i: number) => x0 + (i / n) * (x1 - x0);
  return { y, ma, px, pr: y.map((v, i) => [px(i), v] as const), mr: ma.map((v, i) => [px(i), v] as const), n };
};
const P1 = mkPrice(200, 1720, 700, 300, 60);

// ═════ avg + above · the 200-period average over a schematic. b: t0, above, only, up
export const Avg07: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const e = rp(T, b.t0, 1.2, EIO); const m = rp(T, b.t0 + 0.5, 1.2, EIO); const ab = rp(T, b.above, 0.8, EIO);
  const k = Math.round(P1.n * e), km = Math.round(P1.n * m);
  const ups: number[] = [], dns: number[] = []; for (let i = 8; i < P1.n; i++) { const a = P1.y[i - 1] > P1.ma[i - 1], c = P1.y[i] > P1.ma[i]; if (a && !c) ups.push(i); if (!a && c) dns.push(i); }
  const pick = (a: number[], n: number) => a.filter((_, j) => j % Math.max(1, Math.floor(a.length / n)) === 0).slice(0, n);
  const U = pick(ups, 3), D = pick(dns, 3);
  const above: string[] = []; { let cur: (readonly [number, number])[] = []; for (let i = 0; i <= k; i++) { if (P1.y[i] < P1.ma[i]) cur.push(P1.pr[i]); else { if (cur.length > 1) above.push(pth(cur)); cur = []; } } if (cur.length > 1) above.push(pth(cur)); }
  return <Svg><Amb T={T} col={TEAL} />
    <TagPill x={960} y={100} t={T} kind="schematic" e={rp(T, b.t0, 0.4)} size={28} />
    <g transform={`translate(330,230) scale(${pop(T, b.t0)})`}><Big x={0} y={40} s={`${Math.round(count(T, b.t0, 0.5, 200))}`} size={130} c={TEAL} /><Lb x={0} y={96} s="period average" size={36} c={W(0.85)} /></g>
    <TickRing x={330} y={250} r={150} t={T} n={60} major={6} c={W(0.4)} e={rp(T, b.t0, 0.7)} />
    {k > 1 && <path d={pth(P1.pr.slice(0, k + 1))} fill="none" stroke={W(0.65)} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />}
    {km > 1 && <Glow d={pth(P1.mr.slice(0, km + 1))} c={TEAL} sw={4} />}
    <g opacity={ab}>{above.map((d, i) => <path key={i} d={d} fill="none" stroke={POS} strokeWidth={6} strokeLinecap="round" />)}</g>
    <g opacity={rp(T, b.above, 0.4)}><Pill x={1500} y={330} s="price above" size={36} bg={POS} /></g>
    {/* arrows: only breakouts UP */}
    {D.map((i, j) => { const o = rp(T, b.only + j * 0.12, 0.3), x = P1.px(i), y = P1.y[i] - 70; return <g key={j} opacity={o * 0.8}><path d={`M${x},${y - 26} L${x},${y + 26} M${x - 14},${y + 12} L${x},${y + 28} L${x + 14},${y + 12}`} fill="none" stroke={W(0.5)} strokeWidth={5} strokeLinecap="round" /><line x1={x - 24} y1={y + 30} x2={x + 24} y2={y - 30} stroke={NEG} strokeWidth={6} strokeLinecap="round" /></g>; })}
    {U.map((i, j) => { const o = rp(T, b.up - 0.6 + j * 0.2, 0.3), x = P1.px(i), y = P1.y[i] - 90 - 6 * Math.sin(T * 4 + j); return <g key={j} opacity={o}><path d={`M${x},${y + 30} L${x},${y - 30} M${x - 16},${y - 14} L${x},${y - 34} L${x + 16},${y - 14}`} fill="none" stroke={POS} strokeWidth={7} strokeLinecap="round" />{T >= b.up - 0.6 + j * 0.2 && T < b.up + 0.4 + j * 0.2 && <Rings x={x} y={y} t={T} at={b.up - 0.6 + j * 0.2} c={POS} R={110} n={2} />}</g>; })}
    <g opacity={rp(T, b.only, 0.3)}><Pill x={960} y={860} s="only breakouts up" size={40} /></g>
  </Svg>;
};

// ═════ trend · a compass: the needle locks on the trend; the counter-trend arrow is turned away. b: t0, tells, runs, arg
export const Trend07: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const lock = rp(T, b.runs, 0.6, EZ); const wob = (1 - lock) * (Math.sin(T * 5) * 0.5 + Math.sin(T * 8.3) * 0.3); const ang = lerp(-0.4, -0.78, lock) + wob * 0.9;
  const arg = rp(T, b.arg, 0.5, EZ);
  return <Svg><Amb T={T} col={TEAL} />
    <g transform="translate(960,470)">
      <TickRing x={0} y={0} r={250} t={T} n={72} major={6} c={W(0.55)} e={rp(T, b.t0, 0.8, EIO)} />
      <circle r={200} fill="rgba(4,9,13,0.5)" stroke={W(0.35)} strokeWidth={1.6} /><circle r={150} fill="none" stroke={W(0.2)} strokeDasharray="3 9" strokeWidth={1.2} />
      {[0, 1, 2, 3].map((k) => <line key={k} x1={Math.cos(k * Math.PI / 2) * 200} y1={Math.sin(k * Math.PI / 2) * 200} x2={Math.cos(k * Math.PI / 2) * 160} y2={Math.sin(k * Math.PI / 2) * 160} stroke={W(0.6)} strokeWidth={3} />)}
      <g transform={`rotate(${(ang * 180) / Math.PI})`} opacity={rp(T, b.tells, 0.4)}>
        <path d="M-40,0 L0,-12 L170,0 L0,12 Z" fill={lock > 0.5 ? POS : W(0.7)} fillOpacity={0.9} /><circle r={14} fill="#fff" />
      </g>
      {lock > 0 && Array.from({ length: 7 }, (_, i) => { const u = ((T * 0.8 + i / 7) % 1); return <circle key={i} cx={Math.cos(-0.78) * (210 + u * 280)} cy={Math.sin(-0.78) * (210 + u * 280)} r={5} fill={POS} opacity={lock * (1 - u)} />; })}
      {T >= b.runs && <Rings x={0} y={0} t={T} at={b.runs} c={POS} R={330} n={3} />}
    </g>
    <g opacity={rp(T, b.runs - 0.3, 0.4)}><Pill x={1500} y={250} s="the trend" size={44} bg={POS} /></g>
    <g opacity={rp(T, b.tells, 0.4)}><Pill x={420} y={250} s="which way?" size={44} /></g>
    <g opacity={arg}>{/* counter-trend arrow turned away */}
      <path d="M520,760 L740,640" stroke={NEG} strokeWidth={9} strokeLinecap="round" /><path d="M740,640 l-36,6 M740,640 l-14,34" stroke={NEG} strokeWidth={9} strokeLinecap="round" fill="none" />
      <line x1={560} y1={640} x2={740} y2={780} stroke={NEG} strokeWidth={0} /><Pill x={560} y={850} s="don't argue" size={40} bg={NEG} /></g>
  </Svg>;
};

// ═════ fifty + orig · 20 → 55 (SOURCE), then the published rules use 20 and 55 days too. b: src, daily, weekly, stretch, f55, orig, pub, t20, t55, days
const CD = Array.from({ length: 55 }, (_, i) => ({ h: 34 + 26 * Math.abs(Math.sin(i * 0.9)) + 12 * Math.sin(i * 2.3), o: 6 * Math.sin(i * 1.7) }));
export const Band07: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const sp = rp(T, b.stretch, Math.max(0.3, b.f55 + 0.2 - b.stretch), EIO); const n = lerp(20, 55, sp); const cnt = count(T, b.stretch, Math.max(0.3, b.f55 + 0.2 - b.stretch), 55, 20);
  const xr = 1644, sx = 26, xl = xr - (n - 1) * sx; const pubP = rp(T, b.pub, 0.5);
  return <Svg><Amb T={T} col={TEAL} />
    <g opacity={win(T, b.src, b.orig)}><TagPill x={960} y={110} t={T} kind="source" size={30} /></g>
    <g opacity={pubP}><Pill x={960} y={110} s="published rules" size={34} /></g>
    {/* generic candles (schematic) */}
    <TagPill x={1560} y={110} t={T} kind="schematic" e={rp(T, b.src, 0.4)} size={26} />
    {CD.map((c, i) => { const x = xr - (54 - i) * sx; const inB = x >= xl - 1; return <g key={i} opacity={rp(T, b.src + (54 - i) * 0.012, 0.3) * (inB ? 0.95 : 0.35)}>
      <rect x={x - 7} y={600 - c.h - c.o} width={14} height={c.h} fill={inB ? TEAL : W(0.5)} fillOpacity={0.35} stroke={inB ? TEAL : W(0.5)} strokeWidth={1.8} />
      <line x1={x} x2={x} y1={600 - c.h - c.o - 14} y2={600 - c.o + 14} stroke={inB ? TEAL : W(0.5)} strokeWidth={1.6} /></g>; })}
    {/* bracket over the last n candles + high line */}
    <g>
      <path d={`M${xl - 10},530 L${xl - 10},512 L${xr + 10},512 L${xr + 10},530`} fill="none" stroke={TEAL} strokeWidth={4} />
      <line x1={xl - 10} x2={xr + 40} y1={470} y2={470} stroke={POS} strokeWidth={3} strokeDasharray="10 8" />
      <Lb x={xr + 56} y={480} s="high" size={30} c={POS} a="start" />
    </g>
    <g transform={`translate(960,${260})`}>
      <Big x={0} y={52} s={`${Math.round(cnt)}`} size={150} c={sp > 0.99 ? GOLD : TEAL} /><Lb x={0} y={104} s="periods" size={36} c={W(0.8)} />
      {T >= b.f55 + 0.2 && T < b.f55 + 1.2 && <Rings x={0} y={20} t={T} at={b.f55 + 0.2} c={GOLD} R={230} n={2} />}
    </g>
    <g opacity={rp(T, b.daily, 0.3)}><Pill x={520} y={690} s="daily" size={40} /></g><g opacity={rp(T, b.weekly, 0.3)}><Pill x={760} y={690} s="weekly" size={40} /></g>
    <g opacity={rp(T, b.stretch, 0.3)}><Lb x={1100} y={700} s="stretched" size={36} c={W(0.85)} a="start" /><path d="M1010,688 L1090,688 M1074,676 L1092,688 L1074,700" stroke={W(0.8)} strokeWidth={3} fill="none" /></g>
    {/* published rules chips 20 and 55 */}
    {[{ v: "20", at: b.t20, x: 620 }, { v: "55", at: b.t55, x: 1300 }].map((c) => <g key={c.v} opacity={rp(T, c.at - 0.1, 0.4, EZ)} transform={`translate(${c.x},835) scale(${pop(T, c.at - 0.1)})`}>
      <rect x={-170} y={-62} width={340} height={124} rx={62} fill="rgba(4,9,13,0.65)" stroke={C.peach} strokeWidth={3} />
      <Big x={-50} y={30} s={c.v} size={90} c={C.peach} /><Lb x={40} y={22} s="days" size={40} c={W(0.85)} a="start" />
      {T >= c.at - 0.1 && T < c.at + 0.8 && <Rings x={0} y={0} t={T} at={c.at - 0.1} c={C.peach} R={210} n={2} />}</g>)}
  </Svg>;
};

// ═════ simple · source's version vs published rules. b: t0, simpler, orig, exits, tenday, add, four
export const Simple07: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const l = rp(T, b.t0, 0.5, EZ), r = rp(T, b.orig - 0.2, 0.5, EZ); const sq = (k: number) => rp(T, b.add + k * 0.17, 0.3, EZ);
  return <Svg><Amb T={T} />
    <line x1={960} x2={960} y1={200} y2={880} stroke={W(0.25)} strokeWidth={1.6} strokeDasharray="4 10" />
    <g opacity={l}><Pill x={520} y={190} s="source's version" size={42} /><TagPill x={520} y={270} t={T} kind="source" e={l} size={26} /></g>
    <g opacity={r}><Pill x={1400} y={190} s="published rules" size={42} /></g>
    {/* left: simple */}
    <g opacity={rp(T, b.simpler, 0.4)}>
      <rect x={440} y={440} width={160} height={160} rx={20} fill={TEAL} fillOpacity={0.3} stroke={TEAL} strokeWidth={3} />
      <Lb x={520} y={660} s="one entry" size={36} c="#fff" />
      <line x1={330} x2={710} y1={760} y2={760} stroke={NEG} strokeWidth={3.4} strokeDasharray="12 9" /><Lb x={520} y={820} s="exit: previous low" size={34} c={W(0.85)} />
      <Pill x={520} y={360} s="simpler" size={40} bg={TEAL} /></g>
    {/* right: stepped 10-day low exit + 4 units */}
    <g opacity={rp(T, b.exits, 0.4)}>
      <path d="M1130,800 L1230,800 L1230,770 L1330,770 L1330,742 L1430,742 L1430,716 L1560,716" fill="none" stroke={NEG} strokeWidth={4} strokeLinejoin="round" pathLength={1} strokeDasharray={`${rp(T, b.tenday, 0.8, EIO)} 1`} />
      <Lb x={1340} y={850} s="exit: 10-day low" size={36} c={W(0.9)} /></g>
    {[0, 1, 2, 3].map((k) => <g key={k} opacity={sq(k)} transform={`translate(${1170 + k * 100},${440 + (1 - sq(k)) * -30})`}><rect width={80} height={80} rx={12} fill={LILAC} fillOpacity={0.3 + 0.1 * k} stroke={LILAC} strokeWidth={3} /><Lb x={40} y={52} s={`${k + 1}`} size={40} c="#fff" /></g>)}
    <g opacity={rp(T, b.four - 0.2, 0.3)}><Lb x={1400} y={590} s="up to 4 units" size={44} c={LILAC} />{T >= b.four && T < b.four + 1 && <Rings x={1400} y={480} t={T} at={b.four} c={LILAC} R={250} n={2} />}</g>
    {T >= b.exits && T < b.exits + 1 && <Rings x={1340} y={760} t={T} at={b.exits} c={NEG} R={200} n={2} />}
  </Svg>;
};

// ═════ bridge · a switch: IN the market / OUT. b: t0, inn, out
const P2 = mkPrice(260, 1660, 800, 80, 38);
export const Bridge07: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const on = rp(T, b.inn, 0.35, EZ) * (1 - rp(T, b.out, 0.35, EZ)); const kx = lerp(-150, 150, on); const cur = lerp(260, 1660, c01((T - b.t0) / 3.5));
  const xa = lerp(260, 1660, c01((b.inn - b.t0) / 3.5)), xb = lerp(260, 1660, c01((b.out - b.t0) / 3.5));
  return <Svg><Amb T={T} />
    <TagPill x={960} y={110} t={T} kind="schematic" e={rp(T, b.t0, 0.4)} size={28} />
    <g transform="translate(960,380)">
      <rect x={-250} y={-100} width={500} height={200} rx={100} fill={on > 0.5 ? "rgba(127,255,190,0.18)" : "rgba(4,9,13,0.6)"} stroke={on > 0.5 ? POS : W(0.5)} strokeWidth={4} />
      <g transform={`translate(${kx},0) scale(${pop(T, on > 0.5 ? b.inn : b.out)})`}><circle r={78} fill={on > 0.5 ? POS : W(0.8)} /><Big x={0} y={19} s={on > 0.5 ? "IN" : "OUT"} size={54} c="#0A0A0A" /></g>
      <TickRing x={0} y={0} r={300} t={T} n={80} major={8} c={W(0.25)} e={rp(T, b.t0, 0.8)} />
      {T >= b.inn && T < b.inn + 0.9 && <Rings x={150} y={0} t={T} at={b.inn} c={POS} R={230} n={2} />}{T >= b.out && T < b.out + 0.9 && <Rings x={-150} y={0} t={T} at={b.out} c={W(0.8)} R={230} n={2} />}
    </g>
    <rect x={xa} y={560} width={Math.max(0, Math.min(cur, xb) - xa)} height={330} fill={POS} fillOpacity={0.14} />
    <path d={pth(P2.pr.filter((p) => p[0] <= cur))} fill="none" stroke={W(0.8)} strokeWidth={3.4} strokeLinecap="round" />
    <line x1={cur} x2={cur} y1={560} y2={890} stroke={C.peach} strokeWidth={2} strokeDasharray="4 8" />
    <g opacity={rp(T, b.inn, 0.3)}><Pill x={xa} y={540} s="in" size={34} bg={POS} /></g><g opacity={rp(T, b.out, 0.3)}><Pill x={xb} y={540} s="out" size={34} /></g>
  </Svg>;
};

// ═════ oh · OpenHedge (logo drawn by the act, ALONE) + S&P 500 glyph + 90-day average rule + volume/volatility dials (shape only). b: oh, logo, founded, sp, five, lev, gov, nin, rule, exits, re, vol, vola
const P3 = mkPrice(780, 1140, 620, 70, 34, 90);
export const OH07: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const sp = rp(T, b.sp, 0.5, EZ); const lev = rp(T, b.lev, 0.8, EIO); const nn = count(T, b.nin - 0.2, 0.5, 90); const lineE = rp(T, b.nin, 1.0, EIO);
  const k = Math.round(P3.n * lineE);
  const cross: { i: number; up: boolean }[] = []; for (let i = 12; i < P3.n; i++) { const a = P3.y[i - 1] > P3.ma[i - 1], c = P3.y[i] > P3.ma[i]; if (a !== c) cross.push({ i, up: a && !c }); }
  const ex = cross.filter((c) => !c.up).slice(0, 3), re = cross.filter((c) => c.up).slice(0, 3);
  const dial = (cy: number, at: number, lab: string, ph: number) => { const e = rp(T, at - 0.2, 0.5, EZ); const ang = -2.3 + 1.6 * rp(T, at, 0.8, EIO) + 0.25 * Math.sin(T * 2 + ph) * rp(T, at, 0.8);
    return <g opacity={e} transform={`translate(1560,${cy})`}><circle r={96} fill="rgba(4,9,13,0.55)" stroke={W(0.6)} strokeWidth={2.4} /><TickRing x={0} y={0} r={96} t={T} n={30} major={5} c={W(0.35)} spin={0} />
      <path d="M-60,40 A76,76 0 1 1 60,40" fill="none" stroke={W(0.25)} strokeWidth={6} strokeLinecap="round" />
      <line x1={0} y1={0} x2={Math.cos(ang) * 70} y2={Math.sin(ang) * 70} stroke={C.peach} strokeWidth={6} strokeLinecap="round" /><circle r={9} fill={C.peach} />
      <Lb x={0} y={150} s={lab} size={36} c="#fff" />{T >= at && T < at + 0.9 && <Rings x={0} y={0} t={T} at={at} c={C.peach} R={170} n={2} />}</g>; };
  return <Svg><Amb T={T} />
    <TagPill x={1380} y={110} t={T} kind="schematic" e={rp(T, b.nin, 0.4)} size={26} />
    <g opacity={rp(T, b.founded, 0.4)}><Pill x={960} y={310} s="the company I founded" size={34} /></g>
    {T >= b.logo && T < b.logo + 1.2 && <Rings x={960} y={200} t={T} at={b.logo} c={C.peach} R={240} n={3} />}
    {/* S&P 500 glyph + leverage */}
    <g opacity={sp} transform={`translate(390,520) scale(${pop(T, b.sp)})`}><rect x={-180} y={-80} width={360} height={150} rx={26} fill="rgba(4,9,13,0.6)" stroke={LILAC} strokeWidth={3} /><Big x={0} y={30} s="S&P 500" size={72} c={LILAC} /></g>
    <g opacity={rp(T, b.lev - 0.2, 0.4)} transform="translate(390,0)">
      <rect x={-180} y={690} width={360} height={36} rx={10} fill="none" stroke={W(0.6)} strokeWidth={2.4} /><rect x={-180} y={690} width={360} height={36} rx={10} fill={LILAC} fillOpacity={0.5} />
      <rect x={-180} y={750} width={360 * (1 + 0.55 * lev)} height={36} rx={10} fill={C.peach} fillOpacity={0.5} stroke={C.peach} strokeWidth={2.4} /><Lb x={0} y={840} s="leverage" size={40} c="#fff" /></g>
    {/* 90-day average rule */}
    <g opacity={rp(T, b.gov, 0.5)}>
      <rect x={740} y={400} width={440} height={320} rx={22} fill="rgba(4,9,13,0.5)" stroke={W(0.3)} strokeWidth={1.8} />
      {k > 1 && <path d={pth(P3.pr.slice(0, k + 1))} fill="none" stroke={W(0.7)} strokeWidth={3} strokeLinejoin="round" />}{k > 1 && <Glow d={pth(P3.mr.slice(0, k + 1))} c={TEAL} sw={3.4} />}
      {ex.map((c, j) => c.i <= k && <g key={`e${j}`} opacity={rp(T, b.exits + j * 0.25, 0.3)}><path d={`M${P3.px(c.i)},${P3.y[c.i] - 38} l-13,-22 h26 Z`} fill={NEG} transform={`translate(0,0) rotate(180 ${P3.px(c.i)} ${P3.y[c.i] - 49})`} /></g>)}
      {re.map((c, j) => c.i <= k && <g key={`r${j}`} opacity={rp(T, b.re + j * 0.25, 0.3)}><path d={`M${P3.px(c.i)},${P3.y[c.i] + 20} l-13,22 h26 Z`} fill={POS} /></g>)}
    </g>
    <g opacity={rp(T, b.nin - 0.2, 0.4)}><Big x={960} y={792} s={`${Math.round(nn)}-day`} size={62} c={TEAL} /><Lb x={960} y={845} s="average rule" size={36} c={W(0.85)} /></g>
    <g opacity={rp(T, b.exits, 0.3)}><Pill x={740} y={380} s="exits" size={32} bg={NEG} /></g><g opacity={rp(T, b.re, 0.3)}><Pill x={1180} y={380} s="re-entries" size={32} bg={POS} /></g>
    {dial(480, b.vol, "volume", 0)}{dial(760, b.vola, "volatility", 2)}
    {T >= b.nin && T < b.nin + 1 && <Rings x={960} y={560} t={T} at={b.nin} c={TEAL} R={260} n={2} />}
  </Svg>;
};

// ═════ nosay · two circles that do not touch + "no link". b: t0, nothing, product
export const NoSay07: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const a = rp(T, b.t0 + 0.1, 0.6, EZ), c = rp(T, b.product - 0.3, 0.6, EZ), n = rp(T, b.nothing, 0.4, EZ);
  return <Svg><Amb T={T} />
    <g opacity={a} transform="translate(560,470)"><TickRing x={0} y={0} r={230} t={T} n={60} major={6} c={W(0.4)} /><circle r={190} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={3} /><Big x={0} y={16} s="this video" size={56} c="#fff" /></g>
    <g opacity={c} transform="translate(1360,470)"><TickRing x={0} y={0} r={230} t={T} n={60} major={6} c={W(0.4)} spin={-4} /><circle r={190} fill="rgba(4,9,13,0.55)" stroke={C.peach} strokeWidth={3} strokeDasharray="12 9" /><Big x={0} y={16} s="the product" size={56} c={C.peach} /></g>
    <g opacity={n}>
      <line x1={800} x2={880} y1={470} y2={470} stroke={W(0.6)} strokeWidth={5} strokeLinecap="round" /><line x1={1040} x2={1120} y1={470} y2={470} stroke={W(0.6)} strokeWidth={5} strokeLinecap="round" />
      <path d="M884,452 l-10,18 l10,18 M1036,452 l10,18 l-10,18" fill="none" stroke={NEG} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      <Pill x={960} y={640} s="no link" size={52} bg={NEG} />
    </g>
    {T >= b.nothing && T < b.nothing + 1 && <Rings x={960} y={470} t={T} at={b.nothing} c={NEG} R={200} n={2} />}
    {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={lerp(240, 1680, (T * 0.1 + i / 6) % 1)} cy={780 + 6 * Math.sin(T * 2 + i)} r={3.4} fill={W(0.35)} />)}
  </Svg>;
};

// ═════ hook · "$350,000,000?" with THE LEGEND SAYS (tag on screen the whole time the number is). b: last, three, mil, q
export const Hook07: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const v = count(T, b.three - 0.3, Math.max(0.3, b.mil + 0.1 - (b.three - 0.3)), 350_000_000);
  return <Svg><Amb T={T} col={GOLD} />
    <g opacity={rp(T, b.last, 0.4)}><Pill x={960} y={180} s="last question" size={44} /></g>
    <TagPill x={960} y={300} t={T} kind="legend" e={rp(T, b.last + 0.2, 0.4)} />
    <TickRing x={960} y={520} r={420} t={T} n={140} major={14} c={W(0.3)} e={rp(T, b.last, 1.0, EIO)} />
    <g opacity={rp(T, b.three - 0.4, 0.3)}><Big x={960} y={560} s={`$${fmtN(v)}`} size={150} c={GOLD} /></g>
    {T >= b.mil && T < b.mil + 1 && <Rings x={960} y={520} t={T} at={b.mil} c={GOLD} R={450} n={3} />}
    <QMark t={T} at={b.q} x={960} y={770} size={230} fs={false} />
  </Svg>;
};
