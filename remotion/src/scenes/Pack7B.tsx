// Pack 7B · explanatory math animations. 240-frame clips in 3 beats: setup (0–60) · transformation (60–170) · insight (170–225, hold).
// Visual band y≈260–720, aha line y≈760–825; nothing below y≈840. Colour links: peach C.peach, mint POS, coral NEG, sky SKY.
import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { Bg, BgMode } from "../style/Bg";
import { C, display, tabular, EASE, EASE_INOUT, POS, NEG } from "../style/tokens";
import { Pill, Glass, Header, Progress } from "../style/ui";
import { enter, exit, clamp, smoothPath } from "./common";
import { DARKGLASS, rng } from "./Pack4";

type P = { bg?: BgMode };
const useBase = () => { const f = useCurrentFrame(); const { fps, durationInFrames } = useVideoConfig(); return { f, fps, d: durationInFrames, e: (x: number) => enter(f, fps, x), lin: (a: number, b: number, ez = EASE) => interpolate(f, [a, b], [0, 1], { ...clamp, easing: ez }) }; };
const Wrap: React.FC<{ bg: BgMode; children: React.ReactNode; prog?: number }> = ({ bg, children, prog = 0.5 }) => { const { f, d } = useBase(); return <Bg mode={bg}><div style={{ position: "absolute", inset: 0, opacity: exit(f, d) }}>{children}</div><Progress from={prog} to={prog + 0.02} /></Bg>; };
const T: React.CSSProperties = { fontFamily: display, color: C.text };
const NUM: React.CSSProperties = { ...T, fontWeight: 300, letterSpacing: "-0.035em", ...tabular };
const up = (o: number, px = 14): React.CSSProperties => ({ opacity: o, transform: `translateY(${(1 - o) * px}px)` });
const SKY = "#9FC9D6";
type RGB = [number, number, number];
const mix = (a: RGB, b: RGB, t: number, al: number) => `rgba(${Math.round(a[0] + (b[0] - a[0]) * t)},${Math.round(a[1] + (b[1] - a[1]) * t)},${Math.round(a[2] + (b[2] - a[2]) * t)},${al})`;
const PEACHR: RGB = [242, 211, 190], POSR: RGB = [166, 235, 197];
const L01 = (a: number, b: number, t: number) => a + (b - a) * t;
const gauss = (r: () => number) => () => Math.sqrt(-2 * Math.log(r())) * Math.cos(2 * Math.PI * r());
const lineD = (pts: readonly (readonly [number, number])[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");

// Insight line: large light type, centred, blur-in.
const Aha: React.FC<{ text: string; at?: number; y?: number; size?: number }> = ({ text, at = 176, y = 762, size = 50 }) => {
  const { e } = useBase(); const o = e(at);
  return <div style={{ position: "absolute", left: 0, right: 0, top: y, textAlign: "center", ...T, fontWeight: 300, fontSize: size, letterSpacing: "-0.03em", opacity: o, transform: `translateY(${(1 - o) * 16}px)`, filter: o < 0.999 ? `blur(${(1 - o) * 10}px)` : undefined }}>{text}</div>;
};
// Formula term that builds in at its own beat, coloured like the shape it names.
const Tm: React.FC<{ c?: string; o: number; children: React.ReactNode }> = ({ c = C.text, o, children }) => (
  <span style={{ color: c, opacity: o, display: "inline-block", transform: `translateY(${(1 - o) * 10}px)`, whiteSpace: "pre" }}>{children}</span>
);
const FBox: React.FC<{ x: number; y: number; o: number; children: React.ReactNode; size?: number; w?: number }> = ({ x, y, o, children, size = 38, w }) => (
  <Glass style={{ position: "absolute", left: x, top: y, width: w, padding: "22px 30px", ...DARKGLASS, ...up(o, 20) }}>
    <div style={{ ...NUM, fontSize: size, letterSpacing: "-0.02em", lineHeight: 1.35 }}>{children}</div>
  </Glass>
);

// 1 · Standard deviation = side of the average square
const SDX = [2, 4, 4, 4, 5, 5, 7, 9]; // mean 5, squared deviations 9,1,1,1,0,0,4,16 → mean 4 → σ = 2
export const StdDevSquares: React.FC<P> = ({ bg = "horizonClean" }) => {
  const { lin, e } = useBase();
  const U = 64, CX = 960, LY = 662, GB = 572, X = (v: number) => CX + (v - 5) * U;
  const stack = SDX.map((v, i) => SDX.slice(0, i).filter((w) => w === v).length);
  const dotY = (i: number) => LY - 16 - stack[i] * 24;
  const dev = SDX.map((v) => v - 5);
  const close = lin(124, 142, EASE_INOUT), gap = 26 * (1 - close);
  const nz = dev.map((d, i) => [Math.abs(d), i] as const).filter(([a]) => a > 0);
  const tot = nz.reduce((s, [a]) => s + a * U, 0) + gap * (nz.length - 1);
  const gx: Record<number, number> = {}; let acc = CX - tot / 2; nz.forEach(([a, i]) => { gx[i] = acc; acc += a * U + gap; });
  const avg = lin(146, 170, EASE_INOUT), AS = 2 * U, avgSq = lin(158, 172);
  const drop = lin(172, 192, EASE_INOUT), spread = lin(190, 206, EASE_INOUT);
  const BY = LY + 54;
  return (<Wrap bg={bg} prog={0.3}>
    <Header title="What is standard deviation, really?" sub="Eight daily returns around their average" />
    <svg width={1920} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <line x1={X(0.5)} x2={X(0.5) + (X(9.5) - X(0.5)) * lin(2, 26, EASE_INOUT)} y1={LY} y2={LY} stroke="#fff" strokeOpacity={0.5} strokeWidth={2} />
      {Array.from({ length: 9 }, (_, k) => k + 1).map((v) => <g key={v} opacity={e(6 + v)}><line x1={X(v)} x2={X(v)} y1={LY - 6} y2={LY + 6} stroke="#fff" strokeOpacity={0.5} /><text x={X(v)} y={LY + 32} textAnchor="middle" fill={C.text2} fontFamily={display} fontSize={18}>{v}</text></g>)}
      <line x1={X(5)} x2={X(5)} y1={LY + 8} y2={LY + 8 - 110 * lin(24, 44, EASE_INOUT)} stroke="#fff" strokeWidth={2} strokeDasharray="5 6" opacity={1 - 0.6 * lin(84, 100)} />
      {/* deviations (sky) → squares (peach) → average square (mint) */}
      {SDX.map((v, i) => {
        const d = dev[i], a = Math.abs(d); if (!a) return null;
        const seg = lin(50 + i * 3, 74 + i * 3, EASE_INOUT), sq = lin(84 + i * 3, 116 + i * 3, EASE_INOUT);
        const x0 = Math.min(X(v), X(5)), w0 = a * U;
        const segX = d < 0 ? X(v) : X(5) + (w0 - w0 * seg), segW = w0 * seg;
        const size = L01(a * U, AS, avg);
        const gX = L01(gx[i], CX - AS / 2, avg), gY = GB - size;
        const rx = L01(x0, gX, sq), rw = L01(w0, size, sq), rh = L01(2, size, sq), ry = L01(dotY(i) - 1, gY, sq);
        const fillA = (0.22 + 0.1 * sq) * (1 - avg * 0.85);
        return (<g key={i}>
          {sq < 0.01 ? <line x1={segX} x2={segX + segW} y1={dotY(i)} y2={dotY(i)} stroke={SKY} strokeWidth={3} strokeLinecap="round" /> :
            <rect x={rx} y={ry} width={rw} height={rh} rx={3} fill={mix(PEACHR, POSR, avg, fillA)} stroke={mix([159, 201, 214], PEACHR, Math.min(1, sq * 1.6), 1)} strokeOpacity={1 - avg * 0.8} strokeWidth={2} />}
        </g>);
      })}
      {SDX.map((v, i) => <circle key={`d${i}`} cx={X(v)} cy={dotY(i)} r={9 * e(8 + i * 3)} fill="#fff" />)}
      <rect x={CX - AS / 2} y={GB - AS} width={AS} height={AS} rx={3} fill={POS} fillOpacity={0.28 * avgSq} stroke={POS} strokeWidth={2.5} opacity={avgSq} />
      {/* side of the average square drops to the line as ±σ */}
      <g opacity={drop > 0 ? 1 : 0}>
        <line x1={L01(CX - AS / 2, CX, drop) - AS * spread} x2={L01(CX + AS / 2, CX + AS, drop)} y1={L01(GB, BY, drop)} y2={L01(GB, BY, drop)} stroke={POS} strokeWidth={4} strokeLinecap="round" />
        {drop > 0 && [X(3), X(5), X(7)].map((x, k) => <line key={k} x1={x} x2={x} y1={BY - 10} y2={BY + 10} stroke={POS} strokeWidth={2.5} opacity={k === 0 ? spread : drop} />)}
      </g>
    </svg>
    <div style={{ position: "absolute", left: X(5) - 46, top: LY - 160, ...up(e(30) * (1 - lin(80, 92)), 10) }}><Pill size={20}>Mean 5</Pill></div>
    <div style={{ position: "absolute", left: CX - 220, top: 262, width: 440, textAlign: "center", ...up(e(136) * (1 - lin(160, 172)), 10) }}><Pill size={20}>Total area 32 ÷ 8 values = 4</Pill></div>
    <div style={{ position: "absolute", left: CX - AS / 2 - 76, top: GB - AS / 2 - 26, ...NUM, fontSize: 44, color: POS, opacity: e(166) }}>σ</div>
    <div style={{ position: "absolute", left: X(3) - 150, top: BY - 17, width: 132, textAlign: "right", ...T, fontSize: 24, color: C.text2, opacity: lin(198, 214) }}>μ − σ = 3</div>
    <div style={{ position: "absolute", left: X(7) + 18, top: BY - 17, ...T, fontSize: 24, color: C.text2, opacity: lin(198, 214) }}>μ + σ = 7</div>
    <FBox x={120} y={300} o={e(20)} size={44}>
      <Tm o={e(164)} c={POS}>σ = </Tm><Tm o={e(164)} c={POS}>√</Tm><Tm o={e(140)} c={POS}>avg </Tm><Tm o={e(56)} c={SKY}>(x − μ)</Tm><Tm o={e(92)} c={C.peach}>²</Tm>
      <div style={{ ...T, fontSize: 21, color: C.text2, marginTop: 8, letterSpacing: 0 }}>
        <Tm o={e(56)} c={SKY}>distance</Tm><Tm o={e(92)} c={C.text2}>{" → "}</Tm><Tm o={e(92)} c={C.peach}>area</Tm><Tm o={e(140)} c={C.text2}>{" → "}</Tm><Tm o={e(140)} c={POS}>side</Tm>
      </div>
    </FBox>
    <Aha text="Standard deviation is the side of the average square." at={180} y={770} size={46} />
  </Wrap>);
};

// 2 · √n · averaging uncorrelated bets calms the line
const SN = (() => {
  const g = gauss(rng(2024)), K = 64;
  const s = Array.from({ length: 16 }, () => Array.from({ length: K }, g));
  const avg = (n: number) => Array.from({ length: K }, (_, t) => s.slice(0, n).reduce((a, w) => a + w[t], 0) / n);
  return { s, K, a: [avg(1), avg(4), avg(16)] };
})();
export const SqrtN: React.FC<P> = ({ bg = "horizonClean" }) => {
  const { lin, e } = useBase();
  const NS = [1, 4, 16], X0 = [160, 700, 1240], W = 480, TOP = 330, H = 250, MID = TOP + H / 2, SC = 34, ST = [8, 60, 102];
  const pts = (w: number[], x0: number) => w.map((v, t) => [x0 + (t / (SN.K - 1)) * W, MID - Math.max(-3.5, Math.min(3.5, v)) * SC] as const);
  return (<Wrap bg={bg} prog={0.33}>
    <Header title="Why does diversifying calm a portfolio?" sub="Uncorrelated bets with the same risk, averaged together" />
    {NS.map((n, k) => (<React.Fragment key={n}>
      <Glass style={{ position: "absolute", left: X0[k] - 16, top: TOP - 16, width: W + 32, height: H + 32, ...DARKGLASS, opacity: e(ST[k] - 4) }}><span /></Glass>
      <div style={{ position: "absolute", left: X0[k], top: TOP - 70, ...up(e(ST[k]), 10) }}><Pill size={20}>{n === 1 ? "1 bet" : `${n} bets averaged`}</Pill></div>
    </React.Fragment>))}
    <svg width={1920} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs>{NS.map((n, k) => <clipPath key={n} id={`SqrtNClip${k}`}><rect x={X0[k]} y={TOP - 20} width={W * lin(ST[k], ST[k] + 40, EASE_INOUT)} height={H + 40} /></clipPath>)}
        {NS.map((n, k) => <clipPath key={`a${n}`} id={`SqrtNAvg${k}`}><rect x={X0[k]} y={TOP - 20} width={W * lin(ST[k] + (k ? 22 : 0), ST[k] + (k ? 58 : 40), EASE_INOUT)} height={H + 40} /></clipPath>)}</defs>
      {NS.map((n, k) => {
        const band = lin(ST[k] + 44, ST[k] + 70, EASE_INOUT), bh = (2 * SC) / Math.sqrt(n);
        const dim = k ? lin(ST[k] + 40, ST[k] + 64) : 0;
        return (<g key={n}>
          <line x1={X0[k]} x2={X0[k] + W} y1={MID} y2={MID} stroke="#fff" strokeOpacity={0.18} strokeDasharray="4 6" opacity={e(ST[k])} />
          <rect x={X0[k]} width={W} y={MID - bh * band} height={2 * bh * band} fill={SKY} fillOpacity={0.14} />
          <line x1={X0[k]} x2={X0[k] + W} y1={MID - bh * band} y2={MID - bh * band} stroke={SKY} strokeOpacity={0.55 * band} />
          <line x1={X0[k]} x2={X0[k] + W} y1={MID + bh * band} y2={MID + bh * band} stroke={SKY} strokeOpacity={0.55 * band} />
          {k > 0 && <g clipPath={`url(#SqrtNClip${k})`}>{SN.s.slice(0, n).map((w, j) => <path key={j} d={lineD(pts(w, X0[k]))} fill="none" stroke="#fff" strokeWidth={1.2} strokeOpacity={(n > 4 ? 0.22 : 0.4) * (1 - 0.6 * dim)} strokeLinejoin="round" />)}</g>}
          <path clipPath={`url(#SqrtNAvg${k})`} d={lineD(pts(SN.a[k], X0[k]))} fill="none" stroke={C.peach} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />
          {/* risk bar · 1, ½, ¼ */}
          <rect x={X0[k]} y={TOP + H + 40} width={W} height={10} rx={5} fill="#fff" fillOpacity={0.08 * e(ST[k])} />
          <rect x={X0[k]} y={TOP + H + 40} width={(W / Math.sqrt(n)) * band} height={10} rx={5} fill={SKY} />
        </g>);
      })}
    </svg>
    {NS.map((n, k) => <div key={n} style={{ position: "absolute", left: X0[k], top: TOP + H + 62, ...T, fontSize: 22, color: C.text2, opacity: lin(ST[k] + 50, ST[k] + 66) }}>noise <span style={{ ...NUM, fontSize: 30, color: SKY }}>{["1", "½", "¼"][k]}</span></div>)}
    <div style={{ position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", ...NUM, fontSize: 36, letterSpacing: "-0.02em" }}>
      <Tm o={e(150)} c={SKY}>noise</Tm><Tm o={e(150)} c={C.text2}> of the </Tm><Tm o={e(154)} c={C.peach}>average</Tm><Tm o={e(158)}> = σ ÷ √n</Tm>
    </div>
    <Aha text="4× the bets, half the noise." at={180} y={768} />
  </Wrap>);
};

// 3 · Central limit theorem with dice
const CLT = (() => {
  const ns = [1, 2, 5, 30], G = 300, lo = 0.5, hi = 6.5;
  const pmfs = ns.map((n) => { let p = [1]; for (let k = 0; k < n; k++) { const q: number[] = Array(p.length + 5).fill(0); p.forEach((v, i) => { for (let dd = 0; dd < 6; dd++) q[i + dd] += v / 6; }); p = q; } return p; });
  const dens = ns.map((n, j) => Array.from({ length: G }, (_, g) => { const x = lo + ((g + 0.5) * (hi - lo)) / G; const k = Math.round(x * n) - n; return k >= 0 && k < pmfs[j].length ? pmfs[j][k] * n : 0; }));
  return { ns, G, lo, hi, dens };
})();
export const CLTDice: React.FC<P> = ({ bg = "horizonClean" }) => {
  const { f, lin, e } = useBase();
  const X0 = 460, W = 1000, BASE = 690, HS = 300; // px per unit density
  const x = (v: number) => X0 + ((v - CLT.lo) / (CLT.hi - CLT.lo)) * W;
  const s = lin(60, 86, EASE_INOUT) + lin(96, 122, EASE_INOUT) + lin(132, 162, EASE_INOUT);
  const a = Math.min(2, Math.floor(s)), t = s - a, grow = lin(8, 40, EASE_INOUT);
  const hs = CLT.dens[0].map((_, g) => L01(CLT.dens[a][g], CLT.dens[Math.min(3, a + 1)][g], a === 3 ? 0 : t) * HS * grow);
  const cw = W / CLT.G;
  let d = `M${X0},${BASE}`; hs.forEach((h, g) => { d += ` L${(X0 + g * cw).toFixed(1)},${(BASE - h).toFixed(1)} L${(X0 + (g + 1) * cw).toFixed(1)},${(BASE - h).toFixed(1)}`; }); d += ` L${X0 + W},${BASE} Z`;
  const n = f < 62 ? 1 : f < 97 ? 2 : f < 132 ? 5 : 30;
  const sd = Math.sqrt(35 / 12 / 30), bell = Array.from({ length: 121 }, (_, k) => { const v = 2 + (k / 120) * 3; return [x(v), BASE - (Math.exp(-((v - 3.5) ** 2) / (2 * sd * sd)) / (sd * Math.sqrt(2 * Math.PI))) * HS] as const; });
  const dieAt = (i: number) => (i < 1 ? 10 : i < 2 ? 62 : i < 5 ? 97 + (i - 2) * 3 : 132 + (i - 5) * 1.1);
  return (<Wrap bg={bg} prog={0.36}>
    <Header title="Why is everything a bell curve?" sub="Roll n dice, take the average · how often each average shows up" />
    <svg width={1920} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs><clipPath id="CLTDiceBell"><rect x={x(2)} y={200} width={(x(5) - x(2)) * lin(164, 190, EASE_INOUT)} height={600} /></clipPath></defs>
      <line x1={X0} x2={X0 + W * lin(2, 24, EASE_INOUT)} y1={BASE} y2={BASE} stroke="#fff" strokeOpacity={0.45} strokeWidth={2} />
      {[1, 2, 3, 4, 5, 6].map((v) => <text key={v} x={x(v)} y={BASE + 32} textAnchor="middle" fill={C.text2} fontFamily={display} fontSize={20} opacity={e(4 + v)}>{v}</text>)}
      <path d={d} fill={C.peach} fillOpacity={0.24} stroke={C.peach} strokeWidth={2.5} strokeLinejoin="round" />
      <path clipPath="url(#CLTDiceBell)" d={smoothPath(bell)} fill="none" stroke="#fff" strokeWidth={2.5} strokeDasharray="7 7" />
    </svg>
    <div style={{ position: "absolute", left: X0 + W + 20, top: BASE - 12, ...T, fontSize: 20, color: C.text2, opacity: e(10) }}>average roll</div>
    <div style={{ position: "absolute", left: 1440, top: 290, ...up(e(8), 10) }}><Pill size={20}>Average of {n} {n === 1 ? "die" : "dice"}</Pill></div>
    <svg width={340} height={120} style={{ position: "absolute", left: 1440, top: 350, overflow: "visible" }}>
      {Array.from({ length: 30 }, (_, i) => { const p = e(dieAt(i)); if (f < dieAt(i)) return null; const c = i % 10, r = Math.floor(i / 10); return <rect key={i} x={c * 32 + 13 - 13 * p} y={r * 32 + 13 - 13 * p} width={26 * p} height={26 * p} rx={6} fill={SKY} fillOpacity={0.22} stroke={SKY} strokeWidth={1.5} />; })}
    </svg>
    <FBox x={120} y={320} o={e(100)} size={40}>
      <Tm o={e(100)} c={C.peach}>spread</Tm><Tm o={e(108)}> ∝ 1 ÷ √</Tm><Tm o={e(108)} c={SKY}>n</Tm>
      <div style={{ ...T, fontSize: 21, color: C.text2, marginTop: 6, letterSpacing: 0 }}><Tm o={e(112)} c={SKY}>n dice</Tm><Tm o={e(112)} c={C.text2}> · flat → triangle → bell</Tm></div>
    </FBox>
    <Aha text="Average enough randomness and you always get a bell." at={180} y={770} size={46} />
  </Wrap>);
};

// 4 · Random walks spread like √t
const RW = (() => { const g = gauss(rng(4040)); return Array.from({ length: 40 }, () => { let v = 0; return Array.from({ length: 101 }, (_, i) => (i ? (v += g()) : 0)); }); })();
export const RandomWalkSqrtT: React.FC<P> = ({ bg = "horizonClean" }) => {
  const { lin, e } = useBase();
  const OX = 260, OY = 512, DX = 13, S = 8;
  const px = (t: number) => OX + t * DX, py = (v: number) => OY - v * S;
  const env = (sgn: number) => Array.from({ length: 101 }, (_, t) => [px(t), OY - sgn * 2 * S * Math.sqrt(t)] as const);
  const ep = lin(70, 140, EASE_INOUT), dim = lin(80, 120);
  const BR = [[25, 116, "time t · spread 1×"], [100, 150, "time 4t · spread 2×"]] as const;
  return (<Wrap bg={bg} prog={0.4}>
    <Header title="How fast does uncertainty grow?" sub="40 random price paths from the same starting point" />
    <svg width={1920} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs><clipPath id="RandomWalkSqrtTClip"><rect x={OX - 10} y={200} width={DX * 100 * lin(10, 112, EASE_INOUT) + 12} height={640} /></clipPath>
        <clipPath id="RandomWalkSqrtTEnv"><rect x={OX - 10} y={200} width={DX * 100 * ep + 12} height={640} /></clipPath></defs>
      <line x1={OX} x2={OX + 100 * DX * lin(2, 30, EASE_INOUT)} y1={OY} y2={OY} stroke="#fff" strokeOpacity={0.25} strokeDasharray="5 7" />
      <path clipPath="url(#RandomWalkSqrtTEnv)" d={`${lineD(env(1))} ${lineD(env(-1).slice().reverse()).replace("M", "L")} Z`} fill={C.peach} fillOpacity={0.07} />
      <g clipPath="url(#RandomWalkSqrtTClip)">{RW.map((w, i) => <path key={i} d={lineD(w.map((v, t) => [px(t), py(v)] as const))} fill="none" stroke="#fff" strokeWidth={1.3} strokeOpacity={0.4 - 0.18 * dim} strokeLinejoin="round" />)}</g>
      {[1, -1].map((sg) => <path key={sg} d={smoothPath(env(sg))} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ep} fill="none" stroke={C.peach} strokeWidth={3.5} strokeLinecap="round" />)}
      <circle cx={OX} cy={OY} r={9 * e(4)} fill="#fff" />
      {BR.map(([t, at], k) => { const p = lin(at, at + 18, EASE_INOUT), h = 2 * S * Math.sqrt(t); return (<g key={k} opacity={p > 0 ? 1 : 0}>
        <line x1={px(t)} x2={px(t)} y1={OY - h * p} y2={OY + h * p} stroke={SKY} strokeWidth={3} strokeLinecap="round" />
        {[-1, 1].map((sg) => <line key={sg} x1={px(t) - 10} x2={px(t) + 10} y1={OY + sg * h * p} y2={OY + sg * h * p} stroke={SKY} strokeWidth={3} strokeLinecap="round" />)}
      </g>); })}
    </svg>
    <div style={{ position: "absolute", left: px(25) - 100, top: OY - 2 * S * 5 - 70, ...up(e(124), 10) }}><Pill size={19}>{BR[0][2]}</Pill></div>
    <div style={{ position: "absolute", left: px(100) + 22, top: OY - 18, ...up(e(160), 10) }}><Pill size={19}>{BR[1][2]}</Pill></div>
    <FBox x={120} y={262} o={e(64)} size={40}>
      <Tm o={e(120)} c={SKY}>spread</Tm><Tm o={e(130)}> = σ × </Tm><Tm o={e(76)} c={C.peach}>√t</Tm>
    </FBox>
    <Aha text="Uncertainty grows with the square root of time." at={180} y={770} size={48} />
  </Wrap>);
};

// 5 · Regression to the mean · year 1 → year 2
const RTM = (() => { const g = gauss(rng(14)); const y1 = Array.from({ length: 20 }, (_, i) => 6 + (12 * (i - 9.5)) / 5.5); const y2 = y1.map((v) => 6 + 0.3 * (v - 6) + 7 * g()); return { y1, y2 }; })();
export const RegressionToMean: React.FC<P> = ({ bg = "horizonClean" }) => {
  const { lin, e } = useBase();
  const XA = 720, XB = 1240, Y = (v: number) => 505 - (v - 6) * 8, TOP5 = [15, 16, 17, 18, 19];
  const hi = lin(62, 84, EASE_INOUT);
  const a1 = TOP5.reduce((s, i) => s + RTM.y1[i], 0) / 5, a2 = TOP5.reduce((s, i) => s + RTM.y2[i], 0) / 5;
  const mk = lin(150, 168, EASE_INOUT);
  return (<Wrap bg={bg} prog={0.45}>
    <Header title="Do last year's winners keep winning?" sub="20 funds · return in two consecutive years" />
    {([[XA, "Year 1", 4], [XB, "Year 2", 86]] as const).map(([x, k, dl]) => <div key={k} style={{ position: "absolute", left: x - 50, top: 262, width: 100, display: "flex", justifyContent: "center", ...up(e(dl), 10) }}><Pill size={20}>{k}</Pill></div>)}
    <svg width={1920} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {[XA, XB].map((x, k) => <line key={x} x1={x} x2={x} y1={Y(32)} y2={Y(32) + (Y(-20) - Y(32)) * lin(k ? 86 : 4, k ? 110 : 30, EASE_INOUT)} stroke="#fff" strokeOpacity={0.22} strokeWidth={2} />)}
      <line x1={XA - 90} x2={XA - 90 + (XB - XA + 180) * lin(20, 50, EASE_INOUT)} y1={Y(6)} y2={Y(6)} stroke="#fff" strokeOpacity={0.55} strokeDasharray="6 8" />
      <text x={XA - 110} y={Y(6) + 7} textAnchor="end" fill={C.text2} fontFamily={display} fontSize={21} opacity={e(36)}>Average fund</text>
      {RTM.y1.map((v1, i) => {
        const top = TOP5.includes(i), v2 = RTM.y2[i], jx = i % 2 ? 9 : -9;
        const ln = lin(90 + (i % 10) * 2.4, 128 + (i % 10) * 2.4, EASE_INOUT);
        const col = top ? mix([255, 255, 255], PEACHR, hi, 1) : "#fff";
        const op = top ? 1 : 1 - 0.55 * hi;
        return (<g key={i}>
          <line x1={XA} y1={Y(v1)} x2={L01(XA, XB + jx, ln)} y2={L01(Y(v1), Y(v2), ln)} stroke={col} strokeWidth={top ? 2.5 : 1.2} strokeOpacity={top ? 0.9 : 0.25} />
          <circle cx={XA} cy={Y(v1)} r={7 * e(6 + i * 1.2)} fill={col} opacity={op} />
          <circle cx={XB + jx} cy={Y(v2)} r={7 * (ln > 0.97 ? 1 : 0) * e(128 + (i % 10) * 2.4)} fill={col} opacity={op} />
        </g>);
      })}
      <path d={`M${XA - 28},${Y(RTM.y1[15]) + 12} L${XA - 36},${Y(RTM.y1[15]) + 12} L${XA - 36},${Y(RTM.y1[19]) - 12} L${XA - 28},${Y(RTM.y1[19]) - 12}`} fill="none" stroke={C.peach} strokeWidth={2.5} opacity={hi} />
      {/* average of the top 5, both years */}
      <g opacity={mk}>
        <line x1={XA + 16} x2={XA + 44} y1={Y(a1)} y2={Y(a1)} stroke={C.peach} strokeWidth={4} strokeLinecap="round" />
        <line x1={XB + 22} x2={XB + 50} y1={Y(a2)} y2={Y(a2)} stroke={C.peach} strokeWidth={4} strokeLinecap="round" />
        <path d={`M${XA + 52},${Y(a1)} C${(XA + XB) / 2},${Y(a1)} ${(XA + XB) / 2},${Y(a2)} ${XB + 14},${Y(a2)}`} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - mk} fill="none" stroke={SKY} strokeWidth={2.5} />
      </g>
    </svg>
    <div style={{ position: "absolute", left: XA - 186, top: Y(RTM.y1[17]) - 18, ...up(e(74), 10) }}><Pill size={19}>Top 5</Pill></div>
    <div style={{ position: "absolute", left: XB + 66, top: Y(a2) - 20, ...up(e(162), 10) }}><Pill size={19}>Top 5 · +{a1.toFixed(0)}% → +{a2.toFixed(0)}%</Pill></div>
    <FBox x={1370} y={300} o={e(40)} size={32}>
      <div><Tm o={e(44)} c={C.text2}>year 1 = skill + </Tm><Tm o={e(70)} c={C.peach}>luck</Tm></div>
      <div><Tm o={e(100)} c={C.text2}>year 2 = skill + </Tm><Tm o={e(150)} c={SKY}>new luck</Tm></div>
    </FBox>
    <Aha text="Last year's winners are usually next year's average." at={180} y={770} size={48} />
  </Wrap>);
};

// 6 · Expected value = balance point
const EVO = [[-100, 0.4, NEG, "−$100"], [50, 0.4, POS, "+$50"], [400, 0.2, POS, "+$400"]] as const; // EV = −40 + 20 + 80 = +60
export const EVSeesaw: React.FC<P> = ({ bg = "horizonClean" }) => {
  const { lin, e } = useBase();
  const BY = 600, X = (v: number) => 660 + v * 2, EV = 60;
  const land = EVO.map((_, i) => lin(52 + i * 16, 72 + i * 16, EASE_INOUT));
  const F = EV * lin(124, 164, EASE_INOUT), xF = X(F);
  const torque = EVO.reduce((s, [v, p], i) => s + land[i] * p * (v - F), 0);
  const ang = Math.max(-5.5, Math.min(5.5, (torque / 60) * 5));
  const wl = EVO.map(([v, p, c], i) => ({ r: 100 * Math.sqrt(p), x: X(v), c, i }));
  return (<Wrap bg={bg} prog={0.5}>
    <Header title="What is a bet worth on average?" sub="Each outcome is a weight at its payoff · bigger weight = more likely" />
    <svg width={1920} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <line x1={300} x2={300 + 1320 * lin(2, 26, EASE_INOUT)} y1={BY + 84} y2={BY + 84} stroke="#fff" strokeOpacity={0.25} strokeWidth={2} />
      <g transform={`rotate(${ang.toFixed(3)} ${xF} ${BY})`}>
        <line x1={X(-150)} x2={X(-150) + (X(450) - X(-150)) * lin(6, 32, EASE_INOUT)} y1={BY} y2={BY} stroke="#fff" strokeWidth={5} strokeLinecap="round" />
        {Array.from({ length: 13 }, (_, k) => -150 + k * 50).map((v) => <line key={v} x1={X(v)} x2={X(v)} y1={BY + 6} y2={BY + (v % 100 === 0 ? 18 : 12)} stroke="#fff" strokeOpacity={0.4} opacity={e(14)} />)}
        <text x={X(0)} y={BY + 40} textAnchor="middle" fill={C.text2} fontFamily={display} fontSize={18} opacity={e(18) * (1 - lin(124, 140))}>$0</text>
        {wl.map(({ r, x, c, i }) => { const p = land[i], cy = BY - r - 4 - (1 - p) * 220; return (<g key={i} opacity={Math.min(1, p * 3)}>
          <circle cx={x} cy={cy} r={r} fill={c} fillOpacity={0.22} stroke={c} strokeWidth={2.5} />
          <text x={x} y={cy + 9} textAnchor="middle" fill="#fff" fontFamily={display} fontWeight={300} fontSize={26} style={tabular}>{Math.round(EVO[i][1] * 100)}%</text>
          <text x={x} y={cy - r - 16} textAnchor="middle" fill="#fff" fontFamily={display} fontWeight={300} fontSize={30} letterSpacing="-0.02em" style={tabular}>{EVO[i][3]}</text>
        </g>); })}
      </g>
      <path d={`M${xF},${BY + 4} L${xF - 34},${BY + 84} L${xF + 34},${BY + 84} Z`} fill={C.peach} opacity={e(10)} />
    </svg>
    <div style={{ position: "absolute", left: xF - 110, top: BY + 100, width: 220, display: "flex", justifyContent: "center", ...up(e(150), 10) }}><Pill size={20}>Balance point · +${Math.round(F)}</Pill></div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 286, textAlign: "center", ...NUM, fontSize: 38, letterSpacing: "-0.02em" }}>
      <Tm o={e(112)} c={C.peach}>EV</Tm><Tm o={e(112)}> = </Tm><Tm o={e(60)} c={NEG}>0.4 × (−$100)</Tm><Tm o={e(76)}> + </Tm><Tm o={e(76)} c={POS}>0.4 × $50</Tm><Tm o={e(92)}> + </Tm><Tm o={e(92)} c={POS}>0.2 × $400</Tm><Tm o={e(160)}> = </Tm><Tm o={e(160)} c={C.peach}>+$60</Tm>
    </div>
    <Aha text="Expected value is where all the outcomes balance." at={180} y={770} size={48} />
  </Wrap>);
};

