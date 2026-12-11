// HFT v1 · 02_setup — the setup. A dense tick field (thousands of trades) behind a "?"; do ↔ talk as the two branches of a hyperbola that never meet;
// a single dot "me" on a dull lattice; the 4-venue ring (Bitcoin logo centre, Binance spot + perp GOLD, OKX white pill, Bybit logo); a 32-segment day ring;
// 190,530,063 with the exact per-venue counts orbiting; "$23B / day" as a donut of the 4 exact $/day shares; Jun – Aug strip + 300,756,402;
// free data (open box) nobody reads (an eye closing) + dotted terms scroll; Binance/OKX lines braided → tied → a few ms apart; the StepPair jump/follow/window;
// reading one exchange's future on another's screen; the 5-test ladder intro; test 1 lit + "?".
import React from "react";
import { LogoAt } from "../../gpt2/media";
import { Rings, Rays } from "../../orb2/figs/01";
import { Strike } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, Glow, dr, path, count, fmtN, TickRing, Pulse, StepPair, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, POS, NEG, C } from "../motifs";
import { QMark, Ladder } from "../story";
import { SRC } from "../data";
import { pop, arcD, circD, Clock24, Laptop, Link, StepGhost, Stopwatch } from "./01";

// ── hft · a dense field of tiny tick marks (thousands of trades, shape only) blooms; "HFT" pill on "trading"; "?" on "mysterious"; a mint sweep on "finance".
const FIELD = (() => { const R = rng(190); const out: { x: number; y: number; h: number; p: number; q: number }[] = [];
  while (out.length < 1300) { const a = R() * Math.PI * 2, rr = Math.sqrt(R()); const x = 960 + Math.cos(a) * rr * 820, y = 470 + Math.sin(a) * rr * 330; const p = R(), q = R(), h = 5 + R() * 16;
    if (((x - 960) / 250) ** 2 + ((y - 450) / 210) ** 2 < 1) continue; out.push({ x, y, h, p, q }); } return out; })();
/** the trade field carried as a dimmed ghost (every 2nd tick, shimmering). */
const FieldGhost: React.FC<{ t: number; o?: number }> = ({ t, o = 0.5 }) => <g opacity={o}>
  {FIELD.map((f, i) => i % 2 ? null : <line key={i} x1={f.x} x2={f.x} y1={f.y - f.h / 2} y2={f.y + f.h / 2} stroke="#fff" strokeOpacity={0.18 + 0.35 * Math.max(0, Math.sin(t * 2.6 + f.q * 60))} strokeWidth={1.5} />)}
</g>;
export const Hft: React.FC<{ t: number; bHft: number; bMyst: number; bFin: number }> = ({ t, bHft, bMyst, bFin }) => {
  const e = rp(t, 0, 1.2, EIO); const sw = lerp(100, 1820, rp(t, bFin, 1.0, EIO));
  return <Svg>
    {FIELD.map((f, i) => { if (f.p > e) return null; const fl = Math.sin(t * 2.6 + f.q * 60); const hot = t >= bFin && Math.abs(f.x - sw) < 70;
      return <line key={i} x1={f.x} x2={f.x} y1={f.y - f.h / 2} y2={f.y + f.h / 2} stroke={hot || fl > 0.985 ? POS : "#fff"} strokeOpacity={hot ? 0.95 : 0.24 + 0.3 * Math.max(0, fl)} strokeWidth={1.6} />; })}
    <g opacity={rp(t, bHft, 0.35)} transform={`translate(960,96) scale(${pop(t, bHft)})`}><Pill x={0} y={0} s="HFT" size={40} /></g>
    {t >= bMyst && <QMark t={t} at={bMyst} x={960} y={450} size={260} fs={false} />}
  </Svg>;
};

// ── talk / talkers · do ↔ talk = the two branches of a hyperbola x²/a² − y²/b² = 1 (asymptotes dashed): they never meet.
// `lit` side glows mint at bA; the other side turns coral dashed and is struck at bB.
const HYP = (s: 1 | -1) => path(Array.from({ length: 61 }, (_, i) => { const u = -1.55 + (3.1 * i) / 60; return [960 + s * 150 * Math.cosh(u), 470 + 140 * Math.sinh(u)] as const; }));
export const DoTalk: React.FC<{ t: number; lit: "L" | "R"; bA: number; bB: number }> = ({ t, lit, bA, bB }) => {
  const side = (s: 1 | -1, label: string) => { const isLit = (lit === "L") === (s < 0); const a = rp(t, isLit ? bA : bB, 0.6, EIO); const lx = 960 + s * 290;
    const run = (u0: number) => { const u = -1.55 + 3.1 * (((t * 0.35 + u0) % 1 + 1) % 1); return [960 + s * 150 * Math.cosh(u), 470 + 140 * Math.sinh(u)]; };
    return <g key={label}>
      <Glow d={HYP(s)} c={W(0.55)} sw={2} e={rp(t, 0, 0.6, EIO)} />
      {[0, 0.5].map((k) => { const [x, y] = run(k + (s > 0 ? 0.25 : 0)); return <circle key={k} cx={x} cy={y} r={6} fill={a > 0 ? (isLit ? POS : NEG) : "#fff"} opacity={0.85} />; })}
      {a > 0 && (isLit ? <Glow d={HYP(s)} c={POS} sw={2.6} e={a} /> : <path d={HYP(s)} fill="none" stroke={NEG} strokeWidth={2.2} strokeDasharray="8 9" opacity={a} />)}
      <circle cx={960 + s * 150} cy={470} r={6} fill={a > 0 ? (isLit ? POS : NEG) : W(0.6)} />
      <g opacity={0.45 + 0.55 * a}><Lb x={lx} y={486} s={label} size={52} c={a > 0 ? (isLit ? POS : NEG) : "#fff"} w={300} /></g>
      {!isLit && <Strike x0={lx - 70} y0={500} x1={lx + 70} y1={450} e={rp(t, bB + 0.25, 0.3, EIO)} sw={4} />}
      {a > 0 && <Rings x={960 + s * 150} y={470} t={t} at={isLit ? bA : bB} c={isLit ? POS : NEG} R={220} n={2} />}
    </g>; };
  return <Svg>
    <FieldGhost t={t} o={0.8} />
    {[1, -1].map((k) => <line key={k} x1={960 - 460} x2={960 + 460} y1={470 - k * 460 * (140 / 150)} y2={470 + k * 460 * (140 / 150)} stroke={W(0.16)} strokeDasharray="4 10" strokeWidth={1.2} opacity={rp(t, 0, 0.5)} />)}
    <circle cx={960} cy={470} r={4} fill={W(0.5)} />
    <g opacity={0.4}><QMark t={t} at={0} x={960} y={470} size={110} fs={false} /></g>
    {side(-1, "do")}{side(1, "talk")}
  </Svg>;
};

