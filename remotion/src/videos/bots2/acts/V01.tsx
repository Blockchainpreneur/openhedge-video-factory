// 01_cold — the impossible question (30.3 s, the most hectic act: an event every ~0.8 s on a spoken word).
// SFX: q1 slam+counter, q2 whoosh, q3 pill_up, q4 riser, q5 big reveal, q6–q11 punches, q12 paper, q13 crack, o1 transition, o2 paper,
// o3 gavel, o4 plug, loop riser, loop2 ding_low.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Promises4v2 } from "../story";
import { PromiseHit } from "../../gpt7/figs/01";
import { Plug } from "../../exits1/figs/01";
import { Svg, TickRing, W } from "../../bots/motifs";
import { Bloom37, TwoSenses, EightUp, SixSenses, Papers, FoolMe, Liars } from "../figs/01";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["01_cold"].words;
const ID = "01_cold";
const PX = [330, 750, 1170, 1590];
/** idle ring behind the focused promise (keeps ≥3 live elements in the promise beats) */
const Halo: React.FC<{ t: number; i: number }> = ({ t, i }) => <Svg><TickRing x={PX[i]} y={470} r={160} t={t} n={72} major={6} c={W(0.45)} spin={10} /><TickRing x={PX[i]} y={470} r={200} t={t} n={36} major={9} c={W(0.25)} spin={-6} /></Svg>;
export const V01: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string) => wt(w, c(from)) - c(from);
  const q1 = { land: R("million", "q1"), bots: R("bots", "q1") }; // 0.97 1.87
  const q2 = { two: R("two", "q2"), things: R("things", "q2"), price: c("q3") - c("q2"), clock: wt("clock", c("q3")) - c("q2") }; // 0.45 0.67 1.64 2.39
  const q4 = { two: R("two", "q4"), eight: c("q5") - c("q4"), up: wt("upgrades", c("q5")) - c("q4") }; // 0.45 1.16 1.42
  const six = ["q6", "q7", "q8", "q9", "q10", "q11"].map((k) => c(k) - c("q6"));
  const q12 = { real: R("real", "q12"), paper: R("paper", "q12") }; // 0.89 1.19
  const q13 = { nw: R("new", "q13"), fool: R("fool", "q13") }; // 0.53 1.35
  const o1 = R("eight", "o1"), o2 = R("found", "o2"), o3 = R("first", "o3"); // 0.67 0.67 1.27
  const o4 = { run: R("option", "o4"), code: R("code", "o4") }; // 1.12 2.02
  const lp = { smart: R("smarter", "loop"), loop2: c("loop2") - c("loop"), better: wt("better", c("loop2")) - c("loop"), liars: wt("liars", c("loop2")) - c("loop") };
  return [
    // q1 · SLAM: swarm blooms; 37,000,000 counts and lands on "million" (holds to q2, 1.7 s); "trading bots" on "bots"
    { at: 0, native: true, el: (t) => <Bloom37 t={t} bLand={q1.land} bBots={q1.bots} /> },
    // q2/q3 · two dashed rings + "2" on "two"; price ring (mint wiggle) at q3 (pill_up); clock ring on "clock"
    { at: c("q2"), native: true, el: (t) => <TwoSenses t={t} bTwo={q2.two} bThings={q2.things} bPrice={q2.price} bClock={q2.clock} /> },
    // q4/q5 · "v2" slams at q4; 8 rings snap + "8" on "eight" (big reveal at q5); "upgrades" pill
    { at: c("q4"), native: true, el: (t) => <EightUp t={t} bTwo={q4.two} bEight={q4.eight} bUp={q4.up} /> },
    // q6…q11 · PUNCH ×6: Carry, Positioning, Volatility, Fed calendar, Order flow, Crypto — one glyph per word
    { at: c("q6"), native: true, el: (t) => <SixSenses t={t} beats={six} /> },
    // q12 · PAPER: stack slides in; fans out on "real"; "real papers" on "paper"
    { at: c("q12"), native: true, el: (t) => <Papers t={t} bReal={q12.real} bPaper={q12.paper} /> },
    // q13 · CRACK at 0; trial fan thickens on "new sense"; gold line on top on "fool" + "lucky backtest"
    { at: c("q13"), native: true, el: (t) => <FoolMe t={t} bNew={q13.nw} bFool={q13.fool} /> },
    // o1 · four promises land; focus #1 "8 upgrades" + hit on "eight"
    { at: c("o1"), native: true, el: (t) => <><Halo t={t} i={0} /><Promises4v2 t={t} on={[0, 0.1, 0.2, 0.3]} focus={t > o1 - 0.3 ? 0 : undefined} /><PromiseHit t={t} i={0} at={o1} /></> },
    // o2 · PAPER: promise #2 "What studies found" + hit on "found"
    { at: c("o2"), native: true, el: (t) => <><Halo t={t} i={1} /><Promises4v2 t={t + 2} on={[0, 0, 0, 0]} focus={1} /><PromiseHit t={t} i={1} at={0} /><PromiseHit t={t} i={1} at={o2} /></> },
    // o3 · GAVEL: promise #3 "Referee first" + hit on "first"
    { at: c("o3"), native: true, el: (t) => <><Halo t={t} i={2} /><Promises4v2 t={t + 2} on={[0, 0, 0, 0]} focus={2} /><PromiseHit t={t} i={2} at={0} /><PromiseHit t={t} i={2} at={o3} /></> },
    // o4 · PLUG clicks at 0.22; mint line on "option"; </> struck on "code"
    { at: c("o4"), native: true, el: (t) => <Plug t={t} click={0.22} bRun={o4.run} bCode={o4.code} /> },
    // loop/loop2 · "smarter bots?" on "smarter"; "?" at loop2 (ding_low); "better liars?" on "better"; coral rings on "liars"
    { at: c("loop"), native: true, el: (t) => <Liars t={t} bSmart={lp.smart} bLoop2={lp.loop2} bBetter={lp.better} bLiars={lp.liars} /> },
  ];
} };
