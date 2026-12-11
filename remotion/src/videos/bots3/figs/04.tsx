// BOTS v3 · 04_champion — Rung 2: the champion. Neutral gold crown until `live`; coral crash only at `live`. ONLY data.ts numbers:
// bt 2025 +$38,988 vs twin $1,483 · 2026 −$3,335 vs twin +$2,093 · Nasdaq +22% · average +$5,726 vs champion −$3,335 · 37,000,000 bots · Dec 2025 · 0 unseen months.
import React from "react";
import { LogoAt } from "../../gpt2/media";
import { Rings, Rays } from "../../orb2/figs/01";
import { Strike, shake } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, Glow, path, count, Swarm, Crown, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, POS, NEG, C, display } from "../../bots/motifs";
import { QMark } from "../../bots/story";
import { REAL } from "../data";
import { BLUE, usd, slamS, Scene, Ambient } from "./03";

const CH = REAL.champ;
const B4 = 640, S4 = 0.009; // px per $ — one scale for every bar of the champion chart

// ───────── crown ─────────
export const Crowned: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const v = count(t, b.cnt, b.land - b.cnt, REAL.bots); const fly = rp(t, b.one, 0.6, EIO); const cr = rp(t, b.one + 0.2, 0.5, EZ);
  return <Scene t={t} seed={30}>
    <Swarm x={520} y={500} r={320} n={1100} t={t} champ={0} o={lerp(1, 0.6, cr)} e={rp(t, 0, 0.7)} />
    <circle cx={520} cy={500} r={355} fill="none" stroke={GOLD} strokeWidth={2} strokeDasharray="8 10" strokeDashoffset={t * 18} opacity={0.6} />
    {t >= b.one && <><Rings x={520} y={500} t={t} at={b.one} c={GOLD} R={280} n={3} /><Rays x={520} y={500} t={t} at={b.one} c={GOLD} n={18} r0={30} r1={140} /></>}
    <line x1={520} y1={500} x2={lerp(520, 1330, fly)} y2={lerp(500, 600, fly)} stroke={GOLD} strokeWidth={1.8} strokeDasharray="3 6" opacity={fly} />
    <g opacity={rp(t, b.cnt - 0.1, 0.25)} transform={`translate(1330,260) scale(${slamS(t, b.land)})`}><Big x={0} y={0} s={Math.round(v).toLocaleString("en-US")} size={116} c={t >= b.land ? "#fff" : W(0.85)} /></g>
    <g opacity={rp(t, b.land, 0.3)}><Lb x={1330} y={325} s="bots" size={34} c={W(0.7)} /></g>
    {cr > 0 && <g transform={`translate(1330,640) scale(${0.9 + 0.1 * cr})`}><Crown x={0} y={0} t={t} size={92} e={cr} /></g>}
    {t >= b.one + 0.2 && <Rings x={1330} y={640} t={t} at={b.one + 0.2} c={GOLD} R={280} n={3} />}
    <g opacity={rp(t, b.one, 0.3)}><Pill x={1330} y={850} s="#1 of 37,000,000" size={40} /></g>
    <g opacity={rp(t, b.champ, 0.3)}><Pill x={520} y={130} s="the champion" size={36} bg={GOLD} /></g>
  </Scene>;
};

