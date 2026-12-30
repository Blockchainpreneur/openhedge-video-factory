import React, { useLayoutEffect, useMemo, useRef } from "react";
import { Audio, Easing, staticFile, useCurrentFrame } from "remotion";
import { Bg, Candle, Ev, H, IO, OUT, Sfx, Sil, Svg, W, Words, k, rnd, sil } from "./kit";

const IN = Easing.in(Easing.cubic);
type P = { mute?: boolean; mode?: "fiel" | "hectic" | "cine" };

/** Person seen from behind, headphones on. Origin = centre of the head. */
export const Trader: React.FC<{ x: number; y: number; s: number; fill: string; rim?: string }> = ({ x, y, s, fill, rim }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
    <path d="M-52 60 C-52 118 -70 140 -132 162 C-226 194 -286 238 -306 330 C-322 408 -330 520 -334 900 L334 900 C330 520 322 408 306 330 C286 238 226 194 132 162 C70 140 52 118 52 60 Z" />
    <ellipse cx={0} cy={-14} rx={92} ry={116} />
    <path d="M-104 -14 C-112 -168 112 -168 104 -14" fill="none" stroke={fill} strokeWidth={20} strokeLinecap="round" />
    <rect x={-126} y={-46} width={40} height={86} rx={19} /><rect x={86} y={-46} width={40} height={86} rx={19} />
    {rim && <path d="M-104 -14 C-112 -168 112 -168 104 -14" fill="none" stroke={rim} strokeWidth={2.5} />}
  </g>
);

/** Macro opening: the camera travels along the object in two quick moves instead of sitting on it. Returns [dx, dy, extra rotation]. */
const travel = (f: number, off: number) => { const a = k(f, 0, 14, 0, 1), b = k(f, 16, 32, 0, 1, IO); return [(260 - a * 200 - b * 60) * off, (1250 - a * 560 - b * 690) * off, (26 - a * 14 - b * 12) * off] as const; };

// 1. HERO: white product on black -> flat white -> the black screen was the inside of a bull -> white world.
export const Producto: React.FC<P> = () => {
  const f = useCurrentFrame();
  const s = f < 200 ? k(f, 26, 74, 7.4, 1.35, IO) - k(f, 0, 30, 0, 0.5, Easing.linear) * (f < 74 ? 1 - k(f, 26, 74, 0, 1, IO) : 0) : k(f, 200, 226, 1.35, 1.9, IO);
  const rot = k(f, 20, 84, -34, 7, IO) + k(f, 118, 186, 0, -7, IO) + k(f, 200, 226, 0, 14, IO) + Math.sin(f / 26) * 1.2;
  const split = k(f, 108, 140, 0, 1) - k(f, 176, 202, 0, 1, IO);
  const z = k(f, 244, 292, 0, 1, IO), sc = Math.exp(Math.log(26) * (1 - z)), white = f >= 244;
  const [tx, ty, tr] = travel(f, 1 - k(f, 26, 74, 0, 1, IO)); const cx = W / 2 + k(f, 0, 74, -120, 0, IO) + tx, end = f > 300 ? Math.sin((f - 300) / 20) * 5 : 0;
  return (
    <Bg c={white ? "#fff" : "#000"}>
      <Svg>
        {white && <Sil n="bull5" flip x={W / 2} y={H / 2 - 60 * z + end} width={1240 * sc} ax={0.5} ay={0.36} />}
        {split > 0.001 && <Candle id="d" x={cx + split * 250} y={H / 2 + 30 * split} s={s * (0.8 + 0.2 * split)} rot={rot + split * 16} light={0.7} opacity={Math.min(1, split * 4)} h={230} />}
        <Candle id="a" x={cx - split * 130} y={H / 2 + (white ? end - 60 * z : ty)} s={white ? 1.9 * Math.pow(sc / 26, 0.42) * 0.9 + 0.19 * (1 - z) : s} rot={rot - split * 10 + tr} flat={k(f, 214, 238, 0, 1, IO)} light={0.2 + 0.5 * k(f, 0, 60, 0, 1, IO) - 0.3 * k(f, 100, 170, 0, 1, IO)} led={f < 60 ? 0.55 + 0.45 * Math.sin(f / 5) : k(f, 60, 80, 1, 0)} />
      </Svg>
      <Words t="491M" at={66} out={112} x={250} y={440} size={150} /><Words t={"Bitcoin trades\nstudied."} at={74} out={114} x={256} y={610} size={44} weight={500} color="#b9b9b9" />
      <Words t="207×" at={126} out={174} x={1370} y={440} size={150} /><Words t={"a day. The same\npattern."} at={134} out={176} x={1376} y={610} size={44} weight={500} color="#b9b9b9" />
      <Words t="Who gets paid?" at={296} x={W / 2} y={920} size={84} color="#000" align="center" />
      <Sfx ev={[[0, "air_fast"], [12, "snap", 0.8], [16, "air_fast", 0.8], [28, "lid", 0.8], [24, "zoom", 0.8], [30, "air_fast"], [62, "sub"], [66, "snap"], [70, "tick"], [74, "tick_hi", 0.7], [77, "tick_hi", 0.7], [80, "tick_hi", 0.7], [108, "lid"], [126, "tock"], [130, "tick"], [134, "tick_hi", 0.7], [138, "tick_hi", 0.7], [141, "tick_hi", 0.7], [176, "air_fast"], [200, "snap"], [198, "riser", 0.9], [244, "impact"], [246, "sonar"], [296, "tock"], [299, "tick"], [302, "tick_hi"]]} />
    </Bg>
  );
};

