// LEGENDS v1 · 06_bottom — the bottom of the table: Munger 6% († 2023, last stretch dashed), Klarman 5, Soros 4.8 vs the S&P line;
// Soros: globe vs his 13F receipt; Rivian 35% of the Q4 2021 13F → −78% from the Feb 14, 2022 buy (+ a thin electric truck);
// Icahn −7.8%/yr; 52% Icahn Enterprises (self-loop); $56.08 → $6.5 step-down; ≈ −6%/yr with payouts; fan letter signed "$"; hook: the winners light mint.
import React from "react";
import { PersonBadge, LogoAt } from "../../gpt2/media";
import { Rings } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, Glow, dr, path, count, TickRing, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, C, Legends25, legendPos, RateBars, Receipt } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { ix, pop, ddr, MiniField, Donut } from "./04";

const MUN = ix("Munger"), KLA = ix("Klarman"), SOR = ix("Soros"), ICA = ix("Icahn");
const lagCol = (k: number[]) => (i: number) => (k.includes(i) ? NEG : undefined);

// ── mun → exc → kla → sor · three badges on top, linked to their bars; S&P 13.7 dashed line; a 2016–2026 test strip whose last stretch goes dashed + "† 2023".
export const Bottom: React.FC<{ t: number; b6: number; bLast: number; bExc: number; bKla: number; b5: number; bSor: number; b48: number; bStrip: number }> = ({ t, b6, bLast, bExc, bKla, b5, bSor, b48, bStrip }) => {
  const BX = 700, SC = 52, Y0 = 470, G = 120; const TX0 = 420, TX1 = 1500, TY = 880; const xy = (y: number) => lerp(TX0, TX1, (y - 2016) / 10);
  const last = rp(t, bLast, 0.8, EZ); const ex = rp(t, bExc, 0.5, EZ);
  const B = [{ x: 420, at: 0 }, { x: 960, at: bKla }, { x: 1500, at: bSor }];
  return <>
    <Svg>
      <RateBars t={t} x={BX} y={Y0} gap={G} scale={SC} size={60} ref={{ v: SRC.spx, l: "S&P 500 13.7%", at: 0.3 }}
        rows={[{ l: "Munger", v: SRC.munger, c: NEG, d: 0 }, { l: "Klarman", v: SRC.klarman, c: NEG, d: 0 }, { l: "Soros", v: SRC.soros, c: NEG }]} land={[b6 - 0.3, b5 - 0.3, b48 - 0.3]} />
      {B.map((b, i) => { const e = rp(t, b.at + 0.3, 0.6, EZ); return <g key={i}>{ddr(`M${b.x},${300} L${BX - 150},${Y0 + i * G - 10}`, e, W(0.35), 1.2)}</g>; })}
      <g {...pop(t, bStrip, 0.6)}><line x1={TX0} x2={TX1} y1={TY} y2={TY} stroke={W(0.4)} strokeWidth={1.4} />
      {dr(`M${TX0},${TY} L${xy(2023)},${TY}`, rp(t, bStrip, 1.0, EIO), NEG, 2.4)}
      <g opacity={last}><rect x={xy(2023)} y={TY - 16} width={xy(2026) - xy(2023)} height={32} rx={4} fill="none" stroke={NEG} strokeWidth={1.6} strokeDasharray="5 6" /></g>
      {[2016, 2018, 2020, 2022, 2024, 2026].map((y) => <g key={y}><line x1={xy(y)} x2={xy(y)} y1={TY - 10} y2={TY + 10} stroke={W(0.5)} /><Lb x={xy(y)} y={TY + 46} s={`${y}`} size={28} c={W(0.5)} /></g>)}</g>
      <g opacity={ex} transform={`translate(${xy(2023)},${TY - 50})`}><Big x={0} y={0} s="† 2023" size={56} c={NEG} /></g>
      {t > bExc && <Rings x={xy(2023)} y={TY} t={t} at={bExc} c={NEG} R={140} n={2} />}
      <g opacity={0.6}><Legends25 t={t} x={1640} y={640} R={140} node={9} col={(i) => (i === MUN || (i === KLA && t > bKla) || (i === SOR && t > bSor) ? NEG : undefined)} /></g>
      {[MUN, KLA, SOR].map((i, k) => { const e = rp(t, [0.3, bKla + 0.3, bSor + 0.3][k], 0.6, EZ); const q = legendPos(i, 1640, 640, 140, t, 2); return <g key={i}>{ddr(`M${BX + [SRC.munger, SRC.klarman, SRC.soros][k] * SC + 140},${Y0 + k * G} L${q.x},${q.y}`, e, NEG, 1.2, { strokeOpacity: 0.5 })}</g>; })}
    </Svg>
    {B.map((b, i) => <PersonBadge key={i} slug={["charlie-munger", "seth-klarman", "george-soros"][i]} name={["Charlie Munger", "Seth Klarman", "George Soros"][i]} t={t} at={b.at} x={b.x} y={180} r={82} />)}
  </>;
};

