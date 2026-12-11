// TN2 · 05_ways — Rung 3: one box, three trades. Numbers only: 1/2/3 (spoken), 8x, 3x. Geometry otherwise.
import React from "react";
import { Scene, PBox, Lb, Big, Pill, W, path, count, QMark } from "../kit";
import { rp, lerp, c01, EZ, EIO, GOLD } from "../../gpt2/hooks";
import { C, display, POS } from "../../../style/tokens";
import { Rings } from "../../orb2/figs/01";
import { Strike } from "../../exits1/figs/01";
import { slamS } from "../../bots3/figs/03";
import { Badge, Arrow, Candle, XMark, Flow, chop, PEACH } from "./03";

type B = Record<string, number>;
const Blk: React.FC<{ x: number; y: number; c: string; e?: number; s?: number }> = ({ x, y, c, e = 1, s = 56 }) =>
  <g opacity={c01(e * 3)} transform={`translate(${x},${y + (1 - c01(e)) * -30})`}><rect width={s} height={s} rx={8} fill={c} fillOpacity={0.22} stroke={c} strokeWidth={3.2} /></g>;

// ───────── t1: range trade ─────────
export const T1: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const x = 900, y = 330, w = 640, h = 240; const buy = rp(t, b.bottom, 0.4, EZ), tg = rp(t, b.top, 0.4, EZ); const mv = rp(t, b.top - 0.2, 0.9, EIO);
  return <Scene t={t} seed={101}>
    <PBox t={t} x={x} y={y} w={w} h={h} dir="up" at={0.3} pushLen={420} />
    <Badge x={200} y={200} n="1" t={t} at={0.05} />
    {[y, y + h].map((yy, i) => <line key={i} x1={x - 40} x2={x + w + 40} y1={yy} y2={yy} stroke={i ? POS : "#fff"} strokeOpacity={0.7 * (i ? buy : tg)} strokeWidth={3} strokeDasharray="4 8" strokeDashoffset={-t * 18} />)}
    <g opacity={buy}><Arrow x0={x + 180} y0={y + h + 90} x1={x + 180} y1={y + h + 14} e={buy} c={POS} sw={7} head={24} /></g>
    <g opacity={tg} transform={`translate(${x + w - 160},${y})`}><circle r={26} fill="none" stroke="#fff" strokeWidth={3.4} /><circle r={11} fill="#fff" /><circle r={38 + 4 * Math.sin(t * 4)} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={2} /></g>
    <g opacity={buy * (1 - 0.0)}><Blk x={x + 150 + mv * (w - 310)} y={y + h - 28 - mv * (h - 56)} c={POS} /></g>
    <g opacity={rp(t, b.rt, 0.3)}><Pill x={x + w / 2} y={y - 70} s="range trade" size={46} bg={POS} /></g>
    <g opacity={rp(t, b.nopart, 0.3)}><Pill x={x + w / 2} y={y + h + 150} s="no partials" size={44} bg={PEACH} /></g>
    {t >= b.bottom && t < b.bottom + 0.8 && <Rings x={x + 180} y={y + h} t={t} at={b.bottom} c={POS} R={170} n={2} />}{t >= b.top && t < b.top + 0.8 && <Rings x={x + w - 160} y={y} t={t} at={b.top} c="#fff" R={170} n={2} />}
    <Flow pts={[[x + 150, y + h], [x + w - 160, y]]} t={t} n={4} c={POS} o={buy} />
  </Scene>;
};

