// KNEW v1 · 04_election — ROUND 2: election night 2024. $1.5B on one night; odds 61 % at 6 pm → almost 100 by morning; Wall Street traded the same news
// (dollar, yields, stocks). At 10 pm the bettors had 83 % while the Nasdaq was already +1.1 % (midnight +1.2 %: only a tenth more). Futures moved
// 10–30 min BEFORE the odds (WhoFirst p −0.7). One night, not proof. Score: crowd 0 · 2 rounds. Ends on "?".
// Every printed number from SRC.election / narration. Night clock, lanes, glyphs = neutral layout. Nasdaq bars +1.1 / +1.2 TO SCALE.
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, C, display, Pulse, Link, TickRing, pct, Thermo, WhoFirst, Race } from "../motifs";
import { Ladder, QMark, TEST_COL } from "../story";
import { LogoAt } from "../../gpt2/media";
import { Rings, Rays } from "../../orb2/figs/01";
import { Ck, Stamp, Moon, sp, PillS, LbS, Halo } from "./03";
import { SRC } from "../data";

const E = SRC.election;
const on = (t: number, at: number, d = 0.35) => rp(t, at - 0.05, d);

// ── s2 · BIG REVEAL: the ladder lights ROUND 2 (Election night) + "Nov 5, 2024" + moon.
export const Round2: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <Ladder t={t} step={2}>
  <PillS x={1400} y={850} s={SRC.data.election} size={36} k={sp(t, b[1])} t={t} />
  <Moon x={1680} y={845} r={42} t={t} o={rp(t, b[0] - 0.2, 0.4)} />
  {t >= b[0] && <Pulse x={1680} y={845} t={t} at={b[0]} c="#fff" R={120} n={2} />}
</Ladder>;

// ── b15 · CASH: packets pour into the "who wins?" ring; "biggest night"; "$1.5B" lands on "one and a half billion"; "on who would win".  b = [biggest, one, who]
export const B15: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const sc = t < b[1] - 0.1 ? 0 : lerp(1.3, 1, rp(t, b[1] - 0.1, 0.35, EIO));
  return <Svg>
    <TickRing x={560} y={460} r={210} t={t} n={120} major={10} c={W(0.5)} spin={4} />
    <circle cx={560} cy={460} r={180} fill="rgba(4,9,13,0.55)" stroke={GOLD} strokeOpacity={0.6} strokeWidth={2} />
    <PillS x={560} y={440} s="Polymarket" size={36} k={sp(t, 0)} t={t} />
    {t >= b[3] && <Pulse x={560} y={460} t={t} at={b[3]} c="#fff" R={200} n={2} />}
    {t >= b[4] && t < b[4] + 0.8 && <Rays x={1330} y={460} t={t} at={b[4]} c="#fff" n={16} r0={230} r1={140} />}
    <Lb x={560} y={530} s="who wins?" size={32} c={W(0.8)} />
    <Rings x={560} y={460} t={t} at={0} c={GOLD} R={360} n={3} />
    {[0, 1, 2, 3, 4, 5].map((i) => <Link key={i} x1={1840} y1={180 + i * 120} x2={760} y2={460} t={t} at={i * 0.07} d={0.5} c={GOLD} bend={(i - 2.5) * 0.03} o={0.5} />)}
    {t >= 0.5 && Array.from({ length: 10 }, (_, k) => { const ph = ((t - 0.5) * 0.55 + k / 10) % 1; const i = k % 6; const x = lerp(1840, 760, ph), y = lerp(180 + i * 120, 460, ph);
      return <g key={k} opacity={Math.sin(ph * Math.PI)}><circle cx={x} cy={y} r={14} fill="none" stroke={GOLD} strokeWidth={2} /><text x={x} y={y + 7} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={20}>$</text></g>; })}
    <PillS x={1330} y={220} s="biggest night" size={36} k={sp(t, b[0])} t={t} />
    <Moon x={1580} y={215} r={44} t={t} o={on(t, b[0] + 0.2)} />
    {t >= b[1] - 0.1 && <><Halo x={1330} y={460} t={t} at={b[1] - 0.1} c="#fff" R={380} n={2}  r0={260} /><Rays x={1330} y={460} t={t} at={b[1] - 0.1} c={GOLD} n={22} r0={210} r1={220} /></>}
    <g transform={`translate(1330,530) scale(${sc})`} opacity={c01((t - b[1] + 0.1) * 6)}><Big x={0} y={0} s={`$${E.bet}B`} size={210} /></g>
    <LbS x={1330} y={650} s="on who would win" size={36} c="#fff" k={sp(t, b[2])} t={t} />
  </Svg>;
};

