// WH v1 · 10_finale — native figures (thin luminous line art; no CSS/SVG filters). Curves, dot fields, ticks and bomber holes are ILLUSTRATIVE;
// every printed number comes from SRC or the narration: 40×, 6 months, 28 of 100, $0, +$179.3M, $281B, $192M, Oct 2025, −$128.9M, 44,381, 24, 3.4 days,
// 1 exchange · 4 months, +$156M, −20.7% (a fifth), ≈ 1/10 of the fee. No firm is named or shown for the #1 wallet; the insider is never named.
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, WalletField, Cliff, Shadow, rp, lerp, c01, rng, EIO, EZ, GOLD } from "../motifs";
import { QMark, Promises4 } from "../story";
import { XStrike, Check } from "../../exits1/figs/10";
import { SRC } from "../data";

type P = readonly [number, number];
export const ordered = <T extends { at: number }>(id: string, s: T[]) => { s.forEach((x, i) => { if (i && !(x.at > s[i - 1].at)) throw new Error(`${id}: spec ${i} at ${x.at} not after ${s[i - 1].at}`); }); if (s[0].at !== 0) throw new Error(`${id}: first spec not at 0`); return s; };
const GA = Math.PI * (3 - Math.sqrt(5));
const fmtN = (v: number) => Math.round(v).toLocaleString("en-US");
const mUSD = (v: number) => `${v < 0 ? "−" : "+"}$${Math.abs(v).toFixed(1)}M`;

// ═════════ why · "So why does it fail?": a faint leaderboard field behind a peach tick ring, "Why?".  b = [why]
export const Why10: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const cx = 960, cy = 450; const e = rp(t, b[0] - 0.1, 0.5, EZ);
  return <Svg>
    <WalletField x={cx} y={cy} r={380} n={700} t={t} e={rp(t, 0, 1.4, EIO)} o={0.35} />
    {[0, 1, 2].map((k) => { const ph = (t * 0.7 + k / 3) % 1; return <circle key={k} cx={cx} cy={cy} r={200 + ph * 260} fill="none" stroke={C.peach} strokeOpacity={0.4 * (1 - ph) * e} strokeWidth={2} />; })}
    <TickRing x={cx} y={cy} r={205} t={t} n={72} major={6} c={C.peach} e={rp(t, 0, 0.9, EIO)} o={0.75} />
    <circle cx={cx} cy={cy} r={190} fill="rgba(4,9,13,0.6)" />
    <Big x={cx} y={cy + 50} s="Why?" size={150} c="#fff" o={e} />
  </Svg>;
};

// ═════════ lb · a leaderboard isn't a list of the best traders: 8 ranked rows (#1…#8, illustrative PnL dots), "best traders" struck.  b = [leaderboard, best, traders]
export const NotBest10: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const x0 = 520, x1 = 1380; const R = rng(11); const st = rp(t, b[2] + 0.35, 0.4, EIO);
  return <Svg>
    <Pill x={960} y={130} s="leaderboard" size={34} o={rp(t, b[0] - 0.1)} />
    {Array.from({ length: 8 }, (_, i) => { const y = 230 + i * 75; const e = rp(t, 0.05 + i * 0.06, 0.5, EIO); const px = x1 - i * 95 - R() * 40;
      return <g key={i} opacity={e}>
        <Lb x={x0 - 30} y={y + 10} s={`#${i + 1}`} a="end" size={30} c={i === 0 ? GOLD : W(0.7)} />
        <line x1={x0} x2={lerp(x0, x1, e)} y1={y} y2={y} stroke={W(0.25)} strokeDasharray="2 7" />
        <line x1={x0} x2={lerp(x0, px, e)} y1={y} y2={y} stroke={i === 0 ? GOLD : POS} strokeWidth={2.2} strokeOpacity={0.8} />
        <circle cx={lerp(x0, px, e)} cy={y} r={i === 0 ? 9 : 6} fill={i === 0 ? GOLD : POS} />
      </g>; })}
    <g opacity={rp(t, b[1] - 0.1)}><Pill x={1620} y={460} s="best traders" size={34} />
      <line x1={1470} x2={lerp(1470, 1770, st)} y1={452} y2={452} stroke={NEG} strokeWidth={6} strokeLinecap="round" opacity={st > 0 ? 1 : 0} /></g>
  </Svg>;
};

// ═════════ surv / x40 · who's still standing: survivors (WalletField) among the gone (coral → dashed ghosts); a 40× tick ring closes around them.
//   b = [still, standing, exchange, forty, leverage]
export const Standing10: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const cx = 860, cy = 470, r = 300; const gone = rp(t, b[0], 0.9, EIO); const ng = 560;
  return <Svg>
    <g transform={`translate(${cx},${cy}) rotate(${t * 1.5})`}>
      {Array.from({ length: ng }, (_, i) => { const rr = r * Math.sqrt((i + 0.5) / ng), a = i * GA + 1.3; const x = Math.cos(a) * rr, y = Math.sin(a) * rr; const e = rp(t, i / ng * 0.8, 0.3);
        return gone < 1 ? <circle key={i} cx={x} cy={y} r={2.6} fill={NEG} opacity={e * 0.6 * (1 - gone)} /> : null; })}
      {Array.from({ length: ng }, (_, i) => { if (i % 2) return null; const rr = r * Math.sqrt((i + 0.5) / ng), a = i * GA + 1.3;
        return <circle key={`g${i}`} cx={Math.cos(a) * rr} cy={Math.sin(a) * rr} r={4} fill="none" stroke={W(0.3)} strokeWidth={1} strokeDasharray="1.5 2.5" opacity={gone} />; })}
    </g>
    {[0, 1, 2].map((k) => <WalletField key={k} x={cx} y={cy} r={r} n={380} t={t} e={rp(t, 0, 0.9, EIO)} />)}
    <Pill x={cx} y={845} s="still standing" size={32} o={rp(t, b[1] - 0.1)} />
    <TickRing x={cx} y={cy} r={360} t={t} n={40} major={10} c={NEG} e={rp(t, b[2], 1.3, EIO)} spin={5} />
    <Big x={1580} y={520} s={`${SRC.maxLev}×`} size={150} c={NEG} o={rp(t, b[3] - 0.1, 0.3)} />
    <Lb x={1580} y={590} s="leverage" size={34} c="#fff" o={rp(t, b[4] - 0.1, 0.4)} />
  </Svg>;
};

