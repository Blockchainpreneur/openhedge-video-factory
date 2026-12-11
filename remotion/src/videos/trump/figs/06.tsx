// TRUMP v1 · 06_markets — Q3 "Which markets listen?". The heatmap (SRC.heat, 8 rows × 4 topics) is the hero from `grid` to `one`;
// the XMeter (right) takes each spoken value: gold 1.21, euro 1.15–1.17, oil 1.18, Treasuries/yen 1.00.
// Printed numbers: 10 / 4 (narration), 1.21 / +21%, 1.15 / 1.17 / +15–17%, 1.18 / +18%, 1.00 (SRC.heat + spoken). Stock-index cells light WITHOUT values
// (never next to Q2's 1.24). Yen's 1.01/1.02 never printed (narration: "exactly 1.00"). Cells are tinted by their sourced value.
import React from "react";
import { Svg, Lb, Big, Pill, Link, Fly, Pulse, Strike, Glow, TickRing, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, C, display, XMeter, xr } from "../motifs";
import { Ladder, QMark } from "../story";
import { Pop, Halo, drift, Barrel, back } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { shake } from "../../exits1/figs/01";
import { SRC } from "../data";

const HT = SRC.heat;
export type B = Record<string, number>;
const CX0 = 360, CW = 170, CG = 10, RY0 = 210, RH = 68, RG = 10;
const cc = (r: number, c: number) => [CX0 + c * (CW + CG) + CW / 2, RY0 + r * (RH + RG) + RH / 2] as const;
const ROWS = HT.rows.map((r) => r.m);
const COLS = HT.cols;

// ── s3 · BIG REVEAL: ladder, question 3 lit; rings burst on the cue, the Q3 line pulses on "markets", ten dots orbit on "listen".
export const M0Ladder: React.FC<{ t: number; b: B }> = ({ t, b }) => <Ladder t={t} step={3}>
  <Rings x={560} y={500} t={t} at={0} c={C.peach} R={620} n={4} />
  {t >= b.mk && <Pulse x={1300} y={436} t={t} at={b.mk} c={POS} R={260} n={2} />}
  {Array.from({ length: 10 }, (_, i) => { const e = back(t, b.ls + i * 0.04); const a = (i / 10) * Math.PI * 2 + t * 0.4; const rr = 205 + 8 * Math.sin(t * 2 + i);
    return e > 0 ? <circle key={i} cx={560 + Math.cos(a) * rr * e} cy={500 + Math.sin(a) * rr * e} r={7} fill={i % 2 ? POS : "#fff"} opacity={0.85} /> : null; })}
</Ladder>;

