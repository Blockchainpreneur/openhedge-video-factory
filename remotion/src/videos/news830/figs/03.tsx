// NEWS830 v1 · 03_data — the calendar: 52 Fed + 80 inflation + 78 jobs = 210 events (Jan 2020 → Sep 2026), BLS 403, checked against 10y Treasury volume (~10× in 5 min),
// 1 wrong date · 1 holiday · missing months, 1-minute bars for 10 futures, then the 6-question ladder intro and the "17 hours" hook.
// Printed numbers: 52 / 80 / 78 / 210 / Jan 2020 / Sep 2026 / 403 / ~10× / 1 / 10 (SRC.cal), 17 h (SRC.q1.hours). Slots are exact counts; every bar to scale.
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, POS, NEG, C, display, Link, Pulse, TickRing, arc, count, Clock, XMeter, Slots } from "../motifs";
import { QMark, Ladder } from "../story";
import { Pop, back, drift } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { LogoAt } from "../../gpt2/media";
import { SRC } from "../data";
import { WHalo, Charge, Glitch, Stamp, Clock830 } from "./01";

const K = SRC.cal;
export const COLS = [{ k: "Fed", n: K.fed, c: TEAL }, { k: "Inflation", n: K.cpi, c: GOLD }, { k: "Jobs", n: K.jobs, c: POS }];

/** THE CALENDAR: three columns (Fed / Inflation / Jobs) of exact-count slots. on[i] = column pop time, lit[i] 0..1 = share of slots lit, cnt[i] = counter start (ROLL 0.7 s) or undefined. */
export const Columns: React.FC<{ t: number; cx?: number; cy?: number; s?: number; on: number[]; lit?: number[]; cnt?: (number | undefined)[]; o?: number; hl?: number }> =
  ({ t, cx = 960, cy = 500, s = 1, on, lit = [0, 0, 0], cnt = [], o = 1, hl }) => <g opacity={o} transform={`translate(${cx},${cy}) scale(${s})`}>
  {COLS.map((col, i) => { const e = back(t, on[i], 0.45); if (e <= 0.001) return null; const x = (i - 1) * 400; const dim = hl === undefined || hl === i ? 1 : 0.35;
    const c0 = cnt[i]; const v = c0 === undefined ? undefined : Math.round(count(t, c0, 0.7, col.n));
    return <g key={i} opacity={dim} transform={`translate(${x},0) scale(${e}) translate(${-x},0)`}>
      <rect x={x - 130} y={-240} width={260} height={480} rx={22} fill="rgba(4,9,13,0.5)" stroke={col.c} strokeOpacity={0.7} strokeWidth={2} />
      <rect x={x - 136} y={-246} width={272} height={492} rx={26} fill="none" stroke={col.c} strokeOpacity={0.06 + 0.05 * Math.sin(t * 2.5 + i)} strokeWidth={8} />
      <Pill x={x} y={-285} s={col.k} size={36} bg={col.c} />
      <Slots t={t} n={col.n} cols={6} x={x - 70} y={-200} cell={18} gap={10} lit={Math.round(c01(lit[i]) * col.n)} c={col.c} e={rp(t, on[i] + 0.1, 0.6)} />
      {v !== undefined && t >= c0! - 0.02 && <Big x={x} y={-330} s={String(v)} size={110} c={col.c} />}
    </g>; })}
</g>;

