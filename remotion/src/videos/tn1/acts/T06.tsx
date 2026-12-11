// 06_size — Rung 4 "The size" (69.6 s). Figures take ACT-local time T (el: t => <Fig T={t + at} />), beats are act-local seconds from cues/words.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder5 } from "../story";
import { Rule06, NBar06, Ten06, Nine06, Formula06, Ex06, Hook06 } from "../figs/06";

const ID = "06_size";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const T06: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const w = (word: string, cue: string) => wt(word, c(cue));
  const rule = { never: w("never", "rule"), pct: w("percent", "rule"), pub: c("pub"), rules: w("rules", "pub"), other: w("another", "pub") };
  const nb = { n: c("n"), one: w("one", "n"), avg: w("average", "n"), pct: wt("one", wt("equals", c("n"))), stop2: c("stop2"), two: w("two", "stop2"), same: c("same") };
  const ten = { why: c("why"), ten: w("ten", "why"), two: c("two"), five: c("five"), tenR: c("ten"), est: c("est"), joke: c("joke"), week: w("week", "joke"), career: w("career", "joke"),
    land1: w("eighty-two", "two"), land2: w("sixty", "five"), land3: w("thirty-five", "ten") };
  const nine = { win: c("nine"), pct: w("percent", "nine"), nine: w("nine", "nine"), four: w("four", "nine"), many: c("many"), meet: w("meet", "many"), surv: c("surv"), still: w("still", "surv") };
  const fm = { size: c("size"), risk: w("money", "size"), div: w("divided", "size"), stop: w("stop", "size") };
  const f5 = w("five", "tw");
  const ex = { ex: c("ex"), hund: w("hundred", "ex"), one: c("one"), thou: w("thousand", "one"), u1: c("u1"), div: c("u1"), four: w("four", "u1"), unitsL: w("units", "u1"), tw: c("tw"), two: w("two", "tw"),
    five: f5, land2: wt("five", f5 + 0.05), same2: c("same2"), schem: w("chart", "same2"), stop: w("stop", "same2"), only: w("only", "same2") };
  const hk = { hook: c("hook"), not: w("not", "hook") };
  const R0 = c("rule") + 2.5;
  return [
    // r · TRANSITION: Rung 4 of 5
    { at: 0, native: true, el: (t) => <Ladder5 t={t} step={4} /> },
    // rule/pub · "2%" ring + SOURCE tag, 100-cell account with 2 lit; the published rules reach it another way
    { at: R0, native: true, el: (t) => <Rule06 T={t + R0} b={rule} /> },
    // n/stop2/same · one N = 1% of the account bar; stop at 2 N; = 2% at risk (DESK)
    { at: nb.n, native: true, el: (t) => <NBar06 T={t + nb.n} b={nb} /> },
    // why..joke · ten losses; three equity bars on one 0–100 axis (81.7 / 59.9 / 34.9, DESK); the 10% bar collapses
    { at: ten.why, native: true, el: (t) => <Ten06 T={t + ten.why} b={ten} /> },
    // nine..surv · 30% win rate, nine losses, 4.0% (DESK), the trade strip with a 9-streak, "still here"
    { at: nine.win, native: true, el: (t) => <Nine06 T={t + nine.win} b={nine} /> },
    // size · money at risk ÷ stop distance = size
    { at: fm.size, native: true, el: (t) => <Formula06 T={t + fm.size} b={fm} /> },
    // ex..same2 · EXAMPLE $100,000 → $1,000 → ÷1,294.4 → 0.77 units → $2,000 → 1.55 units; same chart, two sizes
    { at: ex.ex, native: true, el: (t) => <Ex06 T={t + ex.ex} b={ex} /> },
    // hook · "?" when NOT to trade
    { at: hk.hook, native: true, el: (t) => <Hook06 T={t + hk.hook} b={hk} /> },
  ];
} };
