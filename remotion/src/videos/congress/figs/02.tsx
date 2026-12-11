// CONGRESS v1 · 02_setup — the paper trail (2004 study → 2012 STOCK Act → 2023 Business Insider + NANC → 2026 House vote), the paperwork apps,
// then the data build (3,878 reports, scans, 616 out, Senate blocked, ranges → middle, 33,286 trades ≈ $2.5B priced vs the S&P 500), 3 questions, 6 rounds.
// Printed numbers: EXT (2004, +85 bp/month, 1993–1998, Apr 4 2012, 45 days, Jan 3 2023, 78, Feb 7 2023, Jul 22 2026, 232–198) and SRC.data/SRC.open
// (3,878, 616, 2020, 2026 [spoken], $1,001–$15,000, 33,286, ≈$2.5B, horizons). Nothing else; the range midpoint is a tick only (no value).
import React from "react";
import { Svg, Lb, Big, Pill, Glow, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, C, display, Link, Pulse, TickRing, fmtN, Capitol, Clock45, PhotoRing, Filing, PdfStack, arc, Strike, TEAL, LILAC } from "../motifs";
import { QMark } from "../story";
import { Rings } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { Pop, Halo, back, drift } from "../../knew/figs/01";
import { SRC, EXT } from "../data";

const D = SRC.data;
const roll = (t: number, at: number, d: number, to: number) => (t < at ? 0 : t >= at + d ? to : lerp(0, to, rp(t, at, d, EIO)));
const yr = (s: string) => Number(s.slice(-4));

// ── persistent motif of the montage: the paper trail (a dated timeline across the top) ─────────────────────────────────────────────
export const YEARS = [EXT.zio.year, yr(EXT.stock.date), yr(EXT.bi.date), yr(EXT.vote.date)] as const;
const TX = (y: number) => 260 + ((y - 2004) / 22) * 1400; const TY = 128;
/** lit = index into YEARS (−1 none); e = draw; at = time the lit node lit (rings). ever = "ever since" arrow progress from 2004. */
export const Trail: React.FC<{ t: number; lit: number; e?: number; at?: number; ever?: number; o?: number }> = ({ t, lit, e = 1, at = -9, ever = 0, o = 1 }) => <g opacity={o}>
  <line x1={200} x2={lerp(200, 1720, e)} y1={TY} y2={TY} stroke={W(0.35)} strokeWidth={1.4} strokeDasharray="3 7" />
  {Array.from({ length: 23 }, (_, i) => { const x = TX(2004 + i); return x <= lerp(200, 1720, e) ? <line key={i} x1={x} x2={x} y1={TY - 6} y2={TY + 6} stroke={W(0.3)} strokeWidth={1} /> : null; })}
  {ever > 0 && <g><path d={`M${TX(2004)},${TY} L${lerp(TX(2004), 1700, ever)},${TY}`} stroke={C.peach} strokeWidth={3} strokeLinecap="round" />
    {ever >= 1 && <path d={`M1680,${TY - 12} L1704,${TY} L1680,${TY + 12}`} fill="none" stroke={C.peach} strokeWidth={3} strokeLinecap="round" />}</g>}
  {YEARS.map((y, i) => { const on = i === lit; const x = TX(y);
    return <g key={i} opacity={c01(e * 4 - i * 0.6)}>
      <circle cx={x} cy={TY} r={on ? 13 : 7} fill={on ? C.peach : "rgba(4,9,13,0.8)"} stroke={on ? C.peach : W(0.7)} strokeWidth={2} />
      {on && <circle cx={x} cy={TY} r={24 + 4 * Math.sin(t * 4)} fill="none" stroke={C.peach} strokeOpacity={0.5} strokeWidth={1.5} />}
      <text x={x} y={TY + 52} textAnchor="middle" fill={on ? "#fff" : W(0.55)} fontFamily={display} fontSize={on ? 34 : 28}>{y}</text>
    </g>; })}
  {lit >= 0 && t >= at && <Rings x={TX(YEARS[lit])} y={TY} t={t} at={at} c={C.peach} R={160} n={2} />}
</g>;
export const trailX = (i: number) => TX(YEARS[i]);

/** A thin-line artifact card (paper/news title): l1 = venue · date (peach, 32 px), l2 = title (white, 44 px). Slides in from the right with overshoot. */
export const Card: React.FC<{ t: number; x: number; y: number; at: number; l1: string; l2?: string; w?: number; hit?: number }> = ({ t, x, y, at, l1, l2, w = 1000, hit }) => {
  const s = back(t, at, 0.5); if (s <= 0) return null; const sl = lerp(520, 0, rp(t, at, 0.45, EZ)); const h = l2 ? 170 : 110;
  const hk = hit === undefined ? 0 : t >= hit ? 1 - rp(t, hit, 0.5) : 0;
  return <g opacity={c01((t - at) / 0.15)} transform={`translate(${x + sl},${y + Math.sin(t * 1.2) * 3})`}>
    <path d={`M${-w / 2},${-h / 2} H${w / 2 - 40} L${w / 2},${-h / 2 + 40} V${h / 2} H${-w / 2} Z`} fill="rgba(4,9,13,0.62)" stroke={hk > 0 ? "#fff" : W(0.65)} strokeWidth={1.8 + 2 * hk} pathLength={1} strokeDasharray={`${rp(t, at, 0.6)} 1`} />
    <path d={`M${w / 2 - 40},${-h / 2} V${-h / 2 + 40} H${w / 2}`} fill="none" stroke={W(0.45)} strokeWidth={1.4} />
    <line x1={-w / 2} x2={-w / 2} y1={-h / 2 + 14} y2={h / 2 - 14} stroke={C.peach} strokeWidth={5} strokeLinecap="round" />
    <text x={-w / 2 + 40} y={l2 ? -h / 2 + 58 : 12} fill={C.peach} fontFamily={display} fontSize={32} letterSpacing="0.04em" opacity={rp(t, at + 0.15, 0.3)}>{l1}</text>
    {l2 && <text x={-w / 2 + 40} y={h / 2 - 40} fill="#fff" fontFamily={display} fontSize={44} opacity={rp(t, at + 0.3, 0.3)}>{l2}</text>}
  </g>;
};

