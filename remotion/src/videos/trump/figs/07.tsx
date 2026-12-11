// TRUMP v1 · 07_podium — Q4 "the biggest posts": #3 Jun 11, 2026 talks with Iran +1.4% in 5 min · #2 Apr 9, 2025 90-day pause +3.5% / +6.9% in 1 hour
// · #1 Oct 10, 2025 4:50 pm Friday 100% tariff on China, almost −1% in 9 min, −$4,675 per contract · Sun 12:43 pm "Don't worry about China…" → +2.1%.
// Then: numbers, not adjectives ("125%": everything). All printed values from SRC.podium / SRC.words2 / narration. PostCard bodies for #3/#2/#1 are the
// sourced topic descriptions (no quote marks); only the Sunday text is a verbatim quote. The 9-minute path is unknown → dashed neutral arrow between two points.
import React from "react";
import { Svg, Lb, Big, Pill, Link, Fly, Pulse, Strike, Glow, TickRing, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, C, display, PostCard, money, count, arc } from "../motifs";
import { Ladder, QMark } from "../story";
import { Pop, Halo, drift, back } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { shake, slam } from "../../exits1/figs/01";
import { SRC } from "../data";

export type B = Record<string, number>;
const P1 = SRC.podium[2], P2 = SRC.podium[1], P3 = SRC.podium[0];

/** mini podium: rank 1 centre, 2 left, 3 right. rev[k-1] = reveal time of rank k; vals[k-1] shown from valAt[k-1]. cur = lit rank. ch = charge 0..1 on rank 1. */
export const Podium: React.FC<{ t: number; x?: number; bot?: number; s?: number; rev: number[]; vals?: string[]; valAt?: number[]; cur?: number; ch?: number; o?: number }> =
  ({ t, x = 960, bot = 880, s = 0.75, rev, vals = ["", "", ""], valAt = [1e9, 1e9, 1e9], cur = 0, ch = 0, o = 1 }) => {
  const H = [150, 110, 80], DX = [0, -190, 190], Wd = 170 * s;
  return <g opacity={o}>
    <line x1={x - 320 * s} x2={x + 320 * s} y1={bot} y2={bot} stroke={W(0.45)} strokeWidth={2} />
    {[0, 1, 2].map((i) => { const on = t >= rev[i]; const e = on ? back(t, rev[i], 0.5) : 1; const h = H[i] * s * (on ? Math.max(0.2, e) : 1); const sx = x + DX[i] * s; const top = bot - h;
      const col = i === 0 ? NEG : POS; const isCur = cur === i + 1; const chv = i === 0 ? ch : 0; const vib = chv * 3 * Math.sin(t * 55);
      return <g key={i} transform={`translate(${vib},0)`}>
        <rect x={sx - Wd / 2} y={top} width={Wd} height={h} rx={8} fill={on ? col : "#fff"} fillOpacity={on ? (isCur ? 0.28 : 0.12) : 0.03 + 0.12 * chv}
          stroke={on ? (isCur ? col : W(0.6)) : chv > 0 ? NEG : W(0.3)} strokeWidth={on && isCur ? 3 : 1.5 + 3 * chv} strokeDasharray={on ? undefined : "5 6"} />
        {isCur && <rect x={sx - Wd / 2 - 6} y={top - 6} width={Wd + 12} height={h + 12} rx={12} fill="none" stroke={col} strokeOpacity={0.15 + 0.08 * Math.sin(t * 4)} strokeWidth={10} />}
        {chv > 0 && !on && <rect x={sx - Wd / 2 - 10 * chv} y={top - 10 * chv} width={Wd + 20 * chv} height={h + 20 * chv} rx={12} fill="none" stroke={NEG} strokeOpacity={0.5 * chv} strokeWidth={3} />}
        <Lb x={sx} y={top + Math.min(h - 10, 42 * s + 14)} s={`#${i + 1}`} size={Math.max(30, 36 * s)} c={on ? "#fff" : W(0.45)} />
        {t >= valAt[i] && vals[i] && <g opacity={rp(t, valAt[i], 0.3)}><Lb x={sx} y={top - 16} s={vals[i]} size={Math.max(30, 34 * s)} c={i === 0 ? C.peach : POS} w={500} /></g>}
      </g>; })}
  </g>;
};

/** "N min" window on a 60-tick minute ring: wedge sweeps 0 → frac between at and at+d. */
const MinRing: React.FC<{ t: number; x: number; y: number; r?: number; frac: number; from?: number; at: number; d?: number; label: string; c?: string; e?: number }> =
  ({ t, x, y, r = 82, frac, from = 0, at, d = 0.6, label, c = POS, e = 1 }) => {
  const f = lerp(from, frac, rp(t, at, d, EIO));
  return <g opacity={c01(e)}>
    <TickRing x={x} y={y} r={r + 14} t={t} n={60} major={5} c={W(0.45)} spin={0} />
    <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.5)" stroke={W(0.25)} strokeWidth={1.4} />
    {f > 0.002 && <path d={`M${x},${y} L${x},${y - r} ${arc(x, y, r, 0, Math.min(0.9999, f)).replace(/^M[^A]+/, "")} Z`} fill={c} fillOpacity={0.22} stroke={c} strokeWidth={2.4} />}
    <Lb x={x} y={y + r + 50} s={label} size={32} c={c} o={rp(t, at, 0.3)} />
  </g>;
};

