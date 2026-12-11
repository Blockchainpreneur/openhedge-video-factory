// carry3 · 07_cash — new native 1920×1080 figures for "Does it beat doing nothing?":
// the year ledger (trade vs T-bill per year, exact SRC.tbills), the cash scale (one year, beam tips to cash),
// "out-earned by a piece of government paper" (gears vs a still sheet), 26 % of payments backwards,
// the rent falling (FUNDING90 shape, no labels), and "the tenants get to negotiate".
// Printed values are SRC / narration / pure math only; illustrative shapes carry no numbers.
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, rng, EIO, TEAL } from "../../gpt2/hooks";
import { LogoAt } from "../../gpt2/media";
import { Svg, W, Lb, Big, Pill, dr, poly, Burst } from "../../carry2/figs/08";
import { SRC, FUNDING90 } from "../data";

const f1 = (v: number) => v.toFixed(1);

// ───────── 1 · the year ledger: per year a T-bill bar (teal) and the trade bar (mint), linear scale k px per %.
// idx = rows of SRC.tbills; bill/trade = local reveal times per row; zero = "≈ 0" pill; won = checks on winning years; lose = coral frame on losing years.
export const Ledger: React.FC<{ t: number; idx: number[]; bill: number[]; trade: number[]; k: number; zero?: number; won?: number; lose?: number; crush?: number }> = ({ t, idx, bill, trade, k, zero, won, lose, crush }) => {
  const n = idx.length; const y0 = 800; const xs = n <= 2 ? [660, 1260] : idx.map((_, i) => lerp(330, 1590, i / (n - 1)));
  const bw = n <= 2 ? 120 : 62, gap = n <= 2 ? 24 : 10; const fs = n <= 2 ? 58 : 30; const ax = rp(t, 0, 0.5);
  const ticks = [0, 5, 10, 20, 30].filter((v) => v * k <= 520);
  return <>
    <Svg>
      {ticks.map((v) => <g key={v} opacity={ax}><line x1={230} x2={1700} y1={y0 - v * k} y2={y0 - v * k} stroke={W(v ? 0.07 : 0.45)} strokeWidth={v ? 1 : 2} /><Lb x={212} y={y0 - v * k + 9} s={`${v}%`} size={24} a="end" c={W(0.5)} /></g>)}
      <g opacity={ax}>
        <rect x={250} y={128} width={26} height={26} rx={5} fill={TEAL} /><Lb x={290} y={150} s="T-bills" size={30} c="#fff" a="start" />
        <rect x={450} y={128} width={26} height={26} rx={5} fill={POS} /><Lb x={490} y={150} s="the trade" size={30} c="#fff" a="start" />
      </g>
      {idx.map((r, i) => { const [yr, dol, tb] = SRC.tbills[r]; const x = xs[i];
        const eb = rp(t, bill[i], 0.6, EIO), et = rp(t, trade[i], 0.8, EIO); const ey = Math.max(rp(t, bill[i], 0.4), rp(t, trade[i], 0.4));
        const hb = Math.max(2, tb * k) * eb, ht = Math.max(2, dol * k) * et; const bx = x - gap / 2 - bw, tx = x + gap / 2;
        const loses = tb > dol; const L = lose === undefined ? 0 : loses ? rp(t, lose, 0.5) : 0; const Wn = won === undefined ? 0 : !loses ? rp(t, won, 0.5) : 0;
        const top = y0 - Math.max(hb, ht);
        return <g key={yr}>
          {L > 0 && <rect x={bx - 14} y={y0 - Math.max(tb, dol) * k - fs - 40} width={bw * 2 + gap + 28} height={Math.max(tb, dol) * k + fs + 40 + 84} rx={14} fill={NEG} fillOpacity={0.08 * L} stroke={NEG} strokeWidth={3} opacity={L} />}
          <rect x={bx} y={y0 - hb} width={bw} height={hb} rx={4} fill={TEAL} opacity={eb > 0 ? 1 : 0} />
          <rect x={tx} y={y0 - ht} width={bw} height={ht} rx={4} fill={POS} opacity={et > 0 ? 1 : 0} />
          <Lb x={bx + bw / 2} y={y0 - hb - 14} s={f1(tb)} size={fs} c="#fff" o={rp(t, bill[i] + 0.3, 0.3)} w={300} />
          <Lb x={tx + bw / 2} y={y0 - ht - 14} s={f1(dol)} size={fs} c={POS} o={rp(t, trade[i] + 0.6, 0.3)} w={300} />
          <Lb x={x} y={y0 + 52} s={yr} size={n <= 2 ? 44 : 30} c={L > 0 ? NEG : "#fff"} o={ey} />
          {crush !== undefined && <Burst t={t} at={crush} x={tx + bw / 2} y={y0 - ht} r0={20} r1={140} c={POS} />}
          {Wn > 0 && <g transform={`translate(${x},${top - fs - 60}) scale(${Wn})`}><circle r={26} fill={POS} /><path d="M-11,1 L-3,9 L12,-8" fill="none" stroke="#0A0A0A" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>}
          {L > 0 && <Pill x={x} y={y0 - Math.max(tb, dol) * k - fs - 74} s="cash" bg={NEG} o={L} size={26} />}
        </g>; })}
      {zero !== undefined && <g opacity={rp(t, zero, 0.4)}>
        {dr(`M${xs[0] - 200},${y0 + 1} L${xs[n - 1] + 200},${y0 + 1}`, rp(t, zero, 0.8), TEAL, 5)}
        <Pill x={960} y={y0 - 70} s="T-bills ≈ 0" bg="#fff" size={34} />
      </g>}
    </Svg>
    <LogoAt slug="us-treasury" t={t} at={0.1} x={1690} y={150} h={84} />
  </>;
};

