// QM v1 · 02_free — who he is (monogram ring, name pills, online network), the claim (3 setups, tens of millions, a few years),
// published free (no course / no Discord / no Lamborghini, struck), just the rules, the chef + recipe joke, the either/or balance,
// code his rules exactly, run them on every stock, and the 5-question roadmap intro.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { Rings, Rays } from "../../orb2/figs/01";
import { Strike, fmtN } from "../../exits1/figs/01";
import { QMark } from "../story";
import { Svg, Lb, Big, Pill, dr, Glow, count, TickRing, W, rp, lerp, c01, EIO, GOLD } from "../motifs";
import { SRC } from "../data";
import { QMRing, Orbit3, RuledLines, Phyl } from "./01";

// ── who + online · the monogram ring; "Kristjan Kullamägi" pill; on "online" a network ring of nodes links in; "Qullamaggie" pill.
export const Who: React.FC<{ t: number; bName: number; bOnline: number; bHandle: number }> = ({ t, bName, bOnline, bHandle }) => {
  const cx = 960, cy = 390; const on = rp(t, bOnline, 0.9, EIO);
  return <Svg>
    <Rings x={cx} y={cy} t={t} at={0.05} c={C.peach} R={420} n={2} />
    {on > 0 && <g transform={`translate(${cx},${cy}) rotate(${t * 6})`}>
      <circle r={300} fill="none" stroke={W(0.18)} strokeDasharray="1 8" opacity={on} />
      {Array.from({ length: 18 }, (_, i) => { const a = (i / 18) * Math.PI * 2; const e = c01(on * 1.6 - (i % 6) * 0.1); const px = Math.cos(a) * 300, py = Math.sin(a) * 300;
        return <g key={i} opacity={e}>{dr(`M${Math.cos(a) * 180},${Math.sin(a) * 180} L${px},${py}`, e, W(0.25), 1.2)}<circle cx={px} cy={py} r={i % 3 ? 4 : 7} fill={i % 3 ? "#fff" : C.peach} /></g>; })}
    </g>}
    <QMRing x={cx} y={cy} r={160} t={t} e={rp(t, 0, 0.8, EIO)} />
    <Pill x={cx} y={760} s={SRC.subject.name} size={36} o={rp(t, bName, 0.35)} />
    <g opacity={rp(t, bHandle, 0.35)}><Pill x={cx} y={840} s={SRC.subject.screen} size={36} bg={C.peach} /></g>
    {t > bHandle && <Rings x={cx} y={840} t={t} at={bHandle} c={C.peach} R={200} n={2} />}
  </Svg>;
};

// ── site · a thin "website" frame around the monogram; 3 setups orbit in; "tens of millions" (gold ring of ticks); "a few years".
export const Site: React.FC<{ t: number; bSite: number; bThree: number; bSetups: number; bTens: number; bYears: number }> = ({ t, bSite, bThree, bSetups, bTens, bYears }) => {
  const f = rp(t, bSite - 0.25, 0.7, EIO); const mx = 700, my = 450; const tens = rp(t, bTens, 0.9, EIO);
  const fr = `M380,170 H1540 A24,24 0 0 1 1564,194 V740 A24,24 0 0 1 1540,764 H380 A24,24 0 0 1 356,740 V194 A24,24 0 0 1 380,170 Z`;
  return <Svg>
    {dr(fr, f, W(0.4), 1.6)}
    {dr("M356,230 H1564", f, W(0.18), 1.2)}
    {[0, 1, 2].map((k) => <circle key={k} cx={392 + k * 28} cy={200} r={7} fill="none" stroke={W(0.5)} strokeWidth={1.5} opacity={f} />)}
    <QMRing x={mx} y={my} r={115} t={t + 2} />
    <Orbit3 x={mx} y={my} R={200} t={t} ons={[bThree, (bThree + bSetups) / 2, bSetups]} spin={t > bTens ? 30 : 12} />
    {tens > 0 && <><TickRing x={1220} y={430} r={170} t={t} n={90} major={9} c={GOLD} e={tens} spin={-4} />
      <circle cx={1220} cy={430} r={140} fill="none" stroke={GOLD} strokeOpacity={0.3} strokeDasharray="2 7" opacity={tens} /></>}
    <g opacity={rp(t, bTens, 0.35)}><Lb x={1220} y={440} s="tens of" size={44} c={GOLD} w={300} /><Lb x={1220} y={492} s="millions" size={44} c={GOLD} w={300} /></g>
    {t > bTens && <Rings x={1220} y={430} t={t} at={bTens} c={GOLD} R={300} n={2} />}
    <Pill x={1220} y={680} s="a few years" o={rp(t, bYears, 0.35)} />
  </Svg>;
};

