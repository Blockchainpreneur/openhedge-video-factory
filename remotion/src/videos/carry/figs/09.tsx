// 09_cash — positive ≠ better than cash: T-bills (pull to par), paired bars trade vs T-bill with ✓/✗, the 2022 / 2025 dumbbells,
// the 2026 YTD race, 4 of 6, the rent falling to 5.1 % vs the T-bill steps, Ethena's synthetic dollar, supply shift (more landlords → lower rent),
// the queue (L = λW), and the implicit OpenHedge CTA: crowding field → agent → 100 funds → filter → few convex payoffs.
import React from "react";
import { Easing } from "remotion";
import { C, POS, NEG, display } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, rng, GOLD, LILAC } from "../../gpt2/hooks";
import { Svg, L, Hero, Arrow, arc } from "../../gpt2/figs/A08";
import { SRC, FUNDING90 } from "../data";

const W1 = "rgba(255,255,255,0.35)", W2 = "rgba(255,255,255,0.14)";
const BK = Easing.bezier(0.34, 1.56, 0.64, 1);
type P2 = [number, number];
const pathOf = (p: P2[]) => p.map((q, i) => `${i ? "L" : "M"}${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ");
const upto = <T,>(a: T[], u: number) => a.slice(0, Math.max(2, Math.floor(a.length * c01(u))));
const TB = SRC.tbills; // [year, trade, tbill]
const pct = (v: number) => `${v.toFixed(1)}%`;

const Check: React.FC<{ x: number; y: number; e: number; ok: boolean; dim?: boolean; r?: number }> = ({ x, y, e, ok, dim, r = 24 }) => { if (e <= 0) return null; const k = Math.max(0, e);
  return <g transform={`translate(${x},${y}) scale(${k})`} opacity={dim ? 0.55 : 1}>
    <circle r={r} fill={dim ? "none" : ok ? POS : NEG} stroke={ok ? POS : NEG} strokeWidth={2.5} strokeDasharray={dim ? "4 5" : undefined} />
    {ok ? <path d={`M${-r * 0.42},${r * 0.02} L${-r * 0.1},${r * 0.32} L${r * 0.42},${-r * 0.3}`} fill="none" stroke={dim ? POS : "#04090D"} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      : <path d={`M${-r * 0.32},${-r * 0.32} L${r * 0.32},${r * 0.32} M${r * 0.32},${-r * 0.32} L${-r * 0.32},${r * 0.32}`} stroke={dim ? NEG : "#04090D"} strokeWidth={4} strokeLinecap="round" />}
  </g>; };

// ───────── 1 · positive every year ≠ better than doing nothing (the cut) ─────────
export const SignVsExcess: React.FC<{ t: number; cut: number; pos: number; floor: number }> = ({ t, cut, pos, floor }) => {
  const BX = (s: number) => 330 + s * 180, Y0 = 700, BS = 12;
  const cu = rp(t, cut, 1.0, Easing.inOut(Easing.cubic)); const fl = rp(t, floor, 1.0);
  const sx = lerp(180, 1720, cu);
  return <Svg>
    <line x1={200} x2={1700} y1={Y0} y2={Y0} stroke="#fff" strokeWidth={2} opacity={0.7} /><L x={185} y={Y0 + 9} s="0" a="end" size={28} c="#fff" />
    {SRC.years.map(([y, r], s) => { const e = rp(t, 0.05 + s * 0.08, 0.5, BK); return <g key={y}>
      <rect x={BX(s) - 50} y={Y0 - r * BS * e} width={100} height={Math.max(2, r * BS * e)} rx={4} fill={POS} fillOpacity={0.7} />
      <L x={BX(s)} y={Y0 + 44} s={y} size={22} c="rgba(255,255,255,0.6)" />
      <Check x={BX(s)} y={Y0 - Math.max(2, r * BS) - 36} e={rp(t, 0.4 + s * 0.08, 0.4, BK)} ok r={17} />
    </g>; })}
    {cu > 0 && cu < 1 && <g transform={`translate(${sx},${Y0 + 90})`}>
      <circle cx={-18} cy={18} r={11} fill="none" stroke={C.peach} strokeWidth={3} /><circle cx={-18} cy={-18} r={11} fill="none" stroke={C.peach} strokeWidth={3} />
      <path d={`M-8,12 L34,${-6 + 5 * Math.sin(t * 20)} M-8,-12 L34,${6 - 5 * Math.sin(t * 20)}`} stroke={C.peach} strokeWidth={3.5} strokeLinecap="round" />
    </g>}
    <line x1={180} x2={sx} y1={Y0 + 90} y2={Y0 + 90} stroke={C.peach} strokeWidth={2} strokeDasharray="10 8" opacity={cu > 0 ? 0.8 : 0} />
    {fl > 0 && TB.map(([y, , f], i) => { const s = i + 1; const yy = Y0 - f * BS * fl; return <path key={y} d={`M${BX(s) - 90},${yy} L${BX(s) + 90},${yy}`} stroke="#fff" strokeWidth={4} strokeDasharray="8 6" opacity={0.85} />; })}
    <g opacity={rp(t, pos, 0.5)}>
      <text x={320} y={250} fill={POS} fontFamily={display} fontWeight={300} fontSize={88}>r &gt; 0</text>
      <text x={600} y={250} fill="#fff" fontFamily={display} fontWeight={300} fontSize={88} opacity={0.8}>≠</text>
      <text x={720} y={250} fill={C.peach} fontFamily={display} fontWeight={300} fontSize={88}>r &gt; r<tspan dy={20} fontSize={54}>f</tspan></text>
    </g>
  </Svg>;
};

// ───────── 2 · doing nothing = T-bills: pull to par each quarter, wealth compounds ─────────
export const TBillStill: React.FC<{ t: number; interest: number }> = ({ t, interest }) => {
  const X0 = 760, X1 = 1720, Q = 12, rq = 0.03; const XQ = (q: number) => X0 + (q / Q) * (X1 - X0);
  const WY = (w: number) => 560 - ((w - 1) / (Math.pow(1 + rq, Q) - 1)) * 300; const PY = (p: number) => 820 - ((p - 1 / (1 + rq)) / (1 - 1 / (1 + rq))) * 150;
  const d = rp(t, 0.4, 2.8, Easing.linear); const qn = d * Q;
  const saw: P2[] = []; const wl: P2[] = [];
  for (let i = 0; i <= 240; i++) { const qq = (i / 240) * Q; if (qq > qn) break; const k = Math.floor(qq), u = qq - k; saw.push([XQ(qq), PY(1 / (1 + rq) ** (1 - u))]); wl.push([XQ(qq), WY((1 + rq) ** qq)]); if (u > 0.985) saw.push([XQ(qq), PY(1 / (1 + rq))]); }
  const it = rp(t, interest, 0.7);
  const tick = Math.floor(t * 4);
  return <Svg>
    <g transform="translate(400,500)">
      {Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * Math.PI * 2 - Math.PI / 2; const on = i <= (tick % 60); return <line key={i} x1={Math.cos(a) * 150} y1={Math.sin(a) * 150} x2={Math.cos(a) * (i % 5 ? 160 : 172)} y2={Math.sin(a) * (i % 5 ? 160 : 172)} stroke="#fff" strokeOpacity={on ? 0.75 : 0.2} strokeWidth={i % 5 ? 1.5 : 2.5} />; })}
      <circle r={110} fill={C.peach} fillOpacity={0.1} stroke={C.peach} strokeWidth={3} />
      <Hero x={0} y={30} s="$1" size={96} c={C.peach} />
    </g>
    <line x1={X0} x2={X1} y1={WY(1)} y2={WY(1)} stroke={W2} />
    <line x1={X0} x2={X1} y1={PY(1)} y2={PY(1)} stroke="#fff" strokeOpacity={0.5} strokeDasharray="4 6" />
    <L x={X1 + 14} y={PY(1) + 8} s="par" a="start" size={26} c="#fff" />
    {Array.from({ length: Q + 1 }, (_, q) => <line key={q} x1={XQ(q)} x2={XQ(q)} y1={PY(1 / (1 + rq)) + 10} y2={PY(1 / (1 + rq)) + 22} stroke={W1} />)}
    <L x={X0} y={PY(1 / (1 + rq)) + 54} s="3-month bills" a="start" size={24} c="rgba(255,255,255,0.6)" />
    <path d={pathOf(saw)} fill="none" stroke="#fff" strokeWidth={3} />
    <path d={smoothPath(wl)} fill="none" stroke={it > 0 ? POS : C.peach} strokeWidth={5} />
    {it > 0 && Array.from({ length: Math.min(Q, Math.floor(qn)) }, (_, q) => <circle key={q} cx={XQ(q + 1)} cy={WY((1 + rq) ** (q + 1))} r={7 * it} fill={POS} />)}
    <text x={X0} y={230} fill="#fff" fontFamily={display} fontWeight={300} fontSize={50} opacity={rp(t, 0.6)}>P = 1 / (1 + r<tspan dy={12} fontSize={32}>f</tspan><tspan dy={-12}>)</tspan><tspan dy={-22} fontSize={32}>T</tspan></text>
    <g opacity={it}><text x={X0} y={300} fill={POS} fontFamily={display} fontWeight={300} fontSize={50}>$1 · (1 + r<tspan dy={12} fontSize={32}>f</tspan><tspan dy={-12}>)</tspan><tspan dy={-22} fontSize={32}>t</tspan></text></g>
  </Svg>;
};

// ───────── 3 · 2020 and 2021: T-bills paid almost zero (lenses), the trade made 17.5 and 29.3 ─────────
export const PairsZoom: React.FC<{ t: number; tb: number; zero: number; won: number; v1: number; v2: number }> = ({ t, tb, zero, won, v1, v2 }) => {
  const cxs = [600, 1250], Y0 = 790, S = 17;
  const tbe = rp(t, tb, 0.5); const le = rp(t, zero, 0.7, BK);
  return <Svg>
    <defs>{cxs.map((_, i) => <clipPath key={i} id={`c09-lens${i}`}><circle cx={cxs[i] + 75 + 150} cy={560} r={105} /></clipPath>)}</defs>
    <line x1={340} x2={1640} y1={Y0} y2={Y0} stroke="#fff" strokeWidth={2} opacity={0.7} />
    {[0, 1].map((i) => { const [y, tr, f] = TB[i]; const g = rp(t, i ? v2 - 0.8 : v1 - 0.8, 1.0, BK); const cx = cxs[i]; const lx = cx + 225;
      return <g key={y}>
        <rect x={cx - 145} y={Y0 - tr * S} width={140} height={tr * S} fill="none" stroke={W1} strokeDasharray="5 7" opacity={rp(t, 0.2 + i * 0.3) * (g > 0 ? 0 : 1)} />
        <rect x={cx + 5} y={Y0 - 40} width={140} height={40} fill="none" stroke={W1} strokeDasharray="5 7" opacity={rp(t, 0.4 + i * 0.3) * (1 - tbe)} />
        <text x={cx + 75} y={Y0 - 60} textAnchor="middle" fill="rgba(255,255,255,0.6)" fontFamily={display} fontSize={34} fontWeight={300} opacity={rp(t, 0.6 + i * 0.3) * (1 - tbe)}>r<tspan dy={9} fontSize={22}>f</tspan><tspan dy={-9}> ?</tspan></text>
        {g > 0 && <rect x={cx - 145} y={Y0 - tr * S * g} width={140} height={tr * S * g} rx={5} fill={POS} fillOpacity={0.85} />}
        <L x={cx - 75} y={Y0 - tr * S - 22} s={`+${pct(tr)}`} size={52} c={POS} o={c01(g)} w={300} />
        <rect x={cx + 5} y={Y0 - Math.max(2, f * S) * tbe} width={140} height={Math.max(2, f * S) * tbe} fill="#fff" fillOpacity={0.9} />
        <L x={cx + 75} y={Y0 + 50} s="T-bill" size={24} c="#fff" o={tbe} />
        <L x={cx - 75} y={Y0 + 50} s="trade" size={24} c={POS} o={rp(t, won)} />
        <L x={cx} y={Y0 + 100} s={y} size={34} c="#fff" />
        {le > 0 && <g opacity={c01(le)}>
          <line x1={cx + 75} y1={Y0 - 6} x2={lx - 70} y2={560 + 78} stroke="#fff" strokeOpacity={0.5} strokeDasharray="3 5" />
          <g clipPath={`url(#c09-lens${i})`}>
            <circle cx={lx} cy={560} r={105} fill="#04090D" fillOpacity={0.6} />
            {[0.1, 0.2, 0.3, 0.4, 0.5].map((v) => <line key={v} x1={lx - 105} x2={lx + 105} y1={650 - v * 400} y2={650 - v * 400} stroke={W2} />)}
            <rect x={lx - 40} y={650 - f * 400 * c01(le)} width={80} height={f * 400 * c01(le)} fill="#fff" />
            <line x1={lx - 105} x2={lx + 105} y1={650} y2={650} stroke="#fff" strokeWidth={2} />
          </g>
          <circle cx={lx} cy={560} r={105} fill="none" stroke="#fff" strokeWidth={3} />
          <line x1={lx + 74} y1={560 + 74} x2={lx + 110} y2={560 + 110} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
          <L x={lx} y={420} s={pct(f)} size={44} c="#fff" w={300} />
        </g>}
        <Check x={cx} y={Y0 - tr * S - 110} e={rp(t, i ? v2 + 0.3 : v1 + 0.3, 0.5, BK)} ok r={30} />
      </g>; })}
    <L x={340} y={Y0 + 9} s="0" a="end" size={26} c="#fff" />
  </Svg>;
};

