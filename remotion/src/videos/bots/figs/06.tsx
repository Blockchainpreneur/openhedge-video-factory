// BOTS v1 · 06_twin — the villain arrives: the random twin. Markets rose; being long = "being there" (shaded intervals);
// every bot gets a twin (same market ✓ direction ✓ hours ✓, random times, no fees); "when" vs "what"; the guess; NO (✕ ring);
// $579 vs $608 a month (twin higher) → skill = 0; trade less, sit longer (27% → 81% in position); 72 generations → an index fund with extra steps; "?".
import React from "react";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, Swarm, Twin, ZeroBars, W, rp, lerp, c01, rng, EIO, EZ, GOLD, TEAL, POS, NEG, C } from "../motifs";
import { QMark } from "../story";
import { Rings, Rays, fmtN, Strike, slam, Check, XRing, usd } from "./04";
import { SRC } from "../data";

// shared rising market (illustrative; unlabelled values)
const MKT = (() => { const r = rng(2125); let w = 0; return Array.from({ length: 181 }, (_, i) => { const u = i / 180; w = w * 0.9 + (r() - 0.5) * 0.06;
  return u * 0.75 + 0.12 * Math.sin(u * 11) * u + w; }); })();
const LONG = [[0.08, 0.2], [0.33, 0.46], [0.58, 0.7], [0.82, 0.95]] as const;

// ── mkts/there · a rising market line with year ticks; a bot dot rides it; mint "being there" shading under the long intervals
export const Mkt06: React.FC<{ t: number; bUp: number; bYears: number; bBot: number; bLong: number; bMoney: number; bThere: number }> = ({ t, bUp, bYears, bBot, bLong, bMoney, bThere }) => {
  const x0 = 220, x1 = 1700, yb = 720, H = 480; const X = (u: number) => lerp(x0, x1, u), Y = (v: number) => yb - 60 - v * H;
  const e = rp(t, bUp - 0.6, 1.6, EIO); const pts = MKT.map((v, i) => [X(i / 180), Y(v)] as const);
  const sh = rp(t, bLong, 0.8, EZ); const glow = rp(t, bMoney, 0.4) * (1 - 0.5 * rp(t, bMoney + 0.6, 0.6));
  const ub = c01(((t - bBot) * 0.16) % 1); const bi = Math.round(ub * 180);
  return <Svg>
    <line x1={x0 - 20} x2={x1 + 20} y1={yb} y2={yb} stroke={W(0.4)} />
    {Array.from({ length: 6 }, (_, k) => <g key={k} opacity={rp(t, bYears + k * 0.08, 0.3)}><line x1={X(k / 5)} x2={X(k / 5)} y1={yb} y2={yb + 12} stroke={W(0.5)} /><Lb x={X(k / 5)} y={yb + 50} s={String(2020 + k)} size={26} c={W(0.6)} /></g>)}
    {LONG.map(([a, b], k) => { const i0 = Math.round(a * 180), i1 = Math.round(lerp(a, b, sh) * 180); if (i1 <= i0) return null; const seg = pts.slice(i0, i1 + 1);
      const d = `${path(seg)} L${seg[seg.length - 1][0]},${yb} L${seg[0][0]},${yb} Z`;
      return <g key={k}><path d={d} fill={POS} fillOpacity={0.1 + 0.18 * glow} stroke="none" /><Glow d={path(seg)} c={POS} sw={3} /></g>; })}
    <Glow d={path(pts)} c={W(0.85)} sw={2.2} e={e} />
    {t >= bBot && <><circle cx={pts[bi][0]} cy={pts[bi][1]} r={9} fill={POS} /><circle cx={pts[bi][0]} cy={pts[bi][1]} r={20 + 3 * Math.sin(t * 5)} fill="none" stroke={POS} strokeOpacity={0.5} /></>}
    <g opacity={rp(t, bLong, 0.4)}><Pill x={X(LONG[1][0] + 0.06)} y={yb - 40} s="long" size={28} bg={POS} /></g>
    {t >= bMoney && LONG.map(([a, b], k) => { const xm = X((a + b) / 2); const ph = c01((t - bMoney - k * 0.12) / 0.8); return <g key={`m${k}`} opacity={c01(ph * 3) * (1 - c01((ph - 0.7) * 3))}><Lb x={xm} y={Y(MKT[Math.round(b * 180)]) - 40 - ph * 40} s="+$" size={36} c={POS} /></g>; })}
    <g opacity={rp(t, bThere, 0.4)}><Pill x={960} y={150} s="being there" size={36} /></g>
  </Svg>;
};

