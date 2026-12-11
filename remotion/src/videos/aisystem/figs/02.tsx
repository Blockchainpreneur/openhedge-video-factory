// AISYSTEM v1 · 02_context — the paper trail: real, dated artifacts (EXT, verified 2026-12-03) as thin-line cards on a to-scale year trail 2014 → 2025, then our frozen test and Apr 9, 2025.
// Printed numbers: 2014 / 2017 / 2020 / 2024 / 2025 (EXT years), 2× "in some cases" (EXT.gkx.x), 20× "up to · faster training" (EXT.lgbm.x), 5 years / 45 configurations (EXT.ldp),
// NBER WP 34104 (EXT.nagel.venue), 20 months (SRC.setup.months), Apr 9, 2025 · +12.16% Nasdaq Composite · 2nd-best day ever (EXT.apr9), 765 inputs (SRC.feat.total).
// Glyph counts (trees, parameter dots, coin dots) are never printed. Apr 9 is MARKET context only (mint/white) — nothing of the AI's trade appears here.
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EIO, GOLD, TEAL, LILAC, POS, C, display, Link, Pulse, TickRing, arc, count, Glow, GA, fmtN, pct, dr } from "../motifs";
import { QMark } from "../story";
import { Pop, back, drift } from "../../knew/figs/01";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { WHalo, Charge, Shutter } from "../../trump/figs/01";
import { CalPage } from "../../news830/figs/01";
import { LogoAt, PersonBadge } from "../../gpt2/media";
import { SRC, EXT } from "../data";
import { GridAt, Lock, Fp, TestBar, mx } from "./01";

const lin = (q: number) => q;

// ───────────── the paper trail (to-scale years) ─────────────
export const YRS = [2014, 2017, 2020, 2024, 2025];
const TY = 96; export const tx = (y: number) => 300 + (y - 2014) * 115;
/** to-scale year trail at the top. `on` = lit year index (YRS) from `at`; `from` = index the packet travels from; `seen` = earlier lit years (white); `band` 0..1 = mint band 2014 → 2025. */
export const Trail2: React.FC<{ t: number; on?: number; from?: number; at?: number; e?: number; seen?: number[]; band?: number }> = ({ t, on, from, at = 0, e = 1, seen = [], band = 0 }) => {
  const ee = c01(e); const x0 = tx(2014) - 40, x1 = tx(2026) + 20;
  const pk = from !== undefined ? rp(t, at - 0.45, 0.45, EIO) : 1; const px = on !== undefined && from !== undefined ? lerp(tx(YRS[from]), tx(YRS[on]), pk) : 0;
  return <g opacity={ee}>
    <line x1={x0} x2={lerp(x0, x1, ee)} y1={TY} y2={TY} stroke={W(0.35)} strokeWidth={1.6} strokeDasharray="3 7" />
    {Array.from({ length: 13 }, (_, i) => <line key={i} x1={tx(2014 + i)} x2={tx(2014 + i)} y1={TY - 6} y2={TY + 6} stroke={W(0.25)} strokeWidth={1.2} />)}
    {band > 0 && <Glow d={`M${tx(2014)},${TY} H${tx(2025)}`} c={POS} sw={4} e={band} />}
    {YRS.map((y, i) => { const lit = on === i && t >= at; const was = seen.includes(i);
      return <g key={y}>
        <circle cx={tx(y)} cy={TY} r={lit ? 11 + 2 * Math.sin(t * 5) : 7} fill={lit ? GOLD : was ? W(0.8) : "rgba(4,9,13,0.8)"} stroke={lit ? GOLD : W(0.6)} strokeWidth={1.6} />
        <Lb x={tx(y)} y={TY + 46} s={String(y)} size={28} c={lit ? GOLD : W(0.55)} />
        {lit && <circle cx={tx(y)} cy={TY} r={26 + 4 * Math.sin(t * 3)} fill="none" stroke={GOLD} strokeOpacity={0.4} strokeWidth={1.5} />}
      </g>; })}
    {on !== undefined && from !== undefined && pk > 0 && pk < 1 && <circle cx={px} cy={TY} r={9} fill="#fff" />}
    {on !== undefined && t >= at && <Rings x={tx(YRS[on])} y={TY} t={t} at={at} c={GOLD} R={120} n={2} />}
  </g>;
};

/** a paper card that slides in with overshoot at `at` (+ shutter). `tAt` reveals the title (dashed placeholder before), `side` -1 from the left / +1 from the right,
 *  `dx`/`rot` push it around, `crack` 0..1 draws a crack across it. */
export const cardH = (title: string, size: number) => 120 + title.split("|").length * size * 1.2;
const PCard: React.FC<{ t: number; at: number; head: string; title: string; x?: number; y?: number; w?: number; c?: string; size?: number; tAt?: number; side?: number; dx?: number; rot?: number; o?: number; crack?: number }> =
  ({ t, at, head, title, x = 560, y = 300, w = 860, c = POS, size = 46, tAt, side = -1, dx = 0, rot = 0, o = 1, crack = 0 }) => {
  const s = back(t, at, 0.5); if (s <= 0.001) return null; const sl = side * (lerp(260, 0, Math.min(1, s)) - (s > 1 ? (s - 1) * 60 : 0));
  const lines = title.split("|"); const h = cardH(title, size); const ee = rp(t, at, 0.4); const te = tAt === undefined ? 1 : rp(t, tAt, 0.4, EIO);
  const X0 = x - w / 2, Y0 = y - h / 2;
  const IX = X0 + 0.66 * w, IY = Y0 + 0.52 * h;
  const ckD = Array.from({ length: 7 }, (_, k) => { const a = (k / 7) * Math.PI * 2 + 0.3; const L = 70 + ((k * 53) % 4) * 28; let d = `M${IX},${IY}`;
    for (let j = 1; j <= 3; j++) { const r = (L * j) / 3; const aa = a + (j % 2 ? 0.16 : -0.12); d += ` L${IX + Math.cos(aa) * r},${IY + Math.sin(aa) * r * 0.8}`; } return d; }).join(" ") + ` M${IX + 26},${IY} A26,21 0 1 1 ${IX + 25.9},${IY - 2}`;
  return <g opacity={o * c01(ee * 2)}>
    <g transform={`translate(${sl + dx},${(1 - ee) * 30}) rotate(${rot} ${x} ${y})`}>
      <rect x={X0} y={Y0} width={w} height={h} rx={22} fill="rgba(4,9,13,0.78)" stroke={W(0.5)} strokeWidth={2} />
      <path d={`M${X0 + 22},${Y0} H${X0 + 22 + (w - 44) * ee}`} stroke={c} strokeWidth={3} />
      <rect x={X0 - 7} y={Y0 - 7} width={w + 14} height={h + 14} rx={27} fill="none" stroke={c} strokeOpacity={0.07 + 0.05 * Math.sin(t * 3)} strokeWidth={8} />
      <text x={X0 + 36} y={Y0 + 58} fill={c} fontFamily={display} fontSize={28} letterSpacing="0.08em">{head.toUpperCase()}</text>
      {te < 1 && lines.map((_, i) => <line key={i} x1={X0 + 36} x2={X0 + w * 0.7} y1={Y0 + 100 + (i + 0.6) * size * 1.2} y2={Y0 + 100 + (i + 0.6) * size * 1.2} stroke={W(0.3)} strokeWidth={6} strokeDasharray="16 12" strokeLinecap="round" opacity={1 - te} />)}
      {lines.map((ln, i) => <text key={i} x={X0 + 36} y={Y0 + 110 + (i + 0.6) * size * 1.2 + (1 - te) * 16} fill="#fff" opacity={te} fontFamily={display} fontSize={size} fontWeight={500}>{ln}</text>)}
      {crack > 0 && <><path d={ckD} fill="none" stroke="#fff" strokeOpacity={0.25} strokeWidth={9} pathLength={1} strokeDasharray={`${crack} 1`} />{dr(ckD, crack, "#fff", 2.6)}</>}
    </g>
    <Shutter x={x + dx} y={y} w={w} h={h} t={t} at={at + 0.12} />
  </g>;
};

