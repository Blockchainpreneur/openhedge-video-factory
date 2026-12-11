// WH v1 · 05_top100 — the top 100 of H1 2026. 100 wallets on an orbit + a half-year clock ring (Jan → Jun 2026), the 1 Jul wall (data up to 1 Jul only),
// +$810M combined curve (lands on "million"), ≥ $2.8M each as a radial histogram past a threshold ring, the whale tracker ranks + "course",
// then the curve past the wall: predict (up / down), −$181M (crash), the 10×10 waffle (36 mint, median −$390k, 28 at $0, > ¼ gone),
// 4 months on a 12-month ring ("internship"), "?" on the bad stretch. Every curve/bar shape is ILLUSTRATIVE; only SRC numbers are printed.
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EIO, EZ, GOLD } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { GA, Pulse, arc, StrikeL, money, shake } from "./04";

const T = SRC.top100;
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"];

// ── pick · 100 wallets on an orbit (count lands on "hundred"), gold on "best"; a 12-month clock ring draws the first half (Jan → Jun) on "first half",
// "2026" in the hub on "twenty".  b = [hundred, best, first, year, jan, june]
export const Orbit100: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [hun, best, first, yr, jan, jun] = b; const n = Math.round(count(t, 0.05, Math.max(0.3, hun + 0.3), 100)); const gd = rp(t, best, 0.6);
  const ox = 1290, oy = 470; const cx = 520, cy = 470, r = 230; const half = rp(t, first, Math.max(0.5, jun - first + 0.3), EIO);
  return <Svg>
    {/* clock ring of 12 months */}
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={W(0.3)} strokeWidth={1.2} />
    {Array.from({ length: 12 }, (_, m) => { const a = (m / 12) * Math.PI * 2 - Math.PI / 2; return <line key={m} x1={cx + Math.cos(a) * (r - 12)} y1={cy + Math.sin(a) * (r - 12)} x2={cx + Math.cos(a) * (r + 12)} y2={cy + Math.sin(a) * (r + 12)} stroke={W(0.55)} strokeWidth={1.5} />; })}
    {half > 0 && <Glow d={arc(cx, cy, r, 0, 0.5 * half)} c={GOLD} sw={4} e={1} />}
    <g opacity={rp(t, jan, 0.3)}><Lb x={cx} y={cy - r - 34} s="Jan" size={30} c={GOLD} /></g>
    <g opacity={rp(t, jun, 0.3)}><Lb x={cx} y={cy + r + 56} s="Jun" size={30} c={GOLD} /></g>
    <g opacity={rp(t, yr, 0.4)}><Big x={cx} y={cy + 36} s="2026" size={100} /></g>
    <g opacity={rp(t, first, 0.4) * (1 - rp(t, yr, 0.3))}><Lb x={cx} y={cy + 12} s="H1" size={60} c={GOLD} /></g>
    {/* orbit of 100 wallets */}
    <ellipse cx={ox} cy={oy} rx={420} ry={300} fill="none" stroke={W(0.18)} strokeDasharray="2 8" />
    {Array.from({ length: n }, (_, i) => { const a = (i / 100) * Math.PI * 2 + t * 0.06; const x = ox + Math.cos(a) * 420, y = oy + Math.sin(a) * 300;
      return <circle key={i} cx={x} cy={y} r={gd > 0 ? 5 + 2 * gd : 5} fill={gd > 0.5 ? GOLD : "#fff"} opacity={0.9} />; })}
    <Big x={ox} y={oy + 40} s={`${n}`} size={140} c={gd > 0.5 ? GOLD : "#fff"} />
    <g opacity={gd}><Lb x={ox} y={oy + 100} s="best wallets" size={34} c="#fff" /></g>
    <Pulse x={ox} y={oy} t={t} at={hun + 0.3} c={W(0.7)} R={300} n={2} />
  </Svg>;
};

