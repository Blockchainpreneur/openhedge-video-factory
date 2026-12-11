// AISYSTEM v1 · 14_finale — native figures. Numbers printed (all SRC or narration): 264 (SRC.twist.n) · +$170 (SRC.twist.aiDir) · +$10,900 (SRC.twist.dumbAtAi)
// · −$155,655 (SRC.twist.dumbElse) · 30 min (SRC.rule.look) · $45 (SRC.setup.cost) · 765 (SRC.feat.total). All are version-2 numbers → "v2 · retrospective" label in every
// scene that prints them. Bars TO SCALE inside every frame (one scale per frame; the axis zooms out on `m155`). The 264 moments are a COUNT (waffle of exactly 264),
// never placed at times. The "every other moment" field is neutral and unlabelled (no count printed). The uncertainty range is a dashed bracket with no endpoint values.
// No CSS/SVG filters. QMark "?" → "!" on `ans2`.
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display, Link, Pulse, TickRing, arc, sm, count, fmtN,
  InputGrid, Coin, Gauge, Toll, DayRing, Door, SLOT_MIN } from "../motifs";
import { QMark, Promises4 } from "../story";
import { SRC } from "../data";
import { Pop, Halo, drift } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";

const TW = SRC.twist;
const ALL5 = [1, 1, 1, 1, 1];
const V2 = ({ x = 1820, y = 60, o = 1 }: { x?: number; y?: number; o?: number }) => <Lb x={x} y={y} s="v2 · retrospective" size={26} c={W(0.55)} a="end" o={o} />;
const sl = (t: number, at: number, k = 0.1) => (t >= at ? 1 - k + k * slam(t, at) : 1);
const scaleAt = (x: number, y: number, s: number) => `translate(${x},${y}) scale(${s}) translate(${-x},${-y})`;

/** to-scale bars on one zero line: each item grows with g (0..1); value printed at the bar end (true minus), label on the other side of the axis. */
type TB = { k: string; v: number; x: number; g: number; c?: string; o?: number; size?: number };
const TwBars: React.FC<{ t: number; y0: number; sc: number; items: TB[]; x0?: number; x1?: number }> = ({ t, y0, sc, items, x0 = 940, x1 = 1820 }) => <g>
  <line x1={x0} x2={x1} y1={y0} y2={y0} stroke={W(0.7)} strokeWidth={2} />
  <Lb x={x0 - 12} y={y0 + 10} s="$0" size={28} c={W(0.7)} a="end" />
  {items.map((it, i) => { if (it.g <= 0 && (it.o ?? 1) <= 0) return null; const col = it.c ?? (it.v >= 0 ? POS : NEG); const up = it.v >= 0; const hh = Math.abs(it.v) * c01(it.g) * sc; const bw = 120; const sz = it.size ?? 72;
    return <g key={i} opacity={it.o ?? 1}>
      <rect x={it.x - bw / 2} y={up ? y0 - hh : y0} width={bw} height={Math.max(1.5, hh)} fill={col} fillOpacity={0.16} stroke={col} strokeWidth={2.4} rx={3} />
      <rect x={it.x - bw / 2 + 8} y={up ? y0 - hh : y0 + hh - 3} width={bw - 16} height={3} fill={col} opacity={0.5 + 0.5 * Math.sin(t * 4 + i)} />
      {it.g > 0 && <Big x={it.x} y={up ? y0 - hh - 24 : y0 + hh + sz * 0.88} s={it.g >= 1 ? sm(it.v) : sm(Math.round(it.v * it.g))} size={sz} c={col} />}
      <Lb x={it.x} y={up ? y0 + 46 : y0 - 22} s={it.k} size={30} c={W(0.85)} />
    </g>; })}
</g>;

/** the 30-minute look-back arcs before each of the five slots (the dumb rule's window), drawn on the DayRing. */
const LookArcs: React.FC<{ x: number; y: number; r: number; e: number; t: number }> = ({ x, y, r, e, t }) => e <= 0 ? null : <g>
  {SLOT_MIN.map((m, i) => { const k = c01(e * 5 - i); if (k <= 0) return null; const a0 = (m - SRC.rule.look) / 390, a1 = a0 + (SRC.rule.look / 390) * k;
    return <g key={i}><path d={arc(x, y, r - 22, a0, a1)} fill="none" stroke={GOLD} strokeWidth={8} strokeLinecap="round" />
      <path d={arc(x, y, r - 22, a0, a1)} fill="none" stroke={GOLD} strokeOpacity={0.15 + 0.08 * Math.sin(t * 3 + i)} strokeWidth={22} /></g>; })}