// ═════════ the bomber: a sober top-view outline of straight segments. holes = coral dots on wings/fuselage/tail; armor = mint on engines + cockpit.
//   fatal = coral hits on engines/cockpit (the planes that never came back). ghost = dashed faint outline.
const ENG = [-190, -95, 95, 190];
const LE = (x: number) => -50 + (Math.abs(x) - 20) * 45 / 310; // wing leading edge y at x
const HOLES = (() => { const q = rng(1943); const out: P[] = []; while (out.length < 46) { const k = q();
  let p: P;
  if (k < 0.62) { const s = q() > 0.5 ? 1 : -1; const ax = 40 + q() * 280; const te = 40 - (ax - 20) * 15 / 310; p = [s * ax, lerp(LE(ax) + 8, te - 8, q())]; if (ENG.some((e) => Math.abs(p[0] - e) < 24)) continue; }
  else if (k < 0.88) p = [(q() - 0.5) * 22, -110 + q() * 260];
  else { const s = q() > 0.5 ? 1 : -1; p = [s * (55 + q() * 55), 186 + q() * 14]; }
  out.push(p); } return out; })();
const FATAL: P[] = [[-190, -40], [95, -52], [190, -30], [0, -185], [-95, -45], [4, -170]];
const outline = () => {
  const fus = path([[0, -215], [14, -202], [20, -150], [20, 170], [8, 215], [-8, 215], [-20, 170], [-20, -150], [-14, -202], [0, -215]]);
  const wing = (s: number) => path([[s * 20, -50], [s * 330, -5], [s * 330, 25], [s * 20, 40]]);
  const tail = (s: number) => path([[s * 20, 165], [s * 120, 185], [s * 120, 205], [s * 12, 205]]);
  return [fus, wing(1), wing(-1), tail(1), tail(-1)];
};
const OUT = outline();
const engD = (x: number) => { const y = LE(x); return path([[x - 11, y + 28], [x - 11, y - 34], [x - 6, y - 42], [x + 6, y - 42], [x + 11, y - 34], [x + 11, y + 28]]); };
export const Bomber: React.FC<{ x: number; y: number; s?: number; e?: number; holes?: number; armor?: number; fatal?: number; ghost?: boolean; o?: number; t: number }> =
  ({ x, y, s = 1, e = 1, holes = 0, armor = 0, fatal = 0, ghost = false, o = 1, t }) => {
  const sw = 2.2 / s; const col = ghost ? W(0.35) : W(0.9); const nh = Math.round(HOLES.length * c01(holes));
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {OUT.map((d, i) => ghost ? <path key={i} d={d} fill="none" stroke={col} strokeWidth={sw} strokeDasharray={`${6 / s} ${9 / s}`} /> : <Glow key={i} d={d} c={col} sw={sw} e={e} />)}
    {ENG.map((ex) => ghost ? <path key={ex} d={engD(ex)} fill="none" stroke={col} strokeWidth={sw} strokeDasharray={`${4 / s} ${6 / s}`} /> : <g key={ex}>{dr(engD(ex), e, col, sw)}</g>)}
    {ENG.map((ex) => armor > 0 && <g key={`a${ex}`} opacity={armor}>{dr(engD(ex), armor, POS, sw * 2.2)}<path d={engD(ex)} fill="none" stroke={POS} strokeOpacity={0.15} strokeWidth={sw * 7} /></g>)}
    {armor > 0 && <g opacity={armor}>{dr("M-14,-202 L0,-215 L14,-202 L18,-170 L-18,-170 Z", armor, POS, sw * 2.2)}<circle cx={0} cy={-190} r={34} fill="none" stroke={POS} strokeOpacity={0.35 + 0.25 * Math.sin(t * 4)} strokeWidth={sw} /></g>}
    {HOLES.slice(0, nh).map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={4.2 / Math.sqrt(s)} fill={NEG} opacity={0.9} />)}
    {fatal > 0 && FATAL.map((p, i) => <g key={`f${i}`} opacity={c01(fatal * 6 - i)}><circle cx={p[0]} cy={p[1]} r={7} fill={NEG} /><circle cx={p[0]} cy={p[1]} r={16} fill="none" stroke={NEG} strokeOpacity={0.5} strokeWidth={1.5 / s} /></g>)}
  </g>;
};

