// NEWS830 v1 · 11_why — why the jobs fade works (interpretation · not proven), the slippage stress test, waits, jobs-only, hook "edge or lead?".
// Printed numbers (all SRC.q6 or narration): exits 15 / 30 min, 8:30, 9:30, slippage 1/2/4/8 pts → +$25,795 / +$22,795 / +$16,795 / +$4,795,
// waits 1 / 3 / 10 / 15 min, hold ~1 h, inflation luck 6.5 % (frame). Player rings, dots and arrows are schematic (no values).
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, C, display, Link, Pulse, TickRing, arc, LuckDial, Clock, TwoReads, ZeroBars, sm } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { Pop, Halo, drift } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { shake, slam } from "../../exits1/figs/01";
import { Chip, Check, Stamp } from "../../trump/figs/03";
import { LogoAt } from "../../gpt2/media";

const Q = SRC.q6;

/** coral ✗ badge springing in. */
export const XBadge: React.FC<{ x: number; y: number; t: number; at: number; r?: number }> = ({ x, y, t, at, r = 30 }) => (
  <Pop x={x} y={y} t={t} at={at}><circle cx={x} cy={y} r={r} fill={NEG} />
    <path d={`M${x - r * 0.38},${y - r * 0.38} L${x + r * 0.38},${y + r * 0.38} M${x + r * 0.38},${y - r * 0.38} L${x - r * 0.38},${y + r * 0.38}`} stroke="#0A0A0A" strokeWidth={r * 0.18} strokeLinecap="round" /></Pop>);

/** the honesty tag: "interpretation · not proven" (white pill + breathing outline). */
export const Interp: React.FC<{ t: number; at: number; y?: number; size?: number }> = ({ t, at, y = 92, size = 34 }) => {
  const e = rp(t, at, 0.4); if (e <= 0) return null; const w = 27 * size * 0.56 + size * 1.6;
  return <Pop x={960} y={y} t={t} at={at}>
    <rect x={960 - w / 2 - 10} y={y - size - 4} width={w + 20} height={size * 2 + 8} rx={size + 4} fill="none" stroke="#fff" strokeOpacity={0.25 + 0.15 * Math.sin(t * 3)} strokeWidth={2} />
    <Pill x={960} y={y} s="interpretation · not proven" size={size} />
  </Pop>;
};