// ───────── t2: breakout — first candle faded and crossed ─────────
export const T2: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const x = 560, y = 420, w = 560, h = 220; const out = rp(t, b.brk, 0.8, EIO); const fk = rp(t, b.first, 0.5, EZ); const mid = [0, 1, 2].map((i) => rp(t, b.fake + i * 0.25, 0.3, EZ));
  return <Scene t={t} seed={102}>
    <PBox t={t} x={x} y={y} w={w} h={h} dir="up" at={0.1} pushLen={340} />
    <Badge x={200} y={200} n="2" t={t} at={0.05} />
    <line x1={x + w - 30} x2={x + w + 200} y1={y + 30} y2={lerp(y + 30, y - 90, out)} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={out} />
    <Candle x={x + w + 150} open={y - 20} close={y - 150} hi={y - 190} lo={y + 10} col="#fff" e={rp(t, b.candle, 0.4, EZ)} o={1 - 0.6 * fk} dash={fk > 0.5} />
    <XMark x={x + w + 150} y={y - 90} s={40} e={fk} />
    {mid.map((e, i) => <g key={i}><Candle x={x + w + 330 + i * 90} open={y - 30 - i * 14} close={y - 120 - i * 20} hi={y - 160 - i * 20} lo={y - 10} col="#fff" e={e} o={0.35} dash /><XMark x={x + w + 330 + i * 90} y={y - 85 - i * 17} s={24} e={e} sw={5} /></g>)}
    <g opacity={rp(t, b.brk - 0.1, 0.3)}><Pill x={x + w / 2} y={y + h + 130} s="breakout" size={48} /></g>
    <g opacity={rp(t, b.fake, 0.3)}><Pill x={x + w + 330} y={y - 260} s="fake?" size={46} bg={PEACH} /></g>
    <g opacity={rp(t, b.wont, 0.3)}><Pill x={x + w + 150} y={y + 120} s="he won't buy" size={36} bg="rgba(255,255,255,0.9)" /></g>
    {t >= b.first && t < b.first + 0.8 && <Rings x={x + w + 150} y={y - 90} t={t} at={b.first} c={PEACH} R={160} n={2} />}
  </Scene>;
};

// ───────── conf: three gold steps ─────────
export const Conf: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const x = 480, y = 420, w = 560, h = 220; const EY = y; const g = (a: number) => rp(t, a, 0.4, EZ);
  return <Scene t={t} seed={103}>
    <rect x={x} y={y} width={w} height={h} rx={10} fill={POS} fillOpacity={0.06} stroke={POS} strokeWidth={2.6} strokeDasharray="12 9" strokeDashoffset={-t * 16} />
    <path d={path(chop(x, y, w, h, t, 11))} fill="none" stroke={W(0.55)} strokeWidth={2.4} strokeLinejoin="round" />
    <line x1={x + w} x2={1700} y1={EY} y2={EY} stroke={GOLD} strokeWidth={2.4} strokeDasharray="6 8" strokeDashoffset={-t * 14} opacity={g(b.closes1 - 0.4)} />
    <Candle x={1180} open={EY + 60} close={EY - 90} hi={EY - 120} lo={EY + 90} col="#fff" e={g(b.closes1 - 0.3)} />
    <Badge x={1180} y={EY - 190} n="1" t={t} at={b.closes1 + 0.1} r={34} />
    <path d={`M1180,${EY - 90} C1230,${EY - 90} 1250,${EY - 20} 1290,${EY - 8}`} fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="8 8" strokeDashoffset={-t * 20} opacity={g(b.comes)} />
    <Candle x={1300} open={EY - 70} close={EY - 8} hi={EY - 92} lo={EY + 6} col="#fff" e={g(b.comes)} />
    <Badge x={1300} y={EY + 100} n="2" t={t} at={b.test} r={34} />
    {t >= b.test && t < b.test + 0.8 && <Rings x={1300} y={EY} t={t} at={b.test} c={GOLD} R={150} n={2} />}
    <Candle x={1420} open={EY - 10} close={EY - 160} hi={EY - 190} lo={EY + 4} col="#fff" e={g(b.next)} />
    <Badge x={1420} y={EY - 260} n="3" t={t} at={b.beyond} r={34} />
    {t >= b.beyond && <Rings x={1420} y={EY - 160} t={t} at={b.beyond} c={GOLD} R={170} n={2} />}
    <g opacity={g(b.closes1)}><Pill x={1180} y={EY + 190} s="closes outside" size={34} /></g>
    <g opacity={g(b.test)}><Pill x={1400} y={EY + 170} s="tests the edge" size={34} /></g>
    <g opacity={g(b.beyond)}><Pill x={1500} y={EY - 330} s="closes beyond" size={34} bg={GOLD} /></g>
    <Flow pts={[[x, y + h], [x + w, y + 30], [1180, EY - 90]]} t={t} n={5} c={GOLD} o={0.8} />
  </Scene>;
};

