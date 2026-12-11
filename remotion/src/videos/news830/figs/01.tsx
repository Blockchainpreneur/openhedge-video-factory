// NEWS830 v1 · 01_cold — the impossible question. Oct 13, 2022, 8:30 am, hot inflation: Nasdaq futures −379 points in 60 s, then close higher.
// So I tested 210 releases. Then the 4 promises and "accident or pattern?".
// Printed numbers: 8:30 (SRC.oct22.time), −379 pts (SRC.oct22.drop), 60 s (SRC.oct22.secs), 210 = 52 + 80 + 78 (SRC.cal), Oct 13, 2022, 50× (SRC.q1.x).
// NO intraday path: the Oct-2022 day is ONLY labelled anchors (8:30 → −379 in 60 s → low → close above the 8:30 level), dashed, no y values. No strategy failure is hinted.
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display, Link, Pulse, TickRing, arc, count, MINUS, Clock } from "../motifs";
import { QMark } from "../story";
import { Pop, back, drift } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { WHalo, Charge, Shutter, Glitch, Streams } from "../../trump/figs/01";
import { LogoAt } from "../../gpt2/media";
import { SRC } from "../data";

const O = SRC.oct22, K = SRC.cal;
export { WHalo, Charge, Shutter, Glitch, Streams };

// ───────────── shared (also used by figs/02, figs/03) ─────────────
/** Oct-13-2022 anchors as fractions of a w×h box: 8:30 release · after 60 s (−379) · low (9:33) · close (above the 8:30 level). Schematic: NO y values. */
export const OCT_A: [number, number][] = [[0, 0.30], [0.06, 0.62], [0.40, 0.80], [1, 0.12]];
export const octPt = (i: number, x: number, y: number, w: number, h: number) => [x + OCT_A[i][0] * w, y + OCT_A[i][1] * h] as const;

/** the Oct-2022 day as a DASHED anchor polyline. e1 drop (coral), e2 slide to the low (neutral), e3 rise to the close (mint when `mint`), ref = dashed 8:30 level. */
export const OctPath: React.FC<{ t: number; x: number; y: number; w: number; h: number; e1?: number; e2?: number; e3?: number; ref?: number; mint?: number; o?: number; sw?: number; dots?: boolean }> =
  ({ t, x, y, w, h, e1 = 1, e2 = 1, e3 = 1, ref = 1, mint = 0, o = 1, sw = 3.2, dots = true }) => {
  const P = [0, 1, 2, 3].map((i) => octPt(i, x, y, w, h));
  const seg = (a: number, e: number, col: string, wd = sw) => { if (e <= 0.001) return null; const [x0, y0] = P[a], [x1, y1] = P[a + 1]; const ex = lerp(x0, x1, c01(e)), ey = lerp(y0, y1, c01(e));
    const D = `M${x0},${y0} L${ex},${ey}`;
    return <g><path d={D} stroke={col} strokeOpacity={0.12} strokeWidth={wd * 5} strokeLinecap="round" />
      <path d={D} stroke={col} strokeWidth={wd} strokeDasharray="12 9" strokeLinecap="round" />
      {e < 1 && <circle cx={ex} cy={ey} r={wd * 2.4} fill={col} />}</g>; };
  const riseC = mint > 0 ? POS : W(0.75);
  return <g opacity={o}>
    {ref > 0 && <line x1={P[0][0]} x2={lerp(P[0][0], x + w + 20, c01(ref))} y1={P[0][1]} y2={P[0][1]} stroke={W(0.3)} strokeWidth={1.6} strokeDasharray="3 8" />}
    {seg(0, e1, NEG)}
    {seg(1, e2, W(0.75))}
    {seg(2, e3, riseC, sw + (mint > 0 ? 1 : 0))}
    {mint > 0 && e3 > 0 && <path d={`M${P[2][0]},${P[2][1]} L${lerp(P[2][0], P[3][0], c01(e3))},${lerp(P[2][1], P[3][1], c01(e3))}`} stroke={POS} strokeOpacity={0.2 * mint} strokeWidth={sw * 9} strokeLinecap="round" />}
    {dots && P.map(([px, py], i) => { const vis = i === 0 ? 1 : i === 1 ? (e1 >= 1 ? 1 : 0) : i === 2 ? (e2 >= 1 ? 1 : 0) : (e3 >= 1 ? 1 : 0); if (!vis) return null;
      const col = i === 0 ? GOLD : i === 1 ? NEG : i === 3 && mint > 0 ? POS : "#fff";
      return <g key={i}><circle cx={px} cy={py} r={sw * 3 + Math.sin(t * 4 + i)} fill={col} /><circle cx={px} cy={py} r={sw * 6} fill="none" stroke={col} strokeOpacity={0.35} strokeWidth={1.5} /></g>; })}
  </g>;
};

