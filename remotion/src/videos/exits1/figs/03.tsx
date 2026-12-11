// EXITS v1 · 03_setup — buy is crisp, sell is a cloud; GOOGL 2021–2022 with four textbook sell signals (4×, 1×, 17×, 9× = 31);
// 152 rules; 100,000 random buys on a 2018–2026 dotted grid (random stock × random day, next open; bankrupt rows end in ✕);
// GOOGL 2021-01-13 = a dart; hold until close < 50-day on day 179, max 1 year; same entries, many exits; rule vs random → "?".
// All price paths are ILLUSTRATIVE; only SRC / narration numbers are printed.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { LILAC, TEAL } from "../../gpt2/hooks";
import { Rings } from "../../orb2/figs/01";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, Die, W, rp, lerp, c01, rng, EIO, GOLD } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { fmtN, slam, Strike, Spokes, FAM } from "./01";

const walk = (seed: number, n: number, k = 0.85, a = 1) => { const R = rng(seed); let w = 0; return Array.from({ length: n }, () => (w = w * k + (R() - 0.5) * a)); };

// ── buy → sell · the buy is one crisp point (mint rings); the sell is a cloud of coral candidates; "?".
const BS = walk(31, 161, 0.9, 1.2).map((w, i) => { const u = i / 160; return [lerp(200, 1720, u), 520 - Math.sin(u * Math.PI * 1.1) * 150 + w * 16] as const; });
const CLOUD = (() => { const R = rng(8); return Array.from({ length: 22 }, () => { const g = (R() + R() + R()) / 3; return { i: Math.round(lerp(78, 158, g)), ph: R() }; }); })();
export const BuySell: React.FC<{ t: number; bBuy: number; bSell: number; bQ: number }> = ({ t, bBuy, bSell, bQ }) => {
  const e = rp(t, 0, 1.4, EIO); const b = rp(t, bBuy, 0.3); const s = rp(t, bSell, 0.6); const bp = BS[24];
  return <Svg>
    <Glow d={path(BS)} c="#fff" sw={2} e={e} o={0.8} />
    {b > 0 && <g><circle cx={bp[0]} cy={bp[1]} r={12} fill={POS} opacity={b} />{[34, 58, 82].map((r) => <circle key={r} cx={bp[0]} cy={bp[1]} r={r} fill="none" stroke={POS} strokeWidth={1.6} opacity={b * (1 - r / 120)} />)}
      <Rings x={bp[0]} y={bp[1]} t={t} at={bBuy} c={POS} R={160} n={2} /><g opacity={b}><Pill x={bp[0]} y={bp[1] + 140} s="buy" /></g></g>}
    {s > 0 && CLOUD.map((cl, k) => { const p = BS[cl.i]; const a = 0.25 + 0.6 * (0.5 + 0.5 * Math.sin((t - bSell) * 4 + cl.ph * 6.28));
      return <g key={k} opacity={s * a}><line x1={p[0]} x2={p[0]} y1={p[1] - 60} y2={p[1] + 60} stroke={NEG} strokeWidth={2} strokeDasharray="4 6" /><circle cx={p[0]} cy={p[1]} r={6} fill="none" stroke={NEG} strokeWidth={2} /></g>; })}
    <g opacity={s}><Pill x={1300} y={820} s="sell" /></g>
    {t > bQ && <QMark t={t} at={bQ} x={1300} y={170} size={150} fs={false} />}
  </Svg>;
};