/** Gavel glyph that strikes at `at` (head swings down, base rings). */
export const Gavel: React.FC<{ x: number; y: number; t: number; at: number; s?: number; o?: number }> = ({ x, y, t, at, s = 1, o = 1 }) => {
  const sw = t < at ? -38 * rp(t, at - 0.5, 0.35) : lerp(0, -10, Math.exp(-(t - at) * 6) * Math.abs(Math.sin((t - at) * 14)));
  return <g opacity={o * rp(t, at - 0.6, 0.3)} transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-90} y={70} width={180} height={26} rx={8} fill="none" stroke={W(0.7)} strokeWidth={2} />
    <g transform={`translate(70,60) rotate(${sw})`}>
      <line x1={0} y1={0} x2={-150} y2={-110} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
      <g transform="translate(-150,-110) rotate(-36)"><rect x={-60} y={-24} width={120} height={48} rx={10} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={2.6} /></g>
    </g>
    {t >= at && <Rings x={0} y={84} t={t} at={at} c="#fff" R={200} n={3} />}
  </g>;
};

/** small PDF glyph */
const Pdf: React.FC<{ x: number; y: number; s?: number; o?: number; c?: string; rot?: number }> = ({ x, y, s = 1, o = 1, c = W(0.8), rot = 0 }) => <g opacity={o} transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <path d="M-34,-46 H20 L34,-32 V46 H-34 Z" fill="rgba(4,9,13,0.85)" stroke={c} strokeWidth={2} />
  {[0, 1, 2].map((j) => <line key={j} x1={-22} x2={j === 1 ? 10 : 22} y1={-8 + j * 14} y2={-8 + j * 14} stroke={c} strokeOpacity={0.5} strokeWidth={1.6} />)}
  <text x={0} y={-20} textAnchor="middle" fill={c} fontFamily={display} fontSize={16}>PDF</text>
</g>;

// ── ctx → deb · A paper trail: "?" → a sheet flies to the trail; the 2004 study card; copying the Senate's buys → +85 bp / month ROLL; "argued ever since".
// b = [question, paper, trail, zio, two, study, bp85, senators, beat, eighty-five, month, deb, argued, ever]
export const P1Study: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bQ, bPaper, bTrail, bZio, bTwo, bStudy, bBp, bSen, bBeat, b85, bMonth, bDeb, bArg, bEver] = b; const rl = bBp + 0.4;
  const v = roll(t, rl, 1.4, EXT.zio.bp); const s1 = slam(t, rl + 1.4), s2 = slam(t, b85); const hitK = (s1 > 0 ? lerp(1, 1.08, (s1 - 1) / 1.2) : 1) * (s2 > 0 ? lerp(1, 1.08, (s2 - 1) / 1.2) : 1); const fly = rp(t, bPaper, 0.8, EIO); const qo = 1 - rp(t, bZio - 0.1, 0.35);
  const fx = lerp(960, TX(2004), fly), fy = lerp(470, TY, fly) - Math.sin(fly * Math.PI) * 120;
  return <Svg>
    <Trail t={t} lit={t >= bTwo ? 0 : -1} e={rp(t, bQ, bTrail + 0.4 - bQ, EIO)} at={bTwo} ever={rp(t, bEver, 0.8, EIO)} />
    {qo > 0 && <g opacity={qo}><QMark t={t} x={960} y={470} size={260} fs={false} />{[0, 1, 2, 3].map((k) => { const a = t * 0.9 + (k * Math.PI) / 2; return <Pdf key={k} x={960 + Math.cos(a) * 290} y={470 + Math.sin(a) * 200} s={0.7} rot={Math.sin(t + k) * 12} o={rp(t, k * 0.12, 0.3) * (t >= bPaper && k === 0 ? 0 : 1)} />; })}</g>}
    {t >= bQ && t < bZio && <Rings x={960} y={470} t={t} at={bQ} c={C.peach} R={380} n={3} />}
    {t >= bPaper && fly < 1 && <Pdf x={fx} y={fy} s={lerp(1.4, 0.5, fly)} rot={fly * 340} c="#fff" />}
    {t >= bPaper && <path d={`M960,470 Q${(960 + TX(2004)) / 2},${(470 + TY) / 2 - 140} ${TX(2004)},${TY}`} fill="none" stroke={C.peach} strokeOpacity={0.5} strokeWidth={1.6} strokeDasharray="4 8" pathLength={1} opacity={qo} />}
    <Card t={t} x={960} y={340} at={bZio} w={1180} l1={`${EXT.zio.journal} · ${EXT.zio.year}`} l2={EXT.zio.title} hit={bStudy} />
    <Link x1={TX(2004)} y1={TY + 20} x2={400} y2={255} t={t} at={bTwo} d={0.3} c={C.peach} />
    <Lb x={960} y={478} s={EXT.zio.who} size={28} c={W(0.6)} o={rp(t, bStudy, 0.3)} />
    {/* copying the Senate's purchases */}
    <g opacity={rp(t, bBp - 0.1, 0.3)}>
      <TickRing x={420} y={680} r={100} t={t} n={100} major={10} c={W(0.5)} spin={6} e={rp(t, bBp, 0.6)} />
      <circle cx={420} cy={680} r={84} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2} />
      <Lb x={420} y={692} s="Senate" size={34} c="#fff" />
    </g>
    <Pop x={420} y={850} t={t} at={bSen - 0.05}><Pill x={420} y={850 + drift(t, 0, 3)} s="senators' buys" size={36} /></Pop>
    <Link x1={530} y1={660} x2={880} y2={650} t={t} at={bBp + 0.1} d={0.4} c={POS} />
    <Lb x={705} y={620} s="copying" size={30} c={POS} o={rp(t, bBp + 0.1, 0.3)} />
    {/* +85 bp / month vs the market line */}
    <line x1={900} x2={lerp(900, 1560, rp(t, bBeat - 0.1, 0.5, EIO))} y1={775} y2={775} stroke={GOLD} strokeWidth={2.4} />
    <Lb x={1575} y={785} s="market" size={30} c={GOLD} a="start" o={rp(t, bBeat, 0.3)} />
    {t >= bBeat && <Glow d="M920,775 L920,600" c={POS} sw={3} e={rp(t, bBeat, 0.4)} />}
    {t >= bBeat + 0.3 && <path d="M906,618 L920,598 L934,618" fill="none" stroke={POS} strokeWidth={3} strokeLinecap="round" />}
    <g opacity={rp(t, rl - 0.05, 0.2)}>
      <g transform={`translate(1100,670) scale(${hitK}) translate(-1100,-670)`}><Big x={1100} y={730} s={`+${Math.round(v)}`} size={170} c={POS} /></g>
      <Lb x={1260} y={660} s="basis points" size={34} c={W(0.85)} a="start" />
      <Lb x={1260} y={710} s="a month" size={34} c={W(0.85)} a="start" />
    </g>
    {t >= rl + 1.4 && <line x1={960} x2={lerp(960, 1240, rp(t, rl + 1.4, 0.35, EIO))} y1={752} y2={752} stroke={POS} strokeWidth={4} strokeLinecap="round" opacity={1 - 0.6 * rp(t, rl + 2.2, 0.4)} />}
    {t >= b85 && <line x1={960} x2={lerp(960, 1240, rp(t, b85, 0.35, EIO))} y1={752} y2={752} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={1 - rp(t, b85 + 0.6, 0.4)} />}
    <Pop x={1100} y={860} t={t} at={bMonth - 0.05}><Pill x={1100} y={860} s={EXT.zio.period} size={36} /></Pop>
    {/* argued ever since */}
    <Pop x={1660} y={560} t={t} at={bDeb - 0.05}><g>
      <circle cx={1660} cy={560} r={70} fill="rgba(4,9,13,0.6)" stroke={C.peach} strokeWidth={2.2} />
      <text x={1660} y={590} textAnchor="middle" fill={C.peach} fontFamily={display} fontWeight={300} fontSize={90}>?</text>
      {[0, 1, 2].map((k) => { const a = t * 1.6 + (k * Math.PI * 2) / 3; return <circle key={k} cx={1660 + Math.cos(a) * 105} cy={560 + Math.sin(a) * 105} r={9} fill="none" stroke="#fff" strokeWidth={2} />; })}
    </g></Pop>
    {t >= bArg && <Pulse x={1660} y={560} t={t} at={bArg} c={C.peach} R={160} n={2} />}
    <Pop x={1640} y={860} t={t} at={bArg - 0.1}><Pill x={1640} y={860 + drift(t, 2, 3)} s="argued ever since" size={34} /></Pop>
  </Svg>;
};