// ───────── backtest / live bars ─────────
type BM = "bt" | "btt" | "live" | "twin";
export const Back: React.FC<{ t: number; b: Record<string, number>; mode: BM }> = ({ t, b, mode }) => {
  const M = ["bt", "btt", "live", "twin"].indexOf(mode);
  const e1 = M === 0 ? rp(t, b.m, b.land - b.m, EIO) : 1; const v1 = CH.bt2025 * e1;
  const e2 = M === 1 ? rp(t, b.m, b.land - b.m, EIO) : M > 1 ? 1 : 0; const v2 = CH.bt2025Twin * e2;
  const e3 = M === 2 ? rp(t, b.m, b.land - b.m, EIO) : M > 2 ? 1 : 0; const v3 = CH.y2026 * e3;
  const e4 = M === 3 ? rp(t, b.m, b.land - b.m, EIO) : 0; const v4 = CH.y2026Twin * e4;
  const sx = M === 2 ? shake(t, b.m, 18) : 0; const dim = M >= 2 ? 0.55 : 1;
  const flash = M === 2 ? Math.max(0, 1 - (t - 0.05) * 2.2) * 0.16 : 0;
  const bar = (x: number, v: number, col: string, dash: boolean, w = 120) => { const h = Math.max(3, Math.abs(v) * S4); const neg = v < 0; return <g>
    <rect x={x - w / 2} y={neg ? B4 : B4 - h} width={w} height={h} fill={col} fillOpacity={dash ? 0.1 : 0.2} stroke={col} strokeWidth={2.6} strokeDasharray={dash ? "10 7" : undefined} strokeDashoffset={-t * 16} />
    <line x1={x - w / 2} x2={x + w / 2} y1={neg ? B4 + h : B4 - h} y2={neg ? B4 + h : B4 - h} stroke={col} strokeWidth={4} opacity={0.7 + 0.3 * Math.sin(t * 5)} />
    {[0, 1, 2].map((j) => { const u = (t * 0.7 + j / 3) % 1; return h > 24 ? <circle key={j} cx={x - 30 + j * 30} cy={neg ? B4 + u * h : B4 - u * h} r={3} fill={col} opacity={0.65 * Math.sin(u * Math.PI)} /> : null; })}</g>; };
  return <Scene t={t} seed={31}>
    <rect x={0} y={0} width={1920} height={1080} fill={NEG} opacity={flash} />
    <g transform={`translate(${sx},0)`}>
      <line x1={140} x2={1500} y1={B4} y2={B4} stroke={W(0.55)} strokeWidth={1.6} />
      <Lb x={120} y={B4 + 10} s="$0" size={28} c={W(0.65)} a="end" />
      {Array.from({ length: 8 }, (_, i) => { const u = (t * 0.1 + i / 8) % 1; return <circle key={i} cx={140 + u * 1360} cy={B4} r={3} fill={GOLD} opacity={0.6 * Math.sin(u * Math.PI)} />; })}
      <g opacity={rp(t, 0, 0.4)}><Lb x={570} y={150} s="2025 backtest" size={36} c={GOLD} /></g>
      {M >= 2 && <g opacity={rp(t, 0.1, 0.4)}><Lb x={1230} y={150} s="2026 · nine unseen months" size={36} c="#fff" /></g>}
      <g opacity={dim}>
        {e1 > 0 && <g>{bar(470, v1, GOLD, false)}<g transform={`translate(470,${B4 - v1 * S4 - 30}) scale(${slamS(t, M === 0 ? b.land : -9)})`}><Big x={0} y={0} s={usd(v1, true)} size={84} c={GOLD} /></g></g>}
        {e2 > 0 && <g>{bar(670, v2, BLUE, true)}<g transform={`translate(670,${B4 - Math.max(3, v2 * S4) - 26}) scale(${slamS(t, M === 1 ? b.land : -9)})`}><Big x={0} y={0} s={usd(v2)} size={56} c={BLUE} /></g></g>}
      </g>
      {M >= 2 && <g>
        <rect x={1070} y={B4 - 120} width={120} height={240} rx={4} fill="none" stroke={W(0.35)} strokeWidth={1.8} strokeDasharray="8 8" opacity={1 - e3} />
        {e3 > 0 && <g>{bar(1130, v3, NEG, false)}<g transform={`translate(1130,${B4 + Math.max(3, Math.abs(v3) * S4) + 100}) scale(${slamS(t, M === 2 ? b.land : -9)})`}><Big x={0} y={0} s={usd(v3)} size={96} c={NEG} /></g></g>}
        {e4 > 0 && <g>{bar(1330, v4, BLUE, true)}<g transform={`translate(1330,${B4 - Math.max(3, v4 * S4) - 26}) scale(${slamS(t, b.land)})`}><Big x={0} y={0} s={usd(v4, true)} size={56} c={BLUE} /></g></g>}
        {e4 > 0 && <Lb x={1330} y={B4 + 56} s="twin" size={30} c={BLUE} />}
      </g>}
      {M < 2 && <Lb x={470} y={B4 + 56} s="champion" size={30} c={GOLD} />}
      {M === 1 && <Lb x={670} y={B4 + 56} s="twin" size={30} c={BLUE} />}
      {M >= 2 && <Lb x={470} y={B4 + 56} s="champion" size={30} c={W(0.6)} />}
    </g>
    <g transform="translate(1680,470)"><Crown x={0} y={0} t={t} size={78} e={rp(t, 0, 0.5)} fall={M === 2 ? b.m : M > 2 ? 0 : -1} /></g>
    {M === 2 && t >= b.m && <><Rings x={1130} y={B4} t={t} at={b.m} c={NEG} R={300} n={3} /><Rings x={1680} y={470} t={t} at={b.m} c={NEG} R={200} n={2} /></>}
    {M === 0 && t >= b.land && <Rings x={470} y={B4 - CH.bt2025 * S4} t={t} at={b.land} c={GOLD} R={300} n={3} />}
    {M === 1 && t >= b.land && <Rings x={670} y={B4} t={t} at={b.land} c={BLUE} R={200} n={2} />}
    {M === 3 && t >= b.land && <Rings x={1330} y={B4} t={t} at={b.land} c={BLUE} R={200} n={2} />}
  </Scene>;
};