// ───────── 4 · paired bars, trade vs T-bill, ✓ / ✗ per year (2026 YTD dashed: not a full year) ─────────
const PX = (i: number) => 330 + i * 210, PY0 = 700, PS = 14;
export const PairChart: React.FC<{ t: number; show: number[]; mark: number[]; hl?: { s: number; at: number; col?: string }[]; children?: React.ReactNode }> = ({ t, show, mark, hl = [], children }) =>
  <Svg>
    <line x1={200} x2={1740} y1={PY0} y2={PY0} stroke="#fff" strokeWidth={2} opacity={0.7} /><L x={185} y={PY0 + 9} s="0" a="end" size={26} c="#fff" />
    {[10, 20, 30].map((v) => <g key={v}><line x1={200} x2={1740} y1={PY0 - v * PS} y2={PY0 - v * PS} stroke={W2} /><L x={185} y={PY0 - v * PS + 8} s={`${v}%`} a="end" size={22} c="rgba(255,255,255,0.5)" /></g>)}
    {TB.map(([y, tr, f], i) => { const g = show[i] < 0 ? 1 : rp(t, show[i], 0.9, BK); const ytd = i === 6; const cx = PX(i); const ok = tr > f;
      const h = hl.filter((x) => x.s === i).reduce((a, x) => Math.max(a, rp(t, x.at, 0.4)), 0); const hc = hl.find((x) => x.s === i)?.col ?? "#fff";
      return <g key={y}>
        {h > 0 && <g opacity={h}><line x1={cx - 80} x2={cx + 80} y1={PY0 + 62} y2={PY0 + 62} stroke={hc} strokeWidth={4} strokeLinecap="round" /><circle cx={cx} cy={PY0 + 100} r={38 + 4 * Math.sin(t * 6)} fill="none" stroke={hc} strokeWidth={2.5} /></g>}
        <rect x={cx - 76} y={PY0 - tr * PS} width={72} height={tr * PS} fill="none" stroke={W1} strokeDasharray="5 6" opacity={g > 0 ? 0 : 0.5} />
        <rect x={cx + 4} y={PY0 - f * PS} width={72} height={f * PS} fill="none" stroke={W1} strokeDasharray="5 6" opacity={g > 0 ? 0 : 0.5} />
        {g > 0 && <g>
          <rect x={cx - 76} y={PY0 - Math.max(2, tr * PS * g)} width={72} height={Math.max(2, tr * PS * g)} rx={4} fill={POS} fillOpacity={ytd ? 0.35 : 0.85} stroke={ytd ? POS : "none"} strokeDasharray="5 5" />
          <rect x={cx + 4} y={PY0 - Math.max(2, f * PS * g)} width={72} height={Math.max(2, f * PS * g)} rx={4} fill="#fff" fillOpacity={ytd ? 0.35 : 0.85} stroke={ytd ? "#fff" : "none"} strokeDasharray="5 5" />
          <L x={cx - 40} y={PY0 - tr * PS - 14} s={`${tr.toFixed(1)}`} size={26} c={POS} o={c01(g)} />
          <L x={cx + 40} y={PY0 - f * PS - 14} s={`${f.toFixed(1)}`} size={26} c="#fff" o={c01(g)} />
        </g>}
        <L x={cx} y={PY0 + 44} s={y} size={24} c={ytd ? "rgba(255,255,255,0.5)" : "#fff"} />
        <Check x={cx} y={PY0 + 100} e={mark[i] < 0 ? 1 : rp(t, mark[i], 0.5, BK)} ok={ok} dim={ytd} r={26} />
      </g>; })}
    <g transform="translate(1520,150)"><rect x={0} y={-14} width={26} height={26} rx={4} fill={POS} /><L x={36} y={8} s="trade" a="start" size={24} c={POS} />
      <rect x={130} y={-14} width={26} height={26} rx={4} fill="#fff" /><L x={166} y={8} s="T-bill" a="start" size={24} c="#fff" /></g>
    {children}
  </Svg>;

