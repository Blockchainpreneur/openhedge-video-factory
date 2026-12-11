// HFPAPER v1 · 07_cash — Q4 "Which fall hardest?" Clue one: months of cash left the day before the deal.
// Printed numbers (all SRC.cash): ≥ 2 yrs → −5.5% (20 days) · < 6 mo → −12.7% · "×2+" (spoken "more than double") · −73% a year later (spoken "over 73%").
// Bars TO SCALE (24 px per %). The 6–24 mo bucket is a DASHED EMPTY slot with NO value (DONT_PRINT.cashMid). Runway rings: 24 ticks = 24 months; only the bucket
// boundaries are drawn (full ring for ≥ 2 yrs, 6 ticks for < 6 mo, dashed for the middle). The 1-year bar is a 100% frame with the 73% drop TO SCALE.
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, LILAC, POS, NEG, C, display, Link, Pulse, TickRing, arc, count, pct, Strike } from "../motifs";
import { QMark } from "../story";
import { Pop, Halo, drift, back } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { Chip } from "../../trump/figs/03";
import { Charge, WHalo } from "../../trump/figs/01";
import { Arrow5 } from "./05";
import { SRC } from "../data";

const K = SRC.cash;

/** cash-runway ring: 24 ticks (months); `lit` = ticks lit (peach), `dashed` = empty bucket ring. */
export const Runway7: React.FC<{ t: number; x: number; y: number; r?: number; lit: number; dashed?: boolean; e?: number; ph?: number }> = ({ t, x, y, r = 70, lit, dashed = false, e = 1, ph = 0 }) => {
  const k = c01(e); if (k <= 0) return null;
  return <g opacity={k} transform={`translate(${x},${y}) scale(${0.6 + 0.4 * k}) translate(${-x},${-y})`}>
    <circle cx={x} cy={y} r={r + 14 + 3 * Math.sin(t * 2 + ph)} fill="none" stroke={C.peach} strokeOpacity={dashed ? 0.12 : 0.22} strokeWidth={1.2} strokeDasharray="2 7" />
    <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.5)" stroke={dashed ? W(0.35) : W(0.3)} strokeWidth={1.4} strokeDasharray={dashed ? "6 8" : undefined} />
    {Array.from({ length: 24 }, (_, i) => { const a = -Math.PI / 2 + (i / 24) * Math.PI * 2; const on = i < lit && !dashed;
      return <line key={i} x1={x + Math.cos(a) * (r - 12)} y1={y + Math.sin(a) * (r - 12)} x2={x + Math.cos(a) * (r + (on ? 8 : 3))} y2={y + Math.sin(a) * (r + (on ? 8 : 3))} stroke={on ? C.peach : W(dashed ? 0.25 : 0.35)} strokeWidth={on ? 2.6 : 1.2} strokeDasharray={dashed ? "2 3" : undefined} />; })}
    {!dashed && lit > 0 && <path d={arc(x, y, r - 22, 0, Math.max(0.001, lit / 24))} fill="none" stroke={C.peach} strokeWidth={3} strokeLinecap="round" />}
  </g>;
};

// ═════ q → clue · Ladder children (Q4 lit, mint): coral down-arrows orbit the Q4 ring on "which stocks", drop on "fall", one big arrow + halo on "hardest".  b = [q2, stocks, fall, hardest]
export const F7Open: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [q2, stocks, fall, hard] = b; const cx = 560, cy = 500, r = 268; const N = 9;
  return <g>
    <Rings x={cx} y={cy} t={t} at={0.03} c={POS} R={620} n={4} />
    <TickRing x={cx} y={cy} r={440} t={t} n={120} major={10} c={W(0.2)} spin={-3} e={rp(t, 0.1, 1)} />
    {Array.from({ length: N }, (_, i) => { const e = back(t, q2 + i * 0.05, 0.4); if (e <= 0) return null; const a = (i / N) * Math.PI * 2 + t * 0.1 + 0.3;
      const drop = rp(t, fall + i * 0.03, 0.5, EIO) * (30 + (i % 3) * 18); const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r + drop; const big = i === 4 ? rp(t, hard, 0.4) : 0;
      return <g key={i} opacity={(0.8 + 0.2 * Math.sin(t * 3 + i)) * (1 - 0.5 * rp(t, hard, 0.4) * (i === 4 ? 0 : 1))}>
        <Arrow5 x1={x} y1={y - 18 * e * (1 + big)} x2={x} y2={y + 18 * e * (1 + big)} c={NEG} w={3 + 2 * big} head={10 + 8 * big} />
      </g>; })}
    {t >= stocks && <Pulse x={cx} y={cy} t={t} at={stocks} c={NEG} R={360} n={2} />}
    {t >= hard && (() => { const a = (4 / N) * Math.PI * 2 + t * 0.1 + 0.3; const drop = 30 + 18; return <Halo x={cx + Math.cos(a) * r} y={cy + Math.sin(a) * r + drop} t={t} at={hard} c={NEG} r0={30} R={110} />; })()}
    <Pop x={1400} y={850} t={t} at={fall}><Pill x={1400} y={850 + drift(t, 0, 3)} s="fall the hardest?" bg={NEG} size={32} /></Pop>
  </g>;
};

