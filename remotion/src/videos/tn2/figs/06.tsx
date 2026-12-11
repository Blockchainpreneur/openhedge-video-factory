// TN2 v1 · 06_math — native figures. EVERYTHING here is an ESTIMATE (desk arithmetic, nothing was run): the EstimateTag is drawn by every frame (F) for the whole act.
// Numbers: data.ts EST / SRC + narration only (3x -> 25%, 8x -> 11.1%, 40% wins -> +0.6R, 1% risk, +305.1%, ≈230 trades, 117..234 days, 3–4% cap).
import React from "react";
import { Svg, Lb, Big, Pill, dr, count, TickRing, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, C, display } from "../../bots/motifs";
import { QMark } from "../../bots/story";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { Ambient } from "../../bots3/figs/03";
import { Band7 } from "../../bots3/figs/07";
import { EstimateTag } from "../story";
import { EST, SRC } from "../data";

type B = Record<string, number>;
const f1 = (v: number) => (Math.round(v * 10) / 10).toFixed(1);
const pop = (t: number, at: number) => (t < at ? 0.9 : 0.88 + 0.12 * slam(t, at));

/** Frame: ambient dots + children + the persistent ESTIMATE tag (visible the whole act). */
const F: React.FC<{ t: number; seed?: number; children?: React.ReactNode }> = ({ t, seed = 5, children }) =>
  <Svg><Ambient t={t} seed={seed} />{children}<EstimateTag x={1660} y={96} t={t} size={30} /></Svg>;
export const Tag6: React.FC<{ t: number }> = ({ t }) => <EstimateTag x={1660} y={96} t={t} size={30} />;

/** flowing dots along a straight segment (idle motion / hand-off). */
const Flow: React.FC<{ t: number; x0: number; y0: number; x1: number; y1: number; n?: number; c?: string; o?: number; sp?: number }> = ({ t, x0, y0, x1, y1, n = 8, c = W(0.5), o = 0.5, sp = 0.3 }) =>
  <g opacity={o}>{Array.from({ length: n }, (_, i) => { const u = ((i / n) + t * sp) % 1; return <circle key={i} cx={lerp(x0, x1, u)} cy={lerp(y0, y1, u) + 5 * Math.sin(t * 2 + i)} r={3.4} fill={c} />; })}</g>;

// ═════════ est · big ESTIMATE stamp + "win rate unknown" + dashed EMPTY slot.  b = {est, win, pub}
export const Est06: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cx = 960, cy = 330; const e = rp(t, 0, 0.5, EZ); const sl = rp(t, b.win - 0.2, 0.5);
  return <Svg><Ambient t={t} seed={7} />
    <TickRing x={cx} y={cy} r={250} t={t} n={96} major={8} c={C.peach} o={0.5} e={rp(t, 0, 1.0, EIO)} spin={7} />
    <circle cx={cx} cy={cy} r={300} fill="none" stroke={C.peach} strokeOpacity={0.18} strokeDasharray="2 9" transform={`rotate(${t * 6} ${cx} ${cy})`} />
    <g transform={`translate(${cx},${cy}) scale(${pop(t, b.est)}) translate(${-cx},${-cy})`}><EstimateTag x={cx} y={cy} t={t} e={e} size={110} /></g>
    {t >= b.est && <><Rings x={cx} y={cy} t={t} at={b.est} c={C.peach} R={380} n={3} /><Rays x={cx} y={cy} t={t} at={b.est} c={C.peach} n={22} r0={260} r1={160} /></>}
    {/* the dashed EMPTY slot: his win rate is not published */}
    <g opacity={sl}>
      <rect x={720} y={590} width={480} height={150} rx={26} fill="rgba(4,9,13,0.55)" stroke={W(0.55)} strokeWidth={2.6} strokeDasharray="14 10" strokeDashoffset={-t * 18} />
      <rect x={740 + ((t * 120) % 400)} y={606} width={30} height={118} rx={10} fill="#fff" fillOpacity={0.05} />
      <text x={960} y={700} textAnchor="middle" fill={W(0.35)} fontFamily={display} fontSize={110} fontWeight={300}>?</text>
    </g>
    <g opacity={rp(t, b.win - 0.1, 0.35)} transform={`translate(0,${(1 - rp(t, b.win - 0.1, 0.5, EZ)) * 24})`}><Pill x={960} y={830} s="win rate unknown" size={40} /></g>
    <Flow t={t} x0={300} y0={665} x1={700} y1={665} c={C.peach} o={0.35 * sl} /><Flow t={t} x0={1220} y0={665} x1={1620} y1={665} c={C.peach} o={0.35 * sl} />
    <Tag6 t={t} />
  </Svg>;
};

