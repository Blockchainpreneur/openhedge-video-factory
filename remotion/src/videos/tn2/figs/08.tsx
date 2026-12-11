// TN2 v1 · 08_finale — native figures. The answer: not the pattern, the ORDER (stop first, size second), so a win only has to be 3x bigger (1 in 4 breaks even: ESTIMATE-tagged).
// No new numbers: only 3x / 1 in 4 (spoken, EST), −$37.63 (SRC.oil.settle). Labels <= 4 words.
import React from "react";
import { Svg, Lb, Big, Pill, dr, TickRing, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, C, display } from "../../bots/motifs";
import { QMark } from "../../bots/story";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake, Strike } from "../../exits1/figs/01";
import { Ambient } from "../../bots3/figs/03";
import { EstimateTag, Promises4v3 } from "../story";
import { MINUS } from "../kit";
import { SRC } from "../data";

type B = Record<string, number>;
const pop = (t: number, at: number) => (t < at ? 0.9 : 0.88 + 0.12 * slam(t, at));
const F: React.FC<{ t: number; seed?: number; children?: React.ReactNode }> = ({ t, seed = 61, children }) => <Svg><Ambient t={t} seed={seed} />{children}</Svg>;
const Flow: React.FC<{ t: number; x0: number; y0: number; x1: number; y1: number; n?: number; c?: string; o?: number; sp?: number }> = ({ t, x0, y0, x1, y1, n = 8, c = W(0.5), o = 0.5, sp = 0.3 }) =>
  <g opacity={o}>{Array.from({ length: n }, (_, i) => { const u = ((i / n) + t * sp) % 1; return <circle key={i} cx={lerp(x0, x1, u)} cy={lerp(y0, y1, u) + 5 * Math.sin(t * 2 + i)} r={3.4} fill={c} />; })}</g>;
const Lock: React.FC<{ x: number; y: number; s?: number; c?: string; k?: number }> = ({ x, y, s = 1, c = C.peach, k = 1 }) =>
  <g transform={`translate(${x},${y}) scale(${s * (0.7 + 0.3 * k)})`} opacity={k}>
    <path d="M-30,-8 V-34 A30,30 0 0 1 30,-34 V-8" fill="none" stroke={c} strokeWidth={7} strokeLinecap="round" />
    <rect x={-46} y={-8} width={92} height={70} rx={14} fill="rgba(4,9,13,0.85)" stroke={c} strokeWidth={5} />
    <circle cy={22} r={9} fill={c} />
  </g>;
const Check: React.FC<{ x: number; y: number; k: number; r?: number }> = ({ x, y, k, r = 34 }) => <g transform={`translate(${x},${y}) scale(${k})`} opacity={k}><circle r={r} fill={POS} /><path d={`M${-r * 0.42},${r * 0.05} L${-r * 0.12},${r * 0.38} L${r * 0.5},${-r * 0.34}`} fill="none" stroke="#0A0A0A" strokeWidth={r * 0.2} strokeLinecap="round" strokeLinejoin="round" /></g>;

// ═════════ answer · "?" becomes "!" with rings.  b = {ans}
export const Answer08: React.FC<{ t: number; b: B }> = ({ t, b }) => <F t={t} seed={63}>
  <TickRing x={960} y={470} r={300} t={t} n={72} major={6} c={C.peach} o={0.5} e={rp(t, 0, 0.8, EIO)} spin={9} />
  <QMark t={t} fs={false} at={0} bang={Math.max(0.12, b.ans - 0.1)} x={960} y={470} size={400} />
  {t >= b.ans - 0.1 && <><Rings x={960} y={470} t={t} at={b.ans - 0.1} c={POS} R={420} n={3} /><Rays x={960} y={470} t={t} at={b.ans - 0.1} c={POS} n={24} r0={260} r1={150} /></>}
</F>;

