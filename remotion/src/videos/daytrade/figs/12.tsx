// DAYTRADE v1 · 12_close — own close figures (filter-free; NO referral/invite code anywhere; no other video's numbers).
// Printed numbers: "+1,600%" (spoken: OpenHedge's own public Hyperliquid account, "more than sixteen hundred percent"), "10×" (spoken: "ten times the settings").
// The ledger rows are identical neutral glyphs (no values, no curve). The rectangle is the OrbBox glyph (never price data). Hyperliquid logo only in Real12.
import React from "react";
import { Svg, Lb, Big, Pill, TickRing, W, rp, lerp, c01, EZ, POS, TEAL, LILAC, C, count, Link, Pulse, Grid1000, OrbBox } from "../motifs";
import { OHMark } from "../../exits1/figs/11";
import { MaskLogo } from "../../exits1/figs/10";
import { Rings } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { Pop, PPill } from "../../knew/figs/08";

/** Uniform neutral ledger rows scrolling up from t = 0 (data_stream): "every fill is a row" (no values). */
const Ledger12d: React.FC<{ t: number; x: number; y: number; w: number; n?: number; o?: number }> = ({ t, x, y, w, n = 9, o = 1 }) => {
  const rh = 54; const off = (t * 70) % rh;
  return <g opacity={o}>
    <defs><clipPath id="dt12-ledger"><rect x={x - 40} y={y} width={w + 80} height={n * rh} /></clipPath></defs>
    <g clipPath="url(#dt12-ledger)">{Array.from({ length: n + 1 }, (_, i) => { const yy = y + i * rh - off + rh / 2; const e = rp(t, i * 0.05, 0.25);
      return <g key={i} opacity={e}>
        <circle cx={x + 18} cy={yy} r={8} fill="none" stroke={TEAL} strokeWidth={2} />
        <text x={x + 48} y={yy + 8} fill={W(0.55)} fontFamily="JetBrains Mono" fontSize={22}>0x</text>
        {[0, 1, 2, 3, 4].map((j) => <rect key={j} x={x + 90 + j * 104} y={yy - 6} width={88} height={12} rx={4} fill="none" stroke={W(0.35)} strokeWidth={1.4} />)}
      </g>; })}</g>
    <line x1={x - 40} x2={x + w + 40} y1={y} y2={y} stroke={W(0.3)} /><line x1={x - 40} x2={x + w + 40} y1={y + n * rh} y2={y + n * rh} stroke={W(0.3)} />
  </g>;
};

/** real · OpenHedge's own public account on Hyperliquid: ledger streams from the cue (data_stream), logo on "Hyperliquid",
 *  "+1,600%" rolls from "sixteen" and lands on "percent" (no curve).  b = [public, hyperliquid, sixteen, percent] */
export const Real12: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const cx = 520, cy = 470; const d = Math.max(0.5, b[3] - b[2]); const v = Math.round(count(t, b[2] - 0.1, d, 1600)); const land = t >= b[2] - 0.1 + d;
  const k = land ? 0.9 + 0.1 * slam(t, b[2] - 0.1 + d) : 1;
  return <><Svg>
    <TickRing x={cx} y={cy} r={250} t={t} n={100} major={10} c={W(0.25)} e={rp(t, 0, 0.8)} />
    <circle cx={cx} cy={cy} r={210} fill="rgba(4,9,13,0.5)" stroke={land ? POS : W(0.35)} strokeWidth={land ? 3 : 1.6} />
    <OHMark x={cx} y={cy - 120} h={80} o={rp(t, 0, 0.5)} />
    <g opacity={rp(t, b[2] - 0.2, 0.25)} transform={`translate(${cx},${cy + 40}) scale(${k}) translate(${-cx},${-(cy + 40)})`}>
      <Big x={cx} y={cy + 70} s={`+${v.toLocaleString("en-US")}%`} size={80} c={land ? POS : "#fff"} /></g>
    {land && <Rings x={cx} y={cy} t={t} at={b[2] - 0.1 + d} c={POS} R={320} n={3} />}
    <Lb x={cx} y={cy - 20} s="more than" size={30} c={W(0.75)} o={rp(t, b[2] - 0.5)} />
    <PPill x={cx} y={cy + 300} s="public account" t={t} at={b[0] - 0.1} size={34} />
    <Ledger12d t={t} x={1100} y={300} w={620} />
    <Link x1={760} y1={cy} x2={1060} y2={cy} t={t} at={b[0]} d={0.5} c={TEAL} />
    <PPill x={1410} y={860} s="every fill on-chain" t={t} at={0.3} size={30} />
  </Svg><MaskLogo file="hyperliquid.png" x={1410} y={220} h={56} ar={1114 / 225} o={rp(t, b[1] - 0.1, 0.5)} /></>;
};

