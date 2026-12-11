// TN3 v1 · 05_regimes — Block three: the techniques (technique one: regimes → state encoding). Numbers: 10 regimes, 5 sensors, ADX 20 / 25, state 0…99, state 37 (row 37 = index 36).
// No formula (dashed EMPTY slot), no invented values: dials and sliders are idle motion only. Peach = risk / wrong; no coral here.
import React from "react";
import { display, POS } from "../../../style/tokens";
import { rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC } from "../../gpt2/hooks";
import { Scene, Lb, Big, Pill, W, dr, path, count, TickRing, QMark, QTable } from "../kit";
import { Blocks4 } from "../story";
import { Rings } from "../../orb2/figs/01";
import { Strike } from "../../exits1/figs/01";
import { slamS } from "../../bots3/figs/03";
import { Arrow, Flow, XMark } from "../../tn2/figs/03";
import { PEACH, Tracker, Slider, Bot, Coin, Thumb, ActIcon, Burst } from "./04";

type B = Record<string, number>;
const Check: React.FC<{ x: number; y: number; e: number; c?: string; s?: number }> = ({ x, y, e, c = POS, s = 1 }) => e <= 0 ? null :
  <g transform={`translate(${x},${y}) scale(${s * (0.6 + 0.4 * c01(e))})`} opacity={c01(e * 2)}><circle r={34} fill="rgba(4,9,13,0.85)" stroke={c} strokeWidth={3.4} />{dr("M-14,0 L-4,11 L15,-11", e, c, 5)}</g>;

// ───────── r · chip ─────────
export const Chip05: React.FC<{ t: number }> = ({ t }) => <><Scene t={t} seed={501}>{[0, 1, 2].map((k) => <circle key={k} cx={960} cy={490} r={560 + 30 * k + 8 * Math.sin(t * 1.5 + k)} fill="none" stroke={W(0.06)} strokeWidth={1.4} />)}</Scene><Blocks4 t={t} step={3} /></>;

// ───────── "First, the trap" · tracker (technique 1 of 3) + pit ─────────
export const First05: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const e = rp(t, 0, 0.6, EIO); const pit = rp(t, b.trap - 0.3, 0.5, EIO);
  return <Scene t={t} seed={502}>
    <g transform={`translate(${lerp(960, 1700, rp(t, b.trap + 0.4, 0.8, EIO))},${lerp(330, 70, rp(t, b.trap + 0.4, 0.8, EIO))}) scale(${lerp(2.6, 1, rp(t, b.trap + 0.4, 0.8, EIO))})`} opacity={e}><Tracker t={t} step={1} x={0} y={0} /></g>
    <g opacity={rp(t, 0.1, 0.3) * (1 - rp(t, b.trap + 0.4, 0.4))}><Pill x={960} y={460} s="technique one" size={40} bg={GOLD} /></g>
    <Thumb t={t} x={760} y={540} w={400} h={170} rows={30} o={0.7 * pit} />
    {dr("M300,740 L700,740 L760,820 L1160,820 L1220,740 L1620,740", pit, PEACH, 4)}
    <g opacity={rp(t, b.trap - 0.1, 0.3)} transform={`translate(1450,600) scale(${slamS(t, b.trap)})`}><Pill x={0} y={0} s="the trap" size={44} bg={PEACH} /></g>
  </Scene>;
};

// ───────── a-d · the same signal fires in three markets: only one fits ─────────
const PX = [400, 960, 1520]; const PY = 250, PW = 460, PH = 330;
const ENV = ["calm trend", "range", "chaos"];
const envPts = (k: number, t: number) => { const R = rng(30 + k); const n = 30; return Array.from({ length: n }, (_, i) => { const u = i / (n - 1); const x = PX[k] - PW / 2 + 20 + u * (PW - 40);
  const y = k === 0 ? PY + PH - 60 - u * 200 + 10 * Math.sin(i * 0.8 + t * 1.5) : k === 1 ? PY + PH / 2 + 80 * Math.sin(u * 14 + t * 1.2) : PY + PH / 2 + (R() - 0.5) * 220 + 30 * Math.sin(t * 3 + i);
  return [x, y] as const; }); };
