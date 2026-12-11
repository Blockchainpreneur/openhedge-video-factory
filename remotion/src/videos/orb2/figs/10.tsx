// orb2 · 10_close — the public Hyperliquid account (casual, small +1,600 %), every trade on-chain, past results aren't a promise but they're
// real fills; and "cheaper than one bad fill" for the $52.80 data. Ledger rows are abstract (no invented prices, sizes or hashes).
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, rng, Tag, EIO, GOLD, TEAL } from "../../gpt2/hooks";
import { LogoAt } from "../../gpt2/media";
import { OHIcon } from "../../carry2/figs/13";
import { Svg, Lb, Hero, W, pth, dr, P2, Strike } from "../../orb/figs/07";
import { SRC } from "../data";
import { Coin } from "./07";

const Pill = (p: { x: number; y: number; s: string; bg?: string; o?: number; size?: number }) => <Tag {...p} size={p.size ?? 30} />;
const ACC = (() => { const q = rng(1600); let w = 0; return Array.from({ length: 160 }, (_, i) => { w = w * 0.9 + (q() - 0.5) * 0.09; const u = i / 159; return u * 2.8 + 0.25 * Math.sin(u * 7) * u + w; }); })();
const ROWS = (() => { const q = rng(77); return Array.from({ length: 40 }, () => ({ side: q() > 0.5, sz: 0.25 + q() * 0.75, h: Array.from({ length: 5 }, () => 18 + q() * 40) })); })();

/** The on-chain ledger: abstract fill rows (side dot, size bar, hash blocks) scrolling upward; `links` 0→1 chains them together. */
const Ledger: React.FC<{ t: number; x: number; y: number; w: number; n?: number; links?: number; o?: number }> = ({ t, x, y, w, n = 11, links = 0, o = 1 }) => {
  const rh = 52; const off = (t * 34) % rh; const k0 = Math.floor(t * 34 / rh);
  return <g opacity={o}>
    <defs><clipPath id="o2-ledger"><rect x={x - 40} y={y} width={w + 80} height={n * rh} /></clipPath></defs>
    <g clipPath="url(#o2-ledger)">{Array.from({ length: n + 1 }, (_, i) => { const r = ROWS[(i + k0) % ROWS.length]; const yy = y + i * rh - off + rh / 2; const col = r.side ? POS : NEG; const e = rp(t, i * 0.06, 0.3);
      let hx = x + 70 + r.sz * 200 + 30;
      return <g key={i} opacity={e}>
        <circle cx={x + 18} cy={yy} r={9} fill={col} />
        <rect x={x + 50} y={yy - 8} width={r.sz * 200} height={16} rx={8} fill={col} opacity={0.75} />
        {r.h.map((hw, j) => { const el = <rect key={j} x={hx} y={yy - 6} width={hw} height={12} rx={3} fill={W(0.35)} />; hx += hw + 8; return el; })}
        {links > 0 && i < n && <line x1={x - 20} x2={x - 20} y1={yy} y2={yy + rh * links} stroke={TEAL} strokeWidth={3} />}
        {links > 0 && <circle cx={x - 20} cy={yy} r={6} fill="none" stroke={TEAL} strokeWidth={2.5} opacity={links} />}
      </g>; })}</g>
    <line x1={x - 40} x2={x + w + 40} y1={y} y2={y} stroke={W(0.3)} /><line x1={x - 40} x2={x + w + 40} y1={y + n * rh} y2={y + n * rh} stroke={W(0.3)} />
  </g>;
};

