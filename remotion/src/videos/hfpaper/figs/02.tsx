// HFPAPER v1 · 02_context — the paper trail: real, dated artifacts (EXT, verified 2026-12-03 + the source's own paper citation SRC.paper) as thin-line cards on a
// to-scale year trail 1998 · 2001 · 2004 · 2009 · 2024 · 2025 (packet travels year to year). The first ~33 s are THE FIRST MINUTE: an event every ~0.7–1 s.
// Printed: INSEAD · May 2001, Hillion · Vermaelen, "Death Spiral Convertibles" (SRC.paper), 487 / 85% / −34% / JFE 71(2), 2004 (EXT.hv), before Aug 1998 (SRC.paper.before),
// RFS 2009 · Brophy · Ouimet · Sialm · "investors of last resort" · discounts / repricing rights / short positions · 72% · NBER WP 11011 (2004) (EXT.bos),
// 11th Circuit · SEC v. Almagarby · Feb 14, 2024 · “death spiral” financing · 8.5B shares (EXT.court), May 2025 (EXT.sec), Bloomberg Law · Jun 3, 2025 + headline (EXT.bloomberg).
// The bull-market line, the deal dots and the dot fields are schematic glyphs (no axis, no values).
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display, Link, Pulse, TickRing, arc, count, GA, fmtN, pct, dr, Fly, DilutionSpiral } from "../motifs";
import { QMark } from "../story";
import { Pop, back, drift } from "../../knew/figs/01";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { WHalo, Charge, Shutter } from "../../trump/figs/01";
import { Stamp } from "../../news830/figs/01";
import { SRC, EXT } from "../data";
import { FundNode, bump, sc } from "./01";

const P = SRC.paper;

// ───────────── the paper trail (to scale, 1998 → 2026) ─────────────
export const YR2 = [1998, 2001, 2004, 2009, 2024, 2025];
const TY = 96; export const tx2 = (y: number) => 230 + (y - 1998) * 54;
/** to-scale year trail at the top. `on` = lit year index (YR2) from `at`; `from` = index the packet travels from (during at−0.45 → at); `seen` = earlier years (white);
 *  `now` 0..1 shows the GOLD "now" marker right of 2025. 2025's label sits above the line (2024/2025 are 54 px apart). */
export const Trail02: React.FC<{ t: number; on?: number; from?: number; at?: number; e?: number; seen?: number[]; now?: number }> = ({ t, on, from, at = 0, e = 1, seen = [], now = 0 }) => {
  const ee = c01(e); const x0 = tx2(1997.3), x1 = tx2(2026.8);
  const pk = from !== undefined ? rp(t, at - 0.45, 0.45, EIO) : 1; const px = on !== undefined && from !== undefined ? lerp(tx2(YR2[from]), tx2(YR2[on]), pk) : 0;
  return <g opacity={ee}>
    <line x1={x0} x2={lerp(x0, x1, ee)} y1={TY} y2={TY} stroke={W(0.35)} strokeWidth={1.6} strokeDasharray="3 7" />
    {Array.from({ length: 29 }, (_, i) => <line key={i} x1={tx2(1998 + i)} x2={tx2(1998 + i)} y1={TY - 5} y2={TY + 5} stroke={W(0.22 + 0.1 * Math.sin(t * 2 + i * 0.6))} strokeWidth={1.2} />)}
    {YR2.map((y, i) => { const lit = on === i && t >= at; const was = seen.includes(i); const above = y === 2025;
      return <g key={y}>
        <circle cx={tx2(y)} cy={TY} r={lit ? 11 + 2 * Math.sin(t * 5) : 7} fill={lit ? GOLD : was ? W(0.8) : "rgba(4,9,13,0.8)"} stroke={lit ? GOLD : W(0.6)} strokeWidth={1.6} />
        <Lb x={tx2(y)} y={above ? TY - 26 : TY + 46} s={String(y)} size={28} c={lit ? GOLD : was ? W(0.8) : W(0.5)} />
        {lit && <circle cx={tx2(y)} cy={TY} r={26 + 4 * Math.sin(t * 3)} fill="none" stroke={GOLD} strokeOpacity={0.4} strokeWidth={1.5} />}
      </g>; })}
    {on !== undefined && from !== undefined && pk > 0 && pk < 1 && <circle cx={px} cy={TY} r={9} fill="#fff" />}
    {on !== undefined && t >= at && <Rings x={tx2(YR2[on])} y={TY} t={t} at={at} c={GOLD} R={120} n={2} />}
    {now > 0 && <g opacity={c01(now)}>
      <line x1={tx2(2025)} x2={lerp(tx2(2025), tx2(2026.6), c01(now))} y1={TY} y2={TY} stroke={GOLD} strokeWidth={3} strokeLinecap="round" />
      <circle cx={tx2(2026.6)} cy={TY} r={10 + 2 * Math.sin(t * 5)} fill={GOLD} />
      <Lb x={tx2(2026.6) + 10} y={TY + 46} s="now" size={28} c={GOLD} />
    </g>}
  </g>;
};

