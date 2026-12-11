// NEWS830 v1 · 08_switch — Q5 "What to switch off?": 1,000 strategy settings (9 types × 10 markets, schematic dot field); news days vs every other day;
// mean-reversion better on news days in ~78 / ~76 / 70 % of settings (frame ~, spoken range 70–78) vs ORB 62 / gap fill 70 % worse (TO SCALE, one % axis);
// ORB = the survivor, lost on all three kinds of news days; ZeroBars −$52,270 (200 news days) vs +$149,095 (other days) TO SCALE; skipping them:
// $96,825 → $149,095 (ROLLs, to-scale bars) = +54 %; "no trade" on a Fed day; 6 of 7 years (unlabelled year chips: WHICH year is not sourced);
// LuckDial 1.8 %; the calendar as a filter; hook: first move up, taken back → "bet against it?".
// Printed numbers: 1,000 / 9 / 10 / 78 / ~76 / 70 / 62 / 70 % / 200 / −$52,270 / +$149,095 / $96,825 / $149,095 / +54% / 6 of 7 / 1.8 % (SRC.q5).
import React from "react";
import { Svg, Lb, Big, Pill, Glow, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, Link, Pulse, TickRing, Slots, count, fmtN, money, ZeroBars, LuckDial } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { Pop, Halo } from "../../knew/figs/01";
import { Rings, Rays } from "../../orb2/figs/01";
import { shake, slam } from "../../exits1/figs/01";
import { Chip, Bar } from "../../trump/figs/03";
import { LogoAt } from "../../gpt2/media";
import { PP, Sun, sunPt, CalGlyph, Toggle, Arrow } from "./07";

const Q = SRC.q5, O = SRC.q5.orb;

// ── k1000 → mr · POP_BUBBLE_MULTI: 1,000 setting dots pop into a golden-angle disc, counter "1,000" lands on "thousand"; nine: 9 spokes split the disc
// ("9 types"), ten: 10 GOLD market beads on the rim ("10 markets"); cmp WHOOSH_TICK: a scan line sweeps, "news days vs other days"; clean: mint rim + "clean pattern".
// b = [k1000, thousand, settings, nine, types, ten, cmp, other, clean]
export const D8Set: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [k, th, st, nine, types, ten, cmp, other, clean] = b; const CX = 620, CY = 450, R = 290;
  const n = t >= th + 0.2 ? Q.settings : lerp(0, Q.settings, rp(t, k, th + 0.2 - k, EIO)); const scan = rp(t, cmp, 0.7, EIO); const ok = rp(t, clean, 0.4);
  return <Svg>
    <TickRing x={CX} y={CY} r={R + 26} t={t} n={120} major={10} c={W(0.3)} e={rp(t, 0, 0.6)} />
    <Sun t={t} x={CX} y={CY} r={R} n={Q.settings} e={rp(t, k, 0.9, EIO)} c={W(0.75)} dot={2.6} />
    {t >= k && t < k + 1.2 && <Rings x={CX} y={CY} t={t} at={k} c="#fff" R={400} n={3} />}
    {Array.from({ length: Q.types }, (_, i) => { const a = -Math.PI / 2 + (i / Q.types) * Math.PI * 2; const e = rp(t, nine + i * 0.06, 0.35, EIO);
      return e > 0 ? <line key={i} x1={CX} y1={CY} x2={CX + Math.cos(a) * (R + 20) * e} y2={CY + Math.sin(a) * (R + 20) * e} stroke={TEAL} strokeOpacity={0.7} strokeWidth={2} /> : null; })}
    {Array.from({ length: Q.markets }, (_, i) => { const a = -Math.PI / 2 + (i / Q.markets) * Math.PI * 2 + t * 0.1; const e = rp(t, ten + i * 0.05, 0.3);
      return e > 0 ? <circle key={i} cx={CX + Math.cos(a) * (R + 52)} cy={CY + Math.sin(a) * (R + 52)} r={11 * e} fill={GOLD} /> : null; })}
    {scan > 0 && scan < 1 && <line x1={lerp(CX - R - 40, CX + R + 40, scan)} x2={lerp(CX - R - 40, CX + R + 40, scan)} y1={CY - R - 40} y2={CY + R + 40} stroke={C.peach} strokeWidth={4} />}
    {ok > 0 && <circle cx={CX} cy={CY} r={R + 10} fill="none" stroke={POS} strokeOpacity={0.8 * ok} strokeWidth={3} />}
    {t >= clean && <Pulse x={CX} y={CY} t={t} at={clean} c={POS} R={380} n={2} />}
    <Big x={1360} y={330} s={fmtN(Math.round(n))} size={170} o={rp(t, k, 0.2)} />
    <Lb x={1360} y={400} s="strategy settings" size={34} c={W(0.8)} o={rp(t, st - 0.1, 0.3)} />
    {t >= th + 0.2 && <Halo x={1360} y={270} t={t} at={th + 0.2} c="#fff" r0={190} R={80} />}
    <PP x={1235} y={520} s={`${Q.types} types`} bg={TEAL} t={t} at={types - 0.3} size={38} />
    <PP x={1490} y={520} s={`${Q.markets} markets`} bg={GOLD} t={t} at={ten - 0.05} size={38} />
    <PP x={1185} y={660} s="news days" bg={GOLD} t={t} at={cmp} size={36} />
    <Pop x={1360} y={660} t={t} at={cmp + 0.2}><Lb x={1360} y={672} s="vs" size={34} c={W(0.7)} /></Pop>
    <PP x={1540} y={660} s="other days" t={t} at={other - 0.1} size={36} />
    <PP x={1360} y={790} s="clean pattern" bg={POS} t={t} at={clean} size={36} />
  </Svg>;
};

