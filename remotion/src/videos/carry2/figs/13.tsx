// carry2 · 13_close — native figures: the four promises delivered, follow, and the two paths:
// OpenHedge Lab = you build and code it yourself;  OpenHedge.xyz = plug and play, set and forget, nothing to code. No referral code anywhere.
import React from "react";
import { Img, staticFile } from "remotion";
import { C, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, rng, EIO, GOLD, TEAL, LILAC } from "../../gpt2/hooks";
import { Svg, Big, Lb, Pill } from "../../gpt2/figs/A12";
import { Logo } from "../../gpt2/media";
import { Sphere } from "../../gpt2/figs/A13";
import { SRC } from "../data";
import { Coin } from "./01";
import { PlugSocket, Clock8, Strike } from "./05";
import { W } from "./11";

type Pt = readonly [number, number];

/** OpenHedge mark (icon only, white) centred at (x, y). */
export const OHIcon: React.FC<{ x: number; y: number; h?: number; o?: number }> = ({ x, y, h = 90, o = 1 }) =>
  <Img src={staticFile("gpt3/logos/openhedge.svg")} style={{ position: "absolute", left: x - h / 2, top: y - h / 2, width: h, height: h, opacity: o, filter: "brightness(0) invert(1) drop-shadow(0 4px 18px rgba(0,0,0,0.35))" }} />;

// ═════════ d1 · the machine: long +1 and short −1 as tip-to-tail vectors closing to zero; then the 8-hour bill.
export const MachineVec: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const A: Pt = [330, 720], B: Pt = [900, 260]; const nx = 18 * 0.63, ny = 18 * 0.78;
  const l = rp(t, 0.05, 0.6, EIO), s = rp(t, b[0], 0.6, EIO), d = rp(t, b[1], 0.5), bill = rp(t, b[2] - 0.1, 0.5);
  const arrow = (P: Pt, Q: Pt, u: number, col: string) => { const x = lerp(P[0], Q[0], u), y = lerp(P[1], Q[1], u); const a = Math.atan2(Q[1] - P[1], Q[0] - P[0]);
    return u > 0.01 && <g><line x1={P[0]} y1={P[1]} x2={x} y2={y} stroke={col} strokeWidth={8} strokeLinecap="round" />
      <path d={`M${x},${y} L${x - 30 * Math.cos(a - 0.4)},${y - 30 * Math.sin(a - 0.4)} M${x},${y} L${x - 30 * Math.cos(a + 0.4)},${y - 30 * Math.sin(a + 0.4)}`} stroke={col} strokeWidth={8} strokeLinecap="round" /></g>; };
  return <Svg>
    {arrow(A, B, l, POS)}
    {arrow([B[0] + nx, B[1] + ny], [A[0] + nx, A[1] + ny], s, NEG)}
    <g opacity={l}><Pill x={520} y={380} s="long coins  +1" bg={POS} size={28} /></g>
    <g opacity={s}><Pill x={780} y={640} s="short perp  −1" bg={NEG} size={28} /></g>
    {d > 0 && <g opacity={d}><circle cx={A[0]} cy={A[1]} r={16 + 50 * (1 - d)} fill="none" stroke="#fff" strokeWidth={3} /><Big x={600} y={870} s="Δ = 0" size={90} c="#fff" /></g>}
    <g opacity={bill}><Clock8 t={t} x={1450} y={430} r={190} speed={0.9} col={GOLD} /><Pill x={1450} y={690} s="collect the bill" bg={GOLD} size={30} /></g>
  </Svg>;
};

