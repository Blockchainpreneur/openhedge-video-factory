// TRUMP v1 · 05_words — Q2 "Which words?": keyword tags; topic bars TO SCALE on a labelled 1.00 → 1.40 axis (1.24 / 1.35 / 1.33, Nasdaq 5-min median vs normal);
// extreme moves (≥ 10× normal) TO SCALE 0.8 / 5.6 / 7.1 % (Fed 2.6 % dim) → "7–9×"; luck 10,000 draws → 0.14 %; TAR·IFF joke; stock-market posts 1.18× · luck 12.6 % → not significant;
// "a compliment is not a catalyst"; April 9: the BUY card dims, the 1:18 pm pause card lights. Printed numbers only from SRC.words / SRC.data / SRC.apr9 / narration.
import React from "react";
import { Svg, Lb, Big, Pill, Glow, W, rp, lerp, c01, rng, EZ, EIO, GOLD, POS, NEG, C, display, Link, Pulse, Strike, TickRing, XMeter, PostCard, xr, pct, fmtN, GA } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { Pop, Halo, drift, back } from "../../knew/figs/01";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { Chip, Bar, Stamp, Check } from "./03";

const Wd = SRC.words, A = SRC.apr9, D = SRC.data;
const TOP = Wd.topics; // Tariffs 1.24 · China 1.35 · Fed 1.33 · Stock market 1.18 · Everything else 1.00

/** neutral golden-angle dot field (a drawing, never labelled with a count of its own). */
const Field: React.FC<{ t: number; x: number; y: number; r: number; n: number; e: number; o?: number; c?: string; spin?: number }> = ({ t, x, y, r, n, e, o = 1, c = W(0.6), spin = 2 }) => {
  const shown = Math.round(n * c01(e));
  return <g transform={`translate(${x},${y}) rotate(${t * spin})`} opacity={o}>{Array.from({ length: shown }, (_, i) => { const rr = r * Math.sqrt((i + 0.5) / n), a = i * GA; return <circle key={i} cx={Math.cos(a) * rr} cy={Math.sin(a) * rr} r={2.2} fill={c} opacity={0.35 + 0.4 * (0.5 + 0.5 * Math.sin(t * 2 + i * 0.7))} />; })}</g>;
};
/** typed text (characters appear from at over d). */
const typed = (s: string, t: number, at: number, d = 0.45) => s.slice(0, Math.ceil(s.length * rp(t, at, d, (x) => x)));

// ── tag → tar · posts stream through a tag ring; five keyword chips TYPE in on their words (type_burst on kw).  b = [every, tariffs, china, fed, oil, stock]
export const W5Tag: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [every, tar, chi, fed, oil, stock] = b; const KW: [string, number][] = [["tariffs", tar], ["China", chi], ["the Fed", fed], ["oil & war", oil], ["stock market", stock]];
  const R = rng(9); const fl = Array.from({ length: 70 }, () => [R(), R()]);
  return <Svg>
    {/* the stream of posts */}
    {fl.map(([a, s], i) => { const u = (t * (0.25 + 0.2 * s) + a) % 1; const x = lerp(120, 1180, u), y = 480 + (a - 0.5) * 520 * (1 - Math.min(1, Math.abs(u - 0.5) * 0) ) * Math.cos((u - 0.5) * 2.2);
      const thru = u > 0.5; return <circle key={i} cx={x} cy={y} r={thru ? 4 : 3} fill={thru ? GOLD : W(0.6)} opacity={rp(t, 0.1 + a * 0.8, 0.4) * (thru ? 0.9 : 0.5)} />; })}
    <TickRing x={650} y={480} r={170} t={t} n={60} major={5} c={GOLD} spin={20} e={rp(t, 0.1, 0.7)} />
    <circle cx={650} cy={480} r={150} fill="rgba(4,9,13,0.6)" stroke={GOLD} strokeWidth={2.4} />
    <Big x={650} y={470} s={fmtN(D.posts)} size={64} c="#fff" o={rp(t, every - 0.2, 0.4)} />
    <Lb x={650} y={520} s="posts tagged" size={30} c={W(0.7)} o={rp(t, every, 0.4)} />
    {t >= every && <Pulse x={650} y={480} t={t} at={every} c={GOLD} R={220} n={2} />}
    {/* keyword chips */}
    {KW.map(([s, at], i) => { const y = 200 + i * 135; const x = 1440; const txt = typed(s, t, at - 0.05, 0.35);
      return <g key={s}>
        <Link x1={820} y1={480} x2={x - 200} y2={y} t={t} at={at - 0.1} d={0.3} c={GOLD} o={0.6} />
        {t >= at - 0.1 && <Chip x={x} y={y + drift(t, i, 3)} s={txt.length ? txt : " "} t={t} size={46} on={rp(t, at + 0.2, 0.3)} c={i === 4 ? "#fff" : POS} />}
        {t >= at && <Pulse x={x} y={y} t={t} at={at} c={POS} R={120} n={1} />}
      </g>; })}
  </Svg>;
};