export const Same05: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const pe = [b.same, b.every, b.market]; const fire = rp(t, b.appear - 0.15, 0.4, EZ); const cross = [0, b.kills, b.strategy]; const disc = rp(t, b.disciplined - 0.1, 0.3); const strike = rp(t, b.and, 0.3, EIO);
  return <Scene t={t} seed={503}>
    <Tracker t={t} step={1} />
    {PX.map((x, k) => { const e = rp(t, pe[k] - 0.3, 0.5, EIO); const kp = Math.max(2, Math.round(30 * e)); const pts = envPts(k, t); const bad = k > 0 ? rp(t, cross[k] - 0.1, 0.35, EZ) : 0; const good = k === 0 ? rp(t, b.even, 0.4, EZ) : 0;
      return <g key={k}>
        {dr(`M${x - PW / 2},${PY} L${x + PW / 2},${PY} L${x + PW / 2},${PY + PH} L${x - PW / 2},${PY + PH} Z`, e, good > 0 ? POS : bad > 0 ? PEACH : W(0.4), good > 0 || bad > 0 ? 3 : 2)}
        {k === 1 && <g opacity={e * 0.6}><line x1={x - PW / 2 + 16} x2={x + PW / 2 - 16} y1={PY + PH / 2 - 86} y2={PY + PH / 2 - 86} stroke={W(0.5)} strokeDasharray="6 8" strokeWidth={2} /><line x1={x - PW / 2 + 16} x2={x + PW / 2 - 16} y1={PY + PH / 2 + 86} y2={PY + PH / 2 + 86} stroke={W(0.5)} strokeDasharray="6 8" strokeWidth={2} /></g>}
        <path d={path(pts.slice(0, kp))} fill="none" stroke="#fff" strokeOpacity={1 - 0.5 * bad} strokeWidth={3} strokeLinejoin="round" />
        <g opacity={e}><Lb x={x} y={PY + PH + 50} s={ENV[k]} size={34} c={W(0.85)} /></g>
        {fire > 0 && <g transform={`translate(${x},${PY + PH / 2 - 10 * fire}) scale(${slamS(t, b.appear)})`} opacity={fire * (1 - 0.5 * bad)}><circle r={44} fill="rgba(4,9,13,0.8)" stroke={POS} strokeWidth={3.6} /><ActIcon i={1} x={0} y={0} s={1.1} /></g>}
        {t >= b.appear && t < b.appear + 0.9 && <Rings x={x} y={PY + PH / 2} t={t} at={b.appear} c={POS} R={160} n={2} />}
        <XMark x={x + PW / 2 - 50} y={PY + 50} s={28} e={bad} c={PEACH} sw={7} />
        <Check x={x + PW / 2 - 50} y={PY + 50} e={good} />
        {k > 0 && t >= cross[k] && t < cross[k] + 0.9 && <Rings x={x} y={PY + PH / 2} t={t} at={cross[k]} c={PEACH} R={200} n={2} />}
      </g>; })}
    <g opacity={rp(t, b.x - 0.1, 0.3)} transform={`translate(840,150) scale(${slamS(t, b.x)})`}><Pill x={0} y={0} s="X" size={44} bg={GOLD} /></g>
    <g opacity={rp(t, b.x - 0.1, 0.3)}><Lb x={960} y={164} s="+" size={44} c={W(0.7)} /></g>
    <g opacity={rp(t, b.y - 0.1, 0.3)} transform={`translate(1080,150) scale(${slamS(t, b.y)})`}><Pill x={0} y={0} s="Y" size={44} bg={GOLD} /></g>
    <g opacity={rp(t, b.y, 0.3)}><Flow pts={[[960, 190], [960, 230]]} t={t} n={3} c={GOLD} r={4} sp={0.8} /></g>
    <g opacity={disc} transform={`translate(840,790) scale(${slamS(t, b.disciplined)})`}><Pill x={0} y={0} s="disciplined" size={40} /><Strike x0={-170} y0={0} x1={170} y1={0} e={strike} c={PEACH} sw={7} /></g>
    <g opacity={rp(t, b.wrong - 0.1, 0.3)} transform={`translate(1170,790) scale(${slamS(t, b.wrong)})`}><Pill x={0} y={0} s="and wrong" size={40} bg={PEACH} /></g>
    <g opacity={rp(t, b.even - 0.1, 0.3) * (1 - disc * strike)}><Lb x={400} y={210} s="fits" size={30} c={POS} /></g>
  </Scene>;
};