// ── cal → bls · transition: "built the calendar" (column frames draw) · fed / cpi / nfp pop: each column springs in (Fed logo · BLS pills) ·
// since: the Jan 2020 → Sep 2026 axis draws. b = [built, calendar, fed, cpi, nfp, since, january, twenty]
export const D1Cal: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [built, cal, fed, cpi, nfp, since, jan, tw] = b; const ax = rp(t, since, 1.0, EIO);
  return <>
    <Svg>
      <TickRing x={960} y={500} r={560} t={t} n={120} major={10} c={W(0.18)} spin={3} e={rp(t, built - 0.2, 0.8)} />
      {t >= cal && <Rings x={960} y={500} t={t} at={cal} c="#fff" R={600} n={3} />}
      <Clock830 t={t} x={190} y={210} r={85} o={0.6} e={rp(t, 0, 0.5)} />
      {[0, 1, 2].map((i) => { const x = 560 + i * 400; const e = rp(t, built + i * 0.12, 0.5, EIO); return <g key={i} opacity={(1 - rp(t, [fed, cpi, nfp][i], 0.3)) * e}>
        <rect x={x - 130} y={260} width={260} height={480} rx={22} fill="none" stroke={W(0.45)} strokeWidth={1.6} strokeDasharray="6 8" />
        {Array.from({ length: 5 }, (_, j) => <line key={j} x1={x - 90} x2={x + 90} y1={330 + j * 80} y2={330 + j * 80} stroke={W(0.15)} strokeWidth={1.2} />)}</g>; })}
      {t >= cal && <Pulse x={960} y={500} t={t} at={cal} c="#fff" R={420} n={2} />}
      <Columns t={t} on={[fed, cpi, nfp]} lit={[0, 0, 0]} />
      {[fed, cpi, nfp].map((a, i) => t >= a ? <Rings key={i} x={560 + i * 400} y={500} t={t} at={a} c={COLS[i].c} R={360} n={3} /> : null)}
      <Pop x={1160} y={820} t={t} at={cpi + 0.3}><Pill x={1160} y={820} s="BLS" size={34} /></Pop>
      <Link x1={1160} y1={790} x2={960} y2={745} t={t} at={cpi + 0.3} d={0.3} c={W(0.5)} />
      <Link x1={1160} y1={790} x2={1360} y2={745} t={t} at={nfp} d={0.3} c={W(0.5)} />
      {/* the axis Jan 2020 → Sep 2026 */}
      <g opacity={rp(t, since - 0.1, 0.3)}>
        <line x1={420} x2={lerp(420, 1500, ax)} y1={870} y2={870} stroke="#fff" strokeWidth={2.2} />
        {Array.from({ length: 7 }, (_, i) => { const x = 420 + (i / (6 + 8 / 12)) * 1080; return x <= lerp(420, 1500, ax) ? <line key={i} x1={x} x2={x} y1={860} y2={880} stroke={W(0.6)} strokeWidth={1.6} /> : null; })}
        <circle cx={lerp(420, 1500, ax)} cy={870} r={8} fill="#fff" />
        <Lb x={400} y={882} s={K.from} size={34} c="#fff" a="end" o={rp(t, jan, 0.3)} />
        <Lb x={1520} y={882} s={K.to} size={34} c="#fff" a="start" o={rp(t, since + 1.0, 0.3)} />
      </g>
      {t >= tw && <Pulse x={420} y={870} t={t} at={tw} c="#fff" R={120} n={2} />}
    </Svg>
    <LogoAt slug="federal-reserve" t={t} at={fed - 0.1} x={560} y={110} h={70} />
  </>;
};

/** padlock gate with "403". */
const Lock: React.FC<{ t: number; x: number; y: number; e: number; shut: number }> = ({ t, x, y, e, shut }) => {
  if (e <= 0.001) return null; const sh = c01(shut);
  return <g transform={`translate(${x},${y}) scale(${e})`}>
    <TickRing x={0} y={0} r={230} t={t} n={72} major={6} c={NEG} o={0.5} spin={-6} />
    <circle r={205} fill="rgba(4,9,13,0.5)" stroke={NEG} strokeOpacity={0.5} strokeWidth={2} />
    <path d={`M-70,${-20 - 40 * (1 - sh)} V-80 A70,70 0 0 1 70,-80 V${-20 - 40 * (1 - sh)}`} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" />
    <rect x={-120} y={-30} width={240} height={170} rx={22} fill="rgba(4,9,13,0.8)" stroke="#fff" strokeWidth={3} />
    <Big x={0} y={95} s={K.denied} size={96} c={NEG} />
  </g>;
};