// ── twin/same/hours · POP: the Twin appears at the cue (bot mint vs twin coral dashed); three check rows: market ✓ direction ✓ hours ✓
export const Twin06: React.FC<{ t: number; bTwin: number; bMkt: number; bDir: number; bHours: number }> = ({ t, bTwin, bMkt, bDir, bHours }) => {
  const e = rp(t, 0, 1.0, EIO);
  const rows = [["market", bMkt], ["direction", bDir], ["hours / month", bHours]] as const;
  return <Svg>
    <Rings x={960} y={330} t={t} at={0} c={NEG} R={380} />
    <Twin x={960} y={380} w={1200} h={240} t={t} e={e} botEnd={0.7} twinEnd={0.55} seed={6} />
    <g opacity={rp(t, 0.4, 0.4)}><Lb x={1600} y={160} s="bot" size={32} c={POS} a="start" /></g>
    <g opacity={rp(t, bTwin, 0.4)}><Lb x={1600} y={260} s="twin" size={32} c={NEG} a="start" /></g>
    {rows.map(([L, b], k) => { const x = 560 + k * 400, y = 640; const on = rp(t, b, 0.4, EZ); return <g key={L} opacity={c01(on * 2)}>
      <circle cx={x - 26} cy={y} r={7} fill={POS} /><circle cx={x + 26} cy={y} r={7} fill="none" stroke={NEG} strokeWidth={2} />
      <Lb x={x} y={y + 70} s={L} size={32} c="#fff" /><Check x={x} y={y + 140} e={on} r={22} /></g>; })}
  </Svg>;
};

// ── rand/nofee · a time strip: bot's in-market blocks (mint, fixed) vs twin's (coral, same total length) that scatter to random times; "fees: $0" on the twin
export const Strip06: React.FC<{ t: number; bRand: number; bNo: number }> = ({ t, bRand, bNo }) => {
  const x0 = 200, x1 = 1720; const R = rng(77); const N = 9; const bot = Array.from({ length: N }, (_, i) => [i / N + 0.02 + R() * 0.03, 0.04 + R() * 0.05] as const);
  const tw = bot.map(([s, l], i) => { const a = c01(rp(t, bRand + i * 0.05, 0.9, EIO)); const ts = (R() * 0.95); return [lerp(s, ts, a), l] as const; });
  const X = (u: number) => lerp(x0, x1, u); const yB = 360, yT = 560;
  return <Svg>
    {Array.from({ length: 25 }, (_, k) => <line key={k} x1={X(k / 24)} x2={X(k / 24)} y1={yB - 70} y2={yT + 70} stroke={W(0.12)} strokeDasharray="2 6" />)}
    <line x1={x0} x2={x1} y1={yB} y2={yB} stroke={W(0.3)} /><line x1={x0} x2={x1} y1={yT} y2={yT} stroke={W(0.3)} />
    {bot.map(([s, l], i) => <rect key={`b${i}`} x={X(s)} y={yB - 26} width={(x1 - x0) * l} height={52} rx={6} fill={POS} fillOpacity={0.16} stroke={POS} strokeWidth={2} />)}
    {tw.map(([s, l], i) => <rect key={`t${i}`} x={X(s)} y={yT - 26} width={(x1 - x0) * l} height={52} rx={6} fill="none" stroke={NEG} strokeWidth={2} strokeDasharray="8 6" />)}
    <Lb x={x0} y={yB - 60} s="bot" size={32} c={POS} a="start" />
    <Lb x={x0} y={yT - 60} s="twin" size={32} c={NEG} a="start" />
    <g opacity={rp(t, bRand, 0.4)}><Pill x={1500} y={yT - 80} s="random times" size={30} /></g>
    {t >= bNo && <g transform={`translate(960,${yT + 170}) scale(${0.85 + 0.15 * slam(t, bNo)})`}><Pill x={0} y={0} s="fees: $0" size={40} bg={NEG} /></g>}
    <g opacity={0.9}><Pill x={960} y={180} s="same hours" size={30} /></g>
  </Svg>;
};

