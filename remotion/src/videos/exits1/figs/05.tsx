// EXITS v1 · 05_placebo — Q2: can I trust my own test?
// two phyllotaxis trial arms (drug / sugar pill) → sugar-pill rules firing on a calendar lattice → five placebo bars vs the gold "must be 0" line
// (−0.01 / +0.02 / +0.09 / +0.53 / +0.78) → die beating die → benchmark ring cracks → Stock A / Stock B lifelines vs shuffled holds (3 vs 12 months)
// → area-true circles +0.78% fake vs +0.03% fair → the benchmark measuring itself (loop arrow) → crumple + "?".
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, dr, Glow, path, TickRing, Die, W, rp, lerp, c01, rng, EIO, GOLD } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { Burst, Check, Capsule } from "./04";

const phyl = (n: number, R: number) => Array.from({ length: n }, (_, k) => { const r = Math.sqrt((k + 0.5) / n) * R; const a = k * 2.399963; return [r * Math.cos(a), r * Math.sin(a), r / R] as const; });
const PH = phyl(150, 185);

// 1 · the trial — drug arm vs sugar-pill arm (golden-angle discs); the sugar arm heals → the trial is the problem
export const Trial: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const arms = [{ x: 620, lab: "drug", c1: "#fff" }, { x: 1300, lab: "sugar pill", c1: C.peach }];
  const heal = rp(t, b[1], 1.1); const dim = 1 - 0.6 * rp(t, b[2], 0.5); const tr = rp(t, b[3], 0.9, EIO);
  const ring = Array.from({ length: 121 }, (_, i) => { const a = (i / 120) * Math.PI * 2; return [960 + Math.cos(a) * 600, 470 + Math.sin(a) * 380] as const; });
  return <Svg>
    {arms.map((A, j) => <g key={j} opacity={j === 0 ? dim : 1}>
      {PH.map(([x, y, rr], k) => { const healed = j === 1 && rr < heal; return <circle key={k} cx={A.x + x} cy={470 + y} r={healed ? 5 : 3.6} fill={healed ? POS : W(0.6)} opacity={rp(t, 0.02 + k * 0.004 + j * 0.15, 0.3)} />; })}
      <Capsule x={A.x} y={225} w={170} h={62} c1={A.c1} t={t} e={rp(t, 0.1 + j * 0.2, 0.7)} />
      <Lb x={A.x} y={720} s={A.lab} size={34} c="#fff" o={rp(t, 0.3 + j * 0.2, 0.4)} />
    </g>)}
    <Burst t={t} at={b[0]} x={1300} y={225} c={C.peach} r={130} />
    <Burst t={t} at={b[1]} x={1300} y={470} c={POS} r={240} />
    {tr > 0 && <g><Glow d={path(ring)} c={NEG} sw={2.4} e={tr} />
      {Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * Math.PI * 2 + t * 0.05; const x = 960 + Math.cos(a) * 600, y = 470 + Math.sin(a) * 300; const nx = Math.cos(a) * 300, ny = Math.sin(a) * 600; const L = Math.hypot(nx, ny);
        return <line key={i} x1={x} y1={y} x2={x + (nx / L) * (i % 5 ? 8 : 18)} y2={y + (ny / L) * (i % 5 ? 8 : 18)} stroke={NEG} strokeWidth={1.4} opacity={tr} />; })}
      <Pill x={960} y={478} s="the trial" o={tr} /></g>}
    <Burst t={t} at={b[3]} x={960} y={470} c={NEG} r={420} />
  </Svg>;
};

