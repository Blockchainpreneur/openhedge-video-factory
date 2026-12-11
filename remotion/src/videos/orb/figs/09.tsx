// orb · 09_survivor — Attack 5: plain QQQ, stop 10 % of the daily range (≈60¢), hold to the close, 2¢ slippage.
// $25k → $104,591 (≈18 %/yr) · 2022: QQQ −33 % vs +17 % · r = 0.02 · buy & hold $112,315 · 82 % losers · DD −33 % · 2023 −9 % · 2026 flat
// · 85 % of trades sized by the 4× leverage limit (15 % by the 1 % risk rule) → the rule → plug (carry2 07 CTA figures).
// Illustrative shapes (paths, clouds) carry no numbers except exact SRC values at their exact points.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, rng, fmt, Tag, EIO, TEAL, GOLD, LILAC } from "../../gpt2/hooks";
import { LogoAt, hasLogo } from "../../gpt2/media";
import { Svg, Lb, Hero, W, pth, dr, upto, walk, Strike, P2 } from "../../carry2/figs/05";
import { SRC } from "../data";

export { Svg, Lb, Hero, W, pth, dr, upto, walk, Strike };
export type { P2 };
export const Pill = (p: { x: number; y: number; s: string; bg?: string; o?: number; size?: number }) => <Tag {...p} size={p.size ?? 30} />;
/** Logo if the asset exists, otherwise a white name pill (never an empty slot). */
export const LogoOr: React.FC<{ slug: string; name: string; t: number; at?: number; x: number; y: number; h?: number }> = ({ slug, name, t, at = 0, x, y, h = 64 }) =>
  hasLogo(slug) ? <LogoAt slug={slug} t={t} at={at} x={x} y={y} h={h} /> : <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}><Pill x={x} y={y} s={name} size={Math.round(h * 0.5)} o={rp(t, at, 0.5)} /></svg>;
export const usd = (v: number) => `$${fmt(Math.round(v))}`;

// ───────── shared illustrative series (2018-05 → 2026-10), each ends at its exact SRC value
const N = 420, Y0 = 2018.37, Y1 = 2026.8;
const bridge = (seed: number, s: number) => { const w = walk(seed, N + 1, s); return w.map((x, i) => x - lerp(w[0], w[N], i / N)); };
const mk = (seed: number, end: number, s: number, shape: (u: number) => number) => { const b = bridge(seed, s); return b.map((x, i) => { const u = i / N; return Math.exp(Math.log(SRC.start) + (Math.log(end) - Math.log(SRC.start)) * u + shape(u) + x); }); };
const yu = (y: number) => (y - Y0) / (Y1 - Y0);
const bump = (u: number, c: number, w: number) => Math.exp(-(((u - c) / w) ** 2));
export const STRAT = mk(905, SRC.surv, 0.011, (u) => -0.05 * bump(u, yu(2023.5), 0.05) - 0.06 * bump(u, yu(2025.3), 0.04));
export const BH = mk(77, SRC.bh, 0.016, (u) => -0.2 * bump(u, yu(2020.2), 0.025) + 0.28 * bump(u, yu(2021.9), 0.09) - 0.15 * bump(u, yu(2022.8), 0.06));
const DDraw = (() => { let m = 0; return STRAT.map((v) => { m = Math.max(m, v); return v / m - 1; }); })();
const DDmin = Math.min(...DDraw); export const DD = DDraw.map((d) => (d * SRC.survDD) / 100 / DDmin);
const LX0 = 240, LX1 = 1680, LY0 = 800, LY1 = 220; const L0 = Math.log(20000), L1 = Math.log(140000);
const LX = (i: number) => LX0 + (i / N) * (LX1 - LX0); const LY = (v: number) => LY0 - ((Math.log(v) - L0) / (L1 - L0)) * (LY0 - LY1);
const YearAxis: React.FC<{ o: number; y?: number; up?: boolean }> = ({ o, y = LY0, up }) => <g opacity={o}>
  <line x1={LX0} x2={LX1} y1={y} y2={y} stroke={W(0.45)} strokeWidth={2} />
  {Array.from({ length: 9 }, (_, k) => 2018 + k).map((yr) => { const x = LX0 + yu(yr) * (LX1 - LX0); return x < LX0 - 1 ? null : <g key={yr}><line x1={x} x2={x} y1={y} y2={y + 14} stroke={W(0.5)} /><Lb x={x} y={up ? y - 22 : y + 50} s={String(yr)} size={24} c={W(0.6)} /></g>; })}
</g>;
const LogGrid: React.FC<{ o: number }> = ({ o }) => <g opacity={o}>{[25000, 50000, 100000].map((v) => <g key={v}><line x1={LX0} x2={LX1} y1={LY(v)} y2={LY(v)} stroke={W(0.12)} strokeDasharray="3 9" /><Lb x={LX0 - 20} y={LY(v) + 9} s={`$${v / 1000}k`} a="end" size={24} c={W(0.55)} /></g>)}</g>;

// ═════════ forget · TQQQ (3× lever) struck out; then the fifteen-cent stop (a razor band) struck out.  b = forget2
export const Forget: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const e = rp(t, 0, 0.5), e2 = rp(t, b - 0.3, 0.5); const ang = -14 + 4 * Math.sin(t * 2);
  const path = Array.from({ length: 60 }, (_, k) => [1100 + k * 11, 470 + 60 * Math.sin(k * 0.31) * Math.exp(-k / 70) + 22 * Math.sin(k * 1.7)] as P2);
  return <Svg>
    <g opacity={e * (1 - 0.45 * rp(t, b, 0.4))}>
      <g transform={`translate(560,520) rotate(${ang})`}><line x1={-300} x2={300} y1={0} y2={0} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
        <path d="M0,0 l-50,110 l100,0 Z" fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={3} transform={`rotate(${-ang})`} />
        <rect x={-300} y={-70} width={90} height={70} rx={8} fill={W(0.15)} stroke="#fff" strokeWidth={2} /><circle cx={300} cy={-26} r={26} fill={NEG} /></g>
      <Hero x={560} y={330} s="TQQQ" size={120} c="#fff" /><Lb x={560} y={750} s="3×" size={60} c={NEG} />
    </g>
    <Strike t={t} at={0.45} x={560} y={480} s={230} />
    <g opacity={e2}>
      <rect x={1080} y={455} width={680} height={30} fill={NEG} fillOpacity={0.18} />
      <line x1={1080} x2={1760} y1={485} y2={485} stroke={NEG} strokeWidth={4} strokeDasharray="10 8" />
      {dr(pth(path), rp(t, b - 0.2, 0.9), "#fff", 4)}
      <Hero x={1420} y={330} s="15¢" size={120} c={NEG} /><Lb x={1420} y={620} s="stop" size={34} c="#fff" />
    </g>
    <Strike t={t} at={b + 0.5} x={1420} y={470} s={230} />
  </Svg>;
};

