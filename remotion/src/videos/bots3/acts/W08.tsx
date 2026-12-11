// 08_finale — the answer (49.8 s). SFX cues: answer "!" sparkle, grp lights, why bars, lost crash (coral, only after 04 `live`), why2, temper, expect shrink, call riser,
// rule1/rule2 seal stamps, prom, p1..p4 checks.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Answer08, Group08, Recap08, Lost08, Why2_08, Temper08, Expect08, Call08, Rule1_08, Rule2_08, Prom08 } from "../figs/08";

const ID = "08_finale";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W08: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, cue: string, after?: number) => wt(w, after ?? c(cue)) - c(cue);
  const an = { ans: R("answer.", "answer") };
  const gp = { grp: R("group.", "grp"), not: R("not", "grp"), crown: R("crown.", "grp") };
  const rc = { avg: R("average", "why") - 0.3, avgL: R("beat", "why"), tw: R("its", "why") - 0.1, twL: R("twin.", "why") + 0.15, top: R("top", "why") - 0.1, topL: R("beat", "why", wt("top", c("why"))),
    tw2: R("theirs", "why") - 0.3, tw2L: R("theirs", "why") + 0.3, more: R("more.", "why") };
  const ls = { num: R("number", "lost"), lost: R("lost.", "lost") };
  const W2 = c("why2");
  const y2 = { group: R("group", "why2"), wrong: R("wrong", "why2"), ways: R("ways", "why2"), once: R("once,", "why2"), avg: R("average.", "why2"), champ: R("champion", "why2"), one: R("one", "why2", wt("champion", W2)),
    thing: R("thing,", "why2"), picked: R("picked", "why2"), past: R("past.", "why2"), fall: 0 };
  y2.fall = y2.past - 0.3;
  const tm = { y26: R("twenty", "temper"), one: R("one", "temper"), trend: R("trend", "temper"), nas: R("nasdaq", "temper"), pct: R("twenty-two", "temper"), land: R("percent.", "temper") };
  const ex = { expect: 0.1, much: R("much", "expect") };
  const cl = { q: 0, one: R("one,", "call"), hundred: R("hundred,", "call"), all: R("all", "call") };
  const r1 = { crown: R("crown", "rule1"), backtest: R("backtest", "rule1"), name: R("name.", "rule1") };
  const r2 = { good: R("good", "rule2"), is: R("is", "rule2"), not: R("not", "rule2"), forecast: R("forecast.", "rule2") };
  const P = c("prom"); const on = [0.35, 0.75, 1.15, 1.55];
  const ck = [c("p1") - P + 0.9, c("p2") - P + 0.9, c("p3") - P + 0.9, c("p4") - P + 0.9];
  return [
    // answer · "?" morphs to "!" + sparkle
    { at: 0, native: true, el: (t) => <Answer08 t={t} b={an} /> },
    // grp · the Swarm lights as one group; the crown dims and is struck on "crown"
    { at: c("grp"), native: true, el: (t) => <Group08 t={t} b={gp} /> },
    // why · recap bars on one scale: $5,726 vs $93, $13,302 vs $1,573
    { at: c("why"), native: true, el: (t) => <Recap08 t={t} b={rc} /> },
    // lost · the champion −$3,335 (coral, lands on "lost")
    { at: c("lost"), native: true, el: (t) => <Lost08 t={t} b={ls} /> },
    // why2 · many dots wrong in different directions vs one dot at a cliff edge
    { at: c("why2"), native: true, el: (t) => <Why2_08 t={t} b={y2} /> },
    // temper · one trend year, Nasdaq +22%
    { at: c("temper"), native: true, el: (t) => <Temper08 t={t} b={tm} /> },
    // expect · shrinking arrow (ESTIMATE-tagged, no numbers)
    { at: c("expect"), native: true, el: (t) => <Expect08 t={t} b={ex} /> },
    // call · 1 · 100 · ALL, ALL lit
    { at: c("call"), native: true, el: (t) => <Call08 t={t} b={cl} /> },
    // rule1 / rule2 · seal stamps
    { at: c("rule1"), native: true, el: (t) => <Rule1_08 t={t} b={r1} /> },
    { at: c("rule2"), native: true, el: (t) => <Rule2_08 t={t} b={r2} /> },
    // prom/p1..p4 · the four promises, a check on each
    { at: P, native: true, el: (t) => <Prom08 t={t} on={on} check={ck} /> },
  ];
} };
