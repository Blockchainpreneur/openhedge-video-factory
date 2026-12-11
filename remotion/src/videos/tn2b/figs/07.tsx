// TN2b · 07_champion — "SIMPLE" + trophy → Patrick's answer: CONSISTENCY (the one word-hero) → once vs every day → fear / greed dials, flat line → bad day: 3–4 losses → OFF → tomorrow.
// No figures except "3–4 losses" (SRC.badDay). Never "12 wins".
import React from "react";
import { Svg, Lb, Pill, dr, Glow, TickRing, W, rp, lerp, c01, EZ, EIO, GOLD, POS, C, display } from "../../bots/motifs";
import { Ambient, slam, shake, Rings, Rays, PhotoDisc } from "../kit";
import { SRC } from "../data";

type B = Record<string, number>;
const PillIn: React.FC<{ t: number; at: number; x: number; y: number; s: string; size?: number; bg?: string; o?: number }> = ({ t, at, x, y, s, size = 34, bg, o = 1 }) => {
  const e = rp(t, at, 0.4, EZ); if (e <= 0) return null;
  return <g opacity={o} transform={`translate(0,${(1 - e) * 22})`}><g transform={`translate(${x},${y}) scale(${0.7 + 0.3 * e + 0.08 * (slam(t, at) - 1)}) translate(${-x},${-y})`}><Pill x={x} y={y} s={s} size={size} bg={bg} o={e} /></g></g>;
};
const Check: React.FC<{ x: number; y: number; s: number; e: number; c?: string; sw?: number }> = ({ x, y, s, e, c = POS, sw = 8 }) => e <= 0 ? null :
  dr(`M${x - s},${y} L${x - s * 0.3},${y + s * 0.7} L${x + s},${y - s * 0.8}`, e, c, sw);

/** Trophy line art centred at (x,y), scale k. */
export const trophyD = (x: number, y: number, k: number) => {
  const p = (a: number, b: number) => `${(x + a * k).toFixed(1)},${(y + b * k).toFixed(1)}`;
  return `M${p(-110, -150)} L${p(110, -150)} L${p(92, -30)} Q${p(70, 60)} ${p(0, 70)} Q${p(-70, 60)} ${p(-92, -30)} Z ` +
    `M${p(-104, -118)} Q${p(-190, -118)} ${p(-160, -40)} Q${p(-140, 10)} ${p(-80, 10)} M${p(104, -118)} Q${p(190, -118)} ${p(160, -40)} Q${p(140, 10)} ${p(80, 10)} ` +
    `M${p(-14, 70)} L${p(-14, 130)} M${p(14, 70)} L${p(14, 130)} M${p(-70, 130)} L${p(70, 130)} L${p(80, 170)} L${p(-80, 170)} Z`;
};
/** Tiny box glyph (gold dashed range + zigzag) used in the day cells. */
const BoxGlyph: React.FC<{ x: number; y: number; w: number; h: number; t: number; o?: number }> = ({ x, y, w, h, t, o = 1 }) => {
  const zig = Array.from({ length: 6 }, (_, i) => [x - w / 2 + 8 + i * ((w - 16) / 5), (i % 2 ? y - h / 2 + 7 : y + h / 2 - 7) + 2 * Math.sin(t * 2 + i)] as const);
  return <g opacity={o}><rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={5} fill={POS} fillOpacity={0.08} stroke={GOLD} strokeWidth={2} strokeDasharray="6 5" strokeDashoffset={-t * 10} />
    <path d={zig.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ")} fill="none" stroke={W(0.75)} strokeWidth={1.8} /></g>;
};

// ═════════ simple → "why isn't everyone a champion?": trophy + SIMPLE, a crowd of dots, only one reaches the trophy.  b = {simple, why, everyone, champion}
export const Simple07: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cx = 960, cy = 440; const tr = rp(t, 0, 0.9, EIO); const crowd = rp(t, b.why - 0.1, 0.5, EZ); const ch = rp(t, b.champion - 0.1, 0.6, EIO);
  const N = 36;
  return <Svg><Ambient t={t} seed={71} />
    <TickRing x={cx} y={cy} r={300} t={t} n={120} major={10} c={GOLD} o={0.45} e={rp(t, 0, 1.2, EIO)} spin={5} />
    <circle cx={cx} cy={cy} r={340} fill="none" stroke={W(0.12)} strokeDasharray="2 10" transform={`rotate(${-t * 6} ${cx} ${cy})`} />
    <g transform={`translate(${cx},${cy}) scale(${1 + 0.015 * Math.sin(t * 2)}) translate(${-cx},${-cy})`}><Glow d={trophyD(cx, cy - 10, 1.15)} c={GOLD} sw={3} e={tr} /></g>
    {/* the crowd: everyone circles, only one gets in */}
    {crowd > 0 && Array.from({ length: N }, (_, i) => { const a = (i / N) * Math.PI * 2 + t * 0.25; const win = i === 9; const r = win ? lerp(380, 120, ch) : 380 + 14 * Math.sin(t * 2 + i);
      const x = cx + Math.cos(a) * r * (win ? 1 : 1.25), y = cy + 30 + Math.sin(a) * r * (win ? 1 : 0.75); const pop = rp(t, b.everyone - 0.2 + (i % 9) * 0.03, 0.3, EZ);
      return <circle key={i} cx={x} cy={y} r={win ? 9 + 5 * ch : 7} fill={win ? lerp(0, 1, ch) > 0.5 ? GOLD : "#fff" : "#fff"} opacity={crowd * pop * (win ? 1 : 1 - 0.65 * ch)} />; })}
    {t >= b.champion && <Rings x={cx} y={cy} t={t} at={b.champion} c={GOLD} R={300} n={2} />}
    <PillIn t={t} at={b.simple} x={cx} y={130} s="SIMPLE" size={60} />
    {t >= b.simple && <Rings x={cx} y={130} t={t} at={b.simple} c="#fff" R={160} n={2} />}
    <g opacity={ch}><Pill x={cx} y={830} s="champion" size={34} bg={GOLD} /></g>
  </Svg>;
};