// ── me · a single dot "me" (rings), a dull regular lattice fills in row by row on "boring".
export const Me: React.FC<{ t: number; bMe: number; bBoring: number }> = ({ t, bMe, bBoring }) => {
  const rows = 6 * rp(t, bBoring, 0.9, EIO);
  return <Svg>
    {Array.from({ length: 6 }, (_, r) => <line key={r} x1={400} x2={1520} y1={150 + r * 80} y2={150 + r * 80} stroke={W(0.16 + 0.4 * c01(rows - r))} strokeWidth={c01(rows - r) > 0 ? 6 : 4} strokeLinecap="round" strokeDasharray="0 80" strokeDashoffset={-(t * 12) % 80} />)}
    <Rings x={960} y={470} t={t} at={0.05} c="#fff" R={260} n={3} />
    <TickRing x={960} y={470} r={92} t={t} n={72} major={6} spin={14} c={W(0.5)} e={rp(t, 0, 0.6, EIO)} />
    <Glow d={arcD(960, 470, 120, (t * 90) % 360, ((t * 90) % 360) + 70)} c={POS} sw={2.4} o={0.7} />
    <Laptop x={960} y={760} s={0.8} e={rp(t, 0, 0.6, EIO)} o={0.85} />
    <StepGhost x={960} y={650} w={180} h={56} t={t} o={0.8} e={rp(t, 0.2, 0.8, EIO)} />
    <Link t={t} at={bMe + 0.3} x0={960} y0={580} x1={960} y1={620} c={POS} bend={0} n={2} />
    <circle cx={960} cy={470} r={34} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={1.4} />
    <circle cx={960} cy={470} r={11} fill="#fff" />
    <g opacity={rp(t, bMe, 0.35)} transform={`translate(1060,470) scale(${pop(t, bMe)})`}><Pill x={0} y={0} s="me" size={36} /></g>
  </Svg>;
};

// ── four … bybit · the 4-venue ring: download chevron on "downloaded"; Bitcoin logo on "bitcoin"; 4 node outlines on "four"; outer ticks on "biggest";
// Binance logo on "binance", spot + perp GOLD nodes on their words; OKX white pill node; Bybit logo + TEAL node. Each lit node streams packets to the centre.
const VN = [{ x: 748, y: 258, c: GOLD }, { x: 748, y: 682, c: GOLD }, { x: 1172, y: 258, c: "#fff" }, { x: 1172, y: 682, c: TEAL }];
export const Venues: React.FC<{ t: number; bDl: number; bBtc: number; bFour: number; bBig: number; bBin: number; bSpot: number; bPerp: number; bOkx: number; bBybit: number }> =
  ({ t, bDl, bBtc, bFour, bBig, bBin, bSpot, bPerp, bOkx, bBybit }) => {
  const lit = [bSpot, bPerp, bOkx, bBybit];
  return <>
    <Svg>
      <Glow d={circD(960, 470, 300)} c={W(0.5)} sw={1.4} e={rp(t, 0, 0.9, EIO)} />
      <TickRing x={960} y={470} r={340} t={t} n={120} major={10} c={W(t >= bBig ? 0.45 : 0.22)} e={rp(t, 0, 0.9, EIO)} />
      {/* my laptop (carried from "me") receives the download: dots flow centre → laptop */}
      <Laptop x={1640} y={560} s={0.42} e={rp(t, 0, 0.6, EIO)} o={0.8} />
      <Link t={t} at={bDl} x0={1010} y0={430} x1={1620} y1={500} c={POS} bend={-0.18} n={4} />
      {VN.map((n, i) => <circle key={`g${i}`} cx={n.x} cy={n.y} r={13} fill="none" stroke={W(0.5)} strokeWidth={1.8} strokeDasharray="3 5" opacity={1 - rp(t, bFour + i * 0.1, 0.4)} />)}
      <g opacity={rp(t, bDl, 0.3) * (1 - rp(t, bBtc - 0.25, 0.3))}><Glow d="M960,330 L960,450 M915,405 L960,450 L1005,405" c="#fff" sw={2.4} e={rp(t, bDl, 0.5)} /><path d="M890,470 L890,500 L1030,500 L1030,470" fill="none" stroke="#fff" strokeWidth={2} /></g>
      {VN.map((n, i) => { const a = rp(t, bFour + i * 0.1, 0.4); const on = rp(t, lit[i], 0.4); if (a <= 0) return null;
        return <g key={i} opacity={a}>
          {on > 0 && <Glow d={`M${n.x},${n.y} L960,470`} c={n.c} sw={1.6} e={on} o={0.7} />}
          {on >= 1 && [0, 0.5].map((k) => { const u = (t * 0.7 + k + i * 0.13) % 1; return <circle key={k} cx={lerp(n.x, 960, u)} cy={lerp(n.y, 470, u)} r={4} fill={n.c} opacity={1 - u} />; })}
          <circle cx={n.x} cy={n.y} r={26} fill="none" stroke={on > 0 ? n.c : "#fff"} strokeWidth={1.4} strokeOpacity={0.6} />
          <circle cx={n.x} cy={n.y} r={13} fill={n.c} fillOpacity={0.25 * on} stroke={on > 0 ? n.c : W(0.6)} strokeWidth={2.2} />
          {on > 0 && <Rings x={n.x} y={n.y} t={t} at={lit[i]} c={n.c} R={160} n={2} />}
        </g>; })}
      <g opacity={rp(t, bSpot, 0.3)}><Lb x={700} y={232} s="spot" size={32} c={GOLD} a="end" /></g>
      <g opacity={rp(t, bPerp, 0.3)}><Lb x={700} y={738} s="perp" size={32} c={GOLD} a="end" /></g>
      <g opacity={rp(t, bOkx, 0.3)} transform={`translate(1290,258) scale(${pop(t, bOkx)})`}><Pill x={0} y={0} s="OKX" size={34} /></g>
    </Svg>
    <LogoAt slug="bitcoin" t={t} at={bBtc} x={960} y={470} h={110} />
    <LogoAt slug="binance" t={t} at={bBin} x={480} y={470} h={58} />
    <LogoAt slug="bybit" t={t} at={bBybit} x={1350} y={682} h={50} />
  </>;
};

