// TN3 v1 · 07_brakes — native figures. Technique 3 of block 3: what broke (first prototype drained the demo account: gauge, NO numbers),
// auto-pause (3 alarms; drawdown line 20 % = his slide), epsilon (0.2 = 2 of 10 explore, 8 exploit; hypothetical, NO values on steps),
// the power cut (RAM, goldfish), the .bin save, the licence plate (NO number), "time for the test". Cells neutral. Labels <= 4 words.
import React from "react";
import { Lb, Big, Pill, dr, Glow, TickRing, count, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, C, display } from "../../bots/motifs";
import { TEAL } from "../../gpt2/hooks";
import { QMark } from "../../bots/story";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake, Strike } from "../../exits1/figs/01";
import { QTable } from "../kit";
import { SRC } from "../data";
import { F, PIn, Pop, Flow, Check, Bot, PauseG, burst, ray, sp } from "./08";

type B = Record<string, number>;
const deg = (a: number) => (a * Math.PI) / 180;
const arc = (cx: number, cy: number, r: number, a0: number, a1: number) => { const p0 = [cx + r * Math.cos(deg(a0)), cy + r * Math.sin(deg(a0))], p1 = [cx + r * Math.cos(deg(a1)), cy + r * Math.sin(deg(a1))];
  return `M${p0[0].toFixed(1)},${p0[1].toFixed(1)} A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${p1[0].toFixed(1)},${p1[1].toFixed(1)}`; };

/** technique tracker: 3 rings, the third (brakes) lit. */
export const Tracker: React.FC<{ t: number }> = ({ t }) => <g opacity={rp(t, 0, 0.3)}>
  {[0, 1, 2].map((i) => { const x = 120 + i * 78, y = 90; const cur = i === 2;
    return <g key={i}><circle cx={x} cy={y} r={28} fill={cur ? "rgba(233,199,123,0.18)" : "rgba(4,9,13,0.5)"} stroke={cur ? GOLD : W(0.4)} strokeWidth={cur ? 3 : 2} />
      {cur && <circle cx={x} cy={y} r={36 + 6 * ((t * 0.8) % 1)} fill="none" stroke={GOLD} strokeOpacity={0.4 * (1 - ((t * 0.8) % 1))} strokeWidth={2} />}
      <text x={x} y={y + 10} textAnchor="middle" fontFamily={display} fontSize={28} fill={cur ? GOLD : W(0.6)}>{i + 1}</text>
      {i < 2 && <line x1={x + 30} x2={x + 48} y1={y} y2={y} stroke={W(0.3)} strokeWidth={2} />}</g>; })}
</g>;
/** small persistent QTable thumbnail (rows 12) */
const Thumb: React.FC<{ t: number; x: number; y: number; o?: number }> = ({ t, x, y, o = 0.75 }) => <g opacity={o * rp(t, 0.1, 0.4)}>
  <QTable t={t} x={x} y={y} w={130} h={120} rows={12} headers={false} e={1.1} /></g>;
const T7: React.FC<{ t: number; seed?: number; thumb?: boolean; children?: React.ReactNode }> = ({ t, seed, thumb = true, children }) =>
  <F t={t} seed={seed}><Tracker t={t} />{thumb && <Thumb t={t} x={1700} y={50} />}{children}</F>;

/** alarm dial: 240° arc, ticks, needle v (0..1), limit tick at lim (0..1). */
const Dial: React.FC<{ x: number; y: number; r: number; t: number; e: number; lit: number; v: number; lim: number; limE: number; trip?: number; limLab?: string; limLabE?: number }> = ({ x, y, r, t, e, lit, v, lim, limE, trip = 0, limLab, limLabE = 0 }) => {
  if (e <= 0) return null; const A0 = 150, A1 = 390; const a = lerp(A0, A1, v); const la = lerp(A0, A1, lim); const col = trip > 0 ? C.peach : lit > 0 ? "#fff" : W(0.45);
  return <g opacity={c01(e)} transform={`translate(${x},${y}) scale(${0.85 + 0.15 * EZ(c01(e))}) translate(${-x},${-y})`}>
    <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.6)" />
    <path d={arc(x, y, r * 0.86, A0, A1)} fill="none" stroke={W(0.25)} strokeWidth={r * 0.06} strokeLinecap="round" />
    {lit > 0 && <path d={arc(x, y, r * 0.86, A0, Math.max(A0 + 0.5, a))} fill="none" stroke={trip > 0 ? C.peach : GOLD} strokeWidth={r * 0.06} strokeLinecap="round" opacity={lit} />}
    {Array.from({ length: 25 }, (_, i) => { const aa = deg(lerp(A0, A1, i / 24)); const L = i % 4 === 0 ? 0.14 : 0.07; return <line key={i} x1={x + Math.cos(aa) * r} y1={y + Math.sin(aa) * r} x2={x + Math.cos(aa) * r * (1 - L)} y2={y + Math.sin(aa) * r * (1 - L)} stroke={W(0.5)} strokeWidth={1.4} />; })}
    <g opacity={limE}><line x1={x + Math.cos(deg(la)) * r * 0.7} y1={y + Math.sin(deg(la)) * r * 0.7} x2={x + Math.cos(deg(la)) * r * 1.12} y2={y + Math.sin(deg(la)) * r * 1.12} stroke={C.peach} strokeWidth={6} strokeLinecap="round" />
      {limLab && <g opacity={limLabE}><Pill x={x + Math.cos(deg(la)) * r * 1.42} y={y + Math.sin(deg(la)) * r * 1.42} s={limLab} bg={C.peach} size={44} /></g>}</g>
    <line x1={x} y1={y} x2={x + Math.cos(deg(a)) * r * 0.74} y2={y + Math.sin(deg(a)) * r * 0.74} stroke={col} strokeWidth={5} strokeLinecap="round" />
    <circle cx={x} cy={y} r={r * 0.08} fill={col} />
    <circle cx={x} cy={y} r={r + 10} fill="none" stroke={col} strokeOpacity={0.2 + 0.15 * Math.sin(t * 3 + x)} strokeWidth={2} strokeDasharray="4 9" strokeDashoffset={-t * 12} />
  </g>;
};

