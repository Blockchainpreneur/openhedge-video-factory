import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { QMark } from "../story";
import { ordered, Lives10, Judged10, Picked10, Resume10, Decks10, Callback10, Mono10, Banana10, Together10, Seal10, Prom10 } from "../figs/10";
// 10_finale — cues: answer lives next bad cant champ | paper deck mine crown isnt crowd | warn fam nine moved as1 banana gros fungus wrong tog | rule stamp stamp2 | prom p1–p4.
// SFX hits: answer (riser → the "?" is already drawn at t=0 and turns into "!"), crowd (boom → the crown's ring expands round the whole swarm, inside ONE
// callback spec), stamp (the first seal slams exactly on the cue; second slam on stamp2, same spec).
const ID = "10_finale";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const B10: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = from) => wt(w, c(after)) - c(from);
  const P = c("prom");
  const pr = (w: string, after: string) => wt(w, c(after)) - P;
  const CB = c("crown"), MO = c("warn");
  return ordered(ID, [
    // riser on {answer}: "?" fully drawn at t=0, becomes "!" right away
    { at: 0, native: true, el: (t) => <QMark t={t} at={-0.7} bang={0.2} /> },
    { at: c("lives"), native: true, el: (t) => <Lives10 t={t} b={[R("skill", "lives"), R("population", "lives"), R("not", "lives"), R("champion", "lives")]} /> },
    { at: c("next"), native: true, el: (t) => <Judged10 t={t} b={[R("population", "next"), R("judged", "next"), R("month", "next"), R("nobody", "next"), c("bad") - c("next"), R("survivorship", "next", "cant"), R("flatter", "next", "cant")]} /> },
    { at: c("champ"), native: true, el: (t) => <Picked10 t={t} b={[R("champion", "champ"), R("judged", "champ"), R("data", "champ"), R("picked", "champ")]} /> },
    { at: c("paper"), native: true, el: (t) => <Resume10 t={t} b={[R("best", "paper"), R("rsum", "paper"), R("worst", "paper"), R("year", "paper")]} /> },
    { at: c("deck"), native: true, el: (t) => <Decks10 t={t} b={[R("pitch", "deck"), R("decks", "deck"), R("mine", "deck", "mine")]} /> },
    // CALLBACK in one spec: crown → isnt (lift) → crowd (boom: ring round the whole swarm)
    { at: CB, native: true, el: (t) => <Callback10 t={t} T0={CB} b={[R("number", "crown"), R("thirty-seven", "crown"), c("isnt") - CB, c("crowd") - CB]} /> },
    { at: MO, native: true, el: (t) => <Mono10 t={t} T0={MO} b={[R("warning", "warn"), c("fam") - MO, R("two", "warn", "fam"), R("families", "warn", "fam"), R("nine", "warn", "nine"), R("ten", "warn", "nine"),
      R("same", "warn", "nine"), R("oil", "warn", "moved"), R("nasdaq", "warn", "moved"), wt("one.", c("as1")) - MO]} /> },
    { at: c("banana"), native: true, el: (t) => <Banana10 t={t} b={[R("every", "banana", "gros"), R("one", "banana", "gros"), R("gros", "banana", "gros"), R("fungus", "banana", "fungus"), R("wiped", "banana", "fungus")]} /> },
    { at: c("wrong"), native: true, el: (t) => <Together10 t={t} b={[R("monoculture", "wrong"), R("fail", "wrong"), R("little", "wrong"), R("fails", "wrong", "tog"), R("together", "wrong", "tog")]} /> },
    // stamp SFX on {stamp}: first seal slams exactly on the cue; second on {stamp2}
    { at: c("rule"), native: true, el: (t) => <Seal10 t={t} b={[c("stamp") - c("rule"), R("backtest", "rule", "stamp"), c("stamp2") - c("rule")]} /> },
    { at: P, native: true, el: (t) => <Prom10 t={t} win={[c("p1") - P, c("p2") - P, c("p3") - P, c("p4") - P]}
      chk={[pr("fees", "p1"), pr("luck", "p2"), pr("won", "p3"), pr("plug-and-play", "p4") + 0.3]}
      b={[pr("lost", "p1"), pr("three", "p2"), pr("sixty-eight", "p2"), pr("fifty", "p2"), pr("minus", "p3"), pr("thirty-five", "p3"), pr("won", "p3")]} /> },
  ]);
} };