// ── days · 32 arc segments light from "thirty-two" to "days" ("32" counter lands on "days"); "17 Sep" on "september", "18 Oct" on "october", window pill on "eighteenth".
export const Days32: React.FC<{ t: number; bDays: number; bSep: number; bOct: number; bEnd: number }> = ({ t, bDays, bSep, bOct, bEnd }) => {
  const k = 32 * rp(t, 0, bDays, EIO); const n = Math.round(count(t, 0, bDays, 32)); const g = 1.6;
  return <Svg>
    {Array.from({ length: 32 }, (_, i) => { const a0 = (i * 360) / 32 + g, a1 = ((i + 1) * 360) / 32 - g; const lit = c01(k - i); const d = arcD(960, 450, 290, a0, a1);
      return <g key={i}><path d={d} fill="none" stroke={W(0.18)} strokeWidth={1.2} strokeDasharray="2 6" />{lit > 0 && <Glow d={d} c={POS} sw={2.8} e={lit} />}
        <line x1={960 + Math.sin((a0 - g) * Math.PI / 180) * 276} y1={450 - Math.cos((a0 - g) * Math.PI / 180) * 276} x2={960 + Math.sin((a0 - g) * Math.PI / 180) * 304} y2={450 - Math.cos((a0 - g) * Math.PI / 180) * 304} stroke={W(0.45)} strokeWidth={1.2} /></g>; })}
    {/* the 4 venues (carried from the ring) orbit the window; a "today" marker walks the 32 days */}
    <ellipse cx={960} cy={450} rx={560} ry={300} fill="none" stroke={W(0.16)} strokeWidth={1.4} strokeDasharray="2 9" />
    {[GOLD, GOLD, "#fff", TEAL].map((c, i) => { const a = t * 0.35 + i * Math.PI / 2 + 0.6; return <g key={i}><circle cx={960 + Math.cos(a) * 560} cy={450 + Math.sin(a) * 300} r={9} fill={c} /><circle cx={960 + Math.cos(a) * 560} cy={450 + Math.sin(a) * 300} r={20} fill="none" stroke={c} strokeOpacity={0.45} strokeWidth={1.4} /></g>; })}
    {t > bDays && (() => { const a = ((t - bDays) * 1.6) % (Math.PI * 2); return <g><line x1={960 + Math.sin(a) * 250} y1={450 - Math.cos(a) * 250} x2={960 + Math.sin(a) * 330} y2={450 - Math.cos(a) * 330} stroke={POS} strokeWidth={3} strokeLinecap="round" /><circle cx={960 + Math.sin(a) * 290} cy={450 - Math.cos(a) * 290} r={8} fill="#fff" /></g>; })()}
    <g transform={`translate(960,490) scale(${pop(t, bDays)})`}><Big x={0} y={0} s={`${n}`} size={150} c="#fff" /></g>
    <g opacity={rp(t, bDays, 0.3)}><Lb x={960} y={560} s="days" size={36} c={W(0.75)} /></g>
    <g opacity={rp(t, bSep, 0.35)}><Lb x={1000} y={128} s="17 Sep" size={32} c={POS} a="start" /><circle cx={960 + Math.sin(0.12) * 290} cy={450 - Math.cos(0.12) * 290} r={7} fill={POS} /></g>
    <g opacity={rp(t, bOct, 0.35)}><Lb x={920} y={128} s="18 Oct" size={32} c={POS} a="end" /><circle cx={960 - Math.sin(0.12) * 290} cy={450 - Math.cos(0.12) * 290} r={7} fill={POS} /></g>
    <g opacity={rp(t, bEnd, 0.35)}><Pill x={960} y={846} s={SRC.window} size={32} /></g>
  </Svg>;
};

