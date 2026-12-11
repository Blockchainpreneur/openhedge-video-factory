// KNEW v1 · 02_setup — the montage (Hayek 1945 · Snowberg/Wolfers/Zitzewitz 2007 · Fed working paper 2026 · Mitts/Ofir 2026), how Polymarket works
// (YES/NO → 70¢ = 70 %), it never closes (WeekDial), the three datasets (20 Fed meetings · $3.5B · election night 2024 · 154 war & peace markets),
// one-minute futures (6 pills around the CME logo), who moves first (Race, unfinished), the 5-round ladder intro.
// Printed numbers: EXT.* (1945, 2007, 2004, +1.6%, 2026, 69.9%, $143M) and SRC.data / narration (70¢ / 30¢ / 70%, $1, $0, 20, $3.5B, 2024, 154, 1-min).
// The 70¢ example is a generic, unnamed question (never under the Iran market). No counts drawn for "perfect record" or "flagged traders".
import React from "react";
import { Svg, Lb, Big, Pill, Glow, W, rp, lerp, c01, rng, EZ, EIO, GOLD, POS, NEG, C, display, Link, Pulse, TickRing, WeekDial, Thermo, YesNo, Race, count, Fly, arc, pct } from "../motifs";
import { QMark, Ladder } from "../story";
import { Rings } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { LogoAt } from "../../gpt2/media";
import { EXT, SRC } from "../data";
import { Pop, drift, Halo, back } from "./01";

/** Thin-line paper card (the artifact): corner ticks, monogram rings (or room for a logo), two lines (≤ 10 words each). Layers: frame, line 1, line 2. */
export const Card: React.FC<{ t: number; at?: number; x?: number; y?: number; w?: number; l1: string; l2: string; mono?: string[]; logo?: boolean; o?: number; monoAt?: number }> =
  ({ t, at = 0, x = 960, y = 250, w = 1460, l1, l2, mono = [], logo = false, o = 1, monoAt }) => {
  const h = 210; const x0 = x - w / 2, y0 = y - h / 2; const e = rp(t, at, 0.6, EIO); const sy = back(t, at, 0.5);
  const tx = x0 + (logo ? 250 : mono.length ? 70 + mono.length * 92 + 20 : 60);
  const D = `M${x0 + 24},${y0} H${x0 + w - 24} Q${x0 + w},${y0} ${x0 + w},${y0 + 24} V${y0 + h - 24} Q${x0 + w},${y0 + h} ${x0 + w - 24},${y0 + h} H${x0 + 24} Q${x0},${y0 + h} ${x0},${y0 + h - 24} V${y0 + 24} Q${x0},${y0} ${x0 + 24},${y0} Z`;
  return <g opacity={o} transform={`translate(${x},${y + drift(t, 0, 3)}) scale(${Math.max(0.001, sy)}) translate(${-x},${-y})`}>
    <path d={D} fill="rgba(4,9,13,0.55)" stroke="none" opacity={e} />
    <Glow d={D} c="#fff" sw={1.6} e={e} o={0.8} />
    {[[x0, y0, 1, 1], [x0 + w, y0, -1, 1], [x0, y0 + h, 1, -1], [x0 + w, y0 + h, -1, -1]].map(([cx, cy, sx, sy2], i) => <path key={i} d={`M${cx + sx * 10},${cy + sy2 * 44} V${cy + sy2 * 10} H${cx + sx * 44}`} fill="none" stroke={C.peach} strokeWidth={2.4} opacity={rp(t, at + 0.1, 0.3)} />)}
    {mono.map((m, i) => { const k = back(t, (monoAt ?? at + 0.1) + i * 0.12, 0.45); const cx = x0 + 90 + i * 92; return k > 0 ? <g key={m + i} transform={`translate(${cx},${y}) scale(${k})`}>
      <circle r={40} fill="rgba(4,9,13,0.6)" stroke={C.peach} strokeWidth={2} /><circle r={48 + 3 * Math.sin(t * 2 + i)} fill="none" stroke={C.peach} strokeOpacity={0.3} strokeWidth={1.2} />
      <text y={12} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={34} fontWeight={400}>{m}</text></g> : null; })}
    <text x={tx + (1 - rp(t, at + 0.15, 0.4, EZ)) * 40} y={y - 14} fill="#fff" fontFamily={display} fontSize={42} fontWeight={400} opacity={rp(t, at + 0.15, 0.3)}>{l1}</text>
    <text x={tx + (1 - rp(t, at + 0.3, 0.4, EZ)) * 40} y={y + 48} fill={W(0.72)} fontFamily={display} fontSize={34} fontWeight={300} fontStyle="italic" opacity={rp(t, at + 0.3, 0.3)}>{l2}</text>
  </g>;
};

/** Polymarket white pill + futures gold pill. */
const PM = (p: { x: number; y: number; t: number; at: number; size?: number }) => <Pop x={p.x} y={p.y} t={p.t} at={p.at}><Pill x={p.x} y={p.y} s="Polymarket" size={p.size ?? 40} /></Pop>;
const FU = (p: { x: number; y: number; t: number; at: number; s?: string; size?: number }) => <Pop x={p.x} y={p.y} t={p.t} at={p.at}><Pill x={p.x} y={p.y} s={p.s ?? "futures"} bg={GOLD} size={p.size ?? 40} /></Pop>;