// ── stock → d45 · paper+gavel: STOCK Act card (2012 lights), signature draws on "signed", gavel strikes on "STOCK"; ticking: the 45-day clock + counter land on "forty-five".
// b = [twelve, obama, signed, stock, d45, every, forty-five, days]
export const P2Stock: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [b12, bOb, bSig, bStock, bD45, bEvery, b45, bDays] = b; const at = bD45 + 0.1, d = b45 + 0.05 - at; const n = roll(t, at, d, EXT.stock.days);
  const sig = Array.from({ length: 60 }, (_, i) => { const u = i / 59; return [500 + u * 420, 470 + Math.sin(u * 19) * 14 * (1 - u * 0.5) - u * 10] as const; });
  return <Svg>
    <Trail t={t} lit={t >= b12 ? 1 : 0} at={b12} />
    <Capitol t={t} x={480} y={960} s={0.55} e={rp(t, 0, 1)} o={0.4 * (1 - rp(t, bD45 - 0.2, 0.4))} />
    <Link x1={TX(2012)} y1={TY + 20} x2={420} y2={250} t={t} at={b12} d={0.3} c={C.peach} />
    <Card t={t} x={740} y={330} at={0} w={960} l1={`${EXT.stock.name} · ${EXT.stock.date}`} l2={EXT.stock.by} hit={bOb} />
    {t >= bSig && <Glow d={sig.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ")} c="#fff" sw={2} e={rp(t, bSig, 0.5, EIO)} o={0.85} />}
    <Gavel x={1560} y={300} t={t} at={bStock} s={0.95} />
    {/* the 45-day rule */}
    <g opacity={rp(t, bD45 - 0.15, 0.3)}>
      <Clock45 t={t} x={1250} y={650} r={175} day={EXT.stock.days} at={at} d={d} e={rp(t, bD45 - 0.15, 0.6)} />
      <Big x={480} y={720} s={`${Math.round(n)}`} size={170} c={POS} />
      <Lb x={480} y={790} s="days to report" size={34} c={W(0.85)} />
    </g>
    <Link x1={760} y1={420} x2={1120} y2={520} t={t} at={bD45} d={0.4} c={W(0.7)} />
    <Pop x={1630} y={560} t={t} at={bEvery - 0.05}><Pill x={1630} y={560 + drift(t, 1, 3)} s="every trade" size={38} /></Pop>
    {t >= b45 + 0.05 && <Halo x={480} y={660} t={t} at={b45 + 0.05} c={POS} r0={130} R={110} />}
    <Pop x={1630} y={760} t={t} at={bDays - 0.05}><Pill x={1630} y={760} s={`${EXT.stock.days} days`} bg={POS} size={40} /></Pop>
    {t >= bDays && <Pulse x={1250} y={650} t={t} at={bDays} c={POS} R={240} n={2} />}
  </Svg>;
};

// ── bi · paper_slide: Business Insider card (2023 lights); 78 members counted (counter + exactly 78 dots), "broke its disclosure rules" (their wording, no names).
// b = [twenty-three, business, counted, seventy-eight, members, broke, rules]
export const P3Bi: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [b23, bBus, bCnt, b78, bMem, bBroke, bRules] = b; const d = b78 + 0.3 - bCnt; const n = Math.round(roll(t, bCnt, d, EXT.bi.members)); const shown = t < bCnt ? 0 : t >= bCnt + d ? EXT.bi.members : n;
  return <Svg>
    <Trail t={t} lit={t >= b23 ? 2 : 1} at={b23} />
    <Card t={t} x={960} y={330} at={0} w={760} l1={EXT.bi.date} l2={EXT.bi.outlet} hit={bBus} />
    {t >= bBus && <Rings x={960} y={330} t={t} at={bBus} c="#fff" R={420} n={2} />}
    <g opacity={rp(t, bCnt - 0.05, 0.2)}><Big x={520} y={700} s={`${shown}`} size={180} c="#fff" /></g>
    {t >= bCnt + d && <Halo x={520} y={640} t={t} at={bCnt + d} c="#fff" r0={150} R={110} />}
    <Pop x={520} y={790} t={t} at={bMem - 0.05}><Pill x={520} y={790} s="members" size={38} /></Pop>
    {Array.from({ length: EXT.bi.members }, (_, i) => <circle key={`e${i}`} cx={1060 + (i % 13) * 48} cy={560 + Math.floor(i / 13) * 46} r={10} fill="none" stroke={W(0.55)} strokeWidth={1.6} strokeDasharray="3 4" opacity={c01(t * 3 - i * 0.02)} />)}
    {Array.from({ length: EXT.bi.members }, (_, i) => { const cx = 1060 + (i % 13) * 48, cy = 560 + Math.floor(i / 13) * 46; const s = back(t, bCnt + (i / EXT.bi.members) * d, 0.3); if (s <= 0) return null;
      const pr = t >= bRules ? 1 - rp(t, bRules + (i % 13) * 0.02, 0.5) : 0;
      return <circle key={i} cx={cx} cy={cy + Math.sin(t * 2 + i * 0.5) * 2} r={10 * s} fill={pr > 0 ? "#fff" : "rgba(4,9,13,0.6)"} fillOpacity={pr > 0 ? 0.3 + 0.6 * pr : 1} stroke={W(0.8)} strokeWidth={1.8} />; })}
    <Link x1={1360} y1={800} x2={1360} y2={830} t={t} at={bBroke - 0.05} d={0.2} c={W(0.7)} />
    <Pop x={1350} y={865} t={t} at={bBroke - 0.05}><Pill x={1350} y={865 + drift(t, 0, 3)} s={EXT.bi.what} size={34} /></Pop>
  </Svg>;
};

