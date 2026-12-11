// ORB · 03_paper — the paper, Betteridge's law (? → no → yes), the authors, QQQ, $25,000 → $192,806 vs $67,307,
// TQQQ +1,485 %, the tight-stop footnote +9,350 % → $6,400,000.
import React from "react";
import { Svg, L, Hero, P, poly, W15, W30, W55, rp, lerp, c01, fmt, Tag, EIO, POS, NEG, C, display } from "../../gpt2/figs/A01";
import { rng, GOLD, TEAL } from "../../gpt2/hooks";
import { hasLogo, LogoAt, PersonHero } from "../../gpt2/media";
import { Glow, BACK, Coin, usd } from "./01";
import { SRC } from "../data";

const Rings: React.FC<{ x: number; y: number; t: number; at: number; c?: string; n?: number; R?: number }> = ({ x, y, t, at, c = C.peach, n = 3, R = 240 }) => <g>
  {Array.from({ length: n }, (_, k) => { const e = c01((t - at - k * 0.12) / 0.75); return e > 0 && e < 1 ? <circle key={k} cx={x} cy={y} r={14 + R * e} fill="none" stroke={c} strokeWidth={5 * (1 - e) + 1} opacity={1 - e} /> : null; })}</g>;
/** Logo with a white-pill fallback while the asset is missing. */
const LogoOr: React.FC<{ slug: string; name: string; t: number; at: number; x: number; y: number; h?: number }> = ({ slug, name, t, at, x, y, h = 70 }) => hasLogo(slug)
  ? <LogoAt slug={slug} t={t} at={at} x={x} y={y} h={h} />
  : <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}><g opacity={rp(t, at)}><Tag x={x} y={y} s={name} size={30} /></g></svg>;

const Page: React.FC<{ x: number; y: number; w: number; h: number; hi?: number }> = ({ x, y, w, h, hi = -1 }) => <g>
  <rect x={x} y={y} width={w} height={h} rx={12} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={3} />
  <rect x={x + w * 0.1} y={y + h * 0.08} width={w * 0.8} height={14} rx={7} fill="#fff" opacity={0.85} />
  <rect x={x + w * 0.18} y={y + h * 0.08 + 30} width={w * 0.64} height={14} rx={7} fill="#fff" opacity={0.85} />
  {Array.from({ length: 13 }, (_, i) => <rect key={i} x={x + w * 0.1} y={y + h * 0.22 + i * h * 0.05} width={w * 0.8 * (i % 5 === 4 ? 0.55 : 1)} height={7} rx={3.5} fill="#fff" opacity={0.28} />)}
  <line x1={x + w * 0.1} x2={x + w * 0.4} y1={y + h * 0.9} y2={y + h * 0.9} stroke="#fff" strokeOpacity={0.5} />
  <rect x={x + w * 0.1} y={y + h * 0.92} width={w * 0.55} height={6} rx={3} fill={hi >= 0 ? GOLD : "#fff"} opacity={hi >= 0 ? 0.4 + 0.6 * hi : 0.22} />
</g>;

// ── 1 · "The paper is called Can Day Trading Really Be Profitable?": the paper slides in, a giant ? draws beside it.
export const PaperQ: React.FC<{ t: number; bCan: number; bQ: number }> = ({ t, bCan, bQ }) => {
  const d = rp(t, 0, 0.6, BACK); const q = rp(t, Math.min(0.3, bCan), Math.max(0.9, bCan + 0.4), EIO); const pulse = rp(t, bQ, 0.4, BACK);
  return <><Svg>
    <g transform={`translate(${lerp(-300, 0, c01(d))},0)`}><Page x={330} y={140} w={560} h={700} /></g>
    <g transform={`translate(1350,520) scale(${0.85 + 0.15 * pulse})`}>
      <text x={0} y={190} textAnchor="middle" fill="none" stroke={C.peach} strokeWidth={6} fontFamily={display} fontWeight={300} fontSize={620} strokeDasharray={`${q * 2400} 9999`}>?</text>
      <text x={0} y={190} textAnchor="middle" fill={C.peach} fontFamily={display} fontWeight={300} fontSize={620} opacity={0.35 * pulse}>?</text>
    </g>
    <Rings x={1350} y={430} t={t} at={bQ} R={380} />
    {!hasLogo("ssrn") && <g opacity={rp(t, 0.3)}><Tag x={610} y={100} s="SSRN" size={30} /></g>}
    <g opacity={rp(t, 0.5)}><Tag x={610} y={900} s="2023" size={30} /></g>
  </Svg><LogoAt slug="ssrn" t={t} at={0.3} x={610} y={90} h={60} /></>;
};