// ═════════ r · technique three: the brakes (disc + caliper), "what broke".  b = {three, brakes, what, broke}
export const Tech07: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cx = 960, cy = 450; const clamp = EZ(rp(t, b.brakes - 0.1, 0.35)); const spin = t < b.brakes ? t * 160 : b.brakes * 160 + (1 - Math.exp(-(t - b.brakes) * 2)) * 40;
  const crack = rp(t, b.broke - 0.05, 0.4);
  return <T7 t={t} seed={71}>
    <TickRing x={cx} y={cy} r={260} t={t} n={96} major={8} c={GOLD} o={0.5} e={rp(t, 0, 0.7, EIO)} spin={10} />
    <g transform={`translate(${cx},${cy}) rotate(${spin})`} opacity={rp(t, 0, 0.4)}>
      <circle r={200} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={3} /><circle r={70} fill="none" stroke="#fff" strokeWidth={3} />
      {Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * 140} cy={Math.sin(a) * 140} r={12} fill="none" stroke={W(0.7)} strokeWidth={2.4} />; })}
      {Array.from({ length: 5 }, (_, i) => { const a = (i / 5) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * 40} cy={Math.sin(a) * 40} r={7} fill={W(0.7)} />; })}
    </g>
    {/* caliper clamps on "brakes" */}
    <g transform={`translate(${cx + 160 + (1 - clamp) * 140},${cy - 160 - (1 - clamp) * 140}) rotate(45)`} opacity={rp(t, b.brakes - 0.2, 0.2)}>
      <rect x={-50} y={-90} width={100} height={180} rx={26} fill="rgba(4,9,13,0.85)" stroke={C.peach} strokeWidth={5} /><rect x={-34} y={-70} width={68} height={140} rx={16} fill={C.peach} fillOpacity={0.25} /></g>
    {burst(t, b.brakes, cx + 150, cy - 150, C.peach, 220, 3)}
    <PIn t={t} at={b.three} x={960} y={790} s="technique three" bg={GOLD} size={40} />
    <PIn t={t} at={b.brakes} x={1530} y={450} s="the brakes" bg={C.peach} size={54} />
    <PIn t={t} at={b.what} x={400} y={450} s="what broke?" size={46} />
    {crack > 0 && <g>{dr(`M${cx - 190},${cy + 40} L${cx - 90},${cy - 10} L${cx - 40},${cy + 50} L${cx + 40},${cy - 30} L${cx + 110},${cy + 20}`, crack, NEG, 5)}</g>}
    {burst(t, b.broke, cx - 40, cy + 10, NEG, 200, 2)}
  </T7>;
};

// ═════════ a-b · first prototype: started well, then slowly drained the demo account (axis-less line -> coral gauge, NO numbers).
// b = {first, proto, started, well, slowly, drained, demo}
export const Proto07: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  // NO series here (no source data): only the demo-account gauge, full on "started well", draining "slowly". No numbers.
  const up = EZ(rp(t, b.started - 0.2, Math.max(0.4, b.well - b.started + 0.4))); const down = rp(t, b.slowly - 0.1, Math.max(0.6, b.demo - b.slowly + 0.6), EIO);
  const lvl = lerp(0.35, 1, up) * (1 - 0.9 * down); const gx = 960, gy = 450, gr = 210; const A0 = 150, A1 = 390; const end = deg(lerp(A0, A1, lvl));
  return <T7 t={t} seed={73}>
    <Bot x={330} y={450} t={t} c={down > 0.5 ? NEG : "#fff"} e={EZ(rp(t, 0.02, 0.4))} />
    <PIn t={t} at={b.proto} x={330} y={620} s="first prototype" bg={NEG} size={38} />
    <Flow t={t} x0={420} y0={450} x1={gx - gr - 30} y1={gy} n={5} c={down > 0 ? NEG : POS} o={0.5} />
    {/* the demo-account gauge: fills on "started well", drains slowly (no numbers) */}
    <g opacity={rp(t, 0.05, 0.4)}>
      <TickRing x={gx} y={gy} r={gr + 40} t={t} n={72} major={6} c={down > 0 ? NEG : POS} o={0.35} spin={6} />
      <path d={arc(gx, gy, gr, A0, A1)} fill="none" stroke={W(0.16)} strokeWidth={34} strokeLinecap="round" />
      <path d={arc(gx, gy, gr, A0, Math.max(A0 + 1, lerp(A0, A1, lvl)))} fill="none" stroke={down > 0 ? NEG : POS} strokeWidth={34} strokeLinecap="round" />
      <path d={arc(gx, gy, gr, A0, Math.max(A0 + 1, lerp(A0, A1, lvl)))} fill="none" stroke={down > 0 ? NEG : POS} strokeOpacity={0.12} strokeWidth={70} strokeLinecap="round" />
      <circle cx={gx} cy={gy} r={70} fill="rgba(4,9,13,0.7)" stroke={W(0.4)} strokeWidth={2} />
      <path d={`M${gx - 26},${gy - 10} h52 M${gx - 26},${gy + 14} h52`} stroke={W(0.6)} strokeWidth={3.4} strokeLinecap="round" />
    </g>
    {/* slow drips falling from the gauge's edge while it drains */}
    {down > 0 && down < 1 && [0, 1, 2].map((i) => { const u = ((t * 0.5) + i / 3) % 1; const x = gx + Math.cos(end) * gr, y = gy + Math.sin(end) * gr;
      return <circle key={i} cx={x} cy={y + 20 + u * 160} r={6 * (1 - u) + 2} fill={NEG} opacity={(1 - u) * 0.8} />; })}
    {burst(t, b.well, gx, gy, POS, 280, 2)}
    <PIn t={t} at={b.well} x={gx} y={170} s="started well" bg={POS} size={38} />
    <PIn t={t} at={b.slowly} x={1510} y={450} s="slowly" size={40} />
    <g opacity={rp(t, b.slowly - 0.1, 0.3)} transform="translate(1510,330)"><circle r={42} fill="none" stroke={W(0.6)} strokeWidth={3} />
      <line x1={0} y1={0} x2={Math.cos(t * 0.8 - 1.57) * 30} y2={Math.sin(t * 0.8 - 1.57) * 30} stroke={W(0.8)} strokeWidth={3} strokeLinecap="round" /></g>
    <PIn t={t} at={b.demo} x={gx} y={760} s="demo account" bg={NEG} size={42} />
    {burst(t, b.drained, gx, gy, NEG, 300, 3)}
  </T7>;
};

