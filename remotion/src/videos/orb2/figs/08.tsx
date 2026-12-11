// orb2 · 08_survivor — the hero: plain QQQ, "the accountant" (boring, beige, still alive); then back to the question and the "?" at full size.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, rng, Tag, EIO, GOLD } from "../../gpt2/hooks";
import { Svg, Lb, Hero, W, pth, dr, P2 } from "../../orb/figs/07";
import { STEPS } from "../story";
import { QGlyph, QSplit, Coin, Rings } from "./07";

const Pill = (p: { x: number; y: number; s: string; bg?: string; o?: number; size?: number }) => <Tag {...p} size={p.size ?? 30} />;
const BEIGE = "#D9C3A0";

// ═════════ accountant · boring, beige, still alive: a calm mint line inside a narrow ±σ band; beige lapels frame it like a suit; an ECG beat runs on it.  b = [boring, beige, alive]
const CALM = (() => { const q = rng(404); let w = 0; return Array.from({ length: 241 }, (_, i) => { w = w * 0.88 + (q() - 0.5) * 5; return w; }); })();
export const Accountant: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const x0 = 220, x1 = 1700; const n = CALM.length - 1; const d = rp(t, 0, 1.8, EIO); const band = rp(t, b[0] - 0.1, 0.6, EIO); const lap = rp(t, b[1] - 0.2, 0.8, EIO); const alive = rp(t, b[2] - 0.1, 0.4);
  const beatX = x0 + ((t - b[2]) * 650) % (x1 - x0 + 300);
  const ecg = (x: number) => { if (t < b[2]) return 0; const u = beatX - x; return u < 0 || u > 80 ? 0 : u < 20 ? -u * 3 : u < 40 ? -60 + (u - 20) * 6.5 : u < 60 ? 70 - (u - 40) * 3.5 : 0; };
  const Y = (i: number) => 640 - (i / n) * 230 + CALM[i];
  const pts = CALM.map((_, i) => { const x = x0 + (i / n) * (x1 - x0); return [x, Y(i) + ecg(x)] as P2; }); const shown = pts.slice(0, Math.max(2, Math.round(pts.length * d)));
  const up = CALM.map((_, i) => [x0 + (i / n) * (x1 - x0), 640 - (i / n) * 230 - 34] as P2), dn = CALM.map((_, i) => [x0 + (i / n) * (x1 - x0), 640 - (i / n) * 230 + 34] as P2);
  const head = shown[shown.length - 1];
  // the suit: three nested beige chevrons (lapel stitching) converge below the line; two buttons
  const V = (k: number) => `M${960 - 600 + k * 80},130 L960,${780 - k * 90} L${960 + 600 - k * 80},130`;
  return <Svg>
    <g opacity={lap}>
      {[0, 1, 2].map((k) => <path key={k} d={V(k)} fill="none" stroke={BEIGE} strokeOpacity={1 - k * 0.3} strokeWidth={k ? 2 : 4} pathLength={1} strokeDasharray={`${lap} 1`} strokeLinejoin="round" />)}
      <path d={`${V(0)} L${960 + 600},130 Z`} fill={BEIGE} fillOpacity={0.05} />
      {[0, 1].map((k) => <circle key={k} cx={960} cy={812 + k * 40} r={9} fill="none" stroke={BEIGE} strokeWidth={3} />)}
    </g>
    <g opacity={band}>
      <path d={`${pth(up)} L${dn[n][0]},${dn[n][1]} ${pth([...dn].reverse()).replace("M", "L")} Z`} fill={POS} fillOpacity={0.07} />
      <path d={pth(up)} fill="none" stroke={POS} strokeOpacity={0.5} strokeDasharray="6 8" strokeWidth={2} /><path d={pth(dn)} fill="none" stroke={POS} strokeOpacity={0.5} strokeDasharray="6 8" strokeWidth={2} />
      <Lb x={x1 + 20} y={up[n][1] + 8} s="+σ" a="start" size={30} c={POS} /><Lb x={x1 + 20} y={dn[n][1] + 8} s="−σ" a="start" size={30} c={POS} />
    </g>
    <path d={pth(shown)} fill="none" stroke={POS} strokeOpacity={0.25} strokeWidth={14} strokeLinejoin="round" />
    <path d={pth(shown)} fill="none" stroke={POS} strokeWidth={5} strokeLinejoin="round" />
    <circle cx={head[0]} cy={head[1]} r={12} fill={POS} />
    {alive > 0 && <circle cx={head[0]} cy={head[1]} r={12 + 60 * ((t * 1.2) % 1)} fill="none" stroke={POS} strokeWidth={2.5} opacity={(1 - ((t * 1.2) % 1)) * alive} />}
    <Pill x={430} y={800} s="boring" o={band} /><Pill x={1180} y={830} s="beige" bg={BEIGE} o={lap} /><Pill x={1500} y={800} s="still alive" bg={POS} o={alive} />
    <Pill x={960} y={80} s="QQQ" o={rp(t, 0.2)} />
  </Svg>;
};