/** binary decision tree glyph (3 levels). */
export const TreeG: React.FC<{ x: number; y: number; s?: number; e?: number; c?: string; t: number }> = ({ x, y, s = 1, e = 1, c = GOLD, t }) => {
  const N = [[0, -60], [-60, 0], [60, 0], [-90, 60], [-30, 60], [30, 60], [90, 60]]; const E = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={c01(e * 3)}>
    {E.map(([a, b2], i) => <g key={i}>{dr(`M${N[a][0]},${N[a][1]} L${N[b2][0]},${N[b2][1]}`, c01(e * 2 - (a ? 0.6 : 0)), c, 2.4)}</g>)}
    {N.map(([nx, ny], i) => { const k = c01(e * 2.2 - (i === 0 ? 0 : i < 3 ? 0.5 : 1.0)); return k > 0 ? (i < 3 ? <circle key={i} cx={nx} cy={ny} r={9 * k + Math.sin(t * 3 + i)} fill="rgba(4,9,13,0.8)" stroke={c} strokeWidth={2.4} />
      : <rect key={i} x={nx - 9 * k} y={ny - 9 * k} width={18 * k} height={18 * k} rx={3} fill={c} fillOpacity={0.5} stroke={c} strokeWidth={1.6} />) : null; })}
  </g>;
};
/** neural-net glyph (3-4-3). */
export const NetG: React.FC<{ x: number; y: number; s?: number; e?: number; c?: string; t: number }> = ({ x, y, s = 1, e = 1, c = TEAL, t }) => {
  const L = [3, 4, 3]; const P = L.map((n, li) => Array.from({ length: n }, (_, j) => [(li - 1) * 90, (j - (n - 1) / 2) * 42] as const));
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={c01(e * 3)}>
    {[0, 1].map((li) => P[li].map((a, i) => P[li + 1].map((b2, j) => <line key={`${li}${i}${j}`} x1={a[0]} y1={a[1]} x2={lerp(a[0], b2[0], c01(e * 2 - li * 0.5))} y2={lerp(a[1], b2[1], c01(e * 2 - li * 0.5))} stroke={c} strokeOpacity={0.45} strokeWidth={1.4} />)))}
    {P.flat().map(([nx, ny], i) => <circle key={i} cx={nx} cy={ny} r={9 + 1.5 * Math.sin(t * 4 + i)} fill="rgba(4,9,13,0.85)" stroke={c} strokeWidth={2.2} opacity={c01(e * 2.5 - (i / 10))} />)}
  </g>;
};

/** to-scale bar (vertical) with a top shimmer. */
const VBar: React.FC<{ t: number; x: number; y0: number; h: number; c: string; w?: number }> = ({ t, x, y0, h, c, w = 130 }) => h <= 0.5 ? null : <g>
  <rect x={x - w / 2} y={y0 - h} width={w} height={h} rx={6} fill={c} fillOpacity={0.16} stroke={c} strokeWidth={2.4} />
  <rect x={x - w / 2 + 8} y={y0 - h} width={w - 16} height={3} fill={c} opacity={0.5 + 0.5 * Math.sin(t * 4 + x)} /></g>;

// ── ctx · transition: our machine (from 01) sits left, blank papers fan on "paper", the year trail draws on "trail".   b = [paper, trail]
export const X0Ctx: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [paper, trail] = b;
  return <Svg>
    <Trail2 t={t} e={rp(t, trail - 0.3, 0.7, EIO)} />
    <TickRing x={480} y={520} r={330} t={t} n={120} major={10} c={W(0.2)} spin={6} e={rp(t, 0, 0.7)} />
    <GridAt t={t} x={480} y={500} s={0.6} o={rp(t, 0, 0.4)} />
    <g opacity={rp(t, 0.1, 0.4)}><Big x={480} y={720} s={fmtN(SRC.feat.total)} size={90} c={GOLD} /><Lb x={480} y={768} s="inputs" size={30} c={W(0.75)} /></g>
    {[0, 1, 2].map((k) => { const s = back(t, paper + k * 0.12, 0.45); if (s <= 0.001) return null; const cx = 1440 + (k - 1) * 80 * s, cy = 520 - k * 26, rot = (k - 1) * 9 * s;
      return <g key={k} transform={`translate(${cx},${cy}) rotate(${rot}) scale(${s})`}>
        <rect x={-150} y={-190} width={300} height={380} rx={18} fill="rgba(4,9,13,0.7)" stroke={W(0.6)} strokeWidth={2} />
        {[0, 1, 2, 3, 4].map((j) => <line key={j} x1={-110} x2={j === 0 ? 40 : 110} y1={-130 + j * 52} y2={-130 + j * 52} stroke={j === 0 ? POS : W(0.3)} strokeWidth={j === 0 ? 6 : 4} strokeLinecap="round" strokeDasharray={j === 0 ? undefined : "14 10"} />)}
      </g>; })}
    {t >= paper && <Rings x={1440} y={500} t={t} at={paper} c="#fff" R={400} n={3} />}
    <Link x1={800} y1={500} x2={1240} y2={500} t={t} at={0.35} d={0.4} c={GOLD} />
    <Link x1={1440} y1={300} x2={tx(2020)} y2={TY + 24} t={t} at={trail} d={0.4} c={GOLD} bend={0.2} />
    {t >= trail && <Pulse x={1440} y={500} t={t} at={trail} c={POS} R={300} n={2} />}
  </Svg>;
};