// ── no / disc / lambo · three things he doesn't sell, each drawn then struck on its word: a course (open book),
// a Discord (speech-bubble ring), a Lamborghini (thin wedge line) inside a thumbnail frame.
export const NoThree: React.FC<{ t: number; on: number[]; hit: number[]; bThumb: number }> = ({ t, on, hit, bThumb }) => {
  const xs = [460, 960, 1460], y = 430; const lab = ["course", "Discord", "Lamborghini"];
  const glyph = (i: number, e: number) => {
    if (i === 0) return <g>{dr("M0,-70 C-50,-92 -110,-88 -150,-70 V80 C-110,62 -50,58 0,80 Z", e, "#fff", 2.4)}{dr("M0,-70 C50,-92 110,-88 150,-70 V80 C110,62 50,58 0,80 Z", e, "#fff", 2.4)}
      {[0, 1, 2, 3].map((k) => <g key={k}>{dr(`M-128,${-40 + k * 28} H-28`, e, W(0.4), 1.6)}{dr(`M28,${-40 + k * 28} H128`, e, W(0.4), 1.6)}</g>)}</g>;
    if (i === 1) return <g>{dr("M-130,0 A130,105 0 1 1 -60,90 L-120,128 L-96,72 A130,105 0 0 1 -130,0 Z", e, "#fff", 2.4)}
      {[-44, 0, 44].map((dx, k) => <circle key={k} cx={dx} cy={0} r={9} fill="#fff" opacity={e} />)}</g>;
    return <g>{dr("M-170,40 L-150,6 L-60,-34 L40,-40 L150,-6 L172,18 L172,40 Z", e, "#fff", 2.4)}{dr("M-60,-34 L-10,-6 H120", e, W(0.45), 1.6)}
      {[-100, 110].map((wx, k) => <g key={k}><circle cx={wx} cy={42} r={30} fill="rgba(4,9,13,0.85)" stroke="#fff" strokeWidth={2.4} opacity={e} /><circle cx={wx} cy={42} r={10} fill="none" stroke={W(0.6)} strokeWidth={1.5} opacity={e} /></g>)}</g>;
  };
  return <Svg>
    {xs.map((x, i) => { const e = rp(t, on[i], 0.55, EIO); const s = rp(t, hit[i], 0.3, EIO);
      return <g key={i} opacity={c01(e * 3) * (1 - 0.45 * rp(t, hit[i] + 0.6, 0.5))}>
        <circle cx={x} cy={y} r={190} fill="none" stroke={W(0.12)} strokeDasharray="2 8" />
        <g transform={`translate(${x},${y})`}>{glyph(i, e)}</g>
        {i === 2 && dr(`M${x - 215},${y - 125} H${x + 215} V${y + 125} H${x - 215} Z`, rp(t, bThumb, 0.5, EIO), C.peach, 2)}
        <Strike x0={x - 170} y0={y + 150} x1={x + 170} y1={y - 150} e={s} sw={5} />
        {s > 0 && <Rings x={x} y={y} t={t} at={hit[i]} c={NEG} R={240} n={2} />}
        <Lb x={x} y={y + 250} s={`no ${lab[i]}`} size={32} c={s > 0 ? NEG : C.text2} o={e} />
      </g>; })}
  </Svg>;
};

// ── rules · DING: just the rules — five ruled lines draw, gold rings on "rules".
export const JustRules: React.FC<{ t: number; bRules: number }> = ({ t, bRules }) => <Svg>
  <Rings x={960} y={450} t={t} at={0} c={C.peach} R={420} n={3} />
  <TickRing x={960} y={450} r={300} t={t} n={120} major={10} e={rp(t, 0, 0.8, EIO)} o={0.5} />
  <RuledLines x={760} y={360} w={400} t={t} at={0.05} n={5} gap={0.1} dy={46} sw={3} />
  {t > bRules && <Rings x={960} y={450} t={t} at={bRules} c={GOLD} R={360} n={2} />}
  <Pill x={960} y={830} s="free" o={rp(t, bRules, 0.4)} />