// ═════════ balance beam: 1 win block (k units tall) vs k loss blocks.  Left = win (mint), right = losses (peach); level when the last loss lands.
type BeamP = { t: number; cx: number; cy: number; half?: number; k: number; uh: number; winW: number; lossW: number; cols: number; tWin: number; tL: number[]; winLab: string };
const Beam: React.FC<BeamP> = ({ t, cx, cy, half = 300, k, uh, winW, lossW, cols, tWin, tL, winLab }) => {
  const w = EZ(rp(t, tWin - 0.1, 0.45)); const l = tL.reduce((s, x) => s + EZ(rp(t, x - 0.3, 0.3)), 0) / tL.length;
  const d = 62 * w - 62 * l; const ang = -Math.atan2(d, half) * 180 / Math.PI + 1.1 * Math.sin(t * 2.6) * (1 - l);
  const e = rp(t, tWin - 0.8, 0.6, EZ); const rows = Math.ceil(k / cols); const H = k * uh;
  return <g opacity={e}>
    <path d={`M${cx - 60},${cy + 150} L${cx},${cy + 12} L${cx + 60},${cy + 150} Z`} fill="none" stroke={W(0.5)} strokeWidth={2.4} strokeLinejoin="round" />
    <line x1={cx - 120} x2={cx + 120} y1={cy + 150} y2={cy + 150} stroke={W(0.3)} strokeWidth={2} />
    <g transform={`translate(${cx},${cy}) rotate(${ang})`}>
      <line x1={-half - 70} x2={half + 70} y1={0} y2={0} stroke="#fff" strokeWidth={5} strokeLinecap="round" />
      <line x1={-half - 70} x2={half + 70} y1={0} y2={0} stroke={POS} strokeWidth={16} strokeOpacity={0.1} strokeLinecap="round" />
      <circle r={9} fill="#fff" />
      {/* the win */}
      <g opacity={rp(t, tWin - 0.4, 0.3)} transform={`translate(0,${-(1 - w) * 180})`}>
        <rect x={-half - winW / 2} y={-H - 3} width={winW} height={H} rx={8} fill={POS} fillOpacity={0.3} stroke={POS} strokeWidth={3} />
        <text x={-half} y={-H / 2 + 14} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={44} fontWeight={400}>{winLab}</text>
      </g>
      {/* the losses */}
      {tL.map((tt, i) => { const g = EZ(rp(t, tt - 0.35, 0.35)); const col = i % cols, row = Math.floor(i / cols); const x0 = half - ((cols * lossW + (cols - 1) * 6) / 2) + col * (lossW + 6);
        return <rect key={i} x={x0} y={-(row + 1) * uh - 3 + (cols === 1 ? 0 : 0) - (1 - g) * 160} width={lossW} height={uh - 4} rx={6} fill={C.peach} fillOpacity={0.35} stroke={C.peach} strokeWidth={2.6} opacity={g} />; })}
      <text x={half} y={rows * uh * 0 + 62} textAnchor="middle" fill={W(0.55)} fontFamily={display} fontSize={28} opacity={rp(t, tL[0], 0.3)}>{k === 3 ? "lose 1x" : "lose 1x"}</text>
    </g>
  </g>;
};

