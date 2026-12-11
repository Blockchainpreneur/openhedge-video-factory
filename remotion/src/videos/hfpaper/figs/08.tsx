// HFPAPER v1 · 08_date — clue 2: the registration date (dur 41.9 s). Native 1920×1080 SVG figures taking {t, b} (b = act-local beat times relative to the spec start).
// SFX → visual: lock impact_metal (padlock SLAMS on the deal link + rings) · reg seal_press (GOLD registration card stamps down, seal presses) · after riser (white charge
// converges into the date pin, resolves ON the cue with rings) · k14 slam (coral endpoint slams + "−14%" counts and holds, shake) · why3 reveal (the "sellers" gate opens,
// coral seller dots pour out + rays) · k60 crash (">60%" slams coral, clock + card shake, spiral draws).
// NO INVENTED DATA: prints only "≈ flat", −14%, HCTI / Healthcare Triangle, Dec 22, ">60%". Before/after paths = dashed neutral/coral connectors between labelled endpoints.
import React from "react";
import { Svg, Lb, Big, Pill, Glow, count, TickRing, W, rp, lerp, c01, EIO, GOLD, Pulse, Link, POS, NEG, C, display, MINUS, ContractClock, DilutionSpiral, arc } from "../motifs";
import { QMark, TEST_COL } from "../story";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { Pop, Halo, back } from "../../knew/figs/01";
import { PP } from "../../news830/figs/07";

// ───────────────────────── shared local glyphs (also used by 09 / 10)
/** padlock: `open` 0..1 lifts the shackle; `c` stroke colour. */
export const Padlock: React.FC<{ x: number; y: number; s?: number; open?: number; c?: string; o?: number }> = ({ x, y, s = 1, open = 0, c = "#fff", o = 1 }) =>
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <g transform={`translate(${16 * open},${-34 * open})`}><path d="M-36,-12 V-50 A36,36 0 0 1 36,-50 V-12" fill="none" stroke={c} strokeWidth={7} strokeLinecap="round" /></g>
    <rect x={-60} y={-16} width={120} height={98} rx={16} fill="rgba(4,9,13,0.75)" stroke={c} strokeWidth={3.4} />
    <rect x={-68} y={-24} width={136} height={114} rx={22} fill="none" stroke={c} strokeOpacity={0.14} strokeWidth={10} />
    <circle cx={0} cy={24} r={11} fill={c} /><line x1={0} y1={30} x2={0} y2={56} stroke={c} strokeWidth={7} strokeLinecap="round" />
  </g>;

/** month grid (calendar): cols × rows cells pop in with `e`; `pin` = index of the pinned cell (white, pulsing) once `pinE` > 0. */
export const CalGrid: React.FC<{ t: number; x: number; y: number; cols?: number; rows?: number; cell?: number; pin?: number; pinE?: number; e?: number; c?: string; o?: number; pinC?: string }> =
  ({ t, x, y, cols = 7, rows = 5, cell = 46, pin, pinE = 0, e = 1, c = W(0.45), o = 1, pinC = "#fff" }) => {
  const g = 10, st = cell + g; const w = cols * st - g, h = rows * st - g; const x0 = x - w / 2, y0 = y - h / 2 + 24;
  return <g opacity={o}>
    <rect x={x0 - 16} y={y0 - 64} width={w + 32} height={h + 82} rx={18} fill="rgba(4,9,13,0.55)" stroke={W(0.5)} strokeWidth={2} opacity={c01(e * 3)} />
    <line x1={x0 - 16} x2={x0 - 16 + (w + 32) * c01(e * 2)} y1={y0 - 22} y2={y0 - 22} stroke={c} strokeWidth={2} />
    {[0.25, 0.75].map((u, i) => <rect key={i} x={x0 + w * u - 5} y={y0 - 80} width={10} height={30} rx={5} fill={W(0.8)} opacity={c01(e * 3)} />)}
    {Array.from({ length: cols * rows }, (_, i) => { const k = c01(e * (cols * rows) * 0.25 - i * 0.25); if (k <= 0) return null; const cx = x0 + (i % cols) * st, cy = y0 + Math.floor(i / cols) * st;
      const isPin = pin === i && pinE > 0; const tw = 0.25 + 0.2 * Math.sin(t * 2 + i * 0.9);
      return <g key={i}>
        <rect x={cx + (cell / 2) * (1 - k)} y={cy + (cell / 2) * (1 - k)} width={cell * k} height={cell * k} rx={6} fill={isPin ? pinC : W(tw * 0.35)} fillOpacity={isPin ? c01(pinE) : 1} stroke={isPin ? pinC : c} strokeWidth={isPin ? 2.6 : 1.2} />
        {isPin && <circle cx={cx + cell / 2} cy={cy + cell / 2} r={cell * (0.8 + 0.5 * ((t * 0.8) % 1))} fill="none" stroke={pinC} strokeOpacity={0.6 * (1 - ((t * 0.8) % 1))} strokeWidth={2} />}
      </g>; })}
  </g>;
};
/** centre of calendar cell i (same layout maths as CalGrid). */
export const calCell = (x: number, y: number, i: number, cols = 7, rows = 5, cell = 46) => { const st = cell + 10; const w = cols * st - 10, h = rows * st - 10;
  return [x - w / 2 + (i % cols) * st + cell / 2, y - h / 2 + 24 + Math.floor(i / cols) * st + cell / 2] as const; };