// ── knows/what · two cases side by side: "when" (bot above twin, mint gap bracket on "beats") vs "what" (bot ≈ twin, "=" on "doesn't")
export const When06: React.FC<{ t: number; bWhen: number; bBeats: number; bWhat: number; bDoesnt: number }> = ({ t, bWhen, bBeats, bWhat, bDoesnt }) => {
  const e1 = rp(t, bWhen - 0.4, 1.6, EIO), e2 = rp(t, bWhat - 0.4, 1.6, EIO); const g = rp(t, bBeats, 0.5);
  return <Svg>
    <Twin x={520} y={560} w={640} h={300} t={t} e={e1} botEnd={0.95} twinEnd={0.35} seed={9} />
    <g opacity={rp(t, bWhen - 0.3, 0.4)}><Pill x={520} y={170} s="when" size={40} bg={POS} /></g>
    {g > 0 && <g opacity={g}>{dr(`M${520 + 340},${560 - 0.95 * 300 + 6} L${520 + 360},${560 - 0.95 * 300 + 6} L${520 + 360},${560 - 0.35 * 300} L${520 + 340},${560 - 0.35 * 300}`, g, POS, 2.4)}<Lb x={520 + 380} y={560 - 0.65 * 300 + 12} s="> twin" size={34} c={POS} a="start" /></g>}
    <g opacity={c01(rp(t, bWhat - 0.4, 0.4) * 1)}>
      <Twin x={1400} y={560} w={640} h={300} t={t} e={e2} botEnd={0.5} twinEnd={0.5} seed={13} />
      <Pill x={1400} y={170} s="what" size={40} />
    </g>
    {t >= bDoesnt && <g transform={`translate(1400,330) scale(${0.85 + 0.15 * slam(t, bDoesnt)})`}><Big x={0} y={0} s="=" size={130} c={W(0.9)} /></g>}
  </Svg>;
};

// ── guess/does · "?" between a bot dot and its twin; "richest run" pill on "richest", "vs twin" on "twin"
export const Guess06: React.FC<{ t: number; bRich: number; bTwin: number }> = ({ t, bRich, bTwin }) => <Svg>
  <QMark t={t} fs={false} x={960} y={420} size={300} at={0} />
  <g opacity={rp(t, bRich, 0.4)}><circle cx={560} cy={430} r={14} fill={POS} /><circle cx={560} cy={430} r={34 + 4 * Math.sin(t * 4)} fill="none" stroke={POS} strokeOpacity={0.5} /><Pill x={560} y={540} s="richest run" size={32} bg={POS} /></g>
  <g opacity={rp(t, bTwin, 0.4)}><circle cx={1360} cy={430} r={13} fill="none" stroke={NEG} strokeWidth={2.4} /><circle cx={1360} cy={430} r={34 + 4 * Math.sin(t * 4 + 1)} fill="none" stroke={NEG} strokeOpacity={0.5} strokeDasharray="6 6" /><Pill x={1360} y={540} s="twin" size={32} bg={NEG} /></g>
</Svg>;