// ═════════ c · fine in normal conditions; one violent move, and it unravelled.  b = {normal, violent, move, unr}
export const Violent07: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  // NO price series (no source data): "normal" = a calm metronome of evenly pulsing dots; "violent move" = a lightning-bolt ICON.
  const Y = 470; const sp1 = sp(t, b.violent); const bolt = "M1210,170 L1130,470 L1215,470 L1150,780 L1330,400 L1240,400 L1300,170 Z";
  const un = EZ(rp(t, b.unr - 0.05, 0.8)); const bx = 1650, by = 470;
  return <T7 t={t} seed={75}>
    <rect x={200} y={Y - 70} width={900} height={140} rx={16} fill={POS} fillOpacity={0.05} stroke={POS} strokeOpacity={0.4} strokeWidth={2} strokeDasharray="10 9" strokeDashoffset={-t * 12} opacity={rp(t, b.normal - 0.2, 0.4)} />
    <g opacity={(1 - 0.5 * un) * rp(t, 0, 0.5)}>{Array.from({ length: 16 }, (_, i) => { const ph = (t * 1.2 - i * 0.12) % 1; const k = ph < 0 ? 0 : 1 - Math.abs(ph - 0.5) * 2;
      return <circle key={i} cx={250 + i * 54} cy={Y} r={7 + 5 * k} fill="#fff" opacity={0.35 + 0.5 * k} />; })}</g>
    {sp1 > 0 && <g opacity={rp(t, b.violent - 0.02, 0.1)} transform={`translate(${1230 + shake(t, b.violent, 16)},475) scale(${sp1}) translate(-1230,-475)`}>
      <path d={bolt} fill={NEG} fillOpacity={0.18} stroke={NEG} strokeWidth={5} strokeLinejoin="round" /><path d={bolt} fill="none" stroke={NEG} strokeOpacity={0.15} strokeWidth={18} strokeLinejoin="round" /></g>}
    {burst(t, b.violent, 1230, 475, NEG, 320, 3)}
    <PIn t={t} at={b.normal} x={650} y={300} s="normal: fine" bg={POS} size={40} />
    <PIn t={t} at={b.move} x={1300} y={860} s="one violent move" bg={NEG} size={40} />
    {/* the bot unravels: parts drift apart */}
    <g opacity={rp(t, 0.1, 0.4)}>
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([dx, dy], i) => <g key={i} transform={`translate(${dx * 120 * un + Math.sin(t * 3 + i) * 6 * un},${dy * 100 * un}) rotate(${dx * dy * 40 * un} ${bx} ${by})`}>
        <path d={`M${bx},${by} h${dx * 64} v${dy * 52}`} fill="none" stroke={un > 0 ? NEG : "#fff"} strokeWidth={3.2} transform={`translate(${-dx * 0},0)`} />
        <path d={`M${bx + dx * 64},${by} v${dy * 52} h${-dx * 40}`} fill="none" stroke={un > 0 ? NEG : "#fff"} strokeWidth={3.2} /></g>)}
      <circle cx={bx - 25 - 60 * un} cy={by - 8} r={10} fill={un > 0 ? NEG : "#fff"} /><circle cx={bx + 25 + 60 * un} cy={by - 8 + 40 * un} r={10} fill={un > 0 ? NEG : "#fff"} />
    </g>
    <PIn t={t} at={b.unr} x={bx} y={680} s="unravelled" bg={NEG} size={40} />
    {burst(t, b.unr, bx, by, NEG, 240, 3)}
  </T7>;
};

// ═════════ d-i · auto-pause: three alarms, any one trips -> the table stops.  b = {fix, auto, three, alarms, dd, limit, win, minimum, trades, pf, thr, any, trips, stops}
export const Pause07: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const ph2 = EIO(rp(t, b.three - 0.2, 0.6)); const ph3 = EIO(rp(t, b.trips + 0.1, 0.6));
  const ps = lerp(1.6, 0.45, ph2); const px = 960, py = lerp(440, 150, ph2);
  const Dx = [480, 960, 1440]; const Dy = lerp(470, 280, ph3); const Ds = lerp(1, 0.62, ph3);
  const labs = ["drawdown", "win rate", "profit factor"]; const lit = [b.dd, b.win, b.pf]; const lims = [b.limit, b.minimum, b.thr]; const limV = [0.72, 0.3, 0.32];
  const trip = rp(t, b.trips - 0.05, 0.3); const ddV = lerp(0.4 + 0.05 * Math.sin(t * 2), 0.8, EZ(rp(t, b.any, Math.max(0.3, b.trips - b.any))));
  const vs = [ddV, 0.55 + 0.05 * Math.sin(t * 1.7 + 1), 0.6 + 0.05 * Math.sin(t * 2.1 + 2)];
  const grey = rp(t, b.stops - 0.2, 0.5);
  return <T7 t={t} seed={77} thumb={ph3 <= 0}>
    <PIn t={t} at={b.fix} x={720} y={790} s="his fix" size={40} o={1 - ph2} />
    <PIn t={t} at={b.auto} x={1180} y={790} s="auto-pause" bg={GOLD} size={46} o={1 - ph2} />
    <g opacity={1 - ph3}><PauseG x={px} y={py} s={ps * (t < b.auto ? 0.7 + 0.3 * rp(t, b.fix, 0.6) : 0.92 + 0.08 * slam(t, b.auto))} t={t} k={rp(t, b.fix - 0.1, 0.4)} /></g>
    {burst(t, b.auto, 960, 440, GOLD, 300, 3)}
    {Dx.map((x, i) => { const e = rp(t, b.three + i * 0.15, 0.4); const l = rp(t, lit[i] - 0.1, 0.3); const xx = lerp(x, 960 + (x - 960) * 0.75, ph3);
      return <g key={i} transform={`translate(${xx},${Dy}) scale(${Ds}) translate(${-xx},${-Dy})`}>
        <Dial x={xx} y={Dy} r={150} t={t} e={e} lit={l} v={vs[i]} lim={limV[i]} limE={rp(t, lims[i] - 0.1, 0.3)} trip={i === 0 ? trip : 0} />
        <g opacity={e * (0.45 + 0.55 * l)}><Pill x={xx} y={Dy + 215} s={labs[i]} bg={i === 0 && trip > 0 ? C.peach : l > 0 ? "#fff" : W(0.6)} size={lerp(38, 50, ph3)} /></g>
        {burst(t, lit[i], xx, Dy, GOLD, 220, 2)}
      </g>; })}
    {/* "after enough trades": a row of trade dots filling under the win-rate dial (no count) */}
    <g opacity={rp(t, b.minimum, 0.3) * (1 - ph3)}>{Array.from({ length: 14 }, (_, i) => <circle key={i} cx={960 - 182 + i * 28} cy={790} r={7} fill={GOLD} opacity={rp(t, b.minimum + 0.1 + i * ((b.trades - b.minimum + 0.2) / 14), 0.15)} />)}</g>
    {burst(t, b.trips, Dx[0], Dy, C.peach, 260, 3)}
    {/* the table greys, a big pause over it */}
    <g opacity={ph3}>
      <g opacity={lerp(1, 0.3, grey)}><QTable t={t} x={800} y={470} w={320} h={300} rows={30} headers={false} e={1.1} scan={grey < 0.5} /></g>
      <PauseG x={960} y={620} s={t >= b.stops ? 0.92 + 0.08 * slam(t, b.stops) : 0.8} c={GOLD} t={t} k={rp(t, b.stops - 0.1, 0.25)} />
    </g>
    {burst(t, b.stops, 960, 620, GOLD, 320, 3)}
    <PIn t={t} at={b.stops} x={1450} y={620} s="stops itself" bg={GOLD} size={44} />
    <PIn t={t} at={b.any} x={470} y={620} s="any one trips" bg={C.peach} size={40} />
  </T7>;
};