// ═════════ be · 3x win vs 3 losses → 25%.  b = {win, three, even, one, four, pct}
export const Be06: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const v = count(t, b.pct - 1.0, 1.0, 25); const lit = rp(t, b.one, 0.3);
  return <F t={t} seed={9}>
    <g transform="translate(0,40)">
      <Beam t={t} cx={640} cy={560} k={3} uh={46} winW={96} lossW={96} cols={1} tWin={b.three} tL={[b.even - 0.55, b.even - 0.28, b.even]} winLab="3x" />
    </g>
    <g opacity={rp(t, b.win - 0.1, 0.35)} transform={`translate(0,${(1 - rp(t, b.win - 0.1, 0.5, EZ)) * 24})`}><Pill x={640} y={230} s="win 3x · lose 1x" size={38} /></g>
    {/* one win in four */}
    {[0, 1, 2, 3].map((i) => { const a = i === 0 ? lit : rp(t, b.one + 0.15 * i, 0.3); const cxk = 1180 + i * 92;
      return <g key={i} opacity={a} transform={`translate(${cxk},730) scale(${0.6 + 0.4 * a})`}><circle r={30} fill={i === 0 ? POS : "none"} fillOpacity={0.9} stroke={i === 0 ? POS : C.peach} strokeWidth={3} strokeDasharray={i === 0 ? undefined : "5 5"} /></g>; })}
    <g opacity={rp(t, b.one, 0.3)}><Flow t={t} x0={1180} y0={790} x1={1456} y1={790} c={POS} o={0.5} n={6} /></g>
    <g opacity={rp(t, b.three, 0.4) * (1 - rp(t, b.pct - 1.1, 0.3))}>
      <circle cx={1380} cy={450} r={150} fill="none" stroke={W(0.4)} strokeWidth={2.6} strokeDasharray="12 10" strokeDashoffset={-t * 16} />
      <text x={1380} y={500} textAnchor="middle" fill={W(0.3)} fontFamily={display} fontSize={140} fontWeight={300}>?</text>
    </g>
    <g opacity={rp(t, b.pct - 1.1, 0.3)}>
      <g transform={`translate(1380,${470}) scale(${pop(t, b.pct)}) translate(-1380,-470)`}><Big x={1380} y={510} s={`${Math.round(v)}%`} size={210} c={POS} /></g>
      <Lb x={1380} y={600} s="break even" size={36} c={W(0.7)} o={rp(t, b.even, 0.3)} />
    </g>
    {t >= b.pct && <Rings x={1380} y={450} t={t} at={b.pct} c={POS} R={260} n={2} />}
  </F>;
};

// ═════════ be8 · 8x win vs 8 losses → 11.1%, "1 in 9".  b = {eight, one, nine}
export const Be8_06: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const v = count(t, b.one - 0.8, 0.8, 11.1);
  const tl = Array.from({ length: 8 }, (_, i) => b.eight + 0.35 + ((b.one - b.eight - 0.35) * i) / 7);
  return <F t={t} seed={11}>
    <g transform="translate(0,40)">
      <Beam t={t} cx={640} cy={560} k={8} uh={24} winW={84} lossW={46} cols={2} tWin={b.eight} tL={tl} winLab="8x" />
    </g>
    <g opacity={rp(t, b.eight - 0.1, 0.35)}><Pill x={640} y={230} s="win 8x · lose 1x" size={38} /></g>
    <g opacity={rp(t, b.eight, 0.3)}>
      <g transform={`translate(1380,470) scale(${pop(t, b.one)}) translate(-1380,-470)`}><Big x={1380} y={510} s={`${f1(v)}%`} size={210} c={POS} /></g>
    </g>
    {t >= b.one && <Rings x={1380} y={450} t={t} at={b.one} c={POS} R={260} n={2} />}
    {Array.from({ length: 9 }, (_, i) => { const a = rp(t, b.nine - 0.1 + 0.04 * i, 0.25); return <circle key={i} cx={1140 + i * 54} cy={730 + 4 * Math.sin(t * 2.4 + i)} r={18} fill={i === 0 ? POS : "none"} stroke={i === 0 ? POS : C.peach} strokeWidth={2.6} strokeDasharray={i === 0 ? undefined : "4 4"} opacity={a} />; })}
    <g opacity={rp(t, b.nine, 0.3)} transform={`translate(0,${(1 - rp(t, b.nine, 0.4, EZ)) * 20})`}><Pill x={1380} y={820} s="1 in 9" size={40} /></g>
  </F>;
};