/** Election-night clock: a half dial 6 pm (left) → morning (right) over the top; hand at hour h (0 = 6 pm … 12 = 6 am). marks = [h, label]. */
const NightClock: React.FC<{ t: number; h: number; x?: number; y?: number; r?: number; marks: [number, string][]; o?: number }> = ({ t, h, x = 620, y = 640, r = 320, marks, o = 1 }) => {
  const P = (hh: number, rr: number) => { const a = Math.PI + (hh / 12) * Math.PI; return [x + Math.cos(a) * rr, y + Math.sin(a) * rr] as const; };
  const tip = P(h, r * 0.86);
  return <g opacity={o}>
    <path d={`M${x - r},${y} A${r},${r} 0 0 1 ${x + r},${y}`} fill="none" stroke={W(0.55)} strokeWidth={2} />
    <path d={`M${P(0, r)[0]},${P(0, r)[1]} A${r},${r} 0 0 1 ${P(h, r)[0]},${P(h, r)[1]}`} fill="none" stroke={POS} strokeWidth={4} />
    {Array.from({ length: 13 }, (_, i) => { const a = P(i, r), b = P(i, r + (i % 2 ? 12 : 22)); return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={W(0.6)} strokeWidth={1.6} />; })}
    {marks.map(([hh, s]) => { const p = P(hh, r + 62); return <Lb key={s} x={p[0]} y={p[1] + 10} s={s} size={30} c={W(0.8)} />; })}
    <Moon x={x} y={y - r * 0.45} r={38} t={t} o={0.6} />
    <line x1={x} y1={y} x2={tip[0]} y2={tip[1]} stroke="#fff" strokeWidth={3} strokeLinecap="round" />
    <circle cx={tip[0]} cy={tip[1]} r={9} fill="#fff" /><circle cx={x} cy={y} r={7} fill="#fff" />
  </g>;
};
const clockTip = (h: number, x = 620, y = 640, r = 320) => { const a = Math.PI + (h / 12) * Math.PI; return [x + Math.cos(a) * r * 0.86, y + Math.sin(a) * r * 0.86] as const; };

// ── six · PILL UP: "6 pm" pops, Thermo 0 → 61 % on its word; morn: the hand sweeps to morning, Thermo → almost 100 ("~100%").  b = [sixtyone, morning, hundred]
export const Six: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const h = lerp(0, 12, rp(t, b[1], b[2] - b[1] + 0.3, EIO)); const ph2 = t >= b[1] + 0.2;
  const val = !ph2 ? lerp(0, E.six, rp(t, b[0] - 0.5, 0.8, EIO)) : lerp(E.six, 99, rp(t, b[1] + 0.2, b[2] + 0.3 - b[1] - 0.2, EIO));
  const fy = 820 - (val / 100) * 560; const tip = clockTip(h);
  return <Svg>
    <NightClock t={t} h={h} marks={[[12, "morning"]]} />
    <PillS x={300} y={lerp(720, 690, on(t, 0))} s="6 pm" bg={POS} size={40} k={sp(t, 0)} t={t} />
    <Thermo t={t} x={1350} v={ph2 ? 99 : E.six} from={ph2 ? E.six : 0} at={ph2 ? b[1] + 0.2 : b[0] - 0.5} d={ph2 ? b[2] + 0.3 - b[1] - 0.2 : 0.8} big={1} label="odds" />
    {t >= b[0] - 0.5 && <Big x={1410} y={fy + 38} s={t >= b[2] ? "~100%" : pct(Math.round(val))} size={110} c={POS} a="start" />}
    <PillS x={1350} y={170} s="Trump" size={38} k={sp(t, b[3])} t={t} />
    <Link x1={tip[0]} y1={tip[1]} x2={1300} y2={fy} t={t} at={0.4} d={0.5} c={POS} o={0.6} />
    {t >= b[2] && <Pulse x={1350} y={820} t={t} at={b[2]} c={POS} R={200} n={2} />}
  </Svg>;
};

