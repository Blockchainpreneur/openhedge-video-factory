// 01_cold — the hook (29.2 s): hectic, a visible event every ~0.8 s, each on a spoken word. Owner of Promises4v3 (o1..o4). No failure imagery.
// SFX: q1 notch ticks + slam, q2 rings, q3 stitch, q4 two slams, q5 draws, q6 count + land, q7 tick, q8 riser, o1..o4 stamps, plug click, loop riser.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Plug } from "../../exits1/figs/01";
import { Q1, Q2, Q3, Q4, Q5, Q6, Q7, Q8, O1, O2, O3, O4, Loop } from "../figs/01";

const ID = "01_cold";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W01: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, cue: string, after?: number) => wt(w, after ?? c(cue)) - c(cue);
  const q1 = { top: R("top", "q1"), fin: R("finishes", "q1") };
  const q2 = { world: R("world", "q2"), cup: R("cup", "q2"), of: R("of", "q2"), trading: R("trading", "q2") };
  const q3 = { former: R("former", "q3"), book: R("bookbinder", "q3") };
  const q4 = { whole: R("whole", "q4"), system: R("system", "q4"), two: R("two", "q4"), letters: R("letters", "q4") };
  const q5 = { and: R("and", "q5"), b: R("b", "q5", c("q5") + 0.3) };
  const q6 = { led: R("led", "q6"), twenty: R("twenty", "q6"), three: R("three", "q6"), land: R("percent", "q6") - 0.05 };
  const q7 = { one: 0.02, hour: R("hour", "q7") };
  const q8 = { how: R("how", "q8"), can: R("can", "q8"), two: R("two", "q8"), edge: R("edge", "q8") };
  const on = [c("o1"), c("o2"), c("o3"), c("o4")].map((x) => x - c("o1"));
  const o1 = { both: R("both", "o1"), letters: R("letters", "o1"), drawn: R("drawn", "o1") };
  const o2 = { rule: R("rule", "o2"), never: R("never", "o2"), breaks: R("breaks", "o2") };
  const o3 = { math: R("math", "o3"), labelled: R("labelled", "o3"), estimates: R("estimates", "o3") };
  const o4 = { click: R("plug-and-play", "o4") + 0.3, run: R("option", "o4"), code: R("code", "o4") };
  const lp = { can: 0.02, two: R("two", "loop"), letters: R("letters", "loop"), really: R("really", "loop"), enough: R("enough", "loop") };
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Q1 t={t} b={q1} /> },
    { at: c("q2"), native: true, el: (t) => <Q2 t={t} b={q2} /> },
    { at: c("q3"), native: true, el: (t) => <Q3 t={t} b={q3} /> },
    { at: c("q4"), native: true, el: (t) => <Q4 t={t} b={q4} /> },
    { at: c("q5"), native: true, el: (t) => <Q5 t={t} b={q5} /> },
    { at: c("q6"), native: true, el: (t) => <Q6 t={t} b={q6} /> },
    { at: c("q7"), native: true, el: (t) => <Q7 t={t} b={q7} /> },
    { at: c("q8"), native: true, el: (t) => <Q8 t={t} b={q8} /> },
    { at: c("o1"), native: true, el: (t) => <O1 t={t} on={on} b={o1} /> },
    { at: c("o2"), native: true, el: (t) => <O2 t={t} on={on} b={o2} /> },
    { at: c("o3"), native: true, el: (t) => <O3 t={t} on={on} b={o3} /> },
    { at: c("o4"), native: true, el: (t) => <O4 t={t} on={on} b={{ click: o4.click, run: o4.run, code: o4.code }} Plug={Plug} /> },
    { at: c("loop"), native: true, el: (t) => <Loop t={t} b={lp} /> },
  ]);
} };
