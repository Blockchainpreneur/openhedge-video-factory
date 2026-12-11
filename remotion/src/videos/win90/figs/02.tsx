// WIN90 v1 · 02_setup — why now (dated real artifacts as thin-line cards on a date rail), the comment and its rules, the pivot rule, the 5 rounds.
// Montage facts (BRIEF list + narration only): CME Group · May 6, 2019 · Micro E-mini Nasdaq-100 · $2 / point · 1,000,000 contracts · < 3 days;
// CME Group · Nov 2025 · +72% · 2.2M contracts / day; FOW · Jun 10, 2025 · 150,000 → 500,000+ retail traders.
// His claim: 25 / 5 (SRC.claim.sl/tp), 83% (SRC.claim.be), 300+ (SRC.claim.trades), 89–91% (SRC.claim.lo/hi, TEAL), streak 5 (SRC.claim.streak), 10 bars (SRC.claim.pivotBars).
// FIRST MINUTE (up to `crowd`) and the rest of 02: NO coral anywhere (stop band = white dashed), no minus numbers, his numbers shown as his claim (TEAL), with respect.
// The crowd dot field and the candle lattice/pivot slots are schematic (unlabelled, no values); +72% bars are to scale (1 : 1.72), unlabelled except "+72%".
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, POS, C, display, Link, Pulse, TickRing, count, fmtN, GA, rng } from "../motifs";
import { QMark } from "../story";
import { SRC, EXT } from "../data";
import { DialW, BracketW, Comment, CandleGlyph, Pop, Halo, Rings, Rays, back, drift, sc, slamK, slam } from "./01";

const CL = SRC.claim;
/** Date rail (2019 → 2027) across the top. */
const RX = (y: number) => 180 + (y - 2019) * 190;
type Mark = { y: number; lab: string; at: number; c?: string; a?: "start" | "middle" | "end" };
export const Rail: React.FC<{ t: number; marks: Mark[]; e?: number; now?: number; o?: number }> = ({ t, marks, e = 1, now, o = 1 }) => <g opacity={o}>
  <line x1={RX(2019)} x2={lerp(RX(2019), RX(2027), e)} y1={120} y2={120} stroke={W(0.55)} strokeWidth={1.8} />
  {Array.from({ length: 8 }, (_, i) => { const y = 2019 + i; const x = RX(y); return <g key={y} opacity={c01(e * 8 - i)}><line x1={x} x2={x} y1={110} y2={130} stroke={W(0.5)} strokeWidth={1.6} />
    {Array.from({ length: 11 }, (_, m) => <line key={m} x1={x + (m + 1) * 190 / 12} x2={x + (m + 1) * 190 / 12} y1={116} y2={124} stroke={W(0.25)} strokeWidth={1} />)}
    <Lb x={x + 8} y={92} s={`${y}`} size={28} c={W(0.55)} a="start" /></g>; })}
  {[0, 1].map((k) => { const ph = ((t * 0.12) + k / 2) % 1; return <circle key={k} cx={lerp(RX(2019), RX(2027), ph)} cy={120} r={3.5} fill="#fff" opacity={0.6 * e} />; })}
  {marks.map((m, i) => { const s = back(t, m.at, 0.4); if (s <= 0) return null; const x = RX(m.y); const c = m.c ?? "#fff";
    return <g key={i}><circle cx={x} cy={120} r={10 * s} fill={c} /><circle cx={x} cy={120} r={16 + 3 * Math.sin(t * 3 + i)} fill="none" stroke={c} strokeOpacity={0.6} strokeWidth={1.4} />
      <Lb x={x + (m.a === "end" ? -10 : m.a === "start" ? 10 : 0)} y={168} s={m.lab} size={28} c={c} o={c01(s)} a={m.a ?? "middle"} /><Rings x={x} y={120} t={t} at={m.at} c={c} R={120} n={2} /></g>; })}
  {now !== undefined && <Pop x={RX(2026.92)} y={168} t={t} at={now}><Pill x={RX(2026.92)} y={170} s="now" size={28} /></Pop>}
</g>;

/** A thin-line source card: title (venue · date) + one subtitle line. Slides up at `at`, line 2 at `at2`. */
export const SrcCard: React.FC<{ t: number; x: number; y: number; w: number; l1: string; l2: string; at: number; at2?: number; o?: number; c?: string }> = ({ t, x, y, w, l1, l2, at, at2, o = 1, c = "#fff" }) => {
  const g = rp(t, at, 0.45, EZ); if (g <= 0) return null; const fl = t >= at + 0.3 ? 1 - rp(t, at + 0.3, 0.3) : 0;
  return <g opacity={o * g} transform={`translate(0,${(1 - g) * 140})`}>
    <rect x={x} y={y} width={w} height={170} rx={20} fill="rgba(4,9,13,0.72)" stroke={c} strokeOpacity={0.6} strokeWidth={2} />
    <rect x={x} y={y} width={6} height={170} rx={3} fill={c} />
    <Lb x={x + 40} y={y + 60} s={l1} size={32} a="start" c={W(0.7)} />
    <Lb x={x + 40} y={y + 128} s={l2} size={46} a="start" c="#fff" o={rp(t, at2 ?? at, 0.35)} />
    {fl > 0 && <rect x={x} y={y} width={w} height={170} rx={20} fill="#fff" opacity={0.35 * fl} />}
  </g>;
};

