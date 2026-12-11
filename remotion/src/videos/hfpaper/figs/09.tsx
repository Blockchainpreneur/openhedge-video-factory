// HFPAPER v1 · 09_catch — Q5 "Can you actually copy it?" (dur 51.1 s). Native 1920×1080 SVG figures taking {t, b}.
// SFX → visual: q transition (Ladder Q5 lit + peach rings) · zcar pill_up (coral ZCAR spike shoots up, +214% counts) · vvos pill_up (VVOS spike, +213%) ·
// twenty impact_heavy (20-day clock slams + full sweep, shake) · fund transition (screen splits: fund | you, divider draws, rings).
// NO INVENTED DATA: prints only −14.9%, +214% ZCAR, +213% VVOS, 20 days, 15%/yr "simulated". Real fee = dashed "?" slot; rent meter ticks with no value; drawdown = labelled
// endpoint with a dashed neutral connector.
import React from "react";
import { Svg, Lb, Big, Glow, count, TickRing, W, rp, lerp, c01, EIO, GOLD, LILAC, Pulse, Link, POS, NEG, C, display, MINUS, ContractClock } from "../motifs";
import { QMark, TEST_COL } from "../story";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { Pop, Halo, back } from "../../knew/figs/01";
import { PP } from "../../news830/figs/07";
import { Padlock, Gate } from "./08";

/** rent meter: a ring of day ticks that light one by one from `at` (one per `per` s) while coins drop out; no value. */
const RentMeter: React.FC<{ t: number; x: number; y: number; r?: number; at: number; per?: number; c?: string; o?: number }> = ({ t, x, y, r = 80, at, per = 0.4, c = NEG, o = 1 }) => {
  const n = 20; const lit = t < at ? 0 : Math.min(n, Math.floor((t - at) / per) + 1);
  return <g opacity={o}>
    <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.6)" stroke={W(0.5)} strokeWidth={2} />
    {Array.from({ length: n }, (_, k) => { const a = -Math.PI / 2 + (k / n) * Math.PI * 2; const on = k < lit;
      return <line key={k} x1={x + Math.cos(a) * (r - 14)} y1={y + Math.sin(a) * (r - 14)} x2={x + Math.cos(a) * (r + (on ? 10 : 2))} y2={y + Math.sin(a) * (r + (on ? 10 : 2))} stroke={on ? c : W(0.35)} strokeWidth={on ? 3 : 1.4} />; })}
    <line x1={x} y1={y} x2={x + Math.cos(-Math.PI / 2 + (lit / n) * Math.PI * 2) * (r - 24)} y2={y + Math.sin(-Math.PI / 2 + (lit / n) * Math.PI * 2) * (r - 24)} stroke={c} strokeWidth={3} strokeLinecap="round" />
    <text x={x} y={y + 14} textAnchor="middle" fill={c} fontFamily={display} fontSize={40} fontWeight={400} opacity={0.35}>$</text>
    {t >= at && [0, 1, 2].map((k) => { const ph = ((t - at) / (per * 1.5) + k / 3) % 1; return <circle key={k} cx={x + r * 0.2 * (k - 1)} cy={y + r + 14 + ph * 70} r={7} fill={c} opacity={1 - ph} />; })}
  </g>;
};

// ── q → vol · children of <Ladder step={5}>. b = [q2, copy]
export const F9Open: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [q2, copy] = b; const QC = TEST_COL[4];
  return <g>
    <Rings x={560} y={500} t={t} at={0.03} c={QC} R={640} n={4} />
    <Rays x={560} y={500} t={t} at={0.03} c={QC} n={20} r0={340} r1={200} />
    <TickRing x={560} y={500} r={430} t={t} n={120} major={10} c={W(0.22)} spin={3} e={rp(t, 0.1, 1)} />
    {t >= q2 && <Pulse x={560} y={500} t={t} at={q2} c={QC} R={320} n={3} />}
    {/* copy glyph */}
    <g transform={`translate(560,880) scale(${back(t, copy - 0.1, 0.45)})`}>
      <rect x={-46} y={-40} width={56} height={56} rx={8} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.4} />
      <rect x={-14} y={-20} width={56} height={56} rx={8} fill="rgba(4,9,13,0.6)" stroke={QC} strokeWidth={2.4} />
    </g>
    {t >= copy && <Halo x={560} y={880} t={t} at={copy} c={QC} r0={50} R={80} />}
  </g>;
};

