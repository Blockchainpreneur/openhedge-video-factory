// NEWS830 v1 · 07_direction — Q4 "Does minute 1 call the day?": first 5 min vs the next hour on the Clock; match % TO SCALE vs a coin (ref 50):
// Inflation 47 · Fed 48 · Jobs 40 (coral, below the coin line); the coin lands "50%"; correlation −0.3 (ruler + seesaw glyph, schematic); the Fed clock
// (h0 = 13): 2:00 statement GOLD, 2:30 press conference POS; 52 decisions; 73 % ROLL ring; statement ~0.25 % vs presser ~0.48 % TO SCALE (frame ~) + ×2;
// "opposite way · nearly half (~48 %)" on a TwoReads flip seed; TRAILER ≠ MOVIE; hook: a field of strategy dots + "?".
// Printed numbers: 5 min, 47 / 48 / 40 / 50 %, −0.3, 2:00 / 2:30, 52, 73 %, ~0.25 / ~0.48 %, ×2, ~48 % (SRC.q4). Seesaw / film frames / dots carry no values.
// Also exports small helpers reused by figs/08, 09, 10 (PP, Sun, Coin, CalGlyph, Toggle, Arrow, FilmFrame).
import React from "react";
import { Svg, Lb, Big, Pill, Glow, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display, Link, Pulse, TickRing, XMeter, Slots, GA, arc, MINUS, Clock, ZeroBars, TwoReads } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { Pop, Halo, drift } from "../../knew/figs/01";
import { Rings, Rays } from "../../orb2/figs/01";
import { shake, slam } from "../../exits1/figs/01";
import { Chip, Bar, Stamp } from "../../trump/figs/03";
import { LogoAt } from "../../gpt2/media";

const Q = SRC.q4;

// ── shared helpers ────────────────────────────────────────────────────────────
/** spring pill (overshoot in at `at`, optional `out`). */
export const PP: React.FC<{ x: number; y: number; s: string; t: number; at: number; bg?: string; size?: number; out?: number; o?: number }> = ({ x, y, s, t, at, bg, size = 36, out, o = 1 }) =>
  <Pop x={x} y={y} t={t} at={at} out={out}><Pill x={x} y={y} s={s} bg={bg} size={size} o={o} /></Pop>;

/** golden-angle dot field (schematic population, never values): n dots in a disc as ONE path of round-cap dots. e = reveal 0..1. */
export const Sun: React.FC<{ t: number; x: number; y: number; r: number; n: number; e?: number; c?: string; dot?: number; spin?: number; o?: number }> =
  ({ t, x, y, r, n, e = 1, c = W(0.7), dot = 2.4, spin = 0.03, o = 1 }) => {
  const m = Math.round(n * c01(e)); if (m <= 0) return null; let d = "";
  for (let i = 0; i < m; i++) { const a = i * GA; const rr = r * Math.sqrt((i + 0.5) / n); d += `M${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}h0.01`; }
  return <g transform={`translate(${x},${y}) rotate(${(t * spin * 57.3).toFixed(2)})`} opacity={o}><path d={d} stroke={c} strokeWidth={dot * 2} strokeLinecap="round" fill="none" /></g>;
};
/** position of dot i of a Sun (same geometry, for highlighting one dot). */
export const sunPt = (t: number, x: number, y: number, r: number, n: number, i: number, spin = 0.03) => { const a = i * GA + t * spin; const rr = r * Math.sqrt((i + 0.5) / n); return [x + Math.cos(a) * rr, y + Math.sin(a) * rr] as const; };

/** thin-line coin: flips 3 half-turns from `at` (0.7 s) and lands showing `s`. */
export const Coin: React.FC<{ t: number; x: number; y: number; r?: number; at: number; s?: string; c?: string; size?: number }> = ({ t, x, y, r = 150, at, s = "50%", c = C.peach, size = 96 }) => {
  if (t < at - 0.05) return null; const fl = rp(t, at, 0.7, EIO); const sx = Math.max(0.06, Math.abs(Math.cos(fl * Math.PI * 3))); const hop = Math.sin(fl * Math.PI) * 120;
  return <g transform={`translate(${x},${y - hop}) scale(${sx},1)`} opacity={c01((t - at) / 0.1)}>
    <circle r={r} fill="rgba(4,9,13,0.94)" stroke={c} strokeWidth={3} />
    <circle r={r - 16} fill="none" stroke={c} strokeOpacity={0.5} strokeWidth={1.4} strokeDasharray="3 6" />
    {fl >= 1 && <Big x={0} y={size * 0.34} s={s} size={size} c="#fff" />}
  </g>;
};