// ── tar → ext · topic bars TO SCALE on a labelled 1.00 → 1.40 axis; each column outline pops on its cue (pill_up) and the bar lands on its spoken number;
// the XMeter follows the current bar.  b = [tar, n24, chi, n35, fed, n33]
export const W5Topics: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [tar, n24, chi, n35, fed, n33] = b; const Y0 = 800, K = 1150; // px per 1.0 above 1.00
  const cols = [{ k: "Tariffs", v: TOP[0].v, cue: tar, land: n24, x: 380 }, { k: "China", v: TOP[1].v, cue: chi, land: n35, x: 680 }, { k: "Fed", v: TOP[2].v, cue: fed, land: n33, x: 980 }];
  const cur = t >= fed - 0.1 ? 2 : t >= chi - 0.1 ? 1 : 0; const prev = cur === 0 ? 1 : cols[cur - 1].v;
  return <Svg>
    <g opacity={rp(t, 0, 0.5)}>
      {[1.0, 1.1, 1.2, 1.3, 1.4].map((v) => <g key={v}><line x1={210} x2={1130} y1={Y0 - (v - 1) * K} y2={Y0 - (v - 1) * K} stroke={v === 1 ? W(0.7) : W(0.13)} strokeWidth={v === 1 ? 2 : 1} strokeDasharray={v === 1 ? undefined : "2 8"} />
        <Lb x={190} y={Y0 - (v - 1) * K + 10} s={`${v.toFixed(2)}×`} size={28} c={v === 1 ? "#fff" : W(0.5)} a="end" /></g>)}
      <Lb x={190} y={Y0 + 44} s="normal" size={28} c={W(0.6)} a="end" />
    </g>
    <Pop x={1530} y={100} t={t} at={0.1}><Pill x={1530} y={100} s="Nasdaq · next 5 min" size={32} /></Pop>
    {cols.map((cl, i) => { const show = rp(t, cl.cue - 0.05, 0.3); const g = rp(t, cl.land - 0.55, 0.55, EIO); const top = Y0 - (cl.v - 1) * K;
      return <g key={cl.k} opacity={show}>
        <rect x={cl.x - 80} y={top} width={160} height={Y0 - top} rx={6} fill="none" stroke={W(0.35)} strokeWidth={1.4} strokeDasharray="5 6" />
        <Bar x={cl.x} y0={Y0} w={160} h={(cl.v - 1) * K} e={g} c={POS} o={i === cur ? 1 : 0.55} />
        <Pop x={cl.x} y={Y0 + 50} t={t} at={cl.cue - 0.05}><Pill x={cl.x} y={Y0 + 52} s={cl.k} bg={i === cur ? POS : "#fff"} size={34} /></Pop>
        {g > 0 && <Big x={cl.x} y={Y0 - (cl.v - 1) * K * g - 26} s={xr(cl.v)} size={56} c={i === cur ? "#fff" : W(0.6)} />}
        {t >= cl.land && <Pulse x={cl.x} y={top} t={t} at={cl.land} c={POS} R={150} n={2} />}
      </g>; })}
    <XMeter t={t} x={1530} y={450} r={230} v={cols[cur].v} from={prev} at={cols[cur].land - 0.55} d={0.55} c={POS} big={92} e={rp(t, 0.1, 0.6)} showVal={!(t > cols[cur].land - 0.55 && t < cols[cur].land)} />
    {cols.map((cl, i) => i === cur && t >= cl.land ? <Pop key={i} x={1530} y={790} t={t} at={cl.land}><Pill x={1530} y={790} s={`+${Math.round((cl.v - 1) * 100)}% vs normal`} bg={POS} size={36} /></Pop> : null)}
    <Link x1={cols[cur].x + 90} y1={Y0 - (cols[cur].v - 1) * K} x2={1290} y2={450} t={t} at={cols[cur].land} d={0.4} c={POS} o={0.6} />
  </Svg>;
};

