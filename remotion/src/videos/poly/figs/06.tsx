// POLY v1 · 06_random — the twist: the same copy test on 1,000 random wallets (+1.5 %) vs the winners (+1.2 %) = no difference; the edge is real but
// doesn't survive the trip (DelayClock gate) to your account; following good traders ≠ the problem, mirroring one wallet click by click a minute late is;
// mid CTA (OpenHedge logo ALONE: agent, 100 abstract dots = top 100 hedge funds → filter → asymmetric → plug; no delay / no "+$" in those frames);
// where does the edge go? two suspects. Printed numbers: SRC.random (1,000), SRC.random1m (+1.5 %), SRC.copy1m (+1.2 %), 1 min. No CSS/SVG filters.
import React from "react";
import { Svg, Lb, Big, Pill, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, POS, NEG, C, LILAC, SRC, Pulse, Link, DelayClock, WalletLattice, GA, Strike, fmtN } from "../motifs";
import { QMark } from "../story";
import { XStrike, Check } from "../../exits1/figs/10";

const br = (t: number, k = 0, a = 0.035) => 1 + a * Math.sin(t * 2.2 + k);
const pct = (v: number) => `+${v.toFixed(1)}%`;

/** random picks over a WalletLattice layout (layout only, a drawing count — never labelled as the real count). */
const Picks: React.FC<{ t: number; x: number; y: number; cols: number; rows: number; step: number; n: number; shown: number; c?: string; seed?: number }> = ({ t, x, y, cols, rows, step, n, shown, c = "#fff", seed = 1000 }) => {
  const R = rng(seed); const ids = Array.from({ length: n }, () => Math.floor(R() * cols * rows));
  return <g>{ids.slice(0, Math.round(shown * n)).map((id, k) => { const cx = x + (id % cols - (cols - 1) / 2) * step, cy = y + (Math.floor(id / cols) - (rows - 1) / 2) * step;
    return <g key={k}><circle cx={cx} cy={cy} r={7 + 1.2 * Math.sin(t * 3 + k)} fill="none" stroke={c} strokeWidth={1.8} /><circle cx={cx} cy={cy} r={3.4} fill={c} /></g>; })}</g>;
};

// ── rand / k1000 (data) · "same test" DelayClock (+1 min) Links into the lattice; random picks light up while "1,000" counts from the cue to "thousand".
// b = [k1000 cue, thousand, random]
export const RandomK: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [k, th, rnd] = b; const land = Math.max(0.4, th + 0.35 - k); const n = Math.round(count(t, k, land, SRC.random)); const lx = 1180, ly = 450;
  return <Svg>
    <DelayClock x={330} y={430} r={170} t={t} lag={1 / 60} at={0.1} d={0.6} label="+1 min" />
    <Pill x={330} y={190} s="same test" size={32} o={rp(t, 0, 0.4)} />
    <WalletLattice t={t} x={lx} y={ly} cols={40} rows={20} step={20} o={rp(t, 0.1, 0.6)} />
    <Link x1={530} y1={430} x2={lx - 410} y2={ly} t={t} at={k} d={0.5} c={W(0.75)} />
    <Picks t={t} x={lx} y={ly} cols={40} rows={20} step={20} n={70} shown={n / SRC.random} />
    <g opacity={rp(t, k - 0.1, 0.3)}><Big x={lx} y={820} s={fmtN(n)} size={120} c={t >= k + land ? "#fff" : W(0.85)} /></g>
    <g opacity={rp(t, rnd, 0.4)}><Lb x={lx} y={220} s="random wallets" size={36} c="#fff" /></g>
    <Pulse x={lx} y={ly} t={t} at={k + land} c={W(0.7)} R={420} n={2} />
  </Svg>;
};

