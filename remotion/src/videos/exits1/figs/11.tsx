// EXITS v1 · 11_close — native figures. The CTA figures here are FILTER-FREE copies of verified ones
// (carry2/figs/13 LabBuild · XyzNoCode · TwoPaths; orb2/figs/10 RealHL · OnChain; orb/figs/12 Part2Close): the originals draw the
// OpenHedge / Hyperliquid logos through CSS filters (brightness/invert/drop-shadow/blur), which this video forbids. Here the OpenHedge globe
// is inline SVG (OHMark) and Hyperliquid is a white CSS-mask silhouette (MaskLogo). No referral/invite code anywhere.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { LILAC, TEAL } from "../../gpt2/hooks";
import { Svg, Lb, Big, Pill, dr, path, TickRing, W, rp, lerp, c01, rng, EIO, GOLD, StretchArc } from "../motifs";
import { PlugSocket, Strike } from "../../carry2/figs/05";
import { MaskLogo, Disc, Check } from "./10";
import { SRC } from "../data";

type P = readonly [number, number];

/** The OpenHedge globe (public/gpt3/logos/openhedge.svg) as inline SVG: white strokes, h = size in px. */
export const OHMark: React.FC<{ x: number; y: number; h?: number; o?: number }> = ({ x, y, h = 90, o = 1 }) =>
  <g transform={`translate(${x},${y}) scale(${h / 34}) translate(-20,-20)`} opacity={o} fill="none" stroke="#fff" strokeWidth={1.8}>
    <circle cx={20} cy={20} r={16} /><ellipse cx={20} cy={20} rx={8} ry={16} /><path d="M20 4v32" /></g>;
/** Globe + "OpenHedge" wordmark (centre x, y). */
export const OHWord: React.FC<{ x: number; y: number; h?: number; o?: number }> = ({ x, y, h = 70, o = 1 }) => { const tw = h * 0.62 * 5.6;
  return <g opacity={o}><OHMark x={x - tw / 2 - h * 0.15} y={y} h={h} /><text x={x - tw / 2 + h * 0.5} y={y + h * 0.22} fill="#fff" fontFamily={display} fontWeight={500} fontSize={h * 0.62} letterSpacing="-0.02em">OpenHedge</text></g>; };

// ═════════ lab · build it yourself (copy of carry2 LabBuild, logo inline).  b = [program, yourself, openhedge]
const LINES = (() => { const q = rng(61); return Array.from({ length: 9 }, (_, i) => ({ ind: [0, 1, 1, 2, 2, 1, 0, 1, 1][i], segs: Array.from({ length: 1 + Math.floor(q() * 3) }, () => ({ w: 40 + q() * 160, c: [C.peach, "#fff", LILAC, TEAL][Math.floor(q() * 4)] })) })); })();
export const LabBuild11: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const X = 240, Y = 230, Wd = 800, H = 470; const typed = rp(t, 0.2, Math.max(1, b[2] - 0.4), (x) => x) * LINES.length; const oh = rp(t, b[2], 0.6, EIO);
  let lastX = X + 60, lastY = Y + 90;
  return <Svg>
    <rect x={X} y={Y} width={Wd} height={H} rx={22} fill="rgba(4,9,13,0.55)" stroke={W(0.6)} strokeWidth={2.5} />
    <line x1={X} x2={X + Wd} y1={Y + 52} y2={Y + 52} stroke={W(0.25)} />
    {[0, 1, 2].map((k) => <circle key={k} cx={X + 30 + k * 26} cy={Y + 26} r={8} fill={W(0.35)} />)}
    {LINES.map((L, i) => { if (i > typed) return null; const part = c01(typed - i); let x = X + 60 + L.ind * 40; const y = Y + 90 + i * 40;
      const els = L.segs.map((s, k) => { const w = s.w * c01(part * L.segs.length - k); const el = <rect key={k} x={x} y={y - 10} width={Math.max(0, w)} height={18} rx={9} fill={s.c} opacity={0.85} />; x += s.w + 14; return el; });
      if (part < 1 || i === Math.floor(typed)) { lastX = X + 60 + L.ind * 40 + L.segs.reduce((a, s, k) => a + s.w * c01(part * L.segs.length - k) + (c01(part * L.segs.length - k) > 0 ? 14 : 0), 0); lastY = y; }
      return <g key={i}><text x={X + 30} y={y + 7} fill={W(0.35)} fontFamily="JetBrains Mono" fontSize={18}>{i + 1}</text>{els}</g>; })}
    <rect x={lastX} y={lastY - 14} width={12} height={26} fill="#fff" opacity={Math.floor(t * 2.5) % 2 ? 1 : 0.2} />
    <text x={1440} y={520} textAnchor="middle" fill="#fff" fontFamily="JetBrains Mono" fontSize={190} opacity={rp(t, 0.1) * (1 - 0.5 * oh)} transform={`translate(0,${-40 * oh})`}>{"</>"}</text>
    <Pill x={X + Wd / 2} y={Y + H + 70} s="build it yourself" bg={LILAC} size={32} o={rp(t, b[1])} />
    <OHMark x={1440} y={630} h={110} o={oh} />
    <Pill x={1440} y={760} s="OpenHedge Lab" bg={LILAC} size={40} o={oh} />
  </Svg>;
};