// shared timeline (Jan 1 → Nov 1 2026; the wall at 1 Jul)
const TX0 = 220, TX1 = 1700, TY = 720; const mx = (m: number) => lerp(TX0, TX1, m / 10); const WX = mx(6);
const UP = (() => { const R = rng(810); return Array.from({ length: 121 }, (_, i) => { const u = i / 120; return [lerp(TX0, WX, u), TY - Math.pow(u, 1.35) * 470 + (i && i < 120 ? (R() - 0.5) * 18 : 0)] as const; }); })();
const PK = UP[120];
const DN = (() => { const R = rng(181); return Array.from({ length: 81 }, (_, i) => { const u = i / 80; return [lerp(WX, mx(9.8), u), PK[1] + Math.pow(u, 1.15) * 250 + (i && i < 80 ? (R() - 0.5) * 22 : 0)] as const; }); })();
const Axis: React.FC<{ t: number; e: number; to?: number }> = ({ t, e, to = 10 }) => <g opacity={e}>
  <line x1={TX0} x2={lerp(TX0, mx(to), e)} y1={TY} y2={TY} stroke={W(0.55)} strokeWidth={1.5} />
  {MON.map((s, m) => m <= to ? <g key={s}><line x1={mx(m)} x2={mx(m)} y1={TY} y2={TY + 12} stroke={W(0.45)} /><Lb x={mx(m + 0.5)} y={TY + 50} s={s} size={26} c={m >= 6 ? W(0.5) : W(0.75)} /></g> : null)}
</g>;
const Wall: React.FC<{ t: number; e: number; label?: number }> = ({ t, e, label = 1 }) => e <= 0 ? null : <g>
  <line x1={WX} x2={WX} y1={TY + 14} y2={lerp(TY, 150, e)} stroke={C.peach} strokeWidth={3} />
  {Array.from({ length: 14 }, (_, k) => { const y = TY - k * 40; return y > lerp(TY, 150, e) ? <line key={k} x1={WX} x2={WX + 16} y1={y} y2={y - 16} stroke={C.peach} strokeOpacity={0.6} strokeWidth={1.5} /> : null; })}
  <g opacity={label}><Pill x={WX} y={120} s={T.from} size={30} bg={C.peach} /></g>
</g>;

// ── fair / same · only data up to 1 Jul: dotted data lattice lights left of the wall on "only", the wall rises on "July", the right side stays dark ("?");
// a mint copier dot stands at the wall on "copy".  b = [only, july, copy]
export const WallJul: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [only, jul, copy] = b; const ax = rp(t, 0, 0.8, EIO); const w = rp(t, jul, 0.6, EIO); const cp = rp(t, copy, 0.5);
  return <Svg>
    <Axis t={t} e={ax} />
    {Array.from({ length: 9 }, (_, r) => Array.from({ length: 25 }, (_, k) => { const x = lerp(TX0 + 20, TX1 - 20, k / 24); const left = x < WX; const on = left ? rp(t, only + k * 0.03, 0.3) : 0.25;
      return <circle key={`${r}-${k}`} cx={x} cy={200 + r * 58} r={left ? 2.6 : 1.6} fill={left ? W(0.75) : W(0.25)} opacity={ax * on} />; }))}
    <Wall t={t} e={w} />
    <g opacity={w}><Lb x={(WX + TX1) / 2} y={470} s="?" size={140} c={W(0.35)} /></g>
    <g opacity={rp(t, only, 0.4)}><Lb x={(TX0 + WX) / 2} y={170} s="data used" size={30} c="#fff" /></g>
    {cp > 0 && <g opacity={cp}><circle cx={WX - 40} cy={TY - 60} r={14} fill="none" stroke={POS} strokeWidth={3} /><circle cx={WX - 40} cy={TY - 60} r={5} fill={POS} />
      <Pulse x={WX - 40} y={TY - 60} t={t} at={copy} c={POS} R={120} n={2} />
      <Pill x={WX - 220} y={TY - 60} s="copy trader" bg={POS} size={30} /></g>}
  </Svg>;
};

// ── m810 (cash) · the combined curve climbs Jan → Jun on the cue, +$810M lands on "million", a "6 months" bracket on "six".  b = [million, six]
export const Made810: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [mil, six] = b; const e = rp(t, 0, mil, EIO); const v = count(t, 0.05, mil - 0.05, T.h1M); const tip = UP[Math.round(120 * c01(e))]; const br = rp(t, six, 0.6, EIO);
  return <Svg>
    <Axis t={t} e={1} />
    <Wall t={t} e={1} />
    <Glow d={path(UP)} c={POS} sw={3} e={e} />
    <circle cx={tip[0]} cy={tip[1]} r={8} fill={POS} />
    <Pulse x={TX0} y={TY} t={t} at={0} c={GOLD} R={260} n={3} />
    <Big x={TX0 + 20} y={250} s={money(v, "M")} size={140} c={POS} a="start" />
    <g opacity={rp(t, mil - 0.3, 0.4)}><Lb x={TX0 + 24} y={310} s="top 100 together" size={32} c="#fff" a="start" /></g>
    <Pulse x={PK[0]} y={PK[1]} t={t} at={mil} c={POS} R={220} n={2} />
    {br > 0 && <g opacity={br}>
      <path d={`M${TX0},${TY + 80} V${TY + 96} H${lerp(TX0, WX, br)} V${TY + 80}`} fill="none" stroke={GOLD} strokeWidth={2.4} />
      <Lb x={(TX0 + WX) / 2} y={TY + 140} s="6 months" size={34} c={GOLD} />
    </g>}
  </Svg>;
};

