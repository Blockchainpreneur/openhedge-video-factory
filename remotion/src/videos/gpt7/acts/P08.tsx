import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { VolBand, HMM, Cartoon, Arch, ACFBars, AIvsRule, Tally, GoldBars, WhereHowMuch } from "../../gpt2/figs/A09";
import { OneLine } from "../../gpt2/figs/A05";
import { ShiftV6, OHGrow, OHNoDir, OHRegime } from "../../gpt2/figs/V6_A09";
import { PersonHero } from "../../gpt2/media";
import { BSFan7, GoldStacks7, PlugNoCode, TwistDots, OHLogo7 as OHLogo } from "../figs/08";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["08_vol"].words;
// 08_vol — cues: farq cluster wild mandel engle nobel own humble dumb six four gold banks became js where howmuch oh nodir avg vv back plug twist.
// Hard hits: plug (the plug clicks on the cue), twist (ZN/ZB shoot up on the cue). Mid CTA oh…plug grows from "volatility decides how much".
export const P08: Act = { id: "08_vol", build: (c) => {
  const wt = mkWt(WORDS, "08_vol");
  const R = (w: string, cue: string) => wt(w, c(cue)) - c(cue);
  const cotton = wt("cotton", c("mandel")) + 0.35, nobel = c("nobel"), nxt = wt("the", wt("rule", c("dumb")));
  const js = c("js"), oh = c("oh"), nd = c("nodir"), vv = c("vv"), pl = c("plug"), tw = c("twist");
  return [
    { at: 0, native: true, el: (t) => <VolBand t={t * 1.15} /> },
    { at: c("cluster"), native: true, el: (t) => <HMM t={t} beats={[c("wild") - c("cluster"), 99]} /> },
    { at: c("mandel"), native: true, el: (t) => <PersonHero slug="benoit-mandelbrot" name="Benoit Mandelbrot" role="cotton prices" year="1963" t={t} /> },
    { at: cotton, native: true, el: (t) => <Cartoon t={t * 1.75} /> },
    { at: c("engle"), native: true, el: (t) => <PersonHero slug="robert-engle" name="Robert Engle" role="ARCH · Nobel 2003" logo="nobel-prize" side="right" t={t} /> },
    { at: nobel, native: true, el: (t) => <Arch t={t * 2.1} beats={[(wt("nobel", nobel) - nobel) * 2.1]} /> },
    { at: c("own"), native: true, el: (t) => <ACFBars t={t * 1.1} /> },
    // humbling: the AI's σ̂ draws, then the dumbest rule draws on "dumbest"
    { at: c("humble"), native: true, el: (t) => <AIvsRule t={t * 1.2} beats={[(wt("dumbest", c("dumb")) - c("humble")) * 1.2]} /> },
    // the one-liner: next minute ≈ last 30 (window → σ₊₁ ≈ σ₃₀ → the 1-line code on "thirty")
    { at: nxt, native: true, el: (t) => <OneLine t={t} b={[0.9, wt("thirty", nxt) - nxt]} /> },
    { at: c("six"), native: true, el: (t) => <Tally t={t} beats={[c("four") - c("six")]} /> },
    { at: c("gold"), native: true, el: (t) => <GoldBars t={t * 1.2} /> },
    { at: c("banks"), native: true, el: (t) => <GoldStacks7 t={t} /> },
    { at: c("became"), native: true, el: (t) => <ShiftV6 t={t} beats={[wt("not", c("became")) - c("became")]} /> },
    { at: js, native: true, el: (t) => <BSFan7 t={t} b={[R("jane", "js"), R("optiver", "js"), R("price", "js")]} /> },
    { at: c("where"), native: true, el: (t) => <WhereHowMuch t={t} beats={[c("howmuch") - c("where")]} /> },
    // mid CTA: the σ̂ band (how much) grows into the S&P 500 path → direction dial struck → 90-day average → volume & volatility decide out / in
    { at: oh, native: true, el: (t) => <><OHGrow t={t} beats={[R("leveraged", "oh"), R("openhedge", "oh")]} /><OHLogo t={t} at={R("openhedge", "oh")} /></> },
    { at: nd, native: true, el: (t) => <><OHNoDir t={t} beats={[R("direction", "nodir"), c("avg") - nd]} /><OHLogo t={t} at={-1} /></> },
    { at: vv, native: true, el: (t) => <><OHRegime t={t * 1.1} beats={[R("volume", "vv") * 1.1, R("volatility", "vv") * 1.1]} /><OHLogo t={t} at={-1} /></> },
    { at: pl, native: true, el: (t) => <PlugNoCode t={t} b={[wt("code", pl) - pl, wt("plug", pl) - pl]} /> },
    { at: tw, native: true, el: (t) => <TwistDots t={t} b={[wt("two", tw) - tw, wt("exploded", tw) - tw]} /> },
  ];
} };