// ═════════ plain · QQQ: one plain line that glows, 1×.
export const PlainQQQ: React.FC<{ t: number }> = ({ t }) => {
  const d = rp(t, 0, 1.2, EIO); const pts = STRAT.map((v, i) => [LX(i), LY(v) + 60] as P2); const g = rp(t, 0.6, 0.6);
  return <><Svg>
    <path d={pth(upto(pts, d))} fill="none" stroke={POS} strokeWidth={10 * g} opacity={0.25} strokeLinejoin="round" />
    <path d={pth(upto(pts, d))} fill="none" stroke="#fff" strokeWidth={4} strokeLinejoin="round" />
    <Hero x={960} y={330} s="QQQ" size={190} c="#fff" o={rp(t, 0.05)} />
    <Pill x={960} y={420} s="1× · plain" bg={POS} o={rp(t, 0.5)} />
  </Svg><LogoOr slug="invesco" name="Invesco" t={t} at={0.3} x={960} y={150} h={50} /></>;
};

// ═════════ stop10 · one day's range H−L as a calibrated ruler; a 10 % slice is the stop ≈ 60¢.  b = sixty
export const Range10: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cx = 760, yH = 170, yL = 830, e = rp(t, 0, 0.6, EIO); const s = rp(t, 0.9, 0.6, EIO); const yE = 420, yS = yE + (yL - yH) * 0.1 * s;
  return <Svg>
    <line x1={cx} x2={cx} y1={lerp(500, yH, e)} y2={lerp(500, yL, e)} stroke="#fff" strokeWidth={4} />
    <rect x={cx - 60} y={lerp(500, 300, e)} width={120} height={lerp(0, 330, e)} rx={8} fill={POS} fillOpacity={0.35} stroke={POS} strokeWidth={3} />
    {[yH, yL].map((y, k) => <g key={k} opacity={e}><line x1={cx - 110} x2={cx + 380} y1={y} y2={y} stroke={W(0.35)} strokeDasharray="4 8" /><Lb x={cx - 130} y={y + 10} s={k ? "L" : "H"} a="end" size={40} c="#fff" /></g>)}
    <g opacity={e}>{Array.from({ length: 11 }, (_, k) => { const y = lerp(yH, yL, k / 10); return <g key={k}><line x1={cx + 330} x2={cx + (k % 5 ? 360 : 380)} y1={y} y2={y} stroke="#fff" strokeWidth={k % 5 ? 1.5 : 3} /><Lb x={cx + 400} y={y + 8} s={`${k * 10}%`} a="start" size={22} c={W(0.55)} /></g>; })}
      <line x1={cx + 330} x2={cx + 330} y1={yH} y2={yL} stroke="#fff" strokeWidth={2} /></g>
    <rect x={cx - 200} y={yE} width={530} height={yS - yE} fill={GOLD} fillOpacity={0.25} />
    <line x1={cx - 200} x2={cx + 330} y1={yE} y2={yE} stroke="#fff" strokeWidth={3} opacity={s} />
    <line x1={cx - 200} x2={cx + 330} y1={yS} y2={yS} stroke={NEG} strokeWidth={4} strokeDasharray="12 8" opacity={s} />
    <Lb x={cx - 220} y={yE + 10} s="entry" a="end" size={28} c="#fff" o={s} /><Lb x={cx - 220} y={yS + 14} s="stop" a="end" size={28} c={NEG} o={s} />
    <Hero x={1560} y={430} s="10%" size={150} c={GOLD} o={s} />
    <Lb x={1560} y={500} s="of H − L" size={34} c="#fff" o={s} />
    <Hero x={1560} y={700} s="≈60¢" size={130} c="#fff" o={rp(t, b - 0.1, 0.4)} />
  </Svg>;
};