// ═════════ nothing to code → OpenHedge.xyz (copy of carry2 XyzNoCode).  b = openhedge
export const XyzNoCode11: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const kb = rp(t, 0.05, 0.4);
  return <Svg>
    <g opacity={kb * (1 - 0.45 * rp(t, 0.6, 0.4))}>
      <text x={560} y={420} textAnchor="middle" fill="#fff" fontFamily="JetBrains Mono" fontSize={170}>{"</>"}</text>
      {Array.from({ length: 3 }, (_, r) => Array.from({ length: 11 - r }, (_, k) => <rect key={`${r}-${k}`} x={330 + r * 22 + k * 44} y={500 + r * 46} width={36} height={36} rx={7} fill="none" stroke={W(0.6)} strokeWidth={2} />))}
      <rect x={420} y={640} width={290} height={36} rx={7} fill="none" stroke={W(0.6)} strokeWidth={2} />
    </g>
    <Strike t={t} at={0.3} x={560} y={500} s={210} />
    <Pill x={560} y={790} s="nothing to code" bg={NEG} size={32} o={rp(t, 0.5)} />
    <g opacity={rp(t, b - 0.6)}><PlugSocket x={1300} y={300} s={1} click={1} k={0.8} /></g>
    <OHMark x={1400} y={580} h={110} o={rp(t, b, 0.6)} />
    <Pill x={1400} y={720} s="OpenHedge.xyz" bg={TEAL} size={46} o={rp(t, b)} />
  </Svg>;
};