/** 210 release dots in a ring (two rows), to scale by type: 52 Fed (TEAL) · 80 inflation (GOLD) · 78 jobs (POS). `at` = pop start (0.6 s stagger), labels optional. */
export const RING_COL = [TEAL, GOLD, POS];
export const RING_K = [{ k: "Fed", n: K.fed }, { k: "inflation", n: K.cpi }, { k: "jobs", n: K.jobs }];
export const Ring210: React.FC<{ t: number; x: number; y: number; r: number; at?: number; d?: number; o?: number; labels?: number; dot?: number; hl?: number; pulse?: number }> =
  ({ t, x, y, r, at = 0, d = 0.6, o = 1, labels = 0, dot = 5, hl, pulse }) => {
  const N = K.total; const half = Math.ceil(N / 2);
  const typ = (i: number) => (i < K.fed ? 0 : i < K.fed + K.cpi ? 1 : 2);
  return <g opacity={o}>
    {Array.from({ length: N }, (_, i) => { const idx = Math.floor(i / 2), row = i % 2; const f = idx / half; const a = -Math.PI / 2 + f * Math.PI * 2 + t * 0.04;
      const s = back(t, at + f * d, 0.35); if (s <= 0.001) return null; const rr = r + row * 26; const ty = typ(i); const col = RING_COL[ty];
      const pz = pulse !== undefined && t >= pulse ? 1 + 0.6 * Math.exp(-((t - pulse - f * 0.5) ** 2) * 40) : 1;
      const dim = hl === undefined || hl === ty ? 1 : 0.3;
      return <circle key={i} cx={x + Math.cos(a) * rr} cy={y + Math.sin(a) * rr} r={dot * s * pz} fill={col} opacity={dim * (0.7 + 0.3 * Math.sin(t * 2.2 + i * 0.37))} />; })}
    {labels > 0 && RING_K.map((g, j) => { const f0 = j === 0 ? 0 : j === 1 ? K.fed : K.fed + K.cpi; const mid = (f0 + g.n / 2) / N; const a = -Math.PI / 2 + mid * Math.PI * 2 + t * 0.04;
      const lx = x + Math.cos(a) * (r + 100), ly = y + Math.sin(a) * (r + 100) + 12; const dim = hl === undefined || hl === j ? 1 : 0.35;
      return <g key={j} opacity={c01(labels) * dim}><Lb x={lx} y={ly} s={`${g.k} ${g.n}`} size={34} c={RING_COL[j]} /></g>; })}
  </g>;
};

/** one GOLD lap of a 60-tick ring between at and at+d (the first minute), centre counter "NN s". */
export const LapRing: React.FC<{ t: number; x: number; y: number; r: number; at: number; d: number; e?: number; label?: boolean }> = ({ t, x, y, r, at, d, e = 1, label = true }) => {
  const u = rp(t, at, d, (q) => q); const ee = c01(e); const a = -Math.PI / 2 + u * Math.PI * 2; const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
  return <g opacity={ee}>
    <TickRing x={x} y={y} r={r + 18} t={t} n={60} major={5} c={W(0.45)} spin={0} e={ee} />
    <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.5)" stroke={GOLD} strokeOpacity={0.35} strokeWidth={1.6} />
    {u > 0.002 && <path d={arc(x, y, r, 0, Math.min(0.9999, u))} fill="none" stroke={GOLD} strokeWidth={5} strokeLinecap="round" />}
    <circle cx={px} cy={py} r={10 + 2 * Math.sin(t * 8)} fill={GOLD} />
    {label && <Big x={x} y={y + 18} s={`${Math.round(u * O.secs)} s`} size={r * 0.5} c={u >= 1 ? GOLD : "#fff"} />}
  </g>;
};