// ═════════ real · OpenHedge runs a public account on Hyperliquid: a small equity line, the fills ledger; +1,600 % as a small pill.  b = [openhedge, public, hyperliquid, sixteen]
export const RealHL: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const x0 = 190, x1 = 820, yb = 700; const d = rp(t, b[1] - 0.3, 1.6, EIO); const lo = Math.min(...ACC), hi = Math.max(...ACC);
  const pts = ACC.map((v, i) => [x0 + (i / 159) * (x1 - x0), yb - ((v - lo) / (hi - lo)) * 360] as P2); const sh = pts.slice(0, Math.max(2, Math.round(160 * d))); const h = sh[sh.length - 1];
  const bt = 1 - rp(t, b[0] - 0.2, 0.6);
  const btp = Array.from({ length: 60 }, (_, i) => [x0 + i * 10.5, 640 - (i / 59) ** 2.5 * 380] as P2);
  return <><Svg>
    <g opacity={bt}>{dr(pth(btp), rp(t, 0, 0.7, EIO), GOLD, 4)}<Pill x={500} y={780} s="backtest" bg={GOLD} /><Strike t={t} at={0.6} x={500} y={500} s={170} /></g>
    <line x1={x0} x2={x1} y1={yb + 30} y2={yb + 30} stroke={W(0.3)} strokeDasharray="4 8" opacity={d} />
    <path d={pth(sh)} fill="none" stroke={POS} strokeOpacity={0.25} strokeWidth={12} strokeLinejoin="round" />
    <path d={pth(sh)} fill="none" stroke={POS} strokeWidth={4} strokeLinejoin="round" />
    {d > 0 && <circle cx={h[0]} cy={h[1]} r={10} fill={POS} />}
    <Pill x={x0 + 150} y={yb + 90} s="public account" o={rp(t, b[1])} />
    <Pill x={Math.min(h[0], x1) - 40} y={h[1] - 56} s="+1,600%" bg={POS} size={28} o={rp(t, b[3])} />
    <Ledger t={t} x={1080} y={250} w={640} links={0} o={rp(t, b[2] - 0.2)} />
    <Pill x={1400} y={850} s="fills" o={rp(t, b[2] + 0.4)} />
  </Svg>
    <OHIcon x={500} y={210} h={84} o={rp(t, b[0], 0.5)} />
    <LogoAt slug="hyperliquid" t={t} at={b[2]} x={1400} y={170} h={52} /></>;
};

// ═════════ chain · linked from the site, every trade on-chain: the ledger rows chain together; a link runs from the site mark.  b = [linked, onchain]
export const OnChain: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const lk = rp(t, b[0], 0.6, EIO); const ch = rp(t, b[1] - 0.6, 0.8, EIO);
  const blocks = Array.from({ length: 8 }, (_, k) => { const x = 330 + k * 190 - ((t * 60) % 190); return x; });
  return <><Svg>
    <path d={`M560,250 C760,250 760,${520} ${lerp(560, 900, lk)},520`} fill="none" stroke={TEAL} strokeWidth={4} strokeDasharray="10 8" pathLength={1} opacity={lk} />
    {blocks.map((x, k) => { const y = 520; const s = 62; const e = rp(t, 0.1 + k * 0.05, 0.3) * c01((x - 200) / 120) * c01((1760 - x) / 120); const q = rng(k + 31 + Math.floor(t * 60 / 190));
      return <g key={k} opacity={e}>
        <path d={`M${x},${y - s} L${x + s},${y - s / 2} L${x + s},${y + s / 2} L${x},${y + s} L${x - s},${y + s / 2} L${x - s},${y - s / 2} Z`} fill={TEAL} fillOpacity={0.08 + 0.12 * ch} stroke={TEAL} strokeWidth={2.5} />
        <path d={`M${x - s},${y - s / 2} L${x},${y} L${x + s},${y - s / 2} M${x},${y} L${x},${y + s}`} fill="none" stroke={TEAL} strokeOpacity={0.6} strokeWidth={1.5} />
        {Array.from({ length: 3 }, (_, j) => <circle key={j} cx={x - 24 + j * 24} cy={y - s / 2 + 2} r={6} fill={q() > 0.5 ? POS : NEG} />)}
        {k < 7 && <line x1={x + s} x2={x + 190 - s} y1={y} y2={y} stroke={TEAL} strokeWidth={4} opacity={ch} />}
      </g>; })}
    <Pill x={960} y={720} s="every trade" o={rp(t, 0.9)} />
    <Pill x={960} y={790} s="on-chain" bg={TEAL} size={36} o={ch} />
  </Svg><OHIcon x={500} y={250} h={84} o={rp(t, 0)} /></>;
};

