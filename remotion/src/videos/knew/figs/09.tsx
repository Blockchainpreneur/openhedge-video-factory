// KNEW v1 · 09_finale — native figures (filter-free). Printed numbers: 41 hours, 35% / 79% / 98.5% (US strikes Iran?, SRC.iran.odds), "same 10 min" (SRC.fed.leadLag).
// Verdict pills: Fed "same 10 min", Election "futures ahead", War "then coin flip", Weekends "markets closed" (same wording as 08). Everything else is schematic geometry.
import React from "react";
import { Svg, Lb, Big, TickRing, W, rp, lerp, c01, rng, EIO, GOLD, TEAL, Pulse, Link, Strike, POS, NEG, C, display, Thermo, count } from "../motifs";
import { QMark, Promises4, TEST_COL } from "../story";
import { PromiseHit } from "../../gpt7/figs/01";
import { SRC } from "../data";
import { WeekDialF, Wedge, Lock, Pop, PPill, ov, SAT_STRIKE, SUN_OPEN, wpt } from "./08";

const IR = SRC.iran;
const slamK = (t: number, at: number) => (t < at ? 1 : 1 + 0.35 * Math.pow(1 - rp(t, at, 0.35, EIO), 2));

/** WhoFirst variant (identical geometry to motifs WhoFirst): needle travels through `stops` [{at, p}] (from the previous p, not from 0). */
const WhoFirstV: React.FC<{ t: number; stops: { at: number; p: number }[]; x?: number; y?: number; w?: number; e?: number }> = ({ t, stops, x = 960, y = 760, w = 1100, e = 1 }) => {
  let p = stops[0].p; stops.forEach((s, i) => { if (i) p = lerp(p, s.p, rp(t, s.at, 0.9, EIO)); });
  const px = x + p * w / 2; const col = p < -0.2 ? GOLD : p > 0.2 ? POS : "#fff";
  return <g opacity={c01(e * 2)}>
    <line x1={x - w / 2} x2={x + w / 2} y1={y} y2={y} stroke={W(0.45)} strokeWidth={1.6} />
    {Array.from({ length: 21 }, (_, i) => <line key={i} x1={x - w / 2 + (i / 20) * w} x2={x - w / 2 + (i / 20) * w} y1={y - (i % 10 ? 8 : 18)} y2={y + (i % 10 ? 8 : 18)} stroke={W(i % 10 ? 0.3 : 0.7)} strokeWidth={1.4} />)}
    <Lb x={x - w / 2} y={y + 56} s="futures first" size={30} c={GOLD} />
    <Lb x={x} y={y + 56} s="same time" size={30} c={W(0.7)} />
    <Lb x={x + w / 2} y={y + 56} s="odds first" size={30} c={POS} />
    <path d={`M${px},${y - 30} L${px - 16},${y - 58} L${px + 16},${y - 58} Z`} fill={col} />
    <circle cx={px} cy={y} r={10 + 2 * Math.sin(t * 5)} fill={col} />
    <circle cx={px} cy={y} r={26} fill="none" stroke={col} strokeOpacity={0.4} strokeWidth={1.5} />
  </g>;
};
export const needleX = (t: number, stops: { at: number; p: number }[], x: number, w: number) => { let p = stops[0].p; stops.forEach((s, i) => { if (i) p = lerp(p, s.p, rp(t, s.at, 0.9, EIO)); }); return x + p * w / 2; };

// ═════════ answer / open · "?" becomes "!" (big_reveal + ding at 0.3); "know first" struck; the week clock lands with "OPEN first" (impact_heavy at b[2]).
//   b = [doesnt, know, open, openW, first]
export const Answer09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const dx = 1330, dy = 470; const de = rp(t, b[2] - 0.35, 0.5, EIO); const hit = t >= b[2];
  return <Svg>
    <QMark t={t} x={520} y={400} size={300} at={0} bang={0.3} fs={false} />
    <PPill t={t} at={0.1} x={520} y={130} s="Polymarket" size={34} />
    <Pop x={520} y={700} t={t} at={b[1] - 0.2}><Big x={520} y={730} s="know first" size={84} /></Pop>
    <Strike x={520} y={705} w={420} t={t} at={b[1] + 0.2} />
    <Link x1={700} y1={400} x2={dx - 300} y2={dy} t={t} at={b[2] - 0.2} d={0.4} c={POS} bend={-0.1} />
    <g transform={`translate(${dx},${dy}) scale(${lerp(0.7, 1, de) * slamK(t, b[2])}) translate(${-dx},${-dy})`} opacity={de}>
      <WeekDialF t={t} x={dx} y={dy} r={230} e={de} glow={hit ? 0.6 + 0.4 * Math.sin(t * 3) : 0} />
    </g>
    {hit && <Pulse x={dx} y={dy} t={t} at={b[2]} c={POS} R={420} n={3} />}
    <Pop x={dx} y={dy} t={t} at={b[3] - 0.1}><Big x={dx} y={dy + 10} s="OPEN" size={104} c={POS} /></Pop>
    <Pop x={dx} y={dy + 60} t={t} at={b[4] - 0.1}><Lb x={dx} y={dy + 70} s="first" size={44} c="#fff" /></Pop>
  </Svg>;
};