// ═════ clue → two · clue one: a big peach cash ring drains (schematic, no value) "how much cash is left"; for every deal (GOLD dots) the months of cash get checked
// (a peach ring springs round each dot); "the day before the deal": a 2-cell calendar strip, a pin drops on day −1 next to the GOLD deal day.
//   b = [clue, one, clue2, cash, left, pull, every, checked, months, pull2, before, deal]
export const F7Clue: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [clue, one, clue2, cash, left, pull, every, chk, mon, pull2, before, deal] = b;
  const CX = 480, CY = 470, RR = 210; const drain = (t * 0.25) % 1;
  const cols = 8, rows = 4, GX = 1130, GY = 250, ST = 82;
  return <Svg>
    <Pop x={CX} y={120} t={t} at={clue}><Chip x={CX} y={120} s="clue 1" t={t} on={1} c={C.peach} size={38} /></Pop>
    {t >= one && <Halo x={CX} y={120} t={t} at={one} c={C.peach} r0={60} R={90} />}
    {/* the cash ring */}
    <g opacity={rp(t, clue2 - 0.1, 0.5)}>
      <TickRing x={CX} y={CY} r={RR + 26} t={t} n={24} major={6} c={C.peach} spin={-5} e={rp(t, clue2, 0.9)} o={0.7} />
      <circle cx={CX} cy={CY} r={RR} fill="rgba(4,9,13,0.5)" stroke={W(0.25)} strokeWidth={1.6} />
      <path d={arc(CX, CY, RR - 30, 0, Math.max(0.02, 1 - drain))} fill="none" stroke={C.peach} strokeWidth={8} strokeLinecap="round" />
      <path d={arc(CX, CY, RR - 30, 0, Math.max(0.02, 1 - drain))} fill="none" stroke={C.peach} strokeOpacity={0.16} strokeWidth={26} />
      {/* coins = cash */}
      {Array.from({ length: 14 }, (_, i) => { const a = i * 2.39996 + t * 0.15; const rr = 18 * Math.sqrt(i + 1); const lost = ((drain * 14) > 14 - i - 1) ? 1 : 0;
        return <circle key={i} cx={CX + Math.cos(a) * rr} cy={CY + Math.sin(a) * rr} r={9} fill="none" stroke={C.peach} strokeWidth={2} opacity={lost ? 0.15 : 0.8} />; })}
    </g>
    {t >= cash && <Pulse x={CX} y={CY} t={t} at={cash} c={C.peach} R={300} n={2} />}
    <Pop x={CX} y={CY + RR + 90} t={t} at={left - 0.1}><Pill x={CX} y={CY + RR + 90 + drift(t, 1, 3)} s="cash left" bg={C.peach} size={34} /></Pop>
    {/* every deal */}
    {Array.from({ length: cols * rows }, (_, i) => { const x = GX + (i % cols) * ST, y = GY + Math.floor(i / cols) * ST; const e = back(t, pull + i * 0.02, 0.35); if (e <= 0) return null;
      const ck = rp(t, chk + i * 0.03, 0.35);
      return <g key={i}>
        <circle cx={x} cy={y} r={8 * e} fill={GOLD} opacity={0.6 + 0.4 * Math.sin(t * 3 + i)} />
        {ck > 0 && <circle cx={x} cy={y} r={24 * ck} fill="none" stroke={C.peach} strokeWidth={2} strokeDasharray={`${ck * 150} 200`} />}
      </g>; })}
    <Pop x={GX + 3.5 * ST} y={150} t={t} at={every}><Chip x={GX + 3.5 * ST} y={150} s="every deal" t={t} on={1} c={GOLD} size={32} /></Pop>
    <Pop x={GX + 3.5 * ST} y={GY + rows * ST + 10} t={t} at={mon}><Lb x={GX + 3.5 * ST} y={GY + rows * ST + 20} s="months of cash" size={34} c={C.peach} /></Pop>
    {t >= mon && <Pulse x={GX + 3.5 * ST} y={GY + 1.5 * ST} t={t} at={mon} c={C.peach} R={320} n={2} />}
    {/* calendar strip: day −1 | deal */}
    {[0, 1].map((k) => { const x = 1300 + k * 200, y = 790; const e = back(t, pull2 + k * 0.12, 0.4); if (e <= 0) return null; const col = k === 0 ? C.peach : GOLD;
      return <g key={k} transform={`translate(${x},${y}) scale(${e}) translate(${-x},${-y})`}>
        <rect x={x - 80} y={y - 60} width={160} height={120} rx={12} fill="rgba(4,9,13,0.6)" stroke={col} strokeWidth={k === 1 && t >= deal ? 3 : 2} />
        <line x1={x - 80} x2={x + 80} y1={y - 26} y2={y - 26} stroke={col} strokeWidth={1.6} />
        <text x={x} y={y + 34} textAnchor="middle" fill={col} fontFamily={display} fontSize={34}>{k === 0 ? "day −1" : "deal"}</text>
      </g>; })}
    {t >= before && (() => { const p = rp(t, before, 0.4, EZ); const y = lerp(640, 710, p); return <g><line x1={1300} x2={1300} y1={y - 30} y2={y + 6} stroke="#fff" strokeWidth={3} /><circle cx={1300} cy={y - 34} r={11} fill="#fff" />
      {p >= 1 && <Halo x={1300} y={710} t={t} at={before + 0.4} c="#fff" r0={20} R={70} />}</g>; })()}
    {t >= deal && <Pulse x={1500} y={790} t={t} at={deal} c={GOLD} R={160} n={2} />}
  </Svg>;
};

