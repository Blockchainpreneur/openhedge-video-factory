// TN2 v1 · 07_title — native figures. I checked the title claim against the organiser's tables.
// Numbers (data.ts SRC + narration only): 12 top-five finishes (11 if a duplicated line is merged), 2 wins (+94.5% / +219.1%), 4 annual-forex 2nd places
// (229.2, 245.7, 81.5, 202.1), 2026 interim 352.7% vs 318% (Nuoyi Shi), the video's 305.1%. Never "12 wins"/"12 titles". No real photos.
import React from "react";
import { Svg, Lb, Big, Pill, dr, count, TickRing, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, C, display } from "../../bots/motifs";
import { QMark } from "../../bots/story";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { Ambient } from "../../bots3/figs/03";
import { SRC } from "../data";

type B = Record<string, number>;
const f1 = (v: number) => (Math.round(v * 10) / 10).toFixed(1);
const pop = (t: number, at: number) => (t < at ? 0.9 : 0.88 + 0.12 * slam(t, at));
const SILVER = "#C9D3DC";
const F: React.FC<{ t: number; seed?: number; children?: React.ReactNode }> = ({ t, seed = 31, children }) => <Svg><Ambient t={t} seed={seed} />{children}</Svg>;
const Flow: React.FC<{ t: number; x0: number; y0: number; x1: number; y1: number; n?: number; c?: string; o?: number; sp?: number }> = ({ t, x0, y0, x1, y1, n = 8, c = W(0.5), o = 0.5, sp = 0.3 }) =>
  <g opacity={o}>{Array.from({ length: n }, (_, i) => { const u = ((i / n) + t * sp) % 1; return <circle key={i} cx={lerp(x0, x1, u)} cy={lerp(y0, y1, u) + 5 * Math.sin(t * 2 + i)} r={3.4} fill={c} />; })}</g>;

/** 12-notch ring: lit[i] = 0..1 lighting, col[i] optional colour, dashed index, ang[i] optional override angle. */
const Ring12: React.FC<{ t: number; x: number; y: number; r: number; lit: (i: number) => number; col?: (i: number) => string; dashed?: (i: number) => number; ang?: (i: number) => number; len?: number; sw?: number }> =
  ({ t, x, y, r, lit, col, dashed, ang, len = 40, sw = 9 }) => <g>
    <circle cx={x} cy={y} r={r - 6} fill="none" stroke={W(0.16)} strokeWidth={1.4} strokeDasharray="2 8" transform={`rotate(${t * 5} ${x} ${y})`} />
    {Array.from({ length: 12 }, (_, i) => { const a = ang ? ang(i) : -Math.PI / 2 + (i / 12) * Math.PI * 2; const l = lit(i); const dsh = dashed ? dashed(i) : 0; const c = col ? col(i) : POS;
      const x0 = x + Math.cos(a) * (r - len / 2), y0 = y + Math.sin(a) * (r - len / 2), x1 = x + Math.cos(a) * (r + len / 2), y1 = y + Math.sin(a) * (r + len / 2);
      return <g key={i}><line x1={x0} y1={y0} x2={x1} y2={y1} stroke={W(0.22)} strokeWidth={sw} strokeLinecap="round" />
        {l > 0 && <line x1={x0} y1={y0} x2={x1} y2={y1} stroke={c} strokeWidth={sw} strokeLinecap="round" opacity={l} strokeDasharray={dsh > 0 ? "5 9" : undefined} />}
        {l > 0 && l < 1 && <circle cx={x1} cy={y1} r={10 + 26 * l} fill="none" stroke={c} strokeOpacity={0.5 * (1 - l)} strokeWidth={2} />}</g>; })}
  </g>;

