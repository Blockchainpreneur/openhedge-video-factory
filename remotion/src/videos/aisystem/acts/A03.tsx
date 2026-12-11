// 03_build — the ladder intro (r0…r6), STEP 1 the data, STEP 2 the 765 inputs, the leak test (dur 67.7 s).
// SFX → visual: r0 transition (six rings pre-draw + peach rings) · d2b data_stream (the "1 day" block becomes a mint minute comb streaming into the NQ ring)
// · m23 ROLL 1.2 s "23,000,000" (GOLD charge → lands white + halo, held to f0) · b75 cash ("$75" slams on the receipt, mint rings)
// · f660 pop_bubble_multi (660 TEAL squares fill + pulses) · sum big_reveal (column sum rule draws, "765" rolls + rings + grid halo)
// · scr glitch_short (future stripes shuffle, grid jitters, glitch slices) · zero blip+ding (grid snaps back, mint "0" + "inputs moved").
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Ladder03, Markets03, Candles03, Features03, Leak03 } from "../figs/03";

const ID = "03_build";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A03: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (S: number, xs: number[]) => xs.map((x) => x - S);
  const lad = [c("r1"), c("r2"), c("r3"), c("r4"), c("r5"), c("r6"), wt("decide", 0), wt("this", 1)];
  const S1 = c("d1") - 0.2;
  const mk = rel(S1, [c("d1"), c("d2"), wt("prices", c("d2")), c("d2b"), wt("minute", c("d2b")), c("d3"), wt("s", c("d4")), wt("dow", c("d4")), wt("small", c("d4")),
    c("d5"), wt("bonds", c("d5")), c("d6"), wt("gold", c("d6")), wt("euro", c("d7")), wt("yen", c("d7")), c("why"), wt("talk", c("why")), wt("other", c("why"))]);
  const S2 = c("cand") - 0.2;
  const cd = rel(S2, [c("cand"), wt("twenty", c("cand")), wt("twenty-six", c("cand")), c("m23"), wt("million", c("m23")), wt("one-minute", c("m23")), wt("candles", c("m23")),
    c("bill"), c("b75"), wt("dollars", c("b75"))]);
  const S3 = c("f0") - 0.2;
  const ft = rel(S3, [c("f0"), c("f0b"), wt("numbers", c("f0b")), wt("machine", c("f0b")), c("f69"), wt("nasdaq", c("f69")), c("f660"), wt("other", c("f660")), wt("nine", c("f660")),
    c("f660b"), wt("tightly", c("f660b")), c("f17"), wt("mood", c("f17")), wt("calm", c("f17b")), wt("trending", c("f17b")), wt("meltdown", c("f17b")), c("f19"), wt("volatility", c("f19")),
    wt("vix", c("vix")), c("sum"), wt("numbers", c("sum")), wt("every", c("sum"))]);
  const S4 = c("leak") - 0.2;
  const lk = rel(S4, [c("leak"), wt("see", c("leak")), wt("future", c("leak")), c("scr"), wt("scrambled", c("scr")), wt("purpose", c("scr")), c("zero"), wt("one", c("zero")),
    wt("moved", c("zero")), c("hook"), wt("read", c("hook"))]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Ladder03 t={t} b={lad} /> },
    { at: S1, native: true, el: (t) => <Markets03 t={t} b={mk} /> },
    { at: S2, native: true, el: (t) => <Candles03 t={t} b={cd} /> },
    { at: S3, native: true, el: (t) => <Features03 t={t} b={ft} /> },
    { at: S4, native: true, el: (t) => <Leak03 t={t} b={lk} /> },
  ]);
} };