// ── min · every single one made ≥ $2.8M: 100 radial bars, all past the dashed threshold ring (illustrative heights); "≥ $2.8M" lands on "million".
// b = [every, least, two, million]
const H100 = (() => { const R = rng(28); return Array.from({ length: 100 }, () => Math.pow(R(), 2.6)); })();
export const Each28: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [every, least, two, mil] = b; const cx = 960, cy = 450, r0 = 200, th = 236; const g = rp(t, every, 0.9, EIO); const thr = rp(t, least, 0.5);
  const v = count(t, two, mil - two, T.minEachM * 10) / 10;
  return <Svg>
    <circle cx={cx} cy={cy} r={r0} fill="none" stroke={W(0.35)} strokeWidth={1.2} />
    {H100.map((h, i) => { const a = (i / 100) * Math.PI * 2 - Math.PI / 2 + t * 0.03; const L = (th - r0 + 14 + h * 150) * c01(g * 1.6 - i / 160);
      return <line key={i} x1={cx + Math.cos(a) * r0} y1={cy + Math.sin(a) * r0} x2={cx + Math.cos(a) * (r0 + L)} y2={cy + Math.sin(a) * (r0 + L)} stroke={i < 5 ? GOLD : POS} strokeWidth={3} strokeLinecap="round" opacity={0.9} />; })}
    <circle cx={cx} cy={cy} r={th} fill="none" stroke="#fff" strokeWidth={2} strokeDasharray="4 7" opacity={thr} />
    {t >= two - 0.05 && <Big x={cx} y={cy + 30} s={`≥ $${v.toFixed(1)}M`} size={92} c={POS} />}
    <g opacity={rp(t, mil, 0.4)}><Lb x={cx} y={cy + 90} s="each" size={34} c="#fff" /></g>
    <g opacity={g}><Lb x={cx} y={cy - 60} s="100 of 100" size={30} c={W(0.75)} /></g>
    <Pulse x={cx} y={cy} t={t} at={mil} c={POS} R={420} n={2} />
  </Svg>;
};

