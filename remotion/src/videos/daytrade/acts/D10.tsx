// 10_doubt — the honest doubts (dur 68.3 s). SFX hits: surv drone_dark (a scan line tests the 1,000-settings field, it dims) · bail paper_slide (TEAL card
// "2014 · Notices of the AMS" slides in; names land on their words) · g15 pill_down (gold −$15,325 coral bar drops, to scale, shake + rings) · mp2 glass_crack
// (cracks shoot across the "before" returns bar; the "after publication" bar drops to 42%, "−58%" on "fifty-eight") · cand2 seal_press (CANDIDATE seal slams).
// "45 of 1,000 · profit in both periods" (SRC.arena.bothPeriods) is shown on surv2 although not spoken in this act (BRIEF: "something always survives" beat).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Atk10, Bail10, Cock10, Mkt10, Gold10, Mond10, MP10, Cand10, Fwd10, Hook10 } from "../figs/10";

const ID = "10_doubt";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const D10: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  /** local beats for a spec starting at cue `s0`: ":cue" or [word, after-cue]. ("López" is stored without its accent by mkWt → "lp".) */
  const B = (s0: string, items: (string | [string, string])[]) => items.map((x) => (typeof x === "string" ? c(x.slice(1)) : wt(x[0], c(x[1]))) - c(s0));
  const b0 = B("atk", [["settings", "atk"], ":surv", ["thousand", "surv"], ":surv2", ["something", "surv2"], ["survives", "surv2"]]) as [number, number, number, number, number, number];
  const b1 = B("bail", [["bailey", "bail"], ["borwein", "bail"], ["lp", "bail"], ["zhu", "bail"], ["math", "bail2"], ":bail3", ":bail4", ["overfit", "bail4"]]) as [number, number, number, number, number, number, number, number];
  const b2 = B("cock", [["survivor", "cock"], ["skill", "cock"], ":cock2", ["cockroach", "cock2"]]) as [number, number, number, number];
  const b3 = B("mkt", [["one", "mkt"], ["market", "mkt"], ["bull", "bull"], ["historic", "bull"]]) as [number, number, number, number];
  const b4 = B("gold", [["runner-up", "gold"], ["gold", "gold"], ["sixteen", "g16"], ["normal", "g16b"], ["tick", "tick"], ":g15"]) as [number, number, number, number, number, number];
  const b5 = B("mond", [["mondays", "mond"], ":look", ["looking", "look"], ":five", ["one", "five2"], ["twice", "five2"], ":acc", ["accident", "acc"]]) as [number, number, number, number, number, number, number, number];
  const b6 = B("mp", [["ninety-seven", "mp"], ["patterns", "mp"], ":mp2", ["publication", "mp2"], ["fifty-eight", "mp2"]]) as [number, number, number, number, number];
  const b7 = B("cand", [["printer", "cand"], ":cand2"]) as [number, number];
  const b8 = B("fwd", [["forward", "fwd"], ":real", ":real2", ":real3", ":wk", ["disagree", "liar"], ":liar2", ["liar", "liar2"]]) as [number, number, number, number, number, number, number, number];
  const b9 = B("hook", [["back", "hook"], ["question", "hook"]]) as [number, number];
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Atk10 t={t} b={b0} /> },
    { at: c("bail"), native: true, el: (t) => <Bail10 t={t} b={b1} /> },
    { at: c("cock"), native: true, el: (t) => <Cock10 t={t} b={b2} /> },
    { at: c("mkt"), native: true, el: (t) => <Mkt10 t={t} b={b3} /> },
    { at: c("gold"), native: true, el: (t) => <Gold10 t={t} b={b4} /> },
    { at: c("mond"), native: true, el: (t) => <Mond10 t={t} b={b5} /> },
    { at: c("mp"), native: true, el: (t) => <MP10 t={t} b={b6} /> },
    { at: c("cand"), native: true, el: (t) => <Cand10 t={t} b={b7} /> },
    { at: c("fwd"), native: true, el: (t) => <Fwd10 t={t} b={b8} /> },
    { at: c("hook"), native: true, el: (t) => <Hook10 t={t} b={b9} /> },
  ]);
} };