// ── 2 · Betteridge's law: a wall of headlines ending in "?"; on "no" the big ? tips over and collapses into "no".
export const Betteridge: React.FC<{ t: number; bQm: number; bNo: number }> = ({ t, bQm, bNo }) => {
  const rows = 6, cols = 4; const fl = rp(t, bNo, 0.5, EIO); const glow = rp(t, bQm, 0.4);
  const tip = rp(t, bNo - 0.35, 0.4, EIO); const no = rp(t, bNo + 0.05, 0.45, BACK);
  return <Svg>
    {Array.from({ length: rows * cols }, (_, i) => { const r = i % rows, c = Math.floor(i / rows); const side = c < 2 ? 90 + c * 300 : 1250 + (c - 2) * 300; const y = 190 + r * 110; const e = rp(t, 0.05 + i * 0.025, 0.35);
      const w = 130 + ((i * 37) % 60); const flip = c01((fl - ((i * 13) % 24) / 40) * 2.5); const keep = i % 9 === 4;
      return <g key={i} opacity={e}><rect x={side} y={y - 12} width={w} height={14} rx={7} fill="#fff" opacity={0.35} />
        <text x={side + w + 18} y={y + 6} fill={keep ? "#fff" : flip > 0.5 ? NEG : glow > 0 ? C.peach : "#fff"} fontFamily={display} fontSize={40} fontWeight={500} transform={`scale(1,${Math.abs(1 - 2 * (keep ? 0 : flip)) || 0.01})`} style={{ transformOrigin: `${side + w + 30}px ${y - 8}px`, transformBox: "view-box" } as React.CSSProperties}>{keep || flip < 0.5 ? "?" : "no"}</text></g>; })}
    <g transform={`translate(960,${560}) rotate(${tip * 90}) translate(0,${tip * 30})`} opacity={1 - c01(no * 1.4)}>
      <text x={0} y={150} textAnchor="middle" fill={C.peach} fontFamily={display} fontWeight={300} fontSize={440}>?</text></g>
    {no > 0 && <g transform={`translate(960,640) scale(${no})`} opacity={c01(no)}><Hero x={0} y={0} s="no" size={300} a="middle" c={NEG} w={400} /></g>}
    <Rings x={960} y={540} t={t} at={bNo} c={NEG} R={420} />
  </Svg>;
};

// ── 3 · "These authors say yes": the "no" is pushed aside; a big "yes" flips in with a check.
export const Yes: React.FC<{ t: number; bYes: number }> = ({ t, bYes }) => {
  const f = rp(t, bYes - 0.2, 0.5, BACK); const sh = rp(t, bYes - 0.3, 0.5, EIO);
  return <Svg>
    <g transform={`translate(${lerp(960, 420, sh)},640) scale(${lerp(1, 0.55, sh)})`} opacity={1 - 0.5 * sh}><Hero x={0} y={0} s="no" size={300} a="middle" c={NEG} w={400} />
      <line x1={-200} x2={200} y1={-90} y2={-90} stroke={NEG} strokeWidth={10} strokeDasharray={`${sh * 400} 999`} /></g>
    {f > 0 && <g transform={`translate(1200,640) scale(${f},${f})`}><Hero x={0} y={0} s="yes" size={300} a="middle" c={POS} w={400} />
      <g transform="translate(290,-210)"><circle r={50} fill={POS} /><path d="M-22,2 L-6,18 L24,-14" fill="none" stroke="#0A0A0A" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></g></g>}
    <Rings x={1200} y={540} t={t} at={bYes} c={POS} R={420} />
    <g opacity={rp(t, 0.1)}><Tag x={960} y={200} s="Zarattini · Aziz" size={34} /></g>
  </Svg>;
};

