// 05_regimes — Block three: the techniques; technique one = regimes → state encoding (81.7 s). Blocks4 step 3; same signal in three markets; 10 regimes ring;
// 5 sensors; ADX 20 / 25; his confession (nowhere, worse); continuous vs steps; trend+volatility+momentum → one number 0…99 → state 37 = row 37; formula NOT shown; "?".
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Sketch } from "../kit";
import { ordered } from "../../bots/figs/10";
import { Chip05, First05, Same05, Ring05, Sensors05, Adx05, Conf05, Cont05, Enc05, Slot05, Hook05 } from "../figs/05";

const ID = "05_regimes";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W05: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (at: number, o: Record<string, number>) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v - at]));
  const F1 = wt("first", 0), A = c("a"), E = c("e"), J0 = wt("phase", c("i")) + 0.4, K = c("k"), L = c("l"), P = c("p"), Q = c("q"), T = c("t"), U = c("u");
  const fi = rel(F1, { trap: wt("trap", F1) });
  const sa = rel(A, { same: wt("same", A), every: wt("every", A), market: wt("market", A), x: wt("x", c("b")), y: wt("y", c("b")), appear: wt("appear", c("b")), disciplined: wt("disciplined", c("b")),
    even: wt("even", c("c")), kills: wt("kills", c("c")), strategy: wt("strategy", c("c")), and: wt("and", c("d")), wrong: wt("wrong", c("d")) });
  const vol2 = wt("volatile", c("h"));
  const ri = rel(E, { sort: wt("sort", E), ten: wt("ten", E), regimes: wt("regimes", E),
    n0: wt("calm", c("f")), n1: wt("normal", c("f")), n2: wt("volatile", c("f")), n3: wt("same", c("g")), n4: wt("same", c("g")) + 0.3, n5: wt("three", c("g")),
    n6: wt("quiet", c("h")), n7: vol2, n8: wt("chaos", c("i")), n9: wt("transition", c("i")) });
  const se = rel(J0, { five: wt("five", c("j")), sensors: wt("sensors", c("j")), moving: wt("moving", c("j")), direction: wt("direction", c("j")), adx: wt("adx", c("j")), strength: wt("strength", c("j")),
    atr: wt("atr", c("j")), volatility: wt("volatility", c("j")), rsi: wt("rsi", c("j")), momentum: wt("momentum", c("j")), bollinger: wt("bollinger", c("j")), bands: wt("bands", c("j")) });
  const tw = wt("twenty", K);
  const ad = rel(K, { twenty: tw, sideways: wt("sideways", K), twentyfive: wt("twenty-five", tw + 0.1), strong: wt("strong", K) });
  const cf = rel(L, { confession: wt("confession", L), applied: wt("applied", c("m")), years: wt("years", c("m")), nowhere: wt("nowhere", c("n")), worse: wt("worse", c("o")) });
  const co = rel(P, { continuous: wt("continuous", P), ai: wt("ai", P), manageable: wt("manageable", P) });
  const en = rel(Q, { fix: wt("fix", Q), squeeze: wt("squeeze", Q), trend: wt("trend", Q), volatility: wt("volatility", Q), momentum: wt("momentum", Q), one: wt("one", Q), number: wt("number", Q),
    zero: wt("zero", Q), ninetynine: wt("ninety-nine", Q), state: wt("state", c("r2")), thirtyseven: wt("thirty-seven", c("r2")), row: wt("row", c("r2")), encoding: wt("encoding", c("s")) });
  const sl = rel(T, { show: wt("show", T), formula: wt("formula", T), invent: wt("invent", T) });
  const hk = rel(U, { counts: wt("counts", U), good: wt("good", U) });
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Chip05 t={t} /> },
    // "First, the trap" · tracker (technique one)
    { at: F1, native: true, el: (t) => <First05 t={t} b={fi} /> },
    // a-d · the same signal in calm trend / range / chaos; disciplined → and wrong
    { at: A, native: true, el: (t) => <><Same05 t={t} b={sa} /><Sketch /></> },
    // e-i · ten regimes light on the spoken words
    { at: E, native: true, el: (t) => <><Ring05 t={t} b={ri} /><Sketch /></> },
    // j · five sensors (starts just before "five" so the counter lands on the word)
    { at: J0, native: true, el: (t) => <><Sensors05 t={t} b={se} /><Sketch /></> },
    // k · ADX 20 / 25
    { at: K, native: true, el: (t) => <><Adx05 t={t} b={ad} /><Sketch /></> },
    // l-o · his confession
    { at: L, native: true, el: (t) => <><Conf05 t={t} b={cf} /><Sketch /></> },
    // p · continuous vs manageable states
    { at: P, native: true, el: (t) => <><Cont05 t={t} b={co} /><Sketch /></> },
    // q-s · state encoding → 37 (held through s)
    { at: Q, native: true, el: (t) => <Enc05 t={t} b={en} /> },
    // t · formula not shown (empty slot)
    { at: T, native: true, el: (t) => <Slot05 t={t} b={sl} /> },
    // u · what counts as good? + "?"
    { at: U, native: true, el: (t) => <Hook05 t={t} b={hk} /> },
  ]);
} };
