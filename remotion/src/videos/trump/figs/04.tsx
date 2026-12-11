// TRUMP v1 · 04_listen — Q1 "Does it listen?": typical post 1.01× vs random minute 0.99× (rounding error); big moves (> 3× normal) 9.1% vs 12.7%
// TO SCALE (spoken 9 / 13); evenings & weekends (no values); polls / ratings / nicknames 1.00×; hook: the April 9 card returns.
// Printed numbers: 1.01, 0.99, 0.02 (their difference), 3.0, 9.1%, 12.7%, 1.00 (SRC.listen). Heartbeat / clock / week glyphs carry no values.
import React from "react";
import { Svg, Lb, Big, Pill, Glow, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, C, display, Link, Pulse, Strike, TickRing, XMeter, PostCard, xr, pct, LILAC, arc } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { Pop, Halo, drift } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { shake } from "../../exits1/figs/01";
import { Chip, Bar, Stamp } from "./03";

const L = SRC.listen, A = SRC.apr9;

/** heartbeat line glyph (no values): a flat line with a beat travelling along it. */
const Heart: React.FC<{ t: number; x0: number; x1: number; y: number; e: number; c?: string; at: number }> = ({ t, x0, x1, y, e, c = W(0.7), at }) => {
  const n = 120; const ph = ((t - at) * 0.9) % 1; const bx = lerp(x0, x1, ph);
  const pts = Array.from({ length: n + 1 }, (_, i) => { const x = lerp(x0, x1, i / n); const d = (x - bx) / 22; const yy = y - (Math.abs(d) < 3 ? (d > -1 && d < 0 ? -70 * (d + 1) : d >= 0 && d < 1 ? -70 * (1 - d) + 30 * d : 0) : 0); return `${i ? "L" : "M"}${x.toFixed(1)},${yy.toFixed(1)}`; }).join(" ");
  return <Glow d={pts} c={c} sw={2.2} e={e} />;
};

// ── guess → big · two XMeters: "after a post" (mint) ROLLS to 1.01× from m101 (1.0 s), "random minute" (white) — its pill drops on m099, needle lands on "nine";
// round = record_scratch: both jolt, a "0.02" bracket + "rounding error" pill.  b = [guess, typ, m101, one, m099, nine, round, rounding]
export const L4Meters: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [guess, typ, m101, one, m099, nine, round, rounding] = b; const sh = shake(t, round, 18);
  const lv = t < m101 ? null : { v: L.post, from: 0.5, at: m101, d: 1.0 }; const rv = t < nine - 0.8 ? null : { v: L.random, from: 0.5, at: nine - 0.8, d: 0.8 };
  const pd = rp(t, m099, 0.45, EZ);
  return <Svg>
    <Heart t={t} x0={160} x1={1760} y={880} e={rp(t, guess, 0.6)} at={guess} c={W(0.45)} />
    <g transform={`translate(${sh},0)`}>
      <XMeter t={t} x={560} y={430} r={220} v={lv ? lv.v : 1} from={lv ? lv.from : 1} at={lv ? lv.at : 0} d={lv ? lv.d : 0.1} c={POS} big={96} showVal={!!lv} e={rp(t, guess - 0.2, 0.6)} />
      <XMeter t={t} x={1360} y={430} r={220} v={rv ? rv.v : 1} from={rv ? rv.from : 1} at={rv ? rv.at : 0} d={rv ? rv.d : 0.1} c="#fff" big={96} showVal={!!rv} e={rp(t, guess - 0.1, 0.6)} />
      {!lv && <Big x={560} y={600} s="?" size={110} c={W(0.6 + 0.3 * Math.sin(t * 6))} />}
      {!rv && <Big x={1360} y={600} s="?" size={110} c={W(0.6 + 0.3 * Math.sin(t * 6 + 1))} />}
    </g>
    {t >= guess && t < typ + 1 && <Pulse x={960} y={430} t={t} at={guess} c={C.peach} R={260} n={3} />}
    <Pop x={960} y={110} t={t} at={guess}><Pill x={960} y={110} s="guess first" size={36} /></Pop>
    <Pop x={560} y={760} t={t} at={typ}><Pill x={560} y={760 + drift(t, 0, 3)} s="after a post" bg={POS} size={34} /></Pop>
    <Pill x={1360} y={lerp(560, 760, pd)} s="random minute" size={34} o={pd} />
    {t >= m101 + 1 && <Halo x={560} y={560} t={t} at={m101 + 1} c={POS} r0={170} R={90} />}
    {t >= one && <Pulse x={560} y={430} t={t} at={one} c={POS} R={300} n={2} />}
    {t >= nine && <Halo x={1360} y={560} t={t} at={nine} c="#fff" r0={170} R={90} />}
    {/* rounding error */}
    {t >= round && <>
      <Rings x={960} y={520} t={t} at={round} c={C.peach} R={420} n={3} />
      <path d={`M760,${640} L760,670 L1160,670 L1160,640`} fill="none" stroke={C.peach} strokeWidth={2.4} opacity={rp(t, round, 0.3)} />
      <Pop x={960} y={620} t={t} at={round + 0.1}><Big x={960} y={640} s={(L.post - L.random).toFixed(2)} size={64} c={C.peach} /></Pop>
    </>}
    <Pop x={960} y={240} t={t} at={rounding - 0.1}><Pill x={960} y={240} s="rounding error" size={44} /></Pop>
    <Link x1={960} y1={270} x2={960} y2={570} t={t} at={rounding + 0.2} d={0.4} c={C.peach} />
  </Svg>;
};