const Globe: React.FC<{ t: number; x: number; y: number; r: number; half: number; e: number }> = ({ t, x, y, r, half, e }) => <g transform={`translate(${x},${y})`} opacity={c01(e * 2)}>
  <circle r={r} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.2} pathLength={1} strokeDasharray={`${e} 1`} />
  {[0, 1, 2, 3, 4, 5].map((k) => { const ph = ((k / 6 + t * 0.06) % 1); const rx = Math.abs(Math.cos(ph * Math.PI)) * r; return <ellipse key={k} rx={rx} ry={r} fill="none" stroke={W(0.35)} strokeWidth={1.2} />; })}
  {[-0.6, -0.3, 0, 0.3, 0.6].map((v) => <ellipse key={v} cx={0} cy={v * r} rx={Math.sqrt(1 - v * v) * r} ry={Math.sqrt(1 - v * v) * r * 0.12} fill="none" stroke={W(0.3)} strokeWidth={1} />)}
  {half > 0 && Array.from({ length: 90 }, (_, k) => { const a = (k * 2.39996) % (Math.PI * 2); const rr = r * 0.92 * Math.sqrt((k + 0.5) / 90); const px = Math.cos(a) * rr, py = Math.sin(a) * rr; if (px > 0) return null;
    return <circle key={k} cx={px} cy={py} r={3} fill={C.peach} opacity={c01(half * 2 - k / 90)} />; })}
</g>;

// ── ctrl → nope · globe, half of it lights on "half" ("the internet"); Soros badge; on "his thirteen F" his receipt slides in + "4.8%" coral.
export const SorosWorld: React.FC<{ t: number; bHalf: number; bWorld: number; bNope: number; bWord: number }> = ({ t, bHalf, bWorld, bNope, bWord }) => {
  const rc = rp(t, bNope, 0.7, EZ);
  return <>
    <Svg>
      <Globe t={t} x={520} y={500} r={230} half={rp(t, bHalf, 1.0)} e={rp(t, 0, 1.0, EIO)} />
      <g {...pop(t, bHalf + 0.2)}><Pill x={520} y={800} s="half the internet" size={34} /></g>
      <TickRing x={520} y={500} r={290} t={t} n={120} major={10} c={C.peach} o={rp(t, bWorld, 0.5) * 0.6} spin={10} />
      <g transform={`translate(${lerp(1500, 1120, rc)},0)`} opacity={c01(rc * 2)}><Receipt t={t} x={0} y={520} s={0.95} e={rc} /></g>
      <g opacity={rp(t, bWord, 0.4)} transform={`translate(1560,620) scale(${t > bWord ? 0.92 + 0.08 * slam(t, bWord) : 1})`}><Big x={0} y={0} s={`${SRC.soros}%`} size={130} c={NEG} /><Lb x={0} y={56} s="a year" size={32} c={W(0.75)} /></g>
      {t > bWord && <Rings x={1560} y={580} t={t} at={bWord} c={NEG} R={220} n={2} />}
    </Svg>
    <PersonBadge slug="george-soros" name="George Soros" t={t} x={1560} y={250} r={100} />
  </>;
};

