// 06_test — the test: Binance data 27 Nov 2019 → 18 Oct 2026, 15,107 payments, rules sealed first, 50/50 BTC/ETH,
// 0 parameters, 75¢/25¢ split with a 3× short, leverage drifting inside [2, 5] with 314 rebalances, fee geometry,
// the funding seismograph (negatives coral, 26 % of 2026 negative, worst −0.3 % on 13 Mar 2020), the hedge-gap histogram.
// Series are ILLUSTRATIVE shapes built so the picture agrees with the SRC labels; only SRC values are printed.
import React from "react";
import { Easing } from "remotion";
import { C, POS, NEG } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, rng, fmt, Tag, EIO, GOLD, TEAL, LILAC } from "../../gpt2/hooks";
import { Svg, L, Hero, Arrow, gauss, arc, sector } from "../../gpt2/figs/A08";
import { LogoAt, hasLogo } from "../../gpt2/media";
import { SRC } from "../data";

const W1 = "rgba(255,255,255,0.35)";
type P2 = [number, number];
const pathOf = (pts: P2[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
const upto = (p: P2[], u: number) => p.slice(0, Math.max(2, Math.floor(p.length * c01(u))));
const pulse = (t: number, t0: number, d = 0.8) => { const p = c01((t - t0) / d); return p > 0 && p < 1 ? p : 0; };

// calendar: 27 Nov 2019 (day 0) → 18 Oct 2026 (day 2517)
const DAYS = 2517; const dayOf = (y: number, m: number, d: number) => Math.round((Date.UTC(y, m - 1, d) - Date.UTC(2019, 10, 27)) / 86400000);
const D_MAR20 = dayOf(2020, 3, 13), D_2026 = dayOf(2026, 1, 1);
const TX0 = 220, TXW = 1440; const TX = (d: number) => TX0 + (d / DAYS) * TXW;
const YEARS = [2020, 2021, 2022, 2023, 2024, 2025, 2026].map((y) => [y, dayOf(y, 1, 1)] as [number, number]);
const YearAxis: React.FC<{ y: number; o?: number }> = ({ y, o = 1 }) => <g opacity={o}>
  <line x1={TX0} x2={TX0 + TXW} y1={y} y2={y} stroke={W1} />
  {YEARS.map(([yr, d]) => <g key={yr}><line x1={TX(d)} x2={TX(d)} y1={y - 8} y2={y + 8} stroke="#fff" strokeOpacity={0.5} /><L x={TX(d)} y={y + 40} s={`${yr}`} size={24} /></g>)}
</g>;

// ILLUSTRATIVE daily BTC-like price (shape only)
const PRICE = (() => { const q = rng(2019); let v = 0; const out: number[] = []; for (let i = 0; i <= DAYS; i += 3) { const u = i / DAYS;
  const drift = 0.0028 * Math.exp(-(((u - 0.2) / 0.08) ** 2)) - 0.0022 * Math.exp(-(((u - 0.4) / 0.07) ** 2)) + 0.0016 * Math.exp(-(((u - 0.68) / 0.1) ** 2));
  v += drift * 3 + gauss(q) * 0.055; if (Math.abs(i - D_MAR20) < 6) v -= 0.12; out.push(v); } return out; })();

// ILLUSTRATIVE funding payments (%/8h) on a decimated grid: NP bars over the 7 years.
// Built so that: the single worst bar (−0.3) sits on 13 Mar 2020; exactly 26 % of 2026 bars are negative.
const NP = 1260; const bDay = (i: number) => (i / (NP - 1)) * DAYS;
const PAY = (() => { const q = rng(707); const v: number[] = [];
  for (let i = 0; i < NP; i++) { const u = bDay(i) / DAYS; const lvl = 0.01 + 0.06 * Math.exp(-(((u - 0.19) / 0.05) ** 2)) + 0.025 * Math.exp(-(((u - 0.6) / 0.04) ** 2)) + 0.012 * Math.exp(-(((u - 0.72) / 0.05) ** 2));
    v.push(lvl * (0.55 + q() * 0.9) - (q() < 0.07 ? 0.01 + 0.02 * q() : 0)); }
  const iw = Math.round((D_MAR20 / DAYS) * (NP - 1)); v[iw] = -0.3; v[iw - 1] = -0.06; v[iw + 1] = -0.04;
  const i26 = Math.ceil((D_2026 / DAYS) * (NP - 1)); const n26 = NP - i26; const want = Math.round(n26 * 0.26);
  const idx = Array.from({ length: n26 }, (_, k) => i26 + k); for (let k = idx.length - 1; k > 0; k--) { const j = Math.floor(q() * (k + 1)); [idx[k], idx[j]] = [idx[j], idx[k]]; }
  const neg = new Set(idx.slice(0, want)); for (let k = i26; k < NP; k++) { const a = 0.004 + 0.008 * q(); v[k] = neg.has(k) ? -a * 0.6 : a; }
  return { v, iw, i26 }; })();
const symlog = (x: number) => Math.sign(x) * Math.sqrt(Math.abs(x) / 0.3); // −0.3 ↦ −1 (shape scale, no axis values)
const SeisBars: React.FC<{ x0: number; x1: number; y: number; h: number; from?: number; to?: number; draw?: number; w?: number; hl?: number }> = ({ x0, x1, y, h, from = 0, to = NP - 1, draw = 1, w = 1.4, hl = -1 }) => {
  const n = to - from; const last = from + Math.floor(n * c01(draw)); let dp = "", dn = "";
  for (let i = from; i <= last; i++) { if (i === hl) continue; const x = x0 + ((i - from) / n) * (x1 - x0); const v = symlog(PAY.v[i]) * h; const seg = `M${x.toFixed(1)},${y}V${(y - v).toFixed(1)}`; if (PAY.v[i] >= 0) dp += seg; else dn += seg; }
  return <g><path d={dp} stroke={GOLD} strokeWidth={w} opacity={0.9} /><path d={dn} stroke={NEG} strokeWidth={w + 0.4} /></g>;
};

// ───────── 1 · Binance data: two tapes (BTC, ETH) of funding ticks and daily prices ─────────
export const BinanceData: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const rows = [{ y: 430, slug: "bitcoin", tk: "BTC", at: beats[1] }, { y: 690, slug: "ethereum", tk: "ETH", at: beats[2] }]; const cd = rp(t, beats[0], 0.6);
  return <><Svg>
    {rows.map((r, ri) => { const e = rp(t, 0.1 + ri * 0.2, 0.6); return <g key={r.tk} opacity={e}>
      <line x1={360} x2={1640} y1={r.y} y2={r.y} stroke={W1} />
      {Array.from({ length: 96 }, (_, k) => { const x = 1640 - ((k * 13.3 + t * 90) % 1280); const v = PAY.v[(k * 7 + ri * 300) % NP]; const hh = symlog(v) * 60; return <line key={k} x1={x} x2={x} y1={r.y} y2={r.y - hh} stroke={v < 0 ? NEG : GOLD} strokeWidth={3} opacity={c01((x - 360) / 100)} />; })}
      {Array.from({ length: 32 }, (_, k) => { const x = 1640 - ((k * 40 + t * 90) % 1280); const p = PRICE[(k * 23 + ri * 50) % PRICE.length]; const yc = r.y - 120 - Math.sin(p * 3 + k) * 22; const up = Math.sin(k * 2.3 + ri) > 0;
        return <g key={`c${k}`} opacity={cd * c01((x - 360) / 100)}><line x1={x} x2={x} y1={yc - 26} y2={yc + 26} stroke={up ? POS : NEG} strokeWidth={2} /><rect x={x - 7} y={yc - 14} width={14} height={28} rx={3} fill={up ? POS : NEG} /></g>; })}
      <Tag x={1720} y={r.y - 60} s={r.tk} size={30} o={rp(t, r.at)} />
    </g>; })}
    <L x={1640} y={850} s="every 8h · every day" a="end" size={28} o={cd} />
  </Svg>
    <LogoAt slug="binance" t={t} at={0} x={960} y={170} h={80} />
    <LogoAt slug="bitcoin" t={t} at={beats[1]} x={270} y={370} h={84} />
    <LogoAt slug="ethereum" t={t} at={beats[2]} x={270} y={630} h={84} /></>;
};

// ───────── 2 · The window: 27 Nov 2019 → 18 Oct 2026 ─────────
const PRC: P2[] = PRICE.map((v, k) => [TX(k * 3), 560 - v * 95]);
export const Window: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const a = rp(t, 0.1, 0.6), sw = rp(t, 0.4, beats[0] + 2.0, Easing.bezier(0.3, 0, 0.6, 1)), b = rp(t, beats[0], 0.6); const p = upto(PRC, sw);
  return <Svg>
    <YearAxis y={800} />
    <rect x={TX0} y={260} width={TXW * sw} height={540} fill="#fff" fillOpacity={0.04} />
    <path d={smoothPath(p)} fill="none" stroke="#fff" strokeWidth={3} />
    <g opacity={a}><line x1={TX(0)} x2={TX(0)} y1={250} y2={800} stroke={C.peach} strokeWidth={4} /><circle cx={TX(0)} cy={800} r={12} fill={C.peach} />
      <Hero x={TX(0) + 20} y={220} s={SRC.start} size={64} a="start" c={C.peach} /></g>
    <g opacity={b}><line x1={TX(DAYS)} x2={TX(DAYS)} y1={250} y2={800} stroke={C.peach} strokeWidth={4} /><circle cx={TX(DAYS)} cy={800} r={12} fill={C.peach} />
      <Hero x={TX(DAYS) - 20} y={220} s={SRC.end} size={64} a="end" c={C.peach} /></g>
    <Arrow x1={TX(0)} y1={880} x2={TX(DAYS * sw)} y2={880} c={C.peach} w={3} o={a} />
  </Svg>;
};

