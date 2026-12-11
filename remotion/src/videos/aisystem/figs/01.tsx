// AISYSTEM v1 · 01_cold — the impossible question: 765 inputs, 23 M one-minute candles, six models, locked, 20 months it never saw — against ONE line of code (and a coin).
// Then the 4 promises and "one of these surprised me". ZERO hint of any loss: no coral money, no ✗, no down-arrows on the AI.
// Printed numbers: 765 = 69 + 660 + 17 + 19 (SRC.feat), 10 tickers (SRC.data.tickers), 23M one-minute candles (SRC.data.candles, spoken), the rule's code line (SRC.rule.code),
// 6 models (SRC.models.total), 60 min (SRC.models.horizon), learn 2020–2024 / test 20 months (SRC.setup), 10,000 coin flips (SRC.q3.coins).
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display, Link, Pulse, TickRing, arc, count, Glow, GA, fmtN, InputGrid, Committee, Coin, Gauge, GROUPS } from "../motifs";
import { Promises4 } from "../story";
import { Pop, back, drift } from "../../knew/figs/01";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake, Plug } from "../../exits1/figs/01";
import { WHalo, Charge, Streams } from "../../trump/figs/01";
import { mono } from "../../../style/tokens";
import { SRC } from "../data";

const F = SRC.feat;
const lin = (q: number) => q;

// ───────────── shared (also used by figs/02) ─────────────
/** the InputGrid scaled around its own centre. */
export const GridAt: React.FC<{ t: number; x: number; y: number; s: number; lit?: number[]; o?: number; scramble?: number }> = ({ t, x, y, s, lit, o = 1, scramble }) =>
  <g transform={`translate(${x},${y}) scale(${s}) translate(${-x},${-y})`}><InputGrid t={t} x={x} y={y} lit={lit} o={o} scramble={scramble} /></g>;

/** a thin-line padlock. `shut` 0..1 lowers the shackle (open → locked). */
export const Lock: React.FC<{ x: number; y: number; s?: number; shut?: number; c?: string; o?: number }> = ({ x, y, s = 1, shut = 1, c = "#fff", o = 1 }) => {
  const lift = (1 - c01(shut)) * 50;
  return <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
    <path d={`M-44,${-14 - lift} V${-62 - lift} A44,44 0 0 1 44,${-62 - lift} V${-14 - lift}`} fill="none" stroke={c} strokeWidth={10} strokeLinecap="round" />
    <path d={`M-44,${-14 - lift} V${-62 - lift} A44,44 0 0 1 44,${-62 - lift} V${-14 - lift}`} fill="none" stroke={c} strokeOpacity={0.15} strokeWidth={26} strokeLinecap="round" />
    <rect x={-76} y={-22} width={152} height={124} rx={20} fill="rgba(4,9,13,0.8)" stroke={c} strokeWidth={4} />
    <circle cx={0} cy={28} r={14} fill={c} /><path d="M-7,34 L-11,72 H11 L7,34 Z" fill={c} />
  </g>;
};

/** the fingerprint ring (64 ticks, a sha-256 glyph — no hash printed). It spins until `stop`, then freezes. */
export const Fp: React.FC<{ t: number; x: number; y: number; r: number; stop?: number; c?: string; o?: number }> = ({ t, x, y, r, stop = 1e9, c = "#fff", o = 1 }) => {
  const rot = Math.min(t, stop) * 140; const frozen = t >= stop;
  return <g opacity={o} transform={`translate(${x},${y}) rotate(${rot})`}>
    {Array.from({ length: 64 }, (_, i) => { const a = (i / 64) * Math.PI * 2; const L = 8 + ((i * 37) % 5) * 5; return <line key={i} x1={Math.cos(a) * r} y1={Math.sin(a) * r} x2={Math.cos(a) * (r + L)} y2={Math.sin(a) * (r + L)} stroke={frozen ? c : W(0.6)} strokeWidth={frozen ? 2.4 : 1.4} />; })}
    <circle r={r - 12} fill="none" stroke={c} strokeOpacity={0.35} strokeWidth={1.4} strokeDasharray="3 7" transform={`rotate(${-rot * 1.6})`} />
  </g>;
};