// ── july / names / course · open a whale tracker in July: sonar sweep, ranked rows #1–#5 slide in on "names" and light gold on "top";
// a "course" pill with a play-ring pops on "course".  b = [whale, july, names, top, course]
export const Tracker: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [wh, jul, names, top, course] = b; const cx = 520, cy = 450; const sw = rp(t, wh, 0.5); const a = t * 1.8; const cs = rp(t, course, 0.5, EZ);
  return <Svg>
    {[90, 170, 250].map((rr, k) => <circle key={k} cx={cx} cy={cy} r={rr} fill="none" stroke={W(0.22)} strokeDasharray="2 7" />)}
    {sw > 0 && <g opacity={sw}><line x1={cx} y1={cy} x2={cx + Math.cos(a) * 260} y2={cy + Math.sin(a) * 260} stroke={TEALC} strokeWidth={2} />
      {[1, 2, 3, 4, 5, 6].map((j) => <line key={j} x1={cx} y1={cy} x2={cx + Math.cos(a - j * 0.05) * 260} y2={cy + Math.sin(a - j * 0.05) * 260} stroke={TEALC} strokeOpacity={0.12} strokeWidth={2} />)}</g>}
    {sw > 0 && [0, 1].map((k) => { const ph = ((t - wh) * 0.5 + k / 2) % 1; return <circle key={k} cx={cx} cy={cy} r={20 + ph * 260} fill="none" stroke={TEALC} strokeOpacity={0.4 * (1 - ph) * sw} strokeWidth={1.5} />; })}
    {Array.from({ length: 30 }, (_, i) => { const rr = 34 * Math.sqrt(i + 3), an = i * GA; return <circle key={i} cx={cx + Math.cos(an) * rr * 1.2} cy={cy + Math.sin(an) * rr * 1.2} r={4} fill={i < 5 && t > top ? GOLD : "#fff"} opacity={0.75} />; })}
    <g opacity={sw}><Pill x={cx} y={cy + 320} s="whale tracker" size={32} /></g>
    <g opacity={rp(t, jul, 0.4)}><Pill x={cx} y={cy - 320} s="Jul" bg={C.peach} size={30} /></g>
    {[0, 1, 2, 3, 4].map((k) => { const e = rp(t, names + k * 0.12, 0.45, EZ); const y = 250 + k * 110; const lit = rp(t, top + k * 0.06, 0.3);
      return <g key={k} opacity={e} transform={`translate(${(1 - e) * 80},0)`}>
        <Lb x={1000} y={y + 12} s={`#${k + 1}`} size={40} c={lit > 0.5 ? GOLD : "#fff"} a="start" />
        <circle cx={1110} cy={y} r={10} fill={lit > 0.5 ? GOLD : W(0.8)} />
        <line x1={1140} x2={1140 + (420 - k * 55)} y1={y} y2={y} stroke={lit > 0.5 ? GOLD : W(0.5)} strokeWidth={3} strokeLinecap="round" />
        {Array.from({ length: 8 }, (_, j) => <circle key={j} cx={1140 + j * 20} cy={y + 26} r={2} fill={W(0.35)} />)}
      </g>; })}
    {cs > 0 && <g opacity={cs} transform={`translate(1640,250) scale(${0.7 + 0.3 * cs})`}>
      <circle r={52} fill="none" stroke={C.peach} strokeWidth={2.6} />
      <path d="M-14,-20 L22,0 L-14,20 Z" fill="none" stroke={C.peach} strokeWidth={2.6} strokeLinejoin="round" />
      <Pill x={0} y={92} s="course" size={30} />
    </g>}
    <Pulse x={1640} y={250} t={t} at={course} c={C.peach} R={160} n={2} />
  </Svg>;
};
const TEALC = "#7FD1D9";

// ── next / from / pred / m181 · past the wall: a gold scan line runs 1 Jul → late Oct; predict: up (mint) / down (coral) arrows with "?";
// m181 CRASH on the cue: shake, the curve falls (coral), −$181M lands on "million".  b = [from, jul, lateOct, pred, up, down, m181, minus, million]
export const AfterWall: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [from, jul, late, pred, up, down, m181, minus, mil] = b; const scan = rp(t, from, Math.max(0.5, late - from + 0.3), EIO); const sx = lerp(WX, mx(9.8), scan);
  const pr = rp(t, pred, 0.5) * (1 - rp(t, m181, 0.3)); const fall = rp(t, m181, mil - m181, EIO); const dx = shake(t, m181, 18);
  const v = count(t, minus, mil - minus, T.afterM);
  return <Svg>
    <g transform={`translate(${dx},0)`}>
      <Axis t={t} e={1} />
      <Wall t={t} e={1} />
      <Glow d={path(UP)} c={POS} sw={3} e={1} o={0.8} />
      {scan > 0 && <><line x1={sx} x2={sx} y1={TY} y2={170} stroke={GOLD} strokeWidth={2} opacity={1 - 0.6 * fall} />
        <rect x={WX} y={170} width={sx - WX} height={TY - 170} fill={GOLD} fillOpacity={0.04} /></>}
      <g opacity={rp(t, late, 0.4)}><Pill x={mx(9.8)} y={120} s={T.to} size={30} /></g>
      <line x1={WX} x2={mx(9.8) + 20} y1={PK[1]} y2={PK[1]} stroke={W(0.3)} strokeDasharray="2 8" opacity={rp(t, pred, 0.4)} />
      {fall > 0 && <Glow d={path(DN)} c={NEG} sw={3.2} e={fall} />}
      {fall > 0 && (() => { const p = DN[Math.round(80 * fall)]; return <circle cx={p[0]} cy={p[1]} r={8} fill={NEG} />; })()}
      <Pulse x={PK[0]} y={PK[1]} t={t} at={m181} c={NEG} R={300} n={3} />
      {pr > 0 && <g opacity={pr}>
        {dr(`M${WX + 40},${PK[1] - 20} L${WX + 300},${PK[1] - 120}`, rp(t, pred + 0.1, 0.5), POS, rp(t, up, 0.3) > 0 ? 5 : 2.4)}
        <path d={`M${WX + 300},${PK[1] - 120} l-34,4 m34,-4 l-12,32`} stroke={POS} strokeWidth={3} fill="none" opacity={rp(t, pred + 0.5, 0.2)} />
        {dr(`M${WX + 40},${PK[1] + 20} L${WX + 300},${PK[1] + 120}`, rp(t, pred + 0.1, 0.5), NEG, rp(t, down, 0.3) > 0 ? 5 : 2.4)}
        <path d={`M${WX + 300},${PK[1] + 120} l-34,-4 m34,4 l-12,-32`} stroke={NEG} strokeWidth={3} fill="none" opacity={rp(t, pred + 0.5, 0.2)} />
        <QMark t={t} at={pred} x={WX + 460} y={PK[1]} size={150} fs={false} />
        <g opacity={rp(t, up, 0.3)}><Lb x={WX + 330} y={PK[1] - 140} s="up" size={34} c={POS} a="start" /></g>
        <g opacity={rp(t, down, 0.3)}><Lb x={WX + 330} y={PK[1] + 170} s="down" size={34} c={NEG} a="start" /></g>
      </g>}
      {t >= minus - 0.05 && <g><Big x={1440} y={620} s={money(v, "M")} size={118} c={NEG} />
        <Lb x={1440} y={672} s="after 1 Jul" size={30} c={W(0.7)} o={rp(t, minus, 0.4)} /></g>}
    </g>
  </Svg>;
};

