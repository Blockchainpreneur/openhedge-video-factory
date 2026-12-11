// Carry v3 · 04_machine — new figures: a faster mirror (coins vs short at ±%), the crypto friends offended by Δ = 0,
// the hedge "on paper" (a promise), the machine works → a skyline of rents with one dangerous coral tower,
// and the {point} hook: the machine turns toward the highest rent; the coral price tag (23.2 %) beckons.
import React from "react";
import { Svg, L, Hero, poly, W30, W15, nrm, rp, lerp, c01, Tag, EIO, POS, NEG, C, display } from "../../gpt2/figs/A01";
import { rng, GOLD } from "../../gpt2/hooks";
import { LogoAt } from "../../gpt2/media";
import { SRC } from "../data";

const W = (a: number) => `rgba(255,255,255,${a})`;
const walk = (seed: number, n: number, vol = 1) => { const q = rng(seed); const o = [0]; for (let i = 1; i < n; i++) o.push(o[i - 1] + nrm(q) * vol); return o; };

// ═════════ up / down — the coin path and its mirror (the short) around the entry; labels land fast (`dur`)
const MP = walk(12, 120, 1);
export const MirrorF: React.FC<{ t: number; pct: number; dur?: number }> = ({ t, pct, dur = 0.9 }) => {
  const x0 = 260, x1 = 1600, y0 = 540, amp = pct > 0 ? 300 : 330; const run = rp(t, 0.05, dur, EIO); const k = Math.max(2, Math.floor(run * 119) + 1);
  const v = (i: number) => { const u = i / 119; return (pct > 0 ? 1 : -1) * (u + 0.12 * (MP[i] - u * MP[119]) / 6); };
  const up = Array.from({ length: k }, (_, i) => [lerp(x0, x1, i / 119), y0 - v(i) * amp] as const), mi = up.map(([x, y]) => [x, 2 * y0 - y] as const);
  const E = up[up.length - 1], M = mi[mi.length - 1]; const done = rp(t, dur - 0.1, 0.3);
  const longC = pct > 0 ? POS : NEG, shortC = pct > 0 ? NEG : POS;
  return <Svg>
    <path d={`${poly(up)} L${E[0]},${y0} L${x0},${y0} Z`} fill={longC} opacity={0.1} /><path d={`${poly(mi)} L${M[0]},${y0} L${x0},${y0} Z`} fill={shortC} opacity={0.1} />
    <path d={poly(up)} fill="none" stroke={longC} strokeWidth={4} /><path d={poly(mi)} fill="none" stroke={shortC} strokeWidth={4} strokeDasharray="10 8" />
    <line x1={x0} x2={lerp(x0, x1, run)} y1={y0} y2={y0} stroke="#fff" strokeWidth={5} />
    <circle cx={E[0]} cy={E[1]} r={12} fill={longC} /><circle cx={M[0]} cy={M[1]} r={12} fill={shortC} />
    <g opacity={done}><Hero x={E[0] + 30} y={E[1] + 30} s={`${pct > 0 ? "+" : "−"}${Math.abs(pct)}%`} size={80} c={longC} /><Hero x={M[0] + 30} y={M[1] + 30} s={`${pct > 0 ? "−" : "+"}${Math.abs(pct)}%`} size={80} c={shortC} /></g>
    <L x={x0 - 24} y={y0 + 10} s="entry" a="end" size={30} c="#fff" />
    <g opacity={rp(t, 0.2)}><Tag x={x0 + 90} y={pct > 0 ? 300 : 780} s="coins" size={30} bg={longC} /><Tag x={x0 + 90} y={pct > 0 ? 780 : 300} s="short" size={30} bg={shortC} /></g>
  </Svg>;
};

