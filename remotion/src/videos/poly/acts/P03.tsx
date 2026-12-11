import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder } from "../story";
import { Guess03, Split03, Fin03, Narrow03, Top92, Food03, Sum03, Move03, Opin03, Luck03 } from "../figs/03";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["03_everybody"].words;
// 03_everybody — cues: r1 guess lost made fin top p92 food won lostb zero move from to luck skill flip.
// SFX hits: lost (flip → lattice flips coral + 66.6% arc ON the cue), p92 (cash → gold 92.3% arc sweeps ON the cue), zero (stamp → "$0" seal). Ends on "?" (win).
const ID = "03_everybody";
export const P03: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const guess = c("guess"), lost = c("lost"), made = c("made"), fin = c("fin"), top = c("top"), p92 = c("p92"), food = c("food"), won = c("won"), lostb = c("lostb"),
    zero = c("zero"), move = c("move"), from = c("from"), to = c("to"), luck = c("luck"), skill = c("skill"), flip = c("flip");
  const L = (w: string, after: number, base: number) => wt(w, after) - base;
  return [
    // r1 · TEST 1 OF 5 (Who wins lit)
    { at: 0, native: true, el: (t) => <Ladder t={t} step={1} /> },
    // guess · lattice + 2,764,117 lands on "million"; "lost money?" + "?"
    { at: guess, native: true, el: (t) => <Guess03 t={t} b={[L("two", guess, guess), L("million", guess, guess), L("lost", guess + 4, guess)]} /> },
    // lost (flip) / made · coral flip ON the cue, 66.6% on "percent"; 31.8% mint on "percent"
    { at: lost, native: true, el: (t) => <Split03 t={t} b={[L("percent", lost, lost), made - lost, L("percent", made, lost)]} /> },
    // fin · two thirds financing one third
    { at: fin, native: true, el: (t) => <Fin03 t={t} b={[L("financing", fin, fin), L("third", fin + 1.5, fin)]} /> },
    // top · narrower
    { at: top, native: true, el: (t) => <Narrow03 t={t} b={[L("narrower", top, top)]} /> },
    // p92 (cash) · top 1% → 92.3% of all profits
    { at: p92, native: true, el: (t) => <Top92 t={t} b={[L("top", p92, p92), L("ninety-two", p92, p92), L("percent", p92 + 2, p92), L("profits", p92, p92)]} /> },
    // food · not a distribution → a food chain
    { at: food, native: true, el: (t) => <Food03 t={t} b={[L("distribution", food, food), L("food", food, food)]} /> },
    // won / lostb / zero (stamp) · +$1.28B / −$1.28B → $0
    { at: won, native: true, el: (t) => <Sum03 t={t} b={[L("one", won, won), L("billion", won, won), lostb - won, L("one", lostb, won), L("billion", lostb, won), zero - won, L("zero", zero, won)]} /> },
    // move · relocates
    { at: move, native: true, el: (t) => <Move03 t={t} b={[L("money", move, move), L("relocates", move, move)]} /> },
    // from / to · opinions → spreadsheets
    { at: from, native: true, el: (t) => <Opin03 t={t} b={[L("opinions", from, from), to - from, L("spreadsheets", to, from)]} /> },
    // luck / skill / flip · top 1%: skill? or 2.7M coin flips → "?"
    { at: luck, native: true, el: (t) => <Luck03 t={t} b={[L("top", luck, luck), skill - luck, flip - luck, L("million", flip, luck), L("somebody", flip, luck), L("win", flip + 2, luck)]} /> },
  ];
} };