// ═════════ answer → cons: his photo, a blank 1-word slot, then CONSISTENCY draws into it.  b = {answer, one, cons}
export const Answer07: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const sx0 = 840, sx1 = 1780, sy0 = 360, sy1 = 540; const slot = rp(t, b.one - 0.1, 0.5, EIO); const w = rp(t, b.cons, 1.0, EIO); const fill = rp(t, b.cons + 0.7, 0.5);
  const dimP = 1 - 0.45 * rp(t, b.cons, 0.6);
  return <>
    <PhotoDisc src={SRC.photos.face} t={t} x={450} y={450} r={230} ring={C.peach} o={dimP} />
    <Svg><Ambient t={t} seed={72} />
      {t >= b.answer && <Rings x={450} y={450} t={t} at={b.answer} c={C.peach} R={330} n={3} />}
      {/* the slot for ONE word */}
      {slot > 0 && <g opacity={slot}>
        <rect x={sx0} y={sy0} width={(sx1 - sx0) * slot} height={sy1 - sy0} rx={20} fill="rgba(4,9,13,0.4)" stroke={W(0.4)} strokeWidth={2.4} strokeDasharray="14 10" strokeDashoffset={-t * 18} opacity={1 - 0.5 * fill} />
        <rect x={sx0 + 20 + ((t * 300) % (sx1 - sx0 - 60))} y={sy0 + 16} width={24} height={sy1 - sy0 - 32} rx={8} fill="#fff" fillOpacity={0.05 * (1 - w)} />
      </g>}
      <PillIn t={t} at={b.one} x={(sx0 + sx1) / 2} y={290} s="1 word" size={36} o={1 - 0.6 * rp(t, b.cons, 0.5)} />
      {/* CONSISTENCY: thin letters sweep on left→right (clip), stroke first, then a soft fill */}
      <defs><clipPath id="tn2b07cons"><rect x={sx0} y={sy0 - 40} width={(sx1 - sx0) * w} height={sy1 - sy0 + 80} /></clipPath></defs>
      {w > 0 && <g clipPath="url(#tn2b07cons)">
        <text x={(sx0 + sx1) / 2} y={(sy0 + sy1) / 2 + 44} textAnchor="middle" fontFamily={display} fontWeight={200} fontSize={128} letterSpacing="0.02em" fill="#fff" fillOpacity={0.9 * fill} stroke="#fff" strokeWidth={1.6}>CONSISTENCY</text>
      </g>}
      {w > 0 && w < 1 && <line x1={sx0 + (sx1 - sx0) * w} x2={sx0 + (sx1 - sx0) * w} y1={sy0 - 20} y2={sy1 + 20} stroke={POS} strokeWidth={3} />}
      {fill > 0 && <>{dr(`M${sx0 + 40},${sy1 + 36} L${sx1 - 40},${sy1 + 36}`, fill, POS, 3)}
        <Rays x={(sx0 + sx1) / 2} y={(sy0 + sy1) / 2} t={t} at={b.cons + 0.9} c={POS} n={24} r0={300} r1={120} /></>}
    </Svg>
  </>;
};