// ═════════ offend — I own Bitcoin; the price whips, my line stays flat; a ring of crypto friends turns coral.  b = [don't care, friends, offensive]
const PX = walk(2626, 140, 1.4);
const RING = 14;
export const Offended: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 560, rx = 760, ry = 300; const wh = rp(t, b[0], 1.2, (x) => x); const fr = rp(t, b[1], 0.6); const off = rp(t, b[2], 0.4);
  const k = Math.max(2, Math.floor(wh * 139) + 1); const x0 = 460, x1 = 1460, ym = 610;
  const pts = Array.from({ length: k }, (_, i) => [lerp(x0, x1, i / 139), ym + PX[i] * 13] as const);
  return <>
    <Svg>
      {wh > 0 && <path d={poly(pts)} fill="none" stroke="#fff" strokeWidth={3.5} strokeLinejoin="round" opacity={0.85} />}
      <line x1={x0} x2={lerp(x0, x1, Math.max(rp(t, 0.3, 0.8), wh))} y1={ym} y2={ym} stroke={C.peach} strokeWidth={7} strokeLinecap="round" />
      <g opacity={rp(t, 0.6)}><Tag x={x1 - 90} y={ym - 70} s="me · Δ = 0" size={30} bg={C.peach} /></g>
      <g opacity={wh > 0 ? rp(t, b[0] + 0.3) : 0}><Tag x={x0 + 200} y={ym - 200} s="Bitcoin" size={28} /></g>
      {Array.from({ length: RING }, (_, i) => { const a = -Math.PI / 2 + (i / RING) * Math.PI * 2; const e = rp(t, b[1] + i * 0.04, 0.4); const jx = off * 5 * Math.sin(t * 40 + i), jy = off * 4 * Math.cos(t * 37 + i * 2);
        const x = cx + Math.cos(a) * rx + jx, y = cy + Math.sin(a) * ry + jy; if (i === 0) return null;
        return <g key={i} opacity={e * fr}>
          <line x1={x} y1={y} x2={lerp(x, cx, 0.3)} y2={lerp(y, ym, 0.3)} stroke={off > 0 ? NEG : W(0.3)} strokeWidth={2} strokeDasharray="4 6" opacity={0.3 + 0.5 * off} />
          <circle cx={x} cy={y} r={32} fill="rgba(4,9,13,0.6)" stroke={off > 0 ? NEG : GOLD} strokeWidth={3} />
          <text x={x} y={y + 13} textAnchor="middle" fill={off > 0 ? NEG : GOLD} fontFamily={display} fontSize={38} fontWeight={500}>₿</text>
          {off > 0 && <text x={x + 34} y={y - 22 - 6 * Math.abs(Math.sin(t * 8 + i))} fill={NEG} fontFamily={display} fontSize={40} fontWeight={700} opacity={off}>!</text>}
        </g>; })}
    </Svg>
    <LogoAt slug="bitcoin" t={t} at={0.05} x={cx} y={300} h={110} />
  </>;
};

// ═════════ doubt — the hedge on paper: +1 / −1 and Δ = 0 drawn on a sheet; on "promise" a "?" is added.  b = [paper, promise]
export const PaperPromise: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const e = rp(t, 0, 0.6, EIO); const fold = rp(t, b[0], 0.5); const q = rp(t, b[1], 0.4); const sway = 2 * Math.sin(t * 1.6);
  const x = 700, y = 200, w = 520, h = 640;
  return <Svg>
    <g transform={`rotate(${-4 + sway} 960 520) translate(0,${(1 - e) * 40})`} opacity={e}>
      <path d={`M${x},${y} H${x + w - 70 * fold} L${x + w},${y + 70 * fold} V${y + h} H${x} Z`} fill="rgba(4,9,13,0.4)" stroke={W(0.75)} strokeWidth={2.5} strokeDasharray={q > 0 ? "10 8" : undefined} />
      {fold > 0 && <path d={`M${x + w - 70 * fold},${y} V${y + 70 * fold} H${x + w}`} fill="none" stroke={W(0.6)} strokeWidth={2} />}
      {[0, 1, 2, 3].map((k) => <line key={k} x1={x + 50} x2={x + w - 60 - k * 40} y1={y + 70 + k * 34} y2={y + 70 + k * 34} stroke={W(0.25)} strokeWidth={5} strokeLinecap="round" />)}
      <line x1={x + 70} x2={x + w - 70} y1={y + 400} y2={y + 400} stroke="#fff" strokeWidth={3} />
      <rect x={x + 150} y={y + 400 - 150 * rp(t, 0.2, 0.5)} width={80} height={150 * rp(t, 0.2, 0.5) + 0.01} rx={8} fill={POS} />
      <rect x={x + 290} y={y + 400} width={80} height={150 * rp(t, 0.4, 0.5) + 0.01} rx={8} fill={NEG} />
      <L x={x + 190} y={y + 220} s="+1" size={44} c={POS} o={rp(t, 0.3)} /><L x={x + 330} y={y + 600} s="−1" size={44} c={NEG} o={rp(t, 0.5)} />
    </g>
    <g opacity={rp(t, 0.7)}><Hero x={1400} y={560} s="Δ = 0" size={130} c={C.peach} a="start" /></g>
    {q > 0 && <text x={1400 + 360} y={560} fill={GOLD} fontFamily={display} fontSize={130 * (0.6 + 0.4 * q)} fontWeight={300} opacity={q}>?</text>}
  </Svg>;
};