/** hand-sized calendar page "OCT | 13". */
export const CalPage: React.FC<{ x: number; y: number; t: number; mon?: string; day?: string; s?: number }> = ({ x, y, t, mon = "OCT", day = "13", s = 1 }) =>
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-100} y={-90} width={200} height={180} rx={18} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.2} />
    <rect x={-100} y={-90} width={200} height={50} rx={18} fill={W(0.12)} />
    {[-50, 50].map((k) => <line key={k} x1={k} x2={k} y1={-104} y2={-76} stroke="#fff" strokeWidth={4} strokeLinecap="round" />)}
    <Lb x={0} y={-53} s={mon} size={32} c={C.peach} />
    <Big x={0} y={70} s={day} size={110} />
    <circle cx={0} cy={22} r={84 + 3 * Math.sin(t * 3)} fill="none" stroke={W(0.12)} strokeWidth={1.2} strokeDasharray="2 8" />
  </g>;

/** a rotated rubber stamp (slams in at `at`). */
export const Stamp: React.FC<{ x: number; y: number; t: number; at: number; s: string; c?: string; size?: number; rot?: number }> = ({ x, y, t, at, s, c = POS, size = 40, rot = -7 }) => {
  if (t < at) return null; const sl = slam(t, at); const k = lerp(1, 1.5, (sl - 1) / 1.2); const w = s.length * size * 0.62 + size * 1.6, h = size * 1.9;
  return <g transform={`translate(${x},${y}) rotate(${rot}) scale(${k})`} opacity={c01((t - at) / 0.08)}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={4} />
    <rect x={-w / 2 + 8} y={-h / 2 + 8} width={w - 16} height={h - 16} rx={8} fill="none" stroke={c} strokeOpacity={0.5} strokeWidth={1.5} />
    <text x={0} y={size * 0.36} textAnchor="middle" fill={c} fontFamily={display} fontWeight={600} fontSize={size} letterSpacing="0.06em">{s}</text>
  </g>;
};

/** the small 8:30 market clock used as the persistent corner motif. */
export const Clock830: React.FC<{ t: number; x: number; y: number; r: number; o?: number; e?: number }> = ({ t, x, y, r, o = 1, e = 1 }) =>
  <Clock t={t} x={x} y={y} r={r} e={e} o={o} hand={30} time={false} marks={[{ m: 30, k: "8:30", c: GOLD }]} />;