// 2. MORPH: every shape becomes the next one, dead centre, never a cut.
const BARS = [[-1, 0.42, 1], [0, 0.72, -1], [1, 0.56, 1], [2, 0.86, 1], [3, 0.6, -1], [4, 1, 1]] as const;
export const Morph: React.FC<P> = ({ mode = "fiel" }) => {
  const f = useCurrentFrame();
  const drop = k(f, 0, 20, 14, 1), sq = k(f, 62, 84, 0, 1, IO), card = k(f, 92, 122, 0, 1, IO), wall = k(f, 186, 226, 0, 1, IO);
  const w = 300 + card * 620, h = 300 + card * 260, r = 150 - sq * 84 - card * 20, rot = sq * 90 - (f > 62 && f < 92 ? Math.sin(((f - 62) / 30) * Math.PI) * 14 : 0);
  const cam = 1 - wall * 0.62, line = k(f, 134, 172, 0, 1, IO), inv = k(f, 122, 128, 0, 1);
  const base: Ev[] = [[0, "air_fast"], [14, "sub", 0.9], [22, "tick"], [27, "tick"], [32, "tick_hi"], [40, "air", 0.5], [62, "snap"], [78, "tock"], [92, "lid"], [118, "sub", 0.8], [122, "flick"], [134, "run_up", 0.9], [172, "sonar"], [186, "zoom"], [190, "air"], [222, "impact", 0.8]];
  const extra: Ev[] = [[4, "flick", 0.7], [44, "run_fast", 0.55], [66, "tick_hi"], [70, "tick_hi"], [74, "tick_hi"], [96, "run_fast", 0.6], [126, "tick_hi"], [130, "snap", 0.6], [140, "tock"], [150, "tock"], [160, "tock"], [178, "morph"], [196, "run_fast", 0.8], [200, "tock"], [206, "tock"], [212, "tock"], [230, "flick"], [238, "snap", 0.6], [246, "glass", 0.6]];
  const cine: Ev[] = [[0, "air"], [14, "impact", 0.8], [62, "sub"], [92, "lid"], [122, "sub"], [134, "sonar", 0.6], [150, "riser"], [186, "zoom"], [222, "suck", 0.01], [226, "impact"], [230, "glass", 0.5]];
  const bars = (p: number, on: string) => BARS.map(([i, hh], j) => {
    const a = k(f, 22 + (j % 3) * 5, 34 + (j % 3) * 5, 0, 1), first = i >= 0 && i < 3, q = first ? a : card;
    const x = (i - (first ? 1 : 1.5)) * (first ? 62 + card * 78 : 140) - (first && card ? card * 70 : 0), bh = (first ? 120 + card * 120 : 240) * hh;
    return q > 0 ? <g key={j} transform={`translate(${x} ${card * (30 - i * 34)})`} opacity={first ? 1 : p}><rect x={-3} y={-bh / 2 - 26 * card} width={6} height={bh + 52 * card} rx={3} fill={on} opacity={card} /><rect x={-13 - card * 12} y={(-bh / 2) * q} width={26 + card * 24} height={bh * q} rx={13 - card * 3} fill={on} /></g> : null;
  });
  const bg = inv > 0.5 ? "#1a1a1a" : "#fff", fg = inv > 0.5 ? "#fff" : "#000";
  return (
    <Bg>
      <Svg>
        <defs><radialGradient id="mh"><stop offset="0" stopColor="#fff" stopOpacity="0.2" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient></defs>
        <ellipse cx={W / 2 + Math.sin(f / 30) * 160} cy={H / 2 + Math.cos(f / 40) * 90} rx={900} ry={560} fill="url(#mh)" opacity={k(f, 0, 24, 1, 0.55)} />
        <g transform={`translate(${W / 2} ${H / 2}) scale(${cam})`}>
          {wall > 0 && Array.from({ length: 35 }, (_, n) => { const c = (n % 7) - 3, rr = Math.floor(n / 7) - 2; if (!c && !rr) return null; const d = Math.hypot(c, rr), p = k(f, 188 + d * 5, 214 + d * 5, 0, 1); const s = ["bull5", "bear1", "whale1", "shark2", "lion1", "eagle1"][(n * 5) % 6]; return <g key={n} opacity={p} transform={`translate(${c * 990 * (1 + (1 - p) * 0.4)} ${rr * 630 * (1 + (1 - p) * 0.4)})`}><rect x={-460} y={-280} width={920} height={560} rx={46} fill={n % 4 === 1 ? "#fff" : "#141414"} /><Sil n={s} x={0} y={0} width={s === "eagle1" ? 330 : 520} fill={n % 4 === 1 ? "#000" : "#fff"} /></g>; })}
          <g transform={`rotate(${rot})`}><rect x={-w / 2} y={-h / 2} width={rot === 90 ? w : w} height={h} rx={r} fill={bg} transform={`rotate(${-Math.round(rot / 90) * 90 * (card > 0 ? 1 : 0)})`} /></g>
          <g transform={`rotate(${f < 62 ? 0 : f < 92 ? rot - sq * 90 : 0})`}>{bars(card, fg)}</g>
          {line > 0 && <path d="M-330 128 C-240 110 -210 20 -120 40 S20 70 90 -30 S230 -120 330 -170" fill="none" stroke={fg} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - line} opacity={0.9} style={{ mixBlendMode: "difference" }} />}
        </g>
      </Svg>
      <Sfx ev={mode === "fiel" ? base : mode === "hectic" ? [...base, ...extra] : cine} />
    </Bg>
  );
};

