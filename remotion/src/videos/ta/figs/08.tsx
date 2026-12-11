// TA v1 · 08_btier — B tier: five best-of-family dot-whiskers vs the random twin (zero line) → RSI(21) back above 10: +3.7% →
// 77 trades lit on a 17,000-stock dot field over 8 years → the honest range −1.3 … +8.8 straddling 0 → "a rumor with a decimal point"
// → the normal dip buy RSI < 30: +0.08 whole, +0.24 (2018–22) → −0.12 (2023–26).
// Whisker lengths, version-dot heights, oscillator paths and the dot field are ILLUSTRATIVE shapes (unlabelled); printed numbers = SRC / narration.
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, Glow, path, dr, count, TickRing, W, rp, lerp, c01, rng, EIO, GOLD } from "../motifs";
import { SRC } from "../data";
import { Strike } from "../../carry2/figs/05";

export const fmt = (v: number, d = 2, pct = true) => `${v > 0.00001 ? "+" : v < -0.00001 ? "−" : ""}${Math.abs(v).toFixed(d)}${pct ? "%" : ""}`;

// ───────── family glyphs (thin line art, centred at 0,0, ~130×60)
const sinp = (f: (u: number) => number, x0 = -65, x1 = 65, n = 40) => path(Array.from({ length: n + 1 }, (_, i) => { const u = i / n; return [lerp(x0, x1, u), f(u)] as const; }));
export const FamGlyph: React.FC<{ k: number; o?: number; hot?: number }> = ({ k, o = 1, hot = 0 }) => {
  const s = W(0.85);
  switch (k) {
    case 0: return <g opacity={o}>{/* MACD: two lines crossing + histogram */}
      {Array.from({ length: 13 }, (_, i) => { const h = Math.sin(i / 12 * Math.PI * 2 - 0.6) * 18; return <line key={i} x1={-60 + i * 10} x2={-60 + i * 10} y1={22} y2={22 - h} stroke={h > 0 ? POS : NEG} strokeWidth={3} strokeOpacity={0.8} />; })}
      <path d={sinp((u) => -6 - Math.sin(u * 6) * 16)} fill="none" stroke={GOLD} strokeWidth={2} /><path d={sinp((u) => -6 - Math.sin(u * 6 - 0.9) * 12)} fill="none" stroke={s} strokeWidth={2} /></g>;
    case 1: { const a = (u: number) => -8 - Math.sin(u * 4) * 14, b = (u: number) => 6 - Math.sin(u * 4 + 1) * 12; // Ichimoku: cloud between two spans
      const top = Array.from({ length: 41 }, (_, i) => [lerp(-65, 65, i / 40), a(i / 40)] as const), bot = Array.from({ length: 41 }, (_, i) => [lerp(65, -65, i / 40), b(1 - i / 40)] as const);
      return <g opacity={o}><path d={`${path(top)} ${path(bot).replace("M", "L")} Z`} fill={POS} fillOpacity={0.12} stroke="none" /><path d={path(top)} fill="none" stroke={POS} strokeWidth={2} /><path d={path(bot)} fill="none" stroke={NEG} strokeWidth={2} />
        <path d={sinp((u) => -14 - Math.sin(u * 9) * 10)} fill="none" stroke={s} strokeWidth={2} /></g>; }
    case 2: return <g opacity={o}>{/* Supertrend: price + step line flipping colour */}
      <path d={sinp((u) => -Math.sin(u * 5) * 20 - u * 6)} fill="none" stroke={s} strokeWidth={2} />
      <path d="M-65,22 H-30 V18 H-5" fill="none" stroke={POS} strokeWidth={2.4} /><path d="M-5,-26 H25 V-30 H65" fill="none" stroke={NEG} strokeWidth={2.4} /></g>;
    case 3: return <g opacity={o}>{/* piercing line: long down candle, then an up candle opening below and closing past the midpoint */}
      <line x1={-22} x2={-22} y1={-36} y2={30} stroke={NEG} strokeWidth={2} /><rect x={-36} y={-28} width={28} height={48} fill="none" stroke={NEG} strokeWidth={2.4} />
      <line x1={22} x2={22} y1={-14} y2={40} stroke={POS} strokeWidth={2} /><rect x={8} y={-8} width={28} height={40} fill="none" stroke={POS} strokeWidth={2.4} />
      <line x1={-50} x2={50} y1={-4} y2={-4} stroke={GOLD} strokeWidth={1.5} strokeDasharray="3 5" /></g>;
    default: return <g opacity={o}>{/* Bollinger: three bands, a close above the upper band → short arrow */}
      <path d={sinp((u) => -26 - Math.sin(u * 3) * 8)} fill="none" stroke={W(0.55 + 0.45 * hot)} strokeWidth={2 + hot} /><path d={sinp((u) => -Math.sin(u * 3) * 8)} fill="none" stroke={W(0.35)} strokeWidth={1.5} strokeDasharray="3 5" /><path d={sinp((u) => 26 - Math.sin(u * 3) * 8)} fill="none" stroke={W(0.55)} strokeWidth={2} />
      <path d={sinp((u) => -Math.sin(u * 7) * 10 - Math.pow(u, 5) * 34, -65, 40)} fill="none" stroke={GOLD} strokeWidth={2} />
      <path d="M52,-36 V2 M42,-8 L52,4 L62,-8" fill="none" stroke={NEG} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" /></g>;
  }
};