// ── notw / rpeople / most · the population lattice: the gold top (struck "winners"), random picks ("random people"), most dots turn coral on "lose".
// b = [winners, random, lose]
export const NotWinners: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [wn, rnd, lose] = b; const lx = 960, ly = 420; const eL = rp(t, lose - 0.3, 0.8, EIO);
  return <Svg>
    <WalletLattice t={t} x={lx} y={ly} cols={56} rows={20} step={22} top={0.01} lost={0.666} e={eL} />
    <g opacity={rp(t, wn - 0.2, 0.4)}><Pill x={520} y={760} s="the winners" bg={GOLD} size={36} /></g>
    <Strike x={520} y={760} w={260} t={t} at={wn + 0.15} />
    <g opacity={rp(t, rnd, 0.4)}><Picks t={t} x={lx} y={ly} cols={56} rows={20} step={22} n={70} shown={rp(t, rnd, 0.7)} /><Pill x={1400} y={760} s="random people" size={36} /></g>
    <g opacity={eL}><Pill x={960} y={850} s="most lose" bg={NEG} size={36} /></g>
  </Svg>;
};

/** thin gear glyph (bot). */
const Gear: React.FC<{ x: number; y: number; r: number; t: number; c?: string }> = ({ x, y, r, t, c = W(0.9) }) => <g transform={`translate(${x},${y}) rotate(${t * 40})`}>
  <circle r={r} fill="none" stroke={c} strokeWidth={2.4} /><circle r={r * 0.38} fill="none" stroke={c} strokeWidth={2} />
  {Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * Math.PI * 2; return <line key={k} x1={Math.cos(a) * r} y1={Math.sin(a) * r} x2={Math.cos(a) * (r + 18)} y2={Math.sin(a) * (r + 18)} stroke={c} strokeWidth={7} strokeLinecap="round" />; })}
</g>;

// ── bots / vibe · the lattice dims; one dot Links out to a ticking gear ("bots"), one to a sine squiggle ("vibes").  b = [bots, least, vibes]
export const BotsVibes: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bt, ls, vb] = b; const eB = rp(t, bt - 0.3, 0.5), eV = rp(t, ls, 0.5); const gx = 560, vx = 1360, y = 420;
  const sine = Array.from({ length: 81 }, (_, i) => { const u = i / 80; return [vx - 150 + u * 300, y + Math.sin(u * Math.PI * 4 + t * 3) * 40 * Math.sin(u * Math.PI)] as const; });
  return <Svg>
    <WalletLattice t={t} x={960} y={760} cols={70} rows={6} step={22} o={0.4} />
    <Link x1={900} y1={700} x2={gx + 60} y2={y + 110} t={t} at={bt - 0.3} d={0.5} c={W(0.6)} bend={-0.1} />
    <Link x1={1020} y1={700} x2={vx - 60} y2={y + 110} t={t} at={ls} d={0.5} c={LILAC} bend={0.1} />
    <g opacity={eB}><Gear x={gx} y={y} r={70} t={t} /><TickRing x={gx} y={y} r={150} t={t} n={60} major={5} c={W(0.45)} spin={-6} /><Pill x={gx} y={y - 210} s="bots" size={40} /></g>
    <g opacity={eV}>
      <circle cx={vx} cy={y} r={150} fill="none" stroke={LILAC} strokeOpacity={0.6} strokeWidth={1.6} strokeDasharray="3 7" />
      <Glow d={path(sine)} c={LILAC} sw={3} e={rp(t, ls, 0.8)} />
      <Lb x={vx} y={y - 210} s="≥ 1" size={44} c={LILAC} />
    </g>
    <g opacity={rp(t, vb - 0.2, 0.4)}><Pill x={vx} y={y + 220} s="vibes" bg={LILAC} size={40} /></g>
    <Pulse x={vx} y={y} t={t} at={vb} c={LILAC} R={220} n={2} />
  </Svg>;
};

// shared to-scale bars: 1 % = 260 px.
const BB = 760, SC = 260;
const Bar: React.FC<{ t: number; x: number; v: number; at: number; d: number; c: string; lab: string; sub: string }> = ({ t, x, v, at, d, c, lab, sub }) => {
  const e = rp(t, at, d, EIO); const hh = v * SC * e; const vv = count(t, at, d, v);
  return <g opacity={c01(e * 4)}>
    <rect x={x - 80} y={BB - hh} width={160} height={Math.max(1, hh)} fill={c} fillOpacity={0.14} stroke={c} strokeWidth={2.2} />
    <line x1={x - 80} x2={x + 80} y1={BB - hh} y2={BB - hh} stroke={c} strokeWidth={3.4} />
    <Lb x={x} y={BB - hh - 34} s={pct(vv)} size={72} c={c} w={400} />
    <Lb x={x} y={BB + 52} s={lab} size={34} c="#fff" />
    <Lb x={x} y={BB + 92} s={sub} size={28} c={W(0.6)} />
  </g>;
};