// 2 · sugar-pill sell rules — a capsule firing gold ticks on random cells of a day lattice
const DAYS = (() => { const R = rng(55); const s = new Set<number>(); while (s.size < 20) s.add(Math.floor(R() * 180)); return [...s]; })();
export const PillDays: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cx = (k: number) => 860 + (k % 20) * 44, cy = (k: number) => 250 + Math.floor(k / 20) * 48;
  return <Svg>
    <Capsule x={470} y={450} w={420} h={156} t={t} e={rp(t, 0, 0.9, EIO)} />
    <Pill x={470} y={700} s="sugar-pill rules" o={rp(t, 0.5, 0.4)} />
    {Array.from({ length: 180 }, (_, k) => <circle key={k} cx={cx(k)} cy={cy(k)} fill={W(0.45)} opacity={0.4 + 0.6 * rp(t, b[0], 0.4)} r={rp(t, 0.3 + ((k % 20) + Math.floor(k / 20)) * 0.02, 0.3) * 3.4} />)}
    {DAYS.map((k, j) => { const at = b[1] + j * 0.09; const e = rp(t, at, 0.25); if (e <= 0) return null; const x = cx(k), y = cy(k);
      return <g key={j}>
        <path d={`M${640},${370} Q${(640 + x) / 2},${Math.min(y, 370) - 120} ${x},${y}`} fill="none" stroke={GOLD} strokeOpacity={0.16} strokeWidth={1.2} />
        <line x1={x} x2={x} y1={y - 18 * e} y2={y + 18 * e} stroke={GOLD} strokeWidth={3} strokeLinecap="round" /><circle cx={x} cy={y} r={5} fill={GOLD} />
        <Burst t={t} at={at} x={x} y={y} c={GOLD} r={40} /></g>; })}
    <Die x={1760} y={160} s={78} t={t} face={2} o={rp(t, b[2], 0.4)} />
  </Svg>;
};