// ── q1 → q4 · SLAM the 8:30 market clock + huge "8:30 AM"; q1b the hero flies to the chart's 8:30 anchor, Nasdaq logo + "NASDAQ FUTURES";
// q2 glitch_down + ROLL 1.0 s "−379" (lands with drop_bass), q2b one GOLD lap "60 s", q3 riser into the low, q3b mint "closed higher".
// b = [A, q1b, futures, drop, q2, points, q2b, sixty, seconds, q3, close, q3b]
export const C1Open: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [am, q1b, fut, drop, q2, pts, q2b, sixty, secs, q3, close, q3b] = b;
  const land = q2 + 1.0; const mv = rp(t, q1b - 0.05, 0.55, EIO);
  const cx = lerp(660, 380, mv), cy = lerp(470, 360, mv), cr = lerp(280, 170, mv);
  const sl = slam(t, 0); const k = sl > 0 ? lerp(1, 1.22, (sl - 1) / 1.2) : 1;
  const X = 820, Y = 250, Wd = 940, H = 420; const [p0x, p0y] = octPt(0, X, Y, Wd, H), [p1x, p1y] = octPt(1, X, Y, Wd, H), [p2x, p2y] = octPt(2, X, Y, Wd, H), [p3x, p3y] = octPt(3, X, Y, Wd, H);
  const e1 = rp(t, drop, 0.4, EIO), e2 = rp(t, secs + 0.05, q3 - secs - 0.1, EIO), e3 = rp(t, q3, q3b - q3, EIO);
  const sx = shake(t, q2, 16) + shake(t, land, 22);
  const v = Math.round(count(t, q2, 1.0, O.drop)); const nk = t >= land ? 1 + 0.12 * Math.exp(-(t - land) * 7) : 1;
  const heroX = lerp(1400, p0x, mv), heroY = lerp(560, p0y - 66, mv), heroS = lerp(250, 44, mv);
  const dimNum = 1 - 0.45 * rp(t, q3b, 0.4);
  return <>
    <Svg>
      <g transform={`translate(${sx},0)`}>
        {/* the market clock (hero → corner) */}
        <g transform={`translate(${cx},${cy}) scale(${t < q1b ? k : 1}) translate(${-cx},${-cy})`}>
          <Clock t={t} x={cx} y={cy} r={cr} e={rp(t, 0, 0.4)} hand={30 * rp(t, 0.02, 0.4, EIO)} time={false} marks={[{ m: 30, k: "8:30", c: GOLD }]} />
        </g>
        <Rings x={660} y={470} t={t} at={0} c={GOLD} R={620} n={4} />
        {t >= am + 0.38 && t < q1b + 0.3 && <Pulse x={cx} y={cy} t={t} at={am + 0.38} c={GOLD} R={300} n={2} />}
        {/* huge 8:30 AM → flies onto the 8:30 anchor */}
        <g opacity={rp(t, 0, 0.12)}><Big x={heroX} y={heroY} s="8:30" size={heroS} c={GOLD} /></g>
        <Pop x={1400} y={680} t={t} at={am - 0.05} out={q1b - 0.1}><Big x={1400} y={700 + drift(t, 0, 4)} s="AM" size={110} /></Pop>
        {/* the Oct-2022 day: dashed anchors only */}
        <g opacity={rp(t, q1b, 0.4)}>
          <OctPath t={t} x={X} y={Y} w={Wd} h={H} e1={e1} e2={e2} e3={e3} ref={rp(t, q1b + 0.1, 0.6, EIO)} mint={t >= q3 ? 1 : 0} />
          <TickRing x={p0x} y={p0y} r={46} t={t} n={36} major={6} c={GOLD} spin={40} o={0.7} />
        </g>
        {t >= q1b && <Rings x={p0x} y={p0y} t={t} at={q1b + 0.2} c={GOLD} R={260} n={3} />}
        <Streams t={t} x0={1840} x1={p0x + 50} ys={[200, 330, 470, 600]} ty={p0y} c={GOLD} o={rp(t, q1b, 0.3) * (1 - rp(t, drop, 0.4)) * 0.8} />
        <Link x1={560} y1={735} x2={p0x - 30} y2={p0y + 30} t={t} at={fut} d={0.35} c={GOLD} bend={-0.15} />
        <Pop x={380} y={740} t={t} at={fut - 0.05}><Pill x={380} y={740 + drift(t, 1, 3)} s="NASDAQ FUTURES" size={36} /></Pop>
        {/* q2 · the drop + ROLL */}
        <Glitch t={t} at={q2} c={NEG} />
        {t >= q2 && <Rings x={p1x} y={p1y} t={t} at={q2} c={NEG} R={420} n={4} />}
        <Link x1={p1x + 10} y1={p1y + 20} x2={930} y2={650} t={t} at={q2} d={0.3} c={NEG} bend={0.1} />
        <g opacity={rp(t, q2 - 0.05, 0.12) * dimNum} transform={`translate(1000,740) scale(${nk}) translate(-1000,-740)`}>
          <Big x={1000} y={810} s={`${MINUS}${v}`} size={190} c={NEG} />
        </g>
        {t >= land && <WHalo x={1000} y={745} w={560} h={170} t={t} at={land} c={NEG} R={120} />}
        <g opacity={dimNum}><Pop x={1340} y={790} t={t} at={pts - 0.05}><Pill x={1340} y={790} s="points" size={44} bg={NEG} /></Pop></g>
        {/* q2b · one lap = sixty seconds */}
        <g opacity={rp(t, q2b - 0.05, 0.2) * (1 - 0.5 * rp(t, q3b, 0.4))}>
          <LapRing t={t} x={1590} y={700} r={96} at={q2b} d={secs + 0.2 - q2b} />
          <Link x1={1590} y1={585} x2={p0x + 40} y2={p0y + 50} t={t} at={q2b} d={0.35} c={GOLD} bend={0.25} />
        </g>
        {t >= sixty && t < secs + 0.9 && <Pulse x={1590} y={700} t={t} at={sixty} c={GOLD} R={170} n={2} />}
        {t >= secs + 0.2 && <Rings x={1590} y={700} t={t} at={secs + 0.2} c={GOLD} R={260} n={3} />}
        {/* q3 · riser into the low, then the rise past the 8:30 level */}
        <Charge x={p2x} y={p2y} t={t} end={q3} d={0.9} c={POS} R={320} />
        {t >= q3 && <Rings x={p2x} y={p2y} t={t} at={q3} c={POS} R={360} n={3} />}
        {t >= close && <Pulse x={p3x} y={p3y} t={t} at={close} c={POS} R={160} n={2} />}
        {t >= q3b && <><Rings x={p3x} y={p3y} t={t} at={q3b} c={POS} R={520} n={4} /><WHalo x={1600} y={210} w={360} h={70} t={t} at={q3b} c={POS} R={80} /></>}
        <Pop x={1600} y={210} t={t} at={q3b - 0.05}><Pill x={1600} y={210 + drift(t, 2, 3)} s="closed higher" size={46} bg={POS} /></Pop>
      </g>
    </Svg>
    <LogoAt slug="nasdaq" t={t} at={q1b - 0.05} x={380} y={640} h={56} />
  </>;
};

