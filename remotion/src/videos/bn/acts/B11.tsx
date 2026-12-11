import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered, DennisRing, Taught, StopIgnored, Human, Back684 } from "../figs/11";
// 11_dennis — cues: lost stop y90 admit y2000 taught human back k684 where.  SFX hit: lost (crash).
// Facts hedged: "reportedly" stays under ≈ −$50M; the 1990 settlement is "> $2.5M" and "no admission" (never "guilty"); 2000 = his later fund closed.
const ID = "11_dennis";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const B11: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = from) => wt(w, c(after)) - c(from);
  const had = wt("had", c("taught"));
  const b = { rep: R("reportedly", "lost"), lost: R("lost", "lost"), fifty: R("fifty", "lost"), y87: R("eighty-seven", "lost"), stop: c("stop"), managing: R("managing", "lost", "stop"), money: R("money", "lost", "stop"),
    y90: c("y90"), two: R("two", "lost", "y90"), settle: R("settle", "lost", "y90"), complaints: R("complaints", "lost", "y90"), followed: R("followed", "lost", "y90"),
    admit: c("admit"), y2000: c("y2000"), closed: R("closed", "lost", "y2000"), losses: R("losses", "lost", "y2000") };
  return ordered(ID, [
    // crash SFX on {lost}: the coral 1987–88 arc lights on "lost"
    { at: 0, native: true, el: (t) => <DennisRing t={t} b={b} /> },
    { at: c("taught"), native: true, el: (t) => <Taught t={t} b={[R("proved", "taught"), R("taught", "taught")]} /> },
    { at: had, native: true, el: (t) => <StopIgnored t={t} b={[wt("following", had) - had, wt("system", had) - had]} /> },
    { at: c("human"), native: true, el: (t) => <Human t={t} b={[R("sentence", "human")]} /> },
    // one spec for back → k684 → where: the counter lands on "eighty-four", then the "?" takes the centre (where 12_finale's "!" appears)
    { at: c("back"), native: true, el: (t) => <Back684 t={t} b={[R("question", "back"), R("hundred", "back", "k684"), R("became", "back", "k684"), c("where") - c("back")]} /> },
  ]);
} };
