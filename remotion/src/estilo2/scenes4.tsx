import React, { useMemo } from "react";
import { Audio, Easing, Img, staticFile, useCurrentFrame } from "remotion";
import { Ev, H, IO, Sfx, Svg, W, Words, k, rnd } from "./kit";
import { Dim, Lead, Mus, Root, Txt, hit } from "./scenes3";
import B3 from "./btc3.json";
import S4 from "./sil4.json";

// ROUND 4 (user marks 2026-12-23, round 3): silhouettes are FLAT. All the detail lives on the contour (loose hair, stubble, fur), never lines or shading inside, like the AirPods spot.
// Silhouettes are black on white (white on black only in the duel). The black screen is the inside of a silhouette. No photo. Beds without bells; effects are percussive and sit on the 128 BPM grid.
const UP = "#12c76a", DN = "#ff3b30", LIN = Easing.linear, lg = Math.log10, bt = (n: number) => Math.round(n * 14.0625), usd = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
const C = B3.c, N = C.length, K = B3.k as [string, number, number, number, number][], EX = Easing.bezier(0.7, 0, 0.15, 1);
type Shape = { w: number; h: number; p: number[][]; s: number[][] };
const SS = S4 as unknown as Record<string, Shape>;
type Warp = (u: number, v: number) => [number, number];
const zoom = (f: number, a: number, b: number, from: number, to: number, e = EX) => from * Math.pow(to / from, k(f, a, b, 0, 1, e));