// ── n190 · TICK: 190,530,063 counts from "hundred" and lands on "million" (holds 1.4 s); on "trades" the exact 32-day counts per venue sit on a dotted orbit.
const PV = [
  { x: 508, y: 288, n: "Binance perp", v: SRC.perVenue.binancePerp, c: GOLD, a: "end" as const },
  { x: 508, y: 712, n: "Binance spot", v: SRC.perVenue.binanceSpot, c: GOLD, a: "end" as const },
  { x: 1412, y: 288, n: "OKX", v: SRC.perVenue.okx, c: "#fff", a: "start" as const },
  { x: 1412, y: 712, n: "Bybit", v: SRC.perVenue.bybit, c: TEAL, a: "start" as const },
];
export const Count190: React.FC<{ t: number; bH: number; bLand: number; bTr: number }> = ({ t, bH, bLand, bTr }) => {
  const v = count(t, bH, bLand - bH, SRC.trades32); const landed = t >= bLand;
  return <Svg>
    <ellipse cx={960} cy={500} rx={640} ry={300} fill="none" stroke={W(0.22)} strokeWidth={2} strokeDasharray="1 10" strokeLinecap="round" opacity={rp(t, 0, 0.6)} />
    {[0, 1, 2, 3, 4, 5].map((k) => { const a = t * 0.25 + (k * Math.PI) / 3; return <circle key={k} cx={960 + Math.cos(a) * 640} cy={500 + Math.sin(a) * 300} r={3} fill={W(0.6)} />; })}
    <g transform={`translate(960,520) scale(${pop(t, bLand)})`}><Big x={0} y={0} s={fmtN(v)} size={140} c={landed ? POS : "#fff"} /></g>
    <g opacity={rp(t, bLand, 0.3)}><Lb x={960} y={590} s="trades · 32 days" size={32} c={W(0.75)} /></g>
    {landed && <Rings x={960} y={480} t={t} at={bLand} c={POS} R={420} n={3} />}
    {PV.map((p, i) => <Link key={`l${i}`} t={t} at={bTr + i * 0.08} x0={p.x} y0={p.y} x1={p.x < 960 ? 620 : 1300} y1={p.y < 500 ? 430 : 540} c={p.c} bend={0.1} n={2} o={0.6} />)}
    {PV.map((p, i) => { const o = rp(t, bTr + i * 0.08, 0.35); const g = 0.8 + 0.2 * o; const dx = p.a === "end" ? -26 : 26; const br = 18 + 6 * Math.sin(t * 3 + i);
      // venue nodes + names stay from the venue ring (dimmed); each streams dots into the counter while it counts; exact counts land on "trades"
      return <g key={p.n}>
      <g opacity={g}><circle cx={p.x} cy={p.y} r={8} fill={p.c} /><circle cx={p.x} cy={p.y} r={br} fill="none" stroke={p.c} strokeOpacity={0.5} strokeWidth={1.4} />
        <Lb x={p.x + dx} y={p.y - 40} s={p.n} size={28} c={p.c} a={p.a} /></g>
      {t < bLand + 0.3 && [0, 0.5].map((k) => { const u = ((t - bH) * 0.9 + k + i * 0.17) % 1; if (t < bH) return null; return <circle key={k} cx={lerp(p.x, 960, u)} cy={lerp(p.y, 480, u)} r={4} fill={p.c} opacity={0.8 * (1 - u)} />; })}
      <g opacity={o}><Lb x={p.x + dx} y={p.y + 8} s={fmtN(p.v)} size={44} c="#fff" a={p.a} w={320} /></g></g>; })}
  </Svg>;
};

// ── b23 · a 24-h ring (a normal day) around a donut whose 4 arcs are the exact $/day shares; "$23B" slams on "twenty-three", "/ day" on "billion".
const USD = [
  { n: "Binance perp", s: SRC.usdPerDay.binancePerp, c: GOLD, dash: false },
  { n: "Binance spot", s: SRC.usdPerDay.binanceSpot, c: GOLD, dash: true },
  { n: "OKX", s: SRC.usdPerDay.okx, c: "#fff", dash: false },
  { n: "Bybit", s: SRC.usdPerDay.bybit, c: TEAL, dash: false },
];
const USUM = USD.reduce((a, u) => a + parseFloat(u.s.slice(1)), 0);
export const Usd23: React.FC<{ t: number; bNorm: number; bThese: number; b23: number; bBil: number }> = ({ t, bNorm, bThese, b23, bBil }) => {
  let acc = 0;
  return <Svg>
    <Clock24 x={700} y={470} r={320} t={t} e={rp(t, 0, 0.6, EIO)} labels={false} c={W(t >= bNorm ? 0.55 : 0.4)} />
    <circle cx={700} cy={470} r={205} fill="none" stroke={W(0.14)} strokeWidth={1.2} />
    <circle cx={700} cy={470} r={250} fill="none" stroke={W(0.35)} strokeWidth={3} strokeDasharray="2 10" strokeDashoffset={-t * 30} opacity={1 - rp(t, bThese, 0.8)} />
    <Stopwatch x={700} y={470} r={150} t={t} sp={1 / 24 * 6} o={0.35 * (1 - rp(t, b23 - 0.3, 0.3))} />
    {USD.map((u, i) => { const v = parseFloat(u.s.slice(1)); const a0 = (acc / USUM) * 360 + 1.5; acc += v; const a1 = (acc / USUM) * 360 - 1.5; const e = rp(t, bThese + i * 0.16, 0.5, EIO); const y = 330 + i * 92;
      return <g key={u.n}>
        {u.dash ? <path d={arcD(700, 470, 250, a0, a1)} fill="none" stroke={u.c} strokeWidth={3} strokeDasharray="4 6" pathLength={1} opacity={e} /> : <Glow d={arcD(700, 470, 250, a0, a1)} c={u.c} sw={3} e={e} />}
        <g opacity={Math.max(e, 0.6 * rp(t, 0.05 + i * 0.1, 0.4))}><line x1={1130} x2={1180} y1={y} y2={y} stroke={u.c} strokeWidth={3} strokeDasharray={u.dash ? "4 6" : undefined} />
          <Lb x={1200} y={y + 10} s={u.n} size={30} c={u.c} a="start" /></g>
        <g opacity={e}><Lb x={1740} y={y + 12} s={u.s} size={44} c="#fff" a="end" w={300} /></g>
        <circle cx={1155} cy={y} r={5} fill={u.c} opacity={0.5 + 0.5 * Math.sin(t * 4 + i)} />
      </g>; })}
    <g opacity={rp(t, b23, 0.25)} transform={`translate(700,500) scale(${pop(t, b23)})`}><Big x={0} y={0} s={SRC.total} size={120} c={POS} /></g>
    <g opacity={rp(t, bBil, 0.3)}><Lb x={700} y={562} s="/ day" size={36} c={W(0.8)} /><Lb x={1740} y={720} s="per day" size={28} c={W(0.5)} a="end" /></g>
    {t >= b23 && <Rings x={700} y={470} t={t} at={b23} c={POS} R={300} n={2} />}
  </Svg>;
};