// ═════════ edge · the P/B glyphs dim, "pattern" crossed, "order" lit.  b = {isnt, pattern, order}
export const Edge08: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const dim = EZ(rp(t, b.isnt, 0.5)); const pat = rp(t, b.pattern - 0.15, 0.3); const st = rp(t, b.pattern + 0.25, 0.3); const ord = EZ(rp(t, b.order - 0.05, 0.3));
  return <F t={t} seed={65}>
    <g opacity={lerp(1, 0.28, dim)} transform={`translate(${-60 * dim},0)`}><text x={500} y={640} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={360} fill="#fff">P</text></g>
    <g opacity={lerp(1, 0.28, dim)} transform={`translate(${60 * dim},0)`}><text x={1420} y={640} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={360} fill={C.peach}>B</text></g>
    <g opacity={pat * (1 - ord * 0.75)}>
      <Big x={960} y={400} s="pattern" size={150} c={W(0.85)} />
      <Strike x0={640} y0={410} x1={1280} y1={350} e={st} c={C.peach} sw={9} />
    </g>
    <TickRing x={960} y={700} r={230} t={t} n={60} major={6} c={POS} o={ord} e={ord} spin={-8} />
    <g transform={`translate(960,700) scale(${pop(t, b.order)}) translate(-960,-700)`} opacity={ord}><Big x={960} y={750} s="order" size={200} c={POS} /></g>
    {t >= b.order && <><Rings x={960} y={700} t={t} at={b.order} c={POS} R={380} n={3} /><Rays x={960} y={700} t={t} at={b.order} c={POS} n={22} r0={240} r1={140} /></>}
    <Flow t={t} x0={300} y0={800} x1={1620} y1={800} n={12} c={POS} o={0.3 * ord} sp={0.15} />
  </F>;
};

// ═════════ order · stop line first, then the contract blocks adapt to the stop width.  b = {loss, fixed, trade, size, second}
export const Order08: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const stopE = EZ(rp(t, b.fixed - 0.2, 0.45)); const D0 = 220, D1 = 140; const ad = EZ(rp(t, b.second - 0.25, 0.5)); const D = lerp(D0, D1, ad);
  const entry = { x: 1000, y: 420 }; const sy = entry.y + D; const R = 660; const bx = 630, by = 810; const wBlock = D * 0.9; const n = Math.floor(R / (wBlock + 8));
  const ent = EZ(rp(t, b.trade - 0.1, 0.35)); const blk = rp(t, b.size - 0.05, 0.3);
  const price = "M280,300 L420,380 L520,330 L650,430 L760,380 L880,440 L1000,420"; const pe = rp(t, b.loss - 0.1, b.trade - b.loss + 0.1, EIO);
  return <F t={t} seed={67}>
    <g opacity={rp(t, b.loss - 0.1, 0.3)} transform={`translate(0,${(1 - rp(t, b.loss, 0.4, EZ)) * 20})`}><Pill x={400} y={190} s="1 stop" size={46} bg={C.peach} /></g>
    <g opacity={rp(t, b.size - 0.1, 0.3)} transform={`translate(0,${(1 - rp(t, b.size, 0.4, EZ)) * 20})`}><Pill x={1500} y={190} s="2 size" size={46} /></g>
    {dr(price, pe, "#fff", 4.5)}{dr(price, pe, POS, 16, { strokeOpacity: 0.1 })}
    {/* stop line, placed FIRST */}
    <g opacity={stopE} transform={`translate(0,${(1 - stopE) * -40})`}>
      <line x1={380} x2={1560} y1={sy} y2={sy} stroke={C.peach} strokeWidth={9} strokeLinecap="round" />
      <line x1={380} x2={1560} y1={sy} y2={sy} stroke={C.peach} strokeWidth={26} strokeOpacity={0.12} strokeLinecap="round" />
      <Lock x={1620} y={sy - 24} s={0.8} k={EZ(rp(t, b.fixed, 0.35))} />
    </g>
    {t >= b.fixed && <Rings x={1000} y={sy} t={t} at={b.fixed} c={C.peach} R={200} n={2} />}
    {/* the trade: entry arrow + distance bracket */}
    <g opacity={ent}>
      <path d={`M${entry.x},${entry.y - 16} l18,-30 h-36 z`} fill={POS} transform={`rotate(180 ${entry.x} ${entry.y - 16 - 15})`} />
      <circle cx={entry.x} cy={entry.y} r={14 + 3 * Math.sin(t * 6)} fill={POS} />
      <line x1={entry.x + 60} x2={entry.x + 60} y1={entry.y + 10} y2={sy - 8} stroke={W(0.6)} strokeWidth={2.6} strokeDasharray="6 6" strokeDashoffset={-t * 10} />
      <path d={`M${entry.x + 48},${entry.y + 10} h24 M${entry.x + 48},${sy - 8} h24`} stroke={W(0.6)} strokeWidth={2.6} />
    </g>
    {/* size second: risk budget filled with blocks that adapt to the stop distance */}
    <g opacity={blk}>
      <rect x={bx - 14} y={by - 66} width={R + 28} height={132} rx={18} fill="none" stroke={W(0.35)} strokeWidth={2.4} strokeDasharray="10 8" strokeDashoffset={-t * 12} />
      {Array.from({ length: 5 }, (_, i) => { const on = i < n; return <rect key={i} x={bx + i * (wBlock + 8)} y={by - 46} width={wBlock} height={92} rx={10} fill={POS} fillOpacity={on ? 0.28 : 0} stroke={POS} strokeWidth={3} opacity={on ? 1 : 0} />; })}
    </g>
    <Flow t={t} x0={entry.x} y0={entry.y + 60} x1={bx + R / 2} y1={by - 80} n={6} c={POS} o={0.4 * blk} />
  </F>;
};

