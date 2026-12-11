// EXITS v1 · 06_v2 — benchmark v2: each rule's own sell signals moved to random dates on the same stock (a permutation of the gaps).
// sell ticks hop to random dates → GOOGL, close < 50-day: 67 coral ticks → same 67 in gold, gaps (arcs) permuted → Fisher (1930s) + braid
// → shuffle ring feeding a null histogram, real line survives → placebo v2 bars (shared PlaceboBars, same scale, v1 ghosts) → flat
// → the cheater: vesica-piscis eye sees tomorrow's > 3% drop → +4.5% towers (axis rescale) → checks → "152" + "?".
import React from "react";
import { POS, NEG } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, Die, W, rp, lerp, c01, rng, EIO, GOLD } from "../motifs";
import { SRC } from "../data";
import { PersonHero } from "../../gpt2/media";
import { walk, yAt, Burst, Check, Capsule } from "./04";
import { SLOTS, fmtPct } from "./05";

// 1 · own signals → random dates (same stock)
const P1 = walk(83, 140, 240, 1680, 380, 300, 0.04);
const OWN = [14, 22, 31, 47, 55, 63, 78, 90, 101, 112, 124, 133];
const NEWI = (() => { const R = rng(29); return OWN.map(() => 6 + R() * 128); })();
export const MoveSignals: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const e = rp(t, 0, 1.0, EIO);
  return <Svg>
    <Pill x={240} y={150} s="v2" size={34} o={rp(t, 0, 0.4)} />
    <Glow d={path(P1)} c={W(0.85)} sw={2.2} e={e} />
    {OWN.map((i, k) => { const on = rp(t, b[0] + k * 0.12, 0.3); const f = rp(t, b[2] + k * 0.05, 0.8, EIO); const fi = lerp(i, NEWI[k], f); const x = lerp(240, 1680, fi / 140), y = yAt(P1, fi); const lift = Math.sin(f * Math.PI) * 90;
      const col = f > 0.5 ? GOLD : NEG;
      return on <= 0 ? null : <g key={k} opacity={on}>
        <line x1={x} x2={x} y1={y + 16 - lift} y2={690 - lift} stroke={col} strokeWidth={2.4} strokeDasharray={f > 0.5 ? "6 6" : undefined} />
        <circle cx={x} cy={y - lift} r={9} fill={col} />
        {f > 0 && f < 1 && <path d={`M${lerp(240, 1680, i / 140)},${yAt(P1, i)} Q${(lerp(240, 1680, i / 140) + x) / 2},${y - 160} ${x},${y - lift}`} fill="none" stroke={GOLD} strokeOpacity={0.3} strokeDasharray="3 6" />}
      </g>; })}
    <Die x={1740} y={170} s={84} t={t} face={5} o={rp(t, b[3], 0.4)} />
    <Pill x={960} y={790} s="same stock" o={rp(t, b[4], 0.4)} />
  </Svg>;
};

