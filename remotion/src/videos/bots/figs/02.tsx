// BOTS v1 · 02_bot — why evolution (binary fan tree; Ronald Fisher + bell curve + DNA helix; "?" on "fault"); eyes / wings / immune glyphs + a tiny "me";
// a bot = one dot unfolding into a 6-slot DNA ring (click on "dna"); 10 CME futures on an orbit lit as named; up to 3 of 136 conditions; the example
// conditions drop into IF / AND / AND; BUY / SELL mirrored arrows; HOLD dial 15 min → 1 day; a real bot filled slot by slot; "≠ poetry" / "= rule".
import React from "react";
import { LogoAt, PersonHero } from "../../gpt2/media";
import { Rings } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, Glow, path, count, TickRing, DNA_SLOTS, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, C, display } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { Tag } from "../../gpt2/hooks";

// ── binary fan tree (evolution): depth d, grows with e (levels appear one after another).
const fanSegs = (x: number, y: number, len: number, depth: number) => { const o: { d: string; lv: number }[] = [];
  const rec = (px: number, py: number, a: number, L: number, lv: number) => { if (lv >= depth) return; const nx = px + Math.cos(a) * L, ny = py + Math.sin(a) * L; o.push({ d: `M${px.toFixed(1)},${py.toFixed(1)} L${nx.toFixed(1)},${ny.toFixed(1)}`, lv });
    const sp = 0.55 - lv * 0.035; rec(nx, ny, a - sp, L * 0.74, lv + 1); rec(nx, ny, a + sp, L * 0.74, lv + 1); };
  rec(x, y, -Math.PI / 2, len, 0); return o; };
const FAN = fanSegs(960, 860, 170, 9);
export const FanTree: React.FC<{ t: number; e: number; o?: number; c?: string }> = ({ e, o = 1, c = POS }) => <g opacity={o}>
  {FAN.map((s, i) => { const k = c01(e * 9 - s.lv); return k > 0 && <path key={i} d={s.d} fill="none" stroke={s.lv > 6 ? c : W(0.75)} strokeOpacity={s.lv > 6 ? 0.9 : 0.55} strokeWidth={Math.max(1, 2.6 - s.lv * 0.2)} pathLength={1} strokeDasharray={`${k} 1`} strokeLinecap="round" />; })}
  {FAN.filter((s) => s.lv === 8).map((s, i) => { const k = c01(e * 9 - 8); const m = s.d.split("L")[1].split(","); return k > 0 && <circle key={`l${i}`} cx={+m[0]} cy={+m[1]} r={3} fill={c} opacity={k} />; })}
</g>;

// ── evo · "Why evolution?": the fan tree grows from one root; a small "?" at the root.
export const Evo: React.FC<{ t: number }> = ({ t }) => <Svg>
  <FanTree t={t} e={rp(t, 0, 1.4, EIO)} />
  <circle cx={960} cy={860} r={8} fill={C.peach} />
  <QMark t={t} at={0.3} x={960} y={150} size={110} fs={false} />
</Svg>;