/** gate: two posts and 6 bars; `open` 0..1 slides the bars apart (left half left, right half right). */
export const Gate: React.FC<{ t: number; x: number; y: number; w?: number; h?: number; open?: number; c?: string; o?: number }> = ({ t, x, y, w = 150, h = 260, open = 0, c = NEG, o = 1 }) =>
  <g opacity={o}>
    {[-1, 1].map((s) => <line key={s} x1={x + (s * w) / 2} x2={x + (s * w) / 2} y1={y - h / 2 - 16} y2={y + h / 2 + 16} stroke="#fff" strokeWidth={4} strokeLinecap="round" />)}
    {Array.from({ length: 6 }, (_, i) => { const u = (i + 0.5) / 6; const side = u < 0.5 ? -1 : 1; const bx = x - w / 2 + u * w + side * open * w * 0.55;
      return <line key={i} x1={bx} x2={bx} y1={y - h / 2} y2={y + h / 2} stroke={c} strokeWidth={4} strokeLinecap="round" opacity={1 - 0.75 * open} />; })}
    <line x1={x - w / 2} x2={x - w / 2 + (w / 2) * (1 - open)} y1={y - h / 2} y2={y - h / 2} stroke={c} strokeWidth={3} />
    <line x1={x + w / 2} x2={x + w / 2 - (w / 2) * (1 - open)} y1={y - h / 2} y2={y - h / 2} stroke={c} strokeWidth={3} />
    <rect x={x - w / 2 - 10} y={y - h / 2 - 10} width={w + 20} height={h + 20} rx={8} fill="none" stroke={c} strokeOpacity={0.1 + 0.05 * Math.sin(t * 3)} strokeWidth={10} />
  </g>;

/** a charge converging INTO (x,y) during [t1-d, t1] (riser), resolving on t1. */
export const Charge: React.FC<{ t: number; x: number; y: number; t1: number; d?: number; c?: string; R?: number }> = ({ t, x, y, t1, d = 1, c = "#fff", R = 420 }) => {
  if (t < t1 - d || t > t1) return null; const u = (t - (t1 - d)) / d;
  return <g>{[0, 1, 2, 3].map((k) => { const ph = (u * 2 + k / 4) % 1; return <circle key={k} cx={x} cy={y} r={20 + R * (1 - ph)} fill="none" stroke={c} strokeOpacity={0.15 + 0.55 * ph * u} strokeWidth={1.5 + 2 * ph} />; })}
    {Array.from({ length: 16 }, (_, k) => { const a = (k / 16) * Math.PI * 2 + k; const r0 = 60 + R * (1 - u) * (0.6 + 0.4 * ((k * 7) % 5) / 5); return <circle key={k} cx={x + Math.cos(a) * r0} cy={y + Math.sin(a) * r0} r={4} fill={c} opacity={u} />; })}</g>;
};