// ═════════ fed … cant · the recap scoreboard: 4 round tiles + WhoFirst needle visiting 0 / −0.7 / 0 / +0.8, verdict pills; padlock slams on Weekends (impact_metal at b[10]).
//   b = [bonds, together, elec, futures, ahead, war, same, coin, wknd, closed, cant, trade]
const TILES = [{ k: "Fed", n: 1 }, { k: "Election", n: 2 }, { k: "War", n: 3 }, { k: "Weekends", n: 5 }];
export const Recap09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const xs = [360, 760, 1160, 1560], ty = 280, nx = 960, nw = 1300, ny = 780;
  const stage = [0, b[2], b[5], b[8]]; const cur = stage.filter((s) => t >= s).length - 1;
  const stops = [{ at: 0, p: 0 }, { at: b[2], p: -0.7 }, { at: b[5], p: 0 }, { at: b[8], p: 0.8 }];
  const px = needleX(t, stops, nx, nw); const cant = t >= b[10];
  const verdict = [{ s: "same 10 min", at: b[1] - 0.3, bg: "#fff" }, { s: "futures ahead", at: b[4] - 0.3, bg: GOLD }, { s: t < b[7] - 0.1 ? "same 10 min" : "then coin flip", at: b[6] - 0.2, bg: t < b[7] - 0.1 ? "#fff" : NEG }, { s: "markets closed", at: b[9] - 0.3, bg: POS }];
  const coin = Math.abs(Math.cos((t - b[7]) * 7));
  return <Svg>
    {TILES.map((T, i) => { const col = [TEAL, GOLD, NEG, POS][i] ?? TEST_COL[i]; const on = i === cur; const done = i < cur; const s = ov(t, stage[i] - 0.15 + (i === 0 ? 0.15 : 0), 0.5);
      const x = xs[i];
      return <g key={T.k} opacity={on ? 1 : done ? 0.55 : 0.3}>
        <g transform={`translate(${x},${ty}) scale(${on ? Math.max(0.6, s) : 0.85})`}>
          <circle r={92} fill="rgba(4,9,13,0.5)" stroke={on ? col : W(0.4)} strokeWidth={on ? 3 : 1.4} />
          {on && [0, 1].map((j) => { const ph = ((t * 0.6) + j / 2) % 1; return <circle key={j} r={92 + ph * 60} fill="none" stroke={col} strokeOpacity={0.35 * (1 - ph)} strokeWidth={1.5} />; })}
          {i === 2 && t >= b[7] ? <ellipse rx={46 * coin + 3} ry={46} fill="none" stroke={NEG} strokeWidth={3} /> :
            <text y={24} textAnchor="middle" fill={col} fontFamily={display} fontWeight={300} fontSize={72}>{T.n}</text>}
        </g>
        <TickRing x={x} y={ty} r={112} t={t + i} n={48} major={6} c={W(0.25)} spin={on ? 12 : 3} />
        <Lb x={x} y={ty + 170} s={T.k} size={36} c={on ? "#fff" : W(0.8)} />
      </g>; })}
    {verdict.map((v, i) => i <= cur && <PPill key={i} t={t} at={v.at} x={xs[i]} y={ty + 250} s={v.s} bg={v.bg} size={32} o={i === cur ? 1 : 0.6} />)}
    {/* the active tile feeds the needle */}
    <Link x1={xs[cur]} y1={ty + 290} x2={px} y2={ny - 70} t={t} at={stage[cur] + 0.1} d={0.4} c={[TEAL, GOLD, NEG, POS][cur]} bend={0.1} />
    <WhoFirstV t={t} stops={stops} x={nx} y={ny} w={nw} e={rp(t, 0, 0.5)} />
    {/* can't trade: padlock on the Weekends tile */}
    {t >= b[10] - 0.2 && <g transform={`translate(${xs[3]},${ty}) scale(${lerp(1.8, 1, rp(t, b[10] - 0.2, 0.2, EIO)) * slamK(t, b[10])}) translate(${-xs[3]},${-ty})`}>
      <Lock x={xs[3]} y={ty - 10} s={1.2} shut={rp(t, b[10] - 0.05, 0.15)} /></g>}
    {cant && <Pulse x={xs[3]} y={ty} t={t} at={b[10]} c={NEG} R={260} n={3} />}
    <PPill t={t} at={b[11] - 0.2} x={1560} y={130} s="can't trade" bg={NEG} size={40} />
  </Svg>;
};