// 3. WHALE: one huge black shape crosses the white frame and swallows the small ones.
export const Ballena: React.FC<P> = () => {
  const f = useCurrentFrame(), p = f / 225, wx = k(f, 0, 225, 2500, 860, Easing.bezier(0.2, 0.6, 0.5, 1)), wy = 520 + Math.sin(f / 22) * 16;
  return (
    <Bg c="#fff">
      <Svg>
        {Array.from({ length: 90 }, (_, i) => { const sp = 3 + rnd(`s${i}`) * 4, x0 = -900 + rnd(`x${i}`) * 2700, x = x0 + f * sp, y = 170 + rnd(`y${i}`) * 740 + Math.sin(f / 14 + i) * 9, m = wx - 690, eaten = x > m && y > 330; return <ellipse key={i} cx={x} cy={eaten ? y : y + (540 - y) * k(x, m - 420, m, 0, 0.9, IN)} rx={(7 + rnd(`r${i}`) * 7) * 1.5} ry={5 + rnd(`r${i}`) * 4} fill="#000" />; })}
        <Sil n="whale1" x={wx} y={wy} width={1900} rot={Math.sin(f / 30) * 1.4} />
      </Svg>
      <Words t="Follow the whale." at={92} x={wx - 420} y={wy - 70} size={108} color="#fff" />
      <Words t="Or feed it." at={148} x={W / 2} y={910} size={72} color="#000" align="center" />
      <Sfx ev={[[0, "sub"], [2, "air"], [24, "run_fast", 0.7], [50, "tock"], [68, "tock"], [86, "tock"], [90, "sub"], [92, "tick"], [95, "tick"], [98, "tick_hi"], [104, "zoom", 0.7], [124, "flick"], [148, "snap"], [151, "tick"], [154, "tick_hi"], [170, "air"], [186, "tock"], [204, "tock"]]} master={1 - 0 * p} />
    </Bg>
  );
};