// 7 · Bayes as areas · rare event, good signal, still mostly wrong
export const BayesAreas: React.FC<P> = ({ bg = "horizonClean" }) => {
  const { lin, e } = useBase();
  const L = 300, TOP = 290, S = 440, PR = 0.1, TPR = 0.8, FPR = 0.2;
  const RW = S * PR, TPH = S * TPR, FPH = S * FPR;
  const sq = lin(4, 30, EASE_INOUT), strip = lin(30, 54, EASE_INOUT), sig1 = lin(64, 88, EASE_INOUT), sig2 = lin(74, 98, EASE_INOUT);
  const post = (PR * TPR) / (PR * TPR + (1 - PR) * FPR); // 0.3077
  const RH = 150, RX = 1110, RY = 450;
  const A1 = RW * TPH, A2 = (S - RW) * FPH, W1 = A1 / RH, W2 = A2 / RH;
  const mv = (a: number) => lin(a, a + 36, EASE_INOUT);
  const m1 = mv(110), m2 = mv(118);
  const box = (m: number, x0: number, y0: number, w0: number, h0: number, x1: number, y1: number) => { const h = L01(h0, RH, m), w = (w0 * h0) / h; return { x: L01(x0, x1, m), y: L01(y0, y1, m), w, h }; };
  const b1 = box(m1, L, TOP, RW, TPH, RX, RY), b2 = box(m2, L + RW, TOP, S - RW, FPH, RX + W1 + 4 * (1 - m2), RY);
  const res = lin(150, 170);
  return (<Wrap bg={bg} prog={0.55}>
    <Header title="The signal fired. Is it really a trend?" sub="The square is every market day · area = share of days" />
    <svg width={1920} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <rect x={L} y={TOP} width={S} height={S} rx={4} fill="#fff" fillOpacity={0.06 * sq} stroke="#fff" strokeOpacity={0.5 * sq} strokeWidth={1.5} />
      <rect x={L} y={TOP} width={RW} height={S * strip} fill={SKY} fillOpacity={0.3} />
      <line x1={L + RW} x2={L + RW} y1={TOP} y2={TOP + S * strip} stroke={SKY} strokeWidth={2} />
      {/* ghosts of the signal regions stay behind as dashed outlines */}
      <rect x={L} y={TOP} width={RW} height={TPH * sig1} fill={POS} fillOpacity={0.2 * lin(110, 130)} stroke={POS} strokeDasharray="4 5" strokeOpacity={0.8 * sig1} />
      <rect x={L + RW} y={TOP} width={(S - RW)} height={FPH * sig2} fill={NEG} fillOpacity={0.16 * lin(118, 138)} stroke={NEG} strokeDasharray="4 5" strokeOpacity={0.8 * sig2} />
      <rect x={b1.x} y={b1.y} width={b1.w} height={b1.h * sig1} rx={3} fill={POS} fillOpacity={0.75} />
      <rect x={b2.x} y={b2.y} width={b2.w} height={b2.h * sig2} rx={3} fill={NEG} fillOpacity={0.75} />
      <path d={`M${RX},${RY + RH + 18} L${RX},${RY + RH + 28} L${RX + W1 + W2},${RY + RH + 28} L${RX + W1 + W2},${RY + RH + 18}`} fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={2} opacity={res} />
    </svg>
    <div style={{ position: "absolute", left: L - 10, top: TOP - 52, ...up(e(40), 10) }}><Pill size={19}>Trending · 10% of days</Pill></div>
    <div style={{ position: "absolute", left: L + RW + 60, top: TOP + FPH + 120, ...T, fontSize: 24, color: C.text2, opacity: e(20) * (1 - 0.4 * sig1) }}>Quiet days · 90%</div>
    <div style={{ position: "absolute", left: L + S + 24, top: 640, ...T, fontSize: 22, color: C.text2, ...up(e(96), 8) }}><span style={{ display: "inline-block", width: 12, height: 12, borderRadius: 6, background: NEG, marginRight: 10 }} />False alarms · 18%</div>
    <div style={{ position: "absolute", left: L + S + 24, top: 682, ...T, fontSize: 22, color: C.text2, ...up(e(90), 8) }}><span style={{ display: "inline-block", width: 12, height: 12, borderRadius: 6, background: POS, marginRight: 10 }} />Real alarms · 8%</div>
    <div style={{ position: "absolute", left: b1.x, top: b1.y - 46, width: b1.w, textAlign: "center", ...NUM, fontSize: 34, opacity: lin(140, 152) }}>8</div>
    <div style={{ position: "absolute", left: b2.x, top: b2.y - 46, width: b2.w, textAlign: "center", ...NUM, fontSize: 34, opacity: lin(146, 158) }}>18</div>
    <div style={{ position: "absolute", left: RX, top: RY + RH + 44, display: "flex", alignItems: "baseline", gap: 18, ...up(res, 12) }}>
      <span style={{ ...NUM, fontSize: 72, color: POS }}>{Math.round(post * 100 * lin(150, 172))}%</span><span style={{ ...T, fontSize: 24, color: C.text2 }}>of alarms are real trends</span>
    </div>
    <FBox x={RX} y={286} o={e(104)} size={34}>
      <Tm o={e(104)}>chance it's real = </Tm><Tm o={e(112)} c={POS}>8</Tm><Tm o={e(112)}> ÷ (</Tm><Tm o={e(112)} c={POS}>8</Tm><Tm o={e(120)}> + </Tm><Tm o={e(120)} c={NEG}>18</Tm><Tm o={e(112)}>)</Tm>
    </FBox>
    <Aha text="A good signal on a rare event is still mostly wrong." at={180} y={770} size={48} />
  </Wrap>);
};