// ── lock → day. b = [fund, stock, priv, lock2, cant, sell, away, reg, register, shares]
export const F8Lock: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [fund, stock, priv, lock2, cant, sell, away, reg, register, shares] = b;
  const FX = 360, DX = 1560, Y = 470, LX = 960; const k = slam(t, 0.03); const sx = shake(t, 0.03, 16) + shake(t, sell, 12);
  const bounce = t < sell ? rp(t, lock2, sell - lock2, EIO) : 1 - 0.5 * rp(t, sell, 0.35, EIO);
  const st = rp(t, reg, 0.35, EIO); const seal = t < reg ? 0 : 1 + 0.6 * Math.pow(1 - rp(t, reg, 0.3, EIO), 2);
  return <Svg>
    {/* fund (left) */}
    <Pop x={FX} y={Y} t={t} at={0.05}>
      <TickRing x={FX} y={Y} r={150} t={t} n={60} major={5} c={W(0.5)} spin={6} />
      <circle cx={FX} cy={Y} r={112 + 3 * Math.sin(t * 2)} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={2.6} />
      <Lb x={FX} y={Y + 12} s="fund" size={40} c="#fff" />
    </Pop>
    {t >= fund && <Halo x={FX} y={Y} t={t} at={fund} c="#fff" r0={112} R={90} />}
    {/* private deal (right) */}
    <Pop x={DX} y={Y} t={t} at={0.3}>
      <TickRing x={DX} y={Y} r={150} t={t} n={60} major={5} c={GOLD} o={0.6} spin={-5} />
      <circle cx={DX} cy={Y} r={112 + 3 * Math.sin(t * 2 + 1)} fill="rgba(4,9,13,0.55)" stroke={GOLD} strokeWidth={2.6} />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={DX - 45 + (i % 3) * 32} y={Y - 45 + Math.floor(i / 3) * 32} width={24} height={24} rx={4} fill={GOLD} fillOpacity={0.25 + 0.35 * Math.sin(t * 3 + i)} stroke={GOLD} strokeWidth={1.4} />)}
    </Pop>
    <PP x={DX} y={Y + 210} s="private deal" bg={GOLD} t={t} at={priv - 0.1} size={36} />
    {/* stock flows deal → fund (through the lock) */}
    <Link x1={DX - 150} y1={Y} x2={FX + 150} y2={Y} t={t} at={stock - 0.15} d={0.5} c={GOLD} />
    {t >= stock && Array.from({ length: 6 }, (_, i) => { const u = c01((t - stock - i * 0.14) / 0.9); if (u <= 0 || u >= 1) return null; const x = lerp(DX - 140, FX + 140, EIO(u));
      return <rect key={i} x={x - 11} y={Y - 11 + Math.sin(u * Math.PI) * -40} width={22} height={22} rx={4} fill={GOLD} opacity={Math.sin(u * Math.PI)} />; })}
    <Lb x={1250} y={Y - 40} s="stock" size={30} c={GOLD} o={rp(t, stock, 0.4)} />
    {/* fund's shares (now locked) */}
    {Array.from({ length: 6 }, (_, i) => { const e = rp(t, stock + 0.8 + i * 0.1, 0.3); const lit = t >= shares + i * 0.06;
      return <rect key={i} x={FX - 92 + i * 32} y={Y + 180} width={24} height={24} rx={4} fill={lit ? GOLD : W(0.2)} fillOpacity={lit ? 0.9 : 1} stroke={lit ? GOLD : W(0.6)} strokeWidth={1.4} opacity={e} />; })}
    {/* sell attempt: coral arrow out of the fund bounces off the lock */}
    {t >= lock2 && <g>
      <path d={`M${FX + 60},${Y + 110} Q${lerp(FX + 60, LX - 80, bounce * 0.6)},${Y + 150} ${lerp(FX + 60, LX - 90, bounce)},${Y + 120}`} fill="none" stroke={NEG} strokeWidth={4} strokeLinecap="round" />
      <circle cx={lerp(FX + 60, LX - 90, bounce)} cy={Y + 120} r={9} fill={NEG} />
    </g>}
    {t >= sell && <><Rings x={LX - 90} y={Y + 120} t={t} at={sell} c={NEG} R={160} n={2} />
      <g opacity={rp(t, sell, 0.2)}><line x1={LX - 112} y1={Y + 98} x2={LX - 68} y2={Y + 142} stroke={NEG} strokeWidth={6} strokeLinecap="round" /><line x1={LX - 68} y1={Y + 98} x2={LX - 112} y2={Y + 142} stroke={NEG} strokeWidth={6} strokeLinecap="round" /></g></>}
    <PP x={LX} y={Y + 300} s="can't sell" bg={NEG} t={t} at={cant - 0.1} size={40} />
    {/* the padlock slams on the deal */}
    <g transform={`translate(${sx},0) translate(${LX},${Y}) scale(${k}) translate(${-LX},${-Y})`}>
      <TickRing x={LX} y={Y} r={120} t={t} n={40} major={5} c={t >= cant ? NEG : W(0.4)} spin={t >= away ? 40 : 8} o={0.7} />
      <Padlock x={LX} y={Y + 8} s={1} c={t >= cant ? NEG : "#fff"} open={0} />
    </g>
    {t < 1.2 && <><Rings x={LX} y={Y} t={t} at={0.03} c="#fff" R={520} n={3} /><Rays x={LX} y={Y} t={t} at={0.03} c="#fff" n={20} r0={140} r1={180} /></>}
    {t >= cant && <Pulse x={LX} y={Y} t={t} at={cant} c={NEG} R={260} n={2} />}
    {/* reg: the registration card stamps down (seal_press) */}
    {st > 0 && <g opacity={c01(st * 2)} transform={`translate(${LX},${170}) scale(${lerp(1.3, 1, st)}) translate(${-LX},${-170})`}>
      <rect x={LX - 300} y={100} width={600} height={140} rx={20} fill="rgba(4,9,13,0.8)" stroke={GOLD} strokeWidth={2.6} />
      <rect x={LX - 308} y={92} width={616} height={156} rx={26} fill="none" stroke={GOLD} strokeOpacity={0.08 + 0.05 * Math.sin(t * 3)} strokeWidth={8} />
      <text x={LX - 250} y={185} fill="#fff" fontFamily={display} fontSize={50} fontWeight={500}>registration</text>
      <g transform={`translate(${LX + 220},170) scale(${seal})`}>
        <circle r={46} fill={GOLD} fillOpacity={0.2} stroke={GOLD} strokeWidth={3} />
        <circle r={34} fill="none" stroke={GOLD} strokeWidth={1.4} strokeDasharray="3 5" transform={`rotate(${t * 40})`} />
        <path d="M-15,1 L-4,12 L16,-10" fill="none" stroke={GOLD} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={rp(t, register, 0.3)} />
      </g>
    </g>}
    {t >= reg && <><Rings x={LX} y={170} t={t} at={reg} c={GOLD} R={420} n={3} /><Rays x={LX + 220} y={170} t={t} at={reg} c={GOLD} n={14} r0={50} r1={110} /></>}
    <Link x1={LX - 200} y1={245} x2={FX + 40} y2={Y + 170} t={t} at={shares - 0.2} d={0.5} c={GOLD} bend={-0.15} />
    <Lb x={FX} y={Y + 260} s="shares" size={30} c={GOLD} o={rp(t, shares, 0.3)} />
  </Svg>;
};