// ── bls → vol · metal+error: the BLS gate "403 · access denied" slams; "blocks" the shackle closes; automated downloads bounce off (coral ✗);
// joke record_scratch: a magnifier ("people who want to read them") bounces off the lock. b = [bls, blocks, automated, downloads, joke, protecting, people, read]
export const D2Bls: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bls, blocks, auto, dl, joke, prot, people, read] = b; const LX = 1340, LY = 450; const sx = shake(t, bls, 16) + shake(t, joke, 12);
  const le = back(t, bls, 0.45);
  return <Svg><g transform={`translate(${sx},0)`}>
    <Columns t={t} cx={470} cy={520} s={0.6} on={[0, 0.05, 0.1]} o={0.55} />
    <Pop x={470} y={190} t={t} at={bls - 0.05}><Pill x={470} y={190} s="Bureau of Labor Statistics" size={34} /></Pop>
    {t >= bls && <Rings x={LX} y={LY} t={t} at={bls} c={NEG} R={480} n={4} />}
    <Lock t={t} x={LX} y={LY} e={c01(le)} shut={rp(t, blocks, 0.25, EIO)} />
    {t >= blocks && <Rings x={LX} y={LY - 80} t={t} at={blocks} c="#fff" R={260} n={2} />}
    <Pop x={LX} y={760} t={t} at={bls + 0.2}><Pill x={LX} y={760 + drift(t, 0, 3)} s="access denied" size={44} bg={NEG} /></Pop>
    {/* automated downloads bounce off */}
    {t >= auto && Array.from({ length: 6 }, (_, k) => { const u = ((t - auto) * 0.9 + k / 6) % 1; const hit = 0.7; const x = u < hit ? lerp(760, LX - 230, u / hit) : lerp(LX - 230, LX - 420, (u - hit) / (1 - hit)); const y = LY - 150 + k * 60;
      return <g key={k} opacity={rp(t, auto, 0.3) * (u < hit ? 1 : 1 - (u - hit) / (1 - hit))}>
        {u < hit ? <path d={`M${x},${y - 14} V${y + 10} M${x - 10},${y} L${x},${y + 12} L${x + 10},${y}`} fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
          : <path d={`M${x - 12},${y - 12} L${x + 12},${y + 12} M${x + 12},${y - 12} L${x - 12},${y + 12}`} stroke={NEG} strokeWidth={4} strokeLinecap="round" />}</g>; })}
    <Pop x={900} y={760} t={t} at={dl - 0.05}><Pill x={900} y={760} s="automated downloads" size={34} /></Pop>
    {/* the magnifier bounces off the lock */}
    {t >= joke && (() => { const u = (t - joke) * 1.4; const bounce = Math.abs(Math.sin(u * Math.PI)); const mx = lerp(900, LX - 260, bounce), my = LY - 40 + 30 * Math.sin(u * 2);
      return <g opacity={rp(t, joke, 0.2)} transform={`translate(${mx},${my}) rotate(${-20 + 10 * Math.sin(u * 3)})`}>
        <circle r={52} fill="rgba(4,9,13,0.4)" stroke="#fff" strokeWidth={4} /><line x1={-37} y1={37} x2={-90} y2={90} stroke="#fff" strokeWidth={9} strokeLinecap="round" /></g>; })()}
    {t >= joke && <Glitch t={t} at={joke} c={NEG} />}
    {t >= prot && <Pulse x={LX} y={LY} t={t} at={prot} c={NEG} R={300} n={2} />}
    {t >= people && <Pulse x={900} y={LY} t={t} at={people} c="#fff" R={140} n={2} />}
    {t >= read && <Rings x={LX - 230} y={LY - 40} t={t} at={read} c="#fff" R={200} n={2} />}
  </g></Svg>;
};

