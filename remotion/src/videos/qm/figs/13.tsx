// QM v1 · 13_close — native figures for the part-2 tease (the CTA figures are imported filter-free from exits1/figs/11).
// No QM monogram in this act (it would share a crossfade with the OpenHedge wordmark). No referral/invite code anywhere.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, dr, Glow, path, TickRing, W, rp, rng, EIO, GOLD } from "../motifs";
import { Check } from "../../exits1/figs/10";
import { dl, seg, NotEq } from "./11";

type P = readonly [number, number];
const ang = (u: number) => -Math.PI / 2 + u * Math.PI * 2;

// ═════════ part2 · the part I didn't test: three setup nodes; the breakout tested (mint), the second one dashed.  b = [didn't]
export const Untested3: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const xs = [560, 960, 1360], y = 450, r = 130; const un = rp(t, b[0] - 0.1, 0.5, EIO);
  const coil = path(Array.from({ length: 60 }, (_, i) => { const u = i / 59; const x = xs[0] - 90 + u * 180;
    const yy = u < 0.35 ? y + 50 - (u / 0.35) * 70 : u < 0.8 ? y - 20 + Math.sin(((u - 0.35) / 0.45) * Math.PI * 5) * 22 * (1 - (u - 0.35) / 0.45 * 0.8) : y - 20 - ((u - 0.8) / 0.2) * 70; return [x, yy] as P; }));
  return <Svg>
    <line x1={xs[0] + r} x2={xs[1] - r} y1={y} y2={y} stroke={W(0.25)} strokeDasharray="3 8" /><line x1={xs[1] + r} x2={xs[2] - r} y1={y} y2={y} stroke={W(0.15)} strokeDasharray="3 8" />
    <g opacity={rp(t, 0, 0.5)}><circle cx={xs[0]} cy={y} r={r} fill="rgba(4,9,13,0.5)" stroke={POS} strokeWidth={2.6} /><Glow d={coil} c={POS} sw={2.4} e={rp(t, 0.1, 0.9, EIO)} />
      <Check e={rp(t, 0.8, 0.4)} x={xs[0] + 92} y={y - 92} r={24} /><Lb x={xs[0]} y={y + r + 56} s="breakout" size={30} c="#fff" /></g>
    <g opacity={rp(t, 0.3, 0.5)}><TickRing x={xs[1]} y={y} r={r} t={t} n={60} major={5} c={un > 0 ? NEG : W(0.5)} spin={5} />
      <circle cx={xs[1]} cy={y} r={r - 18} fill="rgba(4,9,13,0.5)" stroke={un > 0 ? NEG : W(0.5)} strokeWidth={2} strokeDasharray="6 7" />
      <text x={xs[1]} y={y + 40} textAnchor="middle" fill={C.peach} fontFamily={display} fontWeight={300} fontSize={120}>?</text>
      <Pill x={xs[1]} y={y + r + 50} s="untested" bg={NEG} size={32} o={un} /></g>
    <g opacity={0.45 * rp(t, 0.5, 0.5)}><circle cx={xs[2]} cy={y} r={r} fill="none" stroke={W(0.4)} strokeWidth={1.5} strokeDasharray="3 8" /></g>
  </Svg>;
};