/** The 41-hour callback on the week clock: hand Sat 1:10 am → mint wedge to Sun 6 pm, counter "41" + "hours early", futures arc asleep. b = [hours, early, asleep, market, asleepW] */
export const Callback09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const x = 640, y = 470, r = 280; const sw = rp(t, 0, Math.max(0.8, b[0] + 0.3), EIO); const sleep = rp(t, b[2], 0.6);
  const h = Math.round(count(t, 0, Math.max(0.6, b[0]), SRC.weekend.closedHours)); const zz = wpt(x, y, 140, r * 0.78);
  return <Svg>
    <WeekDialF t={t} x={x} y={y} r={r} now={lerp(SAT_STRIKE, SUN_OPEN, sw)} fut={1 - 0.75 * sleep} label={t >= b[1] ? "41 hours" : undefined} />
    <Wedge x={x} y={y} r={r} h0={SAT_STRIKE} h1={SUN_OPEN} e={sw} t={t} />
    <g opacity={sleep}>{[0, 1, 2].map((k) => { const ph = ((t * 0.5) + k / 3) % 1; return <text key={k} x={zz[0] - 10 + k * 26 + ph * 30} y={zz[1] - 30 - ph * 70} fill={GOLD} fillOpacity={1 - ph} fontFamily={display} fontSize={30 + k * 8}>z</text>; })}</g>
    <Big x={1450} y={460} s={`${h}`} size={190} c={POS} />
    <Pop x={1450} y={530} t={t} at={b[1] - 0.2}><Lb x={1450} y={540} s="hours early" size={44} c="#fff" /></Pop>
    <Link x1={wpt(x, y, 150, r * 0.7)[0]} y1={wpt(x, y, 150, r * 0.7)[1]} x2={1300} y2={400} t={t} at={0.4} d={0.5} c={POS} bend={-0.2} />
    <PPill t={t} at={b[3] - 0.2} x={1450} y={680} s="other market" bg={GOLD} size={36} />
    <PPill t={t} at={b[4] - 0.2} x={1450} y={770} s="asleep" size={36} />
  </Svg>;
};

// ═════════ thermo / plain · read it like a thermometer: the Iran odds (sourced 35 → 79 → 98.5) step on spoken words; a seconds ring ticks every second.
//   b = [thermometer, believe, every, second, plain, numbers]
export const Thermo09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const o = IR.odds; const v = t < b[1] ? o[0].v : t < b[3] ? o[1].v : o[2].v; const from = t < b[1] ? 0 : t < b[3] ? o[0].v : o[1].v; const at = t < b[1] ? 0.2 : t < b[3] ? b[1] : b[3];
  const lab = t < b[1] ? o[0].t : t < b[3] ? o[1].t : o[2].t;
  const cx = 1340, cy = 450, R = 220; const sec = Math.floor(t); const fr = t - sec; const step = sec + Math.min(1, fr / 0.18) * (1 + 0.15 * Math.sin(Math.min(1, fr / 0.18) * Math.PI));
  const ha = -Math.PI / 2 + (step / 60) * Math.PI * 2; const ringE = 0.35 * rp(t, 0.3, 0.6) + 0.65 * rp(t, b[2] - 0.6, 0.6, EIO);
  return <Svg>
    <PPill t={t} at={0.1} x={560} y={170} s={IR.market} size={32} />
    <Thermo t={t} x={500} y={780} h={520} v={v} from={from} at={at} d={0.7} big={110} />
    <Pop x={500} y={840} t={t} at={at}><Lb x={500} y={850} s={lab} size={32} c={W(0.8)} /></Pop>
    <PPill t={t} at={b[0] - 0.2} x={1340} y={150} s="a thermometer" size={34} o={1 - rp(t, b[1] - 0.2, 0.3)} />
    <PPill t={t} at={b[1] - 0.2} x={1340} y={150} s="what people believe" bg={POS} size={34} />
    <g opacity={ringE}>
      <TickRing x={cx} y={cy} r={R} t={0} n={60} major={5} c={W(0.5)} spin={0} />
      {Array.from({ length: 60 }, (_, i) => { const a = -Math.PI / 2 + (i / 60) * Math.PI * 2; const lit = i <= sec % 60;
        return lit ? <circle key={i} cx={cx + Math.cos(a) * (R - 18)} cy={cy + Math.sin(a) * (R - 18)} r={4} fill={POS} opacity={0.5 + 0.5 * (i === sec % 60 ? 1 : 0)} /> : null; })}
      <line x1={cx} y1={cy} x2={cx + Math.cos(ha) * (R - 30)} y2={cy + Math.sin(ha) * (R - 30)} stroke={POS} strokeWidth={3} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={8} fill={POS} />
      <Pulse x={cx + Math.cos(ha) * (R - 18)} y={cy + Math.sin(ha) * (R - 18)} t={fr} at={0} c={POS} R={50} n={1} />
    </g>
    <PPill t={t} at={b[3] - 0.15} x={cx} y={cy + R + 80} s="every second" bg={POS} size={36} />
    <Link x1={620} y1={300} x2={cx - R - 20} y2={cy} t={t} at={b[2]} d={0.5} c={POS} bend={-0.15} />
    <PPill t={t} at={b[4] - 0.1} x={cx} y={cy + R + 160} s="plain numbers" size={34} />
  </Svg>;
};