// ═════════ fort · 10 dots (4 win, 6 loss), "40% wins (assumed)", counter +0.6R per trade.  b = {forty, six, trade}
export const Fort06: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const WINS = [0, 3, 5, 8]; const v = count(t, b.six - 0.75, 0.75, 0.6);
  return <F t={t} seed={13}>
    <g opacity={rp(t, b.forty - 0.1, 0.35)} transform={`translate(0,${(1 - rp(t, b.forty - 0.1, 0.5, EZ)) * 24})`}><Pill x={560} y={330} s="40% wins (assumed)" size={42} /></g>
    {Array.from({ length: 10 }, (_, i) => { const a = EZ(rp(t, b.forty + 0.1 * i, 0.3)); const win = WINS.includes(i); const x = 240 + i * 70; const y = 560 + 8 * Math.sin(t * 2.2 + i * 0.7);
      const pulse = win && t > b.six ? 1 + 0.18 * Math.sin(t * 5 + i) : 1;
      return <g key={i} opacity={a} transform={`translate(${x},${y}) scale(${(0.5 + 0.5 * a) * pulse})`}><circle r={26} fill={win ? POS : "none"} fillOpacity={win ? 0.85 : 0} stroke={win ? POS : C.peach} strokeWidth={3} strokeDasharray={win ? undefined : "6 5"} /></g>; })}
    {WINS.map((i) => { const x = 240 + i * 70; const ph = ((t - b.six + 0.8) * 0.9 + i * 0.13) % 1; const on = t > b.six - 0.8;
      return on ? <circle key={i} cx={lerp(x, 1090, EZ(ph))} cy={lerp(560, 560, ph) - 90 * Math.sin(ph * Math.PI)} r={5} fill={POS} opacity={0.8 * (1 - ph * 0.5)} /> : null; })}
    <g opacity={rp(t, b.six - 0.9, 0.3)}>
      <g transform={`translate(1330,540) scale(${pop(t, b.six)}) translate(-1330,-540)`}><Big x={1330} y={580} s={`+${f1(v)}R`} size={170} c={POS} /></g>
      <Lb x={1330} y={650} s="per trade" size={38} c={W(0.7)} o={rp(t, b.trade - 0.2, 0.3)} />
    </g>
    {t >= b.six && <Rings x={1330} y={540} t={t} at={b.six} c={POS} R={240} n={2} />}
  </F>;
};

// ═════════ assume · dial with a 1% sector, "1% risk (assumed)".  b = {assume, one, trade}
export const Assume06: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cx = 640, cy = 560, r = 210; const g = EZ(rp(t, b.one - 0.5, 0.5)); const v = count(t, b.one - 0.7, 0.7, 1);
  const a0 = -Math.PI / 2, a1 = a0 + (Math.PI * 2) * 0.01 * 3.5 * g; // the sector is drawn wider than 1% so it reads (no numbers on the arc)
  const pt = (a: number, rr: number) => `${cx + Math.cos(a) * rr},${cy + Math.sin(a) * rr}`;
  const clock = Math.floor(t * 3) % 12;
  return <F t={t} seed={15}>
    <TickRing x={cx} y={cy} r={r} t={t} n={100} major={10} c={W(0.55)} o={0.7} e={rp(t, b.assume - 0.4, 0.9, EIO)} spin={0} />
    <circle cx={cx} cy={cy} r={r - 40} fill="none" stroke={W(0.15)} strokeDasharray="2 8" transform={`rotate(${t * 8} ${cx} ${cy})`} />
    <path d={`M${pt(a0, r - 8)} A${r - 8},${r - 8} 0 0 1 ${pt(a1, r - 8)} L${pt(a1, r - 70)} A${r - 70},${r - 70} 0 0 0 ${pt(a0, r - 70)} Z`} fill={C.peach} fillOpacity={0.55} stroke={C.peach} strokeWidth={3} opacity={g} />
    <line x1={cx} y1={cy} x2={cx + Math.cos(a0 + 0.1 + t * 0.9) * (r - 20)} y2={cy + Math.sin(a0 + 0.1 + t * 0.9) * (r - 20)} stroke={W(0.35)} strokeWidth={2} />
    {Array.from({ length: 12 }, (_, i) => { const a = a0 + (i / 12) * Math.PI * 2; return <circle key={i} cx={cx + Math.cos(a) * (r - 110)} cy={cy + Math.sin(a) * (r - 110)} r={i === clock ? 9 : 5} fill={i === clock ? C.peach : W(0.3)} opacity={rp(t, b.trade - 0.3, 0.4)} />; })}
    <g opacity={rp(t, b.assume - 0.1, 0.35)} transform={`translate(0,${(1 - rp(t, b.assume - 0.1, 0.5, EZ)) * 24})`}><Pill x={960} y={270} s="1% risk (assumed)" size={42} /></g>
    <g opacity={rp(t, b.one - 0.8, 0.3)}>
      <g transform={`translate(1290,540) scale(${pop(t, b.one)}) translate(-1290,-540)`}><Big x={1290} y={600} s={`${Math.round(v)}%`} size={230} c={C.peach} /></g>
      <Lb x={1290} y={680} s="risk per trade" size={38} c={W(0.7)} o={rp(t, b.trade - 0.3, 0.3)} />
    </g>
    {t >= b.one && <Rings x={1290} y={520} t={t} at={b.one} c={C.peach} R={230} n={2} />}
  </F>;
};