// ───────── born: generation timeline → Dec 2025, empty ring ─────────
export const Born: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const x0 = 200, x1 = 1380, y = 470; const draw = rp(t, 0.05, b.last - 0.05, EIO); const dot = rp(t, b.born, 0.5, EZ); const z = rp(t, b.zero, 0.5, EZ);
  return <Scene t={t} seed={32}>
    <line x1={x0} x2={lerp(x0, x1, draw)} y1={y} y2={y} stroke="#fff" strokeWidth={3.5} />
    {Array.from({ length: 73 }, (_, i) => { const x = lerp(x0, x1, i / 72); const maj = i % 12 === 0; return <line key={i} x1={x} x2={x} y1={y - (maj ? 30 : 12)} y2={y + (maj ? 30 : 12)} stroke="#fff" strokeWidth={maj ? 3 : 1.5} opacity={x <= lerp(x0, x1, draw) + 1 ? (maj ? 0.9 : 0.45) : 0} />; })}
    {Array.from({ length: 6 }, (_, i) => <Lb key={i} x={lerp(x0, x1, (i * 12) / 72)} y={y + 78} s={String(2020 + i)} size={32} c={W(0.85)} />)}
    {Array.from({ length: 16 }, (_, i) => { const u = (t * 0.25 + i / 16) % 1; return <circle key={i} cx={lerp(x0, x1, u * draw)} cy={y - 70 - 26 * Math.sin(i * 1.9 + t * 2)} r={4} fill={POS} opacity={0.55} />; })}
    <g opacity={dot}><Swarm x={x1} y={y - 160} r={80} n={160} t={t} e={dot} o={0.8} champ={0} /><line x1={x1} x2={x1} y1={y - 80} y2={y - 28} stroke={GOLD} strokeWidth={2} strokeDasharray="3 5" />
      <circle cx={x1} cy={y} r={14 + 3 * Math.sin(t * 4)} fill={GOLD} /><circle cx={x1} cy={y} r={28} fill="none" stroke={GOLD} strokeWidth={2.2} /></g>
    <g opacity={rp(t, b.last, 0.3)}><Pill x={x1} y={y + 150} s="Dec 2025" size={42} bg={GOLD} /></g>
    {t >= b.last && <Rings x={x1} y={y} t={t} at={b.last} c={GOLD} R={200} n={3} />}
    <g opacity={z}><circle cx={1660} cy={y} r={100} fill="none" stroke={C.peach} strokeWidth={3.4} strokeDasharray="14 10" strokeDashoffset={-t * 20} /><circle cx={1660} cy={y} r={70 + 6 * Math.sin(t * 3)} fill="none" stroke={W(0.2)} strokeWidth={1.6} />
      <Big x={1660} y={y + 30} s="0" size={96} c={C.peach} /><Pill x={1660} y={y + 190} s="unseen months" size={36} bg={C.peach} /></g>
    {z > 0.5 && <line x1={x1 + 36} x2={1555} y1={y} y2={y} stroke={C.peach} strokeWidth={2.4} strokeDasharray="4 8" strokeDashoffset={-t * 24} />}
    <g opacity={rp(t, 0.1, 0.3)}><Pill x={760} y={190} s="evolved 2020–2025" size={36} /></g>
  </Scene>;
};