// ═════════ war / holes / where · WWII: statisticians (a tally lattice), "armor?", the bomber draws; it comes back (flight arc), holes pop; armor where they aren't.
//   b = [world, statisticians, armor, bombers, came, holes, armor2, arent]
export const Bomber10: React.FC<{ t: number; b: [number, number, number, number, number, number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 480; const pe = rp(t, b[1], b[3] - b[1] + 0.4, EIO); const back = rp(t, b[4] - 0.3, 1.0, EIO); const tally = rp(t, b[1] - 0.1, 0.8) * (1 - rp(t, b[4] - 0.4, 0.5));
  const ar = rp(t, b[6] - 0.1, 0.6, EIO);
  return <Svg>
    <Pill x={300} y={150} s="WWII" size={40} o={rp(t, b[0] - 0.1)} />
    <g opacity={tally}>{Array.from({ length: 8 }, (_, r) => Array.from({ length: 6 }, (_, k) => <circle key={`${r}-${k}`} cx={200 + k * 40} cy={330 + r * 46} r={5} fill={(r * 6 + k) % 7 === 3 ? NEG : W(0.7)} opacity={rp(t, b[1] + (r * 6 + k) * 0.02, 0.2)} />))}
      <Lb x={300} y={740} s="Σ holes" size={34} c={C.peach} /></g>
    <path d={`M1820,90 C1500,160 1200,${cy - 320} ${cx},${cy - 260}`} fill="none" stroke={W(0.35)} strokeWidth={2} strokeDasharray="4 10" opacity={back * (1 - rp(t, b[5] + 0.5, 0.6))} pathLength={1} />
    <Bomber x={cx} y={cy} s={1.25} e={pe} holes={rp(t, b[5] - 0.15, 0.9, (x) => x)} armor={ar} t={t} />
    <Pill x={1620} y={300} s="armor?" size={36} o={rp(t, b[2] - 0.1) * (1 - ar)} />
    <Pill x={1620} y={300} s="armor" bg={POS} size={36} o={ar} />
    <Lb x={1620} y={640} s="came back" size={32} c="#fff" o={rp(t, b[4], 0.4)} />
    {t > b[7] && [0, 1].map((k) => { const ph = ((t - b[7]) * 0.8 + k / 2) % 1; return <circle key={k} cx={cx} cy={cy - 190 * 1.25} r={40 + ph * 90} fill="none" stroke={POS} strokeOpacity={0.5 * (1 - ph)} strokeWidth={2} />; })}
    {t > b[7] && ENG.map((ex) => { const ph = ((t - b[7]) * 0.8) % 1; return <circle key={ex} cx={cx + ex * 1.25} cy={cy + LE(ex) * 1.25 - 8} r={30 + ph * 50} fill="none" stroke={POS} strokeOpacity={0.45 * (1 - ph)} strokeWidth={2} />; })}
  </Svg>;
};

// ═════════ never · the planes that never came back: dashed ghost outlines around the survivor, hit exactly where it has armor.  b = [never, back]
export const Never10: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const G: [number, number, number][] = [[380, 310, -8], [1540, 310, 7], [420, 700, 5], [1500, 700, -6]];
  return <Svg>
    <Bomber x={960} y={500} s={0.85} holes={1} armor={1} t={t} />
    {G.map(([x, y, rot], i) => <g key={i} transform={`rotate(${rot} ${x} ${y})`} opacity={rp(t, b[0] - 0.2 + i * 0.12, 0.5)}>
      <Bomber x={x} y={y} s={0.55} ghost fatal={rp(t, b[1] - 0.1 + i * 0.1, 0.6)} t={t} /></g>)}
    <Pill x={960} y={120} s="never came back" size={34} o={rp(t, b[0] - 0.1)} />
  </Svg>;
};

// ═════════ board · a leaderboard is the planes that came back: the bomber shrinks into one dot of the field; ghost rings around; "so far".  b = [leaderboard, came, now]
export const Board10: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 470; const sh = rp(t, 0.1, 0.9, EIO); const R = rng(5);
  const ghosts = Array.from({ length: 70 }, (_, i) => { const a = i * GA * 3 + R(); const r = 330 + R() * 70; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as P; });
  return <Svg>
    <Bomber x={cx} y={cy} s={lerp(0.85, 0.02, sh)} holes={1} armor={1} o={1 - sh} t={t} />
    {[0, 1].map((k) => <WalletField key={k} x={cx} y={cy} r={300} n={620} t={t} e={rp(t, 0.4, 1.0, EIO)} />)}
    {ghosts.map((g, i) => <circle key={i} cx={g[0]} cy={g[1]} r={5} fill="none" stroke={W(0.35)} strokeDasharray="1.5 2.5" opacity={rp(t, 0.6 + i * 0.01, 0.4)} />)}
    <Pill x={cx} y={110} s="leaderboard" size={36} o={rp(t, b[0] - 0.1)} />
    <Pill x={cx} y={850} s="came back" size={32} o={rp(t, b[1] - 0.1)} />
    <g opacity={rp(t, b[2] - 0.1, 0.4)}><Pill x={1560} y={470} s="so far" bg={GOLD} size={36} />
      {[0, 1].map((k) => { const ph = ((t - b[2]) * 0.8 + k / 2) % 1; return <circle key={k} cx={1560} cy={460} r={60 + ph * 60} fill="none" stroke={GOLD} strokeOpacity={0.4 * (1 - ph)} />; })}</g>
  </Svg>;
};