// ── gkx → kmz · paper_slide: RFS 2020 card (2020 lights on "twenty") · gkx2 head pulse + underline on "Review" · authors on "Studies" · gkx3 tree glyph on "Trees", net glyph on "neural" ·
// dbl pill_up: "in some cases" + to-scale bars 1× (regression) vs 2× (trees · nets) growing on "doubling".
// b = [gkx, tw20, gkx2, review, studies, gkx3, neural, nets, dbl, doubling, classic, regression, strategies]
export const X1Gkx: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [gkx, tw20, gkx2, rev, stu, gkx3, neu, nets, dbl, dbg, cla, reg, str] = b; const G = EXT.gkx; const BY = 820, U = 150;
  const h1 = U * rp(t, dbl, 0.4, EIO); const g2 = rp(t, dbg - 0.05, 0.5, EIO); const h2 = t < dbg - 0.05 ? U * rp(t, dbl + 0.15, 0.4, EIO) : U * (1 + g2);
  const land = dbg + 0.45; const xv = t >= land ? 2 : 1 + g2; const nk = t >= land ? 1 + 0.12 * Math.exp(-(t - land) * 7) : 1;
  return <>
    <Svg>
      <Trail2 t={t} on={2} at={tw20} />
      <PCard t={t} at={gkx} head={`${G.venue} · ${G.year}`} title={"Empirical Asset Pricing|via Machine Learning"} w={880} />
      {t >= gkx2 && t < stu + 0.5 && <Pulse x={300} y={218} t={t} at={gkx2} c={POS} R={170} n={2} />}
      {t >= rev && <line x1={156} x2={lerp(156, 820, rp(t, rev, 1.0, EIO))} y1={258} y2={258} stroke={POS} strokeWidth={2.5} strokeLinecap="round" />}
      <Pop x={560} y={490} t={t} at={stu - 0.05}><Pill x={560} y={490 + drift(t, 0, 3)} s={G.who} size={42} /></Pop>
      <Pop x={560} y={600} t={t} at={dbl - 0.05}><Pill x={560} y={600 + drift(t, 1, 3)} s="in some cases" size={42} bg={POS} /></Pop>
      {t >= dbl && <Rings x={560} y={600} t={t} at={dbl} c={POS} R={240} n={2} />}
      <GridAt t={t} x={560} y={770} s={0.34} o={0.45} />
      {/* the two families */}
      <TreeG t={t} x={1330} y={260} e={rp(t, gkx3 - 0.05, 0.6, EIO)} c={GOLD} />
      <g opacity={rp(t, gkx3, 0.3)}><Lb x={1330} y={372} s="trees" size={32} c={GOLD} /></g>
      {t >= gkx3 && <Rings x={1330} y={260} t={t} at={gkx3} c={GOLD} R={220} n={2} />}
      <NetG t={t} x={1640} y={260} e={rp(t, neu - 0.05, 0.6, EIO)} c={TEAL} />
      <g opacity={rp(t, neu, 0.3)}><Lb x={1640} y={372} s="neural nets" size={32} c={TEAL} /></g>
      {t >= nets && t < dbl + 0.4 && <Pulse x={1640} y={260} t={t} at={nets} c={TEAL} R={200} n={2} />}
      {/* to scale: regression 1× vs ML 2× (in some cases) */}
      <line x1={1200} x2={lerp(1200, 1780, rp(t, dbl - 0.2, 0.5, EIO))} y1={BY} y2={BY} stroke={W(0.6)} strokeWidth={2} />
      <VBar t={t} x={1330} y0={BY} h={h1} c="#fff" />
      <g opacity={rp(t, dbl + 0.2, 0.3)}><Big x={1330} y={BY - U - 26} s="1×" size={64} c={W(0.85)} /></g>
      <VBar t={t} x={1640} y0={BY} h={h2} c={POS} />
      <g opacity={rp(t, dbl + 0.3, 0.3)} transform={`translate(1640,${BY - 2 * U - 60}) scale(${nk}) translate(-1640,${-(BY - 2 * U - 60)})`}>
        <Big x={1640} y={BY - h2 - 30} s={`${xv.toFixed(t >= land ? 0 : 1)}×`} size={110} c={POS} /></g>
      {t >= land && <WHalo x={1640} y={BY - 2 * U - 70} w={230} h={100} t={t} at={land} c={POS} R={70} />}
      <Link x1={1330} y1={396} x2={1560} y2={BY - 2 * U - 112} t={t} at={dbl} d={0.35} c={GOLD} bend={-0.12} />
      <Link x1={1730} y1={392} x2={1716} y2={BY - 2 * U - 112} t={t} at={dbl + 0.1} d={0.3} c={TEAL} />
      <g opacity={rp(t, cla - 0.05, 0.3)}><Lb x={1330} y={BY + 46} s="regression" size={30} c="#fff" /></g>
      <g opacity={rp(t, dbl + 0.2, 0.3)}><Lb x={1640} y={BY + 46} s="trees · nets" size={30} c={POS} /></g>
      {t >= reg && <Pulse x={1330} y={BY - 80} t={t} at={reg} c="#fff" R={160} n={2} />}
      {t >= str && <Rings x={1490} y={BY - 150} t={t} at={str} c={POS} R={300} n={2} />}
    </Svg>
  </>;
};