/** a paper card that slides in with overshoot at `at` (+ shutter flash). `head2` replaces `head` from `swap`; `k` punch scale; `side` −1 left / +1 right. */
const cardH = (title: string, size: number) => 120 + title.split("|").length * size * 1.2;
export const PaperCard: React.FC<{ t: number; at: number; head: string; head2?: string; swap?: number; title: string; x?: number; y?: number; w?: number; c?: string; size?: number;
  side?: number; o?: number; k?: number; ul?: number; shut?: number[] }> =
  ({ t, at, head, head2, swap = 1e9, title, x = 560, y = 330, w = 860, c = LILAC, size = 46, side = -1, o = 1, k = 1, ul = 0, shut = [] }) => {
  const s = back(t, at, 0.5); if (s <= 0.001) return null; const sl = side * (lerp(260, 0, Math.min(1, s)) - (s > 1 ? (s - 1) * 60 : 0));
  const lines = title.split("|"); const h = cardH(title, size); const ee = rp(t, at, 0.4); const X0 = x - w / 2, Y0 = y - h / 2; const sw = rp(t, swap, 0.3);
  return <g opacity={o * c01(ee * 2)}>
    <g transform={`translate(${sl},${(1 - ee) * 30}) ${sc(x, y, k)}`}>
      <rect x={X0} y={Y0} width={w} height={h} rx={22} fill="rgba(4,9,13,0.78)" stroke={W(0.5)} strokeWidth={2} />
      <path d={`M${X0 + 22},${Y0} H${X0 + 22 + (w - 44) * ee}`} stroke={c} strokeWidth={3} />
      <rect x={X0 - 7} y={Y0 - 7} width={w + 14} height={h + 14} rx={27} fill="none" stroke={c} strokeOpacity={0.07 + 0.05 * Math.sin(t * 3)} strokeWidth={8} />
      <text x={X0 + 36} y={Y0 + 58} fill={c} opacity={1 - sw} fontFamily={display} fontSize={28} letterSpacing="0.08em">{head.toUpperCase()}</text>
      {head2 && <text x={X0 + 36} y={Y0 + 58 + (1 - sw) * 14} fill={c} opacity={sw} fontFamily={display} fontSize={28} letterSpacing="0.08em">{head2.toUpperCase()}</text>}
      {ul > 0 && <line x1={X0 + 36} x2={lerp(X0 + 36, X0 + w - 36, c01(ul))} y1={Y0 + 76} y2={Y0 + 76} stroke={c} strokeWidth={2.5} strokeLinecap="round" />}
      {lines.map((ln, i) => <text key={i} x={X0 + 36} y={Y0 + 110 + (i + 0.6) * size * 1.2} fill="#fff" fontFamily={display} fontSize={size} fontWeight={500}>{ln}</text>)}
    </g>
    <Shutter x={x} y={y} w={w} h={h} t={t} at={at + 0.12} />
    {shut.map((a, i) => <Shutter key={i} x={x} y={y} w={w} h={h} t={t} at={a} />)}
  </g>;
};

// ── ctx · transition: the cold open's fund + two mint branches sit left ("trick": they pulse), blank papers fan on "paper", the trail draws on "trail".   b = [trick, paper, trail]
export const X0Ctx: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [trick, paper, trail] = b; const FX = 480, FY = 520;
  return <Svg>
    <Trail02 t={t} e={rp(t, trail - 0.3, 0.7, EIO)} />
    <TickRing x={960} y={520} r={480} t={t} n={150} major={10} c={W(0.13)} spin={5} e={rp(t, 0, 0.7)} />
    <FundNode t={t} x={FX} y={FY} r={70} e={back(t, 0, 0.45)} />
    {[-1, 1].map((d) => <g key={d}>{dr(`M${FX + 90},${FY + d * 20} C${FX + 230},${FY + d * 20} ${FX + 250},${FY + d * 160} ${FX + 400},${FY + d * 160}`, rp(t, 0.05, 0.5, EIO), POS, 3)}
      <g transform={sc(FX + 460, FY + d * 160, back(t, 0.35, 0.4))}><circle cx={FX + 460} cy={FY + d * 160} r={46} fill={POS} fillOpacity={0.12} stroke={POS} strokeWidth={2.4} /><Big x={FX + 460} y={FY + d * 160 + 28} s="+" size={84} c={POS} /></g></g>)}
    {t >= trick && <><Rings x={FX + 460} y={FY - 160} t={t} at={trick} c={POS} R={160} n={2} /><Rings x={FX + 460} y={FY + 160} t={t} at={trick} c={POS} R={160} n={2} /></>}
    <Rings x={960} y={520} t={t} at={0} c="#fff" R={640} n={3} />
    {[0, 1, 2].map((k) => { const s = back(t, paper + k * 0.1, 0.45); if (s <= 0.001) return null; const cx = 1450 + (k - 1) * 90 * s, cy = 520 - k * 24, rot = (k - 1) * 9 * s;
      return <g key={k} transform={`translate(${cx},${cy}) rotate(${rot}) scale(${s})`}>
        <rect x={-140} y={-180} width={280} height={360} rx={18} fill="rgba(4,9,13,0.75)" stroke={W(0.6)} strokeWidth={2} />
        {[0, 1, 2, 3, 4].map((j) => <line key={j} x1={-100} x2={j === 0 ? 40 : 100} y1={-120 + j * 50} y2={-120 + j * 50} stroke={j === 0 ? LILAC : W(0.3)} strokeWidth={j === 0 ? 6 : 4} strokeLinecap="round" strokeDasharray={j === 0 ? undefined : "14 10"} />)}
      </g>; })}
    {t >= paper && <Rings x={1450} y={500} t={t} at={paper} c={LILAC} R={380} n={3} />}
    <Link x1={1450} y1={300} x2={tx2(2001)} y2={TY + 60} t={t} at={trail} d={0.3} c={GOLD} bend={0.15} />
  </Svg>;
};

