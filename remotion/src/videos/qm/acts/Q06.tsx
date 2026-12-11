import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Roadmap5 } from "../story";
import { Paradox } from "../motifs";
import { Filter, Even, NotMillions, Lemon, Sizing, Equity, Script } from "../figs/06";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["06_filter"].words;
// 06_filter — cues: q2 in out most even real notm lemon port q max start end yr ndx match done tell own.
// Hard hits (SFX): end (cash: the curve starts climbing ON the cue), own (riser → Paradox). Holds: 1.01/0.83 and $376,922/18.2/18.8 share one spec each.
const ID = "06_filter";
export const Q06: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const inn = c("in"), even = c("even"), notm = c("notm"), lemon = c("lemon"), port = c("port"), start = c("start"), done = c("done"), own = c("own");
  const r = (w: string, from: number, base: number) => wt(w, from) - base;
  return [
    // q2 · roadmap, step 2 lit
    { at: 0, native: true, el: (t) => <Roadmap5 t={t} step={2} /> },
    // in / out / most · shade on "momentum"; 1.01 lands on "one."; coral outside on "Outside"; 0.83 lands on "three."; losses pulse; "no trend" on "trending"
    { at: inn, native: true, el: (t) => <Filter t={t} b={[r("momentum", inn, inn), r("breakouts", inn, inn), r("one", inn, inn), r("one.", inn, inn), c("out") - inn, r("zero", c("out"), inn), r("three.", c("out"), inn), r("losses", c("most"), inn), r("trending", c("most"), inn)]} /> },
    // even / real · 0.93 → 1.01 lands on "break-even."; check on "real"
    { at: even, native: true, el: (t) => <Even t={t} b={[r("filter", even, even), r("takes", even, even), r("losing", even, even), r("break-even", even, even), r("real", c("real"), even)]} /> },
    // notm · ≠ on "isn't"; monogram + "tens of millions" on "tens"
    { at: notm, native: true, el: (t) => <NotMillions t={t} b={[r("isnt", notm, notm), r("tens", notm, notm)]} /> },
    // lemon · 1.00 on "great"; the lemon slice on "lemonade"; the stand on "stand"
    { at: lemon, native: true, el: (t) => <Lemon t={t} b={[r("great", lemon, lemon), r("lemonade", lemon, lemon), r("stand", lemon, lemon)]} /> },
    // port / q / max · account ring; 0.25% on "quarter"; "risk per trade"; 20% lands on "twenty"; "max in one stock" on "stock"
    { at: port, native: true, el: (t) => <Sizing t={t} b={[r("portfolio", port, port), r("quarter", c("q"), port), r("risk", c("q"), port), r("twenty", c("max"), port), r("stock", c("max"), port)]} /> },
    // start … match · $100,000 on "hundred"; climbs from the end cue (SFX); $376,922 lands on "twenty-two."; 18.2 on "two"; Nasdaq-100 18.8 on "eight."; ≈ on "matching"
    { at: start, native: true, el: (t) => <Equity t={t} b={[r("hundred", start, start), c("end") - start, r("twenty-two", c("end"), start), r("eighteen", c("yr"), start), r("two", c("yr"), start),
      r("nasdaq", c("ndx"), start), r("eighteen", c("ndx"), start), r("eight.", c("ndx"), start), r("matching", c("match"), start), r("index", c("match"), start)]} /> },
    // done / tell · ruled script lines, check on "written"; magnifier on "tell", settles on "do."
    { at: done, native: true, el: (t) => <Script t={t} b={[r("script", done, done), r("written", done, done), r("tell", c("tell"), done), r("do.", c("tell"), done)]} /> },
    // own · RISER → the paradox ($376,922 ? $30,620)
    { at: own, native: true, el: (t) => <Paradox t={t} on={0.6} /> },
  ];
} };