/** rank badge (ring + "#k"). */
const Rank: React.FC<{ t: number; k: number; at: number; c?: string; x?: number; y?: number }> = ({ t, k, at, c = POS, x = 200, y = 380 }) =>
  <Pop x={x} y={y} t={t} at={at - 0.05} d={0.5}>
    <circle cx={x} cy={y} r={96 + 3 * Math.sin(t * 3)} fill="rgba(4,9,13,0.5)" stroke={c} strokeWidth={2.6} />
    <TickRing x={x} y={y} r={118} t={t} n={36} major={3} c={W(0.35)} />
    <Big x={x} y={y + 40} s={`#${k}`} size={110} c="#fff" />
  </Pop>;

/** clock face: hour hand at h (0..12), minute hand at m (0..60); hands sweep from 12 between at and at+0.8. Optional wedge on the minute ring m0→m1 (`wed` 0..1). */
const Clock: React.FC<{ t: number; x: number; y: number; r: number; h: number; m: number; at?: number; wedge?: [number, number]; wed?: number; stocks?: number; fut?: number; o?: number }> =
  ({ t, x, y, r, h, m, at = 0, wedge, wed = 0, stocks = 0, fut = 0, o = 1 }) => {
  const k = rp(t, at, 0.8, EIO); const ha = (-90 + (lerp(0, h, k) / 12) * 360) * Math.PI / 180; const mm = wedge && wed > 0 ? lerp(wedge[0], wedge[1], wed) : m;
  const ma = (-90 + (lerp(0, mm, k) / 60) * 360) * Math.PI / 180;
  return <g opacity={o}>
    <TickRing x={x} y={y} r={r} t={t} n={60} major={5} c={W(0.55)} spin={0} />
    <circle cx={x} cy={y} r={r * 0.9} fill="rgba(4,9,13,0.55)" stroke={W(0.3)} strokeWidth={1.4} />
    {fut > 0 && <><circle cx={x} cy={y} r={r * 0.8} fill="none" stroke={GOLD} strokeWidth={4} strokeOpacity={0.9 * fut} pathLength={1} strokeDasharray={`${fut} 1`} transform={`rotate(-90 ${x} ${y})`} />
      <circle cx={x} cy={y} r={r * 0.8} fill="none" stroke={GOLD} strokeOpacity={0.12 * fut} strokeWidth={14} /></>}
    {stocks > 0 && <path d={arc(x, y, r * 0.66, 9.5 / 12, lerp(9.5 / 12, 16 / 12, Math.min(1, stocks)))} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={stocks > 1 ? lerp(1, 0.35, c01(stocks - 1)) : 1} />}
    {wedge && wed > 0 && <path d={`M${x},${y} L${x + Math.cos((-90 + wedge[0] * 6) * Math.PI / 180) * r * 0.9},${y + Math.sin((-90 + wedge[0] * 6) * Math.PI / 180) * r * 0.9} ${arc(x, y, r * 0.9, wedge[0] / 60, lerp(wedge[0], wedge[1], wed) / 60).replace(/^M[^A]+/, "")} Z`} fill={NEG} fillOpacity={0.32} stroke={NEG} strokeWidth={2.6} />}
    <line x1={x} y1={y} x2={x + Math.cos(ha) * r * 0.48} y2={y + Math.sin(ha) * r * 0.48} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
    <line x1={x} y1={y} x2={x + Math.cos(ma) * r * 0.78} y2={y + Math.sin(ma) * r * 0.78} stroke={wedge && wed > 0 ? NEG : "#fff"} strokeWidth={3} strokeLinecap="round" />
    <circle cx={x} cy={y} r={9} fill="#fff" />
  </g>;
};

// ── s4 · BIG REVEAL: ladder, question 4 lit, rings burst; the Q4 line pulses on "biggest"; the empty podium rises at the bottom of the ring.
export const N0Ladder: React.FC<{ t: number; b: B }> = ({ t, b }) => <Ladder t={t} step={4}>
  <Rings x={560} y={500} t={t} at={0} c={C.peach} R={620} n={4} />
  {t >= b.big && <Pulse x={1300} y={554} t={t} at={b.big} c={GOLD} R={260} n={2} />}
</Ladder>;

const hold = (t: number, at: number, d: number, v: number) => count(t, at, d, v);
const pc = (v: number) => `+${v.toFixed(1)}%`;

// ── n3 → n2: #3 · Jun 11, 2026 · talks with Iran → +1.4% (pill_up on p14, lands on "four") → 5-min ring → flies to the podium.
export const N3: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const up = rp(t, b.p14, 0.45, EZ); const v = hold(t, b.p14 + 0.1, b.four - b.p14 - 0.05, 1.4);
  return <Svg>
    <Rank t={t} k={3} at={b.three} />
    <PostCard t={t} x={780} y={380} w={820} head={P3.date} body={P3.what} type={rp(t, b.iran, 1.2)} e={rp(t, b.june - 0.1, 0.4)} hl="Iran" />
    <Link x1={1200} y1={380} x2={1340} y2={410} t={t} at={b.p14} d={0.35} c={POS} />
    {t >= b.p14 - 0.05 && <g opacity={up}><Big x={1560} y={lerp(560, 460, up)} s={pc(v)} size={170} c={POS} />
      <Lb x={1560} y={lerp(620, 530, up)} s="in 5 minutes" size={34} c={W(0.8)} o={rp(t, b.five, 0.3)} /></g>}
    {t >= b.four && <Halo x={1560} y={410} t={t} at={b.four + 0.1} c={POS} r0={180} R={140} />}
    <MinRing t={t} x={1560} y={740} frac={5 / 60} at={b.five} label="5 min" e={rp(t, b.three, 0.4)} />
    <g opacity={rp(t, b.three + 0.2, 0.4) * (1 - rp(t, b.p14, 0.25))}><rect x={1330} y={330} width={460} height={190} rx={22} fill="none" stroke={W(0.35)} strokeWidth={2} strokeDasharray="8 8" />
      <Lb x={1560} y={450} s="move?" size={44} c={W(0.4 + 0.2 * Math.sin(t * 4))} /></g>
    <Podium t={t} rev={[1e9, 1e9, b.three]} cur={3} vals={["", "", pc(1.4)]} valAt={[1e9, 1e9, b.min + 0.55]} />
    {t < b.min + 0.55 && <Fly s={pc(1.4)} x1={1560} y1={460} x2={1150} y2={770} t={t} at={b.min} d={0.55} s1={120} s2={34} c={POS} />}
  </Svg>;
};