// ═════════ need · compounding curve to +305.1% and ≈230 trades.  b = {turn, four, land}
export const Need06: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const X0 = 260, X1 = 1140, Y0 = 800, Y1 = 330; const g = rp(t, b.four, b.land - b.four, EIO); const K = 2.2;
  const Y = (u: number) => Y0 - (Y0 - Y1) * ((Math.exp(K * u) - 1) / (Math.exp(K) - 1)); const N = 80;
  const pts = Array.from({ length: Math.round(N * g) + 1 }, (_, i) => `${i ? "L" : "M"}${(X0 + (X1 - X0) * (i / N)).toFixed(1)},${Y(i / N).toFixed(1)}`).join(" ");
  const hx = X0 + (X1 - X0) * g, hy = Y(g); const trades = Math.round(EST.trades.shown * g); const pc = EST.trades.shown ? 305.1 * g : 0;
  const tgt = rp(t, b.four - 0.1, 0.4);
  return <F t={t} seed={17}>
    <line x1={X0} x2={X1 + 40} y1={Y1} y2={Y1} stroke={POS} strokeWidth={2.4} strokeDasharray="12 9" strokeDashoffset={-t * 14} opacity={tgt} />
    <g opacity={tgt}><Pill x={X1 + 120} y={Y1} s="4x" size={40} bg={POS} /></g>
    <line x1={X0 - 20} x2={X1 + 20} y1={Y0} y2={Y0} stroke={W(0.3)} strokeWidth={1.6} opacity={rp(t, b.turn - 0.2, 0.3)} />
    <g opacity={rp(t, b.turn - 0.2, 0.35)}><circle cx={X0} cy={Y0} r={9} fill="#fff" /><Lb x={X0} y={Y0 + 58} s="1x" size={36} c={W(0.8)} /></g>
    {Array.from({ length: 24 }, (_, i) => { const u = i / 23; const on = g >= u - 0.001 && g > 0; return <circle key={i} cx={X0 + (X1 - X0) * u} cy={Y(u)} r={on ? 5 : 3} fill={on ? "#fff" : W(0.18)} opacity={on ? 0.9 : 0.6} />; })}
    {g > 0 && <path d={pts} fill="none" stroke="#fff" strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />}
    {g > 0 && <path d={pts} fill="none" stroke={POS} strokeWidth={16} strokeOpacity={0.12} strokeLinecap="round" />}
    {g > 0 && g < 1 && <circle cx={hx} cy={hy} r={13 + 3 * Math.sin(t * 8)} fill={POS} />}
    <g opacity={rp(t, b.four, 0.3)}>
      <Big x={1500} y={262} s={`+${f1(pc)}%`} size={120} c={POS} />
      <Lb x={1500} y={306} s="his money" size={32} c={W(0.6)} />
    </g>
    <g opacity={rp(t, b.four + 0.4, 0.3)}>
      <g transform={`translate(1500,660) scale(${pop(t, b.land)}) translate(-1500,-660)`}><Big x={1500} y={700} s={`≈ ${trades}`} size={150} /></g>
      <Lb x={1500} y={770} s="trades" size={40} c={W(0.75)} />
    </g>
    {t >= b.land && <Rings x={1500} y={650} t={t} at={b.land} c="#fff" R={200} n={2} />}
  </F>;
};