</Svg>;

// ── chef + open · a plate (tick ring) holding a recipe card (ruled lines) that prints on "printing"; gold "secret" ring;
// on "menu" the card slides out as the menu; on the open cue a door swings open (dashed arc), mint light through it.
export const Chef: React.FC<{ t: number; bChef: number; bPrint: number; bSecret: number; bMenu: number; bOpenCue: number; bOpen: number }> = ({ t, bChef, bPrint, bSecret, bMenu, bOpenCue, bOpen }) => {
  const px = 640, py = 450; const m = rp(t, bMenu, 0.8, EIO); const cx = lerp(px, 1020, m), cy = py; const sec = rp(t, bSecret, 0.5);
  const door = rp(t, bOpenCue, 0.5, EIO); const sw = rp(t, bOpen, 0.9, EIO); const dx = 1480, dy = 470, dw = 200, dh = 340;
  return <Svg>
    <g opacity={1 - 0.6 * m}>
      <TickRing x={px} y={py} r={270} t={t} n={120} major={12} e={rp(t, 0, 0.8, EIO)} o={0.6} />
      <circle cx={px} cy={py} r={225} fill="none" stroke={W(0.3)} strokeWidth={1.4} />
      <circle cx={px} cy={py} r={205} fill="none" stroke={W(0.12)} strokeDasharray="2 7" />
    </g>
    {/* the recipe card */}
    <g transform={`translate(${cx},${cy}) rotate(${lerp(-6, 0, m)})`}>
      <rect x={-130} y={-170} width={260} height={340} rx={14} fill="rgba(4,9,13,0.7)" stroke={sec > 0 ? GOLD : "#fff"} strokeWidth={2.2} opacity={rp(t, bChef - 0.6, 0.5)} />
      <RuledLines x={-100} y={-110} w={170} t={t} at={bPrint} n={6} gap={0.14} dy={44} sw={2.2} />
      {sec > 0 && <rect x={-146} y={-186} width={292} height={372} rx={22} fill="none" stroke={GOLD} strokeOpacity={0.45} strokeWidth={1.6} strokeDasharray="3 6" opacity={sec} />}
    </g>
    <Lb x={cx} y={cy - 200} s={m > 0.5 ? "menu" : "secret recipe"} size={30} c={GOLD} o={sec} />
    {/* the restaurant door */}
    {door > 0 && <g opacity={door}>
      <rect x={dx} y={dy - dh / 2} width={dw} height={dh} fill="none" stroke={W(0.5)} strokeWidth={2} />
      {sw > 0 && <g opacity={sw}>{[0, 1, 2, 3, 4].map((k) => <line key={k} x1={dx + dw * 0.5} y1={dy - dh / 2 + 30 + k * 70} x2={dx + dw * 0.5 + 220} y2={dy - dh / 2 + 10 + k * 80} stroke={POS} strokeOpacity={0.35} strokeWidth={1.6} />)}</g>}
      <path d={`M${dx},${dy - dh / 2} L${dx + dw * lerp(1, 0.28, sw)},${dy - dh / 2 + lerp(0, 34, sw)} V${dy + dh / 2 - lerp(0, 34, sw)} L${dx},${dy + dh / 2} Z`} fill="rgba(4,9,13,0.85)" stroke="#fff" strokeWidth={2.4} />
      {dr(`M${dx + dw},${dy + dh / 2 + 18} A${dw},${dw * 0.35} 0 0 1 ${dx},${dy + dh / 2 + 18}`, sw, POS, 1.6, { strokeDasharray: "4 7" })}
      <Pill x={dx + dw / 2} y={dy + dh / 2 + 90} s="open" bg="#A6EBC5" o={sw} />
    </g>}
  </Svg>;
};