// ───────── macd…bb · five columns on a "vs random" axis: version dots (n), the best one lit with an illustrative whisker that straddles 0,
// value counts to the exact best on the spoken digit; rsi: all dims and a gold arrow shoots past the top ("the biggest number on the list").
// b[i] = { on, cnt, best, land } act-relative → local; hot = Bollinger "upper band"; big = "biggest".
export type FamBeat = { on: number; cnt: number; best: number; land: number };
const XS = [420, 720, 1020, 1320, 1620], Z0 = 520, KY = 480; // zero line y, px per 1%
export const BFam: React.FC<{ t: number; b: FamBeat[]; hot: number; big: number }> = ({ t, b, hot, big }) => {
  const ax = rp(t, 0, 0.6, EIO); const dim = rp(t, big - 0.6, 0.6); const g = rp(t, big, 1.0, EIO);
  const cur = b.reduce((k, x, i) => (t >= x.on ? i : k), 0);
  return <Svg>
    <line x1={260} x2={lerp(260, 1760, ax)} y1={Z0} y2={Z0} stroke={POS} strokeOpacity={0.7} strokeWidth={1.6} />
    {[0.25, 0.5].map((v) => <line key={v} x1={260} x2={lerp(260, 1760, ax)} y1={Z0 - v * KY} y2={Z0 - v * KY} stroke={W(0.1)} strokeDasharray="2 8" />)}
    <Lb x={245} y={Z0 + 9} s="random" size={28} c={POS} a="end" o={ax} />
    <Lb x={245} y={Z0 - 0.5 * KY + 9} s="+0.5%" size={26} a="end" o={ax * 0.7} />
    <g opacity={1 - 0.55 * dim}>
      {SRC.bTier.map((f, i) => { const B = b[i]; const on = rp(t, B.on, 0.5); if (on <= 0) return null; const x = XS[i];
        const R = rng(30 + i); const nd = f.n > 0 ? f.n : 0; const dots = rp(t, B.cnt, 0.8); const bs = rp(t, B.best, 0.6, EIO);
        const lo = -0.16 - R() * 0.06, hi = f.v + 0.24 + R() * 0.06; const v = count(t, B.best, Math.max(0.3, B.land - B.best), f.v); const isCur = i === cur;
        const yv = Z0 - f.v * KY;
        return <g key={f.k} opacity={on}>
          {/* version dots: n−1 illustrative heights below the best */}
          {Array.from({ length: Math.max(0, nd - 1) }, (_, j) => { const u = (j + 0.5) / (nd - 1); const vv = lerp(-0.12, f.v * 0.85, (R() * 0.6 + u * 0.4)); const dx = ((j % 4) - 1.5) * 16;
            return <circle key={j} cx={x + dx} cy={Z0 - vv * KY} r={4} fill={W(0.55)} opacity={c01(dots * 3 - (j / nd) * 2)} />; })}
          {/* whisker (illustrative width; crosses zero) */}
          {bs > 0 && <g opacity={bs}>
            <line x1={x} x2={x} y1={lerp(yv, Z0 - hi * KY, bs)} y2={lerp(yv, Z0 - lo * KY, bs)} stroke={W(0.7)} strokeWidth={2} />
            <line x1={x - 16} x2={x + 16} y1={Z0 - hi * KY} y2={Z0 - hi * KY} stroke={W(0.7)} strokeWidth={2} opacity={c01(bs * 2 - 1)} />
            <line x1={x - 16} x2={x + 16} y1={Z0 - lo * KY} y2={Z0 - lo * KY} stroke={W(0.7)} strokeWidth={2} opacity={c01(bs * 2 - 1)} />
            <circle cx={x} cy={yv} r={22} fill="none" stroke={POS} strokeOpacity={0.25} strokeWidth={8} />
            <circle cx={x} cy={yv} r={9} fill={POS} />
            <circle cx={x} cy={Z0} r={7} fill="none" stroke={NEG} strokeWidth={2} opacity={c01(bs * 2 - 1) * (0.6 + 0.4 * Math.sin(t * 4 + i))} />
          </g>}
          <g transform={`translate(${x},${668})`}><FamGlyph k={i} hot={i === 4 ? rp(t, hot, 0.4) : 0} /></g>
          <Lb x={x} y={748} s={nd > 0 ? `${f.k} ×${nd}` : f.k} size={30} c="#fff" />
          {bs > 0 && <Big x={x} y={840} s={fmt(v)} size={isCur ? 86 : 70} c={isCur ? POS : W(0.75)} />}
        </g>; })}
    </g>
    {/* biggest number on the list: a gold arrow climbs off the scale */}
    {g > 0 && <g opacity={c01(g * 3)}>
      <line x1={1770} x2={1770} y1={Z0} y2={lerp(Z0, 130, g)} stroke={GOLD} strokeWidth={3} />
      <path d={`M1752,${lerp(Z0, 130, g) + 18} L1770,${lerp(Z0, 130, g)} L1788,${lerp(Z0, 130, g) + 18}`} fill="none" stroke={GOLD} strokeWidth={3} strokeLinecap="round" />
      {[0, 1, 2].map((k) => { const ph = ((t - big) * 0.7 + k / 3) % 1; return <circle key={k} cx={1770} cy={lerp(Z0, 130, g)} r={10 + ph * 60} fill="none" stroke={GOLD} strokeOpacity={0.4 * (1 - ph)} strokeWidth={1.6} />; })}
      <Pill x={1690} y={110} s="RSI" bg={GOLD} size={30} o={rp(t, big + 0.5, 0.4)} />
    </g>}
  </Svg>;
};