// ── vol → borrow. The ride: drawdown −14.9 % (left) · two coral spikes ZCAR +214 %, VVOS +213 % · 20-day clock · joke.
// b = [vol, ride, dd, account, down, k149, nine, two, short, zcar, rose, fourteen, vvos, thirteen, twenty, days, joke, numbers]
export const F9Ride: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [vol, ride, dd, acct, down, k149, nine, two, short, zcar, rose, fourteen, vvos, thirteen, twenty, days, joke, nums] = b;
  const AX = 400, AY = 250, DY = 560; const dip = rp(t, down - 0.2, k149 - down + 0.4, EIO); const v149 = count(t, k149, nine - k149 + 0.4, -14.9);
  const B0 = 800, SC = 1.5; const z = count(t, zcar, fourteen - zcar + 0.3, 214), vv = count(t, vvos, thirteen - vvos + 0.3, 213);
  const zk = slam(t, zcar), vk = slam(t, vvos); const tk = slam(t, twenty); const sx = shake(t, twenty, 18) + shake(t, joke, 8); const dday = lerp(0, 20, rp(t, twenty, 0.8, EIO));
  const spike = (x: number, v: number, at: number, k: number, tick: string, ph: number) => { const top = B0 - v * SC; if (t < at) return null;
    return <g>
      <Glow d={`M${x},${B0} L${x},${top}`} c={NEG} sw={5} />
      <path d={`M${x - 26},${top + 34} L${x},${top} L${x + 26},${top + 34}`} fill="none" stroke={NEG} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={x} cy={top} r={10 + 3 * Math.sin(t * 5 + ph)} fill={NEG} />
      <g transform={`translate(${x},${top - 60}) scale(${k}) translate(${-x},${-(top - 60)})`}><Big x={x} y={top - 50} s={`+${Math.round(v)}%`} size={84} c={NEG} /></g>
      <Lb x={x} y={B0 + 56} s={tick} size={34} c="#fff" />
    </g>; };
  return <Svg>
    <PP x={400} y={110} s="the ride" t={t} at={vol - 0.1} size={40} />
    {t >= ride && <Pulse x={400} y={110} t={t} at={ride} c="#fff" R={140} n={2} />}
    {/* drawdown: account node → dashed neutral connector → dip marker */}
    <Pop x={AX} y={AY} t={t} at={dd - 0.1}>
      <circle cx={AX} cy={AY} r={38 + 2 * Math.sin(t * 3)} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.6} />
      <text x={AX} y={AY + 13} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={36}>$</text>
    </Pop>
    <Lb x={AX + 62} y={AY + 10} s="account" size={30} c={W(0.85)} a="start" o={rp(t, acct - 0.1, 0.3)} />
    {dip > 0 && <path d={`M${AX},${AY + 40} L${AX},${lerp(AY + 40, DY, dip)}`} fill="none" stroke={W(0.7)} strokeWidth={2.4} strokeDasharray="8 9" strokeDashoffset={-t * 25} />}
    {t >= k149 && <><circle cx={AX} cy={DY} r={14 * slam(t, k149)} fill={NEG} /><circle cx={AX} cy={DY} r={30 + 6 * Math.sin(t * 4)} fill="none" stroke={NEG} strokeWidth={2} />
      <Rings x={AX} y={DY} t={t} at={k149} c={NEG} R={260} n={3} /></>}
    {t >= k149 && <Big x={AX} y={DY + 170} s={`${MINUS}${Math.abs(v149).toFixed(1)}%`} size={130} c={NEG} />}
    <Lb x={AX} y={DY + 230} s="max drawdown" size={30} c={W(0.75)} o={rp(t, k149 + 0.3, 0.4)} />
    <line x1={760} x2={760} y1={160} y2={840} stroke={W(0.12)} strokeWidth={1.2} strokeDasharray="2 8" opacity={rp(t, two - 0.2, 0.4)} />
    {/* while short: mint short arrow, then the coral spikes */}
    <g transform={`translate(${sx},0)`}>
      <g opacity={rp(t, two - 0.1, 0.3)}>
        <line x1={1000} x2={1720} y1={B0} y2={B0} stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="3 8" />
      </g>
      <g transform={`translate(1350,200) scale(${back(t, short - 0.15, 0.45)})`}>
        <path d={`M0,-50 L0,40 M-24,16 L0,40 L24,16`} fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" transform={t >= zcar ? `rotate(${Math.sin((t - zcar) * 30) * 10 * Math.max(0, 1 - (t - zcar) / 0.6)})` : undefined} />
        <circle r={70} fill="none" stroke={POS} strokeOpacity={0.4} strokeWidth={1.4} strokeDasharray="2 6" />
      </g>
      <Lb x={1350} y={310} s="short" size={32} c={POS} o={rp(t, short, 0.3)} />
      {spike(1120, z, zcar, zk, "ZCAR", 0)}
      {spike(1580, vv, vvos, vk, "VVOS", 1.7)}
      {t >= zcar && <><Rings x={1120} y={B0 - 214 * SC} t={t} at={zcar} c={NEG} R={300} n={3} /><Rays x={1120} y={B0 - 214 * SC} t={t} at={zcar} c={NEG} n={14} r0={30} r1={120} /></>}
      {t >= vvos && <><Rings x={1580} y={B0 - 213 * SC} t={t} at={vvos} c={NEG} R={300} n={3} /><Rays x={1580} y={B0 - 213 * SC} t={t} at={vvos} c={NEG} n={14} r0={30} r1={120} /></>}
      {t >= rose && t < vvos && <Pulse x={1120} y={B0} t={t} at={rose} c={NEG} R={160} n={2} />}
      {/* 20 days */}
      {t >= twenty && <g transform={`translate(1350,620) scale(${tk}) translate(-1350,-620)`}>
        <ContractClock t={t} x={1350} y={620} R={70} day={dday} color={NEG} />
        <Lb x={1350} y={758} s="20 days" size={32} c="#fff" />
      </g>}
    </g>
    {t >= twenty && <><Rings x={1350} y={620} t={t} at={twenty} c="#fff" R={520} n={3} /><Rays x={1350} y={620} t={t} at={twenty} c="#fff" n={20} r0={100} r1={160} /></>}
    {t >= days && <Pulse x={1350} y={620} t={t} at={days} c={NEG} R={200} n={2} />}
    {/* joke: small caps → fast lesson, odometer ring spins round the numbers */}
    {t >= joke && <rect x={0} y={0} width={1920} height={1080} fill="#fff" opacity={0.1 * c01(1 - (t - joke) / 0.4)} />}
    {t >= joke && <><TickRing x={1120} y={B0 - 214 * SC - 80} r={150} t={t} n={60} major={5} c={NEG} o={0.45} spin={120} />
      <TickRing x={1580} y={B0 - 213 * SC - 80} r={150} t={t} n={60} major={5} c={NEG} o={0.45} spin={-120} /></>}
    <PP x={1350} y={110} s="small caps" bg={C.peach} t={t} at={joke + 0.2} size={38} />
    {t >= nums && <Pulse x={1350} y={110} t={t} at={nums} c={C.peach} R={160} n={2} />}
  </Svg>;
};