</g>;

const Arrow: React.FC<{ x: number; y: number; h: number; up: boolean; c: string; o?: number; sw?: number }> = ({ x, y, h, up, c, o = 1, sw = 6 }) => { const s = up ? -1 : 1;
  return <g opacity={o}><line x1={x} y1={y - s * h / 2} x2={x} y2={y + s * h / 2} stroke={c} strokeWidth={sw} strokeLinecap="round" />
    <path d={`M${x - h * 0.28},${y + s * h * 0.22} L${x},${y + s * h / 2} L${x + h * 0.28},${y + s * h * 0.22}`} fill="none" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" /></g>; };

// ═════════ twist … p109 · the AI's 264 moments (waffle, to count) in the trading day; its direction struck; the dumb rule's 30-min look-back arcs; to-scale bars:
//   AI direction +$170 (hairline, lands on p170) vs dumb rule at the AI's moments +$10,900 (rolls from dr, lands ON p109).
//   b = [moments, ign, dumb, f30, aid, p170, dr, p109]
export const TwistA14: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [moments, ign, dumb, f30, aid, p170, dr, p109] = b; const RX = 520, RY = 470, R = 230, Y0 = 700, SC = 0.03;
  const n = Math.round(count(t, 0.45, Math.max(0.6, moments - 0.45), TW.n)); const gDr = t < dr + 0.3 ? 0 : rp(t, dr + 0.3, p109 - dr - 0.3, EIO);
  const arrO = rp(t, ign - 0.1, 0.3) * (1 - 0.65 * rp(t, ign + 0.7, 0.4));
  return <Svg>
    <DayRing t={t} x={RX} y={RY} r={R} e={rp(t, 0, 0.8)} slots={rp(t, 0.2, 0.8)} />
    {t < 1.4 && <Rings x={RX} y={RY} t={t} at={0.02} c={POS} R={420} n={3} />}
    <LookArcs x={RX} y={RY} r={R} e={rp(t, f30, 0.9)} t={t} />
    <g transform={scaleAt(RX, 430, sl(t, moments - 0.1))}><Big x={RX} y={435} s={fmtN(n)} size={88} c={POS} o={rp(t, 0.4, 0.2)} /></g>
    <Toll t={t} n={TW.n} x={RX} y={530} cols={24} cell={8} gap={3} c={POS} lit={n / TW.n} />
    {/* its own direction → ignored */}
    <Arrow x={RX} y={530} h={150} up c={POS} o={arrO} sw={7} />
    {t >= ign + 0.35 && <line x1={RX - 110} y1={600} x2={lerp(RX - 110, RX + 110, rp(t, ign + 0.35, 0.3, EIO))} y2={lerp(600, 460, rp(t, ign + 0.35, 0.3, EIO))} stroke={NEG} strokeWidth={6} strokeLinecap="round" opacity={1 - 0.6 * rp(t, ign + 0.9, 0.4)} />}
    <Pop x={RX} y={860} t={t} at={moments - 0.2}><Pill x={RX} y={860 + drift(t, 1, 3)} s="the AI's moments" bg={POS} size={32} /></Pop>
    <Pop x={250} y={110} t={t} at={ign - 0.05} out={dumb - 0.2}><Pill x={250} y={110} s="its direction" size={30} /></Pop>
    <Pop x={360} y={110} t={t} at={dumb}><Pill x={360} y={110 + drift(t, 2, 3)} s="the dumb rule" bg={GOLD} size={34} /></Pop>
    <Pop x={700} y={110} t={t} at={f30 + 0.1}><Pill x={700} y={110 + drift(t, 3, 3)} s={`last ${SRC.rule.look} min`} size={34} /></Pop>
    {/* the comparison, to scale (1 px = $33) */}
    <g opacity={rp(t, 2.0, 0.6)}>
      <TwBars t={t} y0={Y0} sc={SC} items={[
        { k: "AI's direction", v: TW.aiDir, x: 1100, g: rp(t, p170, 0.3), size: 64 },
        { k: "dumb rule", v: TW.dumbAtAi, x: 1420, g: gDr, o: rp(t, dumb, 0.4), size: 84 }]} />
    </g>
    <Link x1={RX + R + 40} y1={RY + 60} x2={1000} y2={Y0 - 30} t={t} at={aid} d={0.5} c={POS} />
    <Pop x={1260} y={800} t={t} at={dr + 0.6}><Pill x={1260} y={800} s="at the AI's moments" size={30} /></Pop>
    {t >= p170 && <><Rings x={1100} y={Y0 - 40} t={t} at={p170} c={POS} R={200} n={2} /><Halo x={1100} y={Y0 - 40} t={t} at={p170} c={POS} r0={40} R={120} /></>}
    {t >= p109 && <><Rings x={1420} y={Y0 - 360} t={t} at={p109} c={POS} R={320} n={3} /><Halo x={1420} y={Y0 - 200} t={t} at={p109 + 0.05} c={POS} r0={120} R={200} /></>}
    <V2 o={rp(t, aid, 0.4)} />
  </Svg>;
};

