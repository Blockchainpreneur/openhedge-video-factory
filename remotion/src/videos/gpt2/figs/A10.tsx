// 10_bounce — native 1920×1080 figures: bond-futures "discovery", bid-ask bounce, Roll (1984), costs, latency geometry.
import React from "react";
import { Easing } from "remotion";
import { C, POS, NEG } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, rng, Tag, EIO, GOLD, TEAL, LILAC } from "../hooks";
import { SRC, MKTS } from "../data";
import { Svg, L, Hero, Arrow, cloud, yOf, sgn, arc, sector } from "./A08";
import { Sphere } from "./A09";

const W1 = "rgba(255,255,255,0.35)";
const pathOf = (pts: [number, number][]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
// Roll-model print sequence: q ∈ {+1 buyer at ask, −1 seller at bid}, i.i.d.
const QS = (() => { const q = rng(1984); return Array.from({ length: 40 }, () => (q() < 0.5 ? 1 : -1)); })();

// 1 · The discovery: eight markets sit at 0, the two bond futures jump out
export const Discover: React.FC<{ t: number }> = ({ t }) => {
  const X = (v: number) => 360 + ((v + 0.05) / 0.35) * 1200, y0 = 600; const fly = rp(t, 1.0, 1.0, EIO);
  const st: Record<string, number> = {}; const lev = MKTS.map((m) => { const k = SRC.corr[m].toFixed(2); st[k] = (st[k] ?? 0) + 1; return st[k] - 1; });
  return <Svg>
    <line x1={300} x2={1620} y1={y0} y2={y0} stroke="#fff" strokeOpacity={0.6} strokeWidth={2} />
    {[-0.05, 0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3].map((v) => <g key={v}><line x1={X(v)} x2={X(v)} y1={y0} y2={y0 + 16} stroke="#fff" strokeOpacity={0.6} /><L x={X(v)} y={y0 + 54} s={v === 0 ? "0" : sgn(v)} size={28} /></g>)}
    <L x={1620} y={y0 + 100} s="r · 2026" a="end" />
    {MKTS.map((m, i) => { const e = rp(t, 0.05 + i * 0.05, 0.4); const y = y0 - 30 - lev[i] * 34; return <circle key={m} cx={X(SRC.corr[m])} cy={y - (1 - e) * 100} r={11} fill="#fff" opacity={0.75 * e} />; })}
    <Tag x={X(0.005)} y={y0 - 190} s="8 markets" size={26} o={rp(t, 0.4)} />
    {(["ZN", "ZB"] as const).map((m, i) => { const v = SRC.corr[m] * fly; const y = y0 - (i ? 60 : 150) * fly - 30; const x = X(v); const p = (t * 1.2 + i * 0.4) % 1;
      return <g key={m} opacity={rp(t, 0.6)}><line x1={x} x2={x} y1={y} y2={y0} stroke={POS} strokeOpacity={0.5} /><circle cx={x} cy={y} r={16} fill={POS} />
        {fly > 0.9 && <circle cx={x} cy={y} r={16 + 30 * p} fill="none" stroke={POS} opacity={1 - p} />}
        <L x={x + (i ? -30 : 30)} y={y + 10} s={m} a={i ? "end" : "start"} c="#fff" size={34} o={fly} /></g>; })}
  </Svg>;
};

// 2 · Bond futures are bonds: price–yield curves of a 10-year and a 30-year 6% bond, duration as the tangent slope
const bondP = (y: number, T: number) => { let p = 0; for (let k = 1; k <= T * 2; k++) p += 3 / Math.pow(1 + y / 2, k); return p + 100 / Math.pow(1 + y / 2, T * 2); };
export const PriceYield: React.FC<{ t: number }> = ({ t }) => {
  const X0 = 400, XW = 1100, Y0 = 820, X = (y: number) => X0 + ((y - 0.01) / 0.09) * XW, Y = (p: number) => Y0 - ((p - 40) / 190) * 600; const yy = 0.06 + 0.025 * Math.sin(Math.max(0, t - 1.0) * 1.5);
  const curve = (T: number) => Array.from({ length: 61 }, (_, i) => { const y = 0.01 + (i / 60) * 0.09; return [X(y), Y(bondP(y, T))] as [number, number]; }); const d = rp(t, 0.1, 1.2, EIO);
  return <Svg>
    <line x1={X0} x2={X0 + XW} y1={Y0} y2={Y0} stroke="#fff" strokeOpacity={0.5} /><line x1={X0} x2={X0} y1={Y0} y2={Y(230)} stroke="#fff" strokeOpacity={0.5} />
    {[0.02, 0.04, 0.06, 0.08].map((v) => <L key={v} x={X(v)} y={Y0 + 44} s={`${v * 100}%`} size={26} />)}<L x={X0 + XW} y={Y0 + 90} s="yield" a="end" /><L x={X0 - 16} y={Y(230) - 20} s="price" a="start" />
    {[[10, TEAL, "ZN · 10y"], [30, C.peach, "ZB · 30y"]].map(([T, col, lab], i) => { const pts = curve(T as number); const sh = pts.slice(0, Math.max(2, Math.floor(61 * d)));
      const p = bondP(yy, T as number), h = 0.0005, sl = (bondP(yy + h, T as number) - bondP(yy - h, T as number)) / (2 * h); const x = X(yy), y = Y(p); const dx = 0.012;
      return <g key={i}><path d={smoothPath(sh)} fill="none" stroke={col as string} strokeWidth={4} />
        <g opacity={rp(t, 1.0)}><line x1={X(yy - dx)} y1={Y(p - sl * dx)} x2={X(yy + dx)} y2={Y(p + sl * dx)} stroke="#fff" strokeWidth={2.5} strokeDasharray="6 5" /><circle cx={x} cy={y} r={11} fill={col as string} /></g>
        <Tag x={pts[54][0]} y={pts[54][1] + (i ? 60 : -60)} s={lab as string} bg={col as string} size={28} o={d} /></g>; })}
    <Hero x={1500} y={240} s="P = Σ c/(1+y)ᵗ" size={64} a="end" o={rp(t, 0.4)} />
  </Svg>;
};

// 3–4 · Correlation clouds for ZN and ZB with exact sample r
const CZ = cloud(220, 2501), CB = cloud(220, 2202);
const RCloud: React.FC<{ t: number; cx: number; cy: number; s: number; r: number; data: { xs: number[]; zs: number[] }; col: string; n?: number }> = ({ t, cx, cy, s, r, data, col }) => <g>
  <line x1={cx - 2.8 * s} x2={cx + 2.8 * s} y1={cy} y2={cy} stroke={W1} /><line x1={cx} x2={cx} y1={cy - 2.8 * s} y2={cy + 2.8 * s} stroke={W1} />
  {data.xs.map((x, i) => <circle key={i} cx={cx + x * s} cy={cy - yOf(x, data.zs[i], r) * s} r={Math.max(3.5, s / 22)} fill={col} opacity={0.8 * rp(t, i * 0.003, 0.3)} />)}
  <line x1={cx - 2.6 * s} x2={cx + 2.6 * s} y1={cy + r * 2.6 * s} y2={cy - r * 2.6 * s} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
</g>;
export const ZNCloud: React.FC<{ t: number }> = ({ t }) => {
  const r = lerp(0, SRC.corr.ZN, rp(t, 0.5, 1.6, EIO)); const th = Math.acos(r); const px = 1240, py = 720, VR = 300;
  return <Svg>
    <RCloud t={t} cx={680} cy={470} s={110} r={r} data={CZ} col={TEAL} />
    <L x={680 + 300} y={470 + 44} s="expected" a="end" /><L x={694} y={470 - 290} s="happened" a="start" />
    <path d={sector(px, py, 120, -th, 0)} fill={C.peach} opacity={0.14} /><path d={arc(px, py, 120, 0, -th)} fill="none" stroke={C.peach} strokeWidth={3} />
    <line x1={px} x2={px + Math.cos(th) * VR} y1={py + 12} y2={py + 12} stroke={POS} strokeWidth={10} strokeLinecap="round" />
    <Arrow x1={px} y1={py} x2={px + VR} y2={py} c="rgba(255,255,255,0.8)" w={4} /><Arrow x1={px} y1={py} x2={px + Math.cos(th) * VR} y2={py - Math.sin(th) * VR} c="#fff" w={5} />
    <L x={px + 150} y={py - 40} s={`θ = ${Math.round((th * 180) / Math.PI)}°`} c={C.peach} size={32} a="start" />
    <Hero x={px + 160} y={250} s={`r = ${r.toFixed(2)}`} size={110} c={POS} /><Tag x={px + 160} y={320} s="ZN · 10-year" bg={TEAL} size={30} />
  </Svg>;
};
export const ZBCloud: React.FC<{ t: number }> = ({ t }) => {
  const r = lerp(0, SRC.corr.ZB, rp(t, 0.3, 1.4, EIO));
  return <Svg>
    <RCloud t={t + 5} cx={520} cy={500} s={70} r={SRC.corr.ZN} data={CZ} col={TEAL} />
    <RCloud t={t} cx={1300} cy={480} s={105} r={r} data={CB} col={C.peach} />
    <Hero x={520} y={820} s="0.25" size={84} c={TEAL} /><Tag x={520} y={240} s="ZN · 10y" bg={TEAL} size={28} />
    <Hero x={1300} y={840} s={r.toFixed(2)} size={110} c={C.peach} /><Tag x={1300} y={150} s="ZB · 30y" bg={C.peach} size={30} />
  </Svg>;
};

// 5 · Enormous: ten vectors at angle arccos r — eight are ⟂ to the outcome, the two bonds lean in
export const Fan: React.FC<{ t: number }> = ({ t }) => {
  const px = 560, py = 800, R = 620; const all = [...MKTS, "ZN", "ZB"];
  return <Svg>
    <path d={arc(px, py, R, -Math.PI / 2 - 0.12, 0)} fill="none" stroke={W1} strokeWidth={2} />
    {Array.from({ length: 21 }, (_, i) => { const a = -((i * 5) * Math.PI) / 180; return <line key={i} x1={px + Math.cos(a) * (R - (i % 3 ? 12 : 26))} y1={py + Math.sin(a) * (R - (i % 3 ? 12 : 26))} x2={px + Math.cos(a) * R} y2={py + Math.sin(a) * R} stroke="#fff" strokeOpacity={0.45} />; })}
    <Arrow x1={px} y1={py} x2={px + R - 30} y2={py} c="rgba(255,255,255,0.85)" w={5} /><L x={px + R} y={py + 46} s="what happened" a="end" />
    {all.map((m, i) => { const r = SRC.corr[m]; const th = Math.acos(r); const bond = m === "ZN" || m === "ZB"; const e = bond ? rp(t, 1.0 + (m === "ZB" ? 0.3 : 0), 0.9, EIO) : rp(t, 0.1 + i * 0.05, 0.5); const a = -lerp(Math.PI / 2, th, bond ? e : 1);
      const L2 = R - 70 - (bond ? 0 : i * 6); return <g key={m} opacity={bond ? 1 : e}><Arrow x1={px} y1={py} x2={px + Math.cos(a) * L2} y2={py + Math.sin(a) * L2} c={bond ? POS : "rgba(255,255,255,0.5)"} w={bond ? 5 : 2.5} />
        {bond && <L x={px + Math.cos(a) * (L2 + 40) + (m === "ZN" ? 20 : -20)} y={py + Math.sin(a) * (L2 + 40) + 10} s={m} a={m === "ZN" ? "start" : "end"} c="#fff" size={32} o={e} />}</g>; })}
    <L x={px + 20} y={py - R - 20} s="8 markets · 90°" a="start" />
    <Hero x={1480} y={420} s="0.25" size={170} c={POS} o={rp(t, 1.4)} /><L x={1480} y={480} s="vs ≈ 0" size={36} o={rp(t, 1.7)} />
    <Tag x={1480} y={560} s="1 minute ahead" size={30} o={rp(t, 1.9)} />
  </Svg>;
};

// 6 · Order book: bid depth (left) and ask depth (right) on a price ladder; the last trade bounces across the one-tick spread
export const OrderBook: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const cx = 960, my = 470, dt = 46; const yAsk = (k: number) => my - (k - 0.5) * dt, yBid = (k: number) => my + (k - 0.5) * dt; const q = rng(66);
  const dep = Array.from({ length: 16 }, (_, i) => 80 + (i % 8) * 38 + q() * 90); const bn = rp(t, beats[0], 0.4);
  const ph = Math.max(0, t - beats[0]) * 3.2; const side = Math.floor(ph) % 2 === 0 ? QS[Math.floor(ph) % 40] : -QS[Math.floor(ph) % 40]; const ly = side > 0 ? yAsk(1) : yBid(1);
  return <Svg>
    {Array.from({ length: 8 }, (_, k) => { const e = rp(t, 0.1 + k * 0.08, 0.5, EIO); return <g key={k}>
      <rect x={cx + 20} y={yAsk(k + 1) - 17} width={dep[k] * e} height={34} rx={8} fill={POS} opacity={k === 0 ? 0.95 : 0.55} />
      <rect x={cx - 20 - dep[k + 8] * e} y={yBid(k + 1) - 17} width={dep[k + 8] * e} height={34} rx={8} fill={NEG} opacity={k === 0 ? 0.95 : 0.55} /></g>; })}
    <line x1={cx} x2={cx} y1={yAsk(8.6)} y2={yBid(8.6)} stroke="#fff" strokeOpacity={0.3} />
    <L x={cx + 40} y={yAsk(8) - 40} s="ask" a="start" c={POS} size={36} /><L x={cx - 40} y={yAsk(8) - 40} s="bid" a="end" c={NEG} size={36} />
    <g opacity={rp(t, 0.8)}><line x1={cx - 520} x2={cx - 520} y1={yAsk(1)} y2={yBid(1)} stroke="#fff" strokeWidth={3} /><line x1={cx - 536} x2={cx - 504} y1={yAsk(1)} y2={yAsk(1)} stroke="#fff" strokeWidth={3} /><line x1={cx - 536} x2={cx - 504} y1={yBid(1)} y2={yBid(1)} stroke="#fff" strokeWidth={3} />
      <L x={cx - 545} y={my + 10} s="1 tick" a="end" c="#fff" size={34} />
      <line x1={cx - 500} x2={cx + 500} y1={my} y2={my} stroke="#fff" strokeOpacity={0.35} strokeDasharray="6 8" /></g>
    <g opacity={bn}><circle cx={cx + 560} cy={ly} r={20} fill="#fff" /><circle cx={cx + 560} cy={ly} r={20 + 26 * (ph % 1)} fill="none" stroke="#fff" opacity={1 - (ph % 1)} />
      <line x1={cx + 560} x2={cx + 560} y1={yAsk(1)} y2={yBid(1)} stroke="#fff" strokeOpacity={0.4} strokeDasharray="4 6" /><L x={cx + 600} y={ly + 10} s="last" a="start" c="#fff" size={30} /></g>
    <Tag x={cx + 560} y={yAsk(4)} s="bid-ask bounce" bg={C.peach} size={34} o={bn} />
  </Svg>;
};

