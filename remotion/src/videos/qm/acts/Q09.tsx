import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { POS, NEG } from "../../../style/tokens";
import { Roadmap5, QMark } from "../story";
import { Svg, Pill, Coil, rp, GOLD } from "../motifs";
import { SRC } from "../data";
import { LogoAt } from "../../gpt2/media";
import { PlugIn } from "../../exits1/figs/09";
import { PFAxis, Equity, pct } from "../figs/08";
import { HotRing, SpikeTop, ExitsVsHold, Twins, CoilFade, RiskRings, SpxRule, Picky } from "../figs/09";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["09_hottest"].words;
// 09_hottest — cues: q4 hold top month start end yr worst hot me exits less twins built same rand nowait guess r96 b83 fair sig cant wait two notst risk both oh ninety vol plug picky.
// SFX: end crash (coral hit as the curve turns), r96 coin flip (gold hit on 1.00), plug (the plug clicks ON the cue).
// Mid CTA oh…plug: OpenHedge logo alone (no fund logos, monogram only after the crossfade), plug and play, no code, no promised returns.
const ID = "09_hottest";
const OH = (t: number, at: number, big = false) => <LogoAt slug="openhedge" t={t} at={at} x={big ? 960 : 1700} y={big ? 120 : 96} h={big ? 70 : 46} />;
export const Q09: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const brk = wt("breakout", 0), hold = c("hold"), st = c("start"), hot = wt("crash", c("hot")), ex = c("exits"), tw = c("twins"), built = c("built");
  const nw = c("nowait"), g = c("guess"), wait = c("wait"), two = c("two"), oh = c("oh"), plug = c("plug"), picky = c("picky");
  const sameW: number[] = []; { let a = c("same"); for (let k = 0; k < 5; k++) { const w = wt("same", a); sameW.push(w - built); a = w + 0.1; } }
  return [
    // q4 · roadmap step 4
    { at: 0, native: true, el: (t) => <Roadmap5 t={t} step={4} /> },
    // "breakout … special?" · the coil breaks out, a "?" on "special"
    { at: brk, native: true, el: (t) => <><Svg><Coil x={900} y={500} w={1200} h={420} t={t} e={rp(t, 0, 0.6)} brk={0.4} /></Svg><QMark t={t} at={wt("special", 0) - brk} x={1560} y={300} size={200} /></> },
    // hold … month · the hottest: top 2 % by 6-month return, every month; hold 1 month; no stop, no exits
    { at: hold, native: true, el: (t) => <HotRing t={t} b={[wt("hottest", hold) - hold, wt("every", hold) - hold, wt("two", hold) - hold, wt("six-month", hold) - hold, wt("one", c("month")) - hold, wt("stop", c("month")) - hold, wt("exits", c("month")) - hold]} /> },
    // start → worst · $100,000 → $8,787 (CRASH on "became", lands on "eighty-seven."), −26.2 %/yr, worst −95.7 %
    { at: st, native: true, el: (t) => <Equity t={t} end={SRC.hottest.end} from={c("end") - st} land={wt("eighty-seven", c("end")) - st} hit={c("end") - st} c={NEG}
      peak={2.04} pu={0.38} lo={0.06} hi={3.2} seed={19} dd={{ at: wt("seven", c("worst")) - st, s: "" }}
      tags={[{ s: `${pct(SRC.hottest.cagr)} / yr`, at: wt("two", c("yr")) - st, y: 440, c: NEG },
        { s: `worst ${pct(SRC.hottest.worst)}`, at: wt("seven", c("worst")) - st, y: 540, c: NEG, size: 56 }]} /> },
    // hot (on "crash") · spike-and-crash curves; me · a gold peak dot, "me" on "top"
    { at: hot, native: true, el: (t) => <SpikeTop t={t} b={[wt("bought", hot) - hot, wt("top", hot) - hot]} /> },
    // exits / less · $30,620 (his exits) vs $8,787 (hold)
    { at: ex, native: true, el: (t) => <ExitsVsHold t={t} b={[wt("exits", ex) - ex, wt("less", ex) - ex]} /> },
    // twins · the breakout itself (the coil breaks on "breakout")
    { at: tw, native: true, el: (t) => <Svg><Coil x={960} y={500} w={1200} h={420} t={t} e={rp(t, 0, 0.8)} brk={wt("breakout", tw) - tw} c="#fff" /><Pill x={960} y={860} s="breakout" bg={GOLD} o={rp(t, wt("breakout", tw) - tw, 0.4)} /></Svg> },
    // built … rand · random twins; five "same"; the mint dot hops to a random day
    { at: built, native: true, el: (t) => <Twins t={t} b={[wt("twins", built) - built, ...sameW, wt("random", c("rand")) - built, wt("day", c("rand")) - built]} /> },
    // nowait · the coil fades: no perfect consolidation
    { at: nw, native: true, el: (t) => <CoilFade t={t} mode="fade" b={[wt("consolidation", nw) - nw]} /> },
    // guess / r96 · coin-flip hit on 1.00; random 0.96 (on "six."), breakouts 0.83 (on "three."); 1 sample; not significant; can't prove → "?"
    { at: g, native: true, el: (t) => { const sig = wt("significant", g) - g; return <>
      <PFAxis t={t} hits={[c("r96") - g]} head={{ s: "profit factor", at: 0 }} lo={0.6} hi={1.25}
        rows={[{ v: SRC.twins.random, at: wt("six", c("r96")) - g, c: POS, label: "random day", labelAt: c("r96") - g, band: [0.84, 1.08], ciAt: wt("gap", g) - g, size: 80 },
          { v: SRC.twins.breakouts, at: wt("three", c("b83")) - g, c: GOLD, label: "breakout", labelAt: c("b83") - g, ci: [SRC.minute.ci[0], SRC.minute.ci[1]], ciAt: wt("gap", g) - g, size: 80 }]} />
      <Svg><Pill x={560} y={170} s="1 random sample" o={rp(t, wt("one", c("fair")) - g, 0.4) * (1 - rp(t, sig - 0.3, 0.3))} />
        <Pill x={960} y={170} s="not significant" bg={GOLD} o={rp(t, sig, 0.4)} /></Svg>
      <QMark t={t} at={wt("prove", g) - g} x={1500} y={220} size={150} />
    </>; } },
    // wait · the perfect range glows on "perfect", dissolves on "nothing", "n.s." on "measure"
    { at: wait, native: true, el: (t) => <CoilFade t={t} mode="dissolve" b={[wt("nothing", wait) - wait, wt("perfect", wait) - wait, wt("measure", wait) - wait]} /> },
    // two … both · market filter + exits (two mint rings); the pattern struck; both wire into "risk"
    { at: two, native: true, el: (t) => <RiskRings t={t} b={[c("notst") - two, wt("pattern", two) - two, wt("market", c("risk")) - two, wt("exits", c("risk")) - two, c("both") - two, wt("risk", c("both")) - two]} /> },
    // oh … vol · mid CTA: OpenHedge logo on "OpenHedge"; S&P 500 + leverage; gold 90-day average; out / in on volume & volatility
    { at: oh, native: true, el: (t) => <><SpxRule t={t} b={[wt("sp", oh) - oh, wt("leverage", oh) - oh, wt("ninety-day", oh) - oh, wt("out", c("vol")) - oh, wt("in", c("vol") + 0.4) - oh, wt("volume", c("vol")) - oh, wt("volatility", c("vol")) - oh]} />{OH(t, wt("openhedge", oh) - oh, true)}</> },
    // plug · the plug clicks in ON the cue, </> struck on "code", second pulse + "plug and play" on "plug"
    { at: plug, native: true, el: (t) => <><PlugIn t={t} b={[wt("code", plug) - plug, wt("plug", plug) - plug]} />{OH(t, -1)}</> },
    // picky · the monogram (enters after the logo has faded out), a handful picked on "picky", the "?"
    { at: picky, native: true, el: (t) => <><Picky t={t} at={0.55} b={[wt("every", picky) - picky, wt("picky", picky) - picky]} /><QMark t={t} at={wt("setup", picky) - picky} x={1370} y={800} size={120} /></> },
  ];
} };
void POS;