// 2 · GOOGL, close below the 50-day: 67 real sell ticks; the same 67 gaps permuted → gold row
const N67 = SRC.v2Example.signals;
const REAL = (() => { const R = rng(67); const g: number[] = []; for (let i = 0; i < N67 - 1; i++) { const cl = R() < 0.55; g.push(cl ? 3 + R() * 9 : 14 + R() * 34); } const tot = g.reduce((a, x) => a + x, 0); const sc = 1060 / tot; const pos = [40]; g.forEach((x) => pos.push(pos[pos.length - 1] + x * sc)); return { pos, gaps: g.map((x) => x * sc) }; })();
const PERM = (() => { const R = rng(13); const a = REAL.gaps.map((_, i) => i); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; })();
const RAND = (() => { const pos = [200]; PERM.forEach((k) => pos.push(pos[pos.length - 1] + REAL.gaps[k])); return pos; })();
const PX = walk(7, 200, 240, 1540, 330, 230, 0.06, 2);
const MA = PX.map((_, i) => { let s = 0, c = 0; for (let k = -18; k <= 0; k++) { const j = i + k; if (j >= 0) { s += PX[j][1]; c++; } } return [PX[i][0], s / c + 14] as const; });
export const Google67: React.FC<{ t: number; b: [number, number, number, number, number, number, number] }> = ({ t, b }) => {
  const [cl, , sixty, same, num, space, gone] = b; const x0 = 240, y1 = 590, y2 = 760;
  const n = Math.floor(count(t, 0.9, Math.max(0.4, sixty - 0.95), N67)); const fade = 1 - 0.8 * rp(t, gone, 0.6);
  return <Svg>
    <Pill x={320} y={140} s="GOOGL" size={34} o={rp(t, 0, 0.4)} />
    <Pill x={640} y={140} s="close < 50-day" size={30} o={rp(t, cl, 0.4)} />
    <g opacity={fade}><Glow d={path(PX)} c={W(0.8)} sw={2} e={rp(t, 0, 1.0, EIO)} /><Glow d={path(MA)} c={"#C9C2F2"} sw={2} e={rp(t, cl, 0.9, EIO)} /></g>
    <Lb x={215} y={y1 + 10} s="real" a="end" size={30} c={NEG} o={rp(t, 0.6, 0.4)} />
    {REAL.pos.slice(0, n).map((p, i) => <line key={i} x1={x0 + p} x2={x0 + p} y1={y1 - 22} y2={y1 + 22} stroke={NEG} strokeWidth={2.2} opacity={fade} />)}
    {REAL.gaps.map((g, i) => { const e = rp(t, space + i * 0.012, 0.4); const h = Math.min(48, g * 0.6); const xa = x0 + REAL.pos[i];
      return e > 0 ? <g key={i} opacity={fade}>{dr(`M${xa},${y1 - 26} Q${xa + g / 2},${y1 - 26 - h * 2} ${xa + g},${y1 - 26}`, e, NEG, 1.4, { strokeOpacity: 0.7 })}</g> : null; })}
    <Big x={1720} y={y1 + 40} s={`${n}`} size={110} c={NEG} o={rp(t, 0.9, 0.3)} />
    {t >= same && <g>
      <Lb x={215} y={y2 + 10} s="random" a="end" size={30} c={GOLD} o={rp(t, same, 0.4)} />
      {RAND.map((p, j) => { const f = rp(t, same + j * 0.012, 0.7, EIO); const xs = x0 + REAL.pos[j], xd = x0 + p; const x = lerp(xs, xd, f), y = lerp(y1, y2, f);
        return <line key={j} x1={x} x2={x} y1={y - 22} y2={y + 22} stroke={GOLD} strokeWidth={2.2} opacity={c01(f * 3)} />; })}
      {PERM.map((k, j) => { const e = rp(t, space + 0.3 + j * 0.012, 0.4); const g = REAL.gaps[k]; const h = Math.min(48, g * 0.6); const xa = x0 + RAND[j];
        return e > 0 ? <g key={j}>{dr(`M${xa},${y2 + 26} Q${xa + g / 2},${y2 + 26 + h * 2} ${xa + g},${y2 + 26}`, e, GOLD, 1.4, { strokeOpacity: 0.8 })}</g> : null; })}
      <g opacity={rp(t, num, 0.3)}><Lb x={1720} y={y1 + 112} s="=" size={56} c="#fff" /><Big x={1720} y={y2 + 40} s={`${N67}`} size={110} c={GOLD} /></g>
    </g>}
    <Burst t={t} at={sixty} x={1720} y={y1} c={NEG} r={150} />
  </Svg>;
};

// 3 · Ronald Fisher — permutation test, 1930s (+ a small braid of permuted strands)
const FP = [3, 0, 5, 1, 6, 2, 4];
export const FisherHero: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) =>
  <PersonHero slug="ronald-fisher" name="Ronald Fisher" role="permutation test" t={t} side="left">
    <svg width={600} height={210} style={{ marginTop: 24, overflow: "visible" }}>
      {FP.map((p, k) => { const xa = 40 + k * 80, xb = 40 + p * 80; const e = rp(t, b[0] + k * 0.06, 0.7, EIO);
        return <g key={k}><circle cx={xa} cy={20} r={7} fill="#fff" opacity={rp(t, b[0], 0.3)} /><circle cx={xb} cy={190} r={7} fill={GOLD} opacity={e} />
          {dr(`M${xa},${28} C${xa},${110} ${xb},${100} ${xb},${182}`, e, GOLD, 2.2)}</g>; })}
    </svg>
    <div style={{ marginTop: 18, fontFamily: "Geist", fontWeight: 300, fontSize: 110, letterSpacing: "-0.04em", color: "#F2D3BE", lineHeight: 1, opacity: rp(t, b[1], 0.4) }}>1930s</div>
  </PersonHero>;

