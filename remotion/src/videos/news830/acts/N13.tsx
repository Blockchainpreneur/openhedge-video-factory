// 13_finale (dur 91.2 s) — scoreboard → the answer ("?" → "!" at `twice`: the market reads the news twice) → Oct 2022 callback (low 9:33, 3 min after the open)
// → rule stamp → fine print (4 limitations) → "A LEAD, NOT PROOF" → forward test → the 4 promises.
// SFX hits: ans swell (scoreboard in) · m24 pill_down (−$24,765 drops, coral bar, shake) · coin coin (coin flips) · p54 pill_up (+54 %) · p22 cash (+$22,795 rolls 1.0 s)
// · two ding_reveal ("2 in 10,000" lilac pill) · twice big_reveal ("?"→"!" + rings + TwoReads) · first whoosh_fast (gold headline) · second swell_air (mint report)
// · disagree punch (outer arrow flips, coral rings) · callback whoosh_reverse (anchors redraw) · low ticking (hand sweeps to 9:33) · three sparkle (9:30→9:33 arc)
// · rule riser · stamp seal_press ("NEVER TRADE THE FIRST READ") · limit whoosh_slow · lead stamp ("A LEAD, NOT PROOF") · p1/p2/p3 confirm (checks) · p4 click · next swell.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Score13, Answer13, Callback13, Rule13, Fine13, Lead13, Prom13 } from "../figs/13";

const ID = "13_finale";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const N13: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (s: number) => (x: number) => x - s;
  const score = [c("sb1"), c("m24"), wt("best", c("m24")), c("sb2"), c("coin"), c("sb3"), c("p54"), c("sb4"), c("p22"), c("two")];
  const a0 = c("answer"), rA = rel(a0);
  const ans = [c("twice"), c("first"), c("second"), c("disagree"), wt("disagrees", c("disagree")), c("proof"), wt("flipped", c("proof")), wt("half", c("proof"))].map(rA);
  const k0 = c("callback"), rK = rel(k0);
  const cb = [c("low"), wt("thirty-three", c("low")), c("three"), c("cpi"), wt("pass", c("cpi")), c("clock"), wt("time", c("clock"))].map(rK);
  const r0 = c("rule");
  const rule = [c("stamp") - r0];
  const f0 = c("limit"), rF = rel(f0);
  const fine = [c("ev"), wt("thirty-nine", c("ev")), c("secs"), c("fills"), c("y22"), wt("dominates", c("y22"))].map(rF);
  const l0 = c("lead"), rL = rel(l0);
  const lead = [wt("lead", l0), wt("proof", l0), wt("forward", c("fwd")), wt("small", c("fwd")), wt("four", c("joke")), wt("comments", c("joke"))].map(rL);
  const p0 = c("prom"), rP = rel(p0);
  const prom = [c("p1"), wt("fifty", c("p1")), c("p2"), wt("rates", c("p2")), c("p3"), wt("fading", c("p3")), c("p4"), c("next")].map(rP);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Score13 t={t} b={score} /> },
    { at: a0, native: true, el: (t) => <Answer13 t={t} b={ans} /> },
    { at: k0, native: true, el: (t) => <Callback13 t={t} b={cb} /> },
    { at: r0, native: true, el: (t) => <Rule13 t={t} b={rule} /> },
    { at: f0, native: true, el: (t) => <Fine13 t={t} b={fine} /> },
    { at: l0, native: true, el: (t) => <Lead13 t={t} b={lead} /> },
    { at: p0, native: true, el: (t) => <Prom13 t={t} b={prom} /> },
  ]);
} };
