// PROP v1 · 07_why — why a prop firm pays for luck: its shape (loss capped at the fee, paid on the good runs) rewards swings;
// a smooth slow decline never hits the target and just pays $49 / mo; the 50-micro wall; capped loss + open upside needs an edge (mid CTA).
// Printed numbers: "$49 / mo" (SRC.topstep.monthly) · "$50K" (SRC.topstep.account) · 50 micros (SRC.micros) · 30 strategies (SRC.strategiesAtHighRisk) · 100 (spoken).
// Walks, payoff and bell shapes are illustrative geometry. The OpenHedge logo is ALONE in its frames (no other logo / photo).
import React from "react";
import { Svg, Lb, Big, Pill, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EIO, POS, NEG, C, PropPath, Reset, Coin, Link, Payoff, dr } from "../motifs";
import { QMark } from "../story";
import { LogoAt } from "../../gpt2/media";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake, Strike } from "../../exits1/figs/01";
import { Top100, Asym } from "../../exits1/figs/09";
import { Plug } from "../../exits1/figs/01";
import { SRC } from "../data";
import { walkPts, findSeed, Strands } from "./06";

type B = { t: number; b: number[] };
const OH = (t: number) => <LogoAt slug="openhedge" t={t} at={-1} x={1590} y={100} h={50} />;

// ── struct / capfee / payruns · the prop account walk; IMPACT on capfee: the loss wall becomes a hard floor + "max loss = the fee";
// CASH on payruns: the walk reaches the target (mint payout dot) and the payout flies along a Link to "payout".  b = [shape, capfee, fee, payruns, runs]
const SP = { x: 960, y: 480, w: 1300, h: 520, vol: 1.25 } as const;
const SPS = findSeed(SP, (w) => w.pays.length >= 2 && w.resets.length >= 1 && w.pays[0][2] > 130 && w.pays[0][2] < 200 && w.resets[0][2] < w.pays[0][2], 40);
const SPW = walkPts({ ...SP, seed: SPS });
export const Shape07: React.FC<B> = ({ t, b }) => {
  const [sh, cf, fe, pr, ru] = b; const ep = SPW.pays[0][2] / SPW.steps; const e = t < pr + 0.1 ? lerp(0, ep, rp(t, 0, pr + 0.1, (x) => x)) : lerp(ep, 1, rp(t, pr + 0.1, ru + 0.6 - pr));
  const fl = rp(t, cf - 0.05, 0.3); const fy = SP.y + SPW.dn; const sx = shake(t, cf, 12); const p0 = SPW.pays[0]; const wg = rp(t, sh, 0.5) * (1 - rp(t, sh + 0.6, 0.6));
  return <Svg>
    <g transform={`translate(${sx},0)`}>
      <PropPath t={t} x={SP.x} y={SP.y} w={SP.w} h={SP.h} vol={SP.vol} seed={SPS} e={e} />
      {wg > 0 && <><Glow d={`M290,${SP.y - SPW.up} H1630`} c={POS} sw={2 + 4 * wg} o={wg} /><Glow d={`M290,${fy} H1630`} c={NEG} sw={2 + 4 * wg} o={wg} /></>}
      <g opacity={fl}><Glow d={`M290,${fy} H1630`} c={NEG} sw={4.5} /><Reset x={220} y={fy} t={t} s={0.55} /></g>
    </g>
    {t >= cf && <Rings x={960} y={fy} t={t} at={cf} c={NEG} R={320} n={2} />}
    <Pill x={960} y={fy + 80} s="max loss = the fee" bg={NEG} size={34} o={rp(t, fe - 0.15, 0.35)} />
    {t >= pr && <><Rings x={p0[0]} y={p0[1]} t={t} at={pr + 0.1} c={POS} R={200} n={3} />
      <Link t={t} a={[p0[0], p0[1] - 14]} b={[1420, 165]} e={rp(t, pr + 0.1, 0.5)} c={POS} curve={-50} /></>}
    <Pill x={1520} y={160} s="payout" bg={POS} size={34} o={rp(t, pr + 0.35, 0.3)} />
    <Lb x={1520} y={220} s="good runs" size={28} c={W(0.8)} o={rp(t, ru - 0.2, 0.4)} />
  </Svg>;
};