// ── ext → luck · extreme moves (≥ 10× normal): XMeter swings into the coral zone (tension_pulse), columns TO SCALE: random 0.8% (lands on "eight"),
// tariffs 5.6% (outline punches on r56, lands on "six"), China 7.1% (slams on r71, lands on "one"), Fed 2.6% dim; x79: "7–9×" hero.
// b = [ext, ten, r08, eight, r56, six, r71, one, x79, nine]
export const W5Extreme: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ext, ten, r08, eight, r56, six, r71, one, x79, nine] = b; const Y0 = 800, K = 58; const E = Wd.extreme;
  const cols = [{ i: 0, x: 760, cue: r08, land: eight, c: "#fff" }, { i: 1, x: 1030, cue: r56, land: six, c: POS }, { i: 2, x: 1300, cue: r71, land: one, c: POS }, { i: 3, x: 1570, cue: r71 + 0.9, land: r71 + 1.6, c: W(0.5) }];
  const sl = slam(t, r71); const sh = shake(t, r56, 8);
  return <Svg>
    <XMeter t={t} x={250} y={330} r={140} v={10} from={1} at={ext} d={ten - ext} c={NEG} big={54} e={rp(t, 0, 0.5)} showVal={t >= ten} />
    {t >= ext && t < ext + 4 && [0, 1, 2].map((k) => { const ph = ((t - ext) * 0.9 + k / 3) % 1; return <circle key={k} cx={250} cy={330} r={160 + ph * 100} fill="none" stroke={NEG} strokeOpacity={0.4 * (1 - ph)} strokeWidth={2} />; })}
    <Pop x={250} y={590} t={t} at={ten - 0.1}><Pill x={250} y={590} s="≥ 10× normal" bg={NEG} size={36} /></Pop>
    <g opacity={rp(t, 0.2, 0.5)}>
      <line x1={600} x2={1720} y1={Y0} y2={Y0} stroke={W(0.6)} strokeWidth={1.6} />
      {[0, 2, 4, 6, 8].map((v) => <g key={v}><line x1={600} x2={1720} y1={Y0 - v * K} y2={Y0 - v * K} stroke={W(0.12)} strokeDasharray="2 8" /><Lb x={585} y={Y0 - v * K + 10} s={`${v}%`} size={28} c={W(0.5)} a="end" /></g>)}
    </g>
    {cols.map((cl) => { const v = E[cl.i].v; const show = rp(t, cl.cue - 0.05, 0.25); const g = rp(t, cl.land - 0.5, 0.5, EIO); const dim = cl.i === 3 ? 0.45 : 1;
      const k = cl.i === 2 && sl > 0 ? 1 + (sl - 1) * 0.15 : 1; const top = Y0 - v * K;
      return <g key={cl.i} opacity={show * dim} transform={`translate(${cl.i === 1 ? sh : 0},0) translate(${cl.x},${Y0}) scale(${k}) translate(${-cl.x},${-Y0})`}>
        <rect x={cl.x - 75} y={top} width={150} height={v * K} rx={6} fill="none" stroke={W(0.35)} strokeWidth={1.4} strokeDasharray="5 6" />
        <Bar x={cl.x} y0={Y0} w={150} h={v * K} e={g} c={cl.c} />
        {g > 0 && <Big x={cl.x} y={Y0 - v * K * g - 24} s={pct(v)} size={cl.i === 3 ? 48 : 64} c={cl.i === 0 ? W(0.9) : cl.i === 3 ? W(0.7) : POS} />}
        <Lb x={cl.x} y={Y0 + 46} s={cl.i === 0 ? "random" : E[cl.i].k} size={32} c={cl.i === 0 ? W(0.75) : cl.i === 3 ? W(0.6) : "#fff"} />
        {t >= cl.land && cl.i < 3 && <Pulse x={cl.x} y={top} t={t} at={cl.land} c={cl.c} R={160} n={2} />}
      </g>; })}
    {t >= r56 && <Rings x={1030} y={Y0 - E[1].v * K} t={t} at={r56} c={POS} R={260} n={2} />}
    {t >= r71 && <Rings x={1300} y={Y0 - E[2].v * K} t={t} at={r71} c={POS} R={360} n={3} />}
    {/* 7–9× */}
    {t >= x79 - 0.1 && <>
      <Link x1={760} y1={Y0 - E[0].v * K - 80} x2={1030} y2={Y0 - E[1].v * K - 90} t={t} at={x79 - 0.1} d={0.4} c={POS} bend={-0.25} />
      <Link x1={760} y1={Y0 - E[0].v * K - 80} x2={1300} y2={Y0 - E[2].v * K - 90} t={t} at={x79 + 0.1} d={0.45} c={POS} bend={-0.25} />
      <Pop x={1170} y={160} t={t} at={x79}><Big x={1170} y={190} s={`${Wd.times}`} size={130} c={POS} /></Pop>
      {t >= nine && <Halo x={1170} y={150} t={t} at={nine} c={POS} r0={170} R={80} />}
    </>}
  </Svg>;
};

