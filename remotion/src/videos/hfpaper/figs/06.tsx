// HFPAPER v1 · 06_result — the answer to the guess, the account, and the hold clock.
// Printed numbers (all SRC.res / SRC.hold / SRC.rules): −0.8% (day 1) · −8.6% (day 20) · +7.0% a trade after costs · 63% · $10,000 · 1% per trade · $11,519 (S&P 500)
// · $18,372 (short side) · hold 5 / 10 / 20 / 30 days · borrow 5 / 10 / 15 / 20 %/yr · costs −0.25% / −0.25% / −15%/yr.
// NO SOURCED SERIES: the average path = two labelled endpoints + a DASHED NEUTRAL connector; the account = endpoint bars TO SCALE + dashed connectors (no curve);
// the hold slots are ORDINAL (4 equal slots + "more →", no heights). No derived number is printed (no endpoint difference).
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, POS, NEG, C, display, Link, Pulse, TickRing, arc, count, fmtN, pct, Fly } from "../motifs";
import { QMark } from "../story";
import { Pop, Halo, drift, back } from "../../knew/figs/01";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { Chip } from "../../trump/figs/03";
import { Charge, WHalo } from "../../trump/figs/01";
import { Arrow5 } from "./05";
import { SRC } from "../data";

const S = SRC.res, H = SRC.hold, R = SRC.rules;
const usd = (v: number) => `$${fmtN(Math.round(v))}`;

/** ContractClock variant that handles day > 20: the second lap draws as an outer peach arc (30 days = 1½ laps). 20 radial ticks = 20 trading days. */
export const ClockX: React.FC<{ t: number; x: number; y: number; R?: number; day: number; o?: number; color?: string; glow?: number }> = ({ t, x, y, R: RR = 170, day, o = 1, color = POS, glow = 0 }) => {
  const ang = (k: number) => -Math.PI / 2 + (k / 20) * Math.PI * 2; const d1 = Math.min(day, 20), d2 = Math.max(0, day - 20);
  return <g opacity={o}>
    <circle cx={x} cy={y} r={RR + 18 + 4 * Math.sin(t * 2)} fill="none" stroke={color} strokeOpacity={0.18 + 0.4 * glow} strokeWidth={1.2 + 2 * glow} strokeDasharray="2 7" />
    {glow > 0 && <circle cx={x} cy={y} r={RR} fill="none" stroke={color} strokeOpacity={0.16 * glow} strokeWidth={26} />}
    <circle cx={x} cy={y} r={RR} fill="rgba(4,9,13,0.4)" stroke="rgba(255,255,255,0.35)" strokeWidth={1.6} />
    {Array.from({ length: 20 }, (_, k) => { const a = ang(k); const on = k < d1; return <line key={k} x1={x + Math.cos(a) * (RR - 16)} y1={y + Math.sin(a) * (RR - 16)} x2={x + Math.cos(a) * (RR + (on ? 10 : 4))} y2={y + Math.sin(a) * (RR + (on ? 10 : 4))} stroke={on ? color : "rgba(255,255,255,0.4)"} strokeWidth={on ? 2.6 : 1.4} />; })}
    <path d={arc(x, y, RR - 30, 0, Math.max(0.001, d1 / 20))} fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" />
    {d2 > 0 && <><path d={arc(x, y, RR + 36, 0, Math.max(0.001, d2 / 20))} fill="none" stroke={C.peach} strokeWidth={4} strokeLinecap="round" />
      <path d={arc(x, y, RR + 36, 0, Math.max(0.001, d2 / 20))} fill="none" stroke={C.peach} strokeOpacity={0.2} strokeWidth={14} /></>}
    <line x1={x} y1={y} x2={x + Math.cos(ang(day)) * (RR - 40)} y2={y + Math.sin(ang(day)) * (RR - 40)} stroke={day > 20 ? C.peach : color} strokeWidth={3.5} strokeLinecap="round" />
    <circle cx={x} cy={y} r={7} fill={color} />
  </g>;
};