// ── mean: the same news → Polymarket (odds) and Wall Street (gold); dollar: three gold pills "stronger dollar" / "higher yields" / "higher stocks".
// b = [wall, dollar, d1, d2, d3]
export const Mean: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <Svg>
  <circle cx={960} cy={220} r={70} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={2.2} opacity={rp(t, 0, 0.3)} />
  <Pulse x={960} y={220} t={t} at={0.2} c="#fff" R={160} n={2} />
  <Lb x={960} y={230} s="news" size={32} c="#fff" o={rp(t, 0, 0.3) * (1 - on(t, b[1]))} />
  <PillS x={960} y={330} s="Trump win" size={36} k={sp(t, b[1])} t={t} />
  <PillS x={420} y={520} s="Polymarket" bg={POS} size={40} k={sp(t, 0.1)} t={t} />
  <Link x1={900} y1={260} x2={500} y2={480} t={t} at={0.3} d={0.5} c={POS} />
  <circle cx={1500} cy={520} r={64} fill="rgba(4,9,13,0.55)" stroke={GOLD} strokeWidth={2.4} opacity={on(t, b[0])} />
  <LbS x={1500} y={530} s="Wall St" size={32} c={GOLD} k={sp(t, b[0])} t={t} />
  <Link x1={1020} y1={260} x2={1440} y2={470} t={t} at={b[0] + 0.1} d={0.5} c={GOLD} />
  {[["stronger dollar", b[2]], ["higher yields", b[3]], ["higher stocks", b[4]]].map(([s, at], i) => { const a = at as number; const y = 660 + i * 80;
    return <g key={s as string} opacity={on(t, a)}>
      <Pill x={1520} y={y} s={s as string} bg={GOLD} size={32} />
      <path d={`M1330,${y + 14 - 6 * on(t, a)} l0,-30 m-10,10 l10,-10 l10,10`} fill="none" stroke={GOLD} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    </g>; })}
  <Link x1={1500} y1={584} x2={1500} y2={630} t={t} at={b[2]} d={0.3} c={GOLD} packet={false} />
  <LbS x={420} y={600} s="same news" size={30} c={W(0.7)} k={sp(t, b[5])} t={t} />
</Svg>;

// ── line: lanes lined up minute by minute — odds (mint), Nasdaq (logo), euro, Treasury futures; "minute": minute grid + scanner.  b = [nasdaq, euro, treasury, minute]
export const LineUp: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const X0 = 560, X1 = 1700; const g = rp(t, b[3] - 0.2, 0.8, EIO); const scan = X0 + ((Math.max(0, t - b[3]) * 380) % (X1 - X0));
  const lanes: [number, string, string, number][] = [[260, "odds", POS, b[4]], [420, "", GOLD, b[0]], [580, "euro", GOLD, b[1]], [740, "Treasury futures", GOLD, b[2]]];
  return <>
    <Svg>
      {lanes.map(([y, s, c, at]) => <g key={y} opacity={on(t, at)}>
        <line x1={X0} x2={lerp(X0, X1, rp(t, at, 0.6, EIO))} y1={y} y2={y} stroke={c} strokeOpacity={0.5} strokeWidth={1.8} strokeDasharray="4 8" />
        {s && <Lb x={X0 - 30} y={y + 11} s={s} size={34} c={c} a="end" />}
      </g>)}
      {g > 0 && Array.from({ length: 39 }, (_, i) => { const x = X0 + i * 30; return x < lerp(X0, X1, g) ? <line key={i} x1={x} x2={x} y1={230} y2={770} stroke={W(0.12)} strokeWidth={1} /> : null; })}
      {t >= b[3] && <><line x1={scan} x2={scan} y1={220} y2={780} stroke="#fff" strokeOpacity={0.7} strokeWidth={2} />
        {lanes.map(([y, , c]) => <circle key={y} cx={scan} cy={y} r={7} fill={c} />)}</>}
      <PillS x={1130} y={860} s="minute by minute" size={36} k={sp(t, b[3])} t={t} />
    </Svg>
    <LogoAt slug="nasdaq" t={t} at={b[0]} x={430} y={420} h={44} />
  </>;
};