// ── fisher · PersonHero + a Gaussian with σ ticks on "statistics", a DNA helix on "population genetics"; on "technically" both dim,
// a play-ring on "video", a "?" pops by the portrait on "fault".
const bell = Array.from({ length: 81 }, (_, i) => { const u = i / 80; const z = (u - 0.5) * 6; return [1090 + u * 300, 800 - Math.exp(-z * z / 2) * 150] as const; });
const helix = (ph: number) => Array.from({ length: 61 }, (_, i) => { const u = i / 60; return [1460 + u * 300, 725 + Math.sin(u * Math.PI * 4 + ph) * 55] as const; });
export const FisherFig: React.FC<{ t: number; bStat: number; bGen: number; bTech: number; bVideo: number; bFault: number }> = ({ t, bStat, bGen, bTech, bVideo, bFault }) => {
  const eB = rp(t, bStat, 0.9, EIO), eH = rp(t, bGen, 0.9, EIO); const dim = 1 - 0.65 * rp(t, bTech, 0.5);
  return <>
    <PersonHero slug="ronald-fisher" name="Ronald Fisher" role="statistics · population genetics" t={t} side="left" />
    <Svg>
      <g opacity={dim}>
        <line x1={1080} x2={1400} y1={800} y2={800} stroke={W(0.35)} strokeWidth={1.2} />
        {[-2, -1, 0, 1, 2].map((k) => <line key={k} x1={1240 + k * 50} x2={1240 + k * 50} y1={800} y2={k === 0 ? 650 : 812} stroke={W(k === 0 ? 0.25 : 0.5)} strokeDasharray={k === 0 ? "2 6" : undefined} opacity={eB} />)}
        <Glow d={path(bell)} c={C.peach} sw={2.4} e={eB} />
        <g opacity={eB}><Lb x={1240} y={850} s="σ" size={30} c={W(0.7)} /></g>
        <Glow d={path(helix(t * 1.5))} c={POS} sw={2.2} e={eH} />
        <Glow d={path(helix(t * 1.5 + Math.PI))} c={C.peach} sw={1.8} e={eH} o={0.8} />
        {eH > 0 && Array.from({ length: 16 }, (_, i) => { const u = (i + 0.5) / 16; const a = u * Math.PI * 4 + t * 1.5; const x = 1460 + u * 300;
          return u < eH && <line key={i} x1={x} x2={x} y1={725 + Math.sin(a) * 55} y2={725 + Math.sin(a + Math.PI) * 55} stroke={W(0.35)} strokeWidth={1.2} />; })}
      </g>
      <g opacity={rp(t, bVideo, 0.35) * (1 - 0.5 * rp(t, bFault, 0.4))} transform="translate(1250,575) scale(0.8)">
        <circle r={70} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={2.2} /><path d="M-20,-30 L32,0 L-20,30 Z" fill="none" stroke="#fff" strokeWidth={2.6} strokeLinejoin="round" />
      </g>
      {t > bFault - 0.15 && <><QMark t={t} at={bFault - 0.15} x={850} y={360} size={170} fs={false} /><Rings x={850} y={330} t={t} at={bFault} c={C.peach} R={200} n={2} /></>}
    </Svg>
  </>;
};

// ── built · three thin geometric glyphs: eye (concentric ellipses), wing (arc fan), immune system (hex lattice shield).
export const EyeG: React.FC<{ e: number; t: number }> = ({ e, t }) => { const bl = 1 - 0.9 * Math.max(0, Math.sin(t * 2.2) > 0.985 ? 1 : 0);
  return <g>
    <Glow d="M-150,0 Q0,-110 150,0 Q0,110 -150,0 Z" c="#fff" sw={2.4} e={e} />
    <g transform={`scale(1,${bl})`} opacity={c01(e * 2 - 0.6)}>{[60, 42, 24].map((r, i) => <circle key={r} r={r} fill="none" stroke={i === 2 ? POS : W(0.7)} strokeWidth={i === 2 ? 2.6 : 1.4} />)}<circle r={8} fill={POS} /></g>
  </g>; };
export const WingG: React.FC<{ e: number }> = ({ e }) => <g>
  {Array.from({ length: 9 }, (_, i) => { const a0 = Math.PI * (1.05 + i * 0.07); const r = 170 - i * 9; const k = c01(e * 9 - i * 0.7);
    return k > 0 && <Glow key={i} d={`M0,40 L${Math.cos(a0) * r},${40 + Math.sin(a0) * r}`} c={i % 3 === 0 ? POS : "#fff"} sw={2} e={k} />; })}
  <Glow d="M0,40 A170,170 0 0 0 -164,-6" c={W(0.5)} sw={1.4} e={e} />
  <g transform="scale(-1,1)">{Array.from({ length: 9 }, (_, i) => { const a0 = Math.PI * (1.05 + i * 0.07); const r = 170 - i * 9; const k = c01(e * 9 - i * 0.7);
    return k > 0 && <Glow key={i} d={`M0,40 L${Math.cos(a0) * r},${40 + Math.sin(a0) * r}`} c={i % 3 === 0 ? POS : "#fff"} sw={2} e={k} />; })}</g>