// ───────── 2 · the cash scale: one year; the trade (mint) on the left pan, the T-bill (white) on the right; the beam tips to cash.
// b = [trade value, bill value, tip]; hit = coral shock ring + stamp on the year (strong SFX hit).
export const CashScale: React.FC<{ t: number; year: string; a: number; bv: number; b: [number, number, number]; hit?: number }> = ({ t, year, a, bv, b, hit }) => {
  const cx = 960, py = 390, arm = 470; const tip = rp(t, b[2], 0.9, EIO); const th = (tip * 7 + 0.4 * Math.sin(t * 2.4) * (1 - tip)) * Math.PI / 180;
  const end = (s: number) => [cx + s * Math.cos(th) * arm, py + s * Math.sin(th) * arm] as const;
  const st = hit === undefined ? rp(t, 0.1, 0.4) : rp(t, hit - 0.15, 0.3); const sc = hit === undefined ? 1 : lerp(1.5, 1, st);
  const pan = (s: number, col: string, v: string, on: number, k: string) => { const [x, y] = end(s); return <g key={k}>
    <line x1={x} y1={y} x2={x - 120} y2={y + 220} stroke={W(0.5)} strokeWidth={2} /><line x1={x} y1={y} x2={x + 120} y2={y + 220} stroke={W(0.5)} strokeWidth={2} />
    <path d={`M${x - 150},${y + 220} Q${x},${y + 300} ${x + 150},${y + 220} Z`} fill="rgba(4,9,13,0.55)" stroke={col} strokeWidth={3} />
    <g opacity={rp(t, on, 0.3)} transform={`translate(${x},${y + 200 - (1 - rp(t, on, 0.4)) * 40})`}><Big x={0} y={0} s={v} size={88} c={col} /></g></g>; };
  return <>
    <Svg>
      {hit !== undefined && <Burst t={t} at={hit} x={cx} y={190} r0={60} r1={560} c={NEG} d={0.9} />}
      <g transform={`translate(${cx},200) scale(${sc})`} opacity={st}><Big x={0} y={40} s={year} size={120} c={hit !== undefined ? NEG : C.peach} /></g>
      <path d={`M${cx},${py} L${cx - 70},860 L${cx + 70},860 Z`} fill="none" stroke={W(0.5)} strokeWidth={2.5} />
      <line x1={end(-1)[0]} y1={end(-1)[1]} x2={end(1)[0]} y2={end(1)[1]} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
      <circle cx={cx} cy={py} r={12} fill="#fff" />
      {pan(-1, POS, `${f1(a)}%`, b[0], "l")}{pan(1, "#fff", `${f1(bv)}%`, b[1], "r")}
      <Lb x={end(-1)[0]} y={end(-1)[1] + 350} s="the trade" size={30} c={POS} o={rp(t, 0.2)} />
      <Pill x={end(1)[0]} y={end(1)[1] + 356} s="cash wins" bg="#fff" o={rp(t, b[2] + 0.3)} size={30} />
    </Svg>
    <LogoAt slug="us-treasury" t={t} at={b[1] - 0.1} x={end(1)[0] + 270} y={end(1)[1] + 160} h={96} />
  </>;
};