// ═════════ real · the public Hyperliquid account (copy of orb2 RealHL): small equity line, abstract fills ledger, "+1,600%" small pill.
//   b = [openhedge, public, hyperliquid, sixteen]
const ACC = (() => { const q = rng(1600); let w = 0; return Array.from({ length: 160 }, (_, i) => { w = w * 0.9 + (q() - 0.5) * 0.09; const u = i / 159; return u * 2.8 + 0.25 * Math.sin(u * 7) * u + w; }); })();
const ROWS = (() => { const q = rng(77); return Array.from({ length: 40 }, () => ({ side: q() > 0.5, sz: 0.25 + q() * 0.75, h: Array.from({ length: 5 }, () => 18 + q() * 40) })); })();
const Ledger: React.FC<{ t: number; x: number; y: number; w: number; n?: number; links?: number; o?: number }> = ({ t, x, y, w, n = 11, links = 0, o = 1 }) => {
  const rh = 52; const off = (t * 34) % rh; const k0 = Math.floor(t * 34 / rh);
  return <g opacity={o}>
    <defs><clipPath id="e11-ledger"><rect x={x - 40} y={y} width={w + 80} height={n * rh} /></clipPath></defs>
    <g clipPath="url(#e11-ledger)">{Array.from({ length: n + 1 }, (_, i) => { const r = ROWS[(i + k0) % ROWS.length]; const yy = y + i * rh - off + rh / 2; const col = r.side ? POS : NEG; const e = rp(t, i * 0.06, 0.3);
      let hx = x + 70 + r.sz * 200 + 30;
      return <g key={i} opacity={e}>
        <circle cx={x + 18} cy={yy} r={9} fill={col} />
        <rect x={x + 50} y={yy - 8} width={r.sz * 200} height={16} rx={8} fill={col} opacity={0.75} />
        {r.h.map((hw, j) => { const el = <rect key={j} x={hx} y={yy - 6} width={hw} height={12} rx={3} fill={W(0.35)} />; hx += hw + 8; return el; })}
        {links > 0 && i < n && <line x1={x - 20} x2={x - 20} y1={yy} y2={yy + rh * links} stroke={TEAL} strokeWidth={3} />}
      </g>; })}</g>
    <line x1={x - 40} x2={x + w + 40} y1={y} y2={y} stroke={W(0.3)} /><line x1={x - 40} x2={x + w + 40} y1={y + n * rh} y2={y + n * rh} stroke={W(0.3)} />
  </g>;
};
export const RealHL11: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const x0 = 190, x1 = 820, yb = 700; const d = rp(t, b[1] - 0.3, 1.6, EIO); const lo = Math.min(...ACC), hi = Math.max(...ACC);
  const pts = ACC.map((v, i) => [x0 + (i / 159) * (x1 - x0), yb - ((v - lo) / (hi - lo)) * 360] as P); const sh = pts.slice(0, Math.max(2, Math.round(160 * d))); const h = sh[sh.length - 1];
  const bt = 1 - rp(t, b[0] - 0.2, 0.6);
  const btp = Array.from({ length: 60 }, (_, i) => [x0 + i * 10.5, 640 - (i / 59) ** 2.5 * 380] as P);
  return <><Svg>
    <g opacity={bt}>{dr(path(btp), rp(t, 0, 0.7, EIO), GOLD, 4)}<Pill x={500} y={780} s="backtest" bg={GOLD} /><Strike t={t} at={0.6} x={500} y={500} s={170} /></g>
    <line x1={x0} x2={x1} y1={yb + 30} y2={yb + 30} stroke={W(0.3)} strokeDasharray="4 8" opacity={d} />
    <path d={path(sh)} fill="none" stroke={POS} strokeOpacity={0.25} strokeWidth={12} strokeLinejoin="round" />
    <path d={path(sh)} fill="none" stroke={POS} strokeWidth={4} strokeLinejoin="round" />
    {d > 0 && <circle cx={h[0]} cy={h[1]} r={10} fill={POS} />}
    <Pill x={x0 + 150} y={yb + 90} s="public account" o={rp(t, b[1])} />
    <Pill x={Math.min(h[0], x1) - 40} y={h[1] - 56} s="+1,600%" bg={POS} size={28} o={rp(t, b[3])} />
    <Ledger t={t} x={1080} y={250} w={640} o={rp(t, b[2] - 0.2)} />
    <Pill x={1400} y={850} s="fills" o={rp(t, b[2] + 0.4)} />
    <OHMark x={500} y={210} h={84} o={rp(t, b[0], 0.5)} />
  </Svg><MaskLogo file="hyperliquid.png" x={1400} y={170} h={52} ar={1114 / 225} o={rp(t, b[2], 0.6)} /></>;
};