// ── early → futonly · exits at 15 / 30 min lose (coral arcs + ✗), the 9:30 mark lights mint (the reversal, cash market opens), interpretation pill.
//   b = [fifteen, thirty, loses, r930, nine, cash, interp, fits, prove]
export const Exit11: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [fifteen, thirty, loses, r930, nine, cash, interp, fits, prove] = b;
  const hand = t < fifteen ? lerp(30, 35, rp(t, 0, 0.5)) : t < thirty ? lerp(35, 50, rp(t, fifteen, 0.5, EIO)) : t < r930 ? lerp(50, 65, rp(t, thirty, 0.5, EIO)) : lerp(65, 90, rp(t, r930, 1.0, EIO));
  const lit = rp(t, r930, 0.4); const sh = shake(t, loses, 12); const dim = 1 - 0.55 * rp(t, interp, 0.4);
  const CX = 620, CY = 480;
  return <><Svg>
    <g transform={`translate(${sh},0)`} opacity={dim}>
      <Clock t={t} x={CX} y={CY} r={260} e={rp(t, 0, 0.6)} hand={hand} size={84}
        marks={[{ m: 30, k: "8:30", c: GOLD }, { m: 90, k: "9:30", c: lit > 0.5 ? POS : W(0.6) }]}
        arcs={[{ a: 35, b: 50, c: NEG, e: rp(t, fifteen, 0.45) }, { a: 50, b: 65, c: NEG, e: rp(t, thirty, 0.45), w: 7 }, { a: 65, b: 90, c: POS, e: rp(t, r930 + 0.2, 0.9, EIO), w: 9 }]} />
    </g>
    {t >= loses && t < loses + 1.2 && <Rings x={CX + 270} y={CY + 140} t={t} at={loses} c={NEG} R={260} n={3} />}
    {t >= r930 && <><Rings x={CX - 352} y={CY} t={t} at={r930} c={POS} R={320} n={3} /><Pulse x={CX - 300} y={CY} t={t} at={r930} c={POS} R={200} n={2} /></>}
    {/* the two losing exits */}
    <g opacity={dim}>
      <Pop x={1370} y={250} t={t} at={fifteen - 0.1}><Chip x={1370} y={250} s="exit 15 min" t={t} on={rp(t, loses, 0.3)} c={NEG} size={38} /></Pop>
      <Pop x={1370} y={370} t={t} at={thirty - 0.1}><Chip x={1370} y={370} s="exit 30 min" t={t} on={rp(t, loses, 0.3)} c={NEG} size={38} /></Pop>
      <XBadge x={1600} y={250} t={t} at={loses} /><XBadge x={1600} y={370} t={t} at={loses + 0.12} />
      <Pop x={1370} y={470} t={t} at={loses + 0.3}><Lb x={1370} y={482} s="loses · every variant" size={32} c={C.peach} /></Pop>
    </g>
    {/* the reversal at 9:30 */}
    <g transform={`translate(1370,640) scale(${t >= r930 ? 0.9 + 0.1 * slam(t, r930) : 1}) translate(-1370,-640)`}>
      <Big x={1370} y={690} s="9:30" size={170} c={POS} o={lit} />
    </g>
    <Pop x={1370} y={770} t={t} at={r930 + 0.1}><Pill x={1370} y={770 + drift(t, 1, 3)} s="the reversal" bg={POS} size={38} /></Pop>
    <Pop x={1370} y={845} t={t} at={cash - 0.05}><Pill x={1370} y={845} s="cash market opens" size={32} /></Pop>
    <Link x1={1240} y1={650} x2={CX - 300} y2={CY + 20} t={t} at={r930 + 0.3} d={0.5} c={POS} bend={0.25} />
    {/* interpretation — never presented as proof */}
    <Interp t={t} at={interp} y={110} size={44} />
    {t >= interp && <Halo x={960} y={110} t={t} at={interp} c="#fff" r0={60} R={260} />}
    <Pop x={760} y={200} t={t} at={fits - 0.05}><Chip x={760} y={200} s="data fits" t={t} on={1} c={POS} size={32} /></Pop>
    <Pop x={1160} y={200} t={t} at={prove - 0.1}><Chip x={1160} y={200} s="can't prove" t={t} on={1} c={GOLD} size={32} /></Pop>
  </Svg></>;
};

const CROWD = Array.from({ length: 46 }, (_, i) => ({ a: i * 2.39996, r: 70 + 170 * Math.sqrt((i + 0.5) / 46), ph: i * 0.61 }));