// ── ten · IMPACT SOFT: the hand lands at 10 pm (pulse); Thermo 61 → 83 % on its word; "still not sure".  b = [eightythree, notsure]
export const Ten: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const h = lerp(0, 4, rp(t, 0, 0.5, EIO)); const tip = clockTip(h);
  return <Svg>
    <NightClock t={t} h={h} marks={[[0, "6 pm"], [12, "morning"]]} />
    <Pulse x={tip[0]} y={tip[1]} t={t} at={0.4} c="#fff" R={140} n={2} />
    <PillS x={tip[0] - 40} y={tip[1] - 70} s="10 pm" size={40} k={sp(t, 0.3)} t={t} />
    <g transform={`translate(1350,540) scale(${sp(t, b[2])}) translate(-1350,-540)`}><Thermo t={t} x={1350} v={E.ten} from={E.six} at={b[0] - 0.4} d={0.8} label="odds" /></g>
    <PillS x={1350} y={170} s="still not sure" bg={C.peach} size={36} k={sp(t, b[1])} t={t} />
    <Link x1={tip[0] + 20} y1={tip[1]} x2={1300} y2={820 - 0.83 * 560} t={t} at={0.6} d={0.5} c={POS} o={0.6} />
  </Svg>;
};

// ── nq · RISER + SLAM: Nasdaq slams in; bars TO SCALE 10 pm +1.1 % (rolls onto "one point one") vs midnight +1.2 %; "+0.1" bracket on "tenth";
// the 83 % odds (dim) linked to the same 10 pm moment.  b = [one, mid, tenth]
export const Nq: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const Y = 760, S = 330; const v1 = t >= b[0] + 0.6 ? E.nqAt10 : lerp(0, E.nqAt10, rp(t, 0.2, b[0] + 0.6 - 0.2, EIO)); const e2 = rp(t, b[1] + 0.3, 0.7, EZ);
  const v2 = lerp(E.nqAt10, E.nqMidnight, e2); const sc = t < 0 ? 0 : lerp(1.4, 1, rp(t, 0, 0.3, EIO));
  return <>
    <Svg>
      <g opacity={0.45}><Thermo t={t + 5} x={300} v={E.ten} from={E.ten} label="odds · 10 pm" big={80} /></g>
      <line x1={760} x2={1720} y1={Y} y2={Y} stroke={W(0.6)} strokeWidth={1.5} />
      <Lb x={740} y={Y + 10} s="0%" size={28} c={W(0.6)} a="end" />
      <rect x={920} y={Y - v1 * S} width={90} height={v1 * S} fill={GOLD} fillOpacity={0.18} stroke={GOLD} strokeWidth={2.6} />
      <Big x={965} y={Y - v1 * S - 30} s={`+${v1.toFixed(1)}%`} size={72} c={GOLD} />
      <Lb x={965} y={Y + 46} s="10 pm" size={30} c="#fff" />
      <PillS x={965} y={210} s="already" bg={GOLD} size={36} k={sp(t, b[0] + 0.3)} t={t} />
      <g opacity={c01(e2 * 3)}>
        <rect x={1430} y={Y - v2 * S} width={90} height={v2 * S} fill={GOLD} fillOpacity={0.18} stroke={GOLD} strokeWidth={2.6} />
        <Big x={1475} y={Y - v2 * S - 30} s={`+${v2.toFixed(1)}%`} size={72} c={GOLD} />
        <Lb x={1475} y={Y + 46} s="midnight" size={30} c="#fff" />
        <line x1={1010} x2={1430} y1={Y - E.nqAt10 * S} y2={Y - E.nqAt10 * S} stroke={W(0.45)} strokeWidth={1.6} strokeDasharray="6 8" />
        {t >= b[3] && <Pulse x={1475} y={Y - E.nqMidnight * S} t={t} at={b[3]} c={GOLD} R={130} n={2} />}
      </g>
      <g opacity={on(t, b[2])}>
        <path d={`M1545,${Y - E.nqAt10 * S} h18 V${Y - E.nqMidnight * S} h-18`} fill="none" stroke={GOLD} strokeWidth={2.4} />
        <Big x={1580} y={Y - 1.15 * S + 18} s="+0.1" size={52} c={GOLD} a="start" />
      </g>
      <Link x1={360} y1={500} x2={900} y2={Y - E.nqAt10 * S + 30} t={t} at={b[0] + 0.6} d={0.5} c={W(0.6)} />
      <Rings x={1450} y={150} t={t} at={0} c={GOLD} R={300} n={3} /><Rays x={1450} y={150} t={t} at={0} c={GOLD} n={18} r0={140} r1={160} />
    </Svg>
    <div style={{ position: "absolute", inset: 0, transform: `scale(${sc})`, transformOrigin: "1450px 150px" }}><LogoAt slug="nasdaq" t={t + 1} x={1450} y={150} h={62} /></div>
  </>;
};

