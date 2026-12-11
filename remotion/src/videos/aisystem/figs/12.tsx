// AISYSTEM v1 · 12_exams — version 2's quarterly exams (CATEGORICAL: 15 quarters Q1 2023 → Q3 2026; traded in 9, refused in 6 — which ones is NOT sourced,
// so the 15 tiles stay neutral and the 9 / 6 tallies are separate tokens; ONLY the Apr–Jun 2025 tile is identified: tariff crash, v2 sat out, the rule lost −$28,560)
// and the final scores TO SCALE (one px/$ for every money bar in this act): coin −$179,805 · rule −$147,180 · buy every slot −$85,390 · AI v2 +$170 (hairline).
// Printed numbers: 15, 9, 6, 2023…2026, Apr–Jun 2025, −$28,560, −$179,805, −$147,180, −$85,390, +$170, almost 4 years, 264 (SRC.v2). Everything labelled "v2 · retrospective".
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display, Link, Pulse, TickRing, count, sm, Glow, dr, Door, Coin, Toll, GA, GROUPS } from "../motifs";
import { QMark } from "../story";
import { Pop, Halo, drift } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { Chip } from "../../trump/figs/03";
import { Charge, WHalo } from "../../trump/figs/01";
import { SRC } from "../data";

const V = SRC.v2;
/** px per $ — shared by every money bar in 12 (to scale). */
export const K12 = 0.0026;

/** the scene label every v2 number carries. */
export const V2Tag: React.FC<{ t: number; x?: number; y?: number }> = ({ t, x = 1660, y = 72 }) =>
  <Chip x={x} y={y} s="v2 · retrospective" t={t} size={28} on={0.3 + 0.1 * Math.sin(t * 2)} c={C.peach} o={rp(t, 0.05, 0.5)} />;

const QX = (i: number) => 260 + i * 100; const TY = 230; const CR = 9; // Q1 2023 … Q3 2026; index 9 = Apr–Jun 2025
const YEARS = [{ y: "2023", a: 0, b: 3 }, { y: "2024", a: 4, b: 7 }, { y: "2025", a: 8, b: 11 }, { y: "2026", a: 12, b: 14 }];