// ── futonly → slip · 8:30: only futures trade (CME ring), thin liquidity (ice crack), a few players (gold packets: algorithms, fast desks) set the first move;
//   9:30: pension funds + mutual funds arrive, read the same report, and often disagree (TwoReads flips).
//   b = [futures, thin, few, move, algos, fast, real, pension, mutual, read, dis, disagree]
export const Players11: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [futures, thin, few, move, algos, fast, real, pension, mutual, read, dis, disagree] = b;
  const LX = 430, RX = 1490, Y = 470; const sh = shake(t, thin, 10);
  const crack = rp(t, thin, 0.35, EIO); const flood = rp(t, pension - 0.2, 1.4, EIO); const fl = rp(t, dis, 0.5, EIO);
  const pill = (s: string, at: number, out: number, bg?: string) => <Pop x={LX} y={770} t={t} at={at} out={out}><Pill x={LX} y={770} s={s} bg={bg} size={34} /></Pop>;
  return <><Svg>
    <Interp t={t} at={0} y={92} size={30} />
    {/* LEFT — 8:30, futures only */}
    <g transform={`translate(${sh},0)`}>
      <Big x={LX} y={225} s="8:30" size={84} c={GOLD} o={rp(t, 0, 0.4)} />
      <TickRing x={LX} y={Y} r={200} t={t} n={60} major={5} c={GOLD} e={rp(t, 0.05, 0.7)} spin={-3} />
      <circle cx={LX} cy={Y} r={250 + 4 * Math.sin(t * 1.6)} fill="none" stroke={W(0.45)} strokeWidth={1.4} strokeDasharray="2 14" opacity={rp(t, thin - 0.1, 0.4)} />
      {crack > 0 && [[-0.9, -0.3], [-0.2, -1], [0.7, -0.6], [0.95, 0.3], [0.1, 1], [-0.7, 0.7]].map(([dx, dy], k) => {
        const x0 = LX + dx * 250, y0 = Y + dy * 250; return <path key={k} d={`M${x0},${y0} L${x0 - dx * 40 * crack + dy * 18},${y0 - dy * 40 * crack + dx * 18} L${x0 - dx * 75 * crack},${y0 - dy * 75 * crack}`} fill="none" stroke="#fff" strokeOpacity={0.8} strokeWidth={2} />; })}
      {/* a few players: gold packets lapping fast */}
      {[0, 1, 2, 3, 4].map((k) => { const e = rp(t, few + k * 0.12, 0.3); const a = t * (1.6 + k * 0.35) + k * 1.3; const rr = 120 + k * 16;
        return e > 0 ? <g key={k} opacity={e}><circle cx={LX + Math.cos(a) * rr} cy={Y + Math.sin(a) * rr} r={10} fill={GOLD} />
          <path d={arc(LX, Y, rr, ((a / (Math.PI * 2)) + 0.25 - 0.08 + 10) % 1, ((a / (Math.PI * 2)) + 0.25 + 10) % 1)} fill="none" stroke={GOLD} strokeOpacity={0.5} strokeWidth={3} /></g> : null; })}
      {/* the first move: a gold arrow down */}
      {t >= move - 0.1 && <g opacity={rp(t, move - 0.1, 0.3)}>
        <line x1={LX + 300} y1={300} x2={LX + 300} y2={lerp(300, 560, rp(t, move - 0.1, 0.4, EIO))} stroke={GOLD} strokeWidth={6} strokeLinecap="round" />
        <path d={`M${LX + 280},${lerp(300, 560, rp(t, move - 0.1, 0.4, EIO)) - 24} L${LX + 300},${lerp(300, 560, rp(t, move - 0.1, 0.4, EIO))} L${LX + 320},${lerp(300, 560, rp(t, move - 0.1, 0.4, EIO)) - 24}`} fill="none" stroke={GOLD} strokeWidth={6} strokeLinecap="round" />
        <Lb x={LX + 300} y={610} s="first move" size={30} c={GOLD} /></g>}
    </g>
    {pill("only futures", futures - 0.1, thin - 0.15)}
    {pill("thin liquidity", thin, few - 0.15)}
    {pill("a few players", few, algos - 0.15, GOLD)}
    <Pop x={LX - 120} y={840} t={t} at={algos - 0.05}><Pill x={LX - 120} y={840} s="algorithms" bg={GOLD} size={34} /></Pop>
    <Pop x={LX + 150} y={840} t={t} at={fast - 0.05}><Pill x={LX + 150} y={840} s="fast desks" bg={GOLD} size={34} /></Pop>
    {t >= algos && t < algos + 1.2 && <Rings x={LX} y={Y} t={t} at={algos} c={GOLD} R={300} n={2} />}
    {/* RIGHT — 9:30, the real money arrives */}
    <g opacity={0.3 + 0.7 * rp(t, real - 0.1, 0.4)}>
      <Big x={RX} y={225} s="9:30" size={84} c={POS} />
      <Lb x={RX} y={Y + 12} s="cash market closed" size={30} c={W(0.7)} o={1 - rp(t, real, 0.3)} />
      {[130, 190, 250].map((r, k) => <circle key={k} cx={RX} cy={Y} r={r * (0.85 + 0.15 * back01(t, real + k * 0.12)) + 3 * Math.sin(t * 2 + k)} fill="none" stroke={POS} strokeOpacity={0.5 - k * 0.1} strokeWidth={3 - k * 0.6} />)}
      {CROWD.map((p, i) => { const e = c01(flood * 1.3 - (i / CROWD.length) * 0.3); if (e <= 0) return null; const a = p.a + t * 0.12;
        const x = lerp(1900, RX + Math.cos(a) * p.r, e), y = lerp(Y + (i % 7 - 3) * 60, Y + Math.sin(a) * p.r, e);
        return <circle key={i} cx={x} cy={y} r={7} fill="#fff" opacity={0.75} />; })}
      {t >= dis - 0.1 && <g opacity={rp(t, dis - 0.1, 0.3)}>
        <line x1={RX - 300} y1={560} x2={RX - 300} y2={lerp(560, 300, rp(t, dis, 0.45, EIO))} stroke={POS} strokeWidth={6} strokeLinecap="round" />
        <path d={`M${RX - 320},${lerp(560, 300, rp(t, dis, 0.45, EIO)) + 24} L${RX - 300},${lerp(560, 300, rp(t, dis, 0.45, EIO))} L${RX - 280},${lerp(560, 300, rp(t, dis, 0.45, EIO)) + 24}`} fill="none" stroke={POS} strokeWidth={6} strokeLinecap="round" /></g>}
    </g>
    <Pop x={RX} y={770} t={t} at={pension - 0.05}><Pill x={RX} y={770} s="pension funds" bg={POS} size={34} /></Pop>
    <Pop x={RX} y={840} t={t} at={mutual - 0.05}><Pill x={RX} y={840} s="mutual funds" bg={POS} size={34} /></Pop>
    {/* centre — the same report, two reads */}
    <Pop x={960} y={300} t={t} at={read - 0.05}>
      <rect x={910} y={240} width={100} height={124} rx={10} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={2.4} />
      {[0, 1, 2, 3].map((k) => <line key={k} x1={928} x2={928 + (k % 2 ? 48 : 64)} y1={272 + k * 22} y2={272 + k * 22} stroke={W(0.6)} strokeWidth={3} strokeLinecap="round" />)}
      <Lb x={960} y={214} s="same report" size={28} c={W(0.85)} />
    </Pop>
    <Link x1={900} y1={310} x2={LX + 260} y2={Y - 120} t={t} at={read} d={0.4} c={GOLD} bend={0.15} />
    <Link x1={1020} y1={310} x2={RX - 260} y2={Y - 120} t={t} at={read + 0.1} d={0.4} c={POS} bend={-0.15} />
    <TwoReads t={t} x={960} y={560} r={105} e={rp(t, real, 0.6)} flip={fl} labels={false} o={0.9} />
    {t >= dis && <Rings x={960} y={560} t={t} at={dis} c={NEG} R={260} n={3} />}
    <Pop x={960} y={720} t={t} at={disagree - 0.1}><Pill x={960} y={720} s="often disagree" bg={NEG} size={38} /></Pop>
  </Svg>
    <div style={{ opacity: 1 - rp(t, real, 0.6) * 0.5 }}><LogoAt slug="cme-group" t={t} at={futures - 0.2} x={LX} y={Y} h={62} /></div>
  </>;
};
const back01 = (t: number, at: number) => { const e = c01((t - at) / 0.5); if (e <= 0) return 0; const u = e - 1; return 1 + 2.70158 * u * u * u + 1.70158 * u * u; };