// ───────── e-i · ten regimes ring ─────────
const REG = ["Up · calm", "Up · normal", "Up · volatile", "Down · calm", "Down · normal", "Down · volatile", "Range · quiet", "Range · volatile", "Chaos", "Transition"];
const RCOL = [POS, POS, POS, PEACH, PEACH, PEACH, TEAL, TEAL, LILAC, GOLD];
const CX = 960, CY = 470, RX = 600, RY = 300;
const nodeAt = (k: number) => { const a = (-90 + 36 * k) * Math.PI / 180; return [CX + Math.cos(a) * RX, CY + Math.sin(a) * RY] as const; };
export const Ring05: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const n10 = count(t, b.ten - 0.6, 0.6, 10); const e = rp(t, 0.05, 0.8, EIO);
  return <Scene t={t} seed={504}>
    <Tracker t={t} step={1} />
    <ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="none" stroke={W(0.18)} strokeWidth={1.6} strokeDasharray="4 10" strokeDashoffset={-t * 10} opacity={e} />
    <TickRing x={CX} y={CY} r={150} t={t} n={60} major={6} c={W(0.5)} o={0.5} e={e} spin={6} />
    <path d={path(Array.from({ length: 40 }, (_, i) => [CX - 130 + i * 6.7, CY + 70 + 22 * Math.sin(i * 0.5 - t * 2.4) + 10 * Math.sin(i * 1.3)] as const))} fill="none" stroke="#fff" strokeOpacity={0.35 * rp(t, b.sort - 0.2, 0.5) * (1 - rp(t, b.ten - 0.8, 0.4))} strokeWidth={2.4} />
    <g opacity={rp(t, b.ten - 0.7, 0.3)} transform={`translate(${CX},${CY + 40}) scale(${slamS(t, b.ten)})`}><Big x={0} y={0} s={`${Math.round(n10)}`} size={150} c="#fff" /></g>
    <g opacity={rp(t, b.regimes - 0.1, 0.3)}><Lb x={CX} y={CY + 110} s="regimes" size={34} c={W(0.8)} /></g>
    {t >= b.ten && <Burst x={CX} y={CY} t={t} at={b.ten} c="#fff" r0={175} R={200} n={3} />}
    <g opacity={rp(t, 0.1, 0.3) * (1 - rp(t, b.ten, 0.4))}><Pill x={CX} y={CY - 210} s="his first move" size={36} bg={GOLD} /></g>
    {REG.map((s, k) => { const at = b[`n${k}`]; const ke = rp(t, at - 0.2, 0.35, EZ); const [x, y] = nodeAt(k); const lit = 0.75 + 0.25 * Math.sin(t * 3 + k);
      return <g key={k}>
        {ke > 0 && <><line x1={CX + (x - CX) * 0.27} y1={CY + (y - CY) * 0.52} x2={lerp(CX + (x - CX) * 0.27, x, ke)} y2={lerp(CY + (y - CY) * 0.52, y, ke)} stroke={RCOL[k]} strokeOpacity={0.4} strokeWidth={2} strokeDasharray="6 6" />
          <Flow pts={[[CX + (x - CX) * 0.27, CY + (y - CY) * 0.52], [x, y]]} t={t + k * 0.13} n={2} c={RCOL[k]} r={3.4} sp={0.5} o={ke} /></>}
        <circle cx={x} cy={y} r={10} fill={ke > 0 ? RCOL[k] : "none"} stroke={W(0.4)} strokeWidth={1.6} opacity={ke > 0 ? lit : 0.6 * e} />
        {ke > 0 && <g opacity={c01(ke * 2)} transform={`translate(${x},${y}) scale(${slamS(t, at)})`}><Pill x={0} y={0} s={s} size={30} bg={RCOL[k]} /></g>}
        {t >= at && <Burst x={x} y={y} t={t} at={at} c={RCOL[k]} r0={150} R={60} />}
      </g>; })}
  </Scene>;
};

