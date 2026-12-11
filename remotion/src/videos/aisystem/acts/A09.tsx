// 09_confidence — Q4 "What does confidence buy?" (dur 58.3 s).
// SFX: s4 big_reveal (Ladder Q4 + rings) · lost crash ("−$76,735" slam + shake) · p468 pill_down (46.8 % bar drops under coin 50 %) · before pill_down (bar −$89,145)
// · then ROLL 1.4 s (1,254 toll squares fill + counter lands) · more cash_count ("−$56,430" flies + stacks) · sched2 gavel ("ON SCHEDULE" stamp).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { S9Open, S9Sort, S9Lost, S9Sure, S9Wild, S9Costs, S9Three, S9Sched, S9Hook } from "../figs/09";

const ID = "09_confidence";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A09: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (S: number, xs: number[]) => xs.map((x) => x - S);
  const open = [c("s4b"), wt("confidence", 0), wt("buy", 0)];
  const S1 = c("sort"); const sort = rel(S1, [wt("sorted", S1), wt("sure", S1), wt("ai", S1), c("top"), wt("ten", c("top")), c("n126"), wt("twenty-six", c("n126")), wt("trades", c("n126"))]);
  const S2 = c("lost"); const lost = rel(S2, [wt("thousand", S2), wt("dollars", S2), c("half"), wt("entire", c("half")), wt("loss", c("half"))]);
  const S3 = c("sure"); const sure = rel(S3, [c("p468"), wt("forty-six", c("p468")), wt("percent", c("p468")), wt("time", c("p468"))]);
  const S4 = c("wild"); const wild = rel(S4, [wt("biggest", S4), wt("calls", S4), wt("wildest", S4), wt("markets", S4), c("suit"), wt("conviction", c("suit")), c("suit2"), wt("noise", c("suit2")), wt("suit", c("suit2") + 0.5)]);
  const S5 = c("costs"); const costs = rel(S5, [wt("silent", S5), wt("killer", S5), c("before"), wt("lost", c("before")), wt("eighty-nine", c("before")), wt("forty-five", c("before")),
    c("then"), wt("fifty-four", c("then")), c("at45"), wt("pop", c("at45")), c("more"), wt("fifty-six", c("more")), wt("thirty", c("more"))]);
  const S6 = c("x3"); const three = rel(S6, [wt("trades", S6), wt("rule", S6), c("x3b"), wt("toll", c("x3b"))]);
  const S7 = c("sched"); const sched = rel(S7, [wt("wrong", S7), wt("plus", S7), wt("lot", S7), wt("accident", S7), c("sched2"), wt("loses", c("sched2")), wt("schedule", c("sched2"))]);
  const S8 = c("hook"); const hook = rel(S8, [wt("allowed", S8), wt("quiet", S8)]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <S9Open t={t} b={open} /> },
    { at: S1, native: true, el: (t) => <S9Sort t={t} b={sort} /> },
    { at: S2, native: true, el: (t) => <S9Lost t={t} b={lost} /> },
    { at: S3, native: true, el: (t) => <S9Sure t={t} b={sure} /> },
    { at: S4, native: true, el: (t) => <S9Wild t={t} b={wild} /> },
    { at: S5, native: true, el: (t) => <S9Costs t={t} b={costs} /> },
    { at: S6, native: true, el: (t) => <S9Three t={t} b={three} /> },
    { at: S7, native: true, el: (t) => <S9Sched t={t} b={sched} /> },
    { at: S8, native: true, el: (t) => <S9Hook t={t} b={hook} /> },
  ]);
} };
