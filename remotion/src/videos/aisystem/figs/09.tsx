// AISYSTEM v1 · 09_confidence — Q4 "What does confidence buy?" (dur 58.3 s).
// SFX hits: s4 big_reveal (Ladder Q4 + coral rings/rays) · lost crash ("−$76,735" slams + shake) · p468 pill_down (46.8 % bar drops under the coin 50 % line)
// · before pill_down ("before costs −$89,145" bar drops) · then ROLL 1.4 s (1,254 Toll squares fill + "1,254" counts, lands) · more cash_count ("−$56,430" stacks)
// · sched2 gavel ("ON SCHEDULE" stamp + shake). Numbers: SRC.q3.trades, SRC.q4.* only. Decile columns = equal counts (1,254 = 6×125 + 4×126), unlabelled heights.
import React from "react";
import { Svg, Lb, Big, Pill, Glow, W, rp, lerp, c01, EZ, EIO, GOLD, LILAC, POS, NEG, C, Link, Fly, Pulse, TickRing, count, path, fmtN, sm, arc, ZeroBars, Toll, Coin, Door } from "../motifs";
import { Ladder, QMark } from "../story";
import { Pop, Halo } from "../../knew/figs/01";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { Check, Stamp } from "../../trump/figs/03";
import { PP } from "../../news830/figs/07";
import { SRC } from "../data";

const Q = SRC.q4; const NT = SRC.q3.trades;
const pc = (v: number) => `${v.toFixed(1)}%`;

// ── s4 → sort · BIG_REVEAL: the ladder, Q4 lit (coral ring); "confidence" a coral tick ring spins round the "?"; "buy" halo. b = [s4b, confidence, buy]
export const S9Open: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [s4b, conf, buy] = b;
  return <Ladder t={t} step={4}>
    {t < 1.2 && <><Rings x={560} y={500} t={t} at={0.03} c={NEG} R={560} n={3} /><Rays x={560} y={500} t={t} at={0.03} c={NEG} n={24} r0={250} r1={180} /></>}
    {t >= s4b && <Pulse x={1000} y={542} t={t} at={s4b} c={NEG} R={140} n={2} />}
    <TickRing x={560} y={500} r={110} t={t} n={60} major={5} c={NEG} spin={-30} e={rp(t, conf - 0.1, 0.6)} o={0.8} />
    {t >= buy && <Halo x={560} y={500} t={t} at={buy} c={NEG} r0={120} R={200} />}
  </Ladder>;
};

// deterministic shuffle of the 1,254 trades → decile slot (equal counts: 6 × 125 + 4 × 126; top decile = 126 = SRC.q4.topTrades)
const DEC = [125, 125, 125, 125, 125, 125, 126, 126, 126, 126];
const SORT = (() => { const h = Array.from({ length: NT }, (_, i) => { const x = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return { i, h: x - Math.floor(x) }; });
  const ord = [...h].sort((a, b) => a.h - b.h); const out = new Array<{ d: number; j: number; r: number }>(NT); let r = 0;
  DEC.forEach((n, d) => { for (let j = 0; j < n; j++) { out[ord[r].i] = { d, j, r }; r++; } }); return out; })();
const COLX = (d: number) => 330 + d * 140;

