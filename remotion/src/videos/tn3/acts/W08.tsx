// 08_finale — Block 4: the test. Two bots, same idea; classic settings; the sealed result; THE RESULT (his backtest, SRC.res pairs only);
// spoken caveats drawn as chips; the answer (rules grade every cell), open it and read it, black box vs receipt, "?" -> "!" over 100 × 4.
// Numbers: SRC.classic, SRC.test, SRC.res, SRC.table only. Every counter keyed to its spoken WORD (wt).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Svg } from "../../bots/motifs";
import { Ambient } from "../../bots3/figs/03";
import { Blocks4 } from "../story";
import { Lanes08, Classic08, QLane08, Setup08, Result08, Caveats08, Balance08, Q400_08, Rules08, Open08, Receipt08, Bang08 } from "../figs/08";

const ID = "08_finale";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W08: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, cue: string, after?: number) => wt(w, after ?? c(cue)) - c(cue);
  const la = { bots: R("bots", "a"), entry: R("entry", "a"), market: R("market", "a"), period: R("period", "a") };
  const B0 = c("b");
  const cl = { classic: R("classic", "b"), one: R("one", "b", wt("point", B0)), stop: R("stop", "b"), hundred: R("hundred", "b"), target: R("target", "b"), thousand: R("thousand", "b"),
    up: R("up", "b"), five: R("five", "b", wt("up", B0)), fires: R("fires", "b"), cond: R("condition", "b"), tru: R("true", "b") };
  const ql = { sends: R("sends", "d"), idea: R("idea", "d"), ql: R("q-learning", "d"), agent: R("agent", "d"), ign: R("ignacio", "d"), know: R("know", "d"), out: R("out", "d"), honest: R("honest", "d") };
  const se = { hour: R("one-hour", "g"), candles: R("candles", "g"), ten: R("ten", "g"), dollar: R("dollar", "g"), from: R("from", "g"), first: R("first", "g"), jan: R("january", "g"), y25: R("twenty-five", "g") };
  const I = c("i"); const plus = wt("plus", I); const pf = wt("profit", I), dd = wt("drawdown", I), sh = wt("sharpe", I);
  const re = { minus: R("minus", "i"), pc1: R("percent", "i"), ql: R("q-learning", "i"), plus: plus - I, pc2: wt("percent", plus) - I,
    pf: pf - I, pf1: wt("eight", pf) - I, pf2: wt("six", wt("against", pf)) - I,
    dd: dd - I, dd1: wt("three", dd) - I, dd2: wt("seven", wt("against", dd)) - I,
    sh: sh - I, sh2: wt("one", sh) - I, flags: R("flags", "i"), susp: R("suspicious", "i") };
  const ca = { cav: R("caveats", "n"), plat: R("platform", "n"), pair: R("pair", "n"), period: R("period", "n"), run: R("run", "n"), spread: R("spread", "n"), comm: R("commission", "n"), slip: R("slippage", "n") };
  const ba = { demo: R("demonstration", "p"), not: R("not", "p"), proof: R("proof", "p"), words: R("words", "p"), adv: R("advantage", "p"), guar: R("guarantee", "p") };
  const qq = { table: R("table", "q"), four: R("four", "q"), hundred: R("hundred", "q"), numbers: R("numbers", "q"), learn: R("learn", "q") };
  const ru = { cell: R("cell", "r2"), graded: R("graded", "r2"), rules: R("rules", "r2"), human: R("human", "r2"), good: R("good", "r2"), risk: R("risk", "r2"), stop: R("stop", "r2"),
    exp: R("experience", "r2"), fills: R("fills", "r2"), cells2: R("cells", "r2", wt("fills", c("r2"))), honest: R("honest", "r2") };
  const op = { open: R("open", "t"), read: R("read", "t") };
  const rc = { box: R("box", "u"), promise: R("promise", "u"), table: R("table", "u"), receipt: R("receipt", "u") };
  const bg = { hundred: R("hundred", "v"), rows: R("rows", "v"), four: R("four", "v"), cols: R("columns", "v"), not: R("not", "v"), magic: R("magic", "v") };
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <><Svg><Ambient t={t} seed={79} /></Svg><Blocks4 t={t} step={4} /></> },
    { at: c("a"), native: true, el: (t) => <Lanes08 t={t} b={la} /> },
    { at: c("b"), native: true, el: (t) => <Classic08 t={t} b={cl} /> },
    { at: c("d"), native: true, el: (t) => <QLane08 t={t} b={ql} /> },
    { at: c("g"), native: true, el: (t) => <Setup08 t={t} b={se} /> },
    { at: c("i"), native: true, el: (t) => <Result08 t={t} b={re} /> },
    { at: c("n"), native: true, el: (t) => <Caveats08 t={t} b={ca} /> },
    { at: c("p"), native: true, el: (t) => <Balance08 t={t} b={ba} /> },
    { at: c("q"), native: true, el: (t) => <Q400_08 t={t} b={qq} /> },
    { at: c("r2"), native: true, el: (t) => <Rules08 t={t} b={ru} /> },
    { at: c("t"), native: true, el: (t) => <Open08 t={t} b={op} /> },
    { at: c("u"), native: true, el: (t) => <Receipt08 t={t} b={rc} /> },
    { at: c("v"), native: true, el: (t) => <Bang08 t={t} b={bg} /> },
  ]);
} };