// ───────── r21 / big / wow · RSI(21) oscillator: a dip below 10 that crosses back above (mint ring) → +3.7% lands on "seven" → gold rings on "amazing".
// b = [pill "twenty-one", cross "ten", big start, land "seven", "random", "amazing"]
const PX0 = 260, PX1 = 1660, PY0 = 380, PY1 = 800; // oscillator panel: 100 at PY0, 0 at PY1
const ry = (v: number) => lerp(PY1, PY0, v / 100);
const RSI = (() => { const r = rng(21); let v = 52; return Array.from({ length: 141 }, (_, i) => { const u = i / 140; const target = 50 + 22 * Math.sin(u * 9) - (Math.abs(u - 0.62) < 0.06 ? 52 * (1 - Math.abs(u - 0.62) / 0.06) : 0);
  v = lerp(v, target, 0.35) + (r() - 0.5) * 5; return [lerp(PX0, PX1, u), ry(Math.max(3, Math.min(97, v)))] as const; }); })();
const CROSS = (() => { for (let i = 80; i < 140; i++) if (RSI[i - 1][1] > ry(10) && RSI[i][1] <= ry(10)) return i; return 92; })();
export const Rsi21: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [pill, cross, big, land, rnd, wow] = b; const fr = rp(t, 0, 0.6); const e = c01(lerp(0, CROSS / 140, rp(t, 0.1, Math.max(0.5, cross - 0.1), EIO)) + rp(t, cross + 0.3, 1.6) * (1 - CROSS / 140));
  const cx = RSI[CROSS][0], cy = RSI[CROSS][1]; const hit = rp(t, cross, 0.4); const v = count(t, big, Math.max(0.3, land - big), SRC.rsi21.v); const w = rp(t, wow, 0.5);
  return <Svg>
    <rect x={PX0} y={PY0} width={PX1 - PX0} height={PY1 - PY0} rx={10} fill="none" stroke={W(0.18)} opacity={fr} />
    {[70, 30, 10].map((lv) => <g key={lv} opacity={fr}><line x1={PX0} x2={PX1} y1={ry(lv)} y2={ry(lv)} stroke={lv === 10 ? GOLD : W(0.22)} strokeWidth={lv === 10 ? 1.8 : 1} strokeDasharray="3 7" />
      <Lb x={PX0 - 16} y={ry(lv) + 9} s={`${lv}`} size={26} a="end" c={lv === 10 ? GOLD : C.text2} /></g>)}
    <Glow d={path(RSI)} c={W(0.9)} sw={2.2} e={e} />
    {hit > 0 && <g transform={`translate(${cx},${cy})`} opacity={hit}>
      {[0, 1, 2].map((k) => { const ph = ((t - cross) * 0.7 + k / 3) % 1; return <circle key={k} r={16 + ph * 70} fill="none" stroke={POS} strokeOpacity={0.45 * (1 - ph)} strokeWidth={2} />; })}
      <circle r={20} fill="none" stroke={POS} strokeWidth={3} /><circle r={6} fill={POS} /></g>}
    <Pill x={PX0 + 110} y={PY0 - 40} s="RSI(21)" size={32} o={rp(t, pill, 0.4)} />
    <g opacity={rp(t, big, 0.3)}>
      {w > 0 && [0, 1, 2, 3].map((k) => { const ph = ((t - wow) * 0.5 + k / 4) % 1; return <circle key={k} cx={1080} cy={210} r={90 + ph * 220} fill="none" stroke={GOLD} strokeOpacity={0.35 * (1 - ph) * w} strokeWidth={1.6} />; })}
      {w > 0 && <TickRing x={1080} y={210} r={150} t={t} n={72} major={6} c={GOLD} o={0.5 * w} e={w} spin={8} />}
      <Big x={1080} y={262} s={fmt(v, 1)} size={150} c={w > 0 ? GOLD : POS} />
      <Lb x={1080} y={318} s="vs random" size={30} c="#fff" o={rp(t, rnd, 0.4)} />
    </g>
  </Svg>;
};