/** a neutral, unlabelled dot field (the "every other moment" population: no count implied). */
const FIELD = Array.from({ length: 300 }, (_, i) => { const r = 150 * Math.sqrt((i + 0.5) / 300); const a = i * 2.39996; return { x: Math.cos(a) * r, y: Math.sin(a) * r }; });

// ═════════ other … timing · the same dumb rule at every other moment: the axis zooms out (one scale per frame) and −$155,655 crashes down ON m155;
//   "same rule" · "same market" · hero "only the timing changed" (impact_heavy: shake + rings, the five slots light).  b = [same, m155, smk, smk2, timing]
export const OtherB14: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [same, m155, smk, smk2, timing] = b; const RX = 520, RY = 470, R = 230;
  const z = rp(t, m155 - 0.45, 0.45, EIO); const y0 = lerp(700, 300, z), sc = lerp(0.03, 0.0028, z); const gC = rp(t, m155, 0.5, EIO);
  const sh = shake(t, m155, 16) + shake(t, timing, 12); const tm = rp(t, timing, 0.4);
  return <Svg><g transform={`translate(${sh},0)`}>
    <DayRing t={t} x={RX} y={RY} r={R} lit={tm > 0 ? ALL5 : []} hand={(t * 22 + 50) % 390} slotC={W(0.6)} />
    <g opacity={rp(t, 0.1, 0.6)}>{FIELD.map((p, i) => <circle key={i} cx={RX + p.x} cy={RY + p.y} r={2.6} fill="#fff" opacity={(0.18 + 0.22 * Math.sin(t * 2 + i * 0.7)) * (1 - 0.5 * tm)} />)}</g>
    <Toll t={t} n={TW.n} x={RX} y={RY} cols={24} cell={8} gap={3} c={POS} o={0.25 + 0.75 * tm} />
    <Pop x={RX} y={860} t={t} at={0.1} out={timing - 0.3}><Pill x={RX} y={860 + drift(t, 1, 3)} s="every other moment" size={32} /></Pop>
    <TwBars t={t} y0={y0} sc={sc} x0={940} items={[
      { k: "AI's direction", v: TW.aiDir, x: 1080, g: 1, o: 0.45, size: 56 },
      { k: "dumb rule", v: TW.dumbAtAi, x: 1340, g: 1, size: lerp(84, 64, z) },
      { k: "every other moment", v: TW.dumbElse, x: 1630, g: gC, o: rp(t, same - 0.2, 0.3), size: 76 }]} />
    <Pop x={1630} y={130} t={t} at={same}><Pill x={1630} y={130} s="same dumb rule" bg={GOLD} size={32} /></Pop>
    {t >= m155 && <><Rings x={1630} y={y0 + 300} t={t} at={m155} c={NEG} R={360} n={3} /><Halo x={1630} y={y0 + 200} t={t} at={m155 + 0.05} c={NEG} r0={140} R={220} /></>}
    <Link x1={RX + R + 30} y1={RY} x2={1560} y2={y0 + 140} t={t} at={same} d={0.6} c={W(0.6)} />
    <Pop x={250} y={110} t={t} at={smk}><Pill x={250} y={110 + drift(t, 2, 3)} s="same rule" size={34} /></Pop>
    <Pop x={560} y={110} t={t} at={smk2}><Pill x={560} y={110 + drift(t, 3, 3)} s="same market" bg={TEAL} size={34} /></Pop>
    <g transform={scaleAt(960, 860, t >= timing ? 0.85 + 0.15 * slam(t, timing) : 1)} opacity={rp(t, timing - 0.05, 0.2)}><Pill x={960} y={860} s="only the timing changed" bg={POS} size={46} /></g>
    {t >= timing && <><Rings x={RX} y={RY} t={t} at={timing} c={POS} R={380} n={3} /><Rings x={960} y={860} t={t} at={timing + 0.05} c="#fff" R={260} n={2} /></>}
    <V2 />
  </g></Svg>;
};

