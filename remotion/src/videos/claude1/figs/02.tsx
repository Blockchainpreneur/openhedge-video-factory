// Claude v1 · 02_setup — new figures. Shapes are illustrative (no numbers); labels are narration words / SRC.
//  HillClimb (who: last video's dumb greedy search on a contour map) · Overfit (over: a curve that threads every point)
//  LostHold (lost: the overfit pick sinks, holding Bitcoin rises) · Iris (bet: on camera — an aperture of tangent chords)
//  Swap (swap in a language model) · NoiseTwins (nothing changes but the noise) · OpusApi (opus) · TokenRing (real calls, real bills)
//  ZeroCode (zero) · FiveRise (road) · KnowArc (overlay on the roadmap) · MoneyWrong (joke)
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, GOLD, EIO, rng } from "../../gpt2/hooks";
import { SV, Tx, Pill, glowPath } from "../story";
import { SRC } from "../data";
import { W, PE, arcD, tickRing, Burst, Mark, CodeGlyph } from "./01";

const pl = (pts: (readonly [number, number])[], upto = 1) => { const n = Math.max(2, Math.round(c01(upto) * (pts.length - 1)) + 1); return pts.slice(0, n).map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(""); };

// ═════════ who — contour map with two peaks; the greedy climber zig-zags to the narrow spike.  bLast, bDumb, bHunt, bBtc
const PEAKS = [{ x: 1240, y: 470, rs: [70, 140, 210, 280, 350], w: 0.07 }, { x: 700, y: 360, rs: [26, 60, 100, 150], w: 0.16 }];
const CONT = PEAKS.flatMap((p, pi) => p.rs.map((r, k) => Array.from({ length: 73 }, (_, j) => { const a = (j / 72) * Math.PI * 2; const rr = r * (1 + p.w * Math.sin(3 * a + k + pi) + 0.05 * Math.sin(5 * a - k)); return [p.x + rr * Math.cos(a), p.y + rr * Math.sin(a) * 0.8] as const; })));
const CLIMB = (() => { const q = rng(5); const out: [number, number][] = [[380, 760]]; for (let i = 1; i <= 16; i++) { const u = i / 16; const tx = lerp(380, 700, u), ty = lerp(760, 360, u); out.push([tx + (q() - 0.5) * 90 * (1 - u), ty + (q() - 0.5) * 60 * (1 - u)]); } out[16] = [700, 360]; return out; })();
export const HillClimb: React.FC<{ t: number; bLast: number; bDumb: number; bHunt: number; bBtc: number }> = ({ t, bLast, bDumb, bHunt, bBtc }) => {
  const st = rp(t, bDumb, bBtc - bDumb, (x) => x); const n = Math.min(16, Math.floor(st * 16)); const [px, py] = CLIMB[n]; const top = rp(t, bBtc, 0.4);
  return <>
    <SV>
      {CONT.map((c, i) => { const a = rp(t, 0.05 + i * 0.07, 0.8, EIO); return a > 0 ? <path key={i} d={pl(c, a)} fill="none" stroke={i >= 5 ? PE(0.5) : W(0.28)} strokeWidth={i >= 5 ? 1.4 : 1.1} /> : null; })}
      <g opacity={rp(t, bLast, 0.4)}>
        {n > 0 && glowPath(pl(CLIMB.slice(0, n + 1)), C.peach, 2)}
        {CLIMB.slice(0, n + 1).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.5} fill={W(0.7)} />)}
        {rp(t, bHunt, 0.3) > 0 && top < 1 && Array.from({ length: 8 }, (_, k) => { const a = (k / 8) * Math.PI * 2 + t * 2; const L = 26 + 10 * Math.sin(t * 9 + k); return <line key={k} x1={px} y1={py} x2={px + L * Math.cos(a)} y2={py + L * Math.sin(a)} stroke={C.peach} strokeOpacity={0.6 * rp(t, bHunt, 0.3)} strokeWidth={1.2} />; })}
        <circle cx={px} cy={py} r={10} fill={top > 0 ? GOLD : C.peach} />
        <circle cx={px} cy={py} r={22} fill="none" stroke={top > 0 ? GOLD : C.peach} strokeWidth={1.5} opacity={0.6} />
      </g>
      <Burst t={t} at={bBtc} cx={700} cy={360} r0={20} r1={220} col={GOLD} />
      <g opacity={top}><line x1={700} y1={348} x2={700} y2={230} stroke={GOLD} strokeWidth={2.5} /><path d={`M700,230 l70,20 l-70,20 Z`} fill={GOLD} /></g>
    </SV>
    <Mark slug="bitcoin" x={860} y={250} h={58} color o={top} />
  </>;
};