// ── 4/5 · the authors (PersonHero; logo fallback pills while assets are missing).
export const Carlo: React.FC<{ t: number }> = ({ t }) => <PersonHero slug="carlo-zarattini" name="Carlo Zarattini" role="Concretum Research" logo="concretum-research" t={t} side="left" year="2023">
</PersonHero>;
export const Andrew: React.FC<{ t: number; bBear: number }> = ({ t, bBear }) => <PersonHero slug="andrew-aziz" name="Andrew Aziz" role="Peak Capital Trading · Bear Bull Traders" logo="peak-capital-trading" t={t} side="right" year="2023">
  {hasLogo("bear-bull-traders") && <div style={{ position: "relative", marginTop: 24, height: 70 }}><LogoAt slug="bear-bull-traders" t={t} at={bBear} x={120} y={35} h={60} /></div>}
</PersonHero>;

// ── 6 · "They traded QQQ, the fund that tracks the Nasdaq one hundred": QQQ hero; Invesco on "fund"; 100 stocks ring in on "Nasdaq".
export const QQQ: React.FC<{ t: number; bFund: number; bNdx: number }> = ({ t, bFund, bNdx }) => {
  const cx = 1200, cy = 470; const big = rp(t, 0, 0.5, BACK); const ring = rp(t, bNdx, 0.9, EIO); const r = rng(100);
  const w = Array.from({ length: 100 }, () => r()); const tot = w.reduce((a, b) => a + b, 0); let acc = 0;
  return <><Svg>
    <g transform={`translate(560,520) scale(${big})`}><Hero x={0} y={0} s="QQQ" size={240} a="middle" w={400} /></g>
    {w.map((v, k) => { const a0 = -Math.PI / 2 + (acc / tot) * Math.PI * 2; acc += v; const a1 = -Math.PI / 2 + (acc / tot) * Math.PI * 2; const show = (k + 1) / 100 <= ring; const ghost = rp(t, 0.1 + k * 0.004, 0.3);
      const R0 = 210, R1 = 250 + v * 120; const [x0, y0] = P(cx, cy, R0, a0 + 0.005), [x1, y1] = P(cx, cy, R0, a1 - 0.005), [x2, y2] = P(cx, cy, R1, a1 - 0.005), [x3, y3] = P(cx, cy, R1, a0 + 0.005);
      return <path key={k} d={`M${x0},${y0} L${x3},${y3} L${x2},${y2} L${x1},${y1} Z`} fill={show && k % 7 === 0 ? C.peach : "#fff"} fillOpacity={show ? (k % 7 === 0 ? 0.8 : 0.4) : 0.07 * ghost} stroke={show ? "none" : "#fff"} strokeOpacity={0.12 * ghost} />; })}
    <circle cx={cx} cy={cy} r={190} fill="none" stroke={W30} strokeWidth={2} strokeDasharray="3 8" transform={`rotate(${t * 15} ${cx} ${cy})`} />
    <g opacity={rp(t, bNdx + 0.3)}><Hero x={cx} y={cy + 40} s="100" size={130} a="middle" c={C.peach} /></g>
    {ring > 0 && <path d={`M${cx - 380},${cy} L760,${cy}`} stroke={W55} strokeWidth={2} strokeDasharray="5 7" opacity={ring} />}
  </Svg>
    <LogoOr slug="invesco" name="Invesco" t={t} at={bFund} x={560} y={680} h={60} />
    <LogoOr slug="nasdaq" name="Nasdaq-100" t={t} at={bNdx} x={cx} y={900 - 40} h={56} /></>;
};