const Medal: React.FC<{ x: number; y: number; r?: number; c: string; s: string; k: number; t: number }> = ({ x, y, r = 76, c, s, k, t }) =>
  <g transform={`translate(${x},${y}) scale(${0.6 + 0.4 * k})`} opacity={k}>
    <path d={`M${-r * 0.45},${-r * 0.8} L${-r * 0.7},${-r * 1.55} L${-r * 0.2},${-r * 1.2} Z M${r * 0.45},${-r * 0.8} L${r * 0.7},${-r * 1.55} L${r * 0.2},${-r * 1.2} Z`} fill={c} fillOpacity={0.25} stroke={c} strokeWidth={2.4} strokeLinejoin="round" />
    <circle r={r + 14} fill="none" stroke={c} strokeOpacity={0.3} strokeWidth={2} strokeDasharray="6 10" transform={`rotate(${t * 20})`} />
    <circle r={r} fill="rgba(4,9,13,0.75)" stroke={c} strokeWidth={5} /><circle r={r - 14} fill={c} fillOpacity={0.14} stroke={c} strokeWidth={1.6} />
    <text y={r * 0.2} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={r * 0.6} fontWeight={400}>{s}</text>
  </g>;

// ═════════ claim · the video says twelve.  b = {says, twelve, video}
export const Claim07: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cx = 960, cy = 480;
  return <F t={t} seed={33}>
    <Ring12 t={t} x={cx} y={cy} r={290} lit={(i) => rp(t, b.says + 0.06 * i, 0.3)} len={46} />
    <circle cx={cx} cy={cy} r={360} fill="none" stroke={W(0.12)} strokeDasharray="2 9" transform={`rotate(${-t * 6} ${cx} ${cy})`} />
    <g transform={`translate(${cx},${cy}) scale(${pop(t, b.twelve)}) translate(${-cx},${-cy})`} opacity={rp(t, b.twelve - 0.05, 0.12)}><Big x={cx} y={cy + 100} s="12" size={320} /></g>
    {t >= b.twelve && <><Rings x={cx} y={cy} t={t} at={b.twelve} c={POS} R={420} n={3} /><Rays x={cx} y={cy} t={t} at={b.twelve} c={POS} n={24} r0={320} r1={150} /></>}
    <g opacity={rp(t, b.video - 0.05, 0.3)} transform={`translate(0,${(1 - rp(t, b.video, 0.4, EZ)) * 22})`}><Pill x={cx} y={880} s="the video's count" size={42} /></g>
  </F>;
};

// ═════════ tables · a magnifier sweeps rows of the organiser's tables (no numbers).  b = {opened, tables}
export const Tables07: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const rows = 8; const my = 330 + (0.5 + 0.5 * Math.sin(t * 2.6 - 1.2)) * 440;
  return <F t={t} seed={35}>
    <g opacity={0.55}><Big x={190} y={190} s="12" size={110} c={W(0.7)} /></g>
    <g opacity={rp(t, b.tables - 0.1, 0.3)} transform={`translate(0,${(1 - rp(t, b.tables, 0.4, EZ)) * 22})`}><Pill x={960} y={200} s="organiser's tables" size={44} /></g>
    <rect x={500} y={290} width={920} height={rows * 62 + 40} rx={20} fill="rgba(4,9,13,0.5)" stroke={W(0.35)} strokeWidth={2} opacity={rp(t, b.opened - 0.1, 0.4)} />
    {Array.from({ length: rows }, (_, i) => { const a = EZ(rp(t, b.opened + 0.07 * i, 0.3)); const y = 340 + i * 62; const near = Math.abs(y - my) < 50;
      return <g key={i} opacity={a}>
        <rect x={530} y={y - 18} width={64} height={30} rx={8} fill="none" stroke={W(0.4)} strokeWidth={2} />
        <line x1={640} x2={640 + 300 + ((i * 53) % 90)} y1={y - 3} y2={y - 3} stroke={near ? "#fff" : W(0.35)} strokeWidth={near ? 5 : 3} strokeLinecap="round" strokeDasharray="14 8" strokeDashoffset={-t * 10} />
        <line x1={1160} x2={1160 + 120 + ((i * 37) % 70)} y1={y - 3} y2={y - 3} stroke={near ? POS : W(0.25)} strokeWidth={near ? 5 : 3} strokeLinecap="round" strokeDasharray="8 8" strokeDashoffset={-t * 10} />
      </g>; })}
    <g transform={`translate(${940 + 120 * Math.sin(t * 1.3)},${my})`} opacity={rp(t, b.tables - 0.3, 0.3)}>
      <circle r={74} fill="rgba(255,255,255,0.05)" stroke="#fff" strokeWidth={5} /><line x1={52} y1={52} x2={120} y2={120} stroke="#fff" strokeWidth={9} strokeLinecap="round" />
    </g>
  </F>;
};