// 7 · Prints on two rails: buyers pay the ask, sellers get the bid
const Rails: React.FC<{ t: number; ya: number; yb: number; n: number; hlBuy: number; hlSell: number; saw?: number; X0?: number; dx?: number }> = ({ t, ya, yb, n, hlBuy, hlSell, saw = 0, X0 = 300, dx = 50 }) => {
  const pts = QS.slice(0, n).map((q, i) => [X0 + i * dx, q > 0 ? ya : yb] as [number, number]); const shown = Math.floor(rp(t, 0.1, 2.4, Easing.linear) * n);
  return <g>
    <line x1={X0 - 60} x2={X0 + n * dx} y1={ya} y2={ya} stroke={POS} strokeOpacity={0.6} strokeWidth={2} /><line x1={X0 - 60} x2={X0 + n * dx} y1={yb} y2={yb} stroke={NEG} strokeOpacity={0.6} strokeWidth={2} />
    <line x1={X0 - 60} x2={X0 + n * dx} y1={(ya + yb) / 2} y2={(ya + yb) / 2} stroke="#fff" strokeOpacity={0.3} strokeDasharray="6 8" />
    {saw > 0 && <path d={pathOf(pts.slice(0, Math.max(2, Math.min(shown, Math.floor(n * saw)))))} fill="none" stroke="#fff" strokeWidth={3} strokeLinejoin="round" />}
    {pts.slice(0, shown).map((p, i) => { const buy = QS[i] > 0; const hl = buy ? hlBuy : hlSell; return <circle key={i} cx={p[0]} cy={p[1]} r={lerp(8, 13, hl)} fill={buy ? POS : NEG} opacity={0.35 + 0.65 * hl} />; })}
  </g>;
};
export const Prints: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const ya = 360, yb = 600; const sell = rp(t, beats[0], 0.5);
  return <Svg>
    <Rails t={t} ya={ya} yb={yb} n={26} hlBuy={1 - sell * 0.7} hlSell={0.15 + sell * 0.85} />
    <L x={1640} y={ya + 10} s="ask" a="start" c={POS} size={36} /><L x={1640} y={yb + 10} s="bid" a="start" c={NEG} size={36} /><L x={1640} y={(ya + yb) / 2 + 10} s="mid" a="start" size={28} />
    <Tag x={420} y={ya - 70} s="buyers pay" bg={POS} size={30} o={rp(t, 0.3) * (1 - sell * 0.6)} />
    <Tag x={420} y={yb + 70} s="sellers get" bg={NEG} size={30} o={sell} />
  </Svg>;
};

