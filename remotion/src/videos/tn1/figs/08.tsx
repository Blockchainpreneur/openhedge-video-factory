// TN1 · 08_finale — the grand finale. Figures take T = ACT-local seconds. 350M/200M = THE LEGEND SAYS; 218,750 / 3.92 / ≈$50M-by-Time are DESK/estimate-labelled; no % per year printed;
// nine-small-stubs-one-winner callback (the −1%/+25% numbers are the SOURCE's example, tagged). Monogram for Schwager (no photo).
import React from "react";
import { Svg, Lb, Big, Pill, dr, Glow, count, TickRing, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display } from "../../bots/motifs";
import { QMark } from "../../bots/story";
import { Rings, Rays } from "../../orb2/figs/01";
import { Shell, TagPill, NineOne, Promises4 } from "../story";
import { Amb, Mono, B, G, fmtN, pop, win } from "./06";

// ═════ ans · "Let's do the math on the legend": "?" becomes "!" . b: math, legend
export const Ans08: React.FC<{ T: number; b: B }> = ({ T, b }) => <Svg><Amb T={T} />
  <Shell x={960} y={470} t={T} r={110} rings={3} col={POS} o={0.22} e={rp(T, 0, 0.8)} />
  <TickRing x={960} y={470} r={400} t={T} n={140} major={14} c={W(0.4)} e={rp(T, 0, 0.9, EIO)} />
  <QMark t={T} at={0} bang={b.math} x={960} y={470} size={420} fs={false} />
  {T >= b.math && <Rings x={960} y={470} t={T} at={b.math} c={POS} R={450} n={3} />}
  <g opacity={rp(T, b.math, 0.3)}><Pill x={660} y={850} s="do the math" size={44} /></g>
  <g opacity={rp(T, b.legend, 0.3)}><Pill x={1260} y={850} s="the legend" size={44} bg={GOLD} /></g>
</Svg>;

