// 05_history — Upgrade 3: more history (dur 54.5 s). SFX: r transition, six marble roll, one, win, guess heartbeat, mp paper, oos pill_down,
// pub crash, gone glitch, honest ding_low, twist riser (ends on the cue), all slam. v2 = schematic only (dashed past, walking windows, EMPTY report slots).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder05, Six05, Windows05, Guess05, MP05, NWU05, Honest05, All05 } from "../figs/05";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["05_history"].words;
const ID = "05_history";
export const V05: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: number) => wt(w, after ?? c(from)) - c(from);
  const d = (a: string, b: string) => c(a) - c(b);
  const lad = [R("more", "r"), R("history", "r")];
  const S = "six"; const six = [R("six", S), R("years", S), d("cyc", S), R("oil", S, c("cyc")), R("nasdaq", S, c("cyc")), R("gold", S, c("cyc")), d("one", S), R("cycle", S, c("one"))];
  const V = "v2"; const wins = [R("two", V), R("back", V), R("further", V), R("walks", V, c("win")), R("forward", V, c("win")), R("several", V, c("win")), R("separate", V, c("win")), R("windows", V, c("win")), d("each", V), R("reported", V, c("each"))];
  const G = "guess"; const guess = [R("more", G), R("will", G), R("better", G), R("worse", G)];
  const M = "mp"; const mp = [R("pontiff", M), R("tracked", M), R("ninety-seven", M), R("predictors", M), d("oos", M), R("twenty-six", M, c("oos")), R("lower", M, c("oos")), d("pub", M), R("fifty-eight", M, c("pub")), R("lower", M, c("pub"))];
  const N = "nwu"; const nwu = [R("weller", N), R("ulrich", N), R("currency", N), R("rules", N), R("really", N), R("money", N), R("seventies", N), R("eighties", N), d("gone", N), R("early", N, c("gone")), R("nineteen-nineties", N, c("gone")), R("gone", N, c("gone"))];
  const H = "worse"; const hon = [R("worse", H), d("honest", H), R("honest", H, c("honest")), d("joke", H), R("backtest", H, c("joke")), R("doesnt", H, c("joke")), R("care", H, c("joke")), R("feelings", H, c("joke"))];
  const T = "twist"; const all = [R("uncomfortable", T), d("all", T), R("decay", T, c("all")), R("every", T, c("all")), R("study", T, c("all")), R("video", T, c("all")), d("hook", T), R("ones", T, c("hook")), R("like", T, c("hook"))];
  return [
    // r · TRANSITION: Ladder8 step 3 "More history"; year ticks wrap ring 3 on "history"
    { at: 0, native: true, el: (t) => <Ladder05 t={t} b={lad} /> },
    // six/cyc/one · MARBLE ROLL: "6" years · v1 on "six"; covid / oil spike / Nasdaq run / gold glyphs on their words; the line curls into ONE cycle ring on "one"
    { at: c(S), native: true, el: (t) => <Six05 t={t} b={six} /> },
    // v2/win/each · dashed past "before 2020" on "back further"; 4 forward windows walk on "walks forward", spread on "separate"; empty report slots on "each"
    { at: c(V), native: true, el: (t) => <Windows05 t={t} b={wins} /> },
    // guess · HEARTBEAT: pause glyph; "more history"; scale tips "better?" then "worse?"
    { at: c(G), native: true, el: (t) => <Guess05 t={t} b={guess} /> },
    // mp/oos/pub · PAPER: McLean + Pontiff badges, card "97" lands on "ninety-seven"; PILL_DOWN −26% on "twenty-six"; CRASH −58% on "fifty-eight"
    { at: c(M), native: true, el: (t) => <MP05 t={t} b={mp} /> },
    // nwu/gone · Neely · Weller · Ulrich 2009 card; 1970s–80s segment glows mint; early 1990s marker; GLITCH "gone"
    { at: c(N), native: true, el: (t) => <NWU05 t={t} b={nwu} /> },
    // worse/honest/joke · scale tips "worse"; DING_LOW "more honest" + check; heart ring ECG flat-lines on "care"
    { at: c(H), native: true, el: (t) => <Honest05 t={t} b={hon} /> },
    // twist/all/hook · RISER ends on "twist"; SLAM: every study card gets a coral "−" at once; ripple on "every"; gold hearts on "ones I like"; "?"
    { at: c(T), native: true, el: (t) => <All05 t={t} b={all} /> },
  ];
} };