// ── n36 → qtr · the 10×10 waffle (sorted by result): 36 mint (count lands after "thirty-six"), 64 coral on "money"; the median pair ringed gold,
// −$390k lands after "ninety"; 28 become empty rings "$0" ("twenty-eight", "zero"); gold flash on "best"; a ¼ arc on "quarter"; the 28 fade on "exist".
// b = [c36, money, median, lost, l390, c28, zero, best, quarter, exist]
export const Waffle: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [c36, mon, med, lost, l390, c28, zero, best, qtr, exist] = b; const gx = 470, gy = 220, s = 56; const cx = gx + 4.5 * s, cy = gy + 4.5 * s;
  const n36 = Math.round(count(t, c36, 0.55, T.profitable)); const cor = rp(t, mon, 0.6); const md = rp(t, med, 0.4); const z = count(t, c28, 0.5, T.atZero);
  const zr = rp(t, zero, 0.5); const bf = rp(t, best, 0.3) * (1 - rp(t, best + 0.9, 0.6)); const q = rp(t, qtr, 0.8, EIO); const ex = rp(t, exist, 0.7);
  const v = count(t, lost, l390 - lost, T.medianK);
  return <Svg>
    {Array.from({ length: 100 }, (_, i) => { const x = gx + (i % 10) * s, y = gy + Math.floor(i / 10) * s; const mint = i < n36; const coral = !mint && i >= T.profitable && cor > 0;
      const zIdx = 99 - i; const isZ = zIdx < Math.round(z); const col = bf > 0.05 ? GOLD : mint ? POS : coral ? NEG : W(0.5);
      if (isZ) return <g key={i} opacity={1 - 0.75 * ex}><circle cx={x} cy={y} r={13} fill="none" stroke={NEG} strokeWidth={2} strokeDasharray={ex > 0 ? "3 4" : undefined} />
        <circle cx={x} cy={y} r={lerp(9, 0, zr)} fill={col} opacity={0.85} /></g>;
      return <circle key={i} cx={x} cy={y} r={mint ? 11 : 9} fill={col} opacity={mint || coral ? 0.9 : 0.45} />; })}
    {md > 0 && <g opacity={md}>{[49, 50].map((i) => <circle key={i} cx={gx + (i % 10) * s} cy={gy + Math.floor(i / 10) * s} r={21} fill="none" stroke={GOLD} strokeWidth={3} />)}</g>}
    {q > 0 && <><circle cx={cx} cy={cy} r={360} fill="none" stroke={W(0.15)} />
      <Glow d={arc(cx, cy, 360, 0, 0.25 * q)} c={C.peach} sw={3} e={1} />
      <g opacity={q}><Lb x={cx + 290} y={cy - 280} s="> ¼" size={48} c={C.peach} /></g></>}
    {t >= c36 - 0.05 && <g><Big x={1440} y={290} s={`${n36}`} size={110} c={POS} /><Lb x={1440} y={345} s="of 100 made money" size={30} c="#fff" o={rp(t, mon, 0.4)} /></g>}
    {t >= lost - 0.05 && <g><Big x={1440} y={530} s={money(v, "k")} size={110} c={NEG} /><Lb x={1440} y={585} s="median wallet" size={30} c="#fff" /></g>}
    {!(t >= lost - 0.05) && md > 0 && <g opacity={md}><Pill x={1440} y={520} s="median" bg={GOLD} size={30} /></g>}
    {t >= c28 - 0.05 && <g><Big x={1440} y={770} s={`${Math.round(z)}`} size={110} c={NEG} /><Lb x={1540} y={770} s={zr > 0 ? "at $0" : ""} size={40} c={NEG} a="start" o={zr} /><Lb x={1440} y={822} s="of 100 accounts" size={30} c="#fff" /></g>}
    <Pulse x={cx} y={cy} t={t} at={zero} c={NEG} R={420} n={2} />
    {bf > 0 && <g opacity={bf}><Pill x={cx} y={gy - 90} s="best traders" bg={GOLD} size={30} /></g>}
  </Svg>;
};