/** idle particle drift (neutral dots, layout only). */
const Dust: React.FC<{ t: number; n?: number; seed?: number; o?: number }> = ({ t, n = 40, seed = 7, o = 0.35 }) => { const R = rng(seed); const P = Array.from({ length: n }, () => [R() * 1920, R() * 1000, 0.5 + R()] as const);
  return <g opacity={o}>{P.map(([x, y, s], i) => <circle key={i} cx={(x + t * 14 * s) % 1920} cy={y + 8 * Math.sin(t * s + i)} r={1.6 * s} fill="#fff" opacity={0.3 + 0.3 * Math.sin(t * 2 + i)} />)}</g>; };

// ── ctx · "This fight is older than crypto": Polymarket vs futures, packets both ways, "?" spark.  b = [older, crypto]
export const S0Fight: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => <Svg>
  <Dust t={t} />
  <TickRing x={960} y={470} r={300} t={t} n={120} major={10} c={W(0.3)} e={rp(t, 0, 0.8)} />
  <PM x={560} y={470} t={t} at={0} size={48} />
  <FU x={1360} y={470} t={t} at={0.25} size={48} />
  <Link x1={760} y1={450} x2={1180} y2={450} t={t} at={0.3} d={0.4} c={POS} bend={-0.15} />
  <Link x1={1180} y1={490} x2={760} y2={490} t={t} at={0.45} d={0.4} c={GOLD} bend={-0.15} />
  <Pop x={960} y={470} t={t} at={b[0]}><QMark t={t} at={b[0]} x={960} y={470} size={170} fs={false} /></Pop>
  <Pop x={960} y={760} t={t} at={b[1] - 0.1}><Pill x={960} y={760} s="older than crypto" size={40} /></Pop>
</Svg>;

// ── hayek · LAYERS: card (frame → name → title), "1945" pops on "forty-five", monogram on "Hayek", the lattice of prices lights + packets on "prices",
// quote pill on "mechanism", packets speed up on "information".  b = [fortyfive, hayek, prices, mechanism, information]
const LAT = Array.from({ length: 15 }, (_, i) => [360 + (i % 5) * 230 + ((Math.floor(i / 5) % 2) * 115), 470 + Math.floor(i / 5) * 120] as const);
export const S1Hayek: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const lit = rp(t, b[2] - 0.1, 0.8); const sp = t > b[4] ? 1.6 : 0.8;
  const E: [number, number][] = []; LAT.forEach((p, i) => LAT.forEach((q, j) => { if (j > i && Math.hypot(p[0] - q[0], p[1] - q[1]) < 260) E.push([i, j]); }));
  return <Svg>
    <Dust t={t} seed={3} />
    <Card t={t} l1={`${EXT.hayek.who} · ${EXT.hayek.year}`} l2={EXT.hayek.title} mono={["FH"]} monoAt={b[1]} />
    <g opacity={0.35 + 0.65 * lit}>
      {E.map(([i, j], k) => { const p = LAT[i], q = LAT[j]; const ph = ((t * sp + k * 0.37) % 1); return <g key={k}>
        <line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={W(0.25)} strokeWidth={1.2} opacity={rp(t, 0.2 + k * 0.02, 0.3)} />
        {lit > 0.2 && <circle cx={lerp(p[0], q[0], ph)} cy={lerp(p[1], q[1], ph)} r={4} fill={POS} opacity={lit} />}</g>; })}
      {LAT.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={9 + 2 * Math.sin(t * 3 + i)} fill={lit > 0.5 ? POS : W(0.6)} opacity={rp(t, 0.1 + i * 0.03, 0.3)} />)}
    </g>
    <Pop x={1640} y={560} t={t} at={b[0] - 0.05} d={0.5}><Big x={1640} y={610} s={`${EXT.hayek.year}`} size={150} c={C.peach} /></Pop>
    <Pop x={1640} y={700} t={t} at={b[2] - 0.05}><Pill x={1640} y={700} s="prices = signals" size={34} /></Pop>
    <Pop x={960} y={860} t={t} at={b[3] - 0.05}><Pill x={960} y={860} s={`“${EXT.hayek.quote}”`} size={36} /></Pop>
  </Svg>;
};

// ── sw · LAYERS: card + S·W·Z monograms on "three", "Election night 2004" pill, Race: betting market vs S&P futures (they arrive together — their tie study).
// b = [seven, three, election, betting, futures]
export const S2Snow: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => <Svg>
  <Dust t={t} seed={5} />
  <Card t={t} l1={`${EXT.sw.who} · ${EXT.sw.year}`} l2={EXT.sw.journal} mono={["S", "W", "Z"]} monoAt={b[1]} />
  <Pop x={960} y={460} t={t} at={b[2] - 0.05}><Pill x={960} y={460} s={EXT.sw.night} size={40} /></Pop>
  <g opacity={rp(t, b[3] - 0.1, 0.3)}><Race t={Math.max(0, t - b[3] + 0.1)} fa={b[4] - b[3] + 0.3} fb={b[4] - b[3] + 0.3} x0={760} x1={1560} y={600} gapY={170} la="betting market" lb="S&P futures" /></g>
</Svg>;