// ── luck → joke · 10,000 random draws stream into a neutral field (data_stream; "10,000" lands on "thousand"); the tariff number = ONE gold marker far right;
// riser charge → p014 verdict: "0.14%" white hero + "luck" + verdict rings; real: mint check "real".  b = [luck, thousand, p014, four, real]
export const W5Luck: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [luck, thou, p014, four, real] = b; const n = Math.round(t >= thou ? D.luckDraws : lerp(0, D.luckDraws, rp(t, luck + 0.3, thou - luck - 0.3, EIO)));
  const ch = t < p014 ? rp(t, p014 - 1, 1, EIO) : 0; const R = rng(5); const st = Array.from({ length: 40 }, () => [R(), R()]);
  const GX = 1500, GY = 360;
  return <Svg>
    {st.map(([a, s], i) => { const u = ((t - luck) * (0.5 + 0.4 * s) + a) % 1; return t >= luck ? <circle key={i} cx={lerp(60, 520, u)} cy={360 + (a - 0.5) * 320} r={2.5} fill={W(0.7)} opacity={(1 - rp(t, p014, 0.5)) * 0.8} /> : null; })}
    <Field t={t} x={640} y={360} r={250} n={520} e={rp(t, luck, thou - luck + 0.3)} o={lerp(1, 0.45, rp(t, p014, 0.5))} />
    <Big x={640} y={720} s={fmtN(n)} size={84} c="#fff" o={rp(t, luck, 0.3)} />
    <Lb x={640} y={775} s="random draws" size={30} c={W(0.7)} o={rp(t, luck, 0.3)} />
    {t >= thou && <Pulse x={640} y={360} t={t} at={thou} c="#fff" R={320} n={2} />}
    {/* the tariff number: one gold marker far right */}
    <line x1={900} x2={GX} y1={GY} y2={GY} stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="3 9" opacity={rp(t, luck + 0.4, 0.5)} />
    <Pop x={GX} y={GY} t={t} at={luck + 0.6}><circle cx={GX} cy={GY} r={22 + 3 * Math.sin(t * 4)} fill={GOLD} /><circle cx={GX} cy={GY} r={40} fill="none" stroke={GOLD} strokeWidth={2} /></Pop>
    <Lb x={GX} y={GY - 70} s={`tariffs · ${pct(Wd.extreme[1].v)}`} size={34} c={GOLD} o={rp(t, luck + 0.7, 0.3)} />
    {ch > 0 && <circle cx={GX} cy={GY} r={60 + 140 * (1 - ch)} fill="none" stroke={W(0.9)} strokeOpacity={ch} strokeWidth={2 + 6 * ch} />}
    {/* verdict */}
    {t >= p014 && <><Rings x={GX} y={620} t={t} at={p014} c="#fff" R={420} n={4} /><Rays x={GX} y={620} t={t} at={p014} c="#fff" n={16} r0={120} r1={300} /></>}
    <Pop x={GX} y={620} t={t} at={p014}><Big x={GX} y={670} s={pct(Wd.luckTariff)} size={150} c="#fff" /></Pop>
    <Pop x={GX} y={780} t={t} at={p014 + 0.2}><Pill x={GX} y={780} s="luck" size={44} /></Pop>
    {t >= four && <Halo x={GX} y={620} t={t} at={four} c="#fff" r0={200} R={80} />}
    <Check x={GX + 70} y={GY - 50} t={t} at={real} r={34} />
    <Pop x={1100} y={160} t={t} at={real}><Pill x={1100} y={160} s="it's real" bg={POS} size={44} /></Pop>
  </Svg>;
};