// ═════════ chain · every trade on-chain (copy of orb2 OnChain).  b = [linked, onchain]
export const OnChain11: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const lk = rp(t, b[0], 0.6, EIO); const ch = rp(t, b[1] - 0.6, 0.8, EIO);
  const blocks = Array.from({ length: 8 }, (_, k) => 330 + k * 190 - ((t * 60) % 190));
  return <Svg>
    <path d={`M560,250 C760,250 760,520 ${lerp(560, 900, lk)},520`} fill="none" stroke={TEAL} strokeWidth={4} strokeDasharray="10 8" opacity={lk} />
    {blocks.map((x, k) => { const y = 520; const s = 62; const e = rp(t, 0.1 + k * 0.05, 0.3) * c01((x - 200) / 120) * c01((1760 - x) / 120); const q = rng(k + 31 + Math.floor(t * 60 / 190));
      return <g key={k} opacity={e}>
        <path d={`M${x},${y - s} L${x + s},${y - s / 2} L${x + s},${y + s / 2} L${x},${y + s} L${x - s},${y + s / 2} L${x - s},${y - s / 2} Z`} fill={TEAL} fillOpacity={0.08 + 0.12 * ch} stroke={TEAL} strokeWidth={2.5} />
        <path d={`M${x - s},${y - s / 2} L${x},${y} L${x + s},${y - s / 2} M${x},${y} L${x},${y + s}`} fill="none" stroke={TEAL} strokeOpacity={0.6} strokeWidth={1.5} />
        {Array.from({ length: 3 }, (_, j) => <circle key={j} cx={x - 24 + j * 24} cy={y - s / 2 + 2} r={6} fill={q() > 0.5 ? POS : NEG} />)}
        {k < 7 && <line x1={x + s} x2={x + 190 - s} y1={y} y2={y} stroke={TEAL} strokeWidth={4} opacity={ch} />}
      </g>; })}
    <Pill x={960} y={720} s="every trade" o={rp(t, 0.9)} />
    <Pill x={960} y={790} s="on-chain" bg={TEAL} size={36} o={ch} />
    <OHMark x={500} y={250} h={84} o={rp(t, 0)} />
  </Svg>;
};

// ═════════ desc · both paths + "link in the description" (copy of carry2 TwoPaths; link only, never a code).
export const TwoPaths11: React.FC<{ t: number }> = ({ t }) => {
  const e = rp(t, 0.05, 0.5); const ch = rp(t, 0.4, 0.5);
  return <Svg>
    <line x1={960} x2={960} y1={160} y2={640} stroke={W(0.2)} strokeDasharray="4 10" />
    <g opacity={e}><text x={520} y={300} textAnchor="middle" fill="#fff" fontFamily="JetBrains Mono" fontSize={110}>{"</>"}</text>
      <Lb x={520} y={370} s="you build it" size={30} c="#fff" /><Pill x={520} y={590} s="OpenHedge Lab" bg={LILAC} size={36} /><OHMark x={520} y={480} h={84} /></g>
    <g opacity={e}><PlugSocket x={1330} y={240} s={1} click={1} k={0.7} />
      <Lb x={1400} y={370} s="plug and play" size={30} c="#fff" /><Pill x={1400} y={590} s="OpenHedge.xyz" bg={TEAL} size={36} /><OHMark x={1400} y={480} h={84} /></g>
    <g opacity={ch}>{[0, 1, 2].map((k) => { const y = 690 + k * 28 + ((t * 40) % 28); return <path key={k} d={`M930,${y} L960,${y + 20} L990,${y}`} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.9 - k * 0.25} />; })}
      <Pill x={960} y={840} s="link in the description" size={34} /></g>
  </Svg>;
};

// ═════════ founder · founder mark + not financial advice (copy of orb Part2Close without the Part 2 phase).  b = [not]
export const Founder11: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const cx = 960, cy = 440; const fo = rp(t, 0, 0.5);
  return <Svg>
    {[1, 2, 3, 4].map((k) => <circle key={k} cx={cx} cy={cy} r={110 + k * 70} fill="none" stroke={C.peach} strokeOpacity={0.14} strokeDasharray={k % 2 ? "2 9" : undefined} transform={`rotate(${t * (k % 2 ? 8 : -8)} ${cx} ${cy})`} />)}
    <OHWord x={cx} y={cy - 40} h={96} o={fo} />
    <Pill x={cx} y={cy + 110} s="founder" size={34} o={rp(t, 0.3)} />
    <Pill x={cx} y={cy + 380} s="not financial advice" size={30} o={rp(t, b[0])} />
  </Svg>;
};