// ── sort → lost · the 1,254 trades as a waffle fly into 10 confidence columns (sorted); axis "less sure → most sure"; "top" the 10th column turns coral + "top 10%";
// n126 ROLL "126" trades. b = [sorted, sure, AI, top, ten, n126, twentysix, trades]
export const S9Sort: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [sorted, sure, ai, top, ten, n126, tw, trades] = b; const lit = rp(t, top, 0.4); const ax = rp(t, sure - 0.1, 0.7, EIO);
  const n = Math.round(count(t, n126, tw - n126 + 0.25, Q.topTrades));
  return <Svg>
    <Pop x={960} y={220} t={t} at={0.02}><Big x={960} y={250} s={fmtN(NT)} size={96} o={lerp(1, 0.45, lit)} /><Lb x={960} y={300} s="trades" size={32} c={W(0.7)} o={lerp(1, 0.45, lit)} /></Pop>
    {SORT.map((s, i) => { const wx = 618 + (i % 57) * 12, wy = 388 + Math.floor(i / 57) * 12; const cx = COLX(s.d) - 36 + (s.j % 6) * 12, cy = 691 - Math.floor(s.j / 6) * 12;
      const e = rp(t, sorted + (s.r / NT) * 0.7, 0.9, EIO); const x = lerp(wx, cx, e), y = lerp(wy, cy, e) - Math.sin(e * Math.PI) * 60 * (s.d / 9);
      const topC = s.d === 9; const col = topC && lit > 0 ? NEG : "#fff"; const op = topC ? 1 : lerp(1, 0.32, lit);
      return <rect key={i} x={x} y={y} width={9} height={9} rx={1.5} fill={col} fillOpacity={(topC && lit > 0 ? 0.55 : 0.18) + 0.15 * Math.sin(t * 3 + i * 0.4)} stroke={col} strokeOpacity={0.8 * op} strokeWidth={1} opacity={op} />; })}
    <g opacity={ax}>
      <path d={`M260,718 H${lerp(260, 1690, ax)}`} stroke={W(0.6)} strokeWidth={2} fill="none" />
      {ax > 0.95 && <path d="M1670,706 L1692,718 L1670,730" fill="none" stroke={W(0.8)} strokeWidth={2.4} strokeLinecap="round" />}
      {DEC.map((_, d) => <Lb key={d} x={COLX(d)} y={756} s={`${d + 1}`} size={28} c={d === 9 && lit > 0 ? NEG : W(0.55)} />)}
      <Lb x={330} y={806} s="less sure" size={30} c={W(0.7)} />
      <Lb x={1590} y={806} s="most sure" size={30} c={lit > 0 ? NEG : W(0.85)} />
    </g>
    {t >= ai && <Pulse x={1590} y={718} t={t} at={ai} c="#fff" R={120} n={2} />}
    {t >= top && <><rect x={COLX(9) - 48} y={438} width={96} height={268} rx={10} fill="none" stroke={NEG} strokeWidth={2.4} opacity={lit} />
      <Halo x={COLX(9)} y={570} t={t} at={top} c={NEG} r0={90} R={160} /></>}
    <PP x={1590} y={405} s="top 10%" t={t} at={ten - 0.1} size={36} bg={NEG} />
    {t >= n126 && <g>
      <Big x={1500} y={330} s={`${n}`} size={110} c={NEG} />
      <Lb x={1610} y={328} s="trades" size={40} c={W(0.85)} a="start" />
      {t < n126 + 1 && <Rings x={1500} y={300} t={t} at={n126} c={NEG} R={220} n={2} />}
    </g>}
    {t >= trades && <Pulse x={1500} y={300} t={t} at={trades} c={NEG} R={180} n={2} />}
  </Svg>;
};

