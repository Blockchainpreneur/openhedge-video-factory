// 04_brain — STEP 3: one lonely model → committee of 4 specialists → judge → the giant (765) → 6 boosted-tree models → CHAMPION → the Gauge (dur 53.3 s).
// SFX → visual: c0 transition (STEP 3 tag + peach rings) · c4 pop_bubble_multi (the four specialists pop in their group colours + rings)
// · judge slam (judge node slams on top: charge → rings + halo + shake, links from the 4 specialists) · giant impact_heavy+sub (the giant ring slams in, 5 rings + shake)
// · champ seal_press (a mint seal ring presses on the giant + "CHAMPION") · twox laser_zap (a white beam draws the DO-NOTHING band, "2 × $45 = $90")
// · remember tension_pulse (the band pulses; faint "?" ≤ 1 s on remember2).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Brain04, Giant04, Champ04, Gauge04 } from "../figs/04";

const ID = "04_brain";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A04: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (S: number, xs: number[]) => xs.map((x) => x - S);
  const br = [c("c0"), c("c1"), wt("lonely", c("c1")), c("c1b"), c("c4"), c("s1"), c("s2"), c("s3"), c("s4"), c("judge"), c("judge2"), wt("fifth", c("judge2")),
    wt("decides", c("judge2")), wt("believe", c("judge2")), c("mm"), wt("robots", c("mm"))];
  const S2 = c("giant") - 0.2;
  const gi = rel(S2, [c("giant"), c("giant2"), wt("swallows", c("giant2")), wt("seven", c("giant2")), wt("once", c("giant2")), c("gbm"), wt("six", c("gbm")), wt("decision", c("gbm")),
    wt("trees", c("gbm")), c("lgbm"), wt("family", c("lgbm"))]);
  const S3 = c("dev") - 0.2;
  const ch = rel(S3, [c("dev"), wt("beat", c("dev")), wt("committee", c("dev")), c("champ"), wt("champion", c("champ")), c("demo"), wt("outvoted", c("demo"))]);
  const S4 = c("out") - 0.2;
  const ga = rel(S4, [c("out"), wt("one", c("out")), wt("number", c("out")), c("out2"), wt("nasdaq", c("out2")), wt("hour", c("out2")), c("twox"), wt("twice", c("twox")),
    wt("cost", c("twox")), c("buy"), wt("buys", c("buy")), wt("sells", c("buy")), wt("contract", c("buy")), c("nothing"), wt("nothing", c("nothing")), c("remember"), c("remember2")]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Brain04 t={t} b={br} /> },
    { at: S2, native: true, el: (t) => <Giant04 t={t} b={gi} /> },
    { at: S3, native: true, el: (t) => <Champ04 t={t} b={ch} /> },
    { at: S4, native: true, el: (t) => <Gauge04 t={t} b={ga} /> },
  ]);
} };