/** learn / test timeline: Jan 2020 → Sep 2026, to scale in months (learn 2020–2024 = 60 months GOLD · test = 20 months white). */
export const TX0 = 200, PM = 18.75; export const mx = (m: number) => TX0 + m * PM;
export const TestBar: React.FC<{ t: number; y: number; learn: number; test: number; e?: number; o?: number; labels?: number }> = ({ t, y, learn, test, e = 1, o = 1, labels = 1 }) => {
  const ee = c01(e); const L = SRC.setup.months; const x1 = mx(60 + L);
  return <g opacity={o * ee}>
    <line x1={mx(0) - 20} x2={lerp(mx(0) - 20, x1 + 40, ee)} y1={y} y2={y} stroke={W(0.35)} strokeWidth={1.6} strokeDasharray="3 7" />
    {Array.from({ length: 7 }, (_, k) => <g key={k} opacity={c01(ee * 7 - k)}><line x1={mx(12 * k)} x2={mx(12 * k)} y1={y + 24} y2={y + 36} stroke={W(0.5)} strokeWidth={1.4} />
      <Lb x={mx(12 * k)} y={y + 70} s={String(SRC.data.from + k)} size={28} c={k < 5 ? W(0.7) : "#fff"} /></g>)}
    <rect x={mx(0)} y={y - 14} width={Math.max(1, 60 * PM * c01(learn))} height={28} rx={6} fill={GOLD} fillOpacity={0.22} stroke={GOLD} strokeWidth={2} />
    {test > 0 && <rect x={mx(60)} y={y - 14} width={Math.max(1, L * PM * c01(test))} height={28} rx={6} fill="#fff" fillOpacity={0.14 + 0.06 * Math.sin(t * 4)} stroke="#fff" strokeWidth={2.4} />}
    <g opacity={c01(labels) * rp(t, 0, 0.3)}><Lb x={mx(30)} y={y - 34} s="learn" size={32} c={GOLD} />{test > 0.2 && <Lb x={mx(60 + L / 2)} y={y - 34} s="test" size={32} c="#fff" />}</g>
  </g>;
};

/** one of the 10 market tick rings (ticker inside). */
const MktRing: React.FC<{ t: number; x: number; y: number; r: number; k: string; c: string; s: number }> = ({ t, x, y, r, k, c, s }) => {
  if (s <= 0.001) return null;
  return <g transform={`translate(${x},${y}) scale(${s}) translate(${-x},${-y})`}>
    <TickRing x={x} y={y} r={r} t={t} n={36} major={6} c={c} spin={20} o={0.75} />
    <circle cx={x} cy={y} r={r - 8} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={2} />
    <Lb x={x} y={y + 11} s={k} size={30} c={c} w={500} />
  </g>;
};