// ── hv → bos · paper_slide: the INSEAD card (May 2001) slides in, 2001 lights on "one" · hv2 camera_shutter: shutter + "Pierre Hillion" / "Theo Vermaelen" pills on the names ·
// "INSEAD" LILAC pill · k487 ROLL 0.9 s → 487 (ding) while 487 dots fill a field; "deals" + "before Aug 1998" (1998 lights) · k85: a 1-year arc sweeps the field ·
// k85b pill_down: 85% of the dots turn coral, "85%" counts (487 flies into the field) · "lower": coral dots sink · k34b impact_punch: "−34%" slams (85% → pill) ·
// bull: a dashed TEAL line rises behind the sinking coral dots ("bull market") · jfe stamp: "JFE 71(2), 2004" stamps the card; "Journal" swaps the head; "four": 2004 lights.
// b = [hv, thousand, one, hv2, hillion, theo, verm, insead, k487, deals, k85, year, later, k85b, stocks, lower, k34, average, buyer, shares, k34b, bull, strongest, bullW, markets, history,
//      jfe, journal, financial, economics, jfe2, two, four]
export const X1Hv: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [hv, thousand, one, hv2, hil, theo, verm, ins, k487, deals, k85, year, later, k85b, stocks, lower, k34, avg, buyer, shares, k34b, bull, strong, bullW, mkts, hist,
    jfe, jour, fin, econ, jfe2, two, four] = b;
  const E = EXT.hv; const FX = 1400, FY = 430, FR = 200, HOLE = 70, BX = 1400, BY = 850, LX = 1720;
  const l487 = k487 + 0.9; const v487 = Math.round(count(t, k487, 0.9, E.issues)); const shown = t < k487 ? 0 : v487;
  const v85 = Math.round(count(t, k85b, 0.5, E.fell)); const sk34 = slam(t, k34b); const k34k = sk34 > 0 ? lerp(1, 1.2, (sk34 - 1) / 1.2) : 1;
  const coral = rp(t, k85b, 0.6, EIO); const sink = 14 * rp(t, lower - 0.05, 0.5, EIO) + 26 * rp(t, strong - 0.1, 1.6, EIO);
  const sx = shake(t, k34b, 16) + shake(t, jfe, 10);
  const trOn = t < two ? 1 : 2; const trFrom = t < two ? undefined : 1; const trAt = t < two ? one : four; const seen = t < deals ? [] : t < two ? [0] : [0, 1];
  const o487 = rp(t, k487 - 0.05, 0.12) * (1 - rp(t, k85b - 0.1, 0.25)); const o85 = rp(t, k85b - 0.05, 0.12) * (1 - rp(t, k34b - 0.1, 0.2)); const o34 = rp(t, k34b - 0.03, 0.08);
  return <Svg><g transform={`translate(${sx},0)`}>
    <Trail02 t={t} on={trOn} from={trFrom} at={trAt} seen={seen} />
    <TickRing x={960} y={520} r={500} t={t} n={150} major={10} c={W(0.1)} spin={4} />
    {/* the paper */}
    <PaperCard t={t} at={hv} head={`${P.inst} · ${P.wp}`} head2={E.journal} swap={jour} title={"Death Spiral|Convertibles"} size={54} ul={rp(t, jour, 0.9, EIO)} shut={[hv2, jfe2]} />
    {t >= thousand && t < hv2 && <Pulse x={560} y={330} t={t} at={thousand} c={LILAC} R={420} n={2} />}
    {t >= fin && t < jfe2 && <Pulse x={560} y={250} t={t} at={fin} c={LILAC} R={300} n={2} />}
    <Stamp x={800} y={440} t={t} at={jfe} s={E.cite} c={LILAC} size={36} rot={-5} />
    {t >= jfe && <Rings x={800} y={440} t={t} at={jfe} c={LILAC} R={360} n={3} />}
    {t >= econ && t < four && <Pulse x={800} y={440} t={t} at={econ} c={LILAC} R={220} n={2} />}
    <Pop x={330} y={545} t={t} at={hil - 0.05}><Pill x={330} y={545 + drift(t, 0, 3)} s={P.authors[0]} size={36} /></Pop>
    <Pop x={790} y={545} t={t} at={verm - 0.05}><Pill x={790} y={545 + drift(t, 1, 3)} s={P.authors[1]} size={36} /></Pop>
    {t >= theo && t < verm && <Pulse x={790} y={545} t={t} at={theo} c="#fff" R={160} n={2} />}
    {t >= hv2 && <Rings x={560} y={545} t={t} at={hv2} c="#fff" R={300} n={2} />}
    <Pop x={560} y={635} t={t} at={ins - 0.05}><Pill x={560} y={635 + drift(t, 2, 3)} s={P.inst} size={36} bg={LILAC} /></Pop>
    {t >= ins && <Rings x={560} y={635} t={t} at={ins} c={LILAC} R={220} n={2} />}
    {/* the bull market: a schematic dashed TEAL rise behind the field (no axis, no values) */}
    {t >= bull - 0.05 && <g>{dr(`M1000,700 L1240,170`, rp(t, bull - 0.05, 1.0, EIO), TEAL, 3, { strokeDasharray: "10 8" })}
      {rp(t, bull + 0.9, 0.2) > 0 && <path d="M1218,186 L1240,168 L1250,196" fill="none" stroke={TEAL} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" opacity={rp(t, bull + 0.9, 0.2)} />}</g>}
    {t >= mkts && <Rings x={1240} y={170} t={t} at={mkts} c={TEAL} R={200} n={2} />}
    {t >= hist && <Pulse x={1240} y={170} t={t} at={hist} c={TEAL} R={180} n={2} />}
    {/* the 487 deals */}
    <TickRing x={FX} y={FY} r={FR + 18} t={t} n={96} major={8} c={W(0.35)} spin={6} e={rp(t, hv + 0.3, 1.2, EIO)} />
    <circle cx={FX} cy={FY} r={FR - 10 + 4 * Math.sin(t * 2)} fill="none" stroke={W(0.25)} strokeWidth={1.4} strokeDasharray="4 10" opacity={rp(t, hv2, 0.5) * (1 - rp(t, k487, 0.5))} />
    {Array.from({ length: shown }, (_, i) => { const rr = HOLE + (FR - HOLE) * Math.sqrt((i + 0.5) / E.issues); const a = i * GA + t * 0.06; const isC = ((i * 0.6180339) % 1) < E.fell / 100;
      const cc = isC ? c01(coral * 1.6 - ((i * 0.37) % 1) * 0.6) : 0; const dy = isC ? sink * (0.6 + ((i * 0.29) % 1) * 0.8) : 0;
      return <circle key={i} cx={FX + Math.cos(a) * rr} cy={FY + Math.sin(a) * rr + dy} r={3.4} fill={cc > 0.5 ? NEG : "#fff"} opacity={(cc > 0.5 ? 0.85 : 0.55) + 0.15 * Math.sin(t * 2.6 + i)} />; })}
    {t >= k487 && t < l487 + 0.1 && <Pulse x={FX} y={FY} t={t} at={k487} c={GOLD} R={260} n={2} />}
    {t >= year - 0.05 && <g><path d={arc(FX, FY, FR + 50, 0, Math.max(0.001, rp(t, year - 0.05, 0.9, EIO) * 0.999))} fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.8} />
      {Array.from({ length: 12 }, (_, m) => { const a = -Math.PI / 2 + (m / 12) * Math.PI * 2; return rp(t, year - 0.05 + m * 0.07, 0.2) > 0 ? <line key={m} x1={FX + Math.cos(a) * (FR + 40)} y1={FY + Math.sin(a) * (FR + 40)} x2={FX + Math.cos(a) * (FR + 60)} y2={FY + Math.sin(a) * (FR + 60)} stroke="#fff" strokeWidth={2} /> : null; })}</g>}
    {t >= k85b && <WHalo x={FX} y={FY} w={2 * FR} h={2 * FR} t={t} at={k85b} c={NEG} R={90} />}
    {t >= stocks && t < k34 && <Pulse x={FX} y={FY} t={t} at={stocks} c={NEG} R={240} n={2} />}
    <g opacity={rp(t, k85b + 0.25, 0.3)}><Big x={FX} y={FY + 22} s={fmtN(E.issues)} size={60} /></g>
    {t >= k85b && t < k85b + 0.6 && <Fly s={fmtN(E.issues)} x1={BX} y1={BY} x2={FX} y2={FY + 22} t={t} at={k85b} d={0.4} s1={150} s2={60} />}
    {/* the big slot */}
    <g opacity={o487} transform={sc(BX, BY - 50, bump(t, l487, 0.12))}><Big x={BX} y={BY} s={fmtN(v487)} size={150} c={t >= l487 ? GOLD : "#fff"} /></g>
    {t >= l487 && t < k85b && <WHalo x={BX} y={BY - 52} w={280} h={120} t={t} at={l487} c={GOLD} R={60} />}
    <g opacity={o85} transform={sc(BX, BY - 50, bump(t, k85b + 0.5, 0.12))}><Big x={BX} y={BY} s={`${v85}%`} size={150} c={NEG} /></g>
    <g opacity={o34} transform={sc(BX, BY - 50, k34k)}><Big x={BX} y={BY} s={pct(E.loss)} size={150} c={NEG} /></g>
    {t >= k34b && <><WHalo x={BX} y={BY - 52} w={360} h={120} t={t} at={k34b} c={NEG} R={80} /><Rays x={BX} y={BY - 52} t={t} at={k34b} c={NEG} n={16} r0={200} r1={140} /></>}
    <Pop x={1060} y={790} t={t} at={k34b + 0.15}><Pill x={1060} y={790 + drift(t, 3, 2)} s={`${E.fell}% lower`} size={34} bg={NEG} /></Pop>
    {/* label slot (right of the big number) */}
    <Pop x={LX} y={800} t={t} at={deals - 0.05} out={k85 - 0.1}><Pill x={LX} y={800 + drift(t, 4, 2)} s="deals" size={38} bg={GOLD} /></Pop>
    <Pop x={LX} y={800} t={t} at={year - 0.05} out={lower - 0.1}><Pill x={LX} y={800 + drift(t, 4, 2)} s="1 year later" size={36} /></Pop>
    <Pop x={LX} y={800} t={t} at={lower - 0.05} out={k34 - 0.1}><Pill x={LX} y={800 + drift(t, 4, 2)} s="lower" size={38} bg={NEG} /></Pop>
    <Pop x={LX} y={800} t={t} at={avg - 0.05} out={bullW - 0.1}><Pill x={LX} y={800 + drift(t, 4, 2)} s="avg buyer" size={38} /></Pop>
    <Pop x={LX} y={800} t={t} at={bullW - 0.05}><Pill x={LX} y={800 + drift(t, 4, 2)} s="bull market" size={36} bg={TEAL} /></Pop>
    {t >= buyer && t < k34b && <Pulse x={LX} y={800} t={t} at={buyer} c="#fff" R={160} n={2} />}
    {/* 1998 */}
    <Pop x={tx2(1998) + 40} y={174} t={t} at={deals + 0.1}><Pill x={tx2(1998) + 40} y={174 + drift(t, 5, 2)} s={`before ${P.before}`} size={28} /></Pop>
    {t >= deals && <Rings x={tx2(1998)} y={TY} t={t} at={deals} c="#fff" R={120} n={2} />}
    {t >= later && t < k85b && <Pulse x={FX} y={FY} t={t} at={later} c="#fff" R={280} n={2} />}
  </g></Svg>;
};

