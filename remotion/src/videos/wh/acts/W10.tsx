import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { QMark } from "../story";
import { ordered, Why10, NotBest10, Standing10, Bomber10, Never10, Board10, Cycle10, Fair10, Best10, Firm10, Same10, Callback10, Own10, Copy10, Seal10, Fine10, Prom10 } from "../figs/10";
// 10_finale — cues: why lb surv x40 | war holes where never board now | cycle c1 c2 c3 c4 c5 | fair n1 vol bot firm bet cant six same until
//   | answer fam worst own copy | rule stamp stamp2 | fine fund only busy days one | prom p1 p2 p3 p4.
// SFX hits: answer (riser → the "?" already on screen in Same10 becomes "!"), stamp (the seal slams exactly on the cue).
const ID = "10_finale";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W10: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = from) => wt(w, c(after)) - c(from);
  const P = c("prom");
  const pr = (w: string, after: string) => wt(w, c(after)) - P;
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Why10 t={t} b={[wt("why", 0)]} /> },
    { at: c("lb"), native: true, el: (t) => <NotBest10 t={t} b={[R("leaderboard", "lb"), R("best", "lb"), R("traders", "lb")]} /> },
    { at: c("surv"), native: true, el: (t) => <Standing10 t={t} b={[R("still", "surv"), R("standing", "surv"), R("exchange", "surv", "x40"), R("forty", "surv", "x40"), R("leverage", "surv", "x40")]} /> },
    { at: c("war"), native: true, el: (t) => <Bomber10 t={t} b={[R("world", "war"), R("statisticians", "war"), R("armor", "war"), R("bombers", "war"), R("came", "war", "holes"), R("holes", "war", "holes"), R("armor", "war", "where"), R("arent", "war", "where")]} /> },
    { at: c("never"), native: true, el: (t) => <Never10 t={t} b={[R("never", "never"), R("back", "never")]} /> },
    { at: c("board"), native: true, el: (t) => <Board10 t={t} b={[R("leaderboard", "board"), R("came", "board"), c("now") - c("board")]} /> },
    { at: c("cycle"), native: true, el: (t) => <Cycle10 t={t} b={[R("cycle", "cycle"), R("huge", "cycle", "c1"), R("six", "cycle", "c2"), R("top", "cycle", "c3"), R("copiers", "cycle", "c4"),
      R("four", "cycle", "c5"), R("twenty-eight", "cycle", "c5"), R("hundred", "cycle", "c5"), R("zero", "cycle", "c5")]} /> },
    { at: c("fair"), native: true, el: (t) => <Fair10 t={t} b={[R("whales", "fair"), R("real", "fair"), R("winners", "fair")]} /> },
    // +$179.3M lands on "million", $281B on "billion"; both hold > 1 s before the next spec
    { at: c("n1"), native: true, el: (t) => <Best10 t={t} b={[R("best", "n1"), R("up", "n1"), R("million", "n1"), R("two", "n1", "vol"), R("billion", "n1", "vol"), R("volume", "n1", "vol")]} /> },
    { at: c("bot"), native: true, el: (t) => <Firm10 t={t} b={[R("streak", "bot"), R("probably", "bot", "firm"), R("risk", "bot", "firm"), R("making", "bot", "bet"), R("volume", "bot", "bet"), R("one", "bot", "bet"), R("bet", "bot", "bet")]} /> },
    { at: c("cant"), native: true, el: (t) => <Same10 t={t} b={[R("cant", "cant"), R("professional", "cant"), R("next", "cant", "six"), R("zero", "cant", "six"), R("same", "cant", "same"), R("number", "cant", "same"),
      R("rank", "cant", "same"), R("different", "cant", "until"), R("printed", "cant", "until")]} /> },
    // riser on {answer}: the "?" is already there and turns into "!" right away
    { at: c("answer"), native: true, el: (t) => <QMark t={t} at={-0.7} bang={0.1} /> },
    { at: c("fam"), native: true, el: (t) => <Callback10 t={t} b={[R("coindesk", "fam"), R("october", "fam"), R("twenty-five", "fam"), c("worst") - c("fam"), R("worst", "fam", "worst"), R("today", "fam", "worst")]} /> },
    { at: c("own"), native: true, el: (t) => <Own10 t={t} b={[R("so-called", "own"), R("insiders", "own"), R("own", "own"), R("survive", "own"), R("him", "own")]} /> },
    { at: c("copy"), native: true, el: (t) => <Copy10 t={t} b={[R("copy", "copy"), R("survive", "copy"), R("you", "copy")]} /> },
    // stamp SFX on {stamp}: the seal slams exactly on the cue; second strike on {stamp2}
    { at: c("rule"), native: true, el: (t) => <Seal10 t={t} b={[c("stamp") - c("rule"), R("forty-times", "rule", "stamp"), R("skill", "rule", "stamp"), c("stamp2") - c("rule"), R("punished", "rule", "stamp2")]} /> },
    { at: c("fine"), native: true, el: (t) => <Fine10 t={t} b={[R("funding", "fine", "fund"), R("arent", "fine", "fund"), R("only", "fine", "only"), R("twenty-four", "fine", "only"), R("fully", "fine", "only"),
      R("busiest", "fine", "busy"), R("couldnt", "fine", "busy"), R("worse", "fine", "busy"), R("three", "fine", "days"), R("four", "fine", "days"), R("one", "fine", "one"), R("months", "fine", "one")]} /> },
    { at: P, native: true, el: (t) => <Prom10 t={t} win={[c("p1") - P, c("p2") - P, c("p3") - P, c("p4") - P]}
      chk={[pr("thousand", "p1"), pr("months", "p2"), pr("fee", "p3"), pr("plug-and-play", "p4") + 0.3]}
      b={[pr("up", "p1"), pr("million", "p1"), pr("loser", "p1"), pr("forty-four", "p1"), pr("thousand", "p1"), pr("fifth", "p2"), pr("four", "p2"), pr("tenth", "p3"), pr("plug-and-play", "p4")]} /> },
  ]);
} };