// 3 · placebo bars (shared with 06): five fire-rates, bars grow and land on the spoken value; gold zero = "must be 0"
export const SLOTS = SRC.placeboV1.map((p) => p.fires);
export const fmtPct = (v: number, d = 2) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toFixed(d)}`;
export const PlaceboBars: React.FC<{ t: number; vals: readonly number[]; slot: number[]; land: number[]; zero: number; must: number; caps: number; ghost?: readonly number[]; fine?: number; crack?: number; flat?: number; dim?: number }> =
  ({ t, vals, slot, land, zero, must, caps, ghost, fine, crack, flat, dim = 0 }) => {
  const y0 = 620, S = 440, xs = [640, 880, 1120, 1360, 1600], bw = 92;
  const sh = crack !== undefined && t > crack ? Math.sin((t - crack) * 55) * 10 * (1 - rp(t, crack, 0.6)) : 0;
  const last = land.reduce((a, l, i) => (t >= l ? i : a), -1); const fl = flat !== undefined ? rp(t, flat, 0.5) : 0;
  const col = (v: number) => (Math.abs(v) > 0.2 ? NEG : POS);
  return <Svg><g transform={`translate(0,${sh})`} opacity={1 - dim}>
    <line x1={380} x2={380} y1={y0 + 70} y2={220} stroke={W(0.3)} />
    {[0, 0.25, 0.5, 0.75].map((v) => <g key={v}><line x1={372} x2={388} y1={y0 - v * S} y2={y0 - v * S} stroke={W(0.5)} /><Lb x={362} y={y0 - v * S + 9} s={v === 0 ? "0" : `+${v}%`} a="end" size={26} o={0.75} />
      {v > 0 && <line x1={392} x2={1720} y1={y0 - v * S} y2={y0 - v * S} stroke={W(0.07)} strokeDasharray="2 10" />}</g>)}
    <Glow d={`M380,${y0} H1720`} c={GOLD} sw={2.6} e={rp(t, zero, 0.8, EIO)} />
    <Lb x={400} y={y0 - 20} s="must be 0" a="start" size={30} c={GOLD} o={rp(t, must, 0.4)} />
    <Lb x={400} y={y0 + 92} s="fires on" a="start" size={26} o={0.7 * rp(t, 0.2, 0.4)} />
    {fl > 0 && <g opacity={fl}><rect x={392} y={y0 - 60} width={1328} height={120} fill={POS} fillOpacity={0.05} /><line x1={392} x2={1720} y1={y0 - 60} y2={y0 - 60} stroke={POS} strokeOpacity={0.5} strokeDasharray="4 8" /><line x1={392} x2={1720} y1={y0 + 60} y2={y0 + 60} stroke={POS} strokeOpacity={0.5} strokeDasharray="4 8" /></g>}
    {SLOTS.map((s, i) => { const x = xs[i]; const on = rp(t, slot[i], 0.4); const v = vals[i]; const g = rp(t, slot[i] + 0.3, Math.max(0.3, land[i] - slot[i] - 0.3), EIO); const h = v * S * g; const lab = rp(t, land[i], 0.25);
      return <g key={s}>
        {ghost && <rect x={x - bw / 2} y={ghost[i] >= 0 ? y0 - ghost[i] * S : y0} width={bw} height={Math.max(2, Math.abs(ghost[i]) * S)} fill="none" stroke={W(0.28)} strokeWidth={1.4} strokeDasharray="5 6" opacity={rp(t, 0.3 + i * 0.08, 0.4)} />}
        <line x1={x} x2={x} y1={200} y2={y0 + 30} stroke={W(0.12)} strokeDasharray="2 8" opacity={on * (i === last + 1 || i === last ? 1 : 0.4)} />
        <Lb x={x} y={y0 + 92} s={s} size={on > 0 ? 32 : 28} c={on > 0 ? "#fff" : C.text2} o={rp(t, 0.2 + i * 0.06, 0.4)} />
        <Capsule x={x} y={y0 + 165} w={90} h={34} t={t} e={rp(t, caps + i * 0.1, 0.5)} c1={on > 0 ? C.peach : W(0.6)} />
        {g > 0 && <g><rect x={x - bw / 2} y={h >= 0 ? y0 - h : y0} width={bw} height={Math.max(2, Math.abs(h))} fill={col(v)} fillOpacity={0.14} stroke={col(v)} strokeWidth={2} />
          <Glow d={`M${x - bw / 2},${y0 - h} H${x + bw / 2}`} c={col(v)} sw={3} /></g>}
        <Lb x={x} y={(h >= 0 ? y0 - h : y0) - 22} s={fmtPct(v)} size={40} c={col(v)} o={lab} w={300} />
        <Burst t={t} at={land[i]} x={x} y={y0 - h} c={col(v)} r={90} />
      </g>; })}
    {last >= 0 && <Big x={1000} y={205} s={`${fmtPct(vals[last])}%`} size={120} c={col(vals[last])} o={rp(t, land[last], 0.25) * (1 - fl)} />}
    {fl > 0 && <Pill x={1000} y={180} s="flat" size={44} o={fl} />}
    {fine !== undefined && <Check x={xs[0] + 100} y={y0 - 110} r={24} s={rp(t, fine, 0.35)} />}
    {crack !== undefined && <Burst t={t} at={crack} x={xs[4]} y={y0} c={NEG} r={260} />}
  </g></Svg>;
};

// 4 · random dice beating random dice
export const DiceBeat: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const up = rp(t, b[0], 0.5, EIO); const dn = rp(t, b[1], 0.5);
  return <Svg>
    <TickRing x={680} y={450} r={200} t={t} n={72} major={6} c={GOLD} o={0.5} e={rp(t, 0, 0.8)} />
    <TickRing x={1240} y={450} r={200} t={-t} n={72} major={6} c={NEG} o={0.5 * (1 - 0.5 * dn)} e={rp(t, 0, 0.8)} />
    <Die x={680} y={450 - up * 50} s={190} t={t} face={6} c={GOLD} />
    <Die x={1240} y={450 + dn * 30} s={190} t={t * 1.4} face={6} o={1 - 0.5 * dn} />
    <Big x={960} y={500} s=">" size={150} o={up} />
    <Pill x={680} y={740} s={`${fmtPct(SRC.fakeEdge)}%`} size={36} o={up} />
    <Lb x={680} y={820} s="placebo" size={32} c={GOLD} o={rp(t, 0.2, 0.4)} /><Lb x={1240} y={820} s="random sell" size={32} c={NEG} o={rp(t, 0.2, 0.4)} />
    <Burst t={t} at={b[0]} x={680} y={400} c={GOLD} r={220} />
  </Svg>;
};

// 5 · the benchmark breaks — a gold tick ring with "0" splits along a zigzag crack
const ZIG = Array.from({ length: 14 }, (_, i) => [960 + (i % 2 ? 26 : -22) + (i % 3) * 6, 150 + i * 52] as const);
export const Broken: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const k = rp(t, b[0], 0.5, EIO); const col = k > 0.2 ? NEG : GOLD;
  const zz = ZIG.map(([x, y]) => `${x},${y}`).join(" ");
  const G = <g><TickRing x={960} y={470} r={270} t={t} n={120} major={10} c={col} e={rp(t, 0, 0.7)} /><circle cx={960} cy={470} r={200} fill="none" stroke={col} strokeOpacity={0.35} strokeDasharray="2 8" /><Big x={960} y={520} s="0" size={160} c={col} /></g>;
  return <Svg>
    <defs><clipPath id="brL"><polygon points={`0,0 ${ZIG[0][0]},0 ${zz} ${ZIG[ZIG.length - 1][0]},1080 0,1080`} /></clipPath><clipPath id="brR"><polygon points={`1920,0 ${ZIG[0][0]},0 ${zz} ${ZIG[ZIG.length - 1][0]},1080 1920,1080`} /></clipPath></defs>
    <g clipPath="url(#brL)" transform={`translate(${-60 * k},${20 * k}) rotate(${-5 * k} 960 470)`}>{G}</g>
    <g clipPath="url(#brR)" transform={`translate(${60 * k},${-14 * k}) rotate(${4 * k} 960 470)`}>{G}</g>
    {k > 0 && <polyline points={zz} fill="none" stroke={NEG} strokeWidth={2} opacity={1 - k} />}
    <Burst t={t} at={b[0]} x={960} y={470} c={NEG} r={380} />
  </Svg>;
};

// 6 · two lives — Stock A delisted at 3 months gets a 12-month hold; Stock B keeps running, gets 3 months (shuffled holds from an orbiting pool)
const POOL = [1, 3, 12, 5, 2, 8, 3, 6, 12, 4];
export const TwoLives: React.FC<{ t: number; b: [number, number, number, number, number, number, number, number, number, number, number, number] }> = ({ t, b }) => {
  const [shuf, life, a, del, three, a12, twelve, bb, b3, three2, mis, fit] = b;
  const X = (m: number) => 400 + m * 100, yA = 440, yB = 700, yAx = 810;
  const pool = rp(t, shuf, 0.5); const lf = rp(t, life, 0.9, EIO); const hiA = rp(t, a, 0.4), hiB = rp(t, bb, 0.4);
  const fA = rp(t, a12, 0.9, EIO), fB = rp(t, b3, 0.9, EIO); const ms = rp(t, fit, 0.5); const neq = rp(t, mis, 0.4); const pulse = 0.6 + 0.4 * Math.sin(t * 6);
  const fly = (f: number, m: number, yT: number) => { const L0 = m * 100 * 0.3; const x1 = lerp(1000 - L0 / 2, X(0), f), x2 = lerp(1000 + L0 / 2, X(m), f), y = lerp(205, yT, f); return { x1, x2, y }; };
  const hA = fly(fA, 12, yA - 46), hB = fly(fB, 3, yB - 46);
  return <Svg>
    <line x1={X(0)} x2={X(12) + 40} y1={yAx} y2={yAx} stroke={W(0.35)} opacity={rp(t, 0, 0.5)} />
    {Array.from({ length: 13 }, (_, m) => <g key={m} opacity={rp(t, m * 0.03, 0.4)}><line x1={X(m)} x2={X(m)} y1={yAx - (m % 3 ? 6 : 12)} y2={yAx + (m % 3 ? 6 : 12)} stroke={W(0.6)} />{m % 3 === 0 && <Lb x={X(m)} y={yAx + 44} s={`${m}`} size={28} />}</g>)}
    <Lb x={X(12) + 60} y={yAx + 44} s="months" a="start" size={28} o={rp(t, 0.3, 0.4)} />
    {pool > 0 && <g opacity={pool}>
      <Lb x={560} y={214} s="shuffled holds" a="end" size={28} c={GOLD} />
      {POOL.map((m, k) => { const an = (k / POOL.length) * Math.PI * 2 + t * 0.5; const x = 1000 + Math.cos(an) * 380, y = 205 + Math.sin(an) * 44; const L = m * 100 * 0.3;
        return <line key={k} x1={x - L / 2} x2={x + L / 2} y1={y} y2={y} stroke={GOLD} strokeWidth={2.4} strokeLinecap="round" opacity={0.45 + 0.55 * (Math.sin(an) + 1) / 2} />; })}
    </g>}
    <Lb x={370} y={yA + 10} s="Stock A" a="end" size={32} c="#fff" o={rp(t, life, 0.4)} />
    <Lb x={370} y={yB + 10} s="Stock B" a="end" size={32} c="#fff" o={rp(t, life, 0.4)} />
    {lf > 0 && <g>
      <Glow d={`M${X(0)},${yA} H${X(3)}`} c={hiA > 0 ? "#fff" : W(0.7)} sw={2.6} e={lf} />
      <Glow d={`M${X(0)},${yB} H${X(12) + 60}`} c={hiB > 0 ? POS : W(0.7)} sw={2.6} e={lf} />
      {hiB > 0 && <path d={`M${X(12) + 46},${yB - 12} L${X(12) + 62},${yB} L${X(12) + 46},${yB + 12}`} fill="none" stroke={POS} strokeWidth={2.6} opacity={hiB} />}
    </g>}
    <g opacity={rp(t, del, 0.3)}><path d={`M${X(3) - 14},${yA - 14} L${X(3) + 14},${yA + 14} M${X(3) + 14},${yA - 14} L${X(3) - 14},${yA + 14}`} stroke={NEG} strokeWidth={3.4} strokeLinecap="round" /><Lb x={X(3) + 40} y={yA + 52} s="delisted" a="start" size={28} c={NEG} /></g>
    <Lb x={X(1.5)} y={yA + 52} s="3 months" size={30} c="#fff" o={rp(t, three, 0.3)} />
    {fA > 0 && <g><line x1={hA.x1} x2={Math.min(hA.x2, fA >= 1 ? X(3) : hA.x2)} y1={hA.y} y2={hA.y} stroke={GOLD} strokeWidth={3} strokeLinecap="round" />
      {fA >= 1 && <line x1={X(3)} x2={X(12)} y1={hA.y} y2={hA.y} stroke={NEG} strokeWidth={3} strokeDasharray="8 8" opacity={ms > 0 ? pulse : 1} />}
      {fA >= 1 && <><line x1={X(0)} x2={X(0)} y1={hA.y - 10} y2={hA.y + 10} stroke={GOLD} strokeWidth={2} /><line x1={X(12)} x2={X(12)} y1={hA.y - 10} y2={hA.y + 10} stroke={NEG} strokeWidth={2} /></>}</g>}
    <Pill x={X(8)} y={yA - 92} s="12 months" o={rp(t, twelve, 0.3)} />
    {fB > 0 && <g><line x1={hB.x1} x2={hB.x2} y1={hB.y} y2={hB.y} stroke={GOLD} strokeWidth={3} strokeLinecap="round" />
      {fB >= 1 && <><line x1={X(0)} x2={X(0)} y1={hB.y - 10} y2={hB.y + 10} stroke={GOLD} strokeWidth={2} /><line x1={X(3)} x2={X(3)} y1={hB.y - 10} y2={hB.y + 10} stroke={GOLD} strokeWidth={2} /></>}</g>}
    {fB >= 1 && <line x1={X(3)} x2={X(12) + 40} y1={yB} y2={yB} stroke={GOLD} strokeWidth={6} strokeOpacity={0.35 * (ms > 0 ? pulse : 0.6)} />}
    <Pill x={X(1.5)} y={yB - 92} s="3 months" o={rp(t, three2, 0.3)} />
    <g opacity={neq} stroke={NEG} strokeWidth={6} strokeLinecap="round"><line x1={1710} x2={1810} y1={550} y2={550} /><line x1={1710} x2={1810} y1={590} y2={590} /><line x1={1785} x2={1735} y1={510} y2={630} /></g>
    <Burst t={t} at={mis} x={1760} y={570} c={NEG} r={130} />
  </Svg>;
};

// 7 · area-true circles: the fake edge (+0.78%) vs a typical fair exit (+0.03%)
export const FakeEdge: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const R1 = 270, R2 = R1 * Math.sqrt(SRC.typicalFair / SRC.fakeEdge); const e1 = rp(t, 0, 1.0, EIO), e2 = rp(t, b[1], 0.7, EIO);
  return <Svg>
    <Glow d={`M${760 - R1},470 a${R1},${R1} 0 1 0 ${2 * R1},0 a${R1},${R1} 0 1 0 ${-2 * R1},0`} c={NEG} sw={2.4} e={e1} />
    {[0.25, 0.5, 0.75].map((k) => <circle key={k} cx={760} cy={470} r={R1 * k} fill="none" stroke={NEG} strokeOpacity={0.18} strokeDasharray="2 8" opacity={e1} />)}
    <TickRing x={760} y={470} r={R1 + 20} t={t} n={90} major={9} c={NEG} o={0.5} e={e1} />
    <Lb x={760} y={830} s="fake edge" size={32} c={NEG} o={rp(t, 0.4, 0.4)} />
    <Big x={760} y={515} s={`${fmtPct(SRC.fakeEdge)}%`} size={130} o={rp(t, b[0], 0.3)} />
    <Burst t={t} at={b[0]} x={760} y={470} c={NEG} r={360} />
    {e2 > 0 && <g><Glow d={`M${1440 - R2},470 a${R2},${R2} 0 1 0 ${2 * R2},0 a${R2},${R2} 0 1 0 ${-2 * R2},0`} c={POS} sw={2.6} e={e2} />
      <TickRing x={1440} y={470} r={R2 + 16} t={-t} n={36} major={6} c={POS} e={e2} o={0.7} /></g>}
    <Lb x={1440} y={600} s="fair test" size={32} c={POS} o={rp(t, b[2], 0.4)} />
    <Big x={1440} y={370} s={`${fmtPct(SRC.typicalFair)}%`} size={100} c={POS} o={rp(t, b[3], 0.3)} />
  </Svg>;
};

// 8 · the benchmark measures itself — gold ring; arrow to the exits dims; a loop arrow curls back into the ring
export const SelfMeasure: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const ex = 1 - 0.75 * rp(t, b[0], 0.5); const lp = rp(t, b[1], 0.9, EIO);
  const loop = "M1040,440 C1420,330 1400,40 1040,150 C900,190 860,230 830,262";
  return <Svg>
    <TickRing x={820} y={470} r={200} t={t} n={72} major={6} c={GOLD} e={rp(t, 0, 0.8)} />
    <circle cx={820} cy={470} r={140} fill="none" stroke={GOLD} strokeOpacity={0.3} strokeDasharray="2 8" />
    <Lb x={820} y={482} s="benchmark" size={32} c={GOLD} o={rp(t, 0.2, 0.4)} />
    <g opacity={ex}>{dr("M1050,500 H1400", rp(t, 0.2, 0.6), "#fff", 2.4)}<path d="M1384,488 L1402,500 L1384,512" fill="none" stroke="#fff" strokeWidth={2.4} opacity={rp(t, 0.6, 0.3)} />
      {[0, 1, 2, 3, 4].map((k) => <line key={k} x1={1460 + k * 50} x2={1460 + k * 50} y1={440} y2={560} stroke={POS} strokeWidth={3} opacity={rp(t, 0.3 + k * 0.06, 0.3)} />)}
      <Lb x={1560} y={610} s="exits" size={32} c={POS} o={rp(t, 0.5, 0.4)} /></g>
    {lp > 0 && <g><Glow d={loop} c={GOLD} sw={2.6} e={lp} /><path d="M842,240 L828,264 L854,262" fill="none" stroke={GOLD} strokeWidth={3} strokeLinejoin="round" opacity={rp(t, b[1] + 0.8, 0.2)} /></g>}
    <Burst t={t} at={b[1] + 0.85} x={830} y={262} c={GOLD} r={120} />
  </Svg>;
};

// 9 · thrown away — the ring crumples, shrinks and flies off; the "?" (act end)
const CR = (() => { const R = rng(91); return Array.from({ length: 72 }, () => R()); })();
export const Crumple: React.FC<{ t: number }> = ({ t }) => {
  const k = rp(t, 0, 0.8, EIO); const fly = rp(t, 0.45, 0.6, EIO);
  const pts = CR.map((q, i) => { const a = (i / 72) * Math.PI * 2; const r = 200 * (1 - k * (0.25 + 0.5 * q)); return [Math.cos(a) * r, Math.sin(a) * r] as const; });
  return <Svg>
    <g transform={`translate(${lerp(820, 1640, fly)},${lerp(470, 820, fly)}) rotate(${k * 160}) scale(${lerp(1, 0.25, fly)})`} opacity={1 - rp(t, 0.8, 0.3)}>
      <path d={path(pts) + " Z"} fill="none" stroke={GOLD} strokeWidth={2.4} strokeLinejoin="round" />
      {pts.filter((_, i) => i % 6 === 0).map(([x, y], i) => <line key={i} x1={x * 0.6} y1={y * 0.6} x2={x} y2={y} stroke={GOLD} strokeOpacity={0.5} />)}
    </g>
    <QMark t={t} at={0.55} x={960} y={450} size={300} fs={false} />
  </Svg>;
};