// ═════════ shared: the machine glyph (gear ring, +1 / −1 bars, Δ = 0) and the rent skyline
const MX = 440, MY = 600;
const Machine: React.FC<{ t: number; e: number; ok?: number; turn?: number }> = ({ t, e, ok = 0, turn = 0 }) =>
  <g opacity={e} transform={`translate(${MX},${MY}) scale(${0.85 + 0.15 * e})`}>
    <g transform={`rotate(${t * 30})`}>{Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * 360; return <rect key={i} x={-12} y={-184} width={24} height={30} rx={4} fill="none" stroke={C.peach} strokeWidth={2.5} transform={`rotate(${a})`} />; })}</g>
    <circle r={156} fill="rgba(4,9,13,0.55)" stroke={C.peach} strokeWidth={3} />
    <line x1={-100} x2={100} y1={20} y2={20} stroke="#fff" strokeWidth={3} />
    <rect x={-70} y={20 - 80} width={50} height={80} rx={7} fill={POS} /><rect x={20} y={20} width={50} height={80} rx={7} fill={NEG} />
    <text y={-80} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={40} fontWeight={300}>Δ = 0</text>
    {ok > 0 && <g transform={`translate(120,-120) scale(${ok})`}><circle r={40} fill={POS} /><path d="M-17,1 L-4,14 L18,-12" fill="none" stroke="#0A0A0A" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /></g>}
    {turn > 0 && <circle r={156 + 120 * turn} fill="none" stroke={NEG} strokeWidth={4} opacity={1 - turn} />}
  </g>;
const SKY = (() => { const q = rng(2323); return Array.from({ length: 34 }, (_, i) => { const u = i / 33; void u; return 40 + q() * 70 + (i === 33 ? 470 : i === 31 ? 260 : i === 28 ? 190 : 0); }); })();
const SX = (i: number) => 900 + i * 24, SB = 800;
const Skyline: React.FC<{ t: number; e: number; hot: number }> = ({ t, e, hot }) => <g>
  <line x1={880} x2={1740} y1={SB} y2={SB} stroke={W(0.5)} strokeWidth={2} opacity={e} />
  {SKY.map((h, i) => { const g = c01(e * 1.6 - (i / 34) * 0.6); const big = h > 150; const col = big ? (hot > 0 ? NEG : W(0.7)) : W(0.45);
    return <rect key={i} x={SX(i) - 8} y={SB - h * g} width={16} height={Math.max(0.01, h * g)} rx={4} fill={col} fillOpacity={big && hot > 0 ? 0.35 + 0.3 * hot : 0.25} stroke={col} strokeWidth={big ? 2.5 : 1.5} />; })}
</g>;