// ═════════ ans … cb3 · direction arrows fade ("couldn't tell which way"), "?" → "!" ON ans2 (ding) while the trading day lights; callback: the 01 gauge
//   "UP / DOWN · next hour?" returns, swings, its UP/DOWN fade and get struck, "WHEN" slams ON cb3 (ding_reveal).  b = [ans2, cb, cb1, cb2, cb3]
export const AnswerC14: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ans2, cb, cb1, cb2, cb3] = b; const m = rp(t, cb - 0.35, 0.65, EIO); const gx = 1260, gy = 660, gr = 270;
  const s = lerp(1, 0.55, m), cx = lerp(960, 390, m), cy = lerp(470, 470, m); const dirO = 1 - 0.7 * rp(t, 0.9, 0.6);
  const ud = 1 - 0.7 * rp(t, cb2 + 0.2, 0.5); const sw = (1 - rp(t, cb2 + 0.1, 0.6, EIO)) * 0.85 * Math.sin((t - cb) * 3.4);
  return <Svg>
    <g transform={`translate(${cx},${cy}) scale(${s}) translate(-960,-470)`}>
      <DayRing t={t} x={960} y={470} r={300} lit={t >= ans2 ? ALL5 : []} o={0.3 + 0.7 * rp(t, ans2, 0.5)} />
      <QMark t={t} x={960} y={440} size={260} at={0.05} bang={ans2} fs={false} />
      {t >= ans2 && <><Rings x={960} y={470} t={t} at={ans2} c={POS} R={440} n={3} /><Halo x={960} y={470} t={t} at={ans2 + 0.05} c={POS} r0={300} R={160} /></>}
      {t >= cb3 && <Rings x={960} y={470} t={t} at={cb3} c={POS} R={520} n={3} />}
    </g>
    <g opacity={rp(t, 0.05, 0.4) * (1 - m)}>
      <Arrow x={300} y={470 + drift(t, 0, 10)} h={170} up c={POS} o={dirO} sw={7} />
      <Arrow x={1640} y={470 + drift(t, 2, 10)} h={170} up={false} c={NEG} o={dirO} sw={7} />
      <Lb x={300} y={620} s="up" size={34} c={POS} o={dirO} /><Lb x={1640} y={620} s="down" size={34} c={NEG} o={dirO} />
      <Pop x={960} y={56} t={t} at={ans2 + 0.15}><Pill x={960} y={56} s="when to stay out" bg={POS} size={36} /></Pop>
    </g>
    {/* the callback gauge */}
    <Gauge t={t} x={gx} y={gy} r={gr} v={sw} e={rp(t, cb - 0.1, 0.5)} labels={false} />
    <g opacity={rp(t, cb, 0.3) * ud}>
      <Lb x={gx + gr + 100} y={gy + 16} s="UP" size={52} c={POS} w={500} /><Lb x={gx - gr - 130} y={gy + 16} s="DOWN" size={52} c={NEG} w={500} />
    </g>
    {t >= cb2 + 0.2 && [gx + gr + 100, gx - gr - 130].map((x, i) => { const e = rp(t, cb2 + 0.2 + i * 0.12, 0.3, EIO); const w = i ? 170 : 100;
      return <line key={i} x1={x - w / 2} y1={gy + 4} x2={x - w / 2 + w * e} y2={gy - 10} stroke={W(0.8)} strokeWidth={4} strokeLinecap="round" />; })}
    <Pop x={gx} y={770} t={t} at={cb1 - 0.05}><Pill x={gx} y={770 + drift(t, 1, 3)} s="next hour?" size={36} /></Pop>
    <g transform={scaleAt(gx, 220, sl(t, cb3, 0.15))}><Big x={gx} y={260} s="WHEN" size={140} c={POS} o={rp(t, cb3 - 0.05, 0.2)} /></g>
    {t >= cb3 && <><Rings x={gx} y={220} t={t} at={cb3} c={POS} R={300} n={3} /><Pulse x={gx} y={gy} t={t} at={cb3} c={POS} R={260} n={2} /></>}
  </Svg>;
};