// ───────── 3 · "seven years of engineering, out-earned by a piece of government paper that does nothing. Humbling."
// Gears (the machine) spin; a sheet of paper sits perfectly still; 1.2 % < 3.7 % (2026 YTD); the gears grind to a halt and droop.
const gear = (R: number, n: number, d: number) => poly(Array.from({ length: n * 4 + 1 }, (_, j) => { const a = (j / (n * 4)) * Math.PI * 2; const r = j % 4 < 2 ? R : R - d; return [Math.cos(a) * r, Math.sin(a) * r] as const; })) + " Z";
const GEARS = [{ x: 470, y: 450, R: 150, n: 18, s: 1 }, { x: 676, y: 330, R: 92, n: 11, s: -150 / 92 }, { x: 680, y: 590, R: 78, n: 9, s: -150 / 78 }];
export const GovPaper: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  // b = [engineering, out-earned, paper, nothing, humbling]
  const hb = b[4]; const w0 = 70; const ang = t < hb ? w0 * t : w0 * hb + (w0 * (1 - Math.exp(-(t - hb) * 5))) / 5;
  const droop = rp(t, hb, 0.5, EIO); const yr = SRC.tbills[6]; const cmp = rp(t, b[1], 0.5);
  return <>
    <Svg>
      <g transform={`translate(0,${droop * 40})`} opacity={1 - 0.45 * droop}>
        {GEARS.map((g, i) => <g key={i} opacity={rp(t, i === 0 ? 0.05 : b[0] + (i - 1) * 0.2, 0.4)} transform={`translate(${g.x},${g.y}) rotate(${ang * g.s + (i ? 8 : 0)})`}>
          <path d={gear(g.R, g.n, g.R * 0.13)} fill="rgba(242,211,190,0.10)" stroke={C.peach} strokeWidth={2.5} strokeLinejoin="round" />
          <circle r={g.R * 0.32} fill="none" stroke={C.peach} strokeOpacity={0.6} strokeWidth={2} />
          {[0, 1, 2, 3, 4, 5].map((k) => <line key={k} x1={0} y1={0} x2={Math.cos((k * Math.PI) / 3) * g.R * 0.7} y2={Math.sin((k * Math.PI) / 3) * g.R * 0.7} stroke={C.peach} strokeOpacity={0.35} strokeWidth={2} />)}
        </g>)}
        <Pill x={560} y={170} s="7 years" bg={C.peach} o={rp(t, 0.15)} size={32} />
      </g>
      {/* the sheet: perfectly still */}
      <g opacity={rp(t, b[1] - 0.6, 0.5)}>
        <path d="M1220,250 L1460,250 L1520,310 L1520,650 L1220,650 Z" fill={`rgba(255,255,255,${0.06 + 0.08 * rp(t, b[2], 0.5)})`} stroke="#fff" strokeWidth={3} strokeLinejoin="round" />
        <path d="M1460,250 L1460,310 L1520,310" fill="none" stroke={W(0.6)} strokeWidth={2} />
        {[0, 1, 2].map((k) => <line key={k} x1={1260} x2={k === 2 ? 1390 : 1480} y1={560 + k * 26} y2={560 + k * 26} stroke={W(0.35)} strokeWidth={3} strokeLinecap="round" />)}
      </g>
      <Lb x={1370} y={225} s="ẋ = 0" size={44} c="#fff" o={rp(t, b[3], 0.4)} />
      {/* 2026 YTD: 1.2 % (the machine) < 3.7 % (the paper) */}
      <g opacity={cmp}>
        <Big x={575} y={860} s={`${f1(yr[1])}%`} size={96} c={POS} />
        <Big x={960} y={850} s="<" size={90} c={W(0.7)} />
        <Big x={1370} y={860} s={`${f1(yr[2])}%`} size={96} c="#fff" />
        <Lb x={960} y={740} s={yr[0]} size={30} c={W(0.7)} />
      </g>
      <Burst t={t} at={b[2]} x={1370} y={450} r0={160} r1={320} c="#fff" d={0.8} />
    </Svg>
    <LogoAt slug="us-treasury" t={t} at={b[1] - 0.4} x={1370} y={420} h={130} />
  </>;
};