// ── ctx → nov · TRANSITION ("?" → date rail) · cme PAPER_SLIDE (card "CME Group · May 6, 2019") · two COIN ("$2 / point") · small POP (dots spring around the coin)
// · mil ROLL 1.0 s "1,000,000" contracts → "< 3 days" (3 day rings).  b = [now, cme, micro, two, point, small, anyone, mil, contracts, three, days]
export const S1Launch: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bNow, bCme, bMicro, bTwo, bPoint, bSmall, bAny, bMil, bCon, bThree, bDays] = b; const q = rp(t, 0.1, 0.7, EIO); const v = count(t, bMil, 1.0, 1000000); const land = bMil + 1.0;
  const flip = Math.abs(Math.cos((t - bTwo) * 3.2)); const coin = back(t, bTwo - 0.05, 0.4);
  return <Svg>
    <Rail t={t} e={rp(t, 0, 0.8, EZ)} now={bNow} marks={[{ y: 2019 + 4 / 12, lab: "May 2019", at: bCme }]} />
    {t < bTwo && <g opacity={(1 - 0.65 * rp(t, bCme - 0.2, 0.6)) * (1 - rp(t, bTwo - 0.4, 0.35))}>
      <g transform={sc(380, 470, lerp(1, 0.75, rp(t, 0, bCme, EIO)))}><DialW t={t} x={380} y={470} r={170} v={CL.win} at={-2} d={0.1} col="#fff" dec={0} big={86} label="his rules" /></g>
      <g transform={sc(1540, 470, lerp(1, 0.75, rp(t, 0, bCme, EIO)))}><DialW t={t} x={1540} y={470} r={170} v={EXT.ren.right} at={-2} d={0.1} col={GOLD} dec={2} big={74} label="Renaissance" labC={GOLD} /></g>
      <Link x1={560} y1={470} x2={RX(2026.92)} y2={140} t={t} at={0.3} d={0.5} c="#fff" bend={0.1} />
      <Link x1={1360} y1={470} x2={RX(2026.92)} y2={140} t={t} at={0.45} d={0.5} c={GOLD} bend={-0.1} />
      {t >= bNow && <Rings x={RX(2026.92)} y={120} t={t} at={bNow} c="#fff" R={260} n={3} />}
      <Pulse x={960} y={470} t={t} at={0.5} c={C.peach} R={300} n={2} />
    </g>}
    {q < 1 && <g transform={`translate(${lerp(960, RX(2026.92), q)},${lerp(450, 120, q)}) scale(${lerp(1, 0.12, q)}) translate(-960,-450)`} opacity={1 - q * 0.8}><QMark t={t + 3} x={960} y={450} size={300} fs={false} /></g>}
    <Link x1={RX(2019 + 4 / 12)} y1={140} x2={300} y2={240} t={t} at={bCme + 0.1} d={0.35} c="#fff" />
    <SrcCard t={t} x={160} y={240} w={820} l1="CME Group · May 6, 2019" l2="Micro E-mini Nasdaq-100" at={bCme} at2={bMicro} />
    {/* $2 per point */}
    {coin > 0 && <g transform={sc(1400, 400, coin)}>
      <circle cx={1400} cy={400} r={120} fill="rgba(4,9,13,0.6)" stroke={POS} strokeWidth={2.6} />
      <ellipse cx={1400} cy={400} rx={120 * flip} ry={120} fill="none" stroke={W(0.3)} strokeWidth={1.4} />
      <TickRing x={1400} y={400} r={136} t={t} n={60} major={5} c={POS} spin={12} o={0.6} />
      <Big x={1400} y={432} s="$2" size={100} c="#fff" />
    </g>}
    <Pop x={1400} y={590} t={t} at={bPoint - 0.1}><Pill x={1400} y={590} s="$2 / point" size={40} bg={POS} /></Pop>
    {/* small enough for almost anyone */}
    {Array.from({ length: 34 }, (_, i) => { const a = i * GA; const r = 175 + (i % 5) * 22; const s = back(t, bSmall + i * 0.02, 0.3); if (s <= 0) return null;
      return <circle key={i} cx={1400 + Math.cos(a + t * 0.2) * r} cy={400 + Math.sin(a + t * 0.2) * r * 0.9} r={6 * s} fill={i % 4 ? W(0.75) : POS} />; })}
    <Pop x={1400} y={700} t={t} at={bAny - 0.1}><Pill x={1400} y={700} s="almost anyone" size={36} /></Pop>
    {/* a million contracts in under three days */}
    <g opacity={rp(t, bMil - 0.1, 0.2)} transform={sc(560, 600, slamK(t, land, 0.1))}><Big x={560} y={630} s={fmtN(Math.round(v))} size={124} c={t >= land ? POS : "#fff"} /></g>
    {t >= land && <Halo x={560} y={590} t={t} at={land} c={POS} r0={220} R={150} />}
    <Pop x={560} y={700} t={t} at={bCon - 0.05}><Pill x={560} y={700} s="contracts" size={34} /></Pop>
    <Pop x={470} y={800} t={t} at={bThree - 0.1}><Pill x={470} y={800} s="< 3 days" size={42} bg={POS} /></Pop>
    {[0, 1, 2].map((k) => { const s = back(t, bThree + k * 0.12, 0.3); return s > 0 ? <g key={k} transform={sc(640 + k * 64, 800, s)}><circle cx={640 + k * 64} cy={800} r={24} fill={POS} fillOpacity={0.25} stroke={POS} strokeWidth={2} />
      <Lb x={640 + k * 64} y={810} s={`${k + 1}`} size={28} c="#fff" /></g> : null; })}
    {t >= bDays && <Pulse x={704} y={800} t={t} at={bDays} c={POS} R={140} n={2} />}
  </Svg>;
};