// ── slip → waits · stress the jobs fade: TO-SCALE bars by slippage 1 / 2 / 4 / 8 pts (all mint, shrinking); the 2-pt result first (the base), each new
//   bar grows on its spoken "plus"; a slippage dial needle jumps to 1 / 4 / 8 on the cues; coral friction chevrons press on the active bar.
//   b = [stress, sl1, plus1, sl4, plus4, sl8, still, plus8]
export const Slip11: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [stress, sl1, plus1, sl4, plus4, sl8, still, plus8] = b; const S = Q.slip; // [1,2,4,8 pts]
  const items = S.map((s) => ({ k: `${s.pts} pt${s.pts > 1 ? "s" : ""}`, v: s.v }));
  const land = [plus1, stress, plus4, plus8]; const X0 = 960, GAP = 380, Y0 = 660, SC = 360 / 25795;
  const hl = t < sl1 ? 1 : t < sl4 ? 0 : t < sl8 ? 2 : 3; const bx = X0 + (hl - 1.5) * GAP; const cx0 = hl === 3 ? -170 : 170;
  const pts = t < sl1 ? 2 : t < sl4 ? lerp(2, 1, rp(t, sl1, 0.4, EIO)) : t < sl8 ? lerp(1, 4, rp(t, sl4, 0.4, EIO)) : lerp(4, 8, rp(t, sl8, 0.5, EIO));
  const ptsLab = t < sl1 ? 2 : t < sl4 ? 1 : t < sl8 ? 4 : 8; const hit = t >= sl8 ? sl8 : t >= sl4 ? sl4 : t >= sl1 ? sl1 : 0;
  const DX = 1660, DY = 250, DR = 110; const ang = -Math.PI * 0.75 + (pts / 8) * Math.PI * 1.5;
  return <Svg>
    <Pop x={960} y={110} t={t} at={0.05}><Pill x={960} y={110} s="stress test · jobs fade" size={36} /></Pop>
    {/* slippage dial */}
    <g opacity={rp(t, 0.1, 0.5)}>
      <TickRing x={DX} y={DY} r={DR} t={t} n={40} major={5} c={W(0.4)} spin={0} />
      <path d={arc(DX, DY, DR - 14, 0.625, 0.625 + 0.75 * (pts / 8))} fill="none" stroke={NEG} strokeWidth={5} strokeLinecap="round" />
      <line x1={DX} y1={DY} x2={DX + Math.cos(ang) * (DR - 20)} y2={DY + Math.sin(ang) * (DR - 20)} stroke="#fff" strokeWidth={3} strokeLinecap="round" />
      <circle cx={DX} cy={DY} r={8} fill={NEG} />
      <Big x={DX} y={DY + DR + 70} s={`${ptsLab} pt${ptsLab > 1 ? "s" : ""}`} size={56} c={C.peach} />
      <Lb x={DX} y={DY + DR + 112} s="slippage" size={28} c={W(0.7)} />
    </g>
    {hit > 0 && <Rings x={DX} y={DY} t={t} at={hit} c={C.peach} R={180} n={2} />}
    <ZeroBars t={t} items={items} land={land} x={X0} y0={Y0} gap={GAP} bw={150} scale={SC} hl={hl} size={60} base="$0" />
    {/* friction chevrons on the active bar */}
    {[0, 1, 2].map((k) => { const ph = ((t * 0.9) + k / 3) % 1; const y = lerp(170, Y0 - 40, ph) ; return <path key={k} d={`M${bx + cx0 - 26},${y - 12} L${bx + cx0},${y + 10} L${bx + cx0 + 26},${y - 12}`} fill="none" stroke={NEG} strokeWidth={3.5} strokeLinecap="round" opacity={0.55 * Math.sin(ph * Math.PI)} />; })}
    {S.map((s, i) => t >= land[i] ? <Pulse key={i} x={X0 + (i - 1.5) * GAP} y={Y0 - Math.abs(s.v) * SC} t={t} at={land[i]} c={POS} R={110} n={2} /> : null)}
    <Pop x={X0 + 1.5 * GAP} y={770} t={t} at={still - 0.05}><Pill x={X0 + 1.5 * GAP} y={770 + drift(t, 0, 3)} s="still positive" bg={POS} size={34} /></Pop>
    {t >= plus8 && <Halo x={X0 + 1.5 * GAP} y={Y0 - 60} t={t} at={plus8 + 0.55} c={POS} r0={60} R={140} />}
    <Pop x={960} y={860} t={t} at={stress + 0.2}><Lb x={960} y={872} s="1 Nasdaq contract · 75 reports" size={30} c={W(0.6)} /></Pop>
  </Svg>;
};