// ── swings · two accounts: small swings (no payout) vs big swings (payout dots glow on "swings").  b = [rewards, swings]
const BIGS = findSeed({ x: 1060, y: 690, w: 1200, h: 260, vol: 1.6 }, (w) => w.pays.length >= 2, 7);
const BIGW = walkPts({ x: 1060, y: 690, w: 1200, h: 260, vol: 1.6, seed: BIGS });
const SMS = findSeed({ x: 1060, y: 290, w: 1200, h: 260, vol: 0.45 }, (w) => w.pays.length === 0 && w.resets.length === 0, 3);
export const Swing07: React.FC<B> = ({ t, b }) => {
  const [rw, sw] = b; const e = rp(t, 0, 1.7, EIO); const g = rp(t, sw - 0.1, 0.4);
  return <Svg>
    <PropPath t={t} x={1060} y={290} w={1200} h={260} vol={0.45} seed={SMS} e={e} o={lerp(1, 0.5, g)} />
    <PropPath t={t} x={1060} y={690} w={1200} h={260} vol={1.6} seed={BIGS} e={e} />
    <Pill x={250} y={290} s="small swings" size={30} o={rp(t, 0.1, 0.3)} />
    <Pill x={250} y={690} s="big swings" size={30} o={rp(t, 0.3, 0.3)} />
    {g > 0 && BIGW.pays.map((p, i) => <Rings key={i} x={p[0]} y={p[1]} t={t} at={sw + i * 0.12} c={POS} R={110} n={2} />)}
    <Pill x={250} y={770} s="rewarded" bg={POS} size={30} o={rp(t, rw, 0.4)} />
  </Svg>;
};

// ── slow / never / k49 / giveup · a smooth slow decline that never reaches the target (dashed gap + "never hits target");
// TICKING from k49: one coin a month flows into the Reset "$49 / mo"; on "give up" the line stops and fades.  b = [smooth, slowly, never, target, k49, fortynine, month, giveup, up]
const SLOW = Array.from({ length: 121 }, (_, k) => { const u = k / 120; return [lerp(260, 1400, u), 500 + u * 190 + 7 * Math.sin(u * 21 + 0.7)] as const; });
export const Slow07: React.FC<B> = ({ t, b }) => {
  const [smo, , nv, tg, k49, f49, , gu, up] = b; const e = rp(t, smo, gu - smo, (x) => x); const k = Math.round(e * 120); const hd = SLOW[k];
  const ng = rp(t, nv, 0.5); const stop = rp(t, gu, 0.6); const tr = Math.min(t, gu); const tick = t >= k49 ? Math.floor((Math.min(t, gu) - k49) / 0.5) : -1;
  return <Svg>
    <Glow d="M240,250 H1440" c={POS} sw={2.2} /><Lb x={1460} y={260} s="target" size={30} c={POS} a="start" />
    <path d="M240,790 H1440" fill="none" stroke={NEG} strokeWidth={2.2} strokeDasharray="10 8" /><Lb x={1460} y={800} s="loss limit" size={30} c={NEG} a="start" />
    <g opacity={1 - 0.6 * stop}><Glow d={path(SLOW.slice(0, k + 1))} c="#fff" sw={2.4} /><circle cx={hd[0]} cy={hd[1]} r={7} fill={stop > 0 ? NEG : "#fff"} /></g>
    <Lb x={300} y={460} s="smooth" size={30} c={W(0.75)} a="start" o={rp(t, smo, 0.4)} />
    <g opacity={ng * (1 - stop)}><line x1={hd[0]} x2={hd[0]} y1={hd[1] - 16} y2={262} stroke={W(0.6)} strokeWidth={1.6} strokeDasharray="5 7" />
      <path d={`M${hd[0] - 14},236 L${hd[0] + 14},264 M${hd[0] + 14},236 L${hd[0] - 14},264`} stroke={NEG} strokeWidth={4} strokeLinecap="round" opacity={rp(t, tg - 0.1, 0.3)} /></g>
    <Pill x={720} y={180} s="never hits target" size={32} o={rp(t, nv, 0.35)} />
    {/* month ticks along the floor of the chart, each one a $49 coin into the Reset */}
    {Array.from({ length: Math.max(0, tick + 1) }, (_, i) => { const x = 300 + ((i * 97) % 1100); const u = c01((Math.min(t, gu + 0.6) - k49 - i * 0.5) / 0.5);
      return <g key={i}><line x1={x} x2={x} y1={860} y2={880} stroke={C.peach} strokeWidth={2} opacity={0.7} />
        {u < 1 && <circle cx={lerp(x, 1690, u)} cy={lerp(860, 500, u) - Math.sin(u * Math.PI) * 120} r={7} fill={NEG} />}</g>; })}
    <g opacity={rp(t, k49 - 0.2, 0.4)}>
      <TickRing x={1690} y={500} r={130} t={0} n={12} major={1} c={W(0.55)} spin={0} />
      <g transform={`rotate(${Math.max(0, tick) * 30} 1690 500)`}><line x1={1690} y1={370} x2={1690} y2={345} stroke={C.peach} strokeWidth={4} strokeLinecap="round" /></g>
      <Reset x={1690} y={500} t={tr} s={1.1} label={t >= f49 - 0.1 ? `$${SRC.topstep.monthly} / mo` : undefined} />
    </g>
    <Pill x={hd[0] - 60} y={hd[1] - 70} s="give up" bg={NEG} size={32} o={rp(t, up - 0.3, 0.35)} />
  </Svg>;
};

