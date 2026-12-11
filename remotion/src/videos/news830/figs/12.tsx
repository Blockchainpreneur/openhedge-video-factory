// NEWS830 v1 · 12_drift — for investors (daily Nasdaq): 74 jobs days avg −0.25 % vs other Fridays +0.06 % (luck 1.7 %), year bars (frame ~, to scale),
// "NOT A LAW"; the pre-Fed drift (JoF 2015, 49 bp, 24 h) still visible, 1 in 10, lost in 2025 · 2026; retires to Connecticut; hook = the Oct 2022 anchors.
// Printed numbers: 74, −0.25 %, +0.06 %, 1.7 %, SRC.inv.years (~), 49 bp, 24 h, 2015, 10 % (1 in 10), 2025, 2026 (SRC.inv / EXT.lucca / narration).
// Oct 2022 path: ONLY the labelled anchors (8:30 · −379 pts · low 9:33 · close higher), a DASHED neutral polyline, no y values.
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, LILAC, Link, TickRing, arc, LuckDial, Clock, Slots, Strike, vc, MINUS, NewsCard, path, dr } from "../motifs";
import { QMark } from "../story";
import { SRC, EXT } from "../data";
import { Pop, Halo, drift } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { shake, slam } from "../../exits1/figs/01";
import { Chip, Check, Stamp } from "../../trump/figs/03";

const I = SRC.inv;
const pc2 = (v: number) => `${v < 0 ? MINUS : "+"}${Math.abs(v).toFixed(2)}%`;

/** TO-SCALE bars around a zero line (local copy of motifs ZeroBars: unrounded in-flight values, label opacity/offset for the "law of nature" joke). */
export const ZB12: React.FC<{ t: number; items: { k: string; v: number; c?: string }[]; land: number[]; x?: number; y0?: number; gap?: number; bw?: number; scale: number; hl?: number;
  fmt?: (v: number) => string; base?: string; size?: number; lo?: number; ldy?: number; vo?: number }> =
  ({ t, items, land, x = 960, y0 = 500, gap = 320, bw = 130, scale, hl, fmt = pc2, base = "0%", size = 64, lo = 1, ldy = 0, vo = 1 }) => {
  const n = items.length; const x0 = x - ((n - 1) * gap) / 2;
  return <g>
    <line x1={x0 - gap / 2 - 20} x2={x0 + (n - 1) * gap + gap / 2 + 20} y1={y0} y2={y0} stroke={W(0.7)} strokeWidth={2} />
    <Lb x={x0 - gap / 2 - 30} y={y0 + 10} s={base} size={28} c={W(0.7)} a="end" />
    {items.map((it, i) => { const g = rp(t, land[i] ?? 0, 0.55, EZ); if (t < (land[i] ?? 0) - 0.05) return null; const cx = x0 + i * gap; const d = it.v * g; const hh = Math.abs(d) * scale;
      const col = it.c ?? vc(it.v); const dim = hl === undefined || hl === i ? 1 : 0.4; const up = it.v >= 0; const ty = up ? y0 - hh - 22 : y0 + hh + size * 0.85;
      return <g key={i} opacity={dim}>
        <rect x={cx - bw / 2} y={up ? y0 - hh : y0} width={bw} height={Math.max(1, hh)} fill={col} fillOpacity={0.16} stroke={col} strokeWidth={2.4} rx={4} />
        <rect x={cx - bw / 2 + 8} y={up ? y0 - hh : y0 + hh - 3} width={bw - 16} height={3} fill={col} opacity={0.5 + 0.5 * Math.sin(t * 4 + i)} />
        <Big x={cx} y={ty} s={fmt(g >= 1 ? it.v : d)} size={size} c={col} o={vo} />
        <Lb x={cx} y={(up ? y0 + 46 : y0 - 20) + ldy} s={it.k} size={30} c={W(0.85)} o={lo} />
      </g>; })}
  </g>;
};

/** The Oct 13, 2022 day as LABELLED ANCHORS ONLY: a dashed neutral polyline 8:30 → −379 pts (60 s) → low 9:33 → close above the pre-release level.
 *  No y values. e = draw-on 0..1; `lab` = anchor label times (local s) [830, drop, low, close]; optional `rally` time for "+596 pts". */