// ═════════ days · 1–2 setups a day → EstBand 117..234 trading days (axis: only "0").  b = {one, hundred, twenty, land, trading}
export const Days06: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const dots = [2, 1, 2, 2, 1, 2, 1, 2, 2]; const g = rp(t, b.hundred, b.land - b.hundred, EIO); const bx = 360, bw = 1200;
  return <F t={t} seed={19}>
    <g opacity={rp(t, b.one - 0.1, 0.35)} transform={`translate(0,${(1 - rp(t, b.one - 0.1, 0.5, EZ)) * 24})`}><Pill x={960} y={190} s="1–2 setups / day" size={42} /></g>
    {dots.map((n, i) => { const a = EZ(rp(t, b.one + 0.12 * i, 0.3)); const x = 290 + i * 167;
      return <g key={i} opacity={a} transform={`translate(${x},${330 + 6 * Math.sin(t * 1.8 + i)})`}>
        <rect x={-62} y={-52} width={124} height={104} rx={16} fill="rgba(4,9,13,0.5)" stroke={W(0.45)} strokeWidth={2} />
        {Array.from({ length: n }, (_, j) => <circle key={j} cx={n === 1 ? 0 : -20 + j * 40} cy={0} r={13} fill={GOLD} />)}
      </g>; })}
    <g opacity={rp(t, b.hundred - 0.3, 0.4)}><Flow t={t} x0={960} y0={400} x1={960} y1={600} n={5} c={W(0.5)} o={0.5} /></g>
    <Band7 x={bx} y={720} w={bw} t={t} o={rp(t, b.hundred - 0.4, 0.4)} g={g} lo={EST.trades.daysLo} hi={EST.trades.daysHi} axisMin={0} axisMax={300} fmt={(v) => `${Math.round(v)}`} col={C.peach} dashed h={74} axLab={false} loO={rp(t, b.twenty - 0.2, 0.3)} label="trading days" />
    <text x={bx} y={832} textAnchor="middle" fill={W(0.6)} fontFamily={display} fontSize={28} opacity={rp(t, b.hundred - 0.4, 0.4)}>0</text>
    {t >= b.land && <Rings x={bx + bw * (EST.trades.daysHi / 300)} y={720} t={t} at={b.land} c={C.peach} R={150} n={2} />}
  </F>;
};

// ═════════ bad · a day strip: 3 solid + 1 ghost loss mark, then "close all" lock.  b = {bad, three, or, four, losses, closes}
const Lock: React.FC<{ x: number; y: number; s?: number; c?: string; k?: number }> = ({ x, y, s = 1, c = C.peach, k = 1 }) =>
  <g transform={`translate(${x},${y}) scale(${s * (0.7 + 0.3 * k)})`} opacity={k}>
    <path d="M-30,-8 V-34 A30,30 0 0 1 30,-34 V-8" fill="none" stroke={c} strokeWidth={7} strokeLinecap="round" />
    <rect x={-46} y={-8} width={92} height={70} rx={14} fill="rgba(4,9,13,0.8)" stroke={c} strokeWidth={5} />
    <circle cy={22} r={9} fill={c} />
  </g>;