// ── lost → sure · CRASH: the 126-square column slides left, "−$76,735" slams (shake + coral rings); half: a ring of the whole −$145,575 with the coral
// share arc TO SCALE (76,735 / 145,575 = 53 %), "53%" counts in, "more than half". b = [thousand, dollars, half, entire, loss]
export const S9Lost: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [thou, dol, half, entire, loss] = b; const slide = rp(t, 0, 0.5, EIO); const cx = lerp(1590, 250, slide); const k = slam(t, 0.03); const sx = shake(t, 0.03, 18);
  const share = -Q.topLoss / -Q.after; const sw = rp(t, half, 1.0, EIO); const RX = 1500, RY = 480, RR = 190;
  const p = Math.round(count(t, half + 0.1, loss - half, Q.topShare));
  return <Svg>
    {Array.from({ length: Q.topTrades }, (_, j) => <rect key={j} x={cx - 42 + (j % 6) * 14} y={612 - Math.floor(j / 6) * 14} width={10} height={10} rx={1.5}
      fill={NEG} fillOpacity={0.35 + 0.25 * Math.sin(t * 3 + j * 0.6)} stroke={NEG} strokeWidth={1} />)}
    <PP x={250} y={290} s="top 10%" t={t} at={0.35} size={32} bg={NEG} />
    <g opacity={rp(t, 0.4, 0.4)}><Lb x={250} y={680} s={`${Q.topTrades} trades`} size={32} c={W(0.8)} /></g>
    <Link x1={320} y1={460} x2={440} y2={460} t={t} at={0.45} d={0.4} c={NEG} />
    <g transform={`translate(${800 + sx},470) scale(${k}) translate(-800,-470)`}>
      <Big x={800} y={520} s={sm(Q.topLoss)} size={150} c={NEG} />
    </g>
    {t < 1.2 && <><Rings x={800} y={470} t={t} at={0.03} c={NEG} R={520} n={3} /><Rays x={800} y={470} t={t} at={0.03} c={NEG} n={20} r0={300} r1={160} /></>}
    {t >= thou && <Pulse x={800} y={470} t={t} at={thou} c={NEG} R={260} n={2} />}
    <Glow d="M480,566 H1120" c={NEG} sw={2.4} e={rp(t, dol - 0.1, 0.6, EIO)} />
    <g opacity={rp(t, half - 0.1, 0.4)}>
      <TickRing x={RX} y={RY} r={RR + 22} t={t} n={100} major={10} o={0.35} spin={3} />
      <path d={arc(RX, RY, RR, 0, 0.9999)} fill="none" stroke={W(0.3)} strokeWidth={10} strokeDasharray="3 6" />
      {sw > 0 && <path d={arc(RX, RY, RR, 0, Math.max(0.001, share * sw))} fill="none" stroke={NEG} strokeWidth={14} strokeLinecap="butt" />}
      {sw > 0 && <path d={arc(RX, RY, RR, 0, Math.max(0.001, share * sw))} fill="none" stroke={NEG} strokeOpacity={0.15} strokeWidth={34} />}
      {t >= half + 0.1 && <Big x={RX} y={RY + 34} s={`${p}%`} size={100} c={NEG} />}
    </g>
    <Link x1={1130} y1={470} x2={RX - RR - 30} y2={RY} t={t} at={half} d={0.4} c={NEG} />
    <g opacity={rp(t, entire - 0.1, 0.4)}><Lb x={RX} y={232} s={`of ${sm(Q.after)} total`} size={36} c={W(0.85)} /></g>
    <PP x={RX} y={760} s="more than half" t={t} at={loss - 0.1} size={40} />
    {t >= loss && <Pulse x={RX} y={RY} t={t} at={loss} c={NEG} R={260} n={2} />}
  </Svg>;
};

// ── sure → wild · PILL_DOWN: match-% bars TO SCALE around the coin's 50 % line: coin 50 % (lilac) vs "most sure" 46.8 % (coral, drops on p468);
// the coin spins on the right, "worse than a coin". b = [p468, fortysix, percent, time]
export const S9Sure: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [p468, f46, per, time] = b;
  return <Svg>
    <ZeroBars t={t} items={[{ k: "coin", v: 50, c: LILAC }, { k: "most sure", v: Q.hit, c: NEG }]} land={[0.15, p468]} x={640} y0={420} gap={380} bw={150} scale={70}
      ref={50} base="coin 50%" baseC={LILAC} fmt={(v) => (v === 50 ? "50%" : pc(v))} size={68} />
    {t >= p468 && t < p468 + 1.2 && <><Rings x={830} y={530} t={t} at={p468} c={NEG} R={300} n={3} /></>}
    {t >= f46 && <Halo x={830} y={675} t={t} at={f46} c={NEG} r0={60} R={140} />}
    <PP x={330} y={150} s={`top 10% · ${Q.topTrades} trades`} t={t} at={0.1} size={30} />
    <Coin t={t} x={1450} y={440} r={110} spin={0.9} e={rp(t, 0.2, 0.5)} />
    <TickRing x={1450} y={440} r={150} t={t} n={60} major={5} c={LILAC} o={0.5} e={rp(t, 0.3, 0.8)} />
    <g opacity={rp(t, 0.5, 0.4)}><Lb x={1450} y={640} s="coin flip · 50%" size={32} c={LILAC} /></g>
    {t >= per && <Pulse x={1450} y={440} t={t} at={per} c={LILAC} R={200} n={2} />}
    <PP x={1450} y={740} s="worse than a coin" t={t} at={time - 0.1} size={38} bg={NEG} />
  </Svg>;
};