// ═════════ math · 1 peach block vs 3 mint blocks; "1 in 4" ring; ESTIMATE tag on screen.  b = {win, only, three, bigger, one, four, even, profit}
export const Math08: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const u = 96, base = 760; const lands = [b.three - 0.4, b.three - 0.05, b.bigger - 0.05]; const peach = EZ(rp(t, b.only, 0.4));
  const ring = rp(t, b.one - 0.2, 0.4); const ev = EZ(rp(t, b.even - 0.1, 0.4)); const pr = EZ(rp(t, b.profit - 0.2, 0.5)); const cx = 1390, cy = 480, R = 150;
  return <F t={t} seed={69}>
    <line x1={380} x2={1000} y1={base} y2={base} stroke={W(0.35)} strokeWidth={2} opacity={rp(t, b.win - 0.1, 0.4)} />
    <g opacity={peach} transform={`translate(0,${-(1 - peach) * 150})`}><rect x={420} y={base - u - 4} width={150} height={u} rx={10} fill={C.peach} fillOpacity={0.3} stroke={C.peach} strokeWidth={3.4} />
      <Lb x={495} y={base - u / 2 + 14} s="1x" size={44} c="#fff" /></g>
    {lands.map((tt, i) => { const a = EZ(rp(t, tt, 0.35)); return <rect key={i} x={720} y={base - (i + 1) * u - 4 - (1 - a) * 160} width={150} height={u - 6} rx={10} fill={POS} fillOpacity={0.3} stroke={POS} strokeWidth={3.4} opacity={a} />; })}
    <g opacity={rp(t, b.bigger - 0.1, 0.3)}><Lb x={795} y={base - 3 * u - 34} s="3x" size={60} c="#fff" /></g>
    {/* level line: even */}
    <g opacity={ev}><line x1={420} x2={900} y1={base - 3 * u - 4} y2={base - 3 * u - 4} stroke="#fff" strokeWidth={2.4} strokeDasharray="10 8" strokeDashoffset={-t * 14} /></g>
    {/* profit: the surplus block above the line */}
    <g opacity={pr} transform={`translate(0,${-(1 - pr) * 60})`}><rect x={720} y={base - 4 * u - 40} width={150} height={u - 6} rx={10} fill={GOLD} fillOpacity={0.3} stroke={GOLD} strokeWidth={3.4} strokeDasharray="10 7" strokeDashoffset={-t * 14} /></g>
    <g opacity={pr}><Pill x={795} y={base - 4 * u - 70} s="profit" size={40} bg={GOLD} /></g>
    {/* 1 in 4 ring */}
    <g opacity={ring}>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.2)} strokeWidth={2} strokeDasharray="3 8" transform={`rotate(${t * 8} ${cx} ${cy})`} />
      {[0, 1, 2, 3].map((i) => { const a = -Math.PI / 2 + (i / 4) * Math.PI * 2; const k = i === 0 ? rp(t, b.one, 0.3) : rp(t, b.one + 0.12 * i + 0.1, 0.3); const lit = i === 0;
        return <g key={i} transform={`translate(${cx + Math.cos(a) * R},${cy + Math.sin(a) * R}) scale(${0.5 + 0.5 * k})`} opacity={k}><circle r={30} fill={lit ? POS : "none"} stroke={lit ? POS : C.peach} strokeWidth={3} strokeDasharray={lit ? undefined : "6 5"} /></g>; })}
      <Lb x={cx} y={cy + 20} s="1 in 4" size={64} c="#fff" />
    </g>
    <g opacity={ev}><Pill x={cx} y={cy + 270} s="breaks even" size={42} /></g>
    {t >= b.one && <Rings x={cx} y={cy} t={t} at={b.one} c={POS} R={230} n={2} />}
    {t >= b.three && <Rings x={795} y={base - 2 * u} t={t} at={b.three} c={POS} R={200} n={2} />}
    <EstimateTag x={1660} y={96} t={t} size={30} />
  </F>;
};