// ── s16 · "Their estimate: S&P 500 worth +1.6% more under Bush": the race (dim, above) hands "+1.6%" (Fly) into the hero counter landing on "six".
// b = [estimate, hundred, one, six, bush]
export const S3Plus: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const v = count(t, b[2] - 0.1, b[3] - b[2] + 0.1, EXT.sw.sp);
  return <Svg>
    <Dust t={t} seed={9} />
    <g opacity={0.4}><Race t={t + 9} fa={1} fb={1} x0={760} x1={1400} y={180} gapY={110} la="betting" lb="futures" /></g>
    <Pop x={960} y={420} t={t} at={b[0] - 0.05}><Lb x={960} y={430} s="their estimate" size={36} c={W(0.8)} /></Pop>
    <Link x1={1400} y1={240} x2={1100} y2={520} t={t} at={b[1] - 0.2} d={0.5} c={POS} bend={0.15} />
    <Pop x={960} y={600} t={t} at={b[2] - 0.15} d={0.5}><Big x={960} y={670} s={`+${v.toFixed(1)}%`} size={200} c={POS} /></Pop>
    {t >= b[3] && <Halo x={960} y={600} t={t} at={b[3]} c={POS} r0={220} R={160} />}
    <Pop x={960} y={800} t={t} at={b[1] - 0.05}><Pill x={960} y={800} s={t >= b[4] - 0.05 ? "S&P 500 under Bush" : "S&P 500"} size={40} /></Pop>
  </Svg>;
};

// ── fedp · LAYERS: federal-reserve logo + card; "Kalshi" white pill ↔ "Polymarket" pill ("rival"); a big check ring + "perfect record · day before FOMC" (no count).
// b = [federal, kalshi, polymarket, rival, perfect, meetings]
export const S4Fed: React.FC<{ t: number; b: [number, number, number, number, number, number] }> = ({ t, b }) => {
  const ck = back(t, b[4] - 0.05, 0.5);
  return <><Svg>
    <Dust t={t} seed={11} />
    <Card t={t} l1={`${EXT.fed.venue} · ${EXT.fed.year}`} l2={EXT.fed.title} logo />
    <Pop x={620} y={510} t={t} at={b[1] - 0.05}><Pill x={620} y={510 + drift(t, 0, 4)} s="Kalshi" size={44} /></Pop>
    <PM x={1300} y={510} t={t} at={b[2] - 0.05} size={44} />
    <Link x1={740} y1={510} x2={1150} y2={510} t={t} at={b[3] - 0.15} d={0.4} c={W(0.7)} />
    <Pop x={945} y={470} t={t} at={b[3] - 0.05}><Lb x={945} y={480} s="rival" size={30} c={W(0.75)} /></Pop>
    {ck > 0 && <g transform={`translate(960,690) scale(${ck})`}>
      <circle r={78} fill="rgba(4,9,13,0.5)" stroke={POS} strokeWidth={3} /><circle r={94 + 4 * Math.sin(t * 3)} fill="none" stroke={POS} strokeOpacity={0.3} strokeWidth={1.4} />
      <path d="M-32,2 L-8,26 L36,-24" fill="none" stroke={POS} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></g>}
    {t >= b[4] && <Pulse x={960} y={690} t={t} at={b[4]} c={POS} R={260} n={3} />}
    <Link x1={620} y1={560} x2={880} y2={680} t={t} at={b[4]} d={0.4} c={POS} bend={0.1} />
    <Pop x={960} y={850} t={t} at={b[5] - 0.6}><Pill x={960} y={850} s={EXT.fed.claim} size={36} /></Pop>
  </Svg><LogoAt slug="federal-reserve" t={t} at={0.1} x={355} y={250} h={110} /></>;
};

// ── mo · LAYERS: card (Mitts · Ofir), "flagged traders" pill on "flagged" (neutral wallet cloud, a dashed flag ring, no count), the 69.9% ring lands on "nine".
// b = [harvard, flagged, polymarket, sixtynine, nine, win]
export const S5Mo: React.FC<{ t: number; b: [number, number, number, number, number, number] }> = ({ t, b }) => {
  const f = count(t, b[3] - 0.1, b[4] - b[3] + 0.1, EXT.mo.win); const R = rng(77);
  const dots = Array.from({ length: 70 }, () => [380 + R() * 420, 480 + R() * 300, R()] as const);
  return <Svg>
    <Dust t={t} seed={13} />
    <Card t={t} l1={`${EXT.mo.who} · ${EXT.mo.venue} · Mar 2026`} l2={EXT.mo.title} mono={["M", "O"]} />
    <g opacity={rp(t, b[0], 0.5)}>{dots.map(([x, y, s], i) => <circle key={i} cx={x + drift(t, i, 5)} cy={y + drift(t, i * 2, 4)} r={3 + 2 * s} fill={W(0.5)} />)}</g>
    <ellipse cx={590} cy={630} rx={250} ry={190} fill="none" stroke={NEG} strokeWidth={2.4} strokeDasharray="10 10" strokeDashoffset={-t * 30} opacity={rp(t, b[1] - 0.05, 0.4)} />
    <Pop x={590} y={860} t={t} at={b[1] - 0.05}><Pill x={590} y={860} s="flagged traders" bg={NEG} size={38} /></Pop>
    <PM x={590} y={420} t={t} at={b[2] - 0.05} size={34} />
    <Link x1={840} y1={630} x2={1110} y2={630} t={t} at={b[3] - 0.3} d={0.4} c={W(0.7)} />
    <g opacity={rp(t, b[3] - 0.2, 0.3)}>
      <TickRing x={1340} y={620} r={200} t={t} n={100} major={10} c={W(0.35)} />
      <path d={arc(1340, 620, 175, 0, Math.max(0.001, f / 100))} fill="none" stroke={POS} strokeWidth={10} strokeLinecap="round" />
      <path d={arc(1340, 620, 175, 0, Math.max(0.001, f / 100))} fill="none" stroke={POS} strokeOpacity={0.15} strokeWidth={26} />
      <Big x={1340} y={655} s={`${f.toFixed(1)}%`} size={100} c={POS} />
    </g>
    {t >= b[4] && <Halo x={1340} y={620} t={t} at={b[4]} c={POS} r0={220} R={140} />}
    <Pop x={1340} y={720} t={t} at={b[5] - 0.05}><Pill x={1340} y={720} s="win rate" size={34} /></Pop>
  </Svg>;
};