// ── wall / m50 / thirty / runout · IMPACT: the $50K account's 50 micro-contract slots slam in against a hard wall ("50" lands on "fifty");
// 30 strategies at high risk fill the slots; BLIP on runout: full — the remaining strategies get nothing.
// b = [hard, wall, m50, k50K, fifty, micro, thirty, thirtyW, high, runout, contracts, strategies]
const SLOTS = SRC.micros, SX0 = 420, SDX = 24, SY0 = 520;
const ALLOC = (() => { const R = rng(50); const out: number[] = []; let s = 0; while (s < SLOTS) { const k = Math.min(SLOTS - s, 1 + Math.floor(R() * 3)); out.push(k); s += k; } return out; })(); // contracts per served strategy (illustrative)
const CUM = ALLOC.reduce<number[]>((a, k) => [...a, (a[a.length - 1] ?? 0) + k], []);
const SDOT = (j: number) => [600 + (j % 10) * 92, 190 + Math.floor(j / 10) * 56] as const;
export const Wall07: React.FC<B> = ({ t, b }) => {
  const [, wa, m5, k50, f50, mi, th, thW, hi, ro, , stg] = b; const wl = rp(t, wa - 0.1, 0.6, EIO); const sl = rp(t, m5 - 0.1, 0.25); const sx = shake(t, m5, 14);
  const fill = Math.round(SLOTS * rp(t, thW + 0.3, ro - thW - 0.3, (x) => x)); const full = t >= ro; const nS = SRC.strategiesAtHighRisk;
  const served = CUM.filter((c) => c <= fill).length; const cur = served < ALLOC.length ? served : -1; const bl = full && t < ro + 0.8 ? (Math.floor((t - ro) * 10) % 2 ? 0.4 : 1) : 1;
  return <Svg>
    <g transform={`translate(${sx},0)`}>
      <g opacity={wl}><Glow d={`M1660,${780 - 400 * wl} V780`} c={full ? NEG : "#fff"} sw={4} />
        {Array.from({ length: 9 }, (_, i) => <line key={i} x1={1664} x2={1690} y1={400 + i * 45} y2={385 + i * 45} stroke={W(0.4)} strokeWidth={1.5} opacity={wl} />)}</g>
      <g opacity={sl} transform={`translate(0,${(1 - sl) * -60})`}>
        {Array.from({ length: SLOTS }, (_, i) => { const on = i < fill; return <rect key={i} x={SX0 + i * SDX} y={SY0} width={SDX - 4} height={60} rx={4}
          fill={on ? (full ? NEG : C.peach) : "none"} fillOpacity={on ? (full ? 0.55 * bl : 0.5) : 0} stroke={on ? (full ? NEG : C.peach) : W(0.45)} strokeWidth={1.4} />; })}
      </g>
    </g>
    <Pill x={1040} y={460} s={`$${SRC.topstep.account / 1000}K account`} size={32} o={rp(t, k50 - 0.1, 0.35)} />
    <g opacity={rp(t, f50 - 0.1, 0.25)} transform={`translate(240,0) scale(${t >= f50 ? 0.9 + 0.1 * slam(t, f50) : 1}) translate(-240,0)`}><Big x={240} y={600} s={`${SLOTS}`} size={120} /></g>
    <Lb x={240} y={650} s="micro contracts" size={30} c={W(0.85)} o={rp(t, mi - 0.1, 0.35)} />
    <g opacity={rp(t, th - 0.1, 0.4)}>
      <Big x={240} y={280} s={`${Math.round(count(t, th, Math.max(0.3, thW - th), nS))}`} size={110} />
      <Lb x={240} y={325} s="strategies" size={30} c={W(0.85)} />
      {Array.from({ length: nS }, (_, j) => { const [x, y] = SDOT(j); const e = rp(t, th + j * 0.02, 0.3); const ok = j < served; const left = full && j >= ALLOC.length;
        return <g key={j} opacity={e}>{left ? <circle cx={x} cy={y} r={11} fill="none" stroke={NEG} strokeWidth={2} strokeDasharray="4 4" opacity={stg > 0 && t > stg ? 0.6 + 0.4 * Math.sin(t * 8) : 1} />
          : <circle cx={x} cy={y} r={9} fill={ok ? C.peach : "#fff"} opacity={ok ? 1 : 0.7} />}</g>; })}
      {cur >= 0 && t > thW + 0.3 && !full && (() => { const [x, y] = SDOT(cur); const sx0 = SX0 + (CUM[cur] - ALLOC[cur]) * SDX + 10; return <Link t={t} a={[x, y + 12]} b={[sx0, SY0 - 6]} e={1} c={C.peach} dots={3} />; })()}
    </g>
    <Pill x={240} y={395} s="high risk" bg={NEG} size={30} o={rp(t, hi - 0.1, 0.35)} />
    {full && <Rings x={1660} y={550} t={t} at={ro} c={NEG} R={220} n={2} />}
    <Pill x={1040} y={680} s="out of contracts" bg={NEG} size={34} o={rp(t, ro + 0.1, 0.3)} />
  </Svg>;
};