// ── bos → ct · paper_slide: the RFS card (Brophy · Ouimet · Sialm) slides in, 2009 lights on "nine" · bos2/"Review": the head underlines · "calls": shutter ·
// "hedge funds": the mint fund node pops · bos3 big_reveal: "investors of last resort" (white pill, halo + rays) · bos4/5/6: three GOLD term pills drop out of it ·
// "same stock": their links converge into one stock node · k72: the NBER 2004 card slides in (packet back to 2004) · k72b ROLL 0.8 s → 72% ring (ding_reveal) · "money" pill.
// b = [bos, nine, bos2, review, studies, calls, hedge, funds, bos3, last, resort, bos4, discounts, bos5, rights, bos6, short, positions, same, stock, k72, structured, k72b, money]
export const X2Bos: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bos, nine, bos2, review, studies, calls, hedge, funds, bos3, last, resort, bos4, disc, bos5, rights, bos6, short, pos, same, stock, k72, struct, k72b, money] = b;
  const B = EXT.bos; const mv = rp(t, k72 - 0.1, 0.6, EIO); const o1 = 1 - mv; const TX = [380, 960, 1540], TYP = 720; const RX = 1300, RY = 540, RR = 200;
  const land = k72b + 0.8; const v = Math.round(count(t, k72b, 0.8, B.hfShareStructured)); const sx = shake(t, bos3, 12);
  const trOn = t < k72 ? 3 : 2; const trFrom = t < k72 ? 2 : 3; const trAt = t < k72 ? nine : k72 + 0.45;
  const terms = [bos4, bos5, bos6]; const tw = [disc, rights, pos];
  return <Svg><g transform={`translate(${sx},0)`}>
    <Trail02 t={t} on={trOn} from={trFrom} at={trAt} seen={t < k72 ? [0, 1, 2] : [0, 1, 2, 3]} />
    <TickRing x={960} y={520} r={500} t={t} n={150} major={10} c={W(0.1)} spin={-4} />
    <g opacity={o1}>
      <PaperCard t={t} at={bos} head={`${B.journal} · ${B.year}`} title={B.authors.map((a) => a.split(" ").slice(-1)[0]).join(" · ")} x={560} y={300} w={880} size={46} ul={rp(t, review, 0.8, EIO)} shut={[calls]} />
      {t >= studies && t < hedge && <Pulse x={560} y={300} t={t} at={studies} c={LILAC} R={360} n={2} />}
      {/* gap filler (orchestrator): the year + the three authors while the card speaks, until the hedge-fund node takes over */}
      <g opacity={rp(t, nine - 0.05, 0.2) * (1 - rp(t, hedge - 0.25, 0.25))} transform={sc(1450, 300, back(t, nine - 0.05, 0.45))}>
        <circle cx={1450} cy={300} r={120 + 4 * Math.sin(t * 2.2)} fill="none" stroke={LILAC} strokeOpacity={0.5} strokeWidth={1.6} strokeDasharray="2 7" />
        <Big x={1450} y={345} s={String(B.year)} size={130} c={LILAC} />
      </g>
      {t >= nine && t < hedge && <Rings x={1450} y={300} t={t} at={nine} c={LILAC} R={260} n={2} />}
      {B.authors.map((a, i) => { const at = [bos2, review, studies][i]; return <g key={a} opacity={1 - rp(t, hedge - 0.25, 0.25)}>
        <Pop x={290 + i * 270} y={440} t={t} at={at - 0.03}><Pill x={290 + i * 270} y={440 + drift(t, i + 3, 3)} s={a} size={30} bg={LILAC} /></Pop>
        {t >= at && t < hedge && <Rings x={290 + i * 270} y={440} t={t} at={at} c={LILAC} R={140} n={1} />}
      </g>; })}
      <FundNode t={t} x={1450} y={300} r={80} e={back(t, hedge - 0.05, 0.45)} win={rp(t, bos3, 0.4)} />
      <g opacity={rp(t, funds - 0.05, 0.3)}><Lb x={1450} y={450} s="hedge funds" size={32} c={POS} /></g>
      {t >= hedge && <Rings x={1450} y={300} t={t} at={hedge} c={POS} R={260} n={3} />}
      <Link x1={1360} y1={330} x2={1180} y2={510} t={t} at={bos3 - 0.1} d={0.3} c={POS} />
      <Pop x={960} y={560} t={t} at={bos3 - 0.03} d={0.5}><Pill x={960} y={560 + drift(t, 0, 3)} s={B.phrase} size={54} /></Pop>
      {t >= bos3 && <><WHalo x={960} y={560} w={820} h={96} t={t} at={bos3} c="#fff" R={90} /><Rays x={960} y={560} t={t} at={bos3} c="#fff" n={22} r0={430} r1={160} /><Rings x={960} y={560} t={t} at={bos3} c={POS} R={700} n={3} /></>}
      {t >= last && t < bos4 && <Pulse x={960} y={560} t={t} at={last} c="#fff" R={300} n={2} />}
      {t >= resort && t < bos4 && <Rings x={960} y={560} t={t} at={resort} c={POS} R={360} n={2} />}
      {B.terms.map((s, i) => <g key={s}>
        <Link x1={960 + (i - 1) * 200} y1={612} x2={TX[i]} y2={TYP - 36} t={t} at={terms[i] - 0.15} d={0.2} c={GOLD} />
        <Pop x={TX[i]} y={TYP} t={t} at={terms[i] - 0.03}><Pill x={TX[i]} y={TYP + drift(t, i, 3)} s={s} size={40} bg={GOLD} /></Pop>
        {t >= terms[i] && <Rings x={TX[i]} y={TYP} t={t} at={terms[i]} c={GOLD} R={240} n={2} />}
        {t >= tw[i] && t < same && <Pulse x={TX[i]} y={TYP} t={t} at={tw[i]} c={GOLD} R={160} n={2} />}
        <Link x1={TX[i]} y1={TYP + 36} x2={960 + (i - 1) * 30} y2={818} t={t} at={same - 0.05 + i * 0.06} d={0.3} c={W(0.7)} bend={(i - 1) * -0.1} />
      </g>)}
      {t >= short && t < pos && <Pulse x={TX[2]} y={TYP} t={t} at={short} c={POS} R={200} n={2} />}
      <g transform={sc(960, 840, back(t, same - 0.05, 0.45))} opacity={rp(t, same - 0.05, 0.1)}><circle cx={960} cy={840} r={24 + 2 * Math.sin(t * 4)} fill="rgba(4,9,13,0.8)" stroke="#fff" strokeWidth={2.6} /><circle cx={960} cy={840} r={7} fill="#fff" /></g>
      <g opacity={rp(t, stock - 0.1, 0.3)}><Lb x={1004} y={852} s="same stock" size={32} c="#fff" a="start" /></g>
      {t >= stock && <Rings x={960} y={840} t={t} at={stock} c="#fff" R={200} n={2} />}
    </g>
    {/* NBER 2004 · 72% */}
    <PaperCard t={t} at={k72 + 0.05} head={B.nber} title={"Structured deals"} x={560} y={400} w={780} size={50} c={GOLD} ul={rp(t, struct, 0.6, EIO)} />
    {t >= struct && t < k72b && <Pulse x={560} y={400} t={t} at={struct} c={GOLD} R={320} n={2} />}
    <Link x1={960} y1={420} x2={RX - RR - 30} y2={RY} t={t} at={struct} d={0.4} c={GOLD} />
    {mv > 0 && <g opacity={mv} transform={sc(RX, RY, lerp(0.6, 1, mv))}>
      <TickRing x={RX} y={RY} r={RR + 26} t={t} n={100} major={10} c={W(0.35)} spin={6} />
      <circle cx={RX} cy={RY} r={RR} fill="rgba(4,9,13,0.6)" stroke={W(0.25)} strokeWidth={14} strokeDasharray="3 9" />
      <path d={arc(RX, RY, RR, 0, Math.max(0.001, (v / 100) * 0.999))} fill="none" stroke={POS} strokeWidth={14} strokeLinecap="round" />
      <path d={arc(RX, RY, RR, 0, Math.max(0.001, (v / 100) * 0.999))} fill="none" stroke={POS} strokeOpacity={0.16} strokeWidth={34} />
      <g opacity={rp(t, k72b - 0.05, 0.12)} transform={sc(RX, RY, bump(t, land, 0.12))}><Big x={RX} y={RY + 40} s={`${v}%`} size={140} c="#fff" /></g>
      <Lb x={RX} y={RY + 100} s="hedge funds" size={30} c={POS} />
    </g>}
    {t >= land && <><WHalo x={RX} y={RY} w={2 * RR + 60} h={2 * RR + 60} t={t} at={land} c={POS} R={90} /><Rays x={RX} y={RY} t={t} at={land} c={POS} n={20} r0={250} r1={150} /></>}
    <Pop x={RX} y={820} t={t} at={money - 0.05}><Pill x={RX} y={820 + drift(t, 2, 3)} s="of the money" size={40} /></Pop>
  </g></Svg>;
};