// ── nov → crowd · WHOOSH_TICK (card "CME Group · Nov 2025") · "+72%" (two bars to scale 1 : 1.72) · n22 ROLL 1.2 s "2.2M" contracts / day
// · retail DATA_STREAM (card "FOW · Jun 10, 2025"; dots stream) · "500,000+" ring · r150 ROLL 1.0 s "150,000" inner ring (area to scale) → grows to 500,000+ over "five years".
// b = [november, volume, jumped, seventy-two, n22, day, retail, five, traders, r150, years]
export const S2Growth: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bNov, bVol, bJump, b72, bN22, bDay, bRet, bFive, bTr, bR150, bYears] = b; const v22 = count(t, bN22, 1.2, 2.2); const land22 = bN22 + 1.2;
  const dim = 1 - 0.6 * rp(t, bRet, 0.5); const L = 330; const b1 = rp(t, bVol, 0.45, EZ), b2 = rp(t, bJump, 0.6, EZ);
  const CX = 1240, CY = 630, R5 = 180, R1 = R5 * Math.sqrt(150 / 500); const v150 = count(t, bR150, 1.0, 150000); const grow = rp(t, bYears, 0.7, EZ);
  return <Svg>
    <Rail t={t} e={1} marks={[{ y: 2019 + 4 / 12, lab: "", at: -1 }, { y: 2025 + 10 / 12, lab: "Nov 2025", at: 0.02, c: POS, a: "start" }, { y: 2025 + 5 / 12, lab: "Jun 2025", at: bRet, c: "#fff", a: "end" }]} />
    <g opacity={0.5 * (1 - rp(t, bVol, 0.5))}>
      <g transform={sc(1400, 400, lerp(1, 0.6, rp(t, 0, 0.6, EZ)))}><circle cx={1400} cy={400} r={120} fill="rgba(4,9,13,0.6)" stroke={POS} strokeWidth={2.6} />
        <TickRing x={1400} y={400} r={136} t={t} n={60} major={5} c={POS} spin={12} o={0.6} /><Big x={1400} y={432} s="$2" size={100} c="#fff" /></g>
      <Big x={1400} y={640} s="1,000,000" size={64} c={POS} /><Lb x={1400} y={690} s="May 2019" size={28} c={W(0.6)} />
    </g>
    <Link x1={RX(2025 + 10 / 12)} y1={140} x2={700} y2={240} t={t} at={bNov} d={0.4} c={POS} />
    {t >= bNov && <Pulse x={540} y={315} t={t} at={bNov} c={POS} R={260} n={2} />}
    <g opacity={dim}>
      <SrcCard t={t} x={160} y={230} w={760} l1="CME Group · Nov 2025" l2="Micro Nasdaq volume" at={0.02} at2={bNov} c={POS} />
      {/* +72 %: two bars to scale */}
      <rect x={160} y={460} width={L * b1} height={34} rx={6} fill={W(0.35)} />
      <rect x={160} y={516} width={L * 1.72 * b2} height={34} rx={6} fill={POS} fillOpacity={0.7} />
      <Pop x={160 + L * 1.72 + 110} y={533} t={t} at={b72 - 0.1}><Pill x={160 + L * 1.72 + 110} y={533} s="+72%" size={44} bg={POS} /></Pop>
      {t >= b72 && <Rings x={160 + L * 1.72} y={533} t={t} at={b72} c={POS} R={200} n={2} />}
      <g opacity={rp(t, bN22 - 0.1, 0.2)} transform={sc(400, 700, slamK(t, land22, 0.1))}><Big x={400} y={720} s={`${v22.toFixed(1)}M`} size={150} c={t >= land22 ? POS : "#fff"} /></g>
      {t >= land22 && <Halo x={400} y={670} t={t} at={land22} c={POS} r0={200} R={140} />}
      <Pop x={400} y={800} t={t} at={bDay - 0.15}><Pill x={400} y={800} s="contracts / day" size={36} /></Pop>
    </g>
    {/* retail traders */}
    <SrcCard t={t} x={1000} y={230} w={760} l1="FOW · Jun 10, 2025" l2="CME retail traders" at={bRet} />
    {t >= bRet && Array.from({ length: 16 }, (_, i) => { const u = ((t - bRet) * 0.9 + i / 16) % 1; const x0 = 1100 + (i * 41) % 560; return <circle key={i} cx={lerp(x0, CX, u)} cy={lerp(410, CY, u)} r={4} fill={i % 3 ? "#fff" : POS} opacity={0.8 * Math.sin(u * Math.PI) * (1 - rp(t, bR150 + 1.2, 0.5))} />; })}
    {t >= bFive - 0.05 && <g>
      <circle cx={CX} cy={CY} r={R5 * back(t, bFive - 0.05, 0.45)} fill={POS} fillOpacity={0.05 + 0.1 * grow} stroke={grow > 0 ? POS : "#fff"} strokeWidth={2.4} strokeDasharray={grow > 0.99 ? undefined : "8 8"} />
      <TickRing x={CX} y={CY} r={R5 + 16} t={t} n={72} major={6} c={W(0.35)} spin={5} e={rp(t, bFive, 0.6)} />
      <Big x={CX + R5 + 40} y={CY - 10} s="500,000+" size={80} c={grow > 0.5 ? POS : "#fff"} a="start" o={rp(t, bFive, 0.3)} />
      <Lb x={CX + R5 + 44} y={CY + 36} s="retail traders" size={30} c={W(0.7)} a="start" o={rp(t, bTr - 0.1, 0.3)} />
    </g>}
    {t >= bR150 && <g>
      <circle cx={CX} cy={CY} r={lerp(R1 * rp(t, bR150, 1.0, EZ), R5, grow)} fill="#fff" fillOpacity={0.1 * (1 - grow)} stroke="#fff" strokeWidth={2.4} opacity={1 - 0.7 * grow} />
      <Big x={CX + R5 + 40} y={CY + 110} s={fmtN(Math.round(v150))} size={60} c={W(0.85)} a="start" />
      <Lb x={CX + R5 + 44} y={CY + 150} s="five years earlier" size={28} c={W(0.55)} a="start" o={rp(t, bYears, 0.3)} />
    </g>}
    {t >= bYears && <Rings x={CX} y={CY} t={t} at={bYears} c={POS} R={260} n={3} />}
  </Svg>;
};