// ───────── 5 · dumbbells: 2022 (2.0 vs 1.2) and 2025 (4.1 vs 3.4) — the trade lost to cash ─────────
export const Dumbbell: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  // b = [tb22, tr22, x22, row25, tb25, tr25, x25]
  const SX = (v: number) => 380 + v * 250, rows = [{ i: 2, y: 380, at: 0, tb: b[0], tr: b[1], x: b[2] }, { i: 5, y: 660, at: b[3], tb: b[4], tr: b[5], x: b[6] }];
  return <Svg>
    {[0, 1, 2, 3, 4, 5].map((v) => <g key={v}><line x1={SX(v)} x2={SX(v)} y1={250} y2={800} stroke={W2} /><L x={SX(v)} y={840} s={`${v}%`} size={24} c="rgba(255,255,255,0.55)" /></g>)}
    {rows.map((r) => { const e = rp(t, r.at, 0.5); if (e <= 0) return null; const [y, tr, f] = TB[r.i]; const te = rp(t, r.tb, 0.7, BK), re = rp(t, r.tr, 0.7, BK), xe = rp(t, r.x, 0.5, BK);
      const fy = lerp(r.y - 160, r.y, c01(te)), ty = lerp(r.y - 160, r.y, c01(re));
      return <g key={y} opacity={e}>
        <line x1={SX(0)} x2={SX(5)} y1={r.y} y2={r.y} stroke={W1} />
        <L x={SX(0) - 40} y={r.y + 12} s={y} a="end" size={40} c="#fff" w={300} />
        {te > 0 && <g opacity={c01(te)}><rect x={SX(0)} y={r.y - 70} width={SX(f) - SX(0)} height={140} fill={NEG} fillOpacity={0.08} /><line x1={SX(f)} x2={SX(f)} y1={r.y - 24} y2={r.y + 90} stroke="#fff" strokeWidth={2} strokeDasharray="6 6" /><L x={SX(f) + 12} y={r.y + 84} s="cash line" a="start" size={22} c="rgba(255,255,255,0.6)" /></g>}
        {te > 0 && re > 0.6 && <g><line x1={SX(tr)} x2={SX(f)} y1={r.y} y2={r.y} stroke={NEG} strokeWidth={10} strokeLinecap="round" opacity={c01(re)} />
          <Arrow x1={SX(f) - 10} y1={r.y + 46} x2={SX(tr) + 6} y2={r.y + 46} c={NEG} w={3} h={16} o={c01(xe)} /></g>}
        {te > 0 && <g><circle cx={SX(f)} cy={fy} r={22} fill="#fff" opacity={c01(te)} /><L x={SX(f)} y={fy - 40} s={`T-bill ${pct(f)}`} size={32} c="#fff" o={c01(te)} /></g>}
        {re > 0 && <g><circle cx={SX(tr)} cy={ty} r={22} fill={POS} opacity={c01(re)} /><L x={SX(tr)} y={ty - 40} s={`trade ${pct(tr)}`} size={32} c={POS} o={c01(re)} /></g>}
        <Check x={SX(5) + 140} y={r.y} e={xe} ok={false} r={36} />
        <text x={(SX(tr) + SX(f)) / 2} y={r.y + 100} textAnchor="middle" fill={NEG} fontFamily={display} fontWeight={300} fontSize={36} opacity={c01(xe)}>r &lt; r<tspan dy={9} fontSize={24}>f</tspan></text>
      </g>; })}
  </Svg>;
};