// ═════ two → yr · the buckets TO SCALE (24 px per %): ≥ 2 yrs → −5.5% (pill_down) | 6–24 mo DASHED EMPTY | < 6 mo → riser charge → −12.7% (slam + shake) ; "×2+" bracket.
//   b = [two, years, more, k55, twenty, days, six, months, k127, seven, dbl, double]
export const F7Bars: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [two, yrs, more, k55, tw, days, six, mon, k127, sev, dbl, dble] = b;
  const XS = [480, 960, 1440], Y0 = 390, SC = 24, BW = 170, BOT = 720; const h55 = -K.over2y * SC, h127 = -K.under6m * SC;
  const sh = shake(t, k127, 14); const g55 = rp(t, k55, 0.55, EZ); const g127 = t >= k127 ? Math.min(1.12, 1.12 - 0.12 * rp(t, k127 + 0.25, 0.3)) * rp(t, k127, 0.25, EIO) : 0;
  const heads = ["≥ 2 yrs", "6–24 mo", "< 6 mo"]; const hAt = [two, more + 0.3, six];
  return <Svg>
    <g transform={`translate(${sh},0)`}>
      <line x1={260} x2={lerp(260, 1660, rp(t, two, 0.7, EZ))} y1={Y0} y2={Y0} stroke={W(0.6)} strokeWidth={2} />
      <Lb x={240} y={Y0 + 10} s="0%" size={28} c={W(0.6)} a="end" o={rp(t, two, 0.4)} />
      {/* runway rings + bucket heads */}
      <Runway7 t={t} x={XS[0]} y={200} lit={24} e={rp(t, two, 0.5)} />
      <Runway7 t={t} x={XS[1]} y={200} lit={0} dashed e={rp(t, more + 0.3, 0.5)} ph={1} />
      <Runway7 t={t} x={XS[2]} y={200} lit={6} e={rp(t, six, 0.5)} ph={2} />
      {heads.map((s, i) => <Pop key={i} x={XS[i]} y={318} t={t} at={hAt[i]}><Lb x={XS[i]} y={330} s={s} size={36} c={i === 1 ? W(0.55) : C.peach} /></Pop>)}
      {t >= yrs && <Halo x={XS[0]} y={200} t={t} at={yrs} c={C.peach} r0={70} R={80} />}
      {/* containers (neutral, dashed) */}
      {XS.map((x, i) => <rect key={i} x={x - BW / 2} y={Y0} width={BW} height={(BOT - Y0) * rp(t, hAt[i], 0.5, EZ)} rx={6} fill="none" stroke={W(i === 1 ? 0.35 : 0.18)} strokeWidth={1.6} strokeDasharray="6 8" />)}
      {/* ≥ 2 yrs */}
      {g55 > 0 && <><rect x={XS[0] - BW / 2} y={Y0} width={BW} height={h55 * g55} rx={4} fill={NEG} fillOpacity={0.18} stroke={NEG} strokeWidth={2.4} />
        <rect x={XS[0] - BW / 2 + 8} y={Y0 + h55 * g55 - 3} width={BW - 16} height={3} fill={NEG} opacity={0.5 + 0.5 * Math.sin(t * 4)} /></>}
      {t >= k55 && <g opacity={rp(t, k55, 0.2)} transform={`translate(0,${-80 * (1 - rp(t, k55, 0.45, EZ))})`}><Big x={XS[0]} y={Y0 + h55 + 84} s={pct(K.over2y, "", 1)} size={76} c={NEG} /></g>}
      {t >= k55 && <Rings x={XS[0]} y={Y0 + h55} t={t} at={k55} c={NEG} R={200} n={2} />}
      <Pop x={XS[1]} y={800} t={t} at={tw}><Pill x={XS[1]} y={800 + drift(t, 0, 3)} s="20 days" size={34} /></Pop>
      {t >= days && <Pulse x={XS[1]} y={800} t={t} at={days} c="#fff" R={140} n={2} />}
      {/* < 6 mo */}
      <Charge x={XS[2]} y={200} t={t} end={six} d={1} c={C.peach} R={380} />
      {t >= mon && <Halo x={XS[2]} y={200} t={t} at={mon} c={C.peach} r0={70} R={90} />}
      {g127 > 0 && <><rect x={XS[2] - BW / 2} y={Y0} width={BW} height={h127 * g127} rx={4} fill={NEG} fillOpacity={0.2} stroke={NEG} strokeWidth={2.8} />
        <rect x={XS[2] - BW / 2 + 8} y={Y0 + h127 * g127 - 3} width={BW - 16} height={3} fill={NEG} opacity={0.5 + 0.5 * Math.sin(t * 4)} /></>}
      {t >= k127 && <><Rings x={XS[2]} y={Y0 + h127} t={t} at={k127 + 0.25} c={NEG} R={360} n={4} />
        <g transform={`translate(${XS[2]},${Y0 + h127 + 120}) scale(${slam(t, k127 + 0.2) || 0}) translate(${-XS[2]},${-Y0 - h127 - 120})`}>
          <Big x={XS[2]} y={Y0 + h127 + 120} s={pct(K.under6m, "", 1)} size={116} c={NEG} /></g></>}
      {t >= sev && <WHalo x={XS[2]} y={Y0 + h127 + 80} w={420} h={120} t={t} at={sev} c={NEG} R={60} />}
      {/* ×2+ : the −5.5 level carried across, bracket to −12.7 */}
      {t >= dbl && <><path d={`M${XS[0] + BW / 2},${Y0 + h55} H${lerp(XS[0] + BW / 2, XS[2] + BW / 2 + 60, rp(t, dbl, 0.6, EIO))}`} stroke={W(0.5)} strokeWidth={2} strokeDasharray="4 8" />
        <path d={`M${XS[2] + BW / 2 + 60},${Y0 + h55} V${lerp(Y0 + h55, Y0 + h127, rp(t, dbl + 0.4, 0.4, EIO))}`} stroke="#fff" strokeWidth={3} />
        {[Y0 + h55, Y0 + h127].map((y, i) => <line key={i} x1={XS[2] + BW / 2 + 48} x2={XS[2] + BW / 2 + 72} y1={y} y2={y} stroke="#fff" strokeWidth={3} opacity={rp(t, dbl + 0.4 * i, 0.3)} />)}</>}
      <Pop x={XS[2] + BW / 2 + 160} y={Y0 + (h55 + h127) / 2} t={t} at={dble - 0.2}><Pill x={XS[2] + BW / 2 + 160} y={Y0 + (h55 + h127) / 2} s="×2+" size={48} /></Pop>
      {t >= dble && <WHalo x={XS[2] + BW / 2 + 160} y={Y0 + (h55 + h127) / 2} w={160} h={90} t={t} at={dble} c="#fff" R={60} />}
    </g>
  </Svg>;
};