/** y23 · 2023: −9 % on one ring (the v1 two-ring figure without the "flat" year). */
export const Y2023: React.FC<{ t: number }> = ({ t }) => {
  const cx = 960, cy = 450, R = 250; const u = rp(t, 0.3, 0.8, EIO); const a1 = -Math.PI / 2 - (9 / 100) * Math.PI * 2 * u;
  return <Svg>
    {Array.from({ length: 100 }, (_, i) => { const a = -Math.PI / 2 + (i / 100) * Math.PI * 2; return <line key={i} x1={cx + Math.cos(a) * (R + 14)} y1={cy + Math.sin(a) * (R + 14)} x2={cx + Math.cos(a) * (R + (i % 10 ? 26 : 42))} y2={cy + Math.sin(a) * (R + (i % 10 ? 26 : 42))} stroke={W(0.35)} strokeWidth={1.4} />; })}
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.12)} strokeWidth={12} />
    {u > 0 && <path d={`M${cx},${cy - R} A${R},${R} 0 0 0 ${cx + Math.cos(a1) * R},${cy + Math.sin(a1) * R}`} fill="none" stroke={NEG} strokeWidth={26} strokeLinecap="round" />}
    <Hero x={cx} y={cy - 10} s="2023" size={100} c={C.peach} />
    <Hero x={cx} y={cy + 110} s="−9%" size={96} c={NEG} o={u} />
  </Svg>;
};

// ═════════ back · rewind to the opening question: the 5-attack arc is traced backwards by a comet; at its start the "?" reappears.  b = [question]
export const Rewind: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const N = STEPS.length, x0 = 420, x1 = 1660; const P = (u: number): P2 => [lerp(x0, x1, u), 600 - Math.sin(u * Math.PI) * 190];
  const back = 1 - rp(t, 0.1, Math.max(0.8, b - 0.2), EIO); const arc = Array.from({ length: 81 }, (_, k) => P(k / 80));
  const head = P(back); const qe = rp(t, b, 0.5); const spin = -t * 260;
  return <Svg>
    <path d={pth(arc)} fill="none" stroke={W(0.2)} strokeWidth={2} strokeDasharray="4 10" />
    <path d={pth(arc.filter((_, k) => k / 80 <= back + 1e-6))} fill="none" stroke={C.peach} strokeWidth={4} strokeLinecap="round" />
    {STEPS.map((s, i) => { const u = i / (N - 1); const [x, y] = P(u); const lit = u <= back + 0.001;
      return <g key={s} transform={`translate(${x},${y})`}><circle r={40} fill="rgba(4,9,13,0.55)" stroke={lit ? C.peach : W(0.3)} strokeWidth={lit ? 3 : 1.5} />
        <text y={12} textAnchor="middle" fill={lit ? "#fff" : W(0.4)} fontFamily={display} fontSize={32} fontWeight={300}>{i + 1}</text></g>; })}
    {Array.from({ length: 10 }, (_, k) => { const p = P(c01(back + k * 0.012)); return <circle key={k} cx={p[0]} cy={p[1]} r={12 - k} fill={C.peach} opacity={(1 - k / 10) * (1 - qe)} />; })}
    <circle cx={head[0]} cy={head[1]} r={16} fill="#fff" opacity={1 - qe} />
    <g transform={`translate(960,250) rotate(${spin})`} opacity={0.9 * (1 - qe)}><circle r={70} fill="none" stroke={W(0.4)} strokeWidth={2} strokeDasharray="6 10" />
      <path d="M-40,-50 A64,64 0 1 0 44,-46" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" /><path d="M-40,-50 L-46,-14 M-40,-50 L-6,-44" stroke="#fff" strokeWidth={5} strokeLinecap="round" /></g>
    <QGlyph x={230} y={560} s={1.1 * lerp(1.5, 1, qe)} t={t} o={qe} />
    <Rings x={230} y={480} t={t} at={b} R={260} />
    <Pill x={230} y={760} s="the start" o={qe} />
  </Svg>;
};