// ── waits → only · waiting 1 / 3 / 10 / 15 min also works if you hold ~1 h: entry ticks on the clock after the gold 8:30 release, chips light,
//   checks on "works", four ~60-min hold arcs on "hold"/"hour".  b = [one, three, ten, fifteen, works, hold, hour]
export const Waits11: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [one, three, ten, fifteen, works, hold, hour] = b; const W4 = Q.waits; const at4 = [one, three, ten, fifteen];
  const CX = 560, CY = 490, R = 250; const A = (m: number) => -Math.PI / 2 + (m / 120) * Math.PI * 2;
  const hand = t < one ? 30 : t < three ? 31 : t < ten ? 33 : t < fifteen ? 40 : lerp(45, 105, rp(t, hold, 1.4, EIO));
  return <Svg>
    <Clock t={t} x={CX} y={CY} r={R} e={rp(t, 0, 0.6)} hand={hand} size={78} marks={[{ m: 30, k: "8:30", c: GOLD }, { m: 90, k: "9:30", c: POS }]} />
    {W4.map((w, i) => { const e = rp(t, at4[i], 0.3); if (e <= 0) return null; const m = 30 + w; const rr = R + 18 + i * 14;
      const hp = rp(t, hold + i * 0.12, 0.9, EIO);
      return <g key={i}>
        <line x1={CX + Math.cos(A(m)) * (R - 20)} y1={CY + Math.sin(A(m)) * (R - 20)} x2={CX + Math.cos(A(m)) * (rr + 12)} y2={CY + Math.sin(A(m)) * (rr + 12)} stroke={NEG} strokeWidth={4} opacity={e} strokeLinecap="round" />
        <path d={arc(CX, CY, rr, 30 / 120, (30 + w * e) / 120)} fill="none" stroke={NEG} strokeOpacity={0.7} strokeWidth={4} />
        {hp > 0 && <path d={arc(CX, CY, rr, m / 120, (m + 60 * hp) / 120)} fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" opacity={0.9} />}
      </g>; })}
    {at4.map((a, i) => t >= a && t < a + 1 ? <Rings key={i} x={CX + Math.cos(A(30 + W4[i])) * R} y={CY + Math.sin(A(30 + W4[i])) * R} t={t} at={a} c={NEG} R={120} n={2} /> : null)}
    <Lb x={1380} y={190} s="wait, then fade" size={32} c={W(0.75)} o={rp(t, 0.1)} />
    {W4.map((w, i) => { const x = 1080 + i * 200; return <g key={i}>
      <Pop x={x} y={290} t={t} at={at4[i] - 0.05}><Chip x={x} y={290} s={`${w} min`} t={t} on={rp(t, works + i * 0.1, 0.3)} c={POS} size={36} /></Pop>
      <Check x={x} y={380} t={t} at={works + i * 0.1} r={28} /></g>; })}
    <g transform={`translate(1380,600) scale(${t >= hour ? 0.9 + 0.1 * slam(t, hour) : 1}) translate(-1380,-600)`}>
      <Big x={1380} y={640} s="~1 h" size={150} c={POS} o={rp(t, hold - 0.05, 0.3)} /></g>
    <Pop x={1380} y={750} t={t} at={hold + 0.1}><Pill x={1380} y={750 + drift(t, 0, 3)} s="hold about an hour" bg={POS} size={36} /></Pop>
    {t >= hold && <Pulse x={1380} y={590} t={t} at={hold} c={POS} R={200} n={2} />}
    <Link x1={1260} y1={600} x2={CX + 250} y2={CY + 80} t={t} at={hold + 0.3} d={0.5} c={POS} bend={-0.2} />
  </Svg>;
};

