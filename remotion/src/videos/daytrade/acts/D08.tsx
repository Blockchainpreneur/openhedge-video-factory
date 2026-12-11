// 08_v2 — cues r4…hook3 (dur 85.8 s). Round 4: three internet filters, judged 2020–2023 then checked after; they flip (COINCIDENCE); Mondays lose in both periods;
// Kenneth French 1980; a coffee mug; version 2 = buys only + skip Mondays; never-seen $34,675 → $39,415; drawdown −$93,465 → −$38,260; hook "?".
// SFX: r4 big_reveal (Ladder round 4 + rings/rays) · coin2 stamp ("COINCIDENCE" slams) · mon record_scratch ("MON" slams + rows shake)
// · ru1 switch ("buys only" toggle flips) · ru2 switch ("skip Mondays" toggle flips) · un3 riser→cash (LILAC ghost builds, v2 bar shoots out, +$39,415 counts)
// · dd2 reveal (v2 drawdown bar −$38,260 grows + rings).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { G1Ladder, G2Filters, G3Judge, G4Flip, G5Mondays, G6French, G7Mug, G8Rules, G9Unseen, G10DD, G11Hook } from "../figs/08";

const ID = "08_v2";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const D08: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const B = (s0: string, items: (string | [string, string])[]) => items.map((x) => (typeof x === "string" ? c(x.slice(1)) : wt(x[0], c(x[1]))) - c(s0));
  const b1 = B("r4", [["version", "r4b"]]);
  const b2 = B("imp", [["upgrade", "imp"], ["everything", "imp"], ":f1", ["small", "f1"], ":f2", ["big", "f2"], ":f3", ["moon", "f3"]]);
  const b3 = B("judge", [["judged", "judge"], ["twenty", "judge"], ":chk", ["years", "chk"]]);
  const b4 = B("sm", [["brilliant", "sm2"], ["useless", "sm3"], ":bg", ["flip", "bg2"], ":coin", ":coin2", ["dress", "coin3"]]);
  const b5 = B("one", [["one", "one"], ["both", "one"], ":mon", ["lost", "m1"], ":m2", ["again", "m2"]]);
  const b6 = B("fr", [["nineteen", "fr"], ["kenneth", "fr"], ["stocks", "fr"], ["drifting", "fr"], ["weekends", "fr"], ":fr2", ["still", "fr2"]]);
  const b7 = B("mug", [["forty-six", "mug"], ["later", "mug"], ":mug2", ["robust", "mug2"], ["coffee", "mug2"]]);
  const b8 = B("v2", [["version", "v2"], ":v2b", ["known", "v2b"], ":ru1", ["buys", "ru1b"], ":ru2", ["skip", "ru2b"]]);
  const b9 = B("un", [["unseen", "un"], ["thirty-four", "un2"], ":un3", ":few"]);
  const b10 = B("dd", [["worst", "dd"], ["ninety-three", "dd"], ":dd2", ":half"]);
  const b11 = B("hook", [["happy", "hook"], ":hook2", ["hardest", "hook3"], ["code", "hook3"]]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <G1Ladder t={t} b={b1} /> },
    { at: c("imp"), native: true, el: (t) => <G2Filters t={t} b={b2} /> },
    { at: c("judge"), native: true, el: (t) => <G3Judge t={t} b={b3} /> },
    { at: c("sm"), native: true, el: (t) => <G4Flip t={t} b={b4} /> },
    { at: c("one"), native: true, el: (t) => <G5Mondays t={t} b={b5} /> },
    { at: c("fr"), native: true, el: (t) => <G6French t={t} b={b6} /> },
    { at: c("mug"), native: true, el: (t) => <G7Mug t={t} b={b7} /> },
    { at: c("v2"), native: true, el: (t) => <G8Rules t={t} b={b8} /> },
    { at: c("un"), native: true, el: (t) => <G9Unseen t={t} b={b9} /> },
    { at: c("dd"), native: true, el: (t) => <G10DD t={t} b={b10} /> },
    { at: c("hook"), native: true, el: (t) => <G11Hook t={t} b={b11} /> },
  ]);
} };