// ───────── 6 · 2026 so far: two spirals race on the year clock — 1.2 vs 3.7 ─────────
export const YTDRace: React.FC<{ t: number; tb: number }> = ({ t, tb }) => {
  const CX = 760, CY = 490, R = 330, frac = 291 / 365; const [, tr, f] = TB[6];
  const A = (u: number) => -Math.PI / 2 + u * frac * 2 * Math.PI;
  const spiral = (val: number, prog: number) => Array.from({ length: 121 }, (_, i) => { const u = (i / 120) * prog; const r = 120 + u * val * 52; return [CX + Math.cos(A(u)) * r, CY + Math.sin(A(u)) * r] as P2; });
  const p1 = rp(t, 0.15, 1.6, Easing.inOut(Easing.cubic)), p2 = rp(t, tb, 1.6, Easing.inOut(Easing.cubic)); const xe = rp(t, tb + 1.9, 0.5, BK);
  const e1 = spiral(tr, p1), e2 = spiral(f, p2);
  return <Svg>
    {Array.from({ length: 365 }, (_, d) => { if (d % 2) return null; const a = -Math.PI / 2 + (d / 365) * 2 * Math.PI; const inY = d <= 291; return <line key={d} x1={CX + Math.cos(a) * R} y1={CY + Math.sin(a) * R} x2={CX + Math.cos(a) * (R + (d % 30 < 2 ? 22 : 10))} y2={CY + Math.sin(a) * (R + (d % 30 < 2 ? 22 : 10))} stroke="#fff" strokeOpacity={inY ? 0.55 : 0.15} />; })}
    <path d={arc(CX, CY, R - 14, -Math.PI / 2 + frac * 2 * Math.PI, 1.5 * Math.PI)} fill="none" stroke="#fff" strokeOpacity={0.3} strokeDasharray="4 8" strokeWidth={2} />
    {["Jan", "Apr", "Jul", "Oct"].map((m, k) => { const a = -Math.PI / 2 + (k / 4) * 2 * Math.PI; return <L key={m} x={CX + Math.cos(a) * (R + 56)} y={CY + Math.sin(a) * (R + 56) + 9} s={m} size={24} c="rgba(255,255,255,0.6)" />; })}
    <L x={CX + Math.cos(A(1)) * (R + 40) - 10} y={CY + Math.sin(A(1)) * (R + 40) - 26} s="18 Oct" a="end" size={24} c={C.peach} />
    <circle cx={CX} cy={CY} r={120} fill="none" stroke={W1} strokeDasharray="3 6" />
    <path d={smoothPath(e1)} fill="none" stroke={POS} strokeWidth={6} strokeLinecap="round" />
    {p2 > 0 && <path d={smoothPath(e2)} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" />}
    <circle cx={e1[120][0]} cy={e1[120][1]} r={10} fill={POS} />
    {p2 > 0 && <circle cx={e2[120][0]} cy={e2[120][1]} r={10} fill="#fff" />}
    <Hero x={CX} y={CY + 30} s="2026" size={80} c="#fff" />
    <L x={CX} y={CY + 70} s="so far" size={26} c={C.text2} />
    <g transform="translate(1300,0)">
      <g opacity={rp(t, 0.6)}><Hero x={0} y={420} s={`+${pct(tr)}`} size={110} a="start" c={POS} /><L x={6} y={460} s="trade" a="start" size={28} c={POS} /></g>
      <g opacity={rp(t, tb + 1.2)}><Hero x={0} y={640} s={pct(f)} size={110} a="start" c="#fff" /><L x={6} y={680} s="T-bill" a="start" size={28} c="#fff" /></g>
      <Check x={360} y={530} e={xe} ok={false} dim r={34} />
    </g>
  </Svg>;
};

// ───────── 7 · the rent is falling: FUNDING90 vs the T-bill steps, 5.1 % now ─────────
const FT0 = 2020, FT1 = 2026.8, FX0 = 200, FX1 = 1620;
const FX = (T: number) => FX0 + ((T - FT0) / (FT1 - FT0)) * (FX1 - FX0);
const FY = (v: number) => 820 - ((v + 2) / 84) * 560;
const FPTS: P2[] = FUNDING90.map((v, i) => [FX(lerp(FT0, FT1, i / (FUNDING90.length - 1))), FY(v)]);
const ARG = FUNDING90.indexOf(Math.max(...FUNDING90));
export const RentFalling: React.FC<{ t: number; secret: number; funds: number }> = ({ t, secret, funds }) => {
  const d = rp(t, 0.1, 1.5, Easing.inOut(Easing.cubic)); const p = upto(FPTS, d); const h = p[p.length - 1];
  const tbo = rp(t, 0.5, 1.0); const en = rp(t, secret, 1.0); const fu = rp(t, funds, 1.2);
  const env: P2[] = Array.from({ length: 60 }, (_, i) => { const T = lerp(2021.15, FT1, i / 59); return [FX(T), FY(SRC.maniaPeakApr * Math.exp(-(T - 2021.15) * 0.62))]; });
  const q = rng(5151); const nodes = Array.from({ length: 46 }, () => [lerp(FX(2024), FX(FT1), q()), lerp(FY(14), FY(2), q()), q()] as [number, number, number]);
  const [ax, ay] = FPTS[ARG]; const [ex, ey] = FPTS[FPTS.length - 1];
  return <Svg>
    {[0, 20, 40, 60, 80].map((v) => <g key={v}><line x1={FX0} x2={FX1} y1={FY(v)} y2={FY(v)} stroke={v === 0 ? W1 : W2} /><L x={FX0 - 16} y={FY(v) + 8} s={`${v}%`} a="end" size={22} c="rgba(255,255,255,0.55)" /></g>)}
    {[2020, 2021, 2022, 2023, 2024, 2025, 2026].map((y) => <L key={y} x={FX(Math.min(y + 0.5, (y + FT1) / 2))} y={FY(0) + 50} s={String(y)} size={22} c="rgba(255,255,255,0.55)" />)}
    <path d={`${pathOf(p)} L${h[0]},${FY(0)} L${FX0},${FY(0)} Z`} fill={GOLD} fillOpacity={0.12} />
    <path d={smoothPath(p)} fill="none" stroke={GOLD} strokeWidth={4} />
    <g opacity={tbo}>{TB.map(([y, , f], i) => { const a = FT0 + i, b = Math.min(FT1, a + 1); const nx = i < 6 ? FY(TB[i + 1][2]) : null;
      return <g key={y}><line x1={FX(a)} x2={lerp(FX(a), FX(b), tbo)} y1={FY(f)} y2={FY(f)} stroke="#fff" strokeWidth={4} />{nx !== null && <line x1={FX(b)} x2={FX(b)} y1={FY(f)} y2={nx} stroke="#fff" strokeWidth={2} opacity={0.6} />}</g>; })}
      <L x={FX1 + 14} y={FY(TB[6][2]) + 34} s="T-bill" a="start" size={28} c="#fff" /></g>
    <L x={ax + 20} y={ay + 6} s={`${SRC.maniaPeakApr}%`} a="start" size={34} c={GOLD} o={rp(t, 0.9)} />
    {en > 0 && <path d={smoothPath(upto(env, en))} fill="none" stroke={NEG} strokeWidth={3} strokeDasharray="10 8" />}
    <text x={1060} y={300} fill={NEG} fontFamily={display} fontWeight={300} fontSize={50} opacity={en}>∝ e<tspan dy={-22} fontSize={32}>−λt</tspan></text>
    {fu > 0 && nodes.map(([x, y, s], i) => { const e = rp(t, funds + s * 0.9, 0.6, BK); return <circle key={i} cx={lerp(1860, x, c01(e))} cy={lerp(y - 220, y, c01(e))} r={7} fill={C.peach} opacity={0.8 * c01(e)} />; })}
    <g opacity={rp(t, 1.6, 0.5)}>
      <circle cx={ex} cy={ey} r={12} fill={GOLD} stroke="#fff" strokeWidth={3} />
      <Hero x={ex + 24} y={ey - 60} s={`${SRC.rentNow90}%`} size={84} a="start" c={GOLD} />
      <L x={ex + 28} y={ey - 22} s="now" a="start" size={28} c={C.text2} />
    </g>
  </Svg>;
};

// ───────── 8 · Ethena: +1 spot − 1 perp = a dollar that earns the funding ─────────
export const EthenaDollar: React.FC<{ t: number; eth: number }> = ({ t, eth }) => {
  const a = rp(t, 0.1, 0.7, BK), b = rp(t, 0.6, 0.7, BK), eq = rp(t, 1.2, 0.6), coin = rp(t, eth, 0.8, BK);
  const ph = (t * 0.8) % 1;
  return <Svg>
    <line x1={380} x2={900} y1={560} y2={560} stroke={W1} strokeDasharray="4 8" />
    <Arrow x1={540} y1={560} x2={540} y2={560 - 230 * c01(a)} c={POS} w={8} h={34} o={c01(a)} />
    <L x={540} y={260} s="+1 spot" size={36} c={POS} o={c01(a)} />
    <Arrow x1={740} y1={560} x2={740} y2={560 + 230 * c01(b)} c={NEG} w={8} h={34} o={c01(b)} />
    <L x={740} y={850} s="−1 perp" size={36} c={NEG} o={c01(b)} />
    <text x={1000} y={590} textAnchor="middle" fill="#fff" fontFamily={display} fontWeight={300} fontSize={110} opacity={eq}>=</text>
    <g transform={`translate(1330,560) scale(${0.5 + 0.5 * Math.max(0, coin)})`} opacity={c01(coin)}>
      <circle r={180} fill={C.peach} fillOpacity={0.1} stroke={C.peach} strokeWidth={4} />
      {Array.from({ length: 36 }, (_, i) => { const an = (i / 36) * Math.PI * 2 + t * 0.4; return <line key={i} x1={Math.cos(an) * 192} y1={Math.sin(an) * 192} x2={Math.cos(an) * 206} y2={Math.sin(an) * 206} stroke={C.peach} strokeOpacity={0.6} strokeWidth={2} />; })}
      <Hero x={0} y={45} s="$1" size={150} c="#fff" />
    </g>
    {coin > 0.5 && [0, 1, 2, 3].map((k) => { const u = (ph + k / 4) % 1; return <circle key={k} cx={1330 + Math.sin(k * 2.1) * 40} cy={lerp(140, 360, u)} r={9} fill={GOLD} opacity={Math.sin(u * Math.PI)} />; })}
    <L x={1330} y={130} s="+ funding" size={32} c={GOLD} o={rp(t, eth + 0.7)} />
    <text x={540} y={150} fill="#fff" fontFamily={display} fontWeight={300} fontSize={52} opacity={eq}>Δ = +1 − 1 = 0</text>
  </Svg>;
};

// ───────── 9 · more landlords → supply shifts right → the rent falls; the gamblers (demand) are still there ─────────
const DYf = (x: number) => 300 + 470 * Math.pow(c01((x - 480) / 980), 0.75);
const SYf = (x: number, off: number) => 770 - 520 * Math.pow(c01((x - 440 - off) / 700), 0.85);
const eqOf = (off: number) => { let lo = Math.max(480, 440 + off), hi = Math.min(1460, 1140 + off); for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (DYf(m) - SYf(m, off) < 0) lo = m; else hi = m; } return [lo, DYf(lo)] as P2; };
export const SupplyShift: React.FC<{ t: number; shift: number; falls: number; still: number; paying: number }> = ({ t, shift, falls, still, paying }) => {
  const OX = 380, OY = 820; const off = lerp(0, 360, rp(t, shift, 1.4, Easing.inOut(Easing.cubic)));
  const Dp: P2[] = Array.from({ length: 60 }, (_, i) => { const x = lerp(480, 1460, i / 59); return [x, DYf(x)]; });
  const Sp = (o: number): P2[] => Array.from({ length: 60 }, (_, i) => { const x = lerp(440 + o, 1140 + o, i / 59); return [x, SYf(x, o)]; });
  const e0 = eqOf(0), e = eqOf(off); const dr = rp(t, 0.1, 0.9); const fa = rp(t, falls, 0.6); const st = rp(t, still, 0.5); const glow = st * (0.5 + 0.5 * Math.sin((t - still) * 6));
  const pay = rp(t, paying, 0.5); const ph = (t * 0.5) % 1;
  return <Svg>
    <line x1={OX} x2={1700} y1={OY} y2={OY} stroke="#fff" strokeWidth={2} opacity={0.7} /><line x1={OX} x2={OX} y1={OY} y2={220} stroke="#fff" strokeWidth={2} opacity={0.7} />
    <L x={1700} y={OY + 44} s="capital" a="end" size={28} c={C.text2} /><L x={OX - 16} y={232} s="rent" a="end" size={30} c={GOLD} />
    <path d={smoothPath(upto(Dp, dr))} fill="none" stroke="#fff" strokeWidth={5 + 4 * glow} opacity={0.9} />
    <L x={1480} y={DYf(1460) + 8} s="gamblers · D" a="start" size={28} c="#fff" o={dr} />
    {off > 1 && [0.33, 0.66].map((k) => <path key={k} d={smoothPath(Sp(off * k))} fill="none" stroke={C.peach} strokeWidth={2} opacity={0.3} strokeDasharray="4 8" />)}
    {off > 1 && <path d={smoothPath(Sp(0))} fill="none" stroke={C.peach} strokeWidth={2.5} opacity={0.35} />}
    <path d={smoothPath(upto(Sp(off), dr))} fill="none" stroke={C.peach} strokeWidth={5} />
    <L x={1140 + off + 10} y={SYf(1140 + off, off) - 8} s={off > 1 ? "landlords · S′" : "landlords · S"} a="start" size={28} c={C.peach} o={dr} />
    {off > 1 && <Arrow x1={900} y1={250} x2={900 + off * 0.8} y2={250} c={C.peach} w={3} h={18} />}
    <line x1={OX} x2={e[0]} y1={e[1]} y2={e[1]} stroke={GOLD} strokeWidth={2.5} strokeDasharray="8 6" opacity={dr} />
    {off > 1 && <line x1={OX} x2={e0[0]} y1={e0[1]} y2={e0[1]} stroke={GOLD} strokeWidth={1.5} strokeDasharray="4 8" opacity={0.4} />}
    <rect x={OX - 10} y={e[1]} width={20} height={OY - e[1]} fill={GOLD} fillOpacity={0.5} opacity={dr} />
    <circle cx={e[0]} cy={e[1]} r={13} fill="#fff" opacity={dr} />
    <text x={OX - 26} y={e[1] + 14} textAnchor="end" fill={GOLD} fontFamily={display} fontWeight={300} fontSize={44} opacity={dr}>r*</text>
    <g opacity={fa}><Arrow x1={OX + 60} y1={e0[1]} x2={OX + 60} y2={e[1] - 4} c={NEG} w={4} h={20} /><L x={OX + 84} y={(e0[1] + e[1]) / 2 + 12} s="↓" a="start" size={44} c={NEG} /></g>
    {pay > 0 && [0, 1, 2, 3, 4, 5].map((k) => { const u = (ph + k / 6) % 1; const x = lerp(520, 1400, u); return <circle key={k} cx={x} cy={DYf(x) - 16} r={8} fill={GOLD} opacity={pay * Math.sin(u * Math.PI)} />; })}
  </Svg>;
};

