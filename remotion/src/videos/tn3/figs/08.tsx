// TN3 v1 · 08_finale — native figures (the payoff). Block 4: two bots, same idea; classic settings (SRC.classic); the sealed result;
// THE RESULT = only the SRC.res pairs (his backtest · EURUSD H1, read from his result card, never spoken there); spoken caveats DRAWN as chips;
// then the answer: rules a human wrote grade every cell (neutral shimmer, no values), open it and read it, black box vs receipt, "?" -> "!".
// NO equity curves, NO formulas, no Q values (cells neutral). Labels <= 4 words. Also exports the small line-art helpers used by figs/07.
import React from "react";
import { Svg, Lb, Big, Pill, dr, Glow, TickRing, count, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, C, display } from "../../bots/motifs";
import { TEAL } from "../../gpt2/hooks";
import { QMark } from "../../bots/story";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake, Strike, fmtN } from "../../exits1/figs/01";
import { Ambient } from "../../bots3/figs/03";
import { QTable, pct, usd2, num2 } from "../kit";
import { SRC } from "../data";

type B = Record<string, number>;
export const sp = (t: number, at: number) => (t >= at ? 0.92 + 0.08 * slam(t, at) : 0);
export const F: React.FC<{ t: number; seed?: number; children?: React.ReactNode }> = ({ t, seed = 81, children }) => <Svg><Ambient t={t} seed={seed} />{children}</Svg>;
export const ray = (t: number, at: number, x: number, y: number, c: string, r0 = 140) => t >= at && t < at + 0.6 ? <Rays x={x} y={y} t={t} at={at} c={c} n={18} r0={r0} r1={110} /> : null;
export const burst = (t: number, at: number, x: number, y: number, c: string, R = 220, n = 3) => t >= at && t < at + 1 ? <Rings x={x} y={y} t={t} at={at} c={c} R={R} n={n} /> : null;
/** pill that rises in on its word */
export const PIn: React.FC<{ t: number; at: number; x: number; y: number; s: string; bg?: string; size?: number; o?: number }> = ({ t, at, x, y, s, bg, size = 40, o = 1 }) =>
  <g opacity={o * rp(t, at - 0.1, 0.28)} transform={`translate(0,${(1 - rp(t, at - 0.1, 0.45, EZ)) * 22})`}><Pill x={x} y={y} s={s} bg={bg} size={size} /></g>;
/** anything that slams in (scale overshoot) around (x,y) on `at` */
export const Pop: React.FC<{ t: number; at: number; x: number; y: number; o?: number; children?: React.ReactNode }> = ({ t, at, x, y, o = 1, children }) => {
  const s = sp(t, at); if (s <= 0) return null;
  return <g opacity={o * rp(t, at - 0.02, 0.15)} transform={`translate(${x},${y}) scale(${s}) translate(${-x},${-y})`}>{children}</g>;
};
export const Flow: React.FC<{ t: number; x0: number; y0: number; x1: number; y1: number; n?: number; c?: string; o?: number; sp?: number; r?: number }> = ({ t, x0, y0, x1, y1, n = 8, c = W(0.5), o = 0.5, sp: s = 0.3, r = 3.4 }) =>
  <g opacity={o}>{Array.from({ length: n }, (_, i) => { const u = ((i / n) + t * s) % 1; return <circle key={i} cx={lerp(x0, x1, u)} cy={lerp(y0, y1, u) + 4 * Math.sin(t * 2 + i)} r={r} fill={c} />; })}</g>;
export const Check: React.FC<{ x: number; y: number; k: number; r?: number }> = ({ x, y, k, r = 30 }) => k <= 0 ? null : <g transform={`translate(${x},${y}) scale(${k})`} opacity={c01(k)}><circle r={r} fill={POS} /><path d={`M${-r * 0.42},${r * 0.05} L${-r * 0.12},${r * 0.38} L${r * 0.5},${-r * 0.34}`} fill="none" stroke="#0A0A0A" strokeWidth={r * 0.2} strokeLinecap="round" strokeLinejoin="round" /></g>;
/** line-art bot glyph */
export const Bot: React.FC<{ x: number; y: number; t: number; s?: number; c?: string; e?: number }> = ({ x, y, t, s = 1, c = "#fff", e = 1 }) => {
  const bl = Math.sin(t * 2.3 + x) > 0.96 ? 0.2 : 1; const bob = 4 * Math.sin(t * 2 + x * 0.01);
  return <g transform={`translate(${x},${y + bob}) scale(${s * (0.85 + 0.15 * e)})`} opacity={e}>
    <line x1={0} y1={-52} x2={0} y2={-82} stroke={c} strokeWidth={3} /><circle cy={-88} r={8} fill={c} opacity={0.6 + 0.4 * Math.sin(t * 5)} />
    <rect x={-64} y={-52} width={128} height={104} rx={24} fill="rgba(4,9,13,0.7)" stroke={c} strokeWidth={3.2} />
    <rect x={-64} y={-52} width={128} height={104} rx={24} fill="none" stroke={c} strokeOpacity={0.12} strokeWidth={14} />
    <ellipse cx={-25} cy={-8} rx={11} ry={11 * bl} fill={c} /><ellipse cx={25} cy={-8} rx={11} ry={11 * bl} fill={c} />
    <path d="M-24,26 h48" stroke={c} strokeWidth={3.2} strokeLinecap="round" />
    <path d="M-64,0 h-14 M64,0 h14" stroke={c} strokeWidth={3.2} strokeLinecap="round" />
  </g>;
};
/** pause glyph ⏸ inside a ring */
export const PauseG: React.FC<{ x: number; y: number; s?: number; c?: string; k?: number; t: number }> = ({ x, y, s = 1, c = GOLD, k = 1, t }) => k <= 0 ? null :
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={c01(k)}>
    <circle r={110} fill="rgba(4,9,13,0.78)" stroke={c} strokeWidth={5} /><circle r={130 + 6 * Math.sin(t * 3)} fill="none" stroke={c} strokeOpacity={0.25} strokeWidth={3} strokeDasharray="6 10" />
    <rect x={-42} y={-52} width={28} height={104} rx={8} fill={c} /><rect x={14} y={-52} width={28} height={104} rx={8} fill={c} />
  </g>;
/** monogram "IA" ring (the creator; no photo) */
export const IA: React.FC<{ x: number; y: number; t: number; k: number; r?: number }> = ({ x, y, t, k, r = 56 }) => k <= 0 ? null :
  <g opacity={c01(k)} transform={`translate(${x},${y}) scale(${0.8 + 0.2 * k})`}>
    <circle r={r} fill="rgba(4,9,13,0.7)" stroke={GOLD} strokeWidth={3} /><TickRing x={0} y={0} r={r + 10} t={t} n={40} major={5} c={GOLD} o={0.5} spin={12} />
    <text y={r * 0.33} textAnchor="middle" fontFamily={display} fontSize={r * 0.9} fill="#fff" letterSpacing="0.04em">IA</text>
  </g>;