// ── lead · ZAP LINK: the race — futures arrive first ("moved"), odds later ("odds"); WhoFirst p −0.7 "futures 10–30 min ahead"; "not after"; "one night · not proof".
// b = [moved, before, odds, notafter, one]
export const Lead: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <Svg>
  <Race t={t} fa={b[2]} fb={b[0]} x0={380} x1={1500} y={230} gapY={190} e={rp(t, 0, 0.3)} />
  {t < 0.6 && <Rings x={380} y={325} t={t} at={0} c="#fff" R={300} n={2} />}
  <Link x1={1500} y1={420} x2={1500} y2={230} t={t} at={b[2]} d={0.3} c={W(0.8)} />
  {t >= b[2] && <PillS x={1640} y={325} s="10–30 min" bg={GOLD} size={32} k={sp(t, b[2] + 0.2)} t={t} />}
  <WhoFirst t={t} p={-0.7} at={b[1] - 0.6} y={790} label={`futures ${E.leadMin[0]}–${E.leadMin[1]} min ahead`} e={rp(t, 0.4, 0.4)} />
  <LbS x={1640} y={150} s="not after" size={32} c={NEG} k={sp(t, b[3])} t={t} />
  <PillS x={1330} y={600} s="one night · not proof" size={34} k={sp(t, b[4])} t={t} />
</Svg>;

// ── joke: Bloomberg-style terminals (gold, decided ✓) vs the app (mint, waiting …) linked to a TV that calls it.  b = [terminals, decided, app, waiting, tv, call]
export const Joke04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const tv = t >= b[5] ? 0.5 + 0.5 * Math.sin((t - b[5]) * 10) : 0;
  return <Svg>
    <Moon x={960} y={140} r={46} t={t} o={rp(t, 0, 0.4)} />
    <g opacity={on(t, 0)}>
      <rect x={370} y={330} width={300} height={190} rx={10} fill="rgba(4,9,13,0.55)" stroke={GOLD} strokeWidth={2.4} />
      {[0, 1, 2].map((k) => <line key={k} x1={395} x2={395 + 120 + 100 * ((k * 0.37 + t * 0.4) % 1)} y1={370 + k * 40} y2={370 + k * 40} stroke={GOLD} strokeOpacity={0.6} strokeWidth={3} strokeLinecap="round" />)}
      {Math.sin(t * 8) > 0 && <rect x={395} y={480} width={14} height={22} fill={GOLD} />}
      <path d="M520,520 L520,560 M460,565 L580,565" stroke={GOLD} strokeWidth={2.4} />
    </g>
    <LbS x={520} y={630} s="terminals" size={34} c={GOLD} k={sp(t, b[0])} t={t} />
    <Ck x={680} y={320} r={34} e={rp(t, b[1], 0.35, EZ)} c={GOLD} />
    <LbS x={520} y={290} s="decided" size={32} c={GOLD} k={sp(t, b[1])} t={t} />
    <g opacity={on(t, b[2])}>
      <rect x={1120} y={320} width={120} height={220} rx={22} fill="rgba(4,9,13,0.55)" stroke={POS} strokeWidth={2.4} />
      <circle cx={1180} cy={515} r={7} fill="none" stroke={POS} strokeWidth={1.6} />
    </g>
    <LbS x={1180} y={630} s="app" size={34} c={POS} k={sp(t, b[2])} t={t} />
    <g opacity={on(t, b[3])}>{[0, 1, 2].map((k) => <circle key={k} cx={1155 + k * 25} cy={420} r={7} fill={POS} opacity={0.3 + 0.7 * Math.max(0, Math.sin(t * 5 - k * 0.8))} />)}
      <Lb x={1180} y={290} s="waiting" size={32} c={POS} /></g>
    <g opacity={on(t, b[4])}>
      <rect x={1510} y={350} width={220} height={150} rx={10} fill={`rgba(255,255,255,${0.05 + 0.25 * tv})`} stroke="#fff" strokeWidth={2.4} />
      <path d="M1580,350 L1550,300 M1660,350 L1690,300" stroke="#fff" strokeWidth={2} />
      <Lb x={1620} y={630} s="TV" size={34} c="#fff" />
    </g>
    <Link x1={1250} y1={430} x2={1500} y2={425} t={t} at={b[4] + 0.1} d={0.4} c={W(0.7)} />
    {t >= b[5] && <Pulse x={1620} y={425} t={t} at={b[5]} c="#fff" R={200} n={2} />}
    <Link x1={680} y1={430} x2={1110} y2={430} t={t} at={b[2] + 0.2} d={0.5} c={GOLD} o={0.45} />
  </Svg>;
};