// ── nanc · ding+pop: NANC card; the ticker ring launches, copies Congress (Capitol → NANC link); nick: "nicknamed after Pelosi" + her ring.
// b = [same, etf, launched, copies, congress, nick, nicknamed, pelosi]
export const P4Nanc: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bSame, bEtf, bLaunch, bCopies, bCong, , bNn, bPel] = b; const up = rp(t, bLaunch, 0.5, EZ); const RY = lerp(720, 640, up);
  return <Svg>
    <Trail t={t} lit={2} at={bSame} />
    <Card t={t} x={900} y={330} at={0} w={1120} l1={`${EXT.nanc.ticker} · ${EXT.nanc.date}`} l2={EXT.nanc.what} />
    <Pop x={1300} y={RY} t={t} at={bEtf - 0.05}><g>
      <TickRing x={1300} y={RY} r={124} t={t} n={90} major={9} c={W(0.5)} spin={8} />
      <circle cx={1300} cy={RY} r={110} fill="rgba(4,9,13,0.65)" stroke="#fff" strokeWidth={2.4} />
      <Big x={1300} y={RY + 22} s={EXT.nanc.ticker} size={64} c="#fff" />
      <Lb x={1300} y={RY + 64} s="ETF" size={28} c={W(0.6)} />
    </g></Pop>
    {t >= bLaunch && <><Rings x={1300} y={RY} t={t} at={bLaunch} c={POS} R={300} n={3} /><line x1={1300} x2={1300} y1={RY + 140} y2={RY + 140 + 80 * (1 - up) + 10} stroke={POS} strokeWidth={3} strokeLinecap="round" opacity={1 - up * 0.6} /></>}
    <Capitol t={t} x={500} y={760} s={0.45} e={rp(t, 0.2, 0.9)} o={0.85} />
    <Lb x={500} y={830} s="Congress" size={30} c={W(0.7)} o={rp(t, bCopies, 0.3)} />
    <Link x1={620} y1={650} x2={1175} y2={RY} t={t} at={bCopies} d={0.45} c={POS} bend={-0.08} />
    <Lb x={900} y={610} s="copies" size={30} c={POS} o={rp(t, bCopies + 0.2, 0.3)} />
    {t >= bCong && <Pulse x={500} y={680} t={t} at={bCong} c={POS} R={200} n={2} />}
    <Pop x={1300} y={862} t={t} at={bNn - 0.05}><Pill x={1300} y={862 + drift(t, 1, 3)} s="nicknamed after Pelosi" size={36} /></Pop>
    <PhotoRing t={t} slug="nancy-pelosi" name="Nancy Pelosi" x={1680} y={620} r={85} at={bPel - 0.1} c="#fff" pill={false} />
    <Link x1={1585} y1={625} x2={1430} y2={RY} t={t} at={bPel} d={0.3} c="#fff" />
  </Svg>;
};

// ── vote · gavel: AP card (2026 lights); Capitol; gavel on "voted"; "ban"/"stocks" pills; v232 verdict: yes/no bars TO SCALE, 232 then 198 roll and land.
// b = [july, house, voted, ban, buying, v232, thirty-two, ninety-eight]
export const P5Vote: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bJul, bHouse, bVote, bBan, bBuy, bV, b232, b198] = b; const y1 = rp(t, bV, b232 + 0.3 - bV, EIO), n1 = Math.round(roll(t, bV, b232 + 0.3 - bV, EXT.vote.yes));
  const s2 = b198 - 0.65; const y2 = rp(t, s2, 0.8, EIO), n2 = Math.round(roll(t, s2, 0.8, EXT.vote.no)); const K = 2.6, X0 = 640;
  const bar = (v: number, e: number, y: number, c: string, lab: string, nn: number, on: boolean) => <g opacity={on ? 1 : 0}>
    <rect x={X0} y={y - 30} width={Math.max(1, v * K * e)} height={60} rx={6} fill={c} fillOpacity={0.16} stroke={c} strokeWidth={2.4} />
    <Lb x={X0 - 24} y={y + 12} s={lab} size={34} c={c} a="end" />
    <Big x={X0 + v * K * e + 30} y={y + 34} s={`${nn}`} size={96} c={c} a="start" />
  </g>;
  return <Svg>
    <Trail t={t} lit={t >= bJul ? 3 : 2} at={bJul} />
    <Card t={t} x={960} y={320} at={0} w={1080} l1={`${EXT.vote.outlet} · ${EXT.vote.date}`} l2={EXT.vote.what} />
    <Capitol t={t} x={330} y={800} s={0.42} e={rp(t, bHouse - 0.1, 0.7)} o={0.85} />
    <Gavel x={1660} y={560} t={t} at={bVote} s={0.85} />
    <Pop x={780} y={485} t={t} at={bBan - 0.05}><Pill x={780} y={485} s="ban" size={40} /></Pop>
    <Link x1={850} y1={485} x2={855} y2={485} t={t} at={bBuy} d={0.1} c="#fff" /><Pop x={1010} y={485} t={t} at={bBuy - 0.05}><Pill x={1010} y={485} s="buying stocks" size={34} /></Pop>
    {bar(EXT.vote.yes, y1, 640, TEAL, "yes", n1, t >= bV - 0.05)}
    {bar(EXT.vote.no, y2, 750, LILAC, "no", n2, t >= s2 - 0.05)}
    {t >= b232 + 0.3 && <Pulse x={X0} y={640} t={t} at={b232 + 0.3} c={TEAL} R={160} n={2} />}
    {t >= s2 + 0.8 && <Pulse x={X0} y={750} t={t} at={s2 + 0.8} c={LILAC} R={140} n={2} />}
    {t >= bV && <Rings x={X0} y={695} t={t} at={bV} c="#fff" R={220} n={3} />}
  </Svg>;
};