// 8 · One tick apart: the prints joined become a saw-tooth; Δp alternates
export const Saw: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const ya = 330, yb = 470, X0 = 300, dx = 50, n = 26; const jump = rp(t, beats[0], 1.2, EIO);
  return <Svg>
    <Rails t={t + 3} ya={ya} yb={yb} n={n} hlBuy={1} hlSell={1} saw={jump} X0={X0} dx={dx} />
    <g opacity={rp(t, 0.2)}><line x1={X0 - 110} x2={X0 - 110} y1={ya} y2={yb} stroke="#fff" strokeWidth={3} /><line x1={X0 - 126} x2={X0 - 94} y1={ya} y2={ya} stroke="#fff" strokeWidth={3} /><line x1={X0 - 126} x2={X0 - 94} y1={yb} y2={yb} stroke="#fff" strokeWidth={3} />
      <L x={X0 - 130} y={(ya + yb) / 2 + 12} s="1 tick" a="end" c="#fff" size={34} /></g>
    {QS.slice(1, n).map((q, i) => { const d = q - QS[i]; const x = X0 + (i + 1) * dx; const e = rp(t, beats[0] + 0.2 + i * 0.04, 0.3); if (d === 0) return <circle key={i} cx={x} cy={680} r={6} fill="#fff" opacity={0.5 * e} />;
      return <Arrow key={i} x1={x} y1={680 + (d > 0 ? 34 : -34)} x2={x} y2={680 + (d > 0 ? -34 : 34)} c={d > 0 ? POS : NEG} w={4} h={14} o={e} />; })}
    <L x={X0 - 110} y={690} s="Δp" a="middle" c="#fff" size={36} o={rp(t, beats[0])} />
  </Svg>;
};