// ═════ ratio · $1,600 → $350,000,000 (LEGEND) = × 218,750 (DESK) in 9 years, nine × 3.92 steps (DESK), a requirement, not a result.
// b: t0, three, mil, two, times, yrs, nine, per, nin, every, est, req, notr
export const Ratio08: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const p2 = rp(T, b.yrs, 0.8, EIO); const y1 = lerp(330, 215, p2), s1 = lerp(110, 64, p2);
  const c350 = count(T, b.three - 0.1, Math.max(0.3, b.mil + 0.1 - (b.three - 0.1)), 350_000_000);
  const mult = count(T, b.two - 0.05, Math.max(0.3, b.times + 0.05 - (b.two - 0.05)), 218_750);
  const mx = lerp(960, 500, p2), my = lerp(640, 440, p2), ms = lerp(150, 96, p2); const dy = lerp(770, 545, p2);
  const ring = rp(T, b.yrs, 0.6, EZ); const pulse = Math.max(0, 1 - Math.abs(T - b.est - 0.25) * 1.6);
  return <Svg><Amb T={T} />
    <TagPill x={960} y={110} t={T} kind="legend" e={rp(T, b.t0, 0.4)} />
    <g opacity={rp(T, b.t0, 0.4)}><Big x={lerp(430, 330, p2)} y={y1 + s1 * 0.36} s="$1,600" size={s1} c="#fff" />
      {dr(`M${lerp(640, 560, p2)},${y1} L${lerp(880, 760, p2)},${y1}`, rp(T, b.t0 + 0.4, 0.8, EIO), W(0.7), 4)}
      <path d={`M${lerp(880, 760, p2) - 26},${y1 - 22} L${lerp(880, 760, p2)},${y1} L${lerp(880, 760, p2) - 26},${y1 + 22}`} fill="none" stroke={W(0.7)} strokeWidth={4} opacity={rp(T, b.t0 + 1.0, 0.3)} /></g>
    <g opacity={rp(T, b.three - 0.3, 0.3)}><Big x={lerp(1260, 1180, p2)} y={y1 + s1 * 0.36} s={`$${fmtN(c350)}`} size={s1 * 0.95} c={GOLD} /></g>
    {T >= b.mil && T < b.mil + 1 && <Rings x={1260} y={330} t={T} at={b.mil} c={GOLD} R={420} n={3} />}
    {/* × 218,750 (DESK) */}
    <g opacity={rp(T, b.two - 0.3, 0.3)}><Big x={mx} y={my} s={`× ${fmtN(mult)}`} size={ms} c={C.peach} /></g>
    {T >= b.times && T < b.times + 1 && <Rings x={mx} y={my - ms * 0.3} t={T} at={b.times} c={C.peach} R={380} n={3} />}
    <TagPill x={mx} y={dy} t={T} kind="desk" e={rp(T, b.two - 0.3, 0.5)} size={30 + 6 * pulse} />
    {/* nine years */}
    <g opacity={ring} transform="translate(1390,425)"><TickRing x={0} y={0} r={150} t={T} n={72} major={8} c={W(0.5)} e={ring} />
      {Array.from({ length: 9 }, (_, k) => { const a = (k / 9) * Math.PI * 2 - Math.PI / 2; const on = rp(T, b.nine + k * 0.07, 0.2); return <circle key={k} cx={Math.cos(a) * 118} cy={Math.sin(a) * 118} r={9 + 4 * on} fill={on > 0.3 ? C.peach : W(0.4)} />; })}
      <Big x={0} y={26} s="9" size={110} c="#fff" /><Lb x={0} y={74} s="years" size={36} c={W(0.85)} />
      {T >= b.nine && T < b.nine + 1 && <Rings x={0} y={0} t={T} at={b.nine} c={C.peach} R={260} n={2} />}</g>
    {/* nine identical × 3.92 steps */}
    {Array.from({ length: 9 }, (_, k) => { const at = b.per + 0.2 + k * 0.2; const e = rp(T, at, 0.3, EZ); const wave = c01(1 - Math.abs(((T - b.every) * 7.5) - k) * 0.5) * (T > b.every ? 1 : 0);
      return <g key={k} opacity={e} transform={`translate(${165 + k * 198},${660 - (1 - e) * 40}) scale(${1 + 0.1 * wave})`}>
        <rect x={-84} y={-40} width={168} height={80} rx={40} fill="rgba(4,9,13,0.65)" stroke={wave > 0.2 ? GOLD : C.peach} strokeWidth={2.6} />
        <Lb x={0} y={15} s="×3.92" size={44} c={wave > 0.2 ? GOLD : "#fff"} w={400} />
        {k < 8 && <path d="M92,0 L110,0 M102,-8 L112,0 L102,8" fill="none" stroke={W(0.6)} strokeWidth={2.4} />}</g>; })}
    <g opacity={rp(T, b.every, 0.3)}><Lb x={960} y={760} s="every single year" size={36} c={W(0.85)} /></g>
    <g opacity={rp(T, b.req, 0.3)}><Pill x={700} y={860} s="a requirement" size={40} /></g>
    <g opacity={rp(T, b.notr, 0.3)}><Pill x={1230} y={860} s="not a result" size={40} bg={NEG} /></g>
  </Svg>;
};