// ═════════ j-k · his slide: the drawdown line at 20 %; the pause warns you (bell), you keep the wheel.
// b = {slide, dd, line, twenty, pct, pause, replace, you, warns, you2}
export const Limit07: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const dx = 620, dy = 480, dr0 = 230; const v20 = count(t, b.line, Math.max(0.3, b.pct - b.line), SRC.alarms.drawdownLine);
  const swing = t >= b.warns ? 18 * Math.sin((t - b.warns) * 12) * Math.exp(-(t - b.warns) * 1.2) : 0;
  return <T7 t={t} seed={79}>
    <PIn t={t} at={b.slide} x={dx} y={150} s="his slide" size={36} />
    <Dial x={dx} y={dy} r={dr0} t={t} e={rp(t, 0, 0.4)} lit={rp(t, b.dd - 0.1, 0.3)} v={0.38 + 0.05 * Math.sin(t * 1.6)} lim={0.72} limE={rp(t, b.line - 0.1, 0.3)} limLab="20%" limLabE={rp(t, b.pct - 0.05, 0.2)} />
    {ray(t, b.pct, dx, dy + 95, C.peach, 160)}
    {t >= b.line - 0.05 && <g><rect x={dx - 120} y={dy + 40} width={240} height={110} rx={18} fill="rgba(4,9,13,0.85)" /><Big x={dx} y={dy + 130} s={`${Math.round(v20)}%`} size={100} c={C.peach} /></g>}
    <PIn t={t} at={b.dd} x={dx} y={830} s="drawdown limit" bg={C.peach} size={40} />
    {/* right: pause -> bell -> you (holding the wheel) */}
    <g opacity={rp(t, b.pause - 0.1, 0.3)}><PauseG x={1180} y={310} s={0.62} t={t} k={1} /></g>
    {dr("M1260,310 L1380,310", rp(t, b.pause + 0.2, 0.4), W(0.5), 2.6)}
    <g opacity={rp(t, b.replace - 0.2, 0.4)} transform={`translate(1500,310) rotate(${swing})`}>
      <path d="M-56,40 C-56,-30 -40,-64 0,-64 C40,-64 56,-30 56,40 L70,56 H-70 Z" fill="rgba(4,9,13,0.8)" stroke={GOLD} strokeWidth={4} strokeLinejoin="round" />
      <circle cy={74} r={12} fill={GOLD} /><circle cy={-74} r={8} fill={GOLD} /></g>
    {t >= b.warns && <Rings x={1500} y={300} t={t} at={b.warns} c={GOLD} R={160} n={3} />}
    {/* you: a person still holding the wheel */}
    <g opacity={rp(t, b.you - 0.15, 0.4)} transform={`translate(1340,${620 + 4 * Math.sin(t * 2)})`}>
      <circle r={140} fill="none" stroke={POS} strokeWidth={2.4} strokeDasharray="6 8" strokeDashoffset={-t * 12} />
      <circle cy={-70} r={30} fill="none" stroke="#fff" strokeWidth={3.4} /><path d="M-50,30 C-50,-20 50,-20 50,30" fill="none" stroke="#fff" strokeWidth={3.4} />
      <g transform={`translate(0,62) rotate(${10 * Math.sin(t * 1.4)})`}><circle r={52} fill="none" stroke={POS} strokeWidth={5} /><path d="M-52,0 H52 M0,0 V52" stroke={POS} strokeWidth={4} /><circle r={10} fill={POS} /></g>
    </g>
    <PIn t={t} at={b.you} x={1070} y={620} s="you" bg={POS} size={44} />
    {burst(t, b.you, 1340, 620, POS, 200, 2)}
    <PIn t={t} at={b.warns} x={1500} y={140} s="warns you" bg={GOLD} size={42} />
  </T7>;
};