// ── n2 → n1: #2 · Apr 9, 2025 · 1:18 pm · 90-day pause → +3.5% in 5 min (pill_up) → +6.9% in an hour (cash), ring fills to 1 hour;
// riser: the empty #1 step charges for 2 s into `n1`.
export const N2: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const up = rp(t, b.p35, 0.45, EZ); const v1 = hold(t, b.p35 + 0.1, b.five - b.p35 - 0.05, 3.5); const v2 = hold(t, b.p69 + 0.05, b.nine - b.p69 - 0.05, 6.9);
  const mv = rp(t, b.p69, 0.5, EIO); const ch = rp(t, b.n1 - 2, 2, (x) => x * x);
  return <Svg>
    <Rank t={t} k={2} at={b.two} />
    <PostCard t={t} x={780} y={400} w={820} head={`${P2.date} · ${SRC.apr9.pause}`} body={P2.what} type={rp(t, b.pause - 0.1, 0.8)} e={rp(t, b.april - 0.1, 0.4)} hl="90-day" />
    <Link x1={1200} y1={400} x2={1340} y2={420} t={t} at={b.p35} d={0.35} c={POS} />
    {t >= b.p35 - 0.05 && <g opacity={up * (1 - 0.5 * mv)}><Big x={lerp(1560, 1560, mv)} y={lerp(lerp(580, 470, up), 200, mv)} s={pc(v1)} size={lerp(170, 80, mv)} c={POS} />
      <Lb x={1560} y={lerp(lerp(640, 540, up), 240, mv)} s="in 5 minutes" size={lerp(34, 28, mv)} c={W(0.8)} o={rp(t, b.min5, 0.3)} /></g>}
    {t >= b.p69 && <g>
      <Pop x={1560} y={420} t={t} at={b.p69} d={0.4}><Big x={1560} y={480} s={pc(v2)} size={180} c={POS} /></Pop>
      <Lb x={1560} y={550} s="in 1 hour" size={34} c={W(0.85)} o={rp(t, b.hour, 0.3)} />
      <Halo x={1560} y={420} t={t} at={b.p69} c={GOLD} r0={170} R={200} />
      <Rings x={1560} y={420} t={t} at={b.p69 + 0.05} c={GOLD} R={420} n={3} />
    </g>}
    <g opacity={rp(t, b.two, 0.4) * (1 - rp(t, b.p35, 0.25))}><rect x={1330} y={350} width={460} height={190} rx={22} fill="none" stroke={W(0.35)} strokeWidth={2} strokeDasharray="8 8" />
      <Lb x={1560} y={470} s="move?" size={44} c={W(0.4 + 0.2 * Math.sin(t * 4))} /></g>
    <MinRing t={t} x={1560} y={750} frac={t >= b.p69 ? 1 : 5 / 60} from={t >= b.p69 ? 5 / 60 : 0} at={t >= b.p69 ? b.p69 + 0.3 : b.min5} d={t >= b.p69 ? Math.max(0.6, b.hour - b.p69) : 0.6} label={t >= b.p69 ? "1 hour" : "5 min"} e={rp(t, b.two, 0.4)} />
    <Podium t={t} rev={[1e9, b.two, -1]} cur={2} ch={ch} vals={["", pc(3.5), pc(1.4)]} valAt={[1e9, b.min5 + 0.4, -1]} />
    {ch > 0 && [0, 1, 2].map((k) => { const ph = ((t * 1.8) + k / 3) % 1; return <circle key={k} cx={960} cy={790} r={(1 - ph) * 380} fill="none" stroke={NEG} strokeOpacity={0.45 * ch * ph} strokeWidth={2} />; })}
  </Svg>;
};