// ── apps · whoosh_digital: a phone outline receives the House PDF on a monthly loop ("$ / month"); joke: "subscription" + "government PDF".
// b = [apps, charge, monthly, fee, send, paperwork, joke, subscription, content, government, pdf]
export const P6Apps: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bApps, bCharge, bMon, bFee, bSend, bPaper, bJoke, bSub, bCont, bGov, bPdf] = b; const PX = 1250, PY = 470; const ph = rp(t, 0, 0.5, EZ);
  const flights = [bApps, bSend, bPaper + 0.6, bJoke + 0.6, bSub + 0.6, bCont + 0.6, bGov + 0.6].map((s, k) => { const e = rp(t, s - 0.6, 0.6, EIO); return e > 0 && e < 1 ? <Pdf key={k} x={lerp(560, PX, e)} y={lerp(560, PY, e) - Math.sin(e * Math.PI) * 140} s={0.8} rot={e * 25} c="#fff" /> : null; });
  const month = Math.floor(c01((t - bMon) / 0.12) > 0 ? (t - bMon) * 3 : 0) % 12; const big = rp(t, bJoke, 0.4, EZ);
  return <Svg>
    <Capitol t={t} x={480} y={700} s={0.5} e={rp(t, 0, 0.8)} o={0.8} />
    <Lb x={480} y={790} s="House" size={30} c={W(0.7)} />
    <g transform={`translate(${lerp(2100, PX, ph)},${PY})`}>
      <rect x={-130} y={-240} width={260} height={480} rx={40} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={2.6} />
      <rect x={-40} y={-226} width={80} height={14} rx={7} fill={W(0.5)} />
      <rect x={-108} y={-196} width={216} height={400} rx={14} fill="none" stroke={W(0.25)} strokeWidth={1.2} />
      {t >= bPaper && <Pdf x={0} y={-10} s={lerp(1.6, 2.2, big)} c="#fff" />}
      {t >= bCharge && t < bPaper && <text x={0} y={40} textAnchor="middle" fill={W(0.85)} fontFamily={display} fontWeight={300} fontSize={150}>$</text>}
    </g>
    {t >= bCharge && <Pulse x={PX} y={PY} t={t} at={bCharge} c="#fff" R={260} n={2} />}
    {/* monthly loop: 12 month ticks around the phone, a dot steps month by month */}
    <g opacity={rp(t, bMon - 0.05, 0.3)}>
      <circle cx={PX} cy={PY} r={320} fill="none" stroke={W(0.25)} strokeWidth={1.2} strokeDasharray="3 8" />
      {Array.from({ length: 12 }, (_, i) => { const a = -Math.PI / 2 + (i / 12) * Math.PI * 2; const on = i === month; return <circle key={i} cx={PX + Math.cos(a) * 320} cy={PY + Math.sin(a) * 320} r={on ? 13 : 7} fill={on ? "#fff" : "rgba(4,9,13,0.8)"} stroke={W(0.7)} strokeWidth={1.8} />; })}
      <path d={arc(PX, PY, 345, 0, Math.max(0.001, ((t - bMon) * 0.25) % 1))} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={2} />
    </g>
    {flights}
    <Pop x={1690} y={250} t={t} at={bFee - 0.05}><Pill x={1690} y={250 + drift(t, 0, 3)} s="$ / month" size={40} /></Pop>
    {t >= bJoke && <Rings x={PX} y={PY} t={t} at={bJoke} c={C.peach} R={420} n={3} />}
    <Pop x={PX} y={868} t={t} at={bSub - 0.05}><Pill x={PX} y={868} s="subscription" size={38} /></Pop>
    <Pop x={480} y={870} t={t} at={bGov - 0.05}><Pill x={480} y={870 + drift(t, 2, 3)} s="government PDF" bg={C.peach} size={36} /></Pop>
    {t >= bPdf && <Pulse x={PX} y={PY} t={t} at={bPdf} c={C.peach} R={300} n={2} />}
  </Svg>;
};