/** month-calendar glyph (7 × rows cells, no dates). `marks` = cell indices drawn GOLD (schematic news days, no counts); `off` 0..1 crosses them out. */
export const CalGlyph: React.FC<{ t: number; x: number; y: number; cell?: number; rows?: number; e?: number; marks?: number[]; off?: number; c?: string; ok?: number }> =
  ({ t, x, y, cell = 64, rows = 5, e = 1, marks = [], off = 0, c = W(0.6), ok = 0 }) => {
  const w = cell * 7, h = cell * rows; const x0 = x - w / 2, y0 = y - h / 2 + 24;
  return <g opacity={c01(e * 2)}>
    <rect x={x0 - 14} y={y0 - 62} width={w + 28} height={h + 76} rx={18} fill="rgba(4,9,13,0.6)" stroke={ok > 0.5 ? POS : c} strokeWidth={2.2} />
    <line x1={x0 - 14} x2={x0 + w + 14} y1={y0 - 12} y2={y0 - 12} stroke={c} strokeWidth={1.6} />
    {[0.2, 0.8].map((f, i) => <line key={i} x1={x0 + w * f} x2={x0 + w * f} y1={y0 - 80} y2={y0 - 44} stroke={c} strokeWidth={5} strokeLinecap="round" />)}
    {Array.from({ length: Math.round(7 * rows * c01(e)) }, (_, i) => { const cx = x0 + (i % 7) * cell + cell / 2, cy = y0 + Math.floor(i / 7) * cell + cell / 2; const mk = marks.includes(i);
      return <g key={i}>
        <rect x={cx - cell / 2 + 5} y={cy - cell / 2 + 5} width={cell - 10} height={cell - 10} rx={6} fill={mk ? GOLD : "none"} fillOpacity={mk ? 0.18 + 0.08 * Math.sin(t * 3 + i) : 0} stroke={mk ? GOLD : W(0.22)} strokeWidth={mk ? 2 : 1} />
        {mk && off > 0 && <path d={`M${cx - 14},${cy - 14} L${cx - 14 + 28 * off},${cy - 14 + 28 * off} M${cx + 14},${cy - 14} L${cx + 14 - 28 * off},${cy - 14 + 28 * off}`} stroke={NEG} strokeWidth={3.5} strokeLinecap="round" />}
      </g>; })}
  </g>;
};

/** on/off switch glyph. on 1 = mint knob right, 0 = dim knob left. */
export const Toggle: React.FC<{ x: number; y: number; on: number; s?: number; o?: number }> = ({ x, y, on, s = 1, o = 1 }) => {
  const col = on > 0.5 ? POS : W(0.45);
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-70} y={-36} width={140} height={72} rx={36} fill={on > 0.5 ? "rgba(140,230,190,0.16)" : "rgba(4,9,13,0.6)"} stroke={col} strokeWidth={3} />
    <circle cx={lerp(-34, 34, on)} cy={0} r={26} fill={col} />
  </g>;
};

/** straight arrow from (x1,y1) to (x2,y2) drawn by e. */
export const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; e: number; c?: string; sw?: number; o?: number }> = ({ x1, y1, x2, y2, e, c = "#fff", sw = 4, o = 1 }) => {
  if (e <= 0) return null; const ex = lerp(x1, x2, e), ey = lerp(y1, y2, e); const a = Math.atan2(y2 - y1, x2 - x1); const L = 26;
  return <g opacity={o}>
    <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={c} strokeWidth={sw} strokeLinecap="round" />
    <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={c} strokeOpacity={0.15} strokeWidth={sw * 4} strokeLinecap="round" />
    <path d={`M${ex - Math.cos(a - 0.45) * L},${ey - Math.sin(a - 0.45) * L} L${ex},${ey} L${ex - Math.cos(a + 0.45) * L},${ey - Math.sin(a + 0.45) * L}`} fill="none" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
  </g>;
};

