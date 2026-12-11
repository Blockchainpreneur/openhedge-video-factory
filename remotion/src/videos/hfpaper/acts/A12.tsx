// 12_finale (dur 48.8 s) — the callback and the answer: $6,000,000 + two mint branches, "?" → "!" (QMark bang) on ans2, the contract card (discount · lowest-price reset ·
// sell date stamp in), you can't sign it but you can read it, the two clues (−12.7%, −14%), 487 (paper, 1990s) → 915 (now), "CONTRACT = FORECAST", Promises4 recap with checks.
// SFX → visual: cb cash ($6,000,000 slams + gold rings) · cb2 pill_up (upper mint branch + "stock ↑ +") · ans riser→ the big "?" lands · ans2 big_reveal ("?" → "!", rays + rings)
// · k127 slam ("−12.7%") · k14 slam ("−14%") · now ROLL 1.0 s ("915" counts, lands = impact_soft rings + halo) · stamp riser→ seal ring slams · stamp3 verdict (white pill + rays).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { F1Callback, F2Contract, F3Read, F4Clues, F5Bridge, F6Rule, F7Recap } from "../figs/12";

const ID = "12_finale";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A12: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (S: number, xs: number[]) => xs.map((x) => x - S);
  const S2 = c("disc") - 0.15, S3 = c("you") - 0.15, S4 = c("clue1") - 0.15, S5 = c("paper") - 0.15, S6 = c("stamp") - 0.1, S7 = c("rec") - 0.15;
  const b1 = [c("cb"), c("cb2"), c("cb3"), c("ans"), wt("predicting", c("ans")), wt("price", c("ans")), c("ans2"), wt("writing", c("ans2"))];
  const b2 = rel(S2, [c("reset"), c("date"), wt("contract", c("disc")), wt("contract", c("reset")), wt("contract", c("date")), wt("reset", c("reset"))]);
  const b3 = rel(S3, [wt("cant", c("you")), wt("sign", c("you")), c("you2"), wt("read", c("you2"))]);
  const b4 = rel(S4, [c("k127"), c("clue2"), c("k14")]);
  const b5 = rel(S5, [wt("eighty", c("paper")), c("paper2"), c("now")]);
  const b6 = rel(S6, [c("stamp2"), c("stamp3"), wt("contract", c("stamp3")), wt("forecast", c("stamp3"))]);
  const b7 = rel(S7, [c("rec"), c("rec2"), c("rec3"), c("rec4")]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <F1Callback t={t} b={b1} /> },
    { at: S2, native: true, el: (t) => <F2Contract t={t} b={b2} /> },
    { at: S3, native: true, el: (t) => <F3Read t={t} b={b3} /> },
    { at: S4, native: true, el: (t) => <F4Clues t={t} b={b4} /> },
    { at: S5, native: true, el: (t) => <F5Bridge t={t} b={b5} /> },
    { at: S6, native: true, el: (t) => <F6Rule t={t} b={b6} /> },
    { at: S7, native: true, el: (t) => <F7Recap t={t} b={b7} /> },
  ]);
} };