/** the heatmap scene, grid → one (b = local times from `grid`). */
export const M1Heat: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const on = (at: number, until = 1e9, d = 0.3) => rp(t, at, d) * (1 - rp(t, until, 0.35));
  const flat = t >= b.one; const tape = rp(t, b.one, 0.5, EIO);
  // per-cell glow (0..1), colour and printed value
  const glow = (r: number, c: number) => {
    if (c === 0 && r <= 2) return on(b.stock + r * 0.12, b.why);
    if (r === 3 && c === 0) return on(b.gold, b.eur);
    if (r === 4 && (c === 1 || c === 2)) return on(c === 1 ? b.euro : b.euro + 0.12, b.oil);
    if (r === 5 && c === 3) return on(b.oilw, b.bonds);
    return 0;
  };
  const white = (r: number) => (r === 6 ? on(b.treas) : r === 7 ? on(b.yen) : 0);
  const val = (r: number, c: number): [string, number] | null => {
    if (r === 3 && c === 0 && t >= b.g21) return ["1.21", b.g21];
    if (r === 4 && c === 1 && t >= b.f17) return ["1.17", b.f17];
    if (r === 4 && c === 2 && t >= b.f15) return ["1.15", b.f15];
    if (r === 5 && c === 3 && t >= b.e18) return ["1.18", b.e18];
    if (r === 6 && t >= b.z2) return ["1.00", b.z2 + c * 0.1];
    return null;
  };
  const focusOn = t >= b.tar; const bondsPh = t >= b.bonds;
  const rowO = (r: number) => !focusOn ? 1 : bondsPh ? (r >= 6 ? 1 : lerp(0.4, 0.18, tape)) : 0.42;
  const hdr = (c: number) => Math.max(c === 0 ? on(b.tar, b.eur) : 0, c === 1 ? on(b.eur, b.oil) : 0, c === 2 ? on(b.fed, b.oil) : 0, c === 3 ? on(b.oil, b.bonds) : 0,
    rp(t, b.every + c * 0.14, 0.15) * (1 - rp(t, b.every + c * 0.14 + 0.35, 0.4)));
  // meter state
  let mv = { v: 1, from: 1, at: 0, show: -1, c: POS };
  if (t >= b.g21 - 0.1) mv = { v: 1.21, from: 1, at: b.g21 - 0.1, show: b.g21 + 0.5, c: GOLD };
  if (t >= b.eur) mv = { v: 1, from: 1.21, at: b.eur, show: 1e9, c: POS };
  if (t >= b.f15 - 0.1) mv = { v: 1.15, from: 1, at: b.f15 - 0.1, show: b.f15 + 0.5, c: POS };
  if (t >= b.f17 - 0.1) mv = { v: 1.17, from: 1.15, at: b.f17 - 0.1, show: b.f15 + 0.5, c: POS };
  if (t >= b.oil) mv = { v: 1, from: 1.17, at: b.oil, show: 1e9, c: POS };
  if (t >= b.e18 - 0.1) mv = { v: 1.18, from: 1, at: b.e18 - 0.1, show: b.e18 + 0.5, c: GOLD };
  if (t >= b.bonds) mv = { v: 1, from: 1.18, at: b.bonds, show: 1e9, c: "#fff" };
  const MX = 1500, MY = 410, MR = 160;
  const sx = shake(t, b.one, 10) + shake(t, b.eur, 8);
  const scanY = RY0 + ((t * 0.18) % 1) * (8 * (RH + RG));
  // hero texts on the right (one at a time)
  const hero = (s: string, c: string, at: number, until: number, size = 120) => { const o = rp(t, at - 0.05, 0.2) * (1 - rp(t, until, 0.3)); if (o <= 0) return null;
    return <Pop x={MX} y={720} t={t} at={at - 0.05} d={0.45}><Big x={MX} y={760 + drift(t, 1, 3)} s={s} size={size} c={c} o={o} /></Pop>; };
  const oneTxt = t >= b.z2 ? "1.00×" : t >= b.z1 ? "1.0" : t >= b.pt ? "1." : "1";
  return <Svg>
    <g transform={`translate(${sx},0) translate(720,500) scale(${1 - 0.03 * tape}) translate(-720,-500)`}>
      {/* column headers */}
      {COLS.map((L, c) => { const [x] = cc(0, c); const e = back(t, b.four + c * 0.08); const h = hdr(c);
        return <g key={L} opacity={c01(e)}>
          <Lb x={x} y={RY0 - 26} s={L} size={30} c={h > 0.05 ? "#fff" : W(0.6)} w={h > 0.5 ? 500 : 400} />
          <line x1={x - 60} x2={x + 60} y1={RY0 - 12} y2={RY0 - 12} stroke={c === 3 ? GOLD : POS} strokeWidth={3} opacity={h} />
          {h > 0 && <circle cx={x} cy={RY0 - 12} r={4 + 3 * h} fill={c === 3 ? GOLD : POS} />}
        </g>; })}
      {/* rows */}
      {ROWS.map((m, r) => { const y = RY0 + r * (RH + RG) + RH / 2; const ro = rowO(r) + white(r) * 0.6 + Math.max(0, ...[0, 1, 2, 3].map((c) => glow(r, c))) * 0.6;
        const le = rp(t, b.ten + r * 0.06, 0.35, EZ);
        return <g key={m} opacity={c01(ro)}>
          <Lb x={lerp(250, 330, le)} y={y + 10} s={m} size={30} a="end" c={white(r) > 0.3 ? "#fff" : W(0.8)} o={le} />
          {COLS.map((_, c) => { const v = HT.rows[r].v[c]; const [x, cy] = cc(r, c); const e = back(t, b.ten + 0.1 + (r * 4 + c) * 0.035, 0.4);
            if (e <= 0) return null; const k = c01((v - 1) / 0.38); const g = glow(r, c); const wv = white(r); const pv = val(r, c);
            const tint = c === 3 && r === 5 ? GOLD : r === 3 && c === 0 ? GOLD : POS; const br = 0.5 + 0.5 * Math.sin(t * 2.2 + r + c * 0.7);
            return <g key={c} transform={`translate(${x},${cy}) scale(${e}) translate(${-x},${-cy})`}>
              <rect x={x - CW / 2} y={cy - RH / 2} width={CW} height={RH} rx={10} fill={v > 1.01 ? tint : "#fff"} fillOpacity={v > 1.01 ? 0.07 + 0.42 * k + 0.25 * g : 0.04 + 0.08 * wv}
                stroke={g > 0 ? tint : wv > 0 ? "#fff" : W(0.22)} strokeWidth={1.2 + 2.2 * Math.max(g, wv)} strokeDasharray={v > 1.01 || g > 0 || wv > 0 ? undefined : "3 5"} />
              {g > 0 && <rect x={x - CW / 2 - 6} y={cy - RH / 2 - 6} width={CW + 12} height={RH + 12} rx={14} fill="none" stroke={tint} strokeOpacity={0.18 * g * (0.6 + 0.4 * br)} strokeWidth={10} />}
              {pv && <g opacity={rp(t, pv[1], 0.25)}><Big x={x} y={cy + 15} s={pv[0]} size={44} c={r >= 6 ? "#fff" : "#fff"} /></g>}
            </g>; })}
        </g>; })}
      {/* idle scan line over the grid */}
      {!flat && <line x1={CX0 - 10} x2={CX0 + 4 * (CW + CG)} y1={scanY} y2={scanY} stroke={W(0.18)} strokeWidth={1.2} />}
      {/* yen: flat dashed line (no values) + treasuries flatline on `one` */}
      {[6, 7].map((r) => { const [, y] = cc(r, 0); const e = rp(t, b.one, 0.6, EIO); return e > 0 ? <Glow key={r} d={`M${CX0 - 20},${y} L${CX0 + 4 * (CW + CG) + 10},${y}`} c="#fff" sw={2.2} e={e} o={r === 7 ? 0.8 : 0.5} /> : null; })}
      {t >= b.one && <Halo x={720} y={cc(6, 0)[1] + 39} t={t} at={b.one} c="#fff" r0={120} R={420} />}
      {/* tariff / stock links */}
      <Link x1={cc(0, 0)[0]} y1={RY0 - 40} x2={cc(1, 0)[0] - 95} y2={cc(1, 0)[1]} t={t} at={b.tar} d={0.4} c={POS} bend={-0.35} o={1 - rp(t, b.why, 0.3)} />
      {t >= b.gold && t < b.eur + 0.5 && <><Halo x={cc(3, 0)[0]} y={cc(3, 0)[1]} t={t} at={b.gold} c={GOLD} r0={70} R={170} /><Pulse x={cc(3, 0)[0]} y={cc(3, 0)[1]} t={t} at={b.gold} c={GOLD} R={160} n={2} /></>}
      {/* zap links China/Fed header → euro cells */}
      {[1, 2].map((c) => { const [x, y] = cc(4, c); const at = c === 1 ? b.eur : b.fed; const z = rp(t, at, 0.18) * (1 - rp(t, at + 0.35, 0.4));
        return <g key={c} opacity={1 - rp(t, b.oil, 0.3)}>
          <Link x1={x} y1={RY0 - 4} x2={x} y2={y - RH / 2 - 4} t={t} at={at} d={0.22} c={POS} />
          {z > 0 && <line x1={x} y1={RY0 - 4} x2={x} y2={y - RH / 2} stroke="#fff" strokeWidth={6 * z} opacity={z} />}
        </g>; })}
    </g>
    {/* ── right panel ── */}
    <g opacity={1 - rp(t, b.tar, 0.35)}>
      <Pop x={1380} y={400} t={t} at={b.ten - 0.05}><Big x={1380} y={450} s="10" size={170} c="#fff" /><Lb x={1380} y={520} s="markets" size={34} c={W(0.8)} /></Pop>
      <Pop x={1660} y={400} t={t} at={b.four - 0.05}><Big x={1660} y={450} s="4" size={170} c={POS} /><Lb x={1660} y={520} s="topics" size={34} c={POS} /></Pop>
      {t >= b.ten && <Link x1={1440} y1={600} x2={1600} y2={600} t={t} at={b.four} d={0.4} c={W(0.6)} />}
      <TickRing x={1520} y={420} r={250} t={t} n={40} major={4} c={W(0.3)} e={rp(t, 0, 0.6)} />
    </g>
    <g opacity={rp(t, b.tar, 0.5) * (t >= b.bonds ? 1 : 0.95)}>
      <XMeter t={t} x={MX} y={MY} r={MR} v={mv.v} from={mv.from} at={mv.at} d={0.5} c={mv.c} big={84} showVal={t >= mv.show && t < b.bonds} e={rp(t, b.tar, 0.7, EZ)} />
    </g>
    {/* tar: stock indices */}
    <Pop x={MX} y={830} t={t} at={b.stock - 0.05} out={b.gold}><Pill x={MX} y={830 + drift(t, 0, 3)} s="stock indices" size={40} /></Pop>
    <Link x1={1080} y1={cc(1, 0)[1]} x2={MX - 150} y2={830} t={t} at={b.ind} d={0.4} c={POS} bend={0.2} o={1 - rp(t, b.gold, 0.3)} />
    {/* gold */}
    {t < b.g21 + 0.5 && <Fly s="1.21" x1={cc(3, 0)[0]} y1={cc(3, 0)[1] + 15} x2={MX} y2={MY + 100} t={t} at={b.g21} d={0.5} s1={44} s2={84} c={GOLD} />}
    {hero("+21%", GOLD, b.g21, b.why + 0.2)}
    <Pop x={MX} y={860} t={t} at={b.g21 + 0.3} out={b.why}><Lb x={MX} y={870} s="more than normal" size={32} c={W(0.8)} /></Pop>
    {/* why: growth problem / where money hides */}
    <Pop x={MX} y={740} t={t} at={b.growth - 0.05} out={b.eur}><Pill x={MX} y={740 + drift(t, 2, 3)} s="growth problem" size={40} /></Pop>
    <Link x1={cc(0, 0)[0] + 40} y1={RY0 - 40} x2={MX - 170} y2={740} t={t} at={b.growth} d={0.5} c={POS} bend={-0.15} o={1 - rp(t, b.eur, 0.3)} />
    <Pop x={MX} y={840} t={t} at={b.hides - 0.25} out={b.eur}><Pill x={MX} y={840 + drift(t, 3, 3)} s="where money hides" bg={GOLD} size={40} /></Pop>
    <Link x1={cc(3, 0)[0] + 90} y1={cc(3, 0)[1]} x2={MX - 190} y2={840} t={t} at={b.hides - 0.2} d={0.5} c={GOLD} bend={0.2} o={1 - rp(t, b.eur, 0.3)} />
    {/* eur */}
    {t >= b.eur && t < b.fx && <Pulse x={cc(4, 1)[0] + 90} y={cc(4, 1)[1]} t={t} at={b.eur} c={POS} R={240} n={2} />}
    {t < b.f15 + 0.5 && <Fly s="1.15" x1={cc(4, 2)[0]} y1={cc(4, 2)[1] + 15} x2={MX} y2={MY + 100} t={t} at={b.f15} d={0.5} s1={44} s2={84} c={POS} />}
    {hero(t >= b.f17 ? "+15–17%" : "+15%", POS, b.f15, b.fx + 0.3)}
    <Pop x={MX} y={860} t={t} at={b.euro - 0.05} out={b.fx}><Pill x={MX} y={860} s="euro" size={36} /></Pop>
    {/* fx: three quiet clocks (time zones, no labels) fed by packets from the euro row */}
    {[0, 1, 2].map((i) => { const x = 1300 + i * 200, y = 770; const at = [b.three, b.time, b.zones][i]; const o = 1 - rp(t, b.oil, 0.3); if (t < at - 0.1 || o <= 0) return null;
      const hand = t * (0.6 + i * 0.25) + i;
      return <g key={i} opacity={o * (t >= b.quiet ? 0.85 : 1)}><Pop x={x} y={y} t={t} at={at - 0.05}>
        <TickRing x={x} y={y} r={66} t={t} n={12} major={3} c={W(0.55)} spin={0} />
        <circle cx={x} cy={y} r={52} fill="rgba(4,9,13,0.5)" stroke={POS} strokeOpacity={0.6} strokeWidth={2} />
        <line x1={x} y1={y} x2={x + Math.cos(hand) * 40} y2={y + Math.sin(hand) * 40} stroke="#fff" strokeWidth={2.4} strokeLinecap="round" />
        <circle cx={x} cy={y} r={5} fill={POS} />
      </Pop></g>; })}
    {[0, 1, 2].map((i) => <Link key={i} x1={1080} y1={cc(4, 0)[1]} x2={1300 + i * 200} y2={700} t={t} at={b.read + i * 0.15} d={0.45} c={POS} bend={0.1 + i * 0.05} o={1 - rp(t, b.oil, 0.3)} />)}
    <Pop x={MX} y={880} t={t} at={b.quiet - 0.05} out={b.oil}><Lb x={MX} y={890} s="quietly" size={32} c={W(0.7)} /></Pop>
    {/* oil */}
    <Pop x={1640} y={850} t={t} at={b.oil - 0.05} out={b.bonds}><Pill x={1640} y={lerp(950, 850, rp(t, b.oil, 0.4, EZ))} s="war · oil" bg={GOLD} size={38} /></Pop>
    {t >= b.crude - 0.1 && t < b.bonds + 0.4 && <g opacity={1 - rp(t, b.bonds, 0.3)}><Barrel x={1290} y={740} s={0.62} t={t} jump={t >= b.e18 ? 28 * Math.exp(-(t - b.e18) * 4) * Math.abs(Math.cos((t - b.e18) * 12)) : 0} o={rp(t, b.crude - 0.1, 0.3)} /></g>}
    {t < b.e18 + 0.5 && <Fly s="1.18" x1={cc(5, 3)[0]} y1={cc(5, 3)[1] + 15} x2={MX} y2={MY + 100} t={t} at={b.e18} d={0.5} s1={44} s2={84} c={GOLD} />}
    {t >= b.e18 ? <g>{(() => { const o = rp(t, b.e18 - 0.05, 0.2) * (1 - rp(t, b.bonds, 0.3)); return o > 0 ? <Pop x={1620} y={720} t={t} at={b.e18 - 0.05}><Big x={1620} y={760} s="+18%" size={110} c={GOLD} o={o} /></Pop> : null; })()}</g> : null}
    {/* bonds / yen */}
    <Pop x={MX} y={740} t={t} at={b.treas - 0.05} out={b.one}><Pill x={MX} y={740 + drift(t, 1, 3)} s="Treasury bonds" size={40} /></Pop>
    <Pop x={MX} y={840} t={t} at={b.yen - 0.05} out={b.one}><Pill x={MX} y={840 + drift(t, 2, 3)} s="Japanese yen" size={40} /></Pop>
    {/* one: tape stop + metal hit; the digits build on the spoken words */}
    {t >= b.one && <><Rings x={MX} y={MY} t={t} at={b.one} c="#fff" R={420} n={4} /><Halo x={MX} y={MY} t={t} at={b.one} c="#fff" r0={MR + 30} R={180} /></>}
    {t >= b.o1 - 0.05 && <Pop x={MX} y={730} t={t} at={b.o1 - 0.05} d={0.3}><Big x={MX} y={790} s={oneTxt} size={160} c="#fff" /></Pop>}
    {t >= b.z2 && <Halo x={MX} y={740} t={t} at={b.z2} c="#fff" r0={170} R={120} />}
    <Pop x={MX} y={880} t={t} at={b.every - 0.05}><Lb x={MX} y={890} s="every topic" size={34} c={W(0.85)} /></Pop>
  </Svg>;
};