// ═════════ hold + slip · the trade is held from 9:35 to the close (clock arc); 2¢ coins bite at entry and exit.  b = [slip, exit, pessimistic]
const DAYP = (() => { const q = rng(35); let v = 0; return Array.from({ length: 80 }, (_, k) => (v += 0.9 + (q() - 0.45) * 9 - (k > 60 ? 0.8 : 0))); })();
export const HoldSlip: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const X = (k: number) => 220 + k * 15, Yp = (v: number) => 700 - v * 3.3; const d = rp(t, 0, 1.2, EIO);
  const pts = DAYP.map((v, k) => [X(k), Yp(v)] as P2); const end = pts[pts.length - 1];
  const cin = rp(t, b[0] + 0.25, 0.5, EIO), cout = rp(t, b[1] - 0.1, 0.5, EIO); const pes = rp(t, b[2], 0.5);
  const cx = 1620, cy = 560, R = 150; const a = (h: number) => -Math.PI / 2 + ((h % 12) / 12) * Math.PI * 2; const sweep = lerp(9 + 35 / 60, 16, d);
  const arc = `M${cx + Math.cos(a(9.583)) * R},${cy + Math.sin(a(9.583)) * R} A${R},${R} 0 ${sweep - 9.583 > 6 ? 1 : 0} 1 ${cx + Math.cos(a(sweep)) * R},${cy + Math.sin(a(sweep)) * R}`;
  const coin = (x: number, y: number, k: number) => <g opacity={k} transform={`translate(${x},${y - 120 * (1 - k)})`}><circle r={46} fill={NEG} fillOpacity={0.25} stroke={NEG} strokeWidth={3} /><text y={13} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={34}>2¢</text></g>;
  return <Svg>
    <line x1={X(0)} x2={X(79)} y1={Yp(0)} y2={Yp(0)} stroke={W(0.3)} strokeDasharray="4 8" />
    {dr(pth(pts), d, "#fff", 4)}
    <circle cx={X(0)} cy={Yp(0)} r={12} fill="#fff" /><Lb x={X(0)} y={Yp(0) + 60} s="9:35" size={30} c="#fff" />
    {d > 0.98 && <><circle cx={end[0]} cy={end[1]} r={12} fill={POS} /><Lb x={end[0]} y={end[1] - 30} s="close" size={30} c={POS} /></>}
    {coin(X(0), Yp(0) - 90, cin)}{coin(end[0] + 100, end[1] + 10, cout)}
    <g opacity={rp(t, 0.1)}><circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.45)" stroke={W(0.45)} strokeWidth={2} />
      {Array.from({ length: 12 }, (_, k) => <line key={k} x1={cx + Math.cos(a(k)) * R * 0.86} y1={cy + Math.sin(a(k)) * R * 0.86} x2={cx + Math.cos(a(k)) * R * 0.97} y2={cy + Math.sin(a(k)) * R * 0.97} stroke={W(0.6)} strokeWidth={2} />)}
      <path d={arc} fill="none" stroke={POS} strokeWidth={12} strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={cx + Math.cos(a(sweep)) * R * 0.75} y2={cy + Math.sin(a(sweep)) * R * 0.75} stroke="#fff" strokeWidth={5} strokeLinecap="round" /><circle cx={cx} cy={cy} r={8} fill="#fff" /></g>
    <Pill x={cx} y={cy + R + 60} s="hold to close" bg={POS} o={rp(t, 0.3)} />
    <Pill x={760} y={830} s="2¢ in · 2¢ out" bg={NEG} o={cin} />
    <Pill x={1180} y={830} s="pessimistic" o={pes} />
  </Svg>;
};

// ═════════ k105 + yr18 · log equity 2018→2026, the counter lands on $104,591; then a log-linear fit: slope ≈ 18 %/yr.  b = [hundred, eighteen]
export const Equity105: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const d = rp(t, 0.1, Math.max(1, b[0] + 0.6), EIO); const pts = STRAT.map((v, i) => [LX(i), LY(v)] as P2); const sh = upto(pts, d); const h = sh[sh.length - 1];
  const v = STRAT[Math.min(N, sh.length - 1)]; const done = d > 0.999; const fit = rp(t, b[1] - 0.2, 0.8, EIO);
  const [fx0, fy0] = [LX(0), LY(SRC.start)], [fx1, fy1] = [LX(N), LY(SRC.surv)];
  const tri = [LX(N * 0.55), LY(SRC.start * 1.18 ** ((Y1 - Y0) * 0.55))]; const tri2 = [LX(N * 0.55 + N / (Y1 - Y0)), LY(SRC.start * 1.18 ** ((Y1 - Y0) * 0.55 + 1))];
  return <Svg>
    <LogGrid o={rp(t, 0)} /><YearAxis o={rp(t, 0)} />
    <path d={pth(sh)} fill="none" stroke={POS} strokeWidth={4} strokeLinejoin="round" />
    <circle cx={h[0]} cy={h[1]} r={10} fill={POS} />{done && <circle cx={h[0]} cy={h[1]} r={10 + 50 * ((t * 1.1) % 1)} fill="none" stroke={POS} opacity={1 - ((t * 1.1) % 1)} />}
    <Hero x={LX0 + 40} y={300} s={usd(done ? SRC.surv : v)} size={130} c={done ? POS : "#fff"} a="start" />
    <Lb x={LX0 + 46} y={360} s="from $25,000" a="start" size={30} c={W(0.7)} o={rp(t, 0.2)} />
    {fit > 0 && <g opacity={fit}>
      <line x1={fx0} y1={fy0} x2={lerp(fx0, fx1, fit)} y2={lerp(fy0, fy1, fit)} stroke={GOLD} strokeWidth={3} strokeDasharray="12 8" />
      <path d={`M${tri[0]},${tri[1]} L${tri2[0]},${tri[1]} L${tri2[0]},${tri2[1]}`} fill="none" stroke={GOLD} strokeWidth={3} />
      <Lb x={(tri[0] + tri2[0]) / 2} y={tri[1] + 40} s="1 yr" size={26} c={GOLD} />
      <Hero x={1500} y={700} s="≈18%" size={130} c={GOLD} /><Lb x={1500} y={760} s="a year" size={32} c="#fff" />
      <Lb x={1100} y={250} s="ln V = a + t · ln 1.18" size={34} c={GOLD} /></g>}
  </Svg>;
};

