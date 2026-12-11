// TRUMP v1 · 02_context — the montage (EXT, verified): JPMorgan Volfefe 2019 · PLOS ONE 2020 "Under his thumb" · AP Apr 9, 2025 Nasdaq +12.2% / S&P +9.5%
// · FT Unhedged May 2, 2025 "TACO" · AP Oct 10, 2025 Nasdaq −3.6% → five cards collapse into an XMeter waiting at 1.0 (no value) → the CNN archive:
// to the second, Jan 20, 2025 → Oct 5, 2026, 12,045 posts, 19 a day, record Mar 10, 2025 · 138, 789 between midnight and 6 am, joke.
// Thin-line cards only (never screenshots), no photos, no invented values: dot fields are drawing counts, the joke line is a flat glyph.
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, LILAC, C, display, Link, Pulse, TickRing, arc, count, XMeter, Slots, pct } from "../motifs";
import { QMark } from "../story";
import { Pop, back, drift } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { LogoAt } from "../../gpt2/media";
import { EXT, SRC } from "../data";
import { WHalo, Charge, Shutter, PhylloField } from "./01";

type B = Record<string, number>;
const D = SRC.data;
/** timeline nodes (sequence, not to scale) */
const NODES = [{ x: 260, l: "2019" }, { x: 560, l: "2020" }, { x: 960, l: "Apr 9, 2025" }, { x: 1300, l: "May 2, 2025" }, { x: 1640, l: "Oct 10, 2025" }];
const TLY = 150;