// ═════════ bouncer … · "not a fortune teller" (a crystal ball, struck) → "a bouncer": the Door slams ON bouncer2 (impact_heavy + sub), the day hand sweeps and
//   the door swings open only as the hand passes a slot.  b = [teller, bouncer2]
export const BouncerD14: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [teller, b2] = b; const DX = 1250, DY = 470; const hand = t >= b2 ? ((t - b2) * 210 + 10) % 390 : undefined;
  const near = hand === undefined ? 0 : Math.max(...SLOT_MIN.map((m) => c01(1 - Math.abs(hand - m) / 22)));
  const ballO = rp(t, 0.05, 0.3) * (1 - 0.6 * rp(t, b2, 0.4)); const sh = shake(t, b2, 18);
  return <Svg><g transform={`translate(${sh},0)`}>
    <g opacity={ballO} transform={scaleAt(560, 440, 0.9 + 0.1 * rp(t, 0.05, 0.4))}>
      <circle cx={560} cy={420} r={150} fill="rgba(4,9,13,0.5)" stroke={LILAC} strokeWidth={3} />
      <circle cx={560} cy={420} r={118} fill="none" stroke={LILAC} strokeOpacity={0.4} strokeDasharray="3 7" transform={`rotate(${t * 60} 560 420)`} />
      <path d="M470,560 L650,560 L690,620 L430,620 Z" fill="none" stroke={LILAC} strokeWidth={3} strokeLinejoin="round" />
      <Arrow x={520 + 14 * Math.sin(t * 5)} y={420} h={110} up c={POS} sw={5} /><Arrow x={600 - 14 * Math.sin(t * 5)} y={420} h={110} up={false} c={NEG} sw={5} />
      <Pill x={560} y={720} s="fortune teller" bg={LILAC} size={34} />
    </g>
    {t >= teller && <path d={`M400,${600} L${lerp(400, 720, rp(t, teller, 0.3, EIO))},${lerp(600, 260, rp(t, teller, 0.3, EIO))}`} stroke={NEG} strokeWidth={7} strokeLinecap="round" opacity={1 - 0.5 * rp(t, b2, 0.4)} />}
    <DayRing t={t} x={DX} y={DY} r={280} lit={t >= b2 ? ALL5 : []} hand={hand} o={0.35 + 0.65 * rp(t, b2, 0.3)} />
    <g transform={scaleAt(DX, DY, t >= b2 ? 0.88 + 0.12 * slam(t, b2) : 0.9)}>
      <Door t={t} x={DX} y={DY + 10} h={330} open={near} o={0.25 + 0.75 * rp(t, b2 - 0.05, 0.2)} />
    </g>
    {t >= b2 && <><Rings x={DX} y={DY} t={t} at={b2} c="#fff" R={420} n={3} /><Halo x={DX} y={DY} t={t} at={b2 + 0.05} c={POS} r0={180} R={200} /></>}
    <Pop x={DX - 260} y={90} t={t} at={b2 + 0.1}><Pill x={DX - 260} y={90} s="the bouncer" bg={POS} size={40} /></Pop>
  </g></Svg>;
};

const Padlock: React.FC<{ x: number; y: number; s?: number; c?: string; e?: number }> = ({ x, y, s = 1, c = "#fff", e = 1 }) => e <= 0 ? null :
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={c01(e * 2)}>
    <path d={`M-30,0 L-30,${-30 - 22 * (1 - c01(e))} A30,30 0 0 1 30,${-30 - 22 * (1 - c01(e))} L30,${-22 * (1 - c01(e))}`} fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" />
    <rect x={-46} y={0} width={92} height={70} rx={12} fill="rgba(4,9,13,0.8)" stroke={c} strokeWidth={4} /><circle cx={0} cy={30} r={8} fill={c} /></g>;