// ═════════ cycle · a 5-node orbit (huge positions → 6 months → top of tracker → copiers arrive → 28 of 100 at $0) around the leverage cliff;
//   a ring of 100 dots, 28 become empty coral rings at "zero".  b = [cycle, huge, six, top, copiers, four, twenty-eight, hundred, zero]
const NODES = ["huge positions", "6 months", "top of tracker", "copiers arrive", `${SRC.top100.atZero} of 100 · $0`];
const Z28 = (() => { const q = rng(28); const idx = Array.from({ length: 100 }, (_, i) => i).sort(() => q() - 0.5).slice(0, SRC.top100.atZero); return new Set(idx); })();
export const Cycle10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const cx = 960, cy = 480, r = 250; const on = [b[1], b[2], b[3], b[4], b[6]]; const ang = (k: number) => -Math.PI / 2 + (k * 2 * Math.PI) / 5;
  const lit = on.filter((x) => t >= x - 0.1).length; const prog = lit === 0 ? 0 : lit - 1 + rp(t, on[lit] !== undefined ? on[lit] - 0.6 : 1e9, 0.6, EIO);
  const pa = ang(Math.min(4, prog)); const hund = rp(t, b[7] - 0.1, 0.7); const zero = rp(t, b[8] - 0.1, 0.6, EIO);
  return <Svg>
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={W(0.3)} strokeWidth={1.5} strokeDasharray="3 9" pathLength={1} opacity={rp(t, 0, 0.6)} />
    <Pill x={cx} y={60} s="the cycle" size={28} o={rp(t, b[0] - 0.1) * (1 - rp(t, b[1] - 0.5, 0.4))} />
    <Cliff x={cx} y={cy - 10} w={300} h={220} t={t} e={rp(t, b[1] - 0.2, b[3] - b[1] + 0.8, EIO)} fall={b[5]} seed={9} o={rp(t, b[1] - 0.3, 0.5)} />
    {lit > 0 && <path d={Array.from({ length: 61 }, (_, i) => { const a = ang(0) + (pa - ang(0)) * (i / 60); return `${i ? "L" : "M"}${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`; }).join(" ")} fill="none" stroke={GOLD} strokeWidth={2.6} strokeLinecap="round" />}
    {lit > 0 && <circle cx={cx + Math.cos(pa) * r} cy={cy + Math.sin(pa) * r} r={10} fill={GOLD} />}
    {NODES.map((L, k) => { const a = ang(k); const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; const e = rp(t, on[k] - 0.15, 0.4, EZ); const col = k === 4 ? NEG : k === 3 ? POS : GOLD;
      const lx = cx + Math.cos(a) * 395, ly = cy + Math.sin(a) * 395 + 10; const anc = Math.abs(Math.cos(a)) < 0.3 ? "middle" : Math.cos(a) > 0 ? "start" : "end";
      return <g key={k}>
        <circle cx={x} cy={y} r={16} fill={e > 0.5 ? col : "rgba(4,9,13,0.8)"} fillOpacity={e > 0.5 ? 0.9 : 1} stroke={e > 0 ? col : W(0.4)} strokeWidth={2} />
        {e > 0 && [0, 1].map((j) => { const ph = ((t - on[k]) * 0.7 + j / 2) % 1; return <circle key={j} cx={x} cy={y} r={20 + ph * 36} fill="none" stroke={col} strokeOpacity={0.4 * (1 - ph) * e} />; })}
        <Lb x={lx} y={ly} s={L} a={anc} size={k === 4 ? 36 : 32} c={k === 4 ? NEG : "#fff"} o={e} w={k === 4 ? 500 : 400} />
      </g>; })}
    {Array.from({ length: 100 }, (_, i) => { const a = -Math.PI / 2 + (i / 100) * Math.PI * 2; const x = cx + Math.cos(a) * 318, y = cy + Math.sin(a) * 318; const e = rp(t, b[7] - 0.1 + i * 0.006, 0.25); const dead = Z28.has(i);
      return e <= 0 ? null : dead && zero > 0 ? <circle key={i} cx={x} cy={y} r={7} fill="none" stroke={NEG} strokeWidth={1.8} opacity={e} /> : <circle key={i} cx={x} cy={y} r={4.5} fill={W(0.8)} opacity={e * hund} />; })}
  </Svg>;
};

// ═════════ fair · there are real winners: the leaderboard field (coral losers), a gold core lights on "winners".  b = [whales, real, winners]
export const Fair10: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const g = Math.round(16 * rp(t, b[2] - 0.2, 0.7));
  return <Svg>
    <WalletField x={960} y={470} r={330} n={900} t={t} share={SRC.lostPct / 100} gold={g} e={rp(t, 0, 0.8, EIO)} tint={0.5} />
    {g > 0 && [0, 1].map((k) => { const ph = ((t - b[2]) * 0.7 + k / 2) % 1; return <circle key={k} cx={960} cy={470} r={40 + ph * 120} fill="none" stroke={GOLD} strokeOpacity={0.5 * (1 - ph)} strokeWidth={2} />; })}
    <Pill x={960} y={100} s="whales" size={34} o={rp(t, b[0] - 0.1)} />
    <Pill x={960} y={860} s="real winners" bg={GOLD} size={34} o={rp(t, b[1] - 0.1)} />
  </Svg>;
};

// ═════════ n1 / vol · the #1 wallet: a calm steady line (illustrative), +$179.3M lands on "million"; volume = many tiny ticks, $281B lands on "billion".
//   b = [best, up, million, two, billion, volume]
const LINE = (() => { const q = rng(179); let w = 0; return Array.from({ length: 161 }, (_, i) => { const u = i / 160; w = w * 0.85 + (q() - 0.5) * 5; return [220 + u * 1160, 640 - u * 330 + w] as P; }); })();
const VOL = (() => { const q = rng(281); return Array.from({ length: 230 }, (_, i) => ({ x: 222 + i * 5.04, h: 6 + q() * q() * 46 })); })();
const VolTicks: React.FC<{ t: number; t0: number; d: number; col?: string; o?: number }> = ({ t, t0, d, col = W(0.6), o = 1 }) =>
  <g opacity={o}>{VOL.map((v, i) => { const e = rp(t, t0 + (i / VOL.length) * d, 0.2); return e > 0 ? <line key={i} x1={v.x} x2={v.x} y1={790} y2={790 - v.h * e} stroke={col} strokeWidth={1.4} /> : null; })}
    <line x1={210} x2={1390} y1={790} y2={790} stroke={W(0.35)} strokeWidth={1} /></g>;
