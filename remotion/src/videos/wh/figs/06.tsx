// WH v1 · 06_quarters — every quarter since mid 2024: an 8-sector ring (the top 100 of one quarter hops to the next, 8×), two arc gauges 44% vs ≈ 29%
// with the small mint gap, Kahneman's illusion of skill (a good run that turns into a ghost), −$763k per wallet next quarter, the skewed outcome
// (many small wins, few huge losses), the Cliff behind one of two identical "+$" numbers, the mid CTA (OpenHedge logo alone, one wallet's profit
// struck, then exits1 Top100 / Asym + "algorithmic rules", ta PlugItIn), and the whale's account vs the copier's own. Shapes ILLUSTRATIVE.
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, Cliff, W, rp, lerp, c01, rng, EIO, EZ, GOLD } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { GA, Pulse, arc, money } from "./04";
import { Strike } from "../../carry2/figs/05";

const Q = SRC.quarters;

// ── chk / take / look / eight · 8 sectors (one per quarter → next quarter) draw on "every quarter"; "mid 2024" pill; the top 100 (gold cluster) of one
// quarter appears on "top", moves to the next sector on "next", then hops around all 8 on "eight" ("8×").  b = [every, mid, top, next, eight]
export const Quarters8: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ev, mid, top, nx, eight] = b; const cx = 960, cy = 480, r = 300; const sec = (k: number) => [(k / 8) + 0.008, ((k + 1) / 8) - 0.008] as const;
  const hop = t < nx ? 0 : t < eight ? rp(t, nx, 0.7, EIO) : 1 + Math.min(7, (t - eight) / 0.15);
  const pos = (h: number) => { const a = ((h + 0.5) / 8) * Math.PI * 2 - Math.PI / 2; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as const; };
  const [px, py] = pos(hop % 8); const ce = rp(t, top, 0.5);
  return <Svg>
    {Array.from({ length: 8 }, (_, k) => { const e = rp(t, ev + k * ((mid - ev + 0.4) / 8), 0.35); const [a0, a1] = sec(k); const vis = hop >= k + 1 - 0.01 || (t >= eight && hop >= k);
      return e > 0 ? <g key={k}><Glow d={arc(cx, cy, r, a0, lerp(a0, a1, e))} c={vis ? GOLD : W(0.7)} sw={vis ? 3.4 : 2} e={1} />
        {Array.from({ length: 7 }, (_, j) => { const a = lerp(a0, a1, j / 6) * Math.PI * 2 - Math.PI / 2; return <line key={j} x1={cx + Math.cos(a) * (r + 14)} y1={cy + Math.sin(a) * (r + 14)} x2={cx + Math.cos(a) * (r + (j % 3 === 0 ? 34 : 22))} y2={cy + Math.sin(a) * (r + (j % 3 === 0 ? 34 : 22))} stroke={W(0.4)} opacity={e} />; })}
      </g> : null; })}
    <TickRing x={cx} y={cy} r={r - 40} t={t} n={96} major={12} c={W(0.3)} o={0.6} e={rp(t, ev, 1.2)} spin={3} />
    <g opacity={rp(t, mid, 0.4)}><Pill x={cx - 330} y={cy - 330} s="mid 2024" bg={C.peach} size={30} /></g>
    {/* chords between consecutive quarters */}
    {t >= nx && Array.from({ length: Math.min(8, Math.floor(hop)) }, (_, k) => { const [x0, y0] = pos(k), [x1, y1] = pos(k + 1); return <line key={k} x1={x0} y1={y0} x2={x1} y2={y1} stroke={GOLD} strokeOpacity={0.35} strokeWidth={1.5} strokeDasharray="3 6" />; })}
    {ce > 0 && <g transform={`translate(${px},${py})`} opacity={ce}>
      {Array.from({ length: 100 }, (_, i) => { const rr = 4.6 * Math.sqrt(i + 0.5), a = i * GA; return <circle key={i} cx={Math.cos(a) * rr} cy={Math.sin(a) * rr} r={2.4} fill={GOLD} />; })}
    </g>}
    <g opacity={ce * (1 - rp(t, eight, 0.3))}><Lb x={cx} y={cy + 12} s="top 100" size={40} c={GOLD} /></g>
    <g opacity={rp(t, nx, 0.4) * (1 - rp(t, eight, 0.3))}><Lb x={cx} y={cy + 64} s="→ next quarter" size={30} c="#fff" /></g>
    {t >= eight && <Big x={cx} y={cy + 50} s={`${Q.times}×`} size={150} c={GOLD} o={rp(t, eight, 0.3)} />}
    <Pulse x={cx} y={cy} t={t} at={eight} c={GOLD} R={380} n={2} />
  </Svg>;
};