// 4 · shuffle the timing — a ring of 67 date ticks re-drawn each shuffle feeds a null histogram; the real result line survives in the tail
const NS = 70;
const SAMP = (() => { const R = rng(44); return Array.from({ length: NS }, () => Math.round(((R() + R() + R() + R()) / 4) * 14)); })();
export const NullHist: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const ep = Math.floor(t / 0.2); const q = rng(500 + ep); const angs = Array.from({ length: N67 }, () => q() * Math.PI * 2);
  const bx = (k: number) => 900 + k * 46, base = 720; const stack: number[] = Array(15).fill(0);
  const dots = SAMP.map((k, j) => { const lvl = stack[k]++; return { x: bx(k), y: base - 14 - lvl * 24, at: 0.15 + j * 0.03 }; });
  const rx = bx(14) + 40; const re = rp(t, b[0], 0.4);
  return <Svg>
    <TickRing x={500} y={460} r={210} t={t} n={120} major={10} c={W(0.3)} e={rp(t, 0, 0.6)} />
    {angs.map((a, i) => <line key={i} x1={500 + Math.cos(a) * 170} y1={460 + Math.sin(a) * 170} x2={500 + Math.cos(a) * 205} y2={460 + Math.sin(a) * 205} stroke={GOLD} strokeWidth={2} opacity={rp(t, 0.1, 0.3)} />)}
    <Big x={500} y={500} s="σ" size={120} c={GOLD} o={rp(t, 0.2, 0.4)} />
    <line x1={880} x2={1600} y1={base} y2={base} stroke={W(0.4)} opacity={rp(t, 0, 0.4)} />
    {dots.map((d, j) => { const e = rp(t, d.at, 0.3, EIO); return e > 0 ? <circle key={j} cx={d.x} cy={lerp(200, d.y, e)} r={9} fill="none" stroke={GOLD} strokeWidth={2} opacity={e} /> : null; })}
    <Lb x={1210} y={base + 50} s="shuffled timing" size={30} c={GOLD} o={rp(t, 0.5, 0.4)} />
    {re > 0 && <g opacity={re}>{dr(`M${rx},${base} V${300}`, re, POS, 3)}<circle cx={rx} cy={300} r={10} fill={POS} /><Lb x={rx} y={270} s="real" size={32} c={POS} /></g>}
    <Burst t={t} at={b[1]} x={rx} y={300} c={POS} r={150} />
  </Svg>;
};

// 5 · the cheater — a vesica-piscis eye that sees tomorrow: today | tomorrow, a > 3 % drop through the threshold
const P5 = walk(61, 60, 760, 1320, 400, 150, 0.02);
export const Oracle: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const [one, knows, drop, three, tom] = b; const ex = 440, ey = 420, r = 150; const e = rp(t, 0, 0.9, EIO); const yT = P5[P5.length - 1][1];
  const blink = 1 - 0.85 * Math.max(0, Math.sin((t - knows) * 3)) * (t > knows && t < knows + 1.05 ? 1 : 0);
  const almond = `M${ex - r * 0.75},${ey} A${r},${r} 0 0 1 ${ex + r * 0.75},${ey} A${r},${r} 0 0 1 ${ex - r * 0.75},${ey} Z`;
  return <Svg>
    <Glow d={`M${ex - r / 2 - r},${ey} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0`} c={GOLD} sw={1.6} e={e} o={0.6} />
    <Glow d={`M${ex + r / 2 - r},${ey} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0`} c={GOLD} sw={1.6} e={e} o={0.6} />
    <g transform={`translate(0,${ey}) scale(1,${blink}) translate(0,${-ey})`}><path d={almond} fill={GOLD} fillOpacity={0.06} stroke={GOLD} strokeWidth={2.4} opacity={rp(t, 0.5, 0.4)} />
      <circle cx={ex + 10 * rp(t, knows, 0.5)} cy={ey} r={44} fill="none" stroke={GOLD} strokeWidth={2.4} opacity={rp(t, 0.6, 0.4)} /><circle cx={ex + 10 * rp(t, knows, 0.5)} cy={ey} r={14} fill={GOLD} opacity={rp(t, 0.6, 0.4)} /></g>
    <Capsule x={ex} y={720} w={190} h={70} c1={GOLD} c2={GOLD} t={t} e={rp(t, one, 0.6)} />
    <Glow d={path(P5)} c={W(0.85)} sw={2.2} e={rp(t, 0.3, 0.9, EIO)} />
    <line x1={1320} x2={1320} y1={250} y2={640} stroke={W(0.4)} strokeDasharray="4 8" opacity={rp(t, 0.6, 0.4)} />
    <Lb x={1320} y={690} s="today" size={30} o={rp(t, 0.6, 0.4)} />
    {dr(`M${ex + 60},${ey - 10} Q${1000},${200} ${1520},${yT + 150}`, rp(t, knows, 0.9, EIO), GOLD, 1.6, { strokeDasharray: "4 7" })}
    <line x1={1180} x2={1720} y1={yT + 100} y2={yT + 100} stroke={NEG} strokeWidth={1.6} strokeDasharray="6 8" opacity={rp(t, three, 0.4)} />
    <Lb x={1730} y={yT + 92} s="−3%" a="start" size={30} c={NEG} o={rp(t, three, 0.4)} />
    <Glow d={`M1320,${yT} L1380,${yT + 20} L1520,${yT + 150}`} c={NEG} sw={3} e={rp(t, drop, 0.6, EIO)} />
    <g opacity={rp(t, drop + 0.4, 0.3)}><circle cx={1520} cy={yT + 150} r={10} fill={NEG} /></g>
    <line x1={1520} x2={1520} y1={250} y2={640} stroke={NEG} strokeOpacity={0.5} strokeDasharray="4 8" opacity={rp(t, tom, 0.4)} />
    <Lb x={1520} y={690} s="tomorrow" size={30} c={NEG} o={rp(t, tom, 0.4)} />
    <Burst t={t} at={tom} x={1520} y={yT + 150} c={NEG} r={120} />
  </Svg>;
};