// ───────── 3 · 15,107 payments: one dot each ─────────
const DOTS = (() => { const cols = 191, rows = 80, s = 7.4, x0 = 960 - (cols * s) / 2, y0 = 250; let d = ""; let n = 0;
  for (let c = 0; c < cols && n < SRC.payments; c++) for (let r = 0; r < rows && n < SRC.payments; r++, n++) d += `M${(x0 + c * s).toFixed(1)},${(y0 + r * s).toFixed(1)}h3v3h-3z`;
  return { d, x0, w: cols * s, y0, h: rows * s }; })();
export const Count: React.FC<{ t: number }> = ({ t }) => {
  const u = rp(t, 0.05, 1.9, Easing.bezier(0.3, 0, 0.5, 1)); const n = Math.round(u * SRC.payments);
  return <Svg>
    <defs><clipPath id="c06dots"><rect x={DOTS.x0 - 4} y={DOTS.y0 - 4} width={(DOTS.w + 8) * u} height={DOTS.h + 8} /></clipPath></defs>
    <path d={DOTS.d} fill={GOLD} opacity={0.85} clipPath="url(#c06dots)" />
    <line x1={DOTS.x0 + DOTS.w * u} x2={DOTS.x0 + DOTS.w * u} y1={DOTS.y0 - 20} y2={DOTS.y0 + DOTS.h + 20} stroke="#fff" strokeWidth={2} opacity={u < 1 ? 0.8 : 0} />
    <Hero x={960} y={220} s={fmt(n)} size={130} c="#fff" />
    <L x={960} y={DOTS.y0 + DOTS.h + 46} s="funding payments" size={32} o={rp(t, 0.4)} />
  </Svg>;
};

// ───────── 4 · Rules fixed before any result: a seal on the time axis ─────────
export const Sealed: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const lk = rp(t, beats[0], 0.5, EIO); const cx = 960, cy = 520; const e = rp(t, 0.1, 0.6);
  return <Svg>
    <line x1={260} x2={1660} y1={760} y2={760} stroke={W1} /><Arrow x1={1600} y1={760} x2={1680} y2={760} c="#fff" w={2} o={0.6} /><L x={1680} y={800} s="t" a="end" c="#fff" size={32} />
    <g opacity={e}>
      <circle cx={420} cy={480} r={90} fill="none" stroke={GOLD} strokeWidth={22} strokeDasharray={`${Math.PI * 90} 999`} transform="rotate(-90 420 480)" /><circle cx={420} cy={480} r={90} fill="none" stroke={LILAC} strokeWidth={22} strokeDasharray={`${Math.PI * 90} 999`} transform="rotate(90 420 480)" />
      <Hero x={640} y={460} s="3×" size={80} a="start" c={NEG} /><Hero x={640} y={560} s="[2, 5]" size={64} a="start" c={TEAL} />
      <Tag x={520} y={680} s="rules" size={32} /></g>
    {/* the lock */}
    <g transform={`translate(${cx},${cy})`}>
      <rect x={-60} y={-10} width={120} height={100} rx={14} fill={C.peach} fillOpacity={0.25} stroke={C.peach} strokeWidth={4} />
      <path d={`M-38,-10 V${-50 + lk * 0} A38 38 0 0 1 38,-50 V${lerp(-36, -10, lk)}`} fill="none" stroke={C.peach} strokeWidth={8} transform={`translate(0,${lerp(-28, 0, lk)})`} />
      <circle cy={34} r={10} fill={C.peach} /></g>
    <line x1={cx} x2={cx} y1={640} y2={780} stroke={C.peach} strokeWidth={3} strokeDasharray="6 6" />
    {/* results: unseen when the rules were written */}
    <g opacity={e}>{Array.from({ length: 6 }, (_, k) => <rect key={k} x={1180 + k * 70} y={600 - 30 - ((k * 37) % 5) * 34} width={44} height={30 + ((k * 37) % 5) * 34} rx={6} fill="#fff" fillOpacity={0.06} stroke="#fff" strokeOpacity={0.3} strokeDasharray="4 6" />)}
      <Hero x={1370} y={420} s="?" size={110} c="#fff" o={0.5} /><Tag x={1370} y={680} s="results" size={32} /></g>
    <text x={960} y={250} textAnchor="middle" fill="#fff" fontFamily="Geist" fontWeight={300} fontSize={76} opacity={lk}>t<tspan dy={14} fontSize={40}>rules</tspan><tspan dy={-14}> &lt; t</tspan><tspan dy={14} fontSize={40}>results</tspan></text>
  </Svg>;
};