// ═════════ l · a bot that repeats what worked never finds anything better.  b = {problem, bot, repeats, worked, never, better}
export const Repeat07: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const ox = 900, oy = 460, orr = 150; const lap = t * 2.6; const ae = rp(t, b.repeats - 0.2, 0.4);
  return <T7 t={t} seed={81} thumb={false}>
    <PIn t={t} at={b.problem} x={960} y={130} s="next problem" size={38} />
    <QTable t={t} x={250} y={240} w={330} h={460} rows={20} headers={false} e={1.1 * rp(t, 0, 0.6)} hl={6} hlE={0.8 * rp(t, b.worked - 0.1, 0.3)} hlCol={POS} />
    <Bot x={ox} y={oy} t={t} s={0.7} e={rp(t, b.bot - 0.2, 0.4)} />
    <g opacity={ae}><circle cx={ox} cy={oy} r={orr} fill="none" stroke={POS} strokeOpacity={0.5} strokeWidth={3} strokeDasharray="10 10" strokeDashoffset={-t * 30} />
      <g transform={`translate(${ox},${oy}) rotate(${lap * 57.3})`}><path d={`M${orr - 18},-6 l18,22 l18,-22`} fill={POS} /></g>
      {dr(`M580,${240 + 6.5 * 23} C700,${240 + 6.5 * 23} 720,${oy - orr} ${ox},${oy - orr}`, rp(t, b.worked - 0.1, 0.5), POS, 2.4)}</g>
    <PIn t={t} at={b.repeats} x={ox} y={oy + orr + 70} s="repeats" bg={POS} size={42} />
    {/* the unexplored field: dashed cells, a better option that is never found */}
    <g opacity={rp(t, b.never - 0.3, 0.5)}>{Array.from({ length: 20 }, (_, i) => { const r = Math.floor(i / 5), c = i % 5; return <rect key={i} x={1220 + c * 104} y={280 + r * 84} width={90} height={70} rx={10} fill="none" stroke={W(0.3 + 0.1 * Math.sin(t * 2 + i))} strokeWidth={2} strokeDasharray="6 7" />; })}
      <g opacity={0.25 + 0.15 * Math.sin(t * 3)} transform={`translate(1480,450) rotate(${t * 20})`}><path d="M0,-34 L10,-10 L34,-10 L14,6 L22,32 L0,16 L-22,32 L-14,6 L-34,-10 L-10,-10 Z" fill="none" stroke={GOLD} strokeWidth={3} /></g></g>
    <PIn t={t} at={b.never} x={1480} y={700} s="never finds better" bg={C.peach} size={38} />
    <QMark t={t} fs={false} at={Math.max(0.05, b.better - 0.3)} x={1480} y={450} size={130} />
  </T7>;
};

// ═════════ m-o · epsilon: a fork between random and best known.  b = {added, eps, prob, picks, random, other, best, action}
export const Eps07: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const ex = 360, ey = 460, fx = 880, fy = 460; const coin = rp(t, b.prob - 0.1, 0.4); const ru = EZ(rp(t, b.picks - 0.1, 0.5)); const bu = EZ(rp(t, b.other - 0.1, 0.5));
  return <T7 t={t} seed={83}>
    <TickRing x={ex} y={ey} r={150} t={t} n={60} major={6} c={GOLD} o={0.6} e={rp(t, b.eps - 0.3, 0.6)} spin={10} />
    {t >= b.eps - 0.05 ? <g transform={`translate(${ex},${ey}) scale(${0.92 + 0.08 * slam(t, b.eps)})`}><Big x={0} y={70} s="ε" size={220} c={GOLD} /></g>
      : <circle cx={ex} cy={ey} r={70} fill="none" stroke={W(0.35)} strokeWidth={2} strokeDasharray="8 8" strokeDashoffset={-t * 14} />}
    {burst(t, b.eps, ex, ey, GOLD, 260, 3)}
    <PIn t={t} at={b.added} x={ex} y={690} s="he added" size={36} />
    <PIn t={t} at={b.eps} x={ex} y={770} s="epsilon" bg={GOLD} size={42} />
    {dr(`M${ex + 160},${ey} L${fx - 60},${fy}`, rp(t, 0.2, 0.6), W(0.6), 3)}
    {/* coin flip at the fork */}
    <g opacity={coin} transform={`translate(${fx},${fy})`}><ellipse rx={50 * Math.abs(Math.cos(t * 5))+ 4} ry={50} fill={GOLD} fillOpacity={0.2} stroke={GOLD} strokeWidth={3} /></g>
    <PIn t={t} at={b.prob} x={fx} y={600} s="probability ε" size={34} />
    {/* branch up: random (dice) */}
    {dr(`M${fx + 50},${fy - 20} C${fx + 200},${fy - 40} ${fx + 220},300 1320,290`, ru, GOLD, 3)}
    <Flow t={t} x0={fx + 60} y0={fy - 40} x1={1300} y1={290} n={5} c={GOLD} o={0.5 * ru} />
    <g opacity={ru} transform={`translate(1430,290) rotate(${t * 60})`}>
      <rect x={-60} y={-60} width={120} height={120} rx={22} fill="rgba(4,9,13,0.8)" stroke={GOLD} strokeWidth={4} />
      {[[-28, -28], [28, 28], [0, 0], [28, -28], [-28, 28]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9} fill={GOLD} />)}</g>
    <PIn t={t} at={b.random} x={1430} y={150} s="random" bg={GOLD} size={42} />
    {burst(t, b.random, 1430, 290, GOLD, 200, 2)}
    {/* branch down: best known (the table's best cell) */}
    {dr(`M${fx + 50},${fy + 20} C${fx + 200},${fy + 40} ${fx + 220},640 1290,650`, bu, POS, 6)}
    <g opacity={bu}><QTable t={t} x={1310} y={580} w={260} h={140} rows={6} headers={false} e={1.1} hl={2} hlE={0.9} hlCol={POS} scan={false} /></g>
    <PIn t={t} at={b.best} x={1440} y={810} s="best known" bg={POS} size={42} />
    {burst(t, b.best, 1440, 650, POS, 200, 2)}
  </T7>;
};