// ───────── résumé ─────────
export const Resume: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const x = 700, y = 140, w = 520, h = 700; const stamp = rp(t, b.list, 0.3, EZ); const wr = rp(t, b.worst, 0.4); const rf = rp(t, b.ref, 0.3); const blink = Math.sin(t * 7) > 0 ? 1 : 0.15;
  return <Scene t={t} seed={33}>
    <rect x={x} y={y} width={w} height={h} rx={26} fill="rgba(4,9,13,0.6)" stroke={W(0.6)} strokeWidth={2.6} />
    <g opacity={rp(t, 0.05, 0.3)}><circle cx={x + 90} cy={y + 90} r={44} fill="none" stroke="#fff" strokeWidth={3} /><line x1={x + 170} x2={x + 400} y1={y + 70} y2={y + 70} stroke="#fff" strokeWidth={5} strokeLinecap="round" /><line x1={x + 170} x2={x + 330} y1={y + 108} y2={y + 108} stroke={W(0.5)} strokeWidth={3} strokeLinecap="round" /></g>
    {Array.from({ length: 6 }, (_, i) => { const e = rp(t, 0.2 + i * 0.16, 0.3, EZ); return <g key={i} opacity={e}><circle cx={x + 60} cy={y + 220 + i * 62} r={7} fill={GOLD} /><line x1={x + 90} x2={x + 90 + (360 - (i % 3) * 70) * e} y1={y + 220 + i * 62} y2={y + 220 + i * 62} stroke={W(0.65)} strokeWidth={4} strokeLinecap="round" /></g>; })}
    <g opacity={wr}><Lb x={x + 50} y={y + 640} s="REFERENCES" size={30} c={W(0.9)} a="start" /></g>
    <g opacity={rf}><line x1={x + 270} x2={x + 470} y1={y + 632} y2={y + 632} stroke={C.peach} strokeWidth={4} strokeDasharray="10 8" strokeDashoffset={-t * 20} opacity={blink} /><line x1={x + 270 + 90 * ((t * 0.7) % 1) * 2} x2={x + 270 + 90 * ((t * 0.7) % 1) * 2} y1={y + 612} y2={y + 652} stroke={C.peach} strokeWidth={3} opacity={blink} /></g>
    <g transform={`translate(${x + w - 40},${y + 20}) scale(${0.6 + 0.4 * stamp}) rotate(-12)`} opacity={stamp}><circle r={70} fill="rgba(4,9,13,0.7)" stroke={GOLD} strokeWidth={4} /><text y={16} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={56}>#1</text></g>
    <g opacity={rp(t, b.best, 0.3)}><Pill x={400} y={420} s="best résumé" size={44} bg={GOLD} /></g>
    <g opacity={wr}><Pill x={1560} y={420} s="worst reference" size={44} bg={C.peach} /></g>
    {t >= b.ref && t < b.ref + 0.8 && <Rings x={x + 370} y={y + 632} t={t} at={b.ref} c={C.peach} R={160} n={2} />}
    {t >= b.list && t < b.list + 0.8 && <Rings x={x + w - 40} y={y + 20} t={t} at={b.list} c={GOLD} R={150} n={2} />}
  </Scene>;
};

