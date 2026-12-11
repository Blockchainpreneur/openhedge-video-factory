// A03 · 03_vault — native 1920×1080 figures.
import React from "react";
import { rng } from "../hooks";
import { Svg, L, Hero, P, poly, W30, W15, W55, gauss, nrm, rp, lerp, c01, fmt, Tag, EIO, smoothPath, POS, NEG, C } from "./A01";
const LILAC = "#C9B8F0", TEAL = "#7FD1D9";
const Hatch = ({ id, c = "rgba(255,255,255,0.22)", s = 14 }: { id: string; c?: string; s?: number }) => <defs><pattern id={id} width={s} height={s} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1={0} y1={0} x2={0} y2={s} stroke={c} strokeWidth={2} /></pattern></defs>;

// 1 · rules / fixed — a hash commitment (Merkle tree) of the protocol, sealed before any training
export const Merkle: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const leaves: [string, string][] = [["2020 – 24", TEAL], ["2025", LILAC], ["2026", C.peach], ["closed min", "#fff"]];
  const ly = 700, my = 500, ry = 300; const LX = (i: number) => 420 + i * 360; const MX = (j: number) => (LX(2 * j) + LX(2 * j + 1)) / 2; const RX = 960;
  const e1 = rp(t, 0.6, 0.7, EIO), e2 = rp(t, 1.4, 0.7, EIO); const seal = rp(t, b, 0.6);
  const edge = (x0: number, y0: number, x1: number, y1: number, e: number, k: string) => <g key={k}><line x1={x0} y1={y0} x2={lerp(x0, x1, e)} y2={lerp(y0, y1, e)} stroke={W55} strokeWidth={2.5} />{e > 0 && e < 1 && <circle cx={lerp(x0, x1, e)} cy={lerp(y0, y1, e)} r={7} fill="#fff" />}</g>;
  const ty = 860; const TX = (x: number) => 360 + x * 1200;
  return <Svg>
    {leaves.map(([s, col], i) => { const e = rp(t, 0.05 + i * 0.12, 0.4); return <g key={s} opacity={e}><rect x={LX(i) - 90} y={ly - 36} width={180} height={72} rx={36} fill="none" stroke={col} strokeWidth={3} /><L x={LX(i)} y={ly + 10} s={s} size={30} c={col} /></g>; })}
    {[0, 1, 2, 3].map((i) => edge(LX(i), ly - 36, MX(i >> 1), my + 30, e1, `a${i}`))}
    {[0, 1].map((j) => <g key={j} opacity={c01(e1 * 3 - 2)}><circle cx={MX(j)} cy={my} r={30} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.5} /><L x={MX(j)} y={my + 10} s={`h${j + 1}`} size={28} c="#fff" /></g>)}
    {[0, 1].map((j) => edge(MX(j), my - 30, RX, ry + 44, e2, `b${j}`))}
    <g opacity={c01(e2 * 3 - 2)}>
      <circle cx={RX} cy={ry} r={44 + 10 * seal} fill={seal > 0.5 ? C.peach : "rgba(4,9,13,0.6)"} stroke="#fff" strokeWidth={3} />
      <L x={RX} y={ry + 11} s="H" size={36} c={seal > 0.5 ? "#0A0A0A" : "#fff"} w={500} />
      <L x={RX + 80} y={ry + 12} s="H(rules)" a="start" size={36} c="#fff" />
      {seal > 0 && <circle cx={RX} cy={ry} r={54 + 60 * seal} fill="none" stroke={C.peach} strokeWidth={2} opacity={1 - seal} />}
    </g>
    <L x={RX} y={170} s="h = H( h₁ ‖ h₂ )" size={40} c="#fff" o={rp(t, 1.8)} />
    <g opacity={rp(t, b - 0.2)}>
      <line x1={TX(0)} x2={TX(1)} y1={ty} y2={ty} stroke={W55} strokeWidth={2} /><path d={`M${TX(1) - 14},${ty - 9} L${TX(1)},${ty} L${TX(1) - 14},${ty + 9}`} fill="none" stroke={W55} strokeWidth={2} />
      <circle cx={TX(0.12)} cy={ty} r={11} fill={C.peach} /><L x={TX(0.12)} y={ty - 24} s="commit" size={28} c={C.peach} />
      <circle cx={TX(0.55)} cy={ty} r={9} fill="#fff" opacity={0.6} /><L x={TX(0.55)} y={ty - 24} s="train" size={28} />
      <L x={TX(1) + 20} y={ty + 10} s="t" a="start" size={32} c="#fff" />
    </g>
  </Svg>;
};