// ── vol → nospike · data_scan: a scan sweeps the calendar, the 10y Treasury enters · x10 riser→slam: the 8:30 release slams on the market clock ·
// volume: "30 min before" bar (1) vs "first 5 min" bar (~10×, to scale) + XMeter needle to 10 · "five minutes" GOLD 5-min arc on the clock.
// b = [vol, checked, market, x10, real, tenyear, volume, jumps, ten, five]
export const D3Vol: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [vol, chk, mkt, x10, real, tenY, volW, jumps, ten, five] = b; const CX = 400, CY = 470, BY = 760, SC = 34;
  const scan = rp(t, vol, 1.6, EIO); const sl = slam(t, x10); const k = sl > 0 ? lerp(1, 1.2, (sl - 1) / 1.2) : 1;
  const g1 = rp(t, volW - 0.05, 0.4, EIO), g2 = rp(t, jumps, 0.7, EIO); const v2 = t >= jumps + 0.7 ? K.volX : Math.max(1, Math.round(1 + (K.volX - 1) * g2));
  return <>
    <Svg>
      <g opacity={1 - rp(t, x10 - 0.25, 0.4)}><Columns t={t} cx={960} cy={500} s={0.8} on={[0, 0.05, 0.1]} o={0.7} />
        {scan > 0 && scan < 1 && <g><line x1={lerp(560, 1360, scan)} x2={lerp(560, 1360, scan)} y1={240} y2={760} stroke={POS} strokeWidth={3} /><rect x={lerp(560, 1360, scan) - 60} y={240} width={60} height={520} fill={POS} opacity={0.12} /></g>}
        {t >= mkt && <Pulse x={960} y={500} t={t} at={mkt} c={POS} R={420} n={2} />}
      </g>
      <Charge x={CX} y={CY} t={t} end={x10} d={0.9} c={GOLD} R={420} />
      <g opacity={rp(t, x10 - 0.6, 0.4)} transform={`translate(${CX},${CY}) scale(${k}) translate(${-CX},${-CY})`}>
        <Clock t={t} x={CX} y={CY} r={200} hand={t < five ? 30 : lerp(30, 35, rp(t, five, 0.5, EIO))} time={false} marks={[{ m: 30, k: "8:30", c: GOLD }]}
          arcs={[{ a: 0, b: 30, c: W(0.5), e: rp(t, volW, 0.5, EIO), w: 5 }, { a: 30, b: 35, c: GOLD, e: rp(t, five, 0.4, EIO), w: 9 }]} />
      </g>
      {t >= x10 && <Rings x={CX} y={CY} t={t} at={x10} c={GOLD} R={520} n={4} />}
      <Pop x={CX} y={770} t={t} at={real - 0.05}><Pill x={CX} y={770 + drift(t, 0, 3)} s="real release" size={40} bg={GOLD} /></Pop>
      {/* volume bars, to scale (1 : ~10) */}
      <g opacity={rp(t, x10 + 0.1, 0.3)}>
        <line x1={780} x2={1270} y1={BY} y2={BY} stroke={W(0.6)} strokeWidth={2} />
        <rect x={820} y={BY - SC * g1} width={120} height={Math.max(1, SC * g1)} fill="#fff" fillOpacity={0.16} stroke="#fff" strokeWidth={2.2} rx={3} />
        <Big x={880} y={BY - SC - 24} s="1×" size={56} c="#fff" o={g1} />
        <Lb x={880} y={BY + 46} s="30 min before" size={30} c={W(0.8)} />
        {t >= jumps && <rect x={1050} y={BY - SC * lerp(1, K.volX, g2)} width={120} height={SC * lerp(1, K.volX, g2)} fill={GOLD} fillOpacity={0.16} stroke={GOLD} strokeWidth={2.4} rx={3} />}
        {t >= jumps && <Big x={1110} y={BY - SC * lerp(1, K.volX, g2) - 26} s={`~${v2}×`} size={76} c={GOLD} />}
        <Lb x={1110} y={BY + 46} s="first 5 min" size={30} c={W(0.8)} />
      </g>
      {t >= ten && <WHalo x={1110} y={BY - SC * K.volX - 52} w={220} h={90} t={t} at={ten} c={GOLD} R={70} />}
      <XMeter t={t} x={1580} y={500} r={180} v={K.volX} from={1} at={jumps} d={0.9} c={GOLD} showVal={false} label="volume × normal" e={rp(t, x10, 0.6)} />
      {t >= ten && <Pulse x={1580} y={500} t={t} at={ten} c={GOLD} R={260} n={2} />}
      <Pop x={1300} y={200} t={t} at={tenY - 0.05}><Pill x={1300} y={200} s="10y Treasury" size={40} bg={TEAL} /></Pop>
      <Link x1={1360} y1={240} x2={1180} y2={BY - 200} t={t} at={volW} d={0.35} c={TEAL} bend={-0.15} />
    </Svg>
    <LogoAt slug="us-treasury" t={t} at={tenY - 0.1} x={1620} y={170} h={90} />
  </>;
};