// ── 7 · "one of the most liquid instruments on earth": a wireframe globe turns; order flow arcs converge on one node.
export const Liquid: React.FC<{ t: number; bEarth: number }> = ({ t, bEarth }) => {
  const cx = 960, cy = 480, R = 330; const rot = t * 0.6; const e = rp(t, 0, 0.6, BACK); const q = rng(5); const src = Array.from({ length: 40 }, () => [q() * Math.PI * 2, (q() - 0.5) * 2.4, q()] as const);
  const proj = (lon: number, lat: number) => { const x = Math.cos(lat) * Math.sin(lon + rot), z = Math.cos(lat) * Math.cos(lon + rot), y = Math.sin(lat); return [cx + R * x, cy - R * y, z] as const; };
  const node = [cx + 40, cy - 90] as const;
  return <Svg>
    <defs><Glow id="lq-g" s={7} /></defs>
    <g transform={`translate(${cx},${cy}) scale(${e}) translate(${-cx},${-cy})`}>
      <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.4)" stroke={W55} strokeWidth={2} />
      {Array.from({ length: 12 }, (_, k) => { const lon = (k / 12) * Math.PI; const pts = Array.from({ length: 41 }, (_, i) => proj(lon, -Math.PI / 2 + (i / 40) * Math.PI)).filter((p) => p[2] > 0).map((p) => [p[0], p[1]] as const);
        return pts.length > 1 ? <path key={k} d={poly(pts)} fill="none" stroke="#fff" strokeOpacity={0.22} /> : null; })}
      {[-60, -30, 0, 30, 60].map((d) => { const lat = (d * Math.PI) / 180; return <ellipse key={d} cx={cx} cy={cy - R * Math.sin(lat)} rx={R * Math.cos(lat)} ry={R * Math.cos(lat) * 0.12} fill="none" stroke="#fff" strokeOpacity={0.18} />; })}
      {src.map(([lon, lat, ph], k) => { const [x, y, z] = proj(lon, lat * 0.6); if (z < 0) return null; const p = ((t * 0.9 + ph) % 1); const mx = (x + node[0]) / 2, my = Math.min(y, node[1]) - 120;
        const bz = (u: number) => [(1 - u) * (1 - u) * x + 2 * (1 - u) * u * mx + u * u * node[0], (1 - u) * (1 - u) * y + 2 * (1 - u) * u * my + u * u * node[1]] as const;
        const [hx, hy] = bz(p); return <g key={k}><path d={poly(Array.from({ length: 16 }, (_, i) => bz(i / 15)))} fill="none" stroke={TEAL} strokeOpacity={0.25} strokeWidth={1.5} /><circle cx={x} cy={y} r={4} fill="#fff" opacity={0.7} /><circle cx={hx} cy={hy} r={4.5} fill={TEAL} /></g>; })}
      <circle cx={node[0]} cy={node[1]} r={16} fill={C.peach} filter="url(#lq-g)" />
    </g>
    <Rings x={node[0]} y={node[1]} t={t} at={bEarth} R={300} />
    <g opacity={rp(t, 0.3)}><Tag x={node[0] + 200} y={node[1] - 60} s="QQQ" size={32} /></g>
    <g opacity={rp(t, bEarth - 0.6)}><Tag x={cx} y={870} s="most liquid" bg={TEAL} size={32} /></g>
  </Svg>;
};