// ───────── fake breakout (t3 → back → stop share one geometry) ─────────
const FX = 720, FY = 380, FW = 640, FH = 220, LOW = 700;
export const Fake: React.FC<{ t: number; b: B; stage: 0 | 1 | 2 }> = ({ t, b, stage }) => {
  const inside = chop(FX, FY, FW, FH, 0, 9);
  const dnE = stage === 0 ? rp(t, b.breaks, 0.9, EIO) : 1; const reE = stage === 1 ? rp(t, b.back, 0.8, EIO) : stage > 1 ? 1 : 0;
  const dn = [[FX + 300, FY + FH - 20], [FX + 380, FY + FH + 90], [FX + 440, LOW], [FX + 480, LOW - 10]] as const; const re = [[FX + 480, LOW - 10], [FX + 540, FY + FH + 30], [FX + 600, FY + FH - 40]] as const;
  const pt = (a: readonly (readonly [number, number])[], e: number) => { const n = Math.max(2, Math.round(a.length * 6 * e)); const r = Array.from({ length: n }, (_, i) => { const u = Math.min(1, i / (a.length * 6 - 1)) * (a.length - 1); const k = Math.min(a.length - 2, Math.floor(u)); return [lerp(a[k][0], a[k + 1][0], u - k), lerp(a[k][1], a[k + 1][1], u - k)] as const; }); return r; };
  const arrows = [FX + 300, FX + 380, FX + 460]; const fail = stage === 0 ? rp(t, b.fail, 0.5) : 1;
  const buy = stage === 1 ? rp(t, b.buys, 0.4, EZ) : stage > 1 ? 1 : 0; const sp = stage === 2 ? rp(t, b.stop, 0.5, EIO) : 0; const br = stage === 2 ? rp(t, b.low, 0.5, EZ) : 0; const SY = LOW + 40;
  return <Scene t={t} seed={104 + stage}>
    <Badge x={200} y={200} n="3" t={t} at={0.05} r={40} /><g opacity={rp(t, b.fav, 0.3)} transform="translate(310,200)"><path d="M0,-34 L10,-11 L35,-10 L16,6 L22,31 L0,17 L-22,31 L-16,6 L-35,-10 L-10,-11 Z" fill="none" stroke={GOLD} strokeWidth={3.4} strokeLinejoin="round" /></g>
    <rect x={FX} y={FY} width={FW} height={FH} rx={10} fill={POS} fillOpacity={0.06} stroke={POS} strokeWidth={2.6} strokeDasharray="12 9" strokeDashoffset={-t * 16} />
    <path d={path(inside)} fill="none" stroke={W(0.55)} strokeWidth={2.4} strokeLinejoin="round" />
    <path d={path(pt(dn, dnE))} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
    {stage === 0 && dnE > 0.9 && arrows.map((ax, i) => { const e = rp(t, b.sellers + i * 0.2, 0.4); return <g key={i} opacity={e * (1 - 0.7 * fail)}><Arrow x0={ax} y0={FY + FH - 10} x1={ax + (i - 1) * 6} y1={FY + FH + 40 + 16 * Math.sin(t * 5 + i) + 30 * fail * 0} e={1} c={PEACH} sw={2.4} head={10} /></g>; })}
    {stage === 0 && <XMark x={FX + 380} y={LOW - 60} s={30} e={fail} />}
    <circle cx={FX + 440} cy={LOW} r={9} fill={GOLD} opacity={dnE > 0.9 ? 1 : 0} />
    {reE > 0 && <path d={path(pt(re, reE))} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />}
    {buy > 0 && <g transform={`translate(${FX + 560},${FY + FH}) scale(${0.6 + 0.4 * buy})`} opacity={buy}><circle r={24} fill="rgba(4,9,13,0.8)" stroke={POS} strokeWidth={3.6} /><path d="M0,10 V-10 M-9,-2 L0,-11 L9,-2" fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /></g>}
    {buy > 0 && <Arrow x0={FX + 560} y0={FY + FH - 30} x1={FX + 600} y1={FY - 120} e={buy} c={POS} sw={6} head={22} />}
    {stage === 1 && t >= b.buys && <Rings x={FX + 560} y={FY + FH} t={t} at={b.buys} c={POS} R={200} n={3} />}
    {sp > 0 && <g><line x1={FX - 40} x2={FX - 40 + (FW + 80) * sp} y1={SY} y2={SY} stroke={PEACH} strokeOpacity={0.16} strokeWidth={20} /><line x1={FX - 40} x2={FX - 40 + (FW + 80) * sp} y1={SY} y2={SY} stroke={PEACH} strokeWidth={8} strokeLinecap="round" /></g>}
    {br > 0 && <g opacity={br}><line x1={FX + FW + 60} x2={FX + FW + 60} y1={FY + FH} y2={SY} stroke={PEACH} strokeWidth={3} /><line x1={FX + FW + 46} x2={FX + FW + 74} y1={FY + FH} y2={FY + FH} stroke={PEACH} strokeWidth={3} /><line x1={FX + FW + 46} x2={FX + FW + 74} y1={SY} y2={SY} stroke={PEACH} strokeWidth={3} /><Lb x={FX + FW + 100} y={FY + FH + 90} s="small risk" size={32} c={PEACH} a="start" /></g>}
    <g opacity={stage === 2 ? rp(t, b.tiny, 0.3) : 0}><Pill x={FX + FW + 220} y={SY + 70} s="tiny stop" size={50} bg={PEACH} /></g>
    {stage === 2 && t >= b.tiny && <Rings x={FX + FW / 2} y={SY} t={t} at={b.tiny} c={PEACH} R={220} n={2} />}
    <g opacity={stage === 0 ? rp(t, b.breaks, 0.3) : 0}><Pill x={FX + FW / 2} y={FY - 70} s="breaks below" size={42} /></g>
    <g opacity={stage === 0 ? rp(t, b.sellers, 0.3) : 0}><Pill x={1540} y={760} s="sellers fail" size={42} bg={PEACH} /></g>
    <g opacity={stage === 1 ? rp(t, b.back, 0.3) : 0}><Pill x={FX + FW / 2} y={FY - 70} s="back inside" size={42} bg={POS} /></g>
    <g opacity={stage === 1 ? rp(t, b.buys, 0.3) : 0}><Pill x={1540} y={FY + FH + 80} s="buys right there" size={40} bg={POS} /></g>
  </Scene>;
};