// ═════════ honest … lead · the caveat frame (one spec so the caveats accumulate): dashed frame + the +$10,900 "signal?" → 264 trades (waffle of 264) · small sample
//   → a dashed range bracket crossing $0 (no endpoint values) · a rewinding clock "found looking back" → stamp "A LEAD, NOT A STRATEGY" ON lead (stamp sfx).
//   b = [signal, n264, small, zero, includes, back, looking, lead]
export const CaveatE14: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [signal, n264, small, zero, includes, back, looking, lead] = b; const fr = rp(t, 0.05, 1.0, EIO); const sh = shake(t, lead, 14);
  const ws = rp(t, zero + 0.1, 0.6, EIO); const rw = t >= back ? -(t - back) * 320 : 0;
  return <Svg><g transform={`translate(${sh},0)`}>
    <rect x={110} y={80} width={1700} height={790} rx={28} fill="none" stroke="#fff" strokeOpacity={0.75} strokeWidth={2.5} strokeDasharray="14 12" pathLength={1000} strokeDashoffset={1000 * (1 - fr)} />
    <V2 x={1780} y={128} />
    <g transform={scaleAt(880, 170, 0.92 + 0.08 * rp(t, 0.1, 0.4))} opacity={rp(t, 0.1, 0.4) * (1 - 0.45 * rp(t, n264, 0.5))}>
      <Big x={900} y={200} s={sm(TW.dumbAtAi)} size={76} c={POS} a="end" />
    </g>
    <Pop x={1050} y={176} t={t} at={signal - 0.1}><Pill x={1050} y={176} s="signal?" size={34} /></Pop>
    {[480, 960, 1440].map((x, i) => <circle key={i} cx={x} cy={470} r={130 + 3 * Math.sin(t * 2 + i)} fill="none" stroke={W(0.22)} strokeWidth={1.4} strokeDasharray="3 8" opacity={rp(t, 0.3 + i * 0.12, 0.4)} />)}
    {/* 1 · small sample */}
    <Pop x={480} y={330} t={t} at={n264 - 0.05}><Big x={500} y={340} s={String(TW.n)} size={96} c={POS} a="end" /><Lb x={516} y={330} s="trades" size={38} c="#fff" a="start" /></Pop>
    <Toll t={t} n={TW.n} x={480} y={475} cols={22} cell={9} gap={4} c={POS} lit={rp(t, n264, 0.9, (x) => x)} />
    <Pop x={480} y={640} t={t} at={small - 0.1}><Pill x={480} y={640} s="small sample" size={34} /></Pop>
    {t >= n264 && t < n264 + 1.2 && <Rings x={480} y={470} t={t} at={n264} c={POS} R={200} n={2} />}
    {/* 2 · range includes 0 (schematic bracket, no endpoint values) */}
    <g opacity={rp(t, zero - 0.05, 0.3)}>
      <line x1={830} x2={1090} y1={510} y2={510} stroke={W(0.8)} strokeWidth={2.4} />
      <Lb x={818} y={521} s="$0" size={30} c={W(0.8)} a="end" />
      <line x1={960} x2={960} y1={lerp(440, 380, ws)} y2={lerp(440, 570, ws)} stroke={GOLD} strokeWidth={4} strokeDasharray="10 8" />
      <line x1={930} x2={990} y1={lerp(440, 380, ws)} y2={lerp(440, 380, ws)} stroke={GOLD} strokeWidth={4} /><line x1={930} x2={990} y1={lerp(440, 570, ws)} y2={lerp(440, 570, ws)} stroke={GOLD} strokeWidth={4} />
      <circle cx={960} cy={440} r={10} fill={POS} />
      {t >= includes && <circle cx={960} cy={510} r={18 + 6 * Math.sin(t * 6)} fill="none" stroke="#fff" strokeWidth={3} />}
    </g>
    {t >= includes && t < includes + 1.2 && <Rings x={960} y={510} t={t} at={includes} c="#fff" R={160} n={2} />}
    <Pop x={960} y={640} t={t} at={includes - 0.1}><Pill x={960} y={640} s="range includes 0" size={34} /></Pop>
    {/* 3 · found looking back */}
    <g opacity={rp(t, back - 0.05, 0.3)}>
      <TickRing x={1440} y={470} r={96} t={t} n={60} major={5} c={W(0.45)} spin={0} />
      <line x1={1440} y1={470} x2={1440 + Math.cos((rw - 90) * Math.PI / 180) * 80} y2={470 + Math.sin((rw - 90) * Math.PI / 180) * 80} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      <circle cx={1440} cy={470} r={8} fill={GOLD} />
      {t > back && (() => { const f0 = 0.95 - 0.7 * rp(t, back, 0.6, EIO); const a = -Math.PI / 2 + f0 * Math.PI * 2; const px = 1440 + Math.cos(a) * 140, py = 470 + Math.sin(a) * 140;
        const tx = Math.sin(a), ty = -Math.cos(a); /* counter-clockwise tangent */
        return <><path d={arc(1440, 470, 140, f0, 0.95)} fill="none" stroke={GOLD} strokeWidth={4} strokeLinecap="round" />
          <path d={`M${px - tx * 22 - ty * 14},${py - ty * 22 + tx * 14} L${px},${py} L${px - tx * 22 + ty * 14},${py - ty * 22 - tx * 14}`} fill="none" stroke={GOLD} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /></>; })()}
    </g>
    <Pop x={1440} y={640} t={t} at={looking - 0.1}><Pill x={1440} y={640} s="found looking back" size={34} /></Pop>
    {/* the stamp */}
    <g transform={`${scaleAt(960, 770, t >= lead ? 0.86 + 0.14 * slam(t, lead) : 1)} rotate(-2.5 960 770)`} opacity={rp(t, lead - 0.04, 0.12)}>
      <rect x={560} y={712} width={800} height={116} rx={22} fill="none" stroke="#fff" strokeWidth={3} />
      <Pill x={960} y={782} s="A LEAD, NOT A STRATEGY" size={52} />
    </g>
    {t >= lead && <Rings x={960} y={770} t={t} at={lead} c="#fff" R={420} n={3} />}
  </g></Svg>;
};