// ── day → before. The ContractClock gets the registration pin; the lock opens on "live"; calendar with one public cell. b = [day, registration, live, date, day2, known, public, date2]
export const F8Date: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [day, regW, live, date, day2, known, pub, date2] = b; const CX = 960, CY = 450, R = 190;
  const pinOn = t >= live; const op = rp(t, live, 0.5, EIO); const kx = 1 + 0.08 * Math.max(0, 1 - Math.abs(t - date - 0.1) / 0.3);
  const [px, py] = [CX, CY - R - 30];
  return <Svg>
    <g transform={`translate(${CX},${CY}) scale(${back(t, day, 0.5) * kx}) translate(${-CX},${-CY})`}>
      <ContractClock t={t} x={CX} y={CY} R={R} day={0} mark={pinOn ? 0 : undefined} label="20 trading days" />
      <TickRing x={CX} y={CY} r={R + 70} t={t} n={120} major={6} c={W(0.25)} spin={3} />
    </g>
    {pinOn && <><Rings x={px} y={py} t={t} at={live} c="#fff" R={260} n={3} /><Rays x={px} y={py} t={t} at={live} c="#fff" n={14} r0={24} r1={90} /></>}
    {t >= date && <Pulse x={px} y={py} t={t} at={date} c="#fff" R={200} n={2} />}
    <PP x={CX} y={110} s="registration date" t={t} at={date - 0.15} size={40} />
    {/* the lock (left) opens on "live" */}
    <Pop x={380} y={440} t={t} at={0.02}>
      <TickRing x={380} y={440} r={130} t={t} n={40} major={5} c={op > 0.5 ? POS : NEG} o={0.6} spin={10} />
      <Padlock x={380} y={450} s={1} open={op} c={op > 0.5 ? POS : NEG} />
    </Pop>
    <Lb x={380} y={640} s={op > 0.5 ? "can sell" : "locked"} size={32} c={op > 0.5 ? POS : NEG} o={rp(t, 0.2, 0.4)} />
    <Link x1={500} y1={400} x2={px - 30} y2={py} t={t} at={regW} d={0.6} c={GOLD} bend={-0.2} />
    <Lb x={620} y={250} s="registration" size={30} c={GOLD} o={rp(t, regW, 0.4) * (0.6 + 0.4 * Math.sin(t * 3))} />
    {/* public calendar (right) */}
    <CalGrid t={t} x={1520} y={430} e={rp(t, day2 - 0.1, 0.8)} pin={17} pinE={rp(t, pub, 0.3)} />
    {t >= pub && <Rings x={calCell(1520, 430, 17)[0]} y={calCell(1520, 430, 17)[1]} t={t} at={pub} c="#fff" R={200} n={3} />}
    <PP x={1520} y={700} s="public date" t={t} at={pub - 0.1} size={40} />
    <Link x1={px + 30} y1={py} x2={calCell(1520, 430, 17)[0] - 30} y2={calCell(1520, 430, 17)[1] - 20} t={t} at={known} d={0.6} c={W(0.7)} bend={0.2} />
    {t >= date2 && <Pulse x={calCell(1520, 430, 17)[0]} y={calCell(1520, 430, 17)[1]} t={t} at={date2} c="#fff" R={160} n={2} />}
  </Svg>;
};

