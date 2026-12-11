// 01_cold — the impossible question (28.9 s). One continuous hectic scene; every beat keyed to a spoken word (see figs/01.tsx header).
// SFX: q1 boom + counter land, q2/q3/q4 pill ticks (1 · 100 · ALL), q5 lock open, q6/q8 cash lands, q7 twin tick, o1–o4 stamps, loop riser.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Cold } from "../figs/01";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["01_cold"].words;
const ID = "01_cold";
export const W01: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const h2 = wt("hundred", wt("thirteen", c("q8")));
  const B: Record<string, number> = {
    cnt: wt("thirty-seven", 0), land: wt("million", 0), trading: wt("trading", 0), bots: wt("bots", 1.2),
    pick: wt("pick", c("q2")), one: wt("one", c("q2")), follow: wt("follow", c("q2")),
    hun: wt("hundred", c("q3")), all: wt("all", c("q4")), them: wt("them", c("q4")),
    nine: wt("nine", c("q5")), seen: wt("seen", c("q5")),
    avg: wt("average", c("q6")), dollars: wt("dollars", c("q6")),
    twin: wt("twin", c("q7")), made: wt("made", c("q7")), n93: wt("ninety-three", c("q7")),
    top: wt("top", c("q8")), h2,
    who: wt("who", c("q9")),
    o1: c("o1"), o1n: wt("nine", c("o1")), o1m: wt("months", c("o1")),
    o2: c("o2"), o2n: wt("number", c("o2")), o2r: wt("record", c("o2")),
    o3: c("o3"), o3e: wt("estimates", c("o3")), o3n: wt("next", c("o3")),
    o4: c("o4"), o4p: wt("plug-and-play", c("o4")), o4o: wt("option", c("o4")), o4c: wt("code", c("o4")), o4n: wt("no", c("o4")),
    lp1: wt("one", c("loop")), lp2: wt("hundred", c("loop")), lp3: wt("all", c("loop")),
  };
  return [{ at: 0, native: true, el: (t) => <Cold t={t} B={B} /> }];
} };