// ── mr → surv · one % axis (0 / 50 / 100): mint bars "better on news days" ~78 / ~76 / 70 % rise on p78 (PILL_UP), coral bars "worse on news days"
// 62 / 70 % land on their spoken numbers after the header pill drops on p62 (PILL_DOWN). Labels pop on their words. A rubber-band glyph = "bet against".
// b = [stretched, vwap, rsi, boll, p78, w78, orb, gapW, p62, w62, w70]
export const D8Bars: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [str, vwap, rsi, boll, p78, w78, orb, gapW, p62, w62, w70] = b; const Y0 = 740, K = 4.6;
  const mint = Q.meanRev.items.map((it, i) => ({ x: 400 + i * 210, v: it.v, s: i === 1 ? `~${it.v}%` : `${it.v}%`, lab: i === 0 ? "VWAP fade" : i === 1 ? "RSI reversal" : "Bollinger", at: [vwap, rsi, boll][i], g: rp(t, p78 + i * 0.15, 0.65, EZ) }));
  const coral = Q.worse.map((it, i) => ({ x: 1220 + i * 220, v: it.v, s: `${it.v}%`, lab: i === 0 ? "ORB" : "gap fill", at: i === 0 ? orb : gapW, g: rp(t, (i === 0 ? w62 : w70) - 0.5, 0.5, EZ) }));
  const hd = rp(t, p62, 0.45, EZ); const up = rp(t, p78, 0.45, EZ);
  const bandE = rp(t, str - 0.3, 0.9, EIO); const GX = 1720, GY = 330;
  return <Svg>
    {[0, 50, 100].map((v) => <g key={v} opacity={rp(t, 0, 0.5)}><line x1={290} x2={1560} y1={Y0 - v * K} y2={Y0 - v * K} stroke={W(v ? 0.16 : 0.6)} strokeWidth={v ? 1.2 : 1.8} strokeDasharray={v ? "3 9" : undefined} />
      <Lb x={275} y={Y0 - v * K + 10} s={`${v}%`} size={28} c={W(0.55)} a="end" /></g>)}
    {mint.map((m, i) => <g key={i}>
      <rect x={m.x - 76} y={Y0 - 100 * K} width={152} height={100 * K} rx={8} fill="none" stroke={W(0.4)} strokeWidth={1.6} strokeDasharray="5 8" opacity={rp(t, m.at - 0.05, 0.4)} />
      <Bar x={m.x} y0={Y0} w={140} h={m.v * K} e={m.g} c={POS} />
      {m.g > 0.05 && <Big x={m.x} y={Y0 - m.v * K * m.g - 22} s={m.s} size={54} c={POS} />}
      <Pop x={m.x} y={Y0 + 44} t={t} at={m.at - 0.05}><Lb x={m.x} y={Y0 + 48} s={m.lab} size={30} c="#fff" /></Pop>
    </g>)}
    {coral.map((m, i) => <g key={i}>
      <rect x={m.x - 76} y={Y0 - 100 * K} width={152} height={100 * K} rx={8} fill="none" stroke={W(0.4)} strokeWidth={1.6} strokeDasharray="5 8" opacity={rp(t, m.at - 0.05, 0.4)} />
      <Bar x={m.x} y0={Y0} w={140} h={m.v * K} e={m.g} c={NEG} />
      {m.g > 0.05 && <Big x={m.x} y={Y0 - m.v * K * m.g - 22} s={m.s} size={54} c={NEG} />}
      <Pop x={m.x} y={Y0 + 44} t={t} at={m.at - 0.05}><Lb x={m.x} y={Y0 + 48} s={m.lab} size={30} c="#fff" /></Pop>
      {i === 0 && <Lb x={m.x} y={Y0 + 86} s="opening range" size={28} c={W(0.55)} o={rp(t, orb, 0.3)} />}
    </g>)}
    {up > 0 && <Pill x={610} y={lerp(260, 170, up)} s="better on news days" bg={POS} size={36} o={up} />}
    {hd > 0 && <Pill x={1330} y={lerp(60, 170, hd)} s="worse on news days" bg={NEG} size={36} o={c01(hd * 3)} />}
    {t >= w78 && <Halo x={400} y={Y0 - 78 * K} t={t} at={w78} c={POS} r0={90} R={90} />}
    {t >= w62 && <Pulse x={1220} y={Y0 - 62 * K} t={t} at={w62} c={NEG} R={160} n={2} />}
    {t >= w70 && <Pulse x={1440} y={Y0 - 70 * K} t={t} at={w70} c={NEG} R={160} n={2} />}
    {/* rubber band: stretched move snaps back (schematic) */}
    <g opacity={bandE}>
      <line x1={GX - 70} x2={GX + 70} y1={GY + 120} y2={GY + 120} stroke={W(0.4)} strokeWidth={1.5} strokeDasharray="3 6" />
      <Arrow x1={GX - 40} y1={GY + 110} x2={GX - 40} y2={GY - 60 - 20 * Math.sin(t * 3)} e={bandE} c={NEG} sw={3} />
      <Arrow x1={GX + 40} y1={GY - 60} x2={GX + 40} y2={GY + 90} e={rp(t, str + 0.2, 0.5, EIO)} c={POS} sw={3} />
      <Lb x={GX} y={GY + 175} s="bet against" size={30} c={POS} />
      <Lb x={GX} y={GY + 212} s="the stretch" size={30} c={POS} />
    </g>
    <Sun t={t} x={GX} y={660} r={120} n={1000} c={W(0.6)} dot={1.1} o={0.55} />
    <Lb x={GX} y={820} s="1,000 settings" size={28} c={W(0.55)} />
  </Svg>;
};