// ── only → hook · specific to jobs: jobs ✓ mint; inflation ✗ (+ its luck test 6.5 %, fails), Fed ✗ (no number).  b = [jobs, cpi, inflation, fed, doesnt, pass]
export const Only11: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [jobs, cpi, inflation, fed, doesnt, pass] = b; const sh = shake(t, cpi, 12);
  const rows = [{ s: "Jobs", y: 300, at: jobs, ok: true }, { s: "Inflation", y: 460, at: inflation, ok: false }, { s: "Fed", y: 620, at: fed, ok: false }];
  return <Svg>
    <g transform={`translate(${sh},0)`}>
      {rows.map((r, i) => <g key={i}>
        <Pop x={480} y={r.y} t={t} at={i ? r.at - 0.3 : 0.1}><Chip x={480} y={r.y} s={r.s} t={t} on={rp(t, r.at, 0.3)} c={r.ok ? POS : NEG} size={46} /></Pop>
        {r.ok ? <Check x={700} y={r.y} t={t} at={r.at} r={34} /> : <XBadge x={700} y={r.y} t={t} at={r.at} r={34} />}
        {t >= r.at && t < r.at + 1.1 && <Rings x={480} y={r.y} t={t} at={r.at} c={r.ok ? POS : NEG} R={200} n={2} />}
      </g>)}
    </g>
    <Pop x={480} y={790} t={t} at={jobs + 0.2}><Pill x={480} y={790 + drift(t, 0, 3)} s="jobs only" bg={POS} size={40} /></Pop>
    <Link x1={760} y1={460} x2={1180} y2={430} t={t} at={inflation + 0.1} d={0.5} c={NEG} bend={-0.15} />
    <LuckDial t={t} v={Q.cpiLuck} x={1400} y={420} r={170} at={inflation} d={0.9} e={rp(t, cpi, 0.5)} label="inflation fade · fails" size={88} />
    {t >= cpi && t < cpi + 1.2 && <Rings x={1400} y={420} t={t} at={cpi} c={NEG} R={300} n={3} />}
    <Stamp x={1400} y={810} t={t} at={doesnt} s="DOESN'T PASS" c={NEG} size={44} />
    {t >= pass && <Pulse x={1400} y={810} t={t} at={pass} c={NEG} R={160} n={2} />}
  </Svg>;
};