/** a thin-line gavel: handle + head; `ang` 0 = struck (head down on the block). */
const Gavel: React.FC<{ t: number; x: number; y: number; ang: number; o?: number }> = ({ t, x, y, ang, o = 1 }) => <g opacity={o}>
  <rect x={x - 250} y={y + 52} width={160} height={22} rx={6} fill="rgba(4,9,13,0.7)" stroke={GOLD} strokeWidth={2.2} />
  <g transform={`rotate(${ang} ${x} ${y})`}>
    <line x1={x} y1={y} x2={x - 150} y2={y} stroke="#fff" strokeWidth={5} strokeLinecap="round" />
    <rect x={x - 205} y={y - 50} width={60} height={100} rx={10} fill="rgba(4,9,13,0.8)" stroke="#fff" strokeWidth={3} />
    <line x1={x - 205} x2={x - 145} y1={y - 30} y2={y - 30} stroke={GOLD} strokeWidth={2} /><line x1={x - 205} x2={x - 145} y1={y + 30} y2={y + 30} stroke={GOLD} strokeWidth={2} />
  </g>
  <circle cx={x} cy={y} r={7 + Math.sin(t * 3)} fill={GOLD} />
</g>;

// ── ct → sec · gavel: the gavel strikes, the 11th Circuit card slams in (shake), 2024 lights · ct2/"appeals"/"court": underline + pulses · "writes": a dashed name slot draws ·
// ct3: "“death spiral” financing" fills the slot + the coral DilutionSpiral (villain) draws; "financing": its dots pop · "One lender": a GOLD node ·
// k85bn2 ROLL 1.0 s → 8.5B (impact_heavy: shake + coral halo) while the spiral's share dots multiply · "shares" pill.
// b = [ct, tw24, ct2, appeals, court, writes, name, down, ct3, spiral, financing, k85bn, lender, k85bn2, shares]
export const X3Ct: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ct, tw24, ct2, app, court, writes, name, down, ct3, spiral, fin, k85bn, lender, k85bn2, shares] = b; const K = EXT.court;
  const ang = t < ct - 0.3 ? -38 : t < ct ? lerp(-38, 0, rp(t, ct - 0.3, 0.3, EIO)) : -8 * Math.exp(-(t - ct) * 5) * Math.abs(Math.sin((t - ct) * 9));
  const land = k85bn2 + 1.0; const v = count(t, k85bn2, 1.0, K.shares / 1e9); const sk = slam(t, ct); const ck = sk > 0 ? lerp(1, 1.06, (sk - 1) / 1.2) : 1;
  const sx = shake(t, ct, 18) + shake(t, land, 16); const NX = 620, NY = 845;
  return <Svg><g transform={`translate(${sx},0)`}>
    <Trail02 t={t} on={4} from={3} at={tw24} seen={[0, 1, 2, 3]} />
    <TickRing x={960} y={520} r={500} t={t} n={150} major={10} c={W(0.1)} spin={4} />
    <PaperCard t={t} at={ct - 0.12} head={K.court} title={`${K.case}|${K.date}`} x={560} y={320} w={900} size={50} c={GOLD} k={ck} ul={rp(t, ct2, 0.8, EIO)} />
    <Gavel t={t} x={1700} y={300} ang={ang} o={rp(t, ct - 0.5, 0.25)} />
    {t >= ct && <><Rings x={1520} y={360} t={t} at={ct} c={GOLD} R={360} n={3} /><Rays x={1520} y={360} t={t} at={ct} c={GOLD} n={14} r0={60} r1={140} /></>}
    {t >= app && t < writes && <Pulse x={560} y={260} t={t} at={app} c={GOLD} R={300} n={2} />}
    {t >= court && t < writes && <Rings x={560} y={320} t={t} at={court} c="#fff" R={480} n={2} />}
    {/* the name slot → the phrase */}
    {t >= writes - 0.05 && <rect x={210} y={505} width={lerp(80, 700, rp(t, writes - 0.05, 0.5, EIO))} height={78} rx={39} fill="none" stroke={W(0.5)} strokeWidth={2} strokeDasharray="8 8" opacity={1 - rp(t, ct3, 0.2)} />}
    {t >= name && t < ct3 && <Pulse x={560} y={544} t={t} at={name} c="#fff" R={220} n={2} />}
    {t >= down && t < ct3 && <line x1={230} x2={lerp(230, 890, rp(t, down, 0.4, EIO))} y1={600} y2={600} stroke={W(0.6)} strokeWidth={2} />}
    <Pop x={560} y={544} t={t} at={ct3 - 0.03}><Pill x={560} y={544 + drift(t, 0, 3)} s="“death spiral” financing" size={46} /></Pop>
    {t >= ct3 && <><WHalo x={560} y={544} w={690} h={80} t={t} at={ct3} c={NEG} R={70} /><Rings x={560} y={544} t={t} at={ct3} c={NEG} R={520} n={3} /></>}
    <DilutionSpiral t={t} x={1260} y={650} R={210} draw={rp(t, ct3 - 0.05, 1.4, EIO)} dots={t < k85bn2 ? 0.3 * rp(t, fin, 0.6) : 0.3 + 0.7 * rp(t, k85bn2, 1.0)} o={rp(t, ct3 - 0.1, 0.3)} />
    {t >= spiral && t < k85bn && <Pulse x={1260} y={650} t={t} at={spiral} c={NEG} R={260} n={2} />}
    {/* one lender → 8.5B shares */}
    <g transform={sc(230, 790, back(t, k85bn - 0.05, 0.45))} opacity={rp(t, k85bn - 0.05, 0.1)}>
      <circle cx={230} cy={790} r={46 + 3 * Math.sin(t * 3)} fill="rgba(4,9,13,0.7)" stroke={GOLD} strokeWidth={2.6} /><circle cx={230} cy={790} r={12} fill={GOLD} />
      <circle cx={230} cy={790} r={62} fill="none" stroke={GOLD} strokeOpacity={0.35} strokeWidth={1.2} strokeDasharray="2 6" transform={`rotate(${t * 40} 230 790)`} />
    </g>
    <g opacity={rp(t, lender - 0.05, 0.3)}><Lb x={230} y={880} s="one lender" size={28} c={GOLD} /></g>
    {t >= k85bn && <Rings x={230} y={790} t={t} at={k85bn} c={GOLD} R={220} n={2} />}
    <Link x1={285} y1={790} x2={NX - 190} y2={NY - 50} t={t} at={k85bn2 - 0.1} d={0.3} c={GOLD} />
    <g opacity={rp(t, k85bn2 - 0.05, 0.12)} transform={sc(NX, NY - 50, bump(t, land, 0.14))}><Big x={NX} y={NY} s={`${v.toFixed(1)}B`} size={150} c="#fff" /></g>
    {t >= land && <><WHalo x={NX} y={NY - 52} w={360} h={120} t={t} at={land} c={NEG} R={80} /><Rays x={NX} y={NY - 52} t={t} at={land} c={NEG} n={16} r0={220} r1={120} /></>}
    {t >= k85bn2 && t < land && <Pulse x={1260} y={650} t={t} at={k85bn2} c={NEG} R={300} n={3} />}
    <Pop x={935} y={805} t={t} at={shares - 0.05}><Pill x={935} y={805 + drift(t, 1, 3)} s="shares" size={40} /></Pop>
  </g></Svg>;
};