// ═════════ once → every: ONE checked day, then a long row of identical days (same box glyph), all checked.  b = {once, every, champ, same, evword, day}
export const Every07: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const N = 12, cw = 118, gap = 14, X0 = 960 - (N * cw + (N - 1) * gap) / 2, Y = 470;
  const spread = rp(t, b.every, 0.8, EIO); const big = rp(t, 0, 0.5, EZ);
  const cell = (i: number) => { const x = X0 + i * (cw + gap) + cw / 2; return i === 0 ? lerp(960, x, spread) : x; };
  const chkAt = (i: number) => i === 0 ? b.once : lerp(b.same, b.day, (i - 1) / (N - 2));
  const sz = lerp(240, cw, spread);
  return <Svg><Ambient t={t} seed={73} />
    {Array.from({ length: N }, (_, i) => { const e = i === 0 ? big : rp(t, b.every + 0.1 + i * 0.07, 0.4, EZ); if (e <= 0) return null; const x = cell(i); const c = rp(t, chkAt(i), 0.3, EIO); const s = i === 0 ? sz : cw;
      return <g key={i} opacity={e} transform={`translate(${x},${Y}) scale(${0.8 + 0.2 * e}) translate(${-x},${-Y})`}>
        <rect x={x - s / 2} y={Y - s / 2} width={s} height={s * 1.15} rx={14} fill="rgba(4,9,13,0.5)" stroke={c > 0.5 ? POS : W(0.45)} strokeWidth={2.4} />
        <line x1={x - s / 2} x2={x + s / 2} y1={Y - s / 2 + s * 0.2} y2={Y - s / 2 + s * 0.2} stroke={W(0.25)} strokeWidth={2} />
        <BoxGlyph x={x} y={Y + s * 0.1} w={s * 0.62} h={s * 0.34} t={t + i * 0.2} />
        <Check x={x} y={Y + s * 0.47} s={s * 0.16} e={c} sw={i === 0 ? 9 : 6} />
        {c > 0 && c < 1 && <circle cx={x} cy={Y + s * 0.1} r={s * (0.5 + 0.4 * c)} fill="none" stroke={POS} strokeOpacity={0.5 * (1 - c)} strokeWidth={2} />}
      </g>; })}
    {/* a cursor travelling along the row */}
    {spread > 0.5 && <line x1={X0 + ((t - b.every) * 420) % (N * (cw + gap))} x2={X0 + ((t - b.every) * 420) % (N * (cw + gap))} y1={Y - 110} y2={Y + 150} stroke={POS} strokeOpacity={0.35} strokeWidth={2} />}
    <PillIn t={t} at={b.once - 0.05} x={960} y={200} s="once" size={44} o={1 - rp(t, b.every, 0.4)} />
    {t >= b.once && <Rings x={960} y={Y + 30} t={t} at={b.once} c={POS} R={240} n={2} />}
    <PillIn t={t} at={b.evword - 0.05} x={960} y={200} s="every single day" size={44} bg={POS} />
    <g opacity={rp(t, b.champ, 0.4)}><Glow d={trophyD(960, 760, 0.42)} c={GOLD} sw={2} e={rp(t, b.champ, 0.8, EIO)} /></g>
  </Svg>;
};