// ── riv · donut fills to 35% on "third" (Q4 2021 13F); "Rivian" logo/pill on "Rivian", linked from the coral slice; Soros badge small.
export const Rivian35: React.FC<{ t: number; b22: number; bThird: number; bStocks: number; bRiv: number }> = ({ t, b22, bThird, bStocks, bRiv }) => {
  const e = rp(t, bThird, bStocks - bThird + 0.2, EIO); const v = count(t, bThird, bStocks - bThird + 0.2, SRC.rivianShare); const rv = rp(t, bRiv, 0.5, EZ); const DX = 760, DY = 480;
  return <>
    <Svg>
      <Donut x={DX} y={DY} r={210} share={SRC.rivianShare / 100} e={e} c={NEG} t={t} sw={26} />
      <Big x={DX} y={DY + 40} s={`${Math.round(v)}%`} size={130} c={e > 0 ? NEG : W(0.5)} />
      <Lb x={DX} y={DY + 92} s="of the portfolio" size={30} c={W(0.75)} />
      <g {...pop(t, b22)}><Pill x={DX} y={DY - 300} s={`${SRC.rivianQ} 13F`} size={32} /></g>
      {rv > 0 && ddr(`M${DX + 190},${DY - 120} Q${1150},${DY - 200} ${1340},${DY - 20}`, rv, NEG, 1.8)}
      <g opacity={rv}><Pill x={1450} y={DY + 120} s="Rivian" size={44} /></g>
      {t > bRiv && <Rings x={1450} y={DY} t={t} at={bRiv} c={NEG} R={240} n={2} />}
    </Svg>
    <PersonBadge slug="george-soros" name="Soros" t={t} x={250} y={300} r={90} />
    <LogoAt slug="rivian" t={t} at={bRiv - 0.1} x={1450} y={DY - 10} h={90} />
  </>;
};

const Truck: React.FC<{ x: number; y: number; e: number; rot: number }> = ({ x, y, e, rot }) => <g transform={`translate(${x},${y}) rotate(${rot})`}>
  <Glow d="M-70,-10 L-70,-56 L20,-56 L20,-10 Z M20,-10 L20,-44 L48,-44 L64,-24 L64,-10 Z" c={TEALC} sw={2} e={e} />
  <circle cx={-44} cy={-2} r={10} fill="rgba(4,9,13,0.8)" stroke={TEALC} strokeWidth={2} opacity={e} /><circle cx={42} cy={-2} r={10} fill="rgba(4,9,13,0.8)" stroke={TEALC} strokeWidth={2} opacity={e} />
  <path d="M-30,-44 L-38,-30 L-26,-30 L-34,-16" fill="none" stroke={TEALC} strokeWidth={2} opacity={e} />
</g>;
const TEALC = "#7FD1D9";

// ── fell → learn · Rivian from the Feb 14, 2022 buy falls (shape only) to "−78%" (lands on "percent"); a thin electric truck rides down the line on "trucks".
export const RivFall: React.FC<{ t: number; b80: number; bCopied: number; bTrucks: number }> = ({ t, b80, bCopied, bTrucks }) => {
  const X0 = 360, X1 = 1500, Y0 = 290, YB = 760; const pts = Array.from({ length: 91 }, (_, i) => { const u = i / 90; const f = 1 - SRC.rivianFall / -100 * (1 - Math.exp(-3.2 * u)) / (1 - Math.exp(-3.2)); return [lerp(X0, X1, u), lerp(YB, Y0, f) + 10 * Math.sin(u * 23) * Math.sin(Math.PI * u)] as const; });
  const e = rp(t, 0.1, b80 + 0.3, EIO); const k = Math.max(1, Math.round(90 * e)); const end = pts[k]; const landed = t > b80 + 0.4;
  const tr = rp(t, bCopied, 2.2, EIO); const ti = Math.min(89, Math.round(90 * tr)); const tp = pts[ti], tq = pts[ti + 1]; const ang = (Math.atan2(tq[1] - tp[1], tq[0] - tp[0]) * 180) / Math.PI;
  return <>
    <Svg>
      <line x1={X0 - 30} x2={X1 + 60} y1={YB + 40} y2={YB + 40} stroke={W(0.3)} strokeWidth={1.2} />
      <line x1={X0} x2={X1 + 60} y1={Y0} y2={Y0} stroke={W(0.35)} strokeDasharray="4 8" strokeWidth={1.2} />
      <Glow d={path(pts.slice(0, k + 1))} c={NEG} sw={2.4} />
      <circle cx={pts[0][0]} cy={pts[0][1]} r={9} fill="#fff" /><Pill x={X0 + 40} y={Y0 - 60} s="buy · Feb 14, 2022" size={30} />
      <circle cx={end[0]} cy={end[1]} r={8 + Math.sin(t * 4)} fill={NEG} />
      <g opacity={rp(t, b80 - 0.3, 0.3)} transform={`translate(${X1 + 40},${Y0 + 230}) scale(${landed ? 0.92 + 0.08 * slam(t, b80 + 0.4) : 1})`}><Big x={0} y={0} s={`−${Math.abs(SRC.rivianFall)}%`} size={150} c={NEG} a="end" /></g>
      {landed && <Rings x={end[0]} y={end[1]} t={t} at={b80 + 0.4} c={NEG} R={240} n={3} />}
      {tr > 0 && <Truck x={tp[0]} y={tp[1] - 6} e={rp(t, bCopied, 0.6)} rot={ang} />}
      <g {...pop(t, bTrucks)}><Pill x={760} y={880} s="electric trucks" size={34} /></g>
      <g transform="translate(1640,200)"><Donut x={0} y={0} r={62} share={SRC.rivianShare / 100} e={1} c={NEG} t={t} sw={10} /><Lb x={0} y={14} s={`${SRC.rivianShare}%`} size={40} c={NEG} /></g>
    </Svg>
    <LogoAt slug="rivian" t={t} at={0} x={1640} y={320} h={34} />
  </>;
};