// ═════════ d2 · the receipts: $1 → $1.875 · worst drawdown −1.2 % · two of six full years lost to cash.
export const Receipts: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const e0 = rp(t, 0.05, 0.5), e1 = rp(t, b[1] - 0.2, 0.5), e2 = rp(t, b[2] - 0.2, 0.5); const grown = t > b[0];
  const yrs = SRC.tbills.slice(0, 6);
  return <Svg>
    <g opacity={e0}><Coin x={420} y={430} r={grown ? 150 : 110} t={t} s={grown ? `$${SRC.final}` : "$1.00"} size={grown ? 56 : 46} glow={rp(t, b[0], 0.6)} />
      <Lb x={420} y={680} s="$1 → $1.875" size={34} c="#fff" /></g>
    <g opacity={e1}>
      <line x1={960} x2={960} y1={230} y2={650} stroke={W(0.4)} strokeWidth={2} />
      {[0, -0.5, -1, -1.5, -2].map((v) => <g key={v}><line x1={945} x2={975} y1={250 - v * 190} y2={250 - v * 190} stroke={W(0.5)} /><Lb x={930} y={258 - v * 190} s={`${v}%`.replace("-", "−")} a="end" size={20} c={W(0.5)} /></g>)}
      <line x1={960} x2={960} y1={250} y2={250 - SRC.maxDD * 190 * rp(t, b[1], 0.6, EIO)} stroke={C.peach} strokeWidth={4} />
      <path d={`M960,${250 - SRC.maxDD * 190 * rp(t, b[1], 0.6, EIO)} l-18,-28 l36,0 Z`} fill={C.peach} />
      <Big x={1010} y={250 - SRC.maxDD * 190 + 20} s={`${SRC.maxDD}%`.replace("-", "−")} size={64} c={C.peach} a="start" o={rp(t, b[1] + 0.3)} />
      <Lb x={960} y={720} s="worst drawdown" size={28} c="#fff" /></g>
    <g opacity={e2}>{yrs.map(([y, tr, tb], i) => { const lost = tr < tb; const x = 1380 + (i % 3) * 120, yy = 340 + Math.floor(i / 3) * 150; const f = rp(t, b[2] + 0.1 * i, 0.4);
      return <g key={y}><circle cx={x} cy={yy} r={44} fill={lost ? NEG : POS} fillOpacity={lost ? 0.25 + 0.6 * f : 0.25} stroke={lost ? NEG : POS} strokeWidth={3} />
        <Lb x={x} y={yy + 9} s={y} size={22} c="#fff" /></g>; })}
      <Big x={1500} y={640} s="2" size={110} c={NEG} o={rp(t, b[2] + 0.4)} /><Lb x={1500} y={720} s="lost to cash" size={28} c="#fff" /></g>
  </Svg>;
};

// ═════════ follow · built (a geodesic sphere assembles), broken (it splits), honestly measured (a caliper closes on it).
export const BuiltBroken: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 460, R = 230; const bu = rp(t, 0.05, Math.max(0.6, b[0]), EIO); const br = rp(t, b[1], 0.6, EIO) * (1 - rp(t, b[2] - 0.3, 0.6, EIO)); const ms = rp(t, b[2], 0.8, EIO);
  const g = bu < 0.33 ? 0 : bu < 0.66 ? 1 : 2; const yaw = t * 0.5;
  return <Svg>
    <defs><clipPath id="bb13-l"><rect x={0} y={0} width={cx} height={1080} /></clipPath><clipPath id="bb13-r"><rect x={cx} y={0} width={960} height={1080} /></clipPath></defs>
    <g clipPath="url(#bb13-l)" transform={`translate(${-80 * br},${30 * br}) rotate(${-8 * br} ${cx} ${cy})`}><Sphere cx={cx} cy={cy} r={R * (0.6 + 0.4 * bu)} g={g} yaw={yaw} col={br > 0.1 ? NEG : C.peach} o={bu} /></g>
    <g clipPath="url(#bb13-r)" transform={`translate(${80 * br},${-30 * br}) rotate(${8 * br} ${cx} ${cy})`}><Sphere cx={cx} cy={cy} r={R * (0.6 + 0.4 * bu)} g={g} yaw={yaw} col={br > 0.1 ? NEG : C.peach} o={bu} /></g>
    {br > 0.05 && <path d={`M${cx},${cy - R - 20} l-14,60 l22,40 l-18,60 l20,50 l-14,60 l10,60 l-8,50`} fill="none" stroke={NEG} strokeWidth={4} opacity={br} />}
    <g opacity={ms}>
      <line x1={cx - R - 40} x2={cx + R + 40} y1={cy + R + 70} y2={cy + R + 70} stroke="#fff" strokeWidth={3} />
      {Array.from({ length: 23 }, (_, k) => { const x = cx - R - 40 + k * ((2 * R + 80) / 22); return <line key={k} x1={x} x2={x} y1={cy + R + 70} y2={cy + R + (k % 5 ? 58 : 48)} stroke="#fff" strokeWidth={1.5} />; })}
      <line x1={lerp(cx - R - 160, cx - R, ms)} x2={lerp(cx - R - 160, cx - R, ms)} y1={cy - R - 40} y2={cy + R + 70} stroke={TEAL} strokeWidth={5} />
      <line x1={lerp(cx + R + 160, cx + R, ms)} x2={lerp(cx + R + 160, cx + R, ms)} y1={cy - R - 40} y2={cy + R + 70} stroke={TEAL} strokeWidth={5} />
    </g>
    <Pill x={420} y={200} s="built" bg={C.peach} size={30} o={rp(t, b[0])} /><Pill x={420} y={280} s="broken" bg={NEG} size={30} o={rp(t, b[1])} /><Pill x={420} y={360} s="measured" bg={TEAL} size={30} o={rp(t, b[2])} />
  </Svg>;
};

