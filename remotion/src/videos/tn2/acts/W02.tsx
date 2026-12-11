// 02_setup — the stage (44.2 s). First 45 s: an event every ~0.7-1 s on spoken words.
// SFX: r transition, wc ring pulses + paper, real coin flip, lw count + land, nill ring, bind stack + sold, fam two quotes, twelve notch ticks + slam, chk sweep, mine tags, hook riser.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Stage, Real, LW, Nill, Bind, Fam, Twelve, Chk, Mine, Ask, Hook } from "../figs/02";

const ID = "02_setup";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W02: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, cue: string, after?: number) => wt(w, after ?? c(cue)) - c(cue);
  const r = { stage: R("stage", "r") };
  const wc = { champ: R("championships", "wc"), trading: R("trading", "wc"), results: R("results", "wc"), pub: R("published", "wc"), robbins: R("robbins", "wc"), company: R("company", "wc") };
  const rl = { money: R("money", "real"), highest: R("highest", "real"), pct: R("percentage", "real"), ret: R("return", "real"), wins: R("wins", "real") };
  const lw = { nineteen: R("nineteen", "lw"), eighty: R("eighty-seven", "lw"), larry: R("larry", "lw"), made: R("made", "lw"), eleven: R("eleven", "lw"), land: R("percent", "lw") - 0.05, ten: R("ten", "lw"), on: R("on", "lw"), dollars: R("dollars", "lw") };
  const nl = { nill: R("nill", "nill"), plays: R("plays", "nill"), forex: R("forex", "nill") };
  const bd = { sold: R("sold", "bind"), in: R("in", "bind"), land: R("eighteen", "bind") + 0.2, trade: R("trade", "bind"), full: R("full", "bind") };
  const fm = { parents: R("parents", "fam"), said1: R("said", "fam"), casino: R("casino", "fam"), friends: R("friends", "fam"), gambling: R("gambling", "fam") };
  const tw = { video: R("video", "twelve"), recreating: R("recreating", "twelve"), says: R("says", "twelve"), top: R("top", "twelve"), five: R("five", "twelve"), twelve: R("twelve", "twelve", c("twelve") + 1.5), twelveStart: 0.1 };
  const ck = { checked: R("checked", "chk"), that: R("that", "chk"), organisers: R("organisers", "chk"), tables: R("tables", "chk"), found: R("found", "chk") };
  const mn = { his: R("his", "mine"), contest: R("contests", "mine"), not: R("not", "mine"), my: R("my", "mine") };
  const ak = { question: R("question", "ask") };
  const hk = { where: 0.02, do: R("do", "hook"), two: R("two", "hook"), letters: R("letters", "hook"), hide: R("hide", "hook"), edge: R("edge", "hook") };
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Stage t={t} b={r} mode="r" /> },
    { at: c("wc"), native: true, el: (t) => <Stage t={t} b={wc} mode="wc" /> },
    { at: c("real"), native: true, el: (t) => <Real t={t} b={rl} /> },
    { at: c("lw"), native: true, el: (t) => <LW t={t} b={lw} /> },
    { at: c("nill"), native: true, el: (t) => <Nill t={t} b={nl} /> },
    { at: c("bind"), native: true, el: (t) => <Bind t={t} b={bd} /> },
    { at: c("fam"), native: true, el: (t) => <Fam t={t} b={fm} /> },
    { at: c("twelve"), native: true, el: (t) => <Twelve t={t} b={tw} /> },
    { at: c("chk"), native: true, el: (t) => <Chk t={t} b={ck} /> },
    { at: c("mine"), native: true, el: (t) => <Mine t={t} b={mn} /> },
    { at: c("ask"), native: true, el: (t) => <Ask t={t} b={ak} /> },
    { at: c("hook"), native: true, el: (t) => <Hook t={t} b={hk} /> },
  ]);
} };