// ═════════ fear: two gauges (fear / greed) swing hard, the line of his process stays flat.  b = {scared, greedy, feels}
const Gauge: React.FC<{ x: number; y: number; r: number; t: number; e: number; ang: number; col: string; lab: string }> = ({ x, y, r, t, e, ang, col, lab }) => {
  const a = Math.PI + ang * Math.PI; // ang 0..1 → left..right
  return <g opacity={e}>
    {dr(`M${x - r},${y} A${r},${r} 0 0 1 ${x + r},${y}`, e, W(0.5), 2.4)}
    {Array.from({ length: 21 }, (_, i) => { const q = Math.PI + (i / 20) * Math.PI; const r0 = r - (i % 5 ? 14 : 28); return <line key={i} x1={x + Math.cos(q) * r0} y1={y + Math.sin(q) * r0} x2={x + Math.cos(q) * r} y2={y + Math.sin(q) * r} stroke={i > 14 ? col : W(0.5)} strokeWidth={i % 5 ? 1.6 : 3} />; })}
    <line x1={x} y1={y} x2={x + Math.cos(a) * (r - 34)} y2={y + Math.sin(a) * (r - 34)} stroke={col} strokeWidth={6} strokeLinecap="round" />
    <circle cx={x} cy={y} r={12} fill={col} />
    <circle cx={x} cy={y} r={r + 22} fill="none" stroke={col} strokeOpacity={0.18} strokeDasharray="2 9" transform={`rotate(${t * 10} ${x} ${y})`} />
    <Lb x={x} y={y + 64} s={lab} size={40} c={col} />
  </g>;
};
export const Fear07: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const e1 = rp(t, 0, 0.6, EZ), e2 = rp(t, 0.2, 0.6, EZ);
  const sw1 = 0.5 + 0.18 * Math.sin(t * 3.1) + 0.3 * rp(t, b.scared, 0.25) * (1 - rp(t, b.scared + 0.9, 0.6)) * Math.sin(t * 13);
  const sw2 = 0.5 + 0.18 * Math.sin(t * 2.7 + 1) + 0.32 * rp(t, b.greedy, 0.25) * (1 - rp(t, b.greedy + 0.9, 0.6)) * Math.sin(t * 12 + 2);
  const flat = rp(t, 0.4, 0.9, EIO); const glow = rp(t, b.feels - 0.1, 0.4);
  return <Svg><Ambient t={t} seed={74} />
    <g transform={`translate(${shake(t, b.scared, 10)},0)`}><Gauge x={560} y={420} r={210} t={t} e={e1} ang={c01(sw1)} col={C.peach} lab="fear" /></g>
    <g transform={`translate(${shake(t, b.greedy, 10)},0)`}><Gauge x={1360} y={420} r={210} t={t} e={e2} ang={c01(sw2)} col={GOLD} lab="greed" /></g>
    {/* his process: a flat line that never moves */}
    <Glow d="M260,700 L1660,700" c={POS} sw={3} e={flat} o={0.6 + 0.4 * glow} />
    {Array.from({ length: 7 }, (_, i) => { const u = ((i / 7) + t * 0.18) % 1; return <circle key={i} cx={260 + u * 1400} cy={700} r={6} fill={POS} opacity={flat * Math.sin(u * Math.PI)} />; })}
    {t >= b.feels && <Rings x={960} y={700} t={t} at={b.feels} c={POS} R={200} n={2} />}
    <PillIn t={t} at={b.feels} x={960} y={790} s="same rules" size={34} bg={POS} />
  </Svg>;
};