// ═════════ works — the machine with a check; the obvious idea: a skyline of rents with one dangerous coral tower.  b = [raises, dangerous]
export const Works: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const sky = rp(t, b[0], 1.0, EIO); const hot = rp(t, b[1], 0.5); const top = SB - SKY[33];
  return <Svg>
    <Machine t={t} e={rp(t, 0, 0.5)} ok={rp(t, 0.25, 0.4)} />
    <Skyline t={t} e={sky} hot={hot} />
    {hot > 0 && <g opacity={hot} transform={`translate(${SX(33)},${top - 90}) scale(${1 + 0.06 * Math.sin(t * 7)})`}>
      <path d="M0,-50 L48,34 L-48,34 Z" fill="rgba(255,155,143,0.2)" stroke={NEG} strokeWidth={4} strokeLinejoin="round" />
      <text y={22} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={52} fontWeight={600}>!</text></g>}
    {hot > 0 && <circle cx={SX(33)} cy={top} r={14 + 60 * ((t * 1.1) % 1)} fill="none" stroke={NEG} strokeWidth={3} opacity={hot * (1 - ((t * 1.1) % 1))} />}
    <g opacity={sky}><Tag x={1320} y={870} s="rent" size={30} bg={C.peach} /></g>
  </Svg>;
};

// ═════════ point (hook) — the machine swings its needle to the highest rent; the coral line draws there; the price tag (23.2 %) beckons
export const PointHook: React.FC<{ t: number }> = ({ t }) => {
  const tx = SX(33), ty = SB - SKY[33]; const aim = Math.atan2(ty - MY, tx - MX); const sw = rp(t, 0, 0.5, EIO); const ang = lerp(0.5, aim, sw);
  const line = rp(t, 0.25, 0.8, EIO); const tag = rp(t, 0.8, 0.5); const swing = 7 * Math.sin(t * 3.2) * (1 - 0.3 * c01(t - 1.5));
  const nx = MX + Math.cos(ang) * 230, ny = MY + Math.sin(ang) * 230; const ex = lerp(nx, tx, line), ey = lerp(ny, ty, line);
  const hx = 1520, hy = 470; // tag hole (below the aim line)
  return <Svg>
    <defs><filter id="ph-g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={8} result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs>
    <Skyline t={t} e={1} hot={1} />
    <Machine t={t} e={1} turn={rp(t, 0, 0.6)} />
    <line x1={MX} y1={MY} x2={nx} y2={ny} stroke={NEG} strokeWidth={9} strokeLinecap="round" />
    <circle cx={nx} cy={ny} r={10} fill={NEG} />
    {line > 0 && <line x1={nx} y1={ny} x2={ex} y2={ey} stroke={NEG} strokeWidth={4} strokeDasharray="12 9" filter="url(#ph-g)" />}
    <circle cx={tx} cy={ty} r={16 + 70 * ((t * 1.2) % 1)} fill="none" stroke={NEG} strokeWidth={3} opacity={line * (1 - ((t * 1.2) % 1))} />
    {/* the price tag: string from the tower top, body swinging */}
    {tag > 0 && <g opacity={tag}>
      <path d={`M${tx},${ty} Q${(tx + hx) / 2},${ty - 60} ${hx},${hy}`} fill="none" stroke={NEG} strokeWidth={2.5} />
      <g transform={`rotate(${swing} ${hx} ${hy})`} filter="url(#ph-g)">
        <path d={`M${hx - 30},${hy - 30} L${hx + 10},${hy + 10} L${hx + 10},${hy + 140} L${hx - 330},${hy + 140} L${hx - 330},${hy - 30} Z`} fill="rgba(255,155,143,0.18)" stroke={NEG} strokeWidth={4} strokeLinejoin="round" />
        <circle cx={hx - 14} cy={hy - 2} r={10} fill="none" stroke={NEG} strokeWidth={3} />
        <text x={hx - 170} y={hy + 90} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={96} fontWeight={300} letterSpacing="-0.04em" style={{ fontVariantNumeric: "tabular-nums" }}>{`${SRC.gFunding.toFixed(1)}%`}</text>
      </g>
    </g>}
    <g opacity={rp(t, 0.5)}><Tag x={tx} y={870} s="highest rent" size={30} bg={NEG} /></g>
  </Svg>;
};
void W30; void W15;