// ── score · STAMP: scoreboard — Round 1 The Fed "same 10 min", Round 2 Election night "futures first"; crowd wins: big coral "0".  b = [zero, crowd]
export const Score: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const rows: [string, string, string][] = [["The Fed", "same 10 min", TEST_COL[0]], ["Election night", "futures first", TEST_COL[1]]];
  return <Svg>
    {rows.map(([n, v, c], i) => { const y = 380 + i * 200; const e = rp(t, 0.1 + i * 0.2, 0.4);
      return <g key={n} opacity={e}>
        <circle cx={220} cy={y} r={46} fill="rgba(4,9,13,0.55)" stroke={c} strokeWidth={2.6} />
        <text x={220} y={y + 16} textAnchor="middle" fill={c} fontFamily={display} fontSize={44} fontWeight={300}>{i + 1}</text>
        <Lb x={300} y={y + 14} s={n} size={44} c="#fff" a="start" w={300} />
        <Pill x={300 + 160} y={y + 70} s={v} bg={i ? GOLD : "#fff"} size={30} />
        <g transform={`translate(860,${y})`} opacity={on(t, b[0])}><path d="M-18,-18 L18,18 M18,-18 L-18,18" stroke={NEG} strokeWidth={5} strokeLinecap="round" /></g>
      </g>; })}
    <Stamp x={1400} y={210} s="2 rounds" t={t} at={0} c="#fff" size={48} />
    <g opacity={c01((t - b[0] + 0.05) * 6)} transform={`translate(1400,640) scale(${t < b[0] ? 0 : lerp(1.4, 1, rp(t, b[0], 0.3, EIO))})`}><Big x={0} y={0} s="0" size={300} c={NEG} /></g>
    {t >= b[0] && <Halo x={1400} y={540} t={t} at={b[0]} c={NEG} R={320} n={2}  r0={230} />}
    <LbS x={1400} y={740} s="wins for the crowd" size={36} c="#fff" k={sp(t, b[1])} t={t} />
  </Svg>;
};

// ── hook: "?" over the next (coral, dashed) round ring — "the round everyone talks about".  b = [round]
export const Hook04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <Svg>
  <circle cx={960} cy={470} r={360} fill="none" stroke={TEST_COL[2]} strokeWidth={2} strokeDasharray="4 10" opacity={rp(t, 0, 0.5)} transform={`rotate(${t * 6},960,470)`} />
  <Pulse x={960} y={470} t={t} at={b[0]} c={NEG} R={300} n={2} />
  {t >= b[1] && <Halo x={960} y={470} t={t} at={b[1]} c={NEG} R={420} n={2}  r0={260} />}
  <LbS x={960} y={110} s="ROUND 3 OF 5" size={34} c={NEG} k={sp(t, b[0])} t={t} />
  <Pill x={300} y={470} s="crowd 0 · 2 rounds" size={32} o={0.6 * rp(t, 0, 0.3)} />
  <Link x1={440} y1={470} x2={590} y2={470} t={t} at={0.3} d={0.4} c={NEG} />
  <QMark t={t} x={960} y={470} size={330} fs={false} />
</Svg>;