// ── 8 · "From 2016 to February 2023": the test window — every trading day ticks along a 7-year axis.
export const Window: React.FC<{ t: number; bFeb: number }> = ({ t, bFeb }) => {
  const x0 = 220, x1 = 1700; const yrs = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023]; const X = (y: number) => lerp(x0, x1, (y - 2016) / (2023 + 47 / 365 - 2016)); const xe = X(2023 + 47 / 365);
  const fill = rp(t, 0.1, Math.max(0.8, bFeb), EIO); const nd = Math.floor(fill * 1792); const feb = rp(t, bFeb, 0.4, BACK);
  return <Svg>
    <line x1={x0} x2={x1} y1={600} y2={600} stroke={W55} strokeWidth={2} />
    {yrs.map((y) => <g key={y} opacity={rp(t, (y - 2016) * 0.06)}><line x1={X(y)} x2={X(y)} y1={590} y2={630} stroke="#fff" strokeWidth={2} /><L x={X(y) + 8} y={672} s={String(y)} a="start" size={28} c={y === 2016 ? "#fff" : C.text2} /></g>)}
    {Array.from({ length: nd }, (_, i) => { const x = lerp(x0, xe, i / 1792); const h = 30 + ((i * 7919) % 97) * 1.6; return <line key={i} x1={x} x2={x} y1={590} y2={590 - h} stroke={(i * 31) % 5 === 0 ? POS : "#fff"} strokeOpacity={0.35} strokeWidth={1} />; })}
    <rect x={x0} y={240} width={Math.max(0, lerp(x0, xe, fill) - x0)} height={10} rx={5} fill={C.peach} />
    {feb > 0 && <g><line x1={xe} x2={xe} y1={220} y2={630} stroke={C.peach} strokeWidth={4} /><g transform={`translate(${xe},180) scale(${feb})`}><Tag x={0} y={0} s="Feb 2023" bg={C.peach} size={32} /></g></g>}
    <Rings x={xe} y={245} t={t} at={bFeb} R={200} />
    <g opacity={rp(t, 0.1)}><Tag x={x0 + 70} y={180} s="2016" size={32} /></g>
  </Svg>;
};

// ── 9 · "$25,000 became $192,806": the ORB equity rises on a linear axis; counter rolls to the exact value.
const CURVE = (() => { const r = rng(675); const n = 160; let w = 0; return Array.from({ length: n + 1 }, (_, i) => { const u = i / n; w = w * 0.9 + (r() - 0.45) * 0.035; return SRC.start * Math.exp(Math.log(SRC.paperQQQ / SRC.start) * (0.75 * u + 0.25 * u * u) + w * Math.sin(Math.PI * u)); }).map((v, i, a) => (i === a.length - 1 ? SRC.paperQQQ : i === 0 ? SRC.start : v)); })();
export const PaperCurve: React.FC<{ t: number; bBecame: number; bEnd: number }> = ({ t, bBecame, bEnd }) => {
  const x0 = 250, x1 = 1250, Y = (v: number) => 830 - (v / 200000) * 620; const dr = rp(t, bBecame, Math.max(0.6, bEnd - bBecame), EIO); const n = CURVE.length - 1; const k = Math.max(1, Math.floor(dr * n));
  const pts = CURVE.slice(0, k + 1).map((v, i) => [lerp(x0, x1, i / n), Y(v)] as const); const tip = pts[pts.length - 1]; const v = dr >= 1 ? SRC.paperQQQ : CURVE[k]; const done = rp(t, bEnd, 0.4, BACK);
  return <Svg>
    <defs><Glow id="pc-g" s={8} /><linearGradient id="pc-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={POS} stopOpacity={0.3} /><stop offset="1" stopColor={POS} stopOpacity={0} /></linearGradient></defs>
    {[0, 50000, 100000, 150000, 200000].map((g) => <g key={g} opacity={rp(t, 0.05)}><line x1={x0} x2={x1} y1={Y(g)} y2={Y(g)} stroke={g ? W15 : W55} strokeDasharray={g ? "4 10" : undefined} /><L x={x0 - 20} y={Y(g) + 9} s={g ? `$${g / 1000}K` : "$0"} a="end" size={26} /></g>)}
    <L x={x0} y={876} s="2016" size={26} /><L x={x1} y={876} s="Feb 2023" size={26} />
    <Coin x={x0} y={Y(SRC.start)} r={54 * rp(t, 0, 0.5, BACK)} t={t} s="$" size={44} glow={0.3} />
    <g opacity={rp(t, 0.2)}><L x={x0 + 70} y={Y(SRC.start) - 40} s="$25,000" a="start" size={34} c={C.peach} /></g>
    {k > 1 && <><path d={`${poly(pts)} L${tip[0]},${Y(0)} L${x0},${Y(0)} Z`} fill="url(#pc-a)" /><path d={poly(pts)} fill="none" stroke={POS} strokeWidth={5} filter="url(#pc-g)" /><circle cx={tip[0]} cy={tip[1]} r={10} fill="#fff" /></>}
    <Hero x={1840} y={560} s={usd(v)} size={110} a="end" o={rp(t, bBecame - 0.2, 0.3)} />
    {done > 0 && <g transform={`translate(1660,650) scale(${done})`}><Tag x={0} y={0} s={`+${SRC.paperQQQPct}%`} bg={POS} size={36} /></g>}
    <Rings x={tip[0]} y={tip[1]} t={t} at={bEnd} c={POS} R={240} />
  </Svg>;
};