// ═════ d1 → acct · the average path: day 1 −0.8% (pill_down), day 20 −8.6% (slam) as labelled endpoints joined by a DASHED NEUTRAL line; the short side's mint arrow rides the fall;
// "after every cost" the three costs fly in; k7 big_reveal "+7.0%" a trade (count + hold); k63 ROLL 0.8 s on a ring filled TO SCALE to 63% + ding halo.
//   b = [k08, zero, eight, d20, k86, six, cost, every, k7, seven, trade, k63, sixty, money]
export const F6Path: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [k08, zero, eight, d20, k86, six, cost, every, k7, seven, trade, k63, sixty, money] = b;
  const X0 = 170, DX = 36, Y0 = 240, K = 38; const dx = (d: number) => X0 + d * DX;
  const p1 = [dx(1), Y0 - S.day1 * K] as const, p20 = [dx(20), Y0 - S.day20 * K] as const;
  const v7 = t >= k7 ? count(t, k7, 0.7, S.perTrade) : 0; const v63 = t >= k63 ? count(t, k63, 0.8, S.winPct) : 0;
  const sh = shake(t, k86, 12); const costs = [pct(-R.slipIn, "", 2), pct(-R.slipOut, "", 2), `${pct(-R.borrow)}/yr`];
  const RX = 1440, RY7 = 330, RY = 660, RR = 125;
  return <Svg>
    <g transform={`translate(${sh},0)`}>
      {/* axes */}
      <line x1={X0 - 20} x2={lerp(X0 - 20, dx(20) + 40, rp(t, 0.05, 0.7, EZ))} y1={Y0} y2={Y0} stroke={W(0.55)} strokeWidth={2} />
      {Array.from({ length: 21 }, (_, d) => <line key={d} x1={dx(d)} x2={dx(d)} y1={Y0 - (d % 5 === 0 ? 12 : 6)} y2={Y0 + (d % 5 === 0 ? 12 : 6)} stroke={W(0.55)} strokeWidth={1.6} opacity={rp(t, 0.05 + d * 0.02, 0.3)} />)}
      <Lb x={X0 - 34} y={Y0 + 10} s="0%" size={28} c={W(0.6)} a="end" o={rp(t, 0.1, 0.4)} />
      <Lb x={dx(10)} y={Y0 - 30} s="average stock" size={30} c={W(0.7)} o={rp(t, 0.2, 0.4)} />
      {/* day 1 endpoint */}
      <line x1={p1[0]} x2={p1[0]} y1={Y0} y2={p1[1]} stroke={W(0.5)} strokeWidth={2} strokeDasharray="3 5" opacity={rp(t, k08, 0.3)} />
      {t >= k08 && <><circle cx={p1[0]} cy={p1[1]} r={9 * back(t, k08, 0.4)} fill="#fff" /><Halo x={p1[0]} y={p1[1]} t={t} at={k08} c={NEG} r0={10} R={70} /></>}
      {t >= k08 && <g opacity={rp(t, k08, 0.2)} transform={`translate(0,${-70 * (1 - rp(t, k08, 0.45, EZ))})`}>
        <Big x={110} y={p1[1] + 132} s={pct(S.day1, "", 1)} size={72} c={NEG} a="start" /><Lb x={112} y={p1[1] + 176} s="day 1" size={30} c={W(0.75)} a="start" /></g>}
      {t >= eight && <Pulse x={p1[0]} y={p1[1]} t={t} at={eight} c={NEG} R={120} n={2} />}
      {/* dashed neutral connector (no intermediate values) */}
      {t >= d20 && <path d={`M${p1[0]},${p1[1]} L${lerp(p1[0], p20[0], rp(t, d20, 0.9, EIO))},${lerp(p1[1], p20[1], rp(t, d20, 0.9, EIO))}`} stroke={W(0.45)} strokeWidth={2.4} strokeDasharray="8 10" />}
      <line x1={p20[0]} x2={p20[0]} y1={Y0} y2={lerp(Y0, p20[1], rp(t, d20, 0.6, EZ))} stroke={W(0.45)} strokeWidth={2} strokeDasharray="3 5" opacity={rp(t, d20, 0.3)} />
      {t >= k86 && <><circle cx={p20[0]} cy={p20[1]} r={12 * slam(t, k86)} fill="#fff" /><Rings x={p20[0]} y={p20[1]} t={t} at={k86} c={NEG} R={300} n={3} /></>}
      {t >= k86 && <g transform={`translate(${p20[0]},${p20[1] + 120}) scale(${slam(t, k86)}) translate(${-p20[0]},${-p20[1] - 120})`}>
        <Big x={p20[0]} y={p20[1] + 120} s={pct(S.day20, "", 1)} size={112} c={NEG} /></g>}
      <Lb x={p20[0]} y={p20[1] + 172} s="day 20" size={30} c={W(0.75)} o={rp(t, d20, 0.4)} />
      {t >= six && <WHalo x={p20[0]} y={p20[1] + 85} w={330} h={110} t={t} at={six} c={NEG} R={60} />}
      {/* the short side rides the fall */}
      <Arrow5 x1={dx(20) + 90} y1={Y0 + 10} x2={dx(20) + 90} y2={p20[1] - 10} c={POS} w={4} e={rp(t, k86 + 0.3, 0.6, EZ)} />
      <Lb x={dx(20) + 110} y={(Y0 + p20[1]) / 2} s="short side" size={28} c={POS} a="start" o={rp(t, k86 + 0.6, 0.4)} />
      {/* costs */}
      {costs.map((s, i) => { const x = 260 + i * 230, y = 830; const fly = rp(t, every + i * 0.12, 0.6, EIO); const e = back(t, cost + i * 0.1, 0.4);
        return e > 0 && fly < 1 ? <g key={i} opacity={1 - fly} transform={`translate(${lerp(x, RX - 40, fly)},${lerp(y, RY7 - 60, fly)}) scale(${e * (1 - 0.5 * fly)})`}><Pill x={0} y={0} s={s} bg={NEG} size={30} /></g> : null; })}
      <Pop x={490} y={760} t={t} at={cost} out={every + 0.4}><Lb x={490} y={760} s="every cost" size={30} c={NEG} /></Pop>
    </g>
    {/* +7.0 % a trade */}
    {t >= k7 && <><Rays x={RX} y={RY7 - 50} t={t} at={k7} c={POS} n={18} r0={90} r1={260} /><Rings x={RX} y={RY7 - 50} t={t} at={k7} c={POS} R={420} n={4} /></>}
    {t >= k7 && <g transform={`translate(${RX},${RY7}) scale(${back(t, k7, 0.5)}) translate(${-RX},${-RY7})`}>
      <Big x={RX} y={RY7} s={pct(Math.round(v7 * 10) / 10, "+", 1)} size={180} c={POS} /></g>}
    <Lb x={RX} y={RY7 + 60} s="a trade · after costs" size={32} c={W(0.85)} o={rp(t, trade - 0.2, 0.4)} />
    {t >= seven && <WHalo x={RX} y={RY7 - 60} w={520} h={170} t={t} at={seven + 0.3} c={POS} R={70} />}
    {/* 63 % ring (to scale) */}
    <g opacity={rp(t, k63 - 0.2, 0.4)}>
      <TickRing x={RX} y={RY} r={RR + 22} t={t} n={100} major={10} c={W(0.3)} spin={3} e={rp(t, k63 - 0.2, 0.8)} />
      <circle cx={RX} cy={RY} r={RR} fill="rgba(4,9,13,0.5)" stroke={W(0.18)} strokeWidth={12} />
    </g>
    {t >= k63 && <><path d={arc(RX, RY, RR, 0, Math.max(0.001, v63 / 100))} fill="none" stroke={POS} strokeWidth={12} />
      <path d={arc(RX, RY, RR, 0, Math.max(0.001, v63 / 100))} fill="none" stroke={POS} strokeOpacity={0.18} strokeWidth={30} />
      <Big x={RX} y={RY + 30} s={`${Math.round(v63)}%`} size={92} c="#fff" /></>}
    <Lb x={RX} y={RY + RR + 80} s="trades made money" size={30} c={POS} o={rp(t, money - 0.3, 0.4)} />
    {t >= k63 + 0.8 && <Halo x={RX} y={RY} t={t} at={k63 + 0.8} c={POS} r0={RR} R={130} />}
    {t >= sixty && t < k63 + 0.8 && <Pulse x={RX} y={RY} t={t} at={sixty} c={POS} R={200} n={2} />}
  </Svg>;
};