// ───────── 10 · a longer line of landlords: queue, L = λW ─────────
const QPATH = (() => { const pts: P2[] = []; const rows = [300, 420, 540, 660, 780]; rows.forEach((y, r) => { for (let k = 0; k <= 40; k++) { const u = k / 40; pts.push([r % 2 ? lerp(300, 1480, u) : lerp(1480, 300, u), y]); } if (r < rows.length - 1) { for (let k = 1; k < 8; k++) { const a = (k / 8) * Math.PI; const xx = r % 2 ? 1480 + Math.sin(a) * 60 : 300 - Math.sin(a) * 60; pts.push([xx, y + 60 - Math.cos(a) * 60]); } } }); return pts; })();
const QLEN = (() => { const l = [0]; for (let i = 1; i < QPATH.length; i++) l.push(l[i - 1] + Math.hypot(QPATH[i][0] - QPATH[i - 1][0], QPATH[i][1] - QPATH[i - 1][1])); return l; })();
const qAt = (s: number): P2 => { const L0 = QLEN[QLEN.length - 1]; const ss = Math.max(0, Math.min(L0, s)); let i = 1; while (i < QLEN.length - 1 && QLEN[i] < ss) i++; const u = (ss - QLEN[i - 1]) / Math.max(1e-6, QLEN[i] - QLEN[i - 1]); return [lerp(QPATH[i - 1][0], QPATH[i][0], u), lerp(QPATH[i - 1][1], QPATH[i][1], u)]; };
export const queueDots = (n: number, shift: number) => Array.from({ length: n }, (_, k) => qAt(40 + k * 52 - shift));
export const Queue: React.FC<{ t: number; ll: number; collect: number }> = ({ t, ll, collect }) => {
  const n = Math.round(lerp(18, 96, rp(t, ll, 1.2))); const shift = ((t * 26) % 52); const flash = rp(t, collect, 0.3) * (1 - rp(t, collect + 0.5, 0.4));
  const dots = queueDots(n, shift);
  return <Svg>
    <path d={pathOf(QPATH)} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={30} strokeLinejoin="round" strokeLinecap="round" />
    <g transform="translate(1640,300)"><circle r={46} fill={GOLD} fillOpacity={0.2} stroke={GOLD} strokeWidth={3} /><L x={0} y={12} s="$" size={40} c={GOLD} />
      {[0, 1, 2].map((k) => { const u = ((t * 1.2) + k / 3) % 1; return <circle key={k} cx={-lerp(50, 120, u)} cy={0} r={6} fill={GOLD} opacity={1 - u} />; })}</g>
    {dots.map(([x, y], k) => <circle key={k} cx={x} cy={y} r={k === 0 ? 15 + 8 * flash : 12} fill={k === 0 && flash > 0 ? GOLD : C.peach} opacity={k === 0 ? 1 : 0.85 - (k / 120)} />)}
    <text x={300} y={210} fill="#fff" fontFamily={display} fontWeight={300} fontSize={64} opacity={rp(t, 0.3)}>L = λW</text>
    <L x={1640} y={390} s="rent" size={28} c={GOLD} />
  </Svg>;
};