// ═════════ over — 28 noisy points; a curve threads every one (overfit), and gets wilder on "so hard".  bOver, bHard
const PTS = (() => { const q = rng(23); return Array.from({ length: 28 }, (_, i) => { const x = lerp(260, 1660, i / 27); return [x, 520 - (i / 27) * 140 + (q() - 0.5) * 230] as const; }); })();
const TREND = PTS.map(([x], i) => [x, 520 - (i / 27) * 140] as const);
const spline = (k: number) => { const P = PTS.map(([x, y], i) => [x, lerp(TREND[i][1], y, 1) + (y - TREND[i][1]) * (k - 1)] as const); const out: (readonly [number, number])[] = [];
  for (let i = 0; i < P.length - 1; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)]; for (let s = 0; s < 8; s++) { const u = s / 8, u2 = u * u, u3 = u2 * u;
    const f = (a: number, b: number, c: number, d: number) => 0.5 * (2 * b + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u2 + (-a + 3 * b - 3 * c + d) * u3); out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]); } }
  out.push(P[P.length - 1]); return out; };
export const Overfit: React.FC<{ t: number; bOver: number; bHard: number }> = ({ t, bOver, bHard }) => {
  const e = rp(t, 0, 0.4); const d = rp(t, bOver, 0.9, EIO); const h = rp(t, bHard, 0.6, EIO); const k = 1 + 0.55 * h + 0.06 * h * Math.sin(t * 8);
  const S = spline(k);
  return <SV>
    {[300, 420, 540, 660, 780].map((y) => <line key={y} x1={220} x2={1700} y1={y} y2={y} stroke={W(0.06)} strokeWidth={1} />)}
    <path d={pl(TREND)} stroke={W(0.3)} strokeWidth={1.5} strokeDasharray="4 9" opacity={e} />
    {PTS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={6} fill="#fff" opacity={rp(t, i * 0.012, 0.3)} />)}
    {d > 0 && glowPath(pl(S, d), h > 0.3 ? NEG : C.peach, 2.6)}
    {h > 0 && PTS.map(([x, y], i) => <circle key={`r${i}`} cx={x} cy={y} r={14} fill="none" stroke={NEG} strokeWidth={1.2} opacity={h * 0.6} />)}
  </SV>;
};

// ═════════ lost — past | future: the overfit pick sinks (coral), simply holding Bitcoin rises (white).  bHold
const FUT = (() => { const q = rng(41); let a = 0, b = 0; const A: [number, number][] = [], B: [number, number][] = []; for (let i = 0; i <= 60; i++) { const u = i / 60; const x = lerp(980, 1700, u);
  a += (q() - 0.62) * 9; b += (q() - 0.4) * 7; A.push([x, 470 - a]); B.push([x, 470 - b - 2.4 * i]); } return { A, B }; })();