// 8 · Pascal's triangle → bell curve
const PASCAL = (() => { const rows: number[][] = [[1]]; for (let r = 1; r <= 10; r++) rows.push(Array.from({ length: r + 1 }, (_, j) => (rows[r - 1][j - 1] ?? 0) + (rows[r - 1][j] ?? 0))); return rows; })();
export const PascalBinomial: React.FC<P> = ({ bg = "horizonClean" }) => {
  const { f, lin, e } = useBase();
  const CX = 960, Y0 = 282, DY = 36, DX = 64, BASE = 680, BH = 380;
  const px = (r: number, j: number) => CX + (j - r / 2) * DX, py = (r: number) => Y0 + r * DY;
  const rt = (r: number) => 6 + r * 10;
  const bars = lin(124, 160, EASE_INOUT), fade = lin(120, 140);
  const bell = Array.from({ length: 111 }, (_, k) => { const v = -0.5 + k * 0.1; return [CX + (v - 5) * DX, BASE - ((1024 * Math.exp(-((v - 5) ** 2) / 5)) / Math.sqrt(5 * Math.PI) / 252) * BH] as const; });
  return (<Wrap bg={bg} prog={0.6}>
    <Header title="Where does the bell curve come from?" sub="Pascal's triangle · row 10 counts the ways 10 coin flips can land" />
    <svg width={1920} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs><clipPath id="PascalBinomialBell"><rect x={CX - 5.6 * DX} y={200} width={11.2 * DX * lin(160, 186, EASE_INOUT)} height={600} /></clipPath></defs>
      {PASCAL.map((row, r) => r === 0 ? null : row.map((_, j) => {
        const fresh = 1 - lin(rt(r) + 4, rt(r) + 16), p = lin(rt(r) - 4, rt(r) + 4);
        return [j - 1, j].filter((pj) => pj >= 0 && pj < r).map((pj) => <line key={`${r}-${j}-${pj}`} x1={px(r - 1, pj) + (px(r, j) - px(r - 1, pj)) * 0.3} y1={py(r - 1) + 9} x2={px(r - 1, pj) + (px(r, j) - px(r - 1, pj)) * (0.3 + 0.4 * p)} y2={py(r - 1) + 9 + (DY - 16) * p} stroke={SKY} strokeWidth={1.6} strokeOpacity={(0.3 + 0.6 * fresh) * (1 - 0.85 * fade)} />);
      }))}
      {PASCAL[10].map((v, k) => { const h = (v / 252) * BH * bars; return <rect key={k} x={px(10, k) - 22} y={BASE - h} width={44} height={h} rx={4} fill={C.peach} fillOpacity={0.5} stroke={C.peach} strokeWidth={1.5} strokeOpacity={bars > 0 ? 1 : 0} />; })}
      <line x1={px(10, 0) - 30} x2={px(10, 10) + 30} y1={BASE} y2={BASE} stroke="#fff" strokeOpacity={0.4 * bars} strokeWidth={2} />
      <path clipPath="url(#PascalBinomialBell)" d={smoothPath(bell)} fill="none" stroke="#fff" strokeWidth={2.5} strokeDasharray="7 7" />
    </svg>
    {PASCAL.map((row, r) => row.map((v, j) => {
      const p = e(rt(r) + Math.abs(j - r / 2) * 0.6), bottom = r === 10;
      const o = bottom ? p : p * (1 - 0.88 * fade);
      const y = bottom ? L01(py(r), BASE + 12, bars) : py(r);
      return <div key={`${r}-${j}`} style={{ position: "absolute", left: px(r, j) - 30, top: y - 14, width: 60, textAlign: "center", ...NUM, fontSize: bottom ? 24 : 22, color: bottom ? mix([255, 255, 255], PEACHR, lin(100, 118), 1) : "#fff", opacity: f < rt(r) - 6 ? 0 : o, transform: `scale(${0.7 + 0.3 * p})` }}>{v}</div>;
    }))}
    <div style={{ position: "absolute", left: px(10, 0) - 150, top: BASE - 2, ...T, fontSize: 20, color: C.text2, opacity: lin(150, 166) }}>0 heads</div>
    <div style={{ position: "absolute", left: px(10, 10) + 40, top: BASE - 2, ...T, fontSize: 20, color: C.text2, opacity: lin(150, 166) }}>10 heads</div>
    <FBox x={1320} y={300} o={e(24)} size={28} w={420}>
      <div><Tm o={e(24)}>each number = </Tm><Tm o={e(30)} c={SKY}>the two above</Tm></div>
      <div style={{ marginTop: 4 }}><Tm o={e(110)} c={C.peach}>row 10</Tm><Tm o={e(114)}> = ways to get k heads</Tm></div>
    </FBox>
    <Aha text="Count how coins can land, and a bell curve appears." at={180} y={770} size={48} />
  </Wrap>);
};