// 2 · learn — gradient descent with momentum on an anisotropic loss surface (2020–24)
const GD = (() => { const pts: [number, number][] = []; let x = -3.0, y = 1.2, vx = 0, vy = 0; for (let i = 0; i < 60; i++) { pts.push([x, y]); const gx = 0.5 * x, gy = 4.2 * y; vx = 0.72 * vx - 0.18 * gx; vy = 0.72 * vy - 0.18 * gy; x += vx; y += vy; } return pts; })();
export const Descent: React.FC<{ t: number }> = ({ t }) => {
  const cx = 760, cy = 470, sx = 130, sy = 110, rot = -0.45; const M = (x: number, y: number) => [cx + (x * Math.cos(rot) - y * Math.sin(rot)) * sx, cy + (x * Math.sin(rot) + y * Math.cos(rot)) * sy] as const;
  const n = Math.max(1, Math.floor(GD.length * rp(t, 0.3, 2.4, EIO))); const loss = (p: [number, number]) => 0.25 * p[0] * p[0] + 2.1 * p[1] * p[1];
  const lx0 = 1330, lx1 = 1760, ly0 = 740, lh = 320; const L0 = loss(GD[0]);
  return <Svg>
    {[0.15, 0.5, 1, 1.8, 2.8, 4, 5.6, 7.4].map((c, i) => <ellipse key={i} cx={cx} cy={cy} rx={Math.sqrt(c / 0.25) * sx} ry={Math.sqrt(c / 2.1) * sy} transform={`rotate(${(rot * 180) / Math.PI} ${cx} ${cy})`} fill="none" stroke={TEAL} strokeOpacity={0.15 + 0.06 * (8 - i)} strokeWidth={1.6} opacity={rp(t, 0.02 * i, 0.5)} />)}
    <path d={poly(GD.slice(0, n).map((p) => M(p[0], p[1])))} fill="none" stroke="#fff" strokeWidth={3} strokeLinejoin="round" />
    {GD.slice(0, n).map((p, i) => <circle key={i} cx={M(p[0], p[1])[0]} cy={M(p[0], p[1])[1]} r={i === n - 1 ? 11 : 4} fill={i === n - 1 ? "#fff" : C.peach} />)}
    <circle cx={cx} cy={cy} r={8} fill="none" stroke={TEAL} strokeWidth={3} /><L x={cx + 18} y={cy + 40} s="θ*" a="start" size={30} c={TEAL} />
    <line x1={lx0} x2={lx1} y1={ly0} y2={ly0} stroke={W55} /><line x1={lx0} x2={lx0} y1={ly0} y2={ly0 - lh} stroke={W55} />
    <path d={poly(GD.slice(0, n).map((p, i) => [lx0 + (i / (GD.length - 1)) * (lx1 - lx0), ly0 - (loss(p) / L0) * lh] as const))} fill="none" stroke={TEAL} strokeWidth={3} />
    <L x={lx0 - 12} y={ly0 - lh + 8} s="L" a="end" size={30} c="#fff" /><L x={lx1} y={ly0 + 40} s="steps" a="end" size={26} />
    <L x={lx0} y={230} s="θ ← θ − η ∇L" a="start" size={40} c="#fff" o={rp(t, 0.3)} />
    <Tag x={lx0 + 130} y={300} s="learn · 2020 – 2024" bg={TEAL} size={30} o={rp(t, 0.1)} />
  </Svg>;
};