// ── ica → neg · Icahn badge slams in; −7.8% bar grows left of zero (label right of axis) vs S&P 500 13.7%; field node Icahn coral.
export const IcahnNeg: React.FC<{ t: number; b78: number; bYear: number }> = ({ t, b78, bYear }) => {
  const BX = 1200, SC = 30;
  return <>
    <Svg>
      <MiniField t={t} col={lagCol([ICA])} hl={ICA} x={1720} y={860} R={90} />
      <Rings x={400} y={430} t={t} at={0.1} c={NEG} R={300} n={3} />
      <RateBars t={t} x={BX} y={380} gap={170} scale={SC} size={72} rows={[{ l: "Icahn", v: SRC.icahn, c: NEG }, { l: "S&P 500", v: SRC.spx, c: W(0.9) }]} land={[b78 - 0.6, 0.2]} hl={t > b78 ? 0 : -1} />
      <g {...pop(t, bYear)}><Lb x={BX + SRC.icahn * SC - 20} y={480} s="a year" size={34} c={W(0.75)} a="end" /></g>
      {t > b78 + 0.1 && <Rings x={BX + SRC.icahn * SC - 120} y={380} t={t} at={b78 + 0.1} c={NEG} R={220} n={2} />}
    </Svg>
    <PersonBadge slug="carl-icahn" name="Carl Icahn" t={t} x={400} y={430} r={150} />
  </>;
};

// ── half · 52% donut (gold = his own company) lands on "portfolio"; self-loop from the badge back into itself on "was Icahn"; "Icahn Enterprises" pill.
export const IcahnSelf: React.FC<{ t: number; bPort: number; bWas: number; bIE: number }> = ({ t, bPort, bWas, bIE }) => {
  const e = rp(t, 0.2, bPort, EIO); const v = count(t, 0.2, bPort, SRC.iepShare); const lp = rp(t, bWas, 0.9, EZ); const DX = 960, DY = 480; const BXx = 330, BYy = 420;
  return <>
    <Svg>
      <Donut x={DX} y={DY} r={210} share={SRC.iepShare / 100} e={e} c={GOLD} t={t} sw={26} />
      <Big x={DX} y={DY + 40} s={`${Math.round(v)}%`} size={130} c={GOLD} />
      <Lb x={DX} y={DY + 92} s="of the portfolio" size={30} c={W(0.75)} />
      {lp > 0 && <>{dr(`M${DX - 140},${DY - 160} C${DX - 300},${DY - 420} ${BXx + 60},${BYy - 380} ${BXx + 40},${BYy - 140}`, lp, GOLD, 2.2)}
        <path d={`M${BXx + 40},${BYy - 140} l-10,-18 M${BXx + 40},${BYy - 140} l14,-14`} stroke={GOLD} strokeWidth={2.2} opacity={c01(lp * 3 - 2)} />
        {ddr(`M${BXx + 120},${BYy + 60} C${BXx + 300},${BYy + 260} ${DX - 300},${DY + 260} ${DX - 150},${DY + 150}`, lp, GOLD, 1.4)}</>}
      <g {...pop(t, bIE)}><Pill x={1500} y={DY - 40} s="Icahn Enterprises" size={40} /><Lb x={1500} y={DY + 40} s="his own company" size={32} c={W(0.75)} /></g>
      {t > bIE && <Rings x={1500} y={DY - 40} t={t} at={bIE} c={GOLD} R={260} n={2} />}
      <g opacity={0.5}><Big x={1640} y={240} s={`−${Math.abs(SRC.icahn)}%`} size={64} c={NEG} /></g>
    </Svg>
    <PersonBadge slug="carl-icahn" name="Carl Icahn" t={t} x={BXx} y={BYy} r={110} />
  </>;
};

