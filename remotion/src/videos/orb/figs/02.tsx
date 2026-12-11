// ORB · 02_road — most strategies die; the channel as a crime scene; the published paper that "works"; I attacked it; five attacks.
import React from "react";
import { Svg, L, Hero, P, poly, W15, W30, W55, rp, lerp, c01, Tag, EIO, POS, NEG, C, display } from "../../gpt2/figs/A01";
import { rng, GOLD } from "../../gpt2/hooks";
import { hasLogo, LogoAt } from "../../gpt2/media";
import { Glow, BACK, noise } from "./01";
import { STEPS } from "../story";

const Rings: React.FC<{ x: number; y: number; t: number; at: number; c?: string; n?: number; R?: number }> = ({ x, y, t, at, c = C.peach, n = 3, R = 240 }) => <g>
  {Array.from({ length: n }, (_, k) => { const e = c01((t - at - k * 0.12) / 0.75); return e > 0 && e < 1 ? <circle key={k} cx={x} cy={y} r={14 + R * e} fill="none" stroke={c} strokeWidth={5 * (1 - e) + 1} opacity={1 - e} /> : null; })}</g>;

// ── 1 · "Most strategies I test on this channel die": 36 backtests rise, then one after another roll over and flatline (× at the end).
const DEAD = (() => Array.from({ length: 36 }, (_, k) => { const r = rng(300 + k); const peak = 0.25 + r() * 0.5, h = 0.25 + r() * 0.6; const n = 120; let w = 0;
  return { die: r(), pts: Array.from({ length: n + 1 }, (_, i) => { const u = i / n; w = w * 0.85 + (r() - 0.5) * 0.06; const up = u < peak ? h * Math.sin((u / peak) * Math.PI / 2) : h - (u - peak) / (1 - peak) * (h + 0.15 + r() * 0.02);
    return [u, up + w] as const; }) }; }))();
export const Graveyard: React.FC<{ t: number; bDie: number }> = ({ t, bDie }) => {
  const X = (u: number) => lerp(220, 1700, u), Y = (v: number) => 560 - v * 380; const dr = rp(t, 0.05, 1.2, EIO);
  return <Svg>
    <line x1={220} x2={1700} y1={Y(0)} y2={Y(0)} stroke={W55} strokeWidth={2} />
    <line x1={220} x2={1700} y1={Y(-0.18)} y2={Y(-0.18)} stroke={NEG} strokeOpacity={0.4} strokeDasharray="4 8" />
    {DEAD.map((d, k) => { const dieT = bDie - 0.6 + d.die * 1.0; const flat = rp(t, dieT, 0.5, EIO); const upto = Math.max(2, Math.floor(dr * d.pts.length));
      const ud = 0.42 + d.die * 0.45; const pts = d.pts.slice(0, upto).map(([u, v]) => { const s2 = c01((u - ud) / 0.12); const sm = s2 * s2 * (3 - 2 * s2); return [X(u), Y(lerp(v, -0.18, sm * flat))] as const; }); const end = pts[pts.length - 1]; const dead = flat >= 1;
      return <g key={k}><path d={poly(pts)} fill="none" stroke={dead ? NEG : k % 5 === 0 ? POS : "#fff"} strokeOpacity={dead ? 0.55 : 0.6} strokeWidth={2} />
        {dead && <path d={`M${end[0] - 9},${end[1] - 9} l18,18 M${end[0] + 9},${end[1] - 9} l-18,18`} stroke={NEG} strokeWidth={2.5} />}</g>; })}
    <g opacity={rp(t, bDie)}><Hero x={1700} y={300} s="✕" size={150} a="end" c={NEG} /></g>
  </Svg>;
};