// ── big → eve · moves > 3× normal: XMeter parked at 3.0 + bars TO SCALE 9.1% (after posts, value drops in on p9 = pill_down) vs 12.7%
// (random, rises on p13 = pill_up); less = glass_crack: coral crack over the post bar + "fewer after a post".  b = [big, three, p9, nine, p13, thirteen, less, nothing]
export const L4Bars: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [big, three, p9, nine, p13, thirteen, less, nothing] = b; const Y0 = 800, K = 40; // 40 px per %
  const g9 = rp(t, p9 + 0.1, nine - p9 + 0.1, EIO), g13 = rp(t, p13 + 0.1, thirteen - p13, EIO); const dn = rp(t, p9, 0.45, EZ);
  const crack = rp(t, less, 0.35, EIO); const sh = shake(t, less, 10);
  const cracks = [[0, -1], [0.7, -0.6], [-0.8, -0.4], [0.5, 0.7], [-0.4, 0.8], [0.95, 0.15]];
  const bx = 1020, rx = 1440, by = Y0 - L.bigPost * K * 0.5;
  return <Svg>
    <XMeter t={t} x={330} y={420} r={170} v={3} from={1} at={big} d={three - big} c={GOLD} big={64} e={rp(t, 0, 0.5)} showVal={t >= three} />
    <Pop x={1230} y={150} t={t} at={big}><g opacity={1 - rp(t, less, 0.3)}><Pill x={1230} y={150} s="big moves" size={44} /></g></Pop>
    <Pop x={330} y={700} t={t} at={three - 0.1}><Pill x={330} y={700} s="> 3× normal" bg={GOLD} size={36} /></Pop>
    <Link x1={500} y1={420} x2={820} y2={500} t={t} at={three + 0.2} d={0.4} c={GOLD} />
    {/* axis */}
    <g opacity={rp(t, 0.1, 0.5)}>
      <line x1={840} x2={1640} y1={Y0} y2={Y0} stroke={W(0.5)} strokeWidth={1.6} />
      {[0, 5, 10].map((v) => <g key={v}><line x1={840} x2={1640} y1={Y0 - v * K} y2={Y0 - v * K} stroke={W(0.14)} strokeDasharray="2 8" />
        <Lb x={820} y={Y0 - v * K + 10} s={`${v}%`} size={28} c={W(0.55)} a="end" /></g>)}
    </g>
    <g transform={`translate(${sh},0)`}>
      <Bar x={bx} y0={Y0} w={170} h={L.bigPost * K} e={g9} c="#fff" />
      {crack > 0 && cracks.map(([dx, dy], i) => <path key={i} d={`M${bx},${by} L${bx + dx * 60 * crack},${by + dy * 60 * crack} L${bx + dx * 150 * crack},${by + dy * 140 * crack + (i % 2 ? 20 : -20)}`} fill="none" stroke={NEG} strokeWidth={2.6} strokeLinecap="round" />)}
      <g opacity={dn}><Big x={bx} y={lerp(260, Y0 - L.bigPost * K - 40, dn)} s={pct(L.bigPost)} size={84} c="#fff" /></g>
    </g>
    <Bar x={rx} y0={Y0} w={170} h={L.bigRandom * K} e={g13} c={W(0.6)} />
    {g13 > 0 && <Big x={rx} y={Y0 - L.bigRandom * K * g13 - 40} s={pct(L.bigRandom)} size={84} c={W(0.9)} />}
    {t >= thirteen && <Pulse x={rx} y={Y0 - L.bigRandom * K} t={t} at={thirteen} c="#fff" R={160} n={2} />}
    {t >= nine && <Pulse x={bx} y={Y0 - L.bigPost * K} t={t} at={nine} c="#fff" R={160} n={1} />}
    <Lb x={bx} y={Y0 + 50} s="after posts" size={30} c="#fff" o={rp(t, p9, 0.3)} />
    <Lb x={rx} y={Y0 + 50} s="random minutes" size={30} c={W(0.7)} o={rp(t, p13, 0.3)} />
    <Pop x={1230} y={150} t={t} at={less + 0.1}><Pill x={1230} y={150} s="fewer after a post" bg={NEG} size={40} /></Pop>
    {t >= less && <Rings x={bx} y={by} t={t} at={less} c={NEG} R={300} n={3} />}
    <Pop x={1680} y={360} t={t} at={nothing - 0.1}><Pill x={1680} y={360 + drift(t, 2, 3)} s="vs nothing" size={32} /></Pop>
  </Svg>;
};

