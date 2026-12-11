// 04_asym — Rung 2: nine losses, one win (64.4 s). Cues: p1..p4 lose nine minus one net win comp plan psych nerv most rail guess q a25 a5 a1 desk hook.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder5 } from "../story";
import { Principles, LoseStubs, NineBoard, CalmNerv, Rail, Guess, Seesaw, BETable, TradeTeaser } from "../figs/04";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["04_asym"].words;
const ID = "04_asym";
export const T04: Act = { id: ID, build: (c, dur) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: number) => wt(w, after ?? c(from)) - c(from);
  void dur;
  const P0 = 1.2; // Ladder5 holds 0..1.2 s, the principles figure starts then
  const pr = { p1: 0.05, p2: c("p2") - P0, p3: c("p3") - P0, p4: c("p4") - P0 };
  const lo = { src: R("source", "lose"), lose: R("lose", "lose"), most: R("most", "lose") };
  const n0 = c("nine");
  const nb = { stub0: 0.3, minus: R("minus", "minus") + c("minus") - n0, one: c("one") - n0, plus: wt("plus", c("one")) - n0, net: c("net") - n0, win: c("win") - n0,
    comp: c("comp") - n0, two: wt("two", c("comp")) - n0, plan: c("plan") - n0, was: wt("was", c("plan")) - n0 };
  const cn = { nerv: c("nerv") - c("psych"), most: c("most") - c("psych"), src: wt("source", c("nerv")) - c("psych") };
  const rl = { mech: R("mechanical", "rail") };
  const ss = { three: R("three", "q"), loss: R("loss", "q"), win: R("win", "q"), even: R("even", "q") };
  const a0 = c("a25");
  const tb = { a5: c("a5") - a0, a1: c("a1") - a0, desk: c("desk") - a0, f1: wt("one", c("desk")) - a0, f2: wt("divided", c("desk")) - a0, f3: wt("one", wt("divided", c("desk")) + 0.1) - a0, f4: wt("plus", c("desk")) - a0, f5: wt("payoff", c("desk")) - a0 };
  const hk = { trades: R("trades", "hook"), look: R("look", "hook") };
  return [
    { at: 0, native: true, el: (t) => <Ladder5 t={t} step={2} /> },
    { at: P0, native: true, el: (t) => <Principles t={t} b={pr} /> },
    { at: c("lose"), native: true, el: (t) => <LoseStubs t={t} b={lo} /> },
    { at: n0, native: true, el: (t) => <NineBoard t={t} b={nb} /> },
    { at: c("psych"), native: true, el: (t) => <CalmNerv t={t} b={cn} /> },
    { at: c("rail"), native: true, el: (t) => <Rail t={t} b={rl} /> },
    { at: c("guess"), native: true, el: (t) => <Guess t={t} b={{ guess: R("guess", "guess") }} /> },
    { at: c("q"), native: true, el: (t) => <Seesaw t={t} b={ss} /> },
    { at: a0, native: true, el: (t) => <BETable t={t} b={tb} /> },
    { at: c("hook"), native: true, el: (t) => <TradeTeaser t={t} b={hk} /> },
  ];
} };
