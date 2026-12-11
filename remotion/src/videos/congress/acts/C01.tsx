// 01_cold — cues q1…q9b o1…o4 loop (dur 30.0 s). A visual event every ~0.7–1 s, each on a spoken word.
// SFX: q1 slam (hero slot + mint rings) · q1b ROLL 0.8 s 31.5% · q2 whoosh+shutter (anonymous ring flies in, white flash) · q2b pop ("one politician")
// · q3 riser→verdict (45-day clock stamps in) · q4 ticking (coral delay arc sweeps 45 days) · q4b impact+confirm (white "public" dot + pill)
// · q5 pill_up (gold S&P ray + pill) · q5b ROLL 0.8 s 14.2% · q6b riser→shutter+heavy+ding (Pelosi portrait lands, white flash) · q7 transition (pull back)
// · q7b punch (Capitol lands) · q8 ROLL 1.6 s 33,286 · q9 pop_bubble_multi (238 rings) · q9b ding ("politicians") · o1/o2 pill_up · o3 swell · o4 plug click · loop/loop3.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Promises4 } from "../story";
import { Plug } from "../../exits1/figs/01";
import { ordered } from "../../bots/figs/10";
import { O1Hook, O2Clock, O3Fan, O4Congress, O5Promise, O6Loop } from "../figs/01";

const ID = "01_cold";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const C01: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string) => wt(w, c(from)) - c(from);
  const L = (cue: string, from: string) => c(cue) - c(from);
  const b1 = [R("percent", "q1"), L("q1b", "q1"), R("year", "q1"), L("q2", "q1"), R("copying", "q1"), L("q2b", "q1"), R("politician", "q1")];
  const b2 = [R("when", "q3"), R("traded", "q3"), L("q4", "q3"), R("went", "q3"), L("q4b", "q3")];
  const b3 = [R("s", "q5"), L("q5b", "q5"), R("fourteen", "q5"), L("q6", "q5"), R("name", "q5"), L("q6b", "q5"), R("pelosi", "q5")];
  const b4 = [R("copied", "q7"), L("q7b", "q7"), R("congress", "q7"), L("q8", "q7"), R("trades", "q7"), L("q9", "q7"), R("thirty-eight", "q7"), L("q9b", "q7")];
  const b5 = [R("who", "o1"), L("o1b", "o1"), L("o2", "o1"), R("one", "o2") + L("o2", "o1"), L("o2b", "o1"), L("o3", "o1"), R("pelosis", "o3") + L("o3", "o1"), L("o3b", "o1")];
  const b6 = [R("her", "loop"), L("loop2", "loop"), R("can", "loop"), L("loop3", "loop"), R("it", "loop3") + L("loop3", "loop")];
  const o4 = R("plug", "o4"), o4b = R("option", "o4");
  const foc = (t: number) => (t < b5[2] ? 0 : t < b5[5] ? 1 : 2);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <O1Hook t={t} b={b1} /> },
    { at: c("q3"), native: true, el: (t) => <O2Clock t={t} b={b2} /> },
    { at: c("q5"), native: true, el: (t) => <O3Fan t={t} b={b3} /> },
    { at: c("q7"), native: true, el: (t) => <O4Congress t={t} b={b4} /> },
    { at: c("o1"), native: true, el: (t) => <><O5Promise t={t} b={b5} /><Promises4 t={t} on={[0, 0.12, 0.24, 0.36]} focus={t > b5[0] - 0.3 ? foc(t) : undefined} /></> },
    { at: c("o4"), native: true, el: (t) => <Plug t={t} click={0.2} bRun={o4} bCode={o4b} /> },
    { at: c("loop"), native: true, el: (t) => <O6Loop t={t} b={b6} /> },
  ]);
} };