// ── joke · "Tariff." pill pops, splits TAR · IFF on "two syllables"; the XMeter twitches to the tariff 1.24×; a pitch-deck glyph whose arrow stays flat ("less").
// b = [joke, two, decks, less]
export const W5Joke: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [joke, two, decks, less] = b; const sp = rp(t, two, 0.45, EZ); const s = back(t, joke, 0.45);
  return <Svg>
    <g transform={`translate(700,300) scale(${s}) translate(-700,-300)`} opacity={c01((t - joke) / 0.1)}>
      <Pill x={700 - 150 * sp} y={300} s={sp > 0.5 ? "TAR" : "TARIFF"} size={84} />
      {sp > 0.5 && <Pill x={700 + 150 * sp} y={300} s="IFF" size={84} />}
      {sp > 0.5 && <circle cx={700} cy={290} r={10} fill={POS} />}
    </g>
    {t >= two && <Pulse x={700} y={300} t={t} at={two} c={POS} R={260} n={2} />}
    <Lb x={700} y={430} s="2 syllables" size={36} c={W(0.75)} o={rp(t, two + 0.2, 0.3)} />
    <XMeter t={t} x={700} y={760} r={130} v={TOP[0].v} from={1} at={two + 0.3} d={0.5} c={POS} big={52} e={rp(t, 0.1, 0.5)} showVal={t >= two + 0.8} />
    <Link x1={700} y1={360} x2={700} y2={600} t={t} at={two + 0.1} d={0.3} c={POS} o={0.5} />
    {/* pitch deck */}
    <g opacity={rp(t, decks - 0.4, 0.4)} transform={`translate(${1400 + drift(t, 2, 4)},${470})`}>
      {[2, 1, 0].map((k) => <rect key={k} x={-220 + k * 18} y={-150 - k * 18} width={440} height={300} rx={14} fill="rgba(4,9,13,0.7)" stroke={W(0.25 + 0.2 * (2 - k))} strokeWidth={2} />)}
      {[0, 1, 2].map((k) => <line key={k} x1={-170} x2={-170 + [220, 280, 180][k]} y1={-90 + k * 44} y2={-90 + k * 44} stroke={W(0.4)} strokeWidth={6} strokeLinecap="round" />)}
      <path d={`M-170,90 L170,${90 - 4 * Math.sin(t * 2)}`} fill="none" stroke={W(0.8)} strokeWidth={3} />
      <Lb x={0} y={210} s="my pitch decks" size={32} c={W(0.75)} />
    </g>
    <Pop x={1640} y={330} t={t} at={less - 0.1}><Pill x={1640} y={330} s="moved less" size={36} /></Pop>
  </Svg>;
};

