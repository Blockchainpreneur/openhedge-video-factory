import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Promises4 } from "../story";
import { PromiseHit } from "../../gpt7/figs/01";
import { Plug } from "../../exits1/figs/01";
import { ordered } from "../../bots/figs/10";
import { Q1Paid, Q2NoEdge, Q3Five, Q4Lives, Q5Book, Q6Nine, Q7Zero, LoopQ } from "../figs/01";
// 01_cold — cues q1…q8 o1…o4 loop (dur 29.6 s). A change every ~1 s.
// SFX: q1 slam (coin slams in) · q2 layers (tape of random trades) · q3 pop ×5 (five coins pop) · q4 ROLL 1.40 (63% counts, lands)
// · q5 transition · q6 laser_zap (nine lines zap in) · q7 riser→crash ("0" slams) · q8 drone (field turns coral) · o1–o4 promises · loop "?".
const ID = "01_cold";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const P01: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string) => wt(w, c(from)) - c(from);
  const q1: [number, number, number] = [R("flip", "q1"), R("paid", "q1"), R("prop", "q1")]; // 0.37 1.05 1.68
  const q2: [number, number] = [R("random", "q2"), R("trades", "q2")]; // 0.97 1.34
  const q3: [number] = [R("accounts", "q3")]; // 0.75
  const q4: [number, number] = [R("thousand", "q4"), R("profit", "q4")]; // 1.35 2.32
  const q5: [number, number] = [R("textbook", "q5"), R("move", "q5")]; // 0.75 1.28
  const q6: [number, number, number, number] = [R("uncorrelated", "q6"), R("one", "q6"), R("account", "q6"), c("q7") - c("q6")]; // 2.10 3.29 3.67 4.41
  const q7: [number, number] = [c("q8") - c("q7"), wt("thousand", c("q8")) - c("q7")]; // 0.82 2.02
  const o1 = R("risking", "o1"), o2 = R("price", "o2"), o3 = R("survivor", "o3"), o4 = R("option", "o4");
  const lp: [number, number] = [R("coin", "loop"), R("diversification", "loop")]; // 0.52 1.31
  const P4 = (f: number) => (t: number) => <Promises4 t={t + 2} on={[0, 0, 0, 0]} focus={f} />;
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Q1Paid t={t} b={q1} /> },
    { at: c("q2"), native: true, el: (t) => <Q2NoEdge t={t} b={q2} /> },
    { at: c("q3"), native: true, el: (t) => <Q3Five t={t} b={q3} /> },
    { at: c("q4"), native: true, el: (t) => <Q4Lives t={t} b={q4} /> },
    { at: c("q5"), native: true, el: (t) => <Q5Book t={t} b={q5} /> },
    { at: c("q6"), native: true, el: (t) => <Q6Nine t={t} b={q6} /> },
    { at: c("q7"), native: true, el: (t) => <Q7Zero t={t} b={q7} /> },
    { at: c("o1"), native: true, el: (t) => <><Promises4 t={t} on={[0, 0.12, 0.24, 0.36]} focus={t > o1 - 0.3 ? 0 : undefined} /><PromiseHit t={t} i={0} at={0} /><PromiseHit t={t} i={0} at={o1} /></> },
    { at: c("o2"), native: true, el: (t) => <>{P4(1)(t)}<PromiseHit t={t} i={1} at={0} /><PromiseHit t={t} i={1} at={o2} /></> },
    { at: c("o3"), native: true, el: (t) => <>{P4(2)(t)}<PromiseHit t={t} i={2} at={0} /><PromiseHit t={t} i={2} at={o3} /></> },
    { at: c("o4"), native: true, el: (t) => <Plug t={t} click={0.22} bRun={o4 - 0.2} bCode={o4 + 0.3} /> },
    { at: c("loop"), native: true, el: (t) => <LoopQ t={t} b={lp} /> },
  ]);
} };
