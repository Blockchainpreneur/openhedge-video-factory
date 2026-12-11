// 12_finale — "Both." (dur 48.6 s).
// SFX cues: answer swell + big reveal ("?" → "!" ON the cue, rings + rays), both sparkle (both pills light), ref gavel (node 1), cal metal (node 8 lock),
// two seal (bookend arcs), crown sparkle (v1 crown), box metal (crown drops into the LockBox), until roll (empty forward-month slots), stamp / stamp2 verdict
// (seals slam), p1–p4 (Promises4v2 checks + PromiseHit).
// v2 not run: no v2 numbers. Printed: 37,000,000 (SRC.botsTotal). The lock never opens; forward months stay EMPTY.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Ask12, Edge12, Pipe12, Crown12, Promo12, Seal12, Prom12 } from "../figs/12";

const ID = "12_finale";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const V12: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = from) => wt(w, c(after)) - c(from);
  const O = "order", CR = "crown", P = c("prom");
  const pr = (w: string, after: string) => wt(w, c(after)) - P;
  return ordered(ID, [
    // ask/answer/both · two pills; "?" morphs to "!" exactly on answer (SWELL + rays); SPARKLE on both: pills turn mint, linked to "!"
    { at: 0, native: true, el: (t) => <Ask12 t={t} b={[R("better", "ask"), c("answer"), c("both")]} /> },
    // edge/luck · six sense glyphs, mint arc on "edge"; the lucky fan on luck; gold line on "lucky"
    { at: c("edge"), native: true, el: (t) => <Edge12 t={t} b={[R("sense", "edge"), R("edge", "edge"), c("luck") - c("edge"), R("lucky", "edge", "luck")]} /> },
    // order/ref/cal/six/two · pipeline; "order = design"; GAVEL on ref; METAL lock on cal; nodes 2–7 light from six to "hunt"; SEAL arcs on two; "keep it honest"
    { at: c(O), native: true, el: (t) => <Pipe12 t={t} b={[R("order", O), R("design", O), c("ref") - c(O), R("referee", O, "ref"), c("cal") - c(O), R("calendar", O, "cal"),
      c("six") - c(O), R("hunt", O, "six"), c("two") - c(O), R("honest", O, "two")]} /> },
    // crown/v1/champ/box/until · SPARKLE crown; swarm + 37,000,000 on "million"; "#1 of 37,000,000" on "champion"; METAL: crown into LockBox on box; "locked"; ROLL: empty slots on until
    { at: c(CR), native: true, el: (t) => <Crown12 t={t} b={[R("crown", CR), c("v1") - c(CR), R("million", CR, "v1"), c("champ") - c(CR), R("champion", CR, "champ"),
      c("box") - c(CR), R("locked", CR, "box"), c("until") - c(CR), R("forward", CR, "until")]} /> },
    // joke/joke2 · promotion arrow; coral ✕ "backtest" on "backtest"; "me too" ✕ on "me"
    { at: c("joke"), native: true, el: (t) => <Promo12 t={t} b={[R("promoted", "joke"), R("backtest", "joke"), c("joke2") - c("joke"), R("me", "joke", "joke2")]} /> },
    // rule/stamp/stamp2 · STAMP seal 1 on stamp; VERDICT seal 2 on stamp2; "the tries" on "tries"
    { at: c("rule"), native: true, el: (t) => <Seal12 t={t} b={[c("stamp") - c("rule"), c("stamp2") - c("rule"), R("tries", "rule", "stamp2")]} /> },
    // prom/p1–p4 · Promises4v2, checks on "eight" / "studies" / "referee" / "plug-and-play"
    { at: P, native: true, el: (t) => <Prom12 t={t} win={[c("p1") - P, c("p2") - P, c("p3") - P, c("p4") - P]}
      chk={[pr("eight", "p1"), pr("studies", "p2"), pr("referee", "p3"), pr("plug-and-play", "p4") + 0.2]} b={[pr("good", "p2"), pr("bad", "p2")]} /> },
  ]);
} };