/** film frame glyph (sprocket holes scroll; play triangle). */
export const FilmFrame: React.FC<{ t: number; x: number; y: number; w: number; h: number; c: string; e?: number; dash?: boolean }> = ({ t, x, y, w, h, c, e = 1, dash = false }) => {
  const n = Math.max(4, Math.round(w / 46)); const ph = (t * 40) % (w / n);
  return <g opacity={c01(e * 2)}>
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={14} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={dash ? 1.6 : 3} strokeDasharray={dash ? "8 8" : undefined} />
    {!dash && [-1, 1].map((sg) => Array.from({ length: n }, (_, i) => { const xx = x - w / 2 + ((i * w) / n + ph) % w; return <rect key={`${sg}${i}`} x={xx + 4} y={y + sg * (h / 2 - 22) - 7} width={18} height={14} rx={3} fill="none" stroke={c} strokeOpacity={0.6} strokeWidth={1.4} />; }))}
    {!dash && <path d={`M${x - h * 0.12},${y - h * 0.16} L${x + h * 0.18},${y} L${x - h * 0.12},${y + h * 0.16} Z`} fill={c} fillOpacity={0.25 + 0.1 * Math.sin(t * 4)} stroke={c} strokeWidth={2.4} strokeLinejoin="round" />}
  </g>;
};

const pctS = (v: number) => `${v}%`;

// ── five → corr · the Clock (8:00–10:00): 8:30 GOLD, first 5 min NEG arc on "five", the next hour POS arc on "hour"; right: match % vs a coin (ref 50)
// TO SCALE, each category pill drops on its cue (pill_down), the bar lands on its spoken number; coin COIN+DING flips and lands "50%" (axis glows);
// joke RECORD_SCRATCH: the coin jolts, "cheaper than" + a "Bloomberg terminal" pill with an empty price tag (no price).
// b = [five, fiveW, hour, p47, w47, p48, w48, p40, w40, coin, fifty, joke, bloom]
export const D7Match: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [, fiveW, hour, p47, w47, p48, w48, p40, w40, coin, fifty, joke, bloom] = b;
  const CX = 430, CY = 450; const cdim = 1 - 0.75 * rp(t, coin - 0.2, 0.4);
  const hand = t < fiveW ? lerp(18, 30, rp(t, 0, 0.8, EIO)) : t < hour - 0.2 ? lerp(30, 35, rp(t, fiveW, 0.5, EIO)) : lerp(35, 95, rp(t, hour - 0.2, 1.0, EIO));
  const cats = [{ k: "Inflation", c: GOLD, at: p47 }, { k: "Fed", c: TEAL, at: p48 }, { k: "Jobs", c: POS, at: p40 }];
  const X0 = 1030, GAP = 270, Y0 = 380; const lands = [w47 - 0.35, w48 - 0.35, w40 - 0.35]; const vals = Q.match.map((m) => m.v);
  const sh = shake(t, joke, 16); const glow = rp(t, coin + 0.5, 0.4);
  return <>
    <Svg>
      <g opacity={cdim}>
        <Clock t={t} x={CX} y={CY} r={210} e={rp(t, 0, 0.7)} size={80} hand={hand} marks={[{ m: 30, k: "8:30", c: GOLD }]}
          arcs={[{ a: 30, b: 35, c: NEG, e: rp(t, fiveW - 0.1, 0.4), w: 10 }, { a: 35, b: 95, c: POS, e: rp(t, hour - 0.2, 1.0, EIO) }]} />
      </g>
      {t >= fiveW && t < fiveW + 1 && <Pulse x={CX} y={CY} t={t} at={fiveW} c={NEG} R={260} n={2} />}
      <g opacity={1 - rp(t, coin - 0.2, 0.3)}>
        <PP x={290} y={800} s="first 5 min" bg={NEG} t={t} at={fiveW - 0.1} />
        <PP x={590} y={800} s="next hour" bg={POS} t={t} at={hour - 0.1} />
      </g>
      {/* match % vs coin */}
      <ZeroBars t={t} items={vals.map((v) => ({ k: "", v }))} land={lands} x={1300} y0={Y0} gap={GAP} bw={130} scale={30} ref={Q.coin} fmt={pctS} base="coin 50%" baseC={glow > 0 ? C.peach : W(0.7)} size={64} o={rp(t, 0.2, 0.5)} />
      {glow > 0 && <line x1={X0 - GAP / 2 - 30} x2={X0 + 2 * GAP + GAP / 2 + 30} y1={Y0} y2={Y0} stroke={C.peach} strokeOpacity={0.25 * glow * (0.7 + 0.3 * Math.sin(t * 5))} strokeWidth={12} />}
      {cats.map((ct, i) => { const d = rp(t, ct.at, 0.45, EZ); if (d <= 0) return null; const x = X0 + i * GAP;
        return <g key={ct.k}><Pill x={x} y={lerp(80, 220, d)} s={ct.k} bg={ct.c} size={34} o={c01(d * 3)} />
          {t >= lands[i] + 0.55 && <Pulse x={x} y={Y0} t={t} at={lands[i] + 0.55} c={NEG} R={150} n={2} />}</g>; })}
      {/* coin */}
      <g transform={`translate(${sh},0)`}><Coin t={t} x={CX} y={CY} at={coin} /></g>
      {t >= coin + 0.7 && <Halo x={CX} y={CY} t={t} at={coin + 0.7} c={C.peach} r0={160} R={110} />}
      {t >= fifty && <Pulse x={1300} y={Y0} t={t} at={fifty} c={C.peach} R={300} n={2} />}
      <Link x1={CX + 160} y1={CY - 30} x2={X0 - GAP / 2 - 40} y2={Y0 + 20} t={t} at={coin + 0.6} d={0.4} c={C.peach} bend={-0.15} />
      {/* joke: cheaper than a terminal */}
      {t >= joke && <Rings x={CX} y={CY} t={t} at={joke} c="#fff" R={300} n={2} />}
      <Pop x={CX} y={690} t={t} at={joke + 0.05}><Lb x={CX} y={698} s="cheaper than" size={32} c={W(0.8)} /></Pop>
      <PP x={CX + 40} y={790} s="Bloomberg terminal" t={t} at={bloom - 0.1} size={36} />
      {t >= bloom - 0.1 && <g transform={`translate(${CX - 200},790) rotate(${-20 + 14 * Math.sin((t - bloom) * 5) * Math.exp(-(t - bloom) * 1.5)})`} opacity={rp(t, bloom - 0.1, 0.3)}>
        <path d="M0,-26 L-34,-26 L-56,0 L-34,26 L0,26 Z" fill="none" stroke={C.peach} strokeWidth={2.6} strokeLinejoin="round" /><circle cx={-36} cy={0} r={6} fill="none" stroke={C.peach} strokeWidth={2} />
      </g>}
    </Svg>
  </>;
};

