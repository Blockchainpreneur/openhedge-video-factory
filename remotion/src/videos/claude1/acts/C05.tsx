import React from "react";
import type { Act } from "./index";
import { mkWt } from "./wt";
import { Roadmap, Riddle } from "../story";
import { VaultOpen, Guess, SharpeDial, Double, Pendulum, RandSearch, Champagne, Seed } from "../figs/05";

const wt = mkWt("05_vault");
// 05_vault — cues: step open guess c64 bh win lines rand neg champ not. Strong hits: open (unlock on the cue), c64 (0.64 lands), neg (−0.12 lands).
export const C05: Act = { id: "05_vault", build: (c, dur) => {
  const R = (w: string, cue: string, after = c(cue)) => wt(w, after) - c(cue);
  const vo = c("open") - 0.8; const Rv = (w: string) => wt(w, c("open")) - vo;
  const seed = wt("one", c("not")); const Rs = (w: string) => wt(w, seed) - seed;
  return [
    { at: 0, native: true, el: (t) => <Roadmap t={t} step={2} /> },
    // the vault unlocks exactly on the cue: two years, never touched (730 days)
    { at: vo, native: true, el: (t) => <VaultOpen t={t} b={[0.8, Rv("two"), Rv("never")]} /> },
    // guess: higher or lower than buy & hold?
    { at: c("guess"), native: true, el: (t) => <Guess t={t} b={[R("higher", "guess"), R("lower", "guess"), R("buying", "guess")]} /> },
    // 0.64 (hit) · 0.35
    { at: c("c64"), native: true, el: (t) => <SharpeDial t={t} b={[R("sharpe", "c64"), c("bh") - c("c64") + (wt("zero", c("bh")) - c("bh")), R("three", "c64", c("bh"))]} /> },
    // a clean win: almost double, risk-adjusted
    { at: c("win"), native: true, el: (t) => <Double t={t} b={[R("clean", "win"), R("almost", "win"), R("risk", "win")]} /> },
    // pendulum vs calm steps (illustrative)
    { at: c("lines"), native: true, el: (t) => <Pendulum t={t} b={[R("pendulum", "lines"), R("claude", "lines"), R("calm", "lines")]} /> },
    // one random search: best of 100 tries → −0.12 (hit)
    { at: c("rand"), native: true, el: (t) => <RandSearch t={t} b={[R("random", "rand"), R("same", "rand"), R("best", "rand"), R("hundred", "rand"), c("neg") - c("rand"), R("lost", "rand", c("neg"))]} /> },
    // champagne? not yet.
    { at: c("champ"), native: true, el: (t) => <Champagne t={t} b={[R("champagne", "champ"), c("not") - c("champ")]} /> },
    // one random draw isn't a benchmark: an anecdote with a seed attached
    { at: seed, native: true, el: (t) => <Seed t={t} b={[Rs("benchmark"), Rs("anecdote")]} /> },
    // the riddle (hook)
    { at: dur - 1.1, native: true, el: (t) => <Riddle t={t} /> },
  ];
} };