// ───────── j · five sensors ─────────
const DX = [260, 610, 960, 1310, 1660], DYc = 400, DR = 115;
const SENS = ["MA", "ADX", "ATR", "RSI", "Bollinger"]; const SUB = ["direction", "strength", "volatility", "momentum", "bands"];
const SCOL = [GOLD, POS, PEACH, TEAL, LILAC];
const sensorIcon = (i: number, t: number, c: string, e: number) => {
  const wv = (amp: number, ph: number, n = 18, w = 150) => path(Array.from({ length: n }, (_, j) => [-w / 2 + j * (w / (n - 1)), amp * Math.sin(j * 0.7 + ph - t * 2)] as const));
  switch (i) {
    case 0: return <g>{dr(wv(24, 0), e, "#fff", 2.6)}{dr(wv(10, 0.6), e, c, 3.4, { strokeDasharray: "8 6" })}</g>;
    case 1: { const a = Math.PI * (1.2 + 0.6 * (0.5 + 0.5 * Math.sin(t * 1.3))); return <g>{dr("M-70,30 A70,70 0 0 1 70,30", e, "#fff", 2.6)}<line x1={0} y1={30} x2={Math.cos(a) * 60} y2={30 + Math.sin(a) * 60} stroke={c} strokeWidth={4} strokeLinecap="round" opacity={e} /><circle cx={0} cy={30} r={6} fill={c} opacity={e} /></g>; }
    case 2: { const h = 40 + 20 * Math.sin(t * 2); return <g opacity={e}>{[-40, 0, 40].map((x, j) => <rect key={j} x={x - 10} y={-h / 2 - j * 6} width={20} height={h + j * 12} rx={3} fill="none" stroke="#fff" strokeWidth={2.4} />)}<line x1={64} x2={64} y1={-h / 2 - 24} y2={h / 2 + 24} stroke={c} strokeWidth={3.4} /><line x1={56} x2={72} y1={-h / 2 - 24} y2={-h / 2 - 24} stroke={c} strokeWidth={3.4} /><line x1={56} x2={72} y1={h / 2 + 24} y2={h / 2 + 24} stroke={c} strokeWidth={3.4} /></g>; }
    case 3: return <g opacity={e}><line x1={-75} x2={75} y1={-28} y2={-28} stroke={c} strokeWidth={2} strokeDasharray="5 6" /><line x1={-75} x2={75} y1={28} y2={28} stroke={c} strokeWidth={2} strokeDasharray="5 6" />{dr(wv(40, 1.4), 1, "#fff", 2.6)}</g>;
    default: return <g>{dr(wv(14, 0.3), e, "#fff", 2.6)}{dr(path(Array.from({ length: 18 }, (_, j) => [-75 + j * 8.8, -36 + 14 * Math.sin(j * 0.7 + 0.3 - t * 2)] as const)), e, c, 2.6)}{dr(path(Array.from({ length: 18 }, (_, j) => [-75 + j * 8.8, 36 + 14 * Math.sin(j * 0.7 + 0.3 - t * 2)] as const)), e, c, 2.6)}</g>;
  }
};
export const Sensors05: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const n5 = count(t, 0.05, Math.max(0.2, b.five - 0.05), 5); const nameAt = [b.moving, b.adx, b.atr, b.rsi, b.bollinger]; const subAt = [b.direction, b.strength, b.volatility, b.momentum, b.bands];
  const mk = path(Array.from({ length: 60 }, (_, j) => [120 + j * 28, 760 + 26 * Math.sin(j * 0.45 - t * 1.6) + 12 * Math.sin(j * 1.3)] as const));
  return <Scene t={t} seed={505}>
    <Tracker t={t} step={1} />
    <g opacity={rp(t, 0, 0.2)} transform={`translate(860,150) scale(${slamS(t, b.five)})`}><Big x={0} y={0} s={`${Math.round(n5)}`} size={120} c="#fff" /></g>
    <g opacity={rp(t, b.sensors - 0.1, 0.3)}><Lb x={930} y={130} s="sensors" size={44} c={W(0.85)} a="start" /></g>
    {t >= b.five && <Burst x={860} y={110} t={t} at={b.five} c="#fff" r0={80} R={120} />}
    <path d={mk} fill="none" stroke="#fff" strokeOpacity={0.4} strokeWidth={2.4} />
    {DX.map((x, i) => { const e = rp(t, 0.1 + i * 0.12, 0.5, EIO); const on = rp(t, nameAt[i] - 0.15, 0.35, EZ); const col = on > 0 ? SCOL[i] : W(0.4);
      return <g key={i}>
        <circle cx={x} cy={DYc} r={DR} fill="rgba(4,9,13,0.55)" stroke={col} strokeWidth={on > 0 ? 3.4 : 1.8} opacity={e} />
        <TickRing x={x} y={DYc} r={DR + 18} t={t} n={40} major={5} c={on > 0 ? SCOL[i] : W(0.5)} o={0.25 + 0.3 * on} e={e} spin={i % 2 ? -8 : 8} />
        <g transform={`translate(${x},${DYc})`} opacity={0.35 + 0.65 * on}>{sensorIcon(i, t, SCOL[i], Math.max(0.3, on))}</g>
        {on > 0 && <><g opacity={on} transform={`translate(${x},${DYc + DR + 70}) scale(${slamS(t, nameAt[i])})`}><Lb x={0} y={0} s={SENS[i]} size={44} c="#fff" /></g>
          <Flow pts={[[x, 750], [x, DYc + DR + 150]]} t={t} n={2} c={SCOL[i]} r={4} sp={0.7} o={on} /></>}
        <g opacity={rp(t, subAt[i] - 0.15, 0.3)}><Lb x={x} y={DYc + DR + 120} s={SUB[i]} size={30} c={SCOL[i]} /></g>
        {t >= nameAt[i] && <Burst x={x} y={DYc} t={t} at={nameAt[i]} c={SCOL[i]} r0={DR + 10} R={90} />}
      </g>; })}
  </Scene>;
};

