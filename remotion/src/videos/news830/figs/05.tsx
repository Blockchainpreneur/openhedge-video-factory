// NEWS830 v1 · 05_markets — Q2 "Which markets listen?": first 5 min vs each market's OWN normal at that time of day. Inflation → Nasdaq & Russell ≈ 2.5×;
// Fed → euro / yen / 10y ≈ 4.5× (frame ~4.5 / ~4.6 / ~4.5), stocks only ≈ 2×, gold > 3×; oil ≈ an ordinary morning (dashed needle at 1.0, NO number).
// Printed numbers: 1.0 (the ruler), 2.5×, 4.5×, ~4.5 / ~4.6 / ~4.5, 2×, > 3× (SRC.q2). The 10 market names = SRC.cal.markets.
// Persistent board: the 10 markets as a list on the left (ring = its own normal) + the "× normal" ruler on the right (copied XMeter geometry, needle driven here).
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, POS, NEG, C, display, Link, Pulse, TickRing, MinuteRing } from "../motifs";
import { QMark } from "../story";
import { Pop, Halo, drift } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { Stamp, Chip } from "../../trump/figs/03";
import { Charge, WHalo } from "../../trump/figs/01";
import { LogoAt } from "../../gpt2/media";
import { SRC } from "../data";

const Q = SRC.q2, MK = SRC.cal.markets;

/** Ladder children for s2 (Q2 lit). b = [markets, listen] */
export const M5Open: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <g>
  <Rings x={560} y={500} t={t} at={0.05} c={POS} R={600} n={4} />
  <Pulse x={560} y={500} t={t} at={b[0]} c={POS} R={240} n={3} />
  {t >= b[1] && <Halo x={560} y={500} t={t} at={b[1]} c="#fff" r0={120} R={160} />}
  <g opacity={0.4}><Gauge5 t={t} x={560} y={500} r={330} v={1} c="#fff" e={c01(t / 1.2)} /></g>
</g>;

/** Copy of the trump XMeter geometry (log 0.5 → 12, marks 1 / 3 / 10) with an externally driven needle `v`, optional dashed needle and a second (white) needle `v2`. */
const LO = 0.5, HI = 12, A0 = -210, A1 = 30;
const angOf = (q: number) => ((A0 + (A1 - A0) * ((Math.log(Math.max(LO, Math.min(HI, q))) - Math.log(LO)) / (Math.log(HI) - Math.log(LO)))) * Math.PI) / 180;
export const Gauge5: React.FC<{ t: number; x: number; y: number; r: number; v: number; c: string; e?: number; dashed?: boolean; v2?: number; o2?: number }> =
  ({ t, x, y, r, v, c, e = 1, dashed = false, v2, o2 = 0 }) => {
  const pt = (q: number, rr: number) => [x + Math.cos(angOf(q)) * rr, y + Math.sin(angOf(q)) * rr] as const;
  const ap = (q0: number, q1: number, rr: number) => { const [x0, y0] = pt(q0, rr), [x1, y1] = pt(q1, rr); const large = Math.abs(angOf(q1) - angOf(q0)) > Math.PI ? 1 : 0; return `M${x0},${y0} A${rr},${rr} 0 ${large} 1 ${x1},${y1}`; };
  const ee = c01(e); const ticks = [0.5, 0.75, 1, 1.5, 2, 3, 4, 5, 7, 10, 12];
  const [nx, ny] = pt(v * (1 + 0.008 * Math.sin(t * 5)), r * 0.86);
  return <g opacity={c01(ee * 2)}>
    <path d={ap(LO, LO + (HI - LO) * Math.max(0.0001, ee), r)} fill="none" stroke={W(0.4)} strokeWidth={2} />
    <path d={ap(1, Math.min(3, lerp(1, 3, ee)), r)} fill="none" stroke={W(0.75)} strokeWidth={3} />
    {ee >= 1 && <path d={ap(3, 10, r)} fill="none" stroke={GOLD} strokeOpacity={0.7} strokeWidth={3} />}
    {ee >= 1 && <path d={ap(10, HI, r)} fill="none" stroke={NEG} strokeWidth={4} />}
    {ticks.map((q, i) => { const [a, b] = pt(q, r + 6), [c2, d2] = pt(q, r + (q === 1 || q === 3 || q === 10 ? 30 : 16)); return <line key={i} x1={a} y1={b} x2={c2} y2={d2} stroke={q === 10 ? NEG : q === 3 ? GOLD : W(q === 1 ? 0.95 : 0.4)} strokeWidth={q === 1 || q === 3 || q === 10 ? 3 : 1.4} opacity={c01(ee * 3 - i * 0.1)} />; })}
    {[1, 3, 10].map((q) => { const [lx, ly] = pt(q, r + 62); return <text key={q} x={lx} y={ly + 10} textAnchor="middle" fill={q === 10 ? C.peach : q === 3 ? GOLD : "#fff"} fontFamily={display} fontSize={30} opacity={c01(ee * 2 - 0.5)}>{q.toFixed(1)}</text>; })}
    <circle cx={x} cy={y} r={r * 0.62 + 4 * Math.sin(t * 2)} fill="none" stroke={c} strokeOpacity={0.14} strokeWidth={1.5} strokeDasharray="2 9" />
    {v2 !== undefined && o2 > 0 && (() => { const [mx, my] = pt(v2, r * 0.78); return <g opacity={o2}><line x1={x} y1={y} x2={mx} y2={my} stroke="#fff" strokeWidth={2.4} strokeLinecap="round" /><circle cx={mx} cy={my} r={8} fill="#fff" /></g>; })()}
    <line x1={x} y1={y} x2={nx} y2={ny} stroke={c} strokeWidth={3.2} strokeLinecap="round" strokeDasharray={dashed ? "10 9" : undefined} />
    {!dashed && <line x1={x} y1={y} x2={nx} y2={ny} stroke={c} strokeOpacity={0.16} strokeWidth={12} strokeLinecap="round" />}
    <circle cx={nx} cy={ny} r={9 + 2 * Math.sin(t * 5)} fill={dashed ? "none" : "#fff"} stroke="#fff" strokeWidth={2} />
    <circle cx={x} cy={y} r={12} fill={c} />
  </g>;
};