// ── q4 → q6 · the day shrinks into one GOLD dot (one release); q4b ROLL 1.0 s "210" (ding), q5 pop_bubble_multi: 210 dots pop in a ring (52 TEAL · 80 GOLD · 78 mint, to scale);
// find/out/why: a scan sweeps the ring, "?" lands.   b = [q4, tested, q4b, releases, q5, find, out, why]
export const C4Tested: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [q4, tested, q4b, rel, q5, find, out, why] = b; const land = q4b + 1.0;
  const RX = 960, RY = 470, R = 280;
  const col = rp(t, q4 - 0.2, 0.9, EIO); const v = Math.round(count(t, q4b, 1.0, K.total)); const nk = t >= land ? 1 + 0.1 * Math.exp(-(t - land) * 7) : 1;
  const scan = rp(t, find, why - find + 0.3, EIO);
  return <Svg>
    {/* the Oct-2022 day collapses into one dot of the ring */}
    {col < 1 && <g opacity={1 - col * 0.7} transform={`translate(${lerp(1290, RX, col)},${lerp(460, RY - R, col)}) scale(${lerp(1, 0.08, col)}) translate(-1290,-460)`}>
      <OctPath t={t} x={820} y={250} w={940} h={420} mint={1} /></g>}
    <TickRing x={RX} y={RY} r={R - 40} t={t} n={120} major={10} c={W(0.3)} spin={t >= tested ? 14 : 3} e={rp(t, 0.1, 0.6)} />
    <Clock830 t={t} x={250} y={300} r={120} e={rp(t, 0, 0.5)} />
    <Link x1={330} y1={390} x2={RX - R - 10} y2={RY + 20} t={t} at={tested} d={0.4} c={GOLD} bend={0.15} />
    {[0, 26].map((dr2) => <circle key={dr2} cx={RX} cy={RY} r={R + dr2} fill="none" stroke={W(0.5)} strokeWidth={2.2} strokeDasharray="3 8" opacity={rp(t, 0.2 + dr2 / 60, 0.5) * (1 - rp(t, q5 + 0.3, 0.4))} />)}
    <Ring210 t={t} x={RX} y={RY} r={R} at={q5} d={0.6} labels={rp(t, q5 + 0.4, 0.4)} pulse={find} />
    {t >= q5 && <Rings x={RX} y={RY} t={t} at={q5} c="#fff" R={460} n={3} />}
    {scan > 0 && scan < 1 && <path d={arc(RX, RY, R + 50, scan - 0.12 < 0 ? 0 : scan - 0.12, Math.max(0.001, scan))} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" />}
    <Pop x={RX} y={330} t={t} at={tested - 0.05}><Lb x={RX} y={330} s="tested" size={48} c={POS} /></Pop>
    <g opacity={rp(t, q4b - 0.05, 0.15)} transform={`translate(${RX},${RY}) scale(${nk}) translate(${-RX},${-RY})`}><Big x={RX} y={RY + 70} s={String(v)} size={210} /></g>
    {t >= land && <WHalo x={RX} y={RY} w={380} h={170} t={t} at={land} c="#fff" R={90} />}
    <Pop x={RX} y={610} t={t} at={rel - 0.05}><Pill x={RX} y={610} s="releases" size={46} /></Pop>
    {t >= why && <Pulse x={1600} y={470} t={t} at={why} c={C.peach} R={260} n={3} />}
    <QMark t={t} x={1600} y={470} size={220} at={why - 0.05} fs={false} />
    <Link x1={RX + R + 40} y1={RY} x2={1500} y2={RY} t={t} at={out} d={0.3} c={C.peach} />
  </Svg>;
};