// 4. CROWD: thousands of dots assemble a bull, breathe, and re-assemble as a bear.
const pts = (n: string, count: number, w: number) => {
  const s = sil[n], z = w / s.w, m = s.t.match(/translate\(([-\d.]+),([-\d.]+)\) scale\(([-\d.]+),([-\d.]+)\)/), ps = s.d.map((d) => new Path2D(d)), c = document.createElement("canvas").getContext("2d")!, out: [number, number][] = [];
  const [tx, ty, sx, sy] = m ? m.slice(1).map(Number) : [0, 0, 1, 1];
  for (let i = 0; out.length < count && i < count * 30; i++) { const x = rnd(`${n}a${i}`) * s.w, y = rnd(`${n}b${i}`) * s.h; if (ps.some((p) => c.isPointInPath(p, (x - tx) / sx, (y - ty) / sy))) out.push([(x - s.w / 2) * z + W / 2, (y - s.h / 2) * z + H / 2 - 40]); }
  return out;
};
export const Multitud: React.FC<P> = () => {
  const f = useCurrentFrame(), ref = useRef<HTMLCanvasElement>(null), N = 5200, A = useMemo(() => pts("bull5", N, 1300), []), B = useMemo(() => pts("bear1", N, 1080), []);
  useLayoutEffect(() => {
    const c = ref.current!.getContext("2d")!; c.fillStyle = "#000"; c.fillRect(0, 0, W, H); c.fillStyle = "#fff";
    for (let i = 0; i < N; i++) {
      const a = rnd(`h${i}`), an = a * 6.283 + f / 90, R = 500 + rnd(`q${i}`) * 900, sx = W / 2 + Math.cos(an) * R, sy = H / 2 + Math.sin(an) * R * 0.6, d = rnd(`d${i}`) * 26;
      const p = k(f, 10 + d, 62 + d, 0, 1, IO), q = k(f, 128 + d, 172 + d, 0, 1, IO), [ax, ay] = A[i % A.length], [bx, by] = B[i % B.length], sw = Math.sin(q * Math.PI) * 130;
      const x = sx + (ax - sx) * p + (bx - ax) * q + Math.cos(a * 40) * sw + Math.sin(f / 16 + i) * 1.6, y = sy + (ay - sy) * p + (by - ay) * q + Math.sin(a * 40) * sw + Math.cos(f / 18 + i) * 1.6;
      c.globalAlpha = 0.45 + 0.55 * rnd(`o${i}`); c.beginPath(); c.arc(x, y, 1.7 + rnd(`z${i}`) * 2.6, 0, 7); c.fill();
    }
  }, [f, A, B]);
  const n = Math.round(k(f, 14, 84, 0, 37e6, OUT));
  return (
    <Bg>
      <canvas ref={ref} width={W} height={H} style={{ position: "absolute" }} />
      <Words t={n.toLocaleString("en-US")} at={12} out={124} x={W / 2} y={905} size={96} align="center" /><Words t="Only one survives." at={176} x={W / 2} y={905} size={96} align="center" />
      <Sfx ev={[[0, "air"], [12, "run_fast"], [40, "run_fast", 0.9], [66, "run_fast", 0.6], [60, "riser", 0.6], [86, "impact"], [88, "sonar", 0.7], [108, "tock"], [126, "zoom"], [128, "air"], [136, "flick"], [146, "flick"], [156, "flick"], [176, "impact", 0.8], [179, "tick"], [182, "tick_hi"]]} />
    </Bg>
  );
};