// ═════════ p2 · in part two I code it the same way: </> in a ring, a "2" orbit, "same way".  b = [part, same]
export const P2Code: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const e = rp(t, 0.05, 0.6, EIO); const s = rp(t, b[1] - 0.1, 0.6, EIO);
  return <Svg>
    <TickRing x={640} y={450} r={230} t={t} n={90} major={9} c={W(0.45)} e={e} />
    <text x={640} y={505} textAnchor="middle" fill="#fff" fontFamily="JetBrains Mono" fontSize={150} opacity={e}>{"</>"}</text>
    {[1, 2, 3].map((k) => <circle key={k} cx={1300} cy={450} r={110 + k * 50} fill="none" stroke={C.peach} strokeOpacity={0.14 + 0.06 * k} strokeDasharray={k % 2 ? "2 9" : undefined} transform={`rotate(${t * (k % 2 ? 10 : -10)} 1300 450)`} opacity={rp(t, b[0] - 0.1)} />)}
    <Big x={1300} y={545} s="2" size={260} o={rp(t, b[0] - 0.1, 0.5)} />
    <Pill x={1300} y={780} s="Part 2" bg={C.peach} size={36} o={rp(t, b[0])} />
    {dl(Array.from({ length: 41 }, (_, i) => { const u = i / 40; return [880 + u * 270, 450 - Math.sin(u * Math.PI) * 70 - u * 20] as P; }), s, POS, 3, "6 8")}
    <Pill x={640} y={780} s="same way" bg={POS} size={34} o={s} />
  </Svg>;
};

// ═════════ min · one-minute data from the very first trade: a day ring of minute ticks filling from the first one.  b = [first]
export const MinuteRing: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const cx = 960, cy = 480, R = 290, N = 390; const sw = rp(t, 0.1, 2.2, (x) => x); const k = Math.round(N * sw); const f = rp(t, b[0] - 0.1, 0.5, EIO);
  const q = rng(390); let v = 0; const mp = Array.from({ length: 80 }, (_, i) => { v += (q() - 0.5) * 10; return [800 + i * 4, 620 + v * 0.7] as P; });
  return <Svg>
    <circle cx={cx} cy={cy} r={R - 30} fill="none" stroke={W(0.12)} strokeDasharray="2 8" />
    {Array.from({ length: k }, (_, i) => { const a = ang(i / N); const L = i % 30 === 0 ? 26 : 10; return <line key={i} x1={cx + Math.cos(a) * R} y1={cy + Math.sin(a) * R} x2={cx + Math.cos(a) * (R + L)} y2={cy + Math.sin(a) * (R + L)} stroke={i % 30 === 0 ? "#fff" : W(0.5)} strokeWidth={i % 30 === 0 ? 2 : 1} />; })}
    <line x1={cx} y1={cy} x2={cx + Math.cos(ang(sw)) * (R - 40)} y2={cy + Math.sin(ang(sw)) * (R - 40)} stroke={GOLD} strokeWidth={2} />
    <Big x={cx} y={cy + 20} s="1 min" size={110} o={rp(t, 0.1)} />
    {dr(path(mp), rp(t, 0.3, 1.8), W(0.7), 1.8)}
    {f > 0 && <g><circle cx={cx} cy={cy - R} r={11} fill={GOLD} opacity={f} />{[0, 1].map((j) => { const ph = (Math.max(0, t - b[0]) * 0.7 + j / 2) % 1; return <circle key={j} cx={cx} cy={cy - R} r={14 + ph * 50} fill="none" stroke={GOLD} strokeOpacity={0.45 * (1 - ph)} strokeWidth={2} />; })}</g>}
    <Pill x={cx + 260} y={cy - R - 10} s="first trade" bg={GOLD} size={30} o={f} />
  </Svg>;
};