// ───────── 11 · OpenHedge (implicit): the queue becomes a crowding field; the agent reads where money crowds ─────────
const CL = [[620, 420, 1], [860, 640, 0.8], [520, 700, 0.6]] as const;
const CROWD = (() => { const q = rng(6601); return Array.from({ length: 96 }, (_, k) => { const c = CL[k % 3]; const a = q() * Math.PI * 2, r = Math.sqrt(q()) * 120 * (0.7 + c[2] * 0.5); return [c[0] + Math.cos(a) * r * 1.3, c[1] + Math.sin(a) * r * 0.8] as P2; }); })();
export const OHCrowd: React.FC<{ t: number; crowd: number; edge: number; agent: number }> = ({ t, crowd, edge, agent }) => {
  const m = rp(t, 0.1, 1.3, Easing.inOut(Easing.cubic)); const from = queueDots(96, 0);
  const co = rp(t, crowd, 0.8), ed = rp(t, edge, 0.7), ag = rp(t, agent, 0.8, BK);
  const AX = 1380, AY = 470; const sweep = t * 1.6;
  return <Svg>
    <defs>{CL.map((c, i) => <radialGradient key={i} id={`c09-cr${i}`} cx="50%" cy="50%" r="50%"><stop offset="0" stopColor={NEG} stopOpacity={0.35} /><stop offset="1" stopColor={NEG} stopOpacity={0} /></radialGradient>)}</defs>
    {CL.map((c, i) => <g key={i} opacity={co}>
      <ellipse cx={c[0]} cy={c[1]} rx={230 * (0.7 + c[2] * 0.5)} ry={150 * (0.7 + c[2] * 0.5)} fill={`url(#c09-cr${i})`} />
      {[0.45, 0.75, 1.05].map((s) => <ellipse key={s} cx={c[0]} cy={c[1]} rx={160 * s * (0.7 + c[2] * 0.5) * co} ry={100 * s * (0.7 + c[2] * 0.5) * co} fill="none" stroke={NEG} strokeOpacity={0.5} strokeWidth={1.5} />)}
    </g>)}
    {CROWD.map((p, k) => { const [x, y] = [lerp(from[k][0], p[0], m), lerp(from[k][1], p[1], m)]; return <circle key={k} cx={x} cy={y} r={8} fill={C.peach} opacity={0.85} />; })}
    <L x={620} y={250} s="crowded" size={30} c={NEG} o={co} />
    <g opacity={ed}><Arrow x1={980} y1={470} x2={lerp(980, AX - 70, ed)} y2={470} c={POS} w={4} h={22} dash="10 8" /><L x={1160} y={440} s="edge" size={32} c={POS} /></g>
    {ag > 0 && <g opacity={c01(ag)}>
      {CL.map((c, i) => <line key={i} x1={AX} y1={AY} x2={c[0]} y2={c[1]} stroke={C.peach} strokeOpacity={0.35} strokeDasharray="3 7" />)}
      <path d={`M${AX},${AY} L${AX + Math.cos(sweep) * 220},${AY + Math.sin(sweep) * 220} A220 220 0 0 0 ${AX + Math.cos(sweep - 0.5) * 220},${AY + Math.sin(sweep - 0.5) * 220} Z`} fill={C.peach} fillOpacity={0.12} />
      {[90, 160, 220].map((r) => <circle key={r} cx={AX} cy={AY} r={r * Math.max(0, ag)} fill="none" stroke={C.peach} strokeOpacity={0.35} />)}
      <circle cx={AX} cy={AY} r={46} fill="#04090D" fillOpacity={0.6} stroke={C.peach} strokeWidth={4} />
      <circle cx={AX} cy={AY} r={14} fill={C.peach} />
    </g>}
  </Svg>;
};