// ── fair → hook · ONE board. b (local to fair) =
// [each, own, time, cpi, stocks, nq, nasdaq, russell, x25, fed, fx, euro, yen, zn, ten, x45, stocks2, x2, twice, verdict, currency, joke, joke2, gold, three, oil, oil2, all3, ordinary, joke3, speaks, joke4, up, hook]
export const M5Board: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [each, own, time, cpi, stk, nq, nasdaq, russell, x25, fed, fx, euro, yen, zn, ten, x45, stk2, x2, twice, verdict, currency, joke, joke2, gold, three, oil, oil2, all3, ord, joke3, speaks, joke4, up, hook] = b;
  const GX = 1250, GY = 470, GR = 240; const RX = 170, RY = (i: number) => 150 + i * 76; const LGX = 1600, LGY = 110;
  // needle
  let v = 1, col = "#fff";
  if (t >= x25) { v = lerp(1, Q.cpiStocks, rp(t, x25, 0.9, EIO)); col = GOLD; }
  if (t >= fed) { v = lerp(Q.cpiStocks, 1, rp(t, fed, 0.5, EIO)); col = TEAL; }
  if (t >= x45) v = lerp(1, Q.fedFx, rp(t, x45, 0.3, EIO));
  if (t >= gold) { v = lerp(Q.fedFx, Q.fedGold, rp(t, gold, 0.4, EIO)); col = GOLD; }
  if (t >= oil2) { v = lerp(Q.fedGold, 1, rp(t, oil2, 0.6, EIO)); col = "#fff"; }
  const dashed = t >= oil2 + 0.4; const o2 = rp(t, x2, 0.4) * (1 - rp(t, verdict + 1, 0.4)); const sh = shake(t, x45, 14);
  const valTxt = t >= oil2 ? "" : t >= gold ? `> ${Q.fedGold}×` : t >= x45 ? `${Q.fedFx}×` : t >= fed ? "" : t >= x25 ? `${(Math.round(v * 10) / 10).toFixed(1)}×` : "";
  // row states
  const inCpi = t >= cpi && t < fed, inFed = t >= fed;
  const rowOn = (i: number): [number, string] => {
    if (inCpi) { if (i === 0) return [Math.max(rp(t, nasdaq - 0.1, 0.3), 0.5 * rp(t, stk, 0.3)), GOLD]; if (i === 3) return [Math.max(rp(t, russell - 0.1, 0.3), 0.5 * rp(t, stk, 0.3)), GOLD]; if (i < 3) return [0.5 * rp(t, stk, 0.3) * (1 - rp(t, nq, 0.4) * 0.6), GOLD]; }
    if (inFed) {
      if (i === 8) return [rp(t, euro - 0.1, 0.3), TEAL]; if (i === 9) return [rp(t, yen - 0.1, 0.3), TEAL]; if (i === 4) return [rp(t, ten - 0.1, 0.3), TEAL];
      if (i < 4) return [0.7 * rp(t, stk2, 0.3) * (1 - rp(t, gold, 0.4) * 0.6), "#fff"]; if (i === 7) return [rp(t, gold - 0.05, 0.3), GOLD];
      if (i === 6) return [rp(t, oil, 0.3), "#fff"];
    }
    return [0, "#fff"];
  };
  const rowVal = (i: number): string | null => {
    if (inCpi && t >= x25 + 0.9 && (i === 0 || i === 3)) return `${Q.cpiStocks}×`;
    if (inFed && t >= x45 + 0.3) { if (i === 8) return `~${Q.fedFxFrame.euro}×`; if (i === 9) return `~${Q.fedFxFrame.yen}×`; if (i === 4) return `~${Q.fedFxFrame.ten}×`; }
    if (inFed && t >= gold + 0.4 && i === 7) return `> ${Q.fedGold}×`;
    return null;
  };
  const laser = (at: number, i: number) => { const e = rp(t, at, 0.18, EIO), f = 1 - rp(t, at + 0.35, 0.3); if (e <= 0 || f <= 0) return null;
    return <g opacity={f}><line x1={LGX - 60} y1={LGY + 30} x2={lerp(LGX - 60, RX + 30, e)} y2={lerp(LGY + 30, RY(i), e)} stroke={TEAL} strokeWidth={3} /><line x1={LGX - 60} y1={LGY + 30} x2={lerp(LGX - 60, RX + 30, e)} y2={lerp(LGY + 30, RY(i), e)} stroke={TEAL} strokeOpacity={0.2} strokeWidth={10} /></g>; };
  const linkC = (i: number, at: number, until: number, c: string) => t >= at && t < until ? <Link key={`l${i}-${at}`} x1={RX + 210} y1={RY(i)} x2={GX - GR - 70} y2={GY} t={t} at={at} d={0.4} c={c} o={0.6 * (1 - rp(t, until - 0.3, 0.3))} bend={0.1} /> : null;
  const oilFlat = rp(t, joke4 - 0.05, 0.3);
  return <>
    <Svg>
      {/* the 10 markets, each with its own normal (white ring) */}
      {MK.map((m, i) => { const at = each - 0.3 + i * 0.09; const [on, c] = rowOn(i); const y = RY(i) + drift(t, i, 2); const val = rowVal(i);
        return <g key={m}>
          <Pop x={RX} y={y} t={t} at={at}><g>
            <circle cx={RX} cy={y} r={18} fill="none" stroke="#fff" strokeOpacity={0.6 + 0.3 * Math.sin(t * 2 + i)} strokeWidth={1.8} pathLength={1} strokeDasharray={`${rp(t, own + i * 0.04, 0.5)} 1`} />
            {on > 0 && <><circle cx={RX} cy={y} r={18 + 10 * on} fill={c} fillOpacity={0.18 * on} stroke={c} strokeWidth={2.6} />
              <circle cx={RX} cy={y} r={34 + 6 * Math.sin(t * 5 + i)} fill="none" stroke={c} strokeOpacity={0.25 * on} strokeWidth={6} /></>}
            {i === 6 && t >= oil2 && <line x1={RX - 30} x2={RX + 30} y1={y} y2={y} stroke="#fff" strokeWidth={2} strokeDasharray="4 4" />}
          </g></Pop>
          <Lb x={RX + 44} y={y + 12} s={m} size={34} c={on > 0.5 ? "#fff" : W(0.6)} a="start" o={rp(t, at, 0.3)} w={on > 0.5 ? 500 : 400} />
          {val && <Pop x={560} y={y} t={t} at={t >= gold && i === 7 ? gold + 0.4 : i < 4 ? x25 + 0.9 : x45 + 0.3}><Lb x={520} y={y + 14} s={val} size={40} c={c} a="start" /></Pop>}
          {t >= at && t < at + 0.8 && <Pulse x={RX} y={y} t={t} at={at} c="#fff" R={60} n={1} />}
        </g>; })}
      {linkC(0, nasdaq, fed, GOLD)}{linkC(3, russell, fed, GOLD)}{linkC(8, euro, gold, TEAL)}{linkC(9, yen, gold, TEAL)}{linkC(4, ten, gold, TEAL)}{linkC(7, gold, oil, GOLD)}{linkC(6, oil, hook, "#fff")}
      {laser(fx, 8)}{laser(euro, 8)}{laser(yen, 9)}{laser(zn, 4)}{laser(ten, 4)}
      {/* stocks bracket at x2 */}
      {t >= x2 && t < verdict + 1.4 && <g opacity={rp(t, x2, 0.3) * (1 - rp(t, verdict + 1, 0.4))}>
        <path d={`M${RX + 250},${RY(0) - 20} L${RX + 280},${RY(0) - 20} L${RX + 280},${RY(3) + 20} L${RX + 250},${RY(3) + 20}`} fill="none" stroke="#fff" strokeWidth={2.2} />
        <Lb x={RX + 300} y={(RY(0) + RY(3)) / 2 + 16} s={`${Q.fedStocks}×`} size={48} c="#fff" a="start" /></g>}
      {/* the ruler */}
      <g transform={`translate(${sh},0)`}>
        <Gauge5 t={t} x={GX} y={GY} r={GR} v={v} c={col} e={rp(t, -0.2, 0.8)} dashed={dashed} v2={Q.fedStocks} o2={o2} />
        {valTxt && <g transform={`translate(${GX},${GY + 140}) scale(${t >= x45 && t < x45 + 0.6 ? slam(t, x45) : 1}) translate(${-GX},${-GY - 140})`}><Big x={GX} y={GY + 175} s={valTxt} size={116} c={col} /></g>}
      </g>
      {t >= x25 + 0.9 && t < fed && <WHalo x={GX} y={GY + 140} w={300} h={130} t={t} at={x25 + 0.9} c={GOLD} />}
      <Charge x={GX} y={GY} t={t} end={x45} d={1} c={TEAL} R={420} />
      {t >= x45 && t < x45 + 1.5 && <Rings x={GX} y={GY} t={t} at={x45} c={TEAL} R={460} n={4} />}
      {t >= gold && t < gold + 1.2 && <Rings x={GX} y={GY} t={t} at={gold} c={GOLD} R={360} n={3} />}
      {/* white needle "stocks 2×" pill drops in on x2 */}
      {t >= x2 && <g opacity={o2}><Pill x={GX - 250} y={lerp(GY - 380, GY - 250, rp(t, x2, 0.45, EZ))} s={`stocks · ${Q.fedStocks}×`} size={34} /></g>}
      {/* bottom captions (one at a time) */}
      <Pop x={GX} y={770} t={t} at={own - 0.1} out={time - 0.1}><Pill x={GX} y={770} s="vs its own normal" size={36} /></Pop>
      <Pop x={GX} y={770} t={t} at={time} out={cpi}><g><Pill x={GX} y={770} s="same time of day" size={36} />
        <TickRing x={GX + 230} y={770} r={30} t={t} n={24} major={6} c={W(0.6)} spin={60} /></g></Pop>
      <Pop x={GX} y={770} t={t} at={x25 + 0.9} out={fed}><Pill x={GX} y={770} s="Nasdaq · Russell" bg={GOLD} size={36} /></Pop>
      <Pop x={GX} y={770} t={t} at={x45 + 0.2} out={verdict}><Pill x={GX} y={770} s="euro · yen · 10y" bg={TEAL} size={36} /></Pop>
      <Pop x={GX} y={770} t={t} at={gold + 0.3} out={oil2}><Pill x={GX} y={770} s="gold" bg={GOLD} size={36} /></Pop>
      <Pop x={GX} y={770} t={t} at={ord - 0.1} out={hook}><Pill x={GX} y={770} s="an ordinary morning" size={40} /></Pop>
      <g opacity={1 - 0.7 * rp(t, oil, 0.5)}><Stamp x={GX} y={860} t={t} at={verdict} s="RATES + CURRENCY" c={TEAL} size={44} rot={-4} /></g>
      {t >= currency && t < joke && <Pulse x={GX} y={860} t={t} at={currency} c={TEAL} R={240} n={2} />}
      {/* the joke: headlines → stocks / the move → currencies */}
      <Pop x={820} y={RY(1) + 38} t={t} at={joke + 0.1} out={gold}><Pill x={820} y={RY(1) + 38 + drift(t, 0, 3)} s="headlines → stocks" size={32} /></Pop>
      <Pop x={900} y={RY(8) - 20} t={t} at={joke2 + 0.1} out={gold}><Pill x={900} y={RY(8) - 20 + drift(t, 1, 3)} s="the move → currencies" bg={POS} size={32} /></Pop>
      {t >= joke2 + 0.3 && t < gold && <Pulse x={900} y={RY(8) - 20} t={t} at={joke2 + 0.3} c={POS} R={200} n={2} />}
      {/* oil: three releases pass, oil doesn't look up */}
      {t >= oil && t < hook + 0.5 && <Big x={RX - 70} y={RY(6) + 22} s="?" size={56} c={W(0.5 + 0.4 * Math.sin(t * 6))} o={1 - rp(t, oil2, 0.3)} />}
      {["Fed", "inflation", "jobs"].map((k, i) => <Pop key={k} x={620 + i * 170} y={RY(6) - 6} t={t} at={all3 - 0.1 + i * 0.12} out={joke3}><Chip x={620 + i * 170} y={RY(6) - 6} s={k} t={t} size={26} on={0.6} c={i === 0 ? TEAL : i === 1 ? GOLD : POS} /></Pop>)}
      {/* the Fed speaks: rings sweep over the board; oil stays flat */}
      {t >= joke3 && <Pulse x={LGX} y={LGY} t={t} at={joke3} c={TEAL} R={1400} n={3} />}
      {t >= speaks && <Rings x={LGX} y={LGY} t={t} at={speaks} c={TEAL} R={900} n={4} />}
      <Pop x={560} y={RY(6) + 2} t={t} at={joke4}><Pill x={560} y={RY(6) + 2} s="doesn't look up" size={32} /></Pop>
      {oilFlat > 0 && <line x1={RX - 40} x2={lerp(RX - 40, 420, oilFlat)} y1={RY(6) + 36} y2={RY(6) + 36} stroke="#fff" strokeOpacity={0.6} strokeWidth={2} />}
      {t >= up && <Halo x={RX} y={RY(6)} t={t} at={up} c="#fff" r0={30} R={60} />}
      {/* riser into the hook */}
      <Charge x={GX} y={GY} t={t} end={hook} d={1.4} c={C.peach} R={520} />
      {/* context chip */}
      <Pop x={1060} y={LGY} t={t} at={cpi} out={fed}><Chip x={1060} y={LGY} s="INFLATION" t={t} size={36} on={1} c={GOLD} /></Pop>
      <Pop x={1060} y={LGY} t={t} at={fed} out={hook}><Chip x={1060} y={LGY} s="FED DECISION" t={t} size={36} on={1} c={TEAL} /></Pop>
      {t >= fed && <Pulse x={LGX} y={LGY} t={t} at={fed} c={TEAL} R={180} n={2} />}
    </Svg>
    {t >= fed - 0.1 && <LogoAt slug="federal-reserve" t={t} at={fed} x={LGX} y={LGY} h={96} />}
  </>;
};

// ── hook → end · "can you trade it?": the MinuteRing (the villain) peeks in, "?" pulses.  b = [part, trade]
export const M5Hook: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [part, trade] = b;
  return <Svg>
    <Rings x={1400} y={440} t={t} at={0} c={C.peach} R={520} n={4} />
    <QMark t={t} x={1400} y={440} size={300} at={0} fs={false} />
    <g opacity={rp(t, part - 0.2, 0.6)} transform={`translate(${lerp(-200, 0, rp(t, part - 0.2, 0.8, EZ))},0)`}>
      <MinuteRing t={t} x={560} y={440} r={200} run={(t * 0.35) % 1} />
    </g>
    <Pop x={560} y={790} t={t} at={part}><Pill x={560} y={790} s="the first minute" bg={GOLD} size={36} /></Pop>
    <Pop x={1400} y={790} t={t} at={trade - 0.1}><Pill x={1400} y={790} s="can you trade it?" size={44} /></Pop>
    <Link x1={780} y1={440} x2={1180} y2={440} t={t} at={trade} d={0.35} c={C.peach} />
  </Svg>;
};