// ── kmz → ahl · paper_slide: JoF 2024 card (2024 lights) · kmz2 authors · voc big_reveal: the title "The Virtue of Complexity" resolves, halo · voc2 parameter dots outgrow the dashed
// "observations" ring ("more predictability") · nagel glass_crack: a crack runs across the card · nagel2 NBER WP 34104 card slides in from the right, "disputed · Nagel 2025",
// "pushed back": the new card shoves the old one.
// b = [kmz, tw24, kmz2, journal, publishes, voc, voc2, models, more, nagel, agrees, nagel2, tw25, stefan, nagelW, pushed, backW]
export const X2Kmz: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [kmz, tw24, kmz2, jour, pub, voc, voc2, mod, more, nagel, agr, nagel2, tw25, stef, nag, push, bk] = b; const K = EXT.kmz, N = EXT.nagel;
  const grow = rp(t, voc2 - 0.1, 1.6, EIO); const mv = rp(t, nagel2 - 0.1, 0.6, EIO); const RX = lerp(1440, 1460, mv), RY = lerp(560, 720, mv), RS = lerp(1, 0.42, mv);
  const nDots = Math.round(lerp(40, 420, grow)) * (t >= voc - 0.2 ? 1 : 0); const R = 120 + 140 * grow;
  const pb = Math.exp(-Math.max(0, t - push) * 5) * (t >= push ? Math.sin(c01((t - push) / 0.35) * Math.PI) : 0);
  const sx = shake(t, nagel, 14) + shake(t, push, 10);
  return <Svg><g transform={`translate(${sx},0)`}>
    <Trail2 t={t} on={t < tw25 ? 3 : 4} from={t < tw25 ? 2 : 3} at={t < tw25 ? tw24 : tw25} seen={t < tw25 ? [2] : [2, 3]} />
    <PCard t={t} at={kmz} head={`${K.venue} · ${K.year}`} title={"The Virtue of Complexity"} size={54} tAt={voc - 0.05} dx={-34 * pb} rot={-2 * pb} crack={rp(t, nagel, 0.25, EIO)} />
    {t >= jour && t < voc && <Pulse x={300} y={225} t={t} at={jour} c={POS} R={170} n={2} />}
    {t >= pub && t < voc + 0.4 && <Pulse x={560} y={300} t={t} at={pub} c="#fff" R={300} n={2} />}
    <Pop x={560} y={470} t={t} at={kmz2 - 0.05} out={nagel2 - 0.1}><Pill x={560} y={470 + drift(t, 0, 3)} s={K.who} size={40} /></Pop>
    {t >= voc && <><WHalo x={560} y={300} w={880} h={190} t={t} at={voc} c={POS} R={90} /><Rays x={560} y={300} t={t} at={voc} c={POS} n={20} r0={460} r1={120} /></>}
    <Pop x={560} y={590} t={t} at={more - 0.05} out={nagel - 0.05}><Pill x={560} y={590 + drift(t, 1, 3)} s="more predictability" size={42} bg={POS} /></Pop>
    {/* complexity: parameters outgrow the observations */}
    <g opacity={rp(t, voc - 0.2, 0.4) * lerp(1, 0.45, mv)} transform={`translate(${RX},${RY}) scale(${RS}) translate(-1440,-560)`}>
      <TickRing x={1440} y={560} r={R + 26} t={t} n={120} major={10} c={W(0.3)} spin={8} />
      {Array.from({ length: nDots }, (_, i) => { const rr = 120 + (R - 120) * Math.sqrt((i + 0.5) / nDots); const a = i * GA + t * 0.15;
        return <circle key={i} cx={1440 + Math.cos(a) * rr} cy={560 + Math.sin(a) * rr} r={3.2} fill={[GOLD, TEAL, LILAC, C.peach][i % 4]} opacity={0.5 + 0.4 * Math.sin(t * 2.6 + i)} />; })}
      <circle cx={1440} cy={560} r={110} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2} strokeDasharray="6 8" />
      <g opacity={1 - mv}><Lb x={1440} y={570} s="observations" size={30} c="#fff" /><Lb x={1440} y={560 + R + 70} s="parameters" size={32} c={GOLD} /></g>
    </g>
    {t >= voc2 && t < nagel && <Pulse x={1440} y={560} t={t} at={voc2} c={GOLD} R={300} n={2} />}
    {t >= mod && t < nagel && <Rings x={1440} y={560} t={t} at={mod} c={GOLD} R={360} n={2} />}
    {/* the dispute */}
    {t >= nagel && <Rings x={560} y={300} t={t} at={nagel} c="#fff" R={420} n={3} />}
    {t >= agr && t < nagel2 && <Pulse x={560} y={300} t={t} at={agr} c={C.peach} R={260} n={2} />}
    <Pop x={560} y={640} t={t} at={agr - 0.1}><Big x={560} y={700} s="?" size={150} c={C.peach} o={1 - 0.6 * rp(t, tw25, 0.4)} /></Pop>
    <PCard t={t} at={nagel2} head={`${N.venue} · ${N.year}`} title={"Seemingly Virtuous|Complexity"} x={1440} y={330} w={760} size={44} side={1} c={C.peach} dx={-40 * pb} />
    {t >= stef && t < push && <Pulse x={1440} y={330} t={t} at={stef} c={C.peach} R={260} n={2} />}
    <Pop x={560} y={470} t={t} at={tw25 - 0.05}><Pill x={560} y={470 + drift(t, 2, 3)} s={`disputed · Nagel ${N.year}`} size={42} bg={C.peach} /></Pop>
    <Pop x={1440} y={510} t={t} at={nag - 0.05}><Pill x={1440} y={510 + drift(t, 3, 3)} s="Stefan Nagel" size={40} /></Pop>
    <Link x1={1050} y1={330} x2={1000} y2={330} t={t} at={push} d={0.2} c={C.peach} />
    {t >= push && <Rings x={1000} y={330} t={t} at={push} c={C.peach} R={260} n={3} />}
    {t >= bk && <Pulse x={1440} y={330} t={t} at={bk} c={C.peach} R={300} n={2} />}
  </g></Svg>;
};