// ── 2 · "less a channel and more a crime scene": chalk outline of a fallen equity curve, numbered evidence markers, the tape slides across.
const BODY = Array.from({ length: 60 }, (_, i) => { const u = i / 59; return [lerp(420, 1500, u), 610 - 220 * Math.sin(u * Math.PI * 0.9) * (1 - u * 0.3) + (u > 0.8 ? (u - 0.8) * 900 : 0) + 18 * Math.sin(u * 23)] as const; });
export const CrimeScene: React.FC<{ t: number; bCrime: number }> = ({ t, bCrime }) => {
  const ch = rp(t, 0.05, 1.0, EIO); const k = Math.max(2, Math.floor(ch * BODY.length)); const pts = BODY.slice(0, k);
  const tape = rp(t, bCrime - 0.2, 0.6, BACK); const markers: [number, number][] = [[560, 760], [900, 330], [1240, 760], [1560, 520]];
  return <Svg>
    {/* the floor grid in perspective */}
    {Array.from({ length: 13 }, (_, i) => <line key={`v${i}`} x1={960 + (i - 6) * 70} y1={260} x2={960 + (i - 6) * 300} y2={900} stroke={W15} />)}
    {Array.from({ length: 8 }, (_, i) => { const y = 260 + Math.pow(i / 7, 1.6) * 640; return <line key={`h${i}`} x1={0} x2={1920} y1={y} y2={y} stroke={W15} />; })}
    {/* chalk outline (double stroke) */}
    <path d={poly(pts)} fill="none" stroke="#fff" strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" opacity={0.9} />
    <path d={poly(pts)} fill="none" stroke="#04090D" strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
    <path d={poly(pts)} fill="none" stroke={NEG} strokeWidth={3} strokeLinecap="round" strokeDasharray="2 10" opacity={0.8} />
    {markers.map(([x, y], i) => { const e = rp(t, 0.6 + i * 0.25, 0.35, BACK); return <g key={i} opacity={c01(e)} transform={`translate(${x},${y}) scale(${e})`}>
      <path d="M-42,30 L0,-46 L42,30 Z" fill={GOLD} stroke="#0A0A0A" strokeWidth={2} /><text y={18} textAnchor="middle" fill="#0A0A0A" fontFamily={display} fontWeight={600} fontSize={40}>{i + 1}</text></g>; })}
    <g transform={`translate(${lerp(-2200, 0, tape)},0) rotate(-9 960 180)`}>
      <rect x={-200} y={140} width={2400} height={70} fill={GOLD} />
      {Array.from({ length: 9 }, (_, i) => <text key={i} x={-120 + i * 290} y={188} fill="#0A0A0A" fontFamily={display} fontWeight={700} fontSize={36} letterSpacing="0.08em">CRIME SCENE ✕</text>)}
    </g>
    <g transform={`translate(${lerp(2200, 0, rp(t, bCrime + 0.1, 0.6, BACK))},0) rotate(7 960 930)`}>
      <rect x={-200} y={880} width={2400} height={60} fill={GOLD} opacity={0.9} />
      {Array.from({ length: 9 }, (_, i) => <text key={i} x={-60 + i * 290} y={922} fill="#0A0A0A" fontFamily={display} fontWeight={700} fontSize={32} letterSpacing="0.08em">CRIME SCENE ✕</text>)}
    </g>
  </Svg>;
};

// ── 3 · "a published paper claimed a day trading strategy that actually works": the paper drops in, its figure draws, a stamp.
const PX = 640, PY = 120, PW = 640, PH = 760;
const Page: React.FC<{ t: number; curve: number; o?: number }> = ({ t, curve, o = 1 }) => {
  const pts = Array.from({ length: 50 }, (_, i) => { const u = i / 49; return [lerp(PX + 70, PX + PW - 70, u), PY + 640 - 190 * Math.pow(u, 1.6) - 14 * Math.sin(u * 19)] as const; }).filter((_, i) => i / 49 <= curve);
  return <g opacity={o}>
    <rect x={PX} y={PY} width={PW} height={PH} rx={14} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={3} />
    <rect x={PX + 70} y={PY + 70} width={PW - 140} height={16} rx={8} fill="#fff" opacity={0.85} />
    <rect x={PX + 120} y={PY + 104} width={PW - 240} height={16} rx={8} fill="#fff" opacity={0.85} />
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={PX + 70} y={PY + 170 + i * 30} width={(PW - 140) * (i === 6 ? 0.6 : 1)} height={8} rx={4} fill="#fff" opacity={0.3} />)}
    <line x1={PX + 70} x2={PX + PW - 70} y1={PY + 660} y2={PY + 660} stroke={W55} />
    <line x1={PX + 70} x2={PX + 70} y1={PY + 420} y2={PY + 660} stroke={W55} />
    {pts.length > 1 && <path d={poly(pts)} fill="none" stroke={POS} strokeWidth={4} />}
  </g>;
};
export const Paper: React.FC<{ t: number; bWorks: number }> = ({ t, bWorks }) => {
  const d = rp(t, 0, 0.6, BACK); const curve = rp(t, 1.0, Math.max(0.6, bWorks - 1.0), EIO); const st = rp(t, bWorks, 0.35, BACK);
  return <><Svg>
    <defs><Glow id="pp-g" s={8} /></defs>
    <g transform={`translate(0,${(1 - d) * -120})`} opacity={c01(d * 2)}><Page t={t} curve={curve} /></g>
    {st > 0 && <g transform={`translate(1150,700) rotate(-12) scale(${lerp(2.2, 1, c01(st))})`} opacity={c01(st)}>
      <circle r={110} fill="none" stroke={POS} strokeWidth={8} /><circle r={92} fill="none" stroke={POS} strokeWidth={2} />
      <path d="M-46,4 L-12,38 L52,-34" fill="none" stroke={POS} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /></g>}
    <Rings x={1150} y={700} t={t} at={bWorks + 0.2} c={POS} R={260} />
    <g opacity={rp(t, 0.4)}><Tag x={1560} y={250} s="2023" size={34} /><Tag x={1560} y={330} s="Zarattini · Aziz" size={28} /></g>
    {!hasLogo("ssrn") && <g opacity={rp(t, 0.3)}><Tag x={380} y={250} s="SSRN" size={34} /></g>}
    <g opacity={rp(t, 0.6)}><Tag x={380} y={560} s="day trading" size={30} /></g>
  </Svg><LogoAt slug="ssrn" t={t} at={0.3} x={380} y={250} h={70} /></>;
};