// ── q1 → q3 · SLAM: the 765-input grid fills group by group (69 GOLD on "Seven", 660 TEAL on "hundred", 17 LILAC + 19 peach on "sixty-five") while "765" ROLLS 1.4 s
// (lands with impact_soft) · inputs pill · q2 whoosh+data: grid glides left, the 10 market rings pop and stream into it, "23" counts, "M" on "million" · q2b pill_up "1-min candles" · candles: minute clock.
// b = [hundred, sixtyfive, inputs, q2, million, q2b, candles]
export const C1Machine: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [hun, sf, inp, q2, mil, q2b, cand] = b;
  const lit = [rp(t, 0, 0.3), rp(t, hun, 0.5, lin), rp(t, sf, 0.3), rp(t, sf + 0.3, 0.3)];
  const mv = rp(t, q2 - 0.1, 0.55, EIO); const sl = slam(t, 0); const kk = sl > 0 ? lerp(1, 1.12, (sl - 1) / 1.2) : 1;
  const gx = lerp(960, 470, mv), gy = lerp(330, 330, mv), gs = lerp(1, 0.6, mv) * kk;
  const land = 1.4; const v = Math.round(count(t, 0, land, F.total)); const nk = t >= land ? 1 + 0.12 * Math.exp(-(t - land) * 7) : 1;
  const nx = lerp(880, 470, mv), ny = lerp(800, 640, mv), ns = lerp(210, 120, mv);
  const sx = shake(t, 0, 18) + shake(t, land, 10) + shake(t, mil, 10);
  const legX = [-330, -110, 110, 330], legN = [F.nasdaq, F.others, F.mood, F.vol], legK = ["Nasdaq", "markets", "mood", "volatility"], legAt = [0, hun, sf, sf + 0.3];
  const v23 = Math.round(count(t, q2, 0.55, 23)); const mk = t >= mil ? 1 + 0.18 * Math.exp(-(t - mil) * 8) : 1;
  const pw = ns * 0.85;
  return <Svg><g transform={`translate(${sx},0)`}>
    <TickRing x={gx} y={gy} r={lerp(520, 320, mv)} t={t} n={150} major={10} c={W(0.22)} spin={6} e={rp(t, 0, 0.8)} />
    <GridAt t={t} x={gx} y={gy} s={gs} lit={lit} />
    <Rings x={960} y={330} t={t} at={0} c={GOLD} R={640} n={4} />
    {[hun, sf].map((a, i) => t >= a && t < q2 ? <Pulse key={i} x={960} y={330} t={t} at={a} c={i ? LILAC : TEAL} R={520} n={2} /> : null)}
    {/* group legend (fades when the grid shrinks) */}
    <g opacity={1 - mv}>{legN.map((n, i) => <Pop key={i} x={960 + legX[i]} y={570} t={t} at={legAt[i]}>
      <Lb x={960 + legX[i]} y={570} s={String(n)} size={48} c={GROUPS[i].c} w={500} /><Lb x={960 + legX[i]} y={606} s={legK[i]} size={28} c={W(0.7)} /></Pop>)}</g>
    {/* the ROLL */}
    <g transform={`translate(${nx},${ny - ns * 0.35}) scale(${nk}) translate(${-nx},${-(ny - ns * 0.35)})`}><Big x={nx} y={ny} s={fmtN(v)} size={ns} c={t >= land ? GOLD : "#fff"} /></g>
    {t >= land && <WHalo x={nx} y={ny - ns * 0.35} w={ns * 1.8} h={ns * 0.8} t={t} at={land} c={GOLD} R={90} />}
    <Pop x={nx + pw + 110} y={ny - ns * 0.32} t={t} at={inp - 0.05}><Pill x={nx + pw + 110} y={ny - ns * 0.32 + drift(t, 0, 3)} s="inputs" size={lerp(48, 38, mv)} /></Pop>
    {t >= inp && t < q2 && <Pulse x={nx + pw + 110} y={ny - ns * 0.32} t={t} at={inp} c="#fff" R={160} n={2} />}
    {/* q2 · 10 markets stream in */}
    {SRC.data.tickers.map((k, i) => { const cx = 1060 + (i % 5) * 165, cy = 200 + Math.floor(i / 5) * 170;
      return <MktRing key={k} t={t} x={cx} y={cy} r={56} k={k} c={i === 0 ? GOLD : TEAL} s={c01(back(t, q2 + i * 0.06, 0.4)) + Math.max(0, back(t, q2 + i * 0.06, 0.4) - 1)} />; })}
    <Streams t={t} x0={1000} x1={gx + 270} ys={[200, 370]} ty={330} c={TEAL} o={rp(t, q2 + 0.3, 0.4) * 0.9} />
    {t >= q2 && <Rings x={1390} y={285} t={t} at={q2} c={TEAL} R={520} n={3} />}
    <g opacity={rp(t, q2, 0.15)} transform={`translate(1400,640) scale(${mk}) translate(-1400,-640)`}>
      <Big x={1430} y={720} s={String(v23)} size={200} a="end" />
      <g opacity={rp(t, mil - 0.03, 0.1)}><Big x={1440} y={720} s="M" size={200} c={GOLD} a="start" /></g>
    </g>
    {t >= mil && <><Rings x={1440} y={650} t={t} at={mil} c={GOLD} R={420} n={3} /><WHalo x={1440} y={655} w={400} h={170} t={t} at={mil + 0.05} c={GOLD} R={80} /></>}
    <Pop x={1380} y={820} t={t} at={q2b - 0.05}><Pill x={1380} y={820 + drift(t, 1, 3)} s="1-min candles" size={44} /></Pop>
    {t >= q2b && <Pulse x={1380} y={820} t={t} at={q2b} c="#fff" R={200} n={2} />}
    <g opacity={rp(t, cand - 0.05, 0.25)}>
      <TickRing x={1700} y={820} r={46} t={t} n={60} major={5} c={W(0.6)} spin={0} />
      {(() => { const a = -Math.PI / 2 + (t - cand) * Math.PI * 2 * 1.6; return <line x1={1700} y1={820} x2={1700 + Math.cos(a) * 40} y2={820 + Math.sin(a) * 40} stroke={GOLD} strokeWidth={3} strokeLinecap="round" />; })()}
      <circle cx={1700} cy={820} r={6} fill={GOLD} />
    </g>
    {t >= cand && <Rings x={1700} y={820} t={t} at={cand} c={GOLD} R={160} n={2} />}
  </g></Svg>;
};