// ───────── 5 · 50 / 50 BTC / ETH, always on ─────────
export const Donut: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const cx = 820, cy = 520, R = 230, w = 70; const a1 = rp(t, 0.1, 0.8, EIO), a2 = rp(t, beats[0], 0.8, EIO); const on = rp(t, beats[1], 1.6, EIO); const spin = t * 6;
  return <><Svg>
    <path d={arc(cx, cy, R, -Math.PI / 2 + 0.03, -Math.PI / 2 + 0.03 + (Math.PI - 0.06) * a1)} fill="none" stroke={GOLD} strokeWidth={w} transform={`rotate(${spin} ${cx} ${cy})`} />
    <path d={arc(cx, cy, R, Math.PI / 2 + 0.03, Math.PI / 2 + 0.03 + (Math.PI - 0.06) * a2)} fill="none" stroke={LILAC} strokeWidth={w} transform={`rotate(${spin} ${cx} ${cy})`} />
    <Hero x={cx + R + 110} y={cy - 60} s="50%" size={84} a="start" c={GOLD} o={a1} /><Hero x={cx + R + 110} y={cy + 100} s="50%" size={84} a="start" c={LILAC} o={a2} />
    {/* always on: an outer duty-cycle ring 2019 → 2026 fills completely, no gaps */}
    <circle cx={cx} cy={cy} r={R + 90} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={10} />
    <path d={arc(cx, cy, R + 90, -Math.PI / 2, -Math.PI / 2 + Math.min(2 * Math.PI - 0.001, 2 * Math.PI * on))} fill="none" stroke={POS} strokeWidth={10} opacity={on > 0 ? 1 : 0} />
    {on > 0 && <circle cx={cx + Math.cos(-Math.PI / 2 + 2 * Math.PI * on) * (R + 90)} cy={cy + Math.sin(-Math.PI / 2 + 2 * Math.PI * on) * (R + 90)} r={14} fill={POS} />}
    <Tag x={cx + R + 500} y={cy - 85} s="BTC" size={30} o={a1} /><Tag x={cx + R + 500} y={cy + 75} s="ETH" size={30} o={a2} />
    <Tag x={cx} y={cy - R - 140} s="always on" bg={POS} size={30} o={rp(t, beats[1] + 0.3)} />
  </Svg>
    <LogoAt slug="bitcoin" t={t} at={0.3} x={cx + R + 400} y={cy - 85} h={70} />
    <LogoAt slug="ethereum" t={t} at={beats[0] + 0.2} x={cx + R + 400} y={cy + 75} h={70} /></>;
};

// ───────── 6 · Nothing to optimize, nothing to overfit: 0 parameters ─────────
const PTS = (() => { const q = rng(31); return Array.from({ length: 14 }, (_, i) => { const x = -1 + (2 * i) / 13; return [x, 0.3 * x + gauss(q) * 0.25] as P2; }); })();
const polyFit = (deg: number) => { // least squares on normal equations (small)
  const n = deg + 1; const A = Array.from({ length: n }, () => new Array(n + 1).fill(0));
  PTS.forEach(([x, y]) => { for (let r = 0; r < n; r++) { for (let c = 0; c < n; c++) A[r][c] += x ** (r + c); A[r][n] += y * x ** r; } });
  for (let i = 0; i < n; i++) { let m = i; for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[m][i])) m = r; [A[i], A[m]] = [A[m], A[i]]; for (let r = 0; r < n; r++) if (r !== i) { const f = A[r][i] / A[i][i]; for (let c = i; c <= n; c++) A[r][c] -= f * A[i][c]; } }
  const co = A.map((row, i) => row[n] / row[i]); return (x: number) => co.reduce((s, c, k) => s + c * x ** k, 0); };
const FITS = [11, 7, 3, 1].map(polyFit);
export const ZeroParams: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const cx = 620, cy = 520, S = 280; const k = Math.max(0, Math.min(3, Math.floor(t * 2.2))); const f = FITS[k]; const fade = rp(t, beats[0], 0.6);
  const curve: P2[] = Array.from({ length: 120 }, (_, i) => { const x = -1 + i / 59.5; return [cx + x * S, cy - Math.max(-1.3, Math.min(1.3, f(x))) * S] as P2; });
  return <Svg>
    <line x1={cx - S - 40} x2={cx + S + 40} y1={cy} y2={cy} stroke={W1} /><line x1={cx} x2={cx} y1={cy - S} y2={cy + S} stroke={W1} />
    {PTS.map(([x, y], i) => <circle key={i} cx={cx + x * S} cy={cy - y * S} r={8} fill="#fff" />)}
    <path d={smoothPath(curve)} fill="none" stroke={NEG} strokeWidth={4} opacity={1 - fade} />
    <L x={cx + S + 40} y={cy - S + 10} s={["θ₁…θ₁₁", "θ₁…θ₇", "θ₁…θ₃", "θ₁"][k]} a="end" c={NEG} size={44} o={1 - fade} />
    {/* nothing to fit: a fixed rule (50/50, 3×) drawn without looking at the data */}
    <g opacity={fade}><line x1={cx - S - 40} x2={cx + S + 40} y1={cy - 0.0 * S} y2={cy} stroke={TEAL} strokeWidth={5} strokeDasharray="12 8" /></g>
    <Hero x={1200} y={520} s="0" size={200} a="start" c="#fff" o={rp(t, 0.2)} />
    <L x={1210} y={590} s="parameters" a="start" size={40} o={rp(t, 0.3)} />
    <Hero x={1200} y={760} s="overfit = 0" size={64} a="start" c={TEAL} o={fade} />
  </Svg>;
};