// 9 · After an uptick: Roll-model branch probabilities (½ down, ½ unchanged, 0 up) vs a fair random walk (½, ½)
export const Tree: React.FC<{ t: number }> = ({ t }) => {
  const rx = 520, ry = 470; const br = [{ s: "↑", p: "0", y: 220, c: POS, w: 0 }, { s: "0", p: "½", y: 470, c: "#fff", w: 1 }, { s: "↓", p: "½", y: 720, c: NEG, w: 1 }];
  return <Svg>
    <circle cx={rx} cy={ry} r={54} fill={POS} fillOpacity={0.2} stroke={POS} strokeWidth={3} /><Hero x={rx} y={ry + 26} s="↑" size={72} c={POS} />
    <L x={rx} y={ry + 100} s="uptick" c={POS} />
    {br.map((b, i) => { const e = rp(t, 0.3 + i * 0.25, 0.6, EIO); const x2 = 1180; return <g key={i}>
      <path d={`M${rx + 56},${ry} C${rx + 300},${ry} ${x2 - 300},${b.y} ${lerp(rx + 56, x2 - 60, e)},${lerp(ry, b.y, e)}`} fill="none" stroke={b.c} strokeWidth={b.w ? 10 : 2} strokeDasharray={b.w ? undefined : "4 8"} opacity={b.w ? 0.9 : 0.5} />
      <circle cx={x2} cy={b.y} r={54} fill={b.c} fillOpacity={0.16 * e} stroke={b.c} strokeWidth={3} opacity={e} /><Hero x={x2} y={b.y + 26} s={b.s} size={64} c={b.c} o={e} />
      <Hero x={x2 + 110} y={b.y + 30} s={b.p} size={84} a="start" c={b.c} o={rp(t, 1.0 + i * 0.2)} /></g>; })}
    <g opacity={rp(t, 1.8)}><L x={1560} y={250} s="random walk: ½" a="start" size={28} /><L x={1560} y={745} s="random walk: ½" a="start" size={28} /></g>
    <Tag x={rx} y={180} s="next minute" size={28} o={rp(t, 0.2)} />
  </Svg>;
};

// 10 · Nothing happened: the true value m is flat; the print is m ± s/2 chosen by a coin qₜ
export const FlatMid: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const my = 440, hs = 90, X0 = 320, dx = 64, n = 20; const shown = Math.floor(rp(t, 0.1, 1.2, Easing.linear) * n); const sl = rp(t, beats[0], 0.5);
  return <Svg>
    <line x1={X0 - 40} x2={X0 + n * dx} y1={my} y2={my} stroke="#fff" strokeWidth={4} /><L x={X0 + n * dx + 20} y={my + 10} s="m" a="start" c="#fff" size={40} />
    <line x1={X0 - 40} x2={X0 + n * dx} y1={my - hs} y2={my - hs} stroke={POS} strokeOpacity={0.4} strokeDasharray="5 8" /><line x1={X0 - 40} x2={X0 + n * dx} y1={my + hs} y2={my + hs} stroke={NEG} strokeOpacity={0.4} strokeDasharray="5 8" />
    {QS.slice(0, n).map((q0, i) => { if (i >= shown) return null; const last = i === n - 1; const q = last ? lerp(q0, -1, sl) : q0; const y = my - q * hs; const x = X0 + i * dx;
      return <g key={i}><line x1={x} x2={x} y1={my} y2={y} stroke="#fff" strokeOpacity={0.3} /><circle cx={x} cy={y} r={11} fill={q > 0 ? POS : NEG} />
        <circle cx={x} cy={my + 230} r={22} fill="none" stroke={q > 0 ? POS : NEG} strokeWidth={3} /><L x={x} y={my + 241} s={q > 0 ? "+" : "−"} c={q > 0 ? POS : NEG} size={30} /></g>; })}
    <g opacity={sl}><circle cx={X0 + (n - 1) * dx} cy={my + hs} r={30 + 20 * ((t * 1.5) % 1)} fill="none" stroke={NEG} opacity={1 - ((t * 1.5) % 1)} /><Tag x={X0 + (n - 1) * dx} y={my + hs + 70} s="seller" bg={NEG} size={28} /></g>
    <L x={X0 - 60} y={my + 241} s="qₜ" a="end" c="#fff" size={36} />
    <Hero x={960} y={210} s="pₜ = m + ½s · qₜ" size={84} o={rp(t, 0.2)} /><Tag x={1620} y={my - 150} s="Δm = 0" size={30} o={rp(t, 0.6)} />
  </Svg>;
};