// ── p15 (ding) · the random bar grows ON the cue, "+1.5%" lands on "five"; the winners' "+1.2%" grows on "same"; Link + "≈" + "no difference".
// b = [minute, five, same, winners, no, difference]
export const P15: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [mn, fv, sm, wn, no, df] = b; const rx = 1220, wx = 820; const eq = rp(t, no, 0.4);
  return <Svg>
    <DelayClock x={330} y={400} r={140} t={t} lag={1 / 60} at={mn - 0.2} d={0.5} label="+1 min" e={rp(t, 0, 0.4)} o={0.85} />
    <line x1={620} x2={1420} y1={BB} y2={BB} stroke={W(0.6)} strokeWidth={1.5} />
    <Bar t={t} x={rx} v={SRC.random1m} at={0} d={Math.max(0.4, fv + 0.3)} c={LILAC} lab={`${fmtN(SRC.random)} random`} sub="1 min late" />
    <Bar t={t} x={wx} v={SRC.copy1m} at={sm} d={Math.max(0.4, wn - sm + 0.2)} c={POS} lab="the winners" sub="1 min late" />
    <Pulse x={rx} y={BB - SRC.random1m * SC} t={t} at={fv + 0.3} c={LILAC} R={200} n={2} />
    <Link x1={wx + 90} y1={BB - SRC.copy1m * SC - 120} x2={rx - 90} y2={BB - SRC.random1m * SC - 120} t={t} at={no} d={0.4} c="#fff" bend={-0.15} />
    {eq > 0 && <g opacity={eq} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round">
      <path d="M975,162 Q997,140 1020,162 T1065,162" /><path d="M975,192 Q997,170 1020,192 T1065,192" />
    </g>}
    <g opacity={rp(t, df, 0.4)}><Pill x={1640} y={420} s="no difference" size={38} /></g>
  </Svg>;
};

/** labelled node ring. */
const Node: React.FC<{ x: number; y: number; r: number; t: number; c: string; e?: number; k?: number }> = ({ x, y, r, t, c, e = 1, k = 0 }) =>
  <g opacity={e} transform={`translate(${x},${y}) scale(${br(t, k)})`}><circle r={r} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={2.6} /><circle r={r + 10} fill="none" stroke={c} strokeOpacity={0.15} strokeWidth={10} /><circle r={r * 0.22} fill={c} /></g>;

// ── sum / but / stranger · winners (gold, ✓ real) and a random stranger both Link into "you" with the same small edge (+1.2 % / +1.5 %).
// b = [real, copying, nothing, stranger, too]
export const Nothing: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [rl, cp, nt, st, too] = b; const wx = 420, wy = 290, sx = 420, sy = 650, ux = 1480, uy = 470;
  return <Svg>
    <Node x={wx} y={wy} r={70} t={t} c={GOLD} e={rp(t, 0, 0.4)} />
    <TickRing x={wx} y={wy} r={110} t={t} n={48} major={4} c={GOLD} o={0.6} />
    <Lb x={wx} y={wy - 150} s="the winners" size={34} c={GOLD} o={rp(t, 0, 0.4)} />
    <Check e={rp(t, rl, 0.4, EZ)} x={wx + 90} y={wy - 70} r={30} />
    <g opacity={rp(t, rl, 0.4)}><Lb x={wx + 140} y={wy - 60} s="real" size={34} c={POS} a="start" /></g>
    <Node x={ux} y={uy} r={90} t={t} c={W(0.9)} e={0.35 + 0.65 * rp(t, cp - 0.3, 0.4)} k={2} />
    <g opacity={0.35 + 0.65 * rp(t, cp - 0.3, 0.4)}><Lb x={ux} y={uy + 160} s="you" size={40} c="#fff" /></g>
    <Link x1={wx + 90} y1={wy + 20} x2={ux - 110} y2={uy - 40} t={t} at={cp} d={0.6} c={POS} bend={0.05} />
    <g opacity={rp(t, cp + 0.4, 0.4)}><Lb x={950} y={340} s={pct(SRC.copy1m)} size={56} c={POS} /></g>
    <g opacity={rp(t, nt, 0.4)}><Pill x={960} y={480} s="nothing extra" bg={NEG} size={34} /></g>
    <Node x={sx} y={sy} r={60} t={t} c={LILAC} e={0.35 + 0.65 * rp(t, st - 0.5, 0.4)} k={4} />
    <g opacity={0.35 + 0.65 * rp(t, st - 0.5, 0.4)}><Lb x={sx} y={sy + 120} s="random stranger" size={34} c={LILAC} /></g>
    <Link x1={sx + 80} y1={sy - 20} x2={ux - 110} y2={uy + 40} t={t} at={st} d={0.6} c={LILAC} bend={-0.05} />
    <g opacity={rp(t, st + 0.4, 0.4)}><Lb x={950} y={660} s={pct(SRC.random1m)} size={56} c={LILAC} /></g>
    <Pulse x={ux} y={uy} t={t} at={too} c={W(0.8)} R={220} n={2} />
  </Svg>;
};