// ═════ yr → joke · a year later: callback "< 6 mo · −12.7%" (small), a 12-month ring sweeps, then the CRASH: a 100% price frame loses 73% (TO SCALE, coral plunge + shake),
// "−73%" counts in and lands by "seventy-three", "over" + "typical stock".  b = [yr, year, later, k73, typical, down, over, seventy, percent]
export const F7Year: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [yr, year, later, k73, typ, down, over, sev, pc] = b;
  const MX = 700, MY = 450, MR = 160; const sw = rp(t, year, 1.0, EIO);
  const FX = 1180, FT = 200, FH = 520, FW = 160; const plunge = rp(t, k73, 0.7, EIO); const v = t >= k73 ? count(t, k73 + 0.3, Math.max(0.5, sev - k73 - 0.4), -K.under6mYear) : 0;
  const sh = shake(t, k73, 18);
  return <Svg>
    <g transform={`translate(${sh},0)`}>
      {/* callback */}
      <g opacity={0.55}><Runway7 t={t} x={260} y={220} r={56} lit={6} e={rp(t, 0.05, 0.5)} /></g>
      <Lb x={260} y={330} s="< 6 mo" size={30} c={C.peach} o={rp(t, 0.1, 0.4)} />
      <Lb x={260} y={390} s={pct(K.under6m, "", 1)} size={44} c={NEG} o={rp(t, 0.15, 0.4)} />
      <Link x1={330} y1={250} x2={MX - MR - 30} y2={MY - 60} t={t} at={yr} d={0.5} c={C.peach} />
      {/* one year */}
      <g opacity={rp(t, yr, 0.4)}>
        <circle cx={MX} cy={MY} r={MR} fill="rgba(4,9,13,0.5)" stroke={W(0.3)} strokeWidth={1.6} />
        {Array.from({ length: 12 }, (_, i) => { const a = -Math.PI / 2 + (i / 12) * Math.PI * 2; const on = i / 12 < sw; return <line key={i} x1={MX + Math.cos(a) * (MR - 16)} y1={MY + Math.sin(a) * (MR - 16)} x2={MX + Math.cos(a) * (MR + (on ? 12 : 4))} y2={MY + Math.sin(a) * (MR + (on ? 12 : 4))} stroke={on ? C.peach : W(0.4)} strokeWidth={on ? 3 : 1.4} />; })}
        <path d={arc(MX, MY, MR - 34, 0, Math.max(0.001, sw))} fill="none" stroke={C.peach} strokeWidth={4} strokeLinecap="round" />
        <line x1={MX} y1={MY} x2={MX + Math.cos(-Math.PI / 2 + sw * Math.PI * 2) * (MR - 44)} y2={MY + Math.sin(-Math.PI / 2 + sw * Math.PI * 2) * (MR - 44)} stroke={C.peach} strokeWidth={3.5} strokeLinecap="round" />
        <circle cx={MX} cy={MY} r={7} fill={C.peach} />
        <TickRing x={MX} y={MY} r={MR + 30} t={t} n={60} major={5} c={W(0.2)} spin={5} />
      </g>
      <Pop x={MX} y={MY + MR + 100} t={t} at={later - 0.1}><Pill x={MX} y={MY + MR + 100 + drift(t, 1, 3)} s="1 year later" size={36} /></Pop>
      {t >= year + 1 && <Halo x={MX} y={MY} t={t} at={year + 1} c={C.peach} r0={MR} R={90} />}
      {/* the 100 % frame, 73 % lost TO SCALE */}
      <g opacity={rp(t, yr + 0.3, 0.5)}>
        <rect x={FX - FW / 2} y={FT} width={FW} height={FH} rx={6} fill="rgba(4,9,13,0.5)" stroke={W(0.55)} strokeWidth={2} />
        <Lb x={FX} y={FT - 24} s="price" size={30} c={W(0.7)} />
      </g>
      {t >= k73 && <><rect x={FX - FW / 2} y={FT} width={FW} height={FH * (-K.under6mYear / 100) * plunge} rx={6} fill={NEG} fillOpacity={0.28} stroke={NEG} strokeWidth={2.6} />
        <line x1={FX - FW / 2 - 20} x2={FX + FW / 2 + 20} y1={FT + FH * (-K.under6mYear / 100) * plunge} y2={FT + FH * (-K.under6mYear / 100) * plunge} stroke={NEG} strokeWidth={3} />
        <Rings x={FX} y={FT + FH * 0.73} t={t} at={k73 + 0.6} c={NEG} R={380} n={4} />
        <Arrow5 x1={FX + FW / 2 + 40} y1={FT + 20} x2={FX + FW / 2 + 40} y2={FT + 20 + (FH * 0.73 - 40) * plunge} c={NEG} w={4} head={20} /></>}
      {t >= k73 && <g transform={`translate(1560,500) scale(${t >= sev ? slam(t, sev) : 1}) translate(-1560,-500)`}><Big x={1560} y={500} s={pct(-Math.round(v))} size={170} c={NEG} /></g>}
      <Pop x={1560} y={280} t={t} at={over}><Lb x={1560} y={280} s="down over" size={36} c={W(0.85)} /></Pop>
      {t >= down && <Pulse x={1560} y={460} t={t} at={down} c={NEG} R={240} n={2} />}
      <Pop x={1560} y={600} t={t} at={typ}><Pill x={1560} y={600 + drift(t, 2, 3)} s="typical stock" bg={NEG} size={32} /></Pop>
      {t >= sev && <WHalo x={1560} y={445} w={400} h={150} t={t} at={sev} c={NEG} R={80} />}
      {t >= pc && <Halo x={1560} y={445} t={t} at={pc} c={NEG} r0={120} R={120} />}
    </g>
  </Svg>;
};

