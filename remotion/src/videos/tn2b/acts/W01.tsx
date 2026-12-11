// 01_cold — open on the PERSON (16.6 s): photo + name inside the first second, then an event on (almost) every spoken word.
// One continuous spec (figs/01 Cold01) so the photo badge travels to the corner instead of popping between specs.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Cold01 } from "../figs/01";

const ID = "01_cold";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W01: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const b = {
    is: wt("is", 0.1), patrick: wt("patrick", 0), nill: wt("nill", 0),
    book: c("book"), life: wt("life", c("book")), bound: wt("bound", c("book")), books: wt("books", c("book")),
    town: c("town"), family: wt("family", c("town")), business: wt("business", c("town")), small: wt("small", c("town")),
    townw: wt("town", wt("small", c("town"))), germany: wt("germany", c("town")), sixteen: wt("sixteen", c("town")), hours: wt("hours", c("town")), day: wt("day", wt("hours", c("town"))),
    sold: wt("sold", c("sold")), all: wt("all", wt("sold", c("sold"))), become: wt("become", c("sold")), trader: wt("trader", c("sold")),
    parentsCue: c("parents"), parents: wt("parents", c("parents")), said: wt("said", c("parents")), going: wt("going", c("parents")), casino: wt("casino", c("parents")),
    friends: wt("friends", c("friends")), called: wt("called", c("friends")), gambling: wt("gambling", c("friends")),
  };
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Cold01 t={t} b={b} /> },
  ]);
} };