// ═════════ p-q · epsilon 0.2: 2 of 10 explore, 8 exploit; it starts high and falls over time.  b = {eps, two, two2, ten, explore, eight, exploit, high, falls, time}
export const Ten07: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const E = SRC.epsilon; const Y = 450; const X = (i: number) => 960 + (i - 4.5) * 118;
  const st = rp(t, b.high - 0.3, 0.6); const ball = rp(t, b.falls - 0.1, Math.max(0.5, b.time - b.falls + 0.6), EIO);
  const steps = 6; const sx = 640, sy = 700, sw = 110, sh = 26; const stair = Array.from({ length: steps }, (_, i) => `${i ? "L" : "M"}${sx + i * sw},${sy + i * sh} L${sx + (i + 1) * sw},${sy + i * sh}`).join(" ") ;
  const bi = Math.min(steps - 1, Math.floor(ball * steps)); const bx = sx + (ball * steps) * sw, by = sy + bi * sh - 16;
  return <T7 t={t} seed={85}>
    <g opacity={rp(t, b.eps - 0.1, 0.3)}><Big x={900} y={260} s="ε =" size={130} c={GOLD} a="end" /></g>
    {ray(t, b.two, 1080, 215, "#fff", 160)}
    {t >= b.two - 0.03 ? <g transform={`translate(1000,215) scale(${0.92 + 0.08 * slam(t, b.two)})`}><Big x={0} y={45} s={E.example.toFixed(1)} size={130} c="#fff" a="start" /></g>
      : <rect x={930} y={150} width={220} height={130} rx={18} fill="none" stroke={W(0.35)} strokeWidth={2} strokeDasharray="8 8" strokeDashoffset={-t * 14} opacity={rp(t, b.eps, 0.3)} />}
    {Array.from({ length: E.of }, (_, i) => { const ex = i < E.explore; const on = ex ? rp(t, b.two2 + i * 0.08, 0.2) : rp(t, b.eight + (i - 2) * 0.045, 0.15); const c = ex ? GOLD : POS; const app = rp(t, 0.3 + i * 0.05, 0.3);
      return <g key={i} opacity={app} transform={`translate(${X(i)},${Y + 5 * Math.sin(t * 2.5 + i)})`}>
        <circle r={38} fill={c} fillOpacity={0.3 * on} stroke={on > 0 ? c : W(0.45)} strokeWidth={3} /><circle r={14 * on} fill={c} /></g>; })}
    <g opacity={rp(t, b.ten - 0.1, 0.3)}><path d={`M${X(0) - 40},${Y + 60} v16 H${X(9) + 40} v-16`} fill="none" stroke={W(0.5)} strokeWidth={2.4} /><Lb x={X(9) + 100} y={Y + 14} s="of 10" size={40} c={W(0.8)} /></g>
    <PIn t={t} at={b.explore} x={(X(0) + X(1)) / 2} y={Y + 140} s="2 explore" bg={GOLD} size={42} />
    <PIn t={t} at={b.eight} x={(X(2) + X(9)) / 2} y={Y + 140} s="8 exploit" bg={POS} size={42} />
    {burst(t, b.two2, (X(0) + X(1)) / 2, Y, GOLD, 160, 2)}{burst(t, b.eight, (X(2) + X(9)) / 2, Y, POS, 300, 2)}
    {/* falls over time: a descending staircase (no values on the steps) */}
    <g opacity={st}>{dr(stair, st, W(0.7), 3)}
      {st > 0.5 && <g><circle cx={Math.min(bx, sx + steps * sw)} cy={by} r={14} fill={GOLD} /><text x={Math.min(bx, sx + steps * sw)} y={by - 26} textAnchor="middle" fontFamily={display} fontSize={34} fill={GOLD}>ε</text></g>}</g>
    <PIn t={t} at={b.high} x={480} y={720} s="starts high" size={34} />
    <PIn t={t} at={b.falls} x={1480} y={850} s="falls over time" size={38} />
  </T7>;
};

// ═════════ r2-s · the power cut: lights out, the table fades; RAM; goldfish.  b = {power, out, weeks, gone, bot, ram, memory, fish}
export const Power07: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const off = rp(t, b.out - 0.05, 0.25); const flick = t > b.out - 0.4 && t < b.out ? (Math.sin(t * 80) > 0 ? 1 : 0.2) : 1; const gone = EZ(rp(t, b.gone - 0.2, 0.6));
  const fsw = t * 1.3; const fx = 1480 + 60 * Math.cos(fsw), fy = 650 + 18 * Math.sin(fsw * 2); const dir = Math.sin(fsw) > 0 ? -1 : 1;
  return <T7 t={t} seed={87} thumb={false}>
    {/* bulb */}
    <g transform="translate(400,380)">
      <circle r={90} fill={GOLD} fillOpacity={0.18 * (1 - off) * flick} /><circle r={130} fill="none" stroke={GOLD} strokeOpacity={0.25 * (1 - off) * flick} strokeWidth={2} />
      <path d="M-46,20 C-80,-20 -60,-90 0,-90 C60,-90 80,-20 46,20 L36,60 H-36 Z" fill="rgba(4,9,13,0.6)" stroke={off > 0.5 ? W(0.35) : GOLD} strokeWidth={4} strokeLinejoin="round" />
      <path d="M-30,76 H30 M-24,92 H24" stroke={W(0.6)} strokeWidth={4} strokeLinecap="round" />
      <path d="M-14,40 L-6,-20 L6,-20 L14,40" fill="none" stroke={off > 0.5 ? W(0.3) : GOLD} strokeWidth={2.4} />
    </g>
    <PIn t={t} at={b.power} x={400} y={590} s="power cut" bg={GOLD} size={40} />
    {burst(t, b.out, 400, 380, W(0.8), 200, 2)}
    {/* the table: weeks of learning, gone */}
    <g opacity={lerp(1, 0.18, gone)} transform={`translate(960,450) scale(${lerp(1, 0.94, gone)}) translate(-960,-450)`}>
      <QTable t={t} x={780} y={210} w={360} h={460} rows={40} headers={false} e={1.1} hl={14} hlE={0.6 * (1 - gone)} scan={gone < 0.5} /></g>
    {gone > 0 && <rect x={770} y={200} width={380} height={480} rx={14} fill="none" stroke={W(0.4)} strokeWidth={2.4} strokeDasharray="10 10" strokeDashoffset={-t * 14} opacity={gone} />}
    <PIn t={t} at={b.weeks} x={960} y={790} s="weeks of learning" size={40} />
    <Strike x0={780} y0={790} x1={1140} y1={780} e={rp(t, b.gone, 0.3)} c={C.peach} sw={7} />
    <PIn t={t} at={b.gone} x={960} y={870} s="gone" bg={C.peach} size={36} />
    {/* RAM chip */}
    <g opacity={rp(t, b.bot - 0.1, 0.4)} transform="translate(1480,300)">
      <rect x={-130} y={-50} width={260} height={100} rx={10} fill="rgba(4,9,13,0.8)" stroke="#fff" strokeWidth={3} />
      {Array.from({ length: 9 }, (_, i) => <line key={i} x1={-112 + i * 28} x2={-112 + i * 28} y1={50} y2={70} stroke={W(0.7)} strokeWidth={4} />)}
      {[0, 1, 2].map((i) => <rect key={i} x={-110 + i * 78} y={-30} width={62} height={60} rx={6} fill={W(0.06)} stroke={W(0.5)} strokeWidth={1.6} />)}
      <g opacity={rp(t, b.ram - 0.05, 0.25)}><text y={16} textAnchor="middle" fontFamily={display} fontSize={48} fill={GOLD} letterSpacing="0.1em">RAM</text></g>
    </g>
    {burst(t, b.ram, 1480, 300, GOLD, 200, 2)}
    {/* goldfish in a bowl */}
    <g opacity={rp(t, b.memory - 0.1, 0.4)}>
      <circle cx={1480} cy={650} r={130} fill="none" stroke={W(0.5)} strokeWidth={2.6} /><path d="M1365,600 H1595" stroke={TEAL} strokeOpacity={0.5} strokeWidth={2} strokeDasharray="8 6" strokeDashoffset={t * 10} />
      <g transform={`translate(${fx},${fy}) scale(${dir},1)`}><path d="M-40,0 C-20,-26 24,-26 36,0 C24,26 -20,26 -40,0 Z" fill={GOLD} fillOpacity={0.25} stroke={GOLD} strokeWidth={3} />
        <path d="M-40,0 L-62,-18 L-58,0 L-62,18 Z" fill="none" stroke={GOLD} strokeWidth={3} strokeLinejoin="round" /><circle cx={20} cy={-6} r={4} fill="#fff" /></g>
      {[0, 1, 2].map((i) => { const u = ((t * 0.7) + i / 3) % 1; return <circle key={i} cx={fx + 40 * -dir + 6 * Math.sin(u * 9)} cy={fy - 20 - u * 80} r={4 + 3 * u} fill="none" stroke={W(0.6)} strokeWidth={1.6} opacity={1 - u} />; })}
    </g>
    <PIn t={t} at={b.fish} x={1480} y={850} s="goldfish memory" bg={GOLD} size={38} />
    {/* lights-out wash */}
    <rect x={0} y={0} width={1920} height={1080} fill="#000" opacity={0.28 * off * (1 - rp(t, b.weeks, 0.8))} />
  </T7>;
};