/** coral ✗ chip knocked out of the calendar along an arc. */
const XChip: React.FC<{ t: number; at: number; s: string; x0: number; y0: number; x1: number; y1: number }> = ({ t, at, s, x0, y0, x1, y1 }) => {
  if (t < at) return null; const u = rp(t, at, 0.55, EIO); const x = lerp(x0, x1, u), y = lerp(y0, y1, u) - Math.sin(u * Math.PI) * 120; const w = s.length * 40 * 0.56 + 140;
  return <g transform={`translate(${x},${y}) rotate(${(1 - u) * -25})`}>
    <rect x={-w / 2} y={-38} width={w} height={76} rx={38} fill="rgba(4,9,13,0.7)" stroke={NEG} strokeWidth={3} />
    <path d={`M${-w / 2 + 28},-12 L${-w / 2 + 52},12 M${-w / 2 + 52},-12 L${-w / 2 + 28},12`} stroke={NEG} strokeWidth={5} strokeLinecap="round" />
    <text x={-w / 2 + 76} y={14} fill="#fff" fontFamily={display} fontSize={40} fontWeight={500}>{s}</text>
  </g>;
};

// ── nospike → n52 · gavel: rule pill "no spike = no release" · caught / hol / miss blip_error: three coral ✗ chips knocked out of the calendar.
// b = [nospike, release, caught, hol, miss, months]
export const D4Clean: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ns, rel, caught, hol, miss, months] = b; const sl = slam(t, ns); const k = sl > 0 ? lerp(1, 1.3, (sl - 1) / 1.2) : 1;
  return <Svg>
    <Columns t={t} cx={700} cy={540} s={0.78} on={[0, 0.05, 0.1]} o={0.85} />
    <g transform={`translate(960,150) scale(${k}) translate(-960,-150)`} opacity={rp(t, ns - 0.05, 0.1)}><Pill x={960} y={150} s="no spike = no release" size={50} /></g>
    {t >= ns && <><Rings x={960} y={150} t={t} at={ns} c="#fff" R={420} n={3} /><WHalo x={960} y={150} w={620} h={90} t={t} at={ns} c="#fff" R={70} /></>}
    {t >= rel && <Pulse x={960} y={150} t={t} at={rel} c={GOLD} R={260} n={2} />}
    <XChip t={t} at={caught} s={`${K.wrongDate} wrong date`} x0={700} y0={420} x1={1480} y1={360} />
    <XChip t={t} at={hol} s={`${K.holiday} holiday`} x0={1010} y0={520} x1={1480} y1={520} />
    <XChip t={t} at={miss} s="missing months" x0={1010} y0={640} x1={1480} y1={680} />
    {[caught, hol, miss].map((a, i) => t >= a ? <g key={i}><Rings x={[700, 1010, 1010][i]} y={[420, 520, 640][i]} t={t} at={a} c={NEG} R={260} n={2} /><Glitch t={t} at={a} c={NEG} /></g> : null)}
    {t >= months && <Pulse x={1480} y={680} t={t} at={months} c={NEG} R={200} n={2} />}
  </Svg>;
};