// ── wild → costs · a volatility wave (schematic, no values) calm → wild; its biggest swings light coral dots = "biggest calls"; suit: "conviction" pill,
// suit2: struck, a tie glyph slams over the noise + "noise in a suit". b = [biggest, calls, wildest, markets, suit, conviction, suit2, noise, suitW]
const WAVE = (t: number) => Array.from({ length: 240 }, (_, i) => { const u = i / 239; const A = 16 + 175 * u * u; return [160 + u * 1600, 560 + A * (0.62 * Math.sin(u * 58 + t * 1.3) + 0.38 * Math.sin(u * 21 - t * 0.7))] as const; });
export const S9Wild: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [big, calls, wildest, mk, suit, conv, suit2, noise, suitW] = b; const P = WAVE(t);
  const peaks = P.filter((p, i) => i > 150 && i < 239 && Math.abs(p[1] - 560) > Math.abs(P[i - 1][1] - 560) && Math.abs(p[1] - 560) >= Math.abs(P[i + 1][1] - 560) && Math.abs(p[1] - 560) > 95);
  const pk = rp(t, big, 0.4); const ts = slam(t, suit2); const st = rp(t, suit2, 0.35, EIO);
  return <Svg>
    <line x1={160} x2={1760} y1={560} y2={560} stroke={W(0.2)} strokeWidth={1.2} strokeDasharray="3 8" />
    <Glow d={path(P)} c={C.peach} sw={2.2} e={rp(t, 0, 0.9, EIO)} />
    <g opacity={rp(t, 0.4, 0.5)}><Lb x={240} y={820} s="calm" size={30} c={C.peach} /><Lb x={1680} y={820} s="wild" size={34} c={C.peach} /></g>
    <Glow d="M300,800 H1600" c={C.peach} sw={1.4} e={rp(t, 0.5, 1.0, EIO)} o={0.5} />
    {pk > 0 && peaks.map((p, i) => <g key={i} opacity={pk}><circle cx={p[0]} cy={p[1]} r={11 * pk} fill={NEG} /><circle cx={p[0]} cy={p[1]} r={18 + 16 * ((t * 1.2 + i * 0.3) % 1)} fill="none" stroke={NEG} strokeOpacity={0.5 * (1 - ((t * 1.2 + i * 0.3) % 1))} strokeWidth={2} /></g>)}
    {t >= big && t < big + 1 && <Rings x={1600} y={560} t={t} at={big} c={NEG} R={260} n={2} />}
    <PP x={1050} y={250} s="biggest calls" t={t} at={calls - 0.1} size={38} bg={NEG} out={suit} />
    <PP x={1500} y={310} s="wildest markets" t={t} at={wildest - 0.1} size={38} bg={C.peach} out={suit} />
    {t >= mk && t < suit && <Pulse x={1680} y={560} t={t} at={mk} c={C.peach} R={220} n={2} />}
    <PP x={330} y={150} s={`most sure · ${pc(Q.hit)}`} t={t} at={0.1} size={30} bg={NEG} />
    <PP x={700} y={200} s="conviction" t={t} at={conv - 0.15} size={44} />
    {st > 0 && <line x1={570} y1={212} x2={570 + 260 * st} y2={188} stroke={NEG} strokeWidth={6} strokeLinecap="round" />}
    {ts > 0 && <g transform={`translate(960,340) scale(${ts})`}>
      <path d="M-100,-130 L-24,-96 M100,-130 L24,-96" stroke="#fff" strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <path d="M-24,-96 L24,-96 L15,-62 L-15,-62 Z" fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={2.4} strokeLinejoin="round" />
      <path d="M-15,-62 L15,-62 L36,62 L0,104 L-36,62 Z" fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={2.4} strokeLinejoin="round" />
      <path d={path(Array.from({ length: 24 }, (_, i) => [-22 + i * 1.9, -40 + i * 5.6 + 9 * Math.sin(i * 1.9 + t * 9)] as const))} stroke={C.peach} strokeWidth={2} fill="none" />
    </g>}
    {t >= suit2 && t < suit2 + 1 && <Rings x={960} y={340} t={t} at={suit2} c="#fff" R={300} n={2} />}
    <PP x={1270} y={200} s="noise in a suit" t={t} at={noise - 0.1} size={44} bg={C.peach} />
    {t >= suitW && <Pulse x={1270} y={200} t={t} at={suitW} c={C.peach} R={160} n={2} />}
  </Svg>;
};