// ───────── small: 1 risk vs 8 rewards ─────────
export const Small: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const BY = 800; const cnt = count(t, b.pay, Math.max(0.3, b.eight - b.pay), 8); const k = Math.round(cnt);
  const mv = Array.from({ length: 12 }, (_, i) => [180 + i * 22, 560 - i * 30] as const);
  return <Scene t={t} seed={107}>
    <path d={path(mv.slice(0, Math.max(2, Math.round(12 * rp(t, 0.1, 0.8)))))} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
    <PBox t={t} x={440} y={260} w={230} h={90} dir="up" at={0.7} pushLen={200} />
    <g opacity={rp(t, b.small, 0.3)}><Pill x={460} y={450} s="small range" size={40} bg={POS} /></g>
    <line x1={900} x2={1700} y1={BY} y2={BY} stroke={W(0.5)} strokeWidth={1.8} />
    <Blk x={980} y={BY - 56} c={PEACH} e={rp(t, b.pay - 0.6, 0.3)} /><g opacity={rp(t, b.pay - 0.6, 0.3)}><Lb x={1008} y={BY + 44} s="risk" size={30} c={PEACH} /></g>
    {Array.from({ length: 8 }, (_, i) => <Blk key={i} x={1220} y={BY - 56 * (i + 1) - 4 * i} c={POS} e={rp(t, b.pay + (i * Math.max(0.3, b.eight - b.pay)) / 8, 0.2)} />)}
    <g opacity={rp(t, b.pay, 0.3)}><Lb x={1248} y={BY + 44} s="reward" size={30} c={POS} /></g>
    <g transform={`translate(1560,450) scale(${slamS(t, b.eight)})`} opacity={rp(t, b.pay, 0.2)}><Big x={0} y={0} s={`${k}x`} size={150} c={t >= b.eight ? "#fff" : W(0.85)} /></g>
    {t >= b.eight && <Rings x={1250} y={BY - 250} t={t} at={b.eight} c={POS} R={260} n={3} />}
    <Flow pts={[[1008, BY - 60], [1248, BY - 460]]} t={t} n={5} c={POS} o={rp(t, b.pay, 0.4)} />
  </Scene>;
};

