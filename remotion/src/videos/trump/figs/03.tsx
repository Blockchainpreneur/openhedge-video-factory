// TRUMP v1 · 03_data — the clock test (Apr 9, 1:18:40 pm: volume ×3, drops first, 125% first, pause ~100 words later, next candle +3%),
// the ruler (5-min move vs the same time over the previous 20 days → XMeter 1.0 / 3.0 / 10.0), 10 markets, 40,000 random minutes, exclusions, ladder intro.
// Printed numbers: 1:18:40 pm, ×3, 125%, ~100 words, +3% (SRC.apr9) · 5 min, 20 days, 1.0/3.0/10.0, 10 markets, 40,000 (SRC.data). Candle shapes are neutral glyphs (no price values).
// Also exports small helpers reused by figs/04 and figs/05 (Chip, Check, Bar, Stamp).
import React from "react";
import { Svg, Lb, Big, Pill, Glow, W, rp, lerp, c01, rng, EZ, EIO, GOLD, POS, NEG, C, display, Link, Pulse, Strike, TickRing, XMeter, PostCard, MinuteRing, fmtN, pct } from "../motifs";
import { Ladder, QMark } from "../story";
import { SRC } from "../data";
import { Pop, back, Halo, drift } from "../../knew/figs/01";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { LogoAt } from "../../gpt2/media";

const P = SRC.apr9, D = SRC.data;