// 11 · Roll 1984: joint distribution of consecutive price changes on the {−s, 0, +s}² lattice (exact Roll-model probabilities)
const JOINT: Record<string, number> = { "0,0": 2, "0,-1": 1, "-1,1": 1, "-1,0": 1, "1,0": 1, "1,-1": 1, "0,1": 1 };
export const RollLattice: React.FC<{ t: number; beats?: number[] }> = ({ t }) => {
  const cx = 820, cy = 470, g = 200; const ax = rp(t, 0, 0.6, EIO);
  return <Svg>
    <line x1={cx - 330 * ax} x2={cx + 330 * ax} y1={cy} y2={cy} stroke={W1} /><line x1={cx} x2={cx} y1={cy + 330 * ax} y2={cy - 330 * ax} stroke={W1} />
    {[-1, 0, 1].map((v) => <g key={v}><L x={cx + v * g} y={cy + 380} s={v ? `${v > 0 ? "+" : "−"}s` : "0"} size={30} /><L x={cx - 380} y={cy - v * g + 10} s={v ? `${v > 0 ? "+" : "−"}s` : "0"} size={30} a="end" /></g>)}
    <L x={cx + 340} y={cy + 440} s="Δpₜ₋₁" a="end" c="#fff" size={32} /><L x={cx - 400} y={cy - 350} s="Δpₜ" a="start" c="#fff" size={32} />
    {[-1, 0, 1].flatMap((a) => [-1, 0, 1].map((b) => { const k = `${a},${b}`; const n = JOINT[k] ?? 0; const i = (a + 1) * 3 + (b + 1); const e = rp(t, 0.3 + i * 0.1, 0.5, EIO); const x = cx + a * g, y = cy - b * g;
      if (!n) return <g key={k} opacity={e}><line x1={x - 22} x2={x + 22} y1={y - 22} y2={y + 22} stroke={NEG} strokeWidth={4} /><line x1={x - 22} x2={x + 22} y1={y + 22} y2={y - 22} stroke={NEG} strokeWidth={4} /><L x={x} y={y + 64} s="0" c={NEG} /></g>;
      return <g key={k}><circle cx={x} cy={y} r={Math.sqrt(n) * 56 * e} fill={a * b < 0 ? C.peach : "#fff"} fillOpacity={a * b < 0 ? 0.55 : 0.22} stroke={a * b < 0 ? C.peach : "#fff"} strokeWidth={2} />
        <L x={x} y={y + 11} s={`${n}/8`} c="#fff" size={30} o={e} /></g>; }))}
    <Hero x={1560} y={340} s="1984" size={130} o={rp(t, 0.2)} /><Tag x={1560} y={410} s="Roll" size={34} o={rp(t, 0.4)} />
  </Svg>;
};

// 12 · Autocovariance of Δp under Roll: γ₀ = s²/2, γ₁ = −s²/4, γₖ = 0 beyond
export const ACov: React.FC<{ t: number }> = ({ t }) => {
  const X0 = 520, dx = 130, y0 = 560, S = 380; const g = [0.5, -0.25, 0, 0, 0, 0, 0];
  return <Svg>
    <line x1={X0 - 60} x2={X0 + 7 * dx} y1={y0} y2={y0} stroke={W1} />
    {g.map((v, k) => { const e = k === 1 ? rp(t, 1.6, 0.7, EIO) : rp(t, 0.2 + k * 0.15, 0.6, EIO); const h = Math.abs(v) * S * e; return <g key={k}>
      <rect x={X0 + k * dx - 30} y={v >= 0 ? y0 - h : y0} width={60} height={Math.max(4, h)} rx={10} fill={k === 1 ? NEG : k === 0 ? "#fff" : "rgba(255,255,255,0.4)"} opacity={k === 0 ? 0.5 : 1} />
      <L x={X0 + k * dx} y={y0 + (v < 0 ? h + 50 : 50)} s={`${k}`} size={30} /></g>; })}
    <L x={X0 + 7 * dx} y={y0 + 110} s="lag" a="end" />
    <L x={X0} y={y0 - S * 0.5 - 20} s="s²/2" c="#fff" o={rp(t, 0.6)} size={32} /><L x={X0 + dx + 60} y={y0 + S * 0.25 + 10} s="−s²/4" c={NEG} a="start" o={rp(t, 2.1)} size={40} />
    <Hero x={960} y={200} s="cov(Δpₜ, Δpₜ₋₁) = −s²/4" size={76} o={rp(t, 0.3)} />
  </Svg>;
};

// 13 · Recover the spread: a square of area −cov has side s/2; doubled, it spans bid to ask
export const SpreadSquare: React.FC<{ t: number }> = ({ t }) => {
  const sq = rp(t, 0.1, 0.8, EIO), side = rp(t, 0.7, 0.5), dbl = rp(t, 1.2, 0.6, EIO), mv = rp(t, 1.8, 0.8, EIO); const a = 180; const x0 = 520, y0 = 640;
  const sx = lerp(x0, 1300, mv), sy = lerp(y0 + 30, 650, mv); const len = a * (1 + dbl); const ang = lerp(0, -Math.PI / 2, mv);
  return <Svg>
    <rect x={x0} y={y0 - a * sq} width={a * sq} height={a * sq} fill={POS} fillOpacity={0.25} stroke={POS} strokeWidth={3} />
    <L x={x0 + a / 2} y={y0 - a / 2 + 12} s="−cov" c="#fff" size={34} o={sq} />
    <g opacity={side}><line x1={sx} y1={sy} x2={sx + Math.cos(ang) * len} y2={sy + Math.sin(ang) * len} stroke={C.peach} strokeWidth={8} strokeLinecap="round" />
      <L x={x0 + a / 2} y={y0 + 80} s="√(−cov) = s/2" c={C.peach} size={32} o={1 - dbl} /></g>
    <g opacity={mv}><line x1={1100} x2={1700} y1={650} y2={650} stroke={NEG} strokeWidth={3} /><line x1={1100} x2={1700} y1={650 - len} y2={650 - len} stroke={POS} strokeWidth={3} />
      <L x={1710} y={660} s="bid" a="start" c={NEG} /><L x={1710} y={660 - len} s="ask" a="start" c={POS} /><L x={1340} y={650 - len / 2 + 12} s="s" a="start" c={C.peach} size={48} /></g>
    <Hero x={960} y={210} s="s = 2√(−cov)" size={96} o={rp(t, 1.4)} />
  </Svg>;
};