// ── n300 / more · a Jun–Oct month strip: the 32-day window (17 Sep – 18 Oct) already there; "Jun – Aug 2026" on "june"; Binance perp GOLD line on "binance",
// OKX white line on "okx" (1 Jun – 15 Aug); "+300,756,402" counts from "another" and lands on "million" (holds 1.5 s).
const MX = (m: number, d: number, days: number) => 360 + 240 * (m + d / days);
export const Extra300: React.FC<{ t: number; bJune: number; bBin: number; bOkx: number; bAn: number; bMil: number }> = ({ t, bJune, bBin, bOkx, bAn, bMil }) => {
  const v = count(t, bAn, bMil - bAn, SRC.extra); const landed = t >= bMil; const xs = MX(3, 16, 30), xe = MX(4, 18, 31), x0 = MX(0, 0, 30), x1 = MX(2, 14, 31);
  return <Svg>
    <line x1={340} x2={1580} y1={400} y2={400} stroke={W(0.4)} strokeWidth={1.4} />
    {["Jun", "Jul", "Aug", "Sep", "Oct"].map((m, i) => <g key={m}><line x1={360 + i * 240} x2={360 + i * 240} y1={392} y2={412} stroke={W(0.5)} strokeWidth={1.4} /><Lb x={480 + i * 240} y={446} s={m} size={28} c={W(0.6)} /></g>)}
    <line x1={1560} x2={1560} y1={392} y2={412} stroke={W(0.5)} strokeWidth={1.4} />
    <Glow d={`M${xs},375 L${xe},375`} c={POS} sw={3} e={rp(t, 0, 0.5)} />
    <g opacity={rp(t, 0.2, 0.4)}><Lb x={(xs + xe) / 2} y={340} s={fmtN(SRC.trades32)} size={44} c={POS} w={360} /></g>
    {/* the 32-day ring shrinks into the strip (hand-off from "days"), then a scan cursor sweeps the months */}
    {(() => { const k = rp(t, 0, 0.8, EIO); return <g opacity={1 - k}><TickRing x={lerp(960, (xs + xe) / 2, k)} y={lerp(450, 375, k)} r={lerp(290, 40, k)} t={t} n={32} major={4} spin={20} c={POS} /></g>; })()}
    {(() => { const u = (t * 0.22) % 1; const x = lerp(340, 1580, u); return <g opacity={0.6}><line x1={x} x2={x} y1={230} y2={420} stroke={W(0.5)} strokeWidth={1.4} strokeDasharray="3 6" /><circle cx={x} cy={400} r={6} fill="#fff" /></g>; })()}
    <g opacity={rp(t, bJune, 0.35)}><rect x={x0} y={250} width={x1 - x0} height={130} fill="none" stroke={W(0.35)} strokeDasharray="3 7" /><Pill x={(x0 + x1) / 2} y={208} s={SRC.extraWindow} size={32} /></g>
    {t >= bBin && <Glow d={`M${x0},300 L${x1},300`} c={GOLD} sw={3} e={rp(t, bBin, 0.5, EIO)} />}
    <g opacity={rp(t, bBin, 0.3)}><Lb x={x0 - 16} y={309} s="Binance perp" size={28} c={GOLD} a="end" /></g>
    {t >= bOkx && <Glow d={`M${x0},340 L${x1},340`} c="#fff" sw={3} e={rp(t, bOkx, 0.5, EIO)} />}
    <g opacity={rp(t, bOkx, 0.3)}><Lb x={x0 - 16} y={349} s="OKX" size={28} c="#fff" a="end" /></g>
    <g opacity={rp(t, bAn - 0.1, 0.3)} transform={`translate(960,660) scale(${pop(t, bMil)})`}><Big x={0} y={0} s={`+${fmtN(v)}`} size={124} c={landed ? GOLD : "#fff"} /></g>
    <g opacity={rp(t, bMil, 0.3)}><Lb x={960} y={730} s="trades" size={32} c={W(0.75)} /></g>
    {landed && <Rings x={960} y={620} t={t} at={bMil} c={GOLD} R={380} n={3} />}
  </Svg>;
};

// ── free / terms · an open box (data falls in from 4 venue dots once "publish" is said) + "free" pill; an eye that closes on "nobody";
// then a dotted terms scroll nobody reads, "terms & conditions".
const EYE = (k: number) => `M1140,470 Q1300,${lerp(360, 470, k)} 1460,470 Q1300,580 1140,470`;
export const FreeTerms: React.FC<{ t: number; bFree: number; bPub: number; bNobody: number; bTerms: number }> = ({ t, bFree, bPub, bNobody, bTerms }) => {
  const close = rp(t, bNobody, 0.5, EIO); const eyeO = rp(t, 0.3, 0.4) * (1 - rp(t, bTerms - 0.1, 0.35)); const doc = rp(t, bTerms, 0.5, EIO);
  return <Svg>
    <Glow d="M560,470 L560,620 L840,620 L840,470 M560,470 L500,410 M840,470 L900,410" c="#fff" sw={2.2} e={rp(t, 0, 0.8, EIO)} />
    {/* the data inside the box: a shimmering bed of trade ticks (shape only) */}
    {Array.from({ length: 46 }, (_, i) => { const x = 576 + (i % 23) * 11.6, y = i < 23 ? 590 : 560; const h = 10 + 8 * Math.abs(Math.sin(i * 1.7)); return <line key={i} x1={x} x2={x} y1={y - h / 2} y2={y + h / 2} stroke={i % 5 ? "#fff" : GOLD} strokeOpacity={0.3 + 0.4 * Math.max(0, Math.sin(t * 3 + i))} strokeWidth={1.5} />; })}
    <g opacity={rp(t, 0, 0.35)} transform={`translate(700,140) scale(${pop(t, 0)})`}><Pill x={0} y={0} s={SRC.almost500} size={34} /></g>
    <TickRing x={1300} y={450} r={215} t={t} n={120} major={10} spin={-6} c={W(0.3)} e={rp(t, 0.1, 0.8, EIO)} />
    <Link t={t} at={0.4} x0={860} y0={440} x1={1080} y1={450} c={W(0.7)} bend={-0.2} n={3} />
    {[580, 660, 740, 820].map((x, i) => <g key={x}>
      <circle cx={x} cy={230} r={9} fill={[GOLD, GOLD, "#fff", TEAL][i]} opacity={0.4 + 0.6 * rp(t, bPub + i * 0.06, 0.3)} />
      <circle cx={x} cy={230} r={20} fill="none" stroke={W(0.3)} strokeWidth={1.2} />
      {t >= bPub && [0, 0.33, 0.66].map((k) => { const u = (t * 0.8 + k + i * 0.21) % 1; return <circle key={k} cx={x} cy={lerp(250, 590, u)} r={3} fill={POS} opacity={1 - u} />; })}
    </g>)}
    <g opacity={rp(t, bFree, 0.3)} transform={`translate(700,700) scale(${pop(t, bFree)})`}><Pill x={0} y={0} s="free" size={40} /></g>
    {t >= bFree && <Rings x={700} y={540} t={t} at={bFree} c={POS} R={260} n={2} />}
    <g opacity={eyeO}>
      <Glow d={EYE(close)} c="#fff" sw={2.2} />
      <circle cx={1300} cy={480} r={40} fill="none" stroke="#fff" strokeWidth={2} opacity={1 - close} />
      <circle cx={1300} cy={480} r={12} fill="#fff" opacity={1 - close} />
      {[-60, -20, 20, 60].map((dx) => <line key={dx} x1={1300 + dx} x2={1300 + dx * 1.3} y1={480 + 14} y2={480 + 46} stroke={W(0.6)} strokeWidth={1.6} opacity={close} />)}
    </g>
    <g opacity={doc}>
      <rect x={1180} y={240} width={240} height={420} rx={10} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={1.8} />
      <defs><clipPath id="hft2-doc"><rect x={1190} y={250} width={220} height={400} /></clipPath></defs>
      <g clipPath="url(#hft2-doc)">{Array.from({ length: 26 }, (_, i) => { const y = 270 + ((i * 28 - t * 40) % 728 + 728) % 728; return <line key={i} x1={1205} x2={1205 + (i % 4 === 3 ? 120 : 190)} y1={y} y2={y} stroke={W(0.45)} strokeWidth={2} strokeDasharray="0 7" strokeLinecap="round" />; })}</g>
      <Lb x={1300} y={720} s="terms & conditions" size={30} c={W(0.8)} />
    </g>
  </Svg>;
};