// 6 · the test catches it — axis rescales, the cheater's gold bar towers to +4.5% per trade; the flat bars ≈ 0
export const CheatBar: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const [plus, finds, stops, honest] = b; const y0 = 700; const S = lerp(440, 112, rp(t, 0, 1.0, EIO)); const xs = [440, 620, 800, 980, 1160], cx = 1500, bw = 110;
  const g = rp(t, 0.1, 1.4, EIO); const h = SRC.cheat.v * 112 * g; const dim = 1 - 0.55 * rp(t, honest, 0.5); const top = y0 - h;
  return <Svg>
    <line x1={360} x2={360} y1={y0 + 40} y2={150} stroke={W(0.3)} />
    {[0, 1, 2, 3, 4].map((v) => { const y = y0 - v * S; return y < 140 ? null : <g key={v}><line x1={352} x2={368} y1={y} y2={y} stroke={W(0.5)} /><Lb x={340} y={y + 9} s={v === 0 ? "0" : `+${v}%`} a="end" size={26} o={0.75} />
      {v > 0 && <line x1={372} x2={1720} y1={y} y2={y} stroke={W(0.07)} strokeDasharray="2 10" />}</g>; })}
    <Glow d={`M360,${y0} H1720`} c={GOLD} sw={2.4} />
    <g opacity={dim}>{SRC.placeboV2.map((p, i) => { const hh = p.v * S; return <g key={i}>
      <rect x={xs[i] - 40} y={hh >= 0 ? y0 - hh : y0} width={80} height={Math.max(2, Math.abs(hh))} fill={POS} fillOpacity={0.14} stroke={POS} strokeWidth={2} />
      <Lb x={xs[i]} y={y0 + 50} s={SLOTS[i]} size={28} /></g>; })}
      <Check x={800} y={600} r={28} s={rp(t, stops, 0.35)} /><Lb x={845} y={612} s="flat" a="start" size={36} c={POS} o={rp(t, stops, 0.35)} /></g>
    <rect x={cx - bw / 2} y={top} width={bw} height={Math.max(2, h)} fill={GOLD} fillOpacity={0.16} stroke={GOLD} strokeWidth={2.4} />
    <Glow d={`M${cx - bw / 2},${top} H${cx + bw / 2}`} c={GOLD} sw={3.4} />
    <Lb x={cx} y={y0 + 50} s="cheater" size={30} c={GOLD} />
    <Capsule x={cx} y={y0 + 120} w={110} h={40} c1={GOLD} c2={GOLD} t={t} />
    <Big x={cx} y={160} s={`${fmtPct(SRC.cheat.v, 1)}%`} size={110} c={GOLD} o={rp(t, plus, 0.3)} />
    <Lb x={cx + bw / 2 + 24} y={top + 60} s="per trade" a="start" size={30} c="#fff" o={rp(t, plus + 0.5, 0.4)} />
    <Check x={1700} y={110} r={30} s={rp(t, finds, 0.35)} />
    <Burst t={t} at={0} x={cx} y={y0} c={GOLD} r={200} />
    {t > honest && [0, 1].map((k) => { const ph = (((t - honest) * 0.6 + k / 2) % 1); return <rect key={k} x={cx - bw / 2 - ph * 60} y={top - ph * 60} width={bw + ph * 120} height={h + ph * 60} rx={8 + ph * 20} fill="none" stroke={GOLD} strokeOpacity={0.5 * (1 - ph)} strokeWidth={2} />; })}
  </Svg>;
};