/** p2a/p2b · part 2: one 1,000-settings field fans into ten copies ("10×" lands on "ten", "settings"), then the rectangle in a live forward test
 *  (a live dot + a "now" cursor sweeping the 9:30→4:00 axis).  b = [ten, settings, p2b, rectangle, live, test] */
export const Part2Live12: React.FC<{ t: number; b: [number, number, number, number, number, number] }> = ({ t, b }) => {
  const fan = rp(t, b[0] - 0.1, 0.9, EZ); const k10 = t >= b[0] ? 0.9 + 0.1 * slam(t, b[0]) : 1; const lv = rp(t, b[4] - 0.1, 0.4, EZ);
  const gx = 120, gy = 330; const cur = lerp(1060, 1060 + 700, ((t - b[4]) * 0.12) % 1);
  return <Svg>
    <PPill x={960} y={100} s="Part 2" t={t} at={0} size={32} />
    {/* ten stacked copies of the 1,000-settings field (offsets fan out on "ten") */}
    {Array.from({ length: 10 }, (_, i) => { const dx = i * 26 * fan, dy = -i * 16 * fan; return <g key={i} opacity={i === 0 ? 1 : fan * (0.25 + 0.05 * i)} transform={`translate(${dx},${dy})`}>
      <rect x={gx - 6} y={gy - 6} width={40 * 9 + 12} height={25 * 9 + 12} fill="rgba(4,9,13,0.7)" stroke={i === 9 ? LILAC : W(0.35)} strokeWidth={i === 9 ? 2.4 : 1.2} />
      {i === 0 || i === 9 ? <Grid1000 t={t} x={gx} y={gy} cell={9} at={0} d={0.6} /> : null}</g>; })}
    <g transform={`translate(330,760) scale(${k10}) translate(-330,-760)`}><Big x={330} y={800} s="10×" size={150} o={rp(t, b[0] - 0.05, 0.25)} /></g>
    {t >= b[0] && <Rings x={330} y={760} t={t} at={b[0]} c={LILAC} R={260} n={2} />}
    <PPill x={620} y={760} s="settings" t={t} at={b[1] - 0.1} bg={LILAC} size={36} />
    {/* the rectangle, live */}
    <g opacity={rp(t, b[2] - 0.15, 0.4)}>
      <OrbBox t={t} x={1060} y={300} w={700} h={260} at={b[2] - 0.1} ext={b[3]} brk={b[3] + 0.3} dir="up" lab={false} />
      <Lb x={1060} y={620} s="9:30" size={28} c={W(0.7)} /><Lb x={1760} y={620} s="4:00" size={28} c={W(0.7)} />
    </g>
    <Link x1={600} y1={420} x2={1040} y2={430} t={t} at={b[2]} d={0.5} c={W(0.6)} bend={-0.15} />
    {lv > 0 && <g opacity={lv}>
      <line x1={cur} x2={cur} y1={270} y2={580} stroke={POS} strokeWidth={2} strokeDasharray="4 6" />
      <circle cx={1110} cy={230} r={12 + 3 * Math.sin(t * 6)} fill={POS} /><Pulse x={1110} y={230} t={t} at={b[4]} c={POS} R={70} n={2} />
      <Lb x={1136} y={240} s="LIVE" size={32} c={POS} a="start" /></g>}
    {t >= b[4] && <Rings x={1110} y={230} t={t} at={b[4]} c={POS} R={200} n={2} />}
    <PPill x={1410} y={760} s="forward test" t={t} at={b[5] - 0.4} bg={POS} size={40} />
  </Svg>;
};

