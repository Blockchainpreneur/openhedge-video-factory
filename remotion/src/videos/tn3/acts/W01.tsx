// 01_cold — the hook (24.3 s): hectic, a visible event every ~0.8 s, each on a spoken word. No failure imagery, no offer, no CTA.
// q4 starts on "ChatGPT" (not on its cue) so +8.91% holds > 1 s after landing on "percent".
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Q1, Q2, Q3, Q4, Q5, Q6, Q7, Q8, Q9 } from "../figs/01";
import React from "react";

const ID = "01_cold";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W01: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, cue: string, after?: number) => wt(w, after ?? c(cue)) - c(cue);
  const q1 = { hundred: R("hundred", "q1"), rows: R("rows", "q1"), four: R("four", "q1"), columns: R("columns", "q1") };
  const q2 = { whole: R("whole", "q2"), brain: R("brain", "q2") };
  const q3 = { euro: R("euro", "q3"), finished: R("finished", "q3"), up: R("up", "q3"), eight: R("eight", "q3"), land: R("percent", "q3") };
  const A4 = wt("chatgpt", c("q4")); const no2 = wt("no", A4 + 0.1);
  const q4 = { s1: 0.5, no2: no2 - A4, s2: wt("network", no2) - A4 };
  const q5 = { backtest: R("backtest", "q5"), not: R("not", "q5"), mine: R("mine", "q5") };
  const q6 = { ayago: R("ayago", "q6"), built: R("built", "q6"), bot: R("bot", "q6") };
  const q7 = { learns: R("learns", "q7"), own: R("own", "q7"), trades: R("trades", "q7") };
  const cell1 = wt("cell", c("q8"));
  const q8 = { open: R("open", "q8"), brain: R("brain", "q8"), cell1: cell1 - c("q8"), by: R("by", "q8"), cell2: wt("cell", cell1 + 0.1) - c("q8") };
  const q9 = { four: R("four", "q9"), hundred: R("hundred", "q9"), numbers: R("numbers", "q9"), learn: R("learn", "q9"), trade: R("trade", "q9") };
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Q1 t={t} b={q1} /> },
    { at: c("q2"), native: true, el: (t) => <Q2 t={t} b={q2} /> },
    { at: c("q3"), native: true, el: (t) => <Q3 t={t} b={q3} /> },
    { at: A4, native: true, el: (t) => <Q4 t={t} b={q4} /> },
    { at: c("q5"), native: true, el: (t) => <Q5 t={t} b={q5} /> },
    { at: c("q6"), native: true, el: (t) => <Q6 t={t} b={q6} /> },
    { at: c("q7"), native: true, el: (t) => <Q7 t={t} b={q7} /> },
    { at: c("q8"), native: true, el: (t) => <Q8 t={t} b={q8} /> },
    { at: c("q9"), native: true, el: (t) => <Q9 t={t} b={q9} /> },
  ]);
} };