export const Oct22: React.FC<{ t: number; e: number; lab: number[]; x0?: number; x1?: number; y?: number; o?: number; rally?: number; lowAt?: number }> = ({ t, e, lab, x0 = 360, x1 = 1560, y = 430, o = 1, rally, lowAt }) => {
  const P: [number, number][] = [[x0, y], [x0 + 90, y + 210], [lerp(x0, x1, 0.55), y + 270], [x1, y - 80]];
  const d = path(P); const k = c01(e);
  const ref = <line x1={x0 - 40} x2={x1 + 40} y1={y} y2={y} stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="3 9" />;
  const L = [{ s: "8:30", c: GOLD, dy: -34 }, { s: `${MINUS}379 pts · 60 s`, c: NEG, dy: 60 }, { s: "low 9:33", c: "#fff", dy: 66 }, { s: "close higher", c: POS, dy: -36 }];
  return <g opacity={o}>
    {ref}
    <Lb x={x1 + 50} y={y + 10} s="pre-release" size={28} c={W(0.5)} a="start" o={rp(t, lab[0], 0.4)} />
    {dr(d, k, W(0.85), 3, { strokeDasharray: "10 9" })}
    {dr(d, k, W(0.2), 9)}
    {P.map((p, i) => { const on = rp(t, lab[i] ?? 0, 0.3); return on > 0 ? <g key={i} opacity={on}>
      <circle cx={p[0]} cy={p[1]} r={11 + 2 * Math.sin(t * 4 + i)} fill={L[i].c} />
      <circle cx={p[0]} cy={p[1]} r={24} fill="none" stroke={L[i].c} strokeOpacity={0.4} strokeWidth={1.5} />
      <Lb x={p[0] + (i === 1 ? 40 : 0)} y={p[1] + L[i].dy} s={L[i].s} size={34} c={L[i].c} a={i === 1 ? "start" : "middle"} />
    </g> : null; })}
    {lowAt !== undefined && t >= lowAt && <Rings x={P[2][0]} y={P[2][1]} t={t} at={lowAt} c="#fff" R={160} n={2} />}
    {rally !== undefined && <Pop x={lerp(P[2][0], P[3][0], 0.5) + 60} y={lerp(P[2][1], P[3][1], 0.5) + 40} t={t} at={rally}>
      <Big x={lerp(P[2][0], P[3][0], 0.5) + 70} y={lerp(P[2][1], P[3][1], 0.5) + 60} s="+596 pts" size={56} c={POS} a="start" /></Pop>}
  </g>;
};

// ── inv → m025 · for investors (daily, never intraday): a struck intraday clock, a 2020→2026 daily axis, 74 jobs-report days light gold, "74" rolls.
//   b = [never, n74, seventy, jobs]
export const Inv12: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [never, n74, seventy, jobs] = b; const v = Math.round(t < seventy ? 0 : lerp(0, I.jobsDays, rp(t, seventy, 0.6, EIO)));
  const lit = Math.round(I.jobsDays * rp(t, n74, 1.0, EIO));
  return <Svg>
    <Pop x={960} y={110} t={t} at={0.05}><Pill x={960} y={110} s="for investors" size={40} /></Pop>
    {/* intraday clock, struck */}
    <g opacity={1 - 0.45 * rp(t, never + 0.4, 0.4)}><Clock t={t} x={330} y={400} r={140} e={rp(t, 0.1, 0.6)} hand={30 + ((t * 20) % 60)} time={false} marks={[{ m: 30, k: "8:30", c: GOLD }]} /></g>
    <Strike x={330} y={400} w={330} t={t} at={never} c={NEG} />
    <Pop x={330} y={640} t={t} at={never - 0.05}><Pill x={330} y={640} s="never intraday" bg={NEG} size={32} /></Pop>
    {/* 74 jobs-report days */}
    <g opacity={rp(t, 0.3, 0.5)}><Slots t={t} n={I.jobsDays} cols={15} x={700} y={290} cell={30} gap={12} lit={lit} c={GOLD} e={rp(t, 0.3, 1.2)} round={false} /></g>
    <Lb x={994} y={540} s="first Friday · 8:30" size={28} c={W(0.6)} o={rp(t, n74, 0.4)} />
    <g transform={`translate(1560,380) scale(${t >= jobs ? 0.9 + 0.1 * slam(t, jobs) : 1}) translate(-1560,-380)`}>
      <Big x={1560} y={430} s={String(v)} size={190} c={GOLD} o={rp(t, seventy - 0.1, 0.2)} /></g>
    <Pop x={1560} y={520} t={t} at={jobs - 0.05}><Pill x={1560} y={520} s="jobs report days" bg={GOLD} size={34} /></Pop>
    {t >= jobs && <Rings x={1560} y={380} t={t} at={jobs} c={GOLD} R={260} n={2} />}
    {/* daily axis 2020 → 2026 */}
    <g opacity={rp(t, 0.6, 0.6)}>
      <line x1={260} x2={lerp(260, 1660, rp(t, 0.6, 1.2, EIO))} y1={760} y2={760} stroke={W(0.6)} strokeWidth={2} />
      {I.years.map((y, i) => { const x = 260 + i * (1400 / 6); return <g key={i} opacity={rp(t, 0.8 + i * 0.12, 0.3)}><line x1={x} x2={x} y1={748} y2={772} stroke="#fff" strokeWidth={2} />
        <Lb x={x} y={812} s={String(y.y)} size={28} c={W(0.7)} /></g>; })}
      <Lb x={1700} y={770} s="daily" size={30} c={W(0.8)} a="start" />
      <circle cx={260 + ((t * 120) % 1400)} cy={760} r={7} fill={GOLD} />
    </g>
  </Svg>;
};