/** Crowd field: phyllotaxis dots (schematic, unlabelled). */
const Crowd: React.FC<{ t: number; at: number; k?: number; o?: number; x?: number; y?: number; R?: number }> = ({ t, at, k = 1, o = 1, x = 960, y = 520, R = 330 }) => <g opacity={o} transform={sc(x, y, k)}>
  {Array.from({ length: 420 }, (_, i) => { const rr = R * Math.sqrt((i + 0.5) / 420), a = i * GA + t * 0.04; const s = back(t, at + (i / 420) * 0.6, 0.3); if (s <= 0) return null;
    return <circle key={i} cx={x + Math.cos(a) * rr} cy={y + Math.sin(a) * rr * 0.86} r={4.2 * s + 0.8 * Math.sin(t * 3 + i)} fill={i % 9 ? W(0.7) : POS} />; })}
</g>;

// ── crowd → cmt · POP_BUBBLE_MULTI: the crowd dot field pops; "1-minute Nasdaq scalp"; "isn't a niche" (a tiny ring, struck white); "a crowd" (field swells).
// b = [one-minute, scalp, niche, crowd]
export const S3Crowd: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [b1m, bScalp, bNiche, bCrowd] = b; const k = lerp(1, 1.12, rp(t, bCrowd, 0.5, EZ));
  return <Svg>
    <Rail t={t} e={1} o={0.5} marks={[{ y: 2019 + 4 / 12, lab: "", at: -1 }, { y: 2025 + 5 / 12, lab: "", at: -1 }, { y: 2025 + 10 / 12, lab: "", at: -1, c: POS }]} />
    <Crowd t={t} at={0} k={k} />
    <TickRing x={960} y={520} r={370 * k} t={t} n={120} major={10} c={W(0.25)} spin={-3} e={rp(t, 0, 0.8)} />
    <Pop x={960} y={260} t={t} at={b1m - 0.1}><Pill x={960} y={260} s={t >= bScalp - 0.1 ? "1-minute Nasdaq scalp" : "1-minute"} size={42} /></Pop>
    <g opacity={rp(t, bNiche - 0.4, 0.3) * (1 - rp(t, bCrowd, 0.4))} transform={sc(1640, 460, back(t, bNiche - 0.4, 0.4) || 0.001)}>
      <circle cx={1640} cy={460} r={60} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={2} />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={1640 + Math.cos(i * 1.6 + t) * 26} cy={460 + Math.sin(i * 1.6 + t) * 26} r={5} fill="#fff" />)}
      <Lb x={1640} y={570} s="niche" size={32} c={W(0.8)} />
      <line x1={1560} y1={600} x2={1720} y2={320} stroke="#fff" strokeWidth={4} strokeLinecap="round" pathLength={1} strokeDasharray={`${rp(t, bNiche, 0.3)} 1`} />
    </g>
    {t >= bCrowd && <><Rings x={960} y={520} t={t} at={bCrowd} c={POS} R={520} n={3} /><Halo x={960} y={520} t={t} at={bCrowd} c="#fff" r0={380} R={160} /></>}
    <Pop x={960} y={520} t={t} at={bCrowd - 0.05}><Pill x={960} y={520} s="a crowd" size={60} bg={POS} /></Pop>
  </Svg>;
};

/** 21 candle slots (10 · 1 · 10), schematic heights, the centre highest = pivot high. `flip` 0→1 mirrors vertically (pivot low). No prices. */
const PIV = (() => { const R = rng(21); return Array.from({ length: 21 }, (_, i) => { const d = Math.abs(i - 10); return { top: 60 + 15 * (10 - d) + (i === 10 ? 12 : (R() - 0.5) * 12), body: 26 + R() * 30, up: R() < 0.5 }; }); })();
export const Pivot21: React.FC<{ t: number; x0: number; dx: number; base: number; k?: number; flip?: number; at?: number; lit?: number; left?: number; right?: number; o?: number; ex?: number }> =
  ({ t, x0, dx, base, k = 1, flip = 0, at = 0, lit = 0, left = 0, right = 0, o = 1, ex = 0 }) => {
  const ym = base - 130 * k; const top = (i: number) => base - PIV[i].top * k;
  return <g opacity={o} transform={`translate(0,${ym}) scale(1,${1 - 2 * flip}) translate(0,${-ym})`}>
    {PIV.map((p, i) => { const x = x0 + i * dx; const s = back(t, at + Math.abs(i - 10) * 0.03, 0.35); if (s <= 0) return null; const ctr = i === 10;
      const hl = ctr ? lit : i < 10 ? left : right; const col = ctr && lit > 0 ? POS : hl > 0 ? "#fff" : W(0.45); const y0 = top(i), yb = y0 + 14 * k, h = p.body * k;
      return <g key={i} opacity={c01(s)} transform={`translate(0,${(1 - Math.min(1, s)) * 30})`}>
        <line x1={x} x2={x} y1={y0} y2={yb + h + 24 * k} stroke={col} strokeWidth={ctr ? 3 : 2} />
        <rect x={x - 9 * Math.max(1, k * 0.9)} y={yb} width={18 * Math.max(1, k * 0.9)} height={h} fill={col} fillOpacity={ctr && lit > 0 ? 0.4 : 0.18} stroke={col} strokeWidth={ctr ? 2.6 : 1.6} />
      </g>; })}
    {ex > 0 && <line x1={x0 - 30} x2={lerp(x0 + 10 * dx, x0 + 20 * dx + 30, 1)} y1={top(10)} y2={top(10)} stroke={POS} strokeWidth={1.6} strokeDasharray="6 7" pathLength={1} opacity={ex} />}
  </g>;
};