// ═════════ poll / crystal · everyone pays to answer (coins flow from a crowd ring into the ballot), not a crystal ball (struck).
//   b = [honest, poll, everyone, pays, answer, crystal, dont, ball]
const CROWD = (() => { const q = rng(9); return Array.from({ length: 28 }, (_, i) => ({ a: Math.PI * (1.05 + 0.9 * (i / 27)) + (q() - 0.5) * 0.05, r: 300 + q() * 40, ph: q() })); })();
export const Poll09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const bx = 620, by = 520; const pay = rp(t, b[3] - 0.3, 0.4); const cr = ov(t, b[5] - 0.1, 0.6); const kx = 1400, ky = 430;
  return <Svg>
    <TickRing x={bx} y={by} r={150} t={t} n={72} major={6} c={W(0.5)} e={rp(t, 0, 0.6)} />
    <circle cx={bx} cy={by} r={120} fill="rgba(4,9,13,0.5)" stroke={POS} strokeWidth={2.4} opacity={rp(t, 0.1)} />
    <rect x={bx - 60} y={by - 6} width={120} height={12} rx={6} fill={POS} opacity={rp(t, 0.3)} />
    {CROWD.map((p, i) => { const x0 = bx + Math.cos(p.a) * p.r, y0 = by + Math.sin(p.a) * p.r * 0.85; const e = ov(t, b[0] - 0.2 + i * 0.05, 0.4);
      const ph = ((t * 0.6) + p.ph) % 1; return <g key={i}>
        <circle cx={x0} cy={y0} r={9 * e} fill="none" stroke="#fff" strokeWidth={2} opacity={e > 0 ? 0.8 : 0} />
        {pay > 0 && <circle cx={lerp(x0, bx, ph)} cy={lerp(y0, by, ph) - Math.sin(ph * Math.PI) * 30} r={6} fill={GOLD} opacity={pay * (1 - ph * 0.6)} />}
      </g>; })}
    <PPill t={t} at={b[0] - 0.2} x={bx} y={150} s="most honest poll" size={36} />
    <PPill t={t} at={b[3] - 0.2} x={bx} y={780} s="everyone pays to answer" bg={GOLD} size={36} />
    {/* crystal ball */}
    {cr > 0 && <g transform={`translate(${kx},${ky}) scale(${cr}) translate(${-kx},${-ky})`}>
      <circle cx={kx} cy={ky} r={150} fill="rgba(4,9,13,0.5)" stroke={W(0.85)} strokeWidth={2.6} />
      {[0, 1, 2].map((k) => <ellipse key={k} cx={kx + 20 * Math.sin(t * 1.3 + k * 2)} cy={ky + 10 * Math.cos(t * 1.1 + k)} rx={110 - k * 28} ry={50 - k * 12} fill="none" stroke={[POS, GOLD, W(0.6)][k]} strokeOpacity={0.6} strokeWidth={1.6} transform={`rotate(${t * 20 + k * 60} ${kx} ${ky})`} />)}
      <path d={`M${kx - 110},${ky + 200} L${kx - 80},${ky + 145} L${kx + 80},${ky + 145} L${kx + 110},${ky + 200} Z`} fill="none" stroke={W(0.85)} strokeWidth={2.6} />
    </g>}
    {t >= b[6] && <line x1={kx - 210} y1={ky + 170} x2={kx - 210 + 420 * rp(t, b[6], 0.35, EIO)} y2={ky + 170 - 340 * rp(t, b[6], 0.35, EIO)} stroke={NEG} strokeWidth={7} strokeLinecap="round" />}
    <PPill t={t} at={b[7] - 0.2} x={kx} y={720} s="not a crystal ball" bg={NEG} size={38} />
    <Link x1={bx + 170} y1={by - 20} x2={kx - 170} y2={ky} t={t} at={b[5]} d={0.5} c={W(0.6)} bend={-0.15} />
  </Svg>;
};