// ── exists / trip · the mint edge (✓ exists) travels along a Link toward "your account"; at the DelayClock gate (+1 min) the packets turn coral and fade.
// b = [exists, trip, account]
export const Trip: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ex, tr, ac] = b; const ex0 = 300, gx = 960, ax = 1620, y = 450; const eA = rp(t, ac - 0.3, 0.5); const flow = rp(t, tr - 0.6, 0.6);
  return <Svg>
    <Node x={ex0} y={y} r={80} t={t} c={POS} e={rp(t, 0, 0.4)} />
    <g opacity={rp(t, ex - 0.1, 0.4)}><Pill x={ex0} y={y + 160} s="the edge" bg={POS} size={36} /></g>
    <Check e={rp(t, ex, 0.4, EZ)} x={ex0 + 80} y={y - 90} r={30} />
    <line x1={ex0 + 100} x2={gx - 200} y1={y} y2={y} stroke={POS} strokeWidth={2} strokeOpacity={0.7} />
    <line x1={gx + 200} x2={ax - 110} y1={y} y2={y} stroke={NEG} strokeWidth={1.6} strokeOpacity={0.45} strokeDasharray="4 8" />
    <DelayClock x={gx} y={y} r={180} t={t} lag={1 / 60} at={0.2} d={0.6} label="+1 min" />
    {flow > 0 && Array.from({ length: 7 }, (_, k) => { const u = ((t * 0.32 + k / 7) % 1); const x = lerp(ex0 + 100, ax - 110, u); const past = x > gx + 200;
      const fade = past ? 1 - c01((x - gx - 200) / (ax - 110 - gx - 200)) : 1; const inGate = x > gx - 200 && x < gx + 200;
      return inGate ? null : <circle key={k} cx={x} cy={y} r={past ? 6 * fade + 1 : 7} fill={past ? NEG : POS} opacity={flow * fade} />; })}
    <g opacity={eA}><circle cx={ax} cy={y} r={95} fill="none" stroke={W(0.7)} strokeWidth={2.4} strokeDasharray="6 8" />
      <circle cx={ax} cy={y} r={20} fill="none" stroke={W(0.5)} strokeWidth={1.6} /><Pill x={ax} y={y + 160} s="your account" size={34} /></g>
    <g opacity={rp(t, tr, 0.4)}><Lb x={(gx + 200 + ax - 110) / 2} y={y - 40} s="the trip" size={30} c={NEG} /></g>
  </Svg>;
};

