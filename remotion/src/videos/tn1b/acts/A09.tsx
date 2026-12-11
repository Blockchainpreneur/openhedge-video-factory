// 09_finale (22.1 s) — the four rules recap, born vs taught, the 23 outshine, the seal: "?" → "!". One continuous scene (act-local T).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Finale09 } from "../figs/09";

const ID = "09_finale";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A09: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const w = (word: string, cue: string) => wt(word, c(cue));
  const b = {
    slots: w("everything", "recap"), dennis: w("dennis", "recap"),
    r1: c("r1"), c1: w("trade", "r1"), r2: c("r2"), c2: w("trend", "r2"), r3: c("r3"), c3: w("fast", "r3"), r4: c("r4"), c4: w("run", "r4"),
    point: c("point"), born: w("born", "point"),
    turtle: c("turtle"), beginners: w("beginners", "turtle"), otherwise: w("otherwise", "turtle"),
    disc: c("disc"), smartest: w("smartest", "disc"), room: w("room", "disc"),
    rules: c("rules"), rulesW: wt("rules", w("following", "rules")), hurt: w("hurt", "rules"),
  };
  return [{ at: 0, native: true, el: (t) => <Finale09 T={t} b={b} /> }];
} };
