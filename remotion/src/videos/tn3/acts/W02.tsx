// 02_setup (52.6 s) — who he is (his claims), four skills → one table, the pedigree 1989 · 1992 · 2016 (4–1), net vs readable table,
// "his experiment, his numbers", recreating not rerunning, "?". Event every ~0.7-1 s in the first 45 s, each on a spoken word. No failure imagery.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Sketch } from "../kit";
import { ordered } from "../../bots/figs/10";
import { Meet02, Fifteen02, Skills02, Pedigree02, NetTable02, His02, Mirror02, Why02 } from "../figs/02";

const ID = "02_setup";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W02: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const at = (w: string, base: number, after?: number) => wt(w, after ?? base) - base;
  const A = 0, C2 = c("c"), D = c("d"), I = c("i"), N = c("n"), P = c("p"), Q = c("q"), Rr = c("r");
  const meet = { ignacio: at("ignacio", A), ayago: at("ayago", A), runs: at("runs", A), spanish: at("spanish", A), bot: at("trading-bot", A), channel: at("channel", A) };
  const fif = { fifteen: at("fifteen", C2), years: at("years", C2), trading: at("trading", C2), prof: at("professionally", C2) };
  const sk = { claim: at("claim", D), bot: at("this", D), reads: at("reads", D), learns: at("learns", D), sizes: at("sizes", D), stops: at("stops", D), worse: at("worse", D),
    four: at("four", D, c("h")), skills: at("skills", D, c("h")), one: at("one", D, c("h")), table: at("table", D, c("h")) };
  const ped = { idea: at("idea", I), pedigree: at("pedigree", I), y1: at("eighty-nine", I), chris: at("chris", I), watkins: at("watkins", I), writes: at("writes", I), qlearn: at("q-learning", I),
    cambridge: at("cambridge", I), thesis: at("thesis", I), y2: at("ninety-two", I), wat2: at("watkins", I, c("k")), publish: at("publish", I), conv: at("convergence", I), proof: at("proof", I),
    y3: at("sixteen", I), deepmind: at("deepmind", I), alphago: at("alphago", I), beats: at("beats", I), four: at("four", I, c("l")), games: at("games", I), one: at("one", I, c("l")),
    same: at("same", I, c("m")), family: at("family", I), rl: at("reinforcement", I) };
  const net = { used: at("used", N), deep: at("deep", N), networks: at("networks", N), ths: at("this", N), bot: at("bot", N), plain: at("plain", N), table: at("table", N), read: at("read", N) };
  const his = { here: at("here", P), exp: at("experiment", P), num: at("numbers", P) };
  const mir = { recreating: at("recreating", Q), not: at("not", Q), rerunning: at("rerunning", Q) };
  const why = { why: at("why", Rr), trader: at("trader", Rr), want: at("want", Rr) };
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Meet02 t={t} b={meet} /> },
    { at: C2, native: true, el: (t) => <Fifteen02 t={t} b={fif} /> },
    { at: D, native: true, el: (t) => <Skills02 t={t} b={sk} /> },
    { at: I, native: true, el: (t) => <><Pedigree02 t={t} b={ped} /><Sketch /></> },
    { at: N, native: true, el: (t) => <NetTable02 t={t} b={net} /> },
    { at: P, native: true, el: (t) => <His02 t={t} b={his} /> },
    { at: Q, native: true, el: (t) => <Mirror02 t={t} b={mir} /> },
    { at: Rr, native: true, el: (t) => <Why02 t={t} b={why} /> },
  ]);
} };