export const Bad06: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const SX = (i: number) => 220 + i * (1480 / 13); const marks = [[2, b.three], [4, b.or], [6, b.losses]] as const; const cl = EZ(rp(t, b.closes - 0.05, 0.4));
  const cur = lerp(SX(0), SX(7), rp(t, b.bad, b.closes - b.bad, (x: number) => x));
  return <F t={t} seed={21}>
    <g opacity={rp(t, b.bad - 0.1, 0.35)}><Pill x={560} y={250} s="a bad day" size={40} /></g>
    <line x1={200} x2={1720} y1={560} y2={560} stroke={W(0.3)} strokeWidth={2} />
    {Array.from({ length: 14 }, (_, i) => { const after = i > 6 && cl > 0; const a = rp(t, b.bad + 0.04 * i, 0.3);
      return <g key={i} opacity={a * (after ? 1 - 0.7 * cl : 1)}><circle cx={SX(i)} cy={560} r={20} fill="none" stroke={W(0.4)} strokeWidth={2} strokeDasharray={after ? "3 5" : undefined} /></g>; })}
    {marks.map(([i, tt], j) => { const a = EZ(rp(t, tt - 0.1, 0.3)); return a > 0 ? <g key={j} transform={`translate(${SX(i)},560) scale(${0.5 + 0.5 * a})`} opacity={a}>
      <circle r={26} fill={C.peach} fillOpacity={0.3} stroke={C.peach} strokeWidth={3.5} /><path d="M-11,-11 L11,11 M11,-11 L-11,11" stroke={C.peach} strokeWidth={4.5} strokeLinecap="round" /></g> : null; })}
    {(() => { const a = EZ(rp(t, b.four - 0.1, 0.3)); return a > 0 ? <g transform={`translate(${SX(8)},560) scale(${0.5 + 0.5 * a})`} opacity={a * 0.8}>
      <circle r={26} fill="none" stroke={C.peach} strokeWidth={3} strokeDasharray="5 5" /><path d="M-11,-11 L11,11 M11,-11 L-11,11" stroke={C.peach} strokeWidth={3} strokeLinecap="round" strokeDasharray="3 4" /></g> : null; })()}
    <g opacity={rp(t, b.three - 0.1, 0.3)}><Pill x={SX(5)} y={430} s="3–4 losses" size={38} /></g>
    {cl < 1 && <g opacity={rp(t, b.bad, 0.4)}><line x1={cur} x2={cur} y1={500} y2={620} stroke="#fff" strokeWidth={3} /><circle cx={cur} cy={560} r={7} fill="#fff" /></g>}
    <g transform={`translate(${shake(t, b.closes, 10)},0)`}><Lock x={SX(7)} y={690} s={1.5} k={cl} /></g>
    {t >= b.closes && <Rings x={SX(7)} y={700} t={t} at={b.closes} c={C.peach} R={180} n={2} />}
    <g opacity={rp(t, b.closes, 0.3)} transform={`translate(0,${(1 - rp(t, b.closes, 0.4, EZ)) * 20})`}><Pill x={SX(7)} y={872} s="close all" size={42} /></g>
  </F>;
};

// ═════════ cap · loss meter: 1% blocks, cap line labelled "3–4%".  b = {one, risk, caps, three, pct}
export const Cap06: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const x0 = 330, sw = 300, y = 570, h = 96; const lands = [b.one, b.risk, b.caps - 0.35, b.caps + 0.05]; const cap = EZ(rp(t, b.caps, 0.45)); const tag = rp(t, b.three, 0.3);
  return <F t={t} seed={23}>
    <g opacity={rp(t, b.one - 0.1, 0.35)} transform={`translate(0,${(1 - rp(t, b.one - 0.1, 0.5, EZ)) * 24})`}><Pill x={960} y={290} s="1% risk (assumed)" size={42} /></g>
    <rect x={x0} y={y - h / 2} width={sw * 4} height={h} rx={14} fill="rgba(4,9,13,0.5)" stroke={W(0.4)} strokeWidth={2.4} opacity={rp(t, b.one - 0.4, 0.4)} />
    {[1, 2, 3].map((i) => <line key={i} x1={x0 + sw * i} x2={x0 + sw * i} y1={y - h / 2} y2={y + h / 2} stroke={W(0.18)} strokeWidth={1.5} strokeDasharray="3 6" opacity={rp(t, b.one, 0.4)} />)}
    {lands.map((tt, i) => { const a = EZ(rp(t, tt - 0.05, 0.3)); const ghost = i === 3; return <g key={i} opacity={a} transform={`translate(0,${-(1 - a) * 120})`}>
      <rect x={x0 + 8 + sw * i} y={y - h / 2 + 8} width={sw - 16} height={h - 16} rx={10} fill={C.peach} fillOpacity={ghost ? 0.1 : 0.32} stroke={C.peach} strokeWidth={ghost ? 2.2 : 3} strokeDasharray={ghost ? "10 7" : undefined} strokeDashoffset={-t * 12} />
      <text x={x0 + sw * i + sw / 2} y={y + 11} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={34} opacity={ghost ? 0.5 : 1}>1%</text></g>; })}
    <g opacity={cap} transform={`translate(${(1 - cap) * 160},0)`}>
      <line x1={x0 + sw * 4 + 14} x2={x0 + sw * 4 + 14} y1={y - 120} y2={y + 120} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
      <line x1={x0 + sw * 4 + 14} x2={x0 + sw * 4 + 14} y1={y - 120} y2={y + 120} stroke={C.peach} strokeWidth={18} strokeOpacity={0.14} strokeLinecap="round" />
      <path d={`M${x0 + sw * 3},${y + 90} L${x0 + sw * 4},${y + 90}`} stroke={C.peach} strokeWidth={3} strokeDasharray="6 6" />
    </g>
    <g opacity={tag} transform={`translate(${x0 + sw * 3.5},${y - 190}) scale(${pop(t, b.three)}) translate(${-(x0 + sw * 3.5)},${-(y - 190)})`}><Big x={x0 + sw * 3.5} y={y - 160} s="3–4%" size={130} /></g>
    <Lb x={x0 + sw * 3.5} y={y + 190} s="a bad day, capped" size={34} c={W(0.65)} o={tag} />
    {t >= b.three && <Rings x={x0 + sw * 3.5} y={y - 195} t={t} at={b.three} c="#fff" R={180} n={2} />}
    <Flow t={t} x0={x0} y0={y + 150} x1={x0 + sw * 4} y1={y + 150} n={9} c={C.peach} o={0.3 * rp(t, b.one, 0.5)} />
  </F>;
};