// ───────── fan of trial lines, one gold on top ─────────
const FAN_N = 260;
const mkFan = () => { const R = rng(77); const X0 = 240, X1 = 1180, K = 40; return Array.from({ length: FAN_N }, () => { let a = 0; return Array.from({ length: K + 1 }, (_, k) => { a += (R() - 0.5) * 38; return [lerp(X0, X1, k / K), 520 - a] as const; }); }); };
const FAN = mkFan(); const GOLD_I = FAN.reduce((bi, l, i, arr) => (l[l.length - 1][1] < arr[bi][l.length - 1][1] ? i : bi), 0);
export const Fan: React.FC<{ t: number; b: Record<string, number>; breed?: boolean }> = ({ t, b, breed }) => {
  const prog = rp(t, breed ? 0 : 0.05, breed ? 1.6 : 1.8, EIO); const n = breed ? Math.round(lerp(60, FAN_N, rp(t, b.breed, 2.4, EIO))) : 60; const kk = Math.round(40 * prog);
  const cnt = breed ? count(t, b.cnt, b.land - b.cnt, REAL.bots) : 0; const gp = rp(t, breed ? b.brill : b.picked, 0.5, EZ);
  const gl = FAN[GOLD_I]; const tip = gl[kk] ?? gl[40];
  return <Scene t={t} seed={34}>
    <rect x={240} y={200} width={940} height={640} rx={20} fill={TEAL} fillOpacity={0.05} stroke={TEAL} strokeOpacity={0.5} strokeWidth={2} strokeDasharray="8 8" strokeDashoffset={-t * 10} />
    <rect x={1180} y={200} width={560} height={640} rx={20} fill="none" stroke={W(0.25)} strokeWidth={2} strokeDasharray="4 10" />
    <Lb x={710} y={170} s="the data judged" size={34} c={TEAL} /><Lb x={1460} y={170} s="not yet seen" size={34} c={W(0.5)} />
    <text x={1460} y={560} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={200} fontWeight={300} opacity={0.35 + 0.2 * Math.sin(t * 3)}>?</text>
    {FAN.slice(0, n).map((l, i) => i === GOLD_I ? null : <path key={i} d={path(l.slice(0, kk + 1))} fill="none" stroke="#fff" strokeOpacity={breed ? 0.2 : 0.28} strokeWidth={1.2} />)}
    <path d={path(gl.slice(0, kk + 1))} fill="none" stroke={GOLD} strokeWidth={2 + 2.4 * gp} strokeOpacity={0.3 + 0.7 * gp} strokeLinecap="round" />
    <circle cx={tip[0]} cy={tip[1]} r={8 + 6 * gp} fill={GOLD} opacity={0.4 + 0.6 * gp} />
    <circle cx={240} cy={520} r={9} fill="#fff" /><Lb x={240} y={880} s="start" size={28} c={W(0.6)} />
    {!breed && <g opacity={rp(t, b.picked, 0.4)}><path d={`M${tip[0]},${tip[1] - 30} C${tip[0] + 90},${tip[1] - 330} 260,150 255,${500}`} fill="none" stroke={C.peach} strokeWidth={3.4} strokeDasharray="12 9" strokeDashoffset={-t * 26} strokeLinecap="round" />
      <path d="M255,505 l-14,-26 l30,2 z" fill={C.peach} /><Pill x={1060} y={280} s="picked on judged data" size={36} bg={C.peach} /></g>}
    {breed && <g><g opacity={rp(t, b.breed, 0.3)} transform="translate(1460,300)"><Big x={0} y={0} s={Math.round(cnt).toLocaleString("en-US")} size={92} c={t >= b.land ? "#fff" : W(0.85)} /><Lb x={0} y={52} s="bots bred" size={32} c={W(0.7)} /></g>
      <g opacity={gp}><Pill x={1460} y={760} s="one looks brilliant" size={38} bg={GOLD} /></g>
      {gp > 0 && t < b.brill + 1 && <Rays x={tip[0]} y={tip[1]} t={t} at={b.brill} c={GOLD} n={16} r0={20} r1={120} />}</g>}
    {Array.from({ length: 10 }, (_, i) => { const u = (t * 0.2 + i / 10) % 1; return <circle key={i} cx={lerp(240, 1180, u)} cy={520 + 18 * Math.sin(i * 2 + t * 2)} r={3} fill={TEAL} opacity={0.5 * Math.sin(u * Math.PI)} />; })}
  </Scene>;
};

