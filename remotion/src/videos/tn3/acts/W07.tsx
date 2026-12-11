// 07_brakes — technique three (tracker top-left): what broke (prototype drained the demo account; gauge, NO numbers), auto-pause (3 alarms,
// drawdown line 20 % on his slide), epsilon (0.2 = 2 of 10 explore, 8 exploit), power cut (RAM, goldfish), .bin save, licence plate, "the test".
// Numbers: SRC.alarms.drawdownLine, SRC.epsilon only. Every event keyed to its spoken WORD (wt).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Sketch } from "../kit";
import { ordered } from "../../bots/figs/10";
import { Tech07, Proto07, Violent07, Pause07, Limit07, Repeat07, Eps07, Ten07, Power07, Save07, Plate07, Test07 } from "../figs/07";

const ID = "07_brakes";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W07: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, cue: string, after?: number) => wt(w, after ?? c(cue)) - c(cue);
  const te = { three: R("three", "r"), brakes: R("brakes", "r"), what: R("what", "r"), broke: R("broke", "r") };
  const pr = { first: R("first", "a"), proto: R("prototype", "a"), started: R("started", "a"), well: R("well", "a"), slowly: R("slowly", "a"), drained: R("drained", "a"), demo: R("demo", "a") };
  const vi = { normal: R("normal", "c"), violent: R("violent", "c"), move: R("move", "c"), unr: R("unravelled", "c") };
  const pa = { fix: R("fix", "d"), auto: R("auto-pause", "d"), three: R("three", "d"), alarms: R("alarms", "d"), dd: R("drawdown", "d"), limit: R("limit", "d"), win: R("win", "d"),
    minimum: R("minimum", "d"), trades: R("trades", "d"), pf: R("profit", "d"), thr: R("threshold", "d"), any: R("any", "d"), trips: R("trips", "d"), stops: R("stops", "d") };
  const J = c("j"); const rep = wt("replace", J);
  const li = { slide: R("slide", "j"), dd: R("drawdown", "j"), line: R("line", "j"), twenty: R("twenty", "j"), pct: R("percent", "j"), pause: R("pause", "j"), replace: rep - J,
    you: wt("you", rep) - J, warns: R("warns", "j"), you2: wt("you", wt("warns", J)) - J };
  const re = { problem: R("problem", "l"), bot: R("bot", "l"), repeats: R("repeats", "l"), worked: R("worked", "l"), never: R("never", "l"), better: R("better", "l") };
  const ep = { added: R("added", "m"), eps: R("epsilon", "m"), prob: R("probability", "m"), picks: R("picks", "m"), random: R("random", "m"), other: R("otherwise", "m"), best: R("best", "m"), action: R("action", "m") };
  const P = c("p"); const two = wt("two", P);
  const tn = { eps: R("epsilon", "p"), two: two - P, two2: wt("two", two + 0.1) - P, ten: R("ten", "p"), explore: R("explore", "p"), eight: R("eight", "p"), exploit: R("exploit", "p"),
    high: R("high", "p"), falls: R("falls", "p"), time: R("time", "p") };
  const po = { power: R("power", "r2"), out: R("out", "r2"), weeks: R("weeks", "r2"), gone: R("gone", "r2"), bot: R("bot", "r2"), ram: R("ram", "r2"), memory: R("memory", "r2"), fish: R("goldfish", "r2") };
  const sv = { table: R("table", "t"), eps: R("epsilon", "t"), trade: R("trade", "t"), reward: R("reward", "t"), saved: R("saved", "t"), file: R("file", "t") };
  const U = c("u"); const same = wt("same", U); const plate2 = wt("plate", same);
  const pl = { key: R("key", "u"), magic: R("magic", "u"), number: R("number", "u"), plate: R("licence", "u"), same: same - U, plate2: plate2 - U, same2: wt("same", plate2) - U, brain: R("brain", "u") };
  const ts = { test: R("test", "v") };
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <><Tech07 t={t} b={te} /><Sketch /></> },
    { at: c("a"), native: true, el: (t) => <Proto07 t={t} b={pr} /> },
    { at: c("c"), native: true, el: (t) => <Violent07 t={t} b={vi} /> },
    { at: c("d"), native: true, el: (t) => <Pause07 t={t} b={pa} /> },
    { at: c("j"), native: true, el: (t) => <Limit07 t={t} b={li} /> },
    { at: c("l"), native: true, el: (t) => <Repeat07 t={t} b={re} /> },
    { at: c("m"), native: true, el: (t) => <Eps07 t={t} b={ep} /> },
    { at: c("p"), native: true, el: (t) => <Ten07 t={t} b={tn} /> },
    { at: c("r2"), native: true, el: (t) => <Power07 t={t} b={po} /> },
    { at: c("t"), native: true, el: (t) => <Save07 t={t} b={sv} /> },
    { at: c("u"), native: true, el: (t) => <Plate07 t={t} b={pl} /> },
    { at: c("v"), native: true, el: (t) => <Test07 t={t} b={ts} /> },
  ]);
} };