// ── more / p44 / p29 / some · two arc gauges (stay profitable next quarter): top 100 → 44% (gold, lands on "forty-four"), average wallet → ≈ 29% (white,
// lands on "twenty-nine"); the gap between them glows mint on "little".  b = [likely, profitable, c44, c29, average, little]
export const Pair: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [lik, prof, c44, c29, avg, lit] = b; const cx = 680, cy = 470; const g = rp(t, 0, 0.8, EIO);
  const p44 = count(t, c44 - 0.1, 0.5, Q.topPct); const p29 = count(t, c29 - 0.1, 0.5, Q.avgPct); const gap = rp(t, lit, 0.6, EIO);
  return <Svg>
    {[320, 230].map((r, k) => <g key={r} opacity={g}><circle cx={cx} cy={cy} r={r} fill="none" stroke={W(0.16)} strokeWidth={10} />
      {Array.from({ length: 21 }, (_, i) => { const a = (i / 20) * Math.PI * 2 - Math.PI / 2; return <line key={i} x1={cx + Math.cos(a) * (r + 10)} y1={cy + Math.sin(a) * (r + 10)} x2={cx + Math.cos(a) * (r + (i % 5 === 0 ? 26 : 16))} y2={cy + Math.sin(a) * (r + (i % 5 === 0 ? 26 : 16))} stroke={W(0.35)} />; })}</g>)}
    {t >= c44 - 0.1 && <Glow d={arc(cx, cy, 320, 0, p44 / 100)} c={GOLD} sw={8} e={1} />}
    {t >= c29 - 0.1 && <Glow d={arc(cx, cy, 230, 0, p29 / 100)} c="#fff" sw={8} e={1} />}
    {gap > 0 && <><Glow d={arc(cx, cy, 275, Q.avgPct / 100, Q.avgPct / 100 + (Q.topPct - Q.avgPct) / 100 * gap)} c={POS} sw={5} e={1} />
      {[Q.avgPct, Q.topPct].map((p) => { const a = (p / 100) * Math.PI * 2 - Math.PI / 2; return <line key={p} x1={cx + Math.cos(a) * 215} y1={cy + Math.sin(a) * 215} x2={cx + Math.cos(a) * 335} y2={cy + Math.sin(a) * 335} stroke={POS} strokeWidth={2} opacity={gap} />; })}</>}
    <Pulse x={cx + 270} y={cy + 30} t={t} at={lit} c={POS} R={160} n={2} />
    <g opacity={rp(t, lik, 0.4)}><Lb x={cx} y={cy - 6} s="stay profitable" size={32} c="#fff" /></g>
    <g opacity={rp(t, prof, 0.4)}><Lb x={cx} y={cy + 40} s="next quarter" size={28} c={W(0.7)} /></g>
    {t >= c44 - 0.1 && <g><Big x={1400} y={400} s={`${Math.round(p44)}%`} size={150} c={GOLD} /><Lb x={1400} y={460} s="top 100" size={32} c="#fff" /></g>}
    {t >= c29 - 0.1 && <g><Big x={1400} y={680} s={`≈ ${Math.round(p29)}%`} size={130} /><Lb x={1400} y={740} s="average wallet" size={32} c="#fff" o={rp(t, avg - 0.2, 0.4)} /></g>}
    <g opacity={gap}><Pill x={cx} y={cy + 400} s="a little something" bg={POS} size={30} /></g>
  </Svg>;
};

// ── kahn · overlay next to the PersonHero: a good run (rising mint dots) on "good", "illusion of skill" on "illusion", the run turns into a dashed ghost on "skill".
// b = [good, illusion, skill]
export const IllusionRun: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [good, ill, sk] = b; const e = rp(t, good, 0.7, EIO); const gh = rp(t, sk, 0.6);
  const pts = Array.from({ length: 7 }, (_, i) => [1120 + i * 80, 690 - i * 22 - Math.sin(i * 1.3) * 10] as const);
  return <Svg>
    {e > 0 && <g opacity={1 - 0.55 * gh}>
      {dr(path(pts), e, POS, 2.6, { strokeDasharray: gh > 0 ? "6 8" : undefined })}
      {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill={gh > 0.5 ? "none" : POS} stroke={POS} strokeWidth={2} opacity={c01(e * 7 - i)} />)}
      <Lb x={1120} y={760} s="good run" size={28} c={POS} a="start" />
    </g>}
    <g opacity={rp(t, ill, 0.4)} transform={`translate(0,${(1 - rp(t, ill, 0.4)) * 16})`}><Pill x={1400} y={830} s="illusion of skill" size={34} /></g>
  </Svg>;
};