// ── one → four · GOOGL 2021–2022 with four textbook signal rows (4×, 1×, 17×, 9×); "31" on "thirty-one"; all on one stock.
const CX0 = 470, CX1 = 1690; const GP = walk(2122, 201, 0.9, 1.4).map((w, i) => { const u = i / 200; return [lerp(CX0, CX1, u), 400 - Math.sin(Math.min(1, u * 1.08) * Math.PI) * 200 + u * 40 + w * 9] as const; });
const gy = (x: number) => GP[Math.max(0, Math.min(200, Math.round(((x - CX0) / (CX1 - CX0)) * 200)))][1];
const ROWS = [
  { n: SRC.signals[0].n, lab: "below 200-day", xs: [1150, 1330, 1470, 1600] },
  { n: SRC.signals[1].n, lab: "death cross", xs: [1290] },
  { n: SRC.signals[2].n, lab: "MACD", xs: Array.from({ length: SRC.signals[2].n }, (_, k) => 520 + k * 68 + ((k * 37) % 23)) },
  { n: SRC.signals[3].n, lab: "RSI", xs: [560, 640, 700, 790, 860, 930, 990, 1050, 1420] },
];
const RY = [550, 620, 690, 760];
type FB = { pre: number; rows: [number, number][]; four: number; c31: number; one: number; g: number; y21: number; y22: number };
export const FourSignals: React.FC<{ t: number; b: FB }> = ({ t, b }) => {
  const e = rp(t, 0, 1.6, EIO); const total = ROWS.reduce((s, r) => s + r.n, 0); const four = rp(t, b.four, 0.4); const s31 = rp(t, b.c31, 0.35); const one = rp(t, b.one, 0.6, EIO);
  return <Svg>
    <Glow d={path(GP)} c="#fff" sw={2.2} e={e} />
    <g opacity={rp(t, b.g, 0.3)}><Lb x={CX0} y={170} s={SRC.example.ticker} size={36} c="#fff" a="start" w={500} /></g>
    <g opacity={rp(t, b.y21, 0.3)}><Lb x={CX0} y={490} s="2021" size={28} a="start" c={W(0.7)} /></g>
    <g opacity={rp(t, b.y22, 0.3)}><Lb x={(CX0 + CX1) / 2 + 20} y={490} s="2022" size={28} a="start" c={W(0.7)} /><line x1={(CX0 + CX1) / 2} x2={(CX0 + CX1) / 2} y1={470} y2={500} stroke={W(0.5)} /></g>
    {ROWS.map((r, k) => { const [s0, l] = b.rows[k]; const live = rp(t, s0, 0.35); const on = Math.max(0.45 * rp(t, b.pre + k * 0.15, 0.35), live); const shown = t >= l ? r.n : Math.floor(c01((t - s0) / Math.max(0.01, l - s0)) * r.n); const col = FAM[k];
      return <g key={k} opacity={on}>
        <line x1={CX0} x2={CX1} y1={RY[k]} y2={RY[k]} stroke={W(0.15)} strokeWidth={1} />
        <Lb x={CX0 - 20} y={RY[k] + 10} s={r.lab} size={28} c={col} a="end" o={0.75 + 0.25 * four * (0.5 + 0.5 * Math.sin((t - b.four) * 6))} />
        {r.xs.slice(0, shown).map((x, i) => <g key={i}><line x1={x} x2={x} y1={RY[k] - 18} y2={RY[k] + 18} stroke={col} strokeWidth={3} strokeLinecap="round" />
          <line x1={x} x2={x} y1={RY[k] - 18} y2={gy(x)} stroke={col} strokeWidth={1.2} strokeDasharray="2 6" opacity={0.35 + 0.4 * one} />
          {one > 0 && <circle cx={x} cy={gy(x)} r={5 * one} fill={col} />}</g>)}
        <g opacity={live}><Lb x={1800} y={RY[k] + 12} s={`${shown}×`} size={36} c={col} a="end" w={400} /></g>
      </g>; })}
    {s31 > 0 && <g opacity={s31}><line x1={1712} x2={1800} y1={795} y2={795} stroke={W(0.6)} strokeWidth={1.6} /><Big x={1800} y={880} s={`${total}`} size={84} a="end" /></g>}
    {one > 0 && <Rings x={CX0 + 60} y={160} t={t} at={b.one} c={C.peach} R={140} n={2} />}
  </Svg>;
};

// ── all → n152 · the 31 grow into 152 spokes (count 31 → 152 lands on "fifty-two", holds); "sell rules".
export const Rules152: React.FC<{ t: number; c0: number; land: number; bRules: number }> = ({ t, c0, land, bRules }) => {
  const k = count(t, c0, land - c0, SRC.rules, 31);
  return <Svg>
    <TickRing x={960} y={460} r={250} t={t} n={152} major={19} o={0.35} e={rp(t, 0, 0.8)} />
    <Spokes x={960} y={460} r={270} k={k} t={t} L={90} />
    <Big x={960} y={505} s={`${Math.round(k)}`} size={150} />
    <g opacity={rp(t, bRules, 0.3)}><Pill x={960} y={860} s="sell rules" /></g>
    {t > land && <Rings x={960} y={460} t={t} at={land} c={C.peach} R={420} n={2} />}
  </Svg>;
};