// ───────── 4 · 2026: 26 % of Bitcoin's payments ran backwards (shorts → longs). 100 arrows = 100 %; 26 flip, the counter steps with them.
const FLIP = (() => { const q = rng(2026); return Array.from({ length: 100 }, (_, i) => ({ i, r: q() })).sort((a, z) => a.r - z.r).slice(0, SRC.neg2026).map((o) => o.i); })();
export const Backwards: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  // b = [twenty-six, backwards, shorts]
  const x0 = 540, y0 = 240, s = 64; const cnt = Math.round(SRC.neg2026 * rp(t, b[0], 1.0, (x) => x)); const wig = rp(t, b[1], 0.4);
  const big = rp(t, b[2] - 0.2, 0.7, EIO);
  return <>
    <Svg>
      {Array.from({ length: 100 }, (_, i) => { const cx = x0 + (i % 10) * s, cy = y0 + Math.floor(i / 10) * s; const e = rp(t, 0.05 + i * 0.006, 0.3);
        const rank = FLIP.indexOf(i); const fl = rank >= 0 && rank < cnt; const rot = fl ? 180 : 0; const jig = fl ? wig * 6 * Math.sin(t * 14 + i) : 0;
        return <g key={i} opacity={e} transform={`translate(${cx + jig},${cy}) rotate(${rot})`}>
          <line x1={-20} x2={18} y1={0} y2={0} stroke={fl ? NEG : POS} strokeWidth={4} strokeLinecap="round" />
          <path d="M8,-9 L20,0 L8,9" fill="none" stroke={fl ? NEG : POS} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
        </g>; })}
      <Pill x={x0 - 130} y={y0 + 4.5 * s} s="longs" bg={POS} o={rp(t, 0.3)} size={30} />
      <Pill x={x0 + 9 * s + 140} y={y0 + 4.5 * s} s="shorts" bg={C.peach} o={rp(t, 0.3)} size={30} />
      <Big x={1640} y={590} s={`${cnt}%`} size={170} c={NEG} o={rp(t, b[0] - 0.1, 0.3)} />
      <Lb x={1640} y={680} s="2026" size={36} c="#fff" o={rp(t, b[0], 0.4)} />
      {/* the big arrow: shorts → longs */}
      <g opacity={big}>
        {dr(`M${x0 + 9 * s + 60},${y0 + 10 * s + 20} L${x0 - 60},${y0 + 10 * s + 20}`, big, NEG, 6)}
        <path d={`M${x0 - 36},${y0 + 10 * s + 2} L${x0 - 62},${y0 + 10 * s + 20} L${x0 - 36},${y0 + 10 * s + 38}`} fill="none" stroke={NEG} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" opacity={c01((big - 0.8) * 5)} />
      </g>
    </Svg>
    <LogoAt slug="bitcoin" t={t} at={0.2} x={1640} y={330} h={96} />
  </>;
};

// ───────── 5 · why is the rent falling? the 90-day funding shape (ILLUSTRATIVE, unlabeled) draws in and slides down to its end.
export const RentFalls: React.FC<{ t: number }> = ({ t }) => {
  const n = FUNDING90.length; const X = (i: number) => lerp(260, 1600, i / (n - 1)), Y = (v: number) => 800 - v * 6.4; const d = rp(t, 0.05, 1.3, EIO);
  const pts = FUNDING90.map((v, i) => [X(i), Y(v)] as const); const last = pts[n - 1];
  return <Svg>
    <line x1={240} x2={1660} y1={Y(0)} y2={Y(0)} stroke={W(0.4)} strokeWidth={2} />
    {[2020, 2021, 2022, 2023, 2024, 2025, 2026].map((y) => { const x = lerp(260, 1600, (y - 2020) / 6.8); return <Lb key={y} x={x} y={Y(0) + 46} s={`${y}`} size={26} c={W(0.6)} o={rp(t, 0.1)} />; })}
    <path d={`${poly(pts)} L${last[0]},${Y(0)} L${pts[0][0]},${Y(0)} Z`} fill={C.peach} fillOpacity={0.08 * d} />
    {dr(poly(pts), d, C.peach, 3)}
    <g opacity={rp(t, 1.2, 0.4)}>
      <circle cx={last[0]} cy={last[1]} r={10} fill={NEG} />
      <path d={`M${last[0] + 60},${last[1] - 150} L${last[0] + 60},${last[1] - 10}`} stroke={NEG} strokeWidth={6} strokeLinecap="round" />
      <path d={`M${last[0] + 42},${last[1] - 30} L${last[0] + 60},${last[1] - 6} L${last[0] + 78},${last[1] - 30}`} fill="none" stroke={NEG} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <Pill x={420} y={200} s="rent" bg={C.peach} o={rp(t, 0.3)} size={32} />
  </Svg>;
};