// ── corr → fed · jobs + Fed chips; a correlation ruler −1 … +1 (needle drifts negative on "negative"); m03 GLASS_CRACK: needle snaps to −0.3, cracks burst
// from it, hero "−0.3" slams; back WHOOSH_REVERSE: the seesaw glyph (schematic) tips back, a mint return arrow; "partly taken back".
// b = [jobs, fed, corrW, neg, m03, three, back, partly]
export const D7Corr: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [jobs, fed, corrW, neg, m03, three, bk, partly] = b; const RY = 300; const X = (v: number) => 960 + 560 * v;
  const val = t < m03 ? lerp(0, -0.15, rp(t, neg, 0.6, EIO)) : lerp(-0.15, Q.corr, rp(t, m03, 0.3, EIO)); const nx = X(val);
  const ru = rp(t, 0.1, 0.7, EIO); const crack = rp(t, m03, 0.35, EIO); const sh = shake(t, m03, 14);
  const ang = lerp(-14, 7, rp(t, bk, 0.8, EZ)); const SX = 1440, SY = 650; const rad = (ang * Math.PI) / 180;
  const rx = SX + Math.cos(rad) * 220, ry = SY - 20 + Math.sin(rad) * 220;
  const cracks = [[-1, -0.9], [-0.4, -1], [0.5, -0.9], [1, -0.3], [0.8, 0.7], [-0.9, 0.6], [-0.2, 1]];
  return <Svg>
    <Pop x={760} y={130} t={t} at={jobs - 0.05}><Chip x={760} y={130} s="Jobs" t={t} on={1} c={POS} size={38} /></Pop>
    <Pop x={960} y={130} t={t} at={fed - 0.05}><Chip x={960} y={130} s="Fed" t={t} on={1} c={TEAL} size={38} /></Pop>
    {/* ruler */}
    <g transform={`translate(${sh},0)`} opacity={ru}>
      <line x1={X(-1)} x2={lerp(X(-1), X(1), ru)} y1={RY} y2={RY} stroke={W(0.7)} strokeWidth={2} />
      {t >= neg && <rect x={X(-1)} y={RY - 8} width={(X(0) - X(-1)) * rp(t, neg, 0.5)} height={16} fill={NEG} fillOpacity={0.18} />}
      {[-1, -0.5, 0, 0.5, 1].map((v) => <g key={v}><line x1={X(v)} x2={X(v)} y1={RY - (v === 0 ? 26 : 14)} y2={RY + (v === 0 ? 26 : 14)} stroke={W(v === 0 ? 0.9 : 0.5)} strokeWidth={v === 0 ? 2.6 : 1.6} />
        <Lb x={X(v)} y={RY + 60} s={v === 0 ? "0" : `${v < 0 ? MINUS : "+"}${Math.abs(v)}`} size={30} c={W(0.6)} /></g>)}
      {t >= neg && <><line x1={nx} x2={nx} y1={RY - 60} y2={RY + 20} stroke={NEG} strokeWidth={4} strokeLinecap="round" />
        <path d={`M${nx - 14},${RY - 82} L${nx + 14},${RY - 82} L${nx},${RY - 60} Z`} fill={NEG} /></>}
      {crack > 0 && cracks.map(([dx, dy], i) => <path key={i} d={`M${nx},${RY} L${nx + dx * 50 * crack},${RY + dy * 40 * crack} L${nx + dx * 120 * crack + (i % 2 ? 14 : -14)},${RY + dy * 90 * crack}`} fill="none" stroke={NEG} strokeWidth={2.4} strokeLinecap="round" opacity={1 - 0.5 * rp(t, m03 + 0.8, 0.6)} />)}
    </g>
    <Lb x={X(-0.5)} y={RY - 110} s="negative" size={32} c={NEG} o={rp(t, neg, 0.3)} />
    <Lb x={X(0.5)} y={RY - 110} s="positive" size={32} c={W(0.4)} o={ru} />
    {/* hero */}
    {t >= m03 && <g transform={`translate(780,560) scale(${slam(t, m03)}) translate(-780,-560)`}><Big x={780} y={600} s={`${MINUS}${Math.abs(Q.corr)}`} size={190} c={NEG} /></g>}
    {t >= m03 && <Rings x={780} y={540} t={t} at={m03} c={NEG} R={380} n={3} />}
    {t >= three && <Halo x={780} y={540} t={t} at={three} c={NEG} r0={240} R={90} />}
    <PP x={780} y={720} s="correlation" t={t} at={corrW - 0.1} size={36} />
    {/* seesaw (schematic) */}
    <g opacity={rp(t, 0.1, 0.5)}>
      <path d={`M${SX - 40},${SY + 50} L${SX + 40},${SY + 50} L${SX},${SY - 14} Z`} fill="none" stroke={W(0.6)} strokeWidth={2.4} strokeLinejoin="round" />
      <line x1={SX - Math.cos(rad) * 220} y1={SY - 20 - Math.sin(rad) * 220} x2={rx} y2={ry} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      <circle cx={rx} cy={ry - 18} r={16} fill={t >= bk ? POS : NEG} />
    </g>
    <Arrow x1={SX + 220} y1={SY - 40} x2={SX + 220} y2={SY - 250} e={rp(t, corrW, 0.5, EIO)} c={NEG} o={1 - 0.5 * rp(t, bk, 0.4)} />
    <Lb x={SX + 220} y={SY - 285} s="first move" size={32} c={NEG} o={rp(t, corrW, 0.4)} />
    {t >= bk && <Glow d={`M${SX + 250},${SY - 240} C${SX + 330},${SY - 200} ${SX + 330},${SY - 120} ${SX + 260},${SY - 90}`} c={POS} sw={3.5} e={rp(t, bk, 0.5, EIO)} />}
    {t >= bk && <Pulse x={rx} y={ry} t={t} at={bk} c={POS} R={200} n={2} />}
    <PP x={SX} y={800} s={t >= partly ? "partly taken back" : "taken back"} bg={POS} t={t} at={bk + 0.1} size={36} />
  </Svg>;
};