// ── n52 → list · n52 / n80 / n78 punch: each column's counter rolls and lands, its slots light · n210 ROLL 1.2 s "210 events" (heavy), the columns slide left ·
// fut data_stream: streams pour into a 1-minute bar glyph, "1-minute bars" + "10 futures".  b = [n52, n80, n78, n210, events, fut, oneMin, ten]
export const D5Count: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [n52, n80, n78, n210, ev, fut, om, ten] = b; const land = n210 + 1.2;
  const mv = rp(t, n210 - 0.1, 0.6, EIO); const cx = lerp(960, 700, mv), s = lerp(1, 0.8, mv);
  const v = Math.round(count(t, n210, 1.2, K.total)); const nk = t >= land ? 1 + 0.12 * Math.exp(-(t - land) * 7) : 1; const sx = shake(t, land, 18);
  const lt = (a: number) => rp(t, a, 0.7, EIO);
  return <Svg><g transform={`translate(${sx},0)`}>
    <Columns t={t} cx={cx} cy={540} s={s} on={[0, 0.05, 0.1]} lit={[lt(n52), lt(n80), lt(n78)]} cnt={[n52, n80, n78]} />
    {[n52, n80, n78].map((a, i) => t >= a ? <g key={i}><Rings x={cx + (i - 1) * 400 * s} y={540 - 330 * s} t={t} at={a} c={COLS[i].c} R={300} n={3} />
      {t >= a + 0.7 && <WHalo x={cx + (i - 1) * 400 * s} y={540 - 365 * s} w={180 * s} h={90 * s} t={t} at={a + 0.7} c={COLS[i].c} R={50} />}</g> : null)}
    {/* 210 = 52 + 80 + 78 */}
    {[0, 1, 2].map((i) => <Link key={i} x1={cx + (i - 1) * 400 * s} y1={540 - 400 * s} x2={1560} y2={300} t={t} at={n210 + i * 0.08} d={0.4} c={COLS[i].c} bend={-0.12} />)}
    <g opacity={rp(t, n210 - 0.05, 0.15)} transform={`translate(1600,380) scale(${nk}) translate(-1600,-380)`}><Big x={1600} y={450} s={String(v)} size={200} /></g>
    {t >= land && <><WHalo x={1600} y={380} w={400} h={170} t={t} at={land} c="#fff" R={110} /><Rings x={1600} y={380} t={t} at={land} c="#fff" R={600} n={4} /></>}
    <Pop x={1600} y={540} t={t} at={ev - 0.05}><Pill x={1600} y={540} s="events" size={46} /></Pop>
    {/* fut: data streams → one 1-minute bar glyph */}
    {t >= fut && <Rings x={1300} y={740} t={t} at={fut} c={GOLD} R={300} n={3} />}
    <Link x1={1470} y1={560} x2={1320} y2={660} t={t} at={fut} d={0.35} c={GOLD} />
    <g opacity={rp(t, fut, 0.3)}>
      <line x1={1300} x2={1300} y1={650} y2={830} stroke={GOLD} strokeWidth={2.5} />
      <rect x={1275} y={690 + 6 * Math.sin(t * 3)} width={50} height={100} rx={4} fill={GOLD} fillOpacity={0.2} stroke={GOLD} strokeWidth={2.5} />
      {[0, 1, 2, 3].map((j) => { const u = ((t - fut) * 1.2 + j / 4) % 1; return <circle key={j} cx={lerp(1840, 1340, u)} cy={745} r={5} fill={GOLD} opacity={Math.sin(u * Math.PI)} />; })}
    </g>
    <Pop x={1640} y={700} t={t} at={om - 0.05}><Pill x={1660} y={700} s="1-minute bars" size={38} bg={GOLD} /></Pop>
    <Pop x={1640} y={790} t={t} at={ten - 0.05}><Pill x={1660} y={790 + drift(t, 1, 3)} s={`${K.markets.length} futures`} size={38} /></Pop>
  </g></Svg>;
};