// ── cmt → stop · WHOOSH+SHUTTER: the comment card flies into the crowd and lands; rules TYPE_BURST: a pivot (21 slots) builds, "10" left / "10" right, "support" / "resistance".
// b = [comment, landed, rules, pivot, ten, left, right, support, resistance]
export const C1Comment: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bCom, bLand, bRules, bPiv, , bL, bR, bSup, bRes] = b; const g = rp(t, 0, 0.5, EZ); const cx = lerp(1300, 140, g), cy = lerp(-300, 250, g); const fl = t >= 0.45 ? 1 - rp(t, 0.45, 0.3) : 0;
  const PX = 1060, DX = 34, BASE = 560;
  return <Svg>
    <Crowd t={t + 5} at={0} k={1.12} o={0.18} />
    <g transform={sc(cx + 400, cy + 150, lerp(0.5, 1, g))}>
      <Comment t={t} x={cx} y={cy} w={800} lines={["Risk 25 points to make 5", "One minute time frame", "Thank me later"]} lt={[-1, -1, -1]} head={bCom - 0.3} />
      {fl > 0 && <rect x={cx} y={cy} width={800} height={344} rx={24} fill="#fff" opacity={0.7 * fl} />}
    </g>
    {t >= bLand && <Rings x={540} y={420} t={t} at={bLand} c="#fff" R={460} n={2} />}
    <Pop x={540} y={680} t={t} at={bCom - 0.05}><Pill x={540} y={680} s="a comment" size={36} /></Pop>
    {/* the rule: a pivot with 10 bars left and right */}
    <g opacity={rp(t, bRules - 0.05, 0.2)}>
      <Pivot21 t={t} x0={PX} dx={DX} base={BASE} k={1} at={bRules} lit={rp(t, bPiv, 0.3)} left={rp(t, bL - 0.3, 0.3)} right={rp(t, bR - 0.2, 0.3)} />
      {[[PX, PX + 9 * DX, bL - 0.3], [PX + 11 * DX, PX + 20 * DX, bR - 0.2]].map(([a, z, at], i) => { const e = rp(t, at, 0.35, EIO); return e > 0 ? <g key={i}>
        <path d={`M${a},${BASE + 70} L${a},${BASE + 86} L${z},${BASE + 86} L${z},${BASE + 70}`} fill="none" stroke="#fff" strokeWidth={2} pathLength={1} strokeDasharray={`${e} 1`} />
        <Big x={(a + z) / 2} y={BASE + 150} s={`${CL.pivotBars}`} size={56} c="#fff" o={e} /></g> : null; })}
      <Pop x={PX + 10 * DX} y={300} t={t} at={bPiv - 0.05}><Pill x={PX + 10 * DX} y={300} s="pivot" size={36} bg={POS} /></Pop>
      {t >= bPiv && <Rings x={PX + 10 * DX} y={BASE - 220} t={t} at={bPiv} c={POS} R={200} n={2} />}
    </g>
    <Pop x={1180} y={830} t={t} at={bSup - 0.05}><Pill x={1180} y={830} s="support" size={36} bg={POS} /></Pop>
    <Pop x={1520} y={830} t={t} at={bRes - 0.05}><Pill x={1520} y={830} s="resistance" size={36} /></Pop>
  </Svg>;
};

// ── stop → test · PILL_DOWN: stop band 25 pts (white dashed — no coral in 02) · tgt PILL_UP: target 5 pts (mint) · be DING: his break-even 83% (gold dial).
// b = [twenty-five, tgt, five, be, break-even, eighty-three]
export const C2Bet: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [b25, bT, b5, bBe, , b83] = b; const X = 420, Y = 330, Wd = 700, PPP = 16; const cg = rp(t, 0, 0.5, EZ);
  return <Svg>
    <Comment t={t + 5} x={90} y={40} w={790} lines={["Risk 25 points to make 5"]} lt={[-1]} o={0.5} size={40} hl={0} />
    <BracketW t={t} x={X} y={Y} w={Wd} ppp={PPP} atS={0.02} atT={bT} cool labS="stop 25 pts" labT="target 5 pts" lx={X + Wd + 50} />
    <CandleGlyph x={lerp(300, 520, cg)} y={Y} s={0.3} c={POS} o={0.9 * cg} />
    {t >= b25 && <Pulse x={X + Wd / 2} y={Y + 200} t={t} at={b25} c="#fff" R={260} n={2} />}
    {t >= bT && <Rings x={X + Wd / 2} y={Y - 40} t={t} at={bT} c={POS} R={300} n={3} />}
    {t >= b5 && <Pulse x={X + Wd + 120} y={Y - 40} t={t} at={b5} c={POS} R={140} n={2} />}
    {/* his break-even */}
    <g opacity={rp(t, bBe - 0.05, 0.25)}>
      <DialW t={t} x={1600} y={570} r={170} v={CL.be} at={bBe} d={1.2} col={GOLD} dec={0} big={96} label="his break-even" labC={GOLD} e={rp(t, bBe - 0.05, 0.5)} />
    </g>
    {t >= bBe && <Halo x={1600} y={570} t={t} at={bBe} c={GOLD} r0={180} R={160} />}
    {t >= b83 && <Rays x={1600} y={570} t={t} at={b83} c={GOLD} n={18} r0={200} r1={110} />}
    <Link x1={X + Wd + 260} y1={Y + 210} x2={1440} y2={540} t={t} at={bBe} d={0.4} c={GOLD} />
  </Svg>;
};