// ═════════ rule / stamp · ONE RULE: the seal ring (riser ends, seal_press at b[0]) "know first ≠ trade first"; the 41-hour closed sector behind (callback).
//   b = [stamp, knowing, nothing, trade]
export const Stamp09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const cx = 960, cy = 480, R = 300; const pre = rp(t, b[0] - 1, 1, (x) => x * x); const land = t >= b[0]; const s = land ? slamK(t, b[0]) : lerp(1.7, 1.05, pre);
  return <Svg>
    <WeekDialF t={t} x={cx} y={cy} r={360} o={0.22} days={false} />
    <g transform={`translate(${cx},${cy}) scale(${s}) rotate(${land ? 0 : (1 - pre) * -40}) translate(${-cx},${-cy})`} opacity={rp(t, 0.1, 0.5)}>
      <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.72)" stroke={C.peach} strokeWidth={4} />
      <circle cx={cx} cy={cy} r={R - 26} fill="none" stroke={C.peach} strokeOpacity={0.6} strokeWidth={1.6} strokeDasharray="3 7" />
      <TickRing x={cx} y={cy} r={R + 14} t={t} n={96} major={8} c={C.peach} spin={land ? 6 : 40} />
    </g>
    {land && <Pulse x={cx} y={cy} t={t} at={b[0]} c={C.peach} R={420} n={3} />}
    <PPill t={t} at={0.1} x={cx} y={90} s="one rule" size={36} />
    <Pop x={cx} y={cy - 90} t={t} at={b[1]}><Big x={cx} y={cy - 70} s="know first" size={84} /></Pop>
    <Pop x={cx} y={cy + 10} t={t} at={b[2] - 0.1}><Big x={cx} y={cy + 50} s="≠" size={120} c={NEG} /></Pop>
    <Pop x={cx} y={cy + 140} t={t} at={b[3] - 0.1}><Big x={cx} y={cy + 160} s="trade first" size={84} c={POS} /></Pop>
  </Svg>;
};

// ═════════ prom / p1..p4 / next · the four promises get their answers (checks on p1–p3 = blip_confirm; p4 = plug rings + "next").
//   b = [p1, p2, p3, p4, futures, one, weekends, next]
export const Prom09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const xs = [330, 750, 1170, 1590]; const cur = [b[0], b[1], b[2], b[3]].filter((x) => t >= x).length - 1;
  return <>
    <Promises4 t={t} on={[0.05, 0.2, 0.35, 0.5]} check={[b[0] + 0.05, b[1] + 0.05, b[2] + 0.05]} focus={cur >= 0 ? cur : undefined} />
    {[0, 1, 2, 3].map((i) => t >= b[i] ? <PromiseHit key={i} t={t - b[i]} i={i} at={0} /> : null)}
    <Svg>
      <PPill t={t} at={b[4] - 0.2} x={xs[0]} y={760} s="futures, or nobody" bg={GOLD} size={30} />
      <PPill t={t} at={b[5] - 0.2} x={xs[1]} y={760} s="one morning" size={30} />
      <PPill t={t} at={b[6] - 0.2} x={xs[2]} y={760} s="weekends · can't trade" bg={NEG} size={30} />
      <PPill t={t} at={b[7] - 0.1} x={xs[3]} y={760} s="next" bg={POS} size={36} />
      {cur >= 0 && <Link x1={xs[Math.max(0, cur)]} y1={680} x2={xs[Math.max(0, cur)]} y2={728} t={t} at={b[Math.max(0, cur)]} d={0.3} c={W(0.7)} />}
      {t >= b[7] && <Pulse x={xs[3]} y={470} t={t} at={b[7]} c={C.peach} R={260} n={3} />}
    </Svg>
  </>;
};