// ── m025 → but · jobs days −0.25 % vs other Fridays +0.06 % (to scale), luck test 1.7 % of random Fridays.  b = [minus, fri, plus, luck, one, weak]
export const Avg12: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [minus, fri, plus, luck, one, weak] = b;
  const items = [{ k: "jobs days", v: I.jobsAvg }, { k: "", v: I.otherFri }];
  return <Svg>
    <Pop x={620} y={140} t={t} at={0}><Pill x={620} y={140} s="Nasdaq · daily average" size={36} /></Pop>
    <ZB12 t={t} items={items} land={[minus, plus]} x={620} y0={420} gap={400} bw={170} scale={900} size={84} hl={t < luck ? undefined : 0} />
    <Pop x={420} y={330} t={t} at={0.1}><Lb x={420} y={330} s={`${I.jobsDays} reports`} size={30} c={GOLD} /></Pop>
    <Pop x={820} y={560} t={t} at={fri - 0.05}><Chip x={820} y={560} s="other Fridays" t={t} on={rp(t, plus, 0.3)} c={POS} size={32} /></Pop>
    {t >= minus + 0.5 && t < minus + 1.6 && <Rings x={420} y={640} t={t} at={minus + 0.5} c={NEG} R={220} n={2} />}
    {t >= plus + 0.5 && t < plus + 1.6 && <Rings x={820} y={370} t={t} at={plus + 0.5} c={POS} R={160} n={2} />}
    <Link x1={510} y1={600} x2={1290} y2={470} t={t} at={luck} d={0.5} c={LILAC} bend={-0.15} />
    <LuckDial t={t} v={I.luck} x={1450} y={400} r={170} at={one - 0.1} d={0.9} e={rp(t, luck, 0.5)} label="of random Fridays" size={88} />
    {t >= luck && t < luck + 1.2 && <Rings x={1450} y={400} t={t} at={luck} c="#C9B8F0" R={280} n={3} />}
    <Pop x={1450} y={790} t={t} at={weak - 0.1}><Pill x={1450} y={790} s="that weak" size={34} /></Pop>
  </Svg>;
};