// ═════════ part2 … today · the split still bugs me: the two camps (36 mint / 53 coral) with a "?", the asterisk, then both locked.
//   b = [bugs, found, looking, lock, today]
const Padlock: React.FC<{ x: number; y: number; e: number; col: string }> = ({ x, y, e, col }) => e <= 0 ? null :
  <g transform={`translate(${x},${y})`} opacity={e}>
    <path d={`M-30,0 L-30,${-30 - 20 * (1 - e)} A30,30 0 0 1 30,${-30 - 20 * (1 - e)} L30,${-20 * (1 - e)}`} fill="none" stroke={col} strokeWidth={6} strokeLinecap="round" />
    <rect x={-46} y={0} width={92} height={70} rx={12} fill="rgba(4,9,13,0.8)" stroke={col} strokeWidth={4} /><circle cx={0} cy={30} r={8} fill={col} /></g>;
export const Camps2: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const lx = 600, rx = 1320, y = 470; const lk = rp(t, b[3] - 0.2, 0.6, EIO); const q = rp(t, b[0], 0.5) * (1 - rp(t, b[1] - 0.2, 0.3)); const ast = rp(t, b[1], 0.5);
  const ringR = (n: number) => 26 * Math.sqrt(n) + 50;
  return <Svg>
    <Disc x={lx} y={y} n={SRC.pooled.strength.rules} col={POS} e={rp(t, 0.05, 0.8, (x) => x)} t={t} />
    <Disc x={rx} y={y} n={SRC.pooled.weakness.rules} col={NEG} e={rp(t, 0.2, 0.8, (x) => x)} t={-t} />
    {[[lx, SRC.pooled.strength.rules, POS], [rx, SRC.pooled.weakness.rules, NEG]].map(([x, n, col], k) => <g key={k}>
      <circle cx={x as number} cy={y} r={ringR(n as number)} fill="none" stroke={col as string} strokeWidth={4} pathLength={1} strokeDasharray={`${lk} 1`} transform={`rotate(-90 ${x} ${y})`} />
      <Padlock x={x as number} y={y - ringR(n as number) - 80} e={lk} col={col as string} /></g>)}
    <text x={960} y={520} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={160} fontWeight={300} opacity={q}>?</text>
    {ast > 0 && <g transform={`translate(960,470) rotate(${t * 40}) scale(${ast})`}>{[0, 1, 2].map((k) => <line key={k} x1={0} y1={-56} x2={0} y2={56} stroke={GOLD} strokeWidth={8} strokeLinecap="round" transform={`rotate(${k * 60})`} />)}</g>}
    <Pill x={960} y={640} s="found after looking" bg={GOLD} size={30} o={rp(t, b[2]) * (1 - lk)} />
    <Pill x={960} y={800} s="locked today" size={34} o={rp(t, b[4])} />
  </Svg>;
};