// ── surv → m52 · SWELL_AIR: the 1,000-dot disc dims, ONE dot lights and travels to a crowned mint ring "ORB" ("the survivor"); three GLASS_CRACK: Fed / inflation /
// jobs chips pop and crack in coral; "lost": the ring turns coral. b = [surv, survived, study, three, kinds, lost]
const KS = 377;
export const D8Surv: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [sv, survived, study, three, , lost] = b; const dim = rp(t, sv, 0.6); const [kx, ky] = sunPt(t, 480, 450, 260, 1000, KS); const RX = 1260, RY = 400;
  const fly = rp(t, sv + 0.3, 0.8, EIO); const ring = rp(t, sv + 0.9, 0.5, EZ); const red = rp(t, lost - 0.1, 0.4); const col = red > 0.5 ? NEG : POS;
  const chips = [{ s: "Fed", c: TEAL, x: 1010 }, { s: "inflation", c: GOLD, x: 1260 }, { s: "jobs", c: POS, x: 1510 }];
  return <Svg>
    <Sun t={t} x={480} y={450} r={260} n={1000} c={W(0.75)} dot={2.3} o={lerp(1, 0.35, dim)} />
    <circle cx={kx} cy={ky} r={9 + 3 * Math.sin(t * 6)} fill={POS} opacity={dim} />
    {fly > 0 && fly < 1 && <circle cx={lerp(kx, RX, fly)} cy={lerp(ky, RY, fly) - Math.sin(fly * Math.PI) * 90} r={14} fill={POS} />}
    <Link x1={kx} y1={ky} x2={RX - 150} y2={RY} t={t} at={sv + 0.3} d={0.7} c={POS} bend={-0.15} />
    {ring > 0 && <g transform={`translate(${RX},${RY}) scale(${ring})`}>
      <TickRing x={0} y={0} r={160} t={t} n={60} major={5} c={col} o={0.6} spin={6} />
      <circle r={130} fill="rgba(4,9,13,0.6)" stroke={col} strokeWidth={3} />
      <Big x={0} y={32} s="ORB" size={92} c="#fff" />
      <path d="M-60,-190 L-60,-230 L-30,-205 L0,-245 L30,-205 L60,-230 L60,-190 Z" fill={GOLD} fillOpacity={0.2} stroke={GOLD} strokeWidth={3} strokeLinejoin="round" />
    </g>}
    {t >= sv + 0.9 && <Rings x={RX} y={RY} t={t} at={sv + 0.9} c={POS} R={400} n={3} />}
    <PP x={RX} y={620} s="the survivor" bg={POS} t={t} at={survived - 0.1} size={40} />
    {t >= study && <Halo x={RX} y={RY} t={t} at={study} c={POS} r0={180} R={90} />}
    <Lb x={480} y={810} s="whole study" size={30} c={W(0.55)} o={rp(t, study, 0.4)} />
    {chips.map((ch, i) => { const at = three + i * 0.14; const cr = rp(t, at + 0.12, 0.3, EIO); const sh = shake(t, at + 0.12, 8);
      return <g key={ch.s} transform={`translate(${sh},0)`}>
        <Pop x={ch.x} y={780} t={t} at={at}><Chip x={ch.x} y={780} s={ch.s} t={t} on={1} c={ch.c} size={36} /></Pop>
        {cr > 0 && [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([dx, dy], j) => { const ex = ch.x + dx * (ch.s.length * 10 + 36), ey = 780 + dy * 30;
          return <path key={j} d={`M${ex},${ey} L${ex + dx * 30 * cr},${ey + dy * 26 * cr} L${ex + dx * 52 * cr + (j % 2 ? 8 : -8)},${ey + dy * 50 * cr}`} fill="none" stroke={NEG} strokeWidth={2.6} strokeLinecap="round" />; })}
      </g>; })}
    {t >= three && <Rings x={RX} y={780} t={t} at={three} c={NEG} R={360} n={2} />}
    <PP x={1600} y={RY} s="lost" bg={NEG} t={t} at={lost - 0.1} size={44} />
    {t >= lost && <Pulse x={RX} y={RY} t={t} at={lost} c={NEG} R={320} n={2} />}
  </Svg>;
};