// ── 4 · "I didn't read it. I attacked it.": the reticle locks onto the paper; on "attacked" it shatters into shards.
const SH = (() => { const r = rng(4416); const out: { pts: [number, number][]; cx: number; cy: number; vx: number; vy: number; rot: number }[] = []; const nx = 5, ny = 6;
  const gp = (i: number, j: number) => { const ed = i === 0 || j === 0 || i === nx || j === ny; const q = rng(i * 31 + j * 7 + 3); return [PX + (i / nx) * PW + (ed ? 0 : (q() - 0.5) * 80), PY + (j / ny) * PH + (ed ? 0 : (q() - 0.5) * 80)] as [number, number]; };
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const a = gp(i, j), b = gp(i + 1, j), c = gp(i + 1, j + 1), d = gp(i, j + 1);
    for (const tri of [[a, b, c], [a, c, d]] as [number, number][][]) { const cx = (tri[0][0] + tri[1][0] + tri[2][0]) / 3, cy = (tri[0][1] + tri[1][1] + tri[2][1]) / 3; const ang = Math.atan2(cy - 500, cx - 960);
      out.push({ pts: tri, cx, cy, vx: Math.cos(ang) * (500 + r() * 700), vy: Math.sin(ang) * (400 + r() * 600) - 200, rot: (r() - 0.5) * 360 }); } }
  return out; })();
export const Attack: React.FC<{ t: number; bAtt: number }> = ({ t, bAtt }) => {
  const lock = rp(t, 0.05, 0.6, EIO); const hw = lerp(700, 360, lock), hh = lerp(560, 410, lock); const cx = PX + PW / 2, cy = PY + PH / 2; const br = c01((t - bAtt) / 0.9); const hit = t >= bAtt;
  const cr = (sx: number, sy: number) => <path key={`${sx}${sy}`} d={`M${cx + sx * hw},${cy + sy * hh - sy * 70} L${cx + sx * hw},${cy + sy * hh} L${cx + sx * hw - sx * 70},${cy + sy * hh}`} fill="none" stroke={NEG} strokeWidth={6} strokeLinecap="round" />;
  const sh = hit ? 0 : lock * 4 * noise(t, 2);
  return <Svg>
    {!hit && <g transform={`translate(${sh},0)`}><Page t={t} curve={1} /></g>}
    {hit && SH.map((s, i) => { const e = EIO(br); const dx = s.vx * e, dy = s.vy * e + 600 * e * e; return <g key={i} transform={`translate(${dx},${dy}) rotate(${s.rot * e} ${s.cx} ${s.cy})`} opacity={1 - c01((br - 0.5) * 2)}>
      <path d={`M${s.pts.map((p) => p.join(",")).join(" L")} Z`} fill="rgba(4,9,13,0.8)" stroke={i % 3 ? "#fff" : NEG} strokeWidth={2} /></g>; })}
    <g opacity={1 - rp(t, bAtt + 0.2, 0.4)}>{cr(-1, -1)}{cr(1, -1)}{cr(-1, 1)}{cr(1, 1)}
      <line x1={cx - hw - 200} x2={cx - hw - 20} y1={cy} y2={cy} stroke={NEG} strokeWidth={3} /><line x1={cx + hw + 20} x2={cx + hw + 200} y1={cy} y2={cy} stroke={NEG} strokeWidth={3} />
      <line x1={cx} x2={cx} y1={cy - hh - 20} y2={Math.max(10, cy - hh - 120)} stroke={NEG} strokeWidth={3} /></g>
    <Rings x={cx} y={cy} t={t} at={bAtt} c={NEG} n={4} R={520} />
    <g opacity={rp(t, bAtt + 0.1)}><Tag x={cx} y={cy + 20} s="attack" bg={NEG} size={44} /></g>
  </Svg>;
};

// ── 5 · roadmap overlay: "Five attacks" counter + a shock ring on every node as it is named.
export const RoadOverlay: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const N = STEPS.length; const P5 = (i: number) => { const u = i / (N - 1); return [lerp(300, 1620, u), 560 - Math.sin(u * Math.PI) * 170] as const; };
  const n = beats.filter((b) => t >= b).length; const e = rp(t, 0, 0.5, BACK);
  return <Svg>
    <g opacity={c01(e)} transform={`translate(960,${lerp(220, 200, e)})`}><Hero x={0} y={0} s="5" size={150} a="middle" c={C.peach} />
      {Array.from({ length: 5 }, (_, k) => <circle key={k} cx={-80 + k * 40} cy={50} r={9} fill={k < n ? NEG : "none"} stroke={k < n ? NEG : W55} strokeWidth={2} />)}</g>
    {beats.map((b, i) => { const [x, y] = P5(i); const g = rp(t, 0.1 + i * 0.1, 0.35, BACK) * (1 - rp(t, b, 0.3)); return g > 0 ? <circle key={`g${i}`} cx={x} cy={y} r={54 * g} fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={2} strokeDasharray="4 6" /> : null; })}
    {beats.map((b, i) => { const [x, y] = P5(i); return <Rings key={i} x={x} y={y} t={t} at={b} c={C.peach} n={2} R={170} />; })}
  </Svg>;
};
export { W30, P, L };