// ── bridge · a gold good trader Links (mint "follow") to a follower; ✓ on "isn't", "problem" struck.  b = [good, isnt, problem]
export const Bridge: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [gd, isn, pr] = b; const gx = 560, fx = 1360, y = 430;
  return <Svg>
    <Node x={gx} y={y} r={80} t={t} c={GOLD} e={rp(t, 0, 0.4)} />
    <TickRing x={gx} y={y} r={130} t={t} n={60} major={5} c={GOLD} o={0.6} e={rp(t, 0, 0.8)} />
    <g opacity={rp(t, gd - 0.1, 0.4)}><Pill x={gx} y={y + 210} s="good traders" bg={GOLD} size={36} /></g>
    <Node x={fx} y={y} r={70} t={t} c={POS} e={rp(t, 0.2, 0.4)} k={3} />
    <Lb x={fx} y={y + 200} s="following" size={34} c={POS} o={rp(t, 0.2, 0.4)} />
    <Link x1={gx + 150} y1={y} x2={fx - 100} y2={y} t={t} at={0.15} d={0.6} c={POS} />
    <Check e={rp(t, isn, 0.4, EZ)} x={960} y={y - 90} r={34} />
    <g opacity={rp(t, isn, 0.4)}><Pill x={960} y={y + 150} s="the problem" size={34} /></g>
    <Strike x={960} y={y + 150} w={250} t={t} at={pr} />
  </Svg>;
};

// ── click · the DelayClock sweeps "+1 min"; their clicks (gold ticks) and my mirrored clicks (mint, one step late) with coral gaps.  b = [wallet, click, minute, is]
export const ClickByClick: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [wl, ck, mn, is] = b; const x0 = 880, x1 = 1760, ya = 330, yb = 570; const lag = 52; const hit = rp(t, is, 0.3);
  const N = 9; const xs = Array.from({ length: N }, (_, k) => lerp(x0, x1 - lag - 20, k / (N - 1)));
  return <Svg>
    <DelayClock x={450} y={440} r={230} t={t} lag={1 / 60} at={mn - 0.2} d={0.5} label="+1 min" size={40} />
    <line x1={x0 - 30} x2={x1} y1={ya} y2={ya} stroke={W(0.35)} strokeWidth={1.2} />
    <line x1={x0 - 30} x2={x1} y1={yb} y2={yb} stroke={W(0.35)} strokeWidth={1.2} />
    <g opacity={rp(t, wl - 0.3, 0.4)}><Lb x={x0 - 30} y={ya - 60} s="1 wallet" size={34} c={GOLD} a="start" /></g>
    <g opacity={rp(t, ck - 0.3, 0.4)}><Lb x={x0 - 30} y={yb + 80} s="mirror" size={34} c={POS} a="start" /></g>
    {xs.map((x, k) => { const at = ck - 0.4 + k * 0.22; const eA = rp(t, at, 0.2), eB = rp(t, at + 0.35, 0.2);
      return <g key={k}>
        <g opacity={eA}><line x1={x} x2={x} y1={ya - 26} y2={ya + 26} stroke={GOLD} strokeWidth={3} /><circle cx={x} cy={ya} r={6} fill={GOLD} /></g>
        <g opacity={eB}><line x1={x} y1={ya + 26} x2={x + lag} y2={yb - 26} stroke={NEG} strokeWidth={1.6 + 2 * hit} strokeOpacity={0.7} />
          <line x1={x + lag} x2={x + lag} y1={yb - 26} y2={yb + 26} stroke={POS} strokeWidth={3} /><circle cx={x + lag} cy={yb} r={6} fill={POS} /></g>
      </g>; })}
    <g opacity={hit}><Pill x={(x0 + x1) / 2} y={(ya + yb) / 2} s="a minute late" bg={NEG} size={34} /></g>
  </Svg>;
};

// ── oh · (OpenHedge logo drawn by the act, ALONE) agent orbit around it, "founder" pill, one wallet ⇢ mirror struck on "mirror".  b = [agent, founded, mirror]
export const OHAgent6: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ag, fd, mr] = b; const e = rp(t, 0, 0.8, EIO); const eAg = rp(t, ag, 0.4); const eW = rp(t, mr - 0.6, 0.5); const wx = 760, cx2 = 1160, wy = 720;
  return <Svg>
    <g opacity={e}>
      <ellipse cx={960} cy={300} rx={330 * e} ry={130 * e} fill="none" stroke={W(0.3)} strokeDasharray="2 8" />
      {Array.from({ length: 40 }, (_, i) => { const a = (i / 40) * Math.PI * 2 + t * 0.25; return <circle key={i} cx={960 + Math.cos(a) * 330 * e} cy={300 + Math.sin(a) * 130 * e} r={i % 10 === 0 ? 6 : 2.2} fill={i % 10 === 0 ? C.peach : W(0.5)} />; })}
      <Lb x={960} y={130} s="agent" size={32} c={C.peach} o={eAg} />
    </g>
    <g opacity={rp(t, fd, 0.4)}><Pill x={960} y={500} s="founder" size={32} /></g>
    <g opacity={eW}>
      <circle cx={wx} cy={wy} r={34} fill="none" stroke="#fff" strokeWidth={2.4} /><circle cx={wx} cy={wy} r={7} fill="#fff" />
      <circle cx={cx2} cy={wy} r={34} fill="none" stroke={W(0.6)} strokeWidth={2} strokeDasharray="4 6" />
      <line x1={wx + 44} x2={cx2 - 44} y1={wy} y2={wy} stroke={W(0.6)} strokeWidth={2} strokeDasharray="4 8" strokeDashoffset={-t * 20} />
      <Lb x={wx} y={wy + 80} s="1 wallet" size={30} c="#fff" />
      <Lb x={cx2} y={wy + 80} s="mirror" size={30} c={W(0.7)} />
    </g>
    <XStrike t={t} at={mr} x={960} y={wy} s={46} />
  </Svg>;
};