// ───────── 7 · 75¢ buy the coins, 25¢ margin ─────────
export const Split75: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const X0 = 360, W = 1200, Y = 460, H = 150; const e = rp(t, 0.1, 0.6); const s = rp(t, beats[0], 0.8, EIO); const q = rp(t, beats[1], 0.6);
  const xs = X0 + W * 0.75;
  return <Svg>
    <rect x={X0} y={Y} width={W * e} height={H} rx={10} fill="#fff" fillOpacity={0.1} stroke="#fff" strokeWidth={2} />
    <Hero x={X0} y={Y - 40} s="$1" size={84} a="start" c="#fff" o={e * (1 - s)} />
    <rect x={X0} y={Y} width={W * 0.75 * s} height={H} rx={10} fill={POS} fillOpacity={0.55} />
    <rect x={xs + 12} y={Y + (1 - q) * 0} width={(W * 0.25 - 12) * s} height={H} rx={10} fill={GOLD} fillOpacity={0.25 + 0.45 * q} stroke={GOLD} strokeWidth={q > 0 ? 3 : 0} />
    <line x1={xs + 6} x2={xs + 6} y1={Y - 30} y2={Y + H + 30} stroke="#fff" strokeWidth={3} strokeDasharray="6 6" opacity={s} />
    <Hero x={X0 + W * 0.375} y={Y + H + 130} s="75¢" size={110} c={POS} o={s} /><L x={X0 + W * 0.375} y={Y + H + 180} s="coins" size={32} o={s} />
    <Hero x={xs + W * 0.125} y={Y + H + 130} s="25¢" size={110} c={GOLD} o={q} /><L x={xs + W * 0.125} y={Y + H + 180} s="margin" size={32} o={q} />
    {Array.from({ length: 10 }, (_, k) => <circle key={k} cx={X0 + 60 + k * 82} cy={Y + H / 2} r={22 * s} fill="#fff" fillOpacity={0.3} />)}
  </Svg>;
};

// ───────── 8 · 25¢ of margin carries a 75¢ short: L = 75 / 25 = 3 ─────────
export const Margin3x: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const u = 180; const mx = 520, by = 760; const e = rp(t, 0.1, 0.6); const st = [0, 1, 2].map((k) => rp(t, 0.8 + k * 0.45, 0.45, EIO)); const h = rp(t, beats[0], 0.6);
  return <Svg>
    <line x1={300} x2={1640} y1={by} y2={by} stroke={W1} />
    <rect x={mx - 90} y={by - u} width={180} height={u * e} rx={10} fill={GOLD} fillOpacity={0.55} />
    <L x={mx} y={by + 50} s="25¢ margin" c={GOLD} size={32} o={e} />
    {st.map((s, k) => <g key={k}><rect x={1100 - 90} y={by - u * k - u * s} width={180} height={u * s} rx={10} fill={NEG} fillOpacity={0.25} stroke={NEG} strokeWidth={3} strokeDasharray="8 6" opacity={c01(s * 4)} />
      {s > 0 && <path d={`M${mx + 90},${by - u / 2} C${800},${by - u / 2} ${850},${by - u * (k + 0.5)} ${1100 - 90},${by - u * (k + 0.5)}`} fill="none" stroke="#fff" strokeOpacity={0.35 * s} strokeWidth={2} strokeDasharray="4 6" />}</g>)}
    <L x={1100} y={by + 50} s="75¢ short" c={NEG} size={32} o={st[2]} />
    <Hero x={1290} y={by - u * 1.5 + 40} s="3×" size={170} a="start" c="#fff" o={h} />
    <Hero x={mx - 90} y={250} s="L = short / margin" size={56} a="start" c="#fff" o={rp(t, 0.6)} />
  </Svg>;
};

// ───────── 9–10 · Leverage drifts; a rally grows the short and shrinks the margin ─────────
const Lof = (x: number) => (0.75 * (1 + x)) / (0.25 - 0.75 * x); // x = BTC move since last rebalance
const DXS = (() => { const q = rng(88); let x = 0; const a = Array.from({ length: 141 }, () => (x += gauss(q) * 0.012)); const m = a.reduce((s, v) => s + v, 0) / a.length; return a.map((v) => Math.max(-0.1, Math.min(0.1, v - m))); })();
export const Drift: React.FC<{ t: number }> = ({ t }) => {
  const X0 = 300, XW = 1300, Y = (l: number) => 820 - ((l - 1.5) / 4) * 560; const n = Math.floor(rp(t, 0.1, 2.6, Easing.linear) * 140);
  const pts: P2[] = DXS.slice(0, n + 1).map((x, i) => [X0 + (i / 140) * XW, Y(Lof(x))]);
  const h = pts[pts.length - 1];
  return <Svg>
    <line x1={X0} x2={X0 + XW} y1={Y(3)} y2={Y(3)} stroke="#fff" strokeDasharray="8 8" opacity={0.6} /><L x={X0 - 16} y={Y(3) + 10} s="3×" a="end" c="#fff" size={34} />
    <path d={smoothPath(pts)} fill="none" stroke={C.peach} strokeWidth={4} />
    <circle cx={h[0]} cy={h[1]} r={10} fill={C.peach} /><circle cx={h[0]} cy={h[1]} r={10 + 24 * ((t * 1.4) % 1)} fill="none" stroke={C.peach} opacity={1 - ((t * 1.4) % 1)} />
    <Hero x={X0} y={230} s="L(t)" size={90} a="start" c={C.peach} o={rp(t, 0.2)} />
  </Svg>;
};
export const Rally: React.FC<{ t: number }> = ({ t }) => {
  const x = 0.105 * rp(t, 0.3, 2.6, EIO); const by = 780, U = 520; const sh = 0.75 * (1 + x), mg = 0.25 - 0.75 * x; const Lv = Lof(x);
  const gx = 1420, gy = 560, R = 230; const ang = (l: number) => Math.PI + ((l - 1) / 5) * Math.PI; const a = ang(Lv);
  return <Svg>
    <line x1={300} x2={1050} y1={by} y2={by} stroke={W1} />
    <rect x={420} y={by - U * mg} width={200} height={U * mg} rx={10} fill={GOLD} fillOpacity={0.55} /><L x={520} y={by + 46} s="margin" c={GOLD} size={30} />
    <rect x={760} y={by - U * sh} width={200} height={U * sh} rx={10} fill={NEG} fillOpacity={0.25} stroke={NEG} strokeWidth={3} strokeDasharray="8 6" /><L x={860} y={by + 46} s="short" c={NEG} size={30} />
    <Arrow x1={330} y1={by - 40} x2={330} y2={by - 40 - 300 * c01(x / 0.105)} c={POS} w={6} />
    <L x={360} y={by - 360} s="BTC ↑" a="start" c={POS} size={34} o={rp(t, 0.3)} />
    {/* leverage gauge: band [2, 5] */}
    <path d={arc(gx, gy, R, ang(1), ang(6))} fill="none" stroke="#fff" strokeOpacity={0.2} strokeWidth={26} />
    <path d={arc(gx, gy, R, ang(2), ang(5))} fill="none" stroke={TEAL} strokeOpacity={0.5} strokeWidth={26} />
    {[2, 3, 5].map((l) => <L key={l} x={gx + Math.cos(ang(l)) * (R + 50)} y={gy + Math.sin(ang(l)) * (R + 50) + 10} s={`${l}`} c="#fff" size={32} />)}
    <Arrow x1={gx} y1={gy} x2={gx + Math.cos(a) * (R - 30)} y2={gy + Math.sin(a) * (R - 30)} c="#fff" w={6} h={24} />
    <circle cx={gx} cy={gy} r={12} fill="#fff" /><L x={gx} y={gy + 60} s="L" c="#fff" size={40} />
  </Svg>;
};