// ── but → drift · not consistent: the year bars (SRC.inv.years, frame ~, to scale); mint years on "consistent", coral years on their spoken year; the average
//   pill cracks on "but"; "fewer than half down"; joke = year labels slide off (looks like a law) → "NOT A LAW" stamp, labels back.
//   b = [consistent, y20, y22, y25, y26, half, without, law, isnt]
export const Years12: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [consistent, y20, y22, y25, y26, half, without, law, isnt] = b;
  const coralAt: Record<number, number> = { 2020: y20, 2022: y22, 2025: y25, 2026: y26 };
  const items = I.years.map((y) => ({ k: String(y.y), v: y.v }));
  const land = I.years.map((y, i) => coralAt[y.y] ?? consistent + i * 0.08);
  const off = rp(t, without, 0.6, EIO) * (1 - rp(t, isnt, 0.5, EIO)); const crack = rp(t, 0, 0.3, EIO); const sh = shake(t, 0, 12);
  return <Svg>
    {/* the average, cracking */}
    <g transform={`translate(${sh},0)`} opacity={1 - 0.5 * rp(t, consistent, 0.5)}>
      <Pill x={330} y={120} s={`avg ${pc2(I.jobsAvg)}`} bg={NEG} size={34} />
      {crack > 0 && <path d={`M${250},${100} L${300},${128} L${290},${110} L${350},${142} L${400},${104}`} fill="none" stroke="#fff" strokeWidth={2.5} opacity={crack} />}
    </g>
    {t < 0.9 && <Rings x={330} y={120} t={t} at={0} c="#fff" R={200} n={2} />}
    <Pop x={960} y={120} t={t} at={consistent - 0.1}><Pill x={960} y={120} s="not consistent" size={38} /></Pop>
    <Lb x={1620} y={130} s="~ frame values" size={28} c={W(0.5)} o={rp(t, consistent, 0.4)} />
    <ZB12 t={t} items={items} land={land} x={960} y0={420} gap={215} bw={112} scale={300} size={46} fmt={(v) => `~${pc2(v)}`} lo={1 - off} ldy={off * -40} vo={1 - 0.6 * off} />
    {[y20, y22, y25, y26].map((a, i) => t >= a && t < a + 1 ? <Rings key={i} x={960 + ([0, 2, 5, 6][i] - 3) * 215} y={420} t={t} at={a} c={NEG} R={150} n={2} /> : null)}
    <Pop x={960} y={850} t={t} at={half - 0.05}><Pill x={960} y={850 + drift(t, 0, 3)} s="fewer than half · down" size={36} /></Pop>
    {/* the joke: without years → "law of nature?" */}
    <Pop x={960} y={620} t={t} at={law - 0.1} out={isnt}><Pill x={960} y={620} s="a law of nature?" bg={GOLD} size={40} /></Pop>
    {off > 0.05 && <path d={`M${960 - 3 * 215},${300} Q960,${180} ${960 + 3 * 215},${300}`} fill="none" stroke={GOLD} strokeOpacity={0.5 * off} strokeWidth={2} strokeDasharray="6 10" />}
    <Stamp x={960} y={620} t={t} at={isnt} s="NOT A LAW" c={NEG} size={60} />
  </Svg>;
};

// ── drift → joke2 · the pre-Fed drift (JoF 2015 card, 49 bp, 24 h before the Fed): still visible ✓; 1 in 10 random samples matched (10 %); lost in 2025 · 2026.
//   b = [paper, fortynine, vis, p10, ten, lost, y25, y26]
export const Drift12: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [paper, fortynine, vis, p10, ten, lost, y25, y26] = b; const Lc = EXT.lucca;
  const h = rp(t, 0.3, 1.6, EIO); const dimR = 1 - 0.5 * rp(t, p10, 0.4);
  return <Svg>
    <NewsCard t={t} x={720} y={250} w={1000} head={`${Lc.venue} · ${Lc.year}`} title={"The Pre-FOMC|Announcement Drift"} c={GOLD} e={rp(t, 0.05, 0.55, EIO)} size={50} />
    {t >= paper && t < paper + 1.2 && <Halo x={720} y={250} t={t} at={paper} c={GOLD} r0={200} R={260} />}
    <g transform={`translate(1520,280) scale(${t >= fortynine ? 0.9 + 0.1 * slam(t, fortynine) : 1}) translate(-1520,-280)`}>
      <Big x={1520} y={310} s={`+${Lc.bp} bp`} size={120} c={GOLD} o={rp(t, fortynine - 0.05, 0.25)} /></g>
    {t >= fortynine && <Rings x={1520} y={280} t={t} at={fortynine} c={GOLD} R={220} n={2} />}
    {/* 24 hours before the Fed */}
    <g opacity={dimR}>
      <TickRing x={380} y={640} r={150} t={t} n={24} major={6} c={W(0.45)} e={rp(t, 0, 0.6)} spin={0} />
      <path d={arc(380, 640, 130, 0, Math.max(0.001, h))} fill="none" stroke={GOLD} strokeWidth={6} strokeLinecap="round" />
      <circle cx={380} cy={510} r={12} fill={GOLD} />
      <Big x={380} y={665} s={`${Lc.hours} h`} size={64} c={GOLD} />
      <Lb x={380} y={835} s="before the Fed" size={30} c={W(0.75)} />
    </g>
    <Check x={860} y={560} t={t} at={vis} r={44} />
    <Pop x={860} y={660} t={t} at={vis}><Pill x={860} y={660 + drift(t, 0, 3)} s="still visible" bg={POS} size={38} /></Pop>
    {t >= vis && t < vis + 1.1 && <Rings x={860} y={560} t={t} at={vis} c={POS} R={200} n={2} />}
    <LuckDial t={t} v={10} x={1450} y={600} r={150} at={ten - 0.3} d={0.6} e={rp(t, p10, 0.5)} label="1 in 10 random samples" size={76} />
    {t >= ten && t < ten + 1.1 && <Rings x={1450} y={600} t={t} at={ten} c="#C9B8F0" R={240} n={2} />}
    <Pop x={760} y={800} t={t} at={lost - 0.05}><Pill x={760} y={800} s="lost money" bg={NEG} size={34} /></Pop>
    <Pop x={960} y={800} t={t} at={y25 - 0.05}><Chip x={960} y={800} s="2025" t={t} on={1} c={NEG} size={34} /></Pop>
    <Pop x={1110} y={800} t={t} at={y26 - 0.05}><Chip x={1110} y={800} s="2026" t={t} on={1} c={NEG} size={34} /></Pop>
  </Svg>;
};