// ═════════ y2022 · the 2022 column: QQQ −33 % dives, the strategy +17 % rises.  b = [lost, seventeen]
export const Y2022: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const y0 = 470, k = 9.5, x = 960; const q = rp(t, b[0], 0.8, EIO), s = rp(t, b[1] - 0.1, 0.8, EIO);
  return <Svg>
    {[-40, -20, 0, 20, 40].map((p) => <g key={p}><line x1={260} x2={1660} y1={y0 - p * k} y2={y0 - p * k} stroke={W(p ? 0.12 : 0.5)} strokeDasharray={p ? "3 9" : undefined} strokeWidth={p ? 1 : 2} /><Lb x={240} y={y0 - p * k + 9} s={`${p > 0 ? "+" : p < 0 ? "−" : ""}${Math.abs(p)}%`} a="end" size={24} c={W(0.5)} /></g>)}
    {Array.from({ length: 9 }, (_, i) => 2018 + i).map((yr, i) => { const xx = 360 + i * 150; const cur = yr === 2022; return <g key={yr} opacity={rp(t, 0.05 * i)}><circle cx={xx} cy={y0} r={cur ? 10 : 5} fill={cur ? "#fff" : W(0.5)} /><Lb x={xx} y={y0 + (cur ? 420 : 400)} s={String(yr)} size={cur ? 40 : 24} c={cur ? "#fff" : W(0.45)} /></g>; })}
    <rect x={x - 110} y={y0} width={100} height={33 * k * q} rx={6} fill={W(0.55)} />
    <rect x={x + 10} y={y0 - 17 * k * s} width={100} height={17 * k * s} rx={6} fill={POS} />
    <Hero x={x - 140} y={y0 + 33 * k * q} s="−33%" size={96} c={NEG} a="end" o={q} />
    <Lb x={x - 140} y={y0 + 33 * k * q - 90} s="QQQ" a="end" size={34} c="#fff" o={q} />
    <Hero x={x + 140} y={y0 - 17 * k * s + 30} s="+17%" size={96} c={POS} a="start" o={s} />
    <Lb x={x + 140} y={y0 - 17 * k * s + 80} s="strategy" a="start" size={34} c="#fff" o={s} />
  </Svg>;
};

// ═════════ corr · daily returns of strategy vs QQQ: the cloud loses its diagonal; the OLS line rotates flat, r = 0.02.  b = zero
const CLOUD = (() => { const q = rng(202); const g = () => (q() + q() + q() + q() - 2) * 1.2; return Array.from({ length: 360 }, () => ({ x: g(), y: g() })); })();
export const Corr: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cx = 960, cy = 470, S = 190; const m = rp(t, 0.2, Math.max(0.8, b - 0.2), EIO); const fin = rp(t, b, 0.5);
  const slope = lerp(0.9, 0.02, m);
  return <Svg>
    <line x1={cx - 520} x2={cx + 520} y1={cy} y2={cy} stroke={W(0.45)} strokeWidth={2} /><line x1={cx} x2={cx} y1={cy - 390} y2={cy + 390} stroke={W(0.45)} strokeWidth={2} />
    <Lb x={cx + 520} y={cy + 44} s="QQQ day" a="end" size={28} c="#fff" /><Lb x={cx + 20} y={cy - 370} s="strategy day" a="start" size={28} c="#fff" />
    {CLOUD.map((p, i) => { const y = lerp(p.x * 0.9 + p.y * 0.25, p.y, m); const X = cx + p.x * S, Y = cy - y * S; if (Math.abs(Y - cy) > 395 || Math.abs(X - cx) > 520) return null;
      return <circle key={i} cx={X} cy={Y} r={6} fill={i % 3 ? C.peach : "#fff"} opacity={rp(t, i * 0.002, 0.3) * 0.75} />; })}
    <line x1={cx - 520} x2={cx + 520} y1={cy + 520 * slope} y2={cy - 520 * slope} stroke={GOLD} strokeWidth={5} strokeLinecap="round" />
    <Hero x={1640} y={300} s={`r = ${fin > 0 ? "0.02" : "?"}`} size={100} c={fin > 0 ? GOLD : W(0.5)} />
  </Svg>;
};

// ═════════ why · a 24-hour dial: in the market only 9:35 → close, out every night; long ↑ and short ↓.  b = both
export const NightBoth: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cx = 760, cy = 470, R = 300; const A = (h: number) => -Math.PI / 2 + (h / 24) * Math.PI * 2; const e = rp(t, 0, 0.6, EIO);
  const arc = (h0: number, h1: number, r: number) => `M${cx + Math.cos(A(h0)) * r},${cy + Math.sin(A(h0)) * r} A${r},${r} 0 ${h1 - h0 > 12 ? 1 : 0} 1 ${cx + Math.cos(A(h1)) * r},${cy + Math.sin(A(h1)) * r}`;
  const bo = rp(t, b - 0.2, 0.5); const hand = A((t * 4) % 24);
  return <Svg>
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.2)} strokeWidth={2} />
    {Array.from({ length: 24 }, (_, h) => <line key={h} x1={cx + Math.cos(A(h)) * (R - 14)} y1={cy + Math.sin(A(h)) * (R - 14)} x2={cx + Math.cos(A(h)) * (R + (h % 6 ? 6 : 18))} y2={cy + Math.sin(A(h)) * (R + (h % 6 ? 6 : 18))} stroke={W(0.6)} strokeWidth={h % 6 ? 1.5 : 3} />)}
    {[0, 6, 12, 18].map((h) => <Lb key={h} x={cx + Math.cos(A(h)) * (R + 56)} y={cy + Math.sin(A(h)) * (R + 56) + 10} s={`${h}:00`} size={24} c={W(0.6)} />)}
    <path d={arc(16, 24 + 9.583, R - 50)} fill="none" stroke={LILAC} strokeOpacity={0.35} strokeWidth={34} opacity={e} />
    <path d={arc(9.583, 9.583 + (16 - 9.583) * e, R - 50)} fill="none" stroke={POS} strokeWidth={34} />
    <line x1={cx} y1={cy} x2={cx + Math.cos(hand) * (R - 90)} y2={cy + Math.sin(hand) * (R - 90)} stroke="#fff" strokeWidth={4} strokeLinecap="round" /><circle cx={cx} cy={cy} r={8} fill="#fff" />
    <Pill x={cx + Math.cos(A(12.8)) * (R + 130)} y={cy + Math.sin(A(12.8)) * (R + 60)} s="in" bg={POS} o={e} />
    <Pill x={cx + Math.cos(A(1)) * (R + 120)} y={cy + Math.sin(A(1)) * (R + 120)} s="out" bg={LILAC} o={e} />
    <g opacity={bo}>
      <path d="M1450,560 L1450,260 M1400,320 L1450,260 L1500,320" fill="none" stroke={POS} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M1650,260 L1650,560 M1600,500 L1650,560 L1700,500" fill="none" stroke={NEG} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      <Pill x={1450} y={640} s="long" bg={POS} /><Pill x={1650} y={640} s="short" bg={NEG} /></g>
  </Svg>;
};