// ── 10 · "Buying and holding QQQ ended at $67,000": area-true discs, $25,000 inside $67,307 inside $192,806.
export const Bench: React.FC<{ t: number; bHold: number; bEnd: number }> = ({ t, bHold, bEnd }) => {
  const cx = 760, cy = 500, k = 0.75; const R = (v: number) => k * Math.sqrt(v); const orb = rp(t, 0, 0.5, BACK); const bh = rp(t, bHold, Math.max(0.6, bEnd - bHold), EIO); const vB = lerp(SRC.start, SRC.benchQQQ, bh);
  return <Svg>
    <circle cx={cx} cy={cy} r={R(SRC.paperQQQ) * orb} fill={POS} fillOpacity={0.16} stroke={POS} strokeWidth={4} />
    <circle cx={cx} cy={cy + R(SRC.paperQQQ) - R(vB)} r={R(vB)} fill="#fff" fillOpacity={0.12} stroke="#fff" strokeWidth={3} opacity={c01(bh * 4)} />
    <circle cx={cx} cy={cy + R(SRC.paperQQQ) - R(SRC.start)} r={R(SRC.start)} fill={C.peach} fillOpacity={0.3} stroke={C.peach} strokeWidth={3} />
    <L x={cx} y={cy + R(SRC.paperQQQ) - R(SRC.start) + 10} s="$25,000" size={26} c="#fff" />
    <line x1={cx + R(SRC.paperQQQ) * 0.7} y1={cy - R(SRC.paperQQQ) * 0.7} x2={1240} y2={290} stroke={POS} strokeWidth={1.5} strokeDasharray="4 6" />
    <Hero x={1260} y={300} s={usd(SRC.paperQQQ)} size={96} c={POS} /><g opacity={rp(t, 0.3)}><Tag x={1380} y={360} s={`ORB +${SRC.paperQQQPct}%`} bg={POS} size={28} /></g>
    <g opacity={c01(bh * 3)}><line x1={cx + R(vB) * 0.9} y1={cy + R(SRC.paperQQQ) - R(vB) - R(vB) * 0.2} x2={1240} y2={590} stroke="#fff" strokeWidth={1.5} strokeDasharray="4 6" />
      <Hero x={1260} y={610} s={usd(bh >= 1 ? SRC.benchQQQ : vB)} size={96} c="#fff" /><Tag x={1420} y={670} s={`buy & hold +${SRC.benchPct}%`} size={28} /></g>
    <Rings x={cx} y={cy + R(SRC.paperQQQ) - R(SRC.benchQQQ)} t={t} at={bEnd} c="#fff" R={260} />
  </Svg>;
};