// ── m52 → skip · ZeroBars TO SCALE: "200 news days" −$52,270 CRASHES down on m52 (shake + coral rings), "other days" +$149,095 rises on p149 (CASH: mint rings
// + rays); a "news days" switch (still ON) waits on the right. b = [m52, minus, dollars, p149, plus, w95]
export const D8Money: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [m52, minus, dollars, p149, plus, w95] = b; const sc = 0.0024, Y0 = 520; const x0 = 520, x1 = 1080; const sh = shake(t, m52, 18);
  const dy = Y0 + Math.abs(O.news) * sc, uy = Y0 - O.other * sc;
  return <Svg>
    <g transform={`translate(${sh},0)`}>
      <ZeroBars t={t} items={[{ k: `${O.newsDays} news days`, v: O.news }, { k: "other days", v: O.other }]} land={[m52, p149]} x={800} y0={Y0} gap={560} bw={190} scale={sc} size={72} />
    </g>
    {t >= m52 && <Rings x={x0} y={dy} t={t} at={m52} c={NEG} R={360} n={3} />}
    {t >= minus && <Pulse x={x0} y={dy + 40} t={t} at={minus} c={NEG} R={220} n={2} />}
    {t >= dollars && <Halo x={x0} y={dy + 40} t={t} at={dollars} c={NEG} r0={170} R={80} />}
    {t >= p149 && <><Rings x={x1} y={uy} t={t} at={p149} c={POS} R={380} n={3} /><Rays x={x1} y={uy} t={t} at={p149} c={POS} n={18} r0={60} r1={200} /></>}
    {t >= plus && <Pulse x={x1} y={uy} t={t} at={plus} c={POS} R={240} n={2} />}
    {t >= w95 && <Halo x={x1} y={uy - 60} t={t} at={w95} c={POS} r0={200} R={80} />}
    <g opacity={rp(t, 0.2, 0.5)}>
      <Lb x={1620} y={300} s="news days" size={32} c={GOLD} />
      <Toggle x={1620} y={380} on={1} />
      <Lb x={1620} y={480} s="switch?" size={30} c={W(0.6)} o={0.6 + 0.4 * Math.sin(t * 3)} />
    </g>
    <Link x1={x0 + 100} y1={dy - 20} x2={1550} y2={390} t={t} at={w95 + 0.3} d={0.5} c={GOLD} bend={0.15} />
  </Svg>;
};