// ── n3878 · the download: PDF stack fans out, 3,878 ROLL (1.6 s from +0.5), "House reports", "since 2020"; scan glitch (dashed coral sheets = 616/3878 share);
// y2026 record scratch ("2026" wobbles); n616 pill_down: 616 drops in, "unreadable", struck "out".
// b = [downloaded, seventy-eight, reports, since, scan, scans, y2026, n616, unreadable, out]
export const P7Reports: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bDl, b78, bRep, bSince, bScan, bScans, bY, b616, bUnr, bOut] = b; const rl = 0.5;
  const n = roll(t, rl, 1.6, D.reports); const sx = shake(t, bScan, 16) + shake(t, bY, 12); const wob = t >= bY ? Math.sin((t - bY) * 18) * 14 * Math.exp(-(t - bY) * 2.2) : 0;
  const drop = rp(t, b616, 0.45, EZ); const gone = rp(t, bOut, 0.5, EIO);
  return <Svg>
    {/* download stream */}
    <circle cx={1060} cy={120} r={40} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2} opacity={rp(t, 0, 0.3)} />
    <path d="M1060,100 V140 M1046,128 L1060,142 L1074,128" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" opacity={rp(t, 0, 0.3)} />
    {Array.from({ length: 5 }, (_, k) => { const p = ((t - bDl) * 1.4 + k / 5) % 1; return t >= bDl ? <circle key={k} cx={1060} cy={170 + p * 150} r={5} fill="#fff" opacity={1 - p} /> : null; })}
    <g transform={`translate(${sx},0)`}>
      <PdfStack t={t} x={1060} y={460} n={14} e={rp(t, bDl, 1.2, EIO)} scan={rp(t, bScan, 0.3) * (D.scans / D.reports) * (1 - gone)} />
      {gone > 0 && [0, 1].map((k) => <g key={k} opacity={1 - gone} transform={`translate(${(k ? 1 : -1) * 260 * (1 + gone)},${460 + gone * 300})`}><path d="M-90,-120 H60 L90,-90 V120 H-90 Z" fill="none" stroke={NEG} strokeWidth={1.6} strokeDasharray="6 6" /></g>)}
    </g>
    <g opacity={rp(t, rl - 0.05, 0.2)} transform={`translate(400,425) scale(${(() => { const q = slam(t, b78); return q > 0 ? lerp(1, 1.08, (q - 1) / 1.2) : 1; })()}) translate(-400,-425)`}><Big x={400} y={470} s={fmtN(Math.round(n))} size={130} c="#fff" /></g>
    {t >= rl + 1.6 && <Halo x={400} y={425} t={t} at={rl + 1.6} c="#fff" r0={220} R={110} />}
    <Pop x={400} y={555} t={t} at={bRep - 0.05}><Pill x={400} y={555} s="House reports" size={38} /></Pop>
    <Pop x={400} y={650} t={t} at={bSince - 0.05}><Pill x={400} y={650 + drift(t, 0, 3)} s={`since ${D.since}`} size={36} /></Pop>
    <Pop x={1060} y={740} t={t} at={bScans - 0.05}><Pill x={1060} y={740} s="paper scans" size={36} /></Pop>
    <g transform={`translate(1060,840) rotate(${wob})`} opacity={rp(t, bY - 0.05, 0.15)}><Pill x={0} y={0} s="2026" bg={C.peach} size={48} /></g>
    {/* 616 out */}
    <g opacity={drop * (1 - 0.35 * gone)}><Big x={1620} y={lerp(300, 470, drop)} s={fmtN(Math.round(roll(t, b616, 0.7, D.scans)))} size={130} c={NEG} /></g>
    <Lb x={1620} y={530} s="unreadable" size={34} c={NEG} o={rp(t, bUnr, 0.3)} />
    <Strike x={1620} y={420} w={300} t={t} at={bOut} />
    <Pop x={1620} y={630} t={t} at={bOut}><Pill x={1620} y={630} s="out" size={36} /></Pop>
  </Svg>;
};

// ── senate · impact_metal: the downloader → the Senate's locked gate; "blocked" packet bounces; denied · stamp+error: "access denied" slams (shake).
// b = [website, blocked, downloader, denied]
export const P8Senate: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bWeb, bBlk, bDl, bDen] = b; const GX = 1250, GY = 440; const lock = rp(t, bBlk, 0.25, EZ); const sx = shake(t, bDen, 18) + shake(t, 0, 10);
  const st = slam(t, bDen); const sk = st > 0 ? lerp(1, 1.6, (st - 1) / 1.2) : 1;
  const pk = (t - bWeb) % 1.2; const px = pk < 0.6 ? lerp(620, GX - 200, pk / 0.6) : lerp(GX - 200, 620, (pk - 0.6) / 0.6);
  return <Svg><g transform={`translate(${sx},0)`}>
    <TickRing x={GX} y={GY} r={210} t={t} n={120} major={10} c={W(0.4)} spin={-3} e={rp(t, 0, 0.6)} />
    <circle cx={GX} cy={GY} r={190} fill="rgba(4,9,13,0.6)" stroke={t >= bBlk ? NEG : "#fff"} strokeWidth={2.6} />
    {[-120, -60, 0, 60, 120].map((dx) => { const hh = Math.sqrt(190 * 190 - dx * dx) - 6; return <line key={dx} x1={GX + dx} x2={GX + dx} y1={GY - hh} y2={GY + hh} stroke={W(0.45)} strokeWidth={2} />; })}
    <rect x={GX - 70} y={GY - 10} width={140} height={110} rx={14} fill="rgba(4,9,13,0.9)" stroke="#fff" strokeWidth={3} />
    <path d={`M${GX - 42},${GY - 10} V${GY - 50 - 26 * (1 - lock)} A42,42 0 0 1 ${GX + 42},${GY - 50 - 26 * (1 - lock)} V${GY - 10 - 26 * (1 - lock)}`} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" />
    <circle cx={GX} cy={GY + 40} r={10} fill="#fff" />
    <Pill x={GX} y={GY - 260} s="Senate" size={40} o={rp(t, 0.1, 0.3)} />
    {t >= bBlk && <Rings x={GX} y={GY} t={t} at={bBlk} c={NEG} R={360} n={3} />}
    {/* the downloader */}
    <circle cx={500} cy={GY} r={110} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.4} />
    <TickRing x={500} y={GY} r={124} t={t} n={60} major={5} c={W(0.4)} spin={10} />
    <path d={`M500,${GY - 50} V${GY + 40} M466,${GY + 6} L500,${GY + 42} L534,${GY + 6} M450,${GY + 66} H550`} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
    <Link x1={620} y1={GY} x2={GX - 205} y2={GY} t={t} at={bWeb - 0.2} d={0.4} c={W(0.6)} packet={false} />
    {t >= bWeb && <circle cx={px} cy={GY} r={9} fill={pk < 0.6 ? "#fff" : NEG} />}
    <Pop x={500} y={640} t={t} at={bDl - 0.05}><Pill x={500} y={640} s="my downloader" size={36} /></Pop>
    <g transform={`translate(${GX},790) scale(${sk}) translate(${-GX},-790)`} opacity={rp(t, bDen - 0.05, 0.1)}><Pill x={GX} y={790} s="access denied" bg={NEG} size={52} /></g>
    {t >= bDen && <Pulse x={GX} y={790} t={t} at={bDen} c={NEG} R={260} n={2} />}
  </g></Svg>;
};