// ═════════ hype + bh · the strategy curve cools; buy & hold QQQ draws beside it.  b = [carried, bh]
export const VsBH: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const S = STRAT.map((v, i) => [LX(i), LY(v)] as P2), B = BH.map((v, i) => [LX(i), LY(v)] as P2); const cool = rp(t, b[0], 0.6); const bd = rp(t, b[1], 1.6, EIO);
  return <Svg>
    <LogGrid o={1} /><YearAxis o={1} />
    <path d={pth(S)} fill="none" stroke={POS} strokeWidth={16 * (1 - cool)} opacity={0.25} strokeLinejoin="round" />
    <path d={pth(S)} fill="none" stroke={POS} strokeWidth={4} strokeLinejoin="round" />
    {bd > 0 && <path d={pth(upto(B, bd))} fill="none" stroke="#fff" strokeOpacity={0.85} strokeWidth={4} strokeLinejoin="round" />}
    <Pill x={LX1 + 20} y={LY(SRC.surv) + 34} s="strategy" bg={POS} size={26} />
    <Pill x={LX1 + 20} y={LY(SRC.bh) - 34} s="buy & hold" size={26} o={rp(t, b[1] + 1.4)} />
    <Pill x={520} y={200} s="not so fast" bg={GOLD} o={rp(t, b[0] - 0.4) * (1 - rp(t, b[1]))} />
  </Svg>;
};

// ═════════ same place · a log ruler: $104,591 and $112,315 land side by side.  b = twelve
export const EndGap: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const x0 = 260, x1 = 1660, y = 520; const X = (v: number) => x0 + ((Math.log(v) - Math.log(SRC.start)) / (Math.log(150000) - Math.log(SRC.start))) * (x1 - x0);
  const s = rp(t, 0.1, 1, EIO), h = rp(t, b - 1.1, 0.9, EIO);
  return <Svg>
    <line x1={x0} x2={x1} y1={y} y2={y} stroke="#fff" strokeWidth={3} />
    {[25000, 50000, 75000, 100000, 125000, 150000].map((v) => <g key={v}><line x1={X(v)} x2={X(v)} y1={y} y2={y + 24} stroke="#fff" strokeWidth={2} /><Lb x={X(v)} y={y + 64} s={`$${v / 1000}k`} size={24} c={W(0.6)} /></g>)}
    {Array.from({ length: 26 }, (_, k) => 25000 + k * 5000).map((v) => <line key={v} x1={X(v)} x2={X(v)} y1={y} y2={y + 12} stroke={W(0.5)} />)}
    <path d={`M${X(SRC.start)},${y} C${X(SRC.start)},${y - 260} ${lerp(X(SRC.start), X(SRC.surv), s)},${y - 260} ${lerp(X(SRC.start), X(SRC.surv), s)},${y}`} fill="none" stroke={POS} strokeWidth={4} opacity={s > 0 ? 1 : 0} />
    <path d={`M${X(SRC.start)},${y} C${X(SRC.start)},${y + 330} ${lerp(X(SRC.start), X(SRC.bh), h)},${y + 330} ${lerp(X(SRC.start), X(SRC.bh), h)},${y}`} fill="none" stroke="#fff" strokeWidth={4} opacity={h > 0 ? 1 : 0} />
    <circle cx={X(SRC.surv)} cy={y} r={14} fill={POS} opacity={rp(t, 1)} /><circle cx={X(SRC.bh)} cy={y} r={14} fill="#fff" opacity={rp(t, b - 0.3)} />
    <Hero x={X(SRC.surv) - 30} y={y - 290} s={usd(SRC.surv)} size={84} c={POS} a="end" o={rp(t, 1)} /><Lb x={X(SRC.surv) - 30} y={y - 240} s="strategy" a="end" size={30} c="#fff" o={rp(t, 1)} />
    <Hero x={X(SRC.bh) - 30} y={y + 260} s={usd(SRC.bh)} size={84} c="#fff" a="end" o={rp(t, b - 0.3)} /><Lb x={X(SRC.bh) - 30} y={y + 310} s="buy & hold" a="end" size={30} c={W(0.7)} o={rp(t, b - 0.3)} />
  </Svg>;
};

// ═════════ lose · 100 trades on a phyllotaxis disc: 82 turn coral.
export const Lose82: React.FC<{ t: number }> = ({ t }) => {
  const cx = 760, cy = 470; const n = Math.round(SRC.losing * rp(t, 0.4, 1.4, (x) => x)); const ord = (() => { const q = rng(82); return Array.from({ length: 100 }, (_, i) => ({ i, r: q() })).sort((a, b) => a.r - b.r).map((o) => o.i); })();
  const lost = new Set(ord.slice(0, n));
  return <Svg>
    {Array.from({ length: 100 }, (_, i) => { const a = i * 2.39996, r = 36 * Math.sqrt(i + 0.5); const L = lost.has(i);
      return <circle key={i} cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r} r={L ? 15 : 17} fill={L ? NEG : POS} fillOpacity={L ? 0.75 : 0.9} opacity={rp(t, i * 0.004, 0.3)} />; })}
    <Hero x={1420} y={520} s={`${n}%`} size={200} c={NEG} />
    <Lb x={1420} y={600} s="trades lose" size={36} c="#fff" o={rp(t, 0.3)} />
  </Svg>;
};