// ── costs → x3 · the TOLL enters (1,254 empty squares, "silent killer"); before PILL_DOWN: the AI's money bar drops to "before costs −$89,145" (TO SCALE);
// then ROLL 1.4 s: every square fills coral + "1,254" counts and lands; at45: "× $45" slams; more CASH_COUNT: "−$56,430" flies from the toll and stacks
// onto the bar; "thirty": total bracket "−$145,575". b = [silent, killer, before, lost, eightynine, fortyfive, then, fiftyfour, at45, pop, more, fiftysix, thirty]
export const S9Costs: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [sil, kil, bef, lost, e89, f45, then, f54, at45, pop, more, f56, thirty] = b;
  const Y0 = 200, SC = 560 / -Q.after, BX = 520; const h1 = -Q.beforeCosts * SC * rp(t, bef, 0.55, EZ), h2 = -Q.costs * SC * rp(t, more + 0.3, 0.8, EZ);
  const lit = rp(t, then, 1.4, EZ); const nT = Math.round(count(t, then, 1.4, NT)); const xk = slam(t, at45);
  return <Svg>
    <g opacity={rp(t, 0, 0.4)}><line x1={380} x2={660} y1={Y0} y2={Y0} stroke={W(0.7)} strokeWidth={2} /><Lb x={366} y={Y0 + 10} s="$0" size={30} c={W(0.7)} a="end" /></g>
    {h1 > 0 && <rect x={BX - 60} y={Y0} width={120} height={h1} rx={4} fill={NEG} fillOpacity={0.16} stroke={NEG} strokeWidth={2.4} />}
    {h2 > 0 && <rect x={BX - 60} y={Y0 + h1} width={120} height={h2} rx={4} fill={NEG} fillOpacity={0.42} stroke={NEG} strokeWidth={2.4} />}
    {t >= bef && <g opacity={rp(t, bef + 0.1, 0.3)}><Lb x={610} y={Y0 + 120} s="before costs" size={30} c={W(0.8)} a="start" /><Big x={610} y={Y0 + 190} s={sm(Q.beforeCosts)} size={64} c={NEG} a="start" /></g>}
    {t >= bef && t < bef + 1 && <Rings x={BX} y={Y0 + 340} t={t} at={bef} c={NEG} R={260} n={2} />}
    {t >= e89 && <Pulse x={BX} y={Y0 + 343} t={t} at={e89} c={NEG} R={140} n={2} />}
    {t >= more + 0.7 && <g opacity={rp(t, more + 0.7, 0.2)}><Lb x={610} y={Y0 + 420} s="costs" size={30} c={W(0.8)} a="start" /><Big x={610} y={Y0 + 490} s={sm(Q.costs)} size={64} c={NEG} a="start" /></g>}
    {t < more + 0.7 && <Fly s={sm(Q.costs)} x1={1400} y1={560} x2={750} y2={Y0 + 490} t={t} at={more} d={0.7} s1={56} s2={64} c={NEG} />}
    {t >= more && t < more + 1.2 && <Rings x={BX} y={Y0 + 450} t={t} at={more + 0.3} c={NEG} R={260} n={3} />}
    {t >= thirty && <g opacity={rp(t, thirty, 0.4)}>
      <path d={`M${BX - 90},${Y0} H${BX - 104} V${Y0 + 560} H${BX - 90}`} fill="none" stroke="#fff" strokeWidth={2.4} />
      <Big x={BX} y={Y0 + 650} s={sm(Q.after)} size={72} c={NEG} />
    </g>}
    {/* the toll */}
    <g opacity={rp(t, 0.05, 0.6)}><Toll t={t} n={NT} x={1400} y={540} cols={38} cell={11} gap={4} lit={1} c="#fff" o={0.3 * (1 - lit) + 0.08 * Math.sin(t * 2)} /><Toll t={t} n={NT} x={1400} y={540} cols={38} cell={11} gap={4} lit={lit} /></g>
    {t < 1 && <Pulse x={1400} y={540} t={t} at={0.05} c={NEG} R={380} n={3} />}
    <PP x={1400} y={130} s="silent killer" t={t} at={sil - 0.1} size={38} bg={NEG} out={bef} />
    {t >= kil && t < bef && <Halo x={1400} y={540} t={t} at={kil} c={NEG} r0={300} R={120} />}
    {t >= then && <Big x={1330} y={235} s={fmtN(nT)} size={90} a="end" />}
    {t >= then + 1.4 && t < then + 2.4 && <Rings x={1220} y={200} t={t} at={then + 1.4} c="#fff" R={200} n={2} />}
    {t >= f54 && <Pulse x={1400} y={540} t={t} at={f54} c={NEG} R={330} n={2} />}
    {xk > 0 && <g transform={`translate(1470,205) scale(${xk}) translate(-1470,-205)`}><Big x={1370} y={235} s="× $45" size={90} c={NEG} a="start" /></g>}
    {t >= at45 && t < at45 + 1 && <Rings x={1470} y={205} t={t} at={at45} c={NEG} R={220} n={2} />}
    <Link x1={1330} y1={270} x2={BX + 70} y2={Y0 + 360} t={t} at={pop - 0.1} d={0.45} c={NEG} bend={-0.15} />
    <g opacity={rp(t, 0.6, 0.4)}><Lb x={1400} y={840} s="1 square = 1 trade" size={30} c={W(0.6)} /></g>
  </Svg>;
};

