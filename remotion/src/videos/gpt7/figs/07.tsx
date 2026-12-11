// gpt7 · 07_direction — new native figures: hard-hit shock rings (shared by 08/09), the zero hit, "neither do you" mirror,
// the tariff-announcement joke (podium + document radiating ↑↓, no names, no text) and the 1.6% ring that hands off to the "?".
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, rng, EIO } from "../../gpt2/hooks";
import { Svg, L, Hero, Arrow, arc, sector, ZeroRing } from "../../gpt2/figs/A08";
import { MKTS } from "../data";
import { QMark } from "../story";

const W = (a: number) => `rgba(255,255,255,${a})`;

/** Hard-hit shock: 3 expanding rings + a short flash disk at (x, y), starting at local time `at`. Use inside an <svg>. */
export const Shock: React.FC<{ t: number; at: number; x: number; y: number; c?: string; R?: number }> = ({ t, at, x, y, c = C.peach, R = 420 }) => {
  const f = c01((t - at) / 0.35);
  return <g>
    {f > 0 && f < 1 && <circle cx={x} cy={y} r={30 + 90 * f} fill={c} opacity={0.35 * (1 - f)} />}
    {[0, 1, 2].map((k) => { const e = c01((t - at - k * 0.1) / 0.8); return e > 0 && e < 1 ? <circle key={k} cx={x} cy={y} r={20 + R * e} fill="none" stroke={c} strokeWidth={6 * (1 - e) + 1} opacity={1 - e} /> : null; })}
  </g>;
};

/** thatzero · the radar collapses onto the r = 0 ring right on the cue (shock), coin-flip arrows from `bFlip`. */
export const ZeroHit: React.FC<{ t: number; bFlip: number }> = ({ t, bFlip }) => <>
  <ZeroRing t={t + 0.45} beats={[bFlip + 0.45]} />
  <Svg><Shock t={t} at={0} x={960} y={450} c="#fff" R={480} /></Svg>
</>;

// a small radar "0" (8 spokes, polygon on the r = 0 ring) — the model's zero, reused in the mirror
const MiniZero: React.FC<{ cx: number; cy: number; R: number; e: number; col?: string }> = ({ cx, cy, R, e, col = C.peach }) => {
  const r0 = R / 2; const q = rng(31);
  const poly = MKTS.map((_, i) => { const a = -Math.PI / 2 + (i / 8) * Math.PI * 2; const rr = r0 * (1 + (q() - 0.5) * 0.06); return `${cx + Math.cos(a) * rr},${cy + Math.sin(a) * rr}`; }).join(" ");
  return <g opacity={e}>
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.16)} />
    {MKTS.map((_, i) => { const a = -Math.PI / 2 + (i / 8) * Math.PI * 2; return <line key={i} x1={cx} y1={cy} x2={cx + Math.cos(a) * R} y2={cy + Math.sin(a) * R} stroke={W(0.18)} />; })}
    <polygon points={poly} fill={col} fillOpacity={0.16} stroke={col} strokeWidth={3} />
    <Hero x={cx} y={cy + R * 0.2} s="0" size={R * 0.62} />
  </g>;
};