// ── fav → policy · "my favourite": stock-market posts (chips "record highs" / "buy now" / "401(k)s" on their words); s118 pill_up: XMeter to 1.18× on "eight";
// s12: 12.6% of random samples match (neutral field + white value); nsig blip_error: "NOT SIGNIFICANT" stamp.
// b = [stock, record, buy, k401, s118, eight, s12, twelve, nsig, signif]
export const W5Stock: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [stock, record, buy, k401, s118, eight, s12, twelve, nsig, signif] = b; const S = Wd.stock;
  const chips: [string, number][] = [["record highs", record], ["buy now", buy], ["401(k)s", k401]];
  return <Svg>
    <Pop x={330} y={130} t={t} at={0.05}><Pill x={330} y={130} s="my favourite" bg={GOLD} size={38} /></Pop>
    <Pop x={330} y={230} t={t} at={stock - 0.1}><Chip x={330} y={230} s="stock market" t={t} size={44} on={1} c="#fff" /></Pop>
    {chips.map(([s, at], i) => <g key={s}><Pop x={330} y={370 + i * 120} t={t} at={at - 0.05}><Chip x={330} y={370 + i * 120 + drift(t, i, 3)} s={s} t={t} size={40} on={0.3} c="#fff" /></Pop>
      <Link x1={330} y1={265} x2={330} y2={330 + i * 120} t={t} at={at} d={0.3} c={W(0.5)} o={0.5} /></g>)}
    <XMeter t={t} x={960} y={440} r={230} v={S.v} from={1} at={eight - 0.6} d={0.6} c={POS} big={92} e={rp(t, 0.2, 0.7)} showVal={t >= eight} />
    {[0, 1, 2].map((i) => <rect key={i} x={190} y={340 + i * 120} width={280} height={64} rx={32} fill="none" stroke={W(0.35)} strokeWidth={1.4} strokeDasharray="5 6" opacity={rp(t, 0.3 + i * 0.12, 0.3) * (1 - rp(t, chips[i][1] - 0.1, 0.2))} />)}
    {t < 1.2 && <Rings x={330} y={130} t={t} at={0.05} c={GOLD} R={300} n={3} />}
    <Pop x={960} y={760} t={t} at={s118}><Pill x={960} y={760} s="stock-market posts" bg={POS} size={34} /></Pop>
    {t >= eight && <Halo x={960} y={560} t={t} at={eight} c={POS} r0={150} R={80} />}
    {/* luck panel */}
    <g opacity={rp(t, s12 - 0.1, 0.4)}>
      <Field t={t} x={1560} y={380} r={180} n={260} e={rp(t, s12, 0.7)} o={0.7} />
      <Big x={1560} y={680} s={pct(S.luck)} size={96} c="#fff" />
      <Lb x={1560} y={730} s="of random samples" size={30} c={W(0.7)} />
      {t >= twelve && <Pulse x={1560} y={380} t={t} at={twelve} c="#fff" R={260} n={2} />}
    </g>
    {t >= nsig && <Rays x={960} y={440} t={t} at={nsig} c={NEG} n={14} r0={60} r1={260} />}
    <Stamp x={1180} y={870} t={t} at={nsig} s="NOT SIGNIFICANT" c={NEG} size={44} rot={-4} />
    {t >= signif && <Pulse x={1180} y={870} t={t} at={signif} c={NEG} R={260} n={1} />}
  </Svg>;
};