// ── x3 → sched · TO SCALE: the AI's 1,254 squares vs the rule's 419 (same cell = 1 trade); "3×" slams; x3b: both tolls flash + "3× the toll". b = [trades, rule, x3b, toll]
export const S9Three: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [tr, rule, x3b, toll] = b; const k = slam(t, 0.03); const fl = t >= x3b ? 0.5 + 0.5 * Math.sin((t - x3b) * 9) : 0;
  return <Svg>
    <Toll t={t} n={NT} x={620} y={520} cols={38} cell={11} gap={4} lit={1} />
    {fl > 0 && <rect x={325} y={262} width={590} height={516} rx={10} fill="none" stroke={NEG} strokeOpacity={0.3 + 0.4 * fl} strokeWidth={3} />}
    <Pop x={620} y={210} t={t} at={0.05}><Big x={620} y={232} s={`AI · ${fmtN(NT)}`} size={64} c={NEG} /></Pop>
    {t >= tr && <Pulse x={620} y={520} t={t} at={tr} c={NEG} R={330} n={2} />}
    <g opacity={rp(t, 0.2, 0.4)}><Toll t={t} n={Q.ruleTrades} x={1340} y={678} cols={38} cell={11} gap={4} lit={rp(t, rule - 0.1, 0.6, EZ)} c={GOLD} /></g>
    <PP x={1340} y={548} s={`rule · ${Q.ruleTrades}`} t={t} at={rule - 0.1} size={44} bg={GOLD} />
    {k > 0 && <g transform={`translate(1340,320) scale(${k}) translate(-1340,-320)`}><Big x={1340} y={380} s={`${Q.x}×`} size={190} c={NEG} /></g>}
    {t < 1.1 && <Rings x={1340} y={320} t={t} at={0.03} c={NEG} R={320} n={3} />}
    <PP x={1340} y={448} s={`${Q.x}× the toll · $${Q.perTrade} each`} t={t} at={x3b} size={34} bg={NEG} />
    {t >= x3b && t < x3b + 1.2 && <Rings x={960} y={520} t={t} at={x3b} c={NEG} R={600} n={3} />}
    {t >= toll && <Pulse x={1340} y={448} t={t} at={toll} c={NEG} R={200} n={2} />}
  </Svg>;
};

