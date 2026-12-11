// 07_cash — Q4 "Which fall hardest?" · clue one = months of cash (dur 34.5 s). Spec boundaries sit 0.15 s before hard cues.
// SFX → visual: q transition (Ladder Q4 lit + mint rings) · k55 pill_down (−5.5% bar grows + value drops in) · six riser→end (peach charge converges on the < 6 mo ring)
// · k127 slam (−12.7% bar slams to scale + shake + coral rings) · k73 crash (73% of a 100% price frame plunges + shake, "−73%" lands by "seventy-three")
// · joke2 (runway curls into a countdown dial) · loop3 (calendar grid pops, one cell pulses on "calendar") + "?".
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Ladder } from "../story";
import { F7Open, F7Clue, F7Bars, F7Year, F7Joke, F7Loop } from "../figs/07";

const ID = "07_cash";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A07: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID); const L = 0.15;
  const rel = (S: number, xs: number[]) => xs.map((x) => x - S);
  const open = [c("q2"), wt("stocks", c("q2")), wt("fall", c("q2")), wt("hardest", c("q2"))];
  const S2 = c("clue") - L;
  const clue = rel(S2, [c("clue"), wt("one", c("clue")), c("clue2"), wt("cash", c("clue2")), wt("left", c("clue2")), c("pull"), wt("every", c("pull")), wt("checked", c("pull")),
    wt("months", c("pull")), c("pull2"), wt("before", c("pull2")), wt("deal", c("pull2"))]);
  const S3 = c("two") - L;
  const bars = rel(S3, [c("two"), wt("years", c("two")), wt("more", c("two")), c("k55"), wt("twenty", c("k55")), wt("days", c("k55")), c("six"), wt("months", c("six")),
    c("k127"), wt("seven", c("k127")), c("dbl"), wt("double", c("dbl"))]);
  const S4 = c("yr") - L;
  const year = rel(S4, [c("yr"), wt("year", c("yr")), wt("later", c("yr")), c("k73"), wt("typical", c("k73")), wt("down", c("k73")), wt("over", c("k73")),
    wt("seventy-three", c("k73")), wt("percent", c("k73"))]);
  const S5 = c("joke") - L;
  const joke = rel(S5, [c("joke"), wt("months", c("joke")), wt("cash", c("joke")), wt("runway", c("joke")), c("joke2"), wt("countdown", c("joke2"))]);
  const S6 = c("loop") - L;
  const loop = rel(S6, [c("loop"), wt("clue", c("loop")), wt("two", c("loop")), wt("stranger", c("loop")), c("loop2"), wt("balance", c("loop2")), wt("sheet", c("loop2")),
    c("loop3"), wt("calendar", c("loop3"))]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Ladder t={t} step={4}><F7Open t={t} b={open} /></Ladder> },
    { at: S2, native: true, el: (t) => <F7Clue t={t} b={clue} /> },
    { at: S3, native: true, el: (t) => <F7Bars t={t} b={bars} /> },
    { at: S4, native: true, el: (t) => <F7Year t={t} b={year} /> },
    { at: S5, native: true, el: (t) => <F7Joke t={t} b={joke} /> },
    { at: S6, native: true, el: (t) => <F7Loop t={t} b={loop} /> },
  ]);
} };