// ───────── k · ADX: below 20 sideways, above 25 strong trend ─────────
export const Adx05: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const GX = 700, GY = 640, GR = 320; const ang = (v: number) => Math.PI * (1 + v / 40); const pt = (v: number, r: number) => [GX + Math.cos(ang(v)) * r, GY + Math.sin(ang(v)) * r] as const;
  const arc = (v0: number, v1: number, r: number) => { const a = pt(v0, r), z = pt(v1, r); return `M${a[0]},${a[1]} A${r},${r} 0 0 1 ${z[0]},${z[1]}`; };
  const e = rp(t, 0, 0.6, EIO); const sw = rp(t, b.sideways - 0.4, 0.5, EZ); const st = rp(t, b.strong - 0.4, 0.5, EZ);
  const nv = lerp(lerp(18 + 6 * Math.sin(t * 1.4), 9 + 2 * Math.sin(t * 3), sw), 33 + 2 * Math.sin(t * 3), st); const np = pt(nv, GR - 50);
  const l20 = rp(t, b.twenty - 0.2, 0.3, EZ), l25 = rp(t, b.twentyfive - 0.2, 0.3, EZ);
  const chop = path(Array.from({ length: 22 }, (_, j) => [1300 + j * 22, 420 + 40 * Math.sin(j * 1.7 + t * 2)] as const));
  const trend = path(Array.from({ length: 22 }, (_, j) => [1300 + j * 22, 560 - j * 14 + 12 * Math.sin(j * 1.1 + t * 2)] as const));
  return <Scene t={t} seed={506}>
    <Tracker t={t} step={1} />
    {dr(arc(0, 40, GR), e, W(0.25), 22)}
    {sw > 0 && dr(arc(0, 20, GR), sw, TEAL, 22, { strokeOpacity: 0.7 })}
    {st > 0 && dr(arc(25, 40, GR), st, POS, 22, { strokeOpacity: 0.7 })}
    <TickRing x={GX} y={GY} r={GR + 44} t={t} n={80} major={10} c={W(0.5)} o={0.25} e={e} spin={2} />
    {[[20, l20, b.twenty, TEAL], [25, l25, b.twentyfive, POS]].map(([v, k, at, c], j) => { const a = pt(v as number, GR - 30), z = pt(v as number, GR + 30), lp = pt(v as number, GR + 90);
      return <g key={j} opacity={k as number}><line x1={a[0]} y1={a[1]} x2={z[0]} y2={z[1]} stroke={c as string} strokeWidth={6} strokeLinecap="round" />
        <g transform={`translate(${lp[0]},${lp[1] + 20}) scale(${slamS(t, at as number)})`}><Big x={0} y={0} s={`${v}`} size={72} c={c as string} /></g>
        {t >= (at as number) && <Burst x={lp[0]} y={lp[1] - 6} t={t} at={at as number} c={c as string} r0={60} R={90} />}</g>; })}
    <line x1={GX} y1={GY} x2={np[0]} y2={np[1]} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={e} /><circle cx={GX} cy={GY} r={16} fill="#fff" opacity={e} />
    <g opacity={rp(t, 0.05, 0.3)} transform={`translate(${GX},${GY + 80}) scale(${slamS(t, 0.05)})`}><Pill x={0} y={0} s="ADX" size={48} bg={POS} /></g>
    <g opacity={sw}><Pill x={330} y={790} s="sideways < 20" size={36} bg={TEAL} /></g>
    <g opacity={st}><Pill x={1080} y={790} s="strong trend > 25" size={36} bg={POS} /></g>
    {/* mini market panel */}
    {dr("M1280,300 L1800,300 L1800,640 L1280,640 Z", e, W(0.35), 2)}
    <path d={chop} fill="none" stroke={TEAL} strokeWidth={3} opacity={sw * (1 - st)} />
    <path d={trend} fill="none" stroke={POS} strokeWidth={3.4} opacity={st} />
    <path d={path(Array.from({ length: 22 }, (_, j) => [1300 + j * 22, 470 + 30 * Math.sin(j * 0.9 + t * 1.5)] as const))} fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={2.4} opacity={1 - sw} />
  </Scene>;
};