// ── joke: the bond market's list (a newspaper card): wars · crashes · zero rates check in; the post dot tries the 4th slot and bounces off.
export const M2List: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const LX = 600, items = [["wars", b.wars], ["crashes", b.crash], ["zero rates", b.zero]] as const;
  const fly = rp(t, b.post - 0.3, 0.55, EIO); const bounce = rp(t, b.doesn, 0.6, EZ); const shk = shake(t, b.doesn, 12);
  const px = lerp(lerp(1700, LX + 30, fly), 1560, bounce), py = lerp(lerp(160, 690, fly), 820, bounce) - Math.sin(bounce * Math.PI) * 160;
  return <Svg>
    {/* newspaper / list card */}
    <g transform={`translate(${shk},0)`}>
      <Pop x={LX} y={470} t={t} at={0}>
        <rect x={LX - 330} y={150} width={660} height={660} rx={22} fill="rgba(4,9,13,0.6)" stroke={W(0.55)} strokeWidth={2} />
        <rect x={LX - 330 + 10} y={160} width={640} height={640} rx={16} fill="none" stroke={W(0.12)} strokeWidth={1} />
        <line x1={LX - 290} x2={LX + 290} y1={232} y2={232} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
        {[0, 1, 2].map((i) => <line key={i} x1={LX - 290} x2={LX + (i === 2 ? 90 : 290)} y1={262 + i * 16} y2={262 + i * 16} stroke={W(0.25)} strokeWidth={2} />)}
      </Pop>
      {items.map(([s, at], i) => { const y = 390 + i * 110; const e = back(t, at - 0.05);
        return <g key={s}>
          {e > 0 && <g transform={`translate(${LX - 240},${y}) scale(${e})`}><circle r={26} fill={POS} /><path d="M-11,1 L-3,9 L12,-8" fill="none" stroke="#0A0A0A" strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" /></g>}
          {e <= 0 && <circle cx={LX - 240} cy={y} r={26} fill="none" stroke={W(0.3)} strokeDasharray="3 5" />}
          <Lb x={LX - 190} y={y + 14} s={s} size={44} a="start" c={e > 0 ? "#fff" : W(0.3)} o={0.3 + 0.7 * c01(e)} />
          {e > 0 && <Pulse x={LX - 240} y={y} t={t} at={at} c={POS} R={90} n={1} />}
        </g>; })}
      {/* the 4th slot: a post (dashed, stays empty) */}
      <rect x={LX - 270} y={680 - 38} width={540} height={76} rx={38} fill="none" stroke={t >= b.doesn ? NEG : W(0.4)} strokeWidth={2} strokeDasharray="6 7" opacity={rp(t, b.post - 0.4, 0.3)} />
      <Lb x={LX} y={694} s="a post" size={36} c={W(0.55)} o={rp(t, b.post - 0.4, 0.3) * (1 - rp(t, b.doesn, 0.3) * 0.4)} />
      <Strike x={LX} y={680} w={520} t={t} at={b.doesn} />
      {t >= b.list && <g transform={`translate(${LX + 230},680) rotate(-10) scale(${back(t, b.list)})`}><circle r={46} fill="none" stroke={NEG} strokeWidth={4} /><path d="M-18,-18 L18,18 M18,-18 L-18,18" stroke={NEG} strokeWidth={5} strokeLinecap="round" /></g>}
    </g>
    {/* the post dot */}
    {t >= b.post - 0.35 && <g><circle cx={px} cy={py} r={16} fill="#fff" /><circle cx={px} cy={py} r={30 + 4 * Math.sin(t * 6)} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={2} /></g>}
    {t >= b.doesn && <Pulse x={LX + 30} y={690} t={t} at={b.doesn} c={NEG} R={160} n={2} />}
    {/* the bond market, asleep at 1.00 */}
    <g opacity={0.95}>
      <XMeter t={t} x={1420} y={430} r={170} v={1} c="#fff" big={72} e={rp(t, 0, 0.7, EZ)} />
    </g>
    <Pop x={1420} y={150} t={t} at={b.bond - 0.05}><Pill x={1420} y={150 + drift(t, 0, 3)} s="bond market" size={40} /></Pop>
    <Glow d={`M1180,800 L1660,800`} c="#fff" sw={2} e={rp(t, 0.2, 1.2, EIO)} o={0.6} />
    <Lb x={1420} y={850} s="flat" size={30} c={W(0.6)} o={rp(t, 0.8, 0.4)} />
    {[0, 1, 2].map((k) => { const ph = ((t * 0.35) + k / 3) % 1; return <text key={k} x={1600 + ph * 60} y={250 - ph * 90} fill={W(0.6 * (1 - ph))} fontFamily={display} fontSize={30 + k * 6}>z</text>; })}
  </Svg>;
};