// ═════════ q · the question again, faster: same strategy; $6.6M (on "six"), or $18,587 (on "eighteen").  b = [six, eighteen]
export const QuestionAgain: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => <Svg>
  <QSplit t={t} top={b[0] - 0.5} bot={b[1] - 0.5} q={0.1} qs={1.15} />
  <Pill x={960} y={140} s="same strategy" o={rp(t, 0.05)} />
</Svg>;

// ═════════ whyq · the "?" at full size, growing on the riser; two 2¢ coins orbit it; left a line destroyed, right a line barely scratched.  b = [destroy, scratch]
export const QBig: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const g = rp(t, 0, 2.5, EIO); const cx = 960, cy = 600; const ds = rp(t, b[0] - 0.2, 0.6, EIO), sc = rp(t, b[1] - 0.2, 0.6, EIO);
  const crash = Array.from({ length: 60 }, (_, k) => { const u = k / 59; const y = 640 - 200 * Math.sin(u * 2.6) * (u < 0.55 ? 1 : 1 - (u - 0.55) * 1.8 * ds) + 300 * ds * c01((u - 0.55) * 2.2) ** 2; return [130 + u * 400, Math.min(860, y)] as P2; });
  const calm = Array.from({ length: 60 }, (_, k) => { const u = k / 59; const nick = 18 * sc * Math.exp(-(((u - 0.55) / 0.04) ** 2)); return [1390 + u * 400, 720 - u * 260 + nick + 6 * Math.sin(k * 1.3)] as P2; });
  return <Svg>
    {Array.from({ length: 5 }, (_, k) => { const e = ((t * 0.55 + k / 5) % 1); return <circle key={k} cx={cx} cy={cy - 120} r={200 + 380 * e} fill="none" stroke={C.peach} strokeOpacity={0.3 * (1 - e) * g} strokeWidth={2} />; })}
    <QGlyph x={cx} y={cy} s={lerp(1.5, 2.5, g)} t={t} />
    {[0, 1].map((k) => { const a = t * 1.4 + k * Math.PI; return <Coin key={k} x={cx + Math.cos(a) * 420} y={cy - 120 + Math.sin(a) * 150} r={44} t={t + k} s="2¢" size={34} col={NEG} o={rp(t, 0.3)} />; })}
    <g opacity={rp(t, b[0] - 0.4)}>{dr(pth(crash), 1, NEG, 5)}<circle cx={crash[59][0]} cy={crash[59][1]} r={10} fill={NEG} /><Pill x={330} y={300} s="destroyed" bg={NEG} o={ds} /></g>
    <g opacity={rp(t, b[1] - 0.4)}>{dr(pth(calm), 1, POS, 5)}<circle cx={calm[59][0]} cy={calm[59][1]} r={10} fill={POS} /><Pill x={1590} y={300} s="scratched" bg={POS} o={sc} /></g>
  </Svg>;
};