// ═════════ promise · past results aren't a promise: the past is one solid path; the future is a √t cone of dashed paths. Then the past's fills light up.  b = [real]
export const PastCone: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const xn = 1060, yn = 470; const q = rng(5); let v = 0; const past = Array.from({ length: 90 }, (_, i) => { v += (q() - 0.45) * 12; return [240 + i * 9.1, 640 - i * 1.9 + v] as P2; });
  const off = yn - past[89][1]; const P = past.map(([x, y]) => [x, y + off] as P2); const d = rp(t, 0, 0.8, EIO); const fan = rp(t, 0.5, 0.9, EIO); const real = rp(t, b[0] - 0.2, 0.5);
  return <Svg>
    <line x1={xn} x2={xn} y1={170} y2={820} stroke={W(0.4)} strokeDasharray="4 8" />
    <Lb x={xn} y={860} s="now" size={28} c="#fff" />
    {[1, 2].map((k) => { const top = Array.from({ length: 40 }, (_, i) => [xn + i * 16, yn - k * 70 * Math.sqrt(i / 39) * 3.2 * fan] as P2), bot = top.map(([x, y]) => [x, 2 * yn - y] as P2);
      return <path key={k} d={`${pth(top)} L${bot[39][0]},${bot[39][1]} ${pth([...bot].reverse()).replace("M", "L")} Z`} fill={W(0.04 + 0.03 * (2 - k))} stroke={W(0.25)} strokeDasharray="4 8" />; })}
    {Array.from({ length: 9 }, (_, k) => { const r = rng(200 + k); let y = yn; const pts = Array.from({ length: 40 }, (_, i) => { y += (r() - 0.5) * 26; return [xn + i * 16, y] as P2; }); return <g key={k} opacity={0.6 * fan}>{dr(pth(pts), fan, W(0.5), 2, { strokeDasharray: "5 7" })}</g>; })}
    <path d={pth(P.slice(0, Math.max(2, Math.round(90 * d))))} fill="none" stroke={POS} strokeWidth={5} strokeLinejoin="round" />
    {real > 0 && P.filter((_, i) => i % 6 === 3).map((p, k) => <g key={k} opacity={rp(t, b[0] - 0.2 + k * 0.04, 0.2)}><circle cx={p[0]} cy={p[1]} r={9} fill={k % 3 ? POS : NEG} /><circle cx={p[0]} cy={p[1]} r={16} fill="none" stroke="#fff" strokeOpacity={0.5} /></g>)}
    <Lb x={1560} y={yn + 300} s="± σ√t" size={40} c={W(0.7)} o={fan} />
    <Pill x={1400} y={170} s="past results ≠ promise" size={32} o={rp(t, 0.2)} />
    <Pill x={560} y={330} s="real fills" bg={POS} size={36} o={real} />
  </Svg>;
};

// ═════════ cheap · cheaper than one bad fill: a balance beam, $52.80 of data on one pan, one coral bad fill on the other; it tips.
export const Cheaper: React.FC<{ t: number }> = ({ t }) => {
  const tilt = lerp(0, 12, rp(t, 0.35, 0.7, EIO)) + Math.sin(t * 7) * 1.2 * c01(1.2 - t); const cx = 960, cy = 440; const a = (tilt * Math.PI) / 180;
  const E = (d: number): P2 => [cx + Math.cos(a) * d, cy + Math.sin(a) * d]; const [lx, ly] = E(-460), [rx, ry] = E(460);
  return <Svg>
    <path d={`M${cx},${cy} L${cx - 60},${cy + 330} L${cx + 60},${cy + 330} Z`} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={3} />
    <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#fff" strokeWidth={7} strokeLinecap="round" />
    {[[lx, ly], [rx, ry]].map(([x, y], k) => <g key={k}><line x1={x} x2={x - 90} y1={y} y2={y + 160} stroke={W(0.5)} strokeWidth={2} /><line x1={x} x2={x + 90} y1={y} y2={y + 160} stroke={W(0.5)} strokeWidth={2} />
      <path d={`M${x - 130},${y + 160} Q${x},${y + 230} ${x + 130},${y + 160} Z`} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={3} /></g>)}
    <Pill x={lx} y={ly + 130} s={`$${SRC.dataPrice.toFixed(2)}`} bg={GOLD} size={40} />
    <Coin x={rx} y={ry + 100} r={64} t={t} s="fill" size={34} col={NEG} />
    <Pill x={rx} y={ry + 280} s="1 bad fill" bg={NEG} o={rp(t, 0.5)} />
    <Pill x={lx} y={ly + 280} s="2018–2026" o={rp(t, 0.2)} />
  </Svg>;
};