// ── ahl · camera_shutter: the Man Group logo in a tick ring · A / H / L pop on each letter · "machine learning" · "since" draws a mint band on the trail back to 2014 · "2014" slams.
// b = [ahl, a, h, l, machine, since, tw14]
export const X3Ahl: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ahl, a, h, l, mac, since, y14] = b; const sl = slam(t, y14); const kk = sl > 0 ? lerp(1, 1.25, (sl - 1) / 1.2) : 1;
  return <>
    <Svg>
      <Trail2 t={t} on={0} from={4} at={y14} seen={[2, 3, 4]} band={rp(t, since, y14 + 0.4 - since, EIO)} />
      <TickRing x={560} y={470} r={190} t={t} n={90} major={9} c={W(0.45)} spin={10} e={rp(t, ahl - 0.25, 0.6, EIO)} />
      <circle cx={560} cy={470} r={170 + 3 * Math.sin(t * 2.4)} fill="rgba(4,9,13,0.5)" stroke={W(0.2)} strokeWidth={1.4} />
      <Shutter x={560} y={470} w={360} h={340} t={t} at={ahl + 0.02} />
      {t >= ahl && <Rings x={560} y={470} t={t} at={ahl} c="#fff" R={380} n={3} />}
      {["A", "H", "L"].map((s, i) => { const at = [a, h, l][i]; const x = 1130 + i * 160;
        return <g key={s}><Pop x={x} y={330} t={t} at={at - 0.04}><Pill x={x} y={330 + drift(t, i, 3)} s={s} size={60} /></Pop>
          {t >= at && t < at + 0.8 && <Rings x={x} y={330} t={t} at={at} c="#fff" R={120} n={2} />}</g>; })}
      <Link x1={760} y1={430} x2={1050} y2={340} t={t} at={a} d={0.3} c={W(0.5)} bend={-0.1} />
      <Pop x={1290} y={470} t={t} at={mac - 0.05}><Pill x={1290} y={470 + drift(t, 2, 3)} s="machine learning" size={46} bg={POS} /></Pop>
      {t >= mac && <Pulse x={1290} y={470} t={t} at={mac} c={POS} R={240} n={2} />}
      <Link x1={760} y1={500} x2={1060} y2={470} t={t} at={mac} d={0.3} c={POS} />
      <g opacity={rp(t, since - 0.05, 0.25)}><Lb x={1100} y={740} s="since" size={44} c="#fff" a="end" /></g>
      {t >= y14 && <g transform={`translate(1310,700) scale(${kk}) translate(-1310,-700)`}><Big x={1310} y={760} s={String(EXT.ahl.since)} size={150} c={GOLD} /></g>}
      {t >= y14 && <WHalo x={1310} y={705} w={400} h={120} t={t} at={y14 + 0.05} c={GOLD} R={80} />}
      <g opacity={rp(t, y14 + 0.2, 0.3)}><Lb x={1310} y={820} s="self-reported" size={30} c={W(0.6)} /></g>
    </Svg>
    <LogoAt slug="man-group" t={t} at={ahl - 0.05} x={560} y={470} h={150} />
  </>;
};

// ── lgb · laser_zap: NIPS 2017 · Microsoft Research card zaps in (2017 lights on "Microsoft's"), "LightGBM" resolves · lgb2 ROLL 0.8 s "20×" (ding) with to-scale speed bars 1 vs 20 ·
// "trees": boosted trees stack one by one · "faster" pill · lgb3: the stack links into our machine, "my engine".
// b = [lgb, microsoft, lightgbm, lgb2, trees, faster, lgb3, engine, used]
export const X4Lgb: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [lgb, ms, lg, lgb2, trees, fast, lgb3, eng, used] = b; const Lg = EXT.lgbm;
  const land = lgb2 + 0.8; const v = Math.round(count(t, lgb2, 0.8, Lg.x)); const nk = t >= land ? 1 + 0.12 * Math.exp(-(t - land) * 7) : 1; const U = 30, BX = 1130;
  const zap = rp(t, lgb - 0.12, 0.18, lin); const nT = t < trees ? 0 : Math.min(8, Math.floor((t - trees) / 0.28) + 1);
  return <Svg>
    <Trail2 t={t} on={1} from={0} at={ms} seen={[0, 2, 3, 4]} />
    {zap > 0 && t < lgb + 0.45 && <g opacity={1 - rp(t, lgb + 0.1, 0.35)}><Glow d={`M0,300 H${lerp(0, 990, zap)}`} c={POS} sw={4} /></g>}
    {t >= lgb && <Rays x={130} y={300} t={t} at={lgb} c={POS} n={14} r0={40} r1={160} />}
    <PCard t={t} at={lgb} head={`${Lg.venue} · Microsoft Research`} title="LightGBM" size={76} tAt={lg - 0.1} />
    {t >= lg && <Rings x={560} y={330} t={t} at={lg} c={POS} R={420} n={2} />}
    {/* the ROLL + to-scale speed bars */}
    <g opacity={rp(t, lgb2 - 0.3, 0.3)}><Lb x={1420} y={200} s="up to" size={34} c={W(0.75)} /></g>
    <g opacity={rp(t, lgb2 - 0.05, 0.15)} transform={`translate(1430,290) scale(${nk}) translate(-1430,-290)`}><Big x={1420} y={360} s={`${v}×`} size={180} c={t >= land ? POS : "#fff"} /></g>
    {t >= land && <WHalo x={1420} y={295} w={340} h={150} t={t} at={land} c={POS} R={80} />}
    <g opacity={rp(t, lgb2 - 0.2, 0.3)}>
      <rect x={BX} y={436} width={U} height={30} rx={5} fill="#fff" fillOpacity={0.2} stroke="#fff" strokeWidth={2} />
      <rect x={BX} y={490} width={Math.max(1, U * (t >= land ? Lg.x : v))} height={30} rx={5} fill={POS} fillOpacity={0.2} stroke={POS} strokeWidth={2.4} />
      <Lb x={BX - 16} y={461} s="1×" size={30} c="#fff" a="end" /><Lb x={BX - 16} y={515} s="LightGBM" size={28} c={POS} a="end" />
    </g>
    <Pop x={1440} y={600} t={t} at={fast - 0.05}><Pill x={1440} y={600 + drift(t, 0, 3)} s="faster training" size={44} /></Pop>
    {t >= fast && <Pulse x={1440} y={600} t={t} at={fast} c="#fff" R={200} n={2} />}
    {/* boosted trees, added one by one */}
    {Array.from({ length: nT }, (_, i) => { const x = 1060 + i * 92; const e = rp(t, trees + i * 0.28, 0.3, EIO);
      return <g key={i}><TreeG t={t} x={x} y={760} s={0.42} e={e} c={GOLD} />{i > 0 && <g opacity={e}><Lb x={x - 46} y={770} s="+" size={30} c={W(0.6)} /></g>}</g>; })}
    {nT > 0 && <Pulse x={1060 + (nT - 1) * 92} y={760} t={t} at={trees + (nT - 1) * 0.28} c={GOLD} R={90} n={1} />}
    {/* that's the engine I used */}
    <GridAt t={t} x={560} y={680} s={0.42} o={Math.max(0.3 * rp(t, 0.2, 0.4), rp(t, lgb3 - 0.1, 0.3))} />
    <Link x1={1010} y1={760} x2={760} y2={700} t={t} at={lgb3} d={0.35} c={GOLD} bend={0.15} />
    {t >= lgb3 && <Rings x={560} y={680} t={t} at={lgb3} c={GOLD} R={360} n={3} />}
    <Pop x={560} y={830} t={t} at={eng - 0.05}><Pill x={560} y={830 + drift(t, 1, 3)} s="my engine" size={44} bg={POS} /></Pop>
    {t >= used && <Pulse x={560} y={680} t={t} at={used} c={POS} R={260} n={2} />}
  </Svg>;
};