// ── q3 → q5 · whoosh_fast: the grid glides to the top; q3b pill_down "1" (TEAL) + the code card frame draws on "one", a TEAL underline on "line"; q3c the ONE line of code types in;
// q4 riser charges the centre; q4b big_reveal: a huge "?" between them + the "765 · 1" pill on "wins".   b = [q3, q3b, line, q3c, code, q4, see, q4b, wins]
export const C2Versus: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [q3, q3b, line, q3c, code, q4, see, q4b, wins] = b;
  const mv = rp(t, q3 - 0.1, 0.45, EIO); const gx = lerp(470, 960, mv), gy = lerp(330, 250, mv), gs = lerp(0.6, 0.55, mv);
  const CODE = SRC.rule.code; const n = Math.floor(CODE.length * rp(t, q3c - 0.05, 0.85, lin)); const cw = 1120, cx0 = 960 - cw / 2, cy = 705;
  const frame = rp(t, q3b - 0.05, 0.4, EIO); const und = rp(t, line - 0.05, 0.4, EIO);
  const qk = t >= q4b ? back(t, q4b, 0.45) : 0; const sx = shake(t, q4b, 16);
  return <Svg><g transform={`translate(${sx},0)`}>
    <TickRing x={960} y={480} r={430} t={t} n={150} major={10} c={W(0.18)} spin={-5} />
    <GridAt t={t} x={gx} y={gy} s={gs} lit={[1, 1, 1, 1]} />
    {t >= q3 && <Rings x={gx} y={gy} t={t} at={q3} c={GOLD} R={420} n={2} />}
    <g opacity={rp(t, q3, 0.3)}><Big x={640} y={300} s={fmtN(F.total)} size={120} c={GOLD} a="end" /><Lb x={560} y={346} s="inputs" size={30} c={W(0.75)} /></g>
    {/* the one line of code */}
    {frame > 0 && <g>
      <path d={`M${cx0 + 24},${cy - 50} H${cx0 + cw - 24} Q${cx0 + cw},${cy - 50} ${cx0 + cw},${cy - 26} V${cy + 26} Q${cx0 + cw},${cy + 50} ${cx0 + cw - 24},${cy + 50} H${cx0 + 24} Q${cx0},${cy + 50} ${cx0},${cy + 26} V${cy - 26} Q${cx0},${cy - 50} ${cx0 + 24},${cy - 50} Z`}
        fill="rgba(4,9,13,0.7)" stroke={TEAL} strokeWidth={2.4} pathLength={1} strokeDasharray={`${frame} 1`} />
      <text x={cx0 + 30} y={cy + 13} fill="#fff" fontFamily={mono} fontSize={36}>{CODE.slice(0, n)}<tspan fill={TEAL} opacity={Math.sin(t * 14) > 0 ? 1 : 0.2}>{n < CODE.length ? "▌" : ""}</tspan></text>
    </g>}
    {und > 0 && <Glow d={`M${cx0},${cy + 74} H${cx0 + cw}`} c={TEAL} sw={3} e={und} />}
    {t >= q3b && <Rings x={330} y={705} t={t} at={q3b} c={TEAL} R={260} n={3} />}
    <Pop x={330} y={705} t={t} at={q3b - 0.05}><Big x={330} y={750} s="1" size={130} c={TEAL} /></Pop>
    <g opacity={rp(t, line, 0.3)}><Lb x={330} y={800} s="line" size={30} c={W(0.75)} /></g>
    {t >= code && <Pulse x={960} y={705} t={t} at={code} c={TEAL} R={300} n={2} />}
    {/* versus axis + the reveal */}
    <Charge x={960} y={500} t={t} end={q4} d={1.0} c={C.peach} R={420} />
    <Link x1={960} y1={370} x2={960} y2={420} t={t} at={q4} d={0.25} c={GOLD} packet />
    <Link x1={960} y1={652} x2={960} y2={600} t={t} at={q4} d={0.25} c={TEAL} packet />
    {t >= see && <Pulse x={960} y={500} t={t} at={see} c={C.peach} R={240} n={2} />}
    {qk > 0 && <g transform={`translate(960,515) scale(${qk}) translate(-960,-515)`}><Big x={960} y={580} s="?" size={220} c={C.peach} /></g>}
    {t >= q4b && <><Rings x={960} y={500} t={t} at={q4b} c={C.peach} R={620} n={4} /><Rays x={960} y={500} t={t} at={q4b} c={C.peach} n={18} r0={120} r1={200} /></>}
    <Pop x={1520} y={500} t={t} at={wins - 0.05}><Pill x={1520} y={500 + drift(t, 2, 3)} s={`${F.total} · 1`} size={56} /></Pop>
    {t >= wins && <WHalo x={1520} y={500} w={260} h={90} t={t} at={wins} c="#fff" R={70} />}
  </g></Svg>;
};