// ── before → why. 20 days before (dashed flat, "≈ flat") | pin | 20 days after (dashed coral down to −14 %). b = [before, twenty, beforeW, flat, flatW, after, days, k14, fourteen, percent]
export const F8Flat: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [before, twenty, bw, flat, fw, after, days, k14, fourteen, pc] = b; const X0 = 240, X1 = 1680, PX = 960, AY = 420; const EY = AY + 14 * 20;
  const lf = rp(t, twenty, flat - twenty + 0.2, EIO); const rt = rp(t, days - 0.3, k14 - days + 0.3, EIO); const v = count(t, k14, fourteen - k14 + 0.3, -14);
  const k = slam(t, k14); const sx = shake(t, k14, 14); const ex = lerp(PX, X1, rt), ey = lerp(AY, EY, rt);
  return <Svg>
    {/* axis + day ticks */}
    <line x1={X0} x2={X1} y1={AY} y2={AY} stroke={W(0.18)} strokeWidth={1.4} />
    {Array.from({ length: 41 }, (_, i) => { const x = lerp(X0, X1, i / 40); const L = i < 20 ? t >= twenty + (i / 20) * (flat - twenty) : i > 20 ? t >= days - 0.3 + ((i - 20) / 20) * (k14 - days + 0.3) : true;
      return <line key={i} x1={x} x2={x} y1={AY - (L ? 14 : 6)} y2={AY + (L ? 14 : 6)} stroke={i < 20 ? (L ? "#fff" : W(0.3)) : i > 20 ? (L ? NEG : W(0.3)) : "#fff"} strokeWidth={L ? 2.2 : 1.2} opacity={rp(t, 0.05 + i * 0.012, 0.3)} />; })}
    {/* the registration pin */}
    <line x1={PX} x2={PX} y1={AY - 170} y2={AY + 250} stroke="#fff" strokeWidth={2} strokeDasharray="4 8" opacity={rp(t, 0.1, 0.4)} />
    <g transform={`translate(${PX},${AY - 190})`} opacity={rp(t, 0.05, 0.3)}>
      <circle r={16 + 3 * Math.sin(t * 4)} fill="#fff" /><circle r={30 + 8 * ((t * 0.8) % 1)} fill="none" stroke="#fff" strokeOpacity={0.6 * (1 - ((t * 0.8) % 1))} strokeWidth={1.6} />
    </g>
    <Pill x={PX} y={AY - 260} s="reg date" size={32} o={rp(t, 0.15, 0.3)} />
    <Charge t={t} x={PX} y={AY} t1={after} d={1} c="#fff" R={460} />
    {t >= after && <><Rings x={PX} y={AY} t={t} at={after} c="#fff" R={420} n={3} /><Rays x={PX} y={AY} t={t} at={after} c="#fff" n={16} r0={40} r1={150} /></>}
    {/* before: dashed flat */}
    <path d={`M${PX},${AY} L${lerp(PX, X0, lf)},${AY}`} fill="none" stroke="#fff" strokeWidth={3} strokeDasharray="10 10" strokeDashoffset={-t * 30} />
    <circle cx={X0} cy={AY} r={10} fill="#fff" opacity={rp(t, flat - 0.1, 0.3)} />
    <Lb x={600} y={AY + 70} s="20 days before" size={30} c={W(0.8)} o={rp(t, before, 0.4)} />
    <PP x={600} y={AY - 90} s="≈ flat" t={t} at={flat - 0.1} size={44} />
    {t >= fw && <Pulse x={600} y={AY} t={t} at={fw} c="#fff" R={180} n={2} />}
    {/* after: dashed coral down to the endpoint */}
    {rt > 0 && <g transform={`translate(${sx},0)`}>
      <path d={`M${PX},${AY} L${ex},${ey}`} fill="none" stroke={NEG} strokeOpacity={0.18} strokeWidth={12} />
      <path d={`M${PX},${AY} L${ex},${ey}`} fill="none" stroke={NEG} strokeWidth={3} strokeDasharray="10 10" strokeDashoffset={-t * 30} />
      <circle cx={ex} cy={ey} r={12 * (t >= k14 ? k : 1)} fill={NEG} />
    </g>}
    {t >= k14 && <><Rings x={X1} y={EY} t={t} at={k14} c={NEG} R={300} n={3} /><Pulse x={X1} y={EY} t={t} at={k14 + 0.4} c={NEG} R={200} n={2} /></>}
    <Lb x={1320} y={AY + 70} s="20 days after" size={30} c={W(0.8)} o={rp(t, after, 0.4)} />
    {t >= k14 && <g transform={`translate(${sx},0) translate(1450,300) scale(${k}) translate(-1450,-300)`}>
      <Lb x={1450} y={170} s="about" size={32} c={W(0.75)} />
      <Big x={1450} y={300} s={`${MINUS}${Math.abs(Math.round(v))}%`} size={150} c={NEG} />
    </g>}
    {t >= pc && <Pulse x={X1} y={EY} t={t} at={pc} c={NEG} R={220} n={2} />}
    {/* persistent motif: the contract clock (small, bottom-left), hand advances with the after-days */}
    <ContractClock t={t} x={260} y={700} R={70} day={lerp(0, 20, rt)} mark={0} o={0.6 * rp(t, 0.2, 0.5)} />
  </Svg>;
};