const TILE_C = (k: string) => (/Treasury|Euro|Yen/.test(k) ? TEAL : k === "Gold" ? GOLD : "#fff");
/** the 10 markets as tiles (2 × 5), each with one 1-minute bar glyph; `on[i]` = light time. */
export const Tiles: React.FC<{ t: number; on: number[]; at: number; y0?: number; o?: number }> = ({ t, on, at, y0 = 400, o = 1 }) => <g opacity={o}>
  {K.markets.map((m, i) => { const x = 360 + (i % 5) * 300, y = y0 + Math.floor(i / 5) * 270; const e = back(t, at + i * 0.04, 0.4); if (e <= 0.001) return null;
    const lit = rp(t, on[i], 0.3); const c = TILE_C(m);
    return <g key={m} transform={`translate(${x},${y}) scale(${e})`}>
      <rect x={-125} y={-105} width={250} height={210} rx={20} fill="rgba(4,9,13,0.55)" stroke={lit > 0 ? c : W(0.4)} strokeWidth={lit > 0 ? 2.6 : 1.5} strokeDasharray={lit > 0 ? undefined : "5 7"} />
      <line x1={-60} x2={-60} y1={-70} y2={10} stroke={c} strokeOpacity={0.3 + 0.7 * lit} strokeWidth={2} />
      <rect x={-78} y={-50 + 4 * Math.sin(t * 3 + i)} width={36} height={44} rx={3} fill={c} fillOpacity={0.25 * lit} stroke={c} strokeOpacity={0.3 + 0.7 * lit} strokeWidth={2} />
      <text x={-30} y={-12} fill={c} fillOpacity={0.4 + 0.6 * lit} fontFamily={display} fontSize={28}>1 min</text>
      <text x={0} y={70} textAnchor="middle" fill="#fff" fillOpacity={0.45 + 0.55 * lit} fontFamily={display} fontSize={m.length > 9 ? 30 : 36} fontWeight={500}>{m}</text>
      {lit > 0 && lit < 1 && <rect x={-125 - 20 * lit} y={-105 - 20 * lit} width={250 + 40 * lit} height={210 + 40 * lit} rx={20 + 20 * lit} fill="none" stroke={c} strokeOpacity={1 - lit} strokeWidth={4} />}
    </g>; })}
</g>;

// ── list · pop_bubble_multi: the 10 market tiles pop, then light one by one as they are named. b = [list, ...10 light times]
export const D6List: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [list, ...on] = b;
  return <Svg>
    <Pill x={960} y={150} s={`${K.total} events · ${K.markets.length} futures · 1-minute bars`} size={38} />
    <Tiles t={t} on={on} at={list} />
    {t >= list && <Rings x={960} y={535} t={t} at={list} c="#fff" R={700} n={3} />}
    {on.map((a, i) => t >= a ? <Pulse key={i} x={360 + (i % 5) * 300} y={400 + Math.floor(i / 5) * 270} t={t} at={a} c={TILE_C(K.markets[i])} R={150} n={1} /> : null)}
  </Svg>;
};

// ── hook · riser_2s ends here: "Question one" → Q1 ring lights, "17 h" lands GOLD-mint on "seventeen hours" + "?". b = [hook, one, seventeen, hours]
export const D8Hook: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [hook, one, sev, hrs] = b; const sl = slam(t, sev); const k = sl > 0 ? lerp(1, 1.2, (sl - 1) / 1.2) : 1;
  return <Svg>
    <Clock t={t} x={560} y={480} r={240} e={rp(t, 0, 0.5)} hand={30 + 5 * rp(t, sev, 0.6, EIO)} time={false} marks={[{ m: 30, k: "8:30", c: GOLD }]} arcs={[{ a: 30, b: 35, c: POS, e: rp(t, sev, 0.6, EIO), w: 10 }]} />
    {t >= hook && <Rings x={560} y={480} t={t} at={hook} c={TEAL} R={520} n={4} />}
    <Pop x={1340} y={250} t={t} at={one - 0.1}><Pill x={1340} y={250} s="Q1 · How much does it move?" size={40} bg={TEAL} /></Pop>
    <g opacity={rp(t, sev - 0.05, 0.12)} transform={`translate(1340,460) scale(${k}) translate(-1340,-460)`}><Big x={1340} y={540} s={`${SRC.q1.hours} h`} size={220} c={POS} /></g>
    {t >= sev && <WHalo x={1340} y={470} w={460} h={190} t={t} at={sev} c={POS} R={100} />}
    {t >= hrs && <Pulse x={1340} y={470} t={t} at={hrs} c={POS} R={320} n={3} />}
    <Link x1={810} y1={470} x2={1090} y2={470} t={t} at={sev} d={0.3} c={POS} />
    <QMark t={t} x={1340} y={760} size={120} at={hook + 0.3} fs={false} />
  </Svg>;
};
export { Ladder, Charge };
