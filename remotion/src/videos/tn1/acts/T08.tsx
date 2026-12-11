// 08_finale (72.5 s) — the grand finale: the math on the legend, the disputed numbers, Schwager, Time, UNVERIFIED vs ARITHMETIC, the nine-small-stubs-one-winner callback, the four promises as checks, the last line.
// Figures take ACT-local time T (el: t => <Fig T={t + at} />). All beats come from cues.json cues/words.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ans08, Ratio08, Stake08, Sch08, Time08, Leg08, Edge08, Seals08, Call08, Prom08, End08 } from "../figs/08";

const ID = "08_finale";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const T08: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const w = (word: string, cue: string) => wt(word, c(cue));
  const ans = { math: w("math", "ans"), legend: w("legend", "ans") };
  const ratio = { t0: c("ratio"), three: w("three", "ratio"), mil: w("million", "ratio"), two: w("two", "ratio"), times: w("times", "ratio"), yrs: c("yrs"), nine: w("nine", "yrs"), per: c("per"),
    nin: w("nine", "per"), every: w("every", "per"), est: c("est"), req: w("requirement", "est"), notr: w("not", "est") };
  const stake = { t0: c("stake"), s1600: w("sixteen", "stake"), s400: w("four", "stake"), sev: w("several", "stake"), dollars: w("dollars", "stake"), end: c("end"), e200: w("two", "end"), e350: w("three", "end") };
  const wasnt = w("wasnt", "sch"); const much = wt("much", wasnt); const of = wt("of", much); const miracle = w("miracle", "sch");
  const sch = { t0: c("sch"), interviewed: w("interviewed", "sch"), top: w("top", "sch"), said: w("said", "sch"), wasnt, as: wt("as", wasnt + 0.05), much, of, a: wt("a", of + 0.05), miracle, pop: wt("as", miracle + 0.05) };
  const time = { t0: c("time"), rough: w("rough", "time"), time: w("time", "time"), est: w("estimated", "time"), two: w("two", "time"), funds: w("funds", "time"), lost: w("lost", "time"), fifty: w("fifty", "time"), mil: w("million", "time"), y1988: w("1988", "time") };
  const arith = w("arithmetic", "leg");
  const leg = { t0: c("leg"), fortune: w("fortune", "leg"), unv: w("unverified", "leg"), arith, chk: wt("is", arith + 0.05) };
  const edge = { t0: c("edge"), arith: w("arithmetic", "edge"), small: w("small", "edge"), fixed: w("fixed", "edge"), trends: w("trends", "edge"), cut: w("cut", "edge") };
  const seals = { r1: c("rule1"), r2: c("rule2") };
  const call = { t0: c("call"), losses: w("losses", "call"), one: w("one", "call"), win: w("win", "call"), lose: w("lose", "call") };
  const prom = { p1: c("p1"), p2: c("p2"), p3: c("p3"), p4: c("p4") };
  const end2 = { t0: c("end2"), small: w("small", "end2"), price: w("price", "end2"), one: w("one", "end2"), trend: w("trend", "end2"), pay: w("paycheck", "end2") };
  const S = (at: number, F: (t: number) => React.ReactNode) => ({ at, native: true as const, el: (t: number) => F(t + at) });
  return [
    // ans · "?" → "!" bang on "math", pills do the math / the legend
    S(0, (T) => <Ans08 T={T} b={ans} />),
    // ratio..est · $1,600 → $350M (LEGEND tag) · × 218,750 (DESK) · 9-year ring · nine identical ×3.92 steps · "a requirement, not a result"
    S(ratio.t0, (T) => <Ratio08 T={T} b={ratio} />),
    // stake/end · fan of three starts + two ends, "sources disagree", LEGEND tag
    S(stake.t0, (T) => <Stake08 T={T} b={stake} />),
    // sch · Jack Schwager monogram + the quote, the star dims on "miracle"
    S(sch.t0, (T) => <Sch08 T={T} b={sch} />),
    // time · "Time · 1988", two public funds, ≈ $50M lost
    S(time.t0, (T) => <Time08 T={T} b={time} />),
    // leg · UNVERIFIED stamp on the fortune, ARITHMETIC check on the desk math
    S(leg.t0, (T) => <Leg08 T={T} b={leg} />),
    // edge · NineOne callback: nine small fixed losses, one trend (source's example)
    S(edge.t0, (T) => <Edge08 T={T} b={edge} />),
    // rule1/rule2 · seals "stop = strategy" and "size = survival"
    S(seals.r1, (T) => <Seals08 T={T} b={seals} />),
    // call · NineOne pulse: nine losses, one win, you lose small
    S(call.t0, (T) => <Call08 T={T} b={call} />),
    // p1..p4 · Promises4 with checks
    S(prom.p1, (T) => <Prom08 T={T} b={prom} />),
    // end2 · nine small losses = price, one trend = paycheck, "?" → "!"
    S(end2.t0, (T) => <End08 T={T} b={end2} />),
  ];
} };
