// 07_champion (21.0 s) — SIMPLE + trophy → his answer: CONSISTENCY → once vs every day → fear / greed, flat line → 3–4 losses → OFF → tomorrow.
// SFX: simple slam, answer rings, cons draw + reveal, once ding, every tick-roll of checks, fear/greed needle swings, bad riser, three hits ×3, shuts switch click, tomorrow warm swell.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Simple07, Answer07, Every07, Fear07, Bad07, Tomorrow07 } from "../figs/07";

const ID = "07_champion";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W07: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, cue: string, after?: number) => wt(w, after ?? c(cue)) - c(cue);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Simple07 t={t} b={{ simple: R("simple", "simple"), why: R("why", "simple"), everyone: R("everyone", "simple"), champion: R("champion", "simple") }} /> },
    { at: c("answer"), native: true, el: (t) => <Answer07 t={t} b={{ answer: R("answer", "answer"), one: R("one", "answer"), cons: c("cons") - c("answer") }} /> },
    { at: c("once"), native: true, el: (t) => <Every07 t={t} b={{ once: R("once", "once"), every: c("every") - c("once"), champ: R("champion", "every") + c("every") - c("once"),
      same: R("same", "every") + c("every") - c("once"), evword: R("every", "every", c("every") + 0.5) + c("every") - c("once"), day: R("day", "every") + c("every") - c("once") }} /> },
    { at: c("fear"), native: true, el: (t) => <Fear07 t={t} b={{ scared: R("scared", "fear"), greedy: R("greedy", "fear"), feels: R("feels", "fear") }} /> },
    { at: c("bad"), native: true, el: (t) => <Bad07 t={t} b={{ day: R("day", "bad"), three: c("three") - c("bad"), four: R("four", "three") + c("three") - c("bad"), losses: R("losses", "three") + c("three") - c("bad"),
      row: R("row", "three") + c("three") - c("bad"), shuts: R("shuts", "three") + c("three") - c("bad"), down: R("down", "three") + c("three") - c("bad") }} /> },
    { at: c("tomorrow"), native: true, el: (t) => <Tomorrow07 t={t} b={{ another: R("another", "tomorrow") }} /> },
  ]);
} };