// ═════════ oil · the −$37.63 bar behind a stop line that holds (lock).  b = {oil, rule, never, bends}
export const Oil08: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const zy = 400; const bar = EZ(rp(t, b.oil - 0.2, 0.6)); const stopE = EZ(rp(t, b.rule - 0.1, 0.4)); const sy = 540;
  const pts: [number, number][] = [[300, 300], [520, 360], [720, 330], [900, 450], [1000, sy - 6], [1100, 430], [1250, 360], [1480, 300]]; const g = rp(t, b.oil - 0.1, b.bends - b.oil + 0.2, EIO);
  const d = pts.map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join(" "); const hit = b.never;
  return <F t={t} seed={71}>
    <line x1={300} x2={1620} y1={zy} y2={zy} stroke={W(0.3)} strokeWidth={2} strokeDasharray="4 8" opacity={rp(t, b.oil - 0.3, 0.4)} />
    <g opacity={0.4 * bar}><rect x={1100} y={zy} width={190} height={420 * bar} rx={12} fill={NEG} fillOpacity={0.22} stroke={NEG} strokeWidth={3} />
      <Lb x={1195} y={zy + 420 * bar + 58} s={`${MINUS}$${Math.abs(SRC.oil.settle).toFixed(2)}`} size={56} c={NEG} /></g>
    <g transform={`translate(${shake(t, hit, 10)},0)`}>
      <g opacity={stopE} transform={`translate(${(1 - stopE) * -200},0)`}>
        <line x1={380} x2={1560} y1={sy} y2={sy} stroke={C.peach} strokeWidth={10} strokeLinecap="round" />
        <line x1={380} x2={1560} y1={sy} y2={sy} stroke={C.peach} strokeWidth={28} strokeOpacity={0.12} strokeLinecap="round" />
      </g>
    </g>
    {dr(d, g, "#fff", 4.5)}{dr(d, g, POS, 16, { strokeOpacity: 0.1 })}
    {g > 0.05 && g < 1 && (() => { const idx = g * (pts.length - 1); const i = Math.min(pts.length - 2, Math.floor(idx)); const f = idx - i; return <circle cx={lerp(pts[i][0], pts[i + 1][0], f)} cy={lerp(pts[i][1], pts[i + 1][1], f)} r={12} fill="#fff" />; })()}
    <Lock x={1000} y={sy + 120} s={1.3} k={EZ(rp(t, hit - 0.05, 0.35))} />
    {t >= hit && <Rings x={1000} y={sy} t={t} at={hit} c={C.peach} R={240} n={3} />}
    <g opacity={rp(t, hit - 0.05, 0.3)} transform={`translate(0,${(1 - rp(t, hit, 0.4, EZ)) * 20})`}><Pill x={960} y={860} s="never bends" size={46} bg={C.peach} /></g>
    <g opacity={rp(t, b.oil - 0.1, 0.3)}><Pill x={400} y={220} s="the oil rule" size={40} /></g>
  </F>;
};