export const LostHold: React.FC<{ t: number; bHold: number }> = ({ t, bHold }) => {
  const e = rp(t, 0, 0.3); const s = rp(t, 0.05, 1.2, EIO); const h = rp(t, bHold, 1.0, EIO);
  const S = spline(1.3).filter(([x]) => x < 960).map(([x, y]) => [lerp(240, 960, (x - 260) / 700), lerp(470, y, 0.35)] as const);
  const last = FUT.B[Math.max(1, Math.round(h * 60))];
  return <>
    <SV>
      <line x1={970} x2={970} y1={180} y2={780} stroke={W(0.5)} strokeWidth={1.5} strokeDasharray="3 8" opacity={e} />
      <Burst t={t} at={0.02} cx={970} cy={470} r0={30} r1={300} col={NEG} />
      {glowPath(pl(S), W(0.6), 2, e)}
      {s > 0 && glowPath(pl(FUT.A, s), NEG, 3.5)}
      {s > 0 && <circle cx={FUT.A[Math.round(s * 60)][0]} cy={FUT.A[Math.round(s * 60)][1]} r={9} fill={NEG} />}
      {h > 0 && glowPath(pl(FUT.B, h), "#fff", 3)}
      {h > 0 && <circle cx={last[0]} cy={last[1]} r={8} fill="#fff" />}
      <Tx x={605} y={830} s="past" size={28} c={W(0.5)} o={e} /><Tx x={1335} y={830} s="future" size={28} c={W(0.5)} o={e} />
    </SV>
    <Mark slug="bitcoin" x={last[0] + 10} y={last[1] - 62} h={56} color o={h} />
  </>;
};

// ═════════ bet — "on camera": an iris of 7 tangent chords closes around a peach bet chip; a coral REC dot.  bBet, bCam
const Chip: React.FC<{ x: number; y: number; r: number; t: number; o?: number; col?: string }> = ({ x, y, r, t, o = 1, col = C.peach }) =>
  <g opacity={o} transform={`rotate(${t * 40} ${x} ${y})`}><circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.6)" stroke={col} strokeWidth={3} /><circle cx={x} cy={y} r={r * 0.68} fill="none" stroke={col} strokeWidth={1.5} strokeDasharray="4 6" />
    {Array.from({ length: 8 }, (_, k) => { const a = (k / 8) * Math.PI * 2; return <line key={k} x1={x + r * 0.82 * Math.cos(a)} y1={y + r * 0.82 * Math.sin(a)} x2={x + r * Math.cos(a)} y2={y + r * Math.sin(a)} stroke={col} strokeWidth={5} />; })}</g>;
export const Iris: React.FC<{ t: number; bBet: number; bCam: number }> = ({ t, bBet, bCam }) => {
  const cx = 960, cy = 460, R = 330; const e = rp(t, 0, 0.5); const cl = rp(t, bCam, 0.7, EIO); const rin = lerp(300, 150, cl) - 300 * (1 - e) * 0; const rot = 0.4 * t + cl * 0.9;
  const ch = Array.from({ length: 7 }, (_, k) => { const f = rot + (k / 7) * Math.PI * 2; const h = Math.sqrt(R * R - rin * rin); const tx = cx + rin * Math.cos(f), ty = cy + rin * Math.sin(f), dx = -Math.sin(f), dy = Math.cos(f);
    return `M${(tx - dx * h).toFixed(1)},${(ty - dy * h).toFixed(1)}L${(tx + dx * h).toFixed(1)},${(ty + dy * h).toFixed(1)}`; }).join("");
  const rec = rp(t, bCam, 0.3);
  return <SV>
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.5)} strokeWidth={2} opacity={e} />
    <path d={tickRing(cx, cy, R + 8, 120, 8, 10, 16, -t * 0.1)} stroke={W(0.35)} strokeWidth={1} opacity={e} />
    <g opacity={e}>{glowPath(ch, W(0.85), 1.6)}</g>
    <circle cx={cx} cy={cy} r={rin} fill="none" stroke={PE(0.5)} strokeWidth={1.2} strokeDasharray="2 6" opacity={e} />
    <Chip x={cx} y={cy} r={70} t={t} o={rp(t, bBet, 0.35)} />
    <g opacity={rec}><circle cx={1440} cy={190} r={16} fill={NEG} opacity={0.6 + 0.4 * Math.sin(t * 6)} /><circle cx={1440} cy={190} r={30} fill="none" stroke={NEG} strokeWidth={1.5} /><Tx x={1490} y={201} s="REC" size={30} c={NEG} a="start" w={500} /></g>
    <Burst t={t} at={bCam} cx={cx} cy={cy} r0={150} r1={380} col={W(0.8)} />
  </SV>;
};