// ── setup → bank · a 2018–2026 dotted grid; 100,000 random buys fill it (lands on "thousand"); a random stock (row) × random day (column) → next open;
// bankrupt rows end in a coral ✕.
const GX0 = 250, GX1 = 1670, GY0 = 230, GY1 = 740; const YRS = SRC.years[1] - SRC.years[0] + 1;
const BUYS = (() => { const R = rng(100000); return Array.from({ length: 1500 }, () => [lerp(GX0, GX1, R()), lerp(GY0, GY1, R()), R()] as const); })();
const BANK = [[290, 1010], [380, 640], [530, 1380], [590, 860], [680, 1220], [440, 1530]] as const;
export const PICK = [790, 470] as const;
export const RandomBuys: React.FC<{ t: number; bGrid: number; c0: number; land: number; bStock: number; bDay: number; bOpen: number; bBank: number; bTeach: number }> = ({ t, bGrid, c0, land, bStock, bDay, bOpen, bBank, bTeach }) => {
  const g = rp(t, bGrid, 0.8, EIO); const n = count(t, c0, land - c0, SRC.entries); const shown = Math.round(BUYS.length * n / SRC.entries);
  const hs = rp(t, bStock, 0.5, EIO), vd = rp(t, bDay, 0.5, EIO), op = rp(t, bOpen, 0.4), bk = rp(t, bBank, 0.5); const dimB = 1 - 0.5 * Math.max(hs > 0 ? 1 : 0, bk);
  return <Svg>
    {Array.from({ length: YRS }, (_, k) => { const x = lerp(GX0, GX1, k / (YRS - 1)); return <g key={k} opacity={g}>
      {Array.from({ length: 18 }, (_, j) => <circle key={j} cx={x} cy={lerp(GY0, GY1, j / 17)} r={2} fill={W(0.35)} />)}
      <Lb x={x} y={800} s={`${SRC.years[0] + k}`} size={k === 0 || k === YRS - 1 ? 30 : 24} c={k === 0 || k === YRS - 1 ? "#fff" : W(0.55)} /></g>; })}
    <g opacity={dimB}>{BUYS.slice(0, shown).map(([x, y, r], k) => <circle key={k} cx={x} cy={y} r={2.2 + r * 1.4} fill={r < 0.15 ? "#fff" : POS} opacity={0.35 + r * 0.45} />)}</g>
    {t > c0 - 0.05 && <g><Big x={960} y={180} s={fmtN(n)} size={104} /></g>}
    {hs > 0 && <g><line x1={GX0 - 30} x2={lerp(GX0 - 30, GX1 + 30, hs)} y1={PICK[1]} y2={PICK[1]} stroke={GOLD} strokeWidth={2} /><Lb x={GX0 - 40} y={PICK[1] + 10} s="stock" size={28} c={GOLD} a="end" /></g>}
    {vd > 0 && <g><line x1={PICK[0]} x2={PICK[0]} y1={GY1 + 20} y2={lerp(GY1 + 20, GY0 - 20, vd)} stroke={GOLD} strokeWidth={2} /><Lb x={PICK[0] + 14} y={GY0 - 4} s="day" size={28} c={GOLD} a="start" o={vd} /></g>}
    {vd >= 1 && <g><circle cx={PICK[0]} cy={PICK[1]} r={11} fill="#fff" /><Rings x={PICK[0]} y={PICK[1]} t={t} at={bDay + 0.5} c={GOLD} R={120} n={2} /></g>}
    {op > 0 && <g opacity={op * (1 - bk)}>
      <line x1={PICK[0] + 12} y1={PICK[1] - 12} x2={1000} y2={360} stroke={W(0.5)} strokeDasharray="3 6" />
      <circle cx={1090} cy={330} r={100} fill="rgba(4,9,13,0.85)" stroke="#fff" strokeWidth={2} />
      <line x1={1090} x2={1090} y1={258} y2={402} stroke="#fff" strokeWidth={2} /><rect x={1066} y={285} width={48} height={90} rx={4} fill="none" stroke={POS} strokeWidth={2.4} />
      <circle cx={1066} cy={375} r={8} fill={POS} /><Lb x={1205} y={385} s="open" size={28} c={POS} a="start" />
    </g>}
    {bk > 0 && BANK.map(([y, x1], k) => <g key={k} opacity={bk}>
      {dr(`M${GX0},${y} L${x1},${y}`, rp(t, bBank + k * 0.1, 0.6), NEG, 2)}
      {t > bBank + k * 0.1 + 0.6 && <><line x1={x1 - 9} y1={y - 9} x2={x1 + 9} y2={y + 9} stroke={NEG} strokeWidth={3} /><line x1={x1 + 9} y1={y - 9} x2={x1 - 9} y2={y + 9} stroke={NEG} strokeWidth={3} /></>}
      {t > bTeach && <Rings x={x1} y={y} t={t} at={bTeach + k * 0.08} c={NEG} R={60} n={1} />}
    </g>)}
    <g opacity={bk}><Pill x={960} y={860} s="bankrupt included" /></g>
  </Svg>;
};