// ── cost / avg / m763 · next quarter for the top 100: 100 dots on the zero strip ("top"), they spread on "lost": most a little up (mint), a few far down
// (coral); the mean line sinks below zero; −$763k lands after "sixty-three", "per wallet".  b = [costs, avg, top, lost, m763, land, per]
const SPREAD = (() => { const R = rng(763); return Array.from({ length: 100 }, (_, i) => { const big = i % 11 === 3 || i % 17 === 8; return big ? 140 + R() * 220 : -(12 + R() * 60); }); })();
export const Cost763: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [costs, avg, top, lost, m763, land, per] = b; const X0 = 220, X1 = 1180, Y = 430; const ax = rp(t, 0, 0.7, EIO); const sp = rp(t, lost, 0.9, EIO);
  const v = count(t, m763, land - m763, Q.nextQK); const mean = rp(t, m763, 0.8, EIO); const cs = rp(t, costs, 0.4) * (1 - rp(t, top, 0.4));
  return <Svg>
    <line x1={X0 - 30} x2={lerp(X0, X1 + 30, ax)} y1={Y} y2={Y} stroke={W(0.55)} strokeWidth={1.5} />
    <Lb x={X0 - 50} y={Y + 10} s="0" size={30} c={W(0.7)} a="end" o={ax} />
    {cs > 0 && <g opacity={cs}><circle cx={(X0 + X1) / 2} cy={Y} r={90} fill="none" stroke={NEG} strokeWidth={2.6} /><TickRing x={(X0 + X1) / 2} y={Y} r={110} t={t} n={40} major={5} c={NEG} o={0.8} spin={20} />
      <Big x={(X0 + X1) / 2} y={Y + 36} s="$" size={100} c={NEG} /></g>}
    <g opacity={rp(t, avg, 0.4)}><Pill x={(X0 + X1) / 2} y={140} s="next quarter" size={30} /></g>
    {SPREAD.map((d, i) => { const e = rp(t, top + (i % 20) * 0.02, 0.3); const x = lerp(X0, X1, (i + 0.5) / 100); const y = Y + d * sp; const col = sp < 0.3 ? GOLD : d > 0 ? NEG : POS;
      return e > 0 ? <g key={i} opacity={e}>{sp > 0 && <line x1={x} x2={x} y1={Y} y2={y} stroke={col} strokeOpacity={0.35} strokeWidth={1.4} />}<circle cx={x} cy={y} r={d > 0 && sp > 0.3 ? 6 : 4.5} fill={col} /></g> : null; })}
    {mean > 0 && <><line x1={X0} x2={lerp(X0, X1, mean)} y1={Y + 46} y2={Y + 46} stroke={NEG} strokeWidth={2.6} strokeDasharray="10 7" />
      <Lb x={X1 + 20} y={Y + 56} s="average" size={28} c={NEG} a="start" o={mean} /></>}
    {t >= m763 - 0.05 && <g><Big x={1540} y={470} s={money(v, "k")} size={130} c={NEG} />
      <Lb x={1540} y={535} s="per wallet" size={34} c="#fff" o={rp(t, per, 0.4)} /></g>}
    <Pulse x={1540} y={430} t={t} at={land} c={NEG} R={260} n={2} />
  </Svg>;
};

// ── big · the skewed outcome: many small mint wins piled just right of 0, a few huge coral losses far out on the left (grow on "lose … big").
// b = [ones, lose, big]
const WINS = Array.from({ length: 14 }, (_, i) => 380 * Math.exp(-Math.pow((i - 2.5) / 3.6, 2)));
const LOSS = [[1020, 70], [860, 46], [640, 60], [420, 38], [250, 52]] as const;
export const Skew: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ones, lose, big] = b; const Y = 660, Z = 1160; const w = rp(t, ones, 0.6, EZ); const l = rp(t, lose, Math.max(0.4, big - lose + 0.3), EIO);
  return <Svg>
    <line x1={200} x2={1720} y1={Y} y2={Y} stroke={W(0.55)} strokeWidth={1.5} />
    <line x1={Z} x2={Z} y1={Y} y2={Y + 18} stroke="#fff" strokeWidth={2} /><Lb x={Z} y={Y + 56} s="$0" size={30} c="#fff" />
    {WINS.map((h, i) => <rect key={i} x={Z + 10 + i * 30} y={Y - h * w} width={22} height={h * w} fill={POS} fillOpacity={0.18} stroke={POS} strokeWidth={2} />)}
    {LOSS.map(([x, h], i) => { const e = c01(l * LOSS.length - i); return e > 0 ? <g key={i} opacity={e}>
      <line x1={Z} x2={lerp(Z, x, e)} y1={Y + 90 + i * 6} y2={Y + 90 + i * 6} stroke={NEG} strokeOpacity={0.25} strokeDasharray="2 6" />
      <rect x={x - 11} y={Y - h} width={22} height={h} fill={NEG} fillOpacity={0.2} stroke={NEG} strokeWidth={2.2} /><circle cx={x} cy={Y - h - 18} r={7} fill={NEG} /></g> : null; })}
    <Pulse x={LOSS[4][0]} y={Y - 70} t={t} at={big} c={NEG} R={200} n={2} />
    <g opacity={w}><Lb x={Z + 210} y={Y - 410} s="many small wins" size={32} c={POS} /></g>
    <g opacity={rp(t, big, 0.4)}><Lb x={640} y={Y - 160} s="few huge losses" size={32} c={NEG} /></g>
  </Svg>;
};