// ── px → dist · IEP price: "$56.08" step-down (shape only) to "$6.5" on "six fifty"; "with payouts" dashed neutral line above (unlabelled);
//    "≈ −6% / yr" coral lands on "six" (dist).
export const IcahnPrice: React.FC<{ t: number; b56: number; b65: number; bPay: number; b6: number }> = ({ t, b56, b65, bPay, b6 }) => {
  const X0 = 320, X1 = 1380, YT = 260, YB = 790; const py = (v: number) => lerp(YB, YT, v / SRC.iepFrom);
  const steps = [56.08, 48, 44, 33, 26, 18, 14, 9, 6.5]; // shape only (unlabelled steps between the two sourced end points)
  const pts: [number, number][] = []; steps.forEach((v, i) => { const x0 = lerp(X0, X1, i / steps.length), x1 = lerp(X0, X1, (i + 1) / steps.length); if (i) pts.push([x0, py(v)]); else pts.push([x0, py(v)]); pts.push([x1, py(v)]); });
  const e = rp(t, b56, b65 - b56 + 0.3, EIO); const k = Math.max(1, Math.round((pts.length - 1) * e)); const landed = t > b65 + 0.3;
  const pay = rp(t, bPay, 1.2, EIO); const payPts = pts.map(([x, y], i) => [x, y - (i / (pts.length - 1)) * 120] as [number, number]);
  return <Svg>
    <line x1={X0} x2={X0} y1={YT - 20} y2={YB + 30} stroke={W(0.4)} strokeWidth={1.4} /><line x1={X0} x2={X1 + 40} y1={YB + 30} y2={YB + 30} stroke={W(0.4)} strokeWidth={1.4} />
    <Glow d={path(pts.slice(0, k + 1))} c={NEG} sw={2.6} />
    <g {...pop(t, b56 - 0.1)}><circle cx={pts[0][0]} cy={pts[0][1]} r={8} fill="#fff" /><Big x={X0 + 20} y={YT - 40} s={`$${SRC.iepFrom.toFixed(2)}`} size={88} a="start" /></g>
    <g opacity={rp(t, b65 - 0.1, 0.3)} transform={`translate(${X1 + 40},${YB - 10}) scale(${landed ? 0.92 + 0.08 * slam(t, b65 + 0.3) : 1})`}><Big x={0} y={0} s={`$${SRC.iepTo}`} size={130} c={NEG} a="start" /></g>
    {landed && <Rings x={X1} y={py(SRC.iepTo)} t={t} at={b65 + 0.3} c={NEG} R={220} n={3} />}
    {pay > 0 && <g>{ddr(path(payPts), pay, W(0.75), 2, { opacity: c01(pay * 3) })}
      {Array.from({ length: 8 }, (_, j) => { const u = ((t - bPay) * 0.5 + j / 8) % 1; const p = payPts[Math.floor(u * (payPts.length - 1))]; return <circle key={j} cx={p[0]} cy={p[1] - 30 + u * 30} r={4} fill={POS} opacity={0.7 * Math.sin(u * Math.PI)} />; })}</g>}
    <g {...pop(t, bPay)}><Pill x={900} y={YT - 50} s="with payouts" size={34} /></g>
    <g opacity={rp(t, b6 - 0.2, 0.3)} transform={`translate(1260,${YT + 90}) scale(${t > b6 + 0.1 ? 0.92 + 0.08 * slam(t, b6 + 0.1) : 1})`}><Big x={0} y={0} s={`≈ −${Math.abs(SRC.iepWithDist)}% / yr`} size={110} c={NEG} /></g>
    <MiniField t={t} col={lagCol([ICA])} hl={ICA} x={1720} y={860} R={90} />
  </Svg>;
};