// ── m143 · ROLL 1.40 s: "$143M" counts from the cue, lands, holds; "anomalous profit"; the 69.9% ring stays (dim) and hands over (Link).  b = [anomalous]
export const S6Profit: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const v = Math.round(count(t, 0, 1.4, EXT.mo.profit));
  return <Svg>
    <Dust t={t} seed={13} />
    <g opacity={0.4}><TickRing x={360} y={520} r={150} t={t} n={100} major={10} c={W(0.35)} />
      <path d={arc(360, 520, 130, 0, EXT.mo.win / 100)} fill="none" stroke={POS} strokeWidth={8} strokeLinecap="round" />
      <Big x={360} y={545} s={pct(EXT.mo.win)} size={64} c={POS} /></g>
    <Link x1={540} y1={520} x2={760} y2={520} t={t} at={0} d={0.4} c={NEG} />
    <Lb x={1200} y={370} s="about" size={36} c={W(0.7)} />
    <Pop x={1200} y={500} t={t} at={0} d={0.4}><Big x={1200} y={570} s={`$${v}M`} size={200} c={NEG} /></Pop>
    {t >= 1.4 && <Halo x={1200} y={500} t={t} at={1.4} c={NEG} r0={260} R={160} />}
    <Pop x={1200} y={700} t={t} at={b[0] - 0.05}><Pill x={1200} y={700} s="anomalous profit" bg={NEG} size={40} /></Pop>
  </Svg>;
};

// ── stake · the four cards fly in and collapse into the Polymarket pill ("know first"), a link to the futures pill ("trade on it") and a "?".
// b = [know, trade]
export const S7Stake: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const m = rp(t, 0, 0.9, EIO); const yrs = [`${EXT.hayek.year}`, `${EXT.sw.year}`, `${EXT.fed.year}`, `${EXT.fed.year}`];
  const from = [[300, 180], [1620, 180], [300, 860], [1620, 860]];
  return <Svg>
    <Dust t={t} seed={17} />
    {from.map(([x, y], i) => { const cx = lerp(x, 600, m), cy = lerp(y, 520, m); const s = lerp(1, 0.2, m); return <g key={i} opacity={1 - rp(t, 0.8, 0.2)} transform={`translate(${cx},${cy}) scale(${s})`}>
      <rect x={-140} y={-60} width={280} height={120} rx={16} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={2} /><text y={14} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={44}>{yrs[i]}</text></g>; })}
    <PM x={600} y={520} t={t} at={0.85} size={48} />
    {t >= 0.85 && <Pulse x={600} y={520} t={t} at={0.85} c={POS} R={240} n={2} />}
    <Pop x={600} y={620} t={t} at={b[0] - 0.05}><Lb x={600} y={630} s="know first?" size={40} c={POS} /></Pop>
    <Link x1={800} y1={520} x2={1150} y2={520} t={t} at={b[1] - 0.4} d={0.4} c={W(0.8)} />
    <FU x={1340} y={520} t={t} at={b[1] - 0.1} size={48} />
    <Pop x={1340} y={620} t={t} at={b[1]}><Lb x={1340} y={630} s="trade on it" size={40} c={GOLD} /></Pop>
    <QMark t={t} at={b[1] + 0.2} x={975} y={330} size={170} fs={false} />
  </Svg>;
};

// ── how · TRANSITION: ring wipe + Polymarket pill + a breathing ring ("in one breath").  b = [breath]
export const S8How: React.FC<{ t: number; b: [number] }> = ({ t, b }) => { const br = 1 + 0.12 * Math.sin((t - b[0]) * 2.6) * rp(t, b[0] - 0.2, 0.3);
  return <Svg>
    <Dust t={t} seed={19} />
    <Rings x={960} y={470} t={t} at={0} c="#fff" R={900} n={4} />
    <TickRing x={960} y={470} r={260 * br} t={t} n={90} major={9} c={W(0.45)} e={rp(t, 0, 0.6)} />
    <circle cx={960} cy={470} r={220 * br} fill="none" stroke={POS} strokeWidth={2.4} opacity={rp(t, 0.1, 0.5)} />
    <PM x={960} y={470} t={t} at={0.05} size={60} />
    <Pop x={960} y={830} t={t} at={b[0] - 0.1}><Pill x={960} y={830} s="in one breath" size={40} /></Pop>
  </Svg>; };

