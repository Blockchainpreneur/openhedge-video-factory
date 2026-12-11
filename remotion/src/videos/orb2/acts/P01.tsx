import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Start25k, Rocket, RulesBig, Ladder, OfferStep } from "../../orb/figs/01";
import { Same, Fork, Minus96, Impossible, TwoCoins, PctCents, FlipsQ, PlugNow, Standing } from "../figs/01";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["01_cold"].words;
const wt = (w: string, after: number) => { const x = WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)); if (!x) throw new Error(`01_cold: word ${w} after ${after} missing`); return x[0]; };
// 01_cold — cues q1 q2 q3 q4 q5 o1 o2 o3 o4 loop. A full-screen change every ~1–1.5 s; hard hits on q1 q2 q3 q4 o4.
export const P01: Act = { id: "01_cold", build: (c) => {
  const rules = wt("same", 0.5), years = wt("same", rules + 0.1), dol = wt("dollars", c("q2")), became = wt("became", c("q2")), mil = wt("million", became);
  const eighteen = wt("eighteen", c("q3")), ninety = wt("ninety", c("q3")), pctW = wt("percent", ninety);
  const two = wt("two", c("q4")), cents = wt("cents", two);
  const nPct = wt("percent", c("q5")), two2 = wt("two", nPct), cents2 = wt("cents", two2);
  const exact = wt("exact", c("o1")), exposes = wt("exposes", c("o2")), fake = wt("fake", exposes), any = wt("any", c("o3")), bt = wt("backtest", any);
  const option = wt("option", c("o4")), code = wt("code", option), one = wt("one", c("loop")), refuses = wt("refuses", one);
  return [
    { at: 0, native: true, el: (t) => <Same t={t} k={0} /> },
    { at: rules, native: true, el: (t) => <Same t={t} k={1} /> },
    { at: years, native: true, el: (t) => <Same t={t} k={2} /> },
    { at: c("q2"), native: true, el: (t) => <Start25k t={t} b={dol - c("q2")} /> },
    { at: became, native: true, el: (t) => <Rocket t={t} b={mil - became} /> },
    { at: c("q3"), native: true, el: (t) => <Fork t={t} b={eighteen - c("q3")} /> },
    { at: ninety, native: true, el: (t) => <Minus96 t={t} b={pctW - ninety} /> },
    { at: c("q4"), native: true, el: (t) => <Impossible t={t} coinAt={0.12} /> },
    { at: two, native: true, el: (t) => <TwoCoins t={t} b2={cents - two} /> },
    { at: c("q5"), native: true, el: (t) => <PctCents t={t} bPct={nPct - c("q5")} bX={nPct - c("q5") + 0.4} bTwo={two2 - c("q5")} bCents={cents2 - c("q5")} /> },
    { at: c("o1"), native: true, el: (t) => <OfferStep t={t} on={[0.05, 0.15, 0.25, 0.35]} f={0} /> },
    { at: exact, native: true, el: (t) => <RulesBig t={t} /> },
    { at: c("o2"), native: true, el: (t) => <OfferStep t={t} on={[-5, 0.05, -5, -5]} f={1} /> },
    { at: exposes, native: true, el: (t) => <FlipsQ t={t} bReal={fake - exposes} /> },
    { at: c("o3"), native: true, el: (t) => <OfferStep t={t} on={[-5, -5, 0.05, -5]} f={2} /> },
    // the ladder lives ~1 s here: run v1's figure 1.7× faster so every path finishes; the 2¢/3¢ kills land just after "backtest"
    { at: any, native: true, el: (t) => <Ladder t={t * 1.7} bKill={Math.max(1.1, (bt - any) * 1.7)} /> },
    // o4: the plug icon snaps in ~0.2 s after the cue (on[3] = −0.6 shifts the shared Offer's snap forward)
    { at: c("o4"), native: true, el: (t) => <OfferStep t={t} on={[-5, -5, -5, -0.6]} f={3} /> },
    { at: option, native: true, el: (t) => <PlugNow t={t} click={0.3} bCode={code - option} /> },
    { at: c("loop"), native: true, el: (t) => <Standing t={t} bOne={one - c("loop")} bRef={refuses - c("loop")} /> },
  ];
} };