// ── fed → n52 · the Fed clock (h0 = 13, 1:00–3:00 pm) + federal-reserve logo; two TICKING: the hand steps minute by minute to 2:00, GOLD mark
// "statement"; twothirty TRANSITION: POS mark "press conf." + rings, the hand sweeps to 2:30 on "thirty". b = [fedW, two, twoW, twothirty, thirty]
export const D7Fed: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [fedW, two, twoW, tt, thirty] = b; const CX = 680, CY = 440, R = 250;
  const hand = t < two ? lerp(40, 52, rp(t, 0, 1.2, EIO)) : t < tt ? 52 + Math.floor(rp(t, two, twoW - two + 0.2, (x) => x) * 8 + 0.0001) : lerp(60, 90, rp(t, tt + 0.2, thirty - tt, EIO));
  const marks = [...(t >= two ? [{ m: 60, k: "statement", c: GOLD }] : []), ...(t >= tt ? [{ m: 90, k: "press conf.", c: POS }] : [])];
  return <>
    <Svg>
      <Clock t={t} x={CX} y={CY} r={R} h0={13} e={rp(t, 0, 0.7)} size={100} hand={hand} marks={marks}
        arcs={t >= tt ? [{ a: 60, b: 90, c: W(0.55), w: 4, e: rp(t, tt + 0.2, thirty - tt, EIO) }] : []} />
      {t >= two && <Pulse x={CX} y={CY + R + 44} t={t} at={two} c={GOLD} R={160} n={2} />}
      {t >= twoW && <Halo x={CX} y={CY} t={t} at={twoW} c={GOLD} r0={R + 20} R={80} />}
      {t >= tt && <Rings x={CX - R - 44} y={CY} t={t} at={tt} c={POS} R={260} n={3} />}
      {t >= thirty && <Pulse x={CX} y={CY} t={t} at={thirty} c={POS} R={340} n={2} />}
      <PP x={1430} y={440} s="statement · 2:00" bg={GOLD} t={t} at={two} size={40} />
      <PP x={1430} y={580} s="press conference · 2:30" bg={POS} t={t} at={tt} size={40} />
      <Link x1={CX + R + 60} y1={CY - 40} x2={1180} y2={440} t={t} at={two + 0.1} d={0.4} c={GOLD} />
      <Link x1={CX + R + 60} y1={CY + 60} x2={1130} y2={580} t={t} at={tt + 0.1} d={0.4} c={POS} />
      <Lb x={1430} y={330} s="Fed decision day" size={32} c={W(0.75)} o={rp(t, fedW, 0.4)} />
    </Svg>
    <LogoAt slug="federal-reserve" t={t} at={fedW - 0.1} x={1430} y={210} h={120} />
  </>;
};