/** montage card: thin-line paper card; slides in from the right with overshoot + shutter at `at`; at `out` it shrinks into its timeline node. */
const MCard: React.FC<{ t: number; at: number; out?: number; x: number; y: number; w: number; head: string; title: string; sub?: string; type?: number; subOn?: number; nx: number; glow?: number }> =
  ({ t, at, out, x, y, w, head, title, sub, type = 1, subOn = 0, nx, glow }) => {
  if (t < at - 0.05) return null; const h = sub ? 250 : 200; const k = back(t, at, 0.55); const u = out === undefined ? 0 : rp(t, out, 0.5, EIO);
  if (u >= 1) return null;
  const cx = lerp(x + (1 - k) * 900, nx, u), cy = lerp(y, TLY, u), s = lerp(1, 0.06, u); const n = Math.floor(c01(type) * title.length);
  const gl = glow === undefined ? 0 : rp(t, glow, 0.5, EZ);
  return <g opacity={c01((t - at) / 0.12)}>
    <g transform={`translate(${cx},${cy}) scale(${s})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={24} fill="rgba(4,9,13,0.74)" stroke={W(0.6)} strokeWidth={2} />
      <rect x={-w / 2 - 6} y={-h / 2 - 6} width={w + 12} height={h + 12} rx={28} fill="none" stroke="#fff" strokeOpacity={0.07 + 0.05 * Math.sin(t * 3)} strokeWidth={8} />
      <text x={-w / 2 + 36} y={-h / 2 + 58} fill={W(0.72)} fontFamily={display} fontSize={30} letterSpacing="0.04em">{head}</text>
      <line x1={-w / 2 + 30} x2={w / 2 - 30} y1={-h / 2 + 84} y2={-h / 2 + 84} stroke={W(0.2)} strokeWidth={1.2} />
      <text x={-w / 2 + 36} y={-h / 2 + 156} fill="#fff" fontFamily={display} fontSize={62} fontWeight={400}>{title.slice(0, n)}{n < title.length && n > 0 ? "▍" : ""}</text>
      {gl > 0 && <line x1={-w / 2 + 36} x2={lerp(-w / 2 + 36, -w / 2 + 36 + title.length * 32, gl)} y1={-h / 2 + 176} y2={-h / 2 + 176} stroke={POS} strokeWidth={3} strokeLinecap="round" />}
      {sub && <text x={-w / 2 + 36} y={-h / 2 + 222} fill={W(0.7)} fontFamily={display} fontSize={34} opacity={rp(t, subOn, 0.3)}>{sub}</text>}
    </g>
    {u === 0 && <Shutter x={cx} y={cy} w={w} h={h} t={t} at={at} />}
  </g>;
};

/** the persistent montage timeline: dashed rail draws, nodes pop on `pop`, light on `lit[i]`, a GOLD cursor travels between lit nodes. */
const Timeline: React.FC<{ t: number; draw: number; pop: number; lit: number[]; o?: number; extra?: React.ReactNode }> = ({ t, draw, pop, lit, o = 1, extra }) => {
  const e = rp(t, draw, 0.8, EIO); let cx = 160; lit.forEach((lt, i) => { if (t >= lt) cx = lerp(i ? NODES[i - 1].x : 160, NODES[i].x, rp(t, lt, 0.6, EZ)); });
  return <g opacity={o}>
    <line x1={140} x2={lerp(140, 1780, e)} y1={TLY} y2={TLY} stroke={W(0.4)} strokeWidth={1.6} strokeDasharray="4 8" />
    {e > 0 && e < 1 && <circle cx={lerp(140, 1780, e)} cy={TLY} r={9} fill={GOLD} />}
    {NODES.map((nd, i) => { const p = back(t, pop + i * 0.12, 0.4); const on = t >= lit[i]; if (p <= 0) return null;
      return <g key={i}>
        <circle cx={nd.x} cy={TLY} r={11 * p} fill={on ? "#fff" : "rgba(4,9,13,0.8)"} stroke={on ? "#fff" : W(0.5)} strokeWidth={1.6} strokeDasharray={on ? undefined : "3 3"} />
        <Lb x={nd.x} y={TLY - 34} s={nd.l} size={30} c={on ? "#fff" : W(0.45)} o={c01(p)} />
        {on && <Rings x={nd.x} y={TLY} t={t} at={lit[i]} c="#fff" R={110} n={2} />}
      </g>; })}
    {e >= 1 && <circle cx={cx} cy={TLY} r={8 + 2 * Math.sin(t * 5)} fill={GOLD} />}
    {e >= 1 && <circle cx={cx} cy={TLY} r={22} fill="none" stroke={GOLD} strokeOpacity={0.3} strokeWidth={4} />}
    {extra}
  </g>;
};

/** visible window helper */
const win = (t: number, a: number, z: number) => rp(t, a, 0.25) * (1 - rp(t, z, 0.4));

/** dashed neutral down arrow (no values). */
const DownArrow: React.FC<{ x: number; y0: number; y1: number; t: number; at: number; c?: string; d?: number }> = ({ x, y0, y1, t, at, c = W(0.7), d = 0.6 }) => {
  const e = rp(t, at, d, EIO); if (e <= 0) return null; const y = lerp(y0, y1, e);
  return <g><path d={`M${x},${y0} L${x},${y}`} stroke={c} strokeWidth={3.5} strokeDasharray="9 9" strokeLinecap="round" />
    {e > 0.9 && <path d={`M${x - 22},${y1 - 30} L${x},${y1} L${x + 22},${y1 - 30}`} fill="none" stroke={c} strokeWidth={3.5} strokeLinecap="round" />}</g>;
};

// ── ctx … post: THE MONTAGE (one continuous scene so every card / slam / stamp hits inside a live frame). b = named act-local times.
export const Montage: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const lit = [b.y2019, b.y2020, b.apr9n, b.may, b.octn];
  // hero numbers
  const n122 = count(t, b.n122, b.n122land - b.n122, EXT.apr9.nasdaq); const sl122 = slam(t, b.n122); const k122 = sl122 > 0 ? lerp(1, 1.25, (sl122 - 1) / 1.2) : 1;
  const n36 = count(t, b.minus, b.pct36 - b.minus, Math.abs(EXT.oct10.nasdaq)); const sl36 = slam(t, b.minus); const k36 = sl36 > 0 ? lerp(1, 1.25, (sl36 - 1) / 1.2) : 1;
  const fly12 = rp(t, b.ft, 0.6, EIO); const flyT = rp(t, b.oct, 0.6, EIO);
  const sx = shake(t, b.n122, 12) + shake(t, b.minus, 12);
  const yr = (s: string, at: number, out: number) => { const k = rp(t, out, 0.6, EIO); const p = back(t, at, 0.45); if (p <= 0 || k >= 1) return null;
    return <g opacity={1 - rp(t, out + 0.45, 0.15)}><Big x={lerp(1400, 0, 0) + lerp(0, -1400 + NODES[s === "2019" ? 0 : 1].x, k)} y={lerp(540, TLY + 56, k)} s={s} size={lerp((s === "2019" ? 120 : 170) * c01(p) + 0.001, 40, k)} /></g>; };
  const TL = <Timeline t={t} draw={0} pop={Math.min(b.years, 0.6)} lit={lit} extra={<>
    {/* memories under the nodes */}
    {t >= b.ft && <Big x={lerp(1350, 960, fly12)} y={lerp(570, TLY + 62, fly12)} s={`+${EXT.apr9.nasdaq}%`} size={lerp(200, 44, fly12)} c={POS} o={lerp(1, 0.75, fly12)} />}
    {t >= b.oct && <Big x={lerp(1445, 1300, flyT)} y={lerp(560, TLY + 62, flyT)} s={EXT.taco.acronym} size={lerp(200, 44, flyT)} o={lerp(1, 0.75, flyT)} />}
    {t >= b.y1940 && <><circle cx={100} cy={TLY} r={8} fill="none" stroke={GOLD} strokeWidth={2} /><Lb x={100} y={TLY - 34} s="1940" size={30} c={GOLD} o={rp(t, b.y1940, 0.3)} />
      <Link x1={108} y1={TLY} x2={950} y2={TLY - 4} t={t} at={b.y1940} d={0.6} c={GOLD} bend={0.05} /></>}
    {t >= b.april && <Link x1={1630} y1={TLY - 6} x2={970} y2={TLY - 6} t={t} at={b.april} d={0.6} c={NEG} bend={-0.04} />}
  </>} />;
  return <><Svg><g transform={`translate(${sx},0)`}>
    {TL}
    {/* ctx: the question, Wall Street, five dashed card ghosts dealing in */}
    <g opacity={win(t, 0, b.vol)}>
      <QMark t={t} x={960} y={500} size={260} at={0.05} fs={false} />
      {t >= b.this && <Rings x={960} y={500} t={t} at={b.this} c={C.peach} R={420} n={3} />}
      {NODES.map((nd, i) => <Link key={i} x1={960 + (i - 2) * 300} y1={560} x2={nd.x} y2={TLY + 14} t={t} at={b.years + i * 0.08} d={0.4} c={W(0.45)} />)}
      <Pop x={960} y={780} t={t} at={b.wall - 0.05}><Pill x={960} y={780 + drift(t, 0, 4)} s="Wall Street" size={48} /></Pop>
      {[0, 1, 2, 3, 4].map((i) => { const e = back(t, 0.25 + i * 0.13, 0.45); const a = -Math.PI / 2 + (i - 2) * 0.62 + 0.05 * Math.sin(t + i); const r = 380;
        return e > 0 ? <rect key={i} x={960 + Math.cos(a) * r * 1.25 - 110} y={520 + Math.sin(a) * r * 0.75 - 65 + 140} width={220} height={130} rx={16} fill="rgba(4,9,13,0.5)" stroke={W(0.45)} strokeWidth={1.6} strokeDasharray="5 7" opacity={c01(e)} transform={`rotate(${(i - 2) * 6},${960 + Math.cos(a) * r * 1.25},${520 + Math.sin(a) * r * 0.75 + 140})`} /> : null; })}
    </g>
    {/* ── vol + v5 */}
    <MCard t={t} at={b.vol} out={b.plos} x={620} y={430} w={820} head={EXT.volfefe.date} title={EXT.volfefe.name} nx={NODES[0].x} glow={b.volfefe} />
    <g opacity={win(t, b.vol, b.plos)}>
      {yr("2019", b.y2019, b.v5)}
      <Pop x={620} y={640} t={t} at={b.jpm - 0.05}><Pill x={620} y={640 + drift(t, 1, 4)} s={EXT.volfefe.who} size={48} /></Pop>
      <Link x1={620} y1={605} x2={620} y2={540} t={t} at={b.built} d={0.3} c={W(0.7)} />
      <FiveRing t={t} x={1400} y={470} r={180} at={b.vol + 0.3} run={b.v5} five={b.five} tweet={b.pres} />
      {t >= b.v5 && <Rings x={1400} y={470} t={t} at={b.v5} c={GOLD} R={360} n={3} />}
      <Pop x={1400} y={840} t={t} at={b.yields - 0.05}><Pill x={1400} y={840} s="Treasury yields" size={40} /></Pop>
    </g>
    {/* ── plos + neg */}
    <MCard t={t} at={b.plos} out={b.apr9} x={620} y={430} w={820} head={`${EXT.plos.venue} · ${EXT.plos.year}`} title={EXT.plos.title} type={rp(t, b.under, 0.6)} sub={EXT.plos.who} subOn={b.thumb} nx={NODES[1].x} glow={b.plosw} />
    <g opacity={win(t, b.plos, b.apr9)}>
      {yr("2020", b.y2020, b.neg)}
      <Link x1={1260} y1={470} x2={1040} y2={420} t={t} at={b.paper} d={0.4} c={GOLD} bend={0.15} o={1 - rp(t, b.neg, 0.3)} />
      <Pop x={1250} y={380} t={t} at={b.neg + 0.45}><circle cx={1250} cy={380} r={30 + 2 * Math.sin(t * 4)} fill="#fff" /><Lb x={1250} y={455} s="tweet" size={30} c={W(0.8)} /></Pop>
      <Pop x={1300} y={330} t={t} at={b.negative - 0.05}><circle cx={1300} cy={330} r={24} fill={NEG} /><line x1={1288} x2={1312} y1={330} y2={330} stroke="#0A0A0A" strokeWidth={4} /></Pop>
      <Link x1={1290} y1={380} x2={1440} y2={380} t={t} at={b.tweets} d={0.35} c={W(0.7)} />
      <Pop x={1510} y={380} t={t} at={b.company - 0.05}>
        {[[-46, 50], [-12, 90], [22, 66]].map(([dx, h], i) => <rect key={i} x={1510 + dx} y={420 - h} width={30} height={h} fill="none" stroke="#fff" strokeWidth={2.2} />)}
        <line x1={1450} x2={1570} y1={420} y2={420} stroke="#fff" strokeWidth={2.2} /><Lb x={1510} y={465} s="company" size={30} c={W(0.8)} />
      </Pop>
      <Link x1={1580} y1={380} x2={1690} y2={330} t={t} at={b.came} d={0.35} c={W(0.7)} />
      <DownArrow x={1730} y0={300} y1={520} t={t} at={b.lower - 0.1} />
      <Lb x={1730} y={570} s="value" size={32} c={W(0.85)} o={rp(t, b.market, 0.3)} />
      {t >= b.value && <Pulse x={1730} y={520} t={t} at={b.value} c="#fff" R={160} n={2} />}
      <g opacity={rp(t, b.neg, 0.15)} transform={`translate(0,${lerp(-120, 0, back(t, b.neg, 0.5))})`}><Pill x={960} y={700} s={EXT.plos.finding} size={38} /></g>
    </g>
    {/* ── apr9 + n122 + sp95 */}
    <MCard t={t} at={b.apr9} out={b.ft} x={520} y={430} w={640} head={EXT.apr9.outlet} title={EXT.apr9.date} nx={NODES[2].x} />
    <g opacity={win(t, b.apr9, b.ft)}>
      <Charge x={1350} y={500} t={t} end={b.n122} d={1} c={POS} R={520} />
      {t >= b.n122 && t < b.ft && <><Rings x={1350} y={500} t={t} at={b.n122} c={POS} R={720} n={4} />
        <g transform={`translate(1350,500) scale(${k122}) translate(-1350,-500)`}><Big x={1350} y={570} s={`+${n122.toFixed(1)}%`} size={200} c={POS} /></g></>}
      {t >= b.n122land && <WHalo x={1350} y={500} w={700} h={210} t={t} at={b.n122land} c={POS} />}
      <Lb x={1350} y={650} s="Nasdaq · close" size={36} c={W(0.85)} o={rp(t, b.closes, 0.3)} />
      <g opacity={rp(t, b.sp95, 0.15)} transform={`translate(0,${lerp(140, 0, back(t, b.sp95, 0.5))})`}><Big x={1350} y={790} s={`S&P +${EXT.apr9.sp}%`} size={96} /></g>
      <Pop x={520} y={640} t={t} at={b.third - 0.05}><Pill x={520} y={640 + drift(t, 2, 3)} s="3rd-best day since 1940" size={40} /></Pop>
      <Link x1={1060} y1={760} x2={790} y2={660} t={t} at={b.day} d={0.4} c={W(0.7)} bend={0.1} />
    </g>
    {/* ── ft + taco */}
    <MCard t={t} at={b.ft} out={b.oct} x={620} y={430} w={820} head={EXT.taco.outlet} title={EXT.taco.who} type={rp(t, b.robert, 0.5)} sub={EXT.taco.date} subOn={b.robert} nx={NODES[3].x} />
    <g opacity={win(t, b.ft, b.oct)}>
      <Pop x={1130} y={TLY + 52} t={t} at={b.weeks - 0.05}><Pill x={1130} y={TLY + 52} s="3 weeks" size={32} /></Pop>
      <Pop x={620} y={640} t={t} at={b.fin - 0.05}><Pill x={620} y={640 + drift(t, 3, 3)} s="Financial Times" size={44} /></Pop>
      {t < b.oct && <Taco t={t} st={[b.taco, b.street, b.newW, b.acronym]} pop={b.tacoW} />}
      <Pop x={1445} y={700} t={t} at={b.acronym + 0.3}><Pill x={1445} y={700} s={EXT.taco.long} size={34} /></Pop>
    </g>
    {/* ── oct + n36 + post */}
    <MCard t={t} at={b.oct} x={520} y={430} w={640} head={EXT.oct10.outlet} title={EXT.oct10.date} nx={NODES[4].x} />
    <g opacity={rp(t, b.oct, 0.25)}>
      <g opacity={rp(t, b.n36, 0.15)} transform={`translate(0,${lerp(-160, 0, back(t, b.n36, 0.5))})`}>
        {t >= b.n36 && <Rings x={1700} y={420} t={t} at={b.n36} c={NEG} R={300} n={3} />}
      </g>
      <DownArrow x={1720} y0={300} y1={560} t={t} at={b.n36} c={NEG} d={0.45} />
      <g opacity={rp(t, b.worst, 0.15)} transform={`translate(0,${lerp(-120, 0, back(t, b.worst, 0.5))})`}><Pill x={1300} y={380} s={EXT.oct10.rank} size={40} /></g>
      {t >= b.minus && <g transform={`translate(1300,560) scale(${k36}) translate(-1300,-560)`}><Big x={1300} y={630} s={pct(-Number(n36.toFixed(1)), "", 1)} size={200} c={NEG} /></g>}
      {t >= b.minus && <Rings x={1300} y={560} t={t} at={b.minus} c={NEG} R={600} n={3} />}
      {t >= b.pct36 && <WHalo x={1300} y={560} w={620} h={210} t={t} at={b.pct36} c={NEG} />}
      <Lb x={1300} y={710} s="Nasdaq" size={36} c={W(0.85)} o={rp(t, b.minus, 0.3)} />
      <Pop x={520} y={720} t={t} at={b.post - 0.05}><PostOutline x={520} y={720} t={t} head={EXT.oct10.date} /></Pop>
      <Link x1={760} y1={720} x2={1050} y2={600} t={t} at={b.another} d={0.4} c="#fff" bend={0.12} />
      {t >= b.postW && <Pulse x={520} y={720} t={t} at={b.postW} c="#fff" R={260} n={2} />}
    </g>
  </g></Svg>
    {t < b.plos + 0.3 && <LogoAt slug="us-treasury" t={t} at={b.treasury - 0.1} x={1400} y={740} h={62} />}
    {t < b.ft + 0.3 && <LogoAt slug="nasdaq" t={t} at={b.nas122 - 0.1} x={1350} y={300} h={56} />}
    {t >= b.n36 - 0.2 && <LogoAt slug="nasdaq" t={t} at={b.n36 - 0.05} x={1300} y={270} h={56} />}
  </>;
};

/** the Volfefe 5-minute ring: dashed until `run`, then a GOLD arc ticks through 5 minutes; "5 min" on `five`; the white tweet dot at 12 on `tweet`. */
const FiveRing: React.FC<{ t: number; x: number; y: number; r: number; at: number; run: number; five: number; tweet: number }> = ({ t, x, y, r, at, run, five, tweet }) => {
  const e = rp(t, at, 0.5); if (e <= 0) return null; const p = Math.floor(rp(t, run, 3.6, (u) => u) * 60) / 60;
  return <g opacity={e}>
    <TickRing x={x} y={y} r={r + 4} t={t} n={60} major={12} c={W(t >= run ? 0.6 : 0.3)} spin={0} />
    <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.5)" stroke={W(0.35)} strokeWidth={1.6} strokeDasharray={t >= run ? undefined : "4 8"} />
    {p > 0.003 && <><path d={arc(x, y, r - 12, 0, p)} fill="none" stroke={GOLD} strokeWidth={9} strokeLinecap="round" />
      <circle cx={x + Math.sin(p * Math.PI * 2) * (r - 12)} cy={y - Math.cos(p * Math.PI * 2) * (r - 12)} r={11} fill={GOLD} /></>}
    {[1, 2, 3, 4, 5].map((m) => { const a = (m / 5) * Math.PI * 2; return <Lb key={m} x={x + Math.sin(a) * (r + 46)} y={y - Math.cos(a) * (r + 46) + 10} s={`${m}`} size={30} c={W(t >= run ? 0.75 : 0.3)} />; })}
    <Pop x={x} y={y} t={t} at={five - 0.05}><Big x={x} y={y + 34} s="5 min" size={96} c="#fff" /></Pop>
    <Pop x={x} y={y - r} t={t} at={tweet - 0.05}><circle cx={x} cy={y - r} r={16} fill="#fff" /></Pop>
    {t >= tweet && <Pulse x={x} y={y - r} t={t} at={tweet} c="#fff" R={150} n={2} />}
  </g>;
};

/** giant TACO letters stamping in one by one (st[i]), then all pop on the spoken word. */
const Taco: React.FC<{ t: number; st: number[]; pop: number }> = ({ t, st, pop }) => {
  const xs = [1190, 1360, 1530, 1700], Y = 560; const pk = t >= pop ? 1 + 0.14 * Math.exp(-(t - pop) * 5) * Math.cos((t - pop) * 14) : 1;
  return <g>
    {"TACO".split("").map((ch, i) => { const sl = slam(t, st[i]); if (sl <= 0) return null; const s = lerp(1, 1.7, (sl - 1) / 1.2) * pk;
      return <g key={i}><g transform={`translate(${xs[i]},${Y - 70}) scale(${s}) translate(${-xs[i]},${-(Y - 70)})`} opacity={c01((t - st[i]) / 0.08)}>
        <text x={xs[i]} y={Y} textAnchor="middle" fill="#fff" fontFamily={display} fontWeight={500} fontSize={200}>{ch}</text></g>
        <Rings x={xs[i]} y={Y - 70} t={t} at={st[i]} c="#fff" R={160} n={2} /></g>; })}
    {t >= pop && <><WHalo x={1445} y={490} w={720} h={220} t={t} at={pop} c={C.peach} /><Rings x={1445} y={490} t={t} at={pop} c={C.peach} R={640} n={3} /></>}
  </g>;
};

/** a post as an OUTLINE only (date head, dashed body lines, no words). */
const PostOutline: React.FC<{ x: number; y: number; t: number; head: string }> = ({ x, y, t, head }) => <g>
  <rect x={x - 230} y={y - 80} width={460} height={160} rx={22} fill="rgba(4,9,13,0.7)" stroke={W(0.6)} strokeWidth={2} />
  <circle cx={x - 196} cy={y - 42} r={9} fill={POS} opacity={0.6 + 0.4 * Math.sin(t * 4)} />
  <text x={x - 176} y={y - 32} fill={W(0.75)} fontFamily={display} fontSize={30}>{head}</text>
  {[0, 1].map((k) => <line key={k} x1={x - 200} x2={x + (k ? 80 : 190)} y1={y + 14 + k * 36} y2={y + 14 + k * 36} stroke={W(0.4)} strokeWidth={6} strokeDasharray="14 10" strokeLinecap="round" />)}
</g>;

// ── now → cnn: the five cards collapse into a ring of dots → ONE XMeter at 1.0 waiting (no value) · "measured · minute by minute" · me: needle twitch.
export const Measure: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const MX = 960, MY = 520; const fly = rp(t, b.now, 0.7, EIO);
  const tw = t >= b.me ? 1 + 0.18 * Math.exp(-(t - b.me) * 5) * Math.sin((t - b.me) * 26) : 1;
  const spinStep = Math.floor((t - b.minute) * 4) * 6;
  return <Svg>
    <line x1={140} x2={1780} y1={TLY} y2={TLY} stroke={W(0.4)} strokeWidth={1.6} strokeDasharray="4 8" opacity={1 - rp(t, b.now, 0.5)} />
    {t >= b.now && <Rings x={MX} y={MY} t={t} at={b.now} c={W(0.9)} R={700} n={3} />}
    {NODES.map((nd, i) => { const a = -Math.PI / 2 + (i / 5) * Math.PI * 2 + (t - b.now) * 0.25 * fly; const tx = MX + Math.cos(a) * 340, ty = MY + Math.sin(a) * 340;
      const x = lerp(nd.x, tx, fly), y = lerp(TLY, ty, fly); const w = lerp(90, 20, fly), h = lerp(56, 20, fly);
      return <g key={i}>
        <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={lerp(8, 10, fly)} fill={fly > 0.9 ? "#fff" : "rgba(4,9,13,0.6)"} stroke="#fff" strokeWidth={1.6} />
        {t >= b.theory && <Lb x={x + 34} y={y - 16} s="?" size={36} c={C.peach} o={rp(t, b.theory + i * 0.06, 0.3) * (1 - rp(t, b.all, 0.4))} />}
        <Link x1={x} y1={y} x2={MX} y2={MY} t={t} at={b.all + i * 0.06} d={0.4} c={W(0.5)} />
      </g>; })}
    <XMeter t={t} x={MX} y={MY} r={230} v={tw} from={tw} at={0} d={0.001} e={rp(t, b.now + 0.5, 1.6, EZ)} showVal={false} c="#fff" />
    {t >= b.theory && <Rings x={MX} y={MY} t={t} at={b.theory} c={C.peach} R={420} n={3} />}
    {t >= b.nobody && <Rings x={MX} y={MY} t={t} at={b.nobody} c="#fff" R={300} n={2} />}
    <Big x={MX} y={MY + 175} s="?" size={96} c={C.peach} o={rp(t, b.nobody + 0.4, 0.3) * (1 - rp(t, b.me, 0.3) * 0.5)} />
    <Pop x={370} y={300} t={t} at={b.measured - 0.05}><Pill x={370} y={300 + drift(t, 0, 4)} s="measured" size={48} /></Pop>
    {t >= b.minute && <g transform={`translate(${MX},${MY}) rotate(${spinStep})`}><TickRing x={0} y={0} r={300} t={0} n={60} major={5} c={W(0.55)} spin={0} e={rp(t, b.minute, 0.5)} /></g>}
    <Pop x={1550} y={300} t={t} at={b.minute - 0.05}><Pill x={1550} y={300 + drift(t, 2, 4)} s="minute by minute" size={44} /></Pop>
    {t >= b.me && <><Pulse x={MX} y={MY} t={t} at={b.me} c={POS} R={360} n={3} /><Rings x={MX} y={MY} t={t} at={b.me} c={POS} R={520} n={3} /></>}
    <Pop x={1550} y={760} t={t} at={b.did - 0.05}><Pill x={1550} y={760} s="so I did" size={48} /></Pop>
    {t >= b.cnn && <line x1={lerp(80, 1840, rp(t, b.cnn, 0.9, EIO))} x2={lerp(80, 1840, rp(t, b.cnn, 0.9, EIO))} y1={200} y2={880} stroke="#fff" strokeOpacity={0.5 * (1 - rp(t, b.cnn + 0.8, 0.2))} strokeWidth={2} />}
    {t >= b.data && <Pulse x={MX} y={MY} t={t} at={b.data} c="#fff" R={300} n={2} />}
  </Svg>;
};

// ── cnn2 → n12: the archive: CNN pill + truth-social logo, a scanned field of neutral slots, the "to the second" ring (1:18:40 pm), the range rail.
export const Archive: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const scan = ((t - b.cnn2) / 1.3) % 1; const sxl = lerp(500, 1320, scan); const cab = rp(t, b.archive, 0.6, EIO);
  const RX = 1580, RY = 440; const se = back(t, b.sec - 0.05, 0.5); const step = Math.floor((t - b.sec) * 4) / 60;
  const bar = rp(t, b.from, b.to - b.from + 0.2, EIO);
  return <><Svg>
    <Pop x={760} y={220} t={t} at={b.cnn2 - 0.05}><Pill x={760} y={220 + drift(t, 0, 3)} s="CNN archive" size={48} /></Pop>
    {Array.from({ length: 140 }, (_, i) => { const x = 520 + (i % 20) * 40, y = 320 + Math.floor(i / 20) * 40; const e = rp(t, b.cnn2 + (i % 20) * 0.02, 0.3); const hot = t >= b.cnn2 ? Math.max(0, 1 - Math.abs(x - sxl) / 50) : 0;
      return <circle key={i} cx={x} cy={y} r={7 * e} fill={hot > 0 ? W(0.9 * hot) : "none"} stroke={W(0.4)} strokeWidth={1.2} strokeDasharray="3 3" />; })}
    {t >= b.cnn2 && <><line x1={sxl} x2={sxl} y1={290} y2={590} stroke={POS} strokeWidth={2.4} /><line x1={sxl} x2={sxl} y1={290} y2={590} stroke={POS} strokeOpacity={0.15} strokeWidth={14} /></>}
    {cab > 0 && <path d="M490,290 H1350 V600 H490 Z" fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={2} pathLength={1} strokeDasharray={`${cab} 1`} />}
    {cab > 0 && <Lb x={920} y={640} s="every post" size={32} c={W(0.75)} o={rp(t, b.every, 0.3)} />}
    {se > 0.001 && <g transform={`translate(${RX},${RY}) scale(${se}) translate(${-RX},${-RY})`}>
      <TickRing x={RX} y={RY} r={150} t={t} n={60} major={5} c={W(0.6)} spin={0} />
      <circle cx={RX} cy={RY} r={140} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeOpacity={0.6} strokeWidth={2} />
      <circle cx={RX + Math.sin(step * Math.PI * 2) * 128} cy={RY - Math.cos(step * Math.PI * 2) * 128} r={10} fill={GOLD} />
      <Big x={RX} y={RY + 16} s={SRC.apr9.pauseSec} size={48} />
    </g>}
    {t >= b.sec && <Rings x={RX} y={RY} t={t} at={b.sec} c={GOLD} R={300} n={2} />}
    <Pop x={RX} y={650} t={t} at={b.second - 0.05}><Pill x={RX} y={650} s="to the second" size={40} /></Pop>
    {/* range rail */}
    <Lb x={300} y={750} s={D.from} size={44} c="#fff" a="start" o={rp(t, b.range, 0.3)} />
    {t >= b.range && <circle cx={300} cy={800} r={10 * back(t, b.range, 0.4)} fill="#fff" />}
    <line x1={300} x2={lerp(300, 1620, bar)} y1={800} y2={800} stroke="#fff" strokeWidth={2.6} />
    {Array.from({ length: 22 }, (_, i) => { const x = lerp(300, 1620, i / 21); return x <= lerp(300, 1620, bar) + 1 ? <line key={i} x1={x} x2={x} y1={790} y2={810} stroke={W(0.5)} strokeWidth={1.4} /> : null; })}
    <Lb x={1620} y={750} s={D.to} size={44} c="#fff" a="end" o={rp(t, b.oct5, 0.3)} />
    {t >= b.oct5 && <circle cx={1620} cy={800} r={10 * back(t, b.oct5, 0.4)} fill="#fff" />}
    {bar >= 1 && <circle cx={lerp(300, 1620, ((t - b.to) * 0.5) % 1)} cy={800} r={7} fill={GOLD} />}
    {t >= b.y26 && <Pulse x={1620} y={800} t={t} at={b.y26} c="#fff" R={160} n={2} />}
  </Svg>
    <LogoAt slug="truth-social" t={t} at={b.truth - 0.1} x={1130} y={220} h={56} />
  </>;
};

// ── n12 → rec: ROLL 1.6 s "12,045" posts out of a growing phyllotaxis field; n19 "19 a day" (19 slots).
export const Count: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const land = b.n12 + 1.6; const v = Math.round(count(t, b.n12, 1.6, D.posts)); const up = rp(t, b.n19, 0.5, EIO);
  return <Svg>
    <Pill x={960} y={110} s={`${D.from} → ${D.to}`} size={32} o={0.8 * rp(t, 0, 0.3)} />
    <TickRing x={600} y={490} r={370} t={t} n={120} major={10} c={W(0.35)} spin={8} />
    <PhylloField x={600} y={490} R={340} n={1000} t={t} e={t < b.n12 ? 0.03 : lerp(0.03, 1, rp(t, b.n12, 1.6, EIO))} />
    {t >= b.n12 && <Rings x={600} y={490} t={t} at={b.n12} c="#fff" R={480} n={4} />}
    <Link x1={980} y1={490} x2={1080} y2={lerp(480, 340, up)} t={t} at={b.n12} d={0.4} c={W(0.5)} />
    <g opacity={rp(t, b.n12 - 0.05, 0.2)}><Big x={1400} y={lerp(560, 400, up)} s={v.toLocaleString("en-US")} size={lerp(200, 140, up)} /></g>
    {t >= land && <WHalo x={1400} y={lerp(490, 350, up)} w={lerp(640, 450, up)} h={lerp(210, 150, up)} t={t} at={land} c="#fff" />}
    <Lb x={1400} y={lerp(640, 460, up)} s="posts" size={48} c={W(0.9)} o={rp(t, b.posts, 0.3)} />
    <g opacity={rp(t, b.n19 - 0.05, 0.2)} transform={`translate(0,${lerp(80, 0, back(t, b.n19, 0.5))})`}>
      <Big x={1330} y={700} s={`${D.perDay}`} size={160} c={POS} a="end" />
      <Lb x={1360} y={690} s="a day" size={52} c="#fff" a="start" o={rp(t, b.day, 0.3)} />
    </g>
    <Slots t={t} n={D.perDay} cols={19} x={1100} y={790} cell={22} gap={11} lit={D.perDay} c={POS} e={rp(t, b.n19, 0.8)} />
    {t >= b.n19 && <Pulse x={1290} y={650} t={t} at={b.n19} c={POS} R={200} n={2} />}
  </Svg>;
};

// ── rec → n789: the record day: calendar MAR 10 → "Mar 10, 2025", 138 slots pop (pop_bubble_multi), "138" counts in.
export const Record: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const v = Math.round(count(t, b.n138, b.posts - b.n138, D.record)); const pe = rp(t, b.n138, 1.0, EIO); const shown = Math.ceil(pe * D.record);
  return <Svg>
    <Pill x={1125} y={150} s={`${D.perDay} a day`} size={36} o={0.7 * rp(t, 0, 0.3)} />
    <Pop x={420} y={420} t={t} at={b.rec}>
      <TickRing x={420} y={420} r={200} t={t} n={31} major={31} c={W(0.35)} spin={6} />
      <rect x={300} y={300} width={240} height={230} rx={20} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.2} />
      <rect x={300} y={300} width={240} height={62} rx={20} fill={W(0.12)} />
      <Lb x={420} y={346} s={t >= b.march ? "MAR" : "—"} size={36} c={C.peach} />
      <Big x={420} y={490} s={t >= b.tenth ? "10" : ""} size={120} />
    </Pop>
    {t >= b.march && <Rings x={420} y={420} t={t} at={b.march} c={C.peach} R={300} n={2} />}
    <Pop x={420} y={660} t={t} at={b.y25 - 0.05}><Pill x={420} y={660 + drift(t, 0, 3)} s={D.recordDay} size={44} /></Pop>
    <Link x1={560} y1={410} x2={760} y2={380} t={t} at={b.n138} d={0.35} c={W(0.6)} />
    <Slots t={t} n={D.record} cols={23} x={790} y={290} cell={22} gap={8} lit={shown} c="#fff" e={rp(t, b.rec + 0.2, 1.0)} />
    {[0, 1, 2, 3, 4, 5].map((k) => { const at = b.n138 + k * 0.16; const i = Math.min(shown, D.record) - 1; return t >= at && i >= 0 ? <Rings key={k} x={790 + ((k * 7) % 23) * 30} y={290 + (k % 6) * 30} t={t} at={at} c="#fff" R={70} n={1} /> : null; })}
    <g opacity={rp(t, b.n138 - 0.05, 0.2)}><Big x={1125} y={680} s={`${v}`} size={180} /></g>
    {t >= b.posts && <WHalo x={1125} y={620} w={400} h={180} t={t} at={b.posts} c="#fff" />}
    <Lb x={1125} y={760} s="posts in one day" size={44} c="#fff" o={rp(t, b.oneday, 0.3)} />
  </Svg>;
};

/** crescent moon glyph */
const Moon: React.FC<{ x: number; y: number; r: number; c?: string }> = ({ x, y, r, c = LILAC }) =>
  <path d={`M${x},${y - r} A${r},${r} 0 1 0 ${x},${y + r} A${r * 0.72},${r} 0 1 1 ${x},${y - r} Z`} fill="none" stroke={c} strokeWidth={3} />;

// ── n789 → joke: ROLL 1.4 s "789" with the 24 h dial lighting midnight → 6 am (LILAC) + moon. No histogram heights.
export const Night: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const DX = 600, DY = 480, R = 230; const v = Math.round(count(t, b.n789, 1.4, D.night)); const land = b.n789 + 1.4; const f = 0.25 * rp(t, b.n789, 1.4, EIO);
  return <Svg>
    <Pill x={960} y={110} s={`${D.posts.toLocaleString("en-US")} posts`} size={32} o={0.75 * rp(t, 0, 0.3)} />
    <TickRing x={DX} y={DY} r={R + 4} t={t} n={24} major={6} c={W(0.55)} spin={0} />
    <circle cx={DX} cy={DY} r={R} fill="rgba(4,9,13,0.5)" stroke={W(0.45)} strokeWidth={1.6} />
    {f > 0.002 && <><path d={arc(DX, DY, R - 16, 0, f)} fill="none" stroke={LILAC} strokeWidth={14} strokeLinecap="round" /><path d={arc(DX, DY, R - 16, 0, f)} fill="none" stroke={LILAC} strokeOpacity={0.18} strokeWidth={34} /></>}
    <line x1={DX} y1={DY} x2={DX + Math.sin(f * Math.PI * 2) * (R - 30)} y2={DY - Math.cos(f * Math.PI * 2) * (R - 30)} stroke="#fff" strokeWidth={3} strokeLinecap="round" />
    <g opacity={rp(t, 0.1, 0.4)}><Moon x={DX - 10} y={DY + 70} r={46} /></g>
    {t >= b.n789 && <Rings x={DX} y={DY} t={t} at={b.n789} c={LILAC} R={420} n={3} />}
    <Lb x={DX} y={DY - R - 34} s="midnight" size={34} c="#fff" o={rp(t, b.midnight, 0.3)} />
    <Lb x={DX + R + 34} y={DY + 12} s="6 am" size={34} c="#fff" a="start" o={rp(t, b.six, 0.3)} />
    <g opacity={rp(t, b.n789 - 0.05, 0.2)}><Big x={1380} y={560} s={`${v}`} size={200} c={LILAC} /></g>
    {t >= land && <WHalo x={1380} y={490} w={440} h={210} t={t} at={land} c={LILAC} />}
    <Pop x={1380} y={670} t={t} at={b.midnight - 0.05}><Pill x={1380} y={670} s="midnight – 6 am" size={44} /></Pop>
    <Link x1={1160} y1={500} x2={DX + R + 20} y2={DY - 60} t={t} at={b.eighty} d={0.4} c={LILAC} />
    {t >= b.am && <Pulse x={DX + R} y={DY} t={t} at={b.am} c={LILAC} R={140} n={2} />}
  </Svg>;
};

// ── joke · RECORD SCRATCH: a vinyl ring scratches back, "3 a.m." — one tiny white dot lands on a flat Nasdaq glyph and changes nothing. "?" closes the act.
export const Joke: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const sx = shake(t, b.joke, 20); const VX = 1560, VY = 280;
  const rot = t < b.joke ? t * 200 : t < b.joke + 0.35 ? b.joke * 200 - Math.sin(((t - b.joke) / 0.35) * Math.PI) * 140 : b.joke * 200 + (t - b.joke - 0.35) * 60;
  const fall = rp(t, b.three + 0.05, 0.55, EIO); const dy = lerp(330, 594, fall);
  return <><Svg><g transform={`translate(${sx},0)`}>
    <g transform={`rotate(${rot},${VX},${VY})`}>
      {[40, 70, 100, 130].map((r) => <circle key={r} cx={VX} cy={VY} r={r} fill="none" stroke={W(0.4)} strokeWidth={1.4} />)}
      <line x1={VX} y1={VY - 130} x2={VX} y2={VY - 40} stroke="#fff" strokeWidth={3} />
      <circle cx={VX} cy={VY} r={12} fill={C.peach} />
    </g>
    {t >= b.joke && t < b.joke + 0.4 && <path d={`M${VX - 200},${VY + 160} L${VX + 160},${VY - 150}`} stroke="#fff" strokeWidth={4} opacity={1 - (t - b.joke) / 0.4} />}
    {t >= b.joke && <Rings x={VX} y={VY} t={t} at={b.joke} c="#fff" R={300} n={3} />}
    {/* the flat Nasdaq glyph */}
    <line x1={380} x2={1700} y1={600} y2={600} stroke="#fff" strokeWidth={2.6} opacity={rp(t, 0, 0.4)} />
    <line x1={380 + ((t * 300) % 1320)} x2={380 + ((t * 300) % 1320) + 60} y1={600} y2={600} stroke={GOLD} strokeWidth={4} />
    <Pop x={960} y={300} t={t} at={b.three - 0.05}><Pill x={960} y={300} s="3 a.m." size={48} /></Pop>
    {t >= b.three && <circle cx={960} cy={dy} r={7} fill="#fff" />}
    {t >= b.three + 0.6 && <Pulse x={960} y={600} t={t} at={b.three + 0.6} c="#fff" R={40} n={2} />}
    <Lb x={960} y={660} s="me" size={30} c={W(0.7)} o={rp(t, b.three + 0.6, 0.3)} />
    {t >= b.nasdaq && <Pulse x={380} y={600} t={t} at={b.nasdaq} c={GOLD} R={120} n={2} />}
    <Pop x={960} y={760} t={t} at={b.never - 0.05}><Pill x={960} y={760} s="never noticed" size={48} /></Pop>
    <QMark t={t} x={1560} y={720} size={200} at={b.noticed} fs={false} />
  </g></Svg>
    <LogoAt slug="nasdaq" t={t} at={0.1} x={230} y={600} h={50} />
  </>;
};