// ── hook · "So is this an edge? Or a lead?" — the "?" + two pills.  b = [edge, lead]
export const Hook11: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [edge, lead] = b;
  return <Svg>
    <TwoReads t={t} x={960} y={420} r={300} e={rp(t, 0, 0.6)} flip={1} labels={false} o={0.35} />
    <QMark t={t} x={960} y={420} size={300} at={0.1} fs={false} />
    <Pop x={600} y={780} t={t} at={edge - 0.1}><Pill x={600} y={780 + drift(t, 0, 4)} s="an edge?" bg={POS} size={48} /></Pop>
    <Pop x={1320} y={780} t={t} at={lead - 0.1}><Pill x={1320} y={780 + drift(t, 2, 4)} s="a lead?" bg={GOLD} size={48} /></Pop>
    {t >= edge && <Rings x={600} y={780} t={t} at={edge} c={POS} R={200} n={2} />}
    {t >= lead && <Rings x={1320} y={780} t={t} at={lead} c={GOLD} R={200} n={2} />}
    <Link x1={700} y1={740} x2={880} y2={560} t={t} at={edge + 0.1} d={0.4} c={POS} />
    <Link x1={1220} y1={740} x2={1040} y2={560} t={t} at={lead + 0.1} d={0.4} c={GOLD} />
  </Svg>;
};