// ── goog → dart · GOOGL 2021-01-13 on a dartboard of tick rings; the dart thuds in on the cue (SFX); "no indicator" / "no chart" struck.
export const Dart: React.FC<{ t: number; bDate: number; bHit: number; bInd: number; bChart: number; bDart: number }> = ({ t, bDate, bHit, bInd, bChart, bDart }) => {
  const cx = 960, cy = 540; const fly = rp(t, bHit - 0.28, 0.28, (x) => x * x); const hit = t >= bHit; const wob = hit ? Math.sin((t - bHit) * 30) * 4 * Math.max(0, 1 - (t - bHit) * 2) : 0;
  const dx = lerp(1800, cx, fly), dy = lerp(80, cy, fly); const ang = Math.atan2(cy - 80, cx - 1800) * 180 / Math.PI;
  return <Svg>
    {[110, 190, 270].map((r, k) => <TickRing key={r} x={cx} y={cy} r={r} t={t * (k % 2 ? -1 : 1)} n={[36, 60, 96][k]} major={[3, 5, 8][k]} o={0.55} e={rp(t, k * 0.15, 0.7)} />)}
    <circle cx={cx} cy={cy} r={12} fill={GOLD} /><Rings x={cx} y={cy} t={t} at={0.05} c={GOLD} R={160} n={2} />
    <Big x={cx} y={150} s={SRC.example.ticker} size={80} />
    <g opacity={rp(t, bDate, 0.3)}><Pill x={cx} y={210} s={SRC.example.buy} size={30} /></g>
    {fly > 0 && <g transform={`translate(${dx + wob},${dy}) rotate(${ang})`}>
      <line x1={-200} x2={0} y1={0} y2={0} stroke="#fff" strokeWidth={3} strokeLinecap="round" /><path d="M0,0 L-26,-7 L-26,7 Z" fill="#fff" />
      <path d="M-200,0 L-236,-26 L-170,0 L-236,26 Z" fill="none" stroke={C.peach} strokeWidth={2} strokeLinejoin="round" />
    </g>}
    {hit && <Rings x={cx} y={cy} t={t} at={bHit} c={C.peach} R={330} n={3} />}
    <g transform="translate(330,540)" opacity={rp(t, bInd - 0.5, 0.3)}>
      <rect x={-110} y={-70} width={220} height={140} rx={20} fill="none" stroke={W(0.7)} strokeWidth={2} />
      <path d={Array.from({ length: 41 }, (_, k) => `${k ? "L" : "M"}${-90 + k * 4.5},${Math.sin(k * 0.45) * 36}`).join(" ")} fill="none" stroke={TEAL} strokeWidth={2.4} />
      <Strike x0={-130} y0={80} x1={130} y1={-80} e={rp(t, bInd, 0.3)} />
    </g>
    <g transform="translate(1590,540)" opacity={rp(t, bChart - 0.5, 0.3)}>
      <rect x={-110} y={-70} width={220} height={140} rx={20} fill="none" stroke={W(0.7)} strokeWidth={2} />
      {[[-60, -20, 30], [-20, -40, 20], [20, -10, 40], [60, -30, 25]].map(([x, y, h], k) => <g key={k}><line x1={x} x2={x} y1={y - 18} y2={y + h + 18} stroke="#fff" strokeWidth={1.6} /><rect x={x - 9} y={y} width={18} height={h} fill="none" stroke={k % 2 ? NEG : POS} strokeWidth={2} /></g>)}
      <Strike x0={-130} y0={80} x1={130} y1={-80} e={rp(t, bChart, 0.3)} />
    </g>
    {t > bDart && <Rings x={cx} y={cy} t={t} at={bDart} c={GOLD} R={300} n={2} />}
  </Svg>;
};