export const Best10: React.FC<{ t: number; b: [number, number, number, number, number, number] }> = ({ t, b }) => {
  const e = rp(t, 0.1, b[5] + 0.3, (x) => x); const sh = LINE.slice(0, Math.max(2, Math.round(160 * e) + 1)); const h = sh[sh.length - 1];
  const v1 = count(t, b[1], b[2] - b[1], SRC.best.pnlM); const v2 = count(t, b[3], b[4] - b[3], SRC.best.volumeB);
  return <Svg>
    <line x1={210} x2={1390} y1={680} y2={680} stroke={W(0.15)} strokeDasharray="2 8" />
    <Glow d={path(sh)} c={POS} sw={2.6} />
    <circle cx={h[0]} cy={h[1]} r={7} fill={POS} />
    <g opacity={rp(t, b[0] - 0.1, 0.5)}><circle cx={1380} cy={250} r={52} fill="rgba(4,9,13,0.6)" stroke={GOLD} strokeWidth={2.5} />
      <TickRing x={1380} y={250} r={64} t={t} n={36} major={9} c={GOLD} o={0.7} spin={8} />
      <Lb x={1380} y={265} s="#1" size={44} c={GOLD} w={400} /></g>
    <g opacity={rp(t, b[1] - 0.15, 0.3)}><Big x={220} y={230} s={mUSD(v1)} a="start" size={130} c={POS} /><Lb x={224} y={285} s="best wallet" a="start" size={30} c={W(0.75)} /></g>
    <VolTicks t={t} t0={b[3] - 0.2} d={1.4} />
    <g opacity={rp(t, b[3] - 0.15, 0.3)}><Big x={1600} y={720} s={`$${Math.round(v2)}B`} size={110} c="#fff" /></g>
    <Lb x={1600} y={790} s="volume" size={32} c={W(0.8)} o={rp(t, b[5] - 0.2, 0.4)} />
  </Svg>;
};

// ═════════ bot / firm / bet · not a hot streak (a gold spike, struck); probably professional: the calm line inside dotted risk limits;
//   money on volume (ticks pulse mint), not one big bet (a tall coral bar, struck).  b = [streak, probably, risk, making, volume, one, bet]
export const Firm10: React.FC<{ t: number; b: [number, number, number, number, number, number, number] }> = ({ t, b }) => {
  const hot = Array.from({ length: 50 }, (_, i) => { const u = i / 49; return [300 + u * 520, 700 - Math.pow(u, 3.2) * 540] as P; }); const ho = rp(t, 0, 0.3) * (1 - rp(t, b[1] - 0.2, 0.5));
  const lim = rp(t, b[2] - 0.3, 0.8, EIO); const up = LINE.map(([x, y]) => [x, y - 75] as P), dn = LINE.map(([x, y]) => [x, y + 75] as P);
  const pulse = rp(t, b[4] - 0.2, 0.4) * (0.75 + 0.25 * Math.sin(t * 6)); const bet = rp(t, b[5] - 0.2, 0.6, EIO);
  return <Svg>
    <Glow d={path(LINE)} c={POS} sw={2.6} o={0.4 + 0.6 * rp(t, b[1] - 0.3, 0.5)} />
    <g opacity={ho}><Glow d={path(hot)} c={GOLD} sw={3} e={rp(t, 0, 0.6, EIO)} /><Lb x={560} y={190} s="hot streak" size={32} c={GOLD} /><XStrike t={t} at={b[0]} x={600} y={420} s={90} sw={6} /></g>
    {dr(path(up), lim, W(0.55), 1.6)}
    {dr(path(dn), lim, W(0.55), 1.6)}
    <Lb x={960} y={120} s="probably professional" size={34} c="#fff" o={rp(t, b[1] - 0.1, 0.4)} />
    <Pill x={420} y={440} s="risk limits" size={32} o={rp(t, b[2] - 0.1)} />
    <VolTicks t={t} t0={-1} d={0.1} col={pulse > 0 ? POS : W(0.6)} o={0.6 + 0.4 * c01(pulse)} />
    <Lb x={800} y={850} s="money on volume" size={32} c={POS} o={rp(t, b[4] - 0.1, 0.4)} />
    <g opacity={c01(bet * 3)}><rect x={1620} y={lerp(790, 230, bet)} width={44} height={lerp(0, 560, bet)} fill={NEG} fillOpacity={0.16} stroke={NEG} strokeWidth={2} />
      <Lb x={1642} y={200} s="one big bet" size={32} c={NEG} /></g>
    <XStrike t={t} at={b[6]} x={1642} y={510} s={90} sw={6} />
  </Svg>;
};

// ═════════ cant / six / same / until · from the outside: two identical accounts (same cliff-climb, same green number, same rank); a "?" between;
//   "different ending": the left keeps climbing (dashed, calm), the right falls off the cliff. b = [cant, professional, next, zero, same, number, rank, different, printed]
export const Same10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const xs = [560, 1360], y = 450, w = 560, h = 300; const e = rp(t, 0.1, 1.6, EIO); const diff = rp(t, b[7] - 0.1, 1.0, EIO);
  const pkx = -w / 2 + w * 0.68, pky = h * 0.25 - 0.62 * h; // Cliff peak (local)
  const cont = Array.from({ length: 20 }, (_, i) => { const u = i / 19; return [pkx + u * (w / 2 - pkx + 10), pky - u * 22 + Math.sin(u * 9) * 4] as P; });
  const num = rp(t, b[4] - 0.2, 0.4); const np = 1 + 0.06 * Math.max(0, Math.sin((t - b[5]) * 6)) * rp(t, b[5], 0.2) * (1 - rp(t, b[5] + 1, 0.3));
  return <Svg>
    {xs.map((x, k) => <g key={k}>
      <rect x={x - 320} y={y - 210} width={640} height={420} rx={26} fill="none" stroke={W(0.2)} strokeWidth={1.5} />
      <Cliff x={x} y={y} w={w} h={h} t={t} e={e} seed={3} zero={k === 1 && t > b[3] - 0.1} fall={k === 1 ? b[7] : -1} />
      {k === 0 && <g transform={`translate(${x},${y})`} opacity={diff}><path d={path(cont)} fill="none" stroke={POS} strokeWidth={2.4} strokeDasharray="6 8" strokeLinecap="round" /></g>}
      <g transform={`translate(${x},${y - 260}) scale(${np})`} opacity={num}><Big x={0} y={0} s={mUSD(SRC.best.pnlM)} size={64} c={POS} /></g>
      <Lb x={x} y={y + 260} s={k ? "next account" : "professional"} size={32} c="#fff" o={rp(t, b[1 + k] - 0.1, 0.4)} />
    </g>)}
    <QMark t={t} fs={false} at={b[0] - 0.2} x={960} y={420} size={140} />
    <Pill x={960} y={790} s="same rank" size={32} o={rp(t, b[6] - 0.1)} />
    <Lb x={960} y={860} s="not printed yet" size={30} c={W(0.75)} o={rp(t, b[8] - 0.1, 0.4)} />
  </Svg>;
};