// 3 · choose — train vs validation loss over model versions; the 2025 argmin is chosen
export const Choose: React.FC<{ t: number }> = ({ t }) => {
  const X0 = 280, X1 = 1500, Yb = 780, Yt = 230; const X = (u: number) => X0 + u * (X1 - X0); const tr = (u: number) => 0.85 * Math.exp(-2.6 * u) + 0.08; const va = (u: number) => 0.62 * Math.exp(-3.2 * u) + 0.3 * u * u + 0.2; const Y = (v: number) => Yb - v * (Yb - Yt);
  const draw = rp(t, 0.05, 1.0, EIO); const us = Array.from({ length: 101 }, (_, i) => i / 100).filter((u) => u <= draw);
  const cand = [0.06, 0.16, 0.27, 0.38, 0.5, 0.62, 0.74, 0.86, 0.96]; let best = 0; cand.forEach((u, i) => { if (va(u) < va(cand[best])) best = i; }); const pick = rp(t, 2.3, 0.5);
  return <Svg>
    <line x1={X0} x2={X1 + 20} y1={Yb} y2={Yb} stroke={W55} strokeWidth={2} /><line x1={X0} x2={X0} y1={Yb} y2={Yt - 30} stroke={W55} strokeWidth={2} />
    <L x={X1} y={Yb + 46} s="model versions →" a="end" size={28} /><L x={X0 - 16} y={Yt - 20} s="loss" a="end" size={28} />
    <path d={smoothPath(us.map((u) => [X(u), Y(tr(u))] as const))} fill="none" stroke={TEAL} strokeWidth={4} />
    <path d={smoothPath(us.map((u) => [X(u), Y(va(u))] as const))} fill="none" stroke={LILAC} strokeWidth={4} />
    <g opacity={draw}><L x={X(0.98) + 16} y={Y(tr(0.98)) + 8} s="2020–24" a="start" size={28} c={TEAL} /><L x={X(0.98) + 16} y={Y(va(0.98)) + 8} s="2025" a="start" size={28} c={LILAC} /></g>
    {cand.map((u, i) => { const e = rp(t, 1.0 + i * 0.12, 0.3); const isB = i === best; return <g key={i} opacity={e}><circle cx={X(u)} cy={Y(va(u))} r={isB ? 12 + 6 * pick : 9} fill={isB && pick > 0.5 ? "#fff" : LILAC} /></g>; })}
    <g opacity={pick}><line x1={X(cand[best])} x2={X(cand[best])} y1={Yb} y2={Y(va(cand[best])) - 20} stroke="#fff" strokeDasharray="6 7" strokeWidth={2} />
      <circle cx={X(cand[best])} cy={Y(va(cand[best]))} r={34} fill="none" stroke="#fff" strokeWidth={2.5} /><Tag x={X(cand[best])} y={Y(va(cand[best])) - 70} s="best version" bg={LILAC} size={30} /></g>
    <L x={X0 + 40} y={200} s="v* = argmin L₂₀₂₅(v)" a="start" size={40} c="#fff" o={rp(t, 0.4)} />
  </Svg>;
};

// 4 · lock / once — 2026 sealed under a honeycomb; opened exactly once (n = 1)
const PATH26 = (() => { const q = rng(2026); let v = 0; return Array.from({ length: 120 }, () => (v += nrm(q) * 0.5)); })();
export const Sealed: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const TX0 = 220, TX1 = 1700, ty = 230; const TX = (y: number) => TX0 + ((y - 2020) / 6.83) * (TX1 - TX0);
  const bx0 = 300, bx1 = 1620, by0 = 430, by1 = 800; const open = rp(t, b, 1.4, EIO); const hr = 46; const hw = Math.sqrt(3) * hr;
  const hexes: React.ReactNode[] = [];
  for (let r = 0; r < 6; r++) for (let c = 0; c < 17; c++) { const x = bx0 + c * hw + (r % 2 ? hw / 2 : 0), y = by0 + r * hr * 1.5; if (x > bx1 + hw / 2) continue; const u = (x - bx0) / (bx1 - bx0); const f = c01(open * 1.5 - u * 0.5); const s = 1 - f;
    if (s <= 0.02) continue; const pts = Array.from({ length: 6 }, (_, k) => P(x, y, (hr - 3) * s, Math.PI / 6 + (k * Math.PI) / 3));
    hexes.push(<path key={`${r}-${c}`} d={poly(pts) + " Z"} fill="rgba(242,211,190,0.16)" stroke={C.peach} strokeOpacity={0.7} strokeWidth={2} />); }
  const pp = PATH26.map((v, i) => [bx0 + (i / 119) * (bx1 - bx0), (by0 + by1) / 2 - v * 22] as const);
  const lk = rp(t, 0.3, 0.5);
  return <Svg>
    <clipPath id="a1-sealclip"><rect x={bx0 - 60} y={by0 - 60} width={bx1 - bx0 + 120} height={by1 - by0 + 120} /></clipPath>
    {([[2020, 2025, TEAL], [2025, 2026, LILAC], [2026, 2026.83, C.peach]] as [number, number, string][]).map(([a, b2, col]) => <rect key={a} x={TX(a) + 2} y={ty - 16} width={TX(b2) - TX(a) - 4} height={32} rx={8} fill={col} opacity={0.85 * rp(t, 0.05, 0.5)} />)}
    {[2020, 2021, 2022, 2023, 2024, 2025, 2026].map((y) => <L key={y} x={TX(y)} y={ty - 34} s={`${y}`} size={24} />)}
    <g opacity={rp(t, 0.2, 0.6)}><path d={`M${TX(2026)},${ty + 16} L${bx0 - 40},${by0 - 60} M${TX(2026.83)},${ty + 16} L${bx1 + 40},${by0 - 60}`} stroke={W30} strokeDasharray="4 8" fill="none" />
      <rect x={bx0 - 40} y={by0 - 60} width={bx1 - bx0 + 80} height={by1 - by0 + 100} rx={20} fill="none" stroke={W30} /></g>
    <g clipPath="url(#a1-sealclip)">
      <clipPath id="a1-sealreveal"><rect x={bx0 - 40} y={0} width={(bx1 - bx0 + 80) * c01(open * 1.5 - 0.2)} height={1080} /></clipPath>
      <path d={smoothPath(pp)} fill="none" stroke="#fff" strokeWidth={3} clipPath="url(#a1-sealreveal)" />
      {hexes}
    </g>
    <g opacity={lk}><L x={bx1 + 10} y={by1 + 110} s={`opened: ${open > 0.02 ? 1 : 0}`} a="end" size={40} c={open > 0.02 ? C.peach : "#fff"} /></g>
    <Tag x={bx0 + 120} y={by1 + 96} s="2026 · locked" bg={C.peach} size={30} o={lk * (1 - open)} />
    <Tag x={bx0 + 120} y={by1 + 96} s="opened once" bg={C.peach} size={30} o={open} />
  </Svg>;
};