// ── fan · a thin envelope (+ heart seal) linked from Icahn's badge; a signature draws on "signed" and ends in a "$" on "money".
export const FanLetter: React.FC<{ t: number; bFan: number; bSign: number; bMoney: number }> = ({ t, bFan, bSign, bMoney }) => {
  const EX = 1000, EY = 470, w = 460, h = 300; const e = rp(t, 0, 0.9, EZ); const sg = rp(t, bSign, bMoney - bSign + 0.2, EIO); const m = rp(t, bMoney, 0.4, EZ);
  const env = `M${EX - w / 2},${EY - h / 2} L${EX + w / 2},${EY - h / 2} L${EX + w / 2},${EY + h / 2} L${EX - w / 2},${EY + h / 2} Z`;
  const flap = `M${EX - w / 2},${EY - h / 2} L${EX},${EY + 20} L${EX + w / 2},${EY - h / 2}`;
  const heart = `M${EX},${EY + 44} C${EX - 40},${EY + 14} ${EX - 30},${EY - 22} ${EX},${EY - 2} C${EX + 30},${EY - 22} ${EX + 40},${EY + 14} ${EX},${EY + 44} Z`;
  const sig = Array.from({ length: 80 }, (_, i) => { const u = i / 79; return [lerp(EX - 220, EX + 120, u), EY + 230 + 22 * Math.sin(u * 19) * (1 - u * 0.5) - u * 10] as const; });
  return <>
    <Svg>
      <Glow d={env} c="#fff" sw={2.2} e={e} /><Glow d={flap} c="#fff" sw={1.8} e={c01(e * 1.5 - 0.3)} />
      <g {...pop(t, bFan)}><Glow d={heart} c={NEG} sw={2.2} /><Pill x={EX} y={EY - h / 2 - 50} s="fan letter" size={36} /></g>
      {ddr(`M560,450 L${EX - w / 2 - 10},${EY}`, rp(t, 0.3, 0.6), W(0.4), 1.4)}
      {sg > 0 && <Glow d={path(sig)} c={C.peach} sw={2} e={sg} />}
      <g opacity={m} transform={`translate(${EX + 190},${EY + 270}) scale(${t > bMoney ? 0.92 + 0.08 * slam(t, bMoney) : 1})`}><Big x={0} y={0} s="$" size={130} c={GOLD} /></g>
      {t > bMoney && <Rings x={EX + 190} y={EY + 230} t={t} at={bMoney} c={GOLD} R={180} n={2} />}
      <g opacity={0.5}><Big x={1640} y={240} s={`−${Math.abs(SRC.icahn)}%`} size={64} c={NEG} /></g>
    </Svg>
    <PersonBadge slug="carl-icahn" name="Carl Icahn" t={t} x={380} y={420} r={110} />
  </>;
};

// ── hook · the field; on "winners" the four sourced winners (Druckenmiller, Singer, Wood, Burry) light mint; on "one of them" one node (Burry) glows; "?" on "problem".
const WIN = ["Druckenmiller", "Singer", "Wood", "Burry"].map(ix); const BUR = ix("Burry");
export const Hook06: React.FC<{ t: number; bWin: number; bOne: number; bProb: number }> = ({ t, bWin, bOne, bProb }) => {
  const w = rp(t, bWin, 0.5); const one = t > bOne; const p = legendPos(BUR, 820, 480, 320, t, 2);
  return <Svg>
    <Legends25 t={t} x={820} y={480} R={320} col={(i) => (WIN.includes(i) && w > 0 ? POS : [MUN, KLA, SOR, ICA].includes(i) ? NEG : undefined)} hl={one ? BUR : -1} dim={0.35} />
    {WIN.map((i) => { const q = legendPos(i, 820, 480, 320, t, 2); return <g key={i} opacity={w * (one && i !== BUR ? 0.35 : 1)}>{dr(`M${q.x},${q.y} L820,480`, w, POS, 1.2, { strokeOpacity: 0.4 })}</g>; })}
    {one && <Rings x={p.x} y={p.y} t={t} at={bOne} c={POS} R={180} n={3} />}
    <g opacity={w}><Pill x={820} y={480} s="the winners" size={36} /></g>
    {t > bProb && <QMark t={t} at={bProb} x={1520} y={480} size={260} fs={false} />}
  </Svg>;
};
void TickRing; void MUN; void Lb;