// ═════════ stop · the stop checked before anything else: the coral stop line draws first (1), then the minute candles (2).
//   b = [stop, checked, before]
const CAND = (() => { const q = rng(41); let v = 0; return Array.from({ length: 12 }, () => { v += (q() - 0.4) * 20; const o = 470 - v, c = o - (q() - 0.45) * 50; return { o, c, h: Math.min(o, c) - 10 - q() * 20, l: Math.max(o, c) + 10 + q() * 20 }; }); })();
export const StopFirst: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const sy = 640, x0 = 560, x1 = 1360; const sl = rp(t, b[0] - 0.2, 0.5, EIO); const ck = rp(t, b[1] - 0.1, 0.4); const cd = rp(t, b[2] - 0.1, 1.2, (x) => x);
  return <Svg>
    {dl(seg(x0, sy, x1, sy), sl, NEG, 3.5, "12 9")}
    <Pill x={450} y={sy} s="stop" bg={NEG} size={32} o={sl} />
    <Lb x={x0} y={sy - 30} s="1" size={40} c={NEG} o={sl} />
    <Check e={ck} x={x1 + 70} y={sy} r={30} />
    {CAND.map((k, i) => { const e = Math.max(0, Math.min(1, cd * 12 - i)); if (e <= 0) return null; const x = 640 + i * 58; const up = k.c < k.o;
      return <g key={i} opacity={e}><line x1={x} x2={x} y1={k.h} y2={k.l} stroke={up ? POS : "#fff"} strokeWidth={2} />
        <rect x={x - 12} y={Math.min(k.o, k.c)} width={24} height={Math.max(4, Math.abs(k.o - k.c))} rx={3} fill="rgba(4,9,13,0.6)" stroke={up ? POS : "#fff"} strokeWidth={2} /></g>; })}
    <Lb x={640} y={300} s="2" size={40} c="#fff" o={rp(t, b[2])} />
    <Pill x={960} y={800} s="stop first" size={32} o={ck} />
  </Svg>;
};

// ═════════ promise · past results aren't a promise (copy of orb2 PastCone; the "≠" is drawn, the font renders it poorly).  b = [real]
export const PastCone13: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const xn = 1060, yn = 470; const q = rng(5); let v = 0; const past = Array.from({ length: 90 }, (_, i) => { v += (q() - 0.45) * 12; return [240 + i * 9.1, 640 - i * 1.9 + v] as P; });
  const off = yn - past[89][1]; const Pp = past.map(([x, y]) => [x, y + off] as P); const d = rp(t, 0, 0.8, EIO); const fan = rp(t, 0.5, 0.9, EIO); const real = rp(t, b[0] - 0.2, 0.5);
  return <Svg>
    <line x1={xn} x2={xn} y1={170} y2={820} stroke={W(0.4)} strokeDasharray="4 8" />
    <Lb x={xn} y={860} s="now" size={28} c="#fff" />
    {[1, 2].map((k) => { const top = Array.from({ length: 40 }, (_, i) => [xn + i * 16, yn - k * 70 * Math.sqrt(i / 39) * 3.2 * fan] as P), bot = top.map(([x, y]) => [x, 2 * yn - y] as P);
      return <path key={k} d={`${path(top)} L${bot[39][0]},${bot[39][1]} ${path([...bot].reverse()).replace("M", "L")} Z`} fill={W(0.04 + 0.03 * (2 - k))} stroke={W(0.25)} strokeDasharray="4 8" />; })}
    {Array.from({ length: 9 }, (_, k) => { const r = rng(200 + k); let y = yn; const pts = Array.from({ length: 40 }, (_, i) => { y += (r() - 0.5) * 26; return [xn + i * 16, y] as P; }); return <g key={k} opacity={0.6 * fan}>{dr(path(pts), fan, W(0.5), 2, { strokeDasharray: "5 7" })}</g>; })}
    <path d={path(Pp.slice(0, Math.max(2, Math.round(90 * d))))} fill="none" stroke={POS} strokeWidth={5} strokeLinejoin="round" />
    {real > 0 && Pp.filter((_, i) => i % 6 === 3).map((p, k) => <g key={k} opacity={rp(t, b[0] - 0.2 + k * 0.04, 0.2)}><circle cx={p[0]} cy={p[1]} r={9} fill={k % 3 ? POS : NEG} /></g>)}
    <Lb x={1560} y={yn + 300} s="± σ√t" size={40} c={W(0.7)} o={fan} />
    <g opacity={rp(t, 0.2)}><Pill x={1250} y={170} s="past results" size={32} /><NotEq x={1420} y={168} s={40} c="#fff" /><Pill x={1560} y={170} s="promise" size={32} /></g>
  </Svg>;
};