// 5/9/13 · causal light-cone: predictions only use closed minutes (the past cone)
type ConeMode = "causal" | "leak";
export const LightCone: React.FC<{ t: number; mode: ConeMode }> = ({ t, mode }) => {
  const cx = 860, ay = 470, g = 44; const draw = rp(t, 0.05, 0.8, EIO); const leak = mode === "leak";
  const stepT = leak ? 0 : Math.max(0, t - 1.2) / 0.85; const step = Math.floor(stepT); const fr = EIO(c01((stepT - step) / 0.45)); const off = (step + fr) * g;
  const fill = rp(t, 0.4, 1.0, EIO);
  const dots: React.ReactNode[] = []; const H = 10; const lean = 0;
  for (let r = -12; r <= 14; r++) { const y = ay + r * g + off; const dt = (y - ay) / g; if (y < 70 || y > 880) continue;
    for (let k = -10; k <= 10; k++) { const x = cx + k * g + lean; const past = dt > 0.01 && Math.abs(k) <= dt + 0.01; const fut = dt < -0.01 && Math.abs(k) <= -dt + 0.01; if (!past && !fut) continue;
      if (past) { const o = c01(fill * 14 - dt * 0.9); dots.push(<circle key={`${r}_${k}`} cx={x} cy={y} r={6.5} fill={k === 0 ? "#fff" : C.peach} opacity={o * (k === 0 ? 1 : 0.7)} />); }
      else dots.push(<circle key={`${r}_${k}`} cx={x} cy={y} r={5} fill={leak ? NEG : "none"} stroke={leak ? "none" : W30} strokeWidth={1.5} opacity={leak ? 0.85 : 0.8} />); } }
  const reach = 410 * draw; void H;
  return <Svg>
    <Hatch id={`a1-fh-${mode}`} c={leak ? "rgba(255,155,143,0.18)" : "rgba(255,255,255,0.1)"} />
    <path d={`M${cx},${ay} L${cx - reach},${ay - reach} L${cx + reach},${ay - reach} Z`} fill={`url(#a1-fh-${mode})`} />
    <path d={`M${cx},${ay} L${cx - reach},${ay + reach} L${cx + reach},${ay + reach} Z`} fill="rgba(242,211,190,0.07)" />
    {[-1, 1].map((s) => <g key={s}><line x1={cx} y1={ay} x2={cx + s * reach} y2={ay + reach} stroke={C.peach} strokeWidth={3} /><line x1={cx} y1={ay} x2={cx + s * reach} y2={ay - reach} stroke={leak ? NEG : W55} strokeWidth={2.5} strokeDasharray={leak ? undefined : "7 8"} /></g>)}
    <line x1={cx} x2={cx} y1={ay + 420} y2={ay - 430} stroke={W30} /><path d={`M${cx - 10},${ay - 416} L${cx},${ay - 432} L${cx + 10},${ay - 416}`} fill="none" stroke={W55} strokeWidth={2} />
    <L x={cx + 18} y={ay - 410} s="t" a="start" size={34} c="#fff" />
    {dots}
    {leak && Array.from({ length: 9 }, (_, i) => { const k = (i % 5) - 2, r = -2 - Math.floor(i / 2) % 5; const x = cx + k * g, y = ay + r * g; const e = rp(t, 0.9 + i * 0.12, 0.6, EIO); const mx = (x + cx) / 2 + (k >= 0 ? 90 : -90), my = (y + ay) / 2;
      return <path key={i} d={`M${x},${y} Q${mx},${my} ${lerp(x, cx, e)},${lerp(y, ay, e)}`} fill="none" stroke={NEG} strokeWidth={2.5} opacity={e} />; })}
    <circle cx={cx} cy={ay} r={14} fill="#fff" /><circle cx={cx} cy={ay} r={14 + 26 * ((t * 1.2) % 1)} fill="none" stroke="#fff" opacity={0.7 * (1 - ((t * 1.2) % 1))} />
    <L x={cx - 30} y={ay + 10} s="now" a="end" size={30} c="#fff" />
    <g opacity={rp(t, 0.5)}>
      <Tag x={cx + 300} y={ay + 240} s="closed minutes" bg={C.peach} size={30} />
      <Tag x={cx + 300} y={ay - 250} s={leak ? "read the future" : "not yet closed"} bg={leak ? NEG : "#fff"} size={30} />
    </g>
    <g opacity={rp(t, 0.7)}>{leak ? <><L x={1440} y={460} s="I( future ; model ) > 0" a="start" size={40} c={NEG} /><L x={1440} y={510} s="internet-trained LLM" a="start" size={28} /></>
      : <><L x={1440} y={460} s="ŷₜ₊₁ = f( x₁ … xₜ )" a="start" size={40} c="#fff" /><L x={1440} y={510} s="|Δx| ≤ Δt" a="start" size={30} /></>}</g>
  </Svg>;
};

