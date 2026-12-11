import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder } from "../story";
import { Orbit100, WallJul, Made810, Each28, Tracker, AfterWall, Waffle, Intern, BadStretch } from "../figs/05";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["05_top100"].words;
// 05_top100 — cues: r3 pick fair same m810 min july names course next from pred m181 n36 med z28 gone qtr exit bad.
// SFX hits: m810 (cash → the curve starts climbing ON the cue), m181 (crash → shake + the fall starts ON the cue). Ends on "?" (bad).
const ID = "05_top100";
export const W05: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const pick = c("pick"), fair = c("fair"), m810 = c("m810"), min = c("min"), july = c("july"), next = c("next"), n36 = c("n36"), exit = c("exit"), bad = c("bad");
  const L = (w: string, from: number, base = from) => wt(w, from) - base;
  return [
    // r3 · TEST 3 OF 5 (The top 100 lit)
    { at: 0, native: true, el: (t) => <Ladder t={t} step={3} /> },
    // pick · 100 wallets on an orbit (lands on "hundred"), gold on "best"; H1 arc Jan → Jun on a 12-month ring; "2026"
    { at: pick, native: true, el: (t) => <Orbit100 t={t} b={[L("hundred", pick), L("best", pick), L("first", pick), L("twenty", pick + 2.5, pick), L("january", pick), L("june", pick)]} /> },
    // fair / same · data lattice up to the 1 Jul wall; copy trader at the wall
    { at: fair, native: true, el: (t) => <WallJul t={t} b={[L("only", fair), L("july", fair), L("copy", fair)]} /> },
    // m810 (cash) · combined curve climbs, +$810M lands on "million", 6 months bracket
    { at: m810, native: true, el: (t) => <Made810 t={t} b={[L("million", m810), L("six", m810)]} /> },
    // min · ≥ $2.8M each (radial bars past the threshold ring)
    { at: min, native: true, el: (t) => <Each28 t={t} b={[L("every", min), L("least", min), L("two", min), L("million", min)]} /> },
    // july / names / course · whale tracker sonar, ranks #1–#5, "course"
    { at: july, native: true, el: (t) => <Tracker t={t} b={[L("whale", july), L("july", july), L("names", july), L("top", c("names") + 0.5, july), L("course", july)]} /> },
    // next / from / pred / m181 (crash) · scan past the wall, up/down "?", the fall, −$181M on "million"
    { at: next, native: true, el: (t) => <AfterWall t={t} b={[L("from", next), L("july", next), L("late", next), c("pred") - next, L("up", c("pred"), next), L("down", c("pred"), next),
      c("m181") - next, L("minus", c("m181"), next), L("million", c("m181"), next)]} /> },
    // n36 / med / z28 / gone / qtr · the 10×10 waffle: 36 · −$390k · 28 at $0 · > ¼
    { at: n36, native: true, el: (t) => <Waffle t={t} b={[L("thirty-six", n36), L("money", n36), L("median", n36), L("lost", n36), L("ninety", n36) + 0.35, L("twenty-eight", n36),
      L("zero", n36), L("best", n36), L("quarter", n36), L("exist", n36)]} /> },
    // exit · 4 months on a 12-month ring, career struck, internship
    { at: exit, native: true, el: (t) => <Intern t={t} b={[L("months", exit), L("career", exit), L("internship", exit)]} /> },
    // bad · one bad stretch? → "?"
    { at: bad, native: true, el: (t) => <BadStretch t={t} b={[L("bad", bad)]} /> },
  ];
} };