// ═════ stake + end · the stake and the end are DISPUTED: a fan of three starts, two ends (LEGEND). b: t0, s1600, s400, sev, dollars, end, e200, e350
export const Stake08: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const chips = [{ y: 200, s: "$1,600", at: b.s1600, big: 70 }, { y: 320, s: "$400", at: b.s400, big: 70 }, { y: 440, s: "several thousand", at: b.sev, big: 56 }];
  const ends = [{ y: 600, s: "$200,000,000", at: b.e200 }, { y: 720, s: "$350,000,000", at: b.e350 }];
  const fan = (ox: number, oy: number, ys: number[], e: number) => ys.map((y, i) => dr(`M${ox + 60},${oy} C${ox + 260},${oy} ${ox + 300},${y} 540,${y}`, e, W(0.5), 2.4, { key: i }));
  return <Svg><Amb T={T} />
    <g opacity={rp(T, b.t0, 0.4)} transform="translate(230,320)"><TickRing x={0} y={0} r={90} t={T} n={40} major={5} c={W(0.5)} /><Lb x={0} y={14} s="start" size={40} c="#fff" /></g>
    {fan(230, 320, chips.map((c) => c.y), rp(T, b.t0 + 0.1, 0.8, EIO))}
    {chips.map((c, i) => <g key={i} opacity={rp(T, c.at - 0.1, 0.3)} transform={`translate(0,${c.y}) scale(${pop(T, c.at - 0.1)})`} style={{ transformOrigin: "620px 0" }}>
      <Big x={600} y={c.big * 0.36} s={c.s} size={c.big} c="#fff" a="start" />{T >= c.at - 0.1 && T < c.at + 0.8 && <Rings x={640} y={0} t={T} at={c.at - 0.1} c={W(0.9)} R={160} n={2} />}</g>)}
    <g opacity={rp(T, b.t0 + 0.2, 0.3)}><Pill x={1500} y={320} s="sources disagree" size={44} /></g>
    {/* the end */}
    <g opacity={rp(T, b.end, 0.4)} transform="translate(230,660)"><TickRing x={0} y={0} r={90} t={T} n={40} major={5} c={W(0.5)} spin={-4} /><Lb x={0} y={14} s="end" size={40} c="#fff" /></g>
    {fan(230, 660, ends.map((c) => c.y), rp(T, b.end, 0.7, EIO)).map((e, i) => <g key={i} opacity={T > b.end ? 1 : 0}>{e}</g>)}
    {ends.map((c, i) => <g key={i} opacity={rp(T, c.at - 0.1, 0.3)}><Big x={600} y={c.y + 22} s={c.s} size={64} c={GOLD} a="start" />{T >= c.at - 0.1 && T < c.at + 0.8 && <Rings x={640} y={c.y} t={T} at={c.at - 0.1} c={GOLD} R={170} n={2} />}</g>)}
    <TagPill x={1470} y={660} t={T} kind="legend" e={rp(T, b.end, 0.4)} />
    <g opacity={rp(T, b.e350, 0.3)}><Pill x={1470} y={760} s="sources disagree" size={36} /></g>
  </Svg>;
};

// ═════ sch · Schwager (monogram) says it was not as much of a miracle. b: t0, name, interviewed, top, said, wasnt, as, much, of, a, miracle, pop
export const Sch08: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const wd = (s: string, at: number, col = "#fff") => <tspan key={s + at} fillOpacity={rp(T, at, 0.25)} fill={col}>{s} </tspan>;
  const star = rp(T, b.miracle, 0.5); const q = rp(T, b.said, 0.4);
  return <Svg><Amb T={T} />
    <Mono T={T} at={b.t0} x={470} y={380} r={130} ini="JS" name="Jack Schwager" />
    {Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2 + T * 0.3; const e = rp(T, b.interviewed + i * 0.05, 0.3); return <circle key={i} cx={470 + Math.cos(a) * 172} cy={380 + Math.sin(a) * 172} r={7} fill={TEAL} opacity={e * 0.8} />; })}
    <g opacity={rp(T, b.interviewed, 0.3)}><Pill x={470} y={720} s="interviewed top traders" size={34} /></g>
    <g opacity={q} transform="translate(860,0)">
      <rect x={0} y={220} width={900} height={420} rx={30} fill="rgba(4,9,13,0.55)" stroke={W(0.35)} strokeWidth={2} />
      <Big x={40} y={330} s={"“"} size={150} c={C.peach} a="start" o={q} />
      <text x={110} y={380} fontFamily={display} fontSize={76} fontWeight={300}>{wd("wasn't", b.wasnt)}{wd("as", b.as)}{wd("much", b.much)}</text>
      <text x={110} y={480} fontFamily={display} fontSize={76} fontWeight={300}>{wd("of", b.of)}{wd("a", b.a)}<tspan fillOpacity={rp(T, b.miracle, 0.25)} fill={GOLD} fontSize={96}>miracle</tspan></text>
      <text x={110} y={570} fontFamily={display} fontSize={44} fontWeight={300} fill={W(0.7)}>{wd("as popularized", b.pop, "rgba(255,255,255,0.7)")}</text>
      <g transform="translate(790,300)" opacity={star * (T > b.miracle + 0.8 ? 0.4 + 0.3 * Math.sin(T * 9) : 1)}><path d="M0,-50 L14,-16 L50,-14 L22,8 L32,44 L0,24 L-32,44 L-22,8 L-50,-14 L-14,-16 Z" fill="none" stroke={GOLD} strokeWidth={4} strokeLinejoin="round" strokeDasharray={T > b.miracle + 0.5 ? "10 8" : undefined} /></g>
      {T >= b.miracle && T < b.miracle + 1 && <Rings x={700} y={450} t={T} at={b.miracle} c={GOLD} R={260} n={2} />}
    </g>
  </Svg>;
};