// ── q15 → final · the exam strip.
// b = [yrs, y23, y26, t9, nine, f6, six, failed, exam, ref, refused, aware, selfaw, apr, look, apr2, june, y25, tar, tariff, crash, home, stayed, homeW, rule, code, through, r28, lost, sixty]
export const Exams12: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [yrs, y23, y26, t9, nine, f6, six, failed, exam, ref, refused, aware, selfaw, apr, look, apr2, june, y25, tar, tariff, crash, home, stayed, homeW, rule, code, through, r28, lost, sixty] = b;
  const hl = rp(t, apr2, 0.4, EZ); const red = rp(t, tar, 0.4); const cash = rp(t, home, 0.2);
  const scan = t >= look && t < apr2 + 0.3 ? lerp(180, QX(CR), rp(t, look, Math.max(0.4, apr2 - look), EIO)) : -1;
  const tallyO = 1 - rp(t, rule - 0.1, 0.5);
  const n15 = Math.round(count(t, 0.05, 1.1, V.quarters));
  const dropH = Math.abs(V.ruleCrash) * K12 * rp(t, r28, 0.3, EZ); const ZY = 470;
  const doorOpen = t < home ? 1 : 1 - rp(t, home, 0.18, EIO);
  return <Svg>
    <TickRing x={960} y={520} r={500} t={t} n={180} major={15} c={W(0.14)} spin={1.5} e={rp(t, 0, 1.2)} />
    <Rings x={960} y={TY} t={t} at={0} c={C.peach} R={700} n={3} />
    {/* axis + years */}
    <line x1={190} x2={lerp(190, 1730, rp(t, yrs, 0.8, EZ))} y1={300} y2={300} stroke={W(0.5)} strokeWidth={2} />
    {YEARS.map((Y, i) => { const at = i < 2 ? y23 - 0.15 + i * 0.25 : y26 - 0.45 + (i - 2) * 0.3; const x0 = QX(Y.a) - 40, x1 = QX(Y.b) + 40; const e = rp(t, at, 0.4);
      return <g key={Y.y} opacity={e}>
        <path d={`M${x0},${300} L${x0},${312} L${x1},${312} L${x1},${300}`} fill="none" stroke={W(0.45)} strokeWidth={1.6} />
        <Pop x={(x0 + x1) / 2} y={350} t={t} at={at}><Lb x={(x0 + x1) / 2} y={356} s={Y.y} size={32} c={i === 2 && t >= apr2 ? C.peach : W(0.85)} /></Pop>
      </g>; })}
    {/* the 15 tiles (neutral: exam rings) */}
    {Array.from({ length: V.quarters }, (_, i) => { const x = QX(i); const isC = i === CR; const k = isC ? 1 + 0.15 * hl : 1;
      const passed = scan >= 0 && scan >= x - 40 ? 1 : 0; const sx = isC ? shake(t, crash, 10) : 0;
      const col = isC ? (cash > 0.5 ? "#fff" : red > 0 ? NEG : hl > 0 ? C.peach : W(0.6)) : W(0.55 + 0.3 * passed);
      return <Pop key={i} x={x} y={TY} t={t} at={0.05 + i * 0.07}>
        <g transform={`translate(${x + sx},${TY + drift(t, i, 2)}) scale(${k})`}>
          <rect x={-39} y={-39} width={78} height={78} rx={10} fill={isC && red > 0 && cash < 0.5 ? "rgba(255,120,110,0.12)" : "rgba(255,255,255,0.04)"} stroke={col} strokeWidth={isC && hl > 0 ? 3 : 1.6} />
          <circle r={20} fill="none" stroke={col} strokeOpacity={0.7} strokeWidth={1.4} strokeDasharray="3 5" transform={`rotate(${t * 40 * (i % 2 ? 1 : -1)})`} />
          <circle r={4 + 2 * Math.sin(t * 3 + i)} fill={col} />
        </g>
      </Pop>; })}
    {scan >= 0 && <g opacity={1 - rp(t, apr2, 0.3)}><line x1={scan} x2={scan} y1={170} y2={290} stroke={C.peach} strokeWidth={2.4} /><circle cx={scan} cy={170} r={6} fill={C.peach} /></g>}
    {/* 15 counter (hands off to the tallies) */}
    <g opacity={rp(t, 0.05, 0.2) * (1 - rp(t, t9 - 0.15, 0.3))}><Big x={960} y={540} s={String(n15)} size={160} c="#fff" /></g>
    <Pop x={960} y={620} t={t} at={0.6} out={t9 - 0.2}><Pill x={960} y={620} s="quarters · exams" size={36} /></Pop>
    {/* tallies — categorical, to scale (9 vs 6 equal tokens) */}
    <g opacity={1 - 0.65 * rp(t, rule - 0.1, 0.5)}>
      {Array.from({ length: V.traded }, (_, j) => { const x = 600 - (V.traded * 70 - 14) / 2 + j * 70 + 28;
        return <Pop key={j} x={x} y={620} t={t} at={t9 + j * 0.06}><g transform={`translate(${x},${620 + drift(t, j, 2)})`}>
          <rect x={-28} y={-28} width={56} height={56} rx={8} fill={POS} fillOpacity={0.22 + 0.1 * Math.sin(t * 3 + j)} stroke={POS} strokeWidth={2.2} />
          <path d="M-11,1 L-3,9 L12,-8" fill="none" stroke={POS} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></g></Pop>; })}
      {t >= t9 && <g transform={`translate(600,540) scale(${slam(t, nine)}) translate(-600,-540)`}><Big x={600} y={560} s={t >= nine ? "9" : String(Math.round(count(t, t9, nine - t9, V.traded)))} size={120} c={POS} /></g>}
      <Pop x={600} y={710} t={t} at={nine - 0.1}><Pill x={600} y={710 + drift(t, 0, 3)} s="traded" bg={POS} size={36} /></Pop>
      {t >= t9 && t < t9 + 1.2 && <Pulse x={600} y={620} t={t} at={t9} c={POS} R={360} n={2} />}
    </g>
    <g opacity={tallyO}>
      {Array.from({ length: V.refused }, (_, j) => { const x = 1360 - (V.refused * 70 - 14) / 2 + j * 70 + 28; const err = t >= f6 && t < f6 + 0.45 ? 1 : 0;
        return <Pop key={j} x={x} y={620} t={t} at={f6 + j * 0.06}><g transform={`translate(${x},${620 + drift(t, j + 3, 2)})`}>
          <rect x={-28} y={-28} width={56} height={56} rx={8} fill={err ? "rgba(255,120,110,0.25)" : "rgba(255,255,255,0.03)"} stroke={err ? NEG : "#fff"} strokeWidth={2.2} />
          <circle r={12} fill="none" stroke={W(0.7)} strokeWidth={1.6} />
          {t >= failed && <line x1={-15} y1={10} x2={-15 + 30 * rp(t, failed + j * 0.05, 0.25)} y2={-10} stroke={NEG} strokeWidth={3} strokeLinecap="round" opacity={1 - 0.5 * rp(t, ref, 0.5)} />}
        </g></Pop>; })}
      {t >= f6 && <g transform={`translate(1360,540) scale(${slam(t, six)}) translate(-1360,-540)`}><Big x={1360} y={560} s={t >= six ? "6" : String(Math.round(count(t, f6, six - f6, V.refused)))} size={120} c="#fff" /></g>}
      {t >= f6 && t < f6 + 0.6 && <Rings x={1360} y={620} t={t} at={f6} c={NEG} R={260} n={2} />}
      <Pop x={1360} y={710} t={t} at={refused - 0.1}><Pill x={1360} y={710 + drift(t, 1, 3)} s="refused · cash" size={36} /></Pop>
      {/* self-awareness: a mirror ring around the refusals */}
      {t >= aware && <g opacity={rp(t, aware, 0.4) * (1 - rp(t, apr, 0.4))}>
        <ellipse cx={1360} cy={620} rx={270 + 6 * Math.sin(t * 2)} ry={110} fill="none" stroke={C.peach} strokeWidth={2} strokeDasharray="4 8" transform={`rotate(${2 * Math.sin(t)} 1360 620)`} />
        <Rings x={1360} y={620} t={t} at={aware} c={C.peach} R={320} n={3} /></g>}
      <Pop x={1360} y={820} t={t} at={selfaw - 0.3} out={apr}><Pill x={1360} y={820} s="self-aware bot" bg={C.peach} size={38} /></Pop>
      <Link x1={QX(CR) + 10} y1={TY + 48} x2={1210} y2={560} t={t} at={homeW + 0.1} d={0.5} c="#fff" bend={0.1} />
    </g>
    {/* the crash quarter */}
    {t >= apr2 && t < apr2 + 0.9 && <Halo x={QX(CR)} y={TY} t={t} at={apr2} c={C.peach} r0={50} R={110} />}
    <Pop x={QX(CR)} y={128} t={t} at={june - 0.2}><Chip x={QX(CR)} y={128} s="Apr–Jun 2025" t={t} size={34} on={1} c={C.peach} /></Pop>
    <Pop x={QX(CR)} y={410} t={t} at={tariff - 0.05} out={home - 0.05}><Pill x={QX(CR)} y={410} s="tariff crash" bg={NEG} size={40} /></Pop>
    {t >= crash && <Rings x={QX(CR)} y={TY} t={t} at={crash} c={NEG} R={300} n={3} />}
    {/* v2 stays home: the door snaps shut on the tile */}
    {t >= home - 0.45 && <Door t={t} x={QX(CR)} y={TY} h={104} open={doorOpen} e={rp(t, home - 0.45, 0.3)} />}
    {t >= home && <Halo x={QX(CR)} y={TY} t={t} at={home} c="#fff" r0={60} R={120} />}
    <Pop x={QX(CR)} y={410} t={t} at={homeW - 0.15}><Pill x={QX(CR)} y={410 + drift(t, 2, 2)} s="sat out" size={40} /></Pop>
    {/* the line of code trades straight through it */}
    {t >= code - 0.25 && <Glow d={`M150,${TY} L1770,${TY}`} c={GOLD} sw={2.4} e={rp(t, code - 0.25, Math.max(0.6, through - code + 0.5), EIO)} o={0.9} />}
    <Pop x={150} y={TY - 70} t={t} at={code - 0.2}><Big x={150} y={TY - 52} s="</>" size={56} c={GOLD} /></Pop>
    <Pop x={560} y={410} t={t} at={code}><Pill x={560} y={410 + drift(t, 3, 2)} s="the line of code" bg={GOLD} size={36} /></Pop>
    {t >= through && t < through + 0.9 && <Pulse x={QX(CR)} y={TY} t={t} at={through} c={GOLD} R={180} n={2} />}
    {/* r28: the rule's crash-quarter loss drops (to scale) */}
    {t >= r28 - 0.1 && <g>
      <line x1={QX(CR) - 120} x2={QX(CR) + 120} y1={ZY} y2={ZY} stroke={W(0.7)} strokeWidth={2} />
      <Lb x={QX(CR) - 132} y={ZY + 10} s="$0" size={28} c={W(0.7)} a="end" />
      <rect x={QX(CR) - 45} y={ZY} width={90} height={Math.max(1, dropH)} rx={4} fill={GOLD} fillOpacity={0.2} stroke={GOLD} strokeWidth={2.4} />
      <line x1={QX(CR) - 45} x2={QX(CR) + 45} y1={ZY + dropH} y2={ZY + dropH} stroke={NEG} strokeWidth={3} />
    </g>}
    {t >= r28 && <g transform={`translate(${QX(CR)},${ZY + 160}) scale(${slam(t, r28)}) translate(${-QX(CR)},${-ZY - 160})`}>
      <Big x={QX(CR)} y={lerp(ZY + 80, ZY + 172, rp(t, r28, 0.3, EZ))} s={sm(V.ruleCrash)} size={88} c={NEG} /></g>}
    {t >= r28 && <Rings x={QX(CR)} y={ZY + 74} t={t} at={r28} c={NEG} R={260} n={3} />}
    {t >= lost && t < sixty + 1 && <Pulse x={QX(CR)} y={ZY + 140} t={t} at={lost} c={NEG} R={200} n={2} />}
    <Pop x={QX(CR) + 330} y={ZY + 40} t={t} at={lost}><Lb x={QX(CR) + 200} y={ZY + 50} s="in that quarter" size={30} c={W(0.75)} a="start" /></Pop>
    <V2Tag t={t} />
  </Svg>;
};