/** warning triangle glyph. */
const Warn: React.FC<{ x: number; y: number; s?: number; e?: number; t: number; o?: number }> = ({ x, y, s = 1, e = 1, t, o = 1 }) =>
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {dr("M0,-120 L130,100 L-130,100 Z", c01(e), C.peach, 6)}
    <path d="M0,-120 L130,100 L-130,100 Z" fill="none" stroke={C.peach} strokeOpacity={0.12 + 0.06 * Math.sin(t * 4)} strokeWidth={24} strokeLinejoin="round" />
    <g opacity={c01(e * 2 - 1)}><line x1={0} y1={-40} x2={0} y2={30} stroke={C.peach} strokeWidth={14} strokeLinecap="round" /><circle cx={0} cy={66} r={9} fill={C.peach} /></g>
  </g>;

// ── ldp · "the warning label": a peach warning triangle draws · ldp2 camera_shutter: López de Prado's photo + Notices of the AMS 2014 card (2014 lights) · co-authors pill ·
// y5 a 5-block year bar · c45 ROLL 0.9 s "45" with 45 dots popping (impact_soft) · "configurations": extra dashed dots beyond 45 · fool: they flicker, "can fool you".
// b = [ldp, warning, label, ldp2, prado, coauth, y5, years, data, c45, configs, fool, foolW, you]
export const X5Ldp: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ldp, warn, lab, ldp2, prado, co, y5, yrs, data, c45, cfg, fool, foolW, you] = b; const L = EXT.ldp;
  const mv = rp(t, ldp2 - 0.1, 0.55, EIO), mv2 = rp(t, y5 - 0.2, 0.5, EIO); const wx = lerp(lerp(960, 1210, mv), 1720, mv2), wy = lerp(lerp(470, 700, mv), 200, mv2), ws = lerp(lerp(1.2, 0.6, mv), 0.28, mv2);
  const land = c45 + 0.9; const k = Math.round(count(t, c45, 0.9, L.configs)); const nk = t >= land ? 1 + 0.12 * Math.exp(-(t - land) * 7) : 1;
  const DX = 1000, DY = 610, SP = 42;
  return <>
    <Svg>
      <Trail2 t={t} on={0} from={1} at={ldp2} seen={[1, 2, 3, 4]} />
      <TickRing x={960} y={470} r={330} t={t} n={120} major={10} c={W(0.2)} spin={5} e={rp(t, 0, 0.5) * (1 - mv)} />
      {t >= ldp && t < ldp2 && <Pulse x={960} y={470} t={t} at={ldp} c={C.peach} R={380} n={3} />}
      <g opacity={0.6 * (1 - mv)}><GridAt t={t} x={330} y={470} s={0.4} /></g>
      <Link x1={520} y1={470} x2={760} y2={470} t={t} at={warn} d={0.35} c={C.peach} o={1 - mv} />
      <Link x1={480} y1={470} x2={1060} y2={660} t={t} at={co} d={0.4} c={C.peach} o={0.6 * (1 - mv2)} bend={0.15} />
      <Warn x={wx} y={wy} s={ws} e={rp(t, warn - 0.15, 0.5, EIO)} t={t} />
      {t >= warn && t < ldp2 && <Rings x={960} y={470} t={t} at={warn} c={C.peach} R={420} n={3} />}
      <Pop x={960} y={720} t={t} at={lab - 0.05} out={ldp2 - 0.15}><Pill x={960} y={720} s="warning label" size={48} bg={C.peach} /></Pop>
      <Shutter x={330} y={380} w={310} h={310} t={t} at={ldp2} />
      {t >= ldp2 && <Rings x={330} y={380} t={t} at={ldp2} c={C.peach} R={300} n={3} />}
      <PCard t={t} at={prado - 0.1} head={`${L.venue} · ${L.year}`} title={"Pseudo-Mathematics and|Financial Charlatanism"} x={1210} y={300} w={940} size={44} c={C.peach} />
      <Pop x={1210} y={470} t={t} at={co - 0.05}><Pill x={1210} y={470 + drift(t, 0, 3)} s="+ Bailey · Borwein · Zhu" size={36} /></Pop>
      {t >= fool && <Pulse x={1720} y={200} t={t} at={fool} c={C.peach} R={140} n={2} />}
      {/* five years of data */}
      {Array.from({ length: L.years }, (_, i) => { const e = c01(back(t, y5 + i * 0.1, 0.35)); if (e <= 0.01) return null;
        return <rect key={i} x={170 + i * 124} y={700 - 22 * e} width={112} height={44 * e} rx={8} fill={W(0.12)} stroke="#fff" strokeWidth={2} />; })}
      <g opacity={rp(t, yrs - 0.05, 0.25)}><Big x={460} y={800} s={`${L.years} years`} size={60} c="#fff" /></g>
      <g opacity={rp(t, data - 0.05, 0.25)}><Lb x={460} y={846} s="of data" size={30} c={W(0.75)} /></g>
      {t >= data && <Big x={740} y={640} s="?" size={80} c={C.peach} o={rp(t, data, 0.3)} />}
      {/* 45 configurations (ROLL) + the ones beyond */}
      {Array.from({ length: k }, (_, i) => { const cx = DX + (i % 9) * SP, cy = DY + Math.floor(i / 9) * SP; const pz = t < land ? 1.3 : 1;
        return <circle key={i} cx={cx} cy={cy} r={12 * pz} fill={POS} fillOpacity={0.3 + 0.2 * Math.sin(t * 3 + i)} stroke={POS} strokeWidth={2} />; })}
      {t >= cfg && Array.from({ length: 15 }, (_, i) => { const e = c01(back(t, cfg + i * 0.04, 0.3)); const fl = t >= fool ? 0.35 + 0.65 * Math.abs(Math.sin(t * 9 + i * 1.7)) : 1;
        return <circle key={i} cx={DX + (9 + (i % 3)) * SP} cy={DY + Math.floor(i / 3) * SP} r={12 * e} fill="none" stroke={C.peach} strokeWidth={2} strokeDasharray="4 4" opacity={0.8 * fl} />; })}
      {t >= c45 && t < land && <Pulse x={DX + 4 * SP} y={DY + 2 * SP} t={t} at={c45} c={POS} R={220} n={2} />}
      <g opacity={rp(t, c45 - 0.05, 0.15)} transform={`translate(1680,700) scale(${nk}) translate(-1680,-700)`}><Big x={1680} y={760} s={String(k)} size={170} c={t >= land ? POS : "#fff"} /></g>
      {t >= land && <WHalo x={1680} y={700} w={240} h={130} t={t} at={land} c={POS} R={70} />}
      <g opacity={rp(t, cfg - 0.05, 0.3)}><Lb x={1680} y={820} s="configurations" size={30} c="#fff" /></g>
      {t >= fool && <rect x={DX + 9 * SP - 22} y={DY - 24} width={3 * SP + 4} height={5 * SP + 6} rx={12} fill="none" stroke={C.peach} strokeWidth={2} strokeDasharray="6 6" opacity={rp(t, fool, 0.3)} />}
      <Pop x={1500} y={540} t={t} at={foolW - 0.05}><Pill x={1500} y={540 + drift(t, 1, 3)} s="can fool you" size={44} bg={C.peach} /></Pop>
      {t >= you && <Rings x={DX + 10 * SP} y={DY + 2 * SP} t={t} at={you} c={C.peach} R={260} n={3} />}
    </Svg>
    <PersonBadge slug="marcos-lopez-de-prado" name="Marcos López de Prado" t={t} at={ldp2 - 0.05} x={330} y={380} r={140} />
  </>;
};