// ═════════ cons · once vs every day: ONE check, then a long row of checks.  b = {trader, once, champion, every, day}
export const Cons08: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const N = 10; const X = (i: number) => 170 + i * 175; const y = 520;
  return <F t={t} seed={73}>
    {Array.from({ length: N }, (_, i) => { const a = EZ(rp(t, b.trader + 0.06 * i, 0.35)); const first = i === 0;
      const ck = first ? EZ(rp(t, b.once, 0.3)) : EZ(rp(t, b.champion + 0.55 + (i - 1) * ((b.day - b.champion - 0.55) / (N - 2)), 0.3));
      const zig = [0, 1, 2, 3, 4, 5, 6].map((k) => `${k ? "L" : "M"}${X(i) - 44 + k * 14.7},${y + (k % 2 ? -18 : 18) + 3 * Math.sin(t * 2 + k + i)}`).join(" ");
      return <g key={i} opacity={a * (first ? 1 : (t < b.champion ? 0.5 : 1))}>
        <rect x={X(i) - 60} y={y - 100} width={120} height={200} rx={16} fill="rgba(4,9,13,0.5)" stroke={first ? "#fff" : W(0.4)} strokeWidth={first ? 3 : 2} />
        <rect x={X(i) - 50} y={y - 36} width={100} height={72} rx={8} fill={POS} fillOpacity={0.07} stroke={POS} strokeWidth={2.2} strokeDasharray="8 6" strokeDashoffset={-t * 12} />
        <path d={zig} fill="none" stroke={W(0.65)} strokeWidth={2} strokeLinejoin="round" />
        <Check x={X(i)} y={y + 160} k={ck} r={first ? 40 : 26} />
      </g>; })}
    <g opacity={rp(t, b.once - 0.1, 0.3)} transform={`translate(0,${(1 - rp(t, b.once, 0.4, EZ)) * 20})`}><Pill x={X(0)} y={330} s="once" size={44} /></g>
    <g opacity={rp(t, b.every - 0.1, 0.3)} transform={`translate(0,${(1 - rp(t, b.every, 0.4, EZ)) * 20})`}><Pill x={1000} y={330} s="every day" size={46} bg={POS} /></g>
    <Flow t={t} x0={X(0) + 60} y0={y + 160} x1={X(N - 1)} y1={y + 160} n={10} c={POS} o={0.35 * rp(t, b.champion, 0.5)} sp={0.2} />
  </F>;
};

// ═════════ call · "Can two letters be an edge?": pills P, B and the "?" returns.  b = {question, two, letters, edge}
export const Call08: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const p = EZ(rp(t, b.two - 0.05, 0.4)), bb = EZ(rp(t, b.letters - 0.05, 0.4));
  return <F t={t} seed={75}>
    <QMark t={t} fs={false} at={Math.max(0.05, b.question - 0.3)} x={960} y={470} size={380} />
    {t >= b.question - 0.3 && <Rings x={960} y={470} t={t} at={b.question - 0.3} c={C.peach} R={380} n={3} />}
    <g opacity={p} transform={`translate(${-60 * (1 - p)},0)`}><Pill x={520} y={470} s="P" size={110} /></g>
    <g opacity={bb} transform={`translate(${60 * (1 - bb)},0)`}><Pill x={1400} y={470} s="B" size={110} bg={C.peach} /></g>
    <g opacity={rp(t, b.edge - 0.05, 0.3)} transform={`translate(0,${(1 - rp(t, b.edge, 0.4, EZ)) * 20})`}><Pill x={960} y={830} s="an edge?" size={52} /></g>
    <Flow t={t} x0={620} y0={470} x1={820} y1={470} n={4} c="#fff" o={0.4 * p} /><Flow t={t} x0={1300} y0={470} x1={1100} y1={470} n={4} c={C.peach} o={0.4 * bb} />
  </F>;
};