</g>;
const HEX = (() => { const o: [number, number][] = []; for (let r = -3; r <= 3; r++) for (let q = -4; q <= 4; q++) { const x = (q + (r % 2 ? 0.5 : 0)) * 34, y = r * 29.4; if (Math.hypot(x, y * 1.15) < 125) o.push([x, y]); } return o; })();
const hexD = (x: number, y: number, s: number) => Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 6 + (i * Math.PI) / 3; return `${i ? "L" : "M"}${(x + Math.cos(a) * s).toFixed(1)},${(y + Math.sin(a) * s).toFixed(1)}`; }).join(" ") + " Z";
export const ShieldG: React.FC<{ e: number }> = ({ e }) => <g>
  <Glow d="M0,-150 L120,-105 L110,40 Q80,120 0,160 Q-80,120 -110,40 L-120,-105 Z" c="#fff" sw={2.2} e={e} />
  {HEX.map(([x, y], i) => { const k = c01(e * 3 - 1 - i / HEX.length); return k > 0 && <path key={i} d={hexD(x, y, 17)} fill="none" stroke={i % 7 === 0 ? POS : W(0.5)} strokeWidth={1.3} opacity={k} />; })}
</g>;
export const Built: React.FC<{ t: number; bEye: number; bWing: number; bImm: number }> = ({ t, bEye, bWing, bImm }) => <Svg>
  <g opacity={0.1}><FanTree t={t} e={1} /></g>
  <g transform="translate(470,460)"><EyeG e={rp(t, bEye - 0.15, 0.8, EIO)} t={t} /></g>
  <g transform="translate(960,460)"><WingG e={rp(t, bWing - 0.15, 0.8, EIO)} /></g>
  <g transform="translate(1450,460)"><ShieldG e={rp(t, bImm - 0.15, 0.9, EIO)} /></g>
  {[[470, bEye], [960, bWing], [1450, bImm]].map(([x, b]) => <Rings key={x} x={x} y={460} t={t} at={b} c={POS} R={220} n={2} />)}
</Svg>;

// ── me · the three glyphs slide left and shrink; a tiny dot "me" appears; a gold "bar" line arrives high on "bar" and drops to the dot on "not".
export const Me: React.FC<{ t: number; bMe: number; bBar: number; bNot: number }> = ({ t, bMe, bBar, bNot }) => {
  const m = rp(t, 0, 0.7, EZ); const bar = rp(t, bBar, 0.5, EIO); const drop = rp(t, bNot, 0.9, EZ); const by = lerp(240, 520, drop);
  return <Svg>
    {[[470, 330], [960, 690], [1450, 1050]].map(([x0, x1], i) => <g key={i} transform={`translate(${lerp(x0, x1, m) - (i === 2 ? 0 : 0)},${lerp(460, 500, m)}) scale(${lerp(1, 0.62, m)})`}>
      {i === 0 ? <EyeG e={1} t={t} /> : i === 1 ? <WingG e={1} /> : <ShieldG e={1} />}</g>)}
    <g opacity={rp(t, bMe, 0.3)}><circle cx={1500} cy={540} r={4} fill={C.peach} /><circle cx={1500} cy={540} r={16 + 3 * Math.sin(t * 4)} fill="none" stroke={C.peach} strokeWidth={1.2} strokeOpacity={0.6} /><Pill x={1500} y={620} s="me" size={30} /></g>
    {bar > 0 && <><line x1={lerp(1660, 1340, bar)} x2={1660} y1={by} y2={by} stroke={GOLD} strokeWidth={2.4} strokeDasharray="10 8" /><Lb x={1700} y={by + 10} s="bar" size={30} c={GOLD} a="start" /></>}
  </Svg>;
};

/** Variant of DnaRing (motifs) whose value pills are pushed OUTWARD by their own half-width (long condition pills never cover the ring).
 *  vals[i] lands at at[i]; e = draw-on of the ring; glow[i] (optional) lights slot i without a value. */
