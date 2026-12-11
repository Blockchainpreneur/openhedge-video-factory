// 06_costs — Upgrade 4: a fitness that pays its bills (dur 65.0 s). SFX: r transition, m32 drop_bass, m41 pill_down, fees2 coin, v2, stress metal,
// band snap, nmv paper, turn pill_up, twist riser (ends on the cue), nw paper, noex crash, stable ding, hook2 riser (ends on the cue).
// v1 numbers from SRC (reused v1 histogram); v2 = schematic only (fitness ring/pills, hysteresis band); study numbers on PaperCards.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder06, Gen06, Fitness06, Band06, NMV06, NW06, Stable06 } from "../figs/06";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["06_costs"].words;
const ID = "06_costs";
export const V06: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: number) => wt(w, after ?? c(from)) - c(from);
  const d = (a: string, b: string) => c(a) - c(b);
  const lad = [R("fitness", "r"), R("pays", "r"), R("bills", "r")];
  const G = "g0"; const gen = [R("random", G), d("m32", G), R("twenty-seven", G, c("m32")), d("pre", G), d("m41", G), R("forty-one", G, c("m41")), R("barely", G, c("fees")), d("fees2", G), R("fees", G, c("fees2"))];
  const V = "v2"; const fit = [R("two", V), R("ranks", V), R("risk-adjusted", V), R("profit", V), R("after", V), R("costs", V), d("pen", V), R("drawdowns", V, c("pen")), R("turnover", V, c("pen")),
    d("stress", V), R("re-runs", V, c("stress")), R("everything", V, c("stress")), R("higher", V, c("stress")), R("costs", V, c("stress"))];
  const B = "band"; const band = [R("buy-hold", B), R("band", B), R("enter", B), R("strict", B), R("signal", B), R("exit", B), R("looser", B), R("one", B, wt("looser", c(B)))];
  const N = "nmv"; const nmv = [R("velikov", N), R("single", N), R("most", N), R("effective", N), R("simple", N), R("cost", N), d("turn", N), R("us", N, c("turn")), R("anomalies", N, c("turn")),
    R("most", N, c("turn")), R("under", N, c("turn")), R("fifty", N, c("turn")), R("monthly", N, c("turn")), R("turnover", N, c("turn")), R("kept", N, c("turn")), R("significant", N, c("turn")),
    R("after", N, c("turn")), d("few", N), R("above", N, c("few")), R("did", N, c("few"))];
  const T = "twist"; const nw = [R("study", T), R("closest", T), R("my", T), R("bots", T), d("nw", T), R("evolved", T, c("nw")), R("intraday", T, c("nw")), R("currency", T, c("nw")), R("rules", T, c("nw")),
    d("real", T), R("realistic", T, c("real")), R("costs", T, c("real")), R("hours", T, c("real")), d("noex", T), R("evidence", T, c("noex")), R("excess", T, c("noex")), R("returns", T, c("noex")),
    d("but", T), R("found", T, c("but")), R("quote", T, c("but"))];
  const S = "stable"; const st = [R("stable", S), R("patterns", S), d("hook", S), R("patterns", S, c("hook")), R("no", S, c("hook")), R("profit", S, c("hook")), d("hook2", S), R("take", S, c("hook2")), R("pattern", S, c("hook2")), R("paid", S, c("hook2"))];
  return [
    // r · TRANSITION: Ladder8 step 4 "A fitness that pays its bills"; fee coins orbit ring 4 on "pays"
    { at: 0, native: true, el: (t) => <Ladder06 t={t} b={lad} /> },
    // g0 → fees2 · v1 histogram: DROP_BASS −$32,227 lands on "twenty-seven"; PILL_DOWN −$41 before costs on "forty-one"; $0 line on "barely"; COIN fees ring on "fees"
    { at: c(G), native: true, el: (t) => <Gen06 t={t} b={gen} /> },
    // v2/pen/stress · fitness ring arcs + formula pills light term by term; ring spins on "re-runs"; METAL: coral clamp on "higher costs"
    { at: c(V), native: true, el: (t) => <Fitness06 t={t} b={fit} /> },
    // band · SNAP: enter (strict) / exit (looser, slides away on "looser") lines; sideways price draws, entry/exit rings, holding strip
    { at: c(B), native: true, el: (t) => <Band06 t={t} b={band} /> },
    // nmv/turn/few · PAPER: Novy-Marx · Velikov 2016 card, "most effective"; PILL_UP: "< 50%" on "fifty"; dots under the line light mint on "kept"; few above
    { at: c(N), native: true, el: (t) => <NMV06 t={t} b={nmv} /> },
    // twist/nw/real/noex/but · RISER ends on "twist"; my v1 swarm → closest card (gold edge); helix + 24-h clock; CRASH "no excess returns" (coral)
    { at: c(T), native: true, el: (t) => <NW06 t={t} b={nw} /> },
    // stable/hook/hook2 · DING: “remarkably stable patterns” + rose lattice; empty wallet "no profit"; RISER ends on hook2 → "?"
    { at: c(S), native: true, el: (t) => <Stable06 t={t} b={st} /> },
  ];
} };
