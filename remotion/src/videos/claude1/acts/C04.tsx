import React from "react";
import type { Act } from "./index";
import { mkWt } from "./wt";
import { Vocab, Rounds, Climb, Equity, Pick, Rule, Why, Conf, Gorgeous } from "../figs/04";

const wt = mkWt("04_search");
// 04_search — cues: vocab fam nums tool rounds hist climb s125 curve pct dd pick rule why conf gorg. Strong hit: s125 (1.25 lands on the cue).
export const C04: Act = { id: "04_search", build: (c) => {
  const R = (w: string, cue: string, after = c(cue)) => wt(w, after) - c(cue);
  return [
    // the whole vocabulary: 3 family orbits, 2 numbers, a forced tool call, no code
    { at: 0, native: true, el: (t) => <Vocab t={t} b={[c("fam"), wt("momentum", c("fam")), wt("mean", c("fam")), wt("breakout", c("fam")), c("nums"), wt("forced", c("tool")), wt("sentence", c("tool")), wt("no", c("tool") + 3), wt("ever", c("tool") + 3)]} /> },
    // 100 rounds in one conversation; it reads its own score history
    { at: c("rounds"), native: true, el: (t) => <Rounds t={t} b={[R("rounds", "rounds") + 0.3, c("hist") - c("rounds"), R("reasons", "rounds", c("hist")), R("conversation", "rounds")]} /> },
    // the best score climbs → 1.25 (hit on the cue)
    { at: c("climb"), native: true, el: (t) => <Climb t={t} b={[c("s125") - c("climb")]} /> },
    // $1 → ≈$63 (log axis), +6,183.6 %, then the −62.5 % drawdown ("small detail" shrinks it)
    { at: c("curve"), native: true, el: (t) => <Equity t={t} b={[R("sixty", "curve"), c("pct") - c("curve"), R("eighty", "curve", c("pct")), c("dd") - c("curve"), R("sixty", "curve", c("dd")), R("small", "curve", c("dd"))]} /> },
    // the pick: momentum
    { at: c("pick"), native: true, el: (t) => <Pick t={t} b={[R("momentum", "pick")]} /> },
    // > 6.5 % over the last 32 days → hold, else cash
    { at: c("rule"), native: true, el: (t) => <Rule t={t} b={[R("six", "rule"), R("thirty", "rule"), R("hold", "rule"), R("cash", "rule", c("rule") + 5)]} /> },
    // its one-sentence reasoning: just above 0.06 → 0.065
    { at: c("why"), native: true, el: (t) => <Why t={t} b={[R("one", "why"), R("fine", "why"), R("threshold", "why"), R("zero", "why"), R("six", "why", c("why") + 5)]} /> },
    // the confidence of someone who has never been margin-called
    { at: c("conf"), native: true, el: (t) => <Conf t={t} b={[R("confidence", "conf"), R("margin", "conf")]} /> },
    // a gorgeous line … you've learned not to trust gorgeous lines (hook)
    { at: c("gorg"), native: true, el: (t) => <Gorgeous t={t} b={[R("gorgeous", "gorg"), R("learned", "gorg"), R("trust", "gorg")]} /> },
  ];
} };