// ── q5 → q6 · tension: the model's one question — the needle swings UP (mint) on "Up", DOWN on "down"; q5b zap_link: the machine zaps into the dial, "60 min" ring on "next", "next hour" pill on "hour".
// (Gauge band hidden + labels off: act 04 owns the DO-NOTHING reveal.)   b = [q5, or, down, q5b, hour]
export const C3Gauge: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [q5, or, down, q5b, hour] = b; const GX = 960, GY = 720, R = 290;
  let v = lerp(0, 0.82, rp(t, q5, 0.25, EIO)); v = lerp(v, 0.05, rp(t, or, 0.15)); v = lerp(v, -0.82, rp(t, down, 0.25, EIO)); v = lerp(v, 0.6 * Math.sin((t - q5b) * 5.5), rp(t, q5b, 0.35));
  const P = (u: number, rr: number) => { const a = Math.PI + ((u + 1) / 2) * Math.PI; return [GX + Math.cos(a) * rr, GY + Math.sin(a) * rr] as const; };
  const [ux, uy] = P(0.78, R + 92), [dx, dy] = P(-0.78, R + 92);
  const sw = rp(t, q5b, 0.7, EIO); const sx = shake(t, q5b, 10);
  return <Svg><g transform={`translate(${sx},0)`}>
    <TickRing x={GX} y={GY} r={R + 70} t={t} n={120} major={10} c={W(0.2)} spin={4} e={rp(t, 0, 0.6)} />
    <Gauge t={t} x={GX} y={GY} r={R} v={v} band={0} labels={false} e={rp(t, 0, 0.35)} />
    {t >= q5 && <Pulse x={GX} y={GY} t={t} at={q5} c={C.peach} R={420} n={3} />}
    <Pop x={ux} y={uy} t={t} at={q5 - 0.05}><Lb x={ux} y={uy + 18} s="UP" size={60} c={POS} w={500} /></Pop>
    {t >= q5 && t < q5 + 0.8 && <Rings x={ux} y={uy} t={t} at={q5} c={POS} R={200} n={2} />}
    <Pop x={dx} y={dy} t={t} at={down - 0.05}><Lb x={dx} y={dy + 18} s="DOWN" size={60} c={NEG} w={500} /></Pop>
    {t >= down && t < down + 0.8 && <Rings x={dx} y={dy} t={t} at={down} c={NEG} R={200} n={2} />}
    {/* the machine (mini) zaps into the dial */}
    <GridAt t={t} x={1580} y={250} s={0.38} lit={[1, 1, 1, 1]} o={0.85} />
    <Link x1={1500} y1={330} x2={GX + 30} y2={GY - 40} t={t} at={q5b} d={0.25} c={GOLD} bend={0.18} />
    {t >= q5b && <><Rings x={GX} y={GY} t={t} at={q5b} c={GOLD} R={360} n={3} /><Rays x={GX} y={GY} t={t} at={q5b} c={GOLD} n={14} r0={40} r1={140} /></>}
    {/* next 60 min */}
    <g opacity={Math.max(0.35 * rp(t, 0.1, 0.4), rp(t, q5b - 0.05, 0.2))}>
      <TickRing x={330} y={300} r={112} t={t} n={60} major={5} c={W(0.5)} spin={0} />
      <circle cx={330} cy={300} r={96} fill="rgba(4,9,13,0.5)" stroke={W(0.25)} strokeWidth={1.4} />
      {sw > 0.002 && <path d={arc(330, 300, 96, 0, Math.min(0.9999, sw))} fill="none" stroke={GOLD} strokeWidth={6} strokeLinecap="round" />}
      <Big x={330} y={322} s={`${SRC.models.horizon}`} size={74} c={sw >= 1 ? GOLD : "#fff"} /><Lb x={330} y={360} s="min" size={28} c={W(0.75)} />
    </g>
    <Pop x={330} y={480} t={t} at={hour - 0.05}><Pill x={330} y={480 + drift(t, 0, 3)} s="next hour" size={46} /></Pop>
    {t >= hour && <Pulse x={330} y={300} t={t} at={hour} c={GOLD} R={220} n={2} />}
    <Link x1={420} y1={360} x2={GX - 120} y2={GY - 160} t={t} at={hour} d={0.3} c={W(0.5)} bend={-0.15} />
  </g></Svg>;
};

// ── q6 → q7 · transition: complexity halo draws; q6b pop_bubble_multi: the 4 specialists pop (fed by the grid), the judge slams on "AI", the giant rings in on "build" + "6 models".
// b = [q6, complicated, q6b, ai, build]
export const C4Brain: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [q6, comp, q6b, ai, build] = b;
  const es = rp(t, comp - 0.05, 0.9, lin), ej = rp(t, ai - 0.05, 0.3), eg = rp(t, build - 0.15, 0.45);
  const sx = shake(t, ai, 12) + shake(t, build, 10);
  const sp = [-150, -55, 55, 150].map((a) => [700 + a * 1.9, 560 + 150 - Math.abs(a) * 0.35] as const);
  return <Svg><g transform={`translate(${sx},0)`}>
    <TickRing x={960} y={500} r={480} t={t} n={180} major={12} c={W(0.22)} spin={t >= comp ? 18 : 6} e={rp(t, q6, 0.8, EIO)} />
    {t >= comp && <Pulse x={960} y={500} t={t} at={comp} c="#fff" R={460} n={2} />}
    <GridAt t={t} x={700} y={165} s={0.36} lit={[1, 1, 1, 1]} scramble={t >= comp && t < q6b ? 0.5 : 0} />
    {sp.map(([px, py], i) => <Link key={i} x1={700 + (i - 1.5) * 60} y1={225} x2={px} y2={py - 56} t={t} at={q6b + i * 0.1} d={0.3} c={GROUPS[i].c} o={0.8} />)}
    <Committee t={t} x={700} y={560} e={[es, ej, eg]} />
    {sp.map(([px, py], i) => t >= q6b + i * 0.12 ? <Rings key={i} x={px} y={py} t={t} at={q6b + i * 0.12} c={GROUPS[i].c} R={130} n={2} /> : null)}
    {t >= ai && <Rings x={700} y={390} t={t} at={ai} c="#fff" R={260} n={3} />}
    {t >= build && <Rings x={1420} y={540} t={t} at={build} c="#fff" R={420} n={3} />}
    <Link x1={1000} y1={640} x2={1250} y2={560} t={t} at={build} d={0.3} c={W(0.6)} />
    <Pop x={1420} y={250} t={t} at={build + 0.1}><Pill x={1420} y={250 + drift(t, 0, 3)} s={`${SRC.models.total} models`} size={46} /></Pop>
  </g></Svg>;
};