// ───────── l-o · his confession: it got him nowhere; sorting alone made things worse ─────────
export const Conf05: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const RCx = 560, RCy = 450, rx = 300, ry = 170; const sort = 0.45 * rp(t, 0, 0.6, EIO) + 0.55 * rp(t, b.applied - 0.2, 0.6, EIO); const nw = rp(t, b.nowhere - 0.3, 0.5, EZ); const wo = rp(t, b.worse - 0.3, 0.5, EZ);
  const lit = Math.floor(t * 4) % 10;
  return <Scene t={t} seed={507}>
    <Tracker t={t} step={1} />
    <g opacity={rp(t, b.confession - 0.2, 0.3)} transform={`translate(960,130) scale(${slamS(t, b.confession)})`}><Pill x={0} y={0} s="his confession" size={46} bg={GOLD} /></g>
    {/* the 10-ring sorting a market line */}
    <g opacity={sort * (1 - 0.55 * nw)}>
      <ellipse cx={RCx} cy={RCy} rx={rx} ry={ry} fill="none" stroke={W(0.3)} strokeWidth={1.6} strokeDasharray="4 8" strokeDashoffset={-t * 12} />
      {Array.from({ length: 10 }, (_, k) => { const a = (-90 + 36 * k) * Math.PI / 180; return <circle key={k} cx={RCx + Math.cos(a) * rx} cy={RCy + Math.sin(a) * ry} r={k === lit ? 14 : 9} fill={k === lit ? RCOL[k] : "none"} stroke={RCOL[k]} strokeWidth={2.4} />; })}
      <path d={path(Array.from({ length: 50 }, (_, j) => [RCx - 260 + j * 10.6, RCy + 30 * Math.sin(j * 0.4 - t * 2) + 14 * Math.sin(j * 1.4)] as const))} fill="none" stroke="#fff" strokeWidth={2.6} />
      {(() => { const a = (-90 + 36 * lit) * Math.PI / 180; return <line x1={RCx} y1={RCy} x2={RCx + Math.cos(a) * rx} y2={RCy + Math.sin(a) * ry} stroke={RCOL[lit]} strokeWidth={2} strokeDasharray="5 6" />; })()}
    </g>
    <g opacity={rp(t, b.years - 0.1, 0.3)}><Pill x={RCx} y={700} s="years ago" size={36} /></g>
    {/* nowhere: an arrow that loops back to its start, a dim clock and a dim coin */}
    <g opacity={nw}>
      {dr("M1180,470 C1300,300 1560,300 1560,450 C1560,600 1300,600 1220,500", nw, PEACH, 4, { strokeOpacity: 0.7 })}
      {nw >= 1 && <Arrow x0={1250} y0={530} x1={1214} y1={492} e={1} c={PEACH} sw={4} head={16} o={0.7} />}
      <g transform="translate(1660,300)" opacity={0.55}><circle r={50} fill="none" stroke={W(0.6)} strokeWidth={3} /><line x1={0} y1={0} x2={Math.cos(t * 4) * 36} y2={Math.sin(t * 4) * 36} stroke={W(0.8)} strokeWidth={3} strokeLinecap="round" /><line x1={0} y1={0} x2={0} y2={-26} stroke={W(0.8)} strokeWidth={4} strokeLinecap="round" /></g>
      <g opacity={0.45}><Coin x={1680} y={560} r={48} t={t} c={GOLD} dash /></g>
      <circle cx={1180 + 6 * Math.sin(t * 3)} cy={470} r={11} fill={PEACH} />
    </g>
    {t >= b.nowhere && t < b.nowhere + 1 && <Rings x={1370} y={450} t={t} at={b.nowhere} c={PEACH} R={260} n={2} />}
    <g opacity={rp(t, b.nowhere - 0.1, 0.3) * (1 - wo)}><Pill x={1370} y={700} s="no progress" size={40} bg={PEACH} /></g>
    <g opacity={wo} transform={`translate(1370,700) scale(${slamS(t, b.worse)})`}><Pill x={0} y={0} s="sorting alone: worse" size={38} bg={PEACH} /></g>
    {wo > 0 && <Arrow x0={1000} y0={300} x1={1000} y1={300 + 260 * wo} e={1} c={PEACH} sw={5} head={18} o={0.85} />}
  </Scene>;
};

// ───────── p · continuous market vs manageable states ─────────
export const Cont05: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const c1 = rp(t, b.continuous - 0.5, 0.8, EIO); const c2 = rp(t, b.manageable - 0.5, 0.8, EIO);
  const smooth = path(Array.from({ length: 60 }, (_, j) => [180 + j * 11, 520 - 150 * Math.sin(j * 0.09) - 40 * Math.sin(j * 0.23 + t * 0.8)] as const));
  const stairs = (() => { let d = ""; for (let k = 0; k < 8; k++) { const x = 1100 + k * 85, y = 650 - k * 50; d += `${k ? "L" : "M"}${x},${y} L${x + 85},${y} `; } return d; })();
  return <Scene t={t} seed={508}>
    <Tracker t={t} step={1} />
    {dr(smooth, c1, "#fff", 4)}
    {dr(stairs, c2, GOLD, 4)}
    {Array.from({ length: 8 }, (_, k) => <circle key={k} cx={1142 + k * 85} cy={650 - k * 50} r={7} fill={GOLD} opacity={rp(t, b.manageable - 0.2 + k * 0.07, 0.3)} />)}
    <g opacity={rp(t, b.continuous - 0.1, 0.3)} transform={`translate(500,760) scale(${slamS(t, b.continuous)})`}><Pill x={0} y={0} s="continuous" size={44} /></g>
    <g opacity={rp(t, b.manageable - 0.1, 0.3)} transform={`translate(1440,760) scale(${slamS(t, b.manageable)})`}><Pill x={0} y={0} s="manageable states" size={44} bg={GOLD} /></g>
    <Arrow x0={880} y0={450} x1={1060} y1={450} e={rp(t, b.ai - 0.2, 0.5, EIO)} c={W(0.7)} sw={4} />
    <Bot x={970} y={300} s={0.7} t={t} e={rp(t, b.ai - 0.3, 0.6, EIO)} c={W(0.85)} />
    <g opacity={rp(t, b.continuous, 1)}><Flow pts={[[180, 520], [500, 400], [830, 470]]} t={t} n={5} c="#fff" r={4} sp={0.3} /></g>
  </Scene>;
};