// ───────── 11 · Leaving the band [2, 5] → back to 3 ─────────
const LBAND = (() => { const q = rng(4242); const out: { l: number; reb: boolean }[] = []; let x = 0; for (let i = 0; i < 400; i++) { x += gauss(q) * 0.012 + (i > 120 && i < 200 ? 0.004 : 0) - (i > 260 && i < 320 ? 0.004 : 0); let l = Lof(x); let reb = false; if (l > 5 || l < 2 || x <= -0.33) { x = 0; l = 3; reb = true; } out.push({ l, reb }); } return out; })();
export const BandReb: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const X0 = 260, XW = 1360, Y = (l: number) => 830 - ((l - 1.2) / 4.6) * 560; const n = Math.floor(rp(t, 0.2, beats[0] + 2.2, Easing.linear) * 399); const hi = rp(t, beats[0], 0.5);
  const pts: P2[] = LBAND.slice(0, n + 1).map((p, i) => [X0 + (i / 399) * XW, Y(p.l)]); const h = pts[pts.length - 1];
  return <Svg>
    <rect x={X0} y={Y(5)} width={XW} height={Y(2) - Y(5)} fill={TEAL} fillOpacity={0.1} />
    <line x1={X0} x2={X0 + XW} y1={Y(5)} y2={Y(5)} stroke={TEAL} strokeWidth={3} /><line x1={X0} x2={X0 + XW} y1={Y(2)} y2={Y(2)} stroke={TEAL} strokeWidth={3} />
    <line x1={X0} x2={X0 + XW} y1={Y(3)} y2={Y(3)} stroke="#fff" strokeDasharray="6 8" opacity={0.5} />
    {[2, 3, 5].map((l) => <L key={l} x={X0 - 18} y={Y(l) + 10} s={`${l}×`} a="end" c={l === 3 ? "#fff" : TEAL} size={32} />)}
    <path d={pathOf(pts)} fill="none" stroke={C.peach} strokeWidth={3} strokeLinejoin="round" />
    {LBAND.slice(0, n + 1).map((p, i) => p.reb && <g key={i} opacity={0.4 + 0.6 * hi}><line x1={X0 + (i / 399) * XW} x2={X0 + (i / 399) * XW} y1={Y(5) - 20} y2={Y(2) + 20} stroke={GOLD} strokeWidth={2} opacity={0.7} /><circle cx={X0 + (i / 399) * XW} cy={Y(3)} r={7} fill={GOLD} /></g>)}
    <circle cx={h[0]} cy={h[1]} r={9} fill={C.peach} />
    <Tag x={X0 + 160} y={200} s="band [2, 5]" bg={TEAL} size={32} o={rp(t, 0.2)} />
    <Tag x={X0 + 420} y={200} s="rebalance → 3×" bg={GOLD} size={32} o={hi} />
  </Svg>;
};

// ───────── 12 · 314 rebalances in seven years (one tick each) ─────────
const REB = (() => { const q = rng(314); const w = (d: number) => 1 + 2.5 * Math.exp(-(((d / DAYS - 0.2) / 0.08) ** 2)) + 1.5 * Math.exp(-(((d / DAYS - 0.04) / 0.02) ** 2)) + Math.exp(-(((d / DAYS - 0.4) / 0.06) ** 2));
  const out: number[] = []; while (out.length < SRC.rebalances) { const d = q() * DAYS; if (q() * 3.6 < w(d)) out.push(d); } return out.sort((a, b) => a - b); })();
export const Reb314: React.FC<{ t: number }> = ({ t }) => {
  const u = rp(t, 0.1, 2.2, Easing.linear); const k = Math.round(u * SRC.rebalances); let d = "";
  for (let i = 0; i < k; i++) { const x = TX(REB[i]); const row = i % 3; d += `M${x.toFixed(1)},${620 - row * 6}V${(480 - row * 6).toFixed(1)}`; }
  return <Svg>
    <YearAxis y={700} />
    <path d={d} stroke={GOLD} strokeWidth={2} opacity={0.85} />
    {k > 0 && <line x1={TX(REB[k - 1])} x2={TX(REB[k - 1])} y1={440} y2={700} stroke="#fff" strokeWidth={2} />}
    <Hero x={960} y={330} s={fmt(k)} size={150} c={GOLD} />
    <L x={960} y={390} s="rebalances" size={34} o={rp(t, 0.3)} />
  </Svg>;
};

// ───────── 13–16 · Fees as geometry: square area ∝ fee (0.10 / 0.05 / 0.02 / 0) ─────────
const FS = (f: number) => Math.sqrt(f / 0.1) * 300; // side in px; 0.10 % ↦ 300 px
export const FeeGates: React.FC<{ t: number }> = ({ t }) => {
  const y = 560; const gates = [520, 900, 1280]; const ph = (t * 0.55) % 1; const x = lerp(260, 1600, ph);
  return <><Svg>
    <line x1={260} x2={1640} y1={y} y2={y} stroke="#fff" strokeOpacity={0.4} strokeDasharray="4 10" />
    {gates.map((g, k) => { const pass = x > g ? 1 : 0; return <g key={g} opacity={rp(t, 0.1 + k * 0.2)}>
      <rect x={g - 14} y={y - 150} width={28} height={110} rx={6} fill="#fff" fillOpacity={0.15} stroke="#fff" strokeWidth={2} /><rect x={g - 14} y={y + 40} width={28} height={110} rx={6} fill="#fff" fillOpacity={0.15} stroke="#fff" strokeWidth={2} />
      <circle cx={g} cy={y - 170} r={8 + 10 * pass} fill={GOLD} opacity={0.4 + 0.6 * pass} /></g>; })}
    <circle cx={x} cy={y} r={lerp(34, 28, ph)} fill={C.peach} />
    <Arrow x1={260} y1={y + 230} x2={1640} y2={y + 230} c="#fff" w={2} o={0.4} /><L x={1640} y={y + 270} s="every trade" a="end" size={28} o={rp(t, 0.4)} />
  </Svg><LogoAt slug="binance" t={t} at={0.1} x={960} y={190} h={76} /></>;
};
const FeeSq: React.FC<{ x: number; y: number; f: number; c: string; e: number; label: string; sub: string; dash?: boolean }> = ({ x, y, f, c, e, label, sub, dash }) => { const s = Math.max(FS(f), 0) * e;
  return <g opacity={c01(e * 2)}>{f > 0 ? <rect x={x - s / 2} y={y - s} width={s} height={s} rx={6} fill={c} fillOpacity={0.3} stroke={c} strokeWidth={3} strokeDasharray={dash ? "8 6" : undefined} /> : <circle cx={x} cy={y - 8} r={8} fill={c} />}
    <Hero x={x} y={y + 80} s={label} size={56} c={c} /><L x={x} y={y + 120} s={sub} size={28} /></g>; };