// ── frz · impact_metal + magnet snap: the lock from 01 SNAPS on our 20-month test bar (fingerprint freezes), "frozen" · apr riser charges the test start ·
// "test ran": a playhead runs the test bar, reaches Apr 9, 2025 on "April", the calendar chip pops on "ninth", "2025" on "twenty-five", then runs on.
// b = [frz, mine, frozen, apr, test, april, ninth, tw25]
export const X6Frz: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [frz, mine, froz, apr, test, april, ninth, tw25] = b; const BY = 700; const L = SRC.setup.months; const AX = mx(60 + 3 + 8 / 30);
  const sl = slam(t, frz); const kk = sl > 0 ? lerp(1, 1.2, (sl - 1) / 1.2) : 1; const sx = shake(t, frz, 20);
  const ph = t < april ? lerp(mx(60), AX, rp(t, test, april - test, EIO)) : lerp(AX, mx(60 + L), rp(t, tw25 + 0.1, 0.8, EIO));
  const lockO = 1 - 0.75 * rp(t, apr, 0.4); const LX = mx(60), LY = 520;
  return <Svg><g transform={`translate(${sx},0)`}>
    <Trail2 t={t} on={4} from={2} at={april} seen={[0, 1, 2, 3]} />
    <TestBar t={t} y={BY} learn={1} test={1} e={rp(t, 0, 0.5, EIO)} />
    <Fp t={t} x={LX} y={LY - 6} r={84} stop={frz} c={t >= frz ? GOLD : "#fff"} o={lockO} />
    <g opacity={lockO} transform={`translate(${LX},${LY}) scale(${kk}) translate(${-LX},${-LY})`}><Lock x={LX} y={LY} s={0.5} shut={t < frz ? 0 : 1} /></g>
    <Link x1={LX} y1={LY + 70} x2={LX} y2={BY - 20} t={t} at={frz} d={0.2} c={GOLD} o={lockO} />
    {t >= frz && <><Rings x={LX} y={LY} t={t} at={frz} c={GOLD} R={520} n={4} /><Rays x={LX} y={LY} t={t} at={frz} c="#fff" n={18} r0={110} r1={160} /></>}
    <g opacity={rp(t, mine - 0.05, 0.3)}><Big x={mx(60 + L / 2) + 40} y={600} s={`${L} months`} size={56} c="#fff" /></g>
    {t >= mine && t < apr && <Pulse x={mx(60 + L / 2)} y={BY} t={t} at={mine} c="#fff" R={200} n={2} />}
    <Pop x={760} y={520} t={t} at={froz - 0.05}><Pill x={760} y={520 + drift(t, 0, 3)} s="frozen" size={54} bg={GOLD} /></Pop>
    {t >= froz && <Pulse x={760} y={520} t={t} at={froz} c={GOLD} R={240} n={2} />}
    <Charge x={mx(60)} y={BY} t={t} end={apr} d={1.4} c="#fff" R={380} />
    {/* the playhead runs the test */}
    {t >= apr && <g><line x1={ph} x2={ph} y1={BY - 40} y2={BY + 40} stroke="#fff" strokeWidth={3} /><circle cx={ph} cy={BY} r={10 + 2 * Math.sin(t * 8)} fill="#fff" />
      <path d={`M${mx(60)},${BY} H${ph}`} stroke="#fff" strokeOpacity={0.5} strokeWidth={8} /></g>}
    {t >= apr && <Rings x={mx(60)} y={BY} t={t} at={apr} c="#fff" R={300} n={3} />}
    {t >= april && <><circle cx={AX} cy={BY} r={14} fill={POS} /><Rings x={AX} y={BY} t={t} at={april} c={POS} R={260} n={3} />
      <line x1={AX} x2={AX} y1={BY - 30} y2={lerp(BY - 30, 470, rp(t, april, 0.35, EIO))} stroke={POS} strokeWidth={2} strokeDasharray="4 6" /></>}
    <Pop x={AX} y={330} t={t} at={ninth - 0.05}><CalPage x={AX} y={330} t={t} mon="APR" day="9" s={0.9} /></Pop>
    {t >= ninth && <Rings x={AX} y={330} t={t} at={ninth} c={POS} R={300} n={3} />}
    <Pop x={AX + 230} y={330} t={t} at={tw25 - 0.05}><Pill x={AX + 230} y={330 + drift(t, 1, 3)} s="2025" size={48} /></Pop>
  </g></Svg>;
};