// ── bridge · nine lines merge into one; the "edge" slot stays an empty dashed ring, struck on "edge".  b = [edge]
export const Bridge07: React.FC<B> = ({ t, b }) => {
  const [ed] = b; const m = rp(t, 0.2, 0.8, EIO); const st = rp(t, ed, 0.35, EIO);
  return <Svg>
    <Strands t={t} x0={260} x1={820} y={470} n={9} gap={26} amp={14} e={rp(t, 0, 0.6)} merge={m} mx={960} my={470} />
    <Glow d="M960,470 H1210" c={W(0.9)} sw={2.4} e={rp(t, 0.8, 0.5)} />
    <Lb x={960} y={420} s="the mix" size={30} c="#fff" o={rp(t, 0.8, 0.4)} />
    <circle cx={1400} cy={470} r={110} fill="none" stroke={W(0.55)} strokeWidth={2} strokeDasharray="8 8" transform={`rotate(${t * 20} 1400 470)`} opacity={rp(t, 0.3, 0.4)} />
    <Lb x={1400} y={482} s="edge" size={40} c={W(0.8)} o={rp(t, 0.3, 0.4)} />
    <Link t={t} a={[1215, 470]} b={[1285, 470]} e={rp(t, 1.0, 0.4)} c={W(0.4)} dots={2} />
    <Strike x0={1300} y0={560} x1={1500} y1={380} e={st} />
    <Pill x={1400} y={660} s="no edge created" bg={NEG} size={32} o={rp(t, ed + 0.1, 0.35)} />
  </Svg>;
};