// ── n52 → x2 · 52 Fed decisions pop in (TEAL dots, counter 52 on "fifty-two"); p73 ROLL 1.0 s → HEAVY: ring share 0 → 73 % (to scale) + "73%",
// a link from the decisions into the ring; "bigger move" + "press conference". b = [fifty2, decisions, p73, bigger, w73]
export const D7Presser: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [f52, dec, p73, bigger, w73] = b; const n = Math.round(t >= f52 + 0.4 ? Q.fed.n : lerp(0, Q.fed.n, rp(t, f52 - 0.3, 0.7, EIO)));
  const RX = 1260, RY = 420, RR = 210; const v = t >= p73 + 1 ? Q.fed.bigger : lerp(0, Q.fed.bigger, rp(t, p73, 1.0, (x) => x));
  return <Svg>
    <Big x={452} y={250} s={`${n}`} size={120} c={TEAL} o={rp(t, f52 - 0.3, 0.3)} />
    <Slots t={t} n={Q.fed.n} cols={13} x={200} y={320} cell={30} gap={12} lit={n} c={TEAL} e={c01(n / Q.fed.n + 0.02)} />
    <Lb x={452} y={510} s="Fed decisions" size={34} c="#fff" o={rp(t, dec - 0.1, 0.3)} />
    {t >= f52 && t < f52 + 1.2 && <Pulse x={452} y={380} t={t} at={f52} c={TEAL} R={300} n={2} />}
    <Link x1={740} y1={380} x2={RX - RR - 20} y2={RY} t={t} at={p73 - 0.1} d={0.4} c={POS} />
    <g opacity={rp(t, 0, 0.5)}>
      <TickRing x={RX} y={RY} r={RR + 16} t={t} n={100} major={10} c={W(0.4)} spin={0} />
      <circle cx={RX} cy={RY} r={RR} fill="none" stroke={W(0.15)} strokeWidth={10} />
      {v > 0 && <><path d={arc(RX, RY, RR, 0, v / 100)} fill="none" stroke={POS} strokeWidth={10} strokeLinecap="round" />
        <path d={arc(RX, RY, RR, 0, v / 100)} fill="none" stroke={POS} strokeOpacity={0.15} strokeWidth={30} /></>}
      <Big x={RX} y={RY + 52} s={t >= p73 ? `${Math.round(v)}%` : "?"} size={150} c={t >= p73 ? "#fff" : W(0.5)} />
    </g>
    {t >= p73 + 1 && <><Rings x={RX} y={RY} t={t} at={p73 + 1} c={POS} R={420} n={3} /><Halo x={RX} y={RY} t={t} at={p73 + 1} c={POS} r0={RR + 30} R={110} /></>}
    {t >= w73 && <Pulse x={RX} y={RY} t={t} at={w73} c={POS} R={330} n={2} />}
    <PP x={RX} y={730} s="press conference" bg={POS} t={t} at={p73} size={38} />
    <Pop x={RX} y={800} t={t} at={bigger - 0.1}><Lb x={RX} y={808} s="made the bigger move" size={32} c={W(0.85)} /></Pop>
    <Lb x={452} y={720} s="statement vs presser" size={30} c={W(0.5)} o={rp(t, dec, 0.4)} />
  </Svg>;
};