// ═════════ swap — the greedy dot slides out on one arc, a language-model lattice slides in on the mirrored arc.  bReal, bLang
const LAYERS = [5, 7, 7, 5];
const NODES = LAYERS.flatMap((n, li) => Array.from({ length: n }, (_, k) => [ (li - 1.5) * 130, (k - (n - 1) / 2) * 62, li ] as const));
const EDGES = (() => { const out: [number, number][] = []; let off = 0; for (let li = 0; li < LAYERS.length - 1; li++) { for (let a = 0; a < LAYERS[li]; a++) for (let b = 0; b < LAYERS[li + 1]; b++) out.push([off + a, off + LAYERS[li] + b]); off += LAYERS[li]; } return out; })();
export const Swap: React.FC<{ t: number; bReal: number; bLang: number }> = ({ t, bReal, bLang }) => {
  const cx = 960, cy = 470; const out = rp(t, 0, 0.7, EIO); const inn = rp(t, bReal - 0.25, 0.7, EIO); const li = rp(t, bLang, 0.5);
  const ox = lerp(cx, 260, out), oy = cy - Math.sin(out * Math.PI) * 160; const nx = lerp(1660, cx, inn), ny = cy + Math.sin(inn * Math.PI) * 160;
  const edges = EDGES.map(([a, b]) => `M${(NODES[a][0] + nx).toFixed(1)},${(NODES[a][1] + ny).toFixed(1)}L${(NODES[b][0] + nx).toFixed(1)},${(NODES[b][1] + ny).toFixed(1)}`).join("");
  return <SV>
    <circle cx={cx} cy={cy} r={300} fill="none" stroke={W(0.12)} strokeWidth={1} strokeDasharray="2 8" />
    <path d={arcD(cx, cy, 350, Math.PI * 1.08, Math.PI * 1.92)} fill="none" stroke={W(0.2)} strokeWidth={1.2} />
    <path d={arcD(cx, cy, 350, Math.PI * 0.08, Math.PI * 0.92)} fill="none" stroke={W(0.2)} strokeWidth={1.2} />
    <g opacity={1 - 0.7 * out}>{glowPath(pl(CLIMB.map(([x, y]) => [x - 700 + ox, (y - 360) * 0.4 + oy] as const)), C.peach, 1.6)}<circle cx={ox} cy={oy} r={11} fill={C.peach} /></g>
    <g opacity={inn}>
      <path d={edges} stroke={W(0.12 + 0.18 * li)} strokeWidth={1} />
      {li > 0 && EDGES.filter((_, i) => i % 9 === 0).map(([a, b], i) => { const u = (t * 1.3 + i * 0.137) % 1; return <circle key={i} cx={lerp(NODES[a][0], NODES[b][0], u) + nx} cy={lerp(NODES[a][1], NODES[b][1], u) + ny} r={3} fill={POS} opacity={li} />; })}
      {NODES.map(([x, y], i) => <circle key={i} cx={x + nx} cy={y + ny} r={8} fill="rgba(4,9,13,0.8)" stroke={li > 0 ? POS : "#fff"} strokeWidth={2} />)}
    </g>
    <Burst t={t} at={bReal + 0.4} cx={cx} cy={cy} r0={200} r1={420} col={POS} />
  </SV>;
};

