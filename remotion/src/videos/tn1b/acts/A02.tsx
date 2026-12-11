// 02_bet (26.1 s) — $350M badge + "?" → gear "how" → the simple line + critics → Eckhardt "can't be taught" + helix → Dennis "can be taught" → arc → balance (the experiment).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Bet02 } from "../figs/02";

const ID = "02_bet";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A02: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const B = {
    crazy1: wt("crazy", 0), part1: wt("part", 0),
    method: c("method"), crazy2: wt("crazy", c("method")), how: wt("how", c("method")),
    simple: c("simple"), simpleW: wt("simple", c("simple")),
    mock: c("mock"), strange: wt("strange", c("mock")), others: wt("other", c("mock")), crit: wt("criticized", c("mock")), him: wt("him", c("mock")), forIt: wt("it", wt("for", c("mock"))),
    eck: c("eck"), william: wt("william", c("eck")), brilliant: wt("brilliant", c("eck")), disagreed1: wt("disagreed", c("eck")),
    eck2: c("born"), cant: wt("cant", c("born")), bornW: wt("born", c("born")), not: wt("not", c("born")),
    dis: c("dis"), disW: wt("disagreed", c("dis")), teach: wt("teach", c("dis")), anyone: wt("anyone", c("dis")),
    bet: c("bet"), settled: wt("settled", c("bet")), exper: wt("experiment", c("bet")),
  };
  return [{ at: 0, native: true, el: (t) => <Bet02 t={t} B={B} /> }];
} };