/** Flat silhouette. (x, y) = anchor; h = height in px; warp bends the body (offsets in heights); loose hairs sway with t. */
export const Solid: React.FC<{ n: string; x: number; y: number; h: number; ax?: number; ay?: number; flip?: boolean; rot?: number; fill?: string; t?: number; warp?: Warp; wind?: number }> = ({ n, x, y, h, ax = 0.5, ay = 1, flip, rot = 0, fill = "#000", t = 0, warp, wind = 1 }) => {
  const s = SS[n], z = h / s.h, P = (a: number, b: number): [number, number] => { if (!warp) return [a, b]; const [dx, dy] = warp(a / s.w, b / s.h); return [a + dx * s.h, b + dy * s.h]; };
  const body = s.p.map((p) => { let d = ""; for (let i = 0; i < p.length; i += 2) { const [a, b] = P(p[i], p[i + 1]); d += `${i ? "L" : "M"}${a.toFixed(1)} ${b.toFixed(1)}`; } return d + "Z"; }).join("");
  const hair = s.s.map(([a, b, dx, dy, l, w, ph]) => { const [X, Y] = P(a, b), g = (Math.sin(t / 8 + ph * 0.6 + a * 0.012) * 0.17 + Math.sin(t / 3.7 + ph) * 0.05) * wind, c = Math.cos(g), q = Math.sin(g), ux = dx * c - dy * q, uy = dx * q + dy * c, m = 0.13 * l * (ph > 3.14 ? 1 : -1), ex = X + ux * l - uy * m * 0.6, ey = Y + uy * l + ux * m * 0.6, cx = X + ux * l * 0.5 + uy * m, cy = Y + uy * l * 0.5 - ux * m, r = w / 2; return `M${(X - uy * r).toFixed(1)} ${(Y + ux * r).toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}Q${(cx + uy * r).toFixed(1)} ${(cy - ux * r).toFixed(1)} ${(X + uy * r).toFixed(1)} ${(Y - ux * r).toFixed(1)}Z`; }).join("");
  return <g fill={fill} transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -z : z} ${z}) translate(${-ax * s.w} ${-ay * s.h})`}><path d={body} fillRule="evenodd" />{hair && <path d={hair} />}</g>;
};
/** Swimming: the wave grows towards the tail, the head answers a little. */
export const swim = (f: number, a = 0.3): Warp => (u) => { const q = Math.max(0, u - 0.18) / 0.82; return [0, a * q * q * Math.sin(f / 10 - u * 2.4) - 0.035 * (1 - q) * Math.sin(f / 10 + 0.6)]; };
/** Walking: legs swing out of phase, the back rises and falls. */
export const gait = (f: number, a = 0.06, v0 = 0.56): Warp => (u, v) => { const q = Math.pow(Math.max(0, v - v0) / (1 - v0), 1.2); return [a * q * Math.sin(f / 5.2 + u * 10.5), 0.011 * Math.sin(f / 2.6) * (1 - q) + 0.02 * Math.sin(f / 5.2) * Math.max(0, 0.3 - u) * (1 - q)]; };
const Full: React.FC<{ c: string }> = ({ c }) => <div style={{ position: "absolute", inset: 0, background: c }} />;
const pol = (f: number, cuts: number[], start = 0) => { const d = (start + cuts.filter((c) => f >= c).length) % 2; return d ? { fg: "#fff", bg: "#000" } : { fg: "#000", bg: "#fff" }; };

// 1. THE SIGNATURE: a white candle on black; the camera pulls back and the black was the inside of his head.
const Candle: React.FC<{ d: [string, number, number, number, number]; x: number; y: number; px: number; w: number; mid: number; c?: string; g?: number }> = ({ d, x, y, px, w, mid, c = "#fff", g = 1 }) => { const Y = (v: number) => y - (v - mid) * px * g; return <g fill={c}><rect x={x - w * 0.06} y={Y(d[2])} width={w * 0.12} height={(d[2] - d[3]) * px * g} rx={w * 0.05} /><rect x={x - w / 2} y={Y(Math.max(d[1], d[4]))} width={w} height={Math.max(w * 0.12, Math.abs(d[4] - d[1]) * px * g)} rx={w * 0.09} /></g>; };
export const Firma4: React.FC = () => {
  const f = useCurrentFrame(), h = zoom(f, bt(4.4), bt(7.6), 13000, 1030), z = zoom(f, bt(4.4), bt(7.6), 4.7, 1), p = k(f, bt(4.4), bt(7.6), 0, 1, EX), fx = 960 - 290 * p, fy = 540 - 50 * p, L = K.slice(-9), last = L[8], mid = (last[2] + last[3]) / 2, m = k(f, bt(10.4), bt(12), 0, 1, IO);
  const hi = Math.max(...L.map((q) => q[2])), lo = Math.min(...L.map((q) => q[3])), px1 = 230 / (hi - lo), px0 = (128 * z) / (last[2] - last[3]), gx = (i: number) => fx - 158 + i * 40, m1 = (hi + lo) / 2;
  return <Root sh={hit(f, [0, bt(12)], 8)}><Full c="#fff" /><Svg>
    <Solid n="perfil" x={fx} y={fy} ax={0.52} ay={0.4} h={h} t={f} />
    {L.slice(0, 8).map((d, i) => { const g = k(f, bt(10.6) + i * 2, bt(11.4) + i * 2, 0, 1); return g > 0 ? <Candle key={i} d={d} x={gx(i)} y={fy} px={px1} w={26} mid={m1} g={g} /> : null; })}
    <Candle d={last} x={fx + (gx(8) - fx) * m} y={fy + (mid - m1) * 0 * m} px={px0 + (px1 - px0) * m} w={z * 46 * (1 - m) + 26 * m} mid={mid + (m1 - mid) * m} />
  </Svg>
    <Words t={"One candle."} at={6} out={bt(4)} x={150} y={400} size={120} /><Words t={"Bitcoin, December 22, 2026"} at={12} out={bt(4)} x={156} y={550} size={40} weight={500} />
    <Words t={"+6.6%"} at={bt(2)} out={bt(4)} x={1770} y={400} size={120} align="right" /><Words t={"in one day"} at={bt(2.3)} out={bt(4)} x={1766} y={550} size={40} weight={500} align="right" />
    <Words t={"It's all in\nyour head."} at={bt(8)} x={1090} y={330} size={170} color="#000" />
    <Mus n="intriga" v={0.62} /><Sfx master={0.62} ev={[[0, "sub"], [6, "tick"], [bt(1), "seco", 0.7], [bt(2), "doble", 0.8], [bt(4), "cremallera", 0.8], [bt(4.5), "zoom", 0.8], [bt(7.5), "seco"], [bt(8), "tick"], [bt(8.25), "tick"], [bt(8.5), "tick"], [bt(10.5), "persiana", 0.8], [bt(12), "doble"]]} /></Root>;
};

// 2. THE WHALE of round 1, untouched picture; only the sound changes.
const eat = Easing.in(Easing.cubic);
export const Ballena4: React.FC = () => {
  const f = useCurrentFrame(), wx = k(f, 0, 225, 2500, 860, Easing.bezier(0.2, 0.6, 0.5, 1)), wy = 520 + Math.sin(f / 22) * 16;
  return <Root><Full c="#fff" /><Svg>
    {Array.from({ length: 90 }, (_, i) => { const sp = 3 + rnd(`s${i}`) * 4, x = -900 + rnd(`x${i}`) * 2700 + f * sp, y = 170 + rnd(`y${i}`) * 740 + Math.sin(f / 14 + i) * 9, m = wx - 690, eaten = x > m && y > 330; return <ellipse key={i} cx={x} cy={eaten ? y : y + (540 - y) * k(x, m - 420, m, 0, 0.9, eat)} rx={(7 + rnd(`r${i}`) * 7) * 1.5} ry={5 + rnd(`r${i}`) * 4} fill="#000" />; })}
    <Solid n="whale1" x={wx} y={wy} ay={0.5} h={(1900 * 409) / 1536} rot={Math.sin(f / 30) * 1.4} /></Svg>
    <Words t="Follow the whale." at={92} x={wx - 420} y={wy - 70} size={108} /><Words t="Or feed it." at={148} x={W / 2} y={910} size={72} color="#000" align="center" />
    <Mus n="latido" v={0.7} /><Sfx master={0.6} ev={[[0, "sub"], [bt(2), "burbujas", 0.7], [bt(4), "seco", 0.7], [bt(6.5), "seco"], [bt(6.75), "tick"], [bt(7), "tick"], [bt(8.5), "burbujas", 0.7], [bt(10.5), "doble"], [bt(13), "burbujas", 0.6]]} /></Root>;
};
/** Shoal pulled into the mouth of a swimming whale; mouth = left tip of the body. */
export const Shoal: React.FC<{ f: number; mx: number; my: number; n?: number; c?: string }> = ({ f, mx, my, n = 190, c = "#000" }) => <>{Array.from({ length: n }, (_, i) => { const sp = 4 + rnd(`s${i}`) * 5; let x = -3000 + rnd(`x${i}`) * 4900 + f * sp, y = 90 + rnd(`y${i}`) * 900 + Math.sin(f / 9 + i) * 12; const g = mx - x; if (g < 4) return null; const s = Math.max(0, 1 - g / 640), dy = (my - y) * Math.pow(s, 1.5); y += dy; x += s * s * 70; return <Solid key={i} n="pez" fill={c} flip x={x} y={y} ay={0.5} h={(17 + rnd(`h${i}`) * 13) * (1 - 0.45 * s)} rot={Math.max(-38, Math.min(38, dy * 0.09)) + Math.sin(f / 2.6 + i) * 7} />; })}</>;
// 3. THE WHALE, swimming: same calm glide, now the body waves; we end inside it.
export const Ballena5: React.FC = () => {
  const f = useCurrentFrame(), z = zoom(f, bt(11.6), bt(13.4), 1, 7, Easing.in(Easing.cubic)), wx = k(f, 0, 200, 2560, 900, Easing.bezier(0.2, 0.6, 0.5, 1)), wy = 530 + Math.sin(f / 22) * 22, h = 560, w = (h * 1536) / 409;
  return <Root><Full c="#fff" /><Svg><g transform={`translate(${wx - 60} ${wy}) scale(${z}) translate(${-(wx - 60)} ${-wy})`}><Shoal f={f} mx={wx - w * 0.47} my={wy - h * 0.1} /><Solid n="whale1" x={wx} y={wy} ay={0.5} h={h} rot={Math.sin(f / 30) * 1.4} warp={swim(f)} /></g></Svg>
    {f >= bt(13.4) && <Full c="#000" />}<Words t="Follow the whale." at={bt(6)} out={bt(11.4)} x={wx - 590} y={wy - 70} size={108} /><Words t="Or feed it." at={bt(13.5)} x={960} y={420} size={210} align="center" />
    <Mus n="latido" v={0.7} /><Sfx master={0.6} ev={[[0, "sub"], [bt(1.5), "burbujas", 0.7], [bt(4), "seco", 0.7], [bt(6), "seco"], [bt(6.25), "tick"], [bt(6.5), "tick"], [bt(8), "burbujas", 0.7], [bt(11.5), "zoom"], [bt(12), "redoble", 0.6], [bt(13.5), "doble"]]} /></Root>;
};

// 4. THE DUEL, version 2: the border is the real price of 998 days. Pure black, bigger animals that walk.
const D2 = C.slice(-998), d2 = (i: number) => new Date((B3.t0 + (N - 998 + i) * 86400) * 1000).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
export const Duelo4: React.FC = () => {
  const f = useCurrentFrame(), q = k(f, 10, bt(12), 0.03, 1, Easing.bezier(0.4, 0, 0.5, 1)), e = k(f, 0, 22, 0, 1), I = D2.map((_, i) => i).filter((i) => i % 6 === 0 || i === 997), X = (v: number) => 960 + ((v - 82000) / 45000) * 250, n = Math.max(1, Math.floor(q * (I.length - 1))), v = D2[I[n]], last = X(v), y = (n / (I.length - 1)) * 1080, b = last - 960, up = v > D2[I[Math.max(0, n - 6)]];
  const edge = `M0 0L${I.slice(0, n + 1).map((i, j) => `${X(D2[i]).toFixed(1)} ${((j / (I.length - 1)) * 1080).toFixed(1)}`).join("L")}L${last} 1080L0 1080Z`;
  return <Root sh={hit(f, [bt(12)], 12)}><Full c="#fff" /><Svg><path d={edge} />
    <Solid n="bull5" flip fill="#fff" x={415 - (1 - e) * 1000 + b * 0.32} y={820} h={385} warp={gait(f)} rot={-Math.max(0, b) * 0.008} /><Solid n="bear1" flip x={1580 + (1 - e) * 1000 + b * 0.32} y={820} h={470} t={f} warp={gait(f + 9, 0.045)} rot={-Math.min(0, b) * -0.008} />
    <circle cx={last} cy={Math.min(1062, y)} r={18} fill={up ? UP : DN} /></Svg>
    <Words t="Buyers" at={bt(1)} x={80} y={70} size={120} /><Words t="Sellers" at={bt(1.5)} x={1840} y={70} size={120} color="#000" align="right" />
    <Words t={usd(v)} at={-30} x={1840} y={890} size={120} color="#000" align="right" /><Words t={d2(I[n])} at={-30} x={80} y={890} size={120} />
    <Mus n="gancho" v={0.6} from={225} /><Sfx master={0.6} ev={[[0, "sub"], [bt(1), "seco"], [bt(1.5), "seco"], [bt(2.5), "trote", 0.8], [bt(5), "doble"], [bt(6), "trote", 0.8], [bt(8), "seco"], [bt(9), "trote", 0.8], [bt(10), "metralla", 0.6], [bt(12), "doble"]]} /></Root>;
};
// 5. THE DUEL, version 1: the last eight real days push the border; the last one ends the fight.
export const Duelo5: React.FC = () => {
  const f = useCurrentFrame(), L = K.slice(-8), R = L.map((q) => q[4] / q[1] - 1), at = L.map((_, i) => bt(1.5 + i * 1.25)), n = at.filter((a) => f >= a).length - 1, w = at[7];
  let x = 960; at.forEach((a, i) => { if (f >= a) x = k(f, a, a + (i === 7 ? 24 : 9), x, i === 7 ? 2700 : x + R[i] * 9000); });
  const o = at.slice(0, 7).reduce((s, a) => s + (f >= a ? Math.exp(-(f - a) / 5) : 0), 0) * 40, e = k(f, 0, 18, 0, 1), end = k(f, w, w + 26, 0, 1), r = n >= 0 ? R[n] : 0;
  return <Root sh={hit(f, at, 14)}><Full c="#fff" /><Svg><rect width={Math.max(0, x)} height={1080} /><clipPath id="d5l"><rect width={Math.max(0, x)} height={1080} /></clipPath>
    <g clipPath="url(#d5l)"><Solid n="bull5" flip fill="#fff" x={(x - 430) * (1 - end) + 960 * end - (1 - e) * 1000 + o} y={790 + 60 * end} h={430 + 170 * end} warp={gait(f * (1 + end * 0.6), 0.06 + 0.03 * end)} rot={o * 0.05} /></g>
    <Solid n="bear1" flip x={x + 420 + (1 - e) * 1000 - o + end * 400} y={790} h={500} t={f} warp={gait(f + 9, 0.045)} rot={-o * 0.05} /></Svg>
    {n >= 0 && n < 7 && <div style={{ position: "absolute", inset: 0, mixBlendMode: "difference" }}><Words t={L[n][0]} at={-30} x={80} y={60} size={130} /></div>}
    {n >= 0 && n < 7 && <Words t={`${r >= 0 ? "+" : "−"}${Math.abs(r * 100).toFixed(1)}%`} at={-30} x={1840} y={60} size={130} color={r >= 0 ? UP : DN} align="right" />}
    <Words t={"Dec 22"} at={w} x={80} y={60} size={130} /><Words t={"+6.6%"} at={w + 3} x={1840} y={60} size={130} color={UP} align="right" /><Words t="Buyers win. Today." at={bt(12)} x={960} y={905} size={120} align="center" />
    <Mus n="caceria" v={0.6} from={225} /><Sfx master={0.62} ev={[[0, "trote", 0.8], ...at.slice(0, 7).flatMap((a, i) => [[a, R[i] >= 0 ? "seco" : "doble"]] as Ev[]), [w - 14, "redoble", 0.7], [w, "seco"], [w + 2, "derrumbe", 0.8], [bt(12), "doble", 0.8]]} /></Root>;
};

// 6. SCALE: small man, huge whale. It comes over him until the screen is the inside of the whale.
export const Escala4: React.FC = () => {
  const f = useCurrentFrame(), x = k(f, 0, bt(10), 2900, 1050, Easing.bezier(0.25, 0.5, 0.6, 1)), z = zoom(f, bt(9.2), bt(11.6), 1, 9, Easing.in(Easing.cubic)), h = 700, y = 390 + Math.sin(f / 20) * 18;
  return <Root sh={k(f, bt(7), bt(11), 0, 6)}><Full c="#fff" /><Svg><g transform={`translate(1050 ${y}) scale(${z}) translate(-1050 ${-y})`}><Solid n="whale1" x={x} y={y} ay={0.5} h={h} warp={swim(f, 0.26)} rot={Math.sin(f / 30) * 1.2} />
    {Array.from({ length: 26 }, (_, i) => <Solid key={i} n="pez" x={((rnd(`a${i}`) * 2600 - f * (8 + rnd(`s${i}`) * 8)) % 2300 + 2300) % 2300 - 150} y={850 + rnd(`b${i}`) * 200} ay={0.5} h={14 + rnd(`c${i}`) * 14} rot={Math.sin(f / 2.6 + i) * 7} />)}</g>
    <g transform={`translate(0 ${k(f, bt(9.2), bt(11), 0, 500, Easing.in(Easing.cubic))})`}><Solid n="espalda" x={330} y={1090} h={430} t={f} wind={1.6} /></g></Svg>
    {f >= bt(11.6) && <Full c="#000" />}<Words t={"Know who\nmoves the\nwater."} at={bt(11.8)} x={110} y={190} size={230} />
    <Mus n="latido" v={0.75} /><Sfx master={0.6} ev={[[0, "sub"], [bt(2), "latido", 0.8], [bt(3), "burbujas", 0.7], [bt(4), "latido", 0.8], [bt(6), "latido"], [bt(7), "burbujas", 0.7], [bt(9), "zoom"], [bt(10), "redoble", 0.7], [bt(11.75), "doble"], [bt(12), "tick"], [bt(12.25), "tick"]]} /></Root>;
};

// 7. THE SUMMIT: eight years of price as a mountain; he stands on the exact top.
export const Cima4: React.FC = () => {
  const f = useCurrentFrame(), s = 2.2, pk = B3.ev[2].p, lo = B3.ev[2].i, X = (i: number) => i * s, Y = (v: number) => 975 - (v / 124659) * 560, cam = k(f, 4, bt(7.6), -200, X(pk) - 560, Easing.bezier(0.5, 0, 0.2, 1)), d = useMemo(() => `M0 1080L${C.map((v, i) => `${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join("L")}L${X(N - 1)} 1080Z`, []), dp = k(f, bt(10), bt(11.2), 0, 1);
  return <Root sh={hit(f, [bt(10)], 14)}><Full c="#fff" /><Svg><g transform={`translate(${-cam} 0)`}><path d={d} /><rect x={X(N - 1)} y={1000} width={900} height={80} />
    <Solid n="frente" x={X(pk)} y={Y(C[pk]) + 8} h={330} t={f} wind={2.4} />
    {[2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026].map((y) => <Txt key={y} x={X((Date.UTC(y, 0, 1) / 1000 - B3.t0) / 86400)} y={1055} s={44} c="#fff" w={600}>{y}</Txt>)}
    <path d={`M${X(pk) + 60} ${Y(C[pk])}H${X(lo) + 40}`} stroke="#000" strokeWidth={dp > 0 ? 3 : 0} strokeDasharray="3 12" /><Dim x1={X(lo)} y1={Y(C[pk]) + 3} x2={X(lo)} y2={Y(C[lo]) - 6} c={DN} p={dp} w={8} /></g></Svg>
    <Words t={usd(C[Math.max(0, Math.min(pk, Math.round((cam + 560) / s)))])} at={0} out={bt(5)} x={100} y={80} size={170} color="#000" />
    <Words t={"$124,659"} at={bt(8)} x={840} y={90} size={170} color="#000" /><Words t={"October 6, 2025. Record close."} at={bt(8.4)} x={850} y={280} size={46} weight={500} color="#000" />{f >= bt(11) && <Words t={"−65%"} at={bt(11)} x={1545} y={570} size={120} color={DN} />}
    <Mus n="profundo" v={0.62} /><Sfx master={0.6} ev={[[0, "sub"], [4, "rafaga", 0.6], [bt(2), "persiana", 0.6], [bt(4), "rafaga", 0.7], [bt(7.5), "seco"], [bt(8), "tick"], [bt(8.5), "tick"], [bt(10), "derrumbe"], [bt(11), "doble"]]} /></Root>;
};