// ── x2 → joke2 · statement ~0.25 % vs presser ~0.48 % (frame ~) TO SCALE; x2 PILL_UP "×2" springs up over the bars, XMeter needle 1 → 2 (no value);
// opp GLITCH: TwoReads (inner GOLD statement, outer POS presser) jitters, the outer arrow FLIPS on "opposite"; "opposite way", "nearly half · ~48%".
// b = [x2, twice, big, opp, opposite, nearly]
export const D7Twice: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [x2, twice, , opp, opposite, nearly] = b; const Y0 = 720, K = 700;
  const g1 = rp(t, 0.05, 0.6, EZ), g2 = rp(t, 0.25, 0.7, EZ); const h1 = Q.fed.sizeStatement * K, h2 = Q.fed.sizePresser * K;
  const gl = t >= opp && t < opp + 0.45; const jx = gl ? Math.sin(t * 95) * 16 : 0; const TX = 1490, TY = 420;
  return <Svg>
    <line x1={200} x2={680} y1={Y0} y2={Y0} stroke={W(0.6)} strokeWidth={1.6} />
    <Bar x={330} y0={Y0} w={150} h={h1} e={g1} c={GOLD} />
    <Bar x={560} y0={Y0} w={150} h={h2} e={g2} c={POS} />
    <Big x={330} y={Y0 - h1 * g1 - 24} s={`~${Q.fed.sizeStatement}%`} size={54} c={GOLD} o={rp(t, 0.4, 0.3)} />
    <Big x={560} y={Y0 - h2 * g2 - 24} s={`~${Q.fed.sizePresser}%`} size={54} c={POS} o={rp(t, 0.7, 0.3)} />
    <Lb x={330} y={Y0 + 46} s="statement" size={30} c={GOLD} />
    <Lb x={560} y={Y0 + 46} s="presser" size={30} c={POS} />
    <Lb x={445} y={Y0 + 90} s="typical move" size={28} c={W(0.55)} />
    <PP x={445} y={190} s={`×${Q.fed.x}`} bg={POS} t={t} at={x2} size={60} />
    {t >= twice && <Pulse x={445} y={190} t={t} at={twice} c={POS} R={180} n={2} />}
    <XMeter t={t} x={960} y={430} r={150} v={Q.fed.x} from={1} at={x2 + 0.1} d={0.8} c={POS} showVal={false} e={rp(t, 0, 0.6)} />
    <Lb x={960} y={560} s="× the statement" size={30} c={W(0.7)} />
    {/* two reads: opposite way */}
    <g transform={`translate(${jx},0)`}>
      <TwoReads t={t} x={TX} y={TY} r={190} e={rp(t, 0.3, 0.6)} flip={rp(t, opposite, 0.3)} labels={false} o={0.95} />
      {gl && [0, 1, 2].map((k) => <rect key={k} x={TX - 240} y={TY - 120 + k * 90 + Math.sin(t * 60 + k) * 20} width={480} height={6} fill={NEG} opacity={0.6} />)}
    </g>
    <Lb x={TX} y={TY + 10} s="statement" size={28} c={GOLD} />
    <Lb x={TX} y={TY + 250} s="presser" size={30} c={POS} />
    {t >= opposite && <Rings x={TX} y={TY} t={t} at={opposite} c={NEG} R={320} n={3} />}
    <PP x={TX} y={740} s="opposite way" bg={NEG} t={t} at={opposite - 0.1} size={38} />
    <PP x={TX} y={830} s={`nearly half · ~${Q.fed.opposite}%`} t={t} at={nearly - 0.1} size={36} />
  </Svg>;
};