// ── joke2 → hook · academic edges retire after the paper comes out … to Connecticut: the card shrinks and drifts along a dashed road to a "Connecticut" pill.
//   b = [retire, after, ct]
export const Retire12: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [retire, after, ct] = b; const Lc = EXT.lucca; const mv = rp(t, retire, ct - retire, EIO);
  const x = lerp(560, 1340, mv), y = lerp(330, 560, mv) - Math.sin(mv * Math.PI) * 90; const k = lerp(0.62, 0.38, mv);
  return <Svg>
    <Pop x={960} y={110} t={t} at={0.05}><Pill x={960} y={110} s="academic edges" size={40} /></Pop>
    <path d="M560,330 Q950,140 1400,580" fill="none" stroke={W(0.4)} strokeWidth={2} strokeDasharray="4 12" opacity={rp(t, 0.2, 0.5)} />
    <g transform={`translate(${x},${y}) scale(${k}) translate(${-x},${-y})`}>
      <NewsCard t={t} x={x} y={y} w={1000} head={`${Lc.venue} · ${Lc.year}`} title={"The Pre-FOMC|Announcement Drift"} c={GOLD} e={1} size={50} />
    </g>
    {/* the edge fading as it travels */}
    <circle cx={x} cy={y + 150} r={60 * (1 - mv) + 10} fill="none" stroke={GOLD} strokeOpacity={0.6 * (1 - mv)} strokeWidth={3} />
    <Lb x={x} y={y + 160} s={`+${Lc.bp} bp`} size={44} c={GOLD} o={1 - mv} />
    <Pop x={420} y={640} t={t} at={retire - 0.05}><Pill x={420} y={640} s="retire" bg={GOLD} size={40} /></Pop>
    <Pop x={420} y={730} t={t} at={after - 0.05}><Pill x={420} y={730} s="after the paper" size={34} /></Pop>
    <Pop x={1460} y={700} t={t} at={ct + 0.3}><Pill x={1460} y={700 + drift(t, 0, 4)} s="Connecticut" bg={POS} size={50} /></Pop>
    {t >= ct + 0.3 && <Rings x={1460} y={700} t={t} at={ct + 0.3} c={POS} R={260} n={3} />}
    <Pop x={1640} y={540} t={t} at={ct + 0.5}><g>{[0, 1, 2].map((i) => <circle key={i} cx={1640} cy={540} r={22 + i * 18 + 3 * Math.sin(t * 3 + i)} fill="none" stroke={GOLD} strokeOpacity={0.6 - i * 0.15} strokeWidth={2.5} />)}</g></Pop>
  </Svg>;
};

// ── hook · "So, bad news, market up. What is it actually listening to?" — the Oct 2022 anchors return, the two pills collide, "?".  b = [bad, market, what]
export const Hook12: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bad, market, what] = b; const q = rp(t, what - 0.1, 0.5);
  return <Svg>
    <Oct22 t={t} e={rp(t, 0, 1.4, EIO)} lab={[0.1, 0.45, 0.8, 1.15]} o={1 - 0.6 * q} />
    <Pop x={560} y={180} t={t} at={bad - 0.05}><Pill x={560} y={180} s="bad news" bg={NEG} size={46} /></Pop>
    <Pop x={1360} y={180} t={t} at={market - 0.05}><Pill x={1360} y={180} s="market up" bg={POS} size={46} /></Pop>
    {t >= bad && t < bad + 1.1 && <Rings x={560} y={180} t={t} at={bad} c={NEG} R={200} n={2} />}
    {t >= market && t < market + 1.1 && <Rings x={1360} y={180} t={t} at={market} c={POS} R={200} n={2} />}
    <Link x1={700} y1={180} x2={1220} y2={180} t={t} at={market + 0.2} d={0.5} c={W(0.6)} bend={0.12} />
    <QMark t={t} x={960} y={540} size={300} at={what - 0.1} fs={false} />
  </Svg>;
};