// ═════════ tw · twelve top-five finishes; eleven if one is listed twice.  b = {twelve, top, eleven, twice}
export const Tw07: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cx = 640, cy = 540, merge = EZ(rp(t, b.twice - 0.5, 0.5)); const dash = rp(t, b.eleven - 0.2, 0.4);
  const base = (i: number) => -Math.PI / 2 + (i / 12) * Math.PI * 2;
  return <F t={t} seed={37}>
    <Ring12 t={t} x={cx} y={cy} r={250} lit={(i) => rp(t, b.twelve + 0.1 * i, 0.3)} dashed={(i) => (i === 11 ? dash : 0)} ang={(i) => (i === 11 ? lerp(base(11), base(10) + 0.06, merge) : base(i))} />
    <g transform={`translate(${cx},${cy}) scale(${pop(t, b.twelve + 0.5)}) translate(${-cx},${-cy})`} opacity={rp(t, b.twelve + 0.4, 0.2)}><Big x={cx} y={cy + 50} s="12" size={190} /></g>
    <Lb x={cx} y={cy + 135} s="top five" size={40} c={W(0.7)} o={rp(t, b.top, 0.3)} />
    {t >= b.twelve && <Rings x={cx} y={cy} t={t} at={b.twelve} c={POS} R={330} n={2} />}
    <g opacity={rp(t, b.eleven - 0.1, 0.25)} transform={`translate(1330,500) scale(${pop(t, b.eleven)}) translate(-1330,-500)`}><Big x={1330} y={560} s="11" size={250} c={GOLD} /></g>
    <g opacity={rp(t, b.eleven + 0.2, 0.3)}><Pill x={1330} y={680} s="if merged" size={44} bg={GOLD} /></g>
    {t >= b.eleven && <Rings x={1330} y={500} t={t} at={b.eleven} c={GOLD} R={230} n={2} />}
    <g opacity={rp(t, b.eleven, 0.4)}><path d={`M${cx + 250},${cy - 40} C${cx + 480},${cy - 160} ${cx + 560},${cy - 120} 1180,${cy - 70}`} fill="none" stroke={W(0.3)} strokeWidth={2} strokeDasharray="4 8" strokeDashoffset={-t * 20} /></g>
    <Flow t={t} x0={cx + 270} y0={cy} x1={1180} y1={cy + 10} n={7} c={GOLD} o={0.4 * rp(t, b.eleven, 0.4)} />
  </F>;
};