// ── either + or · a balance: left ring "generous" (mint) dips on "generous"; right ring "recipe ≠ secret" (gold) on "recipe";
// the beam returns level and the "?" lands on the pivot on "secret".
export const Balance: React.FC<{ t: number; bGen: number; bOr: number; bRec: number; bQ: number }> = ({ t, bGen, bOr, bRec, bQ }) => {
  const px = 960, py = 330, L = 480; const g = rp(t, bGen, 0.7, EIO); const o = rp(t, bOr, 0.6, EIO); const r = rp(t, bRec, 0.7, EIO); const lv = rp(t, bQ - 0.3, 0.8, EIO);
  const ang = (r * 18 - g * 9) * (1 - lv) + Math.sin(t * 1.3) * 0.6;
  const a = (ang * Math.PI) / 180; const lx = px - Math.cos(a) * L, ly = py - Math.sin(a) * L, rx = px + Math.cos(a) * L, ry = py + Math.sin(a) * L;
  const pan = (x: number, y: number, c: string, e: number, s1: string, s2?: string) => <g opacity={0.35 + 0.65 * e}>
    <line x1={x} y1={y} x2={x - 70} y2={y + 170} stroke={W(0.35)} strokeWidth={1.4} /><line x1={x} y1={y} x2={x + 70} y2={y + 170} stroke={W(0.35)} strokeWidth={1.4} />
    <TickRing x={x} y={y + 290} r={125} t={t} n={60} major={5} c={e > 0 ? c : W(0.5)} e={1} o={0.7} />
    <circle cx={x} cy={y + 290} r={100} fill="rgba(4,9,13,0.6)" stroke={c} strokeOpacity={0.35 * e} strokeWidth={1.4} />
    <Lb x={x} y={y + (s2 ? 284 : 300)} s={s1} size={32} c={e > 0 ? "#fff" : C.text2} o={e} />
    {s2 && <Lb x={x} y={y + 324} s={s2} size={32} c="#fff" o={e} />}
  </g>;
  return <Svg>
    <path d={`M${px},${py} L${px - 60},${py + 120} H${px + 60} Z`} fill="none" stroke={W(0.6)} strokeWidth={2} />
    <Glow d={`M${lx},${ly} L${rx},${ry}`} c="#fff" sw={2.4} />
    <circle cx={px} cy={py} r={9} fill={GOLD} />
    {pan(lx, ly, POS, g, "generous")}
    {pan(rx, ry, GOLD, r, "recipe", "isn't secret")}
    {g > 0 && <Rings x={lx} y={ly + 290} t={t} at={bGen} c={POS} R={220} n={2} />}
    {r > 0 && <Rings x={rx} y={ry + 290} t={t} at={bRec} c={GOLD} R={220} n={2} />}
    <g opacity={o}><Lb x={px} y={py + 190} s="or" size={44} c={C.text2} w={300} /></g>
    {t > bQ && <QMark t={t} at={bQ} x={px} y={py - 120} size={150} fs={false} />}
  </Svg>;
};

// ── one · one way to find out: a dashed mint path seeks a target ring (crosshair) and locks on "find".
export const OneWay: React.FC<{ t: number; bOne: number; bFind: number }> = ({ t, bOne, bFind }) => {
  const tx = 1260, ty = 450; const e = rp(t, bOne - 0.1, 0.9, EIO); const lock = rp(t, bFind, 0.4);
  return <Svg>
    {[0, 1, 2, 3].map((k) => <circle key={k} cx={tx} cy={ty} r={60 + k * 60} fill="none" stroke={k === 0 && lock > 0 ? POS : W(0.25 - k * 0.04)} strokeWidth={k === 0 ? 2.4 : 1.2} strokeDasharray={k % 2 ? "2 8" : undefined} />)}
    {[0, 90, 180, 270].map((d) => { const a = (d * Math.PI) / 180; return <line key={d} x1={tx + Math.cos(a) * 200} y1={ty + Math.sin(a) * 200} x2={tx + Math.cos(a) * 250} y2={ty + Math.sin(a) * 250} stroke={W(0.6)} strokeWidth={2} />; })}
    <Glow d={`M380,700 C640,700 760,300 980,380 S1180,450 ${tx},${ty}`} c={POS} sw={2.4} e={e} />
    <circle cx={380} cy={700} r={8} fill={POS} />
    <circle cx={tx} cy={ty} r={12} fill={lock > 0 ? POS : W(0.6)} />
    {lock > 0 && <Rings x={tx} y={ty} t={t} at={bFind} c={POS} R={320} n={3} />}
    <Big x={620} y={330} s="1" size={150} c="#fff" o={rp(t, bOne, 0.35)} />
  </Svg>;
};