// ═════ joke → loop · "Six months of cash isn't a runway" (peach runway strip, struck on "runway") → "It's a countdown" (the strip curls into a 6-tick countdown dial, 6 → 0).
//   b = [joke, months, cash, runway, joke2, countdown]
export const F7Joke: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [joke, mon, cash, rw, j2, cd] = b;
  const rwE = rp(t, joke, 0.7, EZ) * (1 - rp(t, j2, 0.4)); const dial = rp(t, j2, 0.5, EZ); const run = rp(t, j2 + 0.2, 1.6, (x) => x); const n = Math.max(0, Math.ceil(6 * (1 - run)));
  const X0 = 300, X1 = 1620, Y = 520;
  return <Svg>
    <g opacity={rwE}>
      <rect x={X0} y={Y - 60} width={(X1 - X0) * rp(t, joke, 0.8, EZ)} height={120} rx={10} fill="rgba(242,211,190,0.05)" stroke={C.peach} strokeWidth={2.2} />
      {Array.from({ length: 16 }, (_, i) => <line key={i} x1={X0 + 40 + i * 80 + ((t * 80) % 80)} x2={X0 + 80 + i * 80 + ((t * 80) % 80)} y1={Y} y2={Y} stroke={C.peach} strokeWidth={4} opacity={X0 + 80 + i * 80 + ((t * 80) % 80) < X0 + (X1 - X0) * rp(t, joke, 0.8, EZ) ? 0.7 : 0} />)}
      {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={X0 + 20 + i * 14} cy={Y - 40 + (i % 2) * 80} r={4} fill={C.peach} opacity={0.4 + 0.4 * Math.sin(t * 5 + i)} />)}
      <Pop x={X0 + 140} y={Y - 140} t={t} at={mon - 0.1}><Pill x={X0 + 140} y={Y - 140} s="6 months" bg={C.peach} size={34} /></Pop>
      <Pop x={X0 + 420} y={Y - 140} t={t} at={cash}><Lb x={X0 + 420} y={Y - 128} s="of cash" size={34} c={C.peach} /></Pop>
      <Lb x={(X0 + X1) / 2} y={Y + 140} s="runway" size={56} c="#fff" o={rp(t, rw - 0.3, 0.3)} />
      <Strike x={(X0 + X1) / 2} y={Y + 122} w={280} t={t} at={rw + 0.1} />
    </g>
    {/* countdown dial */}
    {dial > 0 && <g opacity={dial} transform={`translate(960,${470}) scale(${0.5 + 0.5 * back(t, j2, 0.5)}) translate(-960,-470)`}>
      <circle cx={960} cy={470} r={230} fill="rgba(4,9,13,0.55)" stroke={W(0.3)} strokeWidth={1.6} />
      <TickRing x={960} y={470} r={256} t={t} n={60} major={10} c={C.peach} spin={-8} o={0.6} />
      {Array.from({ length: 6 }, (_, i) => { const a = -Math.PI / 2 + (i / 6) * Math.PI * 2; const on = i < n; return <line key={i} x1={960 + Math.cos(a) * 196} y1={470 + Math.sin(a) * 196} x2={960 + Math.cos(a) * 236} y2={470 + Math.sin(a) * 236} stroke={on ? C.peach : W(0.25)} strokeWidth={on ? 6 : 2} strokeLinecap="round" />; })}
      <path d={arc(960, 470, 170, 0, Math.max(0.001, 1 - run))} fill="none" stroke={NEG} strokeWidth={10} strokeLinecap="round" />
      <path d={arc(960, 470, 170, 0, Math.max(0.001, 1 - run))} fill="none" stroke={NEG} strokeOpacity={0.18} strokeWidth={30} />
      <Big x={960} y={520} s={`${n}`} size={150} c="#fff" />
    </g>}
    {t >= j2 && <Rings x={960} y={470} t={t} at={j2} c={C.peach} R={420} n={3} />}
    <Pop x={960} y={820} t={t} at={cd}><Pill x={960} y={820 + drift(t, 1, 3)} s="countdown" bg={NEG} size={40} /></Pop>
    {t >= cd && <><Halo x={960} y={470} t={t} at={cd} c={NEG} r0={230} R={120} /><WHalo x={960} y={820} w={300} h={80} t={t} at={cd} c={NEG} R={60} /></>}
  </Svg>;
};