// ── eve → topics · a 24-hour ring with the evening sector (moon) and a week strip with Sat/Sun dashed; a post dot orbits into the dark; "half asleep". No values.
// b = [evening, weekends, asleep]
export const L4Eve: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [eve, wk, asleep] = b; const CX = 560, CY = 470, R = 230; const ev = rp(t, eve - 0.1, 0.6, EIO);
  const pa = 0.45 + 0.3 * rp(t, 0.2, eve, EIO) + 0.02 * Math.sin(t * 2); const px = CX + Math.cos(-Math.PI / 2 + pa * Math.PI * 2) * R, py = CY + Math.sin(-Math.PI / 2 + pa * Math.PI * 2) * R;
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  return <Svg>
    <TickRing x={CX} y={CY} r={R + 20} t={t} n={24} major={6} c={W(0.45)} spin={0} e={rp(t, 0, 0.6)} />
    <circle cx={CX} cy={CY} r={R} fill="none" stroke={W(0.35)} strokeWidth={1.5} />
    {ev > 0 && <path d={arc(CX, CY, R, 0.75, 0.75 + 0.2 * ev)} fill="none" stroke={LILAC} strokeWidth={10} strokeOpacity={0.55} strokeDasharray="8 6" />}
    {/* moon */}
    <g opacity={ev} transform={`translate(${CX},${CY + drift(t, 0, 4)})`}>
      <circle r={70} fill="none" stroke={LILAC} strokeWidth={3} />
      <circle cx={30} cy={-18} r={62} fill="#04090D" />
    </g>
    <Lb x={CX} y={CY + R + 80} s="evening" size={34} c={LILAC} o={ev} />
    <circle cx={px} cy={py} r={14} fill="#fff" /><Pulse x={px} y={py} t={t} at={0} c="#fff" R={70} n={2} />
    {/* week strip */}
    {days.map((d, i) => { const x = 1060 + i * 105, on = i >= 5; const e = rp(t, 0.2 + i * 0.06, 0.4); const dk = on ? rp(t, wk - 0.1, 0.5) : 0;
      return <g key={i} opacity={e} transform={`translate(0,${on ? lerp(0, 30, dk) : 0})`}>
        <rect x={x - 42} y={330} width={84} height={150} rx={14} fill={on ? "rgba(4,9,13,0.6)" : "rgba(255,255,255,0.06)"} stroke={on && dk > 0 ? LILAC : W(0.5)} strokeWidth={2} strokeDasharray={on && dk > 0 ? "6 6" : undefined} />
        <Lb x={x} y={420} s={d} size={36} c={on && dk > 0 ? LILAC : "#fff"} />
      </g>; })}
    <Pop x={1325} y={570} t={t} at={wk}><Pill x={1325} y={570} s="weekends" size={36} /></Pop>
    {t >= wk && <Link x1={px} y1={py} x2={1530} y2={500} t={t} at={wk + 0.1} d={0.5} c={LILAC} bend={0.2} />}
    <Pop x={1380} y={740} t={t} at={asleep - 0.15}><Pill x={1380} y={740} s="half asleep" size={44} /></Pop>
    {t >= asleep && ["z", "z", "z"].map((z, i) => { const ph = ((t - asleep) * 0.5 + i / 3) % 1; return <text key={i} x={1560 + i * 26 + ph * 40} y={700 - ph * 160} fill={LILAC} fontFamily={display} fontSize={34 + i * 8} opacity={1 - ph}>{z}</text>; })}
  </Svg>;
};