// ── 11 · "Then they ran it on TQQQ, the three-times leveraged version": one day of QQQ moves; TQQQ = the same moves × 3. ProShares.
export const Lever3: React.FC<{ t: number; bT: number; b3: number }> = ({ t, bT, b3 }) => {
  const x0 = 260, x1 = 1660, y0 = 500; const q = rng(33); const mv = Array.from({ length: 28 }, () => (q() - 0.5) * 2); const show = rp(t, 0.05, 0.7, EIO); const tri = rp(t, b3, 0.7, BACK);
  return <><Svg>
    <line x1={x0} x2={x1} y1={y0} y2={y0} stroke={W55} strokeWidth={2} />
    {mv.map((m, i) => { if (i / mv.length > show) return null; const x = lerp(x0 + 30, x1 - 30, i / (mv.length - 1)); const h1 = m * 65, h3 = m * 65 * lerp(1, 3, c01(tri));
      return <g key={i}><line x1={x - 12} x2={x - 12} y1={y0} y2={y0 - h3} stroke={GOLD} strokeWidth={14} opacity={c01(tri * 2)} /><line x1={x + 8} x2={x + 8} y1={y0} y2={y0 - h1} stroke="#fff" strokeWidth={10} opacity={0.85} /></g>; })}
    <g opacity={rp(t, 0.3)}><Tag x={x0 + 60} y={250} s="QQQ" size={32} /></g>
    <g opacity={c01(tri * 2)}><Tag x={x0 + 220} y={250} s="TQQQ" bg={GOLD} size={32} /></g>
    {tri > 0 && <g transform={`translate(1560,240) scale(${tri})`}><Hero x={0} y={50} s="3×" size={170} a="middle" c={GOLD} /></g>}
    <Rings x={1560} y={200} t={t} at={b3} c={GOLD} R={260} />
  </Svg><LogoOr slug="proshares" name="ProShares" t={t} at={bT} x={960} y={860} h={60} /></>;
};

// ── 12/14 · percent bars: buy & hold +169 %, QQQ +675 %, TQQQ +1,485 % — then the tight stop +9,350 % blows the scale.
const BARS: [string, number, string][] = [["buy & hold", SRC.benchPct, "#fff"], ["QQQ", SRC.paperQQQPct, POS], ["TQQQ", SRC.paperTQQQPct, GOLD], ["tight stop", SRC.paperTightPct, C.peach]];
export const PctBars: React.FC<{ t: number; bPlus: number; tight?: boolean }> = ({ t, bPlus, tight }) => {
  const base = 800, x0 = tight ? 420 : 520, dx = tight ? 360 : 440; const scaleTo = tight ? lerp(SRC.paperTQQQPct, SRC.paperTightPct, rp(t, 0.1, 1.1, EIO)) : SRC.paperTQQQPct;
  const K = 560 / scaleTo; const n = tight ? 4 : 3;
  return <Svg>
    <defs><Glow id={tight ? "pb4-g" : "pb3-g"} s={9} /></defs>
    <line x1={x0 - 160} x2={x0 + (n - 1) * dx + 160} y1={base} y2={base} stroke={W55} strokeWidth={2} />
    {BARS.slice(0, n).map(([nm, v, col], i) => { const grow = tight ? (i < 3 ? 1 : rp(t, 0.1, 1.1, EIO)) : i < 2 ? rp(t, 0.05 + i * 0.12, 0.45, BACK) : rp(t, bPlus, 1.4, EIO); const h = v * K * grow; const x = x0 + i * dx;
      const shown = i === 3 || (i === 2 && !tight) ? Math.round(v * c01(grow)) : v;
      return <g key={nm}><rect x={x - 70} y={base - h} width={140} height={h} rx={10} fill={col} opacity={i >= 2 ? 0.95 : 0.75} filter={i === n - 1 ? `url(#${tight ? "pb4-g" : "pb3-g"})` : undefined} />
        <L x={x} y={base - h - 22} s={`+${fmt(shown)}%`} size={i === n - 1 ? 64 : 40} c="#fff" w={300} />
        <L x={x} y={base + 50} s={nm} size={30} c={col} /></g>; })}
    {tight && <Rings x={x0 + 3 * dx} y={base - 560} t={t} at={1.2} c={C.peach} R={300} />}
  </Svg>;
};