// ═════════ fam / worst · callback: the trade CoinDesk wrote about (Oct 2025, $192M reported) → the worst wallet on the exchange today (−$128.9M, #44,381).
//   b = [coindesk, october, twenty-five, belongs, worst, today]
export const Callback10: React.FC<{ t: number; b: [number, number, number, number, number, number] }> = ({ t, b }) => {
  const mx = 500, my = 420, fx = 1340, fy = 400; const mv = rp(t, b[3] - 0.1, b[4] - b[3] + 0.1, EIO); const land = rp(t, b[4] - 0.1, 0.4, EZ);
  const dx = lerp(mx, fx, mv), dy = lerp(my, fy + 300, mv) - Math.sin(mv * Math.PI) * 160;
  return <Svg>
    <Pill x={mx} y={180} s="CoinDesk" size={36} o={rp(t, b[0] - 0.1)} />
    <g opacity={rp(t, b[1] - 0.2, 0.5)}>
      {Array.from({ length: 12 }, (_, k) => { const a = -Math.PI / 2 + (k / 12) * Math.PI * 2; const oc = k === 9; return <line key={k} x1={mx + Math.cos(a) * 140} y1={my + Math.sin(a) * 140} x2={mx + Math.cos(a) * (oc ? 182 : 160)} y2={my + Math.sin(a) * (oc ? 182 : 160)} stroke={oc ? GOLD : W(0.5)} strokeWidth={oc ? 4 : 1.5} />; })}
      <circle cx={mx} cy={my} r={140} fill="none" stroke={W(0.35)} strokeWidth={1.4} />
      <circle cx={mx} cy={my} r={150} fill="none" stroke={GOLD} strokeWidth={3} pathLength={1} strokeDasharray={`${rp(t, b[1], 0.8, EIO) * 0.75} 1`} transform={`rotate(-90 ${mx} ${my})`} />
      <Lb x={mx} y={my + 14} s="Oct 2025" size={42} c="#fff" o={rp(t, b[2] - 0.3, 0.4)} />
    </g>
    <Pill x={mx} y={660} s={`$${SRC.coindeskM}M`} bg={GOLD} size={36} o={rp(t, b[0] + 0.3)} />
    <WalletField x={fx} y={fy} r={260} n={700} t={t} share={SRC.lostPct / 100} e={rp(t, b[3] - 0.6, 0.8, EIO)} tint={0.4} />
    {t > b[3] - 0.1 && <><path d={`M${mx},${my} Q${(mx + fx) / 2},${my - 200} ${fx},${fy + 300}`} fill="none" stroke={NEG} strokeOpacity={0.4} strokeWidth={2} strokeDasharray="3 9" />
      <circle cx={dx} cy={dy} r={10} fill={NEG} /></>}
    {land > 0 && [0, 1].map((k) => { const ph = ((t - b[4]) * 0.8 + k / 2) % 1; return <circle key={k} cx={fx} cy={fy + 300} r={14 + ph * 50} fill="none" stroke={NEG} strokeOpacity={0.5 * (1 - ph)} strokeWidth={2} />; })}
    <g opacity={land}><Big x={fx} y={fy + 410} s={mUSD(SRC.resultM)} size={92} c={NEG} />
      <Lb x={fx + 40} y={fy + 312} s={`#${fmtN(SRC.traded)}`} a="start" size={30} c={NEG} /><Lb x={fx - 40} y={fy + 312} s="worst wallet" a="end" size={30} c="#fff" /></g>
    <Pill x={1720} y={170} s="today" size={32} o={rp(t, b[5] - 0.1)} />
  </Svg>;
};

// ═════════ own · the so-called insider's own trades didn't survive him: the cliff (climb → coral fall to $0).  b = [socalled, insider, own, survive, him]
export const Own10: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) =>
  <Svg>
    <Cliff x={960} y={470} w={1100} h={480} t={t} e={rp(t, 0, 1.4, EIO)} fall={b[3] - 0.2} seed={5} />
    <Pill x={960} y={110} s="“insider”" size={36} o={rp(t, b[1] - 0.1)} />
    <Lb x={960} y={170} s="0xb317…83ae" size={28} c={W(0.7)} o={rp(t, b[1] + 0.1, 0.4)} />
    <Lb x={1500} y={860} s="didn't survive" size={32} c={NEG} o={rp(t, b[4] - 0.2, 0.4)} />
  </Svg>;

// ═════════ copy · a copy of them wasn't going to survive you: the whale (white) and the copier's mint shadow; the copier stops at its floor.  b = [copy, survive, you]
export const Copy10: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const x = 960, y = 450, w = 1100, h = 380; const cut = b[1] - 0.4; const N = 120; const cu = 0.62; const n = Math.round(N * cu); const u = n / N;
  const f = (q: number) => Math.sin(q * 9.5) * 0.18 + Math.sin(q * 3.1 + 1) * 0.22 - q * 0.1;
  const lx = x + lerp(-w / 2, w / 2, u), ly = y - f(Math.max(0, u - 0.03)) * h + 26 + Math.pow(u / cu, 6) * h * 0.4;
  return <Svg>
    <Shadow x={x} y={y} w={w} h={h} t={t} e={rp(t, 0, 1.0, EIO)} cut={cut} />
    <Pill x={420} y={170} s="whale" size={30} o={rp(t, 0.1)} />
    <Pill x={420} y={230} s="copy" bg={POS} size={30} o={rp(t, b[0])} />
    <Pill x={lx} y={ly + 80} s="you" bg={NEG} size={32} o={rp(t, b[2] - 0.1)} />
  </Svg>;
};