// ── topics → hook · chips "polls", "TV ratings", "politics" on their words; chips = pop_bubble_multi: polls · ratings · nicknames each get "1.00×",
// XMeter flat at 1.00 on "one"; joke = stamp "HEARD IT ALL"; "prices none"; riser_2s charge into hook (a dashed card outline brightens).
// b = [polls, tv, politics, chips, nicknames, one, joke, none, hook]
export const L4Chips: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [polls, tv, pol, chips, nick, one, joke, none, hook] = b; const g = rp(t, chips, 0.5, EZ);
  const pre = [["polls", polls, 330, 300], ["TV ratings", tv, 600, 450], ["politics", pol, 360, 600]] as const;
  const grid = [["polls", 320], ["ratings", 560], ["nicknames", 800]] as const; const ch = rp(t, hook - 2, 2, EIO);
  return <Svg>
    {/* before chips: the three topics */}
    <g opacity={1 - g}>{pre.map(([s, at, x, y], i) => <Pop key={s} x={x} y={y} t={t} at={at - 0.05}><Chip x={x} y={y + drift(t, i, 4)} s={s} t={t} size={44} on={0.3} c="#fff" /></Pop>)}</g>
    {/* chips: the 1.00× grid */}
    {g > 0 && grid.map(([s, y], i) => { const e = rp(t, chips + i * 0.12, 0.4); return <g key={s} opacity={e}>
      <Pop x={330} y={y} t={t} at={i === 2 ? nick - 0.05 : chips + i * 0.12}><Chip x={330} y={y} s={s} t={t} size={44} on={0.25} c="#fff" /></Pop>
      <Big x={720} y={y + 22} s={xr(L.chips)} size={64} c="#fff" o={rp(t, i === 2 ? nick : chips + 0.3, 0.3)} />
      <line x1={520} x2={600} y1={y} y2={y} stroke={W(0.4)} strokeWidth={1.5} strokeDasharray="3 5" opacity={e} />
    </g>; })}
    {t >= chips && <Pulse x={330} y={560} t={t} at={chips} c="#fff" R={260} n={2} />}
    <XMeter t={t} x={1340} y={420} r={230} v={1} from={1} at={0} d={0.1} c="#fff" big={88} e={rp(t, 0.1, 0.6)} showVal={t >= one - 0.1} />
    {t >= one && <Halo x={1340} y={540} t={t} at={one} c="#fff" r0={160} R={90} />}
    <Lb x={1340} y={770} s="flat" size={32} c={W(0.6)} o={rp(t, one, 0.3)} />
    <Stamp x={1340} y={160} t={t} at={joke} s="HEARD IT ALL" c={C.peach} size={44} />
    <Pop x={1340} y={860} t={t} at={none - 0.1}><Pill x={1340} y={860} s="prices none" size={40} /></Pop>
    {/* riser charge into the hook */}
    {ch > 0 && <><line x1={960 - 800 * ch} x2={960 + 800 * ch} y1={960} y2={960} stroke={C.peach} strokeOpacity={0.4 + 0.6 * ch} strokeWidth={2 + 4 * ch} strokeLinecap="round" />
      <circle cx={1340} cy={420} r={250 + 60 * (1 - ch)} fill="none" stroke={C.peach} strokeOpacity={0.8 * ch} strokeWidth={1.5 + 5 * ch} /></>}
  </Svg>;
};

// ── hook → end · the April 9 card slams back (riser end), "?" pulses; next: "some words are different" — tariffs / China chips light mint, the rest dim.
// b = [hook, april, next, words, different]
export const L4Hook: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [hook, april, next, words, diff] = b; const s = 1 + 0.25 * Math.pow(1 - rp(t, hook, 0.4, EIO), 2);
  const up = rp(t, next, 0.6, EZ);
  return <Svg>
    <g transform={`translate(800,${lerp(380, 260, up)}) scale(${s * lerp(1, 0.8, up)}) translate(-800,-380)`}>
      <PostCard t={t} x={800} y={380} w={900} head={`Apr 9, 2025 · ${A.post}`} body="THIS IS A|GREAT TIME TO BUY!!!" size={60} />
    </g>
    {t >= hook && <Rings x={800} y={380} t={t} at={hook} c="#fff" R={600} n={4} />}
    <Pop x={800} y={110} t={t} at={april - 0.1}><Pill x={800} y={110} s="why April 9?" size={40} /></Pop>
    <QMark t={t} x={1580} y={420} size={260} at={hook} fs={false} />
    {[["tariffs", 560, POS], ["China", 860, POS], ["polls", 1160, W(0.5)], ["nicknames", 1460, W(0.5)]].map(([w, x, c], i) => { const lit = i < 2 ? rp(t, words + i * 0.15, 0.3) : 0;
      return <Pop key={i} x={x as number} y={760} t={t} at={next + i * 0.1}><Chip x={x as number} y={760 + drift(t, i, 3)} s={w as string} t={t} size={40} on={lit} c={c as string} o={i < 2 ? 1 : 0.4} /></Pop>; })}
    {t >= diff && <><Pulse x={560} y={760} t={t} at={diff} c={POS} R={160} n={2} /><Pulse x={860} y={760} t={t} at={diff} c={POS} R={160} n={2} /></>}
  </Svg>;
};