export const FeeSpotPerp: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => <Svg>
  <line x1={300} x2={1620} y1={720} y2={720} stroke={W1} />
  <FeeSq x={620} y={720} f={SRC.fees.spot} c={POS} e={rp(t, 0.15, 0.8, EIO)} label="0.10%" sub="coins" />
  <FeeSq x={1100} y={720} f={SRC.fees.perp} c={NEG} e={rp(t, beats[0], 0.8, EIO)} label="0.05%" sub="future" />
  <Hero x={300} y={250} s="area ∝ fee" size={56} a="start" c="#fff" o={rp(t, 0.6)} />
</Svg>;
export const FeeSlip: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => { const sl = rp(t, 0.2, 0.7, EIO), nd = rp(t, beats[0], 0.5, EIO);
  return <Svg>
    <line x1={240} x2={1680} y1={720} y2={720} stroke={W1} />
    <FeeSq x={420} y={720} f={SRC.fees.spot} c={POS} e={1} label="0.10%" sub="coins" />
    <FeeSq x={800} y={720} f={SRC.fees.perp} c={NEG} e={1} label="0.05%" sub="future" />
    <FeeSq x={1120} y={720} f={SRC.fees.slip} c={GOLD} e={sl} label="0.02%" sub="slippage" />
    <FeeSq x={1290} y={720} f={SRC.fees.slip} c={GOLD} e={rp(t, 0.6, 0.7, EIO)} label="" sub="" />
    <L x={1205} y={480} s="every side" c={GOLD} size={28} o={rp(t, 0.9)} />
    {/* no discounts: the VIP fee-tier staircase is struck out */}
    <g opacity={rp(t, beats[0] - 0.4)}>{Array.from({ length: 5 }, (_, k) => <rect key={k} x={1460 + k * 36} y={300 + k * 22} width={34} height={150 - k * 22} fill="#fff" fillOpacity={0.15} stroke="#fff" strokeOpacity={0.4} />)}
      <L x={1550} y={500} s="discounts" size={26} />
      <line x1={1440} y1={470} x2={lerp(1440, 1660, nd)} y2={lerp(470, 280, nd)} stroke={NEG} strokeWidth={8} strokeLinecap="round" /></g>
  </Svg>; };
export const IdleCash: React.FC<{ t: number }> = ({ t }) => {
  const e = rp(t, 0.1, 0.7, EIO); const X0 = 760, XW = 820, y = 600; const d = rp(t, 0.4, 1.4, Easing.linear);
  return <Svg>
    <line x1={300} x2={1620} y1={720} y2={720} stroke={W1} />
    {[[340, SRC.fees.spot, POS], [560, SRC.fees.perp, NEG], [720, SRC.fees.slip, GOLD]].map(([x, f, c], k) => <rect key={k} x={(x as number) - FS(f as number) * 0.3} y={720 - FS(f as number) * 0.6} width={FS(f as number) * 0.6} height={FS(f as number) * 0.6} rx={4} fill={c as string} fillOpacity={0.3} stroke={c as string} strokeWidth={2} opacity={0.6} />)}
    {/* idle cash: a stack that earns r = 0 → a flat line */}
    {Array.from({ length: 6 }, (_, k) => <ellipse key={k} cx={1000} cy={700 - k * 18 * e} rx={70} ry={16} fill={GOLD} fillOpacity={0.3} stroke={GOLD} strokeWidth={2} />)}
    <path d={`M${X0 + 300},${y - 20} H${X0 + 300 + (XW - 300) * d}`} stroke="#fff" strokeWidth={5} />
    <L x={X0 + 300} y={y - 50} s="r = 0" a="start" c="#fff" size={40} o={e} />
    <Hero x={1000} y={400} s="0%" size={150} c={GOLD} o={rp(t, 0.3)} />
  </Svg>;
};

// ───────── 17 · The funding seismograph: payments the wrong way in coral ─────────
const SX0 = 220, SX1 = 1660, SY = 520, SH = 300;
export const Seismo: React.FC<{ t: number }> = ({ t }) => {
  const d = rp(t, 0, 2.0, Easing.linear);
  return <Svg>
    <YearAxis y={860} />
    <line x1={SX0} x2={SX1} y1={SY} y2={SY} stroke="#fff" strokeOpacity={0.5} />
    <SeisBars x0={SX0} x1={SX1} y={SY} h={SH} draw={d} />
    <L x={SX0 - 16} y={SY - 120} s="+" a="end" c={GOLD} size={40} /><L x={SX0 - 16} y={SY + 140} s="−" a="end" c={NEG} size={40} />
    <Tag x={SX0 + 200} y={200} s="shorts receive" bg={GOLD} size={28} o={rp(t, 0.3)} /><Tag x={SX0 + 470} y={200} s="shorts pay" bg={NEG} size={28} o={rp(t, 0.8)} />
  </Svg>;
};