// ── n1 → closed: SLAM "#1" (coral rings + shake), flies to the badge; Oct 10, 2025 card; clock to 4:50 pm on "four"; "Friday"; body types "100% tariff on China".
export const N1: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const sl = slam(t, 0); const sc = sl > 0 ? lerp(1, 1.12, (sl - 1) / 1.2) : 1; const go = rp(t, b.oct - 0.3, 0.6, EIO); const sx = shake(t, 0, 18);
  const head = t >= b.four ? `${P1.date} · ${P1.time}` : P1.date;
  return <Svg>
    <Rings x={960} y={470} t={t} at={0} c={NEG} R={760} n={4} />
    <g transform={`translate(${sx},0)`}>
      {go < 1 && <g opacity={1 - go}><g transform={`translate(${lerp(960, 200, go)},${lerp(470, 380, go)}) scale(${sc * lerp(1, 0.4, go)})`}>
        <circle r={190} fill="rgba(4,9,13,0.5)" stroke={NEG} strokeWidth={3} /><Big x={0} y={95} s="#1" size={280} c="#fff" /></g></g>}
      {go >= 1 && <Rank t={t} k={1} at={b.oct - 0.3 + 0.6} c={NEG} />}
      <PostCard t={t} x={780} y={400} w={820} head={head} body={P1.what} type={rp(t, b.t100, 1.4)} e={rp(t, b.oct, 0.4)} hl="100%" c="#fff" />
      <g opacity={rp(t, b.four - 0.1, 0.4)}><Pop x={1560} y={420} t={t} at={b.four - 0.1}><Clock t={t} x={1560} y={420} r={170} h={4 + 50 / 60} m={50} at={b.four} /></Pop></g>
      <Pop x={1560} y={680} t={t} at={b.fri - 0.05}><Pill x={1560} y={680 + drift(t, 0, 3)} s="Friday" size={44} /></Pop>
      {t >= b.t100 && <Pulse x={480} y={470} t={t} at={b.t100} c={NEG} R={260} n={2} />}
      <Podium t={t} rev={[0, -1, -1]} cur={1} vals={["", pc(3.5), pc(1.4)]} valAt={[1e9, -1, -1]} />
    </g>
  </Svg>;
};

// ── closed → k4675: stocks closed (white arc) / futures open (gold ring); DROP BASS on `nine`: the 9-minute coral wedge slams 4:50 → 4:59, the screen drops;
// a dashed coral arrow (path unknown) to "almost −1%" on "one percent".
export const N1b: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const st = rp(t, b.stocks, 0.7, EIO) + rp(t, b.closed + 0.2, 0.5); const fu = rp(t, b.fut, 0.7, EIO); const wed = rp(t, b.nine, 0.45, EIO);
  const dropY = t >= b.nine ? 26 * Math.exp(-(t - b.nine) * 5) * Math.abs(Math.cos((t - b.nine) * 10)) : 0; const ar = rp(t, b.fell - 0.1, 0.7, EIO);
  const A0 = [1220, 330] as const, A1 = [1560, 560] as const;
  return <Svg>
    <g transform={`translate(0,${dropY})`}>
      <Clock t={t + 1} x={560} y={460} r={250} h={4 + 50 / 60} m={50} wedge={[50, 59]} wed={wed} stocks={st} fut={fu} />
      <Pop x={330} y={800} t={t} at={b.closed - 0.05}><Pill x={330} y={800} s="stocks closed" size={38} /></Pop>
      <Pop x={790} y={800} t={t} at={b.fut - 0.05}><Pill x={790} y={800} s="futures open" bg={GOLD} size={38} /></Pop>
      {t >= b.nine && <><Rings x={560} y={460} t={t} at={b.nine} c={NEG} R={560} n={4} /><Halo x={560} y={460} t={t} at={b.nine} c={NEG} r0={260} R={160} /></>}
      <Pop x={800} y={180} t={t} at={b.min - 0.05}><Pill x={800} y={180 + drift(t, 1, 3)} s="9 min" bg={NEG} size={44} /></Pop>
      {t >= b.min && <Link x1={740} y1={200} x2={620} y2={250} t={t} at={b.min} d={0.3} c={NEG} />}
      {/* right: Nasdaq futures, two sourced points + dashed path */}
      <Pop x={1390} y={200} t={t} at={0.3}><Pill x={1390} y={200} s="Nasdaq futures" size={40} /></Pop>
      <g opacity={rp(t, 0.4, 0.4)}>
        <line x1={1160} x2={1720} y1={A0[1]} y2={A0[1]} stroke={W(0.25)} strokeWidth={1.4} strokeDasharray="4 8" />
        <circle cx={A0[0]} cy={A0[1]} r={11} fill="#fff" />
        <Lb x={A0[0]} y={A0[1] + 50} s="4:50 pm" size={30} c={W(0.8)} />
      </g>
      {ar > 0 && <g><path d={`M${A0[0]},${A0[1]} L${lerp(A0[0], A1[0], ar)},${lerp(A0[1], A1[1], ar)}`} fill="none" stroke={NEG} strokeWidth={3} strokeDasharray="10 9" opacity={0.9} />
        <path d={`M${A0[0]},${A0[1]} L${lerp(A0[0], A1[0], ar)},${lerp(A0[1], A1[1], ar)}`} fill="none" stroke={NEG} strokeOpacity={0.18} strokeWidth={12} strokeLinecap="round" />
        {ar >= 1 && <><path d={`M${A1[0] - 26},${A1[1] - 4} L${A1[0]},${A1[1]} L${A1[0] - 4},${A1[1] - 28}`} fill="none" stroke={NEG} strokeWidth={4} strokeLinecap="round" /><circle cx={A1[0]} cy={A1[1]} r={11} fill={NEG} /></>}
      </g>}
      <Pop x={1500} y={700} t={t} at={b.almost - 0.05}><Lb x={1300} y={760} s="almost" size={40} c={C.peach} /></Pop>
      {t >= b.one - 0.05 && <Pop x={1560} y={700} t={t} at={b.one - 0.05} d={0.45}><Big x={1580} y={770} s="−1%" size={170} c={NEG} /></Pop>}
      {t >= b.one && <Halo x={1580} y={710} t={t} at={b.one + 0.1} c={NEG} r0={150} R={130} />}
    </g>
  </Svg>;
};

