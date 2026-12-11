// 05_ways — Rung 3: one box, three trades (56.5 s). Ladder5 step 3, range trade / breakout / confirmation / fake breakout + reclaim / stop / 8x / big range / 3x / targets / partials / hook.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder5 } from "../story";
import { ordered } from "../../bots/figs/10";
import { T1, T2, Conf, Fake, Small, Big5, RR, Tgt, Part } from "../figs/05";

const ID = "05_ways";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W05: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, cue: string, after?: number) => wt(w, after ?? c(cue)) - c(cue);
  const t1 = { rt: R("range", "t1"), bottom: R("bottom", "t1"), top: R("top", "t1"), nopart: R("partials", "t1") - 0.2 };
  const t2 = { brk: R("breakout", "t2"), wont: R("wont", "t2"), first: R("first", "t2"), candle: R("candle", "t2"), fake: R("fake", "t2") };
  const cf = { closes1: R("closes", "conf"), comes: R("comes", "conf"), test: R("test", "conf"), next: R("next", "conf"), beyond: R("beyond", "conf") };
  const t3 = { fav: R("favorite", "t3"), breaks: R("breaks", "t3"), sellers: R("sellers", "t3"), fail: R("fail", "t3"), back: 0, buys: 0, low: 0, stop: 0, tiny: 0 };
  const bk = { ...t3, back: R("slips", "back"), buys: R("buys", "back"), fav: 0.01 };
  const sp = { ...t3, stop: R("stop", "stop"), low: R("low", "stop"), tiny: R("tiny", "stop"), fav: 0.01 };
  const sm = { small: R("small", "small"), pay: R("pay", "small"), eight: R("eight", "small") };
  const bg = { big: R("big", "big"), suit: R("suit", "big"), notb: R("not", "big"), far: R("stop", "big") };
  const rr = { least: R("least", "rr"), three: R("three", "rr"), always: R("always", "rr"), q: 0, times: 0 };
  const tg = { targets: R("targets", "tgt"), go: R("go", "tgt"), fv1: R("fair", "tgt"), fv2: R("fair", "tgt", c("tgt") + 1.6) };
  const pt = { partial: R("partial", "part"), edge: R("edge", "part"), last: R("last", "part"), origin: R("origin", "part") };
  const hk = { least: 0, three: 0, always: 0, q: R("how", "hook"), times: R("times", "hook") };
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Ladder5 t={t} step={3} /> },
    { at: c("t1"), native: true, el: (t) => <T1 t={t} b={t1} /> },
    { at: c("t2"), native: true, el: (t) => <T2 t={t} b={t2} /> },
    { at: c("conf"), native: true, el: (t) => <Conf t={t} b={cf} /> },
    { at: c("t3"), native: true, el: (t) => <Fake t={t} b={t3} stage={0} /> },
    { at: c("back"), native: true, el: (t) => <Fake t={t} b={bk} stage={1} /> },
    { at: c("stop"), native: true, el: (t) => <Fake t={t} b={sp} stage={2} /> },
    { at: c("small"), native: true, el: (t) => <Small t={t} b={sm} /> },
    { at: c("big"), native: true, el: (t) => <Big5 t={t} b={bg} /> },
    { at: c("rr"), native: true, el: (t) => <RR t={t} b={rr} /> },
    { at: c("tgt"), native: true, el: (t) => <Tgt t={t} b={tg} /> },
    { at: c("part"), native: true, el: (t) => <Part t={t} b={pt} /> },
    { at: c("hook"), native: true, el: (t) => <RR t={t} b={hk} hook /> },
  ]);
} };