// ═════════ follow for more · a follower graph grows by preferential attachment around the "+" node.
const FNET = (() => { const q = rng(23); const deg = [6]; const out: { p: Pt; to: number }[] = [{ p: [960, 460], to: -1 }];
  for (let i = 1; i < 70; i++) { const a = i * 2.39996, r = 150 + 30 * Math.sqrt(i) * 4.2; const p: Pt = [960 + Math.cos(a) * r * 1.25, 460 + Math.sin(a) * r * 0.7];
    const tot = deg.reduce((x, y) => x + y, 0); let z = q() * tot, j = 0; while (j < deg.length - 1 && (z -= deg[j]) > 0) j++; deg[j]++; deg.push(1); out.push({ p, to: j }); } return out; })();
export const FollowNet: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const n = Math.round(lerp(1, FNET.length, rp(t, 0.1, 2.4, (x) => x))); const plus = rp(t, 0.05, 0.5, EIO);
  return <Svg>
    {FNET.slice(1, n).map((v, i) => { const [x, y] = v.p; const [x2, y2] = FNET[v.to].p; if (y < 60 || y > 880 || x < 80 || x > 1840) return null; return <line key={i} x1={x} y1={y} x2={x2} y2={y2} stroke={W(0.18)} />; })}
    {FNET.slice(1, n).map((v, i) => { const [x, y] = v.p; if (y < 60 || y > 880 || x < 80 || x > 1840) return null; return <circle key={i} cx={x} cy={y} r={7} fill={i % 2 ? C.peach : "#fff"} opacity={0.8} />; })}
    <circle cx={960} cy={460} r={110} fill="rgba(4,9,13,0.6)" stroke={C.peach} strokeWidth={5} pathLength={1} strokeDasharray={`${plus} 1`} transform="rotate(-90 960 460)" />
    <path d={`M${960 - 50 * plus},460 L${960 + 50 * plus},460 M960,${460 - 50 * plus} L960,${460 + 50 * plus}`} stroke="#fff" strokeWidth={12} strokeLinecap="round" />
    <Pill x={960} y={630} s="follow" bg={C.peach} size={34} o={plus} />
    <Pill x={560} y={200} s="quant finance" size={30} o={rp(t, b[0])} /><Pill x={1360} y={200} s="model training" size={30} o={rp(t, b[1])} />
  </Svg>;
};

// ═════════ two · a pitchfork bifurcation  ẋ = r·x − x³ : one path, two stable branches.
export const Fork2: React.FC<{ t: number }> = ({ t }) => {
  const x0 = 260, xc = 900, x1 = 1640, cy = 470, A = 300; const d = rp(t, 0.0, 0.9, EIO); const xe = lerp(x0, x1, d);
  const br = (sg: number) => { const pts: string[] = []; for (let x = xc; x <= Math.min(xe, x1); x += 8) pts.push(`${x === xc ? "M" : "L"}${x},${cy - sg * A * Math.sqrt((x - xc) / (x1 - xc))}`); return pts.join(" "); };
  return <Svg>
    <line x1={x0} x2={Math.min(xe, xc)} y1={cy} y2={cy} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
    {xe > xc && <line x1={xc} x2={xe} y1={cy} y2={cy} stroke={W(0.35)} strokeWidth={3} strokeDasharray="8 10" />}
    {xe > xc && <path d={br(1)} fill="none" stroke={LILAC} strokeWidth={6} strokeLinecap="round" />}
    {xe > xc && <path d={br(-1)} fill="none" stroke={TEAL} strokeWidth={6} strokeLinecap="round" />}
    <circle cx={xc} cy={cy} r={12} fill="#fff" opacity={rp(t, 0.4)} />
    <Pill x={x1 - 10} y={cy - A - 50} s="Lab" bg={LILAC} size={32} o={rp(t, 0.8)} /><Pill x={x1 - 10} y={cy + A + 50} s=".xyz" bg={TEAL} size={32} o={rp(t, 0.8)} />
    <Lb x={x0 + 160} y={cy + 90} s="ẋ = r·x − x³" size={36} c={C.peach} o={rp(t, 0.3)} />
  </Svg>;
};