// ── code · "</>" draws; his rules (peach list) on "rules"; my code lines (gold) on "exactly", linked line by line; check on "writes".
export const CodeMatch: React.FC<{ t: number; bRules: number; bExact: number; bWrites: number }> = ({ t, bRules, bExact, bWrites }) => {
  const ok = rp(t, bWrites, 0.4);
  return <Svg>
    <text x={960} y={250} textAnchor="middle" fill="#fff" fontFamily={display} fontWeight={300} fontSize={110} opacity={rp(t, 0, 0.4)}>{"</>"}</text>
    <RuledLines x={360} y={380} w={330} t={t} at={bRules} n={5} gap={0.08} dy={70} sw={2.6} />
    <RuledLines x={1180} y={380} w={330} t={t} at={bExact} n={5} gap={0.1} dy={70} sw={2.6} c={GOLD} bullet={GOLD} />
    {[0, 1, 2, 3, 4].map((k) => { const e = rp(t, bExact + 0.15 + k * 0.1, 0.4, EIO); const y = 380 + k * 70;
      return <g key={k}>{dr(`M${760},${y} C${930},${y} ${1010},${y} ${1160},${y}`, e, W(0.3), 1.4, { strokeDasharray: "3 6" })}
        {ok > 0 && <g transform={`translate(${960},${y})`} opacity={c01(ok * 1.5 - k * 0.12)}><circle r={16} fill={POS} /><path d="M-7,0 L-2,6 L8,-6" fill="none" stroke="#0A0A0A" strokeWidth={3} strokeLinecap="round" /></g>}</g>; })}
    <Lb x={440} y={780} s="his rules" size={30} c={C.peach} o={rp(t, bRules, 0.4)} />
    <Lb x={1260} y={780} s="my code" size={30} c={GOLD} o={rp(t, bExact, 0.4)} />
    {ok > 0 && <Pill x={960} y={860} s="exactly" o={ok} />}
  </Svg>;
};

// ── run · the rules run on every stock: radar sweep over the sunflower; 17,816 lands on "every" (holds ≥ 1 s).
export const RunAll: React.FC<{ t: number; bLand: number }> = ({ t, bLand }) => {
  const n = count(t, 0.15, bLand - 0.15, SRC.data.stocks); const land = t >= bLand;
  return <Svg>
    <Phyl x={960} y={450} t={t} k={rp(t, 0, 0.7, EIO)} sweep={0.1} />
    <circle cx={960} cy={450} r={196} fill="rgba(4,9,13,0.75)" stroke={land ? POS : W(0.25)} strokeWidth={1.6} />
    <Big x={960} y={470} s={fmtN(n)} size={96} c={land ? "#fff" : W(0.85)} />
    <Lb x={960} y={524} s="stocks" size={30} c={C.peach} />
    {land && <Rings x={960} y={450} t={t} at={bLand} c={POS} R={420} n={2} />}
  </Svg>;
};

// ── road · WHOOSH overlay on the roadmap: rays at 0, "5" on "Five" (fades on r1); the "?" lands on "picky".
export const RoadIn: React.FC<{ t: number; bFive: number; bR1: number; bQ: number }> = ({ t, bFive, bR1, bQ }) => <Svg>
  <Rays x={960} y={470} t={t} at={0} c={C.peach} n={28} r0={120} r1={600} />
  <Rings x={960} y={470} t={t} at={0} c={C.peach} R={560} n={3} />
  <g opacity={rp(t, bFive, 0.3) * (1 - rp(t, bR1, 0.4))}><Big x={960} y={250} s="5" size={160} c={C.peach} />
    <TickRing x={960} y={200} r={110} t={t} n={5} major={1} c={C.peach} e={rp(t, bFive, 0.6)} o={0.8} /></g>
  {t > bQ && <QMark t={t} at={bQ} x={960} y={160} size={130} fs={false} />}
</Svg>;