// ── why → hcti. Two identical rings (same company, same news); only the right one's "sellers" gate opens on why3. b = [why, company, why1, news, why2, changed, why3, allowed, sell]
export const F8Same: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [why, co, why1, news, why2, changed, why3, allowed, sell] = b; const LX = 560, RX = 1240, Y = 470, R = 165; const open = rp(t, why3, 0.45, EIO);
  const ring = (x: number, at: number, ph: number) => <Pop x={x} y={Y} t={t} at={at}>
    <TickRing x={x} y={Y} r={R + 36} t={t} n={72} major={6} c={GOLD} o={0.5} spin={ph > 0 ? 5 : -5} />
    <circle cx={x} cy={Y} r={R + 3 * Math.sin(t * 2 + ph)} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={2.6} />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={x - 45 + (i % 3) * 32} y={Y - 70 + Math.floor(i / 3) * 32} width={24} height={24} rx={4} fill={GOLD} fillOpacity={0.25 + 0.3 * Math.sin(t * 3 + i + ph)} stroke={GOLD} strokeWidth={1.4} />)}
    {/* the same news glyph */}
    <g opacity={rp(t, news - 0.1, 0.3)} transform={`translate(${x},${Y + 75})`}>
      <rect x={-50} y={-24} width={100} height={52} rx={8} fill="none" stroke={W(0.85)} strokeWidth={2} />
      {[0, 1, 2].map((j) => <line key={j} x1={-36} x2={j === 2 ? 10 : 36} y1={-10 + j * 14} y2={-10 + j * 14} stroke={W(0.85)} strokeWidth={2} />)}
    </g>
  </Pop>;
  return <Svg>
    {ring(LX, why - 0.05, 0)}
    {ring(RX, co - 0.1, 1.3)}
    {t >= why && <Halo x={LX} y={Y} t={t} at={why} c="#fff" r0={R} R={90} />}
    {t >= co && <Halo x={RX} y={Y} t={t} at={co} c="#fff" r0={R} R={90} />}
    <Pop x={930} y={Y} t={t} at={co}><g>{[-14, 14].map((d) => <line key={d} x1={905} x2={955} y1={Y + d} y2={Y + d} stroke="#fff" strokeWidth={6} strokeLinecap="round" />)}</g></Pop>
    <PP x={900} y={120} s="same company" t={t} at={co - 0.1} size={40} />
    <PP x={900} y={205} s="same news" t={t} at={news - 0.1} size={40} />
    {t >= news && <><Pulse x={LX} y={Y + 75} t={t} at={news} c="#fff" R={120} n={2} /><Pulse x={RX} y={Y + 75} t={t} at={news} c="#fff" R={120} n={2} /></>}
    <Lb x={LX} y={Y + R + 90} s="before the date" size={30} c={W(0.75)} o={rp(t, why, 0.4)} />
    <Lb x={RX} y={Y + R + 90} s="after the date" size={30} c={W(0.75)} o={rp(t, co, 0.4)} />
    {/* left gate stays locked */}
    <g opacity={rp(t, why2 - 0.1, 0.3)}>
      <Gate t={t} x={LX + R + 100} y={Y} w={70} h={170} open={0} c={NEG} />
      <Padlock x={LX + R + 100} y={Y + 140} s={0.4} c={NEG} />
    </g>
    {/* right gate: the only thing that changed */}
    <g opacity={rp(t, why2 - 0.1, 0.3)}>
      <Gate t={t} x={RX + R + 120} y={Y} w={110} h={220} open={open} c={open > 0.3 ? POS : NEG} />
    </g>
    {t >= changed && t < why3 && <Pulse x={RX + R + 120} y={Y} t={t} at={changed} c={NEG} R={160} n={2} />}
    {t >= why3 && <><Rings x={RX + R + 120} y={Y} t={t} at={why3} c={NEG} R={420} n={3} /><Rays x={RX + R + 120} y={Y} t={t} at={why3} c={NEG} n={18} r0={60} r1={200} /></>}
    {/* sellers pour out */}
    {t >= why3 && Array.from({ length: 22 }, (_, i) => { const u = ((t - why3) * 0.55 + i / 22) % 1; const born = t - why3 > (i / 22) * 1.2; if (!born) return null;
      const x = RX + 40 + u * 560, y = Y + Math.sin(i * 2.3) * 70 * u + u * u * 160; return <circle key={i} cx={x} cy={y} r={7} fill={NEG} opacity={Math.sin(u * Math.PI)} />; })}
    <PP x={RX + R + 150} y={Y + R + 160} s="sellers" bg={NEG} t={t} at={allowed - 0.1} size={44} />
    {t >= sell && <Pulse x={RX + R + 150} y={Y + R + 160} t={t} at={sell} c={NEG} R={160} n={2} />}
  </Svg>;
};

