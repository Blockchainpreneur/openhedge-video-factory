// 05_risk (28.9 s) — the 2 % limit and the fifth loss in a row. Figures take ACT-local time T (el: t => <Fig T={t + at} />).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Small05, Account05, Track05, Pulse05, Fifth05 } from "../figs/05";

const ID = "05_risk";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A05: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const w = (word: string, cue: string) => wt(word, c(cue));
  const nextW = w("next", "next");
  const b = {
    losses: w("losses", "but"), small: w("small", "but"),
    two: c("two"), dennis: w("dennis", "two"), hard: w("hard", "two"), never: w("never", "two"), more: w("more", "two"), twoW: wt("two", w("about", "two")), account: w("account", "two"), trade: w("trade", "two"),
    hurt: c("hurt"), wrong: w("wrong", "hurt"), barely: w("barely", "hurt"),
    alive: c("alive"), game: w("game", "alive"), big: w("big", "alive"), up: wt("up", w("shows", "alive")),
    human: c("human"), easy: w("easy", "human"), isnt: wt("isnt", w("easy", "human")),
    fifth: c("fifth"), losing: w("losing", "fifth"), row: w("row", "fifth"),
    scream: c("scream"), screaming: w("screaming", "scream"), stop: w("stop", "scream"),
    quit: c("quit"), quitW: w("quit", "quit"),
    next: c("next"), nextW, trade2: wt("trade", nextW), pays: w("pays", "next"), everything: w("everything", "next"),
  };
  return [
    // but · the nine stubs shrink under a cap
    { at: 0, native: true, el: (t) => <Small05 T={t} b={b} /> },
    // two / hurt · account circle + 2 % slice + "2%" hold; tiny hits barely dent it
    { at: b.two, native: true, el: (t) => <Account05 T={t + b.two} b={b} /> },
    // alive · still on the track when the big move shows up
    { at: b.alive, native: true, el: (t) => <Track05 T={t + b.alive} b={b} /> },
    // human · heartbeat → erratic
    { at: b.human, native: true, el: (t) => <Pulse05 T={t + b.human} b={b} /> },
    // fifth / scream / quit / next · five stubs + tally, warning rings + stop octagon, walkers peel off, next slot rises mint
    { at: b.fifth, native: true, el: (t) => <Fifth05 T={t + b.fifth} b={b} /> },
  ];
} };