// ───────── both: average wins, champion loses ─────────
export const Both: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const S = 0.012, base = 520; const e1 = rp(t, b.avg, 0.7, EZ), e2 = rp(t, b.champ, 0.7, EZ); const c1 = rp(t, b.t1, 0.3, EZ), c2 = rp(t, b.t2, 0.3, EZ);
  return <Scene t={t} seed={35}>
    <line x1={260} x2={1660} y1={base} y2={base} stroke={W(0.55)} strokeWidth={1.6} /><Lb x={240} y={base + 10} s="$0" size={28} c={W(0.65)} a="end" />
    <g opacity={e1}><rect x={640} y={base - REAL.y2026.avg * S * e1} width={160} height={REAL.y2026.avg * S * e1} fill={POS} fillOpacity={0.2} stroke={POS} strokeWidth={2.8} />
      <g transform={`translate(720,${base - REAL.y2026.avg * S - 150}) scale(${slamS(t, b.avg + 0.5)})`}><Big x={0} y={0} s={usd(REAL.y2026.avg, true)} size={110} c={POS} /></g><Pill x={720} y={base + 100} s="average bot" size={40} /></g>
    <g opacity={e2}><rect x={1120} y={base} width={160} height={Math.abs(CH.y2026) * S * e2} fill={NEG} fillOpacity={0.2} stroke={NEG} strokeWidth={2.8} />
      <g transform={`translate(1200,${base + Math.abs(CH.y2026) * S + 130}) scale(${slamS(t, b.champ + 0.5)})`}><Big x={0} y={0} s={usd(CH.y2026)} size={110} c={NEG} /></g><Pill x={1200} y={base - 150} s="the champion" size={40} bg={NEG} /></g>
    {[[720, c1, POS], [1200, c2, NEG]].map(([x, c, col], i) => <g key={i} transform={`translate(${x},${770}) scale(${c as number})`} opacity={c as number}><circle r={46} fill={col as string} /><path d="M-20,2 L-6,16 L22,-14" fill="none" stroke="#0A0A0A" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></g>)}
    {t >= b.t1 && t < b.t1 + 0.8 && <Rings x={720} y={770} t={t} at={b.t1} c={POS} R={160} n={2} />}{t >= b.t2 && t < b.t2 + 0.8 && <Rings x={1200} y={770} t={t} at={b.t2} c={NEG} R={160} n={2} />}
    <g opacity={rp(t, b.t1, 0.4)}><Pill x={960} y={170} s="both are true" size={46} /></g>
    <line x1={800} x2={1120} y1={base - 40} y2={base - 40} stroke={W(0.5)} strokeWidth={2} strokeDasharray="4 8" strokeDashoffset={-t * 20} opacity={e2} />
  </Scene>;
};