// ═════════ t · saved to a file (.bin): table, epsilon, trades, reward fly in.  b = {table, eps, trade, reward, saved, file}
export const Save07: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const items = [{ s: "table", at: b.table, c: POS }, { s: "epsilon", at: b.eps, c: GOLD }, { s: "trades", at: b.trade, c: TEAL }, { s: "reward", at: b.reward, c: C.peach }];
  const fx = 1320, fy = 200, fw = 360, fh = 500; const fl = rp(t, b.file - 0.1, 0.3); const prog = rp(t, b.saved - 0.1, Math.max(0.4, b.file - b.saved + 0.6), EIO);
  return <T7 t={t} seed={89}>
    {/* the file */}
    <g opacity={rp(t, 0.05, 0.4)}>
      <path d={`M${fx},${fy} H${fx + fw - 70} L${fx + fw},${fy + 70} V${fy + fh} H${fx} Z`} fill="rgba(4,9,13,0.75)" stroke={fl > 0 ? "#fff" : W(0.5)} strokeWidth={3} strokeDasharray={fl > 0 ? undefined : "10 8"} strokeLinejoin="round" />
      <path d={`M${fx + fw - 70},${fy} V${fy + 70} H${fx + fw}`} fill="none" stroke={W(0.6)} strokeWidth={2.4} />
      <Big x={fx + fw / 2} y={fy + 120} s=".bin" size={80} c="#fff" />
      <rect x={fx + 40} y={fy + fh - 60} width={fw - 80} height={14} rx={7} fill={W(0.12)} /><rect x={fx + 40} y={fy + fh - 60} width={(fw - 80) * prog} height={14} rx={7} fill={POS} />
    </g>
    {items.map((it, i) => { const ap = rp(t, it.at - 0.1, 0.35); const fly = EIO(rp(t, b.saved + i * 0.12, 0.6)); const x0 = 520, y0 = 260 + i * 130; const x1 = fx + fw / 2, y1 = fy + 200 + i * 62;
      const x = lerp(x0, x1, fly), y = lerp(y0, y1, fly) - Math.sin(fly * Math.PI) * 80; const s = lerp(1, 0.72, fly);
      return <g key={it.s} opacity={ap} transform={`translate(${x},${y + (1 - EZ(ap)) * 20}) scale(${s})`}>
        <Pill x={0} y={8} s={it.s} bg={it.c} size={44} />
        {i === 0 && fly < 0.3 && <g opacity={1 - fly * 3}><QTable t={t} x={-260} y={-40} w={80} h={80} rows={8} headers={false} e={1.1} scan={false} /></g>}
        {i === 1 && fly < 0.3 && <text x={-200} y={22} textAnchor="middle" fontFamily={display} fontSize={64} fill={GOLD} opacity={1 - fly * 3}>ε</text>}
        {i === 2 && fly < 0.3 && <path d="M-250,-20 v44 M-232,-20 v44 M-214,-20 v44 M-196,-20 v44 M-262,14 L-184,-14" stroke={TEAL} strokeWidth={4} opacity={1 - fly * 3} />}
        {i === 3 && fly < 0.3 && <path d="M-200,-34 L-190,-10 L-164,-10 L-184,6 L-176,30 L-200,16 L-224,30 L-216,6 L-236,-10 L-210,-10 Z" fill="none" stroke={C.peach} strokeWidth={3} opacity={1 - fly * 3} />}
      </g>; })}
    {items.map((it) => <React.Fragment key={it.s}>{burst(t, it.at, 520, 260 + items.indexOf(it) * 130, it.c, 140, 2)}</React.Fragment>)}
    <PIn t={t} at={b.saved} x={960} y={150} s="saved" bg={POS} size={42} />
    <Check x={fx + fw - 10} y={fy + fh - 10} k={t >= b.file ? Math.min(1, 0.9 + 0.1 * slam(t, b.file)) : 0} r={40} />
    {burst(t, b.file, fx + fw / 2, fy + fh / 2, POS, 300, 3)}
  </T7>;
};