// ── borrow → zero. The borrow: 15 %/yr "simulated" ring vs a dashed "?" real-fee slot; broker node; hard-to-borrow arrow climbs (no value).
// b = [borrow, borrowW, sim, fifteen, year, simulated, real, fees, broker, real2, hard, climb, fast]
export const F9Borrow: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [borrow, bw, sim, fif, year, simd, real, fees, broker, real2, hard, climb, fast] = b; const LX = 520, RX = 1360, Y = 440;
  const v = count(t, fif, year - fif + 0.2, 15); const up = rp(t, climb - 0.2, fast - climb + 0.3, EIO); const AY0 = 640, AY1 = lerp(640, 250, up);
  return <Svg>
    <PP x={LX} y={110} s="the borrow" t={t} at={borrow - 0.1} size={40} />
    {t >= bw && <Pulse x={LX} y={110} t={t} at={bw} c="#fff" R={140} n={2} />}
    {/* simulated borrow ring */}
    <Pop x={LX} y={Y} t={t} at={borrow + 0.1}>
      <TickRing x={LX} y={Y} r={200} t={t} n={72} major={6} c={LILAC} o={0.55} spin={6} />
      <circle cx={LX} cy={Y} r={165 + 3 * Math.sin(t * 2)} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={2.4} />
      {/* a borrowed share orbiting */}
      <rect x={LX + Math.cos(t * 1.4) * 165 - 12} y={Y + Math.sin(t * 1.4) * 165 - 12} width={24} height={24} rx={4} fill={GOLD} />
    </Pop>
    {t >= sim && <g transform={`translate(${LX},${Y}) scale(${slam(t, fif)}) translate(${-LX},${-Y})`}>
      <Big x={LX} y={Y + 30} s={`${Math.round(v)}%`} size={140} c="#fff" />
      <Lb x={LX} y={Y + 90} s="a year" size={30} c={W(0.8)} />
    </g>}
    {t >= fif && <Halo x={LX} y={Y} t={t} at={fif} c="#fff" r0={165} R={90} />}
    <PP x={LX} y={Y + 270} s="simulated" bg={LILAC} t={t} at={simd - 0.1} size={44} />
    {t >= simd && <Rings x={LX} y={Y + 270} t={t} at={simd} c={LILAC} R={260} n={3} />}
    {/* real fee: dashed empty slot with "?" */}
    <g opacity={rp(t, real - 0.15, 0.3)}>
      <circle cx={RX} cy={Y} r={165} fill="none" stroke={W(0.8)} strokeWidth={2.4} strokeDasharray="10 10" transform={`rotate(${t * 12} ${RX} ${Y})`} />
      <text x={RX} y={Y + 55} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={160} fontWeight={300} opacity={0.65 + 0.3 * Math.sin(t * 4)}>?</text>
    </g>
    {t >= real && <Rings x={RX} y={Y} t={t} at={real} c="#fff" R={300} n={2} />}
    <Link x1={LX + 210} y1={Y} x2={RX - 175} y2={Y} t={t} at={real} d={0.5} c={W(0.7)} />
    <Lb x={(LX + RX) / 2} y={Y - 24} s="vs" size={34} c={W(0.75)} o={rp(t, real + 0.3, 0.3)} />
    <PP x={RX} y={Y + 270} s="real fee" t={t} at={fees - 0.1} size={44} />
    {/* broker node */}
    <Pop x={RX} y={140} t={t} at={broker - 0.1}>
      <path d={`M${RX - 60},${150} L${RX},${105} L${RX + 60},${150} Z`} fill="none" stroke="#fff" strokeWidth={2.4} strokeLinejoin="round" />
      {[-40, -14, 14, 40].map((dx) => <line key={dx} x1={RX + dx} x2={RX + dx} y1={160} y2={200} stroke="#fff" strokeWidth={3} />)}
      <line x1={RX - 62} x2={RX + 62} y1={208} y2={208} stroke="#fff" strokeWidth={2.4} />
    </Pop>
    <Lb x={RX + 90} y={170} s="broker" size={30} c={W(0.8)} a="start" o={rp(t, broker, 0.3)} />
    <Link x1={RX} y1={212} x2={RX} y2={Y - 170} t={t} at={broker} d={0.4} c={W(0.6)} />
    {/* hard to borrow → fees climb fast (an arrow, no value) */}
    <PP x={RX} y={Y + 360} s="hard to borrow" bg={NEG} t={t} at={hard - 0.1} size={36} />
    {t >= real2 && <Pulse x={RX} y={Y} t={t} at={real2} c={NEG} R={260} n={2} />}
    {up > 0 && <g>
      <Glow d={`M1650,${AY0} L1650,${AY1}`} c={NEG} sw={5} />
      <path d={`M1622,${AY1 + 34} L1650,${AY1} L1678,${AY1 + 34}`} fill="none" stroke={NEG} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
    </g>}
    {t >= fast && <><Rings x={1650} y={250} t={t} at={fast} c={NEG} R={220} n={3} /></>}
    <Lb x={1650} y={700} s="fees" size={30} c={NEG} o={rp(t, climb - 0.1, 0.3)} />
  </Svg>;
};