// ── no/m579/m608/zero · SCRATCH: big coral ✕ ring at the cue, shrinks to a corner; bars $579 (bot, on "seventy-nine") vs $608 (twin, on "eight"); "skill = 0" ring on "zero"
export const Bars06: React.FC<{ t: number; bNever: number; bYears: number; b579: number; b608: number; bZero: number }> = ({ t, bNever, bYears, b579, b608, bZero }) => {
  const sm = rp(t, 0.55, 0.5, EIO); const z = rp(t, bZero, 0.5, EZ);
  return <Svg>
    <g transform={`translate(${lerp(960, 1640, sm)},${lerp(450, 170, sm)}) scale(${lerp(1, 0.4, sm)}) translate(-960,-450)`}>
      <XRing x={960} y={450} t={t} e={rp(t, 0, 0.5, EZ)} r={220} />
      <Rays x={960} y={450} t={t} at={0} c={NEG} n={24} r0={240} r1={200} />
    </g>
    <g opacity={sm}>
      <ZeroBars t={t} vals={[SRC.run1.perMonth, SRC.run1.twinPerMonth]} labels={["", ""]} land={[b579 - 0.5, b608 - 0.5]} x={820} y={740} w={760} scale={0.75} fmt={(v) => `$${fmtN(v)}`} col={(i) => (i === 0 ? POS : NEG)} hl={t >= b608 ? 1 : -1} />
      {[0, 1].map((k) => { const go = rp(t, bNever, 0.5) * (1 - rp(t, (k ? b608 : b579) - 0.5, 0.3)); const x = 820 + (k ? 190 : -190); return go > 0 && <g key={k} opacity={go}>
        <rect x={x - 68} y={740 - 440} width={137} height={440} fill="none" stroke={k ? NEG : POS} strokeOpacity={0.5} strokeWidth={1.6} strokeDasharray="6 8" />
        <Lb x={x} y={740 - 460} s="?" size={44} c={k ? NEG : POS} /></g>; })}
      <Lb x={820 - 190} y={800} s="bot" size={32} c={POS} />
      <Lb x={820 + 190} y={800} s="twin" size={32} c={NEG} />
      <Lb x={820} y={850} s="per month" size={28} c={W(0.6)} />
    </g>
    <g opacity={rp(t, bNever, 0.4)}><Pill x={330} y={190} s="never-seen months" size={30} /></g>
    <g opacity={rp(t, bYears, 0.4)}><Lb x={330} y={270} s="2021–2025" size={40} c="#fff" w={300} /></g>
    {z > 0 && <g transform="translate(1520,560)" opacity={z}>
      <TickRing x={0} y={0} r={140 * (0.8 + 0.2 * z)} t={t} n={72} major={9} c={GOLD} spin={-6} />
      <Lb x={0} y={-10} s="skill" size={40} c={GOLD} /><Lb x={0} y={60} s="= 0" size={64} c="#fff" w={300} />
    </g>}
    <Rings x={1520} y={560} t={t} at={bZero} c={GOLD} R={260} />
  </Svg>;
};

// ── less · trade less, sit longer: many short trade blocks merge into a few long ones
export const Less06: React.FC<{ t: number; bLess: number; bLonger: number }> = ({ t, bLess, bLonger }) => {
  const x0 = 200, x1 = 1720, y = 470; const m = rp(t, bLess - 0.2, bLonger - bLess + 0.6, EIO); const R = rng(41);
  const many = Array.from({ length: 30 }, (_, i) => [i / 30 + R() * 0.01, 0.012] as const); const few = [[0.03, 0.22], [0.3, 0.25], [0.6, 0.3]] as const;
  return <Svg>
    <line x1={x0} x2={x1} y1={y} y2={y} stroke={W(0.25)} strokeDasharray="2 6" />
    {many.map(([s, l], i) => { const f = few[Math.min(2, Math.floor(i / 10))]; const k = i % 10; const ss = lerp(s, f[0] + (f[1] * k) / 10, m), ll = lerp(l, f[1] / 10 + 0.0005, m);
      return <rect key={i} x={lerp(x0, x1, ss)} y={y - 40} width={(x1 - x0) * ll} height={80} rx={m > 0.9 ? 0 : 4} fill={POS} fillOpacity={0.14} stroke={POS} strokeWidth={m > 0.9 ? 0 : 1.6} />; })}
    {m > 0.85 && few.map(([s, l], i) => <rect key={`f${i}`} x={lerp(x0, x1, s)} y={y - 40} width={(x1 - x0) * l} height={80} rx={8} fill="none" stroke={POS} strokeWidth={2.4} opacity={rp(m, 0.85, 0.15)} />)}
    <g opacity={rp(t, bLess, 0.4)}><Lb x={960} y={300} s="fewer trades" size={36} c="#fff" /></g>
    <g opacity={rp(t, bLonger, 0.4)}><Lb x={960} y={660} s="longer holds" size={36} c={POS} /></g>
  </Svg>;
};