// ── hold → year · from the buy, the price runs while a ring sweeps "day N"; the 50-day appears; close < 50-day → sell on day 179; max 1 year.
const HP = (() => { const w = walk(179, 181, 0.88, 1.6); return w.map((v, i) => { const u = i / 180; return 520 - Math.sin(Math.min(1, u * 1.25) * Math.PI * 0.95) * 210 + u * u * 120 + v * 12; }); })();
const HMA = HP.map((_, i) => { const n = Math.min(i + 1, 40); let s = 0; for (let k = i - n + 1; k <= i; k++) s += HP[k]; return s / n + (i < 40 ? 20 : 0); });
const SI = (() => { for (let i = 110; i < 181; i++) if (HP[i] > HMA[i] + 4) return i; return 150; })();
const HX = (i: number) => lerp(200, 1140, i / 180);
export const HoldSell: React.FC<{ t: number; c0: number; land: number; bRule: number; bClose: number; bYear: number }> = ({ t, c0, land, bRule, bClose, bYear }) => {
  const d = count(t, c0, land - c0, SRC.example.sellDay); const upto = Math.round(SI * d / SRC.example.sellDay); const sold = t >= land; const rc = 1500, ry = 450, R = 210;
  const frac = 0.49 * d / SRC.example.sellDay; const yr = rp(t, bYear, 0.9, EIO); const rule = rp(t, bRule, 1.0, EIO);
  const pts = (a: number[], n: number) => a.slice(0, n + 1).map((v, i) => [HX(i), v] as const);
  const arc = (f: number) => { const a = -Math.PI / 2 + f * Math.PI * 2; return `M${rc},${ry - R} A${R},${R} 0 ${f > 0.5 ? 1 : 0},1 ${rc + Math.cos(a) * R},${ry + Math.sin(a) * R}`; };
  return <Svg>
    <circle cx={HX(0)} cy={HP[0]} r={10} fill={GOLD} /><Lb x={HX(0)} y={HP[0] + 50} s={SRC.example.buy} size={26} c={W(0.7)} />
    {rule > 0 && <Glow d={path(pts(HMA, 180).slice(10))} c={GOLD} sw={2} e={rule} o={0.9} />}
    <Glow d={path(pts(HP, Math.max(1, upto)))} c="#fff" sw={2.2} />
    <g opacity={rp(t, bClose, 0.35)}><Pill x={560} y={170} s="close < 50-day" /></g>
    {sold && <g><circle cx={HX(SI)} cy={HP[SI]} r={13} fill={NEG} /><Rings x={HX(SI)} y={HP[SI]} t={t} at={land} c={NEG} R={160} n={3} /><g opacity={rp(t, land, 0.3)}><Pill x={HX(SI)} y={HP[SI] + 90} s="sell" size={28} /></g></g>}
    <circle cx={rc} cy={ry} r={R} fill="none" stroke={W(0.15)} strokeWidth={1.4} />
    {yr > 0 && dr(`M${rc},${ry - R} A${R},${R} 0 1,1 ${rc - 0.1},${ry - R}`, yr, W(0.55), 2, { strokeDasharray: "3 8" })}
    {frac > 0.001 && <Glow d={arc(frac)} c={sold ? NEG : POS} sw={3} />}
    <line x1={rc} x2={rc} y1={ry - R - 16} y2={ry - R + 16} stroke="#fff" strokeWidth={2.4} />
    <Lb x={rc} y={ry - 55} s="day" size={30} c={W(0.7)} />
    <Big x={rc} y={ry + 50} s={`${Math.round(d)}`} size={120} c={sold ? NEG : "#fff"} />
    <g opacity={yr}><Pill x={rc} y={ry - R - 52} s={`${SRC.example.maxHoldYears} year max`} size={28} /></g>
  </Svg>;
};

// ── same → only · one entry, many exits: a fan of mirrored paths from the same buy, each sold by a different rule (family colours); "when it sells".
const FAN = Array.from({ length: 16 }, (_, k) => { const ex = 720 + ((k * 389) % 960); const s = k % 2 ? 1 : -1; const amp = 60 + (k * 53) % 200;
  return { ex, pts: Array.from({ length: 41 }, (_, i) => { const u = i / 40; return [lerp(300, ex, u), 460 + s * amp * Math.sin(u * Math.PI * 0.9) * (0.6 + 0.4 * Math.sin(u * 7 + k))] as const; }) }; });