// ═════════ fresh / mk · data the study never touched: a hollow dotted lattice; three orbits (futures · crypto · intraday) around the locked camps.
//   b = [touched, futures, crypto, intraday]
export const Fresh3: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 450; const grid = rp(t, 0.05, 0.8); const fade = 1 - 0.6 * rp(t, b[1] - 0.2, 0.5);
  const orb = [{ s: "futures", c: GOLD, rx: 560, ry: 150, rot: -18, at: b[1] }, { s: "crypto", c: TEAL, rx: 500, ry: 190, rot: 24, at: b[2] }, { s: "intraday", c: LILAC, rx: 420, ry: 260, rot: 75, at: b[3] }];
  return <Svg>
    <g opacity={grid * fade}>{Array.from({ length: 11 }, (_, j) => Array.from({ length: 25 }, (_, i) => { const x = 240 + i * 60, y = 160 + j * 60; const sc = rp(t, b[0] - 0.4 + i * 0.02, 0.4);
      return <circle key={`${i}-${j}`} cx={x} cy={y} r={5} fill="none" stroke={sc > 0 ? "#fff" : W(0.5)} strokeOpacity={0.35 + 0.35 * sc} strokeWidth={1.5} />; }))}</g>
    <Pill x={960} y={800} s="never touched" size={32} o={rp(t, b[0]) * (1 - rp(t, b[1] - 0.2, 0.3))} />
    <g opacity={rp(t, 0.3)}><Disc x={cx - 60} y={cy} n={SRC.pooled.strength.rules} col={POS} e={1} s={9} t={t} /><Disc x={cx + 60} y={cy} n={SRC.pooled.weakness.rules} col={NEG} e={1} s={9} t={-t} /></g>
    {orb.map((o, k) => { const e = rp(t, o.at - 0.1, 0.6, EIO); if (e <= 0) return null; const a = t * (0.9 + k * 0.25) + k * 2; const r = o.rot * Math.PI / 180;
      const px = Math.cos(a) * o.rx, py = Math.sin(a) * o.ry; const X = cx + px * Math.cos(r) - py * Math.sin(r), Y = cy + px * Math.sin(r) + py * Math.cos(r);
      return <g key={k} opacity={e}>
        <ellipse cx={cx} cy={cy} rx={o.rx} ry={o.ry} transform={`rotate(${o.rot} ${cx} ${cy})`} fill="none" stroke={o.c} strokeWidth={2} pathLength={1} strokeDasharray={`${e} 1`} />
        <circle cx={X} cy={Y} r={11} fill={o.c} />
        <Pill x={[400, 1540, 960][k]} y={[230, 230, 820][k]} s={o.s} bg={o.c} size={32} /></g>; })}
  </Svg>;
};

// ═════════ ten · "10×": ten concentric log-spaced rings expand from the small study ring.  b = [times]
export const Ten10: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const cx = 960, cy = 450; const e = rp(t, 0.05, 1.0, EIO);
  return <Svg>
    <circle cx={cx} cy={cy} r={36} fill="none" stroke={POS} strokeWidth={3} />
    {Array.from({ length: 10 }, (_, k) => { const r = 36 + (k + 1) * 36 * e; return <circle key={k} cx={cx} cy={cy} r={r} fill="none" stroke={k === 9 ? GOLD : W(0.18 + k * 0.03)} strokeWidth={k === 9 ? 3 : 1.4} strokeDasharray={k % 2 ? "2 8" : undefined} opacity={rp(t, k * 0.06, 0.3)} />; })}
    <TickRing x={cx} y={cy} r={36 + 360 * e + 20} t={t} n={100} major={10} c={W(0.35)} e={e} />
    <circle cx={cx} cy={cy} r={170} fill="rgba(4,9,13,0.7)" />
    <Big x={cx} y={cy + 55} s="10×" size={160} c="#fff" o={rp(t, 0.1, 0.3)} />
    <Pill x={cx} y={cy + 240} s="further" bg={GOLD} size={32} o={rp(t, b[0])} />
  </Svg>;
};

// ═════════ survive · if selling into strength survives that: the hero arc under a "?" that becomes "real".  b = [survives, real]
export const Survive: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const ok = rp(t, b[1], 0.5);
  return <Svg>
    <StretchArc t={t} x={900} y={560} w={1000} h={380} e={rp(t, 0.05, 1.0, EIO)} sell={0.9} back={rp(t, 1.0, 0.8)} />
    <text x={1500} y={330} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={170} fontWeight={300} opacity={rp(t, b[0] - 0.2) * (1 - ok)}>?</text>
    <g opacity={ok}><circle cx={1500} cy={280} r={90} fill="none" stroke={POS} strokeWidth={3} /><Check e={ok} x={1500} y={280} r={50} /><Pill x={1500} y={420} s="real" bg={POS} size={36} /></g>
  </Svg>;
};