/** a share token without a price (YES / NO), value text = v. */
const Tok: React.FC<{ t: number; x: number; y: number; lab: string; c: string; v: string; at: number; dim?: number; r?: number }> = ({ t, x, y, lab, c, v, at, dim = 0, r = 130 }) => {
  const k = back(t, at, 0.5); if (k <= 0) return null;
  return <g transform={`translate(${x},${y + Math.sin(t * 1.6 + x) * 6}) scale(${k})`} opacity={1 - 0.6 * dim}>
    <circle r={r} fill="rgba(4,9,13,0.5)" stroke={c} strokeWidth={2.4} /><circle r={r + 12} fill="none" stroke={c} strokeOpacity={0.18} strokeWidth={10} />
    {Array.from({ length: 36 }, (_, j) => { const a = (j / 36) * Math.PI * 2 + t * 0.3; return <line key={j} x1={Math.cos(a) * (r - 10)} y1={Math.sin(a) * (r - 10)} x2={Math.cos(a) * (r - 2)} y2={Math.sin(a) * (r - 2)} stroke={c} strokeOpacity={0.5} />; })}
    <text y={-r * 0.18} textAnchor="middle" fill={c} fontFamily={display} fontSize={36} letterSpacing="0.08em">{lab}</text>
    <text y={r * 0.42} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={v.length > 5 ? 34 : 66} fontWeight={300}>{v}</text>
  </g>;
};

// ── yes → pays · a question splits into a YES share and a NO share; the right one pays $1 (mint packet into "$1"), the wrong one pays $0 (dims).
// b = [question, yes, no, right, dollar, wrong, nothing]
export const S9Shares: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const ry = t >= b[4] - 0.05, rn = t >= b[6] - 0.05;
  return <Svg>
    <Dust t={t} seed={21} />
    <Pop x={960} y={190} t={t} at={b[0] - 0.1}><Pill x={960} y={190} s="any yes/no question?" size={40} /></Pop>
    <Link x1={900} y1={230} x2={680} y2={380} t={t} at={b[1] - 0.3} d={0.4} c={POS} />
    <Link x1={1020} y1={230} x2={1240} y2={380} t={t} at={b[2] - 0.3} d={0.4} c={NEG} />
    <Tok t={t} x={640} y={520} lab="YES" c={POS} v={ry ? "$1" : "share"} at={b[1] - 0.05} />
    <Tok t={t} x={1280} y={520} lab="NO" c={NEG} v={rn ? "$0" : "share"} at={b[2] - 0.05} dim={rp(t, b[5], 0.4)} />
    <Pop x={640} y={740} t={t} at={b[3] - 0.05}><Pill x={640} y={740} s="right → pays" bg={POS} size={36} /></Pop>
    {ry && <><Pulse x={640} y={520} t={t} at={b[4]} c={POS} R={260} n={2} /><Pop x={640} y={820} t={t} at={b[4] - 0.05}><Big x={640} y={860} s="$1" size={90} c={POS} /></Pop></>}
    <Pop x={1280} y={740} t={t} at={b[5] - 0.05}><Pill x={1280} y={740} s="wrong → nothing" bg={NEG} size={36} /></Pop>
    {rn && <Pop x={1280} y={820} t={t} at={b[6] - 0.05}><Big x={1280} y={860} s="$0" size={90} c={NEG} /></Pop>}
  </Svg>;
};

// ── c70 → price · PILL UP: "yes = 70¢" pill rises, YES/NO 70¢/30¢, link into the odds tube → 70 % on "seventy percent"; "price = probability" on "price".
// b = [seventy, crowd, seventy2, price]
export const S10Seventy: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const up = rp(t, 0, 0.45, EZ);
  return <Svg>
    <Dust t={t} seed={23} />
    <g transform={`translate(0,${(1 - back(t, 0.05, 0.5)) * 60})`} opacity={rp(t, 0.05, 0.2)}><YesNo t={t} x={620} y={480} yes={70} no={30} r={120} /></g>
    <Pill x={460} y={lerp(900, 700, up)} s="yes = 70¢" size={44} o={up} />
    {t >= b[0] && <Pulse x={458} y={480} t={t} at={b[0]} c={POS} R={200} n={2} />}
    <Link x1={458} y1={350} x2={1320} y2={330} t={t} at={b[1] - 0.1} d={0.6} c={POS} bend={-0.2} />
    <Pop x={940} y={300} t={t} at={b[1] - 0.05}><Lb x={940} y={300} s="the crowd says" size={34} c={W(0.8)} /></Pop>
    <Thermo t={t} x={1380} y={800} h={520} v={70} from={0} at={b[2] - 0.45} d={0.5} big={110} />
    {t >= b[2] + 0.05 && <Halo x={1560} y={390} t={t} at={b[2] + 0.05} c={POS} r0={170} R={120} />}
    <Pop x={960} y={140} t={t} at={b[3] - 0.1}><Pill x={960} y={140} s="price = probability" size={44} /></Pop>
  </Svg>;
};