/** a thin-line door: `open` 0..1 swings it. */
const Door: React.FC<{ t: number; x: number; y: number; h?: number; open: number; e?: number }> = ({ t, x, y, h = 180, open, e = 1 }) => {
  const w = h * 0.55; const op = c01(open); const dw = w * Math.cos(op * 1.2);
  return <g opacity={c01(e)}>
    <path d={`M${x - w / 2},${y + h / 2} V${y - h / 2} H${x + w / 2} V${y + h / 2}`} fill="none" stroke="#fff" strokeWidth={3} />
    <rect x={x - w / 2 - 12} y={y - h / 2 - 12} width={w + 24} height={h + 12} fill="none" stroke={W(0.12 + 0.06 * Math.sin(t * 2))} strokeWidth={7} />
    <path d={`M${x - w / 2},${y - h / 2} L${x - w / 2 + dw},${y - h / 2 + 16 * op} L${x - w / 2 + dw},${y + h / 2 - 16 * op} L${x - w / 2},${y + h / 2} Z`} fill={W(0.05)} stroke={op > 0.5 ? GOLD : W(0.8)} strokeWidth={2.4} />
    <circle cx={x - w / 2 + dw * 0.86} cy={y} r={5} fill={op > 0.5 ? GOLD : "#fff"} />
  </g>;
};

