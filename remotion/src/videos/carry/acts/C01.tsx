import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Roadmap, Promises } from "../story";
import { Underwater, YearBars, FourSlots, CostSieve, DeltaFlat, TbillPairs, GreedyFunnel, GreedyLoss } from "../figs/01";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["01_promise"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 01_promise — cues: open flat years fees four p1 p1b p2 p3 p3b p4 loop greedy why road s1..s6
export const C01: Act = { id: "01_promise", build: (c) => {
  const p3b = wt("bad", c("p3")) - 0.1, sv = wt("survives", c("p1")), df = wt("doesn't", c("p2"));
  return [
    { at: 0, native: true, el: (t) => <Underwater t={t} b={[wt("seven", 3) , c("flat"), wt("minus", c("flat"))]} /> },
    { at: c("years"), native: true, el: (t) => <YearBars t={t} b={[wt("year", c("years")) - c("years"), c("fees") + 0.5 - c("years")]} /> },
    { at: c("four"), native: true, el: (t) => <><FourSlots t={t} at={wt("four", c("four")) - c("four")} /><Promises t={t} on={[c("p1") - c("four"), 99, 99, 99]} /></> },
    { at: sv, native: true, el: (t) => <CostSieve t={t} b={[wt("everything", c("p1b")) - sv, wt("can't", c("p1b")) - sv]} /> },
    { at: c("p2"), native: true, el: (t) => <Promises t={t} on={[-5, 0.15, 99, 99]} focus={1} /> },
    { at: df, native: true, el: (t) => <DeltaFlat t={t} b={[wt("up", c("p2")) - df, wt("down", c("p2")) - df]} /> },
    { at: c("p3"), native: true, el: (t) => <Promises t={t} on={[-5, -5, 0.15, 99]} focus={2} /> },
    { at: p3b, native: true, el: (t) => <TbillPairs t={t} b={wt("lost", p3b) - p3b} /> },
    { at: c("p4"), native: true, el: (t) => <Promises t={t} on={[-5, -5, -5, 0.15]} /> },
    { at: c("loop"), native: true, el: (t) => <GreedyFunnel t={t} b={[wt("greedy", c("loop")) - c("loop"), wt("everybody", c("loop")) - c("loop")]} /> },
    { at: c("greedy"), native: true, el: (t) => <GreedyLoss t={t} b={[c("why") - c("greedy"), wt("lesson", c("why")) - c("greedy")]} /> },
    { at: c("road"), native: true, el: (t) => <Roadmap t={t} step={1} beats={["s1", "s2", "s3", "s4", "s5", "s6"].map((s) => c(s) - c("road"))} /> },
  ];
} };
