// 04_diverse — Upgrade 2: a wider gene pool (dur 65.1 s). SFX: r transition, mono drone, ndq pill_down, fam roll, end whoosh, me swell, mc paper,
// grid laser, cell, div ding, but tapestop, none, hook2 riser (ends on the cue). v2 = schematic only (map lattice, maze); study numbers on PaperCards.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder04, Mono04, Fam04, Reunion04, Swap04, Grid04, Novelty04, NoEv04, Cost04, Hook04 } from "../figs/04";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["04_diverse"].words;
const ID = "04_diverse";
export const V04: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  /** word time relative to cue `from` (search starts at `after`, default the cue itself) */
  const R = (w: string, from: string, after?: number) => wt(w, after ?? c(from)) - c(from);
  const d = (a: string, b: string) => c(a) - c(b);
  const lad = [R("wider", "r"), R("gene", "r")];
  const M = "mono"; const mono = [R("december", M), R("twenty-five", M), R("eighty-eight", M), R("bots", M), R("same", M), d("ndq", M), R("nasdaq", M, c("ndq"))];
  const F = "fam"; const fam = [R("five", F), R("families", F), R("left", F), d("tree", F), R("million", F, c("tree")), R("founders", F, c("tree")), d("end", F), R("forty-two", F, c("end"))];
  const J = "joke"; const reu = [R("not", J), R("population", J), R("family", J, c("joke2")), R("reunion", J, c("joke2")), R("one", J, c("joke2")), R("opinion", J, c("joke2"))];
  const E = "me"; const swap = [R("two", E), R("knockout", E), R("map-elites", E), d("mc", E), R("fifteen", E, c("mc"))];
  const G = "grid"; const grid = [R("map", G), R("market", G), R("direction", G), R("holding", G), R("how", G), d("cell", G), R("cell", G, c("cell")), R("best", G, c("cell")), R("bot", G, c("cell")),
    d("div", G), R("diversity", G, c("div")), R("high-performing", G, c("div")), R("qualitatively", G, c("div")), R("different", G, c("div")), R("solutions", G, c("div"))];
  const L = "ls"; const nov = [R("stanley", L), R("further", L), R("mazes", L, c("maze")), R("walking", L, c("maze")), R("robots", L, c("maze")), R("novelty", L, c("maze")), R("beat", L, c("maze")), R("goal", L, c("maze"))];
  const B = "but"; const noev = [R("evidence", B), R("say", B), d("robots", B), R("arent", B, c("robots")), R("markets", B, c("robots")), d("none", B), R("peer-reviewed", B, c("none")), R("study", B, c("none")), R("lifts", B, c("none")), R("returns", B, c("none"))];
  const K = "cost"; const cost = [R("trend", K), R("diversity", K), R("cost", K)];
  const H = "hook"; const hook = [R("options", H), d("hook2", H), R("real", H, c("hook2"))];
  return [
    // r · TRANSITION: Ladder8 step 2 "A wider gene pool"; ring 2 pulses on "wider", a diverse pool of coloured dots sprouts on "gene pool"
    { at: 0, native: true, el: (t) => <Ladder04 t={t} b={lad} /> },
    // mono/ndq · DRONE: v1 swarm turns one colour, 88.1% counter lands on "eighty-eight"; "Dec 2025"; arrows align on "same bet"; PILL_DOWN "long Nasdaq" + logo
    { at: c(M), native: true, el: (t) => <Mono04 t={t} b={mono} /> },
    // fam/tree/end · ROLL "2,105" families lands on "five"; run-1 fan: 1,000,000 founders on "million"; WHOOSH collapse to 1,842 on "forty-two"
    { at: c(F), native: true, el: (t) => <Fam04 t={t} b={fam} /> },
    // joke/joke2 · "population" struck; dots collapse into one speech ring; "family reunion"; "1 opinion"
    { at: c(J), native: true, el: (t) => <Reunion04 t={t} b={reu} /> },
    // me/mc · SWELL: knockout bracket struck coral; MAP-Elites lattice blooms; PAPER: Mouret · Clune 2015 card
    { at: c(E), native: true, el: (t) => <Swap04 t={t} b={swap} /> },
    // grid/cell/div · LASER: lattice draws, 4 sides label on their words; CELL: elites fill staggered, gold rings on "best"; DING: quote card
    { at: c(G), native: true, el: (t) => <Grid04 t={t} b={grid} /> },
    // ls/maze · Lehman · Stanley 2011 card; circular maze; novelty path reaches centre on "beat"; greedy goal path hits a wall on "goal"
    { at: c(L), native: true, el: (t) => <Novelty04 t={t} b={nov} /> },
    // but/robots/none · TAPESTOP (motion slows); mazes ≠ markets; coral empty card "no peer-reviewed trading study"
    { at: c(B), native: true, el: (t) => <NoEv04 t={t} b={noev} /> },
    // cost · trend-year arrow field (pill dimmed); off-trend elites ringed coral "may cost"
    { at: c(K), native: true, el: (t) => <Cost04 t={t} b={cost} /> },
    // hook/hook2 · options pop; RISER ends on hook2 → "?"; small "?" blink in every cell on "real"
    { at: c(H), native: true, el: (t) => <Hook04 t={t} b={hook} /> },
  ];
} };