// 8. TEN DAYS: the same investment with and without its ten best days.
export const Diez4: React.FC = () => {
  const f = useCurrentFrame(), M = useMemo(() => { const r = C.map((v, i) => (i ? v / C[i - 1] : 1)), top = r.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]).slice(0, 10).map((q) => q[1]), T = new Set(top); let a = 1000, b = 1000; const A: number[] = [], B: number[] = []; r.forEach((v, i) => { a *= v; if (!T.has(i)) b *= v; A.push(a); B.push(b); }); return { A, B, top }; }, []);
  const { fg, bg } = pol(f, [bt(4), bt(8), bt(12)]), X = (i: number) => 170 + (i / (N - 1)) * 1330, Y = (v: number) => 930 - ((lg(v) - lg(400)) / (lg(36000) - lg(400))) * 660, n = Math.floor(k(f, 4, bt(7), 0, N - 1, Easing.bezier(0.4, 0, 0.4, 1))), m = Math.floor(k(f, bt(8), bt(11), 0, N - 1, Easing.bezier(0.4, 0, 0.4, 1))), ln = (a: number[], e: number) => "M" + a.slice(0, e + 1).filter((_, i) => i % 2 === 0 || i === e).map((v, i) => `${X(Math.min(e, i * 2)).toFixed(1)} ${Y(v).toFixed(1)}`).join("L");
  return <Root sh={hit(f, [bt(8), bt(12)], 10)}><Full c={bg} /><Svg>
    {[1000, 3000, 10000, 30000].map((g) => <g key={g}><path d={`M170 ${Y(g)}H1500`} stroke={fg} strokeWidth={1.5} strokeDasharray="2 12" /><Txt x={150} y={Y(g) + 11} s={32} c={fg} a="end">{`$${g / 1000}k`}</Txt></g>)}
    {[2018, 2020, 2022, 2024, 2026].map((y) => <Txt key={y} x={X((Date.UTC(y, 0, 1) / 1000 - B3.t0) / 86400)} y={990} s={32} c={fg} a="middle">{y}</Txt>)}
    <path d={ln(M.A, n)} fill="none" stroke={fg} strokeWidth={6} strokeLinejoin="round" />
    {f >= bt(5) && M.top.map((i, j) => { const p = k(f, bt(5) + j * 3, bt(5.6) + j * 3, 0, 1); return p > 0 && i <= n ? <g key={i}><circle cx={X(i)} cy={Y(M.A[i])} r={15 * p} fill={bg} stroke={DN} strokeWidth={7} /></g> : null; })}
    {f >= bt(8) && <path d={ln(M.B, m)} fill="none" stroke={DN} strokeWidth={7} strokeLinejoin="round" />}
    {f >= bt(7) && <><Txt x={1530} y={Y(M.A[N - 1]) + 4} s={76} c={fg} w={600}>{usd(M.A[N - 1])}</Txt><Txt x={1532} y={Y(M.A[N - 1]) + 46} s={34} c={fg}>every day</Txt></>}{f >= bt(11) && <><Txt x={1530} y={Y(M.B[N - 1]) + 4} s={76} c={DN} w={600}>{usd(M.B[N - 1])}</Txt><Txt x={1532} y={Y(M.B[N - 1]) + 46} s={34} c={fg}>without those 10</Txt></>}
    <Txt x={170} y={1048} s={28} c={fg}>$1,000 in Bitcoin, August 17, 2017 to December 22, 2026. Binance daily close, log scale, no fees.</Txt></Svg>
    <Words t={"$1,000 in Bitcoin."} at={4} out={bt(4.6)} x={170} y={50} size={110} color={fg} /><Words t={"10 best days."} at={bt(5)} out={bt(7.7)} x={170} y={50} size={110} color={fg} /><Words t={"Miss only those 10."} at={bt(8.4)} x={170} y={50} size={110} color={fg} />
    <Mus n="mate" v={0.62} /><Sfx master={0.6} ev={[[0, "sello"], [4, "geiger", 0.7], [bt(4), "seco"], [bt(5), "canicas", 0.9], [bt(7), "tock"], [bt(8), "doble"], [bt(8.5), "persiana", 0.7], [bt(11), "tock"], [bt(12), "seco"]]} /></Root>;
};