// 6 · random — the weights start as Gaussian noise: W ~ N(0, σ²)
const WM = (() => { const q = rng(1123); return Array.from({ length: 22 * 34 }, () => nrm(q)); })();
const ORD = (() => { const q = rng(77); const o = WM.map((_, i) => i); for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(q() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } const r = new Array(o.length); o.forEach((v, i) => (r[v] = i)); return r as number[]; })();
export const RandomInit: React.FC<{ t: number }> = ({ t }) => {
  const X0 = 200, Y0 = 230, cs = 24; const n = Math.floor(WM.length * rp(t, 0.05, 1.6, EIO)); const bins = new Array(25).fill(0);
  WM.forEach((v, i) => { if (ORD[i] < n) { const b = Math.max(0, Math.min(24, Math.floor((v + 3) / 0.24))); bins[b]++; } });
  const hx = 1170, hb = 760, bw = 24;
  return <Svg>
    {WM.map((v, i) => { const r = Math.floor(i / 34), c = i % 34; const on = ORD[i] < n; const a = Math.min(1, Math.abs(v) / 2.2); return <rect key={i} x={X0 + c * cs} y={Y0 + r * cs} width={cs - 3} height={cs - 3} rx={3} fill={on ? (v >= 0 ? POS : NEG) : "rgba(255,255,255,0.06)"} opacity={on ? 0.2 + 0.8 * a : 1} />; })}
    <L x={X0} y={Y0 - 28} s="W  (22 × 34)" a="start" size={28} />
    <line x1={hx} x2={hx + 25 * bw} y1={hb} y2={hb} stroke={W55} />
    {bins.map((c, i) => <rect key={i} x={hx + i * bw + 2} y={hb - c * 4.6} width={bw - 4} height={c * 4.6} rx={3} fill={i < 12 ? NEG : i > 12 ? POS : "#fff"} opacity={0.85} />)}
    <path d={smoothPath(Array.from({ length: 51 }, (_, i) => { const z = -3 + i * 0.12; return [hx + ((z + 3) / 0.24) * bw, hb - gauss(z) * (WM.length * 0.24 / Math.sqrt(2 * Math.PI)) * 4.6 * rp(t, 1.2, 0.6)] as const; }))} fill="none" stroke="#fff" strokeWidth={3} strokeDasharray="7 6" />
    <L x={hx + 12.5 * bw} y={hb + 46} s="0" size={28} />
    <L x={hx} y={300} s="W ~ N(0, σ²)" a="start" size={48} c="#fff" o={rp(t, 0.3)} />
  </Svg>;
};