// ── zero → fund. Empty share lattice "0 shares to borrow" · HALTED gate slams shut · the rent meter keeps ticking while the door stays shut.
// b = [zero, zeroW, shares, all, halt, halted, halt2, pay, fee, every, day, door, shut]
export const F9Zero: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [zero, zw, sh, all, halt, halted, halt2, pay, fee, every, day, door, shut] = b; const LX = 500, Y = 420, GX = 1360; const out = rp(t, zero, zw - zero + 0.2, EIO);
  const gk = slam(t, halt); const sx = shake(t, halt, 14);
  return <Svg>
    {/* lattice empties out */}
    {Array.from({ length: 30 }, (_, i) => { const cx = LX - 200 + (i % 6) * 80, cy = Y - 160 + Math.floor(i / 6) * 70; const gone = c01(out * 1.6 - (i % 7) * 0.08);
      return <g key={i}>
        <rect x={cx - 24} y={cy - 24} width={48} height={48} rx={6} fill="none" stroke={W(0.45)} strokeWidth={1.4} strokeDasharray="4 5" opacity={rp(t, 0.05 + i * 0.01, 0.3)} />
        {gone < 1 && <rect x={cx - 20} y={cy - 20 + gone * 120} width={40} height={40} rx={5} fill={GOLD} fillOpacity={0.55 + 0.2 * Math.sin(t * 3 + i)} opacity={1 - gone} />}
      </g>; })}
    {t >= zw && <g transform={`translate(${LX},${Y}) scale(${slam(t, zw)}) translate(${-LX},${-Y})`}>
      <circle cx={LX} cy={Y - 10} r={110} fill="rgba(4,9,13,0.8)" stroke="#fff" strokeWidth={2.6} />
      <Big x={LX} y={Y + 45} s="0" size={160} c="#fff" />
    </g>}
    {t >= zw && <Rings x={LX} y={Y} t={t} at={zw} c="#fff" R={360} n={3} />}
    <PP x={LX} y={Y + 300} s="shares to borrow" t={t} at={sh - 0.1} size={40} />
    {t >= all && <Pulse x={LX} y={Y} t={t} at={all} c="#fff" R={260} n={2} />}
    {/* HALTED gate */}
    <g transform={`translate(${sx},0)`}>
      {t >= halt - 0.1 && <g transform={`translate(${GX},${Y}) scale(${gk || 1}) translate(${-GX},${-Y})`}>
        <path d={`M${GX - 140},${Y} L${GX + 140},${Y}`} fill="none" stroke={W(0.4)} strokeWidth={2} strokeDasharray="6 8" />
        <Gate t={t} x={GX} y={Y} w={240} h={300} open={1 - rp(t, halt - 0.1, 0.25, EIO)} c={NEG} />
        <Padlock x={GX} y={Y + 210} s={0.55} c={NEG} o={rp(t, shut - 0.1, 0.3)} />
      </g>}
      <PP x={GX} y={150} s="HALTED" bg={NEG} t={t} at={halted - 0.15} size={52} />
    </g>
    {t >= halt && <><Rings x={GX} y={Y} t={t} at={halt} c={NEG} R={420} n={3} /><Rays x={GX} y={Y} t={t} at={halt} c={NEG} n={16} r0={170} r1={140} /></>}
    {t >= door && <Pulse x={GX} y={Y} t={t} at={door} c={NEG} R={260} n={2} />}
    {t >= shut && <Rings x={GX} y={Y + 210} t={t} at={shut} c={NEG} R={180} n={2} />}
    {/* rent meter keeps ticking */}
    <Pop x={1700} y={640} t={t} at={halt2 - 0.1}><RentMeter t={t} x={1700} y={640} r={80} at={fee} per={0.35} /></Pop>
    <Lb x={1700} y={510} s="fee · every day" size={30} c={NEG} o={rp(t, pay - 0.1, 0.3)} />
    {t >= every && <Pulse x={1700} y={640} t={t} at={every} c={NEG} R={180} n={2} />}
    {t >= day && <Halo x={1700} y={640} t={t} at={day} c={NEG} r0={80} R={70} />}
  </Svg>;
};