// ── q7 → o1 · impact_metal + click: the lock SNAPS shut inside the fingerprint ring (it freezes); learn bar fills 2020–2024; q8 ROLL 1.0 s "20" months on the test bar (ding),
// q8b whoosh_reverse: a dashed "blind" frame draws back over the test bar, "never seen" on "never".   b = [q7, q8, months, q8b, never, seen]
export const C5Lock: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [q7, q8, mon, q8b, nev, seen] = b; const L = SRC.setup.months;
  const mv = rp(t, q8 - 0.15, 0.5, EIO); const lx = lerp(960, mx(60), mv), ly = lerp(380, 640, mv), ls = lerp(1.25, 0.5, mv), fr = lerp(190, 82, mv);
  const shut = t < q7 ? 0 : 1; const sl = slam(t, q7); const kk = sl > 0 ? lerp(1, 1.12, (sl - 1) / 1.2) : 1; const sx = shake(t, q7, 22);
  const land = q8 + 1.0; const v = Math.round(count(t, q8, 1.0, L)); const nk = t >= land ? 1 + 0.12 * Math.exp(-(t - land) * 7) : 1; const BY = 790;
  const fb = rp(t, q8b, 0.5, EIO); const fx1 = mx(60 + L) + 14, fx0 = lerp(fx1, mx(60) - 14, fb);
  return <Svg><g transform={`translate(${sx},0)`}>
    <g opacity={0.8 * rp(t, q8 - 0.1, 0.5)}><GridAt t={t} x={560} y={430} s={0.62} lit={[1, 1, 1, 1]} />
      <Lb x={560} y={570} s={`${F.total} inputs · ${SRC.models.total} models`} size={32} c={W(0.8)} /></g>
    <Link x1={560} y1={600} x2={mx(30)} y2={BY - 60} t={t} at={q8 + 0.1} d={0.4} c={GOLD} bend={0.1} />
    <Link x1={830} y1={430} x2={lx - 90} y2={ly - 20} t={t} at={q8 + 0.3} d={0.4} c={W(0.5)} bend={-0.12} />
    <Fp t={t} x={lx} y={ly - 10 * ls} r={fr} stop={q7} c={t >= q7 ? GOLD : "#fff"} />
    <g transform={`translate(${lx},${ly}) scale(${kk}) translate(${-lx},${-ly})`}><Lock x={lx} y={ly} s={ls} shut={shut} c="#fff" /></g>
    {t >= q7 && <><Rings x={lx} y={ly} t={t} at={q7} c={GOLD} R={560} n={4} /><Rays x={lx} y={ly} t={t} at={q7} c="#fff" n={20} r0={170} r1={200} /></>}
    <Pop x={960} y={680} t={t} at={q7 + 0.05} out={q8 - 0.2}><Pill x={960} y={680} s="locked" size={50} /></Pop>
    <TestBar t={t} y={BY} learn={rp(t, q7 + 0.25, 0.55, EIO)} test={rp(t, q8, 1.0, EIO)} e={rp(t, q7 + 0.1, 0.5, EIO)} />
    {/* the ROLL: 20 months */}
    <g opacity={rp(t, q8 - 0.05, 0.15)} transform={`translate(1560,540) scale(${nk}) translate(-1560,-540)`}><Big x={1560} y={600} s={String(v)} size={170} c={t >= land ? "#fff" : W(0.85)} /></g>
    <g opacity={rp(t, mon - 0.05, 0.25)}><Lb x={1560} y={660} s="months" size={36} c="#fff" /></g>
    {t >= land && <WHalo x={1560} y={545} w={240} h={140} t={t} at={land} c="#fff" R={80} />}
    {t >= q8 && t < land && <Pulse x={mx(60 + L / 2)} y={BY} t={t} at={q8} c="#fff" R={200} n={2} />}
    {fb > 0 && <rect x={fx0} y={BY - 34} width={fx1 - fx0} height={68} rx={14} fill="none" stroke="#fff" strokeWidth={2} strokeDasharray="8 8" />}
    {t >= q8b && <Rings x={mx(60 + L / 2)} y={BY} t={t} at={q8b} c="#fff" R={260} n={2} />}
    <Pop x={1560} y={380} t={t} at={nev - 0.05}><Pill x={1560} y={380 + drift(t, 0, 3)} s="never seen" size={48} /></Pop>
    {t >= seen && <Pulse x={1560} y={380} t={t} at={seen} c="#fff" R={200} n={2} />}
  </g></Svg>;
};