// ───────── 18 · 2026: 26 % of the payments went shorts → longs (waffle of 100) ─────────
export const Y2026: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const cx0 = 260, cy0 = 260, s = 52; const fill = rp(t, beats[0], 2.4, Easing.linear); const fl = rp(t, beats[1], 0.6);
  return <Svg>
    {Array.from({ length: 100 }, (_, i) => { const c = i % 10, r = Math.floor(i / 10); const neg = i < SRC.neg2026; const on = neg && i < fill * SRC.neg2026 + 0.01;
      return <rect key={i} x={cx0 + c * s} y={cy0 + r * s} width={s - 8} height={s - 8} rx={6} fill={on ? NEG : GOLD} fillOpacity={on ? 0.85 : 0.35} opacity={rp(t, 0.05 + i * 0.006, 0.3)} />; })}
    <Hero x={1060} y={420} s={`${Math.round(fill * SRC.neg2026)}%`} size={170} a="start" c={NEG} o={rp(t, beats[0])} />
    <Tag x={1180} y={500} s="2026 · BTC" size={30} o={rp(t, 0.2)} />
    <g opacity={fl}><circle cx={1140} cy={680} r={46} fill={NEG} fillOpacity={0.2} stroke={NEG} strokeWidth={3} /><L x={1140} y={692} s="S" c={NEG} size={36} />
      <circle cx={1520} cy={680} r={46} fill={POS} fillOpacity={0.2} stroke={POS} strokeWidth={3} /><L x={1520} y={692} s="L" c={POS} size={36} />
      {Array.from({ length: 4 }, (_, k) => { const ph = (t * 0.8 + k / 4) % 1; return <circle key={k} cx={lerp(1190, 1470, ph)} cy={680} r={8} fill={NEG} opacity={1 - ph * 0.6} />; })}
      <Arrow x1={1190} y1={740} x2={1470} y2={740} c={NEG} w={3} /></g>
    {/* the 2026 strip of the seismograph */}
    <g opacity={rp(t, 0.3)}><line x1={260} x2={770} y1={860} y2={860} stroke={W1} /><SeisBars x0={260} x1={770} y={860} h={110} from={PAY.i26} to={NP - 1} w={3} /></g>
  </Svg>;
};

// ───────── 19 · The worst single payment: 13 Mar 2020 ─────────
export const Worst: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const z = rp(t, 0.2, 1.4, EIO); const zx1 = lerp(NP - 1, Math.round(NP * 0.12), z); const hl = rp(t, beats[0], 0.6);
  const xw = SX0 + ((PAY.iw - 0) / zx1) * (SX1 - SX0); const yw = SY - symlog(-0.3) * SH;
  return <Svg>
    <defs><clipPath id="c06worst"><rect x={SX0 - 4} y={100} width={SX1 - SX0 + 8} height={900} /></clipPath></defs>
    <line x1={SX0} x2={SX1} y1={SY} y2={SY} stroke="#fff" strokeOpacity={0.5} />
    <g clipPath="url(#c06worst)"><SeisBars x0={SX0} x1={SX0 + (SX1 - SX0) * ((NP - 1) / zx1)} y={SY} h={SH} w={lerp(1.4, 4, z)} /></g>
    <g opacity={hl}><line x1={xw} x2={xw} y1={180} y2={yw} stroke={NEG} strokeWidth={2} strokeDasharray="5 6" />
      <circle cx={xw} cy={yw} r={14} fill={NEG} /><circle cx={xw} cy={yw} r={14 + 40 * ((t * 1.2) % 1)} fill="none" stroke={NEG} opacity={1 - ((t * 1.2) % 1)} />
      <Hero x={xw + 30} y={240} s={SRC.worstDay} size={84} a="start" c="#fff" /></g>
  </Svg>;
};

// ───────── 20 · −0.3 % in eight hours vs the normal +0.01 % (linear scale: 30×) ─────────
export const Cut: React.FC<{ t: number }> = ({ t }) => {
  const k = 1500; const y0 = 300; const e = rp(t, 0.1, 0.8, EIO), d = rp(t, 0.5, 1.0, EIO);
  return <Svg>
    <line x1={360} x2={1100} y1={y0} y2={y0} stroke="#fff" strokeOpacity={0.6} />
    <rect x={480} y={y0 - 0.01 * k * e} width={90} height={0.01 * k * e} fill={GOLD} /><L x={525} y={y0 - 40} s="+0.01%" c={GOLD} size={30} o={e} />
    <rect x={800} y={y0} width={90} height={0.3 * k * d} fill={NEG} rx={4} />
    <Hero x={940} y={y0 + 300} s={`${SRC.worstPay}%`.replace("-", "−")} size={150} a="start" c={NEG} o={d} />
    <L x={950} y={y0 + 360} s="in 8 hours" a="start" size={36} o={d} />
    <path d={`M${910},${y0} h40 M930,${y0} V${y0 + 0.3 * k * d} M${910},${y0 + 0.3 * k * d} h40`} stroke="#fff" strokeOpacity={0.5} strokeWidth={2} />
  </Svg>;
};

// ───────── 21 · The day the world found out: a wireframe globe hit by a shock front ─────────
export const Globe: React.FC<{ t: number }> = ({ t }) => {
  const cx = 960, cy = 520, R = 300; const rot = t * 0.35; const sh = (t * 0.7) % 1;
  const merid = Array.from({ length: 12 }, (_, k) => { const lon = (k / 12) * Math.PI + rot; const rx = Math.abs(Math.cos(lon)) * R; return <ellipse key={k} cx={cx} cy={cy} rx={rx} ry={R} fill="none" stroke="#fff" strokeOpacity={0.25} />; });
  const par = [-60, -30, 0, 30, 60].map((lat) => { const a = (lat * Math.PI) / 180; return <ellipse key={lat} cx={cx} cy={cy - Math.sin(a) * R} rx={Math.cos(a) * R} ry={Math.cos(a) * R * 0.18} fill="none" stroke="#fff" strokeOpacity={0.25} />; });
  return <Svg>
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.3)" stroke="#fff" strokeOpacity={0.6} strokeWidth={2} />
    {merid}{par}
    {[0, 0.33, 0.66].map((o, k) => { const p = (sh + o) % 1; return <circle key={k} cx={cx} cy={cy} r={R * 0.2 + p * R * 1.4} fill="none" stroke={NEG} strokeWidth={3} opacity={(1 - p) * rp(t, 0.1)} />; })}
    <circle cx={cx + R * 0.35} cy={cy - R * 0.2} r={12} fill={NEG} />
    <Hero x={cx + R + 80} y={cy + 20} s="2020" size={110} a="start" c={NEG} o={rp(t, 0.3)} />
  </Svg>;
};