// ── shape / inside · the option hockey stick: the account (left) links into it; "capped loss" (coral floor) on "capped", "open upside" on "open";
// mint check on "right"; then the account turns into a coin (struck on "coin") while the outcome bell slides right on "edge".
// b = [capped, open, shape, right, inside, edge, coin]
const PX = 1100, PY = 520, PW = 1000, PH = 520, PK = (PH * 0.44) / 0.8, FLOOR = PY + 0.2 * PK;
export const ShapeOpt07: React.FC<B> = ({ t, b }) => {
  const [ca, op, sh, ri, ins, ed, co] = b; const coin = rp(t, ins, 0.6); const bs = lerp(0, 160, rp(t, ed, 0.9, EIO)); const ck = rp(t, ri - 0.1, 0.35);
  const bell = Array.from({ length: 81 }, (_, i) => { const u = -1 + i / 40; return [PX + bs + u * 260, 800 - Math.exp(-0.5 * (u / 0.38) ** 2) * 90] as const; });
  return <><Svg>
    <g opacity={(1 - coin) * 0.8}><PropPath t={t} x={360} y={470} w={400} h={280} vol={1.3} seed={SPS} e={1} /></g>
    <Coin x={360} y={470} t={t} r={110} e={coin} />
    <Strike x0={250} y0={560} x1={470} y1={380} e={rp(t, co - 0.05, 0.3, EIO)} />
    <Link t={t} a={[580, 470]} b={[PX - 60, FLOOR - 30]} e={rp(t, 0, 0.6)} curve={-40} />
    <Payoff t={t} kind="longCall" id="p07s" x={PX} y={PY} w={PW} h={PH} e={rp(t, 0, 0.9, EIO)} sw={3 + 1.5 * ck * (1 - rp(t, ri + 0.4, 0.5))} />
    {t >= ca && <Rings x={PX - 250} y={FLOOR} t={t} at={ca} c={NEG} R={180} n={2} />}
    <Pill x={PX - 250} y={FLOOR + 70} s="capped loss" bg={NEG} size={32} o={rp(t, ca - 0.05, 0.35)} />
    <g opacity={rp(t, op - 0.05, 0.4)}><path d={`M${PX + PW / 2 - 20},${PY - 0.78 * PK} L${PX + PW / 2 + 60},${PY - 0.78 * PK - 80}`} stroke={POS} strokeWidth={4} strokeLinecap="round" />
      <path d={`M${PX + PW / 2 + 26},${PY - 0.78 * PK - 82} L${PX + PW / 2 + 62},${PY - 0.78 * PK - 82} L${PX + PW / 2 + 62},${PY - 0.78 * PK - 46}`} fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      <Pill x={PX + 260} y={190} s="open upside" bg={POS} size={32} /></g>
    <g opacity={ck} transform={`translate(${PX - 120},190) scale(${0.6 + 0.4 * ck})`}><circle r={34} fill={POS} /><path d="M-15,1 L-4,12 L16,-10" fill="none" stroke="#0A0A0A" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>
    <Lb x={PX - 120} y={260} s="right shape" size={30} c={POS} o={rp(t, sh - 0.1, 0.4)} />
    <g opacity={rp(t, ins - 0.1, 0.5)}><line x1={PX - 300} x2={PX + 460} y1={800} y2={800} stroke={W(0.4)} strokeWidth={1.2} />
      <Glow d={path(bell)} c={t >= ed ? POS : W(0.8)} sw={2.2} />
      <Lb x={PX - 330} y={808} s="outcomes" size={28} c={W(0.7)} a="end" /></g>
    <Pill x={PX + bs + 300} y={720} s="edge" bg={POS} size={32} o={rp(t, ed, 0.35)} />
  </Svg></>;
};

// ── agent · BIG REVEAL (mid CTA): the OpenHedge logo ALONE in an orbit of rings; "founder" on "founded"; the right shape underneath.  b = [oh, founded]
export const Agent07: React.FC<B> = ({ t, b }) => {
  const [, fd] = b; const e = rp(t, 0, 0.9, EIO);
  return <><Svg>
    <Rings x={960} y={330} t={t} at={0.02} c={C.peach} R={520} n={4} /><Rays x={960} y={330} t={t} at={0.02} c={C.peach} n={24} r0={150} r1={260} />
    <g opacity={e}><ellipse cx={960} cy={330} rx={440 * e} ry={160 * e} fill="none" stroke={W(0.25)} strokeDasharray="2 8" />
      <TickRing x={960} y={330} r={330} t={t} n={120} major={10} c={W(0.3)} e={e} />
      {Array.from({ length: 6 }, (_, i) => { const a = t * 0.6 + (i / 6) * Math.PI * 2; return <circle key={i} cx={960 + Math.cos(a) * 440 * e} cy={330 + Math.sin(a) * 160 * e} r={5} fill={i % 2 ? C.peach : W(0.7)} />; })}</g>
    <Pill x={960} y={560} s="founder" size={34} o={rp(t, fd - 0.1, 0.35)} />
    <g opacity={rp(t, 0.8, 0.6)}><Payoff t={t} kind="longCall" id="p07a" x={960} y={780} w={560} h={200} mono={POS} e={rp(t, 0.8, 0.9, EIO)} axis={false} /></g>
  </Svg><LogoAt slug="openhedge" t={t} at={0.05} x={960} y={330} h={120} /></>;
};
export const Funds07: React.FC<B> = ({ t, b }) => <><Top100 t={t} b={[b[0]]} />{OH(t)}</>;
// filter · SCAN line sweeps the 100 dots, then the sieve (Asym) keeps the asymmetric few; "hard rules".  b = [asymmetric, hard]
export const Filter07: React.FC<B> = ({ t, b }) => { const sc = rp(t, 0, 1.1, EIO);
  return <><Asym t={t} b={[b[0]]} /><Svg>
    {sc > 0 && sc < 1 && <><line x1={lerp(160, 880, sc)} x2={lerp(160, 880, sc)} y1={120} y2={600} stroke={C.peach} strokeWidth={3} /><rect x={lerp(160, 880, sc) - 40} y={120} width={40} height={480} fill={C.peach} fillOpacity={0.08} /></>}
    <Pill x={510} y={700} s="hard rules" size={32} o={rp(t, b[1], 0.4)} />
  </Svg>{OH(t)}</>; };