/** sealed result card ("?" on a closed envelope). open 0..1 lifts the flap. */
export const Envelope: React.FC<{ x: number; y: number; t: number; e: number; q: number; open?: number; s?: number }> = ({ x, y, t, e, q, open = 0, s = 1 }) => {
  if (e <= 0) return null; const w = 380, h = 250; const fy = lerp(h * 0.55, -h * 0.55, open);
  return <g opacity={c01(e)} transform={`translate(${x},${y + 5 * Math.sin(t * 1.8)}) scale(${s * (0.8 + 0.2 * e)})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill="rgba(4,9,13,0.82)" stroke="#fff" strokeWidth={3} />
    <rect x={-w / 2 - 12} y={-h / 2 - 12} width={w + 24} height={h + 24} rx={26} fill="none" stroke={GOLD} strokeOpacity={0.25 + 0.15 * Math.sin(t * 3)} strokeWidth={2} strokeDasharray="10 9" strokeDashoffset={-t * 14} />
    <path d={`M${-w / 2},${-h / 2} L0,${-h / 2 + fy} L${w / 2},${-h / 2}`} fill="none" stroke="#fff" strokeWidth={3} strokeLinejoin="round" />
    <g opacity={c01(q) * (1 - open)} transform={`translate(0,${h * 0.18}) scale(${0.7 + 0.3 * c01(q)})`}><text y={40} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={130} fill={C.peach}>?</text></g>
  </g>;
};
const Lane: React.FC<{ y: number; e: number; c?: string }> = ({ y, e, c = W(0.5) }) => <g>{dr(`M520,${y} L1500,${y}`, e, c, 2.4)}</g>;

// ═════════ a · two bots, same entry idea, same market, same period.  b = {bots, entry, market, period}
export const Lanes08: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const nx = 330, ny = 470; const Y1 = 330, Y2 = 610; const le = EZ(rp(t, b.entry - 0.1, 0.7)); const me = rp(t, b.market - 0.1, 0.9, EIO); const pe = EZ(rp(t, b.period - 0.1, 0.5));
  return <F t={t} seed={83}>
    <g opacity={rp(t, 0, 0.3)}><TickRing x={nx} y={ny} r={70} t={t} n={48} major={6} c={GOLD} o={0.6} spin={14} />
      <circle cx={nx} cy={ny} r={34 + 3 * Math.sin(t * 4)} fill={GOLD} fillOpacity={0.25} stroke={GOLD} strokeWidth={3} />
      <path d={`M${nx - 10},${ny + 14} h20 M${nx - 7},${ny + 22} h14`} stroke={GOLD} strokeWidth={3} strokeLinecap="round" /><circle cx={nx} cy={ny - 6} r={13} fill="none" stroke={GOLD} strokeWidth={3} /></g>
    {burst(t, b.entry, nx, ny, GOLD, 200, 2)}
    {[Y1, Y2].map((y, i) => <g key={i}>
      {dr(`M${nx + 40},${ny} C${nx + 120},${ny} ${nx + 110},${y} 520,${y}`, le, GOLD, 3)}
      <Lane y={y} e={le} c={W(0.45)} />
      <g opacity={me}><rect x={600} y={y - 80} width={820} height={56} rx={28} fill="none" stroke={W(0.45)} strokeWidth={2} strokeDasharray="8 8" strokeDashoffset={-t * 14} /><Lb x={1010} y={y - 41} s="EURUSD" size={30} c={W(0.75)} /></g>
      <Flow t={t} x0={nx + 60} y0={y} x1={1500} y1={y} n={10} c={GOLD} o={0.45 * le} sp={0.22} />
    </g>)}
    <Bot x={1640} y={Y1} t={t} e={EZ(rp(t, 0.02, 0.4))} />
    <Bot x={1640} y={Y2} t={t} e={EZ(rp(t, b.bots - 0.05, 0.4))} />
    <PIn t={t} at={b.entry} x={nx} y={600} s="same entry" bg={GOLD} size={38} />
    <PIn t={t} at={b.market} x={1010} y={200} s="same market" size={38} />
    <g opacity={pe}><line x1={560} x2={lerp(560, 1460, pe)} y1={780} y2={780} stroke={TEAL} strokeWidth={6} strokeLinecap="round" />
      <path d="M560,760 v40 M1460,760 v40" stroke={TEAL} strokeWidth={4} opacity={pe} /><line x1={560} x2={1460} y1={780} y2={780} stroke={TEAL} strokeOpacity={0.15} strokeWidth={22} />
      {[Y1, Y2].map((y) => <line key={y} x1={1010} x2={1010} y1={y + 40} y2={760} stroke={TEAL} strokeOpacity={0.35} strokeWidth={2} strokeDasharray="5 8" strokeDashoffset={-t * 12} />)}</g>
    <PIn t={t} at={b.period} x={1010} y={860} s="same period" bg={TEAL} size={38} />
    {burst(t, b.period, 1010, 780, TEAL, 260, 2)}
  </F>;
};

// ═════════ b-c · classic settings card (SRC.classic) + repeating fire.  b = {classic, one, stop, hundred, target, thousand, up, five, fires, cond, tru}
export const Classic08: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cx0 = 640, cx1 = 1430, Y = [270, 400, 530, 660]; const card = EZ(rp(t, 0.05, 0.5)); const K = SRC.classic;
  const sl = count(t, b.stop, Math.max(0.3, b.hundred - b.stop), K.sl); const tp = count(t, b.target, Math.max(0.3, b.thousand - b.target), K.tp);
  const fire = t >= b.fires; const ph = fire ? ((t - b.fires) / 0.55) % 1 : 0; const lamp = t >= b.tru ? 0.6 + 0.4 * Math.sin(t * 9) : 0;
  const slots = (i: number) => fire ? (((t - b.fires) / 0.55) % 6 > i ? 1 : 0.25) : EZ(rp(t, b.up + (i * (b.five - b.up)) / 4, 0.18));
  return <F t={t} seed={85}>
    <Bot x={300} y={430} t={t} c={C.peach} e={EZ(rp(t, 0.02, 0.45))} />
    <PIn t={t} at={0.1} x={300} y={300} s="bot one" size={34} />
    <PIn t={t} at={b.classic} x={300} y={590} s="classic" bg={C.peach} size={44} />
    <g opacity={card} transform={`translate(0,${(1 - card) * 30})`}>
      <rect x={cx0} y={190} width={cx1 - cx0} height={560} rx={26} fill="rgba(4,9,13,0.62)" stroke={W(0.5)} strokeWidth={2.4} />
      <rect x={cx0 - 10} y={180} width={cx1 - cx0 + 20} height={580} rx={32} fill="none" stroke={C.peach} strokeOpacity={0.3} strokeWidth={2} strokeDasharray="12 10" strokeDashoffset={-t * 16} />
      {Y.slice(1).map((y) => <line key={y} x1={cx0 + 30} x2={cx1 - 30} y1={y - 66} y2={y - 66} stroke={W(0.12)} strokeWidth={1.4} />)}
      {["lot", "stop", "target", "max orders"].map((s, i) => <Lb key={s} x={cx0 + 44} y={Y[i] + 12} s={s} size={36} c={W(0.72)} a="start" />)}
    </g>
    {ray(t, b.one, cx1 - 110, Y[0], "#fff", 110)}{ray(t, b.hundred, cx1 - 170, Y[1], C.peach, 180)}{ray(t, b.thousand, cx1 - 190, Y[2], POS, 200)}{ray(t, b.five, cx1 - 70, Y[3], "#fff", 80)}
    <Pop t={t} at={b.one} x={cx1 - 120} y={Y[0]}><Big x={cx1 - 44} y={Y[0] + 26} s={K.lot.toFixed(1)} size={78} c="#fff" a="end" /></Pop>
    {t >= b.stop - 0.05 && <Big x={cx1 - 44} y={Y[1] + 26} s={`${fmtN(sl)} pts`} size={78} c={C.peach} a="end" />}
    {t >= b.target - 0.05 && <Big x={cx1 - 44} y={Y[2] + 26} s={`${fmtN(tp)} pts`} size={78} c={POS} a="end" />}
    {Array.from({ length: K.maxOrders }, (_, i) => { const k = slots(i); return <rect key={i} x={cx0 + 290 + i * 62} y={Y[3] - 22} width={44} height={44} rx={9} fill={C.peach} fillOpacity={0.3 * k} stroke={C.peach} strokeWidth={2.6} opacity={t >= b.up - 0.1 ? 0.35 + 0.65 * k : 0} />; })}
    <Pop t={t} at={b.five} x={cx1 - 80} y={Y[3]}><Big x={cx1 - 44} y={Y[3] + 26} s={`${K.maxOrders}`} size={78} c="#fff" a="end" /></Pop>
    {/* repeating fire: condition lamp -> pulses into the order slots, again and again */}
    <g opacity={rp(t, b.fires - 0.2, 0.4)}>
      <circle cx={1650} cy={330} r={46} fill={GOLD} fillOpacity={0.15 + 0.5 * lamp} stroke={GOLD} strokeWidth={3} />
      <circle cx={1650} cy={330} r={66 + 8 * Math.sin(t * 6)} fill="none" stroke={GOLD} strokeOpacity={0.3} strokeWidth={2} />
      {fire && [0, 1, 2].map((j) => { const u = (ph + j / 3) % 1; return <path key={j} d={`M${lerp(1600, 1460, u)},${lerp(390, 640, u) - 14} l18,14 l-18,14`} fill="none" stroke={C.peach} strokeWidth={4} strokeLinecap="round" opacity={1 - u} />; })}
    </g>
    <PIn t={t} at={b.fires} x={1650} y={200} s="fires every time" bg={C.peach} size={34} />
    <PIn t={t} at={b.cond} x={1650} y={460} s="condition true" bg={GOLD} size={32} />
    {t >= b.fires && <Rings x={1650} y={330} t={t} at={b.fires + Math.floor((t - b.fires) / 0.55) * 0.55} c={GOLD} R={120} n={1} />}
  </F>;
};

// ═════════ d-f · bot two: the same idea through the table node; the result stays sealed.  b = {sends, idea, ql, agent, ign, know, out, honest}
export const QLane08: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const P0 = [270, 440], P1 = [820, 440], P2 = [1440, 440];
  const go = rp(t, b.sends, Math.max(0.3, b.ql - b.sends), EIO); const lit = EZ(rp(t, b.ql - 0.1, 0.4)); const out = rp(t, b.agent, 0.8, EIO);
  const q = EZ(rp(t, b.know - 0.1, 0.4));
  return <F t={t} seed={87}>
    <Bot x={P0[0]} y={P0[1]} t={t} c={POS} e={EZ(rp(t, 0.02, 0.4))} />
    <PIn t={t} at={0.15} x={P0[0]} y={600} s="bot two" bg={POS} size={40} />
    {dr(`M${P0[0] + 90},${P0[1]} L${P1[0] - 150},${P1[1]}`, rp(t, 0.1, 0.6), W(0.5), 2.6)}
    <circle cx={lerp(P0[0] + 90, P1[0] - 150, go)} cy={P0[1]} r={16 + 3 * Math.sin(t * 6)} fill={GOLD} opacity={rp(t, b.sends - 0.1, 0.2) * (1 - rp(t, b.ql + 0.3, 0.3))} />
    <PIn t={t} at={b.idea} x={500} y={360} s="same idea" bg={GOLD} size={34} />
    {/* the table node */}
    <g opacity={rp(t, 0.05, 0.4)}>
      <TickRing x={P1[0]} y={P1[1]} r={190} t={t} n={72} major={6} c={lit > 0 ? POS : W(0.5)} o={0.4 + 0.4 * lit} spin={8} />
      <QTable t={t} x={P1[0] - 110} y={P1[1] - 120} w={220} h={240} rows={16} headers={false} e={1.1} hl={8} hlE={lit * (0.6 + 0.4 * Math.sin(t * 4))} hlCol={GOLD} />
    </g>
    {burst(t, b.ql, P1[0], P1[1], POS, 280, 3)}
    <PIn t={t} at={b.ql} x={P1[0]} y={700} s="Q-learning agent" bg={POS} size={40} />
    {dr(`M${P1[0] + 200},${P1[1]} L${P2[0] - 210},${P2[1]}`, out, POS, 3)}
    <Flow t={t} x0={P1[0] + 200} y0={P1[1]} x1={P2[0] - 210} y1={P2[1]} n={6} c={POS} o={0.5 * out} sp={0.35} />
    <IA x={1110} y={190} t={t} k={EZ(rp(t, b.ign - 0.1, 0.4))} />
    <PIn t={t} at={b.ign} x={1110} y={290} s="Ignacio" size={32} />
    <g transform={`translate(${shake(t, b.out, 8)},0)`}><Envelope x={P2[0]} y={P2[1]} t={t} e={EZ(rp(t, b.agent + 0.3, 0.5))} q={q} /></g>
    {burst(t, b.know, P2[0], P2[1], C.peach, 260, 3)}
    <PIn t={t} at={b.out} x={P2[0]} y={630} s="sealed" size={34} />
    <PIn t={t} at={b.honest} x={P2[0]} y={730} s="honest" bg={GOLD} size={46} />
    {burst(t, b.honest, P2[0], 730, GOLD, 180, 2)}
  </F>;
};

// ═════════ g-h · his setup chips around the sealed card.  b = {hour, candles, ten, dollar, from, first, jan, y25}
export const Setup08: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const dep = count(t, b.ten, Math.max(0.3, b.dollar - b.ten), SRC.test.deposit); const per = EZ(rp(t, b.from - 0.1, 0.6));
  return <F t={t} seed={89}>
    <Envelope x={960} y={430} t={t} e={1} q={1} />
    <Lb x={960} y={610} s="sealed" size={30} c={W(0.5)} />
    <PIn t={t} at={0.05} x={440} y={250} s="EURUSD" size={50} />
    <PIn t={t} at={b.hour} x={680} y={250} s="H1" bg={TEAL} size={50} />
    {burst(t, b.hour, 680, 250, TEAL, 140, 2)}
    {/* one-hour candles glyph */}
    <g opacity={rp(t, b.candles - 0.1, 0.3)}>{[0, 1, 2, 3].map((i) => { const up = i % 2 === 0; const x = 400 + i * 70; const h = 60 + 20 * Math.sin(i * 1.7 + t * 1.5); const y0 = 400 - h / 2;
      return <g key={i}><line x1={x} x2={x} y1={y0 - 18} y2={y0 + h + 18} stroke={up ? POS : C.peach} strokeWidth={2} /><rect x={x - 16} y={y0} width={32} height={h} rx={4} fill={up ? POS : C.peach} fillOpacity={0.25} stroke={up ? POS : C.peach} strokeWidth={2.4} /></g>; })}</g>
    {ray(t, b.dollar, 1450, 260, "#fff", 260)}
    {t >= b.ten - 0.05 && <Big x={1450} y={300} s={`$${fmtN(dep)}`} size={120} c="#fff" />}
    {t < b.ten - 0.05 && <rect x={1250} y={200} width={400} height={120} rx={18} fill="none" stroke={W(0.25)} strokeWidth={2} strokeDasharray="8 8" strokeDashoffset={-t * 12} />}
    <g opacity={rp(t, b.dollar, 0.3)}><Lb x={1450} y={370} s="account" size={34} c={W(0.7)} /></g>
    {/* the period: a bar that starts on 1 Jan 2025 and runs on (end date not spoken) */}
    <g opacity={per}><line x1={560} x2={lerp(560, 1660, per)} y1={800} y2={800} stroke={TEAL} strokeWidth={5} strokeLinecap="round" />
      <line x1={560} x2={1660} y1={800} y2={800} stroke={TEAL} strokeOpacity={0.12} strokeWidth={20} />
      <path d="M560,775 v50" stroke={TEAL} strokeWidth={5} /><circle cx={lerp(560, 1660, (t * 0.25) % 1)} cy={800} r={7} fill={TEAL} /></g>
    <PIn t={t} at={b.jan} x={720} y={720} s="1 Jan" bg={TEAL} size={46} />
    <PIn t={t} at={b.y25} x={930} y={720} s="2025" bg={TEAL} size={46} />
    {burst(t, b.y25, 930, 720, TEAL, 160, 2)}
    <g opacity={0.55 * rp(t, b.y25 + 0.2, 0.4)}><Lb x={1660} y={870} s={`${fmtN(SRC.test.bars)} bars`} size={30} c={W(0.8)} a="end" /></g>
    {dr("M140,430 L770,430", rp(t, 0, 0.6), W(0.25), 2)}{dr("M1150,430 L1240,430", rp(t, 0, 0.6), W(0.25), 2)}
  </F>;
};

// ═════════ i-m · THE RESULT (his backtest). Envelope opens; two counters; three metric pairs; Sharpe flagged.
// b = {minus, pc1, ql, plus, pc2, pf, pf1, pf2, dd, dd1, dd2, sh, sh2, flags, susp}
export const Result08: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const R = SRC.res; const LX = 520, RX = 1400; const open = EIO(rp(t, 0, 0.5)); const cardE = EZ(rp(t, 0.25, 0.55));
  const vC = count(t, b.minus, Math.max(0.3, b.pc1 - b.minus), R.classic.pct); const vQ = count(t, b.plus, Math.max(0.3, b.pc2 - b.plus), R.agent.pct);
  const qOn = rp(t, b.ql - 0.1, 0.3); const rows = [540, 640, 740];
  const Row: React.FC<{ y: number; at: number; lab: string; l: string; r: string; la: number; ra: number; lc?: string; rc?: string }> = ({ y, at, lab, l, r, la, ra, lc = C.peach, rc = POS }) => <g>
    <g opacity={rp(t, at - 0.1, 0.3)}><Lb x={960} y={y + 11} s={lab} size={34} c={W(0.78)} />
      <line x1={LX + 110} x2={840} y1={y} y2={y} stroke={W(0.2)} strokeWidth={1.6} strokeDasharray="4 8" strokeDashoffset={-t * 10} />
      <line x1={1080} x2={RX - 110} y1={y} y2={y} stroke={W(0.2)} strokeWidth={1.6} strokeDasharray="4 8" strokeDashoffset={t * 10} />
      {t < la && <rect x={LX - 80} y={y - 34} width={160} height={68} rx={34} fill="none" stroke={W(0.3)} strokeWidth={2} strokeDasharray="6 6" />}
      {t < ra && <rect x={RX - 80} y={y - 34} width={160} height={68} rx={34} fill="none" stroke={W(0.3)} strokeWidth={2} strokeDasharray="6 6" />}</g>
    {ray(t, la, LX, y, lc, 100)}{ray(t, ra, RX, y, rc, 100)}
    <Pop t={t} at={la} x={LX} y={y}><Pill x={LX} y={y + 6} s={l} bg={lc} size={44} /></Pop>
    <Pop t={t} at={ra} x={RX} y={y}><Pill x={RX} y={y + 6} s={r} bg={rc} size={44} /></Pop>
  </g>;
  return <F t={t} seed={91}>
    {/* envelope opens (hand-off from the sealed card) */}
    {open < 1 && <g opacity={1 - open}><Envelope x={960} y={330} t={t} e={1} q={1} open={open} /></g>}
    <Pill x={960} y={96} s="his backtest · EURUSD H1" size={30} o={rp(t, 0.05, 0.3)} />
    {/* the two cards slide out of the envelope */}
    {[0, 1].map((i) => { const X = i ? RX : LX; const col = i ? POS : C.peach; const x = lerp(960, X, cardE);
      return <g key={i} opacity={cardE * (i ? 0.45 + 0.55 * qOn : 1)}>
        <rect x={x - 370} y={150} width={740} height={330} rx={26} fill="rgba(4,9,13,0.6)" stroke={col} strokeOpacity={0.6} strokeWidth={2.4} />
        <rect x={x - 380} y={140} width={760} height={350} rx={32} fill="none" stroke={col} strokeOpacity={0.22} strokeWidth={2} strokeDasharray="12 10" strokeDashoffset={(i ? 1 : -1) * t * 16} />
      </g>; })}
    <g opacity={cardE}><Pill x={LX} y={200} s="classic" bg={C.peach} size={36} /></g>
    <g opacity={cardE * (0.35 + 0.65 * qOn)}><Pill x={RX} y={200} s="Q-learning" bg={POS} size={36} /></g>
    {/* counters */}
    {ray(t, b.pc1, LX, 330, NEG, 290)}
    {t >= b.pc2 && <Rays x={RX} y={330} t={t} at={b.pc2} c={POS} n={22} r0={290} r1={140} />}
    {t < b.minus - 0.1 && <rect x={LX - 260} y={270} width={520} height={130} rx={20} fill="none" stroke={W(0.3)} strokeWidth={2} strokeDasharray="10 8" strokeDashoffset={-t * 14} opacity={cardE} />}
    {t >= b.minus - 0.1 && <g transform={`translate(${shake(t, b.pc1, 10)},0)`}><Big x={LX} y={385} s={pct(vC, 2, true)} size={150} c={NEG} /></g>}
    {t < b.plus - 0.1 && <rect x={RX - 260} y={270} width={520} height={130} rx={20} fill="none" stroke={W(0.3)} strokeWidth={2} strokeDasharray="10 8" strokeDashoffset={-t * 14} opacity={cardE} />}
    {t >= b.plus - 0.1 && <Big x={RX} y={385} s={pct(vQ, 2, true)} size={150} c={POS} />}
    <g opacity={0.7 * rp(t, b.pc1 + 0.3, 0.4)}><Lb x={LX} y={448} s={usd2(R.classic.net)} size={38} c={NEG} /></g>
    <g opacity={0.7 * rp(t, b.pc2 + 0.3, 0.4)}><Lb x={RX} y={448} s={usd2(R.agent.net, true)} size={38} c={POS} /></g>
    {/* metric pairs */}
    <Row y={rows[0]} at={b.pf} lab="profit factor" l={num2(R.classic.pf)} r={num2(R.agent.pf)} la={b.pf1} ra={b.pf2} />
    <Row y={rows[1]} at={b.dd} lab="max drawdown" l={`${num2(R.classic.dd)}%`} r={`${num2(R.agent.dd)}%`} la={b.dd1} ra={b.dd2} />
    <Row y={rows[2]} at={b.sh} lab="Sharpe" l={num2(R.classic.sharpe)} r={num2(R.agent.sharpe)} la={b.sh + 0.35} ra={b.sh2} lc={NEG} rc="#fff" />
    {/* Sharpe 3.31 flagged by his own tool: no celebration, a peach flag */}
    {t >= b.flags - 0.1 && <g opacity={rp(t, b.flags - 0.1, 0.3)}>
      <rect x={RX - 100} y={rows[2] - 44} width={200} height={100} rx={46} fill="none" stroke={C.peach} strokeWidth={3} strokeDasharray="8 7" strokeDashoffset={-t * 14} />
      <g transform={`translate(${RX + 150},${rows[2] - 40}) rotate(${4 * Math.sin(t * 5)})`}><line x1={0} y1={0} x2={0} y2={80} stroke={C.peach} strokeWidth={4} strokeLinecap="round" /><path d="M0,0 L54,14 L0,30 Z" fill={C.peach} /></g></g>}
    <PIn t={t} at={b.susp} x={RX} y={846} s="his tool: suspicious" bg={C.peach} size={34} />
    {ray(t, b.susp, RX, 846, C.peach, 180)}
  </F>;
};

// ═════════ n-o · caveats DRAWN as chips; a magnifier sweeps over them.  b = {cav, plat, pair, period, run, spread, comm, slip}
export const Caveats08: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const R = SRC.res; const row1 = 440, row2 = 610;
  const chips: { s: string; x: number; y: number; at: number; bg?: string }[] = [
    { s: "his platform", x: 400, y: row1, at: b.plat }, { s: "one pair", x: 790, y: row1, at: b.pair }, { s: "one period", x: 1150, y: row1, at: b.period }, { s: "one run", x: 1510, y: row1, at: b.run },
    { s: "spread 0", x: 560, y: row2, at: b.spread, bg: C.peach }, { s: "commission 0", x: 960, y: row2, at: b.comm, bg: C.peach }, { s: "slippage 0", x: 1370, y: row2, at: b.slip, bg: C.peach },
  ];
  let fx = 960, fy = 330; chips.forEach((c) => { if (t >= c.at - 0.1) { fx = c.x; fy = c.y; } });
  // magnifier glides toward the latest chip
  const prev = chips.filter((c) => t >= c.at - 0.1); const cur = prev[prev.length - 1]; const pv = prev[prev.length - 2];
  const g = cur ? EZ(rp(t, cur.at - 0.1, 0.4)) : 0; const mx = cur ? lerp(pv ? pv.x : 960, fx, g) : 960, my = cur ? lerp(pv ? pv.y : 330, fy, g) : 330;
  return <F t={t} seed={93}>
    <Pill x={960} y={96} s="his backtest · EURUSD H1" size={30} />
    <g opacity={0.6}><Big x={640} y={225} s={pct(R.classic.pct, 2, true)} size={80} c={NEG} /><Big x={1280} y={225} s={pct(R.agent.pct, 2, true)} size={80} c={POS} /></g>
    <Pill x={960} y={325} s={`Sharpe ${num2(R.agent.sharpe)} · his tool: suspicious`} bg={C.peach} size={32} />
    <PIn t={t} at={b.cav} x={960} y={840} s="caveats" size={50} />
    {burst(t, b.cav, 960, 840, "#fff", 220, 2)}
    {chips.map((c) => <React.Fragment key={c.s}>{burst(t, c.at, c.x, c.y, c.bg ?? "#fff", 160, 2)}<Pop t={t} at={c.at} x={c.x} y={c.y}><Pill x={c.x} y={c.y + 8} s={c.s} bg={c.bg} size={42} /></Pop></React.Fragment>)}
    {t >= b.spread - 0.1 && <g opacity={rp(t, b.spread - 0.1, 0.3)}>{dr("M380,668 H1550", rp(t, b.spread, Math.max(0.3, b.slip - b.spread + 0.3)), C.peach, 2)}</g>}
    {/* magnifier */}
    {cur && <g opacity={rp(t, b.plat - 0.2, 0.3)} transform={`translate(${mx},${my + 92})`}>
      <circle r={44 + 2 * Math.sin(t * 4)} fill={W(0.05)} stroke="#fff" strokeWidth={3.4} /><circle r={52} fill="none" stroke="#fff" strokeOpacity={0.15} strokeWidth={8} />
      <line x1={32} y1={32} x2={66} y2={66} stroke="#fff" strokeWidth={8} strokeLinecap="round" /></g>}
  </F>;
};

// ═════════ p · demonstration, not proof; a balance with an empty dotted "guarantee" pan.  b = {demo, not, proof, words, adv, guar}
export const Balance08: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const px = 960, py = 430, L = 440; const tilt = 9 * EZ(rp(t, b.adv - 0.1, 0.8)) + 0.8 * Math.sin(t * 1.6); const a = (tilt * Math.PI) / 180;
  const lx = px - L * Math.cos(a), ly = py + L * Math.sin(a), rx = px + L * Math.cos(a), ry = py - L * Math.sin(a); const be = EZ(rp(t, 0.05, 0.6));
  return <F t={t} seed={95}>
    <PIn t={t} at={b.demo} x={720} y={150} s="demonstration" size={50} />
    <PIn t={t} at={b.proof} x={1220} y={150} s="proof" size={50} o={0.6} />
    <Strike x0={1120} y0={150} x1={1320} y1={135} e={rp(t, b.proof + 0.1, 0.3)} c={C.peach} sw={7} />
    {burst(t, b.demo, 720, 150, "#fff", 200, 2)}
    <PIn t={t} at={b.words} x={1600} y={260} s="his words" size={30} />
    <g opacity={be}>
      <path d={`M${px},${py} L${px - 60},${py + 380} H${px + 60} Z`} fill="none" stroke={W(0.55)} strokeWidth={2.6} strokeLinejoin="round" />
      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#fff" strokeWidth={5} strokeLinecap="round" /><circle cx={px} cy={py} r={14} fill={GOLD} />
      {[[lx, ly], [rx, ry]].map(([x, y], i) => <g key={i}><line x1={x} y1={y} x2={x - 90} y2={y + 150} stroke={W(0.5)} strokeWidth={2} /><line x1={x} y1={y} x2={x + 90} y2={y + 150} stroke={W(0.5)} strokeWidth={2} />
        <path d={`M${x - 120},${y + 150} Q${x},${y + 215} ${x + 120},${y + 150} Z`} fill={i ? "none" : "rgba(166,235,197,0.12)"} stroke={i ? W(0.5) : POS} strokeWidth={3} strokeDasharray={i ? "6 8" : undefined} strokeDashoffset={-t * 12} /></g>)}
    </g>
    {/* left pan: the table (advantage) */}
    <g opacity={rp(t, b.adv - 0.2, 0.4)} transform={`translate(0,${(1 - EZ(rp(t, b.adv - 0.2, 0.5))) * -120})`}>
      <rect x={lx - 78} y={ly + 50} width={156} height={102} rx={8} fill="rgba(166,235,197,0.08)" stroke={POS} strokeWidth={2.4} /><QTable t={t} x={lx - 70} y={ly + 58} w={140} h={86} rows={8} headers={false} e={1.1} scan={false} /></g>
    <PIn t={t} at={b.adv} x={lx} y={ly + 270} s="structural advantage" bg={POS} size={38} />
    {burst(t, b.adv, lx, ly + 150, POS, 200, 2)}
    {/* right pan: dotted, empty */}
    <g opacity={rp(t, b.guar - 0.15, 0.3)}><circle cx={rx} cy={ry + 110} r={40 + 4 * Math.sin(t * 3)} fill="none" stroke={W(0.45)} strokeWidth={2.4} strokeDasharray="5 7" strokeDashoffset={-t * 14} /></g>
    <PIn t={t} at={b.guar} x={rx} y={ry + 270} s="no guarantee" size={38} />
  </F>;
};

// ═════════ q · "how does a table of 400 numbers learn?"  b = {table, four, hundred, numbers, learn}
export const Q400_08: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const v = count(t, b.four, Math.max(0.2, b.hundred - b.four), SRC.table.cells);
  return <F t={t} seed={97}>
    <g transform={`translate(470,480) scale(${1 + 0.012 * Math.sin(t * 2.4)}) translate(-470,-480)`}>
      <QTable t={t} x={260} y={190} w={420} h={600} rows={100} headers={false} e={1.1 * rp(t, 0, 0.6) + 0.0} />
      <rect x={240} y={170} width={460} height={640} rx={18} fill="none" stroke={W(0.25)} strokeWidth={2} strokeDasharray="10 10" strokeDashoffset={-t * 14} />
    </g>
    <PIn t={t} at={b.table} x={470} y={860} s="100 × 4" size={40} />
    {ray(t, b.hundred, 1060, 460, "#fff", 210)}
    {t >= b.four - 0.05 && <g transform={`translate(1060,470) scale(${t >= b.hundred ? 0.92 + 0.08 * slam(t, b.hundred) : 1}) translate(-1060,-470)`}><Big x={1060} y={530} s={fmtN(v)} size={200} c="#fff" /></g>}
    {t < b.four - 0.05 && <rect x={880} y={380} width={360} height={170} rx={20} fill="none" stroke={W(0.3)} strokeWidth={2} strokeDasharray="10 8" strokeDashoffset={-t * 14} />}
    {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2 + t * 0.6; return <circle key={i} cx={1060 + Math.cos(a) * 260} cy={460 + Math.sin(a) * 170} r={4} fill="#fff" opacity={0.4 * rp(t, b.four, 0.4)} />; })}
    <PIn t={t} at={b.numbers} x={1060} y={680} s="numbers" size={40} />
    <QMark t={t} fs={false} at={Math.max(0.05, b.learn - 0.3)} x={1580} y={460} size={300} />
    {burst(t, b.learn, 1580, 460, C.peach, 300, 3)}
  </F>;
};

// ═════════ r2-s · rules ring around the table; three seals; experience fills (neutral).  b = {cell, graded, rules, human, good, risk, stop, exp, fills, rules2, honest}
export const Rules08: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cx = 960, cy = 470, RR = 330; const tx = 790, ty = 280, tw = 340, th = 380, rows = 38;
  const ring = EZ(rp(t, b.rules - 0.1, 0.7)); const fill = rp(t, b.fills - 0.2, Math.max(0.4, b.cells2 - b.fills + 0.6), EIO); const hon = EZ(rp(t, b.honest - 0.1, 0.4));
  const seals = [{ at: b.good, a: Math.PI, c: POS, lab: "what counts as good" }, { at: b.risk, a: 0, c: GOLD, lab: "how much to risk" }, { at: b.stop, a: Math.PI / 2, c: C.peach, lab: "when to stop" }];
  const gy = ty + ((t * 0.5) % 1) * th;
  return <F t={t} seed={99}>
    <QTable t={t} x={tx} y={ty} w={tw} h={th} rows={rows} headers={false} e={1.1 * rp(t, 0, 0.5)} hl={7} hlE={0.9 * (1 - rp(t, b.graded + 0.6, 0.4)) * rp(t, b.cell - 0.1, 0.3)} hlCol="#fff" />
    {/* experience fills the cells: uniform neutral wash rising row by row (no values) */}
    {fill > 0 && <rect x={tx} y={ty + th * (1 - fill)} width={tw} height={th * fill} rx={6} fill="#fff" fillOpacity={0.07 + 0.02 * Math.sin(t * 3)} />}
    {/* grader sweep */}
    <g opacity={rp(t, b.graded - 0.1, 0.3) * (1 - rp(t, b.exp, 0.4))}><line x1={tx - 16} x2={tx + tw + 16} y1={gy} y2={gy} stroke={GOLD} strokeWidth={3} /><line x1={tx - 16} x2={tx + tw + 16} y1={gy} y2={gy} stroke={GOLD} strokeOpacity={0.15} strokeWidth={16} /></g>
    <PIn t={t} at={b.graded} x={tx + tw + 110} y={ty - 20} s="graded" bg={GOLD} size={34} />
    {/* the rules ring */}
    <g opacity={ring}><TickRing x={cx} y={cy} r={RR} t={t} n={120} major={10} c={W(0.6)} o={0.7} e={ring} spin={hon > 0 ? 10 : 4} />
      <circle cx={cx} cy={cy} r={RR - 24} fill="none" stroke={W(0.15)} strokeWidth={1.4} strokeDasharray="3 9" strokeDashoffset={t * 10} /></g>
    {hon > 0 && <circle cx={cx} cy={cy} r={lerp(RR + 40, RR, hon)} fill="none" stroke={POS} strokeWidth={4} opacity={hon} />}
    <PIn t={t} at={b.human} x={960} y={92} s="rules a human wrote" size={38} />
    {seals.map((s, i) => { const x = cx + Math.cos(s.a) * RR, y = cy + Math.sin(s.a) * RR; const k = sp(t, s.at); const e = rp(t, s.at - 0.05, 0.2);
      return <g key={i}>{k > 0 && <g opacity={e} transform={`translate(${x},${y}) scale(${k}) rotate(${-6 + 6 * c01((t - s.at) / 0.4)})`}>
        <circle r={62} fill="rgba(4,9,13,0.9)" stroke={s.c} strokeWidth={5} /><circle r={48} fill="none" stroke={s.c} strokeWidth={2} strokeDasharray="4 6" />
        {i === 0 && <path d="M-20,2 L-6,16 L22,-14" fill="none" stroke={s.c} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />}
        {i === 1 && <g><line x1={-24} x2={24} y1={-12} y2={-12} stroke={s.c} strokeWidth={4} /><path d="M-24,-12 l-10,22 h20 z M24,-12 l-10,22 h20 z" fill="none" stroke={s.c} strokeWidth={3} /><line x1={0} x2={0} y1={-24} y2={22} stroke={s.c} strokeWidth={4} /></g>}
        {i === 2 && <g><rect x={-18} y={-20} width={12} height={40} rx={3} fill={s.c} /><rect x={6} y={-20} width={12} height={40} rx={3} fill={s.c} /></g>}
      </g>}{burst(t, s.at, x, y, s.c, 170, 2)}
        <g opacity={e}>{i === 0 && <Lb x={x - 86} y={y + 12} s={s.lab} size={36} c="#fff" a="end" />}{i === 1 && <Lb x={x + 86} y={y + 12} s={s.lab} size={36} c="#fff" a="start" />}{i === 2 && <Lb x={x + 86} y={y + 12} s={s.lab} size={36} c="#fff" a="start" />}</g>
        {hon > 0 && <line x1={x} y1={y} x2={lerp(x, cx, 0.42)} y2={lerp(y, cy, 0.42)} stroke={s.c} strokeWidth={2.4} strokeDasharray="6 7" strokeDashoffset={-t * 16} opacity={hon} />}</g>; })}
    <PIn t={t} at={b.exp} x={500} y={780} s="experience fills" size={38} />
    <PIn t={t} at={b.honest} x={1440} y={780} s="honest" bg={POS} size={44} />
  </F>;
};

// ═════════ t · the table opens on a hinge; a magnifier reads it.  b = {open, read}
export const Open08: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const tx = 760, ty = 250, tw = 400, th = 440; const op = EIO(rp(t, b.open - 0.1, 0.6)); const lid = lerp(1, -0.18, op); const mg = EZ(rp(t, b.read - 0.15, 0.5));
  const my = lerp(ty + 120, ty + 250, (Math.sin(t * 1.6) + 1) / 2);
  return <F t={t} seed={101}>
    <QTable t={t} x={tx} y={ty} w={tw} h={th} rows={40} headers={false} e={1.1} />
    <g transform={`translate(${tx},0) scale(${lid},1) translate(${-tx},0)`}>
      <rect x={tx} y={ty - 6} width={tw} height={th + 12} rx={12} fill="rgba(10,16,22,0.96)" stroke="#fff" strokeWidth={3} />
      <circle cx={tx + tw - 40} cy={ty + th / 2} r={10} fill={GOLD} />
    </g>
    <line x1={tx} x2={tx} y1={ty - 6} y2={ty + th + 6} stroke={GOLD} strokeWidth={6} strokeLinecap="round" />
    {burst(t, b.open, tx + tw / 2, ty + th / 2, GOLD, 300, 2)}
    <g opacity={mg} transform={`translate(${tx + tw / 2 + 60},${my})`}>
      <circle r={110} fill={W(0.04)} stroke="#fff" strokeWidth={4} /><circle r={124} fill="none" stroke="#fff" strokeOpacity={0.15} strokeWidth={12} />
      <line x1={80} y1={80} x2={160} y2={160} stroke="#fff" strokeWidth={11} strokeLinecap="round" /></g>
    <PIn t={t} at={b.open} x={430} y={460} s="open it" bg={GOLD} size={48} />
    <PIn t={t} at={b.read} x={1530} y={460} s="read it" size={48} />
    <Flow t={t} x0={560} y0={540} x1={tx - 20} y1={540} n={5} c={GOLD} o={0.5 * op} />
  </F>;
};

// ═════════ u · black box (a promise) vs the open table (a receipt).  b = {box, promise, table, receipt}
const Stamp: React.FC<{ t: number; at: number; x: number; y: number; s: string; c: string; rot?: number }> = ({ t, at, x, y, s, c, rot = -8 }) => {
  const k = sp(t, at); if (k <= 0) return null; const w = s.length * 30 + 70;
  return <g opacity={rp(t, at - 0.02, 0.12)} transform={`translate(${x},${y}) rotate(${rot}) scale(${k})`}>
    <rect x={-w / 2} y={-46} width={w} height={92} rx={14} fill="rgba(4,9,13,0.85)" stroke={c} strokeWidth={5} /><rect x={-w / 2 + 9} y={-37} width={w - 18} height={74} rx={9} fill="none" stroke={c} strokeWidth={1.6} />
    <text y={18} textAnchor="middle" fontFamily={display} fontSize={52} fill={c} letterSpacing="0.03em">{s}</text></g>;
};
export const Receipt08: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cx = 560, cy = 450, S = 170; const ce = EZ(rp(t, 0.05, 0.5)); const rot = t * 0.4;
  const iso = (x: number, y: number, z: number) => [cx + (x - y) * Math.cos(Math.PI / 6) * S * Math.cos(rot * 0.2) , cy + (x + y) * 0.5 * S - z * S] as const;
  const P = (pts: (readonly [number, number])[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ") + " Z";
  const top = P([iso(-0.5, -0.5, 0.5), iso(0.5, -0.5, 0.5), iso(0.5, 0.5, 0.5), iso(-0.5, 0.5, 0.5)]);
  const left = P([iso(-0.5, 0.5, 0.5), iso(0.5, 0.5, 0.5), iso(0.5, 0.5, -0.5), iso(-0.5, 0.5, -0.5)]);
  const right = P([iso(0.5, -0.5, 0.5), iso(0.5, 0.5, 0.5), iso(0.5, 0.5, -0.5), iso(0.5, -0.5, -0.5)]);
  const re = EZ(rp(t, b.table - 0.3, 0.5)); const rx = 1360, ry = 260, rw = 380, rh = 420;
  const zig = Array.from({ length: 13 }, (_, i) => `L${(rx - 20 + rw + 40 - i * ((rw + 40) / 12)).toFixed(1)},${(ry + rh + 30 + (i % 2 ? 16 : 0)).toFixed(1)}`).join(" ");
  return <F t={t} seed={103}>
    <g opacity={ce} transform={`translate(0,${4 * Math.sin(t * 1.5)})`}>
      <path d={top} fill="#0B1016" stroke={W(0.75)} strokeWidth={3} strokeLinejoin="round" /><path d={left} fill="#06090D" stroke={W(0.75)} strokeWidth={3} strokeLinejoin="round" /><path d={right} fill="#080C11" stroke={W(0.75)} strokeWidth={3} strokeLinejoin="round" />
      <TickRing x={cx} y={cy} r={260} t={t} n={72} major={6} c={W(0.4)} o={0.5} spin={-6} />
    </g>
    <PIn t={t} at={b.box} x={cx} y={180} s="black box" size={40} />
    {ray(t, b.promise, cx, 760, C.peach, 200)}
    <Stamp t={t} at={b.promise} x={cx} y={760} s="a promise" c={C.peach} />
    <g opacity={0.5 * ce}><Lb x={960} y={470} s="vs" size={44} c={W(0.6)} /></g>
    <g opacity={re} transform={`translate(0,${(1 - re) * 40})`}>
      <path d={`M${rx - 20},${ry - 30} H${rx + rw + 20} V${ry + rh + 30} ${zig} Z`} fill="rgba(255,255,255,0.04)" stroke={W(0.7)} strokeWidth={2.6} strokeLinejoin="round" />
      <QTable t={t} x={rx} y={ry} w={rw} h={rh} rows={34} headers={false} e={1.1} />
    </g>
    <PIn t={t} at={b.table} x={rx + rw / 2} y={180} s="the table" bg={POS} size={40} />
    {ray(t, b.receipt, rx + rw / 2, 760, POS, 200)}
    <Stamp t={t} at={b.receipt} x={rx + rw / 2} y={760} s="a receipt" c={POS} rot={6} />
  </F>;
};

// ═════════ v · "?" becomes "!" over 100 × 4; recap checks of the four skills.  b = {hundred, rows, four, cols, not, magic}
const SKILLS = ["reads the market", "learns", "sizes risk", "stops itself"];
export const Bang08: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const ck = [b.cols + 0.35, b.cols + 0.75, b.not + 0.15, b.not + 0.55];
  return <F t={t} seed={105}>
    <TickRing x={960} y={300} r={230} t={t} n={72} major={6} c={POS} o={0.45} e={rp(t, 0, 0.6, EIO)} spin={9} />
    <QMark t={t} fs={false} at={0} bang={0.12} x={960} y={300} size={300} />
    {t >= 0.12 && <><Rings x={960} y={300} t={t} at={0.12} c={POS} R={380} n={3} /><Rays x={960} y={300} t={t} at={0.12} c={POS} n={24} r0={220} r1={140} /></>}
    {ray(t, b.hundred, 720, 600, "#fff", 140)}{ray(t, b.four, 1200, 600, "#fff", 90)}
    <Pop t={t} at={b.hundred} x={720} y={600}><Big x={720} y={650} s={`${SRC.table.rows}`} size={140} c="#fff" /></Pop>
    <g opacity={rp(t, b.hundred, 0.3)}><Lb x={960} y={640} s="×" size={90} c={W(0.6)} /></g>
    <Pop t={t} at={b.four} x={1200} y={600}><Big x={1200} y={650} s={`${SRC.table.cols}`} size={140} c="#fff" /></Pop>
    <g opacity={rp(t, b.rows, 0.3)}><Lb x={720} y={712} s="rows" size={34} c={W(0.7)} /></g>
    <g opacity={rp(t, b.cols, 0.3)}><Lb x={1200} y={712} s="columns" size={34} c={W(0.7)} /></g>
    <PIn t={t} at={b.not} x={1450} y={300} s="not magic" bg={POS} size={44} />
    {SKILLS.map((s, i) => { const x = 330 + i * 420; const k = t >= ck[i] ? Math.min(1, 0.9 + 0.1 * slam(t, ck[i])) : 0; return <g key={s} opacity={0.4 + 0.6 * rp(t, ck[i] - 0.3, 0.3)}>
      <circle cx={x - 120} cy={820} r={26} fill="none" stroke={W(0.4)} strokeWidth={2} strokeDasharray="4 5" /><Check x={x - 120} y={820} k={k} r={26} />
      <Lb x={x - 82} y={831} s={s} size={32} c="#fff" a="start" />{burst(t, ck[i], x - 120, 820, POS, 110, 2)}</g>; })}
  </F>;
};