// ── skip → none · the switch flips OFF on "skipping", the coral −$52,270 is struck out; k96 ROLL 1.2 s "$96,825" (+ to-scale bar "all days"), holds;
// k149 (riser end) the counter rolls on to "$149,095" landing on "ninety-five" (+ mint bar "skip news days"); p54 SLAM "+54%". b = [skipping, k96, w96, k149, w149, p54]
export const D8Skip: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [skp, k96, w96, k149, w149, p54] = b; const off = rp(t, skp, 0.35, EIO); const d2 = w149 + 0.3 - k149;
  const val = t < k96 ? 0 : t < k149 ? count(t, k96, 1.2, O.total) : count(t, k149, d2, O.skip, O.total); const K = 0.0055, BX = 760;
  const b1 = rp(t, k96, 1.2, EIO), b2 = rp(t, k149, d2, EIO); const s54 = slam(t, p54);
  return <Svg>
    <Lb x={330} y={230} s="news days" size={32} c={GOLD} />
    <Toggle x={330} y={310} on={1 - off} />
    {t >= skp && <Rings x={330} y={310} t={t} at={skp} c={NEG} R={220} n={2} />}
    <g opacity={1 - 0.6 * off}><Big x={330} y={520} s={money(O.news)} size={54} c={NEG} /></g>
    {off > 0 && <line x1={180} y1={512} x2={180 + 300 * off} y2={490} stroke={NEG} strokeWidth={5} strokeLinecap="round" />}
    <Lb x={330} y={580} s={`${O.newsDays} days skipped`} size={30} c={W(0.7)} o={off} />
    <Big x={1170} y={330} s={money(Math.round(val))} size={150} c={t >= k149 ? POS : "#fff"} o={rp(t, k96 - 0.1, 0.2)} />
    {t >= k96 + 1.2 && t < k149 && <Halo x={1170} y={280} t={t} at={k96 + 1.2} c="#fff" r0={300} R={60} />}
    {t >= k149 && <Rings x={1170} y={280} t={t} at={k149} c={POS} R={420} n={2} />}
    {t >= w149 + 0.3 && <Halo x={1170} y={280} t={t} at={w149 + 0.3} c={POS} r0={320} R={70} />}
    <Lb x={740} y={540} s="all days" size={30} c={W(0.8)} a="end" o={rp(t, k96, 0.3)} />
    <rect x={BX} y={515} width={O.total * K * b1} height={36} rx={6} fill="#fff" fillOpacity={0.14} stroke="#fff" strokeWidth={2} opacity={b1 > 0 ? 1 : 0} />
    <Lb x={740} y={630} s="skip news days" size={30} c={POS} a="end" o={rp(t, k149, 0.3)} />
    <rect x={BX} y={605} width={O.skip * K * b2} height={36} rx={6} fill={POS} fillOpacity={0.18} stroke={POS} strokeWidth={2.4} opacity={b2 > 0 ? 1 : 0} />
    {t >= p54 && <path d={`M${BX + O.total * K + 14},533 C${BX + O.total * K + 120},533 ${BX + O.skip * K - 40},560 ${BX + O.skip * K + 14},623`} fill="none" stroke={POS} strokeWidth={2.4} strokeDasharray="5 6" opacity={rp(t, p54, 0.3)} />}
    {s54 > 0 && <g transform={`translate(1170,770) scale(${s54})`}><Pill x={0} y={0} s={`+${O.pct}%`} size={72} /></g>}
    {t >= p54 && <Rings x={1170} y={770} t={t} at={p54} c="#fff" R={380} n={3} />}
  </Svg>;
};