// ───────── 12 · the agent: top 100 funds → filter out the noise → a few asymmetric (convex) positions, hard rules on top ─────────
const FUNDS = (() => { const q = rng(1001); return Array.from({ length: 100 }, (_, i) => ({ a: (i / 100) * Math.PI * 2 - Math.PI / 2, len: 14 + q() * 40, keep: [7, 23, 41, 58, 76, 92].includes(i), s: q() })); })();
export const OHAgent: React.FC<{ t: number; funds: number; filt: number; noise: number; asym: number; hard: number }> = ({ t, funds, filt, noise, asym, hard }) => {
  const RCX = 420, RCY = 480, R = 220; const nd = rp(t, 0.1, funds + 0.6, Easing.linear); const fl = rp(t, filt, 0.6); const nz = rp(t, noise, 0.8); const as = rp(t, asym, 1.0, Easing.inOut(Easing.cubic)); const hd = rp(t, hard, 0.7, BK);
  const FX0 = 830, FX1 = 1100; const funnel = `M${FX0},250 C${FX0 + 150},250 ${FX1 - 80},440 ${FX1},460 L${FX1},500 C${FX1 - 80},520 ${FX0 + 150},710 ${FX0},710`;
  const PX0 = 1240, PX1 = 1760, PYb = 660; const pay = (u: number) => { const x = lerp(-1, 1, u); return PYb + 20 - (Math.log1p(Math.exp(x * 7)) - Math.log1p(Math.exp(-7))) * 48; };
  const payP: P2[] = Array.from({ length: 81 }, (_, i) => [lerp(PX0, PX1, i / 80), pay(i / 80)]);
  const parts = fl > 0 ? FUNDS.map((f, i) => { const u = ((t - filt) * 0.55 + f.s) % 1; const sx = RCX + Math.cos(f.a) * (R + f.len), sy = RCY + Math.sin(f.a) * (R + f.len); const pass = f.keep;
    const x = lerp(sx, pass ? FX1 + 120 : lerp(FX0, FX1 - 60, f.s), u), y = lerp(sy, pass ? 480 : lerp(250, 710, f.s), u); return { x, y, o: pass ? 1 : 1 - u, pass, i }; }) : [];
  return <Svg>
    {FUNDS.map((f, i) => { const on = i / 100 <= nd; if (!on) return null; const x = RCX + Math.cos(f.a) * R, y = RCY + Math.sin(f.a) * R; const dim = !f.keep ? 1 - nz * 0.75 : 1;
      return <g key={i} opacity={dim}><line x1={x} y1={y} x2={RCX + Math.cos(f.a) * (R + f.len)} y2={RCY + Math.sin(f.a) * (R + f.len)} stroke={f.keep && nz > 0 ? POS : "#fff"} strokeOpacity={0.6} strokeWidth={2} />
        <circle cx={x} cy={y} r={f.keep && nz > 0 ? 9 : 6} fill={f.keep && nz > 0 ? POS : C.peach} /></g>; })}
    <Hero x={RCX} y={RCY + 40} s={String(Math.min(100, Math.round(nd * 100)))} size={120} c="#fff" />
    <L x={RCX} y={RCY + 84} s="hedge funds" size={28} c={C.text2} />
    <g opacity={fl}><path d={funnel} fill="#fff" fillOpacity={0.05} stroke="#fff" strokeOpacity={0.6} strokeWidth={2.5} />
      {Array.from({ length: 6 }, (_, k) => <line key={k} x1={FX0 + 40 + k * 36} x2={FX0 + 40 + k * 36} y1={280 + k * 30} y2={680 - k * 30} stroke="#fff" strokeOpacity={0.15} strokeDasharray="2 6" />)}</g>
    {parts.map((p) => <circle key={p.i} cx={p.x} cy={p.y} r={p.pass ? 7 : 4} fill={p.pass ? POS : "#fff"} opacity={p.o * (p.pass ? 1 : 0.45)} />)}
    {as > 0 && <g opacity={c01(as * 1.5)}>
      <line x1={PX0} x2={PX1} y1={PYb} y2={PYb} stroke={W1} /><line x1={(PX0 + PX1) / 2} x2={(PX0 + PX1) / 2} y1={PYb + 30} y2={240} stroke={W1} />
      <path d={smoothPath(upto(payP, as))} fill="none" stroke={POS} strokeWidth={6} strokeLinecap="round" />
      <path d={`M${PX0},${PYb + 30} L${PX1},${PYb + 30}`} stroke={NEG} strokeWidth={2} strokeDasharray="6 6" opacity={0.7} />
      <text x={PX1 - 10} y={300} textAnchor="end" fill={POS} fontFamily={display} fontWeight={300} fontSize={44} opacity={rp(t, asym + 0.8)}>f″(x) &gt; 0</text>
    </g>}
    {hd > 0 && <g opacity={c01(hd)}>
      <path d={`M${PX0 - 20},${280} L${PX0 - 20},${244} L${PX1 + 20},${244} L${PX1 + 20},${280}`} fill="none" stroke="#fff" strokeWidth={5} />
      <line x1={PX0} x2={PX1} y1={PYb + 30} y2={PYb + 30} stroke={NEG} strokeWidth={5} />
      <L x={(PX0 + PX1) / 2} y={226} s="hard rules" size={30} c="#fff" />
      <L x={PX0} y={PYb + 70} s="max loss" a="start" size={26} c={NEG} />
    </g>}
  </Svg>;
};