// ───────── 22 · The hedge itself: perp vs spot, near-identical lines; a lens on the gap ─────────
const HG = (() => { const q = rng(1818); let v = 0; const sp: number[] = [], pp: number[] = []; for (let i = 0; i < 300; i++) { v += gauss(q) * 0.02; sp.push(v); pp.push(v + gauss(q) * 0.0012 + 0.0006); } return { sp, pp }; })();
export const HedgeLines: React.FC<{ t: number }> = ({ t }) => {
  const X0 = 240, XW = 1300, Y = (v: number) => 520 - v * 260; const X = (i: number) => X0 + (i / 299) * XW; const d = rp(t, 0, 1.2, EIO);
  const sp: P2[] = HG.sp.map((v, i) => [X(i), Y(v)]), pp: P2[] = HG.pp.map((v, i) => [X(i), Y(v)]); const li = 200, lx = X(li), ly = Y(HG.sp[li]); const lo = rp(t, 0.9, 0.5);
  return <Svg>
    <defs><clipPath id="c06lens"><circle cx={1560} cy={260} r={140} /></clipPath></defs>
    <path d={smoothPath(upto(sp, d))} fill="none" stroke="#fff" strokeWidth={4} />
    <path d={smoothPath(upto(pp, d))} fill="none" stroke={C.peach} strokeWidth={2.5} strokeDasharray="8 6" />
    <g opacity={lo}><circle cx={lx} cy={ly} r={26} fill="none" stroke="#fff" strokeWidth={2} /><line x1={lx + 20} y1={ly - 20} x2={1460} y2={360} stroke="#fff" strokeOpacity={0.5} strokeDasharray="3 6" />
      <circle cx={1560} cy={260} r={140} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2} />
      <g clipPath="url(#c06lens)">{(() => { const z = 4; const tr = (p: P2): P2 => [1560 + (p[0] - lx) * z, 260 + (p[1] - ly) * z]; return <>
        <path d={smoothPath(sp.slice(li - 12, li + 13).map(tr))} fill="none" stroke="#fff" strokeWidth={4} /><path d={smoothPath(pp.slice(li - 12, li + 13).map((p, k) => [p[0], sp[li - 12 + k][1] + (p[1] - sp[li - 12 + k][1]) * 12] as P2).map(tr))} fill="none" stroke={C.peach} strokeWidth={4} strokeDasharray="10 6" /></>; })()}</g></g>
    <Tag x={X0 + 90} y={200} s="spot" size={30} o={rp(t, 0.2)} /><Tag x={X0 + 230} y={200} s="perp" bg={C.peach} size={30} o={rp(t, 0.4)} />
  </Svg>;
};

// ───────── 23 · Hedge-gap histogram: 98 % inside ±0.15 % ─────────
// Laplace-shaped gap density with P(|g| ≤ 0.15) = 0.98 exactly: b = 0.15 / ln(50).
const LB = 0.15 / Math.log(50); const BW = 0.025; const BINS = Array.from({ length: 32 }, (_, k) => { const a = -0.4 + k * BW, b = a + BW; const F = (x: number) => (x < 0 ? 0.5 * Math.exp(x / LB) : 1 - 0.5 * Math.exp(-x / LB)); return { a, b, p: F(b) - F(a) }; });
const HX0 = 300, HXW = 1320, HY = 760, HH = 520; const HX = (g: number) => HX0 + ((g + 0.4) / 0.8) * HXW; const PMAX = Math.max(...BINS.map((b) => b.p));
export const GapHist: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const band = rp(t, 1.0, 0.7, EIO); const pc = rp(t, beats[0], 0.8);
  return <Svg>
    <rect x={HX(-0.15)} y={HY - HH - 20} width={(HX(0.15) - HX(-0.15)) * band} height={HH + 20} fill={POS} fillOpacity={0.1} />
    {BINS.map((b, k) => { const e = rp(t, 0.1 + Math.abs(k - 15.5) * 0.04, 0.5, EIO); const h = (b.p / PMAX) * HH * e; const inside = b.a >= -0.1501 && b.b <= 0.1501;
      return <rect key={k} x={HX(b.a) + 2} y={HY - h} width={HX(b.b) - HX(b.a) - 4} height={h} rx={3} fill={inside ? POS : NEG} fillOpacity={inside ? 0.65 : 0.9} />; })}
    <line x1={HX0} x2={HX0 + HXW} y1={HY} y2={HY} stroke={W1} />
    {[-0.15, 0, 0.15].map((g) => <g key={g}><line x1={HX(g)} x2={HX(g)} y1={HY} y2={HY + 12} stroke="#fff" /><L x={HX(g)} y={HY + 46} s={g === 0 ? "0" : `${g > 0 ? "+" : "−"}0.15%`} c="#fff" size={30} /></g>)}
    <g opacity={band}><line x1={HX(-0.15)} x2={HX(-0.15)} y1={HY - HH - 20} y2={HY} stroke={POS} strokeWidth={3} strokeDasharray="8 6" /><line x1={HX(0.15)} x2={HX(0.15)} y1={HY - HH - 20} y2={HY} stroke={POS} strokeWidth={3} strokeDasharray="8 6" /></g>
    <Hero x={HX(0.15) + 40} y={HY - HH + 120} s={`${Math.round(pc * SRC.hedgePct)}%`} size={150} a="start" c={POS} o={pc} />
    <L x={HX(0.15) + 50} y={HY - HH + 170} s="perp − spot" a="start" size={30} o={rp(t, 0.4)} />
  </Svg>;
};

// ───────── 24 · The widest gap in seven years: 1.8 % ─────────
const GAPTS = (() => { const q = rng(1800); return Array.from({ length: 700 }, (_, i) => { let g = (q() < 0.5 ? -1 : 1) * -LB * Math.log(Math.max(1e-6, q())); if (Math.abs(g) > 0.45) g = Math.sign(g) * 0.45; return i === 47 ? 1.8 : g; }); })();
export const Widest: React.FC<{ t: number }> = ({ t }) => {
  const X0 = 240, XW = 1380, Y0 = 640, K = 230; const X = (i: number) => X0 + (i / 699) * XW; const d = rp(t, 0, 1.2, Easing.linear); const m = rp(t, 1.4, 0.6);
  let p = ""; for (let i = 0; i < Math.floor(700 * d); i++) p += `M${X(i).toFixed(1)},${Y0}V${(Y0 - GAPTS[i] * K).toFixed(1)}`;
  return <Svg>
    <rect x={X0} y={Y0 - 0.15 * K} width={XW} height={0.3 * K} fill={POS} fillOpacity={0.15} />
    <path d={p} stroke="#fff" strokeOpacity={0.75} strokeWidth={1.6} />
    {GAPTS[47] && d > 47 / 700 && <g><line x1={X(47)} x2={X(47)} y1={Y0} y2={Y0 - 1.8 * K} stroke={NEG} strokeWidth={4} /><circle cx={X(47)} cy={Y0 - 1.8 * K} r={12} fill={NEG} />
      <circle cx={X(47)} cy={Y0 - 1.8 * K} r={12 + 36 * ((t * 1.2) % 1)} fill="none" stroke={NEG} opacity={(1 - ((t * 1.2) % 1)) * m} /></g>}
    <line x1={X0} x2={X0 + XW} y1={Y0 - 1.8 * K} y2={Y0 - 1.8 * K} stroke={NEG} strokeDasharray="6 8" opacity={m * 0.6} />
    <Hero x={X(47) + 40} y={Y0 - 1.8 * K + 30} s={`max ${SRC.hedgeMax}%`} size={96} a="start" c={NEG} o={m} />
    <L x={X0 + XW + 14} y={Y0 + 10} s="±0.15%" a="start" c={POS} size={26} />
  </Svg>;
};
