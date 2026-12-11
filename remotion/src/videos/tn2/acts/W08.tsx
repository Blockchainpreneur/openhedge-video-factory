// 08_finale — the answer: the ORDER (stop first, size second), so a win only has to be 3x bigger (1 in 4 breaks even; ESTIMATE-tagged). Numbers: narration + data.ts only.
// SFX cues: answer "!" sparkle, edge, order, math, oil lock, cons, call riser, rule1/rule2 seal stamps, prom, p1..p4 checks.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Answer08, Edge08, Order08, Math08, Oil08, Cons08, Call08, Rule1_08, Rule2_08, Prom08 } from "../figs/08";

const ID = "08_finale";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W08: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, cue: string, after?: number) => wt(w, after ?? c(cue)) - c(cue);
  const an = { ans: R("answer.", "answer") };
  const ed = { isnt: R("isnt", "edge"), pattern: R("pattern.", "edge"), order: R("order.", "edge") };
  const od = { loss: R("loss", "order"), fixed: R("fixed", "order"), trade: R("trade.", "order"), size: R("size", "order"), second: R("second.", "order") };
  const ma = { win: R("win", "math"), only: R("only", "math"), three: R("three", "math"), bigger: R("bigger.", "math"), one: R("one", "math"), four: R("four", "math"), even: R("breaks", "math"), profit: R("profit.", "math") };
  const oi = { oil: R("oil", "oil"), rule: R("rule", "oil"), never: R("never", "oil"), bends: R("bends.", "oil") };
  const co = { trader: R("profitable", "cons"), once: R("once.", "cons"), champion: R("champion", "cons"), every: R("every", "cons"), day: R("day.", "cons") };
  const ca = { question: R("question", "call"), two: R("two", "call"), letters: R("letters", "call"), edge: R("edge", "call") };
  const r1 = { one: R("one", "rule1"), stop: R("stop", "rule1"), first: R("first.", "rule1") };
  const r2 = { two: R("two", "rule2"), box: R("box,", "rule2"), not: R("not", "rule2"), pred: R("prediction.", "rule2") };
  const P = c("prom"); const on = [0.35, 0.75, 1.15, 1.55];
  const ck = [c("p1") - P + 0.9, c("p2") - P + 0.9, c("p3") - P + 0.9, c("p4") - P + 0.9]; const ps = [c("p1") - P, c("p2") - P, c("p3") - P, c("p4") - P];
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Answer08 t={t} b={an} /> },
    { at: c("edge"), native: true, el: (t) => <Edge08 t={t} b={ed} /> },
    { at: c("order"), native: true, el: (t) => <Order08 t={t} b={od} /> },
    { at: c("math"), native: true, el: (t) => <Math08 t={t} b={ma} /> },
    { at: c("oil"), native: true, el: (t) => <Oil08 t={t} b={oi} /> },
    { at: c("cons"), native: true, el: (t) => <Cons08 t={t} b={co} /> },
    { at: c("call"), native: true, el: (t) => <Call08 t={t} b={ca} /> },
    { at: c("rule1"), native: true, el: (t) => <Rule1_08 t={t} b={r1} /> },
    { at: c("rule2"), native: true, el: (t) => <Rule2_08 t={t} b={r2} /> },
    { at: P, native: true, el: (t) => <Prom08 t={t} on={on} check={ck} ps={ps} /> },
  ]);
} };