// ── bridge / all · winners repeating a little (a mint dot looping a small orbit) dims on "problem"; the Cliff (the villain) draws on "few losers"
// and falls on "everything".  b = [repeat, problem, all, everything]
export const FewLosers: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [rep, prob, all, every] = b; const cx = 420, cy = 460; const e = rp(t, rep, 0.5); const dim = rp(t, prob, 0.5); const a = t * 2.4;
  return <Svg>
    <g opacity={e * (1 - 0.6 * dim)}>
      <circle cx={cx} cy={cy} r={110} fill="none" stroke={POS} strokeOpacity={0.5} strokeWidth={2} />
      <circle cx={cx} cy={cy} r={130} fill="none" stroke={POS} strokeOpacity={0.2} strokeDasharray="2 7" />
      {[0, 1, 2, 3].map((k) => { const aa = a - k * 0.25; return <circle key={k} cx={cx + Math.cos(aa) * 110} cy={cy + Math.sin(aa) * 110} r={10 - k * 2} fill={POS} opacity={1 - k * 0.22} />; })}
      <Lb x={cx} y={cy + 12} s="↻" size={70} c={POS} />
      <Lb x={cx} y={cy + 200} s="winners repeat" size={32} c={POS} />
    </g>
    <Cliff x={1210} y={430} w={860} h={480} t={t} e={rp(t, all, 1.2, EIO)} fall={every} seed={6} />
    <g opacity={rp(t, every + 0.6, 0.4)}><Lb x={1430} y={720} s="lose everything" size={32} c={NEG} /></g>
  </Svg>;
};

// ── tell · two identical "+$" profits (no digits); "=" on "number"; under them a calm line and a Cliff that falls on "looking", "?" between.
// b = [profit, number, which, looking]
export const SameNumber: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [prof, num, which, look] = b; const xs = [600, 1320]; const e = rp(t, 0, 0.5); const ln = rp(t, which, 0.8, EIO);
  const calm = Array.from({ length: 61 }, (_, i) => [lerp(380, 820, i / 60), 720 - i * 2.6 - Math.sin(i * 0.5) * 8] as const);
  return <Svg>
    {xs.map((x, k) => <g key={k} opacity={e}>
      <TickRing x={x} y={270} r={120} t={t} n={60} major={5} c={POS} o={0.55} spin={k ? -6 : 6} />
      <Big x={x} y={318} s="+$" size={140} c={POS} />
      <g opacity={rp(t, prof, 0.4)}><Lb x={x} y={440} s="profit" size={30} c="#fff" /></g>
    </g>)}
    <g opacity={rp(t, num, 0.3)}><Big x={960} y={310} s="=" size={130} /></g>
    {ln > 0 && <Glow d={path(calm)} c={POS} sw={2.6} e={ln} />}
    <Cliff x={1320} y={620} w={460} h={260} t={t} e={ln} fall={look} seed={9} />
    <QMark t={t} at={look} x={960} y={620} size={140} fs={false} />
  </Svg>;
};