// ── where · the mint edge flows into the DelayClock (+1 min) and vanishes in the coral wedge; "?" on "go".  b = [edge, go, minute]
export const WhereEdge: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ed, go, mn] = b; const cx = 900, cy = 440, r = 240;
  return <Svg>
    <DelayClock x={cx} y={cy} r={r} t={t} lag={1 / 60} at={0.5} d={0.6} label="+1 min" size={40} e={rp(t, 0.45, 0.4)} />
    <g opacity={rp(t, ed - 0.3, 0.4)}><Pill x={300} y={440} s="the edge" bg={POS} size={36} /></g>
    {Array.from({ length: 8 }, (_, k) => { const u = (t * 0.35 + k / 8) % 1; const a = -Math.PI * 1.1 + u * Math.PI * 1.6; const rr = lerp(r * 1.3, 10, u);
      const px = u < 0.25 ? lerp(420, cx + Math.cos(a) * rr, u / 0.25) : cx + Math.cos(a) * rr, py = u < 0.25 ? lerp(440, cy + Math.sin(a) * rr, u / 0.25) : cy + Math.sin(a) * rr;
      return <circle key={k} cx={px} cy={py} r={7 * (1 - u) + 1} fill={u > 0.6 ? NEG : POS} opacity={rp(t, ed - 0.3, 0.4) * (1 - u * 0.8)} />; })}
    <QMark t={t} x={1500} y={420} size={260} at={go} fs={false} />
    <Pulse x={cx} y={cy} t={t} at={mn} c={NEG} R={260} n={2} />
  </Svg>;
};

// ── two / info / fast · "2 suspects" orbit a "?": "they know something" (on "know"), "they're faster" (on "faster").  b = [know, faster]
export const TwoSuspects: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [kn, fs] = b; const cx = 960, cy = 440; const a = 0.22 * Math.sin(t * 0.7);
  const P = (ph: number) => [cx + Math.cos(a + ph) * 560, cy + Math.sin(a + ph) * 150] as const;
  const [x1, y1] = P(Math.PI), [x2, y2] = P(0);
  return <Svg>
    <ellipse cx={cx} cy={cy} rx={560} ry={150} fill="none" stroke={W(0.22)} strokeDasharray="2 8" />
    <QMark t={t} x={cx} y={cy - 40} size={260} fs={false} />
    <Lb x={cx} y={140} s="2 suspects" size={40} c="#fff" o={rp(t, 0, 0.4)} />
    <g opacity={rp(t, kn - 0.2, 0.4)}><Pill x={x1} y={y1 + 6} s="they know something" size={36} /><circle cx={x1} cy={y1 - 50} r={10} fill="#fff" /></g>
    <g opacity={rp(t, fs - 0.2, 0.4)}><Pill x={x2} y={y2 + 6} s="they're faster" bg={POS} size={36} /><circle cx={x2} cy={y2 - 50} r={10} fill={POS} /></g>
    <Pulse x={x1} y={y1} t={t} at={kn} c={W(0.7)} R={160} n={2} />
    <Pulse x={x2} y={y2} t={t} at={fs} c={POS} R={160} n={2} />
  </Svg>;
};