// ═════ acct → hold · the account, endpoint bars TO SCALE (0.028 px per $) from a shared baseline: $10,000 start (1% per trade = a 1% sliver), S&P 500 → $11,519 (TEAL, counts),
// riser charge → short side → $18,372 (mint, cash hit, counts); dashed neutral connectors start → end (no curve); joke: coral "bad quarter" cards stream into the mint bar.
//   b = [acct, k10k, dollars, k1, trade, spy, s500, k115, eleven, strat, short, k18, eighteen, joke, portfolio, entirely, peoples, bad, quarters]
export const F6Acct: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [acct, k10k, dol, k1, trd, spy, s500, k115, elev, strat, short, k18, eight, joke, port, ent, ppl, bad, qtr] = b;
  const BY = 800, SC = 0.028, BW = 170; const XS = [360, 960, 1560];
  const vS = t >= k115 ? count(t, k115, 0.9, S.spy, S.start) : S.start; const vH = t >= k18 ? count(t, k18 + 0.05, 0.8, S.end, S.start) : S.start;
  const bar = (x: number, v: number, c: string, e: number) => { const h = v * SC * e; return <g>
    <rect x={x - BW / 2} y={BY - h} width={BW} height={Math.max(1, h)} rx={4} fill={c} fillOpacity={0.16} stroke={c} strokeWidth={2.4} />
    <rect x={x - BW / 2 + 8} y={BY - h} width={BW - 16} height={3} fill={c} opacity={0.5 + 0.5 * Math.sin(t * 4 + x)} /></g>; };
  const top = (v: number) => BY - v * SC;
  const eS = rp(t, k10k, 0.55, EZ);
  return <Svg>
    <line x1={160} x2={lerp(160, 1760, rp(t, acct, 0.7, EZ))} y1={BY} y2={BY} stroke={W(0.6)} strokeWidth={2} />
    <Pop x={960} y={110} t={t} at={acct}><Chip x={960} y={110} s="the account" t={t} on={1} c="#fff" size={34} /></Pop>
    {t >= acct && <Rings x={960} y={110} t={t} at={acct} c="#fff" R={300} n={3} />}
    {/* start */}
    {t >= k10k && bar(XS[0], S.start, "#fff", eS)}
    <Pop x={XS[0]} y={top(S.start) - 50} t={t} at={k10k + 0.3}><Pill x={XS[0]} y={top(S.start) - 50} s={usd(S.start)} size={44} /></Pop>
    {t >= dol && <Halo x={XS[0]} y={top(S.start) - 50} t={t} at={dol} c="#fff" r0={60} R={90} />}
    <Lb x={XS[0]} y={BY + 50} s="start" size={30} c={W(0.75)} o={rp(t, k10k, 0.4)} />
    {/* 1 % per trade: a 1 % sliver of a ring (to scale) */}
    <g opacity={rp(t, k1 - 0.1, 0.4)}>
      <circle cx={XS[0]} cy={320} r={66} fill="rgba(4,9,13,0.5)" stroke={W(0.35)} strokeWidth={10} />
      <TickRing x={XS[0]} y={320} r={84} t={t} n={100} major={10} c={W(0.25)} spin={-4} e={rp(t, k1, 0.8)} />
      <path d={arc(XS[0], 320, 66, 0, 0.01 * rp(t, k1 + 0.2, 0.4))} fill="none" stroke={POS} strokeWidth={22} />
      <path d={arc(XS[0], 320, 66, 0, 0.01 * rp(t, k1 + 0.2, 0.4))} fill="none" stroke={POS} strokeOpacity={0.25} strokeWidth={48} />
    </g>
    {t >= k1 && <Halo x={XS[0]} y={254} t={t} at={k1 + 0.2} c={POS} r0={12} R={70} />}
    <Pop x={XS[0]} y={170} t={t} at={trd - 0.3}><Pill x={XS[0]} y={170} s={`${S.sizing}% per trade`} bg={POS} size={32} /></Pop>
    {/* S&P 500 */}
    <Link x1={XS[0] + BW / 2} y1={top(S.start)} x2={XS[1] - BW / 2} y2={top(S.spy)} t={t} at={spy} d={0.6} c={TEAL} packet={false} />
    {t >= spy && t < k115 && <rect x={XS[1] - BW / 2} y={top(S.start)} width={BW} height={S.start * SC} rx={4} fill="none" stroke={TEAL} strokeOpacity={0.6} strokeWidth={1.6} strokeDasharray="6 8" opacity={rp(t, spy, 0.4)} />}
    {t >= k115 && bar(XS[1], vS, TEAL, 1)}
    <Lb x={XS[1]} y={BY + 50} s="S&P 500" size={32} c={TEAL} o={rp(t, spy, 0.4)} />
    {t >= s500 && <Pulse x={XS[1]} y={BY - 140} t={t} at={s500} c={TEAL} R={200} n={2} />}
    {t >= k115 && <Big x={XS[1]} y={top(vS) - 34} s={usd(vS)} size={76} c={TEAL} />}
    {t >= elev && <WHalo x={XS[1]} y={top(S.spy) - 60} w={340} h={100} t={t} at={elev} c={TEAL} R={60} />}
    {/* short side */}
    <Charge x={XS[2]} y={top(S.end)} t={t} end={strat} d={1} c={POS} R={420} />
    <Link x1={XS[0] + BW / 2} y1={top(S.start)} x2={XS[2] - BW / 2} y2={top(S.end)} t={t} at={strat} d={0.8} c={POS} bend={-0.08} packet={false} />
    {t >= strat && t < k18 && <rect x={XS[2] - BW / 2} y={top(S.start)} width={BW} height={S.start * SC} rx={4} fill="none" stroke={POS} strokeOpacity={0.6} strokeWidth={1.6} strokeDasharray="6 8" />}
    {t >= strat && <Rings x={XS[2]} y={top(S.end)} t={t} at={strat} c={POS} R={300} n={3} />}
    {t >= k18 && bar(XS[2], vH, POS, 1)}
    <Lb x={XS[2]} y={BY + 50} s="short side" size={32} c={POS} o={rp(t, short - 0.2, 0.4)} />
    {t >= k18 && <g transform={`translate(${XS[2]},${top(vH) - 40}) scale(${t >= k18 + 0.85 ? slam(t, k18 + 0.85) : 1}) translate(${-XS[2]},${-top(vH) + 40})`}>
      <Big x={XS[2]} y={top(vH) - 40} s={usd(vH)} size={116} c={POS} /></g>}
    {t >= k18 + 0.85 && <><WHalo x={XS[2]} y={top(S.end) - 80} w={460} h={140} t={t} at={k18 + 0.85} c={POS} R={80} /><Rings x={XS[2]} y={top(S.end)} t={t} at={k18 + 0.85} c={POS} R={420} n={4} /></>}
    {t >= eight && t < joke && <Pulse x={XS[2]} y={top(S.end)} t={t} at={eight} c={POS} R={240} n={2} />}
    {/* joke: other people's bad quarters stream into the short side */}
    {[port, ent, ppl, bad, qtr].map((at, i) => { const p = rp(t, at, 1.1, EIO); if (p <= 0) return null; const x0 = 620 + i * 90, y0 = 200 + (i % 2) * 70;
      const x = lerp(x0, XS[2] - 40 + i * 20, p), y = lerp(y0, top(S.end) + 40, p) - Math.sin(p * Math.PI) * 120; const s = back(t, at, 0.35) * (1 - 0.6 * p);
      return <g key={i} opacity={1 - rp(t, at + 0.9, 0.25)} transform={`translate(${x},${y}) scale(${s})`}>
        <rect x={-46} y={-34} width={92} height={68} rx={8} fill="rgba(4,9,13,0.7)" stroke={NEG} strokeWidth={2.4} />
        <text y={4} x={-14} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={30}>{`Q${(i % 4) + 1}`}</text>
        <path d="M18,-14 V14 M8,4 L18,14 L28,4" fill="none" stroke={NEG} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      </g>; })}
    {[port, ent, ppl, bad, qtr].map((at, i) => t >= at + 1.0 ? <Halo key={i} x={XS[2]} y={top(S.end) + 40} t={t} at={at + 1.0} c={POS} r0={40} R={80} /> : null)}
    <Pop x={900} y={200} t={t} at={bad}><Pill x={900} y={200 + drift(t, 1, 3)} s="bad quarters" bg={NEG} size={34} /></Pop>
    <Pop x={900} y={280} t={t} at={ppl}><Lb x={900} y={290} s="other people's" size={32} c={W(0.8)} /></Pop>
  </Svg>;
};