// ═════════ seals (rule 1 / rule 2): a stamp slams in.
const Seal: React.FC<{ t: number; at: number; c: string; r?: number; y?: number; children?: React.ReactNode }> = ({ t, at, c, r = 270, y = 500, children }) => {
  const s = t < at - 0.2 ? 0 : slam(t, at - 0.15); const e = c01((t - at + 0.2) / 0.3);
  return <g opacity={e}><g transform={`translate(960,${y}) scale(${s ? 0.88 + 0.12 * s : 1}) rotate(${-4 + 4 * c01((t - at) / 0.4)})`}>
    <circle r={r} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={6} /><circle r={r - 26} fill="none" stroke={c} strokeWidth={2.4} strokeDasharray="4 8" />
    <circle r={r + 24} fill="none" stroke={c} strokeOpacity={0.25} strokeWidth={14} />
    {children}</g>{t >= at - 0.15 && <Rings x={960} y={y} t={t} at={at - 0.15} c={c} R={r + 160} n={3} />}</g>;
};
export const Rule1_08: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const f = EZ(rp(t, b.first - 0.05, 0.3));
  return <F t={t} seed={77}>
    <g opacity={rp(t, b.one - 0.1, 0.3)}><Pill x={960} y={160} s="Rule 1" size={46} /></g>
    <Seal t={t} at={b.stop} c={C.peach}>
      <line x1={-170} x2={170} y1={-110} y2={-110} stroke={C.peach} strokeWidth={9} strokeLinecap="round" />
      <path d="M-90,-170 L-50,-120 L-10,-160 L40,-116" fill="none" stroke="#fff" strokeWidth={3.5} strokeLinejoin="round" />
      <text y={36} textAnchor="middle" fontFamily={display} fontWeight={400} fontSize={110} fill="#fff" letterSpacing="0.02em">STOP</text>
      <text y={150} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={86} fill={C.peach} opacity={f}>first</text>
    </Seal>
    <Flow t={t} x0={300} y0={870} x1={1620} y1={870} n={12} c={C.peach} o={0.3} sp={0.12} />
  </F>;
};
export const Rule2_08: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const st = rp(t, b.pred, 0.3); const nt = EZ(rp(t, b.not - 0.05, 0.3));
  return <F t={t} seed={79}>
    <g opacity={rp(t, b.two - 0.1, 0.3)}><Pill x={960} y={160} s="Rule 2" size={46} /></g>
    <Seal t={t} at={b.box} c={POS} y={480}>
      <rect x={-150} y={-120} width={300} height={170} rx={12} fill={POS} fillOpacity={0.08} stroke={POS} strokeWidth={4} strokeDasharray="14 10" strokeDashoffset={-t * 16} />
      <path d="M-122,10 L-86,-72 L-50,-14 L-14,-80 L22,-10 L58,-70 L94,0 L122,-40" fill="none" stroke="#fff" strokeWidth={3} strokeLinejoin="round" />
      <text y={150} textAnchor="middle" fontFamily={display} fontWeight={400} fontSize={96} fill="#fff">a box</text>
    </Seal>
    <g opacity={nt * 0.85} transform={`translate(0,${(1 - nt) * 20})`}>
      <Lb x={960} y={860} s="not a forecast" size={70} c={W(0.7)} />
      <line x1={640} x2={640 + 640 * st} y1={846} y2={846} stroke={C.peach} strokeWidth={7} strokeLinecap="round" opacity={st > 0 ? 1 : 0} />
    </g>
  </F>;
};

// ═════════ prom · the four promises, a check on each.  b = {on: [4], check: [4], ps: [4 phrase starts]}
export const Prom08: React.FC<{ t: number; on: number[]; check: number[]; ps: number[] }> = ({ t, on, check, ps }) => {
  let focus: number | undefined; ps.forEach((s, i) => { if (t >= s) focus = i; });
  return <><Svg><Ambient t={t} seed={81} /></Svg><Promises4v3 t={t} on={on} check={check} focus={focus} /></>;
};