export const Dna6: React.FC<{ t: number; x?: number; y?: number; r?: number; vals: string[]; at: number[]; e?: number; c?: string; tick?: number; pill?: number }> = ({ t, x = 960, y = 470, r = 250, vals, at, e = 1, c = POS, tick = 1, pill = 28 }) => {
  const n = 6, gap = 0.05;
  const arc = (a0: number, a1: number, rr: number) => `M${Math.cos(a0) * rr},${Math.sin(a0) * rr} A${rr},${rr} 0 0 1 ${Math.cos(a1) * rr},${Math.sin(a1) * rr}`;
  return <g transform={`translate(${x},${y})`}>
    <TickRing x={0} y={0} r={r * 0.62} t={t} n={136} major={17} c={W(0.35)} e={tick * c01(e)} spin={3} />
    {DNA_SLOTS.map((L, i) => { const a0 = -Math.PI / 2 + (i / n) * Math.PI * 2 + gap, a1 = -Math.PI / 2 + ((i + 1) / n) * Math.PI * 2 - gap; const am = (a0 + a1) / 2;
      const on = rp(t, at[i] ?? 99, 0.5); const s = vals[i] ?? ""; const w = s.length * pill * 0.56 + pill * 1.5;
      const lx = Math.cos(am) * (r + 46) + Math.cos(am) * w * 0.5, ly = Math.sin(am) * (r + 46) + Math.sin(am) * 26;
      const ee = c01(e * 6 - i);
      return <g key={i} opacity={c01(ee * 2)}>
        {ee > 0 && <path d={arc(a0, a1, r)} fill="none" stroke={W(0.25)} strokeWidth={1.4} pathLength={1} strokeDasharray={`${ee} 1`} />}
        {on > 0 && <Glow d={arc(a0, a1, r)} c={c} sw={3} e={on} />}
        <text x={Math.cos(am) * (r - 36)} y={Math.sin(am) * (r - 36) + 8} textAnchor="middle" fill={on > 0 ? c : W(0.5)} fontFamily={display} fontSize={22} letterSpacing="0.1em">{L}</text>
        {s && on > 0 && <g opacity={on} transform={`translate(${(1 - on) * -Math.cos(am) * 30},${(1 - on) * -Math.sin(am) * 30})`}><Tag x={lx} y={ly} s={s} size={pill} /></g>}
      </g>; })}
  </g>;
};

// ── bot / rules / dna · a single dot (the bot) → 6 slot arcs unfold on "short" → CLICK on "dna": every slot lights, rings, "DNA" pill.
export const BotUnfold: React.FC<{ t: number; bBot: number; bShort: number; bDna: number }> = ({ t, bBot, bShort, bDna }) => {
  const dot = rp(t, bBot - 0.2, 0.4); const u = rp(t, bShort, 1.0, EIO); const dn = t >= bDna;
  return <Svg>
    <g opacity={dot}><circle cx={960} cy={470} r={lerp(9, 5, u)} fill={dn ? POS : "#fff"} /><circle cx={960} cy={470} r={lerp(40, 12, u) + 4 * Math.sin(t * 3)} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={1.4} /></g>
    {u > 0 && <Dna6 t={t} vals={[]} at={[bDna, bDna + 0.04, bDna + 0.08, bDna + 0.12, bDna + 0.16, bDna + 0.2]} e={u} />}
    <g opacity={rp(t, bBot, 0.35) * (1 - rp(t, bShort, 0.3))}><Pill x={960} y={600} s="1 bot" size={32} /></g>
    {dn && <><Rings x={960} y={470} t={t} at={bDna} c={POS} R={420} n={3} /><g opacity={rp(t, bDna, 0.2)} transform={`translate(960,860) scale(${0.9 + 0.1 * slam(t, bDna)})`}><Pill x={0} y={0} s="DNA" size={36} /></g></>}
  </Svg>;
};