// ═════════ lab · build it yourself: a terminal where YOU type the model (abstract code lines, blinking cursor); brackets → OpenHedge Lab.
const LINES = (() => { const q = rng(61); return Array.from({ length: 9 }, (_, i) => ({ ind: [0, 1, 1, 2, 2, 1, 0, 1, 1][i], segs: Array.from({ length: 1 + Math.floor(q() * 3) }, () => ({ w: 40 + q() * 160, c: [C.peach, "#fff", LILAC, TEAL][Math.floor(q() * 4)] })) })); })();
export const LabBuild: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const X = 240, Y = 230, Wd = 800, H = 470; const typed = rp(t, 0.2, Math.max(1, b[2] - 0.4), (x) => x) * LINES.length; const oh = rp(t, b[2], 0.6, EIO);
  let lastX = X + 60, lastY = Y + 90;
  return <><Svg>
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
    <Pill x={1440} y={760} s="OpenHedge Lab" bg={LILAC} size={40} o={oh} />
  </Svg><OHIcon x={1440} y={630} h={110} o={oh} /></>;
};

// ═════════ xyz · plug and play: the plug clicks into its socket; set and forget: the switch flips on and it runs by itself.
export const XyzPlug: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const s = rp(t, b[0] - 0.35, 0.45, EIO); const click = c01((t - b[0] - 0.1) / 0.8); const on = rp(t, b[1], 0.35, EIO);
  const sx = 1500, sy = 470;
  return <Svg>
    <PlugSocket x={720} y={470} s={s} click={click} k={1.7} />
    <Pill x={760} y={720} s="plug and play" bg={TEAL} size={36} o={rp(t, b[0] + 0.1)} />
    <g opacity={rp(t, b[1] - 0.3)}>
      <rect x={sx - 110} y={sy - 55} width={220} height={110} rx={55} fill={on > 0.5 ? POS : "rgba(4,9,13,0.5)"} fillOpacity={on > 0.5 ? 0.35 : 1} stroke={on > 0.5 ? POS : W(0.6)} strokeWidth={4} />
      <circle cx={lerp(sx - 55, sx + 55, on)} cy={sy} r={42} fill="#fff" />
      {on > 0.99 && <g>{[0, 1].map((k) => { const a = t * 2.2 + k * Math.PI; return <circle key={k} cx={sx + Math.cos(a) * 170} cy={sy + Math.sin(a) * 170} r={10} fill={POS} />; })}
        <circle cx={sx} cy={sy} r={170} fill="none" stroke={POS} strokeOpacity={0.4} strokeDasharray="4 8" /></g>}
      <Pill x={sx} y={720} s="set and forget" bg={POS} size={32} o={on} />
    </g>
  </Svg>;
};