// ── hook → pred: three podium steps, empty, a single post dot drops in; riser charge (2 s) ends on `pred` = flash + "?"; "loudest?" pill on "loudest".
export const M3Pod: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const steps = [{ x: 700, h: 250, n: 2 }, { x: 960, h: 340, n: 1 }, { x: 1220, h: 190, n: 3 }]; const BOT = 820, SW = 230;
  const ch = rp(t, b.pred - 2, 2, (x) => x * x); const hit = t >= b.pred; const vib = hit ? 0 : ch * 4 * Math.sin(t * 60);
  const drop = rp(t, b.single, 0.6, EZ); const dy = lerp(lerp(120, 360, drop), 690, rp(t, b.pred, 0.5, EZ));
  return <Svg>
    {steps.map((s, i) => { const e = back(t, 0.1 + i * 0.12, 0.5); if (e <= 0) return null; const top = BOT - s.h * e;
      return <g key={i} transform={`translate(${vib * (i - 1)},0)`}>
        <rect x={s.x - SW / 2} y={top} width={SW} height={BOT - top} rx={10} fill={`rgba(255,255,255,${0.03 + 0.08 * ch})`} stroke={hit ? "#fff" : W(0.4 + 0.5 * ch)} strokeWidth={1.6 + 2.5 * ch} strokeDasharray={hit ? undefined : "6 7"} />
        <Lb x={s.x} y={top + 60} s={`#${s.n}`} size={44} c={W(0.75)} />
        <text x={s.x} y={top - 30} textAnchor="middle" fill={C.peach} fillOpacity={0.5 + 0.4 * Math.sin(t * 3 + i)} fontFamily={display} fontSize={64} fontWeight={300}>?</text>
      </g>; })}
    <line x1={500} x2={1420} y1={BOT} y2={BOT} stroke={W(0.5)} strokeWidth={2} opacity={rp(t, 0, 0.4)} />
    {/* the single post dot */}
    <circle cx={960} cy={dy} r={14 + 2 * Math.sin(t * 5)} fill="#fff" opacity={rp(t, 0, 0.3)} />
    <circle cx={960} cy={dy} r={34 + 6 * Math.sin(t * 3)} fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={2} opacity={rp(t, 0, 0.3)} />
    <Pop x={960} y={140} t={t} at={b.moved - 0.05}><Pill x={960} y={150} s="moved the market most" size={34} /></Pop>
    {/* charge rings converge, flash on pred */}
    {!hit && ch > 0 && [0, 1, 2].map((k) => { const ph = ((t * 1.6) + k / 3) % 1; return <circle key={k} cx={960} cy={600} r={(1 - ph) * 520 * (0.5 + 0.5 * ch)} fill="none" stroke={C.peach} strokeOpacity={0.5 * ch * ph} strokeWidth={2} />; })}
    {hit && <Rings x={960} y={600} t={t} at={b.pred} c={C.peach} R={700} n={4} />}
    {/* loudest? — speaker glyph + pill */}
    <Pop x={1560} y={420} t={t} at={b.loud - 0.05}>
      <g transform="translate(1440,420)"><path d="M-20,-18 L0,-18 L24,-40 L24,40 L0,18 L-20,18 Z" fill="none" stroke="#fff" strokeWidth={2.6} strokeLinejoin="round" />
        {[0, 1, 2].map((k) => <path key={k} d={`M${42 + k * 20},-${22 + k * 12} Q${58 + k * 24},0 ${42 + k * 20},${22 + k * 12}`} fill="none" stroke={C.peach} strokeOpacity={0.4 + 0.6 * c01(Math.sin(t * 8 - k))} strokeWidth={2.6} strokeLinecap="round" />)}</g>
      <Pill x={1610} y={540} s="loudest?" size={48} />
    </Pop>
    {t >= b.loud && <Link x1={1500} y1={560} x2={1090} y2={500} t={t} at={b.loud + 0.15} d={0.45} c={C.peach} bend={0.2} />}
    {hit && <QMark t={t} x={960} y={300} size={150} at={b.pred} fs={false} />}
  </Svg>;
};