// ── range · whoosh_tick: a filing whose AMOUNT is only a range ($1,001–$15,000; other fields unknown → "—"); the range drawn on a line; mid · confirm: a mint tick at the middle.
// b = [ranges, one, fifteen, dollars, mid, middle]
export const P9Range: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bRg, bOne, bFif, bDol, bMid, bMdl] = b; const L0 = 1150, L1 = 1750, LY = 470; const mx = (L0 + L1) / 2; const amt = `$${fmtN(D.rangeLo)}–$${fmtN(D.rangeHi)}`;
  const FX = 560, FY = 470, FS = 1; const ay = FY + (127 - 30) * FS; const hk = rp(t, bRg, 0.3);
  return <Svg>
    <Filing t={t} x={FX} y={FY} s={FS} e={rp(t, 0, 0.6)} asset="—" type="—" date="—" pub="—" amount={amt} />
    <rect x={FX - 360 * FS} y={ay} width={720 * FS} height={48 * FS} rx={8} fill="#fff" fillOpacity={0.08 * hk} stroke="#fff" strokeOpacity={hk} strokeWidth={2.2} />
    <Link x1={FX + 370 * FS} y1={ay + 20} x2={L0 - 10} y2={LY} t={t} at={bRg} d={0.4} c="#fff" bend={0.15} />
    <line x1={L0} x2={lerp(L0, L1, rp(t, bOne, bFif - bOne, EIO))} y1={LY} y2={LY} stroke="#fff" strokeWidth={3} opacity={rp(t, bOne - 0.05, 0.1)} />
    {Array.from({ length: 21 }, (_, i) => { const x = L0 + (i / 20) * (L1 - L0); return <line key={i} x1={x} x2={x} y1={LY - (i % 5 ? 8 : 16)} y2={LY + (i % 5 ? 8 : 16)} stroke={W(0.4)} strokeWidth={1.2} opacity={rp(t, bOne + i * 0.04, 0.2)} />; })}
    <rect x={L0} y={LY - 26} width={(L1 - L0) * rp(t, bDol, 0.4, EIO)} height={52} rx={8} fill="#fff" fillOpacity={0.1} />
    <Pop x={L0} y={LY} t={t} at={bOne - 0.05}><g><circle cx={L0} cy={LY} r={10} fill="#fff" /><Lb x={L0} y={LY - 50} s={`$${fmtN(D.rangeLo)}`} size={40} c="#fff" /></g></Pop>
    <Pop x={L1} y={LY} t={t} at={bFif - 0.05}><g><circle cx={L1} cy={LY} r={10} fill="#fff" /><Lb x={L1} y={LY - 50} s={`$${fmtN(D.rangeHi)}`} size={40} c="#fff" /></g></Pop>
    <Lb x={mx} y={LY + 80} s="the range" size={30} c={W(0.6)} o={rp(t, bDol, 0.3)} />
    {t >= bMid && <><Glow d={`M${mx},${LY + 30} L${mx},${LY - 110}`} c={POS} sw={3} e={rp(t, bMid, 0.35)} /><circle cx={mx} cy={LY} r={13 * back(t, bMid, 0.35)} fill={POS} /><Pulse x={mx} y={LY} t={t} at={bMid} c={POS} R={200} n={2} /></>}
    <Pop x={mx} y={LY - 150} t={t} at={bMdl - 0.1}><Pill x={mx} y={LY - 150 + drift(t, 0, 3)} s="the middle" bg={POS} size={40} /></Pop>
  </Svg>;
};

// ── total · ROLL 2.0 s: 33,286 trades; bn · cash: ≈$2.5B ring; price · data_stream: every trade against the gold S&P 500 line; hor: 1 month · 3 months · 6 months · 1 year.
// b = [trades, bn, half, billion, price, priced, s, hundred, hor, year, later]
export const P10Total: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bTr, bBn, bHalf, , bPr, bPriced, bS, , bHor, bYear, bLater] = b; const n = roll(t, 0, 2.0, SRC.open.trades); const prog = rp(t, 0, 2.0, EIO);
  const GY = 720, G0 = 260, G1 = 1640; const hx = [1, 3, 6, 12].map((m) => G0 + (m / 12) * (G1 - G0)); const hat = [bHor, bHor + 0.2, bHor + 0.4, bYear];
  const cash = rp(t, bBn, 0.6, EIO);
  return <Svg>
    <Big x={620} y={330} s={fmtN(Math.round(n))} size={150} c="#fff" />
    {Array.from({ length: 60 }, (_, i) => <line key={i} x1={330 + i * 10} x2={330 + i * 10} y1={470} y2={i / 60 < prog ? 452 : 462} stroke={i / 60 < prog ? "#fff" : W(0.25)} strokeWidth={2} />)}
    {t >= 2.0 && <Halo x={620} y={280} t={t} at={2.0} c="#fff" r0={300} R={120} />}
    <Pop x={620} y={410} t={t} at={bTr - 0.05}><Pill x={620} y={410} s="trades" size={38} /></Pop>
    {/* about $2.5B */}
    <circle cx={1420} cy={310} r={196} fill="none" stroke={W(0.4)} strokeWidth={1.6} strokeDasharray="6 8" opacity={rp(t, 0.2, 0.4) * (1 - rp(t, bBn, 0.2))} />
    <g opacity={rp(t, bBn - 0.05, 0.2)} transform={`translate(1420,310) scale(${(() => { const q = slam(t, bHalf); return q > 0 ? lerp(1, 1.07, (q - 1) / 1.2) : 1; })()}) translate(-1420,-310)`}>
      <TickRing x={1420} y={310} r={214} t={t} n={100} major={10} c={W(0.4)} spin={5} e={cash} />
      <circle cx={1420} cy={310} r={196} fill="rgba(4,9,13,0.55)" stroke={W(0.6)} strokeWidth={1.8} />
      <path d={arc(1420, 310, 196, 0, Math.max(0.001, cash * 0.9999))} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      <Big x={1420} y={345} s={`≈$${SRC.open.dollars}B`} size={104} c="#fff" />
      <Lb x={1420} y={405} s="traded" size={30} c={W(0.6)} />
    </g>
    {t >= bHalf && <Halo x={1420} y={310} t={t} at={bHalf} c="#fff" r0={230} R={120} />}
    {/* priced against the S&P 500, up to a year later */}
    <line x1={G0} x2={lerp(G0, G1, rp(t, bPr, 0.7, EIO))} y1={GY} y2={GY} stroke={GOLD} strokeWidth={3} />
    <line x1={G0} x2={lerp(G0, G1, rp(t, bPr, 0.7, EIO))} y1={GY} y2={GY} stroke={GOLD} strokeOpacity={0.15} strokeWidth={14} />
    <Lb x={G1 + 20} y={GY + 10} s="S&P 500" size={32} c={GOLD} a="start" o={rp(t, bS - 0.1, 0.3)} />
    {t >= bPriced && Array.from({ length: 8 }, (_, k) => { const p = ((t - bPriced) * 0.5 + k / 8) % 1; return <circle key={k} cx={lerp(G0, G1, p)} cy={GY - 40 - 10 * Math.sin(p * 9 + k)} r={5} fill="#fff" opacity={0.8 * Math.sin(p * Math.PI)} />; })}
    {t >= bPr && <circle cx={G0} cy={GY} r={11} fill={POS} />}
    {D.horizons.map((h, i) => { const s = back(t, hat[i], 0.35); if (s <= 0) return null; return <g key={h}>
      <line x1={hx[i]} x2={hx[i]} y1={GY - 50 * s} y2={GY + 14} stroke="#fff" strokeWidth={2.4} />
      <circle cx={hx[i]} cy={GY - 50 * s} r={7} fill="#fff" />
      <Lb x={hx[i]} y={GY + 62} s={h} size={30} c={i === 3 ? "#fff" : W(0.8)} />
    </g>; })}
    {t >= bLater && <Pulse x={hx[3]} y={GY} t={t} at={bLater} c={GOLD} R={200} n={2} />}
  </Svg>;
};