// ═════════ dd33 · the underwater curve (running-max drawdown) bottoming at exactly −33 %.
export const DD33: React.FC<{ t: number }> = ({ t }) => {
  const y0 = 260, k = 1300; const d = rp(t, 0, 1.6, EIO); const pts = DD.map((v, i) => [LX(i), y0 - v * k] as P2); const sh = upto(pts, d);
  const im = DD.indexOf(Math.min(...DD)); const hit = sh.length > im; const [mx, my] = pts[im];
  return <Svg>
    <line x1={LX0} x2={LX1} y1={y0} y2={y0} stroke={W(0.45)} strokeWidth={2} />
    {[-10, -20, -30].map((p) => <g key={p}><line x1={LX0} x2={LX1} y1={y0 + p * -k / 100} y2={y0 + p * -k / 100} stroke={W(0.12)} strokeDasharray="3 9" /><Lb x={LX0 - 20} y={y0 + (p * -k) / 100 + 9} s={`−${-p}%`} a="end" size={24} c={W(0.55)} /></g>)}
    <path d={`${pth(sh)} L${sh[sh.length - 1][0]},${y0} L${LX0},${y0} Z`} fill={NEG} fillOpacity={0.22} />
    <path d={pth(sh)} fill="none" stroke={NEG} strokeWidth={3.5} strokeLinejoin="round" />
    {hit && <g opacity={rp(t, 0.9)}><circle cx={mx} cy={my} r={12} fill={NEG} /><line x1={mx} x2={mx} y1={y0} y2={my} stroke="#fff" strokeDasharray="4 6" />
      <Hero x={mx + 40} y={my + 30} s="−33%" size={110} c={NEG} a="start" /><Lb x={mx + 44} y={my + 80} s="worst drawdown" a="start" size={30} c="#fff" /></g>}
  </Svg>;
};

// ═════════ y23 + flat · two year rings: 2023 −9 % (coral arc), this year flat.  b = flat
export const Years2326: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const ring = (cx: number, yr: string, p: number, u: number, flat: boolean, o: number) => { const cy = 450, R = 220; const a0 = -Math.PI / 2, a1 = a0 - (p / 100) * Math.PI * 2 * u * 4;
    return <g opacity={o}>
      {Array.from({ length: 100 }, (_, i) => { const a = -Math.PI / 2 + (i / 100) * Math.PI * 2; return <line key={i} x1={cx + Math.cos(a) * (R + 14)} y1={cy + Math.sin(a) * (R + 14)} x2={cx + Math.cos(a) * (R + (i % 10 ? 26 : 40))} y2={cy + Math.sin(a) * (R + (i % 10 ? 26 : 40))} stroke={W(0.35)} strokeWidth={1.4} />; })}
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.12)} strokeWidth={10} />
      {!flat && u > 0 && <path d={`M${cx},${cy - R} A${R},${R} 0 0 0 ${cx + Math.cos(a1) * R},${cy + Math.sin(a1) * R}`} fill="none" stroke={NEG} strokeWidth={12} strokeLinecap="round" />}
      {flat && <line x1={cx - R * 0.7 * u} x2={cx + R * 0.7 * u} y1={cy + 60} y2={cy + 60} stroke="#fff" strokeWidth={6} strokeLinecap="round" />}
      <Hero x={cx} y={cy - 10} s={yr} size={90} c={C.peach} />
      {!flat ? <Hero x={cx} y={cy + 100} s="−9%" size={80} c={NEG} o={u} /> : <Pill x={cx} y={cy + 130} s="flat" o={u} />}
    </g>; };
  return <Svg>
    {ring(620, "2023", Math.abs(SRC.surv2023), rp(t, 0.3, 0.8, EIO), false, rp(t, 0))}
    {ring(1300, "2026", 0, rp(t, b, 0.6, EIO), true, rp(t, b - 0.5))}
  </Svg>;
};

// ═════════ size · a lens sweeps a ledger of trades; inside it, each trade's position size.
const LEDGER = (() => { const q = rng(85); return Array.from({ length: 120 }, () => ({ s: q() < 0.85 ? 1 : 0.25 + q() * 0.6, r: q() })); })();
export const SizeLens: React.FC<{ t: number }> = ({ t }) => {
  const x0 = 200, y0 = 620; const lx = lerp(420, 1500, rp(t, 0.4, 2.2, EIO)), ly = 480, LR = 190;
  return <Svg>
    <defs><clipPath id="o09lens"><circle cx={lx} cy={ly} r={LR} /></clipPath></defs>
    {LEDGER.map((d, i) => <rect key={i} x={x0 + i * 12.5} y={y0 - 160 * (0.3 + 0.7 * d.r)} width={7} height={160 * (0.3 + 0.7 * d.r)} rx={3} fill={W(0.3)} opacity={rp(t, i * 0.004)} />)}
    <g clipPath="url(#o09lens)">
      <circle cx={lx} cy={ly} r={LR} fill="rgba(4,9,13,0.75)" />
      {LEDGER.map((d, i) => { const x = lx + (x0 + i * 12.5 - lx) * 2.2; return <rect key={i} x={x} y={y0 + 40 - 360 * d.s} width={16} height={360 * d.s} rx={5} fill={d.s === 1 ? GOLD : TEAL} />; })}
    </g>
    <circle cx={lx} cy={ly} r={LR} fill="none" stroke="#fff" strokeWidth={5} />
    <line x1={lx + LR * 0.7} y1={ly + LR * 0.7} x2={lx + LR * 1.3} y2={ly + LR * 1.3} stroke="#fff" strokeWidth={14} strokeLinecap="round" />
    <Pill x={lx} y={ly - LR - 40} s="position size" o={rp(t, 0.5)} />
  </Svg>;
};

