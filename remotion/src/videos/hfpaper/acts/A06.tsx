// 06_result — the answer (dur 49.1 s). Spec boundaries sit 0.15 s before hard cues so every hit lands in a fully faded-in scene.
// SFX → visual: k08 pill_down (−0.8% drops at the day-1 endpoint) · k86 slam (−8.6% slams at day 20 + shake + coral rings; dashed neutral connector)
// · k7 big_reveal (+7.0% springs in with mint rays + rings) · k63 ROLL 0.8 s → 63% ring to scale + ding halo · acct transition (account chip + rings)
// · strat riser→end (mint charge converges onto the short-side slot) · k18 cash (bar + counter → $18,372, slam + halo + rings) · hold: clock jumps 5/10/20/30.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { F6Path, F6Acct, F6Hold } from "../figs/06";

const ID = "06_result";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A06: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID); const L = 0.15;
  const rel = (S: number, xs: number[]) => xs.map((x) => x - S);
  const path = [c("k08"), wt("zero", c("k08")), wt("eight", c("k08")), c("d20"), c("k86"), wt("six", c("k86")), c("cost"), wt("every", c("cost")), c("k7"),
    wt("seven", c("k7")), wt("trade", c("k7")), c("k63"), wt("sixty-three", c("k63")), wt("money", c("k63"))];
  const S2 = c("acct") - L;
  const acct = rel(S2, [c("acct"), c("k10k"), wt("dollars", c("k10k")), c("k1"), wt("trade", c("k1")), c("spy"), wt("500", c("spy")), c("k115"), wt("eleven", c("k115")),
    c("strat"), wt("short", c("strat")), c("k18"), wt("eighteen", c("k18")), c("joke"), wt("portfolio", c("joke")), wt("entirely", c("joke")), wt("people", c("joke")),
    wt("bad", c("joke")), wt("quarters", c("joke"))]);
  const S3 = c("hold") - L;
  const hold = rel(S3, [c("hold"), wt("clock", c("hold")), c("h5"), c("h10"), c("h20"), c("h30"), c("bor"), wt("pricier", c("bor")), c("b5"), wt("ten", c("b5")),
    wt("fifteen", c("b5")), wt("twenty", c("b5")), c("long"), c("long2"), wt("made", c("long2")), c("why"), wt("real", c("why")), c("why2"), wt("edge", c("why2")),
    c("why3"), wt("run", c("why3")), wt("first", c("why3"))]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <F6Path t={t} b={path} /> },
    { at: S2, native: true, el: (t) => <F6Acct t={t} b={acct} /> },
    { at: S3, native: true, el: (t) => <F6Hold t={t} b={hold} /> },
  ]);
} };
