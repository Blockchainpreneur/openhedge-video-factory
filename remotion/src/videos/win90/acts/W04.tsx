// 04_test — ROUND 2: the test (dur 100.0 s). SFX: s2 big_reveal (Ladder ROUND 2) · data whoosh_digital (Nasdaq logo + "Nasdaq-100 futures") · every data_stream (candle lattice)
// · from tick (timeline Jan 2020 → Oct 5, 2026) · n24 ROLL 1.2 s ("2,387,332" candles) → impact_heavy · peek tension ("?" lens on the pivot) · ten tick (right candles + 10-tick ring)
// · later clock_ticking (ring sweeps: "10 minutes later") · trad switch (switch flips, level turns mint "tradable") · once/one blip · roll whoosh_tick · both glitch (one candle spans stop
// and target) · loss stamp ("LOSS") · story riser→ ("?" dim) · guess tension (dial "?") · n97 ROLL 1.4 s ("97,169") · w813 riser→slam (dial 81.3 coral) · below pill_down · fees impact_soft
// · thank record_scratch ("Thank me later" skids + "postponed") · money transition · m120 ROLL 1.2 s · costs cash_register · m129 ROLL 1.2 s · broker pop · total riser→ m249 crash
// · years pop_bubble_multi (7 equal dashed slots) · y20 pluck_down · y26 impact_heavy ("worst so far") · consist pop · brz paper_slide · p97 pill_down · tw paper_slide · hook riser→.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Round04, Data04, Pivot04, Rules04, Score04, Money04, Years04, Studies04, Hook04 } from "../figs/04";

const ID = "04_test";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W04: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (from: string, xs: (string | [string, string])[]) => xs.map((x) => (typeof x === "string" ? c(x) : wt(x[0], c(x[1]))) - c(from));
  const bD = rel("data", [["futures", "data"], "every", ["one-minute", "every"], "from", ["january", "from"], ["october", "from"], ["twenty-six", "from"], "n24", ["million", "n24"]]);
  const bP = rel("peek", [["detail", "peek"], "ten", ["ten", "ten"], ["right", "ten"], "later", ["minutes", "later"], "trad", ["level", "trad"], ["tradable", "trad"], ["close", "trad"]]);
  const bR = rel("once", [["first", "once"], "one", "roll", "both", ["stop", "both"], ["target", "both"], ["same", "both"], "loss", ["loss", "loss"], "story", ["whole", "story"]]);
  const bS = rel("guess", [["above", "guess"], ["below", "guess"], "n97", ["trades", "n97"], "w813", "below", "fees", "thank", ["postpone", "thank"]]);
  const bM = rel("money", [["micro", "money"], "m120", ["before", "m120"], "costs", ["commissions", "costs"], ["slippage", "costs"], "m129", "broker", ["favorite", "broker"], "total", "m249", ["dollars", "m249"]]);
  const bY = rel("years", ["y20", "y26", "consist", ["least", "consist"]]);
  const bT = rel("brz", [["brazil", "brz"], ["three", "brz"], "p97", ["lost", "p97"], "tw", ["fewer", "tw"], ["one", "tw"], ["fees", "tw"]]);
  const bH = rel("hook", [["every", "hook"]]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Round04 t={t} /> },
    { at: c("data"), native: true, el: (t) => <Data04 t={t} b={bD} /> },
    { at: c("peek"), native: true, el: (t) => <Pivot04 t={t} b={bP} /> },
    { at: c("once"), native: true, el: (t) => <Rules04 t={t} b={bR} /> },
    { at: c("guess"), native: true, el: (t) => <Score04 t={t} b={bS} /> },
    { at: c("money"), native: true, el: (t) => <Money04 t={t} b={bM} /> },
    { at: c("years"), native: true, el: (t) => <Years04 t={t} b={bY} /> },
    { at: c("brz"), native: true, el: (t) => <Studies04 t={t} b={bT} /> },
    { at: c("hook"), native: true, el: (t) => <Hook04 t={t} b={bH} /> },
  ]);
} };