// ── sec → now · "Then in 2025": 2025 lights · sec2: four dealer-case cards fan out of the SEC badge; S / E / C letters pop · "dropped": the cards fall away · "dealer" pill ·
// bl: the Bloomberg Law card (Jun 3, 2025) slides in with the headline · "headline": shutter · bl2 slam: the card punches (shake, coral halo, line 2 underlined) ·
// "open": a door swings open · "door": GOLD deal dots stream through it · "toxic": “toxic” loans stamp · "loans": rings.
// b = [sec, tw25, sec2, s, e, c, dropped, several, dealer, cases, bl, headline, bl2, open, door, toxic, loans]
export const X4Sec: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [sec, tw25, sec2, s1, e1, c1, drop, sev, dealer, cases, bl, head, bl2, open, door, toxic, loans] = b; const BL = EXT.bloomberg;
  const SX = 400, SY = 430; const sk = slam(t, bl2); const ck = sk > 0 ? lerp(1, 1.06, (sk - 1) / 1.2) : 1; const sx = shake(t, bl2, 16) + shake(t, drop, 8);
  const cards = [[730, 300], [900, 340], [730, 520], [900, 560]] as const; const DX = 980, DY = 745;
  const hl = BL.headline.replace("Dealer Suits ", "Dealer Suits|");
  return <Svg><g transform={`translate(${sx},0)`}>
    <Trail02 t={t} on={5} from={4} at={tw25} seen={[0, 1, 2, 3, 4]} />
    <TickRing x={960} y={520} r={500} t={t} n={150} major={10} c={W(0.1)} spin={-4} />
    {/* the SEC badge */}
    <g transform={sc(SX, SY, back(t, sec - 0.05, 0.5))} opacity={rp(t, sec - 0.05, 0.1)}>
      <TickRing x={SX} y={SY} r={150} t={t} n={72} major={6} c={W(0.5)} spin={10} />
      <circle cx={SX} cy={SY} r={128} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={2.6} />
      <circle cx={SX} cy={SY} r={104 + 3 * Math.sin(t * 2)} fill="none" stroke={W(0.4)} strokeWidth={1.2} strokeDasharray="2 6" />
    </g>
    {["S", "E", "C"].map((L, i) => <Pop key={L} x={SX - 56 + i * 56} y={SY - 10} t={t} at={[s1, e1, c1][i] - 0.05}><Big x={SX - 56 + i * 56} y={SY + 26} s={L} size={84} c="#fff" /></Pop>)}
    <Pop x={SX} y={640} t={t} at={tw25 - 0.05}><Pill x={SX} y={640 + drift(t, 0, 3)} s={EXT.sec.date} size={40} /></Pop>
    {t >= tw25 && <Rings x={SX} y={640} t={t} at={tw25} c={GOLD} R={220} n={2} />}
    {/* the dealer cases */}
    {cards.map(([cx, cy], i) => { const k = back(t, sec2 + i * 0.1, 0.4); if (k <= 0.001) return null; const f = rp(t, drop + i * 0.12, 0.7, EIO);
      const x = lerp(SX, cx, Math.min(1, k)), y = lerp(SY, cy, Math.min(1, k)) + f * 520; const o = 1 - rp(t, drop + i * 0.12 + 0.35, 0.35);
      return o > 0 ? <g key={i} opacity={o} transform={`translate(${x},${y}) rotate(${(i % 2 ? 1 : -1) * (4 + 40 * f)}) scale(${Math.min(1.1, k)})`}>
        <rect x={-80} y={-55} width={160} height={110} rx={12} fill="rgba(4,9,13,0.8)" stroke={GOLD} strokeWidth={2} />
        {[0, 1, 2].map((j) => <line key={j} x1={-56} x2={j ? 56 : 20} y1={-26 + j * 24} y2={-26 + j * 24} stroke={j ? W(0.4) : GOLD} strokeWidth={j ? 4 : 6} strokeLinecap="round" strokeDasharray={j ? "10 8" : undefined} />)}
      </g> : null; })}
    {t >= drop && <Rings x={815} y={430} t={t} at={drop} c="#fff" R={320} n={3} />}
    <Pop x={SX} y={740} t={t} at={dealer - 0.05}><Pill x={SX} y={740 + drift(t, 1, 3)} s="dealer cases" size={38} bg={GOLD} /></Pop>
    {t >= sev && t < dealer && <Pulse x={SX} y={SY} t={t} at={sev} c="#fff" R={260} n={2} />}
    {t >= cases && t < bl && <Rings x={SX} y={740} t={t} at={cases} c={GOLD} R={220} n={2} />}
    {/* Bloomberg Law */}
    <PaperCard t={t} at={bl} head={`${BL.outlet} · ${BL.date}`} title={hl} x={1320} y={390} w={960} size={42} c="#fff" side={1} k={ck} shut={[head]} />
    {t >= bl2 && <><WHalo x={1320} y={390} w={960} h={222} t={t} at={bl2} c={NEG} R={90} />
      <line x1={876} x2={lerp(876, 1640, rp(t, bl2, 0.5, EIO))} y1={480} y2={480} stroke={NEG} strokeWidth={3} strokeLinecap="round" /></>}
    <Door t={t} x={DX} y={DY} open={rp(t, open - 0.05, 0.5, EIO)} e={rp(t, bl2, 0.3)} />
    {t >= open && <Rings x={DX} y={DY} t={t} at={open} c={GOLD} R={220} n={2} />}
    {t >= door && Array.from({ length: 10 }, (_, i) => { const u = ((t - door) * 0.8 + i / 10) % 1; const x = lerp(DX - 20, 1250, u), y = DY + Math.sin(u * 6 + i) * 18;
      return <circle key={i} cx={x} cy={y} r={6} fill={GOLD} opacity={Math.sin(u * Math.PI) * rp(t, door, 0.3)} />; })}
    <Stamp x={1480} y={750} t={t} at={toxic - 0.03} s="“toxic” loans" c={NEG} size={46} rot={-5} />
    {t >= toxic && <Rings x={1480} y={750} t={t} at={toxic} c={NEG} R={360} n={3} />}
    {t >= loans && <Pulse x={1480} y={750} t={t} at={loans} c={NEG} R={280} n={2} />}
  </g></Svg>;
};