// 9. UNDER WATER: distance to the previous record, day by day.
export const Agua4: React.FC = () => {
  const f = useCurrentFrame(), D = useMemo(() => { let m = 0, r = 0; const d = C.map((v) => { if (v > m) { m = v; r++; } return v / m - 1; }); return { d, r }; }, []), { fg, bg } = pol(f, [bt(3), bt(6), bt(9), bt(12)]), X = (i: number) => 170 + (i / (N - 1)) * 1660, Y = (v: number) => 260 - v * 730, n = Math.floor(k(f, 6, bt(8), 0, N - 1, Easing.bezier(0.4, 0, 0.4, 1))), wi = D.d.indexOf(Math.min(...D.d)), p = k(f, bt(9), bt(10), 0, 1);
  return <Root sh={hit(f, [bt(9), bt(12)], 10)}><Full c={bg} /><Svg>
    <path d={`M170 260L${D.d.slice(0, n + 1).map((v, i) => `${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join("L")}L${X(n)} 260Z`} fill={fg} /><path d="M170 260H1830" stroke={fg} strokeWidth={5} />
    {[0, -0.25, -0.5, -0.75].map((g) => <g key={g}>{g < 0 && <path d={`M170 ${Y(g)}H1830`} stroke={fg} strokeWidth={1.5} strokeDasharray="2 12" />}<Txt x={150} y={Y(g) + 11} s={32} c={fg} a="end">{g ? `−${-g * 100}%` : "record"}</Txt></g>)}
    {[2018, 2020, 2022, 2024, 2026].map((y) => <Txt key={y} x={X((Date.UTC(y, 0, 1) / 1000 - B3.t0) / 86400)} y={960} s={32} c={fg} a="middle">{y}</Txt>)}
    <Dim x1={X(wi) + 16} y1={262} x2={X(wi) + 16} y2={Y(D.d[wi])} c={DN} p={p} w={8} />{p > 0.5 && <Txt x={X(wi) - 22} y={Y(D.d[wi]) + 14} s={76} c={DN} w={600} a="end">{`−${Math.round(-D.d[wi] * 100)}%`}</Txt>}
    <Txt x={170} y={1030} s={28} c={fg}>Bitcoin, distance from its previous record close. Binance, August 17, 2017 to December 22, 2026.</Txt></Svg>
    <Words t={"Under water."} at={4} out={bt(11.7)} x={170} y={60} size={130} color={fg} /><Words t={`At a record ${D.r} days out of ${N.toLocaleString("en-US")}.`} at={bt(12)} x={170} y={80} size={96} color={fg} />
    <Mus n="tension" v={0.6} /><Sfx master={0.6} ev={[[0, "sub"], [6, "cremallera", 0.7], [bt(3), "seco"], [bt(4), "burbujas", 0.6], [bt(6), "seco"], [bt(8), "tock"], [bt(9), "doble"], [bt(9.25), "derrumbe", 0.7], [bt(12), "seco"], [bt(12.25), "tick"], [bt(12.5), "tick"]]} /></Root>;
};

// 10. THE CYCLE: one turn is four years; the three highs and the three lows fall on the same two directions.
export const Ciclo4: React.FC = () => {
  const f = useCurrentFrame(), { fg, bg } = pol(f, [bt(4), bt(8), bt(12)], 1), p0 = B3.ev[0].p, cx = 1330, cy = 555, r = (v: number) => 80 + ((lg(v) - lg(3000)) / (lg(130000) - lg(3000))) * 400, an = (i: number) => -Math.PI / 2 + ((i - p0) / 1461) * 2 * Math.PI, P = (i: number, q = r(C[i])): [number, number] => [cx + q * Math.cos(an(i)), cy + q * Math.sin(an(i))], n = Math.floor(k(f, 4, bt(7.6), p0 - 121, N - 1, Easing.bezier(0.4, 0, 0.5, 1))), M = (i: number) => new Date((B3.t0 + i * 86400) * 1000).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
  return <Root sh={hit(f, [bt(8), bt(10)], 10)}><Full c={bg} /><Svg>
    {[5000, 20000, 100000].map((g) => <g key={g}><circle cx={cx} cy={cy} r={r(g)} fill="none" stroke={fg} strokeWidth={1.5} strokeDasharray="2 12" /><Txt x={cx - r(g) * 0.7 - 8} y={cy + r(g) * 0.7 + 26} s={26} c={fg} a="end">{`$${g / 1000}k`}</Txt></g>)}
    {[0, 1, 2, 3].map((q) => { const a = -Math.PI / 2 + (q * Math.PI) / 2; return <g key={q}><path d={`M${cx + 60 * Math.cos(a)} ${cy + 60 * Math.sin(a)}L${cx + 490 * Math.cos(a)} ${cy + 490 * Math.sin(a)}`} stroke={fg} strokeWidth={2} /></g>; })}
    <path d={`M${Array.from({ length: n + 1 }, (_, i) => P(i).map((v) => v.toFixed(1)).join(" ")).filter((_, i) => i % 3 === 0 || i === n).join("L")}`} fill="none" stroke={fg} strokeWidth={5} strokeLinejoin="round" />
    {B3.ev.map((e, j) => { const a = k(f, bt(8) + j * 7, bt(8.6) + j * 7, 0, 1), b = k(f, bt(10) + j * 7, bt(10.6) + j * 7, 0, 1), [x, y] = P(e.p), [u, v] = P(e.i); return <g key={j}>{a > 0 && <circle cx={x} cy={y} r={20 * a} fill={UP} stroke={bg} strokeWidth={5} />}{b > 0 && <circle cx={u} cy={v} r={20 * b} fill={DN} stroke={bg} strokeWidth={5} />}</g>; })}
    {f >= bt(8) && <><circle cx={112} cy={470} r={18} fill={UP} />{B3.ev.map((e, j) => f >= bt(8.4) + j * 7 && <Txt key={j} x={102} y={560 + j * 58} s={48} c={fg}>{M(e.p)}</Txt>)}</>}
    {f >= bt(10) && <><circle cx={472} cy={470} r={18} fill={DN} />{B3.ev.map((e, j) => f >= bt(10.4) + j * 7 && <Txt key={j} x={462} y={560 + j * 58} s={48} c={fg}>{M(e.i)}</Txt>)}</>}
    <Txt x={96} y={1035} s={28} c={fg}>Bitcoin, Binance daily close, log scale, clockwise.</Txt></Svg>
    <Words t={"One turn,\nfour years."} at={4} out={bt(7.7)} x={90} y={90} size={130} color={fg} /><Words t={"Same two\ndirections."} at={bt(8.1)} x={90} y={90} size={130} color={fg} />{f >= bt(8) && <Words t="Highs" at={bt(8)} x={146} y={432} size={64} color={fg} />}{f >= bt(10) && <Words t="Lows" at={bt(10)} x={506} y={432} size={64} color={fg} />}<Words t={"Three times is not a law."} at={bt(12.2)} x={96} y={800} size={60} color={fg} />
    <Mus n="hipnosis" v={0.6} /><Sfx master={0.6} ev={[[0, "sello"], [4, "geiger", 0.7], [bt(4), "seco"], [bt(5), "cremallera", 0.6], [bt(8), "doble"], [bt(8.5), "tock"], [bt(9), "tock"], [bt(10), "doble"], [bt(10.5), "tock"], [bt(11), "tock"], [bt(12), "seco"], [bt(12.25), "tick"]]} /></Root>;
};

// 11. CHANGES of colour made only by silhouettes.
export type Mode = "cabeza" | "ballena" | "toro" | "espalda";
export const MODES: Mode[] = ["cabeza", "ballena", "toro", "espalda"];
export const Paso4: React.FC<{ m: Mode }> = ({ m }) => {
  const f = useCurrentFrame(), a = bt(1), b = bt(2.2), c = bt(4), d = bt(5.2), ev: Record<Mode, Ev[]> = { cabeza: [[0, "sub"], [a, "zoom"], [b, "seco"], [c, "cremallera", 0.8], [d, "doble"]], ballena: [[0, "sub"], [a, "burbujas"], [b, "seco"], [c, "burbujas"], [d, "doble"]], toro: [[0, "trote"], [a, "seco"], [bt(2), "trote"], [c, "seco"], [d, "doble"]], espalda: [[0, "sub"], [a, "redoble", 0.7], [b, "seco"], [c, "zoom"], [d, "doble"]] };
  const run = (t0: number, t1: number) => k(f, t0, t1, 2800, -950, LIN);
  return <Root><Full c="#fff" /><Svg>
    {m === "cabeza" && <Solid n="perfil" x={960} y={500} ax={0.52} ay={0.42} h={f < c - 4 ? zoom(f, a, b, 13000, 1000) : zoom(f, c, d, 1000, 13000)} t={f} />}
    {m === "ballena" && <Solid n="whale1" x={k(f, 0, 85, 5200, -4600, Easing.bezier(0.35, 0.55, 0.65, 0.45))} y={520} ay={0.45} h={2100} warp={swim(f, 0.2)} />}
    {m === "toro" && <><rect x={Math.max(0, run(4, bt(2.6)))} width={4500} height={1080} /><Solid n="bull5" x={run(4, bt(2.6))} y={1000} h={900} warp={gait(f * 1.7, 0.09)} />{f >= bt(3) && <><rect x={Math.max(0, run(bt(3), bt(5.4)))} width={4500} height={1080} fill="#fff" /><Solid n="bull5" fill="#fff" x={run(bt(3), bt(5.4))} y={1000} h={900} warp={gait(f * 1.7, 0.09)} /></>}</>}
    {m === "espalda" && <Solid n={f < bt(3) ? "espalda" : "manos"} x={960} y={620} ax={0.5} ay={0.55} h={f < bt(3) ? zoom(f, 6, b, 900, 9000, Easing.in(Easing.cubic)) : zoom(f, bt(3.6), d, 9000, 1000)} t={f} />}
  </Svg><Sfx master={0.8} ev={ev[m]} /></Root>;
};

// 0. DEMO: his narration, closest voice, over all of the above.
export const Demo4: React.FC = () => {
  const f = useCurrentFrame(), n = Math.round(k(f, 4, 62, 0, 491, IO)), tk = Math.round(k(f, 123, 180, 0, 207, LIN)), black = (f >= 94 && f < 212) || (f >= 262 && f < 317) || (f >= 345 && f < 398) || (f >= 431 && f < 464) || f >= 553, fg = black ? "#fff" : "#000", wx = k(f, 464, 553, 2700, 860, Easing.bezier(0.2, 0.6, 0.5, 1)), wz = zoom(f, 535, 553, 1, 8, Easing.in(Easing.cubic));
  return <Root sh={hit(f, [94, 212, 262, 317, 345, 433, 553], 10)}><Full c={black ? "#000" : "#fff"} />
    {f < 94 && <><Svg>{Array.from({ length: n }, (_, j) => { const r = 90 + Math.sqrt(rnd(`r${j}`)) * 520, a = rnd(`a${j}`) * 6.283 + f * (26 / (r + 60)); return <Solid key={j} n="pez" x={1390 + r * 0.95 * Math.cos(a)} y={540 + r * 0.86 * Math.sin(a)} ay={0.5} h={14 + (r / 610) * 13} rot={(a * 180) / Math.PI - 90 + Math.sin(f / 2.6 + j) * 6} />; })}</Svg><Words t={`${n}M`} at={0} x={80} y={350} size={236} color={fg} /><Words t={"trades. One fish, a million."} at={56} x={96} y={640} size={46} weight={500} color={fg} /></>}
    {f >= 94 && f < 212 && <><Svg>{Array.from({ length: 207 }, (_, j) => { const a = (j / 207) * 2 * Math.PI - Math.PI / 2, l = j < tk ? 190 : 18; return <path key={j} d={`M${1330 + 270 * Math.cos(a)} ${540 + 270 * Math.sin(a)}L${1330 + (270 + l) * Math.cos(a)} ${540 + (270 + l) * Math.sin(a)}`} stroke={j === tk - 1 && tk < 207 ? UP : fg} strokeWidth={j < tk ? 6 : 3} strokeLinecap="round" />; })}</Svg><Words t={"One\npattern."} at={98} out={123} x={90} y={300} size={210} />{f >= 128 && <Words t={`${tk}×`} at={130} x={80} y={330} size={280} />}<Words t="a day" at={182} x={96} y={640} size={90} /></>}
    {f >= 212 && f < 262 && <><Svg><Solid n="perfil" flip x={690 + (f - 212) * 0.8} y={1090} h={zoom(f, 212, 228, 2600, 1040, Easing.out(Easing.cubic))} t={f} /></Svg><Words t="?" at={228} x={1270} y={170} size={680} color={fg} /></>}
    {f >= 262 && f < 317 && <div style={{ position: "absolute", inset: 0, transform: `scale(${k(f, 262, 276, 1.5, 1) + (f - 262) * 0.0008})` }}><Img src={staticFile("logos/jane-street.svg")} style={{ position: "absolute", left: 460, top: 370, width: 1000, height: 340, objectFit: "contain", filter: "brightness(0) invert(1)" }} /></div>}
    {f >= 317 && f < 345 && <><Svg><Solid n="manos" x={1400 + (1 - k(f, 317, 329, 0, 1)) * 700} y={1095} h={1030} t={f} /></Svg><Words t={"Who gets\npaid?"} at={318} x={90} y={300} size={210} color={fg} /></>}
    {f >= 345 && f < 398 && <><Svg>{Array.from({ length: 201 }, (_, j) => <path key={j} d={`M${110 + j * 8.5} 700v${-(j % 20 ? (j % 10 ? 40 : 70) : 110) * k(f, 345 + j * 0.05, 353 + j * 0.05, 0, 1)}`} stroke={fg} strokeWidth={3} />)}{[0, 0.2, 0.4, 0.6, 0.8, 1].map((s) => <Txt key={s} x={110 + s * 1700} y={752} s={32} c={fg} a="middle">{s === 1 ? "1 second" : `${s * 1000} ms`}</Txt>)}{f >= 351 && <><rect x={110 + 74 * 8.5} y={700 - 240 * k(f, 351, 360, 0, 1)} width={8.5} height={240 * k(f, 351, 360, 0, 1)} fill={UP} /><Lead d={[[110 + 74.5 * 8.5, 446], [860, 380], [920, 380]]} c={fg} p={k(f, 356, 366, 0, 1)} /></>}</Svg><Words t="5 milliseconds" at={353} x={940} y={318} size={110} /></>}
    {f >= 398 && f < 431 && <Svg><Solid n="espalda" x={960} y={600} ay={0.55} h={zoom(f, 412, 431, 1100 + (f - 398), 9500, Easing.in(Easing.cubic))} t={f} wind={1.5} /></Svg>}
    {f >= 431 && f < 464 && <Words t={"Not you."} at={433} x={960} y={330} size={380} align="center" />}
    {f >= 464 && f < 553 && <><Svg><g transform={`translate(${wx - 60} 540) scale(${wz}) translate(${-(wx - 60)} -540)`}><Shoal f={f - 380} mx={wx - 990} my={480} /><Solid n="whale1" x={wx} y={540} ay={0.5} h={560} warp={swim(f)} rot={Math.sin(f / 30) * 1.4} /></g></Svg><Words t="Somebody." at={480} out={532} x={wx - 610} y={450} size={160} /></>}
    {f >= 553 && <Words t={"Follow\nthe money."} at={557} x={120} y={260} size={270} />}
    <Audio src={staticFile("voz/asmr_puro.wav")} volume={1} /><Audio src={staticFile("mus/demo4.wav")} volume={(t) => k(t, 588, 606, 0.3, 0, LIN)} />
    <Sfx master={0.42} ev={[[0, "burbujas"], [4, "rafaga"], [62, "seco"], [94, "doble"], [123, "geiger"], [180, "seco"], [212, "sub"], [213, "seco"], [262, "doble"], [317, "seco"], [345, "persiana"], [353, "tock"], [398, "latido"], [412, "zoom", 0.8], [433, "doble"], [464, "burbujas"], [480, "seco", 0.8], [500, "burbujas", 0.8], [535, "zoom", 0.8], [553, "seco"], [557, "sello"]]} /></Root>;
};
void H;