// ═════════ caveat · three dim chips + "not included".  b = {est, fees, slip, streaks, not}
export const Caveat06: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const chips = [["fees", b.fees, 480], ["slippage", b.slip, 960], ["losing streaks", b.streaks, 1440]] as const;
  const ni = rp(t, b.not - 0.05, 0.35);
  return <Svg><Ambient t={t} seed={25} />
    <g transform={`translate(960,250) scale(${pop(t, b.est)}) translate(-960,-250)`}><EstimateTag x={960} y={250} t={t} e={rp(t, 0, 0.4, EZ)} size={96} /></g>
    {t >= b.est && <Rings x={960} y={250} t={t} at={b.est} c={C.peach} R={340} n={3} />}
    {chips.map(([s, tt, x], i) => { const a = EZ(rp(t, tt - 0.1, 0.4)); const w = s.length * 22 + 80; const yy = 560 + 8 * Math.sin(t * 1.6 + i * 1.7);
      return <g key={s} opacity={a * 0.95} transform={`translate(${x},${yy + (1 - a) * 40}) scale(${0.85 + 0.15 * a})`}>
        <rect x={-w / 2} y={-44} width={w} height={88} rx={44} fill="rgba(4,9,13,0.55)" stroke={W(0.5)} strokeWidth={2.4} strokeDasharray="10 8" strokeDashoffset={-t * 12} />
        <text y={13} textAnchor="middle" fill={W(0.75)} fontFamily={display} fontSize={44}>{s}</text></g>; })}
    <g opacity={ni} transform={`translate(0,${(1 - ni) * 24})`}>
      <Pill x={960} y={770} s="not included" size={46} bg={C.peach} />
      {chips.map(([, , x], i) => <path key={i} d={`M${x},640 V${720}`} stroke={C.peach} strokeWidth={2.4} strokeDasharray="4 7" />)}
    </g>
    <EstimateTag x={1660} y={96} t={t} size={30} />
  </Svg>;
};

// ═════════ hook · "So the math fits. But is the title true?"  b = {math, but, title}
export const Hook06: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const ck = EZ(rp(t, b.math, 0.4)); const ring = rp(t, b.title - 0.2, 0.9, EIO);
  return <F t={t} seed={27}>
    <TickRing x={960} y={520} r={330} t={t} n={12} major={1} c={C.peach} o={0.7} e={ring} spin={6} />
    <g transform={`translate(560,300) scale(${0.5 + 0.5 * ck})`} opacity={ck}><circle r={44} fill={POS} /><path d="M-18,2 L-5,16 L20,-14" fill="none" stroke="#0A0A0A" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></g>
    <Lb x={560} y={400} s="the math fits" size={36} c={W(0.75)} o={ck} />
    <QMark t={t} fs={false} at={b.but} x={960} y={520} size={360} />
    {t >= b.but && <Rings x={960} y={520} t={t} at={b.but} c={C.peach} R={380} n={3} />}
  </F>;
};