// ── idea … ms · two price lines (Binance GOLD, OKX white) braided along time; 2 faint other venues on "many"; the difference springs (rungs) pull tight on
// "can't stay different" (the gap → 0); on "but" the white line slides a few ms behind; bracket "a few ms" on "few".
const NB = 300; const BX = (i: number) => 160 + (1480 * i) / NB;
const BL = (() => { const R = rng(48); let w = 0; return Array.from({ length: NB + 1 }, (_, i) => { w = w * 0.96 + (R() - 0.5) * 9; return 470 - 90 * Math.sin(i * 0.027) - 40 * Math.sin(i * 0.071 + 1) + w; }); })();
const BD = (seed: number) => { const R = rng(seed); let w = 0; return Array.from({ length: NB + 1 }, (_, i) => { w = w * 0.93 + (R() - 0.5) * 14; return 42 * Math.sin(i * 0.05 + seed) + w; }); };
const D1 = BD(7), D2 = BD(13), D3 = BD(29);
const at = (arr: number[], x: number) => { const i = Math.max(0, Math.min(NB, Math.floor(x))), j = Math.min(NB, i + 1), u = c01(x - i); return lerp(arr[i], arr[j], u); };
export const Braid: React.FC<{ t: number; bIdea: number; bMany: number; bGap: number; bDiff: number; bBut: number; bFew: number }> = ({ t, bIdea, bMany, bGap, bDiff, bBut, bFew }) => {
  const e = rp(t, 0, 0.55, EIO); const k = 1 - rp(t, bGap + 0.2, bDiff - bGap + 0.4, EIO); const lag = 14 * rp(t, bBut, bFew - bBut + 0.1, EIO);
  const F = (d: number[], kk: number, lg: number) => path(Array.from({ length: NB + 1 }, (_, i) => [BX(i), at(BL, i - lg) + at(d, i) * kk] as const));
  const ib = 150; const yb = Math.min(BL[ib], at(BL, ib - lag)) - 70;
  return <Svg>
    {[0, 1, 2, 3, 4].map((g) => <line key={g} x1={160} x2={1640} y1={250 + g * 110} y2={250 + g * 110} stroke={W(0.18)} strokeDasharray="2 10" />)}
    <g opacity={rp(t, bMany, 0.5) * 0.5}><Glow d={F(D2, 0.8 * k + 0.08, lag * 0.6)} c={W(0.5)} sw={1.4} e={e} /><Glow d={F(D3, 0.9 * k + 0.08, lag * 1.4)} c={W(0.5)} sw={1.4} e={e} /></g>
    {k > 0.02 && t >= bGap && Array.from({ length: 30 }, (_, j) => { const i = 5 + j * 10; const y1 = BL[i], y2 = BL[i] + D1[i] * k; return <line key={j} x1={BX(i)} x2={BX(i)} y1={y1} y2={y2} stroke={POS} strokeOpacity={0.5 * rp(t, bGap, 0.4)} strokeWidth={1.4} />; })}
    {e >= 1 && (() => { const i = (t * 38) % NB; const x = BX(i), yg = at(BL, i), yw = at(BL, i - lag) + at(D1, i) * k;
      return <g><line x1={x} x2={x} y1={230} y2={720} stroke={W(0.3)} strokeWidth={1.2} strokeDasharray="3 6" />
        <circle cx={x} cy={yg} r={14} fill="none" stroke={GOLD} strokeWidth={1.6} /><circle cx={x} cy={yg} r={5} fill={GOLD} />
        <circle cx={x} cy={yw} r={14} fill="none" stroke="#fff" strokeWidth={1.6} /><circle cx={x} cy={yw} r={5} fill="#fff" />
        <line x1={x} x2={x} y1={yg} y2={yw} stroke={POS} strokeWidth={2.4} /></g>; })()}
    <Stopwatch x={1760} y={200} r={60} t={t} sp={t >= bBut ? 2.4 : 0.6} o={0.55} />
    <Glow d={path(BL.map((y, i) => [BX(i), y] as const))} c={GOLD} sw={2.6} e={e} />
    <Glow d={F(D1, k, lag)} c="#fff" sw={2.2} e={e} />
    <g opacity={c01((e - 0.85) * 6)}><Lb x={1660} y={BL[NB] + 10} s="Binance" size={30} c={GOLD} a="start" /><Lb x={1660} y={BL[NB] + 50} s="OKX" size={30} c="#fff" a="start" /></g>
    {t >= bBut && <g opacity={rp(t, bFew, 0.3)}>
      {dr(`M${BX(ib)},${yb + 14} L${BX(ib)},${yb} L${BX(ib + lag)},${yb} L${BX(ib + lag)},${yb + 14}`, rp(t, bFew, 0.4), NEG, 2.4)}
      <Lb x={BX(ib + lag / 2)} y={yb - 22} s="a few ms" size={46} c={NEG} /></g>}
    {t >= bDiff && k < 0.2 && <Pulse x={960} y={470} t={t} at={bDiff + 0.4} c={POS} R={300} n={2} />}
  </Svg>;
};