// ── joke2 → hook · the statement = a small GOLD film frame ("trailer"), the press conference = a big POS screen ("movie"); joke3 IMPACT_SOFT: the
// screen lights + stamp "TRAILER ≠ MOVIE"; riser charge into the hook (a ring tightens). b = [trailer, joke3, movie, hook]
export const D7Trailer: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [trailer, joke3, movie, hook] = b; const on = rp(t, joke3, 0.4, EZ); const ch = rp(t, hook - 2, 2, EIO);
  return <Svg>
    <Pop x={500} y={420} t={t} at={0.05}><FilmFrame t={t} x={500} y={420} w={300} h={190} c={GOLD} /></Pop>
    <Lb x={500} y={280} s="statement" size={34} c={GOLD} o={rp(t, 0.1, 0.3)} />
    <PP x={500} y={590} s="trailer" bg={GOLD} t={t} at={trailer - 0.1} size={40} />
    <FilmFrame t={t} x={1280} y={420} w={640} h={380} c={on > 0 ? POS : W(0.35)} dash={on <= 0} e={rp(t, 0.2, 0.4)} />
    {on > 0 && <g opacity={on}><FilmFrame t={t} x={1280} y={420} w={640} h={380} c={POS} /></g>}
    <Lb x={1280} y={190} s="press conference" size={34} c={POS} o={rp(t, joke3 - 0.1, 0.3)} />
    <PP x={1280} y={680} s="movie" bg={POS} t={t} at={movie - 0.1} size={40} />
    {[-1, 1].map((sg) => <line key={sg} x1={650} y1={420 + sg * 60} x2={960} y2={420 + sg * 190 * on} stroke={GOLD} strokeOpacity={0.35 * on} strokeWidth={2} strokeDasharray="4 8" />)}
    {t >= joke3 && <Rings x={1280} y={420} t={t} at={joke3} c={POS} R={420} n={3} />}
    <Stamp x={960} y={810} t={t} at={joke3 + 0.05} s="TRAILER ≠ MOVIE" c={C.peach} size={48} />
    {ch > 0 && <circle cx={960} cy={440} r={lerp(900, 300, ch)} fill="none" stroke={C.peach} strokeOpacity={0.7 * ch} strokeWidth={1.5 + 4 * ch} />}
  </Svg>;
};

// ── hook → end · a field of strategy dots slams in on the riser end (no count, no values) + "?"; "strategies" / "on news days?".
// b = [hook, strategies, news]
export const D7Hook: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [hook, strat, news] = b;
  return <Svg>
    <TickRing x={720} y={450} r={310} t={t} n={120} major={10} c={W(0.35)} e={rp(t, hook, 0.6)} />
    <Sun t={t} x={720} y={450} r={280} n={1000} e={rp(t, hook, 0.7, EIO)} c={W(0.75)} dot={2.6} />
    {t >= hook && <Rings x={720} y={450} t={t} at={hook} c={C.peach} R={520} n={3} />}
    {t >= news && <Sun t={t} x={720} y={450} r={280} n={1000} e={1} c={GOLD} dot={2.6} o={0.35 + 0.25 * Math.sin((t - news) * 6)} />}
    <PP x={560} y={820} s="strategies" t={t} at={strat - 0.1} size={38} />
    <PP x={880} y={820} s="on news days?" bg={GOLD} t={t} at={news - 0.1} size={38} />
    <QMark t={t} x={1480} y={440} size={300} at={hook} fs={false} />
  </Svg>;
};

export { LILAC, LogoAt, Rays, drift };
