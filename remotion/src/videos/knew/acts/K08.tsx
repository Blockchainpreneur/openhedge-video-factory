// 08_weekend — ROUND 5: weekends (dur 73.7 s). SFX hits: s5 big_reveal (Ladder 5 lit), close impact_metal (coral sector pulse + "closed Fri pm" slams; spec starts 0.3 s early),
// pm swell_air (mint ring swells + "never closes"), k16 riser end (18 lit ticks fly into the slots), of18 slam ("16 of 18" slams + mint rings),
// prob impact_metal (padlock slams on the closed sector, inside Feb08), rand blip_error ("no better than random" + coin + shake),
// o7124 pill_down ($71.24 drops from the $72.86 level), lost drop_tapestop ("lost money" drops), why riser_2s end ("?" lands).
// Numbers: 86, 18, 16 of 18, 41 hours, 98.5%, $72.86, $71.24 (SRC). "16 of 18" (gap direction) and "no better than random" (the trade) stay in separate frames;
// the hook shows them as two separately labelled elements.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Round5, Clock08, Weekends86, Feb08, Rule08, Strike08, Hook08 } from "../figs/08";
const ID = "08_weekend";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const K08: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (s0: number, xs: number[]) => xs.map((x) => x - s0);
  const sClock = c("close") - 0.3;
  const bClock = rel(sClock, [c("close"), wt("open", c("close")), c("pm"), c("two"), wt("days", c("two")), wt("trade", c("two")), c("works")]);
  const b86 = rel(c("n86"), [wt("eighty", c("n86")), wt("war", c("n86")), c("n18"), wt("eighteen", c("n18")), wt("moved", c("n18")), c("k16"), wt("sunday", c("k16")), wt("direction", c("k16")), c("of18")]);
  const bFeb = rel(c("feb"), [wt("february", c("feb")), c("h41"), wt("forty-one", c("h41")), c("asleep"), c("brunch"), wt("wall", c("brunch")), wt("brunch", c("brunch")),
    c("prob"), wt("buy", c("prob")), wt("saturday", c("prob")), c("gap"), wt("gap", c("gap")), wt("price", c("gap"))]);
  const bRule = rel(c("next"), [wt("next", c("next")), c("rule"), wt("sunday", c("rule")), wt("trade", c("rule")), wt("direction", c("rule")), wt("hold", c("rule")), wt("monday", c("rule")), c("rand"), wt("random", c("rand"))]);
  const bStrike = rel(c("strike"), [wt("february", c("strike")), c("o7286"), wt("seventy", c("o7286")), wt("sunday", c("o7286")), c("o7124"), wt("seventy", c("o7124")), c("right"), c("lost"), wt("money", c("lost"))]);
  const bHook = rel(c("hook"), [wt("eighteen", c("hook")), wt("no", c("hook") + 1), c("why")]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Round5 t={t} /> },
    { at: sClock, native: true, el: (t) => <Clock08 t={t} b={bClock} /> },
    { at: c("n86"), native: true, el: (t) => <Weekends86 t={t} b={b86} /> },
    { at: c("feb"), native: true, el: (t) => <Feb08 t={t} b={bFeb} /> },
    { at: c("next"), native: true, el: (t) => <Rule08 t={t} b={bRule} /> },
    { at: c("strike"), native: true, el: (t) => <Strike08 t={t} b={bStrike} /> },
    { at: c("hook"), native: true, el: (t) => <Hook08 t={t} b={bHook} /> },
  ]);
} };