// ═════════ e85 · who sets the size? A donut: 85 % by the 4× leverage limit, 15 % by the 1 % risk rule.  b = risk
export const Donut85: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cx = 760, cy = 470, R = 260; const u = rp(t, 0.2, 1.4, EIO); const r15 = rp(t, b - 0.4, 0.6, EIO);
  const seg = (f0: number, f1: number, col: string, w: number) => { if (f1 - f0 < 0.002) return null; const a0 = -Math.PI / 2 + f0 * Math.PI * 2, a1 = -Math.PI / 2 + f1 * Math.PI * 2;
    return <path d={`M${cx + Math.cos(a0) * R},${cy + Math.sin(a0) * R} A${R},${R} 0 ${f1 - f0 > 0.5 ? 1 : 0} 1 ${cx + Math.cos(a1) * R},${cy + Math.sin(a1) * R}`} fill="none" stroke={col} strokeWidth={w} />; };
  return <Svg>
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.1)} strokeWidth={70} />
    {seg(0, 0.85 * u, GOLD, 70)}{seg(0.855, 0.855 + 0.145 * r15, TEAL, 70)}
    {Array.from({ length: 100 }, (_, i) => { const a = -Math.PI / 2 + (i / 100) * Math.PI * 2; return <line key={i} x1={cx + Math.cos(a) * (R + 46)} y1={cy + Math.sin(a) * (R + 46)} x2={cx + Math.cos(a) * (R + (i % 5 ? 56 : 70))} y2={cy + Math.sin(a) * (R + (i % 5 ? 56 : 70))} stroke={W(0.45)} />; })}
    <Hero x={cx} y={cy + 45} s={`${Math.round(85 * u)}%`} size={150} c={GOLD} />
    <Hero x={1420} y={380} s="85%" size={110} c={GOLD} o={u} /><Pill x={1420} y={450} s="4× leverage limit" bg={GOLD} o={u} />
    <Hero x={1420} y={650} s="15%" size={110} c={TEAL} o={r15} /><Pill x={1420} y={720} s="1% risk rule" bg={TEAL} o={r15} />
  </Svg>;
};

// ═════════ broker · size(stop) = min(1 % risk / stop, 4× cap): the hyperbola is clipped by the leverage ceiling; most trades sit on the ceiling.  b = four
// exactly 119 of 140 trades (85 %) have a stop tighter than the cap's crossing (s < 0.075 / 0.34 ≈ 0.22) → sized by the cap
const TR = (() => { const q = rng(400); return Array.from({ length: 140 }, (_, i) => { const s = i < 119 ? 0.07 + q() * 0.145 : 0.24 + Math.pow(q(), 1.3) * 0.76; return { s, j: q() }; }); })();
export const SizeCap: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const x0 = 260, x1 = 1660, y0 = 800, yTop = 160; const X = (s: number) => x0 + s * (x1 - x0); const capV = 0.34, Y = (v: number) => y0 - v * (y0 - yTop) / 1.1;
  const hyp = (s: number) => 0.075 / s; const h = rp(t, 0.1, 0.9, EIO); const cap = rp(t, b - 0.2, 0.6, EIO);
  const curve = Array.from({ length: 120 }, (_, k) => { const s = 0.07 + (k / 119) * 0.93; return [X(s), Y(Math.min(1.1, hyp(s)))] as P2; });
  const sCut = 0.075 / capV;
  return <Svg>
    <line x1={x0} x2={x1} y1={y0} y2={y0} stroke={W(0.5)} strokeWidth={2} /><line x1={x0} x2={x0} y1={y0} y2={yTop - 20} stroke={W(0.5)} strokeWidth={2} />
    <Lb x={x1} y={y0 + 50} s="stop distance" a="end" size={28} c="#fff" /><Lb x={x0 + 20} y={yTop - 30} s="shares" a="start" size={28} c="#fff" />
    {dr(pth(curve), h * (1 - 0.6 * cap), TEAL, 4)}
    <Lb x={X(0.75)} y={Y(hyp(0.75)) - 30} s="1% / stop" size={32} c={TEAL} o={h} />
    <g opacity={cap}><line x1={x0} x2={x1} y1={Y(capV)} y2={Y(capV)} stroke={GOLD} strokeWidth={5} /><rect x={x0} y={yTop - 20} width={x1 - x0} height={Y(capV) - yTop + 20} fill={GOLD} fillOpacity={0.07} />
      <Pill x={x0 + 150} y={Y(capV) - 40} s="4× cap" bg={GOLD} /></g>
    {TR.map((d, i) => { const raw = hyp(d.s); const v = lerp(raw, Math.min(raw, capV), cap); const yy = Y(Math.min(1.08, v)); const on = d.s < sCut;
      return <circle key={i} cx={X(d.s)} cy={yy} r={8} fill={cap > 0.5 ? (on ? GOLD : TEAL) : "#fff"} opacity={rp(t, 0.3 + i * 0.004) * 0.85} />; })}
    <Hero x={1500} y={330} s="85%" size={110} c={GOLD} o={rp(t, b + 0.5)} /><Lb x={1500} y={380} s="on the cap" size={30} c="#fff" o={rp(t, b + 0.5)} />
  </Svg>;
};

// ═════════ decides · a margin gauge 0–4×: the needle is pinned to the stop pin; the broker's lock.
export const Pinned: React.FC<{ t: number }> = ({ t }) => {
  const cx = 960, cy = 680, R = 420; const A = (u: number) => Math.PI + u * Math.PI; const P = (u: number, r: number): P2 => [cx + Math.cos(A(u)) * r, cy + Math.sin(A(u)) * r];
  const want = 1.0 + 0.12 * Math.sin(t * 6) + 0.1; const u = Math.min(1, lerp(0.2, want, rp(t, 0.2, 0.6, EIO))); const press = want > 1 ? 1 : 0; const lk = rp(t, 0.9, 0.5);
  return <Svg>
    <path d={`M${cx - R},${cy} A${R},${R} 0 0 1 ${cx + R},${cy}`} fill="none" stroke={W(0.3)} strokeWidth={3} />
    {Array.from({ length: 41 }, (_, k) => { const [a, b] = P(k / 40, R - 8), [c, d] = P(k / 40, R - (k % 10 ? 26 : 50)); return <line key={k} x1={a} y1={b} x2={c} y2={d} stroke={W(0.6)} strokeWidth={k % 10 ? 1.4 : 3} />; })}
    {[0, 1, 2, 3, 4].map((k) => { const [x, y] = P(k / 4, R + 50); return <Lb key={k} x={x} y={y + 10} s={`${k}×`} size={34} c={k === 4 ? GOLD : "#fff"} />; })}
    <path d={`M${P(0.9, R - 70)[0]},${P(0.9, R - 70)[1]} A${R - 70},${R - 70} 0 0 1 ${P(1, R - 70)[0]},${P(1, R - 70)[1]}`} fill="none" stroke={GOLD} strokeWidth={26} opacity={0.4 + 0.5 * press * lk} />
    <line x1={cx} y1={cy} x2={P(u, R - 40)[0]} y2={P(u, R - 40)[1]} stroke="#fff" strokeWidth={7} strokeLinecap="round" /><circle cx={cx} cy={cy} r={20} fill="#fff" />
    <g opacity={lk} transform={`translate(${P(1, R + 140)[0] - 60},${cy - 160})`}><rect x={-50} y={0} width={100} height={80} rx={14} fill={GOLD} /><path d="M-30,0 L-30,-30 A30,30 0 0 1 30,-30 L30,0" fill="none" stroke={GOLD} strokeWidth={12} /></g>
    <Pill x={cx} y={cy - 160} s="broker margin" bg={GOLD} o={lk} />
  </Svg>;
};