/** Thin-line month calendar glyph (7 × 5 cells). `fill` lights cells (schematic). */
const Cal: React.FC<{ t: number; x: number; y: number; e: number; fill: number }> = ({ t, x, y, e, fill }) => <g opacity={e} transform={`translate(${x},${y}) scale(1,${lerp(0.2, 1, e)})`}>
  <rect x={-150} y={-120} width={300} height={250} rx={14} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2} />
  <line x1={-150} x2={150} y1={-80} y2={-80} stroke={W(0.5)} strokeWidth={1.4} />
  {Array.from({ length: 35 }, (_, i) => { const cx = -125 + (i % 7) * 41.5, cy = -55 + Math.floor(i / 7) * 40; const on = i / 35 < fill;
    return <rect key={i} x={cx} y={cy} width={30} height={28} rx={5} fill={on ? TEAL : "none"} fillOpacity={0.35 + 0.15 * Math.sin(t * 3 + i)} stroke={on ? TEAL : W(0.3)} strokeWidth={1.2} />; })}
</g>;

// ── test → respect · SWITCH: "last month" calendar · n300 ROLL 0.8 s "300+" trades · w90 R→BIG_REVEAL: TEAL claim band 89–91% on the dial ("his claim")
// · ls5 TICK: "max losing streak" 5 (five white squares).  b = [month, n300, w90, ninety-one, ls5, five]
export const C3Test: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bMonth, bN, bW, b91, bLs, b5] = b; const n = count(t, bN, 0.8, CL.trades); const landN = bN + 0.8; const rv = slam(t, bW);
  return <Svg>
    <Cal t={t} x={330} y={330} e={rp(t, 0, 0.4, EZ)} fill={rp(t, bN, 0.8, EIO)} />
    <Pop x={330} y={520} t={t} at={bMonth - 0.1}><Pill x={330} y={520} s="last month" size={36} bg={TEAL} /></Pop>
    <g opacity={rp(t, bN - 0.1, 0.2)} transform={sc(330, 680, slamK(t, landN, 0.12))}><Big x={330} y={710} s={`${Math.round(n)}${t >= landN ? "+" : ""}`} size={130} c="#fff" /></g>
    <Lb x={330} y={770} s="trades" size={32} c={W(0.75)} o={rp(t, bN, 0.3)} />
    {t >= landN && <Halo x={330} y={665} t={t} at={landN} c="#fff" r0={120} R={120} />}
    {/* his claim on the dial */}
    <DialW t={t} x={1000} y={460} r={250} v={CL.hi} at={bW - 0.9} d={0.9} col={TEAL} big={110} txt="" band={[CL.lo, CL.hi]} bandCol={TEAL} bandAt={bW} be={CL.be} e={rp(t, 0.1, 0.6)} />
    {rv > 0 && <g transform={sc(1000, 460, lerp(1, 1.25, (rv - 1) / 1.2))}><Big x={1000} y={498} s={`${CL.lo}–${CL.hi}%`} size={110} c={TEAL} /></g>}
    <Lb x={1000} y={570} s="his claim" size={32} c={TEAL} o={rp(t, bW + 0.2, 0.3)} />
    {t >= bW && <><Rays x={1000} y={460} t={t} at={bW} c={TEAL} n={24} r0={270} r1={160} /><Rings x={1000} y={460} t={t} at={bW} c={TEAL} R={420} n={3} /></>}
    {t >= b91 && <Pulse x={1000} y={460} t={t} at={b91} c={TEAL} R={300} n={2} />}
    <Link x1={480} y1={560} x2={760} y2={470} t={t} at={bW - 0.5} d={0.4} c={TEAL} />
    {/* max losing streak 5 */}
    <Pop x={1620} y={300} t={t} at={bLs - 0.05}><Pill x={1620} y={300} s="max losing streak" size={32} /></Pop>
    <g opacity={rp(t, bLs, 0.3)} transform={sc(1620, 460, slamK(t, b5, 0.15))}><Big x={1620} y={500} s={`${CL.streak}`} size={150} c="#fff" /></g>
    {Array.from({ length: CL.streak }, (_, i) => { const s = back(t, bLs + 0.15 + i * 0.1, 0.3); return s > 0 ? <rect key={i} x={1620 - 105 + i * 44} y={570} width={34} height={34} rx={6} fill="none" stroke="#fff" strokeWidth={2.2} transform={sc(1620 - 88 + i * 44, 587, s)} /> : null; })}
    {t >= b5 && <Pulse x={1620} y={460} t={t} at={b5} c="#fff" R={200} n={2} />}
  </Svg>;
};

