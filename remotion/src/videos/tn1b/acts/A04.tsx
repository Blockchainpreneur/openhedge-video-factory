// 04_secret (33.7 s) — "lose small, win huge". Figures take ACT-local time T (el: t => <Fig T={t + at} />). Coral starts here (lose).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Search04, Slots04, Balance04, Rule04 } from "../figs/04";

const ID = "04_secret";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A04: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const w = (word: string, cue: string) => wt(word, c(cue));
  const b = {
    answer: w("answer", "went"), honestly: w("honestly", "went"), genius: w("genius", "went"), first: c("first"),
    lose: c("lose"), loseW: w("lose", "lose"), most: c("most"), sometimes: w("sometimes", "most"), mostW: wt("most", w("sometimes", "most")), time: wt("time", w("sometimes", "most")),
    nine: c("nine"), ten1: w("ten", "nine"), nineW: w("nine", "nine"), one1: c("one1"), oneW: wt("one", w("costs", "one1")),
    down: c("down"), nine2: w("nine", "down"), idiot: w("idiot", "down"), ten: c("ten"), ten2: wt("ten", w("number", "ten")),
    run: c("run"), weeks: w("weeks", "run"), win: c("win"), w25: w("twenty-five", "win"),
    net: c("net"), oneWin: w("one", "net"), ahead: w("ahead", "net"),
    rule: c("rule"), winW: w("win", "rule"), huge: w("huge", "rule"), secret: w("secret", "rule"), loseR: w("lose", "rule"),
  };
  return [
    // went / first / lose / most · magnifier over the turtle lattice, Dennis genius halo → rule slot → coral → 9-of-10 donut
    { at: 0, native: true, el: (t) => <Search04 T={t} b={b} /> },
    // nine / one1 / down / ten / run / win · ten slots, nine −1% stubs, −9% hold, slot 10 runs for weeks, +25% hold
    { at: b.nine, native: true, el: (t) => <Slots04 T={t + b.nine} b={b} /> },
    // net · balance: 9 × 1% vs +25%, mint side wins
    { at: b.net, native: true, el: (t) => <Balance04 T={t + b.net} b={b} /> },
    // rule · NineOne crystallises, lose small / win huge
    { at: b.rule, native: true, el: (t) => <Rule04 T={t + b.rule} b={b} /> },
  ];
} };