// ───────── q-s · state encoding: trend + volatility + momentum → one number 0…99 → state 37 = row 37 ─────────
export const Enc05: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const NX = 960, NY = 420; const sq = rp(t, b.squeeze - 0.2, 0.6, EIO); const one = rp(t, b.one - 0.2, 0.6, EZ);
  const n37 = count(t, b.thirtyseven - 0.6, 0.6, 37); const has = t >= b.thirtyseven - 0.6; const SX0 = 560, SX1 = 1360, SY = 680; const mx = lerp(SX0, SX1, n37 / 99);
  const row = rp(t, b.row - 0.2, 0.4, EZ); const RY = 160 + 36 * 6 + 3;
  return <Scene t={t} seed={509}>
    <Tracker t={t} step={1} />
    <g opacity={rp(t, b.fix - 0.1, 0.3)} transform={`translate(960,130) scale(${slamS(t, b.fix)})`}><Pill x={0} y={0} s="his fix" size={44} bg={POS} /></g>
    {[["trend", b.trend, GOLD, 0], ["volatility", b.volatility, PEACH, 2], ["momentum", b.momentum, TEAL, 4]].map(([lab, at, c, ph], i) =>
      <g key={i} transform={`translate(${lerp(0, 40, sq)},${(1 - sq) * 0 + (i - 1) * -30 * sq})`}><Slider x={100} y={300 + i * 120} w={250} t={t} lab={lab as string} e={rp(t, (at as number) - 0.2, 0.5, EZ)} ph={ph as number} c={c as string} size={34} /></g>)}
    {sq > 0 && [0, 1, 2].map((i) => { const y0 = 300 + i * 120 + (i - 1) * -30 * sq; const d = `M640,${y0} C760,${y0} 760,${NY} ${NX - 120},${NY}`;
      return <g key={i}>{dr(d, sq, W(0.5), 2.4, { strokeDasharray: "8 8" })}<Flow pts={[[640, y0], [760, (y0 + NY) / 2], [NX - 120, NY]]} t={t + i * 0.2} n={3} c={[GOLD, PEACH, TEAL][i]} r={4.5} sp={0.6} o={sq} /></g>; })}
    <g opacity={one}><circle cx={NX} cy={NY} r={110} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={3.4} /><TickRing x={NX} y={NY} r={130} t={t} n={100} major={10} c={W(0.5)} o={0.5} spin={6} /></g>
    {!has && one > 0 && <Lb x={NX} y={NY + 30} s="?" size={90} c={W(0.6)} />}
    <g opacity={rp(t, b.number - 0.1, 0.3) * (1 - rp(t, b.state - 0.4, 0.3))}><Lb x={NX} y={NY + 170} s="one number" size={34} c={W(0.85)} /></g>
    {has && <g transform={`translate(${NX},${NY + 40}) scale(${slamS(t, b.thirtyseven)})`}><Big x={0} y={0} s={`${Math.round(n37)}`} size={130} c={GOLD} /></g>}
    {t >= b.thirtyseven && <Burst x={NX} y={NY} t={t} at={b.thirtyseven} c={GOLD} r0={140} R={180} n={3} />}
    <g opacity={rp(t, b.state - 0.1, 0.3)}><Lb x={NX} y={NY + 170} s="state" size={36} c={GOLD} /></g>
    {/* scale 0 … 99 */}
    {dr(`M${SX0},${SY} L${SX1},${SY}`, rp(t, b.zero - 0.4, 0.8, EIO), W(0.5), 3)}
    {Array.from({ length: 11 }, (_, k) => <line key={k} x1={SX0 + k * 80} x2={SX0 + k * 80} y1={SY - 10} y2={SY + 10} stroke={W(0.4)} strokeWidth={2} opacity={rp(t, b.zero - 0.2 + k * 0.05, 0.3)} />)}
    <g opacity={rp(t, b.zero - 0.1, 0.3)} transform={`translate(${SX0},${SY + 70}) scale(${slamS(t, b.zero)})`}><Big x={0} y={0} s="0" size={56} c="#fff" /></g>
    <g opacity={rp(t, b.ninetynine - 0.1, 0.3)} transform={`translate(${SX1},${SY + 70}) scale(${slamS(t, b.ninetynine)})`}><Big x={0} y={0} s="99" size={56} c="#fff" /></g>
    {has && <g><line x1={mx} x2={mx} y1={SY - 30} y2={SY + 14} stroke={GOLD} strokeWidth={5} strokeLinecap="round" /><circle cx={mx} cy={SY} r={10} fill={GOLD} /></g>}
    {has && <line x1={NX} y1={NY + 120} x2={mx} y2={SY - 34} stroke={GOLD} strokeOpacity={0.4} strokeWidth={2} strokeDasharray="5 6" />}
    {/* row 37 of the table */}
    <QTable t={t} x={1480} y={160} w={300} h={600} rows={100} e={rp(t, 0.1, 1.0, EIO)} o={0.55 + 0.45 * rp(t, b.one, 0.5)} headers={false} hl={row > 0 ? 36 : -1} hlE={row * (0.75 + 0.25 * Math.sin(t * 3))} />
    <g opacity={row} transform={`translate(1630,130) scale(${slamS(t, b.row)})`}><Lb x={0} y={0} s="row 37" size={40} c={GOLD} /></g>
    {row > 0 && <g opacity={row}>{dr(`M${NX + 130},${NY} C${NX + 300},${NY} 1300,${RY} 1470,${RY}`, row, GOLD, 2.6, { strokeDasharray: "8 8" })}<Flow pts={[[NX + 130, NY], [1300, (NY + RY) / 2], [1470, RY]]} t={t} n={4} c={GOLD} r={4} sp={0.6} /></g>}
    {t >= b.row && t < b.row + 1 && <Rings x={1630} y={RY} t={t} at={b.row} c={GOLD} R={200} n={2} />}
    <g opacity={rp(t, b.encoding - 0.15, 0.3)} transform={`translate(960,830) scale(${slamS(t, b.encoding)})`}><Pill x={0} y={0} s="state encoding" size={44} bg={GOLD} /></g>
  </Scene>;
};