// ── none → y67 · GAVEL: a "Fed day" card slams in (Fed logo above), "no trade" lands on "no"; joke POP: a "business meeting" card, "=" between them.
// b = [none, fedW, no, joke, business, like]
const DayCard: React.FC<{ t: number; x: number; y: number; head: string; c: string; e: number }> = ({ t, x, y, head, c, e }) => e <= 0 ? null :
  <g transform={`translate(${x},${y}) scale(${0.8 + 0.2 * e})`} opacity={c01(e * 2)}>
    <rect x={-190} y={-170} width={380} height={340} rx={24} fill="rgba(4,9,13,0.66)" stroke={c} strokeWidth={2.6} />
    <rect x={-190} y={-170} width={380} height={76} rx={24} fill={c} fillOpacity={0.22} />
    <text x={0} y={-118} textAnchor="middle" fill="#fff" fontFamily="Geist" fontSize={38} fontWeight={500}>{head}</text>
    <circle cx={0} cy={40} r={78 + 3 * Math.sin(t * 3)} fill="none" stroke={W(0.45)} strokeWidth={2} strokeDasharray="6 8" />
    <line x1={-30} x2={30} y1={40} y2={40} stroke={W(0.6)} strokeWidth={4} strokeLinecap="round" />
  </g>;
export const D8None: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [none, fedW, no, joke, business, like] = b; const s1 = slam(t, none);
  return <>
    <Svg>
      {s1 > 0 && <g transform={`translate(560,470) scale(${s1}) translate(-560,-470)`}><DayCard t={t} x={560} y={470} head="Fed day" c={TEAL} e={1} /></g>}
      {t >= none && <Rings x={560} y={470} t={t} at={none} c={TEAL} R={420} n={3} />}
      <Lb x={560} y={300 + 300} s="best trade" size={30} c={W(0.6)} o={rp(t, fedW, 0.3) * (1 - rp(t, no, 0.2))} />
      <PP x={560} y={760} s="no trade" t={t} at={no - 0.1} size={56} />
      {t >= no && <Pulse x={560} y={510} t={t} at={no} c="#fff" R={260} n={2} />}
      <DayCard t={t} x={1360} y={470} head="meeting" c={W(0.6)} e={rp(t, joke, 0.4, EZ)} />
      {t >= joke && <Rings x={1360} y={470} t={t} at={joke} c="#fff" R={300} n={2} />}
      <PP x={1360} y={760} s="business meeting" t={t} at={business - 0.1} size={40} />
      <Pop x={960} y={470} t={t} at={like - 0.1}><Big x={960} y={500} s="=" size={120} c={C.peach} /></Pop>
    </Svg>
    <LogoAt slug="federal-reserve" t={t} at={fedW - 0.15} x={560} y={190} h={100} />
  </>;
};

// ── y67 → cal · seven UNLABELLED year chips (which year is not sourced), six light coral one by one, "6 of 7 years"; luck CONFIRM: LuckDial 1.8 %
// ("of random day sets") + a neutral grid of random day sets linking into it; "less than 2%". b = [lost, six, luck, random, badly, less]
export const D8Luck: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [lost, six, luck, random, badly, less] = b; const lit = Math.floor(rp(t, 0.25, six - 0.1, (x) => x) * 6 + 0.0001);
  return <Svg>
    <Lb x={705} y={170} s="lost on news days" size={34} c="#fff" o={rp(t, lost - 0.1, 0.3)} />
    {Array.from({ length: 7 }, (_, i) => { const x = 330 + i * 125; const on = i < lit; const e = rp(t, 0.05 + i * 0.05, 0.35);
      return <g key={i} opacity={e} transform={`translate(0,${on ? 0 : 3 * Math.sin(t * 2 + i)})`}>
        <rect x={x - 50} y={228} width={100} height={64} rx={14} fill={on ? NEG : "none"} fillOpacity={on ? 0.22 : 0} stroke={on ? NEG : W(0.45)} strokeWidth={on ? 2.6 : 1.6} strokeDasharray={on ? undefined : "5 6"} />
        <Lb x={x} y={270} s="year" size={28} c={on ? "#fff" : W(0.5)} />
      </g>; })}
    <PP x={705} y={390} s="6 of 7 years" bg={NEG} t={t} at={six - 0.1} size={40} />
    {t >= six && <Pulse x={705} y={260} t={t} at={six} c={NEG} R={300} n={2} />}
    <Slots t={t} n={60} cols={20} x={260} y={560} cell={22} gap={14} lit={60} c={W(0.55)} e={rp(t, random - 0.1, 0.8)} />
    <Lb x={600} y={690} s="random sets of days" size={30} c={W(0.7)} o={rp(t, random, 0.4)} />
    <Link x1={960} y1={600} x2={1270} y2={440} t={t} at={badly - 0.2} d={0.5} c={LILAC} />
    <LuckDial t={t} v={O.luck} x={1450} y={420} r={170} at={luck} d={0.9} e={rp(t, luck - 0.25, 0.5)} label="of random day sets" />
    {t >= luck + 0.9 && <Rings x={1450} y={420} t={t} at={luck + 0.9} c={LILAC} R={360} n={3} />}
    <PP x={1450} y={790} s="less than 2%" bg={LILAC} t={t} at={less - 0.05} size={38} />
  </Svg>;
};