// ═════ time · Time estimated his two public funds lost about $50 million by 1988. b: t0, rough, time, est, two, funds, lost, fifty, mil, y1988
export const Time08: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const v = count(T, b.fifty - 0.9, Math.max(0.3, b.mil + 0.12 - (b.fifty - 0.9)), 50); const lose = rp(T, b.lost, 0.7, EIO); const card = rp(T, b.time - 0.2, 0.5, EZ);
  return <Svg><Amb T={T} />
    <g opacity={rp(T, b.t0, 0.4)}>{/* rough year: a falling line glyph */}
      {dr("M200,380 L330,330 L400,420 L520,380 L640,540", rp(T, b.rough - 0.3, 1.0, EIO), NEG, 5)}<Pill x={420} y={650} s="a rough year" size={40} o={rp(T, b.rough, 0.3)} /></g>
    <g opacity={card}><rect x={780} y={170} width={1000} height={640} rx={34} fill="rgba(4,9,13,0.6)" stroke={W(0.45)} strokeWidth={2.4} />
      <Big x={1280} y={274} s="Time · 1988" size={78} c="#fff" o={rp(T, b.y1988 - 1.0, 0.3, EZ) + (1 - rp(T, b.y1988 - 1.0, 0.3)) * 0.0} />
      <Pill x={1280} y={350} s="Time's estimate" size={32} o={rp(T, b.est, 0.3)} />
      {[{ x: 980, k: 0 }, { x: 1580, k: 1 }].map((f) => <g key={f.k} opacity={rp(T, b.two + f.k * 0.3, 0.3)} transform={`translate(${f.x},560) scale(${pop(T, b.two + f.k * 0.3)})`}>
        <circle r={96 - 20 * lose} fill="rgba(4,9,13,0.6)" stroke={lose > 0.3 ? NEG : "#fff"} strokeWidth={3.4} /><TickRing x={0} y={0} r={96 - 20 * lose} t={T} n={30} major={5} c={W(0.35)} />
        <Lb x={0} y={10} s="fund" size={40} c="#fff" /></g>)}
      <g opacity={rp(T, b.funds, 0.3)}><Lb x={1280} y={745} s="two public funds" size={36} c={W(0.8)} /></g>
      <g opacity={lose}><path d="M1130,560 L1180,560 M1380,560 L1430,560" stroke={NEG} strokeWidth={4} /><Big x={1280} y={590} s={`≈ $${Math.round(v)}M`} size={84} c={NEG} /><Lb x={1280} y={640} s="lost" size={34} c={W(0.85)} /></g>
      {T >= b.mil && T < b.mil + 1 && <Rings x={1280} y={550} t={T} at={b.mil} c={NEG} R={330} n={3} />}
    </g>
  </Svg>;
};