// ───────── t · the formula is not shown: a dashed EMPTY slot ─────────
export const Slot05: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const e = rp(t, 0, 0.6, EIO); const blink = Math.sin(t * 6) > 0 ? 1 : 0.15; const inv = rp(t, b.invent - 0.1, 0.35, EIO);
  return <Scene t={t} seed={510}>
    <Tracker t={t} step={1} />
    <g transform="translate(260,420)"><circle r={90} fill="rgba(4,9,13,0.7)" stroke={GOLD} strokeWidth={3} /><TickRing x={0} y={0} r={108} t={t} n={60} major={10} c={GOLD} o={0.4} spin={6} /><Big x={0} y={34} s="37" size={96} c={GOLD} /><Lb x={0} y={150} s="state" size={32} c={GOLD} /></g>
    <Arrow x0={380} y0={420} x1={560} y1={420} e={e} c={W(0.5)} sw={3} dash="6 8" />
    <rect x={600} y={320} width={720} height={200} rx={20} fill="rgba(255,255,255,0.03)" stroke={W(0.7)} strokeWidth={3} strokeDasharray="16 12" strokeDashoffset={-t * 22} opacity={e} />
    <line x1={960} x2={960} y1={370} y2={470} stroke="#fff" strokeWidth={4} opacity={blink * e} />
    <g opacity={rp(t, b.show - 0.15, 0.3)} transform={`translate(960,620) scale(${slamS(t, b.show)})`}><Pill x={0} y={0} s="formula not shown" size={44} /></g>
    <g transform="translate(1560,420) rotate(-35)" opacity={rp(t, b.formula - 0.2, 0.4)}><rect x={-120} y={-18} width={200} height={36} rx={6} fill="none" stroke={W(0.8)} strokeWidth={3} /><path d="M80,-18 L130,0 L80,18" fill="none" stroke={W(0.8)} strokeWidth={3} strokeLinejoin="round" /></g>
    <Strike x0={1450} y0={520} x1={1670} y1={320} e={inv} c={PEACH} sw={8} />
    <g opacity={inv} transform={`translate(1560,620) scale(${slamS(t, b.invent)})`}><Pill x={0} y={0} s="not invented" size={40} bg={PEACH} /></g>
    <Thumb t={t} x={760} y={700} w={400} h={110} rows={14} o={0.5} />
  </Scene>;
};

// ───────── u · next problem: what counts as good? ─────────
export const Hook05: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const e = rp(t, 0, 0.6, EIO); const tilt = 6 * Math.sin(t * 1.8);
  return <Scene t={t} seed={511}>
    <Tracker t={t} step={1} />
    <Thumb t={t} x={200} y={250} w={320} h={480} rows={40} o={0.75} />
    <g transform={`translate(860,460) rotate(${tilt})`} opacity={e}>
      <line x1={-220} x2={220} y1={0} y2={0} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      <g transform="translate(-200,0)"><line x1={0} x2={0} y1={0} y2={70} stroke={W(0.6)} strokeWidth={2} /><circle cy={110} r={40} fill="rgba(4,9,13,0.8)" stroke={POS} strokeWidth={3.4} /><path d="M-15,110 L-4,121 L16,99" fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>
      <g transform="translate(200,0)"><line x1={0} x2={0} y1={0} y2={70} stroke={W(0.6)} strokeWidth={2} /><circle cy={110} r={40} fill="rgba(4,9,13,0.8)" stroke={PEACH} strokeWidth={3.4} /><path d="M-13,97 L13,123 M13,97 L-13,123" stroke={PEACH} strokeWidth={5} strokeLinecap="round" /></g>
    </g>
    <path d="M860,470 L820,640 L900,640 Z" fill="none" stroke={W(0.6)} strokeWidth={3} opacity={e} />
    <QMark t={t} fs={false} at={Math.max(0.05, b.counts - 0.4)} x={1450} y={420} size={300} />
    <g opacity={rp(t, b.counts - 0.2, 0.3)} transform={`translate(1100,800) scale(${slamS(t, b.counts)})`}><Pill x={0} y={0} s="what counts as good?" size={44} /></g>
    {t >= b.good && <Rings x={1450} y={420} t={t} at={b.good} c={PEACH} R={340} n={3} />}
  </Scene>;
};
void display; void ActIcon;