// ── sched → hook · "46.8%" + "1,254 trades" = a calendar that fills on a metronome beat; sched2 GAVEL: "ON SCHEDULE" stamp + shake.
// b = [wrong, plus, lot, accident, sched2, loses, schedule]
export const S9Sched: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [wrong, plus, lot, acc, s2, loses, sch] = b; const sx = shake(t, s2, 16); const beat = 0.42; const nb = Math.max(0, Math.floor((t - lot) / beat) + 1);
  const ang = 26 * Math.sin(((t - lot) / beat) * Math.PI) * rp(t, lot - 0.2, 0.3);
  return <Svg>
    <g transform={`translate(${sx},0)`}>
      <Pop x={520} y={290} t={t} at={wrong - 0.1}><Big x={520} y={320} s={pc(Q.hit)} size={88} c={NEG} /><Lb x={520} y={378} s="slightly wrong" size={32} c={W(0.8)} /></Pop>
      <Pop x={820} y={290} t={t} at={plus - 0.05}><Big x={820} y={320} s="+" size={96} /></Pop>
      <Pop x={1120} y={290} t={t} at={lot - 0.2}><Big x={1120} y={320} s={fmtN(NT)} size={88} c={NEG} /><Lb x={1120} y={378} s="trades" size={32} c={W(0.8)} /></Pop>
      <Pop x={1400} y={290} t={t} at={acc - 0.1}><Big x={1400} y={320} s="=" size={96} /></Pop>
      {/* calendar: one cell per beat */}
      <g opacity={rp(t, 0.1, 0.5)}>
        <rect x={250} y={520} width={360} height={260} rx={16} fill="rgba(4,9,13,0.6)" stroke={W(0.5)} strokeWidth={2} />
        <line x1={250} x2={610} y1={566} y2={566} stroke={W(0.5)} strokeWidth={1.6} />
        {[0.25, 0.75].map((f, i) => <line key={i} x1={250 + 360 * f} x2={250 + 360 * f} y1={500} y2={540} stroke={W(0.6)} strokeWidth={5} strokeLinecap="round" />)}
        {Array.from({ length: 28 }, (_, i) => { const on = i < (nb % 29); return <rect key={i} x={262 + (i % 7) * 49} y={578 + Math.floor(i / 7) * 49} width={41} height={41} rx={5}
          fill={on ? NEG : "none"} fillOpacity={on ? 0.35 : 0} stroke={on ? NEG : W(0.22)} strokeWidth={1.2} />; })}
      </g>
      {/* metronome */}
      <g opacity={rp(t, 0.2, 0.5)}>
        <path d="M1380,800 L1520,800 L1480,520 L1420,520 Z" fill="rgba(4,9,13,0.6)" stroke={W(0.6)} strokeWidth={2} strokeLinejoin="round" />
        <g transform={`rotate(${ang} 1450 770)`}><line x1={1450} y1={770} x2={1450} y2={540} stroke={NEG} strokeWidth={3.5} strokeLinecap="round" /><rect x={1436} y={600} width={28} height={22} rx={4} fill={NEG} /></g>
        <circle cx={1450} cy={770} r={7} fill="#fff" />
      </g>
      {t >= lot && <Pulse x={1450} y={660} t={t} at={lot} c={NEG} R={200} n={2} />}
    </g>
    <Stamp x={940} y={660} t={t} at={s2} s="ON SCHEDULE" size={58} rot={-6} />
    {t >= s2 && t < s2 + 1.2 && <><Rings x={940} y={660} t={t} at={s2} c={NEG} R={520} n={3} /><Rays x={940} y={660} t={t} at={s2} c={NEG} n={20} r0={280} r1={160} /></>}
    {t >= loses && <Pulse x={940} y={660} t={t} at={loses} c={NEG} R={300} n={2} />}
    {t >= sch && <Halo x={940} y={660} t={t} at={sch} c={NEG} r0={240} R={160} />}
  </Svg>;
};

// ── hook · the toll squares fade out (quiet); the Door draws faintly; "?" + "stay quiet?". b = [allowed, quiet]
export const S9Hook: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [al, qu] = b;
  return <Svg>
    <Toll t={t} n={NT} x={960} y={520} cols={50} cell={11} gap={4} lit={1} o={lerp(0.35, 0.06, rp(t, 0, al + 0.4, EIO))} />
    <Door t={t} x={1300} y={480} h={340} e={rp(t, al - 0.2, 0.6)} o={0.75} />
    {t >= al && <Pulse x={1300} y={480} t={t} at={al} c="#fff" R={260} n={2} />}
    <QMark t={t} x={640} y={450} size={300} at={0.05} fs={false} />
    <PP x={1300} y={740} s="stay quiet?" t={t} at={qu - 0.15} size={40} />
  </Svg>;
};
export { Check };