// ═════ leg · UNVERIFIED stamp on the fortune; the ARITHMETIC check. b: t0, fortune, unv, arith, chk
export const Leg08: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const sl = (at: number) => (T < at ? 0 : 1 + 1.2 * Math.pow(1 - rp(T, at, 0.35, EIO), 2));
  const l = rp(T, b.fortune - 0.3, 0.5, EZ), r = rp(T, b.arith - 0.3, 0.5, EZ);
  const u = sl(b.unv); const ck = sl(b.chk);
  return <Svg><Amb T={T} />
    <g opacity={l} transform="translate(520,470)"><rect x={-340} y={-210} width={680} height={420} rx={30} fill="rgba(4,9,13,0.6)" stroke={GOLD} strokeWidth={3} />
      <Big x={0} y={-30} s="$350,000,000" size={72} c={GOLD} o={1 - 0.4 * rp(T, b.unv, 0.3)} /><Lb x={0} y={30} s="the fortune" size={36} c={W(0.8)} />
      <TagPill x={0} y={150} t={T} kind="legend" e={l} size={28} /></g>
    {u > 0 && <g transform={`translate(520,430) rotate(-9) scale(${u})`}><rect x={-250} y={-60} width={500} height={120} rx={14} fill="rgba(4,9,13,0.8)" stroke={NEG} strokeWidth={8} /><Lb x={0} y={22} s="UNVERIFIED" size={78} c={NEG} w={500} /></g>}
    {T >= b.unv && T < b.unv + 1 && <Rings x={520} y={430} t={T} at={b.unv} c={NEG} R={380} n={3} />}
    <g opacity={r} transform={`translate(1400,470)`}><rect x={-340} y={-210} width={680} height={420} rx={30} fill="rgba(4,9,13,0.6)" stroke={C.peach} strokeWidth={3} />
      <Big x={0} y={-30} s="× 218,750" size={88} c={C.peach} /><Lb x={0} y={30} s="in 9 years" size={36} c={W(0.8)} />
      <TagPill x={0} y={150} t={T} kind="desk" e={r} size={28} /></g>
    {ck > 0 && <g transform={`translate(1400,430) rotate(6) scale(${ck})`}><rect x={-270} y={-60} width={540} height={120} rx={14} fill="rgba(4,9,13,0.8)" stroke={POS} strokeWidth={8} /><Lb x={20} y={22} s="ARITHMETIC" size={74} c={POS} w={500} />
      <path d="M-228,2 L-206,26 L-170,-20" fill="none" stroke={POS} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></g>}
    {T >= b.chk && T < b.chk + 1 && <Rings x={1400} y={430} t={T} at={b.chk} c={POS} R={380} n={3} />}
  </Svg>;
};

// ═════ edge · THE CALLBACK: nine small fixed losses + one trend (source's −1% / +25% example). b: t0, arith, small, fixed, trends, cut
export const Edge08: React.FC<{ T: number; b: B }> = ({ T, b }) => <Svg><Amb T={T} />
  <TagPill x={960} y={110} t={T} kind="source" e={rp(T, b.small, 0.4)} />
  <g opacity={rp(T, b.t0, 0.3)}><Big x={960} y={260} s="edge = arithmetic" size={80} c="#fff" /></g>
  {T >= b.arith && T < b.arith + 1 && <Rings x={960} y={235} t={T} at={b.arith} c={POS} R={420} n={3} />}
  <NineOne x={380} y={730} t={T} t0={b.small} step={0.2} win={b.trends} w={1160} />
  <g opacity={rp(T, b.fixed, 0.3)}><Pill x={640} y={860} s="small fixed losses" size={38} bg={NEG} /></g>
  <g opacity={rp(T, b.trends, 0.3)}><Pill x={1380} y={860} s="trends you don't cut" size={38} bg={POS} /></g>
  {T >= b.trends && T < b.trends + 1.2 && <Rings x={1500} y={600} t={T} at={b.trends + 0.4} c={POS} R={300} n={3} />}
</Svg>;

// ═════ seals · "stop = strategy", "size = survival" over the dimmed motif. b: r1, r2
export const Seals08: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const seal = (x: number, at: number, a: string, z: string, col: string) => <g key={a} opacity={rp(T, at - 0.1, 0.2)} transform={`translate(${x},370) scale(${pop(T, at - 0.1)}) rotate(${(T - at) * 6})`}>
    <circle r={176} fill="rgba(4,9,13,0.7)" stroke={col} strokeWidth={5} /><circle r={150} fill="none" stroke={col} strokeWidth={1.6} strokeDasharray="3 8" />
    <g transform={`rotate(${-(T - at) * 6})`}><Big x={0} y={-6} s={a} size={64} c="#fff" /><Big x={0} y={26} s="=" size={44} c={col} /><Big x={0} y={92} s={z} size={64} c={col} /></g>
    {T >= at && T < at + 1 && <g transform={`rotate(${-(T - at) * 6})`}><Rings x={0} y={0} t={T} at={at - 0.1} c={col} R={320} n={3} /></g>}</g>;
  return <Svg><Amb T={T} />
    {seal(640, b.r1, "stop", "strategy", POS)}{seal(1280, b.r2, "size", "survival", GOLD)}
    <NineOne x={510} y={880} t={T} t0={b.r1 - 9} step={0.1} win={b.r1 - 4} w={900} labels={false} o={0.35} />
    {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={lerp(200, 1720, (T * 0.12 + i / 8) % 1)} cy={560 + 8 * Math.sin(T * 2 + i)} r={3.4} fill={W(0.4)} />)}
  </Svg>;
};