// ───────── n77 / in8 · a 17,000-stock dot field (rows of dots, drawn as dashed lines) over an 8-year axis; 77 mint dots light up as the counter lands.
// b = [77 land, "eight", "seventeen", "thousand"]
const FX0 = 760, FX1 = 1740, FY0 = 240, FY1 = 720;
const LIT = (() => { const r = rng(77); return Array.from({ length: SRC.rsi21.trades }, () => [lerp(FX0 + 6, FX1 - 6, r()), lerp(FY0 + 6, FY1 - 6, r()), r()] as const); })();
export const Field77: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [land, eight, sev, thou] = b; const n = Math.round(count(t, 0.15, Math.max(0.3, land - 0.15), SRC.rsi21.trades)); const f = rp(t, 0, 0.8); const fb = rp(t, sev, 0.6);
  const ax = rp(t, eight - 0.2, 0.6, EIO); const k = count(t, sev, Math.max(0.3, thou - sev), 17000);
  return <Svg>
    {Array.from({ length: 33 }, (_, i) => { const y = lerp(FY0, FY1, i / 32); return <line key={i} x1={FX0} x2={lerp(FX0, FX1, c01(f * 1.6 - i / 40))} y1={y} y2={y} stroke={W(0.16 + 0.14 * fb)} strokeWidth={3} strokeLinecap="round" strokeDasharray="0 9.5" />; })}
    {LIT.slice(0, n).map(([x, y, ph], i) => <g key={i}><circle cx={x} cy={y} r={12} fill="none" stroke={POS} strokeOpacity={0.25} strokeWidth={4} /><circle cx={x} cy={y} r={5} fill={POS} opacity={0.75 + 0.25 * Math.sin(t * 3 + ph * 6)} /></g>)}
    <Big x={430} y={520} s={`${n}`} size={170} c={POS} />
    <Lb x={430} y={590} s="trades" size={34} c="#fff" o={rp(t, land - 0.3, 0.4)} />
    {/* 8-year axis */}
    <g opacity={ax}>
      <line x1={FX0} x2={lerp(FX0, FX1, ax)} y1={770} y2={770} stroke={W(0.6)} strokeWidth={1.5} />
      {Array.from({ length: 9 }, (_, i) => <g key={i}><line x1={lerp(FX0, FX1, i / 8)} x2={lerp(FX0, FX1, i / 8)} y1={762} y2={778} stroke={W(0.6)} strokeWidth={1.5} /></g>)}
      <Lb x={FX0} y={815} s="2018" size={28} /><Lb x={FX1} y={815} s="2026" size={28} />
      <Pill x={430} y={700} s="8 years" size={32} o={rp(t, eight, 0.4)} />
    </g>
    <g opacity={rp(t, sev, 0.3)}><Big x={(FX0 + FX1) / 2} y={200} s={Math.round(k).toLocaleString("en-US")} size={96} /><Lb x={(FX0 + FX1) / 2 + 300} y={196} s="stocks" size={32} a="start" c="#fff" o={rp(t, thou + 0.3, 0.4)} /></g>
  </Svg>;
};

