import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Board } from "../story";
import { ordered, range } from "../figs/08";
import { BoardMark09, Exp09, Pnl09, Lawyer09, Bars09, Ladder09, Who09, MM09, Stop09, Answer09, Guess09, Reshape09, Seal09, Other09, Prom09 } from "../figs/09";
// 09_finale — cues: both ten sold bought move still one | seller buyer together joke | avg moved off edge | zoom mid bid ask half before who mm |
// cruel midp real | answer where paid booth guessb reshape risk | stamp rule1 stamp2 pay2 | prom p1–p4 next.
// SFX hits: together (boom → both results merge into the hero −$212,554, shock rings, both sides coral + draining), ask (cash → the coral toll band sweeps
// open and coins spill, inside Ladder09), answer (riser → the "?" is drawn at t=0, rings contract, it bangs into "!" on "answer"; same spec becomes the
// TollGate on "paid"), stamp (the seal slams exactly on the cue).
const ID = "09_finale";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const O09: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const r = (at: number, w: string, after: string | number) => wt(w, typeof after === "number" ? after : c(after)) - at;
  const T = { ten: c("ten"), se: c("seller"), jk: c("joke"), av: c("avg"), zm: c("zoom"), who: c("who"), mm: c("mm"), cr: c("cruel"), an: c("answer"), gu: c("guessb"), rs: c("reshape"), st: c("stamp"), s2: c("stamp2"), P: c("prom") };
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Board t={t} show={range(0, 13)}><BoardMark09 t={t} b={[r(0, "board", 0)]} /></Board> },
    { at: T.ten, native: true, el: (t) => <Exp09 t={t} b={[r(T.ten, "years", "ten"), r(T.ten, "ten", wt("years", T.ten)), r(T.ten, "sold", "sold"), r(T.ten, "same", "bought"), r(T.ten, "bought", "bought"),
      r(T.ten, "bets", "move"), r(T.ten, "bets", "still"), r(T.ten, "one", wt("day", c("one")))]} /> },
    { at: T.se, native: true, el: (t) => <Pnl09 t={t} b={[r(T.se, "sixty-four", "seller"), r(T.se, "twenty-seven", "seller"), r(T.se, "one", "buyer"), r(T.se, "twenty-seven", "buyer"), c("together") - T.se]} /> },
    { at: T.jk, native: true, el: (t) => <Lawyer09 t={t} b={[r(T.jk, "lose", "joke"), r(T.jk, "lawyer", "joke")]} /> },
    { at: T.av, native: true, el: (t) => <Bars09 t={t} b={[r(T.av, "twenty-three", "avg"), r(T.av, "eight", "avg"), r(T.av, "twenty-two", "moved"), r(T.av, "seven", "moved"), r(T.av, "one", "off"),
      r(T.av, "zero", "edge"), r(T.av, "two", "edge"), c("off") - T.av]} /> },
    { at: T.zm, native: true, el: (t) => <Ladder09 t={t} b={[r(T.zm, "price", "zoom"), r(T.zm, "twenty-three", "mid"), r(T.zm, "seller", "bid"), r(T.zm, "bid", "bid"), r(T.zm, "twenty-two", "bid"),
      c("ask") - T.zm, r(T.zm, "buyer", "ask"), r(T.zm, "twenty-three", "ask"), r(T.zm, "half", "half"), r(T.zm, "gone", "half"), c("before") - T.zm, r(T.zm, "moves", "before")]} /> },
    { at: T.who, native: true, el: (t) => <Who09 t={t} b={[r(T.who, "market", "who"), r(T.who, "exchange", "who"), r(T.who, "broker", "who")]} /> },
    { at: T.mm, native: true, el: (t) => <MM09 t={t} b={[r(T.mm, "industry", "mm"), r(T.mm, "firms", "mm"), r(T.mm, "optiver", "mm"), r(T.mm, "jane", "mm")]} /> },
    { at: T.cr, native: true, el: (t) => <Stop09 t={t} b={[r(T.cr, "cruelest", "cruel"), r(T.cr, "middle", "midp"), r(T.cr, "eight", "midp"), r(T.cr, "eleven", "midp"), r(T.cr, "real", "real"),
      r(T.cr, "every", "real"), r(T.cr, "one", wt("single", c("real")))]} /> },
    { at: T.an, native: true, el: (t) => <Answer09 t={t} b={[r(T.an, "answer", "answer") - 0.15, c("where") - T.an, r(T.an, "two", "where"), r(T.an, "vanish", "where"), r(T.an, "paid", "paid"),
      c("booth") - T.an, r(T.an, "toll", "booth")]} /> },
    { at: T.gu, native: true, el: (t) => <Guess09 t={t} b={[r(T.gu, "guess", "guessb"), r(T.gu, "closer", "guessb"), r(T.gu, "toll", "guessb")]} /> },
    { at: T.rs, native: true, el: (t) => <Reshape09 t={t} b={[r(T.rs, "money", "reshape"), r(T.rs, "themselves", "reshape"), r(T.rs, "reshape", "risk"), r(T.rs, "risk", wt("reshape", c("risk"))), r(T.rs, "already", "risk")]} /> },
    { at: T.st, native: true, el: (t) => <Seal09 t={t} b={[r(T.st, "rule", "stamp"), r(T.st, "before", "rule1"), r(T.st, "doesnt", "rule1")]} /> },
    { at: T.s2, native: true, el: (t) => <Other09 t={t} b={[r(T.s2, "income", "stamp2"), r(T.s2, "ask", "stamp2"), r(T.s2, "whos", "stamp2"), r(T.s2, "hes", "pay2"), r(T.s2, "paying", "pay2")]} /> },
    { at: T.P, native: true, el: (t) => <Prom09 t={t} win={[c("p1") - T.P, c("p2") - T.P, c("p3") - T.P, c("p4") - T.P]}
      chk={[r(T.P, "nothing", "p1"), r(T.P, "trap", "p2"), r(T.P, "money", "p3"), r(T.P, "plug-and-play", "p4") + 0.3]} nx={c("next") - T.P} /> },
  ]);
} };