// ── hcti → joke. HCTI card, the clock gets its pin on Dec 22, the hand runs 20 days, ">60%" crashes. b = [hcti, triangles, dateQ, dec, second, after2, days, k60, lost, sixty, percent]
export const F8Hcti: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [hcti, tri, dq, dec, sec, after2, days, k60, lost, sixty, pc] = b; const CX = 1010, CY = 480, R = 185;
  const dd = lerp(0, 20, rp(t, after2, k60 - after2, EIO)); const k = slam(t, k60); const sx = shake(t, k60, 18);
  return <Svg>
    <g transform={`translate(${sx},0)`}>
      {/* HCTI card */}
      <Pop x={400} y={300} t={t} at={hcti - 0.15}>
        <rect x={190} y={190} width={420} height={220} rx={22} fill="rgba(4,9,13,0.75)" stroke={GOLD} strokeWidth={2.6} />
        <rect x={182} y={182} width={436} height={236} rx={28} fill="none" stroke={GOLD} strokeOpacity={0.08 + 0.05 * Math.sin(t * 3)} strokeWidth={8} />
        <text x={400} y={300} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={96} fontWeight={500} letterSpacing="0.02em">HCTI</text>
        <text x={400} y={364} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={30} opacity={rp(t, tri - 0.1, 0.3)}>Healthcare Triangle</text>
      </Pop>
      {t >= hcti && <Rings x={400} y={300} t={t} at={hcti} c={GOLD} R={320} n={2} />}
      {/* villain spiral below the card, draws on the crash */}
      <DilutionSpiral t={t} x={400} y={660} R={150} draw={rp(t, k60, 1.4, EIO)} dots={rp(t, k60 + 0.3, 1.2)} o={0.75} />
      {/* the clock */}
      <g transform={`translate(${CX},${CY}) scale(${back(t, 0.05, 0.5)}) translate(${-CX},${-CY})`}>
        <ContractClock t={t} x={CX} y={CY} R={R} day={dd} mark={t >= dec ? 0 : undefined} color={t >= after2 ? NEG : POS} label={t >= after2 ? "20 trading days" : undefined} />
      </g>
      {t >= dq && t < dec && <text x={CX} y={CY - R - 8} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={64} fontWeight={300} opacity={rp(t, dq, 0.3) * (0.6 + 0.4 * Math.sin(t * 8))}>?</text>}
      {t >= dec && <><Rings x={CX} y={CY - R - 30} t={t} at={dec} c="#fff" R={240} n={3} /><Rays x={CX} y={CY - R - 30} t={t} at={dec} c="#fff" n={12} r0={24} r1={70} /></>}
      <PP x={CX} y={160} s="Dec 22" t={t} at={dec - 0.05} size={48} />
      {t >= sec && <Pulse x={CX} y={160} t={t} at={sec} c="#fff" R={140} n={2} />}
      <Link x1={610} y1={300} x2={CX - 110} y2={CY - R - 10} t={t} at={dec} d={0.5} c={GOLD} bend={-0.15} />
    </g>
    {/* the crash */}
    {t >= k60 && <g transform={`translate(1600,560) scale(${k}) translate(-1600,-560)`}>
      <Big x={1600} y={600} s={`>${SIXTY}%`} size={170} c={NEG} />
    </g>}
    {t >= k60 && <><Rings x={1600} y={540} t={t} at={k60} c={NEG} R={460} n={4} /><Rays x={1600} y={540} t={t} at={k60} c={NEG} n={22} r0={140} r1={200} /></>}
    {t >= k60 && <g opacity={rp(t, k60, 0.3)}><Glow d={`M1600,250 L1600,${lerp(250, 420, rp(t, k60, 0.4, EIO))}`} c={NEG} sw={4} />
      <path d={`M1570,${lerp(250, 420, rp(t, k60, 0.4, EIO)) - 30} L1600,${lerp(250, 420, rp(t, k60, 0.4, EIO))} L1630,${lerp(250, 420, rp(t, k60, 0.4, EIO)) - 30}`} fill="none" stroke={NEG} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /></g>}
    <Lb x={1600} y={700} s="lost · 20 days later" size={30} c={W(0.8)} o={rp(t, lost, 0.4)} />
    {t >= sixty && <Rings x={1600} y={250} t={t} at={sixty} c={NEG} R={160} n={2} />}
    {t >= pc && <Pulse x={1600} y={250} t={t} at={pc} c={NEG} R={160} n={2} />}
    {t >= days && t < k60 && <Pulse x={CX} y={CY} t={t} at={days} c={NEG} R={260} n={2} />}
  </Svg>;
};
const SIXTY = 60; // hcti.regAfter = ">60" (DONT_PRINT: the exact 73/67)

// ── joke → end. "The calendar did all the talking": the calendar's pinned cell speaks in arcs; ">60%" sits next to it. b = [joke, calendar, did, talking]
export const F8Joke: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [joke, cal, did, talk] = b; const X = 860, Y = 470; const [px, py] = calCell(X, Y, 17, 7, 5, 64);
  return <Svg>
    {t >= joke && t < joke + 0.5 && <rect x={0} y={0} width={1920} height={1080} fill="#fff" opacity={0.12 * (1 - (t - joke) / 0.5)} />}
    <TickRing x={X} y={Y} r={360} t={t} n={120} major={10} c={C.peach} o={0.35} spin={5} e={rp(t, 0.05, 0.8)} />
    <g transform={`translate(${X},${Y}) scale(${back(t, cal - 0.2, 0.5)}) translate(${-X},${-Y})`}>
      <CalGrid t={t} x={X} y={Y} cell={64} pin={17} pinE={1} e={1} />
    </g>
    {/* speech arcs from the pinned cell */}
    {t >= did && [0, 1, 2, 3].map((k) => { const ph = ((t - did) * 0.9 + k / 4) % 1; const r = 50 + ph * 360;
      return <path key={k} d={`M${px + Math.cos(-0.6) * r},${py + Math.sin(-0.6) * r} A${r},${r} 0 0 1 ${px + Math.cos(0.6) * r},${py + Math.sin(0.6) * r}`} fill="none" stroke="#fff" strokeOpacity={0.7 * (1 - ph)} strokeWidth={3} strokeLinecap="round" />; })}
    {t >= talk && <Rings x={px} y={py} t={t} at={talk} c="#fff" R={300} n={3} />}
    <PP x={1500} y={380} s={`>${SIXTY}%`} bg={NEG} t={t} at={0.1} size={56} />
    <PP x={1500} y={500} s="Dec 22" t={t} at={0.25} size={40} />
    <Lb x={X} y={Y - 260} s="the calendar" size={34} c={C.peach} o={rp(t, cal - 0.1, 0.3) * (0.75 + 0.25 * Math.sin(t * 3))} />
  </Svg>;
};