// ── 13 · "near the end, almost as a footnote, a tighter stop": a lens finds the footnote; inside, the stop slides up tight (5 % of 14-day ATR).
export const Footnote: React.FC<{ t: number; bFoot: number; bTight: number }> = ({ t, bFoot, bTight }) => {
  const px = 300, py = 130, pw = 520, ph = 720; const lens = rp(t, bFoot - 0.4, 0.6, BACK); const lx = 1250, ly = 470, LR = 290; const tight = rp(t, bTight, 0.7, EIO); const hi = rp(t, bFoot, 0.4);
  const fy = py + ph * 0.92 + 3; const q = rng(8); const pr = Array.from({ length: 40 }, (_, i) => [lx - LR + 40 + i * ((2 * LR - 80) / 39), ly - 40 - i * 3 + (q() - 0.5) * 50] as const);
  const stopY = lerp(ly + 170, ly + 30, tight);
  return <Svg>
    <defs><clipPath id="fn-lens"><circle cx={lx} cy={ly} r={LR} /></clipPath></defs>
    <Page x={px} y={py} w={pw} h={ph} hi={hi} />
    {lens > 0 && <g opacity={c01(lens)}>
      <line x1={px + pw * 0.65} y1={fy} x2={lx - LR * 0.8} y2={ly + LR * 0.6} stroke={W55} strokeWidth={2} strokeDasharray="5 6" />
      <circle cx={lx} cy={ly} r={LR * lens} fill="rgba(4,9,13,0.85)" stroke="#fff" strokeWidth={4} />
      <g clipPath="url(#fn-lens)">
        <path d={poly(pr)} fill="none" stroke="#fff" strokeWidth={4} />
        <line x1={lx - LR} x2={lx + LR} y1={stopY} y2={stopY} stroke={NEG} strokeWidth={4} strokeDasharray="10 8" />
        <rect x={lx - LR} y={Math.min(stopY, ly - 40)} width={2 * LR} height={Math.abs(stopY - (ly - 40))} fill={NEG} opacity={0.12} />
      </g>
      <g opacity={rp(t, bTight + 0.3)}><Tag x={lx} y={ly + LR + 50} s={`${SRC.atrPct}% of ${SRC.atrDays}-day ATR`} bg={NEG} size={30} /></g>
      <g opacity={rp(t, bTight + 0.5)}><Tag x={lx + LR + 40} y={ly - LR + 30} s="no target" size={28} /></g>
    </g>}
    <g opacity={rp(t, bFoot)}><text x={px + pw * 0.1 - 22} y={fy + 10} fill={GOLD} fontFamily={display} fontSize={34}>*</text></g>
  </Svg>;
};

// ── 15 · "Six point four million dollars, from twenty-five thousand": log rings, one per decade; the coin blasts out to $6,400,000.
export const SixFour: React.FC<{ t: number; bFrom: number }> = ({ t, bFrom }) => {
  const cx = 560, cy = 480; const Rr = (v: number) => (Math.log10(v) - 4) * 100 + 50; const g = rp(t, 0.05, 1.0, EIO); const v = Math.exp(lerp(Math.log(SRC.start), Math.log(SRC.paperTight$), g));
  return <Svg>
    <defs><Glow id="sf-g" s={9} /></defs>
    {[4, 5, 6].map((d) => <g key={d}><circle cx={cx} cy={cy} r={Rr(10 ** d)} fill="none" stroke={W30} strokeWidth={1.5} strokeDasharray="3 9" /><L x={cx} y={cy - Rr(10 ** d) - 8} s={d === 4 ? "$10K" : d === 5 ? "$100K" : "$1M"} size={24} c={W55} /></g>)}
    <circle cx={cx} cy={cy} r={Rr(v)} fill={C.peach} fillOpacity={0.12} stroke={C.peach} strokeWidth={5} filter="url(#sf-g)" />
    <circle cx={cx} cy={cy} r={Rr(SRC.start)} fill="none" stroke="#fff" strokeWidth={3} />
    <Rings x={cx} y={cy} t={t} at={1.05} c={C.peach} R={500} />
    <Hero x={1840} y={520} s={usd(g >= 1 ? SRC.paperTight$ : v)} size={130} a="end" />
    <g opacity={rp(t, bFrom)}><Hero x={1840} y={640} s="from $25,000" size={56} a="end" c={C.peach} /></g>
    <g opacity={rp(t, 0.4)}><Tag x={1640} y={330} s={`+${fmt(SRC.paperTightPct)}%`} bg={C.peach} size={34} /></g>
  </Svg>;
};
export { W30, W15, rng, Hero };