// ═════════ rule / stamp / stamp2 · the seal slams on "stamp": 40× on top, "rank ≠ skill"; second strike on "stamp2": "unpunished risk".
//   b = [stamp, forty-times, skill, stamp2, punished]
export const Seal10: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 450; const hv = rp(t, 0, 0.6); const hit = c01((t - b[0]) / 0.16); const sc = t < b[0] ? 1.28 + 0.02 * Math.sin(t * 4) : lerp(1.28, 1, hit * hit);
  const shk = (t0: number, a: number) => t > t0 && t < t0 + 0.35 ? Math.sin((t - t0) * 60) * a * (1 - (t - t0) / 0.35) : 0;
  const sh = shk(b[0], 6) + shk(b[3], 4); const op = t < b[0] ? 0.35 * hv : 1; const s2 = rp(t, b[3] - 0.05, 0.5, EIO);
  const rings = (t0: number, col: string) => t > t0 && [0, 1, 2].map((k) => { const ph = rp(t, t0 + k * 0.1, 0.9, EZ); return ph > 0 && ph < 1 ? <circle key={`${t0}${k}`} cx={cx} cy={cy} r={280 + ph * 260} fill="none" stroke={k ? W(0.5) : col} strokeOpacity={0.6 * (1 - ph)} strokeWidth={3 - k * 0.8} /> : null; });
  return <Svg>
    {rings(b[0], C.peach)}{rings(b[3], NEG)}
    <g transform={`translate(${cx + sh},${cy}) scale(${sc}) translate(${-cx},${-cy})`} opacity={op}>
      <WalletField x={cx} y={cy} r={225} n={420} t={t} o={0.12} />
      <TickRing x={cx} y={cy} r={280} t={t} n={96} major={8} c={C.peach} spin={1.5} />
      <circle cx={cx} cy={cy} r={250} fill="rgba(4,9,13,0.5)" stroke={C.peach} strokeWidth={3} />
      <circle cx={cx} cy={cy} r={232} fill="none" stroke={C.peach} strokeWidth={1.2} strokeDasharray="2 6" />
      <circle cx={cx} cy={cy} r={300} fill="none" stroke={NEG} strokeWidth={2.5} pathLength={1} strokeDasharray={`${s2} 1`} transform={`rotate(-90 ${cx} ${cy})`} />
      <Big x={cx} y={cy - 70} s={`${SRC.maxLev}×`} size={96} c={C.peach} o={rp(t, b[1] - 0.1, 0.3)} />
      <g opacity={rp(t, b[2] - 0.15, 0.35)}>
        <Lb x={cx - 42} y={cy + 30} s="rank" a="end" size={54} c="#fff" w={400} /><Lb x={cx + 42} y={cy + 30} s="skill" a="start" size={54} c="#fff" w={400} />
        <path d={`M${cx - 20},${cy + 4} H${cx + 20} M${cx - 20},${cy + 20} H${cx + 20} M${cx + 12},${cy - 10} L${cx - 12},${cy + 34}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" fill="none" /></g>
      <Lb x={cx} y={cy + 110} s="unpunished risk" size={46} c={NEG} w={500} o={rp(t, b[4] - 0.15, 0.35)} />
    </g>
  </Svg>;
};

// ═════════ fine · the fine print as 4 small icons, each lit on its words: funding not included; 24 fully copied (busiest did worse); 3.4 days; 1 exchange · 4 months.
//   b = [funding, arent, only, twenty-four, fully, busiest, couldnt, worse, three, four, one, months]
export const Fine10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const xs = [330, 750, 1170, 1590], y = 420, r = 130; const st = [b[0], b[2], b[8], b[10]]; const cur = st.filter((s) => t >= s - 0.1).length - 1;
  const fo = (i: number) => (i > cur ? 0 : i === cur ? 1 : 0.5) * rp(t, st[i] - 0.15, 0.4);
  const sine = Array.from({ length: 60 }, (_, k) => { const u = k / 59; return [xs[0] - 95 + u * 190, y + Math.sin(u * Math.PI * 4 + t * 2) * 36] as P; });
  const d24 = rp(t, b[2] - 0.1, b[3] - b[2] + 0.1, (x) => x); const busy = rp(t, b[5] - 0.1, 0.5); const days = count(t, b[8], b[9] - b[8], SRC.days);
  return <Svg>
    <Pill x={960} y={110} s="fine print" size={32} o={rp(t, 0.1)} />
    {xs.map((x, i) => <circle key={i} cx={x} cy={y} r={r} fill="none" stroke={W(0.25)} strokeWidth={1.4} strokeDasharray="2 7" opacity={rp(t, 0.2 + i * 0.12, 0.4)} />)}
    <g opacity={fo(0)}>
      <Glow d={path(sine)} c={GOLD} sw={2.4} e={rp(t, b[0], 0.8, EIO)} />
      <XStrike t={t} at={b[1] + 0.2} x={xs[0]} y={y} s={70} sw={6} />
      <Lb x={xs[0]} y={y + 190} s="funding" size={32} c="#fff" /><Lb x={xs[0]} y={y + 232} s="not included" size={30} c={NEG} o={rp(t, b[1], 0.4)} />
    </g>
    <g opacity={fo(1)}>
      {Array.from({ length: Math.round(SRC.copy.copyable * d24) }, (_, k) => { const a = -Math.PI / 2 + (k / SRC.copy.copyable) * Math.PI * 2; return <circle key={k} cx={xs[1] + Math.cos(a) * r} cy={y + Math.sin(a) * r} r={7} fill={POS} />; })}
      <Big x={xs[1]} y={y + 36} s={`${SRC.copy.copyable}`} size={110} c="#fff" o={rp(t, b[3] - 0.1, 0.3)} />
      {Array.from({ length: 5 }, (_, k) => { const a = -Math.PI / 2 + 0.3 + k * 0.32; const px = xs[1] + Math.cos(a) * 185, py = y + Math.sin(a) * 185; return <g key={k} opacity={busy}>
        <circle cx={px} cy={py} r={14} fill={t > b[6] ? "none" : NEG} stroke={NEG} strokeWidth={2} strokeDasharray={t > b[6] ? "3 4" : undefined} /></g>; })}
      <Lb x={xs[1]} y={y + 190} s="fully copied" size={32} c="#fff" o={rp(t, b[4] - 0.1, 0.4)} />
      <Lb x={xs[1]} y={y + 232} s="busiest: worse ↓" size={30} c={NEG} o={rp(t, b[7] - 0.1, 0.4)} />
    </g>
    <g opacity={fo(2)}>
      <circle cx={xs[2]} cy={y} r={r - 14} fill="none" stroke={TEALC} strokeWidth={4} pathLength={1} strokeDasharray={`${(days / 7) * rp(t, b[8] - 0.1, 0.2)} 1`} transform={`rotate(-90 ${xs[2]} ${y})`} />
      {Array.from({ length: 7 }, (_, k) => { const a = -Math.PI / 2 + (k / 7) * Math.PI * 2; return <line key={k} x1={xs[2] + Math.cos(a) * (r - 30)} y1={y + Math.sin(a) * (r - 30)} x2={xs[2] + Math.cos(a) * (r - 2)} y2={y + Math.sin(a) * (r - 2)} stroke={W(0.6)} strokeWidth={1.5} />; })}
      <Big x={xs[2]} y={y + 34} s={days.toFixed(1)} size={96} c="#fff" />
      <Lb x={xs[2]} y={y + 190} s="days" size={32} c="#fff" /><Lb x={xs[2]} y={y + 232} s="speed sample" size={30} c={W(0.7)} />
    </g>
    <g opacity={fo(3)}>
      <Big x={xs[3]} y={y + 34} s="1" size={110} c="#fff" />
      <circle cx={xs[3]} cy={y} r={r - 14} fill="none" stroke={GOLD} strokeWidth={4} pathLength={1} strokeDasharray={`${rp(t, b[11] - 0.4, 0.6, EIO) * (4 / 12)} 1`} transform={`rotate(-90 ${xs[3]} ${y})`} />
      {Array.from({ length: 12 }, (_, k) => { const a = -Math.PI / 2 + (k / 12) * Math.PI * 2; return <line key={k} x1={xs[3] + Math.cos(a) * (r - 28)} y1={y + Math.sin(a) * (r - 28)} x2={xs[3] + Math.cos(a) * (r - 2)} y2={y + Math.sin(a) * (r - 2)} stroke={W(0.5)} strokeWidth={1.4} />; })}
      <Lb x={xs[3]} y={y + 190} s="1 exchange" size={32} c="#fff" /><Lb x={xs[3]} y={y + 232} s="4 months" size={30} c={GOLD} o={rp(t, b[11] - 0.4, 0.4)} />
    </g>
  </Svg>;
};
const TEALC = "#7FD1D9";

// ═════════ prom · what I promised: the four promises with checks + one data strip under each (+$156M → 1 of 44,381; −20.7% in 4 months; ≈ 1/10 of the fee; plug).
//   win = start of p1..p4; chk = check times; b = [up, million, loser, forty-four, thousand, fifth, four, tenth, plug]
export const Prom10: React.FC<{ t: number; win: [number, number, number, number]; chk: [number, number, number, number]; b: number[] }> = ({ t, win, chk, b }) => {
  const xs = [330, 750, 1170, 1590], y = 770; const cur = win.filter((w) => t >= w).length - 1;
  const v1 = count(t, b[0], b[1] - b[0], SRC.peakM);
  return <><Promises4 t={t} on={[0.15, 0.35, 0.55, 0.75]} check={chk} focus={cur >= 0 && cur < 3 ? cur : cur === 3 && t < chk[3] + 0.4 ? 3 : undefined} />
    <Svg>
      <g opacity={rp(t, b[0] - 0.15, 0.3)}><Lb x={xs[0]} y={y} s={`+$${Math.round(v1)}M`} size={46} c={POS} w={300} />
        <Lb x={xs[0]} y={y + 50} s={`1 of ${fmtN(SRC.traded)}`} size={34} c={NEG} o={rp(t, b[3] - 0.1, 0.4)} />
        <line x1={xs[0] - 120} x2={xs[0] + 120} y1={y + 14} y2={y + 14} stroke={NEG} strokeWidth={2} opacity={rp(t, b[2] - 0.1, 0.3)} pathLength={1} strokeDasharray={`${rp(t, b[2] - 0.1, 0.4)} 1`} /></g>
      <g opacity={rp(t, b[5] - 0.15, 0.3)}><Lb x={xs[1]} y={y} s={`−${Math.abs(SRC.copy.avgPct)}%`} size={46} c={NEG} w={300} />
        <Lb x={xs[1]} y={y + 50} s="4 months" size={30} c={W(0.75)} o={rp(t, b[6] - 0.1, 0.4)} /></g>
      <g opacity={rp(t, b[7] - 0.15, 0.3)}><Lb x={xs[2]} y={y} s="≈ 1/10" size={46} c={GOLD} w={300} /><Lb x={xs[2]} y={y + 50} s="of the fee" size={30} c={W(0.75)} /></g>
      <g opacity={rp(t, b[8] - 0.1, 0.3)}>{[0, 1, 2].map((k) => { const ph = (Math.max(0, t - b[8]) * 0.7 + k / 3) % 1; return <circle key={k} cx={xs[3]} cy={y + 10} r={14 + ph * 50} fill="none" stroke={C.peach} strokeOpacity={0.5 * (1 - ph)} strokeWidth={2} />; })}
        <circle cx={xs[3]} cy={y + 10} r={10} fill={C.peach} /></g>
    </Svg></>;
};