// ═════ call · NineOne pulse: nine losses, one win, you lose small. b: t0, losses, one, win, lose
export const Call08: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const pul = Math.max(0, 1 - Math.abs(T - b.lose - 0.3) * 1.4);
  return <Svg><Amb T={T} />
    <TagPill x={960} y={110} t={T} kind="source" e={rp(T, b.t0, 0.4)} />
    <NineOne x={360} y={720} t={T} t0={b.t0} step={0.1} win={b.one} w={1200} />
    {T >= b.one && T < b.one + 1.2 && <Rings x={1500} y={560} t={T} at={b.one + 0.3} c={POS} R={320} n={3} />}
    <g opacity={rp(T, b.losses, 0.3)}><Pill x={720} y={860} s="nine losses" size={40} bg={NEG} /></g>
    <g opacity={rp(T, b.win, 0.3)}><Pill x={1260} y={860} s="one win" size={40} bg={POS} /></g>
    <g opacity={rp(T, b.lose, 0.3)} transform={`translate(960,${300 - 10 * pul})`}><Big x={0} y={0} s="you lose small" size={72 + 8 * pul} c="#fff" /></g>
    <TickRing x={960} y={470} r={470} t={T} n={140} major={14} c={W(0.2)} />
  </Svg>;
};

// ═════ promises · the four promises tick off. b: p1..p4 (act-local)
export const Prom08: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const ps = [b.p1, b.p2, b.p3, b.p4]; const n = ps.filter((p) => T >= p).length;
  return <><Svg><Amb T={T} />
    <Shell x={960} y={470} t={T} r={150} rings={3} col={POS} o={0.12} />
    <g opacity={rp(T, b.p1 - 0.5, 0.4)}><Big x={960} y={220} s={`${n} / 4`} size={96} c={n === 4 ? POS : "#fff"} /></g>
    {ps.map((p, i) => T >= p && T < p + 1.1 ? <Rings key={i} x={330 + i * 420 + 92} y={378} t={T} at={p} c={POS} R={260} n={2} /> : null)}
    <TickRing x={960} y={470} r={540} t={T} n={160} major={16} c={W(0.2)} />
  </Svg><Promises4 t={T} on={[-9, -9, -9, -9]} check={ps} /></>;
};

// ═════ end2 · nine small losses are the price; one trend is the paycheck; "?" → "!". b: t0, small, price, one, trend, pay
export const End08: React.FC<{ T: number; b: B }> = ({ T, b }) => <Svg><Amb T={T} />
  <TagPill x={800} y={110} t={T} kind="source" e={rp(T, b.t0, 0.4)} />
  <NineOne x={300} y={660} t={T} t0={b.t0 + 0.2} step={0.1} win={b.one} w={1000} />
  <g opacity={rp(T, b.small, 0.3)}><Pill x={800} y={230} s="9 small losses = price" size={46} bg={NEG} /></g>
  <g opacity={rp(T, b.one, 0.3)}><Pill x={800} y={350} s="1 trend = paycheck" size={46} bg={POS} /></g>
  <QMark t={T} at={b.t0} bang={b.pay} x={1640} y={470} size={330} fs={false} />
  {T >= b.pay && <Rings x={1640} y={470} t={T} at={b.pay} c={POS} R={380} n={3} />}
  {T >= b.one && T < b.one + 1.2 && <Rings x={1250} y={560} t={T} at={b.one + 0.3} c={POS} R={260} n={2} />}
  <TickRing x={1640} y={470} r={290} t={T} n={80} major={8} c={W(0.3)} e={rp(T, b.t0, 0.8)} />
</Svg>;
