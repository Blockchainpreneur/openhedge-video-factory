import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Copied, Mirror, Replay, Impact, Zero, Gone, FinalQ } from "../figs/10";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["10_replay"].words;
// 10_replay — cues: all same next real m1535 guess s10 m15 m1 m103 m10 k331 h1 loss best impact s600 zero buyer m55 come rest nine q.
// SFX (sound.json): m1535 slam (gold bar grows on "fifteen"), s10 riser (coral ghost of the gold bar appears) → m15 crash (shake, ghost collapses to $1.50M),
// loss crash (−$311K coral bar + shake), nine boom (coral sweep eats 90% of the gold ring). ReplayBars stays up from real → best (one spec).
const ID = "10_replay";
export const P10: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const L = (w: string, from: number, base = from) => wt(w, from) - base;
  const same = c("same"), real = c("real"), impact = c("impact"), zero = c("zero"), nine = c("nine");
  const R = (n: string) => c(n) - real;
  return [
    // all · 1,622,644 fills copied (lands on "fills")
    { at: 0, native: true, el: (t) => <Copied t={t} b={[L("fills", 0)]} /> },
    // same / next · mirrored streams, the delay gap, next real trader
    { at: same, native: true, el: (t) => <Mirror t={t} b={[L("outcome", same), L("size", same), L("buys", same), c("next") - same, L("delay", c("next"), same)]} /> },
    // real / m1535 (cash) / guess / s10 (crash) / m1 / m10 / h1 / loss (crash) / best · the hero chart, to scale
    { at: real, native: true, el: (t) => <Replay t={t} b={{ real: 0, fifteen: L("fifteen", c("m1535"), real), million: L("million", c("m1535"), real), guess: R("guess"),
      ten: L("ten", c("guess"), real), how: L("how", c("guess"), real), s10: R("s10"), l2: L("one", c("m15"), real), m1: R("m1"), l3: L("one", c("m103"), real),
      m10: R("m10"), l4: L("three", c("k331"), real), h1: R("h1"), l5: R("loss"), best: R("best") }} /> },
    // impact / s600 · no price impact assumed; $600M of orders would push the price
    { at: impact, native: true, el: (t) => <Impact t={t} b={[L("orders", impact), L("move", impact), L("against", impact), L("six", c("s600"), impact), L("million", c("s600"), impact), L("very", c("s600"), impact)]} /> },
    // zero / buyer / m55 / come / rest · 0 s at the buyer's price → $5.5M; they're the price / speed
    { at: zero, native: true, el: (t) => <Zero t={t} b={[L("zero", zero), L("buyer", c("buyer"), zero), L("swiss", c("buyer"), zero), L("got", c("buyer"), zero), L("five", c("m55"), zero),
      c("come") - zero, c("rest") - zero, L("speed", c("rest"), zero), L("come", c("come"), zero)]} /> },
    // nine (boom) · 10 s → 90% gone
    { at: nine, native: true, el: (t) => <Gone t={t} b={[L("nine", nine), L("tenths", nine), L("gone", nine)]} /> },
    // q · "?"
    { at: c("q"), native: true, el: (t) => <FinalQ t={t} /> },
  ];
} };