// ── k4675: ROLL 1.4 s "−$4,675" (coral) → lands with a glitch-down (shake + split copies + rings); "per contract"; mini clock + contract glyph; podium.
export const N1c: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const L = 1.4; const v = Math.round(count(t, 0, L, Math.abs(P1.pnl))); const s = money(-v); const land = t >= L;
  const g = land && t < L + 0.3; const gy = land ? 22 * Math.exp(-(t - L) * 7) : 0; const sx = shake(t, L, 22);
  return <Svg>
    <Clock t={t + 2} x={280} y={300} r={120} h={4 + 50 / 60} m={50} wedge={[50, 59]} wed={1} o={0.5} />
    <Lb x={280} y={480} s="4:50 pm · Friday" size={30} c={W(0.6)} />
    <g transform={`translate(${sx},${gy})`}>
      {g && <><Big x={960 - 14} y={560 - 10} s={s} size={210} c={POS} o={0.35} /><Big x={960 + 16} y={560 + 8} s={s} size={210} c="#fff" o={0.3} /></>}
      <Big x={960} y={560} s={s} size={210} c={NEG} />
    </g>
    {land && <><Rings x={960} y={480} t={t} at={L} c={NEG} R={700} n={4} /><Halo x={960} y={480} t={t} at={L} c={NEG} r0={330} R={160} /></>}
    {!land && [0, 1, 2, 3].map((k) => <line key={k} x1={600} x2={1320} y1={430 + k * 50 + ((t * 300 + k * 37) % 50)} y2={430 + k * 50 + ((t * 300 + k * 37) % 50)} stroke={NEG} strokeOpacity={0.12} strokeWidth={2} />)}
    <Pop x={960} y={690} t={t} at={b.per - 0.05}><Pill x={960} y={690 + drift(t, 0, 3)} s="per contract" size={44} /></Pop>
    {/* contract glyph (gold ring + ticket) */}
    <Pop x={1620} y={300} t={t} at={0.3}>
      <circle cx={1620} cy={300} r={110 + 3 * Math.sin(t * 3)} fill="rgba(4,9,13,0.5)" stroke={GOLD} strokeWidth={2.4} />
      <rect x={1575} y={250} width={90} height={110} rx={8} fill="none" stroke={GOLD} strokeWidth={2.4} />
      {[0, 1, 2].map((k) => <line key={k} x1={1590} x2={1650 - k * 12} y1={278 + k * 24} y2={278 + k * 24} stroke={GOLD} strokeOpacity={0.6} strokeWidth={2} />)}
      <Lb x={1620} y={460} s="1 contract" size={30} c={GOLD} />
    </Pop>
    {t >= b.per && <Link x1={1500} y1={330} x2={1130} y2={680} t={t} at={b.per} d={0.5} c={GOLD} bend={-0.2} />}
    <Podium t={t} bot={900} s={0.6} rev={[-1, -1, -1]} cur={1} vals={["almost −1%", pc(3.5), pc(1.4)]} valAt={[0.6, -1, -1]} o={0.7} />
  </Svg>;
};