/** you · "Neither do you": a mirror line; the model's zero on the left, the viewer (head + shoulders) on the right with the same zero. */
export const MirrorZero: React.FC<{ t: number }> = ({ t }) => {
  const m = rp(t, 0, 0.35, EIO), v = rp(t, 0.15, 0.45, EIO), z = rp(t, 0.35, 0.4, EIO); const hx = 1360, hy = 360;
  const q = rng(5); const fl = Array.from({ length: 10 }, () => q() < 0.5);
  return <Svg>
    <line x1={960} x2={960} y1={lerp(470, 150, m)} y2={lerp(470, 820, m)} stroke={W(0.55)} strokeWidth={2} strokeDasharray="10 10" />
    {/* the model's zero (left) */}
    <MiniZero cx={560} cy={440} R={230} e={m} />
    {/* the viewer: head circle + shoulders arc, drawn white; the same zero ring sits on the head */}
    <g opacity={v}>
      <circle cx={hx} cy={hy + 70} r={92} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={4} />
      <path d={`M${hx - 240},${hy + 470} C${hx - 230},${hy + 250} ${hx - 110},${hy + 200} ${hx},${hy + 200} C${hx + 110},${hy + 200} ${hx + 230},${hy + 250} ${hx + 240},${hy + 470}`} fill="rgba(4,9,13,0.4)" stroke="#fff" strokeWidth={4} />
    </g>
    <g opacity={z}>
      <circle cx={hx} cy={hy + 70} r={150} fill="none" stroke={C.peach} strokeWidth={3} strokeDasharray="6 8" />
      <Hero x={hx} y={hy + 112} s="0" size={120} c={C.peach} />
      {fl.map((up, i) => { const a = -Math.PI + 0.12 + (i / 9) * (Math.PI - 0.24); const rr = 205; const x = hx + Math.cos(a) * rr, y = hy + 70 + Math.sin(a) * rr; const e = rp(t, 0.45 + i * 0.05, 0.25);
        return <Arrow key={i} x1={x} y1={y + (up ? 14 : -14)} x2={x} y2={y + (up ? -14 : 14)} c={up ? POS : NEG} w={3} h={11} o={e} />; })}
    </g>
    {/* reflection rays between the two zeros */}
    <g opacity={z * 0.6}>{[-1, 0, 1].map((k) => <path key={k} d={`M${560 + 120},${440 + k * 60} Q960,${440 + k * 110} ${hx - 160},${hy + 70 + k * 60}`} fill="none" stroke={C.peach} strokeWidth={2} strokeDasharray="4 8" />)}</g>
  </Svg>;
};

/** tariff · a press podium, a document with a seal rises and writes itself; on "announcement" it radiates ↑ and ↓ arrows and the tape behind jerks.
 *  b = [doc, writing, announcement] (local s). No names, no text. */
export const TariffPodium: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cx = 960, py = 660; const pod = rp(t, 0, 0.5, EIO), doc = rp(t, b[0], 0.6, EIO), wr = rp(t, b[1], 1.0, EIO), boom = rp(t, b[2], 0.25); const bt = Math.max(0, t - b[2]);
  const dy = lerp(py - 40, py - 320, doc); const q = rng(909);
  // background tape: a calm path that jerks up/down after the announcement
  const tape = Array.from({ length: 90 }, (_, i) => { const x = 160 + i * 18.2; const calm = Math.sin(i * 0.7) * 6 + (q() - 0.5) * 8; const shock = i > 44 ? Math.sin((i - 44) * 0.9 + bt * 7) * (40 + 120 * Math.exp(-((i - 44) / 20))) * boom : 0; return [x, 300 + calm + shock] as const; });
  return <Svg>
    <path d={tape.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ")} fill="none" stroke={W(0.22 + 0.35 * boom)} strokeWidth={2.5} opacity={pod} />
    {/* arrows radiating from the document */}
    {Array.from({ length: 16 }, (_, i) => { const a = -Math.PI + (i / 15) * Math.PI; const up = i % 2 === 0; const d0 = 200, d1 = d0 + 240 * c01(bt / 0.9); const x = cx + Math.cos(a) * d0 * 1.5, y = dy + Math.sin(a) * d0 * 0.55; const x2 = cx + Math.cos(a) * d1 * 1.5, y2 = dy + Math.sin(a) * d1 * 0.55;
      if (boom <= 0) return null; const mx = (x + x2) / 2, my = (y + y2) / 2;
      return <g key={i} opacity={boom * (1 - 0.5 * c01((bt - 1.2) / 0.8))}><line x1={x} y1={y} x2={x2} y2={y2} stroke={up ? POS : NEG} strokeOpacity={0.35} strokeWidth={2} strokeDasharray="4 8" />
        <Arrow x1={mx} y1={my + (up ? 22 : -22)} x2={mx} y2={my + (up ? -22 : 22)} c={up ? POS : NEG} w={5} h={16} /></g>; })}
    {/* document */}
    <g opacity={doc} transform={`translate(${cx},${dy}) rotate(${lerp(-8, 0, doc)})`}>
      <rect x={-120} y={-150} width={240} height={300} rx={14} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={4} />
      {Array.from({ length: 7 }, (_, k) => { const w = (k === 0 ? 120 : 170 - (k % 3) * 22) * c01(wr * 7 - k); return <rect key={k} x={-90} y={-112 + k * 30} width={Math.max(0, w)} height={9} rx={4.5} fill={k === 0 ? C.peach : W(0.7)} />; })}
      <circle cx={60} cy={100} r={30} fill="none" stroke={NEG} strokeWidth={4} opacity={wr} /><circle cx={60} cy={100} r={18} fill={NEG} fillOpacity={0.5} opacity={wr} />
      <path d="M-90,100 C-70,80 -50,120 -30,96 S0,110 10,98" fill="none" stroke="#fff" strokeWidth={3} opacity={wr} />
    </g>
    {boom > 0 && <Shock t={t} at={b[2]} x={cx} y={dy} c={C.peach} R={520} />}
    {/* podium + mic */}
    <g opacity={pod} transform={`translate(0,${(1 - pod) * 40})`}>
      <path d={`M${cx - 190},${py} L${cx + 190},${py} L${cx + 150},${py + 250} L${cx - 150},${py + 250} Z`} fill="rgba(4,9,13,0.75)" stroke="#fff" strokeWidth={4} />
      <rect x={cx - 210} y={py - 18} width={420} height={22} rx={8} fill="rgba(4,9,13,0.8)" stroke="#fff" strokeWidth={3} />
      <circle cx={cx} cy={py + 115} r={44} fill="none" stroke={C.peach} strokeWidth={3} /><path d={`M${cx},${py + 80} L${cx + 10},${py + 108} L${cx + 40},${py + 110} L${cx + 16},${py + 128} L${cx + 25},${py + 156} L${cx},${py + 138} L${cx - 25},${py + 156} L${cx - 16},${py + 128} L${cx - 40},${py + 110} L${cx - 10},${py + 108} Z`} fill={C.peach} />
      <path d={`M${cx + 120},${py - 18} Q${cx + 150},${py - 90} ${cx + 110},${py - 140}`} fill="none" stroke="#fff" strokeWidth={4} />
      <rect x={cx + 92} y={py - 172} width={34} height={44} rx={17} fill="#fff" />
    </g>
  </Svg>;
};