// ───────── big: far stop, crossed ─────────
export const Big5: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const x = 240, y = 280, w = 880, h = 380; const SY = 840; const e = rp(t, b.far - 0.2, 0.7, EIO); const nb = rp(t, b.notb, 0.5, EZ);
  return <Scene t={t} seed={108}>
    <PBox t={t} x={x} y={y} w={w} h={h} dir="up" at={0.1} pushLen={240} />
    <g opacity={rp(t, b.big, 0.3)}><Pill x={x + w / 2} y={y - 60} s="big range" size={48} bg={POS} /></g>
    <g opacity={rp(t, b.suit, 0.3)}><Pill x={1500} y={300} s="range trades" size={44} bg={POS} /></g>
    {rp(t, b.suit, 0.3) > 0 && <g transform="translate(1500,400)"><circle r={30} fill={POS} /><path d="M-13,1 L-3,11 L14,-9" fill="none" stroke="#0A0A0A" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>}
    <g opacity={nb}><Arrow x0={1340} y0={600} x1={1480} y1={480} e={1} c="#fff" sw={5} /><Pill x={1500} y={680} s="not breakouts" size={40} bg={PEACH} /></g><Strike x0={1330} y0={640} x1={1500} y1={450} e={nb} c={PEACH} sw={7} />
    <line x1={x - 40} x2={x - 40 + (w + 80) * e} y1={SY} y2={SY} stroke={PEACH} strokeOpacity={0.16} strokeWidth={20} /><line x1={x - 40} x2={x - 40 + (w + 80) * e} y1={SY} y2={SY} stroke={PEACH} strokeWidth={8} strokeLinecap="round" />
    <g opacity={e}><line x1={1180} x2={1180} y1={y + h} y2={SY} stroke={PEACH} strokeWidth={3} strokeDasharray="8 8" /><Lb x={1210} y={y + h + 110} s="far" size={34} c={PEACH} a="start" /></g>
    <Strike x0={x + 240} y0={SY - 70} x1={x + w - 240} y1={SY + 70} e={rp(t, b.far + 0.3, 0.4, EIO)} c={PEACH} sw={8} />
    <g opacity={rp(t, b.far, 0.3)}><Pill x={1560} y={SY + 20} s="stop too far" size={38} bg={PEACH} /></g>
  </Scene>;
};

// ───────── rr: 1 vs 3 ─────────
export const RR: React.FC<{ t: number; b: B; hook?: boolean }> = ({ t, b, hook }) => {
  const BY = 780; const e = rp(t, 0.1, 0.4); const cnt = count(t, Math.max(0.1, b.three - 0.5), 0.5, 3);
  return <Scene t={t} seed={hook ? 111 : 109}>
    <line x1={560} x2={1300} y1={BY} y2={BY} stroke={W(0.5)} strokeWidth={1.8} />
    <Blk x={660} y={BY - 56} c={PEACH} e={e} /><Lb x={688} y={BY + 44} s="risk" size={30} c={PEACH} />
    {[0, 1, 2].map((i) => <Blk key={i} x={1000} y={BY - 60 * (i + 1)} c={POS} e={rp(t, 0.25 + i * 0.2, 0.25)} />)}<Lb x={1028} y={BY + 44} s="reward" size={30} c={POS} />
    {!hook && <><line x1={880} x2={1300} y1={BY - 180 - 6} y2={BY - 186} stroke="#fff" strokeWidth={3} strokeDasharray="10 8" strokeDashoffset={-t * 18} opacity={rp(t, b.least, 0.3)} /><Arrow x0={1250} y0={BY - 190} x1={1250} y1={BY - 300} e={rp(t, b.least + 0.2, 0.5)} c={POS} sw={4} head={16} />
      <g transform={`translate(1560,450) scale(${slamS(t, b.three)})`} opacity={rp(t, b.three - 0.6, 0.2)}><Big x={0} y={0} s={`${Math.round(cnt)}x`} size={170} c={t >= b.three ? "#fff" : W(0.85)} /></g>
      <g opacity={rp(t, b.least - 0.1, 0.3)}><Pill x={960} y={220} s="at least 3x" size={52} bg={GOLD} /></g>
      <g opacity={rp(t, b.always, 0.3)}><Pill x={1560} y={640} s="always" size={40} /></g>
      {t >= b.three && <Rings x={1160} y={BY - 90} t={t} at={b.three} c={POS} R={260} n={3} />}</>}
    {hook && <g transform="translate(1560,450)" opacity={rp(t, b.q, 0.3)}><QMark t={t} at={b.q} x={0} y={0} size={300} fs={false} /></g>}
    {hook && <g opacity={rp(t, b.times, 0.3)}><Pill x={960} y={220} s="three times the risk" size={46} bg={GOLD} /></g>}
    <Flow pts={[[688, BY - 60], [1028, BY - 200]]} t={t} n={4} c={POS} o={e} />
  </Scene>;
};