/** small icons above the four final slots. */
const Icon12: React.FC<{ t: number; i: number; x: number; y: number; e: number }> = ({ t, i, x, y, e }) => {
  if (e <= 0) return null;
  if (i === 0) return <Coin t={t} x={x} y={y} r={46} spin={0.9} e={e} />;
  if (i === 1) return <g opacity={e}><TickRing x={x} y={y} r={52} t={t} n={36} major={6} c={GOLD} spin={10} e={e} /><Big x={x} y={y + 16} s="</>" size={42} c={GOLD} /></g>;
  if (i === 2) return <g opacity={e}>{[0, 1, 2, 3, 4].map((k) => { const ax = x - 72 + k * 36, by = y + 22 - 6 * Math.sin(t * 4 + k);
    return <path key={k} d={`M${ax},${by} L${ax},${by - 40} M${ax - 9},${by - 30} L${ax},${by - 40} L${ax + 9},${by - 30}`} fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" />; })}</g>;
  return <g opacity={e}><circle cx={x} cy={y} r={46} fill="rgba(4,9,13,0.6)" stroke={POS} strokeWidth={2.4} />
    <TickRing x={x} y={y} r={56} t={t} n={40} major={5} c={W(0.4)} spin={-8} e={e} />
    {Array.from({ length: 22 }, (_, k) => { const a = k * GA + t * 0.4; const rr = Math.sqrt(k + 1) * 8.4; return <circle key={k} cx={x + Math.cos(a) * rr} cy={y + Math.sin(a) * rr} r={2.6} fill={GROUPS[k % 4].c} />; })}</g>;
};

// ── final → end · the final scores TO SCALE (K12 px/$), each on its cue; rolls land and hold; +$170 = a hairline + a big mint pill.
// b = [scores, pred, order, coin, flip, coinv, coinEnd, rul, codeW, rulv, rulEnd, buy, hoping, buyv, buyEnd, ai, committee, p170, dollars, years, four, dinner, wine, but, lost, figures, be, s264, trades, interesting, hook, opened]
export const Final12: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [scores, pred, order, coin, flip, coinv, coinEnd, rul, codeW, rulv, rulEnd, buy, hoping, buyv, buyEnd, ai, committee, p170, dollars, years, four, dinner, wine, but, lost, figures, be, s264, trades, interesting, hook, opened] = b;
  const Y0 = 310; const xs = [380, 760, 1140, 1560]; const BW = 130;
  const F = V.final; const cols = [LILAC, GOLD, W(0.85), POS]; const labs = ["Coin flip", "One-line rule", "Buy every slot", "AI · v2"];
  const enter = [coin, rul, buy, ai]; const rolls = [[coinv, coinEnd + 0.25], [rulv, rulEnd + 0.25], [buyv, buyEnd + 0.25]];
  const hb = t >= pred ? Math.exp(-(((t - pred) % 0.85)) * 7) : 0; const dimH = 1 - 0.85 * rp(t, hook - 0.1, 0.4);
  return <Svg>
    <TickRing x={960} y={Y0} r={760} t={t} n={200} major={20} c={W(0.1)} spin={1} e={rp(t, 0, 1)} />
    <g opacity={dimH}>
      <line x1={200} x2={lerp(200, 1760, rp(t, 0, 0.7, EZ))} y1={Y0} y2={Y0} stroke={W(0.7)} strokeWidth={2} />
      <Lb x={188} y={Y0 + 10} s="$0" size={28} c={W(0.7)} a="end" o={rp(t, 0.3, 0.4)} />
      <Pop x={960} y={Y0 + 520} t={t} at={scores - 0.15} out={coin - 0.2}><Pill x={960} y={Y0 + 520} s="final scores · Jan 2023 → Sep 2026" size={34} /></Pop>
      {xs.map((x, i) => { const e = rp(t, enter[i], 0.45); const landed = i < 3 ? t >= rolls[i][0] : t >= p170;
        return <g key={i}>
          {/* hidden slot */}
          {!landed && <g opacity={rp(t, scores + i * 0.08, 0.35)}>
            <rect x={x - BW / 2} y={Y0 + 18} width={BW} height={150} rx={8} fill="none" stroke={W(0.3 + 0.4 * hb)} strokeWidth={1.6} strokeDasharray="5 7" />
            {t >= pred && <g transform={`translate(${x},${Y0 + 93}) scale(${1 + 0.14 * hb})`} opacity={rp(t, pred + i * 0.06, 0.25)}><Big x={0} y={30} s="?" size={86} c={W(0.55 + 0.4 * hb)} /></g>}
          </g>}
          <Icon12 t={t} i={i} x={x} y={150} e={e} />
          {e > 0 && <Pop x={x} y={Y0 - 30} t={t} at={enter[i]}><Lb x={x} y={Y0 - 24} s={labs[i]} size={32} c={i === 3 ? POS : W(0.9)} /></Pop>}
          {t >= enter[i] && t < enter[i] + 0.8 && <Halo x={x} y={150} t={t} at={enter[i]} c={i === 3 ? POS : cols[i]} r0={50} R={90} />}
          {i < 3 && t >= rolls[i][0] && (() => { const [a, z] = rolls[i]; const v = count(t, a, z - a, F[i].v); const h = Math.abs(v) * K12;
            return <g>
              <rect x={x - BW / 2} y={Y0} width={BW} height={Math.max(1, h)} rx={4} fill={cols[i]} fillOpacity={0.16} stroke={cols[i]} strokeWidth={2.4} />
              <rect x={x - BW / 2 - 6} y={Y0} width={BW + 12} height={h + 6} rx={8} fill="none" stroke={cols[i]} strokeOpacity={0.1} strokeWidth={8} />
              <line x1={x - BW / 2} x2={x + BW / 2} y1={Y0 + h} y2={Y0 + h} stroke={NEG} strokeWidth={3} opacity={0.6 + 0.4 * Math.sin(t * 4 + i)} />
              <Big x={x} y={Y0 + h + 62} s={t >= z ? sm(F[i].v) : sm(Math.round(v))} size={60} c={NEG} />
              {t >= z && t < z + 0.9 && <WHalo x={x} y={Y0 + h + 42} w={300} h={70} t={t} at={z} c={NEG} R={60} />}
            </g>; })()}
        </g>; })}
      {/* p170: riser charge → hairline + big mint pill */}
      <Charge x={xs[3]} y={Y0} t={t} end={p170} d={1.3} c={POS} R={420} />
      {t >= p170 && <g>
        <rect x={xs[3] - BW / 2} y={Y0 - 1} width={BW} height={Math.max(1, F[3].v * K12)} fill={POS} />
        <line x1={xs[3] - BW / 2} x2={xs[3] + BW / 2} y1={Y0 - 1} y2={Y0 - 1} stroke={POS} strokeOpacity={0.25} strokeWidth={8} />
        <Lb x={xs[3] + BW / 2 + 14} y={Y0 + 34} s="to scale" size={28} c={W(0.6)} a="start" />
        <line x1={xs[3]} x2={xs[3]} y1={Y0 + 4} y2={Y0 + 58} stroke={POS} strokeWidth={1.6} strokeDasharray="3 4" />
        <g transform={`translate(${xs[3]},${Y0 + 110}) scale(${slam(t, p170)}) translate(${-xs[3]},${-Y0 - 110})`}><Pill x={xs[3]} y={Y0 + 110} s={sm(F[3].v)} bg={POS} size={76} /></g>
        <Rings x={xs[3]} y={Y0 + 110} t={t} at={p170} c={POS} R={340} n={4} />
        {Array.from({ length: 12 }, (_, k) => { const e = rp(t, p170 + 0.05, 0.7, EZ); if (e >= 1) return null; const a = (k / 12) * Math.PI * 2; const r0 = 110 + 140 * e;
          return <line key={k} x1={xs[3] + Math.cos(a) * r0} y1={Y0 + 110 + Math.sin(a) * r0 * 0.6} x2={xs[3] + Math.cos(a) * (r0 + 26)} y2={Y0 + 110 + Math.sin(a) * (r0 + 26) * 0.6} stroke={POS} strokeWidth={3} opacity={1 - e} strokeLinecap="round" />; })}
        {t >= dollars && <Pulse x={xs[3]} y={Y0 + 110} t={t} at={dollars} c={POS} R={220} n={2} />}
      </g>}
      <Pop x={xs[3]} y={Y0 + 230} t={t} at={four - 0.25} out={but - 0.1}><Chip x={xs[3]} y={Y0 + 230 + drift(t, 0, 3)} s={`${V.years} years`} t={t} size={34} on={1} c={POS} /></Pop>
      {/* the dinner */}
      <Pop x={xs[3]} y={Y0 + 380} t={t} at={dinner} out={but - 0.1}><g>
        <circle cx={xs[3] - 40} cy={Y0 + 370} r={56} fill="none" stroke="#fff" strokeWidth={2.4} /><circle cx={xs[3] - 40} cy={Y0 + 370} r={38} fill="none" stroke={W(0.5)} strokeWidth={1.4} strokeDasharray="3 5" transform={`rotate(${t * 20} ${xs[3] - 40} ${Y0 + 370})`} />
        <path d={`M${xs[3] - 120},${Y0 + 330} L${xs[3] - 120},${Y0 + 410} M${xs[3] - 130},${Y0 + 330} L${xs[3] - 130},${Y0 + 352} M${xs[3] - 110},${Y0 + 330} L${xs[3] - 110},${Y0 + 352} M${xs[3] + 40},${Y0 + 330} L${xs[3] + 40},${Y0 + 410}`} stroke="#fff" strokeWidth={2.4} strokeLinecap="round" fill="none" />
        <path d={`M${xs[3] + 100},${Y0 + 330} Q${xs[3] + 100},${Y0 + 372} ${xs[3] + 122},${Y0 + 372} Q${xs[3] + 144},${Y0 + 372} ${xs[3] + 144},${Y0 + 330} Z M${xs[3] + 122},${Y0 + 372} L${xs[3] + 122},${Y0 + 405} M${xs[3] + 106},${Y0 + 405} L${xs[3] + 138},${Y0 + 405}`} fill="none" stroke={LILAC} strokeWidth={2.2} />
        {t >= wine && <line x1={xs[3] + 88} y1={Y0 + 412} x2={xs[3] + 88 + 70 * rp(t, wine, 0.25, EIO)} y2={Y0 + 412 - 90 * rp(t, wine, 0.25, EIO)} stroke={NEG} strokeWidth={4} strokeLinecap="round" />}
        <Pill x={xs[3]} y={Y0 + 480} s="one nice dinner" size={34} />
      </g></Pop>
      {/* but: every opponent lost */}
      {t >= but && <path d="M300,250 L300,226 L1220,226 L1220,250" fill="none" stroke={NEG} strokeWidth={2.4} pathLength={1} strokeDasharray={`${rp(t, but, 0.45, EIO)} 1`} />}
      <Pop x={760} y={226} t={t} at={lost - 0.1}><Pill x={760} y={226} s="every opponent lost" bg={NEG} size={32} /></Pop>
      {t >= lost && t < lost + 1 && <Pulse x={760} y={Y0 + 200} t={t} at={lost} c={NEG} R={420} n={2} />}
      {/* be: +$170 on 264 trades (one square = one trade) */}
      {t >= be - 0.1 && <g opacity={rp(t, be - 0.1, 0.3)}>
        <Toll t={t} n={V.trades} x={xs[3]} y={Y0 + 330} cols={22} cell={10} gap={4} lit={rp(t, be, Math.max(0.6, s264 - be + 0.2), EIO)} c={POS} />
        <Big x={xs[3]} y={Y0 + 500} s={`${Math.round(count(t, be, Math.max(0.6, s264 - be + 0.2), V.trades))} trades`} size={60} c={POS} />
        <Link x1={xs[3]} y1={Y0 + 160} x2={xs[3]} y2={Y0 + 240} t={t} at={be} d={0.3} c={POS} />
      </g>}
      {t >= interesting && <Halo x={xs[3]} y={Y0 + 110} t={t} at={interesting} c={POS} r0={110} R={140} />}
    </g>
    {t >= hook - 0.1 && <QMark t={t} x={960} y={560} size={240} at={hook - 0.1} fs={false} />}
    <V2Tag t={t} />
  </Svg>;
};