// 7 · notext / nodate / noword — disjoint sets: the model's vocabulary ∩ text = ∅
export const Disjoint: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const ax = 620, bx = 1300, cy = 470, R = 280; const sep = rp(t, b[2] + 0.1, 0.6, EIO); const dx = sep * 40;
  const items: [string, number, number, number][] = [["headline", b[0], 0, -120], ["date", b[1], -60, 20], ["word", b[2], 70, 140]];
  return <Svg>
    <circle cx={ax - dx} cy={cy} r={R} fill="rgba(242,211,190,0.06)" stroke={C.peach} strokeWidth={3} opacity={rp(t, 0.05)} />
    <circle cx={bx + dx} cy={cy} r={R} fill="rgba(255,155,143,0.05)" stroke={NEG} strokeWidth={3} strokeDasharray="10 8" opacity={rp(t, 0.2)} />
    {Array.from({ length: 64 }, (_, w) => { const r = Math.floor(w / 8), c = w % 8; const e = rp(t, 0.1 + w * 0.012, 0.3); return <rect key={w} x={ax - dx - 170 + c * 44} y={cy - 170 + r * 44} width={34} height={34} rx={8} fill={w < 32 ? NEG : POS} opacity={0.75 * e} />; })}
    <L x={ax - dx} y={cy + R + 60} s="V = { w0 … w63 }" size={34} c={C.peach} o={rp(t, 0.4)} />
    <L x={bx + dx} y={cy + R + 60} s="text" size={34} c={NEG} o={rp(t, 0.4)} />
    {items.map(([s, t0, ox, oy]) => { const e = rp(t, t0, 0.4); return <g key={s} opacity={e}><Tag x={bx + dx + ox} y={cy + oy + (1 - e) * 20} s={s} size={36} bg={NEG} /></g>; })}
    <g opacity={sep}><Hero x={960} y={cy + 40} s="∅" size={130} a="middle" c="#fff" /><L x={960} y={150} s="V ∩ text = ∅" size={44} c="#fff" /></g>
  </Svg>;
};

// 8 · why — the two training windows on one time axis: an internet LLM's corpus overlaps the test years
export const Windows: React.FC<{ t: number }> = ({ t }) => {
  const X0 = 200, X1 = 1720; const y0 = 2014, y1 = 2027; const X = (y: number) => X0 + ((y - y0) / (y1 - y0)) * (X1 - X0); const g = rp(t, 0.1, 1.2, EIO); const g2 = rp(t, 1.0, 1.4, EIO); const ov = rp(t, 2.4, 0.6);
  return <Svg>
    <rect x={X(2025)} y={200} width={X(2026.83) - X(2025)} height={600} fill={NEG} opacity={0.1 + 0.12 * ov} />
    <line x1={X(2025)} x2={X(2025)} y1={200} y2={800} stroke={NEG} strokeOpacity={0.6} strokeDasharray="6 8" />
    <L x={(X(2025) + X(2026.83)) / 2} y={180} s="test years" size={30} c={NEG} />
    <line x1={X0} x2={X1} y1={800} y2={800} stroke={W55} strokeWidth={2} />
    {[2014, 2016, 2018, 2020, 2022, 2024, 2026].map((y) => <g key={y}><line x1={X(y)} x2={X(y)} y1={800} y2={812} stroke={W55} /><L x={X(y)} y={850} s={`${y}`} size={26} /></g>)}
    <rect x={X(2020)} y={360} width={(X(2025) - X(2020)) * g} height={64} rx={14} fill={TEAL} opacity={0.85} />
    <L x={X(2020) - 20} y={402} s="my model" a="end" size={32} c="#fff" />
    <rect x={X(2014)} y={560} width={(X(2026.6) - X(2014)) * g2} height={64} rx={14} fill="#fff" opacity={0.75} />
    <L x={X(2014) + 20} y={540} s="internet LLM" a="start" size={32} c="#fff" o={rp(t, 1.0)} />
    <g opacity={ov}><rect x={X(2025)} y={556} width={X(2026.6) - X(2025)} height={72} rx={14} fill="none" stroke={NEG} strokeWidth={4} /><Tag x={(X(2025) + X(2026.6)) / 2} y={680} s="overlap" bg={NEG} size={32} /></g>
    <g opacity={g}><L x={(X(2020) + X(2025)) / 2} y={460} s="2020 – 2024" size={28} c={TEAL} /></g>
  </Svg>;
};