// ═════════ nothing changes but the noise — two near-identical equity traces; only the jitter differs (coral hairlines).  bNoise
const BASE = Array.from({ length: 121 }, (_, i) => { const u = i / 120; return 520 - 220 * Math.sin(u * 2.4) * (0.7 + 0.3 * u) + 60 * Math.sin(u * 9); });
const J1 = (() => { const q = rng(3); return BASE.map(() => (q() - 0.5) * 34); })(), J2 = (() => { const q = rng(99); return BASE.map(() => (q() - 0.5) * 34); })();
export const NoiseTwins: React.FC<{ t: number; bNoise: number }> = ({ t, bNoise }) => {
  const d = rp(t, 0, 1.0, EIO); const nz = rp(t, bNoise, 0.5); const X = (i: number) => lerp(240, 1680, i / 120);
  const A = BASE.map((y, i) => [X(i), y + J1[i]] as const), B = BASE.map((y, i) => [X(i), y + J2[i]] as const);
  let hair = ""; for (let i = 0; i <= 120; i += 2) hair += `M${X(i).toFixed(1)},${A[i][1].toFixed(1)}V${B[i][1].toFixed(1)}`;
  return <SV>
    <path d={pl(BASE.map((y, i) => [X(i), y - 60] as const)) + pl(BASE.map((y, i) => [X(i), y + 60] as const))} fill="none" stroke={W(0.1)} strokeWidth={1} strokeDasharray="2 7" />
    {glowPath(pl(A, d), "#fff", 2.2)}
    {glowPath(pl(B, d), C.peach, 2.2)}
    {nz > 0 && <path d={hair} stroke={NEG} strokeWidth={2} opacity={0.4 + 0.6 * nz * (0.75 + 0.25 * Math.sin(t * 10))} />}
    <Pill x={960} y={830} s="noise" size={28} o={nz} bg={NEG} />
  </SV>;
};

