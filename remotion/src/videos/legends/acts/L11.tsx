import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../figs/12";
import { Answer11, Recap11, Trick11, Lottery11, Seal11, Prom11 } from "../figs/11";
// 11_finale — cues: answer all fee best why one stop | callback trade receipt what never when | gme luckline | rule stamp stamp2 | prom p1–p4.
// SFX hits: answer (sparkle: "?" already drawn → "!"), fee (2% ring swallows +1.0 pt on "eats"), why (coin + −0.07), stop (Burry node dashed),
// callback (receipt returns), what/never/when (✓ ✕ ✕), gme (9.9× slams on "ten"), stamp (seal "receipt ≠ recipe" slams ON the cue), stamp2 (gavel: seal
// "rule > reputation" ON the cue), p1–p4 (checks).
const ID = "11_finale";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const L11: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = from) => wt(w, c(after)) - c(from);
  const A = c("all"), CB = c("callback"), G = c("gme"), RU = c("rule"), P = c("prom");
  const pr = (w: string, after: string) => wt(w, c(after)) - P;
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Answer11 t={t} /> },
    // recap: beat 2.54 one 3.59 | fee 5.76 eats 6.13 | best 8.15 lost 8.75 | why 9.57 nothing 11.29 | one 13.31 kept 13.91 | stop 14.80 receipts 15.81
    { at: A, native: true, el: (t) => <Recap11 t={t} T0={A} b={[R("beat", "all"), R("one", "all"), R("fee", "all", "fee"), R("eats", "all", "fee"), R("best", "all", "best"), R("lost", "all", "best"),
      c("why") - A, R("nothing", "all", "why"), c("one") - A, R("kept", "all", "one"), c("stop") - A, R("receipts", "all", "stop")]} /> },
    // callback: trick 17.30 | never 18.50 trade 19.47 | receipt 21.19 | what 22.91 | why 24.55 | when 26.09
    { at: CB, native: true, el: (t) => <Trick11 t={t} b={[R("trick", "callback"), R("never", "callback", "trade"), R("trade", "callback", "trade"), R("receipt", "callback", "receipt"),
      R("what", "callback", "what"), R("why", "callback", "never"), R("when", "callback", "when")]} /> },
    // gme: ten 28.96 nobody 30.61 sell 32.03 | strategy 33.23 lottery 34.50 filing 35.51
    { at: G, native: true, el: (t) => <Lottery11 t={t} b={[R("ten", "gme"), R("nobody", "gme"), R("sell", "gme", "gme"), R("strategy", "gme", "luckline"), R("lottery", "gme", "luckline"), R("filing", "gme", "luckline")]} /> },
    // rule 37.30 | stamp ON cue 38.04, recipe 40.51 | stamp2 ON cue 41.38, rule 43.43, reputation 44.40
    { at: RU, native: true, el: (t) => <Seal11 t={t} b={[R("rule", "rule"), c("stamp") - RU, R("recipe", "rule", "stamp"), c("stamp2") - RU, R("rule", "rule", "stamp2"), R("reputation", "rule", "stamp2")]} /> },
    // prom: checks on coin 48.70 · erase 52.88 · stopped 56.62 · play 58.72
    { at: P, native: true, el: (t) => <Prom11 t={t} win={[c("p1") - P, c("p2") - P, c("p3") - P, c("p4") - P]}
      chk={[pr("coin", "p1"), pr("erase", "p2"), pr("stopped", "p3"), pr("play", "p4")]} buf={pr("buffett", "p1")} /> },
  ]);
} };