// ═════════ bad → three: a bad day: losses 1, 2, 3, (4) in a row → "3–4 losses" → the switch flips OFF → tomorrow.  b = {day, three, four, losses, row, shuts, down}
export const Bad07: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const Y = 420; const xs = [520, 720, 920, 1120]; const strip = rp(t, 0, 0.6, EIO);
  const lossAt = [b.three, b.three + 0.12, b.three + 0.24, b.four]; const off = rp(t, b.shuts, 0.4, EIO); const dn = rp(t, b.down, 0.5, EIO);
  const q = rp(t, b.day - 0.1, 0.4, EZ) * (1 - rp(t, b.three - 0.1, 0.3));
  const sx = 1500, sy = 420;
  return <Svg><Ambient t={t} seed={75} />
    <g opacity={1 - 0.6 * dn}>
      <rect x={380} y={Y - 110} width={880} height={220} rx={22} fill="rgba(4,9,13,0.45)" stroke={W(0.4)} strokeWidth={2.4} pathLength={1} strokeDasharray={`${strip} 1`} />
      {q > 0 && <text x={820} y={Y + 60} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={180} fill={C.peach} opacity={q}>?</text>}
      {xs.map((x, i) => { const e = rp(t, lossAt[i], 0.3, EZ); if (e <= 0) return null; const dash = i === 3;
        return <g key={i} opacity={e} transform={`translate(${x},${Y}) scale(${0.6 + 0.4 * e + 0.15 * (slam(t, lossAt[i]) - 1)}) translate(${-x},${-Y})`}>
          <circle cx={x} cy={Y} r={62} fill={C.peach} fillOpacity={dash ? 0.05 : 0.16} stroke={C.peach} strokeWidth={3} strokeDasharray={dash ? "8 7" : undefined} />
          <text x={x} y={Y + 22} textAnchor="middle" fontFamily={display} fontSize={dash ? 48 : 60} fill={C.peach} opacity={dash ? 0.7 : 1}>{dash ? "(4)" : `${i + 1}`}</text>
          {e < 1 && <circle cx={x} cy={Y} r={62 + 40 * e} fill="none" stroke={C.peach} strokeOpacity={0.5 * (1 - e)} strokeWidth={2} />}
        </g>; })}
      {rp(t, b.row - 0.1, 0.4) > 0 && dr(`M${xs[0] - 60},${Y + 92} L${xs[3] + 60},${Y + 92}`, rp(t, b.row - 0.1, 0.5, EIO), C.peach, 3)}
    </g>
    <PillIn t={t} at={b.losses - 0.05} x={820} y={210} s={`${SRC.badDay} losses`} size={44} bg={C.peach} />
    {/* the switch: ON → OFF */}
    <g opacity={rp(t, b.three, 0.5)}>
      <rect x={sx - 90} y={sy - 46} width={180} height={92} rx={46} fill="rgba(4,9,13,0.6)" stroke={off > 0.5 ? C.peach : POS} strokeWidth={3} />
      <circle cx={sx + lerp(44, -44, off)} cy={sy} r={34} fill={off > 0.5 ? C.peach : POS} />
      <Lb x={sx} y={sy + 110} s={off > 0.5 ? "OFF" : "ON"} size={44} c={off > 0.5 ? C.peach : POS} w={500} />
      {t >= b.shuts && <Rings x={sx} y={sy} t={t} at={b.shuts} c={C.peach} R={220} n={3} />}
      {dn > 0 && <circle cx={sx} cy={sy} r={150} fill="none" stroke={C.peach} strokeWidth={3} pathLength={1} strokeDasharray={`${dn} 1`} transform={`rotate(-90 ${sx} ${sy})`} />}
    </g>
  </Svg>;
};

// ═════════ tomorrow: a sunrise arc and a fresh empty day.  b = {another}
export const Tomorrow07: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const sun = rp(t, 0, 1.0, EIO); const cell = rp(t, b.another - 0.1, 0.5, EZ); const hy = 720; const sy = lerp(hy + 120, hy - 40, sun);
  return <Svg><Ambient t={t} seed={76} />
    <defs><clipPath id="tn2b07sun"><rect x={0} y={0} width={1920} height={hy} /></clipPath></defs>
    <line x1={260} x2={1660} y1={hy} y2={hy} stroke={W(0.5)} strokeWidth={2} />
    <g clipPath="url(#tn2b07sun)">
      {[1, 2, 3].map((k) => <circle key={k} cx={960} cy={sy} r={150 + k * 70 + 6 * Math.sin(t * 2 + k)} fill="none" stroke={GOLD} strokeOpacity={0.35 / k} strokeWidth={2} />)}
      <circle cx={960} cy={sy} r={150} fill={GOLD} fillOpacity={0.1} stroke={GOLD} strokeWidth={3} />
      {Array.from({ length: 13 }, (_, i) => { const a = Math.PI + (i / 12) * Math.PI; return <line key={i} x1={960 + Math.cos(a) * 180} y1={sy + Math.sin(a) * 180} x2={960 + Math.cos(a) * (240 + 30 * sun)} y2={sy + Math.sin(a) * (240 + 30 * sun)} stroke={GOLD} strokeWidth={3} strokeLinecap="round" opacity={sun} />; })}
    </g>
    {cell > 0 && <g opacity={cell} transform={`translate(960,300) scale(${0.8 + 0.2 * cell}) translate(-960,-300)`}>
      <rect x={880} y={210} width={160} height={184} rx={14} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={2.6} strokeDasharray="10 8" strokeDashoffset={-t * 14} />
      <line x1={880} x2={1040} y1={246} y2={246} stroke={W(0.35)} strokeWidth={2} />
      <BoxGlyph x={960} y={316} w={100} h={56} t={t} o={0.55} />
    </g>}
    <PillIn t={t} at={b.another} x={960} y={130} s="tomorrow" size={40} />
  </Svg>;
};