// ── now → end · "So the deals keep coming": the trail runs past 2025 to "now", GOLD deal dots stream into the market ring (glyphs, never counted) · "keep"/"coming": rings,
// the stream speeds up · riser charges the "?" (ends on q) · q: the "?" · "someone": a white node outside the ring · "outside" pill · q2 "trade": a dashed link reaches in · "them": pulse.
// b = [now, deals, keep, coming, q, someone, outside, q2, them]
export const X5Now: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [now, deals, keep, coming, q, some, outside, q2, them] = b; const MX = 720, MY = 500, MR = 250, QX = 1450, QY = 450, NX = 1300, NY = 800;
  const s = Math.max(0, t - now) * 0.6 + Math.max(0, t - coming) * 0.7; const nd = Math.round(30 + Math.max(0, t - now) * 55);
  return <Svg>
    <Trail02 t={t} on={5} at={0} seen={[0, 1, 2, 3, 4]} now={rp(t, now - 0.1, 0.6, EIO)} />
    <TickRing x={MX} y={MY} r={MR + 24} t={t} n={120} major={10} c={W(0.4)} spin={6} e={rp(t, 0, 0.6, EIO)} />
    <circle cx={MX} cy={MY} r={MR} fill="rgba(4,9,13,0.5)" stroke={W(0.35)} strokeWidth={1.6} />
    <circle cx={MX} cy={MY} r={MR + 80 + 4 * Math.sin(t * 1.6)} fill="none" stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="6 9" opacity={0.4 + 0.6 * rp(t, outside - 0.1, 0.3)} />
    {Array.from({ length: Math.min(nd, 260) }, (_, i) => { const rr = (MR - 20) * Math.sqrt((i + 0.5) / 260); const a = i * GA + t * 0.1; const fresh = c01((nd - i) / 12);
      return <circle key={i} cx={MX + Math.cos(a) * rr} cy={MY + Math.sin(a) * rr} r={2 + 2.4 * fresh} fill={GOLD} opacity={0.35 + 0.4 * fresh + 0.15 * Math.sin(t * 3 + i)} />; })}
    {t >= now && Array.from({ length: 16 }, (_, i) => { const u = (s + i / 16) % 1; const a0 = -Math.PI * 0.9 + (i / 16) * Math.PI * 0.8; const x0 = MX + Math.cos(a0) * 700, y0 = MY + Math.sin(a0) * 520;
      const x = lerp(x0, MX + Math.cos(a0) * (MR - 30), u), y = lerp(y0, MY + Math.sin(a0) * (MR - 30), u);
      return <g key={i} opacity={Math.sin(u * Math.PI) * rp(t, now, 0.3)}><rect x={x - 9} y={y - 12} width={18} height={24} rx={3} fill="rgba(4,9,13,0.7)" stroke={GOLD} strokeWidth={1.8} /></g>; })}
    {t >= now && <Rings x={tx2(2026.6)} y={TY} t={t} at={now + 0.4} c={GOLD} R={140} n={2} />}
    <Pop x={MX} y={MY + MR + 95} t={t} at={deals - 0.05}><Pill x={MX} y={MY + MR + 95 + drift(t, 0, 3)} s="deals" size={42} bg={GOLD} /></Pop>
    {t >= keep && <Rings x={MX} y={MY} t={t} at={keep} c={GOLD} R={420} n={2} />}
    {t >= coming && t < q && <Pulse x={MX} y={MY} t={t} at={coming} c={GOLD} R={360} n={3} />}
    <Charge x={QX} y={QY} t={t} end={q} d={1.0} c={C.peach} R={420} />
    <QMark t={t} x={QX} y={QY} size={220} at={q - 0.05} fs={false} />
    {t >= q && <Rays x={QX} y={QY} t={t} at={q} c={C.peach} n={16} r0={170} r1={140} />}
    <g transform={sc(NX, NY, back(t, some - 0.05, 0.4))} opacity={rp(t, some - 0.05, 0.1)}><circle cx={NX} cy={NY} r={22 + 2 * Math.sin(t * 4)} fill="rgba(4,9,13,0.8)" stroke="#fff" strokeWidth={2.6} /><circle cx={NX} cy={NY} r={8} fill="#fff" /></g>
    {t >= some && <Rings x={NX} y={NY} t={t} at={some} c="#fff" R={160} n={2} />}
    <Pop x={NX + 170} y={NY} t={t} at={outside - 0.05}><Pill x={NX + 170} y={NY + drift(t, 1, 3)} s="outside" size={40} /></Pop>
    <Link x1={NX - 30} y1={NY - 14} x2={MX + MR * 0.75} y2={MY + MR * 0.62} t={t} at={q2 - 0.05} d={0.35} c="#fff" bend={-0.15} />
    {t >= them && <Pulse x={MX} y={MY} t={t} at={them} c="#fff" R={340} n={2} />}
  </Svg>;
};