// ── fund → end. Split: the fund's contract (discount, lowest-price reset) vs you (short side only + daily rent). "?" on q3.
// b = [fund, notice, diff, fund2, edge, written, contract, fund3, discount, fund4, lowest, reset, you, short, you2, rent, day, q3, dead]
export const F9Fund: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [fund, notice, diff, fund2, edge, written, contract, fund3, disc, fund4, lowest, reset, you, short, you2, rent, day, q3, dead] = b;
  const div = rp(t, fund, 0.6, EIO); const LX = 480, RX = 1440; const card = rp(t, fund2 - 0.1, 0.6, EIO); const seal = t < contract ? 0 : 1 + 0.6 * Math.pow(1 - rp(t, contract, 0.3, EIO), 2);
  const CY = 470;
  return <Svg>
    <line x1={960} x2={960} y1={540 - 400 * div} y2={540 + 300 * div} stroke={W(0.4)} strokeWidth={1.6} strokeDasharray="4 8" />
    {t < fund + 1.2 && <><Rings x={960} y={480} t={t} at={fund} c="#fff" R={760} n={3} /><Rays x={960} y={480} t={t} at={fund} c="#fff" n={16} r0={60} r1={220} /></>}
    <PP x={LX} y={130} s="the fund" bg={GOLD} t={t} at={notice - 0.1} size={42} />
    <PP x={RX} y={130} s="you" t={t} at={diff - 0.1} size={42} />
    {/* the contract card */}
    {card > 0 && <g opacity={c01(card * 2)} transform={`translate(0,${(1 - card) * 40})`}>
      <rect x={LX - 300} y={CY - 210} width={600} height={470} rx={22} fill="rgba(4,9,13,0.72)" stroke={GOLD} strokeWidth={2.4} />
      <path d={`M${LX - 278},${CY - 210} H${LX - 278 + 556 * card}`} stroke={GOLD} strokeWidth={4} />
      <rect x={LX - 308} y={CY - 218} width={616} height={486} rx={27} fill="none" stroke={GOLD} strokeOpacity={0.07 + 0.05 * Math.sin(t * 3)} strokeWidth={8} />
      <text x={LX - 260} y={CY - 140} fill={GOLD} fontFamily={display} fontSize={34} letterSpacing="0.08em" opacity={rp(t, edge - 0.1, 0.3)}>CONTRACT</text>
      {[0, 1].map((i) => <line key={i} x1={LX - 260} x2={LX - 260 + 340 * rp(t, written - 0.1 + i * 0.15, 0.5, EIO)} y1={CY - 100 + i * 22} y2={CY - 100 + i * 22} stroke={W(0.35)} strokeWidth={3} strokeLinecap="round" />)}
      <g transform={`translate(${LX + 200},${CY - 130}) scale(${seal})`}>
        <circle r={44} fill={GOLD} fillOpacity={0.18} stroke={GOLD} strokeWidth={3} />
        <circle r={32} fill="none" stroke={GOLD} strokeWidth={1.4} strokeDasharray="3 5" transform={`rotate(${t * 40})`} />
        <path d="M-14,1 L-4,11 L15,-9" fill="none" stroke={GOLD} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* row 1: discount (gap between two bars) */}
      <g opacity={rp(t, fund3 - 0.1, 0.3)}>
        <rect x={LX - 260} y={CY - 30} width={70} height={60} rx={6} fill="none" stroke="#fff" strokeWidth={2.2} />
        <rect x={LX - 172} y={CY - 30 + 60 * 0.2} width={70} height={60 * 0.8} rx={6} fill={POS} fillOpacity={0.25} stroke={POS} strokeWidth={2.2} transform={`translate(0,${(1 - rp(t, disc - 0.1, 0.4, EIO)) * -12})`} />
        <text x={LX - 70} y={CY + 14} fill="#fff" fontFamily={display} fontSize={38}>discount</text>
      </g>
      {/* row 2: lowest-price reset (5-day window, min ringed) */}
      <g opacity={rp(t, fund4 - 0.1, 0.3)}>
        {[0.4, 0.75, 0.2, 0.95, 0.55].map((h, i) => { const x = LX - 255 + i * 34, y = CY + 150 - h * 50; const isMin = i === 3;
          return <g key={i}><circle cx={x} cy={y} r={7} fill={isMin ? POS : W(0.7)} />{isMin && t >= lowest && <circle cx={x} cy={y} r={16 + 3 * Math.sin(t * 5)} fill="none" stroke={POS} strokeWidth={2.4} />}</g>; })}
        <path d={`M${LX - 255},${CY + 175} L${LX - 119},${CY + 175}`} stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="3 5" />
        <path d={`M${LX - 85},${CY + 110} A 22 22 0 1 1 ${LX - 85},${CY + 150}`} fill="none" stroke={POS} strokeWidth={3} strokeLinecap="round" transform={`rotate(${t >= reset ? (t - reset) * 360 : 0} ${LX - 85} ${CY + 130})`} opacity={rp(t, reset - 0.1, 0.3)} />
        <text x={LX - 45} y={CY + 145} fill="#fff" fontFamily={display} fontSize={32}>lowest-price reset</text>
      </g>
    </g>}
    {t >= contract && <><Rings x={LX + 200} y={CY - 130} t={t} at={contract} c={GOLD} R={260} n={3} /></>}
    {t >= disc && <Pulse x={LX - 180} y={CY} t={t} at={disc} c={POS} R={140} n={2} />}
    {t >= lowest && <Rings x={LX - 153} y={CY + 103} t={t} at={lowest} c={POS} R={160} n={2} />}
    {/* you: short side only */}
    <g transform={`translate(1250,${CY - 40}) scale(${back(t, you - 0.1, 0.45)})`}>
      <circle r={110} fill="rgba(4,9,13,0.55)" stroke={POS} strokeWidth={2.4} />
      <TickRing x={0} y={0} r={130} t={t} n={40} major={5} c={POS} o={0.45} spin={10} />
      <path d="M0,-55 L0,50 M-28,22 L0,50 L28,22" fill="none" stroke={POS} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" transform={`translate(0,${4 * Math.sin(t * 3)})`} />
    </g>
    {t >= you && <Halo x={1250} y={CY - 40} t={t} at={you} c={POS} r0={110} R={90} />}
    <PP x={1250} y={CY + 170} s="short side" bg={POS} t={t} at={short - 0.1} size={40} />
    <Pop x={1660} y={CY - 40} t={t} at={you2 - 0.1}><RentMeter t={t} x={1660} y={CY - 40} r={95} at={rent} per={0.3} /></Pop>
    <PP x={1660} y={CY + 170} s="rent · daily" bg={NEG} t={t} at={rent - 0.1} size={40} />
    {t >= day && <Pulse x={1660} y={CY - 40} t={t} at={day} c={NEG} R={200} n={2} />}
    {/* edge stays with the fund: a mint link from contract to the fund pill */}
    <Link x1={LX + 300} y1={CY - 130} x2={LX + 140} y2={150} t={t} at={edge} d={0.5} c={POS} bend={0.2} />
    <QMark t={t} x={960} y={820} size={130} at={q3} fs={false} />
    {t >= dead && <Pulse x={960} y={790} t={t} at={dead} c={C.peach} R={160} n={2} />}
  </Svg>;
};