// ── pct · time in a position: ring sweeps to 27% on "twenty-seven", then to 81% on "eighty-one"
export const Pct06: React.FC<{ t: number; b27: number; b81s: number; b81: number }> = ({ t, b27, b81s, b81 }) => {
  const cx = 960, cy = 450, R = 270; const p = t < b81s ? count(t, b27 - 0.5, 0.5, SRC.run1.inPosFrom) : count(t, b81s, b81 - b81s, SRC.run1.inPosTo, SRC.run1.inPosFrom);
  const a1 = -Math.PI / 2 + (p / 100) * Math.PI * 2 - 0.0001; const done = t >= b81;
  return <Svg>
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.16)} strokeWidth={1.4} strokeDasharray="2 6" />
    <TickRing x={cx} y={cy} r={R + 30} t={t} n={100} major={10} c={W(0.3)} spin={2} />
    {p > 0.3 && <Glow d={`M${cx},${cy - R} A${R},${R} 0 ${p > 50 ? 1 : 0} 1 ${cx + Math.cos(a1) * R},${cy + Math.sin(a1) * R}`} c={POS} sw={4} />}
    {/* ghost mark at 27% once passed */}
    {t >= b81s && (() => { const a = -Math.PI / 2 + 0.27 * Math.PI * 2; return <g><line x1={cx + Math.cos(a) * (R - 22)} y1={cy + Math.sin(a) * (R - 22)} x2={cx + Math.cos(a) * (R + 22)} y2={cy + Math.sin(a) * (R + 22)} stroke="#fff" strokeWidth={2} /><Lb x={cx + Math.cos(a) * (R + 80)} y={cy + Math.sin(a) * (R + 80) + 10} s={`${SRC.run1.inPosFrom}%`} size={34} c={W(0.75)} /></g>; })()}
    <g transform={`translate(${cx},${cy + 40}) scale(${done ? 0.9 + 0.1 * slam(t, b81) : 1})`}><Big x={0} y={0} s={`${Math.round(p)}%`} size={150} c={done ? POS : "#fff"} /></g>
    <g opacity={rp(t, 0.2, 0.4)}><Lb x={cx} y={cy + 110} s="time in position" size={32} c={W(0.75)} /></g>
    <Rings x={cx} y={cy} t={t} at={b81} c={POS} R={360} />
  </Svg>;
};