// ── joke: Friday 4:50 pm on a phone (lock screen); "worst to check" (coral) → buzz + notification "−$4,675" on "phone" → "costliest to skip" (gold) → screen goes dark on "not".
export const N1d: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const PX = 700, PY = 470, PW = 290, PH = 540; const bz = t >= b.phone && t < b.phone + 0.8 ? 7 * Math.sin((t - b.phone) * 80) * (1 - (t - b.phone) / 0.8) : 0;
  const dark = rp(t, b.not, 0.5); const nt = rp(t, b.phone, 0.4, EZ);
  return <Svg>
    <TickRing x={PX} y={PY} r={380} t={t} n={60} major={5} c={W(0.22)} />
    <g transform={`translate(${bz},0)`}>
      <Pop x={PX} y={PY} t={t} at={0}>
        <rect x={PX - PW / 2} y={PY - PH / 2} width={PW} height={PH} rx={44} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={2.6} />
        <rect x={PX - 36} y={PY - PH / 2 + 16} width={72} height={10} rx={5} fill={W(0.4)} />
        <g opacity={1 - 0.8 * dark}>
          <Lb x={PX} y={PY - 160} s="Fri" size={34} c={W(0.75)} />
          <Big x={PX} y={PY - 70} s="4:50" size={104} c="#fff" />
          <Lb x={PX} y={PY - 20} s="pm" size={30} c={W(0.7)} />
          {nt > 0 && <g opacity={nt} transform={`translate(0,${(1 - nt) * -40})`}>
            <rect x={PX - 120} y={PY + 40} width={240} height={96} rx={18} fill="rgba(255,255,255,0.08)" stroke={NEG} strokeWidth={2} />
            <Big x={PX} y={PY + 104} s={money(P1.pnl)} size={48} c={NEG} />
          </g>}
        </g>
      </Pop>
      {bz !== 0 && [0, 1].map((k) => <path key={k} d={`M${PX + (k ? 1 : -1) * (PW / 2 + 24)},${PY - 60} q${(k ? 1 : -1) * 14},60 0,120`} fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" />)}
    </g>
    {t >= b.phone && <Pulse x={PX} y={PY + 88} t={t} at={b.phone} c={NEG} R={260} n={2} />}
    <Pop x={1360} y={180} t={t} at={0.15}><Pill x={1360} y={180 + drift(t, 1, 3)} s="Friday · 4:50 pm" size={40} /></Pop>
    {[0, 1].map((i) => <rect key={i} x={1360 - 220} y={(i ? 590 : 360) - 40} width={440} height={80} rx={40} fill="none" stroke={W(0.3)} strokeDasharray="6 7" opacity={rp(t, 0.3 + i * 0.2, 0.3) * (1 - rp(t, i ? b.exp : b.worst, 0.2))} />)}
    <Pop x={1360} y={360} t={t} at={b.worst - 0.05}><Pill x={1360} y={360 + drift(t, 0, 4)} s="worst to check" bg={NEG} size={48} /></Pop>
    {t >= b.worst && <Link x1={PX + PW / 2 + 20} y1={PY - 120} x2={1150} y2={370} t={t} at={b.worst} d={0.4} c={NEG} />}
    <Pop x={1360} y={590} t={t} at={b.exp - 0.05}><Pill x={1360} y={590 + drift(t, 2, 4)} s="costliest to skip" bg={GOLD} size={48} /></Pop>
    {t >= b.exp && <Link x1={PX + PW / 2 + 20} y1={PY + 100} x2={1130} y2={590} t={t} at={b.exp} d={0.4} c={GOLD} />}
    {t >= b.not && <QMark t={t} x={1360} y={800} size={120} at={b.not} fs={false} />}
  </Svg>;
};

// ── sun → pattern: weekend arc Fri 4:50 pm (coral, almost −1%) → Sun 12:43 pm; PostCard types the verbatim quote (swell_air rings on `fine`);
// +2.1% pill_up on `p21` (lands on "two"); RECORD SCRATCH on `twist`: zig-zag scratch + shake, a mint twist path redraws the arc, "plot twist" pill.
export const N1e: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const F = [260, 820] as const, S = [1660, 820] as const, CP = [960, 680] as const;
  const q = (u: number) => [(1 - u) * (1 - u) * F[0] + 2 * (1 - u) * u * CP[0] + u * u * S[0], (1 - u) * (1 - u) * F[1] + 2 * (1 - u) * u * CP[1] + u * u * S[1]] as const;
  const trav = rp(t, 0, 0.9, EIO); const [px, py] = q(trav); const sx = shake(t, b.twist, 18);
  const up = rp(t, b.p21, 0.45, EZ); const v = count(t, b.p21 + 0.1, b.two - b.p21 - 0.05, 2.1); const tw = rp(t, b.twist, 0.7, EIO);
  const twistD = `M${F[0]},${F[1]} C${700},${980} ${720},${520} ${960},${640} S${1300},${940} ${S[0]},${S[1]}`;
  return <Svg>
    <g transform={`translate(${sx},0)`}>
      <path d={`M${F[0]},${F[1]} Q${CP[0]},${CP[1]} ${S[0]},${S[1]}`} fill="none" stroke={W(0.45)} strokeWidth={2} strokeDasharray="6 8" opacity={1 - 0.6 * tw} />
      {tw > 0 && <Glow d={twistD} c={POS} sw={2.6} e={tw} />}
      <circle cx={px} cy={py} r={9} fill="#fff" opacity={trav < 1 ? 1 : 0} />
      <circle cx={F[0]} cy={F[1]} r={14} fill={NEG} />
      <Lb x={F[0]} y={F[1] + 50} s="Fri 4:50 pm" size={30} c={W(0.8)} />
      <Lb x={F[0] + 10} y={F[1] - 40} s="almost −1%" size={44} c={C.peach} />
      <Pop x={S[0]} y={S[1]} t={t} at={0.85}><circle cx={S[0]} cy={S[1]} r={14} fill={POS} /></Pop>
      <g opacity={rp(t, b.twelve - 0.1, 0.3)}><Lb x={S[0] - 20} y={S[1] + 50} s={P1.sunday} size={30} c={W(0.85)} /></g>
      {t >= b.twist && <path d={Array.from({ length: 14 }, (_, i) => `${i ? "L" : "M"}${780 + i * 28},${700 + (i % 2 ? -34 : 34) * (1 - rp(t, b.twist + 0.25, 0.5))}`).join(" ")} fill="none" stroke={C.peach} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={1 - rp(t, b.twist + 0.4, 0.5)} />}
      <Pop x={960} y={600} t={t} at={b.plot - 0.05}><Pill x={960} y={590} s="plot twist" size={44} /></Pop>
    </g>
    <PostCard t={t} x={720} y={330} w={960} head={P1.sunday} body={"Don't worry about China.|It will all be fine."} type={rp(t, b.fine, b.fineEnd - b.fine + 0.2, (x) => x)} e={rp(t, b.twelve - 0.1, 0.4)} size={50} />
    {t >= b.fine && [0, 1, 2].map((k) => { const ph = c01((t - b.fine - k * 0.35) / 1.8); return ph > 0 && ph < 1 ? <ellipse key={k} cx={720} cy={330} rx={500 + ph * 300} ry={150 + ph * 160} fill="none" stroke={POS} strokeOpacity={0.35 * (1 - ph)} strokeWidth={2} /> : null; })}
    {t >= b.p21 - 0.05 && <g opacity={up}><Big x={1600} y={lerp(560, 400, up)} s={pc(v)} size={160} c={POS} />
      <Lb x={1600} y={lerp(620, 470, up)} s="futures opened" size={34} c={W(0.85)} o={rp(t, b.opened, 0.3)} /></g>}
    {t >= b.two && <Halo x={1600} y={350} t={t} at={b.two + 0.1} c={POS} r0={170} R={130} />}
    {t >= b.p21 && <Link x1={S[0]} y1={S[1] - 30} x2={1620} y2={520} t={t} at={b.p21 + 0.2} d={0.4} c={POS} />}
  </Svg>;
};