// ───────── CTA ─────────
export const Bridge: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const one = rp(t, 0.05, 0.5, EZ), hun = rp(t, b.hundred, 0.7, EZ), link = rp(t, b.pattern, 1.0, EIO); const cx = 1280, cy = 470, R = 230;
  const pts = Array.from({ length: 100 }, (_, i) => { const a = (i / 100) * Math.PI * 2; return [cx + Math.cos(a) * R, cy + Math.sin(a) * R] as const; });
  return <Scene t={t} seed={36}>
    <g opacity={one}><circle cx={520} cy={cy} r={22 + 3 * Math.sin(t * 4)} fill={GOLD} /><circle cx={520} cy={cy} r={60} fill="none" stroke={GOLD} strokeWidth={2.4} strokeDasharray="6 8" strokeDashoffset={t * 18} /><TickRing x={520} y={cy} r={110} t={t} n={40} major={5} c={GOLD} o={0.5} spin={10} /></g>
    <g opacity={rp(t, b.story - 0.1, 0.3)}><Pill x={520} y={cy + 220} s="a story" size={46} bg={GOLD} /></g>
    <g opacity={rp(t, 0.2, 0.3)}><Lb x={520} y={cy - 170} s="1" size={64} c={W(0.9)} w={300} /></g>
    <g opacity={hun}>{pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={6} fill={POS} opacity={(0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i * 0.4))) * c01(hun * 1.5 - (i / 100) * 0.5)} />)}</g>
    <g opacity={link}>{pts.map((p, i) => { const q = pts[(i + 7) % 100]; return <line key={i} x1={p[0]} y1={p[1]} x2={lerp(p[0], q[0], link)} y2={lerp(p[1], q[1], link)} stroke={POS} strokeOpacity={0.22} strokeWidth={1.2} />; })}</g>
    <g opacity={hun}><Lb x={cx} y={cy + 30} s="100" size={110} c="#fff" w={300} /></g>
    <g opacity={rp(t, b.pattern, 0.3)}><Pill x={cx} y={cy + 330} s="a pattern" size={46} bg={POS} /></g>
    {t >= b.pattern && <Rings x={cx} y={cy} t={t} at={b.pattern} c={POS} R={320} n={3} />}
  </Scene>;
};
export const Agent: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const cx = 960, cy = 470; const lg = rp(t, b.logo, 0.6, EZ); const st = rp(t, b.star, 0.4, EZ); const sk = rp(t, b.one, 0.3, EIO);
  return <><Scene t={t} seed={37}>
    <g opacity={lg}>{Array.from({ length: 100 }, (_, i) => { const a = (i / 100) * Math.PI * 2 + t * 0.2; const r = 260 + 8 * Math.sin(i + t * 2); return <circle key={i} cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r} r={4.5} fill={POS} opacity={0.35 + 0.35 * Math.sin(t * 2 + i)} />; })}</g>
    <TickRing x={cx} y={cy} r={310} t={t} n={100} major={10} c={W(0.5)} o={0.3 * lg} spin={5} />
    
    {t >= b.logo && <Rings x={cx} y={cy} t={t} at={b.logo} c={C.peach} R={330} n={3} />}
    <g opacity={rp(t, b.agent, 0.3)}><Pill x={cx} y={150} s="the agent" size={44} /></g>
    <g opacity={rp(t, b.founded, 0.3)}><Pill x={cx} y={cy + 380} s="the company I founded" size={36} bg="rgba(255,255,255,0.88)" /></g>
    <g opacity={st} transform={`translate(380,${cy})`}><path d="M0,-60 L17,-20 L60,-18 L26,10 L38,52 L0,28 L-38,52 L-26,10 L-60,-18 L-17,-20 Z" fill="none" stroke={GOLD} strokeWidth={4} strokeLinejoin="round" /><circle r={7} fill={GOLD} /></g>
    <Strike x0={310} y0={cy + 70} x1={450} y1={cy - 70} e={sk} sw={8} />
    <g opacity={sk}><Pill x={380} y={cy + 140} s="not one star" size={36} bg={NEG} /></g>
  </Scene><LogoAt slug="openhedge" t={t} at={b.logo} x={cx - 180} y={cy + 50} h={100} /></>;
};
export const Funds: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const R = rng(51); const e = rp(t, 0.1, 0.8, EZ); const fil = rp(t, b.filter, 0.5, EZ);
  const dots = Array.from({ length: 100 }, (_, i) => ({ gx: 250 + (i % 10) * 46, gy: 330 + Math.floor(i / 10) * 46, keep: R() < 0.09, ph: R() }));
  return <Scene t={t} seed={38}>
    <g opacity={e}>{dots.map((d, i) => { const go = rp(t, b.reads + 0.2 + (i % 10) * 0.035 + Math.floor(i / 10) * 0.04, 0.9, EIO); const x = lerp(d.gx, 960, go), y = lerp(d.gy, 470, go * (d.keep ? 0.9 : 1)); const out = d.keep ? rp(t, b.filter, 0.9, EIO) : 0;
      const dead = !d.keep ? fil : 0; return <circle key={i} cx={lerp(x, 1500 + (i % 5) * 36, out)} cy={lerp(y, 400 + Math.floor(d.ph * 6) * 50, out)} r={5.5} fill={d.keep && out > 0.5 ? POS : "#fff"} opacity={(0.8 - 0.75 * dead * go) * (go > 0.98 || out > 0 ? 1 : 0.9)} />; })}</g>
    <path d="M820,330 L1100,330 L1030,500 L1030,620 L890,620 L890,500 Z" fill="rgba(4,9,13,0.4)" stroke={C.peach} strokeWidth={3} opacity={rp(t, b.reads, 0.4)} strokeDasharray="14 8" strokeDashoffset={-t * 14} />
    <g opacity={rp(t, b.reads, 0.3)}><Pill x={400} y={215} s="top 100 hedge funds" size={38} /></g>
    <g opacity={rp(t, b.reads + 0.3, 0.3)}><Lb x={400} y={850} s="reads their trades" size={32} c={W(0.8)} /></g>
    <g opacity={fil}><Pill x={960} y={215} s="filters" size={42} bg={C.peach} /></g><g opacity={fil}><Lb x={1640} y={300} s="what's left" size={32} c={POS} /></g>
    {t >= b.filter && <Rings x={960} y={470} t={t} at={b.filter} c={C.peach} R={260} n={3} />}
  </Scene>;
};
export const Asym: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const e = rp(t, b.takes, 1.8, EIO); const ox = 420, oy = 640; const N = 60; const pts = Array.from({ length: N + 1 }, (_, i) => { const u = i / N, x = ox + u * 1100; const k = Math.max(0, u - 0.4) / 0.6; const y = oy - (u < 0.4 ? 18 * (0.4 - u) / 0.4 * -1 + 0 : 0) - 520 * Math.pow(k, 2.2); return [x, u < 0.4 ? oy + 70 * (0.4 - u) / 0.4 * 0.35 : y] as const; });
  const k = Math.max(1, Math.round(N * e)); const tip = pts[k];
  return <Scene t={t} seed={39}>
    <line x1={300} x2={1700} y1={oy} y2={oy} stroke={W(0.45)} strokeWidth={1.6} /><line x1={ox + 440} x2={ox + 440} y1={200} y2={800} stroke={W(0.2)} strokeWidth={1.6} strokeDasharray="4 8" />
    <Glow d={path(pts.slice(0, k + 1))} c={POS} sw={4} e={1} />
    <circle cx={tip[0]} cy={tip[1]} r={10} fill={POS} /><Rings x={tip[0]} y={tip[1]} t={t} at={b.takes + 1.7} c={POS} R={120} n={2} />
    {Array.from({ length: 8 }, (_, i) => { const u = (t * 0.25 + i / 8) % 1; const j = Math.min(k, Math.round(u * N)); return <circle key={i} cx={pts[j][0]} cy={pts[j][1]} r={4} fill="#fff" opacity={0.6 * Math.sin(u * Math.PI)} />; })}
    <g opacity={rp(t, b.takes + 0.3, 0.3)}><Pill x={ox + 120} y={oy + 150} s="small loss" size={38} bg={NEG} /></g>
    <g opacity={rp(t, b.asym, 0.3)}><Pill x={1480} y={250} s="big win" size={38} bg={POS} /></g>
    <g opacity={rp(t, b.asym - 0.2, 0.3)}><Pill x={960} y={140} s="most asymmetric" size={46} /></g>
  </Scene>;
};
export const NoSay: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const e = rp(t, 0.05, 0.6, EZ), a = rp(t, b.agent, 0.5, EZ), n = rp(t, b.nothing, 0.4, EZ);
  return <Scene t={t} seed={40}>
    <g opacity={e}><circle cx={560} cy={470} r={230} fill="none" stroke={W(0.7)} strokeWidth={3} /><Swarm x={560} y={470} r={180} n={400} t={t} o={0.8} /><Pill x={560} y={780} s="experiment" size={46} /></g>
    <g opacity={a}><circle cx={1360} cy={470} r={230} fill="none" stroke={C.peach} strokeWidth={3} /><TickRing x={1360} y={470} r={170} t={t} n={60} major={6} c={C.peach} o={0.7} spin={12} /><circle cx={1360} cy={470} r={22 + 3 * Math.sin(t * 3)} fill={C.peach} /><Pill x={1360} y={780} s="agent" size={46} bg={C.peach} /></g>
    <g opacity={n}><line x1={805} x2={1125} y1={470} y2={470} stroke={W(0.6)} strokeWidth={3} strokeDasharray="8 14" strokeDashoffset={-t * 26} /><circle cx={965} cy={470} r={44} fill="rgba(4,9,13,0.8)" stroke={NEG} strokeWidth={4} /><line x1={942} y1={492} x2={988} y2={448} stroke={NEG} strokeWidth={6} strokeLinecap="round" />
      <Pill x={965} y={330} s="no link" size={46} bg={NEG} /></g>
    {t >= b.nothing && <Rings x={965} y={470} t={t} at={b.nothing} c={NEG} R={150} n={2} />}
  </Scene>;
};
export const BackHook: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const e = rp(t, 0, 0.7, EZ), g = rp(t, b.group, 0.4, EZ), q = rp(t, b.lucky, 0.3);
  return <Scene t={t} seed={41}>
    <Swarm x={620} y={470} r={320} n={1000} t={t} e={e} species={[{ c: POS, share: g * 0.6 }]} />
    <circle cx={620} cy={470} r={365} fill="none" stroke={POS} strokeWidth={2.6} strokeDasharray="10 9" strokeDashoffset={t * 20} opacity={g} />
    <g opacity={rp(t, b.group - 0.1, 0.3)}><Pill x={620} y={130} s="the group" size={44} /></g>
    <g opacity={q} transform="translate(1380,440)"><QMark t={t} at={b.lucky} x={0} y={0} size={230} fs={false} /></g>
    <g opacity={q}><Pill x={1380} y={720} s="lucky?" size={52} bg={C.peach} /></g>
    {Array.from({ length: 5 }, (_, i) => { const f = Math.cos(t * 3 + i * 1.3); return <g key={i} opacity={rp(t, b.lucky - 0.3, 0.4)} transform={`translate(${1130 + i * 62},860)`}><ellipse rx={24 * Math.abs(f) + 3} ry={24} fill="none" stroke={f > 0 ? GOLD : W(0.7)} strokeWidth={3} /></g>; })}
  </Scene>;
};
export { Ambient, Svg, Rays, shake };