// ═════════ tqqq · the lever arm extends from QQQ 1× to TQQQ 3×; then 2¢ coins hit and the curve dives to −96 %.  b = [TQQQ, slippage]
export const ToTQQQ: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const px = 620, py = 560; const ext = rp(t, b[0] - 0.3, 0.8, EIO); const L = lerp(260, 640, ext); const ang = -10 * Math.PI / 180;
  const crash = rp(t, b[1], 1.3, EIO); const cx0 = 1180, cy0 = 330;
  const curve = Array.from({ length: 80 }, (_, k) => { const u = k / 79; const up = Math.sin(u * Math.PI * 0.9) * 200; return [cx0 + u * 560, cy0 + 260 - up + crash * 300 * u * u] as P2; });
  return <><Svg>
    <path d={`M${px},${py} l-60,130 l120,0 Z`} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={3} />
    <line x1={px - 200 * Math.cos(ang)} y1={py - 200 * Math.sin(ang)} x2={px + L * Math.cos(ang)} y2={py + L * Math.sin(ang)} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
    <circle cx={px + L * Math.cos(ang)} cy={py + L * Math.sin(ang)} r={22} fill={ext > 0.5 ? NEG : POS} />
    <Hero x={px} y={300} s={ext > 0.5 ? "TQQQ" : "QQQ"} size={110} c="#fff" /><Lb x={px} y={370} s={ext > 0.5 ? "3×" : "1×"} size={46} c={ext > 0.5 ? NEG : POS} />
    <g opacity={rp(t, b[1] - 0.4)}>
      <path d={pth(curve)} fill="none" stroke={crash > 0.3 ? NEG : POS} strokeWidth={4} />
      {[0, 1].map((k) => { const f = rp(t, b[1] - 0.3 + k * 0.2, 0.5, EIO); return <g key={k} transform={`translate(${cx0 + 250 + k * 120},${lerp(120, 300, f)})`} opacity={f}><circle r={40} fill={NEG} fillOpacity={0.25} stroke={NEG} strokeWidth={3} /><text y={12} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={30}>2¢</text></g>; })}
      <Hero x={1640} y={820} s={`${SRC.dd2c}%`.replace("-", "−")} size={110} c={NEG} o={crash} /></g>
  </Svg><LogoOr slug="proshares" name="ProShares" t={t} at={b[0]} x={620} y={150} h={50} /></>;
};

// ═════════ rule · leverage through time: without a rule it slams into the 4× ceiling; with one, it becomes a clean in/out step.  b = [without, rule]
export const LevRule: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const x0 = 220, x1 = 1700, y0 = 780, Yl = (l: number) => y0 - l * 130; const q = rng(721); const n = 160;
  const wild = Array.from({ length: n }, (_, k) => Math.min(4, Math.max(0, 2.6 + 2.2 * Math.sin(k * 0.21) + 1.4 * Math.sin(k * 0.67 + 1) + (q() - 0.5) * 1.6)));
  const rule = Array.from({ length: n }, (_, k) => (Math.sin(k * 0.085 + 0.6) + 0.35 * Math.sin(k * 0.23) > -0.3 ? 2.6 : 0));
  const m = rp(t, b[1], 0.9, EIO); const d = rp(t, 0, 1.2, EIO); const bad = rp(t, b[0], 0.4) * (1 - m);
  const pts = wild.map((w, k) => [x0 + (k / (n - 1)) * (x1 - x0), Yl(lerp(w, rule[k], m))] as P2);
  return <Svg>
    <line x1={x0} x2={x1} y1={y0} y2={y0} stroke={W(0.5)} strokeWidth={2} /><line x1={x0} x2={x0} y1={y0} y2={Yl(4.4)} stroke={W(0.5)} strokeWidth={2} />
    <Lb x={x0 - 20} y={Yl(4) + 10} s="4×" a="end" size={26} c={W(0.6)} />
    <line x1={x0} x2={x1} y1={Yl(4)} y2={Yl(4)} stroke={NEG} strokeWidth={4 + 6 * bad} opacity={0.5 + 0.5 * bad} />
    {wild.map((w, k) => w >= 3.98 && m < 0.5 ? <circle key={k} cx={pts[k][0]} cy={Yl(4)} r={10 + 14 * bad} fill="none" stroke={NEG} strokeWidth={2} opacity={(1 - 2 * m) * d} /> : null)}
    {m > 0 && <path d={`${pth(pts)} L${x1},${y0} L${x0},${y0} Z`} fill={TEAL} fillOpacity={0.15 * m} />}
    {dr(pth(pts), d, m > 0.5 ? TEAL : NEG, 4)}
    <Lb x={x0 + 20} y={Yl(4.4)} s="L" a="start" size={36} c="#fff" />
    <Pill x={1460} y={Yl(4) - 50} s="no rule" bg={NEG} o={bad} />
    <Pill x={1460} y={Yl(2.6) - 60} s="rule" bg={TEAL} o={m} />
  </Svg>;
};