// ── pattern → adj: the podium recap; "loud" speaker glyph gets struck; "a number": tariff rate / deadline / deal pills link to #1/#2/#3.
export const N4: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const s = 1.2, BOT = 840, X = 960; const H = [150, 110, 80].map((h) => h * s), DX = [0, -190 * s, 190 * s];
  const pills: [string, number, number][] = [["tariff rate", b.tariff, 0], ["deadline", b.deadline, 1], ["deal", b.deal, 2]];
  return <Svg>
    <Podium t={t} x={X} bot={BOT} s={s} rev={[-1, -1, -1]} vals={["almost −1%", pc(3.5), pc(1.4)]} valAt={[-1, -1, -1]} cur={0} />
    {/* pattern: dashed lines between step values */}
    {t >= b.patw && <path d={`M${X + DX[1]},${BOT - H[1] - 60} L${X},${BOT - H[0] - 60} L${X + DX[2]},${BOT - H[2] - 60}`} fill="none" stroke={W(0.5)} strokeWidth={1.6} strokeDasharray="4 6" pathLength={1} opacity={rp(t, b.patw, 0.5)} />}
    {[0, 1, 2].map((i) => t >= b.num + i * 0.15 ? <Halo key={i} x={X + DX[i]} y={BOT - H[i] - 28} t={t} at={b.num + i * 0.15} c={i ? POS : NEG} r0={60} R={90} /> : null)}
    {/* loud: speaker */}
    <Pop x={300} y={260} t={t} at={0.1}>
      <g transform="translate(270,260) scale(1.5)"><path d="M-20,-18 L0,-18 L24,-40 L24,40 L0,18 L-20,18 Z" fill="none" stroke="#fff" strokeWidth={2.2} strokeLinejoin="round" />
        {[0, 1, 2].map((k) => <path key={k} d={`M${42 + k * 20},-${22 + k * 12} Q${58 + k * 24},0 ${42 + k * 20},${22 + k * 12}`} fill="none" stroke={C.peach} strokeOpacity={t >= b.loudW ? 0.25 : 0.4 + 0.6 * c01(Math.sin(t * 8 - k))} strokeWidth={2.4} strokeLinecap="round" />)}</g>
      <Lb x={300} y={400} s="loud" size={40} c={W(0.8)} />
    </Pop>
    <Strike x={300} y={260} w={230} t={t} at={b.loudW} />
    {t >= b.loud && <Pulse x={300} y={260} t={t} at={b.loud} c={C.peach} R={200} n={2} />}
    {/* a number */}
    <Pop x={1620} y={250} t={t} at={b.number - 0.05}><Big x={1620} y={300} s="%" size={150} c={POS} /><Lb x={1620} y={360} s="a number" size={36} c={POS} /></Pop>
    {pills.map(([sp, at, i]) => { const y = i === 0 ? 400 : 490; const x = X + DX[i];
      return <g key={sp}><Pop x={x} y={y} t={t} at={at - 0.05}><Pill x={x} y={y + drift(t, i, 3)} s={sp} size={40} /></Pop>
        {t >= at && <Link x1={x} y1={y + 36} x2={x} y2={BOT - H[i] - 64} t={t} at={at} d={0.3} c={i ? POS : C.peach} />}
        {t >= at && <Link x1={1560} y1={320} x2={x + 90} y2={y - 20} t={t} at={at} d={0.35} c={W(0.5)} bend={0.1} />}</g>; })}
  </Svg>;
};

// ── adj → trem: BLIP ERROR on "adj": the "adjectives" pill glitches + coral ✕, struck on "adjectives"; VERDICT on "dec": a mint stamp ring slams around
// the three podium decimals (+1.4% / +3.5% / +6.9%), "decimals" pill.
export const N5: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const gl = t >= 0 && t < 0.35; const gx = shake(t, 0, 16); const vs = slam(t, b.dec); const vk = vs > 0 ? lerp(1, 1.15, (vs - 1) / 1.2) : 0;
  const decs = [pc(1.4), pc(3.5), pc(6.9)];
  return <Svg>
    <line x1={960} x2={960} y1={200} y2={760} stroke={W(0.25)} strokeWidth={1.4} strokeDasharray="4 8" />
    <circle cx={960} cy={200 + ((t * 0.5) % 1) * 560} r={5} fill={W(0.6)} />
    <g transform={`translate(${gx},0)`}>
      {gl && <Pill x={520 + 12} y={450 - 6} s="adjectives" bg={NEG} size={60} o={0.5} />}
      <Pop x={520} y={450} t={t} at={-0.2}><Pill x={520} y={450} s="adjectives" size={60} /></Pop>
      <Strike x={520} y={450} w={420} t={t} at={b.adjW} />
      <g transform={`translate(520,250) scale(${back(t, 0.02)})`} opacity={c01(t / 0.1)}><circle r={56} fill="none" stroke={NEG} strokeWidth={4} /><path d="M-22,-22 L22,22 M22,-22 L-22,22" stroke={NEG} strokeWidth={6} strokeLinecap="round" /></g>
      <Lb x={520} y={640} s="markets don't trade" size={34} c={W(0.65)} o={rp(t, 0.2, 0.4)} />
    </g>
    {/* decimals */}
    {decs.map((d, i) => <Pop key={d} x={1400} y={330 + i * 115} t={t} at={b.trade + i * 0.12}><Big x={1400} y={350 + i * 115} s={d} size={76} c={POS} /></Pop>)}
    {vk > 0 && <g transform={`translate(1400,445) scale(${vk}) rotate(-6)`}><circle r={250} fill="none" stroke={POS} strokeWidth={5} /><circle r={232} fill="none" stroke={POS} strokeOpacity={0.4} strokeWidth={1.5} strokeDasharray="3 6" /></g>}
    {t >= b.dec && <Rings x={1400} y={445} t={t} at={b.dec} c={POS} R={520} n={3} />}
    <Pop x={1400} y={760} t={t} at={b.decW - 0.05}><Pill x={1400} y={770} s="decimals" bg={POS} size={52} /></Pop>
  </Svg>;
};