// ═════════ two · two gold wins pulled out of the ring.  b = {two, wins, global, y1, p1, y2, p2}
export const Two07: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const rx = 380, ry = 540, r = 190; const A = { x: 1010, y: 460 }, Bm = { x: 1520, y: 460 };
  const k1 = EZ(rp(t, b.two + 0.1, 0.5)), k2 = EZ(rp(t, b.wins - 0.1, 0.5)); const fl1 = EZ(rp(t, b.two + 0.25, 0.8)), fl2 = EZ(rp(t, b.wins + 0.1, 0.8));
  const base = (i: number) => -Math.PI / 2 + (i / 12) * Math.PI * 2;
  const nx = (i: number, rr: number) => [rx + Math.cos(base(i)) * rr, ry + Math.sin(base(i)) * rr] as const;
  const v1 = count(t, b.y1, b.p1 - b.y1, 94.5), v2 = count(t, b.y2, b.p2 - b.y2, 219.1);
  const card = (c: { x: number; y: number }, slot: number, fl: number, from: number, season: string, tm: number, v: number, kk: number) => {
    const [sx, sy] = nx(from, r); const fx = lerp(sx, c.x, fl), fy = lerp(sy, c.y, fl) - 120 * Math.sin(fl * Math.PI);
    return <g>
      <g opacity={slot}><circle cx={c.x} cy={c.y} r={90} fill="none" stroke={GOLD} strokeWidth={2.6} strokeDasharray="8 9" strokeDashoffset={-t * 14} /></g>
      {fl < 1 && fl > 0 && <circle cx={fx} cy={fy} r={16} fill={GOLD} />}
      <Medal x={c.x} y={c.y} c={GOLD} s="1st" k={c01((fl - 0.88) / 0.12)} t={t} />
      <g opacity={rp(t, tm - 0.05, 0.3)}>
        <Lb x={c.x} y={c.y + 150} s={season} size={46} c="#fff" />
        <g transform={`translate(${c.x},${c.y + 270}) scale(${pop(t, tm + (kk > 0 ? kk : 0))}) translate(${-c.x},${-(c.y + 270)})`}><Big x={c.x} y={c.y + 270} s={`+${f1(v)}%`} size={104} c={GOLD} /></g>
      </g>
    </g>;
  };
  return <F t={t} seed={39}>
    <Ring12 t={t} x={rx} y={ry} r={r} len={34} sw={8} lit={(i) => (i === 0 ? 1 - fl1 : i === 5 ? 1 - fl2 : 0.45)} col={() => POS} />
    <Lb x={rx} y={ry + 12} s="12" size={110} c={W(0.5)} />
    {[0, 5].map((i) => { const [px, py] = nx(i, r); const a = i === 0 ? k1 : k2; return <circle key={i} cx={px} cy={py} r={11 + 5 * Math.sin(t * 6)} fill={GOLD} opacity={a * (i === 0 ? 1 - fl1 : 1 - fl2)} />; })}
    <g opacity={rp(t, b.global - 0.1, 0.3)} transform={`translate(0,${(1 - rp(t, b.global, 0.4, EZ)) * 22})`}><Pill x={1260} y={200} s="Global Cup forex" size={44} /></g>
    {card(A, k1, fl1, 0, "2021–22", b.y1, v1, 0)}
    {card(Bm, k2, fl2, 5, "2022–23", b.y2, v2, 0)}
    <Flow t={t} x0={rx + r + 30} y0={ry} x1={A.x - 110} y1={A.y} n={6} c={GOLD} o={0.35 * k1} />
    <Flow t={t} x0={A.x + 110} y0={A.y} x1={Bm.x - 110} y1={Bm.y} n={6} c={GOLD} o={0.3 * k2} />
  </F>;
};

// ═════════ sec · four silver 2nd medals on 2021, 2022, 2023, 2025.  b = {four, annual, m: [4 times]}
export const Sec07: React.FC<{ t: number; b: { four: number; annual: number; m: number[] } }> = ({ t, b }) => {
  const Y = [2021, 2022, 2023, 2025]; const x0 = 420;
  return <F t={t} seed={41}>
    <g opacity={rp(t, b.annual - 0.1, 0.3)} transform={`translate(0,${(1 - rp(t, b.annual, 0.4, EZ)) * 22})`}><Pill x={960} y={230} s="annual forex" size={46} /></g>
    <line x1={x0 - 120} x2={x0 + 360 * 3 + 120} y1={700} y2={700} stroke={W(0.3)} strokeWidth={2} opacity={rp(t, b.four - 0.2, 0.4)} />
    {Y.map((y, i) => { const tm = b.m[i]; const k = EZ(rp(t, tm - 0.1, 0.4)); const x = x0 + i * 360;
      return <g key={y}>
        <Medal x={x} y={500} c={SILVER} s="2nd" k={k} t={t} />
        <circle cx={x} cy={700} r={9} fill={SILVER} opacity={k} />
        <Lb x={x} y={770} s={`${y}`} size={52} c="#fff" o={k} />
        {t >= tm && <Rings x={x} y={500} t={t} at={tm} c={SILVER} R={150} n={2} />}
      </g>; })}
    <Flow t={t} x0={x0 - 100} y0={700} x1={x0 + 360 * 3 + 100} y1={700} n={12} c={SILVER} o={0.3 * rp(t, b.four, 0.5)} sp={0.12} />
  </F>;
};