// ── gens · 72 thin generation rings (Seventy-two is the first word: shown at once), drawing inward
export const Gens06: React.FC<{ t: number; bGen: number; bNat: number }> = ({ t, bGen, bNat }) => {
  const cx = 960, cy = 460; const n = SRC.months; const e = rp(t, 0, 2.2, EIO);
  return <Svg>
    {Array.from({ length: n }, (_, i) => { const r = 380 - i * 4.6; const on = i / n <= e; const a = t * (i % 2 ? 4 : -4) + i * 5;
      return on && <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={i % 12 === 0 ? POS : W(0.5)} strokeOpacity={i % 12 === 0 ? 0.8 : 0.25} strokeWidth={i % 12 === 0 ? 1.8 : 1} strokeDasharray={i % 3 ? undefined : "40 12"} transform={`rotate(${a},${cx},${cy})`} />; })}
    <g transform={`translate(${cx},${cy + 50}) scale(${0.9 + 0.1 * slam(t, 0)})`}><Big x={0} y={0} s={String(SRC.months)} size={160} /></g>
    <g opacity={rp(t, bGen, 0.4)}><Lb x={cx} y={cy + 120} s="generations" size={34} c={W(0.8)} /></g>
    <g opacity={rp(t, bNat, 0.4)}><Pill x={cx} y={880 - 30} s="natural selection" size={30} /></g>
  </Svg>;
};

// ── steps · what came out: a smooth index-fund line; a mint staircase traces it ("+ extra steps" on "steps")
export const Steps06: React.FC<{ t: number; bIndex: number; bExtra: number; bSteps: number }> = ({ t, bIndex, bExtra, bSteps }) => {
  const x0 = 260, x1 = 1660; const Y = (u: number) => 720 - u * 420 - 30 * Math.sin(u * 5) * u; const e = rp(t, 0.2, 1.4, EIO);
  const sm = Array.from({ length: 121 }, (_, i) => [lerp(x0, x1, i / 120), Y(i / 120)] as const);
  const st: [number, number][] = []; for (let k = 0; k <= 14; k++) { const u = k / 14; const x = lerp(x0, x1, u); if (k > 0) st.push([x, Y((k - 1) / 14)]); st.push([x, Y(u)]); }
  const es = rp(t, bExtra, bSteps - bExtra + 0.5, EIO);
  return <Svg>
    <line x1={x0 - 20} x2={x1 + 20} y1={760} y2={760} stroke={W(0.4)} />
    <Glow d={path(sm)} c={W(0.9)} sw={2.4} e={e} />
    <g opacity={rp(t, bIndex, 0.4)}><Pill x={x0 + 260} y={300} s="index fund" size={36} /></g>
    {es > 0 && <Glow d={path(st)} c={POS} sw={2.4} e={es} />}
    {t >= bSteps && <g transform={`translate(${x1 - 220},${560}) scale(${0.85 + 0.15 * slam(t, bSteps)})`}><Pill x={0} y={0} s="+ extra steps" size={40} bg={POS} /></g>}
  </Svg>;
};

// ── hook/not/win · the swarm; "1 thing" on "one"; "bots" kept (✓) on "bots"; the swarm re-sorts on "winning"; "?" on "counts"
export const Hook06: React.FC<{ t: number; bOne: number; bBots: number; bCounts: number; bWin: number }> = ({ t, bOne, bBots, bCounts, bWin }) => {
  const re = rp(t, bWin, 0.6, EIO);
  return <Svg>
    <g opacity={1 - re}><Swarm x={760} y={470} r={330} t={t} elite={0.1} seed={61} /></g>
    <g opacity={re}><Swarm x={760} y={470} r={330} t={t} elite={0.1} seed={97} /></g>
    <Rings x={760} y={470} t={t} at={bWin} c={POS} R={400} />
    <g opacity={rp(t, bOne, 0.4)}><Big x={1450} y={300} s="1" size={140} c={POS} /><Lb x={1450} y={360} s="change" size={32} c={W(0.75)} /></g>
    <g opacity={rp(t, bBots, 0.4)}><Pill x={1450} y={460} s="bots" size={32} /><Check x={1560} y={460} e={rp(t, bBots + 0.2, 0.4)} r={18} c={W(0.9)} /></g>
    <g opacity={rp(t, bCounts, 0.4)}><Pill x={1450} y={560} s="winning = ?" size={34} bg={POS} /></g>
    <QMark t={t} fs={false} x={1450} y={760} size={150} at={bCounts + 0.4} />
  </Svg>;
};