// ── trem → hook: three adjectives drift in (one per spoken word) and evaporate on "nothing" (over a flat dashed line); IMPACT HEAVY on p125:
// "125%" slams (220 px mint) into the waiting dashed slot; "everything".
export const N6: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const words: [string, number, number, number][] = [["tremendous", b.trem, 460, 300], ["beautiful", b.beaut, 400, 430], ["like never before", b.like, 480, 560]];
  const ev = rp(t, b.nothing, 0.7, EIO); const sl = slam(t, b.p125); const k = sl > 0 ? lerp(1, 1.2, (sl - 1) / 1.2) : 0; const sx = shake(t, b.p125, 20);
  return <Svg>
    <g transform={`translate(${sx},0)`}>
      {words.map(([w, at, x, y], i) => { const e = back(t, at - 0.05, 0.5); if (e <= 0) return null; const dx = drift(t, i * 2, 10);
        return <g key={w}>
          {ev < 1 && <g opacity={1 - ev} transform={`translate(${x + dx},${y - ev * 60}) scale(${e}) translate(${-x - dx},${-y})`}><Pill x={x + dx} y={y} s={w} size={46} /></g>}
          {ev > 0 && ev < 1 && Array.from({ length: 12 }, (_, j) => { const a = j * 2.4 + i; const rr = ev * (80 + (j % 4) * 40); return <circle key={j} cx={x + Math.cos(a) * rr * 1.6} cy={y - ev * 120 + Math.sin(a) * rr * 0.6} r={4} fill="#fff" opacity={1 - ev} />; })}
        </g>; })}
      <line x1={180} x2={760} y1={690} y2={690} stroke={W(0.5)} strokeWidth={2} strokeDasharray="6 8" opacity={rp(t, 0.2, 0.5)} />
      <circle cx={180 + ((t * 0.25) % 1) * 580} cy={690} r={6} fill={W(0.7)} opacity={rp(t, 0.2, 0.5)} />
      <Pop x={470} y={790} t={t} at={b.nothing - 0.05}><Big x={470} y={810} s="nothing" size={72} c={C.peach} /></Pop>
      {/* the number */}
      <rect x={1100} y={340} width={560} height={260} rx={24} fill="none" stroke={W(0.35)} strokeWidth={2} strokeDasharray="8 8" opacity={1 - rp(t, b.p125, 0.2)} />
      {t < b.p125 && <Lb x={1380} y={490} s="?" size={80} c={W(0.35 + 0.2 * Math.sin(t * 4))} />}
      {k > 0 && <g transform={`translate(1380,470) scale(${k}) translate(-1380,-470)`}><Big x={1380} y={550} s={SRC.words2.number} size={220} c={POS} /></g>}
      {t >= b.p125 && <><Rings x={1380} y={470} t={t} at={b.p125} c={POS} R={620} n={4} /><Halo x={1380} y={470} t={t} at={b.p125} c={POS} r0={300} R={160} /></>}
      <Pop x={1380} y={700} t={t} at={b.every - 0.05}><Big x={1380} y={730} s="everything" size={72} c={POS} /></Pop>
      {t >= b.every && <Pulse x={1380} y={470} t={t} at={b.every} c={POS} R={420} n={3} />}
    </g>
  </Svg>;
};

// ── hook: "?" + the next question: a dashed timeline "−30 min → post" draws on "question".
export const N7: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const e = rp(t, 0.15, 0.8, EIO);
  return <Svg>
    {t >= b.q && <Pulse x={960} y={400} t={t} at={b.q} c={C.peach} R={360} n={2} />}
    <QMark t={t} x={960} y={400} size={280} fs={false} />
    <line x1={560} x2={lerp(560, 1360, e)} y1={780} y2={780} stroke={W(0.6)} strokeWidth={2.4} strokeDasharray="6 7" />
    {Array.from({ length: 7 }, (_, i) => <line key={i} x1={560 + i * 133.3} x2={560 + i * 133.3} y1={766} y2={794} stroke={W(0.5)} strokeWidth={2} opacity={rp(t, 0.15 + i * 0.1, 0.2)} />)}
    <Lb x={560} y={840} s="−30 min" size={32} c={W(0.8)} o={rp(t, 0.2, 0.3)} />
    <Pop x={1360} y={780} t={t} at={0.8}><circle cx={1360} cy={780} r={16} fill="#fff" /></Pop>
    <Lb x={1360} y={840} s="post" size={32} c="#fff" o={rp(t, 0.8, 0.3)} />
    {t >= b.asks && <Pulse x={1360} y={780} t={t} at={b.asks} c="#fff" R={160} n={2} />}
  </Svg>;
};