// ── oh · OpenHedge (logo drawn by the act, alone): an agent orbit around the logo on "agent", "founder" pill on "founded", one wallet's profit curve
// appears on "doesn't" and is struck on "copy".  b = [agent, founded, doesnt, copy]
export const OHAgent: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ag, fd, dn, cp] = b; const e = rp(t, ag, 0.8, EIO); const w = rp(t, dn, 0.6, EIO);
  const curve = Array.from({ length: 41 }, (_, i) => [lerp(800, 1140, i / 40), 760 - Math.pow(i / 40, 1.6) * 120 + Math.sin(i * 0.9) * 6] as const);
  return <Svg>
    <g opacity={e}>
      <ellipse cx={960} cy={300} rx={300 * e} ry={120 * e} fill="none" stroke={W(0.3)} strokeDasharray="2 8" />
      {Array.from({ length: 36 }, (_, i) => { const a = (i / 36) * Math.PI * 2 + t * 0.25; return <circle key={i} cx={960 + Math.cos(a) * 300 * e} cy={300 + Math.sin(a) * 120 * e} r={i % 9 === 0 ? 5 : 2} fill={i % 9 === 0 ? C.peach : W(0.5)} />; })}
    </g>
    <g opacity={rp(t, fd, 0.4)}><Pill x={960} y={480} s="founder" size={30} /></g>
    {w > 0 && <g opacity={w}>
      <circle cx={790} cy={760} r={12} fill="none" stroke="#fff" strokeWidth={2.4} />
      {dr(path(curve), w, POS, 2.6)}
      <Lb x={1160} y={640} s="+$" size={44} c={POS} a="start" />
      <Lb x={960} y={830} s="1 wallet's profit" size={28} c="#fff" />
    </g>}
    <Strike t={t} at={cp} x={970} y={720} s={110} />
  </Svg>;
};

// ── filt / asym overlay · "algorithmic rules" pill on "algorithmic" + a small rule lattice.  b = [algorithmic]
export const Rules: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [alg] = b; const e = rp(t, alg, 0.5);
  return <Svg>
    <g opacity={e}>{Array.from({ length: 3 }, (_, r) => Array.from({ length: 9 }, (_, k) => { const x = 330 + k * 45, y = 730 + r * 34;
      return <g key={`${r}-${k}`}>{k < 8 && <line x1={x} x2={x + 45} y1={y} y2={y} stroke={W(0.3)} />}{r < 2 && <line x1={x} x2={x} y1={y} y2={y + 34} stroke={W(0.3)} />}
        <circle cx={x} cy={y} r={3.2} fill={(r * 9 + k) % 4 === 0 && rp(t, alg + 0.2 + k * 0.05, 0.2) > 0.5 ? POS : W(0.6)} /></g>; }))}</g>
    <Pill x={510} y={660} s="algorithmic rules" bg={POS} size={32} o={e} />
  </Svg>;
};

// ── own / his · the whale's account (white ring, a big curve inside) vs the copier's own (mint ring); the whale dims on "account", the copier
// pulses on "his own", "?" on "He".  b = [copy, whales, he, his]
export const TwoAccounts: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [cp, wh, he, his] = b; const wE = rp(t, 0, 0.6); const dim = rp(t, wh + 0.4, 0.6); const cE = rp(t, cp, 0.6, EZ); const hs = rp(t, his, 0.5);
  const wc = Array.from({ length: 41 }, (_, i) => [lerp(-150, 150, i / 40), 60 - i * 3 + Math.sin(i * 0.55) * 34] as const);
  const cc = Array.from({ length: 41 }, (_, i) => [lerp(-110, 110, i / 40), 30 - i * 1.6 + Math.sin(i * 0.55) * 24] as const);
  return <Svg>
    <g transform="translate(620,470)" opacity={wE * (1 - 0.6 * dim)}>
      <circle r={240} fill="none" stroke="#fff" strokeWidth={2.4} /><TickRing x={0} y={0} r={262} t={t} n={72} major={6} c={W(0.5)} o={0.7} />
      <Glow d={path(wc)} c="#fff" sw={2.4} e={rp(t, 0.1, 0.8)} />
      <Lb x={0} y={320} s="whale's account" size={32} c="#fff" />
    </g>
    <Pulse x={620} y={470} t={t} at={wh} c={W(0.8)} R={300} n={2} />
    <g transform={`translate(1330,470) scale(${0.9 + 0.1 * cE + 0.08 * hs})`} opacity={cE}>
      <circle r={180} fill="none" stroke={POS} strokeWidth={hs > 0 ? 3.4 : 2.4} /><TickRing x={0} y={0} r={200} t={t} n={60} major={5} c={POS} o={0.7} spin={-6} />
      <Glow d={path(cc)} c={POS} sw={2.4} e={rp(t, cp + 0.2, 0.8)} />
      <Lb x={0} y={262} s={hs > 0 ? "his own" : "copier"} size={32} c={POS} />
    </g>
    <Pulse x={1330} y={470} t={t} at={his} c={POS} R={260} n={3} />
    <QMark t={t} at={he} x={975} y={170} size={130} fs={false} />
  </Svg>;
};