// 10/11 · paper / mask — recalled vs realised returns collapse onto y = x; a "ignore t > t₀" mask barely moves them
const MEM = (() => { const q = rng(3535); return Array.from({ length: 150 }, () => { const x = nrm(q); return [x, nrm(q), x + nrm(q) * 0.12, x + nrm(q) * 0.18] as const; }); })();
export const Memorize: React.FC<{ t: number; b: number; mask?: boolean }> = ({ t, b, mask }) => {
  const cx = 820, cy = 480, s = 120, A = 340; const m = mask ? 1 : rp(t, 0.6, Math.max(1, b - 0.4), EIO); const mk = mask ? rp(t, 0.3, 0.9, EIO) : 0; const after = mask ? rp(t, 1.4, 1.0, EIO) : 0;
  return <Svg>
    <Hatch id="a1-maskh" c="rgba(255,255,255,0.16)" />
    <line x1={cx - A} x2={cx + A} y1={cy} y2={cy} stroke={W30} /><line x1={cx} x2={cx} y1={cy - A} y2={cy + A} stroke={W30} />
    <L x={cx + A + 16} y={cy + 10} s="actual r" a="start" size={28} c="#fff" /><L x={cx} y={cy - A - 18} s="recalled r̂" size={28} c="#fff" />
    <line x1={cx - A} y1={cy + A} x2={cx + A} y2={cy - A} stroke={NEG} strokeWidth={2.5} strokeDasharray="8 8" opacity={rp(t, 0.4)} /><L x={cx + A - 10} y={cy - A + 40} s="y = x" a="end" size={30} c={NEG} o={rp(t, 0.4)} />
    {MEM.map(([x, y0, y1, y2], i) => { const y = lerp(lerp(y0, y1, m), y2, after); const X = cx + Math.max(-2.7, Math.min(2.7, x)) * s, Y = cy - Math.max(-2.7, Math.min(2.7, y)) * s; return <circle key={i} cx={X} cy={Y} r={6} fill={m > 0.7 ? NEG : "#fff"} opacity={0.75 * rp(t, 0.02 + i * 0.004, 0.3)} />; })}
    {mask && <g opacity={mk}><rect x={1250} y={160} width={520} height={640} rx={24} fill="url(#a1-maskh)" stroke={W30} />
      <L x={1510} y={230} s="ignore t > t₀" size={36} c="#fff" />
      <L x={1510} y={470} s="r̂ ≈ r" size={60} c={NEG} />
      <L x={1510} y={540} s="still recalled" size={30} c={NEG} o={after} /></g>}
    {!mask && <g opacity={rp(t, 0.3)}><L x={1380} y={420} s="LLM · 2025 study" a="start" size={30} /><Hero x={1380} y={540} s={m > 0.95 ? "r → 1" : "r"} size={110} c={m > 0.95 ? NEG : "#fff"} /></g>}
  </Svg>;
};

// 12 · april / spike — 9 Apr 2025, Nasdaq futures intraday: 09:37 ET post, 13:18 ET pause, close +11.8% vs previous close
const APR = (() => { const q = rng(949); const out: [number, number][] = []; let v = -1.6; for (let m = 0; m <= 400; m++) { const h = 9.5 + m / 60; if (h >= 13.3 && h < 13.42) v += (11.0 - v) * 0.22; else v += nrm(q) * (h > 13.4 ? 0.12 : 0.09) + (h > 9.62 && h < 9.9 ? 0.012 : 0) + (h > 13.4 ? (11.8 - v) * 0.02 : (-0.4 - v) * 0.004); out.push([h, v]); } out[out.length - 1][1] = 11.8; return out; })();
export const April9: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const X0 = 240, X1 = 1380, Y0 = 700, sy = 38; const X = (h: number) => X0 + ((h - 9.5) / (16.17 - 9.5)) * (X1 - X0); const Y = (v: number) => Y0 - v * sy;
  const d1 = rp(t, 0.1, Math.max(1, b - 0.3), EIO) * (13.3 - 9.5) + 9.5; const d2 = rp(t, b, 1.4, EIO); const hmax = d2 > 0 ? lerp(13.3, 16.17, d2) : d1;
  const pts = APR.filter(([h]) => h <= hmax).map(([h, v]) => [X(h), Y(v)] as const); const head = pts[pts.length - 1];
  const val = 11.8 * rp(t, b, 2.0, EIO); const ruler = rp(t, b + 1.2, 0.6);
  const bell = rp(t, b + 1.6, 0.8, EIO); const bx = 1500;
  return <Svg>
    <line x1={X0} x2={X1 + 60} y1={Y(0)} y2={Y(0)} stroke="#fff" strokeOpacity={0.5} strokeDasharray="8 8" /><L x={X0 - 16} y={Y(0) + 9} s="prev close" a="end" size={26} />
    {[9.5, 11, 12.5, 14, 16].map((h) => <L key={h} x={X(h)} y={Y0 + 150} s={`${String(Math.floor(h)).padStart(2, "0")}:${h % 1 ? "30" : "00"}`} size={24} />)}
    <line x1={X0} x2={X1} y1={Y0 + 110} y2={Y0 + 110} stroke={W30} />
    {([[9.617, "09:37 ET", 0.2], [13.3, "13:18 ET", b - 0.5]] as [number, string, number][]).map(([h, s, t0]) => <g key={s} opacity={rp(t, t0, 0.4)}><line x1={X(h)} x2={X(h)} y1={Y0 + 110} y2={Y(13)} stroke={h > 13 ? C.peach : "#fff"} strokeOpacity={0.6} strokeDasharray="4 7" /><Tag x={X(h)} y={Y0 + 62} s={s} bg={h > 13 ? C.peach : "#fff"} size={28} /></g>)}
    <path d={poly(pts)} fill="none" stroke={d2 > 0.2 ? POS : "#fff"} strokeWidth={3.5} strokeLinejoin="round" />
    {head && <circle cx={head[0]} cy={head[1]} r={10} fill="#fff" />}
    <g opacity={ruler}><line x1={X1 + 50} x2={X1 + 50} y1={Y(0)} y2={Y(11.8)} stroke={POS} strokeWidth={4} /><line x1={X1 + 36} x2={X1 + 64} y1={Y(11.8)} y2={Y(11.8)} stroke={POS} strokeWidth={4} /><line x1={X1 + 36} x2={X1 + 64} y1={Y(0)} y2={Y(0)} stroke={POS} strokeWidth={4} /></g>
    <Hero x={X0} y={190} s={d2 > 0 ? `+${val.toFixed(1)}%` : "9 Apr 2025"} size={d2 > 0 ? 120 : 90} c={d2 > 0.98 ? POS : "#fff"} />
    <L x={X0 + 4} y={236} s="NQ · vs prev close" a="start" size={28} o={rp(t, 0.3)} />
    <g opacity={bell}><path d={smoothPath(Array.from({ length: 41 }, (_, i) => { const z = -3 + i * 0.15; return [bx + gauss(z) * 220, Y(z * 1.4)] as const; }))} fill="rgba(255,255,255,0.08)" stroke="#fff" strokeWidth={2.5} />
      <line x1={bx} x2={bx} y1={Y(-4.2)} y2={Y(12.5)} stroke={W30} /><circle cx={bx} cy={Y(11.8)} r={12} fill={POS} /><L x={bx + 24} y={Y(11.8) + 10} s="far tail" a="start" size={28} c={POS} /></g>
  </Svg>;
};