// ───────── 6 · when everybody wants to be the landlord, the tenants get to negotiate: houses multiply, the rent bar sinks, the tenants push it down.
const house = (x: number, y: number, s: number) => `M${x - s},${y + s} L${x - s},${y - s * 0.2} L${x},${y - s} L${x + s},${y - s * 0.2} L${x + s},${y + s} Z`;
export const Negotiate: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  // b = [everybody, landlord, tenants, negotiate]
  const nH = Math.round(lerp(3, 40, rp(t, b[0], 1.6, EIO))); const push = rp(t, b[3], 0.8, EIO);
  const H0 = 470; const H = H0 / (1 + (nH - 3) / 12) * (1 - 0.45 * push); const bx = 960, by = 800;
  const ten = Array.from({ length: 6 }, (_, k) => [1330 + (k % 3) * 120, 480 + Math.floor(k / 3) * 150] as const);
  return <Svg>
    {Array.from({ length: 40 }, (_, k) => { const x = 230 + (k % 8) * 72, y = 300 + Math.floor(k / 8) * 92; const e = c01(nH - k); return e > 0 ? <path key={k} d={house(x, y, 24)} fill="rgba(242,211,190,0.14)" stroke={C.peach} strokeWidth={2.2} strokeLinejoin="round" opacity={e} /> : null; })}
    <Pill x={482} y={810} s="landlords" bg={C.peach} o={rp(t, b[1] - 0.2)} size={30} />
    <line x1={bx - 110} x2={bx + 110} y1={by} y2={by} stroke={W(0.5)} strokeWidth={2} />
    <rect x={bx - 60} y={by - H0} width={120} height={H0} rx={10} fill="none" stroke={W(0.18)} strokeDasharray="5 8" />
    <rect x={bx - 60} y={by - H} width={120} height={H} rx={10} fill={C.peach} fillOpacity={0.75} />
    <Lb x={bx} y={by + 50} s="rent" size={32} c="#fff" />
    {ten.map(([x, y], k) => <g key={k} opacity={rp(t, b[2] - 0.3 + k * 0.05, 0.4)}><circle cx={x} cy={y - 34} r={18} fill={POS} /><path d={`M${x - 34},${y + 30} Q${x},${y - 20} ${x + 34},${y + 30} Z`} fill={POS} fillOpacity={0.8} /></g>)}
    <Pill x={1450} y={810} s="tenants" bg={POS} o={rp(t, b[2])} size={30} />
    {/* the tenants push the rent down */}
    <g opacity={push}>
      <path d={`M1250,${by - H - 70} C1150,${by - H - 140} 1080,${by - H - 120} ${bx + 40},${by - H - 30}`} fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" />
      <path d={`M${bx + 62},${by - H - 52} L${bx + 36},${by - H - 26} L${bx + 72},${by - H - 18}`} fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <Burst t={t} at={b[3] + 0.6} x={bx} y={by - H} r0={30} r1={130} c={POS} />
    <g opacity={rp(t, b[0] + 0.4)}><path d={`M${bx + 110},${by - H0 + 20} L${bx + 110},${by - 60}`} stroke={NEG} strokeWidth={4} strokeDasharray="6 8" /><path d={`M${bx + 96},${by - 80} L${bx + 110},${by - 58} L${bx + 124},${by - 80}`} fill="none" stroke={NEG} strokeWidth={4} strokeLinecap="round" /></g>
  </Svg>;
};