// ───────── range / up / rumor · the honest range: a huge whisker on a −2…+10 axis from −1.3 to +8.8 around the +3.7 point, straddling 0
// (zero pulses coral); rumor: crash flash, the point is struck on "edge", a speech-bubble wraps "+3.7%", the decimal point glows on "decimal".
// b = ["seventy-seven", "honest", lo start "minus", lo land "three", hi land "eight.", rumor, "edge", "rumor", "decimal"]
const vx = (v: number) => 540 + v * 120; const WY = 520;
export const Range: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [n77, hon, lo0, lo1, hi1, rum, edge, rumw, dec] = b; const ax = rp(t, 0, 0.7, EIO);
  const lo = rp(t, lo0, Math.max(0.3, lo1 - lo0), EIO); const hi = rp(t, lo1 + 0.3, Math.max(0.3, hi1 - lo1 - 0.3), EIO);
  const L = lerp(SRC.rsi21.v, SRC.rsi21.lo, lo), H = lerp(SRC.rsi21.v, SRC.rsi21.hi, hi); const st = rp(t, hi1, 0.5);
  const cr = rp(t, rum, 0.25) * (1 - rp(t, rum + 0.3, 0.8)); const sh = cr * Math.sin(t * 60) * 10; const bub = rp(t, rumw, 0.5, EIO); const dg = rp(t, dec, 0.4);
  const px = vx(SRC.rsi21.v);
  return <Svg>
    <line x1={vx(-2)} x2={lerp(vx(-2), vx(10), ax)} y1={WY} y2={WY} stroke={W(0.45)} strokeWidth={1.5} />
    {Array.from({ length: 13 }, (_, i) => { const v = i - 2; const x = vx(v); return <g key={i} opacity={c01(ax * 13 - i)}>
      <line x1={x} x2={x} y1={WY - (v % 2 === 0 ? 12 : 6)} y2={WY + (v % 2 === 0 ? 12 : 6)} stroke={W(0.5)} />
      {v % 2 === 0 && <Lb x={x} y={WY + 48} s={`${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v)}%`} size={26} o={0.7} />}</g>; })}
    {/* zero = random */}
    <line x1={vx(0)} x2={vx(0)} y1={200} y2={760} stroke={POS} strokeOpacity={0.6} strokeWidth={1.6} strokeDasharray="4 8" opacity={ax} />
    <Lb x={vx(0)} y={800} s="random" size={28} c={POS} o={ax} />
    {/* the whisker */}
    <g transform={`translate(${sh},0)`}>
      {(lo > 0 || hi > 0) && <><line x1={vx(L)} x2={vx(H)} y1={WY} y2={WY} stroke={cr > 0 ? NEG : "#fff"} strokeWidth={4} strokeOpacity={0.9} />
        <line x1={vx(L)} x2={vx(L)} y1={WY - 30} y2={WY + 30} stroke={NEG} strokeWidth={3} opacity={lo} />
        <line x1={vx(H)} x2={vx(H)} y1={WY - 30} y2={WY + 30} stroke={POS} strokeWidth={3} opacity={hi} /></>}
      <circle cx={px} cy={WY} r={30} fill="none" stroke={GOLD} strokeOpacity={0.25} strokeWidth={10} opacity={rp(t, 0.2, 0.4)} />
      <circle cx={px} cy={WY} r={11} fill={GOLD} opacity={rp(t, 0.2, 0.4)} />
      {st > 0 && [0, 1, 2].map((k) => { const ph = ((t - hi1) * 0.6 + k / 3) % 1; return <circle key={k} cx={vx(0)} cy={WY} r={14 + ph * 60} fill="none" stroke={NEG} strokeOpacity={0.5 * (1 - ph) * st} strokeWidth={2} />; })}
      {lo > 0 && <Big x={vx(SRC.rsi21.lo)} y={WY + 140} s={fmt(count(t, lo0, Math.max(0.3, lo1 - lo0), SRC.rsi21.lo, SRC.rsi21.v), 1)} size={84} c={NEG} />}
      {hi > 0 && <Big x={vx(SRC.rsi21.hi)} y={WY + 140} s={fmt(count(t, lo1 + 0.3, Math.max(0.3, hi1 - lo1 - 0.3), SRC.rsi21.hi, SRC.rsi21.v), 1)} size={84} c={POS} />}
      {/* the point's number, the decimal point drawn as a dot */}
      <g opacity={rp(t, 0.2, 0.4)}>
        <Big x={px - 10} y={WY - 110} s="+3" size={104} c={GOLD} a="end" />
        <circle cx={px} cy={WY - 118} r={7 + 6 * dg} fill={GOLD} />
        {dg > 0 && [0, 1, 2].map((k) => { const ph = ((t - dec) * 0.8 + k / 3) % 1; return <circle key={k} cx={px} cy={WY - 118} r={12 + ph * 50} fill="none" stroke={GOLD} strokeOpacity={0.6 * (1 - ph) * dg} strokeWidth={2} />; })}
        <Big x={px + 10} y={WY - 110} s="7%" size={104} c={GOLD} a="start" />
      </g>
      {bub > 0 && <path d={`M${px - 190},${WY - 250} H${px + 190} Q${px + 220},${WY - 250} ${px + 220},${WY - 220} V${WY - 110} Q${px + 220},${WY - 80} ${px + 190},${WY - 80} H${px + 30} L${px},${WY - 40} L${px - 20},${WY - 80} H${px - 190} Q${px - 220},${WY - 80} ${px - 220},${WY - 110} V${WY - 220} Q${px - 220},${WY - 250} ${px - 190},${WY - 250} Z`}
        fill="none" stroke={W(0.85)} strokeWidth={2.4} pathLength={1} strokeDasharray={`${bub} 1`} />}
      <Strike t={t} at={edge} x={px} y={WY} s={44} />
    </g>
    <Pill x={px} y={235} s={`${SRC.rsi21.trades} trades`} size={32} o={rp(t, n77, 0.4) * (1 - rp(t, rumw - 0.4, 0.3))} />
    <Pill x={vx(4.5)} y={WY + 250} s="honest range" size={30} o={rp(t, hon, 0.4)} />
    <Pill x={px} y={235} s="rumor" bg={NEG} size={34} o={rp(t, rumw, 0.4)} />
    {cr > 0 && <rect x={0} y={0} width={1920} height={1080} fill={NEG} opacity={0.06 * cr} />}
  </Svg>;
};