// 13 · knows / mine / honest — two information sets: the LLM's cone contains 9 Apr 2025, mine does not
export const TwoCones: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const one = (cx: number, ay: number, known: boolean, e: number, label: string) => { const R = 300; const ex = cx + 70, ey = ay - 160; const reach = R * rp(t, 0.05, 0.6, EIO);
    return <g opacity={e}>
      <Hatch id={`a1-tc-${known ? "k" : "u"}`} c={known ? "rgba(255,155,143,0.18)" : "rgba(255,255,255,0.1)"} />
      <path d={`M${cx},${ay} L${cx - reach},${ay - reach} L${cx + reach},${ay - reach} Z`} fill={`url(#a1-tc-${known ? "k" : "u"})`} />
      <path d={`M${cx},${ay} L${cx - reach},${ay + reach} L${cx + reach},${ay + reach} Z`} fill="rgba(242,211,190,0.08)" />
      {[-1, 1].map((s) => <g key={s}><line x1={cx} y1={ay} x2={cx + s * reach} y2={ay + reach} stroke={C.peach} strokeWidth={3} /><line x1={cx} y1={ay} x2={cx + s * reach} y2={ay - reach} stroke={known ? NEG : W55} strokeWidth={2.5} strokeDasharray={known ? undefined : "7 8"} /></g>)}
      <circle cx={cx} cy={ay} r={13} fill="#fff" />
      <circle cx={ex} cy={ey} r={16} fill={known ? NEG : "none"} stroke={known ? "none" : "#fff"} strokeWidth={2.5} strokeDasharray={known ? undefined : "5 5"} />
      <L x={ex + 30} y={ey + 10} s="9 Apr 2025" a="start" size={28} c={known ? NEG : "#fff"} />
      {known ? <path d={`M${ex},${ey} Q${cx + 120},${ay - 40} ${cx + 14},${ay - 6}`} fill="none" stroke={NEG} strokeWidth={3} /> : <L x={ex} y={ey + 10} s="?" size={26} c="#fff" />}
      <Tag x={cx} y={ay + reach + 50} s={label} bg={known ? NEG : POS} size={32} />
    </g>; };
  return <Svg>
    {one(560, 450, true, rp(t, 0.05), "ChatGPT")}
    {one(1360, 450, false, rp(t, b[0]), "my model")}
    <g opacity={rp(t, b[1])}><L x={960} y={120} s="E[ r | Fₜ ] uses Fₜ only" size={42} c="#fff" /></g>
  </Svg>;
};