// 5. SPLIT: the border between black and white is the fight.
export const Duelo: React.FC<P> = () => {
  const f = useCurrentFrame(), hits = [40, 74, 104, 128, 148], to = [860, 1080, 820, 1120, 2400];
  let x = 960; hits.forEach((h, i) => { x = k(f, h, h + (i === 4 ? 26 : 14), x, to[i]); });
  const push = hits.reduce((a, h) => a + (f >= h ? Math.exp(-(f - h) / 5) : 0), 0) * 26, e = k(f, 0, 30, 0, 1), end = k(f, 148, 176, 0, 1);
  return (
    <Bg c="#fff">
      <div style={{ position: "absolute", inset: 0, width: x, background: "#000", overflow: "hidden" }}><Svg><Sil n="bull5" flip x={Math.min(960, x - 445) - (1 - e) * 900 + push} y={H / 2 - 40 * end} width={780 + end * 420} fill="#fff" /></Svg></div>
      <div style={{ position: "absolute", top: 0, bottom: 0, left: x, right: 0, overflow: "hidden" }}><Svg style={{ left: -x }}><Sil n="bear4" x={x + 430 + (1 - e) * 900 - push} y={H / 2} width={740} fill="#000" /></Svg></div>
      <Words t="Buyers win. Today." at={166} x={W / 2} y={900} size={90} align="center" />
      <Sfx ev={[[0, "air_fast"], [22, "tock"], [28, "tock"], [40, "impact", 0.8], [56, "flick"], [74, "impact", 0.8], [88, "tick"], [92, "tick"], [104, "snap"], [105, "sub"], [128, "snap"], [129, "sub"], [120, "riser", 0.7], [148, "impact"], [152, "zoom"], [166, "tick"], [169, "tick"], [172, "tick_hi"], [180, "sonar", 0.5]]} />
    </Bg>
  );
};