// ═════════ stamp … · "Intelligence without permission to do nothing is an expensive coin": the 765 grid slams in under a seal ring ON stamp (seal_press + sub),
//   the do-nothing Door is crossed out, then the grid collapses into the Coin on stamp2 + "an expensive coin".  b = [without, stamp2]
export const StampF14: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [without, s2] = b; const GX = 720, GY = 450; const k = rp(t, s2, 0.7, EIO); const seal = rp(t, 0, 0.22, EIO); const sh = shake(t, 0, 16);
  return <Svg><g transform={`translate(${sh},0)`}>
    <g transform={`${scaleAt(GX, GY, (0.9 + 0.1 * slam(t, 0)) * lerp(1, 0.04, k))}`} opacity={1 - 0.9 * k}>
      <InputGrid t={t} x={GX} y={GY} cols={45} cell={12} gap={4} />
    </g>
    <circle cx={GX} cy={GY} r={lerp(620, 420, seal)} fill="none" stroke="#fff" strokeWidth={lerp(2, 6, seal)} opacity={seal * (1 - k)} />
    <TickRing x={GX} y={GY} r={440} t={t} n={120} major={10} c={W(0.35)} e={seal} o={1 - 0.7 * k} spin={6} />
    {t < 1.2 && <Rings x={GX} y={GY} t={t} at={0.02} c="#fff" R={520} n={3} />}
    <Pop x={GX} y={110} t={t} at={0.05} out={s2 - 0.1}><Pill x={GX} y={110} s="intelligence" size={36} /></Pop>
    <Lb x={GX} y={650} s={`${fmtN(SRC.feat.total)} inputs`} size={36} c={W(0.75)} o={rp(t, 0.2, 0.3) * (1 - k)} />
    {/* permission to do nothing → crossed out */}
    <g opacity={rp(t, without - 0.2, 0.3) * (1 - 0.5 * k)}>
      <Door t={t} x={1500} y={430} h={280} open={0} />
      <Pill x={1500} y={650} s="do nothing" size={32} />
      {[0, 1].map((i) => { const e = rp(t, without + 0.3 + i * 0.15, 0.25, EIO); const x0 = i ? 1640 : 1360, x1 = i ? 1360 : 1640; return e > 0 ? <line key={i} x1={x0} y1={280} x2={lerp(x0, x1, e)} y2={lerp(280, 580, e)} stroke={NEG} strokeWidth={7} strokeLinecap="round" /> : null; })}
    </g>
    <Coin t={t} x={GX} y={GY} r={170} spin={1.3} e={rp(t, s2 + 0.25, 0.45)} />
    <g transform={scaleAt(GX, 760, t >= s2 + 0.35 ? 0.86 + 0.14 * slam(t, s2 + 0.35) : 1)} opacity={rp(t, s2 + 0.3, 0.15)}><Pill x={GX} y={760} s="an expensive coin" bg={LILAC} size={46} /></g>
    {t >= s2 + 0.3 && <Rings x={GX} y={GY} t={t} at={s2 + 0.3} c={LILAC} R={360} n={3} />}
  </g></Svg>;
};