// 14 · The one-line rule: bet against the last move, ŷₜ = −sign(Δpₜ₋₁)
export const Rule: React.FC<{ t: number }> = ({ t }) => {
  const X0 = 300, dx = 56, n = 24, yA = 430, yB = 680; const d = QS.slice(1, n + 2).map((q, i) => q - QS[i]); const shown = Math.floor(rp(t, 0.2, 2.6, Easing.linear) * n);
  return <Svg>
    <L x={X0 - 40} y={yA + 12} s="Δpₜ" a="end" c="#fff" size={34} /><L x={X0 - 40} y={yB + 12} s="ŷₜ" a="end" c={C.peach} size={34} />
    {Array.from({ length: n }, (_, i) => { if (i >= shown) return null; const x = X0 + (i + 1) * dx; const v = d[i + 1], pv = d[i]; const pred = pv === 0 ? 0 : -Math.sign(pv); const hit = pred !== 0 && Math.sign(v) === pred;
      return <g key={i}>
        {v === 0 ? <circle cx={x} cy={yA} r={6} fill="#fff" opacity={0.5} /> : <Arrow x1={x} y1={yA + (v > 0 ? 40 : -40)} x2={x} y2={yA + (v > 0 ? -40 : 40)} c={v > 0 ? POS : NEG} w={5} h={16} />}
        {pred === 0 ? <circle cx={x} cy={yB} r={6} fill={C.peach} opacity={0.5} /> : <Arrow x1={x} y1={yB + (pred > 0 ? 40 : -40)} x2={x} y2={yB + (pred > 0 ? -40 : 40)} c={C.peach} w={4} h={16} />}
        {hit && <circle cx={x} cy={(yA + yB) / 2 + 10} r={9} fill={POS} />}
        {pv !== 0 && i === shown - 1 && <path d={`M${x - dx},${yA + 50} Q${x - dx / 2},${(yA + yB) / 2} ${x},${yB - 50}`} fill="none" stroke="#fff" strokeOpacity={0.6} strokeDasharray="4 6" />}
      </g>; })}
    <Hero x={960} y={220} s="ŷₜ = −sign(Δpₜ₋₁)" size={88} o={rp(t, 0.1)} /><Tag x={1640} y={140} s="ZN · 10y" bg={TEAL} size={30} o={rp(t, 0.3)} />
  </Svg>;
};

// 15 · Scores on the 10-year: rule 0.235 vs AI 0.249
export const Scores: React.FC<{ t: number }> = ({ t }) => {
  const X0 = 420, S = 3800; const a = rp(t, 0.1, 1.0, EIO), b = rp(t, 0.35, 1.0, EIO); const rows = [{ v: SRC.bounceRule, s: "one-line rule", c: "#fff", y: 400, e: a }, { v: SRC.bounceAI, s: "GPT", c: C.peach, y: 620, e: b }];
  return <Svg>
    <line x1={X0} x2={X0} y1={300} y2={720} stroke={W1} />
    {rows.map((r) => <g key={r.s}><rect x={X0} y={r.y - 45} width={r.v * S * r.e} height={90} rx={18} fill={r.c} opacity={0.9} />
      <Hero x={X0 + r.v * S * r.e + 30} y={r.y + 32} s={(r.v * r.e).toFixed(3)} size={96} c={r.c} a="start" /><L x={X0} y={r.y - 70} s={r.s} a="start" c={r.c} size={32} /></g>)}
    <Tag x={1620} y={170} s="ZN · 10y" bg={TEAL} size={30} />
    <g opacity={rp(t, 1.4)}><line x1={X0 + SRC.bounceRule * S} x2={X0 + SRC.bounceRule * S} y1={440} y2={580} stroke={C.peach} strokeWidth={3} strokeDasharray="6 6" /></g>
  </Svg>;
};

// 16 · 1984 → 2026: the same saw-tooth signature at both ends of a 42-year arc
export const Rediscover: React.FC<{ t: number }> = ({ t }) => {
  const X = (y: number) => 300 + ((y - 1980) / 50) * 1320, y0 = 680; const d = rp(t, 0.3, 1.4, EIO);
  const glyph = (x: number, y: number, col: string, e: number) => <path d={pathOf(QS.slice(0, 12).map((q, i) => [x - 150 + i * 27, y - q * 26] as [number, number]))} fill="none" stroke={col} strokeWidth={4} opacity={e} strokeLinejoin="round" />;
  return <Svg>
    <line x1={X(1980)} x2={X(2030)} y1={y0} y2={y0} stroke="#fff" strokeOpacity={0.5} />
    {Array.from({ length: 11 }, (_, i) => 1980 + i * 5).map((yr) => <g key={yr}><line x1={X(yr)} x2={X(yr)} y1={y0} y2={y0 + 14} stroke="#fff" strokeOpacity={0.5} />{yr % 10 === 0 && <L x={X(yr)} y={y0 + 50} s={`${yr}`} size={26} />}</g>)}
    <path d={`M${X(1984)},${y0} A${(X(2026) - X(1984)) / 2} 150 0 0 0 ${X(2026)},${y0}`} pathLength={1} strokeDasharray={`${d} 1`} fill="none" stroke={C.peach} strokeWidth={3} />
    <circle cx={X(1984)} cy={y0} r={14} fill="#fff" /><circle cx={X(2026)} cy={y0} r={14 * d} fill={C.peach} />
    {glyph(X(1984), y0 - 170, "#fff", rp(t, 0.2))}{glyph(X(2026), y0 - 170, C.peach, rp(t, 1.5))}
    <Hero x={X(1984)} y={y0 - 260} s="1984" size={96} /><Tag x={X(1984)} y={y0 - 360} s="Roll" size={30} />
    <Hero x={X(2026)} y={y0 - 260} s="2026" size={96} c={C.peach} o={rp(t, 1.2)} /><Tag x={X(2026)} y={y0 - 360} s="GPT" bg={C.peach} size={30} o={rp(t, 1.4)} />
  </Svg>;
};

// 17 · A round trip on the tick ladder: +½ tick gross
const Ladder: React.FC<{ x: number; y0: number; u: number; n: number }> = ({ x, y0, u, n }) => <g>
  <line x1={x} x2={x} y1={y0 + u} y2={y0 - n * u} stroke="#fff" strokeOpacity={0.5} strokeWidth={2} />
  {Array.from({ length: 2 * n + 3 }, (_, i) => { const k = i / 2 - 1; return <line key={i} x1={x - (i % 2 ? 10 : 22)} x2={x + (i % 2 ? 10 : 22)} y1={y0 - k * u} y2={y0 - k * u} stroke="#fff" strokeOpacity={i % 2 ? 0.3 : 0.65} strokeWidth={2} />; })}