/** cmt · "tell me in the comments what the rectangle should fight next": a comment glyph, the rectangle vs a "?" ring, speech bubble.
 *  b = [comments, what, fight, next] */
export const Cmt12: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const vs = rp(t, b[2] - 0.15, 0.4, EZ); const bob = Math.sin(t * 2.2) * 6;
  return <Svg>
    <TickRing x={960} y={520} r={330} t={t} n={120} major={10} c={W(0.18)} spin={-3} e={rp(t, 0, 0.8)} />
    {/* comment glyph */}
    <Pop x={960} y={190} t={t} at={b[0] - 0.15}>
      <rect x={880} y={140} width={160} height={100} rx={22} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.6} />
      <path d="M915,240 l12,26 l18,-26" fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.6} strokeLinejoin="round" />
      {[0, 1, 2].map((k) => <circle key={k} cx={925 + k * 35} cy={190} r={8} fill="#fff" opacity={0.4 + 0.6 * c01(Math.sin(t * 5 - k) * 0.5 + 0.5)} />)}
    </Pop>
    {/* the rectangle (mint) vs the next opponent (?) */}
    <g opacity={rp(t, b[1] - 0.2, 0.4)} transform={`translate(${lerp(960, 640, vs)},${520 + bob})`}>
      <rect x={-110} y={-70} width={220} height={140} fill={POS} fillOpacity={0.1} stroke={POS} strokeWidth={3} />
      <line x1={110} x2={200} y1={-70} y2={-130} stroke={POS} strokeWidth={3.4} strokeLinecap="round" /><circle cx={200} cy={-130} r={8} fill={POS} />
    </g>
    <g opacity={vs} transform={`translate(1280,${520 - bob})`}>
      <circle r={120} fill="rgba(4,9,13,0.55)" stroke={C.peach} strokeWidth={2.6} strokeDasharray="6 8" transform={`rotate(${t * 30})`} />
      <Big x={0} y={50} s="?" size={150} c={C.peach} /></g>
    <Pop x={960} y={520} t={t} at={b[2] - 0.05}><Big x={960} y={545} s="vs" size={72} c={W(0.85)} /></Pop>
    {t >= b[2] && <Rings x={960} y={520} t={t} at={b[2]} c={C.peach} R={320} n={2} />}
    <PPill x={960} y={820} s="what should it fight next?" t={t} at={b[3] - 0.5} size={40} />
    <PPill x={960} y={330} s="comments" t={t} at={b[0] + 0.1} size={30} o={1 - rp(t, b[2] - 0.2, 0.3)} />
  </Svg>;
};

/** like overlay pills over LikeFollow: "built · broken · honestly measured" on their words, then "quant finance · model training". b = [built, broken, measured, quant, model] */
export const LikePills12: React.FC<{ t: number; b: [number, number, number, number, number]; out: number }> = ({ t, b, out }) => {
  const o1 = 1 - rp(t, out - 0.2, 0.3);
  return <Svg>
    <g opacity={o1}>
      <PPill x={1600} y={300} s="built" t={t} at={b[0] - 0.05} size={32} />
      <PPill x={1600} y={400} s="broken" t={t} at={b[1] - 0.05} bg={C.peach} size={32} />
      <PPill x={1600} y={500} s="honestly measured" t={t} at={b[2] - 0.15} bg={POS} size={32} />
    </g>
    <PPill x={640} y={130} s="quant finance" t={t} at={b[3] - 0.1} size={30} />
    <PPill x={1180} y={130} s="model training" t={t} at={b[4] - 0.1} size={30} />
  </Svg>;
};