// ═════ hold → end · changed the clock: a 20-tick contract clock (second lap = peach) jumps to 5 / 10 / 20 / 30 days while 4 EQUAL ordinal slots pop; borrow pills 5 / 10 / 15 / 20 %/yr;
// "more →" arrow (no heights); why: slots fade, the clock glows "time = edge", a peach cash ring drains on "run out" and the "?" lands on "first".
//   b = [hold, clock, h5, h10, h20, h30, bor, pricier, b5, b10, b15, b20, long, long2, made, why, real, why2, edge, why3, run, first]
export const F6Hold: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [hold, clk, h5, h10, h20, h30, bor, prc, b5, b10, b15, b20, lng, lng2, made, why, real, why2, edge, why3, run, first] = b;
  const hs = [h5, h10, h20, h30], bs = [b5, b10, b15, b20];
  const seg = (i: number) => rp(t, hs[i], 0.45, EIO);
  const day = lerp(0, H.days[0], seg(0)) + (H.days[1] - H.days[0]) * seg(1) + (H.days[2] - H.days[1]) * seg(2) + (H.days[3] - H.days[2]) * seg(3);
  const CX = 400, CY = 430; const SX = [860, 1100, 1340, 1580], SY = 380, SW = 190, SH = 190;
  const fade = (1 - 0.8 * rp(t, why2 - 0.2, 0.6)) * (1 - rp(t, why3 - 0.2, 0.4)); const glow = rp(t, why2, 0.6);
  const lit = (i: number) => rp(t, lng2 + i * 0.15, 0.3);
  return <Svg>
    <Pop x={CX} y={110} t={t} at={hold}><Chip x={CX} y={110} s="change the clock" t={t} on={1} c={POS} size={32} /></Pop>
    <g opacity={rp(t, hold, 0.5)}><ClockX t={t} x={CX} y={CY} R={170} day={day} glow={glow} /></g>
    {t >= clk && <Halo x={CX} y={CY} t={t} at={clk} c={POS} r0={170} R={110} />}
    {hs.map((at, i) => t >= at ? <Pulse key={i} x={CX} y={CY} t={t} at={at} c={i === 3 ? C.peach : POS} R={160} n={1} /> : null)}
    {day > 0.01 && <Big x={CX} y={CY + 280} s={`${Math.round(day)} days`} size={64} c="#fff" />}
    <Pop x={CX} y={800} t={t} at={why2}><Pill x={CX} y={800 + drift(t, 1, 3)} s="time = edge" bg={POS} size={36} /></Pop>
    {t >= edge && <WHalo x={CX} y={800} w={300} h={70} t={t} at={edge} c={POS} R={60} />}
    {/* ordinal slots */}
    <g opacity={fade}>
      {SX.map((x, i) => { const e = back(t, hs[i], 0.4); if (e <= 0) return null; const L = lit(i);
        return <g key={i} transform={`translate(${x},${SY}) scale(${e}) translate(${-x},${-SY})`}>
          <rect x={x - SW / 2} y={SY - SH / 2} width={SW} height={SH} rx={18} fill={L > 0.5 ? "rgba(166,235,197,0.08)" : "rgba(4,9,13,0.5)"} stroke={L > 0.5 ? POS : W(0.55)} strokeWidth={L > 0.5 ? 2.8 : 1.8} />
          <rect x={x - SW / 2 - 8} y={SY - SH / 2 - 8} width={SW + 16} height={SH + 16} rx={24} fill="none" stroke={L > 0.5 ? POS : W(0.2)} strokeOpacity={0.15 + 0.1 * Math.sin(t * 3 + i)} strokeWidth={6} />
          <Big x={x} y={SY + 22} s={`${H.days[i]}`} size={96} c="#fff" />
          <Lb x={x} y={SY + 64} s="days" size={28} c={W(0.7)} />
        </g>; })}
      {hs.map((at, i) => t >= at ? <Halo key={i} x={SX[i]} y={SY} t={t} at={at} c={i === 3 ? C.peach : POS} r0={90} R={80} /> : null)}
      <Pop x={(SX[0] + SX[3]) / 2} y={548} t={t} at={bor}><Lb x={(SX[0] + SX[3]) / 2} y={548} s="borrow · per year" size={30} c={NEG} /></Pop>
      {t >= prc && <Pulse x={(SX[0] + SX[3]) / 2} y={540} t={t} at={prc} c={NEG} R={200} n={2} />}
      {SX.map((x, i) => <Pop key={i} x={x} y={610} t={t} at={bs[i]}><Pill x={x} y={610 + drift(t, i, 2)} s={`${H.borrow[i]}%/yr`} bg={NEG} size={32} /></Pop>)}
      <Arrow5 x1={SX[0] - 80} y1={710} x2={SX[3] + 120} y2={710} c={POS} w={4} e={rp(t, lng, 0.9, EIO)} head={26} />
      {t >= lng && <path d={`M${SX[0] - 80},710 H${lerp(SX[0] - 80, SX[3] + 120, rp(t, lng, 0.9, EIO))}`} stroke={POS} strokeOpacity={0.18} strokeWidth={18} />}
      <Lb x={SX[0] - 80} y={770} s="longer hold" size={30} c={W(0.8)} a="start" o={rp(t, lng + 0.2, 0.4)} />
      <Pop x={SX[3] + 40} y={780} t={t} at={made - 0.2}><Pill x={SX[3] + 40} y={780} s="more →" bg={POS} size={36} /></Pop>
      {t >= made && <WHalo x={SX[3] + 40} y={780} w={200} h={70} t={t} at={made} c={POS} R={50} />}
    </g>
    {t >= why && <Rings x={CX} y={CY} t={t} at={why} c={C.peach} R={380} n={3} />}
    <Pop x={1230} y={130} t={t} at={real - 0.2}><Chip x={1230} y={130} s="the real question" t={t} on={1} c={C.peach} size={32} /></Pop>
    {/* which stocks run out of time first? a peach cash ring drains (schematic, no value) */}
    {t >= why3 && <g opacity={rp(t, why3, 0.4)}>
      <TickRing x={1260} y={430} r={190} t={t} n={24} major={6} c={C.peach} spin={-6} e={rp(t, why3, 0.8)} />
      <path d={arc(1260, 430, 160, 0, Math.max(0.001, 1 - rp(t, run, 1.4, EIO) * 0.9))} fill="none" stroke={C.peach} strokeWidth={10} strokeLinecap="round" />
      <path d={arc(1260, 430, 160, 0, Math.max(0.001, 1 - rp(t, run, 1.4, EIO) * 0.9))} fill="none" stroke={C.peach} strokeOpacity={0.18} strokeWidth={28} />
      <Lb x={1260} y={690} s="cash left" size={32} c={C.peach} />
    </g>}
    {t >= first && <QMark t={t} x={1260} y={430} size={170} at={first} fs={false} />}
    {t >= why3 && <Link x1={CX + 200} y1={CY} x2={1060} y2={430} t={t} at={why3 + 0.2} d={0.5} c={C.peach} />}
  </Svg>;
};