// plug · PLUG clicks on the cue (layers); "</>" struck on "code"; line runs on "anything"; second pulse on "plug".  b = [code, anything, plug]
export const Plug07: React.FC<B> = ({ t, b }) => <><Plug t={t} click={0.18} bRun={b[1]} bCode={b[0]} /><Svg><Rings x={1060} y={440} t={t} at={b[2]} c={POS} R={380} n={3} /></Svg>{OH(t)}</>;

// ── back / timing · the viewer (thin glyph) links to a 12-month row of dashed slots; on "regular" mint payout marks land evenly (the wish, no values).
// b = [viewer, wanted, regular, payouts]
export const Back07: React.FC<B> = ({ t, b }) => {
  const [vi, wa, re] = b; const g = rp(t, vi - 0.2, 0.5);
  return <Svg>
    <g opacity={g} transform={`translate(360,450)`}><circle cy={-70} r={46} fill="none" stroke="#fff" strokeWidth={2.4} /><path d="M-90,80 C-90,-10 90,-10 90,80" fill="none" stroke="#fff" strokeWidth={2.4} />
      <circle r={150} fill="none" stroke={W(0.25)} strokeDasharray="3 8" transform={`rotate(${t * 12})`} /></g>
    <Lb x={360} y={660} s="the viewer" size={30} c="#fff" o={g} />
    <Link t={t} a={[520, 450]} b={[680, 450]} e={rp(t, wa - 0.3, 0.5)} c={C.peach} />
    {Array.from({ length: 12 }, (_, i) => { const x = 740 + i * 82; const e = rp(t, wa - 0.2 + i * 0.03, 0.3); const p = rp(t, re + i * 0.06, 0.3);
      return <g key={i} opacity={e}><circle cx={x} cy={450} r={26} fill="none" stroke={W(0.5)} strokeWidth={1.6} strokeDasharray="4 5" />
        {p > 0 && <circle cx={x} cy={450} r={12 * p} fill={POS} opacity={0.85} />}</g>; })}
    <Lb x={1191} y={520} s="12 months" size={28} c={W(0.6)} o={rp(t, wa, 0.4)} />
    <Pill x={1191} y={340} s="regular payouts" bg={POS} size={34} o={rp(t, re - 0.1, 0.35)} />
  </Svg>;
};

// ── hook · RISER: one account splits into five separate accounts (five small walks), "?" on "account".  b = [each, own]
export const Hook07: React.FC<B> = ({ t, b }) => {
  const [ea, ow] = b; const sp = rp(t, ea - 0.2, 1.0, EIO); const ys = [210, 330, 450, 570, 690];
  return <Svg>
    {ys.map((y, i) => { const yy = lerp(450, y, sp); return <g key={i} opacity={i === 2 ? 1 : sp}>
      <rect x={300} y={yy - 50} width={860} height={100} rx={18} fill="rgba(4,9,13,0.45)" stroke={W(0.4)} strokeWidth={1.4} />
      <PropPath t={t} x={730} y={yy + 6} w={760} h={120} vol={1.4} seed={70 + i * 5} e={rp(t, 0.2 + i * 0.1, 1.6, EIO)} walls={0.6} /></g>; })}
    <Pill x={730} y={830} s="its own account" size={32} o={rp(t, ow - 0.2, 0.35)} />
    <QMark t={t} fs={false} x={1500} y={460} size={280} at={ow - 0.3} />
  </Svg>;
};