// ── respect → rule · CONFIRM ×5: rules · stop · target · break-even · sample (rings with checks, each on its word) · joke POP "some funds send less".
// b = [rules, stop, target, break-even, sample, joke, less]
export const C4Respect: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const ks = b.slice(0, 5); const [, , , , , bJoke, bLess] = b; const labs = ["exact rules", "a stop", "a target", "break-even", "sample size"];
  const icon = (i: number, x: number, y: number) => { switch (i) {
    case 0: return <g>{[0, 1, 2].map((k) => <line key={k} x1={x - 34} x2={x + 34 - k * 14} y1={y - 22 + k * 22} y2={y - 22 + k * 22} stroke="#fff" strokeWidth={3} strokeLinecap="round" />)}</g>;
    case 1: return <g><line x1={x - 40} x2={x + 40} y1={y - 16} y2={y - 16} stroke="#fff" strokeWidth={3} /><rect x={x - 40} y={y - 16} width={80} height={40} fill="#fff" fillOpacity={0.08} /><line x1={x - 40} x2={x + 40} y1={y + 24} y2={y + 24} stroke="#fff" strokeWidth={2.4} strokeDasharray="7 6" /></g>;
    case 2: return <g><rect x={x - 40} y={y - 26} width={80} height={18} fill={POS} fillOpacity={0.25} /><line x1={x - 40} x2={x + 40} y1={y - 26} y2={y - 26} stroke={POS} strokeWidth={3} /><line x1={x - 40} x2={x + 40} y1={y - 8} y2={y - 8} stroke="#fff" strokeWidth={3} /></g>;
    case 3: return <g><circle cx={x} cy={y} r={34} fill="none" stroke={W(0.5)} strokeWidth={2} /><line x1={x + 22} y1={y - 26} x2={x + 34} y2={y - 40} stroke={GOLD} strokeWidth={4} strokeLinecap="round" /></g>;
    default: return <g>{Array.from({ length: 16 }, (_, k) => <circle key={k} cx={x - 30 + (k % 4) * 20} cy={y - 30 + Math.floor(k / 4) * 20} r={4.5} fill={W(0.85)} />)}</g>; } };
  return <Svg>
    {ks.map((at, i) => { const x = 330 + i * 315, y = 400; const s = back(t, i * 0.06, 0.4); const ck = back(t, at, 0.35); if (s <= 0) return null;
      return <g key={i} transform={sc(x, y, s)}>
        <circle cx={x} cy={y} r={100} fill="rgba(4,9,13,0.55)" stroke={ck > 0 ? POS : W(0.35)} strokeWidth={ck > 0 ? 3 : 1.6} />
        <TickRing x={x} y={y} r={114} t={t} n={48} major={4} c={ck > 0 ? POS : W(0.3)} spin={i % 2 ? 6 : -6} o={0.6} />
        {icon(i, x, y)}
        <Lb x={x} y={y + 160} s={labs[i]} size={32} c={ck > 0 ? "#fff" : W(0.6)} />
        {ck > 0 && <g transform={`translate(${x + 74},${y - 74}) scale(${ck})`}><circle r={28} fill={POS} /><path d="M-12,1 L-3,10 L13,-8" fill="none" stroke="#0A0A0A" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>}
        <Rings x={x} y={y} t={t} at={at} c={POS} R={200} n={2} />
      </g>; })}
    {ks.slice(0, 4).map((at, i) => <Link key={i} x1={330 + i * 315 + 105} y1={400} x2={330 + (i + 1) * 315 - 105} y2={400} t={t} at={ks[i + 1] - 0.15} d={0.25} c={POS} />)}
    <Pop x={960} y={720} t={t} at={bJoke - 0.05}><Pill x={960} y={720} s="some funds send less" size={40} /></Pop>
    {t >= bJoke && <g opacity={rp(t, bJoke, 0.4)}>
      <rect x={1420} y={650} width={110} height={140} rx={10} fill="rgba(4,9,13,0.6)" stroke={W(0.6)} strokeWidth={2} transform={`rotate(${4 * Math.sin(t * 2)} 1475 720)`} />
      <line x1={1440} x2={1500} y1={690} y2={690} stroke={W(0.6)} strokeWidth={2} />
    </g>}
    {t >= bLess && <Rings x={960} y={720} t={t} at={bLess} c={C.peach} R={300} n={2} />}
  </Svg>;
};

// ── rule → sup · the pivot rule: 21 slots (10 · 1 · 10, schematic). ph PLUCK_UP: the centre lifts (mint) "pivot high"; "ten before" / after TICK "ten after";
// pl PLUCK_DOWN: the row mirrors → "pivot low".  b = [precisely, ph, higher, ten, after, ten2, pl, low, mirror]
export const R1Pivot: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bPrec, bPh, bHi, bTen, bAft, bTen2, bPl, bLow, bMir] = b; const X0 = 340, DX = 62, BASE = 720, K = 1.45; const fl = rp(t, bPl, 0.6, EIO);
  const lift = t >= bPh ? Math.sin(Math.PI * rp(t, bPh, 0.5)) * 18 : 0;
  return <Svg>
    <Pop x={960} y={110} t={t} at={0.02}><Pill x={960} y={110} s="the rule" size={36} /></Pop>
    {t >= bPrec && <Rings x={960} y={110} t={t} at={bPrec} c="#fff" R={200} n={2} />}
    <g transform={`translate(0,${-lift})`}>
      <Pivot21 t={t} x0={X0} dx={DX} base={BASE} k={K} flip={fl} at={0.1} lit={rp(t, bPh, 0.3)} left={rp(t, bTen, 0.4)} right={rp(t, bTen2, 0.4)} ex={rp(t, bHi, 0.5)} />
    </g>
    {/* braces "10" */}
    {[[X0, X0 + 9 * DX, bTen], [X0 + 11 * DX, X0 + 20 * DX, bAft]].map(([a, z, at], i) => { const e = rp(t, at, 0.4, EIO); return e > 0 ? <g key={i}>
      <path d={`M${a},${800} L${a},${816} L${z},${816} L${z},${800}`} fill="none" stroke="#fff" strokeWidth={2.2} pathLength={1} strokeDasharray={`${e} 1`} />
      <Big x={(a + z) / 2} y={872} s={`${CL.pivotBars}`} size={52} c="#fff" o={e} />
      <Lb x={(a + z) / 2 + (i ? 70 : -70)} y={866} s={i ? "after" : "before"} size={28} c={W(0.6)} o={e} a={i ? "start" : "end"} /></g> : null; })}
    {t >= bAft && <Pulse x={X0 + 15.5 * DX} y={600} t={t} at={bAft} c="#fff" R={160} n={2} />}
    <Pop x={X0 + 10 * DX} y={220} t={t} at={bPh - 0.05}><Pill x={X0 + 10 * DX} y={220} s={t >= bPl + 0.3 ? "pivot low" : "pivot high"} size={42} bg={POS} /></Pop>
    {t >= bPh && <Rings x={X0 + 10 * DX} y={BASE - 250} t={t} at={bPh} c={POS} R={240} n={3} />}
    {t >= bPl && <><Rings x={X0 + 10 * DX} y={560} t={t} at={bPl} c="#fff" R={300} n={3} /><Rays x={X0 + 10 * DX} y={560} t={t} at={bLow} c={POS} n={16} r0={80} r1={120} /></>}
    {t >= bMir && <Pulse x={X0 + 10 * DX} y={560} t={t} at={bMir} c={POS} R={260} n={2} />}
    <Lb x={1680} y={220} s="schematic" size={28} c={W(0.4)} />
  </Svg>;
};

