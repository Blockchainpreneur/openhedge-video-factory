// 01_cold (17.0 s) — the hook: Dennis photo + name (≤ 0.6 s) → "22" → "$1,600" → counter to "$350,000,000" (legend) → "Yes." → re-hit → "9 years".
// One continuous spec (no crossfades inside the act) so the photo and the money node stay alive and hand off with motion.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Cold01 } from "../figs/01";

const ID = "01_cold";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A01: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const B = {
    borrow: c("borrow"), turn: c("turn"), heard: 0, m350: c("m350"), nine: c("nine"),
    rich: wt("richard", 0), den: wt("dennis", 0),
    age: c("age"), tw: wt("twenty-two", c("age")), yrs: wt("years", c("age")), old: wt("old", c("age")),
    borrowed: wt("borrowed", c("borrow")), six: wt("sixteen", c("borrow")), hund: wt("hundred", c("borrow")), dol: wt("dollars", c("borrow")),
    legend: wt("legend", c("turn")), turned: wt("turned", c("turn")), three: wt("three", c("turn")), hund2: wt("hundred", wt("three", c("turn"))), fifty: wt("fifty", c("turn")), mil: wt("million", c("turn")),
    yes: wt("yes", c("heard")), right: wt("right", c("heard")),
    hund3: wt("hundred", c("m350")), fifty2: wt("fifty", c("m350")), mil2: wt("million", c("m350")), dol2: wt("dollars", c("m350")),
    nineW: wt("nine", c("nine")), years: wt("years", c("nine")),
  };
  B.heard = wt("heard", c("heard"));
  return [{ at: 0, native: true, el: (t) => <Cold01 t={t} B={B} /> }];
} };