</g>;
export const RoundTrip: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const x = 760, y0 = 640, u = 150; const buy = rp(t, 0.2, 0.6, EIO), sell = rp(t, beats[0], 0.6, EIO), hl = rp(t, beats[1], 0.5), gl = rp(t, beats[2], 0.5);
  return <Svg>
    <Ladder x={x} y0={y0} u={u} n={2} />
    {[0, 1, 2].map((k) => <L key={k} x={x - 40} y={y0 - k * u + 10} s={k ? `+${k} tick` : "0"} a="end" size={28} />)}
    <Arrow x1={x - 400} y1={y0} x2={lerp(x - 400, x - 26, buy)} y2={y0} c={POS} w={5} /><L x={x - 400} y={y0 - 24} s="buy" a="start" c={POS} o={buy} />
    <Arrow x1={x + 26} y1={y0 - u / 2} x2={lerp(x + 26, x + 400, sell)} y2={y0 - u / 2} c={NEG} w={5} o={sell} /><L x={x + 400} y={y0 - u / 2 - 24} s="sell" a="end" c={NEG} o={sell} />
    <g opacity={hl}><rect x={x + 60} y={y0 - u / 2} width={46} height={u / 2} rx={8} fill={POS} /><Hero x={x + 140} y={y0 + 120} s="+½ tick" size={110} c={POS} a="start" /><L x={x + 146} y={y0 + 170} s="best bond trades · gross" a="start" o={gl / Math.max(0.001, hl)} /></g>
    <Tag x={x} y={200} s="ZN · ZB" size={30} o={rp(t, 0.2)} />
  </Svg>;
};

// 18 · ½ tick of edge vs 2 ticks of slippage per round trip
export const Slip: React.FC<{ t: number }> = ({ t }) => {
  const x = 620, y0 = 780, u = 150; const a = rp(t, 0.1, 0.6, EIO), b = rp(t, 0.5, 1.0, EIO);
  return <Svg>
    <Ladder x={x} y0={y0} u={u} n={3} />
    {[0, 1, 2, 3].map((k) => <L key={k} x={x - 40} y={y0 - k * u + 10} s={`${k}`} a="end" size={28} />)}<L x={x - 40} y={y0 - 3 * u - 50} s="ticks" a="start" />
    <rect x={x + 80} y={y0 - SRC.bondGrossTicks * u * a} width={140} height={SRC.bondGrossTicks * u * a} rx={14} fill={POS} />
    <rect x={x + 300} y={y0 - SRC.slipTicks * u * b} width={140} height={SRC.slipTicks * u * b} rx={14} fill={NEG} />
    <L x={x + 150} y={y0 + 46} s="edge" c={POS} /><L x={x + 370} y={y0 + 46} s="slippage" c={NEG} />
    <Hero x={x + 150} y={y0 - SRC.bondGrossTicks * u - 30} s="½" size={96} c={POS} o={a} /><Hero x={x + 370} y={y0 - SRC.slipTicks * u * b - 30} s="2" size={96} c={NEG} o={b} />
    <L x={1400} y={y0 - 2 * u + 10} s="per round trip" a="start" o={rp(t, 1.0)} /><line x1={x + 440} x2={1380} y1={y0 - 2 * u} y2={y0 - 2 * u} stroke={NEG} strokeDasharray="6 6" opacity={rp(t, 1.0)} />
  </Svg>;
};

// 19 · Minkowski diagram: the light cone from the matching engine reaches the co-located server long before you
export const LightCone: React.FC<{ t: number }> = ({ t }) => {
  const ex = 620, ey = 800, top = 150, H = ey - top; const front = rp(t, 0.4, 2.2, Easing.linear) * H; const xs = [{ x: 680, s: "co-located", c: C.peach }, { x: 1240, s: "you", c: "#fff" }];
  return <Svg>
    <path d={`M${ex},${ey} L${ex + H},${top} L200,${top} L200,${ey - (ex - 200)} Z`} fill={C.peach} opacity={0.07} />
    <line x1={ex} y1={ey} x2={ex + H} y2={top} stroke={C.peach} strokeWidth={3} /><line x1={ex} y1={ey} x2={Math.max(200, ex - H)} y2={ey - (ex - Math.max(200, ex - H))} stroke={C.peach} strokeWidth={3} />
    <line x1={200} x2={1720} y1={ey} y2={ey} stroke="#fff" strokeOpacity={0.5} /><line x1={ex} x2={ex} y1={ey} y2={top - 20} stroke="#fff" strokeOpacity={0.5} />
    <L x={1720} y={ey + 46} s="distance" a="end" /><L x={ex - 16} y={top - 30} s="time" a="end" />
    <line x1={ex - front} x2={ex + front} y1={ey - front} y2={ey - front} stroke={C.peach} strokeOpacity={0.6} strokeDasharray="4 6" />
    {xs.map((w) => { const arr = ey - (w.x - ex); const got = ey - front <= arr; return <g key={w.s}><line x1={w.x} x2={w.x} y1={ey} y2={top} stroke={w.c} strokeWidth={3} strokeOpacity={0.5} strokeDasharray="8 8" />
      {got && <><circle cx={w.x} cy={arr} r={14} fill={w.c} /><line x1={w.x} x2={w.x} y1={arr} y2={top} stroke={w.c} strokeWidth={5} /></>}
      <Tag x={w.x} y={ey + 50} s={w.s} bg={w.c} size={28} /></g>; })}
    <circle cx={ex} cy={ey} r={16} fill="#fff" /><Tag x={ex - 150} y={ey - 60} s="matching engine" size={26} />
    <g opacity={rp(t, 2.2)}><line x1={1240} x2={1240} y1={ey - (680 - ex)} y2={ey - (1240 - ex)} stroke={NEG} strokeWidth={0} />
      <line x1={1290} x2={1290} y1={ey - (680 - ex)} y2={ey - (1240 - ex)} stroke={NEG} strokeWidth={4} /><line x1={1278} x2={1302} y1={ey - (680 - ex)} y2={ey - (680 - ex)} stroke={NEG} strokeWidth={4} /><line x1={1278} x2={1302} y1={ey - (1240 - ex)} y2={ey - (1240 - ex)} stroke={NEG} strokeWidth={4} />
      <Hero x={1320} y={ey - (960 - ex) + 20} s="Δt = d / c" size={64} c={NEG} a="start" /></g>
  </Svg>;
};

