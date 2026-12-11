// 06_math — Rung 4 "The math" (46.4 s). EVERYTHING is an ESTIMATE: the EstimateTag is drawn by every figure for the whole act. Numbers: data.ts EST/SRC + narration only.
// SFX cues: r transition, est stamp, be beam, be8, fort, assume, need curve, days band, bad lock, cap, caveat, hook riser.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder5 } from "../story";
import { ordered } from "../../bots/figs/10";
import { Tag6, Est06, Be06, Be8_06, Fort06, Assume06, Need06, Days06, Bad06, Cap06, Caveat06, Hook06 } from "../figs/06";

const ID = "06_math";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W06: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, cue: string, after?: number) => wt(w, after ?? c(cue)) - c(cue);
  const est = { est: R("estimate.", "est"), win: R("win", "est"), pub: R("published.", "est") };
  const be = { win: R("win", "be"), three: R("three", "be"), even: R("even", "be"), one: R("one", "be", wt("even", c("be"))), four: R("four.", "be"), pct: R("twenty-five", "be") };
  const b8 = { eight: R("eight", "be8"), one: R("one", "be8"), nine: R("nine.", "be8") };
  const ft = { forty: R("forty", "fort"), six: R("six", "fort"), trade: R("trade.", "fort") };
  const as = { assume: R("assume", "assume"), one: R("one", "assume"), trade: R("trade.", "assume") };
  const nd = { turn: R("turn", "need"), four: R("four", "need"), est: R("estimated", "need"), land: R("thirty", "need") };
  const dy = { one: R("one", "days"), hundred: R("hundred", "days"), twenty: R("twenty", "days"), land: R("thirty", "days"), trading: R("trading", "days") };
  const bd = { bad: R("bad-day", "bad"), three: R("three", "bad"), or: R("or", "bad", wt("three", c("bad"))), four: R("four", "bad"), losses: R("losses", "bad"), closes: R("closes", "bad") };
  const cp = { one: R("one", "cap"), risk: R("risk,", "cap"), caps: R("caps", "cap"), three: R("three", "cap"), pct: R("percent.", "cap") };
  const cv = { est: R("estimates.", "caveat"), fees: R("fees,", "caveat"), slip: R("slippage", "caveat"), streaks: R("losing", "caveat"), not: R("not", "caveat") };
  const hk = { math: R("math", "hook"), but: R("but", "hook"), title: R("title", "hook") };
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Ladder5 t={t} step={4}><Tag6 t={t} /></Ladder5> },
    { at: c("est"), native: true, el: (t) => <Est06 t={t} b={est} /> },
    { at: c("be"), native: true, el: (t) => <Be06 t={t} b={be} /> },
    { at: c("be8"), native: true, el: (t) => <Be8_06 t={t} b={b8} /> },
    { at: c("fort"), native: true, el: (t) => <Fort06 t={t} b={ft} /> },
    { at: c("assume"), native: true, el: (t) => <Assume06 t={t} b={as} /> },
    { at: c("need"), native: true, el: (t) => <Need06 t={t} b={nd} /> },
    { at: c("days"), native: true, el: (t) => <Days06 t={t} b={dy} /> },
    { at: c("bad"), native: true, el: (t) => <Bad06 t={t} b={bd} /> },
    { at: c("cap"), native: true, el: (t) => <Cap06 t={t} b={cp} /> },
    { at: c("caveat"), native: true, el: (t) => <Caveat06 t={t} b={cv} /> },
    { at: c("hook"), native: true, el: (t) => <Hook06 t={t} b={hk} /> },
  ]);
} };