// ── cal → hook · a calendar glyph (GOLD news-day cells, schematic, no counts) links into a filter ring; "cheapest filter"; the news cells get crossed out on
// "calendar"; riser charge into the hook. b = [filter, calendar, hook]
export const D8Cal: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [filter, calendar, hook] = b; const FX = 1360, FY = 450; const ch = rp(t, hook - 2, 2, EIO);
  return <Svg>
    <CalGlyph t={t} x={620} y={430} cell={70} e={rp(t, 0, 0.6)} marks={[3, 9, 17, 24, 30]} off={rp(t, calendar, 0.5)} ok={rp(t, calendar + 0.3, 0.3)} />
    {t >= calendar && <Rings x={620} y={430} t={t} at={calendar} c={GOLD} R={420} n={3} />}
    <Link x1={900} y1={450} x2={FX - 170} y2={FY} t={t} at={filter - 0.2} d={0.5} c={POS} />
    <g opacity={rp(t, filter - 0.3, 0.4)}>
      <TickRing x={FX} y={FY} r={150} t={t} n={48} major={4} c={POS} o={0.7} spin={20} />
      <path d={`M${FX - 80},${FY - 66} H${FX + 80} L${FX + 16},${FY + 10} V${FY + 76} L${FX - 16},${FY + 60} V${FY + 10} Z`} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={2.6} strokeLinejoin="round" />
    </g>
    <PP x={FX} y={690} s="cheapest filter" bg={POS} t={t} at={filter - 0.1} size={40} />
    <PP x={620} y={790} s="a calendar" bg={GOLD} t={t} at={calendar - 0.1} size={40} />
    {ch > 0 && <circle cx={960} cy={440} r={lerp(900, 300, ch)} fill="none" stroke={C.peach} strokeOpacity={0.7 * ch} strokeWidth={1.5 + 4 * ch} />}
  </Svg>;
};

// ── hook → end · riser end: a coral "first move" arrow shoots up, on "back" a mint arc takes it back; "bet against it?" + "?". b = [hook, back, bet]
export const D8Hook: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [hook, bk, bet] = b;
  return <Svg>
    <line x1={260} x2={1180} y1={640} y2={640} stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="3 8" />
    <Arrow x1={360} y1={640} x2={720} y2={260} e={rp(t, hook, 0.45, EIO)} c={NEG} sw={5} />
    <Lb x={430} y={330} s="first move" size={34} c={NEG} o={rp(t, hook + 0.2, 0.3)} />
    {t >= hook && <Rings x={720} y={260} t={t} at={hook} c={NEG} R={260} n={2} />}
    {t >= bk - 0.1 && <Glow d="M740,250 C880,200 1000,330 1060,560" c={POS} sw={4} e={rp(t, bk - 0.1, 0.6, EIO)} />}
    {t >= bk + 0.4 && <path d="M1036,530 L1062,566 L1086,526" fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={rp(t, bk + 0.4, 0.2)} />}
    <Lb x={1080} y={300} s="taken back" size={34} c={POS} o={rp(t, bk + 0.2, 0.3)} />
    <PP x={760} y={790} s="bet against it?" bg={POS} t={t} at={bet - 0.1} size={44} />
    {t >= bet && <Pulse x={760} y={790} t={t} at={bet} c={POS} R={220} n={2} />}
    <QMark t={t} x={1500} y={440} size={300} at={hook} fs={false} />
  </Svg>;
};