// ═════════ fx · four bars on ONE scale, each counting on its spoken number.  b = {y: [4 year-word times], land: [4 landing times]}
export const Fx07: React.FC<{ t: number; b: { y: number[]; land: number[]; annual: number } }> = ({ t, b }) => {
  const V = SRC.second.map((s) => s.pct); const SC = 2.0, base = 800, bw = 150; const xs = [480, 800, 1120, 1440];
  return <F t={t} seed={43}>
    <g opacity={0.9}><Pill x={960} y={170} s="annual forex · 2nd" size={40} /></g>
    <line x1={300} x2={1620} y1={base} y2={base} stroke={W(0.35)} strokeWidth={2} />
    {[0, 1, 2, 3].map((i) => { const v = count(t, b.y[i] + 0.2, b.land[i] - b.y[i] - 0.2, V[i]); const h = v * SC; const a = rp(t, b.y[i] - 0.1, 0.3); const done = t >= b.land[i]; const x = xs[i];
      return <g key={i}>
        <g opacity={a}>
          <rect x={x - bw / 2} y={base - h} width={bw} height={h} rx={10} fill={SILVER} fillOpacity={0.16} stroke={SILVER} strokeWidth={3} />
          <rect x={x - bw / 2} y={base - h} width={bw} height={Math.min(h, 10)} rx={5} fill={SILVER} fillOpacity={0.6} />
          <g transform={`translate(${x},${base - h - 34}) scale(${done ? pop(t, b.land[i]) : 1}) translate(${-x},${-(base - h - 34)})`}><Big x={x} y={base - h - 22} s={`${f1(v)}%`} size={64} /></g>
          <Lb x={x} y={base + 62} s={`${SRC.second[i].y}`} size={46} c="#fff" />
          <Lb x={x} y={base - 22} s="2nd" size={30} c={SILVER} o={h > 120 ? 0.8 : 0} />
        </g>
      </g>; })}
    <Flow t={t} x0={300} y0={base + 14} x1={1620} y1={base + 14} n={14} c={W(0.5)} o={0.25} sp={0.1} />
  </F>;
};

// ═════════ both · twelve podiums, two wins, check marks.  b = {twelve, two, numbers, real}
const Check: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => <g transform={`translate(${x},${y}) scale(${k})`} opacity={k}><circle r={38} fill={POS} /><path d="M-16,2 L-5,14 L18,-12" fill="none" stroke="#0A0A0A" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /></g>;
export const Both07: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  return <F t={t} seed={45}>
    <Ring12 t={t} x={600} y={470} r={230} lit={(i) => rp(t, b.twelve + 0.03 * i, 0.3) * 0.5} len={26} sw={6} />
    <g transform={`translate(600,470) scale(${pop(t, b.twelve)}) translate(-600,-470)`} opacity={rp(t, b.twelve - 0.05, 0.12)}><Big x={600} y={540} s="12" size={270} /></g>
    <Lb x={600} y={760} s="podiums" size={56} c={W(0.85)} o={rp(t, b.podiums - 0.1, 0.3)} />
    {t >= b.twelve && <Rings x={600} y={470} t={t} at={b.twelve} c="#fff" R={300} n={2} />}
    {[0, 1].map((i) => <circle key={i} cx={1250 + i * 150} cy={300} r={22} fill={GOLD} opacity={rp(t, b.two + 0.1 * i, 0.3)} transform={`translate(0,${4 * Math.sin(t * 2 + i)})`} />)}
    <g transform={`translate(1330,470) scale(${pop(t, b.two)}) translate(-1330,-470)`} opacity={rp(t, b.two - 0.05, 0.12)}><Big x={1330} y={540} s="2" size={270} c={GOLD} /></g>
    <Lb x={1330} y={760} s="wins" size={56} c={W(0.85)} o={rp(t, b.wins - 0.1, 0.3)} />
    {t >= b.two && <Rings x={1330} y={470} t={t} at={b.two} c={GOLD} R={300} n={2} />}
    <Check x={880} y={650} k={EZ(rp(t, b.numbers, 0.35))} /><Check x={1620} y={650} k={EZ(rp(t, b.real, 0.35))} />
    <Flow t={t} x0={700} y0={900} x1={1500} y1={900} n={10} c={POS} o={0.25} sp={0.15} />
  </F>;
};