// ───────── dip / p08 / early / since · RSI < 30 dip buys (mint dots under the 30 line) → a period bar May 2018 – Oct 2026:
// whole +0.08 → split at 2023: +0.24 (2018–22, mint) and −0.12 (2023–26, coral).  b = [RSI pill, "thirty", bar, land 0.08, "whole", split, land 0.24, "eighteen", since, "twenty-three", land 0.12, "worse"]
const OX0 = 300, OX1 = 1620, OY0 = 170, OY1 = 430; const oy = (v: number) => lerp(OY1, OY0, v / 100);
const DIP = (() => { const r = rng(30); let v = 50; return Array.from({ length: 161 }, (_, i) => { const u = i / 160; const tg = 52 + 24 * Math.sin(u * 13) + 8 * Math.sin(u * 29); v = lerp(v, tg, 0.3) + (r() - 0.5) * 6; return [lerp(OX0, OX1, u), oy(Math.max(4, Math.min(96, v)))] as const; }); })();
const BUYS = DIP.filter((p, i) => i > 0 && DIP[i - 1][1] < oy(30) && p[1] >= oy(30));
const BX0 = 300, BX1 = 1620, BY = 660; const yx = (y: number) => lerp(BX0, BX1, (y - 2018.37) / (2026.8 - 2018.37)); const SPL = yx(2023);
export const Dip30: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [pill, th, bar, l08, whole, split, l24, e18, since, y23, l12, worse] = b; const e = rp(t, 0, 2.4, EIO); const lv = rp(t, th, 0.4);
  const br = rp(t, bar, 0.8, EIO); const sp = rp(t, split, 0.6, EIO); const s2 = rp(t, since, 0.6, EIO);
  const v08 = count(t, bar + 0.1, Math.max(0.3, l08 - bar - 0.1), SRC.rsi30.whole); const v24 = count(t, split, Math.max(0.3, l24 - split), SRC.rsi30.early); const v12 = count(t, since + 0.6, Math.max(0.3, l12 - since - 0.6), SRC.rsi30.late);
  return <Svg>
    {/* oscillator */}
    <rect x={OX0} y={OY0} width={OX1 - OX0} height={OY1 - OY0} rx={8} fill="none" stroke={W(0.16)} opacity={rp(t, 0, 0.5)} />
    <line x1={OX0} x2={OX1} y1={oy(30)} y2={oy(30)} stroke={lv > 0 ? GOLD : W(0.3)} strokeWidth={1.5 + lv} strokeDasharray="3 7" />
    <Lb x={OX0 - 16} y={oy(30) + 9} s="30" size={28} a="end" c={lv > 0 ? GOLD : C.text2} />
    <Glow d={path(DIP)} c={W(0.85)} sw={2} e={e} o={1 - 0.4 * br} />
    {BUYS.map((p, i) => { const a = rp(t, th + 0.1 + i * 0.12, 0.3); return a > 0 ? <g key={i} opacity={a}><circle cx={p[0]} cy={p[1]} r={16} fill="none" stroke={POS} strokeOpacity={0.3} strokeWidth={5} /><circle cx={p[0]} cy={p[1]} r={6} fill={POS} /></g> : null; })}
    <Pill x={OX0 + 105} y={OY0 - 36} s="RSI < 30" size={32} o={rp(t, pill, 0.4)} />
    {/* period bar */}
    {br > 0 && <g>
      <line x1={BX0} x2={lerp(BX0, BX1, br)} y1={BY} y2={BY} stroke={sp > 0 ? W(0.25) : "#fff"} strokeWidth={4} strokeLinecap="round" />
      {sp > 0 && <line x1={BX0} x2={lerp(BX0, SPL - 10, sp)} y1={BY} y2={BY} stroke={POS} strokeWidth={5} strokeLinecap="round" />}
      {s2 > 0 && <line x1={SPL + 10} x2={lerp(SPL + 10, BX1, s2)} y1={BY} y2={BY} stroke={NEG} strokeWidth={5} strokeLinecap="round" />}
      {sp > 0 && <line x1={SPL} x2={SPL} y1={BY - 40} y2={BY + 40} stroke={W(0.7)} strokeWidth={2} opacity={sp} />}
      <Lb x={BX0} y={BY + 50} s="May 2018" size={28} o={1 - sp} /><Lb x={BX1} y={BY + 50} s="Oct 2026" size={28} o={1 - sp} />
      {/* whole bracket */}
      <path d={`M${BX0},${BY - 24} V${BY - 36} H${BX1} V${BY - 24}`} fill="none" stroke={W(0.5)} strokeWidth={1.5} pathLength={1} strokeDasharray={`${rp(t, whole, 0.6)} 1`} opacity={1 - sp} />
      <Big x={sp > 0 ? 960 : (BX0 + BX1) / 2} y={lerp(BY - 70, 490, sp)} s={fmt(v08)} size={lerp(110, 56, sp)} c={lerp(1, 0.55, sp) > 0.9 ? POS : W(0.6)} />
      {sp > 0 && <g opacity={sp}><Big x={(BX0 + SPL) / 2} y={BY - 60} s={fmt(v24)} size={104} c={POS} /><Lb x={(BX0 + SPL) / 2} y={BY + 56} s="2018–22" size={32} c="#fff" o={rp(t, e18, 0.4)} /></g>}
      {s2 > 0 && <g opacity={s2}><Big x={(SPL + BX1) / 2} y={BY - 60} s={fmt(v12)} size={104} c={NEG} /><Lb x={(SPL + BX1) / 2} y={BY + 56} s="2023–26" size={32} c="#fff" o={rp(t, y23, 0.4)} />
        <path d={`M${(SPL + BX1) / 2 + 220},${BY - 120} V${BY - 50 - 30 * rp(t, worse, 0.5)} M${(SPL + BX1) / 2 + 204},${BY - 66 - 30 * rp(t, worse, 0.5)} L${(SPL + BX1) / 2 + 220},${BY - 50 - 30 * rp(t, worse, 0.5)} L${(SPL + BX1) / 2 + 236},${BY - 66 - 30 * rp(t, worse, 0.5)}`} fill="none" stroke={NEG} strokeWidth={3} strokeLinecap="round" opacity={rp(t, worse, 0.4)} /></g>}
    </g>}
  </Svg>;
};

// ───────── bt · B-row preview: five small family glyph dots light up inside the B row (used as TierStack children).  b = [ones]
export const BRowDots: React.FC<{ t: number; b: [number] }> = ({ t, b }) => <g>{XS.map((x, i) => { const a = rp(t, b[0] + i * 0.15, 0.4); return <g key={i} opacity={a} transform={`translate(${lerp(560, 1480, i / 4)},530) scale(0.55)`}><FamGlyph k={i} /></g>; })}</g>;

export { dr };
