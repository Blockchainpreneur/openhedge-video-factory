// 08_finale (19.8 s) — recap checklist (5 chips on r1..r5) → the bookbinder returns → globe + TOP 5 · 12× + his board row → P & B → "?" → "!" → DISCIPLINE.
// SFX: recap riser, r1..r5 pill_up hits (r4 jaw snap, r5 lock click), book page flip, world big_reveal, letters two slams, luck riser, "!" verdict, DISCIPLINE stamp.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Recap08, Book08, Letters08 } from "../figs/08";

const ID = "08_finale";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W08: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const BK = c("book"), LT = c("letters");
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Recap08 t={t} b={{ r1: c("r1"), r2: c("r2"), r3: c("r3"), r4: c("r4"), trap: wt("trap", c("r4")), r5: c("r5"),
      never: wt("never", c("r5")), ever: wt("ever", c("r5")), stop: wt("stop", c("r5")) }} /> },
    { at: BK, native: true, el: (t) => <Book08 t={t} b={{ bookbinder: wt("bookbinder", BK) - BK, laughed: wt("laughed", BK) - BK, family: wt("family", BK) - BK,
      world: c("world") - BK, consistent: wt("consistent", c("world")) - BK, traders: wt("traders", c("world")) - BK, worldw: wt("world", c("world") + 0.5) - BK }} /> },
    { at: LT, native: true, el: (t) => <Letters08 t={t} b={{ two: wt("two", LT) - LT, luck: c("luck") - LT, notluck: wt("luck", c("luck")) - LT,
      that2: wt("thats", c("luck") + 0.5) - LT, disc: wt("discipline", c("luck")) - LT }} /> },
  ]);
} };