/** ECG / heartbeat line (scrolls). amp in px, col colour. */
const Ecg: React.FC<{ t: number; x0: number; x1: number; y: number; amp: number; col: string; o?: number }> = ({ t, x0, x1, y, amp, col, o = 1 }) => {
  const pts: string[] = []; for (let x = x0; x <= x1; x += 5) { const u = (((x - x0) / 290 - t * 0.9) % 1 + 1) % 1;
    const g = u < 0.44 ? 0 : u < 0.47 ? (u - 0.44) / 0.03 * 0.25 : u < 0.5 ? 0.25 - (u - 0.47) / 0.03 * 1.25 : u < 0.53 ? -1 + (u - 0.5) / 0.03 * 1.45 : u < 0.57 ? 0.45 - (u - 0.53) / 0.04 * 0.45 : 0;
    pts.push(`${pts.length ? "L" : "M"}${x},${(y + g * amp).toFixed(1)}`); }
  const D = pts.join(" ");
  return <g opacity={o}><path d={D} fill="none" stroke={col} strokeOpacity={0.14} strokeWidth={12} /><path d={D} fill="none" stroke={col} strokeWidth={2.6} strokeLinejoin="round" /></g>;
};

// ── q6 → o1 · paper_slide: calendar "OCT 13" + "2022"; q6b punch + heartbeat: GOLD "inflation" pill + ECG spikes; hot → coral "hot";
// q7 drop_bass: coral "BAD NEWS" drops; q7b riser→pill_up: mint "MARKET UP" rises and the two pills SWAP on "up" (the paradox).
// b = [q6, twenty22, q6b, hot, q7, news, q7b, up]
export const C6Paradox: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [q6, y22, q6b, hot, q7, news, q7b, up] = b;
  const cin = back(t, q6, 0.5); const calX = lerp(-200, 330, c01(cin)) + (cin > 1 ? (cin - 1) * 40 : 0);
  const amp = t < q6b ? 18 : t < hot ? lerp(18, 70, rp(t, q6b, 0.25)) : lerp(70, 120, rp(t, hot, 0.25));
  const ecgC = t >= hot ? NEG : GOLD; const sx = shake(t, q6b, 10) + shake(t, q7, 20);
  const bdY = lerp(-120, 560, c01(back(t, q7, 0.5))) + lerp(0, 170, rp(t, up, 0.5, EIO));
  const muY = lerp(980, 730, c01(back(t, q7b, 0.5))) - lerp(0, 170, rp(t, up, 0.5, EIO));
  const bdO = t >= q7 ? 1 - 0.45 * rp(t, up, 0.5) : 0;
  return <Svg><g transform={`translate(${sx},0)`}>
    <Shutter x={calX} y={300} w={220} h={200} t={t} at={q6 + 0.25} />
    <CalPage x={calX} y={300} t={t} />
    <Pop x={330} y={470} t={t} at={y22 - 0.05}><Pill x={330} y={470 + drift(t, 0, 3)} s="2022" size={48} /></Pop>
    {t >= y22 && <Rings x={330} y={300} t={t} at={y22} c="#fff" R={240} n={2} />}
    <Clock830 t={t} x={330} y={720} r={105} e={rp(t, 0.05, 0.5)} />
    {/* inflation · hot */}
    <Ecg t={t} x0={600} x1={1800} y={330} amp={amp} col={ecgC} o={rp(t, 0.1, 0.4) * (t >= q7 ? 1 - 0.5 * rp(t, q7, 0.3) : 1)} />
    {t >= q6b && <Rings x={1000} y={170} t={t} at={q6b} c={GOLD} R={360} n={3} />}
    <Pop x={960} y={170} t={t} at={q6b - 0.05}><Pill x={960} y={170 + drift(t, 1, 3)} s="inflation" size={52} bg={GOLD} /></Pop>
    <Pop x={1330} y={170} t={t} at={hot - 0.05}><Pill x={1330} y={170 + drift(t, 2, 3)} s="hot" size={60} bg={NEG} /></Pop>
    {t >= hot && <Pulse x={1330} y={170} t={t} at={hot} c={NEG} R={200} n={2} />}
    <Link x1={460} y1={300} x2={800} y2={180} t={t} at={q6b} d={0.35} c={GOLD} bend={-0.1} />
    {/* the paradox: BAD NEWS ↓ vs MARKET UP ↑ */}
    {t >= q7 && <Rings x={1000} y={560} t={t} at={q7} c={NEG} R={480} n={4} />}
    <g opacity={bdO}>
      <Pill x={1000} y={bdY} s="BAD NEWS" size={64} bg={NEG} />
      <path d={`M1240,${bdY - 34} V${bdY + 30} M1218,${bdY + 8} L1240,${bdY + 32} L1262,${bdY + 8}`} fill="none" stroke={NEG} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
    </g>
    {t >= news && t < q7b && <Pulse x={1000} y={560} t={t} at={news} c={NEG} R={260} n={2} />}
    <Charge x={1000} y={730} t={t} end={q7b} d={0.9} c={POS} R={420} />
    {t >= q7b && <g>
      <Pill x={1000} y={muY} s="MARKET UP" size={64} bg={POS} />
      <path d={`M1250,${muY + 34} V${muY - 30} M1228,${muY - 8} L1250,${muY - 32} L1272,${muY - 8}`} fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      <Rings x={1000} y={730} t={t} at={q7b} c={POS} R={480} n={3} />
    </g>}
    {t >= up && <><Rings x={1000} y={560} t={t} at={up + 0.3} c={POS} R={520} n={4} /><WHalo x={1000} y={560} w={420} h={110} t={t} at={up + 0.35} c={POS} R={90} /></>}
    {/* the mini day: drop then the close above 8:30 glows on q7b */}
    <OctPath t={t} x={1450} y={520} w={340} h={220} sw={2.4} mint={t >= q7b ? 1 : 0} o={0.55 + 0.45 * rp(t, q7b, 0.3)}
      e1={rp(t, q6 + 0.3, 0.5)} e2={rp(t, q6 + 0.8, 0.5)} e3={rp(t, q7b - 0.2, 0.6, EIO)} />
  </g></Svg>;
};