// ── policy → apr · a balance: "policy" (mint, heavy) tips it vs "cheerleading" (light); compl = gavel slams + "compliment ≠ catalyst".  b = [policy, cheer, compl, catalyst]
export const W5Policy: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [pol, cheer, compl, cat] = b; const tilt = 9 * rp(t, pol, 0.6, EIO) + 0.8 * Math.sin(t * 2); const CX = 640, CY = 380, L = 380;
  const a = (tilt * Math.PI) / 180; const lx = CX - Math.cos(a) * L, ly = CY + Math.sin(a) * L, rx = CX + Math.cos(a) * L, ry = CY - Math.sin(a) * L;
  const gv = rp(t, compl - 0.25, 0.25, EIO); const ang = lerp(-50, 0, gv);
  return <Svg>
    <path d={`M${CX},${CY} L${CX - 70},${CY + 400} L${CX + 70},${CY + 400}`} fill="none" stroke={W(0.4)} strokeWidth={2} opacity={rp(t, 0, 0.4)} />
    <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#fff" strokeWidth={3} opacity={rp(t, 0, 0.4)} />
    <circle cx={CX} cy={CY} r={10} fill="#fff" />
    {[[lx, ly, "policy", POS, pol], [rx, ry, "cheerleading", W(0.7), cheer]].map(([x, y, s, c, at], i) => <g key={i}>
      <line x1={x as number} y1={y as number} x2={x as number} y2={(y as number) + 90} stroke={W(0.4)} strokeWidth={1.5} />
      <path d={`M${(x as number) - 120},${(y as number) + 90} Q${x},${(y as number) + 150} ${(x as number) + 120},${(y as number) + 90}`} fill="none" stroke={c as string} strokeWidth={2.4} />
      <Pop x={x as number} y={(y as number) + 50} t={t} at={(at as number) - 0.1}><Chip x={x as number} y={(y as number) + 50} s={s as string} t={t} size={i === 0 ? 46 : 34} on={i === 0 ? 1 : 0.2} c={c as string} /></Pop>
    </g>)}
    {t >= pol && <Pulse x={lx} y={ly + 90} t={t} at={pol} c={POS} R={160} n={2} />}
    {/* gavel */}
    <g opacity={rp(t, compl - 0.6, 0.3)} transform={`translate(1450,640) rotate(${ang}) translate(-1450,-640)`}>
      <line x1={1450} y1={640} x2={1450} y2={420} stroke={GOLD} strokeWidth={8} strokeLinecap="round" />
      <rect x={1370} y={360} width={160} height={70} rx={14} fill="rgba(4,9,13,0.7)" stroke={GOLD} strokeWidth={3} />
    </g>
    <rect x={1330} y={640} width={240} height={26} rx={8} fill="none" stroke={GOLD} strokeWidth={2.4} opacity={rp(t, compl - 0.6, 0.3)} />
    {t >= compl && <><Rings x={1450} y={640} t={t} at={compl} c={GOLD} R={360} n={3} /><Rays x={1450} y={430} t={t} at={compl} c={GOLD} n={12} r0={40} r1={180} /></>}
    <Pop x={1450} y={790} t={t} at={compl + 0.05}><Pill x={1450} y={790} s="compliment ≠ catalyst" size={40} /></Pop>
    {t >= cat && <Pulse x={1450} y={790} t={t} at={cat} c="#fff" R={260} n={1} />}
  </Svg>;
};