// ── mkt / list · 10 futures on an orbit; nodes appear on "ten"; CME Group logo on "cme"; each market's pill lights as it is named.
const MK = SRC.markets.map((m, i) => { const a = -Math.PI / 2 + (i / 10) * Math.PI * 2; return { m, x: 960 + Math.cos(a) * 640, y: 470 + Math.sin(a) * 300 }; });
export const Markets: React.FC<{ t: number; bTen: number; bFut: number; bCme: number; bNames: number[] }> = ({ t, bTen, bFut, bCme, bNames }) => {
  const sp = t * 0.012;
  return <>
    <Svg>
      <ellipse cx={960} cy={470} rx={640} ry={300} fill="none" stroke={W(0.18)} strokeDasharray="1 8" transform={`rotate(${Math.sin(sp) * 0.5} 960 470)`} />
      <TickRing x={960} y={470} r={170} t={t} n={10} major={1} o={0.6 * rp(t, 0, 0.5)} spin={6} />
      {MK.map((k, i) => { const e = rp(t, 0.05 + i * 0.06, 0.3) * (0.5 + 0.5 * rp(t, bTen + i * 0.04, 0.3)); const on = rp(t, bNames[i], 0.3); const lit = t >= bNames[i] && t < bNames[i] + 1.2;
        return e > 0 && <g key={k.m} opacity={e}>
          <line x1={960} y1={470} x2={k.x} y2={k.y} stroke={on > 0 ? POS : W(0.12)} strokeOpacity={on > 0 ? 0.35 : 1} strokeWidth={1} strokeDasharray="2 7" />
          <circle cx={k.x} cy={k.y} r={6} fill={W(0.6)} opacity={1 - on} />
          {on > 0 && <g opacity={on}><Tag x={k.x} y={k.y} s={k.m} size={lit ? 34 : 30} /></g>}
          {lit && <Rings x={k.x} y={k.y} t={t} at={bNames[i]} c={POS} R={110} n={2} />}
        </g>; })}
      <g opacity={rp(t, bFut, 0.35)}><Lb x={960} y={420} s="10 futures" size={32} c={W(0.85)} /></g>
      {t >= bTen && <Rings x={960} y={470} t={t} at={bTen} c={POS} R={700} n={3} />}
    </Svg>
    <LogoAt slug="cme-group" t={t} at={bCme} x={960} y={490} h={60} />
  </>;
};

// ── cond … hold · the DNA ring: "≤ 3" on "three", "136" counts from "hundred" and lands on "thirty-six" (136 ticks), the example conditions drop into IF/AND/AND,
// THEN = BUY / SELL (mirrored mint/coral arrows in the centre), HOLD dial sweeps 15 min → 1 day.
export const CondRing: React.FC<{ t: number; bThree: number; bCnt: number; bLand: number; bEx: number; bRsi: number; bMon: number; bBuy: number; bSell: number; bFif: number; bDay: number }> =
  ({ t, bThree, bCnt, bLand, bEx, bRsi, bMon, bBuy, bSell, bFif, bDay }) => {
  const v = Math.round(count(t, bCnt, bLand - bCnt, SRC.conds)); const center = t < bBuy ? 0 : t < bFif - 0.3 ? 1 : 2;
  const c0 = 1 - rp(t, bBuy - 0.2, 0.3), c1 = rp(t, bBuy - 0.1, 0.3) * (1 - rp(t, bFif - 0.4, 0.3)), c2 = rp(t, bFif - 0.2, 0.3);
  const sweep = t < bFif ? 0 : lerp(15 / 1440, 1, rp(t, bFif + 0.3, bDay - bFif - 0.3, EIO));
  return <Svg>
    <Dna6 t={t} vals={["1 of 10", SRC.exampleConds[0], SRC.exampleConds[2], SRC.exampleConds[4], "BUY / SELL", "15 min – 1 day"]} at={[0.2, bEx, bRsi, bMon, bSell, bDay]} tick={0.3 + 0.7 * rp(t, bCnt, bLand - bCnt, EIO)} />
    {center === 0 && <g opacity={c0}>
      <g opacity={rp(t, bThree, 0.3)} transform={`translate(960,${t >= bCnt ? 420 : 500})`}><Big x={0} y={0} s={`≤ ${SRC.maxConds}`} size={t >= bCnt ? 56 : 110} c={C.peach} /></g>
      {t >= bCnt && <g transform={`translate(960,530) scale(${t >= bLand ? 0.88 + 0.12 * slam(t, bLand) : 1})`}><Big x={0} y={0} s={String(v)} size={100} c={t >= bLand ? POS : "#fff"} /></g>}
    </g>}
    {center === 1 && <g opacity={c1} transform="translate(960,470)">
      <Glow d="M-40,60 L-40,-50 M-68,-22 L-40,-54 L-12,-22" c={POS} sw={3} e={rp(t, bBuy, 0.4)} />
      <Glow d="M40,-60 L40,50 M12,22 L40,54 L68,22" c={NEG} sw={3} e={rp(t, bSell, 0.4)} />
    </g>}
    {center === 2 && <g opacity={c2} transform="translate(960,470)">
      <circle r={110} fill="none" stroke={W(0.2)} strokeWidth={1.2} />
      {Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * 100} y1={Math.sin(a) * 100} x2={Math.cos(a) * 110} y2={Math.sin(a) * 110} stroke={W(0.45)} strokeWidth={i % 6 ? 1 : 2} />; })}
      {sweep > 0 && <Glow d={`M0,-110 A110,110 0 ${sweep > 0.5 ? 1 : 0} 1 ${Math.sin(sweep * Math.PI * 2 - 1e-4) * 110},${-Math.cos(sweep * Math.PI * 2 - 1e-4) * 110}`} c={POS} sw={3} />}
      <line x1={0} y1={0} x2={Math.sin(sweep * Math.PI * 2) * 85} y2={-Math.cos(sweep * Math.PI * 2) * 85} stroke={C.peach} strokeWidth={2.4} strokeLinecap="round" />
      <Lb x={0} y={t >= bDay ? 12 : 40} s={t >= bDay ? "1 day" : "15 min"} size={34} c="#fff" />
    </g>}
    {[bEx, bRsi, bMon].map((b, i) => <Rings key={i} x={[1210, 1085, 835][i]} y={[470, 686, 686][i]} t={t} at={b} c={POS} R={160} n={2} />)}
    {t >= bLand && <Rings x={960} y={470} t={t} at={bLand} c={POS} R={200} n={2} />}
  </Svg>;
};