// ═════════ now · 2026 interim 352.7% (vs the video's 305.1%), then 318% (Nuoyi Shi).  b = {y26, dec, place, num, land, interim, notaud, second, land2}
export const Now07: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const SC = 1.5, base = 800, bw = 190; const xa = 700, xb = 1300;
  const vA = count(t, b.num, b.land - b.num, 352.7), hA = vA * SC; const vB = count(t, b.second, b.land2 - b.second, 318), hB = vB * SC;
  const tick = base - 305.1 * SC; const tk = rp(t, b.place, 0.5, EZ);
  return <F t={t} seed={47}>
    <g opacity={rp(t, b.y26 - 0.1, 0.4)}><Lb x={xa} y={base + 62} s="2026" size={52} c="#fff" /></g>
    <line x1={300} x2={1700} y1={base} y2={base} stroke={W(0.35)} strokeWidth={2} />
    {/* A: Patrick Nill, interim */}
    <g opacity={rp(t, b.num - 0.1, 0.3)}>
      <rect x={xa - bw / 2} y={base - hA} width={bw} height={hA} rx={12} fill={POS} fillOpacity={0.18} stroke={POS} strokeWidth={3.5} strokeDasharray={t >= b.interim ? "14 8" : undefined} strokeDashoffset={-t * 12} />
      <g transform={`translate(${xa},${base - hA - 40}) scale(${t >= b.land ? pop(t, b.land) : 1}) translate(${-xa},${-(base - hA - 40)})`}><Big x={xa} y={base - hA - 24} s={`${f1(vA)}%`} size={96} c={POS} /></g>
      <Lb x={xa} y={base - hA + 64} s="1st" size={44} c={GOLD} o={rp(t, b.place, 0.3)} />
    </g>
    {/* the video's 305.1 as a dim tick */}
    <g opacity={tk * 0.8}>
      <line x1={xa - bw / 2 - 90} x2={xa + bw / 2 + 80} y1={tick} y2={tick} stroke={W(0.75)} strokeWidth={2.6} strokeDasharray="8 7" strokeDashoffset={-t * 10} />
      <text x={xa + bw / 2 + 96} y={tick + 10} fill={W(0.6)} fontFamily={display} fontSize={30}>305.1% (the video)</text>
    </g>
    {/* tags */}
    <g opacity={rp(t, b.dec - 0.1, 0.3)} transform={`translate(0,${(1 - rp(t, b.dec, 0.4, EZ)) * 20})`}><Pill x={330} y={420} s="Dec 1" size={40} /></g>
    <g opacity={rp(t, b.interim - 0.1, 0.3)} transform={`translate(0,${(1 - rp(t, b.interim, 0.4, EZ)) * 20})`}><Pill x={330} y={500} s="interim" size={40} bg={GOLD} /></g>
    <g opacity={rp(t, b.notaud - 0.1, 0.3)} transform={`translate(0,${(1 - rp(t, b.notaud, 0.4, EZ)) * 20})`}><Pill x={330} y={580} s="not audited" size={40} bg={C.peach} /></g>
    {/* B: second place */}
    <g opacity={rp(t, b.second - 0.1, 0.3)}>
      <rect x={xb - bw / 2} y={base - hB} width={bw} height={hB} rx={12} fill={SILVER} fillOpacity={0.14} stroke={SILVER} strokeWidth={3.5} />
      <Big x={xb} y={base - hB - 24} s={`${Math.round(vB)}%`} size={96} c="#fff" />
      <Lb x={xb} y={base - hB + 64} s="2nd" size={44} c={SILVER} />
      <Pill x={xb} y={base + 62} s="Nuoyi Shi" size={40} />
    </g>
    <Flow t={t} x0={300} y0={base + 14} x1={1700} y1={base + 14} n={14} c={W(0.5)} o={0.2} sp={0.1} />
  </F>;
};