// ═════════ nothing to code → OpenHedge.xyz: brackets and keyboard struck out; the plugged-in socket and the OpenHedge.xyz pill.
export const XyzNoCode: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const kb = rp(t, 0.05, 0.4);
  return <><Svg>
    <g opacity={kb * (1 - 0.45 * rp(t, 0.6, 0.4))}>
      <text x={560} y={420} textAnchor="middle" fill="#fff" fontFamily="JetBrains Mono" fontSize={170}>{"</>"}</text>
      {Array.from({ length: 3 }, (_, r) => Array.from({ length: 11 - r }, (_, k) => <rect key={`${r}-${k}`} x={330 + r * 22 + k * 44} y={500 + r * 46} width={36} height={36} rx={7} fill="none" stroke={W(0.6)} strokeWidth={2} />))}
      <rect x={420} y={640} width={290} height={36} rx={7} fill="none" stroke={W(0.6)} strokeWidth={2} />
    </g>
    <Strike t={t} at={0.3} x={560} y={500} s={210} />
    <Pill x={560} y={790} s="nothing to code" bg={NEG} size={32} o={rp(t, 0.5)} />
    <g opacity={rp(t, b - 0.6)}><PlugSocket x={1300} y={300} s={1} click={1} k={0.8} /></g>
    <Pill x={1400} y={720} s="OpenHedge.xyz" bg={TEAL} size={46} o={rp(t, b)} />
  </Svg><OHIcon x={1400} y={580} h={110} o={rp(t, b, 0.6)} /></>;
};

// ═════════ desc · both paths side by side + "link in the description" (link only, never a code).
export const TwoPaths: React.FC<{ t: number }> = ({ t }) => {
  const e = rp(t, 0.05, 0.5); const ch = rp(t, 0.4, 0.5);
  return <><Svg>
    <line x1={960} x2={960} y1={160} y2={640} stroke={W(0.2)} strokeDasharray="4 10" />
    <g opacity={e}><text x={520} y={300} textAnchor="middle" fill="#fff" fontFamily="JetBrains Mono" fontSize={110}>{"</>"}</text>
      <Lb x={520} y={370} s="you build it" size={30} c="#fff" /><Pill x={520} y={590} s="OpenHedge Lab" bg={LILAC} size={36} /></g>
    <g opacity={e}><PlugSocket x={1330} y={240} s={1} click={1} k={0.7} />
      <Lb x={1400} y={370} s="plug and play" size={30} c="#fff" /><Pill x={1400} y={590} s="OpenHedge.xyz" bg={TEAL} size={36} /></g>
    <g opacity={ch}>{[0, 1, 2].map((k) => { const y = 690 + k * 28 + ((t * 40) % 28); return <path key={k} d={`M${960 - 30},${y} L960,${y + 20} L${960 + 30},${y}`} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.9 - k * 0.25} />; })}
      <Pill x={960} y={840} s="link in the description" size={34} /></g>
  </Svg><OHIcon x={520} y={480} h={84} o={e} /><OHIcon x={1400} y={480} h={84} o={e} /></>;
};

// ═════════ bye · founder mark, not financial advice, and the "Part 2" closing mark: the dollar and its twin orbit a large 2.
export const Part2Mark: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 470; const p2 = rp(t, b[2] - 0.2, 0.7, EIO); const fo = rp(t, b[0], 0.5) * (1 - 0.6 * p2);
  return <><Svg>
    {[1, 2, 3, 4].map((k) => <circle key={k} cx={cx} cy={cy} r={110 + k * 70} fill="none" stroke={C.peach} strokeOpacity={0.12 + 0.12 * p2} strokeDasharray={k % 2 ? "2 9" : undefined} pathLength={1} />)}
    {p2 > 0 && <g opacity={p2}>
      <Big x={cx} y={cy + 110} s="2" size={320} c="#fff" />
      <Coin x={cx + Math.cos(t * 0.9) * 320} y={cy + Math.sin(t * 0.9) * 180} r={56} t={t} s={`$${SRC.final}`} size={24} />
      <Coin x={cx + Math.cos(t * 0.9 + Math.PI) * 320} y={cy + Math.sin(t * 0.9 + Math.PI) * 180} r={56} t={t} s="?" size={36} col={NEG} glitch={0.8} />
      <Pill x={cx} y={cy + 330} s="Part 2" bg={C.peach} size={40} /></g>}
    <Lb x={cx} y={880} s="not financial advice" size={24} c={W(0.6)} o={rp(t, b[1])} />
    <Pill x={cx} y={cy + 120} s="founder" size={30} o={fo * (1 - p2)} />
  </Svg>
    <div style={{ position: "absolute", left: 0, right: 0, top: lerp(cy - 60, 120, p2), display: "flex", justifyContent: "center", opacity: fo > 0 ? Math.max(fo, p2 * 0.8) : 0, transform: `scale(${lerp(1.5, 0.8, p2)})` }}><Logo slug="openhedge" h={80} /></div>
  </>;
};