/** top memory pill "210 releases". */
export const RelTop: React.FC<{ t: number; at?: number }> = ({ t, at = 0 }) => <Svg><Pop x={960} y={112} t={t} at={at}><Pill x={960} y={112} s={`${K.total} releases`} size={40} /></Pop></Svg>;

/** extras over Promises4 (xs 330/750/1170/1590, y 470). */
export const PromX: React.FC<{ t: number; i: number; b: number[] }> = ({ t, i, b }) => {
  const xs = [330, 750, 1170, 1590]; const X = xs[i], Y = 470;
  if (i === 0) { const [o1, sev, hrs, o1b, fifty, times, mov] = b; // 17 hours, 50× the movement
    return <Svg>
      {t >= o1 && <Rings x={X} y={Y} t={t} at={o1} c={POS} R={300} n={3} />}
      {t >= sev && <Pulse x={X} y={Y} t={t} at={sev} c={POS} R={220} n={2} />}
      {hrs > 0 && <path d={arc(X, Y, 150, 0, Math.max(0.001, rp(t, hrs, 0.5, EIO) * 0.999))} fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" opacity={rp(t, hrs, 0.1)} />}
      {t >= o1b && <Rings x={X} y={770} t={t} at={o1b} c={GOLD} R={260} n={3} />}
      <Pop x={X} y={770} t={t} at={o1b - 0.05}><Pill x={X} y={770 + drift(t, 0, 3)} s={`${SRC.q1.x}× the movement`} size={42} bg={GOLD} /></Pop>
      {t >= fifty && <path d={arc(X, Y, 172, (t * 0.7) % 1, (t * 0.7) % 1 + 0.25)} fill="none" stroke={GOLD} strokeWidth={5} strokeLinecap="round" />}
      {t >= times && <Pulse x={X} y={Y} t={t} at={times} c={GOLD} R={260} n={2} />}
      <Link x1={X + 140} y1={Y} x2={xs[1] - 140} y2={Y} t={t} at={mov} d={0.45} c={W(0.5)} />
    </Svg>; }
  if (i === 1) { const [o2, fed, o2b, moves, o3] = b; // what the Fed really moves (TEAL wave); riser charges promise 3 into o3
    return <Svg>
      <Charge x={xs[2]} y={Y} t={t} end={o3} d={0.9} c={POS} R={420} />
      {t >= fed && <Pulse x={X} y={260} t={t} at={fed} c={TEAL} R={160} n={2} />}
      {t >= o2 && <Rings x={X} y={Y} t={t} at={o2} c={TEAL} R={360} n={3} />}
      {t >= o2b && Array.from({ length: 4 }, (_, k) => { const u = c01((t - o2b - k * 0.15) / 1.2); if (u <= 0 || u >= 1) return null;
        return <path key={k} d={Array.from({ length: 41 }, (_, j) => `${j ? "L" : "M"}${X - 400 + j * 20},${Y + Math.sin(j * 0.5 + t * 6) * 40 * (1 - u)}`).join(" ")} fill="none" stroke={TEAL} strokeOpacity={0.8 * (1 - u)} strokeWidth={2.4} transform={`translate(0,${(k - 1.5) * 70 * u})`} />; })}
      <Pop x={X} y={770} t={t} at={o2b - 0.05}><Pill x={X} y={770 + drift(t, 1, 3)} s="really moves" size={42} bg={TEAL} /></Pop>
      {t >= moves && <Pulse x={X} y={Y} t={t} at={moves} c={TEAL} R={260} n={3} />}
      <Link x1={X + 140} y1={Y} x2={xs[2] - 140} y2={Y} t={t} at={moves} d={0.45} c={W(0.5)} />
    </Svg>; }
  const [o3, trade, o3b, luck, test] = b; // the one trade · passed every luck test (stamp + ding)
  return <Svg>
    {t >= o3 && <Rings x={X} y={Y} t={t} at={o3} c={POS} R={320} n={3} />}
    {t >= trade && <Pulse x={X} y={Y} t={t} at={trade} c="#fff" R={200} n={2} />}
    {t >= luck && <path d={arc(X, Y, 160, 0, Math.max(0.001, rp(t, luck, 0.45, EIO) * 0.999))} fill="none" stroke={LILAC} strokeWidth={5} strokeLinecap="round" />}
    {t >= test && <Rings x={X} y={Y} t={t} at={test} c={LILAC} R={300} n={3} />}
    <Stamp x={X} y={780} t={t} at={o3b} s="PASSED EVERY LUCK TEST" c={LILAC} size={36} />
  </Svg>;
};

// ── loop · tension_pulse: "accident?" pill left; loop2 impact_soft: "pattern?" right, the "?" between them; the 210-dot ring breathes behind.
// b = [loop, loop2, pattern]
export const C9Loop: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [lp, lp2, pat] = b;
  return <Svg>
    <Ring210 t={t} x={960} y={470} r={290} at={0} d={0.5} o={0.3} dot={4} />
    <Clock830 t={t} x={190} y={200} r={90} o={0.6} />
    <Pop x={440} y={470} t={t} at={lp - 0.05}><Pill x={440} y={470 + drift(t, 0, 4)} s="accident?" size={58} /></Pop>
    {t >= lp && <Pulse x={440} y={470} t={t} at={lp} c="#fff" R={240} n={2} />}
    <Link x1={600} y1={470} x2={800} y2={470} t={t} at={lp + 0.2} d={0.35} c={W(0.6)} />
    <Pop x={1480} y={470} t={t} at={lp2 - 0.05}><Pill x={1480} y={470 + drift(t, 1, 4)} s="pattern?" size={58} bg={C.peach} /></Pop>
    {t >= lp2 && <Rings x={1480} y={470} t={t} at={lp2} c={C.peach} R={360} n={3} />}
    <Link x1={1300} y1={470} x2={1120} y2={470} t={t} at={lp2 + 0.1} d={0.35} c={C.peach} />
    {t >= pat && <Pulse x={960} y={470} t={t} at={pat} c={C.peach} R={420} n={3} />}
    <QMark t={t} x={960} y={470} size={300} at={lp - 0.1} fs={false} />
  </Svg>;
};