// ── exit · 4 months on a 12-month ring (Jul → Oct arc draws on "four months"); "career" pill struck on "career"; "internship" pill on "internship".
// b = [months, career, intern]
export const Intern: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [mo, car, intn] = b; const cx = 960, cy = 430, r = 280; const a = rp(t, 0, Math.max(0.5, mo + 0.2), EIO); const cr = rp(t, car, 0.4); const st = rp(t, car + 0.35, 0.3); const it = rp(t, intn, 0.5, EZ);
  return <Svg>
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={W(0.3)} strokeWidth={1.2} />
    {Array.from({ length: 12 }, (_, m) => { const an = (m / 12) * Math.PI * 2 - Math.PI / 2; return <line key={m} x1={cx + Math.cos(an) * (r - 14)} y1={cy + Math.sin(an) * (r - 14)} x2={cx + Math.cos(an) * (r + 14)} y2={cy + Math.sin(an) * (r + 14)} stroke={W(0.55)} strokeWidth={1.5} />; })}
    <Glow d={arc(cx, cy, r, 6 / 12, 6 / 12 + (4 / 12) * a)} c={NEG} sw={5} e={1} />
    <Big x={cx} y={cy + 50} s="4" size={160} c={NEG} />
    <Lb x={cx} y={cy + 110} s="months" size={36} c="#fff" o={rp(t, mo - 0.2, 0.3)} />
    <g opacity={cr * (1 - 0.5 * it)} transform={`translate(${-260 * it},0)`}><Pill x={cx} y={cy + r + 110} s="career" size={36} /><StrikeL x0={cx - 110} y0={cy + r + 110} x1={cx + 110} y1={cy + r + 110} e={st} sw={6} /></g>
    <g opacity={it}><Pill x={cx + 260} y={cy + r + 110} s="internship" bg={C.peach} size={36} /></g>
    <TickRing x={cx} y={cy} r={r + 40} t={t} n={48} major={4} c={W(0.35)} o={0.6} e={rp(t, 0, 1)} />
  </Svg>;
};

// ── bad · a long thin curve with one coral dip ("one bad stretch") and the "?".  b = [bad]
const LONG = (() => { const R = rng(63); return Array.from({ length: 161 }, (_, i) => { const u = i / 160; const dip = Math.exp(-Math.pow((u - 0.62) / 0.06, 2)) * 170; return [lerp(200, 1720, u), 560 - u * 160 + dip + (R() - 0.5) * 14] as const; }); })();
export const BadStretch: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bad] = b; const e = rp(t, 0, 1.0, EIO); const hl = rp(t, bad, 0.4);
  const seg = LONG.slice(86, 114);
  return <Svg>
    <Glow d={path(LONG)} c={W(0.75)} sw={2.2} e={e} />
    {hl > 0 && <Glow d={path(seg)} c={NEG} sw={3.6} e={hl} />}
    <g opacity={hl}><Pill x={seg[14][0]} y={seg[14][1] + 90} s="1 bad stretch" bg={NEG} size={30} /></g>
    <QMark t={t} at={0} x={1500} y={250} size={220} fs={false} />
  </Svg>;
};