// ── always · the week clock draws; Polymarket ring full + packets; "every second" (fast tick ring) on "second"; mint arc over SAT–SUN + "weekends too" on "weekends".
// b = [every, second, weekends]
export const S11Always: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const wk = rp(t, b[2] - 0.1, 0.5, EIO);
  return <Svg>
    <Dust t={t} seed={25} />
    <WeekDial t={t} x={900} y={480} r={280} e={rp(t, 0, 0.8, EZ)} gap={0.3} />
    {wk > 0 && <Glow d={arc(900, 480, 300, 5 / 7, 5 / 7 + (2 / 7 - 0.002) * wk)} c={POS} sw={6} />}
    <Pop x={1600} y={330} t={t} at={b[0] - 0.1}><TickRing x={1600} y={330} r={80} t={t * 30} n={60} major={5} c={POS} spin={2} /><Lb x={1600} y={344} s="1 s" size={36} c="#fff" /></Pop>
    <Pop x={1600} y={500} t={t} at={b[1] - 0.05}><Pill x={1600} y={500} s="every second" bg={POS} size={40} /></Pop>
    <Pop x={330} y={170} t={t} at={b[2] - 0.05}><Pill x={330} y={170} s="weekends too" bg={POS} size={40} /></Pop>
    <Link x1={1500} y1={500} x2={1190} y2={480} t={t} at={b[1]} d={0.4} c={POS} />
  </Svg>;
};

// ── joke · POP: a terminal pops (Wall Street), then a phone (Polymarket) pops on "phones", a moon + stars on "insomnia".  b = [terminals, polymarket, phones, insomnia]
export const S12Joke: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const ph = back(t, b[1] - 0.05, 0.5) * (t >= b[2] ? 1 + 0.12 * Math.max(0, 1 - (t - b[2]) / 0.3) : 1);
  return <Svg>
    <Dust t={t} seed={27} />
    <Pop x={560} y={450} t={t} at={0} d={0.5}>
      <rect x={360} y={300} width={400} height={270} rx={16} fill="rgba(4,9,13,0.55)" stroke={GOLD} strokeWidth={2.6} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={390} x2={730} y1={340 + i * 60} y2={340 + i * 60} stroke={GOLD} strokeOpacity={0.25} strokeWidth={1.4} />)}
      <path d={Array.from({ length: 30 }, (_, i) => `${i ? "L" : "M"}${390 + i * 11.7},${450 + 40 * Math.sin(i * 0.7 + t * 2) * Math.cos(i * 0.23)}`).join(" ")} fill="none" stroke={GOLD} strokeWidth={2.2} />
      <path d="M520,570 L500,630 H620 L600,570" fill="none" stroke={GOLD} strokeWidth={2.4} />
    </Pop>
    <Pop x={560} y={720} t={t} at={0.15}><Pill x={560} y={720} s="Wall Street" bg={GOLD} size={40} /></Pop>
    <Pop x={560} y={800} t={t} at={b[0] - 0.05}><Lb x={560} y={810} s="terminals" size={34} c={W(0.8)} /></Pop>
    <Lb x={960} y={470} s="vs" size={44} c={W(0.5)} o={rp(t, b[0], 0.3)} />
    {ph > 0 && <g transform={`translate(1360,450) scale(${ph}) translate(-1360,-450)`}>
      <rect x={1275} y={290} width={170} height={320} rx={30} fill="rgba(4,9,13,0.55)" stroke={POS} strokeWidth={2.6} />
      <rect x={1292} y={320} width={136} height={250} rx={12} fill={POS} fillOpacity={0.08 + 0.06 * Math.sin(t * 4)} stroke={POS} strokeOpacity={0.4} />
      <circle cx={1360} cy={592} r={7} fill={POS} />
    </g>}
    {t >= b[2] && <Pulse x={1360} y={450} t={t} at={b[2]} c={POS} R={260} n={2} />}
    <PM x={1360} y={720} t={t} at={b[1] - 0.05} size={40} />
    <Pop x={1360} y={800} t={t} at={b[2] - 0.05}><Lb x={1360} y={810} s="phones" size={34} c={W(0.8)} /></Pop>
    <Pop x={1640} y={220} t={t} at={b[3] - 0.05} d={0.5}>
      <path d="M1640,150 A75,75 0 1 0 1700,270 A60,60 0 1 1 1640,150 Z" fill="none" stroke={C.peach} strokeWidth={2.6} />
      {[[1530, 160], [1740, 140], [1760, 300], [1520, 290]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3 + 1.5 * Math.sin(t * 4 + i)} fill="#fff" />)}
      <Lb x={1640} y={360} s="insomnia" size={32} c={C.peach} />
    </Pop>
  </Svg>;
};