// ── jump … old · POP: StepPair appears at 0; a GOLD "big order" arrow hits on "hits"; Binance jumps on "jumps" (pulse); OKX follows on "follow";
// "Δt" coral bracket on "instant"; window pill + pulse on "gap"; a mint runner on "fastest"; buy dot "buy OKX" on "buys"; dashed old-price line on "old".
export const Jump: React.FC<{ t: number; bHits: number; bJumps: number; bFollow: number; bInst: number; bGap: number; bFast: number; bBuys: number; bOld: number }> =
  ({ t, bHits, bJumps, bFollow, bInst, bGap, bFast, bBuys, bOld }) => {
  const e = t < bJumps ? lerp(0, 0.40, rp(t, 0, bJumps, EIO)) : t < bInst ? lerp(0.40, 0.575, rp(t, bJumps, bFollow - bJumps + 0.2, EIO)) : lerp(0.575, 1, rp(t, bInst, 1.4, EIO));
  const xj = 826, xf = 996, ya = 596; const run = rp(t, bFast, 0.6, EIO);
  return <Svg>
    <Rings x={960} y={470} t={t} at={0} c="#fff" R={300} n={2} />
    <StepPair x={960} y={470} w={1200} h={240} t={t} e={e} lag={170} />
    {/* Binance order book (thin rungs, shape only): asks coral above, bids mint below, GOLD mid; the big order eats the asks on "hits" */}
    <g opacity={0.75}>{Array.from({ length: 10 }, (_, i) => { const up = i < 5; const y = 330 + i * 30 + (up ? 0 : 20); const eaten = up && t >= bHits && 4 - i < 5 * rp(t, bHits, 0.8);
      const L = 60 + 70 * Math.abs(Math.sin(i * 2.3 + t * (0.6 + i * 0.05)));
      return <line key={i} x1={300 - L} x2={300} y1={y} y2={y} stroke={up ? NEG : POS} strokeOpacity={eaten ? 0.15 : 0.8} strokeWidth={2.2} strokeLinecap="round" />; })}
      <line x1={140} x2={320} y1={lerp(470, 330, rp(t, bJumps, 0.5, EIO))} y2={lerp(470, 330, rp(t, bJumps, 0.5, EIO))} stroke={GOLD} strokeWidth={2.6} /></g>
    <Stopwatch x={1660} y={190} r={64} t={t} sp={t >= bInst ? 2.2 : 0.7} o={0.6} />
    <g opacity={0.4 * (1 - rp(t, bHits - 0.3, 0.3))}><path d={`M${xj},150 L${xj},320 M${xj - 16},298 L${xj},322 L${xj + 16},298`} fill="none" stroke={GOLD} strokeWidth={2} strokeDasharray="4 6" /></g>
    <g opacity={rp(t, bHits - 0.3, 0.3) * (1 - 0.6 * rp(t, bJumps + 0.6, 0.4))}>
      <Glow d={`M${xj},150 L${xj},320 M${xj - 16},298 L${xj},322 L${xj + 16},298`} c={GOLD} sw={2.6} e={rp(t, bHits - 0.3, 0.35, EIO)} />
      <Lb x={xj} y={128} s="big order" size={30} c={GOLD} />
    </g>
    <Pulse x={xj} y={470} t={t} at={bJumps} c={GOLD} R={320} />
    {t >= bFollow && <Pulse x={xf} y={470} t={t} at={bFollow} c="#fff" R={240} n={2} />}
    <g opacity={rp(t, bInst, 0.3)}>{dr(`M${xj},226 L${xj},210 L${xf},210 L${xf},226`, rp(t, bInst, 0.4), NEG, 2.4)}<Lb x={(xj + xf) / 2} y={192} s="Δt" size={46} c={NEG} /></g>
    {t >= bGap && <Pulse x={(xj + xf) / 2} y={470} t={t} at={bGap} c={POS} R={260} />}
    <g opacity={rp(t, bGap, 0.3)} transform={`translate(${(xj + xf) / 2},760) scale(${pop(t, bGap)})`}><Pill x={0} y={0} s="window" size={34} bg={POS} /></g>
    {t >= bFast && <g><line x1={360} x2={lerp(360, 900, run)} y1={650} y2={650} stroke={POS} strokeWidth={2.4} strokeLinecap="round" /><circle cx={lerp(360, 900, run)} cy={650} r={8} fill={POS} /></g>}
    {t >= bOld && <line x1={360} x2={lerp(360, 1300, rp(t, bOld, 0.5, EIO))} y1={ya} y2={ya} stroke={W(0.7)} strokeWidth={1.6} strokeDasharray="6 8" />}
    <g opacity={rp(t, bOld + 0.2, 0.3)}><Lb x={1240} y={572} s="old price" size={30} c={W(0.85)} /></g>
    <g opacity={rp(t, bBuys, 0.3)}><circle cx={900} cy={ya} r={22} fill="none" stroke={POS} strokeWidth={1.6} /><circle cx={900} cy={ya} r={9} fill={POS} />
      <g transform={`translate(900,520) scale(${pop(t, bBuys)})`}><Pill x={0} y={0} s="buy OKX" size={30} /></g></g>
  </Svg>;
};