/** A schematic return arrow (not a price path). */
const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; t: number; at: number; c: string }> = ({ x1, y1, x2, y2, t, at, c }) => { const e = rp(t, at, 0.5, EIO); if (e <= 0) return null;
  const x = lerp(x1, x2, e), y = lerp(y1, y2, e); const a = Math.atan2(y2 - y1, x2 - x1); const ph = ((t - at) * 0.8) % 1;
  return <g><line x1={x1} y1={y1} x2={x} y2={y} stroke={c} strokeWidth={3} strokeDasharray="10 8" />
    <path d={`M${x},${y} l${-22 * Math.cos(a - 0.45)},${-22 * Math.sin(a - 0.45)} M${x},${y} l${-22 * Math.cos(a + 0.45)},${-22 * Math.sin(a + 0.45)}`} stroke={c} strokeWidth={3.4} strokeLinecap="round" fill="none" />
    {e >= 1 && <circle cx={lerp(x1, x2, ph)} cy={lerp(y1, y2, ph)} r={6} fill={c} />}</g>; };

// ── sup → road · WHOOSH: price comes back to support (schematic arrow) → buy CONFIRM ("BUY" mint) · res WHOOSH: back to resistance → sell BLIP ("SELL").
// b = [support, buy, res, resistance, sell]
export const R2Trade: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bSup, bBuy, bRes, bResW, bSell] = b; const YR = 300, YS = 650; const g = rp(t, 0, 0.5, EZ);
  return <Svg>
    <line x1={420} x2={lerp(420, 1720, g)} y1={YR} y2={YR} stroke="#fff" strokeWidth={2.2} strokeDasharray="12 8" opacity={0.5 + 0.5 * rp(t, bRes, 0.3)} />
    <line x1={420} x2={lerp(420, 1720, g)} y1={YS} y2={YS} stroke={POS} strokeWidth={2.2} strokeDasharray="12 8" />
    <g transform={sc(260, YR, 0.32)}><Pivot21 t={t + 3} x0={-200} dx={46} base={YR + 220} k={1} lit={1} /></g>
    <g transform={sc(260, YS, 0.32)}><Pivot21 t={t + 3} x0={-200} dx={46} base={YS + 220} k={1} flip={1} lit={1} /></g>
    <Lb x={440} y={YR - 22} s="resistance" size={32} c="#fff" a="start" o={g} />
    <Lb x={440} y={YS + 46} s="support" size={32} c={POS} a="start" o={g} />
    <Arrow x1={1500} y1={430} x2={1260} y2={YS - 8} t={t} at={0.15} c={POS} />
    {t >= bSup && <Pulse x={1260} y={YS} t={t} at={bSup} c={POS} R={160} n={2} />}
    <Pop x={1260} y={760} t={t} at={bBuy - 0.05}><Pill x={1260} y={760} s="BUY" size={52} bg={POS} /></Pop>
    {t >= bBuy && <Rings x={1260} y={YS} t={t} at={bBuy} c={POS} R={300} n={3} />}
    <Arrow x1={760} y1={520} x2={980} y2={YR + 8} t={t} at={bRes} c="#fff" />
    {t >= bResW && <Pulse x={980} y={YR} t={t} at={bResW} c="#fff" R={160} n={2} />}
    <Pop x={980} y={200} t={t} at={bSell - 0.05}><Pill x={980} y={200} s="SELL" size={52} /></Pop>
    {t >= bSell && <Rings x={980} y={YR} t={t} at={bSell} c="#fff" R={300} n={3} />}
  </Svg>;
};

// ── hook · R→ "Round one costs nothing. Just arithmetic." — the "?" with 5 · 25 · ÷ · + · = orbiting in on "arithmetic".
// b = [one, nothing, just, arithmetic]
export const H2Hook: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bOne, bNo, , bAr] = b; const glyphs = [`${CL.tp}`, `${CL.sl}`, "÷", "+", "="];
  return <Svg>
    <QMark t={t} x={960} y={440} size={300} at={0} fs={false} />
    <TickRing x={960} y={440} r={300} t={t} n={120} major={10} c={W(0.25)} spin={-5} e={rp(t, 0, 0.8)} />
    <Pop x={420} y={440} t={t} at={bOne - 0.05}><Pill x={420} y={440} s="round 1" size={44} bg={GOLD} /></Pop>
    <Pop x={1500} y={440} t={t} at={bNo - 0.05}><Pill x={1500} y={440} s="costs nothing" size={40} /></Pop>
    {glyphs.map((s, i) => { const e = back(t, bAr + i * 0.08, 0.4); if (e <= 0) return null; const a = -Math.PI / 2 + (i / 5) * Math.PI * 2 + t * 0.4; const r = 250;
      return <g key={i} transform={sc(960 + Math.cos(a) * r, 440 + Math.sin(a) * r, e)}><Big x={960 + Math.cos(a) * r} y={460 + Math.sin(a) * r} s={s} size={64} c={i < 2 ? GOLD : "#fff"} /></g>; })}
    {t >= bAr && <Rings x={960} y={440} t={t} at={bAr} c={GOLD} R={420} n={3} />}
  </Svg>;
};
void display;