// ───────── tgt: fair value to fair value ─────────
export const Tgt: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const bx = [[200, 560, 520, 180], [1180, 260, 520, 180]]; const flow = Array.from({ length: 24 }, (_, i) => { const u = i / 23; return [lerp(720, 1180, u), lerp(650, 350, EIO(u))] as const; }); const mv = rp(t, b.go, 1.0, EIO);
  return <Scene t={t} seed={110}>
    {bx.map((r, i) => <g key={i} opacity={rp(t, 0.1 + i * 0.5, 0.4)}><rect x={r[0]} y={r[1]} width={r[2]} height={r[3]} rx={12} fill={POS} fillOpacity={0.07} stroke={POS} strokeWidth={2.6} strokeDasharray="12 9" strokeDashoffset={-t * 16} /><path d={path(chop(r[0], r[1], r[2], r[3], t, 9, i))} fill="none" stroke={W(0.65)} strokeWidth={2.4} strokeLinejoin="round" /></g>)}
    <path d={path(flow)} fill="none" stroke={POS} strokeOpacity={0.25} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={`${mv} 1`} />
    <Arrow x0={flow[0][0]} y0={flow[0][1]} x1={flow[23][0]} y1={flow[23][1]} e={mv} c="#fff" sw={4} />
    <Flow pts={flow} t={t} n={8} c={POS} r={5} sp={0.45} o={mv} />
    <g opacity={rp(t, b.fv1, 0.3)}><Pill x={460} y={800} s="fair value" size={42} /></g><g opacity={rp(t, b.fv2, 0.3)}><Pill x={1440} y={200} s="fair value" size={42} bg={GOLD} /></g>
    <g opacity={rp(t, b.targets, 0.3)}><Pill x={960} y={140} s="targets" size={40} bg={POS} /></g>
    {t >= b.fv2 && <Rings x={1440} y={350} t={t} at={b.fv2} c={GOLD} R={200} n={2} />}
  </Scene>;
};

// ───────── part: three contracts peel off at three levels ─────────
export const Part: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const LX = [[b.edge - 0.4, 640, "edge"], [b.edge + 0.3, 470, "edge"], [b.origin, 220, "origin"]] as const; const x0 = 380, x1 = 1500;
  return <Scene t={t} seed={112}>
    {[640, 470, 220].map((y, i) => <g key={i} opacity={rp(t, 0.1 + i * 0.1, 0.3)}><line x1={x0 - 60} x2={x1 + 60} y1={y} y2={y} stroke={i === 2 ? GOLD : W(0.4)} strokeWidth={2.2} strokeDasharray="6 10" strokeDashoffset={-t * 12} /></g>)}
    <path d={path(chop(x0, 740, x1 - x0, 90, t, 15))} fill="none" stroke={W(0.35)} strokeWidth={2} />
    {[0, 1, 2].map((i) => { const pe = rp(t, LX[i][0], 0.9, EIO); const sy = 780; const tx = 600 + i * 330; const dy = lerp(sy, LX[i][1], pe); const dx = lerp(520 + i * 34, tx, pe); const done = t >= LX[i][0] + 0.9;
      return <g key={i} opacity={rp(t, 0.1, 0.3)}><line x1={520 + i * 34} x2={dx} y1={sy} y2={dy} stroke={i === 2 ? GOLD : POS} strokeOpacity={0.35} strokeWidth={2.4} strokeDasharray="4 6" /><circle cx={dx} cy={dy} r={22} fill={i === 2 ? GOLD : POS} fillOpacity={0.35} stroke={i === 2 ? GOLD : POS} strokeWidth={4} />
        {done && <Rings x={dx} y={dy} t={t} at={LX[i][0] + 0.9} c={i === 2 ? GOLD : POS} R={140} n={2} />}</g>; })}
    <g opacity={rp(t, b.partial, 0.3)}><Pill x={640} y={900 - 40} s="a partial" size={40} bg={POS} /></g>
    <g opacity={rp(t, b.last, 0.3)}><Pill x={1500} y={150} s="the last one runs" size={40} bg={GOLD} /></g>
    <g opacity={rp(t, b.origin - 0.2, 0.3)}><Pill x={1560} y={300} s="origin of the move" size={36} /></g>
    <g opacity={rp(t, b.edge - 0.3, 0.3)}><Pill x={1560} y={560} s="each edge" size={36} bg={POS} /></g>
  </Scene>;
};
void C; void display;