// ── real … poem · a fresh ring draws (gold rim) and the real bot fills slot by slot: BUY + Nasdaq, IF, AND, AND, HOLD 1 day; "≠ poetry" then "= rule".
export const RealBot: React.FC<{ t: number; bBuy: number; bNdq: number; bC1: number; bC2: number; bC3: number; bHold: number; bPoem: number; bRule: number }> =
  ({ t, bBuy, bNdq, bC1, bC2, bC3, bHold, bPoem, bRule }) => {
  const rb = SRC.realBot; const done = t >= bHold;
  return <Svg>
    <circle cx={960} cy={470} r={300} fill="none" stroke={GOLD} strokeOpacity={0.35} strokeWidth={1.2} strokeDasharray="2 6" />
    <Dna6 t={t} e={rp(t, 0, 1.1, EIO)} vals={[rb.market, rb.c1, rb.c2, rb.c3, "BUY", rb.hold]} at={[bNdq, bC1, bC2, bC3, bBuy, bHold]} pill={27} />
    <g opacity={rp(t, 0.3, 0.4)}><circle cx={960} cy={470} r={7} fill={done ? POS : GOLD} /><circle cx={960} cy={470} r={22 + 3 * Math.sin(t * 3)} fill="none" stroke={GOLD} strokeWidth={1.4} strokeOpacity={0.6} /></g>
    {done && <Rings x={960} y={470} t={t} at={bHold} c={POS} R={380} n={3} />}
    <g opacity={rp(t, bPoem, 0.35) * (1 - 0.6 * rp(t, bRule, 0.3))}><Lb x={960} y={560} s="≠ poetry" size={30} c={W(0.75)} /></g>
    <g opacity={rp(t, bRule, 0.35)}><Lb x={960} y={400} s="= rule" size={34} c={POS} /></g>
  </Svg>;
};

// ── size · "One fix first": two rings of very different size (loud vs quiet) — on "game" they snap to the same size.
export const FixSize: React.FC<{ t: number; bFix: number; bGame: number }> = ({ t, bFix, bGame }) => {
  const eq = rp(t, bGame, 0.6, EZ); const e = rp(t, bFix - 0.1, 0.5);
  const r1 = lerp(230, 120, eq), r2 = lerp(36, 120, eq);
  return <Svg>
    <g opacity={e}><TickRing x={620} y={470} r={r1} t={t} n={60} major={5} c={NEG} />
      <TickRing x={1300} y={470} r={r2} t={t} n={60} major={5} c={eq > 0.5 ? POS : W(0.7)} />
      <line x1={620 + r1 + 30} x2={1300 - r2 - 30} y1={470} y2={470} stroke={W(0.3)} strokeDasharray="2 8" />
      <Lb x={960} y={455} s={eq > 0.5 ? "=" : "≠"} size={64} c="#fff" /></g>
    {t >= bGame && <Rings x={960} y={470} t={t} at={bGame} c={POS} R={420} n={2} />}
  </Svg>;
};