// 9 · Monte Carlo π · random points, counted
const MC = (() => {
  const r = rng(31415), N = 400, IN = 314, inside = (p: number[]) => p[0] * p[0] + p[1] * p[1] <= 1;
  const pts = Array.from({ length: N }, () => [r(), r()]);
  const r2 = rng(2718); let c = pts.filter(inside).length;
  while (c !== IN) { const i = 40 + Math.floor(r2() * (N - 40)); const want = c < IN; if (inside(pts[i]) !== want) { let q = [r2(), r2()]; while (inside(q) !== want) q = [r2(), r2()]; pts[i] = q; c += want ? 1 : -1; } }
  const run: number[] = []; let k = 0; pts.forEach((p, i) => { if (inside(p)) k++; run.push((4 * k) / (i + 1)); });
  const t = pts.map((_, i) => 18 + 150 * Math.sqrt(i / N));
  return { pts, N, run, t, inside: pts.map(inside) };
})();
export const MonteCarloPi: React.FC<P> = ({ bg = "horizonClean" }) => {
  const { f, lin, e } = useBase();
  const L = 300, TOP = 288, S = 440, GX = 960, GY = 560, GW = 760, GH = 150;
  const shown = MC.t.filter((t) => f >= t).length, est = shown ? MC.run[shown - 1] : 0, ins = MC.inside.slice(0, shown).filter(Boolean).length;
  const gy = (v: number) => GY + GH / 2 - ((Math.max(2.4, Math.min(4, v)) - Math.PI) / 0.8) * (GH / 2);
  const gpts = MC.run.slice(0, Math.max(1, shown)).map((v, i) => [GX + (i / (MC.N - 1)) * GW, gy(v)] as const);
  return (<Wrap bg={bg} prog={0.65}>
    <Header title="Can random dots find π?" sub="Throw points at a square · count the ones inside the quarter circle" />
    <svg width={1920} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <rect x={L} y={TOP} width={S} height={S} fill="#fff" fillOpacity={0.04 * e(2)} stroke="#fff" strokeOpacity={0.45 * e(2)} strokeWidth={1.5} />
      <path d={`M${L},${TOP} A${S},${S} 0 0 1 ${L + S},${TOP + S}`} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - lin(6, 30, EASE_INOUT)} fill="none" stroke={C.peach} strokeWidth={2.5} />
      {MC.pts.map((p, i) => { if (f < MC.t[i]) return null; const pop = interpolate(f, [MC.t[i], MC.t[i] + 7], [0, 1], { ...clamp, easing: EASE }); const inn = MC.inside[i];
        return <circle key={i} cx={L + p[0] * S} cy={TOP + S - p[1] * S} r={(inn ? 5 : 4.5) * (0.3 + 0.7 * pop) + 3 * (1 - pop) * pop} fill={inn ? C.peach : "#fff"} opacity={(inn ? 0.95 : 0.3) * Math.min(1, pop * 2)} />; })}
      <line x1={GX} x2={GX + GW * lin(20, 44, EASE_INOUT)} y1={gy(Math.PI)} y2={gy(Math.PI)} stroke={SKY} strokeWidth={2} strokeDasharray="6 7" />
      <path d={lineD(gpts)} fill="none" stroke="#fff" strokeWidth={2.5} strokeLinejoin="round" opacity={shown > 1 ? 1 : 0} />
      {shown > 0 && <circle cx={gpts[gpts.length - 1][0]} cy={gpts[gpts.length - 1][1]} r={6} fill="#fff" />}
    </svg>
    <div style={{ position: "absolute", left: GX + GW + 14, top: gy(Math.PI) - 14, ...T, fontSize: 22, color: C.text2, opacity: e(30) }}>π</div>
    <div style={{ position: "absolute", left: GX, top: 288, ...NUM, fontSize: 36, letterSpacing: "-0.02em", opacity: e(16) }}>
      <Tm o={e(16)} c={SKY}>π</Tm><Tm o={e(16)}> ≈ 4 × </Tm><Tm o={e(22)} c={C.peach}>inside</Tm><Tm o={e(28)}> ÷ total</Tm>
    </div>
    <div style={{ position: "absolute", left: GX, top: 350, display: "flex", alignItems: "baseline", gap: 26, opacity: e(20) }}>
      <span style={{ ...NUM, fontSize: 120, lineHeight: 1 }}>{est.toFixed(2)}</span>
      <span style={{ ...T, fontSize: 24, color: C.text2, ...tabular }}><span style={{ color: C.peach }}>{ins}</span> inside · {shown} total</span>
    </div>
    <div style={{ position: "absolute", left: GX + GW - 240, top: GY - 52, width: 240, display: "flex", justifyContent: "flex-end", ...up(e(172), 10) }}><Pill size={20}>400 points · 3.14</Pill></div>
    <Aha text="Randomness, counted carefully, computes certainty." at={182} y={770} size={48} />
  </Wrap>);
};