export const SameEntries: React.FC<{ t: number; bHk: number; bOnly: number; bWhen: number }> = ({ t, bHk, bOnly, bWhen }) => {
  const only = rp(t, bOnly, 0.6); const when = rp(t, bWhen, 0.5);
  return <Svg>
    <circle cx={300} cy={460} r={14} fill={GOLD} /><Rings x={300} y={460} t={t} at={0.05} c={GOLD} R={140} n={2} />
    {FAN.map((f, k) => { const end = f.pts[40]; const col = FAM[k % 4];
      return <g key={k}><g opacity={1 - 0.6 * only}><Glow d={path(f.pts)} c={col} sw={1.6} e={rp(t, 0.1 + k * 0.06, 1.0, EIO)} o={0.75} /></g>
        {t > 0.1 + k * 0.06 + 1.0 && <><line x1={end[0]} x2={end[0]} y1={end[1] - 16} y2={end[1] + 16} stroke={col} strokeWidth={3.4} />
          <line x1={end[0]} x2={end[0]} y1={end[1] + 16} y2={760} stroke={col} strokeWidth={1.2} strokeDasharray="2 6" opacity={only} />
          <circle cx={end[0]} cy={760} r={6} fill={col} opacity={when} /></>}</g>; })}
    <line x1={300} x2={1700} y1={760} y2={760} stroke={W(0.4)} strokeWidth={1.4} opacity={only} />
    <g opacity={rp(t, bHk, 0.3)}><Pill x={300} y={300} s={`${fmtN(SRC.entries)} entries`} size={28} /></g>
    <g opacity={when}><Pill x={1200} y={830} s="when it sells" size={28} /></g>
  </Svg>;
};

// ── beat → right? · rule vs random: the same path sold by the rule (mint) and by a random date (die); "rule > random"; easy ✓; dumb → "?".
const RP = walk(65, 121, 0.9, 1.2).map((w, i) => { const u = i / 120; return -Math.sin(u * Math.PI * 1.2) * 90 + w * 10; });
export const RuleVsRandom: React.FC<{ t: number; bBeat: number; bRand: number; bEasy: number; bDumb: number; bQ: number }> = ({ t, bBeat, bRand, bEasy, bDumb, bQ }) => {
  const e = rp(t, 0, 1.0, EIO); const rows = [{ y: 360, si: 62, col: POS, lab: "rule" }, { y: 650, si: 96, col: NEG, lab: "random" }];
  const sl = slam(t, bRand); const dumb = rp(t, bDumb, 0.5); const ez = rp(t, bEasy, 0.3); const qq = 1 - rp(t, bQ, 0.3);
  return <Svg>
    {rows.map((r, k) => { const pts = RP.map((v, i) => [lerp(380, 1500, i / 120), r.y + v] as const); const s = pts[r.si];
      return <g key={k}>
        <Lb x={340} y={r.y + 10} s={r.lab} size={32} c={r.col} a="end" />
        {dr(path(pts), e, W(0.6), 2)}<circle cx={pts[0][0]} cy={pts[0][1]} r={8} fill={GOLD} />
        {(k === 0 ? t > 0.9 : sl > 0) && <g><line x1={s[0]} x2={s[0]} y1={s[1] - 40} y2={s[1] + 40} stroke={r.col} strokeWidth={3} /><circle cx={s[0]} cy={s[1]} r={9} fill={r.col} /></g>}
      </g>; })}
    {sl > 0 && <g transform={`translate(1680,650) scale(${sl * (1 - 0.25 * dumb)}) rotate(${dumb * Math.sin(t * 5) * 12})`} opacity={1 - 0.4 * dumb}><Die x={0} y={0} s={130} t={t} face={2} /></g>}
    <g opacity={rp(t, bBeat, 0.35) * qq}><Big x={960} y={545} s="rule > random" size={76} /></g>
    {ez > 0 && <g transform="translate(1680,360)" opacity={ez * (1 - dumb * 0.6) * qq}><circle r={56} fill="none" stroke={POS} strokeWidth={3} /><path d="M-24,2 L-7,19 L26,-17" fill="none" stroke={POS} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /></g>}
    {t > bQ && <QMark t={t} at={bQ} x={960} y={480} size={190} fs={false} />}
  </Svg>;
};

void LILAC; void display; void lerp;