// ═════════ opus — Claude at the centre of rotating tick rings; a radar sweep (the searcher); the Anthropic wordmark; API packets.  bSearch, bClaude, bOpus, bApi
export const OpusApi: React.FC<{ t: number; bSearch: number; bClaude: number; bOpus: number; bApi: number }> = ({ t, bSearch, bClaude, bOpus, bApi }) => {
  const cx = 1060, cy = 400; const e = rp(t, 0, 0.4); const sw = rp(t, bSearch, 0.4); const api = rp(t, bApi, 0.5); const a = t * 2.2;
  const nb = { x: 330, y: 400 };
  return <>
    <SV>
      <path d={tickRing(cx, cy, 150, 90, 8, 15, 18, t * 0.2)} stroke={W(0.5)} strokeWidth={1.1} opacity={e} />
      <path d={tickRing(cx, cy, 215, 144, 6, 12, 14, -t * 0.12)} stroke={PE(0.4)} strokeWidth={1} opacity={e} />
      <circle cx={cx} cy={cy} r={140} fill="rgba(4,9,13,0.4)" stroke={W(0.3)} strokeWidth={1.2} opacity={e} />
      <circle cx={cx} cy={cy} r={260} fill="none" stroke={W(0.1)} strokeDasharray="2 8" opacity={e} />
      {sw > 0 && <g opacity={sw}><path d={`M${cx + 142 * Math.cos(a)},${cy + 142 * Math.sin(a)} L${cx + 260 * Math.cos(a)},${cy + 260 * Math.sin(a)}`} stroke={C.peach} strokeWidth={2} />
        {[1, 2, 3, 4, 5, 6].map((k) => <path key={k} d={arcD(cx, cy, 250, a - k * 0.07, a - (k - 1) * 0.07)} fill="none" stroke={C.peach} strokeWidth={18} opacity={0.14 * (1 - k / 7)} />)}</g>}
      <Burst t={t} at={0.02} cx={cx} cy={cy} r0={140} r1={420} />
      <Pill x={cx} y={760} s={SRC.model} size={32} o={rp(t, bOpus, 0.35)} />
      <g opacity={api}>
        <rect x={nb.x - 80} y={nb.y - 100} width={160} height={200} rx={18} fill="rgba(4,9,13,0.5)" stroke={W(0.6)} strokeWidth={2} />
        {[0, 1, 2, 3, 4].map((k) => <line key={k} x1={nb.x - 52} x2={nb.x - 52 + [100, 70, 90, 50, 80][k]} y1={nb.y - 62 + k * 30} y2={nb.y - 62 + k * 30} stroke={W(0.4)} strokeWidth={5} strokeLinecap="round" />)}
        <path d={`M${nb.x + 90},${nb.y - 30} Q${(nb.x + cx) / 2},${cy - 190} ${cx - 160},${cy - 40}`} fill="none" stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="3 8" />
        <path d={`M${cx - 160},${cy + 40} Q${(nb.x + cx) / 2},${cy + 190} ${nb.x + 90},${nb.y + 30}`} fill="none" stroke={PE(0.4)} strokeWidth={1.4} strokeDasharray="3 8" />
        {[0, 0.33, 0.66].map((o, k) => { const u = (t * 0.8 + o) % 1; const up = (x0: number, y0: number, xc: number, yc: number, x1: number, y1: number) => [(1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * xc + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * yc + u * u * y1];
          const [x1, y1] = up(nb.x + 90, nb.y - 30, (nb.x + cx) / 2, cy - 190, cx - 160, cy - 40); const [x2, y2] = up(cx - 160, cy + 40, (nb.x + cx) / 2, cy + 190, nb.x + 90, nb.y + 30);
          return <g key={k}><circle cx={x1} cy={y1} r={5} fill="#fff" /><circle cx={x2} cy={y2} r={5} fill={C.peach} /></g>; })}
        <Pill x={(nb.x + cx) / 2 - 40} y={cy + 4} s="API" size={30} />
      </g>
    </SV>
    <Mark slug="claude" x={cx} y={cy} h={150} color o={e} s={0.8 + 0.2 * e} />
    <Mark slug="anthropic" x={cx} y={680} h={30} o={rp(t, bClaude, 0.4)} />
  </>;
};

// ═════════ real calls, real bills — an odometer of three counter-rotating tick wheels; each call lights a gold tick; "$" lands on bills.  bCalls, bBills
export const TokenRing: React.FC<{ t: number; bCalls: number; bBills: number }> = ({ t, bCalls, bBills }) => {
  const cx = 960, cy = 450; const e = rp(t, 0, 0.35); const bl = rp(t, bBills, 0.35);
  const calls = t < bCalls ? 0 : Math.floor((t - bCalls) * 7);
  return <SV>
    <path d={tickRing(cx, cy, 300, 240, 10, 10, 24, t * 0.9)} stroke={W(0.45)} strokeWidth={1.1} opacity={e} />
    <path d={tickRing(cx, cy, 240, 160, 8, 8, 18, -t * 0.6)} stroke={PE(0.45)} strokeWidth={1.1} opacity={e} />
    <path d={tickRing(cx, cy, 185, 100, 7, 5, 14, t * 0.35)} stroke={W(0.35)} strokeWidth={1.1} opacity={e} />
    <circle cx={cx} cy={cy} r={170} fill="rgba(4,9,13,0.4)" stroke={W(0.25)} strokeWidth={1} opacity={e} />
    {Array.from({ length: Math.min(calls, 40) }, (_, k) => { const a = -Math.PI / 2 + k * 0.157; return <line key={k} x1={cx + 336 * Math.cos(a)} y1={cy + 336 * Math.sin(a)} x2={cx + 362 * Math.cos(a)} y2={cy + 362 * Math.sin(a)} stroke={GOLD} strokeWidth={3} strokeLinecap="round" />; })}
    {calls > 0 && (() => { const u = ((t - bCalls) * 7) % 1; const a = -Math.PI / 2 + (Math.min(calls, 40) - 1) * 0.157; return <circle cx={cx + (170 + 180 * u) * Math.cos(a)} cy={cy + (170 + 180 * u) * Math.sin(a)} r={5} fill={GOLD} opacity={1 - u} />; })()}
    <Burst t={t} at={bCalls} cx={cx} cy={cy} r0={300} r1={480} col={GOLD} />
    <g opacity={bl} transform={`translate(0,${(1 - bl) * 16})`}><Tx x={cx} y={cy + 52} s="$" size={150} c={GOLD} w={300} /></g>
    <Burst t={t} at={bBills} cx={cx} cy={cy} r0={100} r1={330} col={GOLD} />
  </SV>;
};

// ═════════ zero — my `</>` struck on "zero", then Claude's own `</>` struck on "allowed" (with a small lock).  bZero, bAllowed
export const ZeroCode: React.FC<{ t: number; bZero: number; bAllowed: number }> = ({ t, bZero, bAllowed }) => {
  const e = rp(t, 0, 0.35); const z = rp(t, bZero, 0.35); const al = rp(t, bAllowed - 0.3, 0.4);
  return <>
    <SV>
      <circle cx={560} cy={450} r={200} fill="none" stroke={W(0.12)} strokeDasharray="2 8" opacity={e} />
      <CodeGlyph x={560} y={450} s={1.35} o={e} strike={z} />
      <g opacity={z}><Tx x={960} y={500} s="0" size={170} w={200} /><Pill x={960} y={566} s="strategy code" size={26} /></g>
      <g opacity={al}>
        <circle cx={1370} cy={450} r={200} fill="none" stroke={PE(0.25)} strokeDasharray="2 8" />
        <CodeGlyph x={1370} y={560} s={0.75} strike={rp(t, bAllowed, 0.35)} />
        <g transform="translate(1490,340)"><path d="M-14,-2 L-14,-18 A14 14 0 0 1 14,-18 L14,-2" fill="none" stroke="#fff" strokeWidth={3} /><rect x={-22} y={-4} width={44} height={34} rx={7} fill="rgba(4,9,13,0.6)" stroke={C.peach} strokeWidth={2.5} /></g>
      </g>
    </SV>
    <Mark slug="claude" x={1370} y={370} h={90} color o={al} />
  </>;
};

// ═════════ road — five nodes on the roadmap's arc, each nastier (more, sharper spikes; white → coral).  bNasty
const yy = (u: number) => 600 - Math.sin(u * Math.PI) * 190;
export const FiveRise: React.FC<{ t: number; bNasty: number }> = ({ t, bNasty }) => {
  const ns = rp(t, bNasty, 0.8, EIO); const path = Array.from({ length: 61 }, (_, k) => [lerp(260, 1660, k / 60), yy(k / 60)] as const);
  return <SV>
    {glowPath(pl(path, rp(t, 0, 0.6)), C.peach, 2.5)}
    {[0, 1, 2, 3, 4].map((i) => { const u = i / 4; const x = lerp(260, 1660, u), y = yy(u); const a = rp(t, 0.05 + i * 0.12, 0.35); const n = 8 + i * 6; const amp = (6 + i * 9) * (0.4 + 0.6 * ns); const R = 50;
      const star = Array.from({ length: n * 2 + 1 }, (_, k) => { const ang = (k / (n * 2)) * Math.PI * 2 + t * (0.2 + i * 0.1); const r = k % 2 ? R : R + amp; return `${k ? "L" : "M"}${(x + r * Math.cos(ang)).toFixed(1)},${(y + r * Math.sin(ang)).toFixed(1)}`; }).join("");
      const col = i < 2 ? "#fff" : i < 4 ? C.peach : NEG;
      return <g key={i} opacity={a}><circle cx={x} cy={y} r={R - 8} fill="rgba(4,9,13,0.55)" stroke={W(0.35)} strokeWidth={1.2} />{glowPath(star + "Z", col, 1.4 + i * 0.25)}<Tx x={x} y={y + 12} s={`${i + 1}`} size={34} c={col} w={400} /></g>; })}
    <Burst t={t} at={0.02} cx={960} cy={410} r0={60} r1={520} />
  </SV>;
};

// ═════════ overlay on the roadmap: Q5 grows a coral memory arc on "already know".  bKnow (Q5 node at 1660,600)
export const KnowArc: React.FC<{ t: number; bKnow: number }> = ({ t, bKnow }) => {
  const g = rp(t, bKnow, 0.8, EIO); if (g <= 0) return null; const cx = 1660, cy = 600;
  return <SV>{glowPath(arcD(cx, cy, 128, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (SRC.knownPct / 100) * g + 0.001), NEG, 4)}<circle cx={cx} cy={cy - 128} r={7} fill={NEG} /><Burst t={t} at={bKnow} cx={cx} cy={cy} r0={90} r1={260} col={NEG} /></SV>;
};

// ═════════ joke — my chip on Q2 (its pulse flatlines = "dying"); below, a long track record of bets: wrong ones bloom into rose curves.  bDying, bTwo, bLong, bWrong, bInter
const ROSES = [2, 3, 5, 4, 7, 3, 6, 5, 8, 2, 7, 4, 3, 5];
export const MoneyWrong: React.FC<{ t: number; bDying: number; bTwo: number; bLong: number; bWrong: number; bInter: number }> = ({ t, bDying, bTwo, bLong, bWrong, bInter }) => {
  const e = rp(t, 0, 0.4); const xs = [560, 760, 960, 1160, 1360], y = 300; const mv = rp(t, 0.1, 0.8, EIO); const cx = lerp(300, xs[1], mv), cy = y - Math.sin(mv * Math.PI) * 90;
  const fl = rp(t, bDying, 0.6); const lg = rp(t, bLong, 0.7, EIO); const N = ROSES.length; const lx = (k: number) => lerp(300, 1620, k / (N - 1)), ly = 690;
  const ekg = (() => { const pts: string[] = []; for (let k = 0; k <= 150; k++) { const x = lerp(xs[0] - 60, xs[4] + 60, k / 150); const ph = k % 15; const dead = x > xs[1] ? fl : 0; const spike = (1 - dead) * (ph === 7 ? -46 : ph === 8 ? 32 : ph === 9 ? -10 : 0); pts.push(`${k ? "L" : "M"}${x.toFixed(1)},${y + 130 + spike}`); } return pts.join(""); })();
  return <SV>
    <path d={`M${xs[0]},${y} H${xs[4]}`} stroke={W(0.25)} strokeWidth={1.5} strokeDasharray="4 9" opacity={e} />
    {xs.map((x, i) => <g key={i} opacity={e}><circle cx={x} cy={y} r={34} fill="rgba(4,9,13,0.55)" stroke={i === 1 ? C.peach : W(0.4)} strokeWidth={i === 1 ? 2.5 : 1.4} /><Tx x={x} y={y + 11} s={`Q${i + 1}`} size={28} c={i === 1 ? C.peach : W(0.6)} /></g>)}
    <Chip x={cx} y={cy - 70} r={30} t={t} col={GOLD} />
    {glowPath(ekg, fl > 0.5 ? NEG : POS, 2, rp(t, 0.2, 0.4))}
    <Burst t={t} at={bTwo} cx={xs[1]} cy={y} r0={34} r1={200} col={NEG} />
    {lg > 0 && <path d={`M${lx(0) - 20},${ly} H${lerp(lx(0) - 20, lx(N - 1) + 20, lg)}`} stroke={W(0.4)} strokeWidth={1.5} />}
    {ROSES.map((k, i) => { const a = rp(t, bLong + i * 0.08, 0.3); if (a <= 0) return null; const wr = rp(t, bWrong + i * 0.04, 0.3); const bl = rp(t, bInter + i * 0.05, 0.6, EIO); const x = lx(i);
      const rr = 14 + 26 * bl; const rose = Array.from({ length: 121 }, (_, j) => { const th = (j / 120) * Math.PI * 2; const r = rr * Math.cos(k * th + t * 0.5 * bl); return `${j ? "L" : "M"}${(x + r * Math.cos(th)).toFixed(1)},${(ly + r * Math.sin(th)).toFixed(1)}`; }).join("");
      return <g key={i} opacity={a}>{wr > 0 ? glowPath(rose, NEG, 1.4, 0.5 + 0.5 * wr) : <circle cx={x} cy={ly} r={12} fill="none" stroke={GOLD} strokeWidth={2} />}</g>; })}
  </SV>;
};