// ═════════ help … h4 · what helped was boring: four checks — costs ($45) · stops · a frozen test · the right to do nothing (the Door, mint).  b = [boring, h1, h2, h3, h4]
export const HelpG14: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [boring, ...h] = b; const xs = [330, 750, 1170, 1590], y = 450; const labs = ["costs", "stops", "frozen test", "right to do nothing"];
  const icon = (i: number) => {
    switch (i) {
      case 0: return <g><rect x={-62} y={-50} width={124} height={100} rx={14} fill={NEG} fillOpacity={0.14} stroke={NEG} strokeWidth={3} /><Big x={0} y={20} s={`$${SRC.setup.cost}`} size={56} c={NEG} /></g>;
      case 1: return <g><line x1={-80} x2={80} y1={30} y2={30} stroke={NEG} strokeWidth={4} strokeDasharray="10 8" /><path d="M-30,-10 L0,-50 L30,-10 Z" fill={POS} fillOpacity={0.3} stroke={POS} strokeWidth={3} strokeLinejoin="round" transform={`translate(0,${4 * Math.sin(t * 3)})`} /><Lb x={0} y={74} s="stop" size={28} c={NEG} /></g>;
      case 2: return <g>{[0, 1, 2].map((k) => <line key={k} x1={0} y1={-78} x2={0} y2={78} stroke={TEAL} strokeOpacity={0.35} strokeWidth={2} transform={`rotate(${k * 60 + t * 10})`} />)}<Padlock x={0} y={-12} s={0.95} c="#fff" /></g>;
      default: return <Door t={t} x={0} y={0} h={170} open={0.5 + 0.5 * Math.sin(t * 2.2)} />;
    }
  };
  return <Svg>
    <Pop x={960} y={130} t={t} at={boring - 0.1}><Pill x={960} y={130 + drift(t, 0, 3)} s="boring" size={40} /></Pop>
    <line x1={xs[0]} x2={lerp(xs[0], xs[3], rp(t, 0.1, 0.8, EIO))} y1={y} y2={y} stroke={W(0.18)} strokeWidth={2} strokeDasharray="3 9" />
    {xs.map((x, i) => { const at = h[i]; const e = rp(t, 0.1 + i * 0.1, 0.5); const on = rp(t, at - 0.1, 0.4); const hero = i === 3;
      return <g key={i}>
        <circle cx={x} cy={y} r={128 + 3 * Math.sin(t * 2 + i)} fill="rgba(4,9,13,0.55)" stroke={on > 0 ? (hero ? POS : "#fff") : W(0.25)} strokeWidth={on > 0 ? 3 : 1.4} strokeDasharray={on > 0 ? undefined : "3 7"} opacity={e} />
        {hero && on > 0 && <circle cx={x} cy={y} r={140 + 30 * ((t * 0.8) % 1)} fill="none" stroke={POS} strokeOpacity={0.5 * (1 - ((t * 0.8) % 1))} strokeWidth={2} />}
        <Pop x={x} y={y} t={t} at={at - 0.1}><g transform={`translate(${x},${y})`}>{icon(i)}</g></Pop>
        <Pop x={x} y={y + 200} t={t} at={at}><Lb x={x} y={y + 210} s={labs[i]} size={hero ? 36 : 38} c={hero ? POS : "#fff"} /></Pop>
        <Pop x={x + 92} y={y - 92} t={t} at={at + 0.05}><g transform={`translate(${x + 92},${y - 92})`}><circle r={28} fill={POS} /><path d="M-12,1 L-3,10 L13,-8" fill="none" stroke="#0A0A0A" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g></Pop>
        {t >= at && t < at + 1.2 && <Rings x={x} y={y} t={t} at={at} c={hero ? POS : "#fff"} R={hero ? 300 : 200} n={hero ? 3 : 2} />}
      </g>; })}
  </Svg>;
};

// ═════════ rec … · the four promises come back and get their checks: who won · 10,000 coins · the skill it taught itself · plug and play;
//   a packet runs ring→ring on each check; the "!" settles top-right at the end.  b = [rec2, rec3, rec4]
export const RecapH14: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const ck = [0.2, ...b]; const xs = [330, 750, 1170, 1590];
  return <>
    <Promises4 t={t} on={[0, 0.08, 0.16, 0.24]} check={ck} />
    <Svg>
      {ck.map((at, i) => t >= at && t < at + 1.2 ? <Rings key={i} x={xs[i]} y={470} t={t} at={at} c={C.peach} R={240} n={3} /> : null)}
      {[0, 1, 2].map((i) => <Link key={i} x1={xs[i] + 132} y1={470} x2={xs[i + 1] - 132} y2={470} t={t} at={ck[i + 1] - 0.4} d={0.4} c={POS} />)}
      <TickRing x={960} y={470} r={760} t={t} n={180} major={15} c={W(0.12)} spin={1.5} e={rp(t, 0, 1)} />
      <QMark t={t} x={1790} y={120} size={110} at={b[2] + 0.5} bang={b[2] + 0.5} fs={false} />
    </Svg>
  </>;
};