// ── o1 → o4 · the 4 promises. o1 transition (promises rise) · "fight": promise 1 rings · o1b coin + pop: the Coin drops in as a third opponent · o2 ROLL 0.9 s "10,000" (bubbles) ·
// o2b coin dots flip around promise 2 · o3 riser charges promise 3 · o3b reveal: the hidden-skill door glows, "taught itself".
// b = [o1, fight, o1b, coin, o2, thousand, o2b, flips, o3, skill, o3b, taught]
export const C6Prom: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [o1, fight, o1b, coin, o2, th, o2b, flips, o3, skill, o3b, taught] = b; const xs = [330, 750, 1170, 1590], Y = 470;
  const focus = t < o2 - 0.1 ? 0 : t < o3 - 0.15 ? 1 : 2;
  const cy = lerp(-120, 800, c01(back(t, o1b, 0.5))); const land = o2 + 0.9; const v = Math.round(count(t, o2, 0.9, SRC.q3.coins)); const nk = t >= land ? 1 + 0.1 * Math.exp(-(t - land) * 7) : 1;
  return <>
    <Promises4 t={t} on={[o1, o1 + 0.12, o1 + 0.24, o1 + 0.36]} focus={focus} />
    <Svg>
      {/* promise 1 · the full fight + a coin */}
      {t >= o1 && <Rings x={xs[0]} y={Y} t={t} at={o1} c={GOLD} R={300} n={3} />}
      {t >= fight && <path d={arc(xs[0], Y, 150, (t * 0.6) % 1, ((t * 0.6) % 1) + 0.3)} fill="none" stroke={GOLD} strokeWidth={5} strokeLinecap="round" opacity={focus === 0 ? 1 : 0.35} />}
      {t >= fight && t < o2 && <Pulse x={xs[0]} y={Y} t={t} at={fight} c={GOLD} R={220} n={2} />}
      {t >= o1b - 0.02 && <g opacity={focus === 0 ? 1 : 0.5}><Coin t={t} x={xs[0]} y={cy} r={58} spin={1.4} /><Lb x={xs[0] - 96} y={cy + 16} s="+" size={56} c={LILAC} /></g>}
      {t >= coin && <Rings x={xs[0]} y={800} t={t} at={coin} c={LILAC} R={220} n={3} />}
      <g opacity={focus === 0 ? 1 : 0.4}><Pop x={560} y={800} t={t} at={coin - 0.05}><Pill x={560} y={800 + drift(t, 3, 3)} s="a coin" size={44} bg={LILAC} /></Pop></g>
      <Link x1={xs[0] + 140} y1={Y} x2={xs[1] - 140} y2={Y} t={t} at={o1b + 0.3} d={0.4} c={W(0.5)} />
      {/* promise 2 · 10,000 coin flips */}
      {t >= o2 && <Rings x={xs[1]} y={Y} t={t} at={o2} c={LILAC} R={320} n={3} />}
      <g opacity={rp(t, o2 - 0.05, 0.12) * (focus === 1 ? 1 : 0.5)} transform={`translate(${xs[1]},780) scale(${nk}) translate(${-xs[1]},-780)`}><Big x={xs[1]} y={820} s={fmtN(v)} size={110} c={t >= land ? LILAC : "#fff"} /></g>
      {t >= land && <WHalo x={xs[1]} y={782} w={380} h={100} t={t} at={land} c={LILAC} R={70} />}
      {t >= o2b && Array.from({ length: 48 }, (_, i) => { const a = -Math.PI / 2 + (i / 48) * Math.PI * 2 + t * 0.25; const s = c01(back(t, o2b + (i / 48) * 0.5, 0.3)); if (s <= 0.01) return null;
        if (Math.sin(a) > 0.72) return null; const fx = Math.max(0.15, Math.abs(Math.cos(t * 7 + i * 0.9))); const rr = 150 + (i % 2) * 12;
        return <ellipse key={i} cx={xs[1] + Math.cos(a) * rr} cy={Y + Math.sin(a) * rr} rx={6 * s * fx} ry={6 * s} fill={LILAC} opacity={(focus === 1 ? 0.85 : 0.3)} />; })}
      {t >= flips && t < o3 && <Pulse x={xs[1]} y={Y} t={t} at={flips} c={LILAC} R={260} n={3} />}
      <Link x1={xs[1] + 140} y1={Y} x2={xs[2] - 140} y2={Y} t={t} at={flips} d={0.4} c={W(0.5)} />
      {/* promise 3 · the skill it taught itself */}
      <Charge x={xs[2]} y={Y} t={t} end={o3} d={1.0} c={POS} R={420} />
      {t >= o3 && <Rings x={xs[2]} y={Y} t={t} at={o3} c={POS} R={300} n={3} />}
      {t >= skill && <path d={arc(xs[2], Y, 150, 0, Math.max(0.001, rp(t, skill, 0.5, EIO) * 0.999))} fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" />}
      {t >= o3b && <><Rings x={xs[2]} y={Y} t={t} at={o3b} c={POS} R={480} n={4} /><Rays x={xs[2]} y={Y} t={t} at={o3b} c={POS} n={18} r0={150} r1={170} />
        <circle cx={xs[2]} cy={Y} r={140 + 6 * Math.sin(t * 4)} fill="none" stroke={POS} strokeOpacity={0.22} strokeWidth={16} /></>}
      <Pop x={xs[2]} y={790} t={t} at={taught - 0.05}><Pill x={xs[2]} y={790 + drift(t, 2, 3)} s="taught itself" size={44} bg={POS} /></Pop>
      <Link x1={xs[2] + 140} y1={Y} x2={xs[3] - 140} y2={Y} t={t} at={taught + 0.4} d={0.4} c={W(0.5)} />
    </Svg>
  </>;
};