// ── data → fed → elec → war · DATA STREAM: packets stream from a download node into three rings (empty on "three"); ring 1 = 20 Fed meetings (20 dots, count lands on
// "Twenty") + "$3.5B" on "billion"; ring 2 = election night 2024, minute ticks; ring 3 = 154 markers (count lands on "fifty-four") + 4 region pills on their words.
// b = [downloaded, three, fed, billion, elec, twentyfour, minute, war, fiftyfour, warword, iran, venezuela, russia, ukraine]
export const S13Data: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const X = [420, 960, 1500], Y = 450, RR = 150; const act = t >= b[7] ? 2 : t >= b[4] ? 1 : t >= b[2] ? 0 : -1; const dim = (i: number) => (act === i ? 1 : act > i ? 0.5 : 0.8);
  const n20 = Math.round(count(t, b[2] - 0.05, 0.4, SRC.data.fedMeetings)); const n154 = Math.round(count(t, b[7], b[8] - b[7], SRC.data.warMarkets));
  const B = SRC.data.fedBet;
  return <Svg>
    <Dust t={t} seed={29} />
    {/* data stream: download node + falling packets */}
    <Pop x={960} y={110} t={t} at={0} d={0.4}><circle cx={960} cy={110} r={34} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.2} /><path d="M960,92 V126 M946,114 L960,128 L974,114" fill="none" stroke="#fff" strokeWidth={2.6} strokeLinecap="round" /></Pop>
    {Array.from({ length: 24 }, (_, i) => { const ph = ((t * 1.4 + i / 24) % 1); const lane = i % 3; const tx = X[lane]; return <circle key={i} cx={lerp(960, tx, ph)} cy={lerp(140, Y - RR - 20, ph)} r={4} fill={["#7FD1D9", GOLD, NEG][lane]} opacity={rp(t, b[0] - 0.3, 0.3) * (1 - ph) * (act >= 0 && act !== lane ? 0.35 : 1)} />; })}
    {X.map((x, i) => { const k = back(t, b[1] + i * 0.12, 0.5); return k > 0 ? <g key={i} opacity={dim(i)} transform={`translate(${x},${Y}) scale(${k}) translate(${-x},${-Y})`}>
      <circle cx={x} cy={Y} r={RR} fill="rgba(4,9,13,0.45)" stroke={W(0.4)} strokeWidth={1.6} strokeDasharray="4 8" />
      <TickRing x={x} y={Y} r={RR + 18} t={t} n={60} major={5} c={W(0.25)} spin={3 + i} />
    </g> : null; })}
    {/* ring 1 · 20 Fed meetings */}
    {act >= 0 && <g opacity={dim(0)}>
      {Array.from({ length: SRC.data.fedMeetings }, (_, i) => { const a = -Math.PI / 2 + (i / 20) * Math.PI * 2; const on = i < n20; return <circle key={i} cx={X[0] + Math.cos(a) * RR} cy={Y + Math.sin(a) * RR} r={on ? 9 : 4} fill={on ? "#7FD1D9" : W(0.3)} />; })}
      <Big x={X[0]} y={Y + 40} s={`${n20}`} size={120} c="#7FD1D9" />
      <Pop x={X[0]} y={Y + 230} t={t} at={b[2] + 0.4}><Lb x={X[0]} y={Y + 240} s="Fed meetings" size={34} c="#fff" /></Pop>
      <Pop x={X[0]} y={Y + 320} t={t} at={b[3] - 0.05}><Pill x={X[0]} y={Y + 320} s={`$${B}B bet`} size={44} /></Pop>
    </g>}
    {/* ring 2 · election night 2024, minute by minute */}
    {act >= 1 && <g opacity={dim(1)}>
      {Array.from({ length: 60 }, (_, i) => { const a = -Math.PI / 2 + (i / 60) * Math.PI * 2; const sw = rp(t, b[6] - 0.1, 1.2) * 60; return i < sw ? <line key={i} x1={X[1] + Math.cos(a) * (RR - 16)} y1={Y + Math.sin(a) * (RR - 16)} x2={X[1] + Math.cos(a) * RR} y2={Y + Math.sin(a) * RR} stroke={GOLD} strokeWidth={2.4} /> : null; })}
      <Pop x={X[1]} y={Y} t={t} at={b[5] - 0.1}><Big x={X[1]} y={Y + 36} s="2024" size={96} c={GOLD} /></Pop>
      <Pop x={X[1]} y={Y + 230} t={t} at={b[4]}><Lb x={X[1]} y={Y + 240} s="election night" size={34} c="#fff" /></Pop>
      <Pop x={X[1]} y={Y + 320} t={t} at={b[6] - 0.05}><Pill x={X[1]} y={Y + 320} s="minute by minute" size={38} /></Pop>
    </g>}
    {/* ring 3 · 154 war & peace markets */}
    {act >= 2 && <g>
      {Array.from({ length: SRC.data.warMarkets }, (_, i) => { const a = -Math.PI / 2 + (i / 154) * Math.PI * 2; return i < n154 ? <line key={i} x1={X[2] + Math.cos(a) * (RR - 12)} y1={Y + Math.sin(a) * (RR - 12)} x2={X[2] + Math.cos(a) * RR} y2={Y + Math.sin(a) * RR} stroke={NEG} strokeWidth={2} /> : null; })}
      <Big x={X[2]} y={Y + 40} s={`${n154}`} size={110} c={NEG} />
      <Pop x={X[2]} y={Y + 230} t={t} at={b[9] - 0.05}><Lb x={X[2]} y={Y + 240} s="war & peace markets" size={32} c="#fff" /></Pop>
      {["Iran", "Venezuela", "Russia", "Ukraine"].map((s, i) => { const px = X[2] + (i % 2 ? 110 : -110), py = Y + 300 + Math.floor(i / 2) * 64; return <Pop key={s} x={px} y={py} t={t} at={b[10 + i] - 0.05}><Pill x={px} y={py} s={s} size={30} /></Pop>; })}
    </g>}
  </Svg>;
};