// ── end → end of act. Recap: cash ring draining (clue 1) + date pin (clue 2) → "free money?" → question 5 ring → small "?". b = [end, running, end1, sell, end2, free, money, end3, five, end4, take]
export const F8End: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [end, run, end1, sell, end2, free, money, end3, five, end4, take] = b; const q5 = rp(t, end3 - 0.1, 0.6, EIO); const dim = lerp(1, 0.3, q5);
  const cash = lerp(1, 0.12, rp(t, run - 0.2, 0.9, EIO)); const QC = TEST_COL[4];
  return <Svg>
    <g opacity={dim}>
      {/* clue 1: cash running out */}
      <Pop x={440} y={420} t={t} at={end}>
        <TickRing x={440} y={420} r={170} t={t} n={60} major={5} c={C.peach} o={0.5} spin={-6} />
        <circle cx={440} cy={420} r={130} fill="rgba(4,9,13,0.5)" stroke={W(0.25)} strokeWidth={10} />
        <path d={arc(440, 420, 130, 0, Math.max(0.001, cash))} fill="none" stroke={C.peach} strokeWidth={10} strokeLinecap="round" />
        <Lb x={440} y={435} s="cash" size={40} c={C.peach} />
      </Pop>
      {t >= run && <Pulse x={440} y={420} t={t} at={run} c={C.peach} R={200} n={2} />}
      {/* clue 2: a date to sell */}
      <g transform={`translate(1480,420) scale(${back(t, end1 - 0.05, 0.5)}) translate(-1480,-420)`}>
        <CalGrid t={t} x={1480} y={410} cell={40} pin={17} pinE={rp(t, sell, 0.3)} />
      </g>
      {t >= sell && <Rings x={calCell(1480, 410, 17, 7, 5, 40)[0]} y={calCell(1480, 410, 17, 7, 5, 40)[1]} t={t} at={sell} c="#fff" R={200} n={2} />}
      <Lb x={440} y={660} s="clue 1" size={30} c={W(0.7)} o={rp(t, end, 0.4)} />
      <Lb x={1480} y={660} s="clue 2" size={30} c={W(0.7)} o={rp(t, end1, 0.4)} />
    </g>
    <g opacity={1 - q5}>
      {/* both clues link into the money coin */}
      <Link x1={620} y1={420} x2={880} y2={420} t={t} at={end2} d={0.45} c={POS} />
      <Link x1={1300} y1={420} x2={1040} y2={420} t={t} at={end2 + 0.1} d={0.45} c={POS} />
      <g transform={`translate(960,420) scale(${back(t, free - 0.1, 0.5)})`}>
        <circle r={72 + 3 * Math.sin(t * 3)} fill="rgba(4,9,13,0.6)" stroke={POS} strokeWidth={3} />
        <circle r={58} fill="none" stroke={POS} strokeOpacity={0.5} strokeDasharray="3 6" transform={`rotate(${t * 60})`} />
        <text y={28} textAnchor="middle" fill={POS} fontFamily={display} fontSize={80} fontWeight={400}>$</text>
      </g>
      {t >= free && <Halo x={960} y={420} t={t} at={free} c={POS} r0={72} R={110} />}
      <PP x={960} y={600} s="free money?" bg={POS} t={t} at={money - 0.1} size={40} />
    </g>
    {/* question 5 */}
    {q5 > 0 && <g opacity={q5}>
      {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={960} cy={470} r={(70 + i * 66) * lerp(0.7, 1, q5)} fill="none" stroke={i === 4 ? QC : W(0.2)} strokeWidth={i === 4 ? 2.8 : 1.2} strokeDasharray={i === 4 ? undefined : "2 7"} />)}
      <circle cx={960} cy={470} r={334} fill="none" stroke={QC} strokeOpacity={0.18} strokeWidth={14} />
      {[0, 1].map((j) => { const ph = (t * 0.6 + j / 2) % 1; return <circle key={j} cx={960} cy={470} r={334 + ph * 70} fill="none" stroke={QC} strokeOpacity={0.35 * (1 - ph)} strokeWidth={1.5} />; })}
      <Big x={960} y={515} s="Q5" size={140} c="#fff" />
      <Lb x={960} y={110} s="QUESTION 5 OF 5" size={32} c={W(0.8)} />
    </g>}
    {t >= end3 && <Rings x={960} y={470} t={t} at={end3} c={QC} R={520} n={3} />}
    {t >= five && <Pulse x={960} y={470} t={t} at={five} c={QC} R={300} n={2} />}
    <QMark t={t} x={1700} y={170} size={130} at={end4} fs={false} />
    {t >= take && <Pulse x={1700} y={150} t={t} at={take} c={C.peach} R={140} n={2} />}
    <circle cx={960 + Math.cos(t * 0.7) * 334} cy={470 + Math.sin(t * 0.7) * 334} r={9} fill={QC} opacity={q5} />
  </Svg>;
};