/** the 4 promises as a small row (top right) with promise k lit. */
const PromRow: React.FC<{ t: number; k: number; x0?: number; y?: number }> = ({ t, k, x0 = 1290, y = 130 }) => <g>
  {[0, 1, 2, 3].map((i) => { const x = x0 + i * 120; const on = i === k; const e = c01(back(t, 0.05 + i * 0.08, 0.4));
    return <g key={i} transform={`translate(${x},${y}) scale(${e})`}><circle r={40} fill="rgba(4,9,13,0.5)" stroke={on ? POS : W(0.35)} strokeWidth={on ? 3 : 1.5} />
      {on && <circle r={52 + 4 * Math.sin(t * 4)} fill="none" stroke={POS} strokeOpacity={0.4} strokeWidth={1.5} />}
      <text y={12} textAnchor="middle" fill={on ? POS : W(0.6)} fontFamily={display} fontSize={34}>{i + 1}</text></g>; })}
</g>;

// ── o4 · the plug clicks (switch_click + blip) and runs by itself; the promise row lights 4.   pp = [plugword, option] (local)
export const C7Plug: React.FC<{ t: number; pp: number[] }> = ({ t, pp }) => <>
  <Plug t={t} click={0.25} bRun={pp[0]} bCode={pp[1]} />
  <Svg><PromRow t={t} k={3} />{t >= pp[1] && <Pulse x={1650} y={130} t={t} at={pp[1]} c={POS} R={140} n={2} />}</Svg>
</>;

// ── loop · tension: a white scan ring hops 1 → 2 → 3 on "One / of / these"; loop2 impact_soft + ding: it LANDS on promise 3 (mint glow) on "surprised"; a faint "?" in the corner.
// b = [loop, of, these, loop2, me]
export const C8Loop: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [lp, of, these, lp2, me] = b; const xs = [330, 750, 1170, 1590], Y = 470;
  const k = t < of ? 0 : t < these ? 1 : t < lp2 ? 3 : 2; const sx = t < lp2 ? xs[k] : xs[2];
  return <>
    <Promises4 t={t + 2} on={[0, 0, 0, 0]} />
    <Svg>
      {t >= lp && t < lp2 && <circle cx={sx} cy={Y} r={150 + 4 * Math.sin(t * 9)} fill="none" stroke="#fff" strokeWidth={3} />}
      {[lp, of, these].map((a, i) => t >= a && t < lp2 ? <Rings key={i} x={xs[i === 2 ? 3 : i]} y={Y} t={t} at={a} c="#fff" R={200} n={2} /> : null)}
      {t >= lp2 && <><circle cx={xs[2]} cy={Y} r={148 + 5 * Math.sin(t * 4)} fill="none" stroke={POS} strokeWidth={4} />
        <circle cx={xs[2]} cy={Y} r={150} fill="none" stroke={POS} strokeOpacity={0.2} strokeWidth={18} />
        <Rings x={xs[2]} y={Y} t={t} at={lp2} c={POS} R={520} n={4} /><Pulse x={xs[2]} y={Y} t={t} at={lp2 + 0.2} c={POS} R={260} n={3} /></>}
      {[1, 3].map((i) => <Link key={i} x1={xs[i] + (i < 2 ? 130 : -130)} y1={Y} x2={xs[2] + (i < 2 ? -150 : 150)} y2={Y} t={t} at={lp2 + 0.1} d={0.35} c={POS} o={0.6} />)}
      <g opacity={0.7 * rp(t, me - 0.1, 0.4)}><Big x={1780} y={210} s="?" size={130} c={C.peach} /></g>
    </Svg>
  </>;
};