// ── n12 → q · the market context ONLY: the Apr 9 chip, the Nasdaq logo on "Nasdaq", "Nasdaq Composite" on "Composite", n12b SLAM "+12.16%" (mint), "in one day" a day ring sweeps,
// n2 "2nd-best day ever" (mint pill + #1/#2 medals).   b = [n12, nasdaq, composite, n12b, point, six, percent, oneDay, day, n2, second, ever]
export const X7Apr: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [n12, nas, comp, n12b, pt, six, pc, one, day, n2, sec, ever] = b; const A = EXT.apr9;
  const sl = slam(t, n12b); const kk = sl > 0 ? lerp(1, 1.18, (sl - 1) / 1.2) : 1; const sx = shake(t, n12b, 22);
  const dsw = rp(t, one - 0.05, 0.7, EIO);
  return <>
    <Svg><g transform={`translate(${sx},0)`}>
      <Trail2 t={t} on={4} at={0} seen={[0, 1, 2, 3]} />
      <CalPage x={300} y={330} t={t} mon="APR" day="9" />
      <Pill x={300} y={470} s="2025" size={40} />
      <Link x1={410} y1={330} x2={790} y2={300} t={t} at={nas} d={0.35} c={W(0.5)} />
      <TickRing x={960} y={300} r={170} t={t} n={90} major={9} c={W(0.3)} spin={6} e={rp(t, nas - 0.2, 0.5, EIO)} />
      {t >= nas && <Rings x={960} y={290} t={t} at={nas} c="#fff" R={320} n={2} />}
      <g opacity={rp(t, comp - 0.05, 0.3)}><Lb x={960} y={385} s="Nasdaq Composite" size={40} c="#fff" /></g>
      {t >= comp && t < n12b && <Pulse x={960} y={370} t={t} at={comp} c="#fff" R={200} n={2} />}
      <Charge x={960} y={565} t={t} end={n12b} d={0.6} c={POS} R={420} />
      {t >= n12b && <g transform={`translate(960,560) scale(${kk}) translate(-960,-560)`}><Big x={960} y={640} s={pct(A.nasdaqComp, "+", 2)} size={220} c={POS} /></g>}
      {t >= n12b && <><WHalo x={960} y={565} w={880} h={190} t={t} at={n12b + 0.05} c={POS} R={110} /><Rays x={960} y={565} t={t} at={n12b} c={POS} n={22} r0={470} r1={160} /></>}
      {[pt, six, pc].map((a, i) => t >= a && t < a + 0.9 ? <Pulse key={i} x={300} y={330} t={t} at={a} c={POS} R={220} n={1} /> : null)}
      {/* one day */}
      <g opacity={rp(t, one - 0.1, 0.3)}>
        <TickRing x={1640} y={620} r={120} t={t} n={78} major={13} c={W(0.5)} spin={0} />
        {dsw > 0.002 && <path d={arc(1640, 620, 104, 0, Math.min(0.9999, dsw))} fill="none" stroke={POS} strokeWidth={6} strokeLinecap="round" />}
        <Big x={1640} y={644} s="1" size={80} c={dsw >= 1 ? POS : "#fff"} /><Lb x={1640} y={684} s="day" size={30} c={W(0.75)} />
      </g>
      {t >= day && <WHalo x={1640} y={620} w={270} h={270} t={t} at={day} c={POS} R={70} />}
      {/* 2nd-best day ever */}
      <Pop x={960} y={790} t={t} at={sec - 0.05}><Pill x={960} y={790 + drift(t, 0, 3)} s={A.rank} size={50} bg={POS} /></Pop>
      {t >= sec && <Rings x={960} y={790} t={t} at={sec} c={POS} R={420} n={3} />}
      <g opacity={rp(t, n2 - 0.05, 0.3)}>
        <circle cx={230} cy={700} r={48} fill="none" stroke={W(0.4)} strokeWidth={2} strokeDasharray="5 6" /><Lb x={230} y={714} s="#1" size={36} c={W(0.5)} />
      </g>
      <Pop x={380} y={700} t={t} at={sec - 0.05}><circle cx={380} cy={700} r={62 + 3 * Math.sin(t * 4)} fill="rgba(4,9,13,0.6)" stroke={POS} strokeWidth={3} /><Lb x={380} y={716} s="#2" size={46} c={POS} w={500} /></Pop>
      {t >= ever && <Pulse x={380} y={700} t={t} at={ever} c={POS} R={200} n={3} />}
    </g></Svg>
    <LogoAt slug="nasdaq" t={t} at={nas - 0.05} x={960} y={290} h={84} />
  </>;
};

// ── q · our machine lights on "machine", "765" counts on "seven…sixty-five", a link runs to the Apr 9 chip on "do", the "?" lands over it on "day".
// b = [q, what, machine, seven, sf, inputs, doW, day, that]
export const X8Q: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [q, what, mac, sev, sf, inp, doW, day, that] = b; const land = sf + 0.15; const v = Math.round(count(t, sev, land - sev, SRC.feat.total));
  const lit = [0, 1, 2, 3].map((i) => 0.25 + 0.75 * rp(t, mac + i * 0.12, 0.35));
  return <Svg>
    <Trail2 t={t} on={4} at={0} seen={[0, 1, 2, 3]} />
    <TickRing x={620} y={470} r={380} t={t} n={150} major={10} c={W(0.2)} spin={6} e={rp(t, q, 0.6, EIO)} />
    <GridAt t={t} x={620} y={450} s={0.72} lit={lit} />
    {t >= mac && <Rings x={620} y={450} t={t} at={mac} c={GOLD} R={480} n={3} />}
    <g opacity={rp(t, sev - 0.05, 0.15)}><Big x={600} y={760} s={fmtN(v)} size={130} c={t >= land ? GOLD : "#fff"} /></g>
    {t >= land && <WHalo x={600} y={715} w={300} h={110} t={t} at={land} c={GOLD} R={70} />}
    <Pop x={880} y={720} t={t} at={inp - 0.05}><Pill x={880} y={720 + drift(t, 0, 3)} s="inputs" size={44} /></Pop>
    <g opacity={1 - 0.75 * rp(t, day - 0.1, 0.3)}>
      <CalPage x={1450} y={400} t={t} mon="APR" day="9" />
      <Lb x={1450} y={580} s={pct(EXT.apr9.nasdaqComp, "+", 2)} size={56} c={POS} w={500} /><Lb x={1450} y={622} s="Nasdaq Composite" size={28} c={W(0.7)} />
    </g>
    {t >= what && t < day && <Pulse x={1450} y={400} t={t} at={what} c="#fff" R={240} n={2} />}
    <Link x1={960} y1={450} x2={1330} y2={410} t={t} at={doW} d={0.3} c={GOLD} bend={-0.1} />
    <QMark t={t} x={1450} y={420} size={230} at={day - 0.05} fs={false} />
    {t >= that && <Pulse x={620} y={450} t={t} at={that} c={C.peach} R={420} n={3} />}
  </Svg>;
};