// 6. TRADER: back-lit silhouette, the only light is the screen.
export const Operador: React.FC<P> = () => {
  const f = useCurrentFrame(), z = k(f, 0, 215, 1, 1.13, Easing.linear), on = k(f, 12, 30, 0, 1), sun = k(f, 118, 150, 0, 1, IO);
  const c = Array.from({ length: 22 }, (_, i) => { const y = Math.sin(i * 0.62) * 70 - i * 9 + (rnd(`t${i}`) - 0.5) * 70; return [y, 46 + rnd(`u${i}`) * 100] as const; });
  return (
    <Bg>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${z})` }}>
        <Svg>
          <defs><radialGradient id="ts"><stop offset="0" stopColor="#fff" stopOpacity="0.32" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient></defs>
          <ellipse cx={960} cy={430} rx={1250} ry={760} fill="url(#ts)" opacity={on} />
          <rect x={960 - 640 * on} y={k(on, 0, 1, 428, 110)} width={1280 * on} height={k(on, 0, 1, 4, 640)} rx={26} fill="#fff" />
          {on >= 1 && c.map(([y, h], i) => { const p = k(f, 32 + i * 3.4, 44 + i * 3.4, 0, 1), up = i % 3 !== 1; return <g key={i} transform={`translate(${390 + i * 54} ${470 + y - sun * 0})`} opacity={1 - sun}><rect x={-2} y={(-h / 2 - 20) * p} width={4} height={(h + 40) * p} fill="#000" /><rect x={-15} y={(-h / 2) * p} width={30} height={h * p} rx={6} fill={up ? "#000" : "#fff"} stroke="#000" strokeWidth={4} /></g>; })}
          <Trader x={960} y={600 - k(f, 150, 215, 0, 14)} s={1.12} fill="#000" />
        </Svg>
      </div>
      <Words t={"He never\nsleeps."} at={134} x={380} y={190} size={120} color="#000" /><Words t={"It never\nblinks."} at={160} x={1560} y={190} size={120} color="#000" align="right" />
      <Sfx ev={[[10, "snap"], [12, "sub"], [14, "air_fast"], [32, "run_fast"], [66, "run_up", 0.8], [112, "zoom"], [118, "air"], [134, "tock"], [137, "tick"], [140, "tick"], [160, "tock"], [163, "tick_hi"], [166, "tick_hi"], [184, "sonar", 0.5]]} />
    </Bg>
  );
};

// 0. DEMO: real narration (mastered), 19.4 s, everything together.
export const Demo: React.FC<P> = () => {
  const f = useCurrentFrame(), pull = k(f, 40, 84, 0, 1, IO), ring = k(f, 142, 192, 0, 1, Easing.linear), z = k(f, 208, 252, 0, 1, IO), sc = Math.exp(Math.log(30) * (1 - z)), B = f >= 208 && f < 398, C = f >= 398 && f < 470, D = f >= 470;
  const [tx, ty, tr] = travel(f, 1 - pull), rep = k(f, 94, 110, 0, 1) - k(f, 128, 142, 0, 1, IO), iris = k(f, 551, 582, 0, 1, IO), fall = k(f, 401, 428, 0, 1, IN);
  const n = Math.round(207 * ring), wx = k(f, 462, 600, 2700, 980, Easing.bezier(0.16, 0.7, 0.4, 1)), drop = k(f, 446, 468, 0, 900, IN);
  return (
    <Bg c={B || D ? "#fff" : "#000"}>
      <Svg>
        {!B && !C && !D && <>
          {ring > 0 && Array.from({ length: 207 }, (_, i) => { const a = (i / 207) * 2 * Math.PI - Math.PI / 2, on = i < n, L = on ? 34 + 30 * Math.exp(-(n - i) / 9) : 0; return on ? <line key={i} x1={960 + Math.cos(a) * 372} y1={540 + Math.sin(a) * 372} x2={960 + Math.cos(a) * (372 + L)} y2={540 + Math.sin(a) * (372 + L)} stroke="#fff" strokeWidth={4} strokeLinecap="round" /> : null; })}
          {rep > 0.001 && Array.from({ length: 12 }, (_, i) => { const side = i % 2 ? 1 : -1, d = Math.floor(i / 2) + 1, q = Math.max(0, Math.min(1, rep * 2.2 - d * 0.2)); return q > 0 ? <Candle key={i} id={`r${i}`} x={960 + side * d * 165 * q} y={540 + Math.sin(f / 6 + d * side) * 34 * q} s={1.1 * (0.6 + 0.4 * q)} rot={6} opacity={q} light={0.36} h={300 * (0.55 + 0.45 * Math.abs(Math.cos(d * 1.1)))} /> : null; })}
          <Candle id="m" x={960 - (1 - pull) * 90 + tx} y={540 + ty} s={7.2 - pull * 6.1 - f * 0.004 * (1 - pull)} rot={-30 + pull * 36 + ring * 24 + tr} light={0.22 + 0.45 * k(f, 0, 90, 0, 1, IO)} led={0.6 + 0.4 * Math.sin(f / 5)} flat={k(f, 190, 208, 0, 1, IO)} />
        </>}
        {B && z >= 1 && [-1, 1, -2, 2].map((d, i) => { const q = k(f, 249 + i * 5, 266 + i * 5, 0, 1) * (1 - k(f, 298 + (3 - i) * 3, 312 + (3 - i) * 3, 0, 1, IO)); return q > 0 ? <Trader key={d} x={960 + d * 430} y={560 + (1 - q) * 760 + Math.abs(d) * 26} s={1.15 - Math.abs(d) * 0.08} fill={Math.abs(d) === 2 ? "#8f8f8f" : "#3a3a3a"} /> : null; })}
        {(B || C) && <g transform={C ? `translate(0 ${drop})` : undefined}>
          <g transform={`translate(960 560) scale(${B ? sc : 1}) translate(-960 -560)`}><Trader x={960} y={560} s={1.15} fill={C ? "#fff" : "#000"} /></g>
          <Candle id="h" x={960} y={545} s={(B ? 1.1 * Math.pow(sc / 30, 0.36) : 0.323) * 1} rot={30 - z * 30} flat={1} opacity={C ? 0 : 1} />
          {C && fall < 1 && <g transform={`translate(${fall * 330} ${-Math.sin(fall * 2.6) * 260 + fall * 620}) rotate(${fall * 210} 960 545)`}><rect x={940} y={496} width={42} height={98} rx={12} fill={fall < 0.12 ? "#000" : "#fff"} /></g>}
        </g>}
        {D && iris > 0 && <rect width={W} height={H} fill="#000" />}
        {D && <g transform={`translate(${960} ${540}) scale(${1 - iris * 0.66}) translate(${-960 - iris * (wx - 960)} ${-540})`} clipPath={iris > 0 ? "url(#iris)" : undefined}>
          <defs><clipPath id="iris"><circle cx={960 + iris * (wx - 960)} cy={540} r={1500 - iris * 380} /></clipPath></defs>
          {iris > 0 && <rect x={-1500} y={-1500} width={6000} height={5000} fill="#fff" />}
          {Array.from({ length: 70 }, (_, i) => { const x = -500 + rnd(`x${i}`) * 1400 + (f - 470) * (6 + rnd(`s${i}`) * 5), y0 = 160 + rnd(`y${i}`) * 760, m = wx - 720; return x < m + 40 ? <circle key={i} cx={x} cy={y0 + (545 - y0) * k(x, m - 420, m, 0, 0.95, IN)} r={7 + rnd(`r${i}`) * 9} fill="#000" /> : null; })}
          <Sil n="whale1" x={wx} y={530 + Math.sin(f / 20) * 14} width={2000} rot={Math.sin(f / 14) * 1.6} />
        </g>}
      </Svg>
      <Words t="491M" at={60} out={88} x={230} y={440} size={150} /><Words t="trades." at={67} out={90} x={236} y={606} size={50} weight={500} color="#b9b9b9" />
      <Words t={`${n}×`} at={146} out={196} x={1810} y={440} size={140} align="right" /><Words t="a day." at={184} out={198} x={1802} y={606} size={50} weight={500} color="#b9b9b9" align="right" />
      <Words t={"Who gets\npaid?"} at={323} out={392} x={150} y={400} size={132} color="#000" /><Words t="5 ms" at={357} out={392} x={1770} y={400} size={132} color="#000" align="right" />
      <Words t="Not you." at={430} out={462} x={1770} y={420} size={150} align="right" />
      <Words t="Somebody." at={485} out={546} x={wx - 330} y={466} size={120} color="#fff" />
      <Audio src={staticFile("voz/asmr.wav")} volume={1} />
      <Sfx master={0.62} ev={[[0, "sub", 0.8], [0, "air", 0.6], [38, "zoom"], [44, "air_fast"], [0, "air_fast"], [12, "snap", 0.8], [28, "lid", 0.8], [60, "snap"], [67, "sub", 0.8], [94, "run_fast"], [96, "tock"], [101, "tock"], [106, "tock"], [128, "zoom", 0.8], [142, "run_fast"], [168, "run_fast", 0.9], [190, "snap"], [180, "riser", 0.7], [208, "impact"], [212, "air"], [249, "snap"], [254, "tock"], [259, "snap"], [264, "tock"], [282, "tock"], [298, "flick"], [308, "air_fast"], [323, "snap"], [327, "tick"], [331, "tick_hi"], [357, "flick"], [364, "sonar", 0.6], [398, "impact"], [401, "zoom", 0.7], [426, "snap"], [430, "tock"], [433, "tick"], [446, "zoom"], [456, "air_fast"], [470, "impact"], [485, "sonar", 0.6], [500, "run_fast", 0.7], [524, "flick"], [533, "tock"], [551, "tock"], [548, "zoom"], [551, "air"], [578, "impact"], [580, "sonar", 0.8]]} />
    </Bg>
  );
};

/** Contact sheet for QA only. */
export const Sheet: React.FC = () => <Bg c="#fff"><Svg>{Object.keys(sil).map((n, i) => { const x = 160 + (i % 6) * 320, y = 130 + Math.floor(i / 6) * 265, s = sil[n], w = Math.min(290, (210 * s.w) / s.h); return <g key={n}><Sil n={n} x={x} y={y} width={w} /><text x={x - 150} y={y + 125} fontSize={22} fill="red">{n}</text></g>; })}</Svg></Bg>;