// ── fut → mk · the three rings shrink to a column and link into the CME logo; "1-min futures" on "one-minute"; 6 futures pills join the orbit on their words.
// b = [next, oneminute, oil, gold, nasdaq, treasury, euro, yen]
export const S14Futures: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const CX = 1200, CY = 450, OR = 430; const m = rp(t, 0, 0.8, EIO);
  const rings = [{ s: "20", c: "#7FD1D9" }, { s: "2024", c: GOLD }, { s: "154", c: NEG }];
  return <><Svg>
    <Dust t={t} seed={31} />
    {rings.map((r, i) => { const x = lerp([420, 960, 1500][i], 260, m), y = lerp(450, 230 + i * 220, m), rr = lerp(150, 78, m); return <g key={i}>
      <circle cx={x} cy={y} r={rr} fill="rgba(4,9,13,0.45)" stroke={r.c} strokeWidth={2} />
      <TickRing x={x} y={y} r={rr + 12} t={t} n={40} major={5} c={W(0.3)} />
      <Big x={x} y={y + 16} s={r.s} size={lerp(96, 48, m)} c={r.c} />
      <Link x1={x + rr + 10} y1={y} x2={CX - 120} y2={CY + (i - 1) * 40} t={t} at={b[0] - 0.3 + i * 0.1} d={0.5} c={r.c} bend={0.08} />
    </g>; })}
    <ellipse cx={CX} cy={CY} rx={OR} ry={OR * 0.68} fill="none" stroke={W(0.25)} strokeWidth={1.3} strokeDasharray="3 9" opacity={rp(t, 0.3, 0.5)} />
    <TickRing x={CX} y={CY} r={150} t={t} n={60} major={5} c={GOLD} o={0.5} e={rp(t, 0.2, 0.6)} />
    <Pop x={CX} y={CY + 410} t={t} at={b[1] - 0.05}><Pill x={CX} y={CY + 410} s="1-min futures" bg={GOLD} size={40} /></Pop>
    {SRC.data.futures.map((s, i) => { const a = -Math.PI / 2 + (i / 6) * Math.PI * 2 + t * 0.06; const px = CX + Math.cos(a) * OR, py = CY + Math.sin(a) * OR * 0.68; const at = b[2 + i];
      return <g key={s}>{t >= at && <Pulse x={px} y={py} t={t} at={at} c={GOLD} R={120} n={1} />}<Pop x={px} y={py} t={t} at={at - 0.05}><Pill x={px} y={py} s={s} size={32} /></Pop></g>; })}
  </Svg><LogoAt slug="cme-group" t={t} at={0.2} x={CX} y={CY} h={52} /></>;
};

// ── who · ZAP LINK: a zap between the two lanes, the race starts on "news" (runners never finish: the order is the question), "who moves first?" + "?".
// b = [question, news, who]
export const S15Who: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const z = t < 0.5 ? 1 - t / 0.5 : 0; const R = rng(Math.floor(t * 20) + 3);
  const zig = Array.from({ length: 9 }, (_, i) => [460 + (R() - 0.5) * 50, 320 + i * 30] as const);
  return <Svg>
    <Dust t={t} seed={33} />
    <Race t={Math.max(0, t - b[1]) * 0.5} fa={20} fb={20} x0={460} x1={1480} y={320} gapY={240} />
    {z > 0 && <path d={zig.map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join(" ")} fill="none" stroke="#fff" strokeWidth={4} opacity={z} />}
    <Pulse x={460} y={320} t={t} at={0} c={POS} R={160} n={2} /><Pulse x={460} y={560} t={t} at={0} c={GOLD} R={160} n={2} />
    <Pop x={960} y={440} t={t} at={b[0] - 0.05}><Lb x={960} y={450} s="news breaks" size={34} c={W(0.75)} o={rp(t, b[1] - 0.1, 0.3)} /></Pop>
    <QMark t={t} at={b[1]} x={1650} y={440} size={200} fs={false} />
    <Pop x={960} y={780} t={t} at={b[2] - 0.05}><Pill x={960} y={780} s="who moves first?" size={52} /></Pop>
  </Svg>;
};

// ── road · TRANSITION: "5 rounds" pill slams, the ladder rings appear on r1…r5; last second = riser build (ring halo grows) into the hook.  beats = r1..r5, end = hook
export const S16Road: React.FC<{ t: number; beats: number[]; end: number }> = ({ t, beats, end }) => {
  const bd = rp(t, end - 1, 1, EIO);
  return <Ladder t={t} beats={beats}>
    <Rings x={600} y={500} t={t} at={0} c={C.peach} R={500} n={3} />
    <Pop x={600} y={100} t={t} at={0} d={0.5}><Pill x={600} y={100} s="5 rounds" size={48} /></Pop>
    {bd > 0 && <circle cx={600} cy={500} r={138 * (1 + 0.15 * bd)} fill="none" stroke="#7FD1D9" strokeOpacity={0.7 * bd} strokeWidth={2 + 6 * bd} />}
  </Ladder>;
};

// ── hook · "Round one should be easy": ladder at round 1, "easy?" pill on "easy".  b = [easy]
export const S17Hook: React.FC<{ t: number; b: [number] }> = ({ t, b }) => <Ladder t={t} step={1}>
  <Pulse x={600} y={500} t={t} at={0} c="#7FD1D9" R={300} n={3} />
  <Pop x={1430} y={850} t={t} at={b[0] - 0.05}><Pill x={1430} y={850} s="easy?" size={48} /></Pop>
</Ladder>;
void Fly; void slam; void Glow;
