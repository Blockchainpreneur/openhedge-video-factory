import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { QMark, Roadmap5 } from "../story";
import { PersonHero } from "../../gpt2/media";
import { Verdict81, Coin53, Typical03, Dollar3, Holm152, Famous4, DeathCross08, CrossVsDie, TrialsFan, DieRoll, Flatline, Split152 } from "../figs/07";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["07_verdict"].words;
// 07_verdict — cues: q3 res pct coin typ three holm corr zero fam b200 dc lose macd st band lopez die dead but split.
// Hard hits (SFX): coin (coin flips in on the cue), zero (shock + "0" on the cue), die (die slams in on the cue).
const ID = "07_verdict";
export const E07: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const survives = wt("survives", 0), f152 = wt("fifty-two", c("res")), rnd = wt("random", c("res"));
  const pctW = wt("percent", c("pct")), steps = wt("steps", c("coin"));
  const plus = wt("plus", c("typ")), three03 = wt("three", plus), ten = wt("ten-thousand", c("three"));
  const n152 = wt("fifty-two", c("holm")), great = wt("great", c("holm")), holmW = wt("holm", c("corr"));
  const fam = c("fam"), b200 = c("b200"), two02 = wt("two.", wt("point", b200)), dcAt = wt("death", c("dc")) + 0.25, eight = wt("eight", c("dc"));
  const macd = c("macd"), zz = wt("zero", wt("zero", wt("point", macd)) + 0.1), st = c("st"), three3 = wt("three", st), band = c("band");
  const disc = wt("backtested", c("lopez")), fals = wt("false", disc), counts = wt("counts", disc);
  const die = c("die"), dieW = wt("die", die + 1), dead = c("dead"), death = wt("death", dead), but = c("but"), sorted = wt("sorted", but), split = c("split");
  // famous rows: on / land times in the Famous4 clock (t = 0 at `fam`)
  const on = [b200, c("dc"), macd, st].map((x) => x - fam), land = [two02, eight, zz, three3].map((x) => x - fam);
  return [
    { at: 0, native: true, el: (t) => <Roadmap5 t={t} step={3} /> },
    // res · the 152 bars (grey while "a fair test?" is asked) → 81 mint, counter lands on "fifty-two"; zero line = random timing
    { at: survives, native: true, el: (t) => <Verdict81 t={t} b={[c("res") - survives, f152 - survives, rnd - survives]} /> },
    // pct · 53% ring → coin flips in on `coin` → staircase spiral on "steps"
    { at: c("pct"), native: true, el: (t) => <Coin53 t={t} b={[pctW - c("pct"), c("coin") - c("pct"), steps - c("pct")]} /> },
    // typ · bell around 0, the mean a hair right; +0.03% lands on "three"
    { at: c("typ"), native: true, el: (t) => <Typical03 t={t} b={[plus - c("typ"), three03 - c("typ")]} /> },
    // three · $3 per $10,000 (100 × 100 dot lattice)
    { at: c("three"), native: true, el: (t) => <Dollar3 t={t} b={[ten - c("three")]} /> },
    // holm · 152 sorted p-values → lucky ones glow → Holm staircase → "Holm 1979" → 0 on the `zero` cue (shock)
    { at: c("holm"), native: true, el: (t) => <Holm152 t={t} b={[n152 - c("holm"), great - c("holm"), c("corr") - c("holm"), holmW - c("holm"), c("zero") - c("holm")]} /> },
    // fam · dot-whisker rows vs random timing; −0.2 lands on "two"
    { at: fam, native: true, el: (t) => <Famous4 t={t} on={on} land={land} band={99} /> },
    // dc · the death cross ring, −0.8 lands on "eight"; lose · the die slams in (it loses to a random date)
    { at: dcAt, native: true, el: (t) => <DeathCross08 t={t} b={[eight - dcAt]} /> },
    { at: c("lose"), native: true, el: (t) => <CrossVsDie t={t} /> },
    // macd/st/band · back to the rows (same clock): 0.00, +0.3, every band glows "inside the noise"
    { at: macd, native: true, el: (t) => <Famous4 t={t + (macd - fam)} on={on} land={land} band={band - fam} /> },
    // lopez · López de Prado → the trial fan (√n band, the best one is a "discovery", false out of sample, N = ?)
    { at: c("lopez"), native: true, el: (t) => <PersonHero slug="marcos-lopez-de-prado" name="Marcos López de Prado" role="false discoveries" t={t} /> },
    { at: disc, native: true, el: (t) => <TrialsFan t={t} b={[wt("discoveries", disc) - disc, fals - disc, counts - disc]} /> },
    // die · slams in on the cue, rolls along the timeline, lands on "die" and drops a sell tick
    { at: die, native: true, el: (t) => <DieRoll t={t} b={[dieW - die]} /> },
    // dead · flatline on "death"
    { at: dead, native: true, el: (t) => <Flatline t={t} b={[death - dead]} /> },
    // but/split · 152 dots sort, then split in two on `split`; the "?" closes the act
    { at: but, native: true, el: (t) => <><Split152 t={t} b={[sorted - but, split - but]} /><QMark t={t} at={split - but + 1.2} x={960} y={190} size={150} /></> },
  ];
} };