// ── future / read · two screens. Right (OKX): a dashed forecast fan on "predict", struck coral on "anything". On "read" a GOLD packet arcs from Binance's
// screen (already jumped) to OKX's; on "future" the white dashed future step appears there (a copy of Binance's step); screens light on "screen".
const FAN = [360, 430, 500, 570, 610].map((y) => `M1330,560 L1600,${y}`);
export const ReadFuture: React.FC<{ t: number; bPred: number; bAny: number; bRead: number; bFut: number; bScr: number }> = ({ t, bPred, bAny, bRead, bFut, bScr }) => {
  const fan = rp(t, bPred, 0.4) * (1 - rp(t, bRead - 0.3, 0.4)); const u = rp(t, bRead, 1.0, EIO); const qx = (1 - u) ** 2 * 580 + 2 * (1 - u) * u * 960 + u * u * 1340, qy = (1 - u) ** 2 * 300 + 2 * (1 - u) * u * 80 + u * u * 300;
  const lit = rp(t, bScr, 0.4);
  return <Svg>
    {[[300, GOLD], [1060, "#fff"]].map(([x, c]) => <rect key={x as number} x={x as number} y={260} width={560} height={380} rx={16} fill="none" stroke={c as string} strokeOpacity={0.45 + 0.5 * lit} strokeWidth={1.6 + lit} />)}
    <Glow d="M340,560 L560,560 C570,560 566,360 582,360 L820,360" c={GOLD} sw={2.6} e={rp(t, 0, 0.7, EIO)} />
    {/* Δt carried from the jump: the gap between the two screens */}
    <g opacity={rp(t, 0, 0.4)}>{dr("M880,470 L1040,470 M896,456 L880,470 L896,484 M1024,456 L1040,470 L1024,484", 1, NEG, 2.4)}<Lb x={960} y={440} s="Δt" size={50} c={NEG} /></g>
    {(() => { const u = (t * 0.35) % 1; return <g opacity={0.55}>{[300, 1060].map((x0) => <line key={x0} x1={x0 + 560 * u} x2={x0 + 560 * u} y1={272} y2={628} stroke={W(0.5)} strokeWidth={1.2} strokeDasharray="3 6" />)}</g>; })()}
    <Stopwatch x={300} y={200} r={44} t={t} sp={0.8} o={0.6} c={GOLD} />
    <Stopwatch x={1620} y={200} r={44} t={t} sp={0.8} o={0.6} ph={t * 0.8 - 0.08} />
    <Glow d="M1100,566 L1330,566" c="#fff" sw={2.4} e={rp(t, 0, 0.6, EIO)} />
    <line x1={1330} x2={1330} y1={280} y2={620} stroke={W(0.35)} strokeDasharray="3 7" />
    <g opacity={fan}>{FAN.map((d, i) => <path key={i} d={d} fill="none" stroke={W(0.45)} strokeWidth={1.6} strokeDasharray="5 8" />)}
      <Strike x0={1360} y0={620} x1={1590} y1={330} e={rp(t, bAny, 0.3, EIO)} sw={5} /></g>
    {t >= bRead && <g><path d="M580,300 Q960,80 1340,300" fill="none" stroke={GOLD} strokeOpacity={0.4} strokeWidth={1.6} strokeDasharray="3 8" />
      {u < 1 && <g><circle cx={qx} cy={qy} r={16} fill={GOLD} fillOpacity={0.18} /><circle cx={qx} cy={qy} r={7} fill="#fff" /></g>}</g>}
    {t >= bFut && <g opacity={rp(t, bFut, 0.3)}>
      {dr("M1330,566 L1380,566 C1390,566 1386,366 1402,366 L1600,366", rp(t, bFut, 0.6, EIO), "#fff", 2.4, { strokeDasharray: "8 8", pathLength: undefined })}
      <Lb x={1500} y={330} s="future" size={32} c="#fff" /></g>}
    {t >= bFut && <Rings x={1400} y={466} t={t} at={bFut} c="#fff" R={200} n={2} />}
    <Lb x={580} y={690} s="Binance" size={32} c={GOLD} />
    <g transform={`translate(1340,694) scale(${pop(t, bScr)})`}><Pill x={0} y={0} s="OKX" size={32} /></g>
  </Svg>;
};

// ── road · the 5-test ladder intro (rings light on t1…t5) + "5 tests" pill.
export const LadderIntro: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => <>
  <Svg><TickRing x={600} y={500} r={380} t={t} n={150} major={30} c={W(0.22)} e={rp(t, 0, 1.0, EIO)} spin={3} />
    {[0, 1, 2, 3, 4].map((i) => <circle key={`r${i}`} cx={600} cy={500} r={70 + i * 66} fill="none" stroke={W(0.6)} strokeWidth={2} strokeDasharray="3 6" opacity={rp(t, 0.05 + i * 0.1, 0.4) * (t >= (beats[i] ?? 1e9) ? 0 : 1)} />)}
    {[0, 1, 2, 3, 4].map((i) => { const y = 250 + i * 120 + 22; const a = rp(t, 0.1 + i * 0.12, 0.5, EIO); const done = t >= (beats[i] ?? 1e9);
      return <g key={i} opacity={done ? 0.3 : 0.75}><line x1={1050} x2={lerp(1050, 1780, a)} y1={y} y2={y} stroke={W(0.55)} strokeWidth={1.6} strokeDasharray="2 7" />
        <circle cx={1020} cy={y - 34} r={13} fill="none" stroke={W(0.55)} strokeWidth={1.6} opacity={a} /></g>; })}
    <Stopwatch x={1700} y={110} r={44} t={t} sp={0.5} o={0.5} /></Svg>
  <Ladder t={t} beats={beats} />
  <Svg><g opacity={rp(t, 0.05, 0.35)} transform={`translate(600,96) scale(${pop(t, 0.05)})`}><Pill x={0} y={0} s="5 tests" size={34} /></g></Svg>
</>;

// ── lq · RISER: test 1 lit (ring pulses) + a small "?" low right.
export const LadderQ: React.FC<{ t: number; bQ: number }> = ({ t, bQ }) => <>
  <Ladder t={t} step={1} />
  <Svg><QMark t={t} at={bQ} x={1750} y={840} size={130} fs={false} /></Svg>
</>;

void Rays; void C; void EZ;