/** so / notq · the 1.6% ring: the error disk with its 1.6% wedge; on "noise" the rim shivers; on "notq" the story "?" lands in the centre. b = [noise, notq] */
export const OnePctQ: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 760, cy = 470, R = 280; const ring = rp(t, 0, 0.7, EIO); const nz = rp(t, b[0], 0.3) * (1 - rp(t, b[1], 0.4)); const qa = rp(t, b[1], 0.5);
  const h = (2.88 * Math.PI) / 180 * 1.6; const q = rng(16);
  const rim = Array.from({ length: 181 }, (_, i) => { const a = (i / 180) * Math.PI * 2; const j = nz * (Math.sin(i * 7.3 + t * 40) * 9 + (q() - 0.5) * 14); return [cx + Math.cos(a) * (R + j), cy + Math.sin(a) * (R + j)] as const; });
  return <Svg>
    {Array.from({ length: 64 }, (_, i) => { const a = (i / 64) * Math.PI * 2; return <line key={i} x1={cx + Math.cos(a) * 60} y1={cy + Math.sin(a) * 60} x2={cx + Math.cos(a) * R * ring} y2={cy + Math.sin(a) * R * ring} stroke="#fff" strokeOpacity={0.08 * (1 - qa * 0.6)} />; })}
    <path d={rim.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ")} fill="#fff" fillOpacity={0.05 * ring} stroke="#fff" strokeWidth={3} opacity={ring * (1 - qa * 0.5)} />
    <path d={sector(cx + 30 * ring, cy, R, -h, h)} fill={C.peach} opacity={ring * (1 - 0.55 * qa)} />
    <path d={arc(cx, cy, R + 40, -h * 3, h * 3)} fill="none" stroke={C.peach} strokeWidth={3} opacity={ring} />
    <Hero x={1360} y={cy - 40} s="1.6%" size={150} c={C.peach} o={rp(t, 0.1) * (1 - qa * 0.4)} />
    <L x={1360} y={cy + 20} s="lower error" o={rp(t, 0.3) * (1 - qa)} size={30} />
    <g opacity={nz}>{Array.from({ length: 40 }, (_, i) => { const x = 1180 + i * 9; const y = cy + 110 + Math.sin(i * 1.9 + t * 30) * 22 * ((i * 37) % 7) / 7; return <circle key={i} cx={x} cy={y} r={3} fill="#fff" opacity={0.7} />; })}</g>
    {qa > 0 && <QMark t={t} at={b[1]} x={cx} y={cy} size={300} fs={false} />}
  </Svg>;
};