// ═════════ noshare · a box drawn and redrawn in dashed lines with a lock: how he draws the boxes is not shared.  b = {doesnt, share, draws, boxes}
export const Noshare07: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const ts = [b.draws - 0.2, b.draws + 0.25, b.boxes - 0.1]; const rects = [[600, 330, 720, 330], [650, 380, 700, 290], [580, 350, 760, 360]] as const; const lk = EZ(rp(t, b.share - 0.1, 0.4));
  return <F t={t} seed={49}>
    <g opacity={rp(t, b.doesnt - 0.1, 0.3)} transform={`translate(0,${(1 - rp(t, b.doesnt, 0.4, EZ)) * 20})`}><Pill x={960} y={210} s="not shared" size={46} bg={C.peach} /></g>
    {rects.map(([x, y, w, h], i) => { const e = rp(t, ts[i], 0.5, EIO); const old = i < 2 && t > ts[i + 1] ? 0.3 : 1;
      return <g key={i} opacity={old}>{dr(`M${x},${y} H${x + w} V${y + h} H${x} Z`, e, POS, 3, { strokeDasharray: undefined })}
        <rect x={x} y={y} width={w} height={h} rx={8} fill={POS} fillOpacity={0.04 * e} stroke={POS} strokeWidth={2} strokeDasharray="12 9" strokeDashoffset={-t * 16} opacity={e} /></g>; })}
    <path d="M640,640 L720,420 L800,610 L880,450 L960,600 L1040,470 L1120,590 L1200,490" fill="none" stroke={W(0.55)} strokeWidth={2.4} strokeLinejoin="round" strokeDasharray="6 8" strokeDashoffset={-t * 12} opacity={rp(t, b.draws, 0.6)} />
    <g transform={`translate(960,540) scale(${1.9 * (0.7 + 0.3 * lk)})`} opacity={lk}>
      <path d="M-30,-8 V-34 A30,30 0 0 1 30,-34 V-8" fill="none" stroke={C.peach} strokeWidth={7} strokeLinecap="round" />
      <rect x={-46} y={-8} width={92} height={70} rx={14} fill="rgba(4,9,13,0.85)" stroke={C.peach} strokeWidth={5} /><circle cy={22} r={9} fill={C.peach} />
    </g>
    {t >= b.share && <Rings x={960} y={540} t={t} at={b.share} c={C.peach} R={260} n={2} />}
  </F>;
};

// ═════════ hook · "So what is the real edge?"  b = {what, edge}
export const Hook07: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const a = EZ(rp(t, b.what, 0.6));
  return <F t={t} seed={51}>
    <g opacity={0.4 * a} transform={`translate(${-120 * (1 - a)},0)`}><text x={420} y={640} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={300} fill="#fff">P</text></g>
    <g opacity={0.4 * a} transform={`translate(${120 * (1 - a)},0)`}><text x={1500} y={640} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={300} fill={C.peach}>B</text></g>
    <QMark t={t} fs={false} at={b.what} x={960} y={500} size={380} />
    {t >= b.what && <Rings x={960} y={500} t={t} at={b.what} c={C.peach} R={380} n={3} />}
  </F>;
};