// ── apr → hook · April 9 (whoosh_reverse): the 9:37 am "BUY" card dims, the 1:18 pm "90-day pause" card lights; a time arc 9:37 → 1:18 (3 h 41 min);
// mint jump arrow on "jump".  b = [jump, eighteen, pause]
export const W5Apr: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [jump, n18, pause] = b; const rev = rp(t, 0, 0.6, EZ); const dim = rp(t, 0.6, 0.6); const lit = rp(t, n18 - 0.2, 0.4);
  return <Svg>
    <g transform={`translate(${lerp(300, 0, rev)},0)`} opacity={lerp(1, 0.35, dim)}>
      <PostCard t={t} x={520} y={300} w={760} head={`Apr 9, 2025 · ${A.post}`} body="THIS IS A|GREAT TIME TO BUY!!!" size={52} />
    </g>
    <g transform={`translate(${lerp(500, 0, rev)},0)`}>
      <PostCard t={t} x={1400} y={300} w={760} head={`Apr 9, 2025 · ${A.pause}`} body="90-day pause" size={64} c={lit > 0.5 ? POS : "#fff"} e={rp(t, 0.2, 0.4)} />
    </g>
    {lit > 0 && <Rings x={1400} y={300} t={t} at={n18 - 0.2} c={POS} R={520} n={3} />}
    {/* time arc */}
    <path d={`M520,560 Q960,${720} 1400,560`} fill="none" stroke={W(0.4)} strokeWidth={2} strokeDasharray="4 8" opacity={rp(t, 0.5, 0.5)} />
    <circle cx={520} cy={560} r={10} fill={W(0.6)} /><circle cx={1400} cy={560} r={12} fill={POS} opacity={lit} />
    <Pop x={960} y={720} t={t} at={0.9}><Pill x={960} y={720} s={A.gap} size={36} /></Pop>
    {/* the jump */}
    {t >= jump - 0.1 && <g opacity={rp(t, jump - 0.1, 0.3)}>
      <Glow d={`M1400,${880} L1400,${lerp(880, 620, rp(t, jump - 0.1, 0.5, EZ))}`} c={POS} sw={4} />
      <path d={`M1370,${lerp(910, 650, rp(t, jump - 0.1, 0.5, EZ))} L1400,${lerp(880, 620, rp(t, jump - 0.1, 0.5, EZ))} L1430,${lerp(910, 650, rp(t, jump - 0.1, 0.5, EZ))}`} fill="none" stroke={POS} strokeWidth={4} />
      <Lb x={1480} y={800} s="the big jump" size={34} c={POS} a="start" />
    </g>}
    <Pop x={520} y={880} t={t} at={0.8}><Pill x={520} y={860} s="not the BUY post" size={34} /></Pop>
    {t >= pause && <Pulse x={1400} y={300} t={t} at={pause} c={POS} R={300} n={2} />}
  </Svg>;
};

// ── hook · "So who was actually listening?" QMark + pill + tariff/China chips orbiting a small XMeter.  b = [hook, listening]
export const W5Hook: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [hook, lis] = b;
  return <Svg>
    <QMark t={t} x={960} y={420} size={300} at={hook - 0.15} fs={false} />
    {t >= hook && <Rings x={960} y={420} t={t} at={hook} c={C.peach} R={480} n={3} />}
    <XMeter t={t} x={330} y={480} r={140} v={TOP[1].v} from={1} at={0.2} d={0.6} c={POS} big={48} e={rp(t, 0, 0.5)} showVal={t >= 0.8} />
    {["tariffs", "China"].map((s, i) => { const a = t * 0.6 + i * Math.PI; return <Chip key={s} x={1560 + Math.cos(a) * 140} y={460 + Math.sin(a) * 90} s={s} t={t} size={36} on={1} c={POS} o={rp(t, 0.3 + i * 0.15, 0.3)} />; })}
    <Pop x={960} y={830} t={t} at={lis - 0.3}><Pill x={960} y={830} s="who was listening?" size={44} /></Pop>
  </Svg>;
};