// 20 · Aurora, Illinois: light-time isochrones around the matching engine, racks inside the first ring
export const Aurora: React.FC<{ t: number }> = ({ t }) => {
  const cx = 760, cy = 480; const q = rng(4242); const racks = Array.from({ length: 14 }, (_, i) => [cx + Math.cos(i * 0.45) * (26 + (i % 3) * 14), cy + Math.sin(i * 0.45) * (26 + (i % 3) * 14)]);
  const ux = 1480, uy = 300;
  return <Svg>
    {[1, 2, 3, 4, 5, 6].map((k) => <circle key={k} cx={cx} cy={cy} r={k * 70} fill="none" stroke="#fff" strokeOpacity={0.08 + 0.04 * (6 - k)} strokeDasharray={k > 1 ? "3 8" : undefined} />)}
    {[0, 1, 2].map((k) => { const p = ((t * 0.7 + k / 3) % 1); return <circle key={k} cx={cx} cy={cy} r={p * 520} fill="none" stroke={C.peach} strokeWidth={3} opacity={(1 - p) * 0.8} />; })}
    {racks.map(([x, y], i) => <rect key={i} x={x - 7} y={y - 10} width={14} height={20} rx={3} fill={C.peach} opacity={0.6 + 0.4 * q()} />)}
    <circle cx={cx} cy={cy} r={12} fill="#fff" />
    <path d={`M${ux},${uy} C${ux - 300},${uy + 220} ${cx + 300},${cy - 260} ${cx + 30},${cy - 10}`} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={2.5} strokeDasharray="6 6" />
    {(() => { const p = c01((t - 0.5) / 3); const b = 1 - p; const x = b * b * b * ux + 3 * b * b * p * (ux - 300) + 3 * b * p * p * (cx + 300) + p * p * p * (cx + 30); const y = b * b * b * uy + 3 * b * b * p * (uy + 220) + 3 * b * p * p * (cy - 260) + p * p * p * (cy - 10); return <circle cx={x} cy={y} r={9} fill="#fff" />; })()}
    <circle cx={ux} cy={uy} r={16} fill="#fff" /><Tag x={ux} y={uy - 50} s="you" size={28} />
    <Tag x={cx} y={cy + 540 > 900 ? 860 : cy + 540} s="CME · Aurora, IL" bg={C.peach} size={32} o={rp(t, 0.2)} />
    <L x={cx - 80} y={cy + 160} s="r = c · t" a="end" c={C.peach} size={30} o={rp(t, 0.6)} />
  </Svg>;
};

// 21 · Costs: yours $3.05 per trade vs a fraction of it
export const CostCircles: React.FC<{ t: number }> = ({ t }) => {
  const a = rp(t, 0.05, 0.7, EIO), b = rp(t, 0.4, 0.7, EIO); const R1 = 260, R2 = 260 * Math.sqrt(0.12);
  return <Svg>
    <circle cx={760} cy={470} r={R1 * a} fill={NEG} fillOpacity={0.3} stroke={NEG} strokeWidth={4} />
    <Hero x={760} y={500} s={`$${SRC.perTradeCost.toFixed(2)}`} size={110} o={a} /><L x={760} y={560} s="you · per trade" o={a} />
    <circle cx={1330} cy={470 + R1 - R2} r={R2 * b} fill={C.peach} fillOpacity={0.5} stroke={C.peach} strokeWidth={4} />
    <Tag x={1330} y={470 + R1 + 50} s="HFT" bg={C.peach} size={30} o={b} />
  </Svg>;
};

// 22 · Not a model edge — an infrastructure edge
export const Infra: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const x1 = rp(t, 0.3, 0.6, EIO), lit = rp(t, beats[0], 0.8, EIO); const a = 26, cx = 1240, cy = 600; const P = (x: number, y: number, z: number) => [cx + (x - y) * a * 0.866, cy + (x + y) * a * 0.5 - z * a] as [number, number];
  const poly = (pts: [number, number][]) => pts.map((p) => p.join(",")).join(" "); const racks: React.ReactNode[] = [];
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const x = i * 2.2, y = j * 2.6, h = 6; const on = c01(lit * 1.6 - (i + j) * 0.12);
    racks.push(<g key={`${i}_${j}`}><polygon points={poly([P(x, y + 1, 0), P(x + 1, y + 1, 0), P(x + 1, y + 1, h), P(x, y + 1, h)])} fill={on > 0.5 ? C.peach : "#2a3238"} stroke="#fff" strokeOpacity={0.3} />
      <polygon points={poly([P(x + 1, y, 0), P(x + 1, y + 1, 0), P(x + 1, y + 1, h), P(x + 1, y, h)])} fill={on > 0.5 ? "#C9A58E" : "#1d2428"} stroke="#fff" strokeOpacity={0.3} />
      <polygon points={poly([P(x, y, h), P(x + 1, y, h), P(x + 1, y + 1, h), P(x, y + 1, h)])} fill={on > 0.5 ? "#FBE9DC" : "#3a444b"} stroke="#fff" strokeOpacity={0.3} />
      {Array.from({ length: 5 }, (_, k) => { const p = P(x + 0.15, y + 1, 1 + k); return <line key={k} x1={p[0]} y1={p[1]} x2={p[0] + 14} y2={p[1] + 8} stroke={on > 0.5 ? "#fff" : "rgba(255,255,255,0.2)"} strokeWidth={2} />; })}</g>); }
  return <Svg>
    <Sphere t={t} cx={500} cy={460} R={200} o={1 - x1 * 0.6} />
    <g opacity={x1}><line x1={300} y1={660} x2={700} y2={260} stroke={NEG} strokeWidth={8} strokeLinecap="round" /><Tag x={500} y={740} s="model edge" bg={NEG} size={32} /></g>
    {racks}
    <g opacity={lit}><Tag x={1300} y={820} s="infrastructure edge" bg={C.peach} size={32} />
      {[0, 1, 2].map((k) => { const p = ((t * 1.3 + k / 3) % 1); return <circle key={k} cx={1300} cy={420} r={60 + p * 380} fill="none" stroke={C.peach} strokeWidth={2.5} opacity={(1 - p) * 0.7} />; })}</g>
  </Svg>;
};
export { GOLD, LILAC };
