// 07_result — equity, CAGR, underwater, year-by-year (rose → bars → compounding staircase), 8/8 + 2022/FTX, 2⁸ sign tree, curve shape.
// EQUITY_YE is exact; EQUITY_PATH and the drawdown / BTC shapes are illustrative (only exact SRC values are labelled).
import React from "react";
import { Easing } from "remotion";
import { C, POS, NEG, display } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, rng, GOLD, LILAC } from "../../gpt2/hooks";
import { Svg, L, Hero, Arrow, arc } from "../../gpt2/figs/A08";
import { SRC, EQUITY_YE, EQUITY_PATH } from "../data";

const W1 = "rgba(255,255,255,0.35)", W2 = "rgba(255,255,255,0.14)";
const BK = Easing.bezier(0.34, 1.56, 0.64, 1);
type P2 = [number, number];
const pathOf = (p: P2[]) => p.map((q, i) => `${i ? "L" : "M"}${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ");
const upto = <T,>(a: T[], u: number) => a.slice(0, Math.max(2, Math.floor(a.length * c01(u))));
const sgn = (v: number) => (v >= 0 ? `+${v.toFixed(1)}` : `−${Math.abs(v).toFixed(1)}`);

// time axis: 27 Nov 2019 … 18 Oct 2026, year boundaries
const T0 = 2019 + 330 / 365, T1 = 2026 + 290 / 365;
const B = [T0, 2020, 2021, 2022, 2023, 2024, 2025, 2026, T1];
const YRS = SRC.years.map(([y]) => y);
const RET = SRC.years.map(([, r]) => r);
const PER = 48;
const tOf = (i: number) => { const s = Math.min(7, Math.floor(i / PER)); const u = i >= 8 * PER ? 1 : (i % PER) / PER; return lerp(B[s], B[s + 1], u); };

// shared log-equity axes
const X0 = 240, X1 = 1600;
const XT = (T: number) => X0 + ((T - T0) / (T1 - T0)) * (X1 - X0);
const LG0 = Math.log(0.95), LG1 = Math.log(2.0);
const YL = (v: number) => 820 - ((Math.log(v) - LG0) / (LG1 - LG0)) * 560;
const EQ_LOG: P2[] = EQUITY_PATH.map((v, i) => [XT(tOf(i)), YL(v)]);

const YearGrid: React.FC<{ o?: number; y?: number }> = ({ o = 1, y = 860 }) => <g opacity={o}>
  {[2020, 2021, 2022, 2023, 2024, 2025, 2026].map((yr) => <g key={yr}>
    <line x1={XT(yr)} x2={XT(yr)} y1={250} y2={y - 30} stroke={W2} strokeDasharray="3 9" />
    <L x={XT(yr + 0.5 > T1 ? (yr + T1) / 2 : yr + 0.5)} y={y} s={String(yr)} size={24} c="rgba(255,255,255,0.6)" />
  </g>)}
</g>;
const LogAxis: React.FC<{ o?: number }> = ({ o = 1 }) => <g opacity={o}>
  {[1, 1.25, 1.5, 1.75, 2].map((v) => <g key={v}>
    <line x1={X0} x2={X1} y1={YL(v)} y2={YL(v)} stroke={v === 1 ? W1 : W2} strokeWidth={v === 1 ? 1.6 : 1} />
    <L x={X0 - 18} y={YL(v) + 9} s={`$${v.toFixed(2)}`} a="end" size={24} c="rgba(255,255,255,0.6)" />
  </g>)}
  <L x={X0 - 18} y={YL(2) - 34} s="log" a="end" size={22} c="rgba(255,255,255,0.45)" />
</g>;

// ───────── $1 → $1.875 (log scale), year-end dots exact ─────────
export const EquityLog: React.FC<{ t: number }> = ({ t }) => {
  const d = rp(t, 0.1, 1.65, Easing.inOut(Easing.cubic)); const p = upto(EQ_LOG, d); const h = p[p.length - 1];
  const fin = rp(t, 1.7, 0.6, BK); const brk = rp(t, 2.0, 0.7);
  return <Svg>
    <defs><linearGradient id="c07-eqf" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={POS} stopOpacity={0.28} /><stop offset="1" stopColor={POS} stopOpacity={0} /></linearGradient></defs>
    <LogAxis o={rp(t, 0, 0.5)} /><YearGrid o={rp(t, 0.1, 0.5)} />
    <path d={`${pathOf(p)} L${h[0]},${YL(0.95)} L${X0},${YL(0.95)} Z`} fill="url(#c07-eqf)" />
    <path d={smoothPath(p)} fill="none" stroke={POS} strokeWidth={5} strokeLinejoin="round" />
    {EQUITY_YE.map((v, k) => { const x = XT(B[k]); if (x > h[0] + 1) return null; return <circle key={k} cx={x} cy={YL(v)} r={7} fill="#04090D" stroke={POS} strokeWidth={3} />; })}
    <circle cx={h[0]} cy={h[1]} r={26} fill={POS} opacity={0.18 * (1 - fin)} /><circle cx={h[0]} cy={h[1]} r={10} fill="#fff" />
    <circle cx={XT(T0)} cy={YL(1)} r={12} fill={C.peach} opacity={rp(t, 0)} />
    <g opacity={rp(t, 0, 0.4)}><line x1={XT(T0)} y1={YL(1) - 14} x2={XT(T0) + 30} y2={YL(1.25) + 14} stroke={C.peach} strokeDasharray="3 5" /><Hero x={XT(T0) + 20} y={YL(1.25)} s="$1" size={96} a="start" c={C.peach} /></g>
    <g opacity={c01(fin)} transform={`translate(${X1 - 30},${YL(SRC.final) - 70}) scale(${0.85 + 0.15 * fin})`}>
      <text x={0} y={0} textAnchor="end" fill="#fff" fontFamily={display} fontWeight={300} fontSize={130} letterSpacing="-0.04em" style={{ fontVariantNumeric: "tabular-nums" }}>${SRC.final.toFixed(3)}</text>
    </g>
    <g opacity={brk}>
      <line x1={X1 + 70} x2={X1 + 70} y1={YL(1)} y2={lerp(YL(1), YL(SRC.final), brk)} stroke={C.peach} strokeWidth={3} />
      <line x1={X1 + 56} x2={X1 + 84} y1={YL(1)} y2={YL(1)} stroke={C.peach} strokeWidth={3} />
      <line x1={X1 + 56} x2={X1 + 84} y1={YL(SRC.final)} y2={YL(SRC.final)} stroke={C.peach} strokeWidth={3} opacity={brk} />
      <L x={X1 + 96} y={(YL(1) + YL(SRC.final)) / 2 + 12} s={`×${SRC.final}`} a="start" size={38} c={C.peach} />
    </g>
  </Svg>;
};

// ───────── 9.5 % a year: the constant-growth line is straight on log axes; fees as a thin wedge ─────────
export const Cagr: React.FC<{ t: number; fee: number }> = ({ t, fee }) => {
  const ln = rp(t, 0.15, 1.0, Easing.inOut(Easing.cubic)); const k = Math.log(SRC.final) / (T1 - T0);
  const line: P2[] = Array.from({ length: 41 }, (_, i) => { const T = lerp(T0, T1, i / 40); return [XT(T), YL(Math.exp(k * (T - T0)))]; });
  const kg = Math.log(SRC.final * 1.06) / (T1 - T0); // illustrative gross line (shape only)
  const gross: P2[] = line.map(([x], i) => { const T = lerp(T0, T1, i / 40); return [x, YL(Math.exp(kg * (T - T0)))]; });
  const fw = rp(t, fee, 0.8);
  const steps = [0, 1, 2, 3, 4, 5, 6].map((j) => T0 + j); const st = rp(t, 1.0, 1.2);
  return <Svg>
    <LogAxis /><YearGrid />
    <path d={smoothPath(EQ_LOG)} fill="none" stroke={POS} strokeWidth={3} opacity={0.35} />
    <g opacity={fw}>
      <path d={`${pathOf(upto(gross, fw))} L${pathOf(upto(line, fw).slice().reverse()).replace(/^M/, "")} Z`} fill={NEG} fillOpacity={0.22} />
      <path d={pathOf(upto(gross, fw))} fill="none" stroke="#fff" strokeWidth={2} strokeDasharray="6 8" opacity={0.6} />
      <L x={XT(2025.6)} y={YL(Math.exp(kg * (2025.6 - T0))) - 26} s="− fees" c={NEG} size={32} o={c01((fw - 0.7) / 0.3)} />
    </g>
    <path d={pathOf(upto(line, ln))} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" />
    {steps.map((T, j) => { const e = rp(t, 1.0 + j * 0.13, 0.4); const xa = XT(T), xb = XT(Math.min(T1, T + 1)); const ya = YL(Math.exp(k * (T - T0))), yb = YL(Math.exp(k * (Math.min(T1, T + 1) - T0)));
      return <g key={j} opacity={e * st}><path d={`M${xa},${ya} L${xb},${ya} L${xb},${yb}`} fill="none" stroke={GOLD} strokeWidth={2.5} /></g>; })}
    <L x={XT(T0 + 2.5) + 14} y={YL(Math.exp(k * 2)) + 60} s="×1.095 / yr" a="start" c={GOLD} size={30} o={st} />
    <Hero x={300} y={300} s={`${SRC.cagr}%`} size={150} a="start" o={rp(t, 0.1, 0.5)} />
    <L x={306} y={350} s="per year" a="start" size={30} c={C.text2} o={rp(t, 0.3)} />
    <text x={306} y={420} fill={C.peach} fontFamily={display} fontSize={38} fontWeight={300} opacity={rp(t, 0.6)}>E(t) = (1.095)<tspan dy={-16} fontSize={26}>t</tspan></text>
  </Svg>;
};

// ───────── Underwater: −1.2 % vs Bitcoin −77 % (axis rescales on {btc}) ─────────
const DDS = (() => { let m = -1; const dd = EQUITY_PATH.map((v) => { m = Math.max(m, v); return v / m - 1; }); const mn = Math.min(...dd); return dd.map((v) => (v / mn) * SRC.maxDD); })();
const DD_ARG = DDS.indexOf(Math.min(...DDS));
const BTC_DD = (() => { const q = rng(707); const K: P2[] = [[T0, 0], [2020.05, -8], [2020.19, -50], [2020.35, -12], [2020.6, 0], [2021.25, 0], [2021.55, -50], [2021.85, 0], [2022.05, -30], [2022.45, -70], [2022.88, SRC.btcDD], [2023.1, -70], [2023.5, -54], [2024.0, -36], [2024.2, 0], [2024.6, -24], [2024.95, 0], [2025.3, -28], [2025.6, -2], [2025.85, 0], [2026.1, -26], [2026.4, -34], [T1, -30]];
  const out: P2[] = []; for (let i = 0; i <= 300; i++) { const T = lerp(T0, T1, i / 300); let j = 0; while (j < K.length - 2 && K[j + 1][0] < T) j++; const u = c01((T - K[j][0]) / (K[j + 1][0] - K[j][0])); let v = lerp(K[j][1], K[j + 1][1], 0.5 - 0.5 * Math.cos(Math.PI * u)); if (v < -0.5 && v > SRC.btcDD + 2) v += (q() - 0.5) * 5; out.push([T, Math.min(0, v)]); }
  return out; })();
const BTC_ARG = BTC_DD.reduce((a, p, i) => (p[1] < BTC_DD[a][1] ? i : a), 0);
export const Underwater: React.FC<{ t: number; btc: number; lab: number; lab2: number }> = ({ t, btc, lab, lab2 }) => {
  const k = rp(t, btc, 1.2, Easing.inOut(Easing.cubic)); const D = Math.exp(lerp(Math.log(1.6), Math.log(82), k)); const Yt = 280, Yb = 800;
  const Y = (dd: number) => Yt + (-dd / D) * (Yb - Yt);
  const sd = rp(t, 0.1, 1.5, Easing.inOut(Easing.cubic)); const sp: P2[] = upto(DDS.map((v, i) => [XT(tOf(i)), Y(v)] as P2), sd); const sh = sp[sp.length - 1];
  const bd = rp(t, btc + 0.5, 1.8, Easing.inOut(Easing.cubic)); const bp: P2[] = upto(BTC_DD.map(([T, v]) => [XT(T), Y(v)] as P2), bd); const bh = bp[bp.length - 1];
  const mx = XT(tOf(DD_ARG)), my = Y(SRC.maxDD); const bx = XT(BTC_DD[BTC_ARG][0]), by = Y(SRC.btcDD);
  return <Svg>
    <defs><linearGradient id="c07-uw" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={NEG} stopOpacity={0.12} /><stop offset="1" stopColor={NEG} stopOpacity={0.45} /></linearGradient></defs>
    <YearGrid y={870} />
    <line x1={X0} x2={X1} y1={Yt} y2={Yt} stroke="#fff" strokeWidth={2} opacity={0.7} /><L x={X0 - 18} y={Yt + 9} s="0%" a="end" size={26} c="#fff" />
    {[-0.5, -1.0, -1.5].map((v) => <g key={v} opacity={1 - k}><line x1={X0} x2={X1} y1={Y(v)} y2={Y(v)} stroke={W2} /><L x={X0 - 18} y={Y(v) + 9} s={`${v.toFixed(1).replace("-", "−")}%`} a="end" size={24} c="rgba(255,255,255,0.6)" /></g>)}
    {[-20, -40, -60, -80].map((v) => <g key={v} opacity={k}><line x1={X0} x2={X1} y1={Y(v)} y2={Y(v)} stroke={W2} /><L x={X0 - 18} y={Y(v) + 9} s={`−${-v}%`} a="end" size={24} c="rgba(255,255,255,0.6)" /></g>)}
    {bd > 0 && <g><path d={`${pathOf(bp)} L${bh[0]},${Yt} L${X0},${Yt} Z`} fill="url(#c07-uw)" /><path d={smoothPath(bp)} fill="none" stroke={NEG} strokeWidth={3.5} /></g>}
    <path d={`${pathOf(sp)} L${sh[0]},${Yt} L${X0},${Yt} Z`} fill={POS} fillOpacity={0.3} />
    <path d={smoothPath(sp)} fill="none" stroke={POS} strokeWidth={4} />
    <g opacity={rp(t, lab, 0.5)}>
      <line x1={X0} x2={X1} y1={my} y2={my} stroke={POS} strokeDasharray="6 8" opacity={0.7 * (1 - k)} />
      <circle cx={mx} cy={my} r={9} fill="#fff" />
      <Hero x={mx + 24} y={lerp(my + 95, Yt - 24, k)} s={`${SRC.maxDD}%`.replace("-", "−")} size={lerp(110, 52, k)} a="start" c={POS} />
    </g>
    <g opacity={rp(t, lab2, 0.5)}>
      <line x1={X0} x2={X1} y1={by} y2={by} stroke={NEG} strokeDasharray="6 8" opacity={0.6} />
      <circle cx={bx} cy={by} r={10} fill="#fff" />
      <Hero x={bx + 26} y={by + 10} s={`−${-SRC.btcDD}%`} size={120} a="start" c={NEG} />
    </g>
    <L x={X0 + 10} y={Yt - 24} s="drawdown" a="start" size={26} c={C.text2} o={1 - k} />
  </Svg>;
};

// ───────── Year by year · 1: rose with time-proportional wedges, a hand sweeping the weeks ─────────
const RCX = 960, RCY = 470, RR = 380, R0 = 100, RK = 9.2;
const TH = (T: number) => -Math.PI / 2 + (2 * Math.PI * (T - T0)) / (T1 - T0);
const wedge = (a0: number, a1: number, r: number) => `M${RCX},${RCY} L${RCX + Math.cos(a0) * r},${RCY + Math.sin(a0) * r} A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${RCX + Math.cos(a1) * r},${RCY + Math.sin(a1) * r} Z`;
export const YearRose: React.FC<{ t: number; lands: number[] }> = ({ t, lands }) => {
  // hand: 2019 sweep until first land, then 2020 sweep until second land, then into 2021
  const Th = t < lands[0] ? lerp(T0, 2020, rp(t, 0.2, lands[0] - 0.2, Easing.linear)) : t < lands[1] ? lerp(2020, 2021, rp(t, lands[0] + 0.2, lands[1] - lands[0] - 0.2, Easing.linear)) : lerp(2021, 2021.85, rp(t, lands[1] + 0.2, 2.8, Easing.linear));
  const weeks = Math.round((T1 - T0) * 52.18);
  const ring = rp(t, 0, 0.9);
  const cur = t >= lands[1] ? 1 : t >= lands[0] ? 0 : -1;
  return <Svg>
    <circle cx={RCX} cy={RCY} r={R0} fill="none" stroke={W1} strokeDasharray="3 7" opacity={ring} />
    {[10, 20, 30].map((v) => <circle key={v} cx={RCX} cy={RCY} r={R0 + v * RK} fill="none" stroke={W2} opacity={ring} />)}
    {[10, 20].map((v) => <L key={v} x={RCX + 8} y={RCY - R0 - v * RK - 8} s={`${v}%`} a="start" size={20} c="rgba(255,255,255,0.45)" o={ring} />)}
    {Array.from({ length: weeks }, (_, i) => { const T = T0 + (i / weeks) * (T1 - T0); const a = TH(T); const lit = T <= Th; const big = i % 13 === 0;
      return <line key={i} x1={RCX + Math.cos(a) * RR} y1={RCY + Math.sin(a) * RR} x2={RCX + Math.cos(a) * (RR + (big ? 18 : 10))} y2={RCY + Math.sin(a) * (RR + (big ? 18 : 10))} stroke={lit ? C.peach : "#fff"} strokeOpacity={(lit ? 0.9 : 0.22) * ring} strokeWidth={lit ? 2 : 1.2} />; })}
    {B.slice(0, 8).map((T, s) => { const a = TH(T); const am = TH((T + B[s + 1]) / 2); const lx = RCX + Math.cos(am) * (RR + 48), ly = RCY + Math.sin(am) * (RR + 48);
      return <g key={s} opacity={ring}><line x1={RCX + Math.cos(a) * R0} y1={RCY + Math.sin(a) * R0} x2={RCX + Math.cos(a) * (RR + 22)} y2={RCY + Math.sin(a) * (RR + 22)} stroke={W1} strokeWidth={1.2} />
        <L x={lx} y={ly + 8} s={YRS[s].replace(" YTD", "")} size={s === 0 ? 22 : 24} c="rgba(255,255,255,0.65)" /></g>; })}
    {[0, 1].map((s) => { const e = rp(t, lands[s], 0.9, BK); if (e <= 0) return null; const a0 = TH(B[s]), a1 = TH(B[s + 1]); const r = R0 + RET[s] * RK * e; const am = (a0 + a1) / 2;
      return <g key={s}><path d={wedge(a0, a1, r)} fill={POS} fillOpacity={0.32} stroke={POS} strokeWidth={3} />
        <L x={RCX + Math.cos(am) * (r + (s === 0 ? 60 : 50))} y={RCY + Math.sin(am) * (r + (s === 0 ? 60 : 50)) + 10} s={sgn(RET[s])} size={34} c={POS} o={c01(e)} /></g>; })}
    {(() => { const a = TH(Th); return <g><line x1={RCX} y1={RCY} x2={RCX + Math.cos(a) * (RR + 6)} y2={RCY + Math.sin(a) * (RR + 6)} stroke="#fff" strokeWidth={3} /><circle cx={RCX + Math.cos(a) * (RR + 6)} cy={RCY + Math.sin(a) * (RR + 6)} r={9} fill={C.peach} /><circle cx={RCX} cy={RCY} r={8} fill="#fff" /></g>; })()}
    <g opacity={rp(t, lands[0], 0.5) * (1 - rp(t, lands[1] - 0.3, 0.3))}>
      <Hero x={290} y={470} s="+0.2%" size={120} c={POS} />
      <L x={290} y={530} s="2019 · 5 weeks" size={30} c={C.text2} />
    </g>
    <g opacity={rp(t, lands[1], 0.5)}>
      <Hero x={290} y={470} s={`+${RET[1]}%`} size={120} c={POS} />
      <L x={290} y={530} s="2020" size={30} c={C.text2} />
    </g>
    {cur < 0 && <L x={290} y={470} s="Δt ∝ angle" size={32} c={C.text2} o={rp(t, 0.4) * (1 - rp(t, lands[0] - 0.2, 0.2))} />}
  </Svg>;
};

// ───────── Year by year · 2: bars land on each spoken year (earlier years already in place) ─────────
const BX = (s: number) => 330 + s * 180, BY0 = 760, BS = 14.5, BW = 108;
const SignStrip: React.FC<{ on: number[] }> = ({ on }) => <g>{YRS.map((_, s) => { const e = c01(on[s] ?? 0);
  return <g key={s} transform={`translate(${BX(s)},${BY0 + 104})`}><circle r={17} fill={e > 0 ? POS : "none"} fillOpacity={e} stroke={e > 0 ? POS : W1} strokeWidth={2} />
    <path d="M-7,0 L7,0 M0,-7 L0,7" stroke="#04090D" strokeWidth={3} opacity={e} /></g>; })}</g>;
export const YearBars: React.FC<{ t: number; pre: number; lands: [number, number, number][] }> = ({ t, pre, lands }) => {
  // lands: [slot, start, duration]
  const g = (s: number) => { if (s < pre) return 1; const L0 = lands.find((x) => x[0] === s); return L0 ? rp(t, L0[1], L0[2], BK) : 0; };
  const cagrO = rp(t, 1.6, 0.6);
  return <Svg>
    <line x1={BX(0) - 90} x2={BX(7) + 90} y1={BY0} y2={BY0} stroke="#fff" strokeWidth={2} opacity={0.7} />
    <L x={BX(0) - 100} y={BY0 + 9} s="0" a="end" size={26} c="#fff" />
    {[10, 20, 30].map((v) => <g key={v}><line x1={BX(0) - 90} x2={BX(7) + 90} y1={BY0 - v * BS} y2={BY0 - v * BS} stroke={W2} /><L x={BX(0) - 100} y={BY0 - v * BS + 9} s={`${v}%`} a="end" size={22} c="rgba(255,255,255,0.5)" /></g>)}
    {YRS.map((y, s) => { const e = g(s); const h = RET[s] * BS * e; const cur = lands.some((x) => x[0] === s && t >= x[1] && t < x[1] + 2.4);
      return <g key={y}>
        <rect x={BX(s) - BW / 2} y={BY0 - RET[s] * BS} width={BW} height={RET[s] * BS} fill="none" stroke={W1} strokeDasharray="5 7" opacity={e > 0 ? 0 : 0.6} />
        {e > 0 && <rect x={BX(s) - BW / 2} y={BY0 - Math.max(2, h)} width={BW} height={Math.max(2, h)} rx={4} fill={POS} fillOpacity={cur ? 0.95 : 0.6} />}
        {cur && <rect x={BX(s) - BW / 2 - 10} y={BY0 - Math.max(2, h) - 10} width={BW + 20} height={Math.max(2, h) + 10} rx={8} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={2} />}
        <L x={BX(s)} y={BY0 - Math.max(2, h) - 18} s={sgn(RET[s])} size={cur ? 44 : 32} c={POS} o={c01(e)} />
        <L x={BX(s)} y={BY0 + 50} s={y} size={24} c={cur ? "#fff" : "rgba(255,255,255,0.6)"} />
      </g>; })}
    <g opacity={cagrO}><line x1={BX(0) - 90} x2={BX(7) + 90} y1={BY0 - SRC.cagr * BS} y2={BY0 - SRC.cagr * BS} stroke={C.peach} strokeWidth={2.5} strokeDasharray="10 8" />
      <L x={BX(7) + 96} y={BY0 - SRC.cagr * BS + 9} s={`${SRC.cagr}%/yr`} a="start" size={28} c={C.peach} /></g>
    <SignStrip on={YRS.map((_, s) => g(s))} />
  </Svg>;
};

// ───────── Year by year · 3: compounding staircase on log axes, Π(1+r) → 1.875 ─────────
export const Staircase: React.FC<{ t: number; lands: number[] }> = ({ t, lands }) => {
  const g = (s: number) => (s < 5 ? 1 : rp(t, lands[s - 5], 1.3, Easing.inOut(Easing.cubic)));
  const fin = rp(t, lands[2] + 1.6, 0.7, BK);
  const segs: React.ReactNode[] = []; let lv = 1;
  for (let s = 0; s < 8; s++) { const e = g(s); if (e <= 0) break; const xa = XT(B[s]), xb = XT(B[s + 1]); const nv = lv * (1 + RET[s] / 100); const xh = lerp(xa, xb, c01(e * 1.6)); const rise = c01(e * 1.6 - 0.6);
    segs.push(<g key={s}><path d={`M${xa},${YL(lv)} L${xh},${YL(lv)}`} stroke={C.peach} strokeWidth={4} fill="none" />
      {rise > 0 && <path d={`M${xb},${YL(lv)} L${xb},${YL(lerp(lv, nv, rise))}`} stroke={POS} strokeWidth={6} strokeLinecap="round" />}
      {rise > 0 && s >= 1 && <L x={xb + 12} y={(YL(lv) + YL(nv)) / 2 + 10} s={`×${(1 + RET[s] / 100).toFixed(3)}`} a="start" size={s >= 5 ? 28 : 22} c={s >= 5 ? GOLD : "rgba(233,199,123,0.6)"} o={rise} />}
    </g>); lv = nv; }
  const hs = t >= lands[2] ? 7 : t >= lands[1] ? 6 : 5;
  return <Svg>
    <LogAxis /><YearGrid />
    <path d={smoothPath(EQ_LOG)} fill="none" stroke={POS} strokeWidth={2} opacity={0.25} />
    {segs}
    <g opacity={c01(fin)}><circle cx={XT(T1)} cy={YL(SRC.final)} r={14 + 10 * c01(fin)} fill="none" stroke="#fff" strokeWidth={3} />
      <Hero x={XT(T1) - 20} y={YL(SRC.final) - 50} s={`$${SRC.final}`} size={96} a="end" /></g>
    <g key={hs} opacity={rp(t, lands[hs - 5], 0.4) * (1 - fin * 0.6)}>
      <Hero x={300} y={300} s={sgn(RET[hs]) + "%"} size={130} a="start" c={POS} />
      <L x={306} y={350} s={YRS[hs]} a="start" size={32} c={C.text2} />
    </g>
    <text x={300} y={430} fill={C.peach} fontFamily={display} fontSize={40} fontWeight={300} opacity={rp(t, 0.6)}>Π (1 + r<tspan dy={8} fontSize={26}>y</tspan><tspan dy={-8}>)</tspan></text>
  </Svg>;
};

// ───────── 8 of 8 positive → 2022: Bitcoin −64 %, FTX, trade +1.2 % ─────────
const Y22 = [0, -17, -8, -15, -38, -58, -58, -55, -56, -58, -56, -65, -64];
const BTC22: P2[] = (() => { const q = rng(2022); const out: P2[] = []; for (let i = 0; i <= 120; i++) { const m = (i / 120) * 12; const j = Math.min(11, Math.floor(m)); const u = m - j; let v = lerp(Y22[j], Y22[j + 1], 0.5 - 0.5 * Math.cos(Math.PI * u)); if (i > 0 && i < 120) v += (q() - 0.5) * 6; out.push([m, v]); } out[120][1] = SRC.btc2022; return out; })();
export const EightFTX: React.FC<{ t: number; ftx: number; btc: number; lost: number; bust: number }> = ({ t, ftx, btc, lost, bust }) => {
  const top = rp(t, ftx, 0.8); const rowY = lerp(330, 170, top), rr = lerp(52, 36, top), dx = lerp(150, 110, top);
  const PX0 = 360, PX1 = 1520, PY = 440, PS = 5.6; const MX = (m: number) => PX0 + (m / 12) * (PX1 - PX0); const MY = (v: number) => PY - v * PS;
  const pd = rp(t, btc, 1.4, Easing.inOut(Easing.cubic)); const bp = upto(BTC22.map(([m, v]) => [MX(m), MY(v)] as P2), pd); const bh = bp[bp.length - 1];
  const sd = rp(t, ftx + 0.6, 1.2); const sl: P2[] = upto(Array.from({ length: 61 }, (_, i) => [MX((i / 60) * 12), MY((i / 60) * SRC.years[3][1])] as P2), sd);
  const fx = MX(10.3); const crack = rp(t, bust, 0.5);
  return <Svg>
    {YRS.map((y, s) => { const e = rp(t, 0.05 + s * 0.08, 0.4, BK); const x = 960 + (s - 3.5) * dx; const hl = s === 3 ? top : 0;
      return <g key={y} transform={`translate(${x},${rowY})`} opacity={1 - top * (s === 3 ? 0 : 0.55)}>
        <circle r={rr} fill={POS} fillOpacity={0.85 * c01(e)} stroke={POS} strokeWidth={2} />
        <path d={`M${-rr * 0.38},${rr * 0.02} L${-rr * 0.1},${rr * 0.3} L${rr * 0.4},${-rr * 0.3}`} fill="none" stroke="#04090D" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={c01(e)} />
        {hl > 0 && <circle r={rr + 12 + 4 * Math.sin(t * 5)} fill="none" stroke="#fff" strokeWidth={2.5} opacity={hl} />}
        <L x={0} y={rr + 34} s={y} size={22} c="rgba(255,255,255,0.65)" o={c01(e)} />
      </g>; })}
    <g opacity={rp(t, 0.55, 0.4) * (1 - top)}><Hero x={960} y={640} s="8 / 8" size={180} c={POS} /><L x={960} y={700} s="positive years" size={32} c={C.text2} /></g>
    <g opacity={top}>
      <path d={`M${960 + (3 - 3.5) * dx},${rowY + rr} L${PX0 - 40},${PY - 40}`} stroke={W1} strokeDasharray="4 8" />
      <line x1={PX0} x2={PX1} y1={PY} y2={PY} stroke="#fff" strokeWidth={2} opacity={0.7} />
      {[-20, -40, -60].map((v) => <g key={v}><line x1={PX0} x2={PX1} y1={MY(v)} y2={MY(v)} stroke={W2} /><L x={PX0 - 16} y={MY(v) + 8} s={`−${-v}%`} a="end" size={22} c="rgba(255,255,255,0.5)" /></g>)}
      <L x={PX0 - 16} y={PY + 8} s="0" a="end" size={24} c="#fff" />
      {["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"].map((m, i) => <L key={i} x={MX(i + 0.5)} y={MY(-70) + 40} s={m} size={22} c="rgba(255,255,255,0.5)" />)}
      <L x={PX0} y={PY - 60} s="2022" a="start" size={34} c="#fff" />
    </g>
    {pd > 0 && <g><path d={`${pathOf(bp)} L${bh[0]},${PY} L${PX0},${PY} Z`} fill={NEG} fillOpacity={0.16} /><path d={smoothPath(bp)} fill="none" stroke={NEG} strokeWidth={4} /><circle cx={bh[0]} cy={bh[1]} r={8} fill="#fff" /></g>}
    <path d={pathOf(sl)} fill="none" stroke={POS} strokeWidth={5} opacity={top} />
    <g opacity={rp(t, ftx + 1.6, 0.5)}><Hero x={PX1 + 24} y={PY - 2} s={`+${SRC.years[3][1]}%`} size={60} a="start" c={POS} /></g>
    <g opacity={rp(t, lost, 0.5)}><Hero x={PX1 + 24} y={MY(SRC.btc2022) + 30} s={`−${-SRC.btc2022}%`} size={96} a="start" c={NEG} /></g>
    {crack > 0 && <g opacity={crack}>
      <path d={`M${fx},${PY + 16} l-14,44 l22,40 l-20,52 l26,48 l-18,60 l14,${lerp(0, 120, crack)}`} fill="none" stroke={NEG} strokeWidth={4} strokeLinejoin="bevel" />
      <circle cx={fx} cy={MY(-58)} r={22 + 30 * crack} fill="none" stroke={NEG} strokeWidth={2} opacity={1 - crack * 0.6} />
      <L x={fx - 24} y={PY - 70} s="Nov 2022" a="end" size={26} c={NEG} />
    </g>}
  </Svg>;
};

// ───────── Rarity: every year-sign sequence is a path in a binary tree of depth 8; only one is all "+" ─────────
const TRX0 = 230, TRX1 = 1500, TRYC = 530, TRH = 660;
const TNY = (d: number, k: number) => TRYC - TRH / 2 + ((k + 0.5) / 2 ** d) * TRH;
const TNX = (d: number) => TRX0 + (d / 8) * (TRX1 - TRX0);
const TREE = Array.from({ length: 8 }, (_, d) => { let up = "", dn = ""; for (let k = 0; k < 2 ** d; k++) { const x0 = TNX(d), y0 = TNY(d, k), x1 = TNX(d + 1); up += `M${x0},${y0} L${x1},${TNY(d + 1, 2 * k)} `; dn += `M${x0},${y0} L${x1},${TNY(d + 1, 2 * k + 1)} `; } return { up, dn }; });
export const SignTree: React.FC<{ t: number }> = ({ t }) => {
  const hp = rp(t, 2.2, 1.3, Easing.inOut(Easing.cubic)); const best: P2[] = Array.from({ length: 9 }, (_, d) => [TNX(d), TNY(d, 0)]);
  const bl = hp * 8; const cut = Math.floor(bl); const part: P2[] = best.slice(0, cut + 1); if (cut < 8) part.push([lerp(best[cut][0], best[cut + 1][0], bl - cut), lerp(best[cut][1], best[cut + 1][1], bl - cut)]);
  return <Svg>
    {TREE.map((lv, d) => { const e = rp(t, 0.1 + d * 0.22, 0.45); return <g key={d} opacity={e * (1 - hp * 0.45)}>
      <path d={lv.up} stroke={POS} strokeOpacity={0.5} strokeWidth={d < 4 ? 2 : 1} fill="none" />
      <path d={lv.dn} stroke={NEG} strokeOpacity={0.4} strokeWidth={d < 4 ? 2 : 1} fill="none" />
      <L x={(TNX(d) + TNX(d + 1)) / 2} y={TRYC - TRH / 2 - 44} s={YRS[d].replace(" YTD", "")} size={22} c="rgba(255,255,255,0.6)" />
    </g>; })}
    <circle cx={TRX0} cy={TRYC} r={10} fill="#fff" opacity={rp(t, 0)} />
    <path d={pathOf(part)} fill="none" stroke={POS} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" opacity={hp > 0 ? 1 : 0} />
    {best.slice(1, cut + 1).map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={11} fill={POS} /><path d={`M${x - 5},${y} L${x + 5},${y} M${x},${y - 5} L${x},${y + 5}`} stroke="#04090D" strokeWidth={2.5} /></g>)}
    <line x1={TRX1 + 8} x2={TRX1 + 8} y1={TRYC - TRH / 2} y2={TRYC + TRH / 2} stroke="#fff" strokeOpacity={0.35 * rp(t, 1.9)} strokeWidth={6} />
    <g opacity={rp(t, 3.3, 0.5)}><Hero x={TRX1 + 50} y={TNY(8, 0) + 40} s="1" size={110} a="start" c={POS} /><L x={TRX1 + 120} y={TNY(8, 0) + 34} s="of 256" a="start" size={36} c="#fff" /></g>
    <text x={TRX1 + 50} y={TRYC + 120} fill={C.peach} fontFamily={display} fontSize={56} fontWeight={300} opacity={rp(t, 1.8, 0.6)}>2<tspan dy={-26} fontSize={36}>8</tspan><tspan dy={26}> = 256</tspan></text>
  </Svg>;
};

// ───────── The shape: steep 2020–21, flat after — tangent lines and their angles ─────────
const YLin = (v: number) => 800 - ((v - 0.95) / 1.0) * 520;
const EQ_LIN: P2[] = EQUITY_PATH.map((v, i) => [XT(tOf(i)), YLin(v)]);
const tangent = (Ta: number, Tb: number, va: number, vb: number, ext: number) => { const xa = XT(Ta), xb = XT(Tb), ya = YLin(va), yb = YLin(vb); const ang = Math.atan2(yb - ya, xb - xa); const mx = (xa + xb) / 2, my = (ya + yb) / 2;
  return { ang, mx, my, x1: mx - Math.cos(ang) * ext, y1: my - Math.sin(ang) * ext, x2: mx + Math.cos(ang) * ext, y2: my + Math.sin(ang) * ext, xa, ya, xb, yb }; };
export const ShapeTangents: React.FC<{ t: number; steep: number; flat: number; rule: number }> = ({ t, steep, flat, rule }) => {
  const d = rp(t, 0.1, 1.5, Easing.inOut(Easing.cubic)); const p = upto(EQ_LIN, d);
  const A = tangent(2020, 2022, EQUITY_YE[1], EQUITY_YE[3], 330); const Bt = tangent(2022, T1, EQUITY_YE[3], EQUITY_YE[8], 520);
  const sa = rp(t, steep, 0.8), fa = rp(t, flat, 0.8), ru = rp(t, rule, 0.6);
  const seg = (Ta: number, Tb: number) => EQ_LIN.filter((_, i) => tOf(i) >= Ta - 1e-6 && tOf(i) <= Tb + 1e-6);
  const kx = XT(2022), ky = YLin(EQUITY_YE[3]);
  const dE = [1, 2, 3, 4, 5, 6, 7].map((s) => (EQUITY_YE[s + 1] - EQUITY_YE[s]) / (B[s + 1] - B[s]));
  const dMax = Math.max(...dE); const de = rp(t, flat + 0.9, 0.9);
  return <Svg>
    {[1, 1.25, 1.5, 1.75].map((v) => <g key={v}><line x1={X0} x2={X1} y1={YLin(v)} y2={YLin(v)} stroke={W2} /><L x={X0 - 18} y={YLin(v) + 9} s={`$${v.toFixed(2)}`} a="end" size={22} c="rgba(255,255,255,0.5)" /></g>)}
    <YearGrid o={0.8} />
    <path d={smoothPath(p)} fill="none" stroke="#fff" strokeWidth={4} opacity={1 - 0.5 * Math.max(sa, fa)} />
    {sa > 0 && <g opacity={sa}>
      <path d={smoothPath(upto(seg(2020, 2022), sa))} fill="none" stroke={POS} strokeWidth={8} strokeLinecap="round" />
      <line x1={A.x1} y1={A.y1} x2={lerp(A.x1, A.x2, sa)} y2={lerp(A.y1, A.y2, sa)} stroke={POS} strokeWidth={2.5} strokeDasharray="10 8" />
      <line x1={A.mx - 160} x2={A.mx + 160} y1={A.my} y2={A.my} stroke={W1} strokeDasharray="4 6" />
      <path d={arc(A.mx, A.my, 120, 0, A.ang * sa)} fill="none" stroke={POS} strokeWidth={3} />
      <L x={A.mx + 150} y={A.my - 40} s="θ" a="start" size={46} c={POS} /><L x={A.mx + 176} y={A.my - 28} s="1" a="start" size={28} c={POS} />
    </g>}
    {fa > 0 && <g opacity={fa}>
      <path d={smoothPath(upto(seg(2022, T1), fa))} fill="none" stroke={C.peach} strokeWidth={8} strokeLinecap="round" />
      <line x1={Bt.x1} y1={Bt.y1} x2={lerp(Bt.x1, Bt.x2, fa)} y2={lerp(Bt.y1, Bt.y2, fa)} stroke={C.peach} strokeWidth={2.5} strokeDasharray="10 8" />
      <line x1={Bt.mx - 220} x2={Bt.mx + 220} y1={Bt.my} y2={Bt.my} stroke={W1} strokeDasharray="4 6" />
      <path d={arc(Bt.mx, Bt.my, 200, 0, Bt.ang * fa)} fill="none" stroke={C.peach} strokeWidth={3} />
      <L x={Bt.mx + 220} y={Bt.my - 30} s="θ" a="start" size={46} c={C.peach} /><L x={Bt.mx + 246} y={Bt.my - 18} s="2" a="start" size={28} c={C.peach} />
    </g>}
    <g opacity={de}>
      {dE.map((v, j) => { const s = j + 1; const xa = XT(B[s]) + 6, xb = XT(B[s + 1]) - 6; const h = (v / dMax) * 110 * de; return <rect key={s} x={xa} y={250 - h} width={xb - xa} height={h} rx={3} fill={s <= 2 ? POS : C.peach} fillOpacity={0.55} />; })}
      <L x={X0 - 18} y={240} s="E′(t)" a="end" size={34} c="#fff" />
      <line x1={X0} x2={X1} y1={250} y2={250} stroke={W1} />
    </g>
    {ru > 0 && <g opacity={ru}>
      <circle cx={kx} cy={ky} r={16 + 26 * ru + 6 * Math.sin(t * 5)} fill="none" stroke="#fff" strokeWidth={3} />
      <circle cx={kx} cy={ky} r={9} fill="#fff" />
      <text x={X1 - 20} y={720} textAnchor="end" fill="#fff" fontFamily={display} fontWeight={300} fontSize={96}>θ<tspan dy={18} fontSize={52}>1</tspan><tspan dy={-18}> ≫ θ</tspan><tspan dy={18} fontSize={52}>2</tspan></text>
    </g>}
    <Arrow x1={kx - 10} y1={ky + 120} x2={kx} y2={ky + 24} c={LILAC} w={3} o={ru} />
  </Svg>;
};