// ── shared helpers ───────────────────────────────────────────────────────────
/** a word chip (thin outline, white text); `on` 0..1 fills it with colour c. */
export const Chip: React.FC<{ x: number; y: number; s: string; t: number; on?: number; c?: string; size?: number; o?: number }> = ({ x, y, s, t, on = 0, c = POS, size = 36, o = 1 }) => {
  const w = s.length * size * 0.56 + size * 1.6, h = size * 1.7;
  return <g opacity={o} transform={`translate(${x},${y})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={c} fillOpacity={0.16 * on} stroke={on > 0.5 ? c : W(0.5)} strokeWidth={on > 0.5 ? 2.4 : 1.6} />
    <rect x={-w / 2 - 6} y={-h / 2 - 6} width={w + 12} height={h + 12} rx={h / 2 + 6} fill="none" stroke={c} strokeOpacity={0.1 * on + 0.04 * on * Math.sin(t * 4)} strokeWidth={8} />
    <text y={size * 0.36} textAnchor="middle" fill={on > 0.5 ? "#fff" : W(0.8)} fontFamily={display} fontSize={size} fontWeight={400}>{s}</text>
  </g>;
};
/** mint check badge springing in at `at`. */
export const Check: React.FC<{ x: number; y: number; t: number; at: number; r?: number; c?: string }> = ({ x, y, t, at, r = 40, c = POS }) => {
  const s = back(t, at, 0.45); if (s <= 0) return null;
  return <g transform={`translate(${x},${y}) scale(${s})`}><circle r={r} fill={c} /><path d={`M${-r * 0.42},${r * 0.02} L${-r * 0.1},${r * 0.34} L${r * 0.45},${-r * 0.3}`} fill="none" stroke="#0A0A0A" strokeWidth={r * 0.16} strokeLinecap="round" strokeLinejoin="round" /></g>;
};
/** a vertical bar from baseline y0 growing to h px (to scale), with glow outline. */
export const Bar: React.FC<{ x: number; y0: number; w: number; h: number; e: number; c?: string; dash?: boolean; o?: number }> = ({ x, y0, w, h, e, c = POS, dash = false, o = 1 }) => {
  const hh = Math.max(0, h * e);
  return <g opacity={o}>
    <rect x={x - w / 2} y={y0 - hh} width={w} height={hh} rx={6} fill={c} fillOpacity={dash ? 0 : 0.22} stroke={c} strokeWidth={2.4} strokeDasharray={dash ? "6 7" : undefined} />
    {!dash && hh > 4 && <rect x={x - w / 2 - 6} y={y0 - hh - 6} width={w + 12} height={hh + 6} rx={9} fill="none" stroke={c} strokeOpacity={0.12} strokeWidth={8} />}
    {hh > 2 && <line x1={x - w / 2} x2={x + w / 2} y1={y0 - hh} y2={y0 - hh} stroke="#fff" strokeWidth={3} />}
  </g>;
};
/** rubber stamp: a ring + label that slams in rotated at `at`. */
export const Stamp: React.FC<{ x: number; y: number; t: number; at: number; s: string; c?: string; size?: number; rot?: number }> = ({ x, y, t, at, s, c = NEG, size = 48, rot = -8 }) => {
  const k = slam(t, at); if (k <= 0) return null; const w = s.length * size * 0.6 + size * 1.4, h = size * 1.9;
  return <g transform={`translate(${x},${y}) rotate(${rot}) scale(${k})`} opacity={c01((t - at) / 0.1)}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={4} />
    <rect x={-w / 2 + 8} y={-h / 2 + 8} width={w - 16} height={h - 16} rx={10} fill="none" stroke={c} strokeOpacity={0.5} strokeWidth={1.5} />
    <text y={size * 0.36} textAnchor="middle" fill={c} fontFamily={display} fontSize={size} fontWeight={500} letterSpacing="0.06em">{s}</text>
  </g>;
};
/** one neutral candle glyph (dashed body, no prices). dip 0..1 draws a coral lower wick ("drops first"); up 0..1 a mint body rising. */
const Candle: React.FC<{ x: number; y: number; t: number; e: number; dip?: number; up?: number; lab?: string; o?: number; charge?: number }> = ({ x, y, t, e, dip = 0, up = 0, lab, o = 1, charge = 0 }) => <g opacity={o * c01(e * 2)}>
  <rect x={x - 34} y={y - 70} width={68} height={140 * c01(e)} rx={6} fill="none" stroke={W(0.55)} strokeWidth={2} strokeDasharray="6 6" />
  <line x1={x} x2={x} y1={y - 110} y2={y - 70} stroke={W(0.45)} strokeWidth={2} opacity={c01(e)} />
  {dip > 0 && <><line x1={x} x2={x} y1={y + 70} y2={y + 70 + 120 * dip} stroke={NEG} strokeWidth={4} strokeLinecap="round" />
    <path d={`M${x - 14},${y + 56 + 120 * dip} L${x},${y + 76 + 120 * dip} L${x + 14},${y + 56 + 120 * dip}`} fill="none" stroke={NEG} strokeWidth={3} /></>}
  {up > 0 && <><rect x={x - 34} y={y + 70 - 260 * up} width={68} height={260 * up} rx={6} fill={POS} fillOpacity={0.28} stroke={POS} strokeWidth={3} />
    <rect x={x - 42} y={y + 62 - 260 * up} width={84} height={260 * up + 16} rx={10} fill="none" stroke={POS} strokeOpacity={0.14} strokeWidth={9} /></>}
  {charge > 0 && <rect x={x - 34 - 26 * charge} y={y - 90 - 40 * charge} width={68 + 52 * charge} height={180 + 80 * charge} rx={12} fill="none" stroke={POS} strokeOpacity={0.7 * charge} strokeWidth={2 + 4 * charge} />}
  {lab && <Lb x={x} y={y + 236} s={lab} size={30} c={W(0.75)} />}
</g>;

// ── check → why · the clock test: a clock ring is tested (check on "tested"), snaps to 1:18:40 pm (seconds tick to :40), the PostCard head,
// the 1:18 candle (impact_soft), volume ×3 on "triples", coral "drops first" notch on drop (drop_bass + shake).
// b = [tested, stamp, tariff, one, forty, candle, triples, drop]
export const D3Clock: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [tested, stamp, tariff, one, forty, candle, triples, drop] = b;
  const CX = 430, CY = 470, R = 210; const inX = lerp(-500, 0, rp(t, 0, 0.9, EZ));
  const secs = t < stamp ? (t * 40) % 60 : Math.min(40, Math.floor(rp(t, stamp + 0.2, forty - stamp - 0.2, (x) => x) * 40));
  const ha = -Math.PI / 2 + (secs / 60) * Math.PI * 2; const sh = shake(t, drop, 12);
  const vol = rp(t, triples - 0.25, 0.5, EIO); const dip = rp(t, drop, 0.45, EIO);
  return <>
    <Svg>
      <g transform={`translate(${inX},0)`}>
        <TickRing x={CX} y={CY} r={R + 24} t={t} n={60} major={5} c={W(0.45)} spin={0} e={rp(t, 0, 0.8)} />
        <circle cx={CX} cy={CY} r={R} fill="rgba(4,9,13,0.55)" stroke={t >= stamp ? POS : W(0.5)} strokeWidth={2.2} />
        <path d={`M${CX},${CY - R} A${R},${R} 0 ${secs > 30 ? 1 : 0} 1 ${CX + Math.cos(ha) * R},${CY + Math.sin(ha) * R}`} fill="none" stroke={POS} strokeWidth={4} opacity={t >= stamp ? 1 : 0.4} />
        <line x1={CX} y1={CY} x2={CX + Math.cos(ha) * R * 0.92} y2={CY + Math.sin(ha) * R * 0.92} stroke="#fff" strokeWidth={3} strokeLinecap="round" />
        <circle cx={CX} cy={CY} r={9} fill="#fff" />
        {t >= stamp && <Rings x={CX} y={CY} t={t} at={stamp} c={W(0.8)} R={260} n={3} />}
        <g opacity={rp(t, one - 0.1, 0.3)}><Big x={CX} y={CY - 40} s="1:18" size={96} c="#fff" /></g>
        <g opacity={rp(t, forty - 0.05, 0.25)}><Pop x={CX} y={CY + 70} t={t} at={forty - 0.05}><Big x={CX} y={CY + 96} s=":40" size={84} c={POS} /></Pop></g>
        <Check x={CX + R * 0.78} y={CY - R * 0.78} t={t} at={tested} r={36} />
        <Pop x={CX} y={CY + R + 90} t={t} at={forty}><Pill x={CX} y={CY + R + 90} s={P.pauseSec} size={38} /></Pop>
      </g>
      {/* the post (head first) */}
      <g opacity={rp(t, 0.3, 0.4)} transform={`translate(${lerp(300, 0, rp(t, 0.3, 0.6, EZ))},${drift(t, 1, 4)})`}>
        <PostCard t={t} x={1260} y={210} w={760} head={t < stamp ? "Apr 9, 2025" : `Apr 9, 2025 · ${P.pauseSec}`} body="90-day pause" type={rp(t, tariff, 0.8)} size={48} />
      </g>
      {/* pre-stamp: "test the clock" — a magnifier ring scans the card while the clock spins */}
      {t < stamp + 0.3 && <g opacity={rp(t, 0.5, 0.4) * (1 - rp(t, stamp, 0.3))}>
        <circle cx={1000 + 480 * ((t * 0.35) % 1)} cy={230} r={70} fill="none" stroke={GOLD} strokeWidth={2.4} />
        <line x1={1050 + 480 * ((t * 0.35) % 1)} y1={280} x2={1100 + 480 * ((t * 0.35) % 1)} y2={340} stroke={GOLD} strokeWidth={5} strokeLinecap="round" />
        <Pill x={1260} y={460} s="test the clock" bg={GOLD} size={40} />
        {Array.from({ length: 12 }, (_, i) => <line key={i} x1={1000 + i * 45} x2={1000 + i * 45} y1={560} y2={i % 3 ? 580 : 600} stroke={W(0.5)} strokeWidth={1.5} opacity={rp(t, 0.6 + i * 0.08, 0.3)} />)}
        <line x1={1000} x2={1500} y1={560} y2={560} stroke={W(0.4)} strokeWidth={1.5} opacity={rp(t, 0.6, 0.4)} />
      </g>}
      <Link x1={CX + R + 30} y1={CY - 60} x2={870} y2={230} t={t} at={stamp + 0.3} d={0.5} c={POS} bend={0.15} />
      {/* the 1:18 candle + volume */}
      <g transform={`translate(${sh},0)`}>
        <Candle x={1080} y={560} t={t} e={rp(t, candle - 0.1, 0.4)} dip={dip} lab="1:18 pm" />
        {t >= candle && <Pulse x={1080} y={560} t={t} at={candle} c={W(0.8)} R={180} n={2} />}
        <g opacity={rp(t, candle + 0.2, 0.4)}>
          <line x1={1300} x2={1760} y1={860} y2={860} stroke={W(0.4)} strokeWidth={1.5} />
          <Bar x={1400} y0={860} w={90} h={90} e={rp(t, candle + 0.3, 0.4)} c={W(0.6)} dash />
          <Bar x={1620} y0={860} w={90} h={270} e={lerp(0.333, 1, vol) * rp(t, candle + 0.4, 0.3)} c={POS} />
          <Lb x={1400} y={740} s="normal" size={30} c={W(0.6)} />
          <Lb x={1620} y={880 - 270 * lerp(0.333, 1, vol) - 40} s="1:18" size={30} c={W(0.8)} />
        </g>
        {t >= triples - 0.25 && <Pop x={1510} y={470} t={t} at={triples - 0.1}><Big x={1510} y={500} s={`volume ×${P.vol}`} size={64} c={POS} /></Pop>}
        {t >= triples && <Pulse x={1620} y={590} t={t} at={triples} c={POS} R={160} n={2} />}
        <Pop x={1080} y={870} t={t} at={drop}><Pill x={1080} y={870} s="drops first" bg={NEG} size={34} /></Pop>
        {t >= drop && <Pulse x={1080} y={720} t={t} at={drop} c={NEG} R={220} n={3} />}
      </g>
    </Svg>
    <LogoAt slug="truth-social" t={t} at={stamp + 0.2} x={1720} y={110} h={44} />
  </>;
};

// ── why → order · the post types "…raising the tariff | charged to China to 125%" (125% hero slams on "twenty-five"), ~100 word ticks
// run down to the "90-day pause" pill (on "later"); the next candle CHARGES (riser) and shoots up on rip: "+3%" (pill_up).
// b = [twentyfive, pause, hundred, later, rip, three]
export const D3Post: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [n125, pause, hundred, later, rip, three] = b;
  const ticks = Math.round(100 * rp(t, pause + 0.2, later - pause - 0.1, (x) => x)); const sl = slam(t, n125 - 0.05);
  const charge = rp(t, rip - 1, 1, EIO) * (t < rip ? 1 : 0); const up = rp(t, rip, 0.45, EZ);
  return <>
    <Svg>
      <PostCard t={t} x={640} y={290} w={1000} head={`Apr 9, 2025 · ${P.pauseSec}`} body="…raising the tariff|charged to China to 125%" hl="125%" type={rp(t, 0.15, n125 - 0.15, (x) => x)} size={52} e={rp(t, 0, 0.4)} />
      {/* hero 125% */}
      {sl > 0 && <g transform={`translate(1450,300) scale(${sl}) translate(-1450,-300)`}><Big x={1450} y={350} s={`${P.china}%`} size={170} c={POS} /></g>}
      {t >= n125 + 0.3 && <Halo x={1450} y={300} t={t} at={n125 + 0.3} c={POS} r0={190} R={120} />}
      <Pop x={1450} y={110} t={t} at={n125 - 1.5}><Pill x={1450} y={110 + drift(t, 2, 3)} s="China tariff" size={34} /></Pop>
      <Pop x={640} y={110} t={t} at={0.25}><Pill x={640} y={110} s="opens with" size={34} /></Pop>
      {t < n125 && <g opacity={rp(t, 0.3, 0.4) * (1 - rp(t, n125 - 0.3, 0.3))}><circle cx={1450} cy={300} r={130 + 6 * Math.sin(t * 4)} fill="none" stroke={W(0.35)} strokeWidth={2} strokeDasharray="6 8" /><Lb x={1450} y={316} s="?" size={80} c={W(0.5)} /></g>}
      <Link x1={1010} y1={350} x2={1270} y2={320} t={t} at={n125} d={0.4} c={POS} />
      {/* ~100 words later */}
      <g opacity={rp(t, pause, 0.3)}>
        {Array.from({ length: ticks }, (_, i) => { const r = i / 99; const x = 200 + (i % 25) * 36, y = 500 + Math.floor(i / 25) * 26; return <rect key={i} x={x} y={y} width={26} height={8} rx={4} fill={W(0.3 + 0.3 * r)} />; })}
        <Lb x={1150} y={560} s={t >= hundred - 0.1 ? `~${P.words} words` : ""} size={40} c="#fff" a="start" />
      </g>
      <Pop x={640} y={680} t={t} at={later - 0.05}><Pill x={640} y={680 + drift(t, 0, 3)} s={`${P.pauseDays}-day pause`} size={52} /></Pop>
      {t >= later && <Pulse x={640} y={680} t={t} at={later} c="#fff" R={260} n={2} />}
      <Link x1={800} y1={690} x2={1440} y2={760} t={t} at={later + 0.3} d={0.6} c={W(0.8)} bend={-0.1} />
      {/* candles: 1:18 (coral notch, dim) → next candle */}
      <Candle x={1360} y={680} t={t} e={1} dip={1} lab="1:18" o={lerp(0.9, 0.45, rp(t, later, 0.5))} />
      <Link x1={1000} y1={420} x2={1340} y2={600} t={t} at={0.6} d={0.5} c={NEG} o={1 - rp(t, later, 0.5) * 0.6} />
      <Candle x={1580} y={680} t={t} e={rp(t, later, 0.4)} up={up} charge={charge} lab="next" />
      {t >= rip && <Rings x={1580} y={600} t={t} at={rip} c={POS} R={300} n={3} />}
      {up > 0 && <g transform={`translate(0,${(1 - up) * 60})`} opacity={up}><Big x={1770} y={680} s={pct(P.next, "+")} size={130} c={POS} /></g>}
      {t >= three && <Halo x={1770} y={635} t={t} at={three} c={POS} r0={140} R={80} />}
    </Svg>
  </>;
};

// ── order → ruler · MinuteRing (the algos) + the post's words lit IN ORDER by a gold laser (laser_zap on inorder): tariff → China → 125% → … → 90-day pause;
// mini candles dip then rise; right = blip_confirm: big mint check on the ring + "the clock is right".  b = [read, inorder, order, right]
const ORDER = ["tariff", "China", "125%", "~100 words", "90-day pause"];
export const D3Order: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [read, inorder, ord, right] = b; const RX = 470, RY = 450;
  const xs = [1000, 1230, 1450, 1170, 1490], ys = [260, 260, 260, 420, 420];
  const lit = (i: number) => rp(t, inorder + i * 0.28, 0.2);
  const k = Math.min(4, Math.floor(c01((t - inorder) / 0.28 / 4.01) * 5)); const lx = xs[k], ly = ys[k];
  return <Svg>
    <MinuteRing t={t} x={RX} y={RY} r={200} e={rp(t, 0, 0.6)} label="algorithms" />
    <Pop x={RX} y={RY} t={t} at={read}><circle cx={RX} cy={RY} r={250} fill="none" stroke={GOLD} strokeOpacity={0.35} strokeWidth={1.5} strokeDasharray="3 9" /></Pop>
    {ORDER.map((s, i) => { const l = lit(i); const col = i === 2 ? NEG : i === 4 ? POS : GOLD;
      return <g key={s}><Pop x={xs[i]} y={ys[i]} t={t} at={0.2 + i * 0.12}><Chip x={xs[i]} y={ys[i] + drift(t, i, 3)} s={s} t={t} on={l} c={col} size={i === 3 ? 30 : 38} o={0.5 + 0.5 * l} /></Pop>
        {l > 0 && <><circle cx={xs[i] - 90 - s.length * 8} cy={ys[i] - 44} r={20} fill={col} opacity={l} /><text x={xs[i] - 90 - s.length * 8} y={ys[i] - 34} textAnchor="middle" fill="#0A0A0A" fontFamily={display} fontSize={28} opacity={l}>{i + 1}</text></>}
      </g>; })}
    {/* the laser: from the ring's gold packet to the chip being read */}
    {t >= inorder && t < inorder + 1.6 && <Glow d={`M${RX + 200},${RY - 40} L${lx},${ly}`} c={GOLD} sw={3} />}
    {t >= inorder && <Rays x={RX + 200} y={RY - 40} t={t} at={inorder} c={GOLD} n={14} r0={20} r1={140} />}
    {/* consequence: dip then rise */}
    <g opacity={rp(t, ord - 0.2, 0.4)}>
      <Candle x={1200} y={700} t={t} e={1} dip={rp(t, ord - 0.1, 0.4)} o={0.8} />
      <Candle x={1420} y={700} t={t} e={1} up={0.55 * rp(t, ord + 0.3, 0.4)} o={0.9} />
      <Link x1={1000} y1={300} x2={1200} y2={590} t={t} at={inorder + 0.6} d={0.4} c={NEG} />
      <Link x1={1490} y1={460} x2={1420} y2={560} t={t} at={inorder + 1.2} d={0.4} c={POS} />
    </g>
    <Check x={RX} y={RY - 10} t={t} at={right} r={70} />
    {t >= right && <Rings x={RX} y={RY} t={t} at={right} c={POS} R={330} n={3} />}
    <Pop x={1600} y={840} t={t} at={right + 0.25}><Pill x={1600} y={840} s="the clock is right" bg={POS} size={38} /></Pop>
  </Svg>;
};

// ── ruler → norm · the XMeter (the ruler) arrives at 1.0; the post lands on a timeline of 10 market lanes; the 5-min window opens on "five".
// b = [post, measure, five]
export const D3Five: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [post, measure, five] = b; const X0 = 170, X1 = 1120, PX = 470; const win = rp(t, five - 0.15, 0.6, EZ); const W5 = 330;
  return <Svg>
    <XMeter t={t} x={1500} y={430} r={210} v={1} from={0.5} at={0.1} d={0.9} e={rp(t, 0, 0.8, EZ)} c="#fff" big={72} label="× normal" showVal={t >= 1} />
    <Pop x={1500} y={110} t={t} at={0.15}><Pill x={1500} y={110} s="the ruler" size={40} /></Pop>
    {t < 1.2 && <Rings x={1500} y={430} t={t} at={0} c={W(0.8)} R={360} n={3} />}
    {/* 10 lanes (markets) — neutral */}
    {Array.from({ length: 10 }, (_, i) => { const y = 270 + i * 48; const e = rp(t, 0.3 + i * 0.05, 0.5); return <g key={i}>
      <line x1={X0} x2={lerp(X0, X1, e)} y1={y} y2={y} stroke={W(0.5)} strokeWidth={1.8} strokeDasharray="4 6" />
      {t >= post && <circle cx={PX + ((t * 160 + i * 53) % (X1 - PX))} cy={y} r={3.5} fill={W(0.6)} opacity={rp(t, measure, 0.4)} />}
    </g>; })}
    <Lb x={X0} y={235} s="10 markets" size={34} c={W(0.85)} a="start" o={rp(t, 0.4, 0.4)} />
    {/* the post drops in */}
    {t >= post - 0.3 && <g transform={`translate(0,${lerp(-300, 0, rp(t, post - 0.3, 0.4, EZ))})`}>
      <line x1={PX} x2={PX} y1={230} y2={740} stroke="#fff" strokeWidth={2.4} />
      <circle cx={PX} cy={200} r={18} fill="#fff" />
      <Lb x={PX} y={170 - 10} s="post" size={30} c="#fff" />
    </g>}
    {t >= post && <Pulse x={PX} y={200} t={t} at={post} c="#fff" R={120} n={2} />}
    {/* 5-min window */}
    {win > 0 && <>
      <rect x={PX} y={240} width={W5 * win} height={490} fill={POS} fillOpacity={0.08} stroke={POS} strokeWidth={2.4} />
      <path d={`M${PX},${780} L${PX},${800} L${PX + W5 * win},${800} L${PX + W5 * win},${780}`} fill="none" stroke={POS} strokeWidth={2.4} />
      <Big x={PX + W5 / 2} y={880} s={`${D.window} min`} size={80} c={POS} o={win} />
      <Link x1={PX + W5} y1={480} x2={1300} y2={430} t={t} at={five + 0.5} d={0.5} c={POS} />
    </>}
  </Svg>;
};

// ── norm → mk · same time of day over the previous 20 days (20 dashed day lanes + "20" counter), then they collapse into the XMeter which
// grows and sweeps 1.0 (r1 tick_soft) → 3.0 (r3 impact_punch, lands ON the cue) → 10.0 (r10 impact_heavy + coral shake).  b = [exact, twenty, r1, r3, r10, extreme]
export const D3Norm: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [exact, twenty, r1, r3, r10, extreme] = b;
  const g = rp(t, r1 - 0.5, 0.7, EZ); const mx = lerp(1500, 860, g), my = lerp(430, 470, g), mr = lerp(210, 300, g);
  const st = t < r3 - 0.45 ? { v: 1, from: 1, at: 0 } : t < r10 - 0.45 ? { v: 3, from: 1, at: r3 - 0.45 } : { v: 10, from: 3, at: r10 - 0.45 };
  const col = t >= r10 - 0.1 ? NEG : t >= r3 - 0.1 ? GOLD : "#fff"; const sh = shake(t, r10, 16);
  const n20 = Math.round(Math.min(20, 20 * rp(t, 0.2, twenty - 0.2, (x) => x)));
  return <Svg>
    {/* phase 1: 20 previous days, same time of day */}
    <g opacity={1 - g}>
      {Array.from({ length: n20 }, (_, i) => { const y = 170 + i * 30; return <g key={i}>
        <line x1={170} x2={1100} y1={y} y2={y} stroke={W(0.2)} strokeWidth={1} strokeDasharray="2 8" />
        <rect x={470} y={y - 9} width={180} height={18} rx={4} fill="none" stroke={W(0.55)} strokeWidth={1.4} strokeDasharray="4 4" />
      </g>; })}
      <line x1={170} x2={1100} y1={800} y2={800} stroke="#fff" strokeWidth={2} />
      <rect x={470} y={784} width={180} height={32} rx={6} fill={POS} fillOpacity={0.2} stroke={POS} strokeWidth={2.4} />
      <Lb x={170} y={850} s="today" size={30} c="#fff" a="start" />
      <line x1={560} x2={560} y1={150} y2={830} stroke={GOLD} strokeWidth={2} opacity={rp(t, exact - 0.1, 0.4)} />
      <Pop x={560} y={110} t={t} at={exact - 0.1}><Pill x={560} y={110} s="same time of day" size={32} /></Pop>
      <Big x={880} y={560} s={`${n20}`} size={170} c="#fff" />
      <Lb x={880} y={620} s="previous days" size={32} c={W(0.75)} />
      {t >= twenty && <Halo x={880} y={500} t={t} at={twenty} c="#fff" r0={130} R={90} />}
    </g>
    {/* the ruler */}
    <g transform={`translate(${sh},0)`}>
      <XMeter t={t} x={mx} y={my} r={mr} v={st.v} from={st.from} at={st.at} d={0.45} c={col} big={lerp(72, 110, g)} label={g < 0.5 ? "× normal" : undefined} />
      {t >= r1 && <Pulse x={mx} y={my} t={t} at={r1} c="#fff" R={260} n={2} />}
      <Pop x={mx} y={my + mr + 120} t={t} at={r1 + 0.1}><Pill x={mx} y={my + mr + 120} s="5-min move ÷ normal" size={32} /></Pop>
      {t >= r3 && <Rings x={mx} y={my} t={t} at={r3} c={GOLD} R={420} n={3} />}
      {t >= r10 && <><Rings x={mx} y={my} t={t} at={r10} c={NEG} R={560} n={4} /><Rays x={mx} y={my} t={t} at={r10} c={NEG} n={18} r0={mr + 20} r1={mr + 200} /></>}
    </g>
    {/* legend pills */}
    {[["1.0", "normal", r1, "#fff"], ["3.0", "3× normal", r3, GOLD], ["10", "extreme", extreme - 0.6, NEG]].map(([v, s, at, c], i) =>
      <Pop key={i} x={1620} y={300 + i * 150} t={t} at={(at as number) - 0.05}><g transform={`translate(0,${drift(t, i, 3)})`}>
        <Big x={1520} y={320 + i * 150} s={v as string} size={64} c={c as string} a="end" />
        <Pill x={1680} y={300 + i * 150} s={s as string} bg={i === 2 ? NEG : i === 1 ? GOLD : "#fff"} size={32} />
      </g></Pop>)}
  </Svg>;
};

// ── mk → rand · "Ten markets": hero 10, an orbit of 10 dashed slots (pop_bubble_multi on list), each market pill drops into its slot ON its word;
// Nasdaq / Treasury logos. b = [list, nasdaq, sp, dow, russell, tsy, oil, gold, euro, yen]
const MK = ["Nasdaq", "S&P 500", "Dow", "Russell", "10-yr Treasury", "30-yr Treasury", "Oil", "Gold", "Euro", "Yen"];
export const D3Markets: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [list, nq, sp, dow, rus, tsy, oil, gold, eur, yen] = b; const at = [nq, sp, dow, rus, tsy, tsy + 0.25, oil, gold, eur, yen];
  const CX = 960, CY = 480, RX = 560, RY = 330; const pos = (i: number) => { const a = -Math.PI / 2 + (i / 10) * Math.PI * 2 + 0.012 * t; return [CX + Math.cos(a) * RX, CY + Math.sin(a) * RY] as const; };
  const nOn = at.filter((a) => t >= a).length;
  return <>
    <Svg>
      <ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="none" stroke={W(0.22)} strokeWidth={1.4} strokeDasharray="3 9" />
      <TickRing x={CX} y={CY} r={170} t={t} n={10} major={1} c={W(0.5)} spin={6} e={rp(t, 0, 0.6)} />
      <Pop x={CX} y={CY} t={t} at={0}><Big x={CX} y={CY + 60} s={`${D.markets.length}`} size={200} c="#fff" /></Pop>
      <Lb x={CX} y={CY + 120} s="markets" size={34} c={W(0.75)} />
      <Lb x={CX} y={CY - 110} s={`${nOn} / 10`} size={30} c={POS} o={rp(t, nq, 0.3)} />
      {MK.map((m, i) => { const [x, y] = pos(i); const on = t >= at[i];
        return <g key={m}>
          <Pop x={x} y={y} t={t} at={list + i * 0.05}><circle cx={x} cy={y} r={on ? 0 : 26} fill="none" stroke={W(0.45)} strokeWidth={1.4} strokeDasharray="3 5" /></Pop>
          {on && <Link x1={CX} y1={CY} x2={x} y2={y} t={t} at={at[i]} d={0.35} c={i >= 4 && i <= 5 ? W(0.6) : i === 6 || i === 7 ? GOLD : POS} o={0.5} />}
          <Pop x={x} y={y} t={t} at={at[i] - 0.05}><Pill x={x} y={y + drift(t, i, 4)} s={m} size={34} /></Pop>
          {on && <Pulse x={x} y={y} t={t} at={at[i]} c={POS} R={90} n={1} />}
        </g>; })}
    </Svg>
    <LogoAt slug="nasdaq" t={t} at={nq + 0.1} x={pos(0)[0]} y={pos(0)[1] - 70} h={40} />
    <LogoAt slug="us-treasury" t={t} at={tsy + 0.3} x={pos(4)[0] + 80} y={pos(4)[1] + 80} h={56} />
    <LogoAt slug="cme-group" t={t} at={list + 0.3} x={1760} y={90} h={40} />
  </>;
};

// ── rand → road · control group: random minutes rain into a field, "40,000" ROLLS 1.4 s from the cue; a struck "no post" card; then excl (blip_error):
// "inflation" / "jobs" / "Fed" pills struck on their words and flung out on "thrown out".  b = [rand, forty, excl, infl, jobs, fed, thrown]
export const D3Rand: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [rand, forty, excl, infl, jobs, fed, thrown] = b; const R = rng(40); const drops = Array.from({ length: 120 }, () => [R(), R(), R()]);
  const n = Math.round(t >= rand + 1.4 ? D.random : lerp(0, D.random, rp(t, rand, 1.4, EIO)));
  const dim = 1 - 0.55 * rp(t, excl, 0.5);
  return <Svg>
    <g opacity={dim}>
      {drops.map(([a, s, p], i) => { const x = 1000 + a * 780; const y = 120 + ((t * (90 + s * 120) + p * 700) % 700); const on = i < 120 * rp(t, rand, 1.4); return on ? <circle key={i} cx={x} cy={y} r={3 + 2 * s} fill={W(0.5 + 0.3 * s)} /> : null; })}
      <line x1={1000} x2={1780} y1={840} y2={840} stroke={W(0.35)} strokeWidth={1.5} />
      <Lb x={1390} y={880} s="random minutes" size={30} c={W(0.7)} />
    </g>
    <g opacity={rp(t, 0, 0.3)}>
      <Big x={520} y={440} s={fmtN(n)} size={170} c="#fff" />
      <Lb x={520} y={510} s="control group" size={34} c={W(0.75)} />
      {t >= rand + 1.4 && <Halo x={520} y={380} t={t} at={rand + 1.4} c="#fff" r0={260} R={100} />}
      {t >= forty && <Pulse x={520} y={380} t={t} at={forty} c="#fff" R={300} n={2} />}
    </g>
    {/* no post */}
    <g opacity={rp(t, rand + 0.6, 0.4) * dim} transform={`translate(520,${700 + drift(t, 0, 4)})`}>
      <rect x={-130} y={-60} width={260} height={120} rx={20} fill="rgba(4,9,13,0.6)" stroke={W(0.5)} strokeWidth={2} strokeDasharray="6 6" />
      <Lb x={0} y={12} s="no post" size={36} c={W(0.8)} />
      <line x1={-150} x2={150} y1={60} y2={-60} stroke={NEG} strokeWidth={4} strokeLinecap="round" opacity={rp(t, rand + 0.9, 0.3)} />
    </g>
    {/* exclusions */}
    {t >= excl && <><Rays x={1390} y={480} t={t} at={excl} c={NEG} n={12} r0={40} r1={220} /><Pulse x={1390} y={480} t={t} at={excl} c={NEG} R={260} n={2} /></>}
    {[["inflation", infl], ["jobs", jobs], ["Fed", fed]].map(([s, at], i) => { const out = rp(t, thrown + i * 0.08, 0.5, EIO); const x = 1390 + (i - 1) * 260 + out * (i - 1) * 300, y = 300 + i * 150 - out * 500;
      return <g key={i} opacity={1 - out}><Pop x={x} y={y} t={t} at={(at as number) - 0.1}><Pill x={x} y={y} s={s as string} size={44} /><Strike x={x} y={y - 6} w={(s as string).length * 26 + 80} t={t} at={(at as number) + 0.25} /></Pop></g>; })}
  </Svg>;
};

// ── road → hook · the ladder intro (QUESTION 1…6 lit on k1…k6, impact_punch each = Rings on the ring), riser charge into hook on ring 1.
// b = [k1..k6, hook]
export const D3Road: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const beats = b.slice(0, 6); const hook = b[6]; const ch = rp(t, hook - 1, 1, EIO);
  return <Ladder t={t} beats={beats}>
    {t < 1 && <Rings x={560} y={500} t={t} at={0} c={W(0.8)} R={500} n={3} />}
    {t < beats[0] + 0.4 && <g opacity={1 - rp(t, beats[0] - 0.1, 0.4)}><Pop x={1400} y={520} t={t} at={0.15}><Big x={1400} y={560} s="6" size={200} c={C.peach} /><Pill x={1400} y={660} s="questions" size={40} /></Pop></g>}
    {beats.map((at, i) => t >= at ? <Rings key={i} x={560} y={500} t={t} at={at} c={[POS, POS, GOLD, C.peach, NEG, GOLD][i]} R={60 + i * 58 + 120} n={2} /> : null)}
    <Lb x={560} y={150} s={`${beats.filter((a) => t >= a).length} / 6`} size={34} c={W(0.7)} />
    {ch > 0 && <circle cx={560} cy={500} r={60} fill="none" stroke={C.peach} strokeOpacity={0.8 * ch} strokeWidth={2 + 10 * ch} />}
  </Ladder>;
};

// ── hook · "Question one sounds silly. It isn't." QMark hit (riser end) + Q1 pill + XMeter idling at 1.0 + "silly" pill struck on "isn't".  b = [hook, silly, isnt]
export const D3Hook: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [hook, silly, isnt] = b;
  return <Svg>
    <QMark t={t} x={960} y={440} size={320} at={hook - 0.2} fs={false} />
    {t >= hook && <Rings x={960} y={440} t={t} at={hook} c={C.peach} R={520} n={4} />}
    <Pop x={960} y={130} t={t} at={hook}><Pill x={960} y={130} s="Q1 · Does it listen?" size={40} /></Pop>
    <XMeter t={t} x={340} y={520} r={150} v={1} e={rp(t, 0.1, 0.6)} c="#fff" big={56} showVal={false} />
    <Lb x={340} y={760} s="× normal" size={30} c={W(0.6)} o={rp(t, 0.2, 0.4)} />
    <Pop x={1580} y={500} t={t} at={silly - 0.1}><Pill x={1580} y={500 + drift(t, 1, 4)} s="silly?" size={48} /></Pop>
    <Strike x={1580} y={494} w={240} t={t} at={isnt} />
    {t >= isnt && <Pulse x={1580} y={500} t={t} at={isnt} c={NEG} R={200} n={2} />}
  </Svg>;
};