// ── three · transition + qa/qb/qc punch: three question rings; each lights on its question (market bar vs gold line · crash zigzag · the 45-day clock).
// b = [questions, qa, market, qb, crashes, qc, copy, delay]
export const P11Three: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [, bA, bMkt, bB, bCr, bC, bCopy, bDel] = b; const xs = [400, 960, 1520], Y = 440; const hits = [bA, bB, bC];
  const labs = ["beat the market?", "saw the crashes?", "copy after the delay?"];
  return <Svg>
    {[0, 1].map((i) => <Link key={i} x1={xs[i] + 175} y1={Y} x2={xs[i + 1] - 175} y2={Y} t={t} at={hits[i + 1] - 0.2} d={0.3} c={W(0.6)} />)}
    {xs.map((x, i) => { const on = t >= hits[i]; const sl = slam(t, hits[i]); const k = sl > 0 ? lerp(1, 1.12, (sl - 1) / 1.2) : 1;
      return <Pop key={i} x={x} y={Y} t={t} at={i * 0.15}><g transform={`translate(${x},${Y}) scale(${k}) translate(${-x},${-Y})`}>
        <TickRing x={x} y={Y} r={164} t={t} n={72} major={6} c={on ? "#fff" : W(0.3)} spin={i % 2 ? -5 : 5} />
        <circle cx={x} cy={Y} r={150} fill="rgba(4,9,13,0.55)" stroke={on ? "#fff" : W(0.4)} strokeWidth={on ? 2.8 : 1.6} strokeDasharray={on ? undefined : "6 8"} />
        <text x={x} y={Y - 196} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={44} fontWeight={300}>{i + 1}</text>
        {!on && <text x={x} y={Y + 44} textAnchor="middle" fill={C.peach} fillOpacity={0.6 + 0.2 * Math.sin(t * 3 + i)} fontFamily={display} fontWeight={300} fontSize={130}>?</text>}
        {on && i === 0 && <g><line x1={x - 90} x2={x + 90} y1={Y + 40} y2={Y + 40} stroke={GOLD} strokeWidth={3} />
          <rect x={x - 30} y={Y + 40 - 100 * rp(t, bMkt - 0.2, 0.5, EZ)} width={60} height={100 * rp(t, bMkt - 0.2, 0.5, EZ)} fill={POS} fillOpacity={0.2} stroke={POS} strokeWidth={2.4} />
          <Lb x={x} y={Y + 84} s="S&P" size={28} c={GOLD} /></g>}
        {on && i === 1 && <path d={`M${x - 100},${Y - 50} L${x - 50},${Y - 30} L${x - 20},${Y + 10} L${x + 10},${Y - 10} L${x + 50},${Y + 60} L${x + 100},${Y + 30}`} fill="none" stroke="#fff" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${rp(t, bCr - 0.4, 0.6, EIO)} 1`} />}
        {on && i === 2 && <Clock45 t={t} x={x} y={Y} r={120} day={SRC.data.deadline} at={bCopy} d={bDel - bCopy + 0.3} />}
        {on && <Rings x={x} y={Y} t={t} at={hits[i]} c="#fff" R={300} n={3} />}
        <Lb x={x} y={Y + 250} s={labs[i]} size={34} c={on ? "#fff" : W(0.5)} o={rp(t, hits[i] - 0.1, 0.3) * 0.7 + 0.3 * rp(t, 0.3, 0.3)} />
      </g></Pop>; })}
  </Svg>;
};

// ── hook · riser: "Round one starts with a forty-five-day clock." — the "?" on the left, the 45-day clock swings in and sweeps on "forty-five-day".
// b = [one, starts, fortyfive, clock]
export const P12Hook: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bOne, bSt, b45, bClk] = b; const cx = lerp(2300, 1300, rp(t, bSt - 0.1, 0.5, EZ));
  return <Svg>
    <QMark t={t} x={520} y={440} size={300} fs={false} />
    <Clock45 t={t} x={cx} y={440} r={230} day={SRC.data.deadline} at={b45} d={0.8} label={`${SRC.data.deadline} days`} size={38} />
    <Pop x={520} y={800} t={t} at={bOne - 0.05}><Pill x={520} y={800 + drift(t, 0, 3)} s="Round 1 · The deadline" size={38} /></Pop>
    {t >= bClk && <Rings x={1300} y={440} t={t} at={bClk} c={NEG} R={420} n={3} />}
  </Svg>;
};
void c01; void Pulse; void TickRing;