// ═════════ u · the key = a magic number, like a licence plate (NO number): same plate, same brain.  b = {key, magic, number, plate, same, plate2, same2, brain}
const Plate: React.FC<{ x: number; y: number; t: number; e: number }> = ({ x, y, t, e }) => e <= 0 ? null : <g opacity={c01(e)} transform={`translate(${x},${y}) scale(${0.85 + 0.15 * e})`}>
  <rect x={-210} y={-80} width={420} height={160} rx={20} fill="rgba(4,9,13,0.8)" stroke="#fff" strokeWidth={4} /><rect x={-196} y={-66} width={392} height={132} rx={12} fill="none" stroke={W(0.4)} strokeWidth={1.6} />
  {[-1, 1].map((s) => <circle key={s} cx={s * 178} cy={-50} r={6} fill={W(0.6)} />)}
  {Array.from({ length: 5 }, (_, i) => <rect key={i} x={-150 + i * 62} y={-28} width={46} height={56} rx={8} fill="none" stroke={GOLD} strokeWidth={2.4} strokeDasharray="6 6" strokeDashoffset={-t * 12} />)}
</g>;
const BrainRing: React.FC<{ x: number; y: number; t: number; e: number }> = ({ x, y, t, e }) => e <= 0 ? null : <g opacity={c01(e)}>
  <TickRing x={x} y={y} r={110} t={t} n={60} major={6} c={POS} o={0.7} e={e} spin={10} />
  <QTable t={t} x={x - 55} y={y - 60} w={110} h={120} rows={12} headers={false} e={1.1} />
</g>;
export const Plate07: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const p1 = EZ(rp(t, b.plate - 0.3, 0.5)); const p2x = lerp(1700, 1320, EZ(rp(t, b.same - 0.1, 0.5)));
  return <T7 t={t} seed={91} thumb={false}>
    <g opacity={rp(t, b.key - 0.1, 0.3) * (1 - 0.6 * p1) * (1 - rp(t, b.same - 0.3, 0.3))} transform={`translate(960,${300 + 4 * Math.sin(t * 2)}) rotate(${-20 + 10 * Math.sin(t)})`}>
      <circle cx={-90} r={44} fill="none" stroke={GOLD} strokeWidth={5} /><circle cx={-90} r={14} fill="none" stroke={GOLD} strokeWidth={3} />
      <path d="M-46,0 H110 M80,0 v28 M104,0 v20" stroke={GOLD} strokeWidth={6} strokeLinecap="round" /></g>
    <PIn t={t} at={b.key} x={960} y={150} s="the key" bg={GOLD} size={40} o={1 - rp(t, b.same - 0.3, 0.3)} />
    <PIn t={t} at={b.magic} x={960} y={470} s="magic number" size={42} o={1 - p1} />
    <Plate x={600} y={330} t={t} e={p1} />
    <PIn t={t} at={b.plate} x={600} y={160} s="licence plate" size={38} />
    <Plate x={p2x} y={330} t={t} e={EZ(rp(t, b.same - 0.1, 0.4))} />
    <g opacity={rp(t, b.plate2 - 0.1, 0.3)}><Big x={960} y={360} s="=" size={110} c={POS} /></g>
    {burst(t, b.plate2, 960, 330, POS, 200, 2)}
    <BrainRing x={600} y={660} t={t} e={EZ(rp(t, b.same2 - 0.1, 0.5))} />
    <BrainRing x={1320} y={660} t={t} e={EZ(rp(t, b.brain - 0.2, 0.5))} />
    <g opacity={rp(t, b.brain - 0.05, 0.3)}><Big x={960} y={690} s="=" size={110} c={POS} /></g>
    {burst(t, b.brain, 960, 660, POS, 220, 3)}
    <PIn t={t} at={b.brain} x={960} y={860} s="same brain" bg={POS} size={40} />
  </T7>;
};

// ═════════ v · time for the test: a clock riser; one line splits into two identical lanes.  b = {test}
export const Test07: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cx = 470, cy = 450; const sp2 = EIO(rp(t, 0.1, 0.8));
  return <T7 t={t} seed={93}>
    <circle cx={cx} cy={cy} r={130} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={3.4} />
    {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return <line key={i} x1={cx + Math.cos(a) * 110} y1={cy + Math.sin(a) * 110} x2={cx + Math.cos(a) * 124} y2={cy + Math.sin(a) * 124} stroke={W(0.7)} strokeWidth={2.4} />; })}
    <line x1={cx} y1={cy} x2={cx + Math.cos(t * 6 - 1.57) * 96} y2={cy + Math.sin(t * 6 - 1.57) * 96} stroke={GOLD} strokeWidth={5} strokeLinecap="round" />
    <line x1={cx} y1={cy} x2={cx + Math.cos(t * 0.5 - 1.57) * 64} y2={cy + Math.sin(t * 0.5 - 1.57) * 64} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
    {[0, 1, 2].map((k) => { const ph = ((t * 0.9) + k / 3) % 1; return <circle key={k} cx={cx} cy={cy} r={140 + ph * 120} fill="none" stroke={GOLD} strokeOpacity={0.35 * (1 - ph)} strokeWidth={2} />; })}
    {dr(`M${cx + 140},${cy} L860,${cy}`, rp(t, 0, 0.4), W(0.7), 3)}
    {[-1, 1].map((s) => <g key={s}>{dr(`M860,${cy} C940,${cy} 960,${cy + s * 110} 1060,${cy + s * 110} L1700,${cy + s * 110}`, sp2, s < 0 ? C.peach : POS, 3.4)}
      <Flow t={t} x0={1060} y0={cy + s * 110} x1={1700} y1={cy + s * 110} n={8} c={s < 0 ? C.peach : POS} o={0.5 * sp2} /></g>)}
    <PIn t={t} at={b.test} x={1380} y={720} s="the test" bg={GOLD} size={50} />
    {burst(t, b.test, 1380, 450, GOLD, 320, 3)}
  </T7>;
};