// ═════ loop → end · "clue two is stranger": clue 1 (cash ring, checked) and clue 2 (LILAC) chips; "isn't on the balance sheet" = a thin-line balance sheet, struck on "sheet";
// "it's on a calendar" = a month grid pops, one cell pulsing (the open loop) + "?".  b = [loop, clue, two, stranger, loop2, balance, sheet, loop3, calendar]
export const F7Loop: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [loop, clue, two, str, loop2, bal, sheet, loop3, cal] = b;
  const BX = 620, BY = 520, GX = 1340, GY = 520, CS = 74;
  return <Svg>
    <Pop x={330} y={170} t={t} at={0.05}><Chip x={330} y={170} s="clue 1 · cash" t={t} on={1} c={C.peach} size={32} /></Pop>
    <g transform="translate(475,170)" opacity={rp(t, 0.3, 0.3)}><circle r={20} fill={POS} /><path d="M-8,0 L-2,7 L9,-7" fill="none" stroke="#0A0A0A" strokeWidth={3.5} strokeLinecap="round" /></g>
    <Pop x={760} y={170} t={t} at={two}><Chip x={760} y={170} s="clue 2" t={t} on={1} c={LILAC} size={38} /></Pop>
    {t >= two && <Halo x={760} y={170} t={t} at={two} c={LILAC} r0={60} R={100} />}
    {t >= str && <Pulse x={760} y={170} t={t} at={str} c={LILAC} R={220} n={3} />}
    {t >= clue && <Link x1={430} y1={170} x2={680} y2={170} t={t} at={clue} d={0.4} c={LILAC} />}
    {/* balance sheet */}
    {t >= loop2 && <g opacity={1 - 0.55 * rp(t, sheet + 0.3, 0.5)} transform={`translate(${BX},${BY}) scale(${back(t, loop2, 0.45)}) translate(${-BX},${-BY})`}>
      <rect x={BX - 170} y={BY - 200} width={340} height={400} rx={14} fill="rgba(4,9,13,0.65)" stroke={W(0.6)} strokeWidth={2} />
      <line x1={BX} x2={BX} y1={BY - 140} y2={BY + 170} stroke={W(0.3)} strokeWidth={1.4} />
      <line x1={BX - 150} x2={BX + 150} y1={BY - 140} y2={BY - 140} stroke={W(0.5)} strokeWidth={2} />
      {Array.from({ length: 7 }, (_, i) => <g key={i}>
        <line x1={BX - 150} x2={BX - 150 + 120 * rp(t, loop2 + 0.2 + i * 0.06, 0.3)} y1={BY - 100 + i * 40} y2={BY - 100 + i * 40} stroke={i === 2 ? C.peach : W(0.45)} strokeWidth={i === 2 ? 4 : 2} />
        <line x1={BX + 20} x2={BX + 20 + 120 * rp(t, loop2 + 0.3 + i * 0.06, 0.3)} y1={BY - 100 + i * 40} y2={BY - 100 + i * 40} stroke={W(0.45)} strokeWidth={2} />
      </g>)}
      <Lb x={BX} y={BY - 160} s="balance sheet" size={32} c="#fff" />
    </g>}
    {t >= bal && <Halo x={BX} y={BY} t={t} at={bal} c="#fff" r0={200} R={80} />}
    {t >= sheet && <><line x1={BX - 200} y1={BY + 230} x2={lerp(BX - 200, BX + 200, rp(t, sheet, 0.35, EIO))} y2={lerp(BY + 230, BY - 230, rp(t, sheet, 0.35, EIO))} stroke={NEG} strokeWidth={6} strokeLinecap="round" />
      <line x1={BX + 200} y1={BY + 230} x2={lerp(BX + 200, BX - 200, rp(t, sheet + 0.15, 0.35, EIO))} y2={lerp(BY + 230, BY - 230, rp(t, sheet + 0.15, 0.35, EIO))} stroke={NEG} strokeWidth={6} strokeLinecap="round" /></>}
    {/* calendar */}
    {t >= loop3 && <g transform={`translate(${GX},${GY}) scale(${back(t, loop3, 0.45)}) translate(${-GX},${-GY})`}>
      <rect x={GX - 3.5 * CS - 20} y={GY - 2.5 * CS - 80} width={7 * CS + 40} height={5 * CS + 100} rx={16} fill="rgba(4,9,13,0.65)" stroke={LILAC} strokeWidth={2.2} />
      <line x1={GX - 3.5 * CS - 20} x2={GX + 3.5 * CS + 20} y1={GY - 2.5 * CS - 20} y2={GY - 2.5 * CS - 20} stroke={LILAC} strokeWidth={2} />
      {[-2, 2].map((k) => <rect key={k} x={GX + k * CS - 6} y={GY - 2.5 * CS - 100} width={12} height={40} rx={4} fill={LILAC} />)}
      {Array.from({ length: 35 }, (_, i) => { const x = GX + ((i % 7) - 3) * CS, y = GY + (Math.floor(i / 7) - 2) * CS + 10; const pin = i === 17; const e = rp(t, loop3 + 0.1 + i * 0.012, 0.25);
        const pu = pin && t >= cal ? 0.5 + 0.5 * Math.sin((t - cal) * 7) : 0;
        return <g key={i} opacity={e}>
          <rect x={x - CS / 2 + 5} y={y - CS / 2 + 5} width={CS - 10} height={CS - 10} rx={8} fill={pin && t >= cal ? LILAC : "none"} fillOpacity={0.15 + 0.3 * pu} stroke={pin && t >= cal ? LILAC : W(0.3)} strokeWidth={pin && t >= cal ? 3 : 1.2} />
        </g>; })}
    </g>}
    {t >= cal && <><Halo x={GX + 0 * CS} y={GY + 0 * CS + 10} t={t} at={cal} c={LILAC} r0={40} R={110} /><Rings x={GX} y={GY + 10} t={t} at={cal} c={LILAC} R={300} n={3} /></>}
    {t >= loop3 && <QMark t={t} x={1790} y={170} size={120} at={loop3 + 0.3} fs={false} />}
  </Svg>;
};
