import React from "react";
import { Solid } from "../../estilo2/scenes4";
import DD from "../astra2/data.json";
import { Claude, DN, FX, Loc, OUT, T, Tx, UP, Wrap, flips, pr, tw, usd, useCurrentFrame } from "./kit";
const Y = (DD as unknown as { y: { every: number[]; day: number[] } }).y, BG = "var(--bg)", GA = 2.39996;
const [a, b, c, d, e, F, g, h, i, j, q, l] = "abcdefghijkl".split("").map((s) => T(1, s)), [A, B, C, DD2, E, G, H, I, J, K, M] = "abcdefghijk".split("").map((s) => T(2, s));
const cx = (t: number) => 330 + t * 1160, cy = (v: number) => 640 - (Math.log(v) / Math.log(26.463)) * 380, at = (s: number[], t: number) => { const m = t * (s.length - 1), n = Math.min(s.length - 2, Math.floor(m)); return s[n] + (s[n + 1] - s[n]) * (m - n); };
const trail = (s: number[], t: number) => "M" + Array.from({ length: 240 }, (_, n) => (n / 239) * t).map((u) => `${cx(u).toFixed(1)} ${cy(at(s, u)).toFixed(1)}`).join("L");
/** One disc for a whole minute: coin, moon, sun, lock, switch, clock. */
export const MiniA: React.FC = () => {
  const f = useCurrentFrame(), W = flips(f, [e, g, i, q, l, B, E, H, K]), white = !W, br = 1 + 0.012 * Math.sin(f / 17);
  const nt = pr(f, d - 14, 82), dt = pr(f, e + 12, 84), night = f >= c && f < e, day = f >= e && f < g;
  let x = 960, y = 520, r = 0;
  if (f < c) { r = 215 * pr(f, a, 26, OUT); }
  else if (f < e) { const s = pr(f, c + 34, 34); x = 960 + (cx(0) - 960) * s; y = 520 + (cy(1) - 520) * s; r = 215 - 151 * s; if (f > d - 14) { x = cx(nt); y = cy(at(Y.every, nt)); } }
  else if (f < g) { r = 64; x = cx(dt); y = cy(at(Y.day, dt)); }
  else if (f < i) { x = tw(f, cx(1), [[g, 960, 20]]); y = tw(f, cy(at(Y.day, 1)), [[g, 500, 20]]); r = tw(f, 64, [[g, 230, 20], [h - 4, 410, 26]]); }
  else if (f < j) { r = tw(f, 410, [[i, 150, 18]]); }
  else if (f < q) r = 0;
  else if (f < l) { r = 200 * pr(f, q + 4, 18, OUT); y = 590; }
  else if (f < A) { x = tw(f, 960, [[l, 800, 16], [l + 32, 1120, 18]]); y = tw(f, 590, [[l, 540, 16]]); r = tw(f, 200, [[l, 128, 16], [A - 18, 1500, 22]]); }
  else if (f < E) r = 0;
  else if (f < H) { r = 235 * pr(f, E, 20, OUT); x = tw(f, 960, [[G + 22, 1270, 30]]); y = 590; r = r + (185 - 235) * pr(f, G + 22, 30); }
  else { r = tw(f, 185, [[H, 300, 24], [K, 210, 22]]); x = tw(f, 1270, [[H, 960, 24]]); y = tw(f, 590, [[H, 540, 24]]); }
  const coin = Math.cos(Math.PI * pr(f, b - 4, 22)), flip = f < c ? Math.abs(coin) : 1, moon = night ? pr(f, c, 26) : f >= g && f < i ? 0 : f >= I && f < J + 10 ? pr(f, I, 40) * (1 - pr(f, J - 8, 16)) : 0, bump = f >= G && f < H ? 9 * Math.sin((f - G) * 1.4) * (Math.exp(-Math.abs(f - (I * 0 + T(2, "g") + 26)) / 5) + Math.exp(-Math.abs(f - (T(2, "g") + 56)) / 5)) : 0, two = f >= i && f < j ? pr(f, i + 8, 22) : 0;
  const hr = tw(f, 9.5, [[H + 22, 16, 80], [I, 33.5, 66], [J + 2, 34.5, 16], [K, 178, 118]]), hp = (u: number, R: number) => `${x + R * Math.sin((u / 24) * 6.28319)} ${y - R * Math.cos((u / 24) * 6.28319)}`, clock = f >= H;
  return <Wrap w={W} z={1 + 0.02 * Math.sin(f / 70)}>
    {night && f > d - 14 && <path d={trail(Y.every, nt)} fill="none" stroke="currentColor" strokeWidth={5} strokeLinecap="round" />}
    {day && <><path d={trail(Y.every, 1)} fill="none" stroke="currentColor" strokeWidth={3} opacity={0.16} /><path d={trail(Y.day, dt)} fill="none" stroke="currentColor" strokeWidth={5} strokeLinecap="round" /></>}
    {day && Array.from({ length: 12 }, (_, n) => { const z = (n / 12) * 6.283 + f / 40, p = pr(f, e + n * 0.6, 14, OUT); return <path key={n} d={`M${x + Math.cos(z) * (r + 18)} ${y + Math.sin(z) * (r + 18)}L${x + Math.cos(z) * (r + 18 + 26 * p)} ${y + Math.sin(z) * (r + 18 + 26 * p)}`} stroke="currentColor" strokeWidth={8 * p} strokeLinecap="round" />; })}
    {f >= l && f < A && (() => { const p = pr(f, l, 18, OUT), on = pr(f, l + 34, 16); return <><rect x={960 - 325 * p} y={375} width={650 * p} height={330} rx={165} fill={UP} opacity={on} /><rect x={960 - 325 * p} y={375} width={650 * p} height={330} rx={165} fill="none" stroke={on > 0.5 ? UP : "currentColor"} strokeWidth={14} /></>; })()}
    {f >= q && f < l && <Loc x={x} y={y} r={r} open={1 - pr(f, q + 24, 14)} />}{f >= E && f < H && <Loc x={x + bump} y={y} r={r} open={1 - pr(f, G + 4, 14)} o={pr(f, E + 30, 14)} />}
    {two > 0 ? [-1, 1].map((s) => <g key={s}><circle cx={960 + s * 230 * two} cy={520} r={r * br} fill="currentColor" /><path d={`M${960 + s * 230 - 56} 524l38 40l76 -88`} fill="none" stroke={BG} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pr(f, i + (s < 0 ? 24 : 38), 14)} /></g>)
      : r > 0 && <g transform={`translate(${x + bump} ${y}) scale(${flip * (f > c ? br : 1)} ${f > c ? br : 1})`}><circle r={r} fill={f >= l && f < A && f > l + 38 ? "#fff" : "currentColor"} />{moon > 0 && <circle cx={r * (2.3 - 1.75 * moon)} cy={-r * 0.16 * moon} r={r * 0.94} fill={BG} />}</g>}
    {f < c + 8 && <g transform={`translate(960 0) scale(${Math.max(0.02, flip)} 1) translate(-960 0)`}>{coin > 0 ? <Tx y={550} s={98} at={a + 6} c={BG}>$1,000</Tx> : <Tx y={556} s={120} at={b} out={c} c={BG}>1993</Tx>}</g>}
    {night && f >= d && <Tx y={890} s={170} at={d}>{usd(1000 * at(Y.every, nt))}</Tx>}{day && <Tx y={890} s={170} at={e + 6}>{usd(1000 * at(Y.day, dt))}</Tx>}
    {f >= g && f < i && <Claude x={x} y={y} s={tw(f, 0, [[g + 8, 250, 20], [h - 6, 0, 14]])} white={!white} rot={f * 0.8} />}
    {f >= h - 4 && f < i && <Solid n="espalda" x={960} y={1130 + 700 * (1 - pr(f, h - 4, 30, OUT))} h={720} fill="#000" />}
    {f >= j && f < q && Array.from({ length: 200 }, (_, n) => { const p = pr(f, j + n * 0.07, 24, OUT) * (1 - pr(f, q - 9, 10)), R = 26.5 * Math.sqrt(n + 0.5) * p * (1 + 0.05 * Math.sin(f / 7 - n / 16)), z = n * GA + f / 90; return <circle key={n} cx={960 + R * Math.cos(z)} cy={530 + R * Math.sin(z)} r={9.5} fill="currentColor" />; })}
    {f >= q && f < l && <Tx y={y + 34} s={104} at={q + 14} c={BG}>2026</Tx>}
    {f >= A && f < B + 14 && Array.from({ length: 500 }, (_, n) => { const p = pr(f, A + n * 0.06, 34, OUT) * (1 - pr(f, B - 8, 20)), m = n + 70, w = 1 + 0.5 * Math.max(0, Math.sin(f / 9 - Math.sqrt(m) * 0.55)), R = 16.6 * Math.sqrt(m) * p, z = m * GA + f / 130; return <circle key={n} cx={960 + R * Math.cos(z)} cy={530 + R * Math.sin(z)} r={5.4 * w} fill="currentColor" />; })}
    {f >= A && f < B && <Tx y={568} s={112} at={A + 26} out={B - 10}>SPY</Tx>}
    {f >= B && f < H && <Claude x={tw(f, 960, [[E, 960, 1], [T(2, "g") - 6, 560, 22], [T(2, "g") + 18, 900, 9], [T(2, "g") + 28, 560, 18], [T(2, "g") + 48, 900, 9], [T(2, "g") + 58, 600, 24]])} y={tw(f, 520, [[C - 4, 270, 24], [E, -200, 16], [T(2, "g") - 7, 600, 1]])} s={tw(f, 0, [[B + 4, 380, 22], [C - 4, 180, 24], [T(2, "g") - 7, 210, 1]]) } white={white} rot={f * 0.7} o={f > E + 16 && f < T(2, "g") - 6 ? 0 : 1} />}
    {f >= C && f < E + 12 && [C, DD2].map((s, n) => { const p = pr(f, s, 58), X = 690 + n * 540, o = pr(f, E - 6, 14), R = 175 * pr(f, s, 18, OUT) * (1 - o), z = p * 6.2831; return R < 1 ? null : <g key={n}><circle cx={X} cy={640} r={R} fill="none" stroke="currentColor" strokeWidth={6} /><path d={p > 0.998 ? `M${X - R} 640a${R} ${R} 0 1 0 ${2 * R} 0a${R} ${R} 0 1 0 ${-2 * R} 0` : `M${X} 640V${640 - R}A${R} ${R} 0 ${z > Math.PI ? 1 : 0} 1 ${X + R * Math.sin(z)} ${640 - R * Math.cos(z)}Z`} fill="currentColor" /><Tx x={X} y={930} s={78} at={s + 4} out={E - 8}>{2024 + n}</Tx></g>; })}
    {f >= E && f < H && <Tx x={x + bump} y={y + 40} s={tw(f, 118, [[G + 22, 94, 30]])} at={E + 10} c={BG}>2026</Tx>}
    {clock && <><path d={`M${x} ${y}L${hp(hr, r * 0.72)}`} stroke={DN} strokeWidth={13} strokeLinecap="round" /><circle cx={x} cy={y} r={17} fill={DN} />
      {f >= H + 92 && <><circle cx={x + (r + 60) * Math.sin((16 / 24) * 6.283)} cy={y - (r + 60) * Math.cos((16 / 24) * 6.283)} r={26 * pr(f, H + 92, 14, OUT) * (1 - pr(f, K, 12))} fill={UP} />{f < K && <Tx x={530} y={760} s={92} at={H + 94} out={K - 6}>Buy</Tx>}</>}
      {f >= J && <><circle cx={x + (r + 60) * Math.sin((10.5 / 24) * 6.283)} cy={y - (r + 60) * Math.cos((10.5 / 24) * 6.283)} r={26 * pr(f, J + 10, 14, OUT) * (1 - pr(f, K, 12))} fill={DN} />{f < K && <Tx x={1300} y={930} s={92} at={J + 8} out={K - 4}>Sell</Tx>}</>}
      {f >= K && Array.from({ length: 36 }, (_, n) => { const z = (n / 36) * 6.283 - 1.57, p = pr(f, K + n * 0.7, 18, OUT), on = (n * 7) % 5 === 0 && f > K + 34 + ((n * 13) % 36) * 1.4, R = r + 60 + 90 * p; return <circle key={n} cx={x + R * Math.cos(z)} cy={y + R * Math.sin(z)} r={(on ? 21 : 11) * p} fill={on ? UP : "currentColor"} />; })}</>}
  </Wrap>; void M; void FX; void F;
};
