import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder } from "../story";
import { LadderDots, Guess, Split, Median, AllBars, Fee, Billion, AfterFee, Boat, Hook04 } from "../figs/04";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["04_all"].words;
// 04_all — Copy 1: copy them all (dur 53.2 s). SFX: r ladder, guess heartbeat, ten pill_up, fifteen pill_down, y147 roll, y137, fee, bil cash roll, y127 crash, boat.
const ID = "04_all";
export const L04: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string) => wt(w, c(from)) - c(from);
  const r = { all: R("all", "r") };
  const g = { n25: R("twenty-five", "guess"), beat: R("beat", "guess"), idx: R("index", "guess") };
  const tn = { fif: c("fifteen") - c("ten"), did: wt("didn", c("fifteen")) - c("ten") };
  const md = { typ: R("typical", "med"), trail: R("trailed", "med"), seven: R("seven", "med") };
  const al = { conv: R("copy", "all"), y147: wt("fourteen", c("y147")) - c("all"), y137: wt("thirteen", c("y137")) - c("all"), one: c("one") - c("all"), free: wt("free", c("one")) - c("all") };
  const fe = { fund: R("fund", "fee"), two: wt("two", c("two")) - c("fee"), tw: wt("twenty", c("two")) - c("fee"), prof: wt("profits", c("two")) - c("fee") };
  const bi = { bil: R("billion", "bil"), b20: R("twenty", "bil"), mil: R("million", "bil"), before: R("before", "bil"), cent: R("cent", "bil") };
  const af = { tw: R("twelve", "y127"), beat: wt("beating", c("flip")) - c("y127"), lose: wt("losing", c("flip")) - c("y127") };
  const bo = { bec: R("became", "boat"), boat: R("boat", "boat"), nice: R("nice", "boat") };
  const hk = { forget: R("forget", "hook"), great: R("greatest", "hook"), alive: R("alive", "hook") };
  return [
    // r · LADDER: copy 1 of 5 lit; 25 teal dots orbit ring 1 and pulse on "all"
    { at: 0, native: true, el: (t) => <Ladder t={t} step={1}><LadderDots t={t} pulse={r.all} /></Ladder> },
    // guess · HEARTBEAT "?" in the field; "25" on "twenty-five" (links from all nodes); "beat the S&P 500?" + index line
    { at: c("guess"), native: true, el: (t) => <Guess t={t} b25={g.n25} bBeat={g.beat} bIdx={g.idx} /> },
    // ten · PILL_UP 10 mint nodes → "10"; fifteen · PILL_DOWN 15 coral → "15"
    { at: c("ten"), native: true, el: (t) => <Split t={t} bFif={tn.fif} bDid={tn.did} /> },
    // med · typical legend slides to −0.7 pts/yr on "seven"
    { at: c("med"), native: true, el: (t) => <Median t={t} bTyp={md.typ} bTrail={md.trail} bSeven={md.seven} /> },
    // all · 25 links converge → mint dot → All 25 bar 14.7% (y147 roll) · S&P 500 13.7% (y137) · "+1.0" on "one" · "for free"
    { at: c("all"), native: true, el: (t) => <AllBars t={t} bConv={al.conv} b147={al.y147} b137={al.y137} bOne={al.one} bFree={al.free} /> },
    // fee · hedge fund ring; "2%" GOLD on "two"; "20%" coral arc on "twenty"; "2 & 20"
    { at: c("fee"), native: true, el: (t) => <Fee t={t} bFund={fe.fund} bTwo={fe.two} bTw={fe.tw} bProf={fe.prof} /> },
    // bil · CASH ROLL: "$1B" → particles → "$20M" lands on "million"; "before any profit"
    { at: c("bil"), native: true, el: (t) => <Billion t={t} bBil={bi.bil} b20={bi.b20} bMil={bi.mil} bBefore={bi.before} bCent={bi.cent} /> },
    // y127 · CRASH: after the 2% fee 12.7% lands left of the S&P line; flip: "beat" bracket → "lose" + ✕
    { at: c("y127"), native: true, el: (t) => <AfterFee t={t} bTw={af.tw} bBeat={af.beat} bLose={af.lose} /> },
    // boat · the +1.0 flies into a thin boat on sine waves; sparkles on "nice"
    { at: c("boat"), native: true, el: (t) => <Boat t={t} bBec={bo.bec} bBoat={bo.boat} bNice={bo.nice} /> },
    // hook · forget the crowd (links fade) → one node GOLD "the greatest" + "?"
    { at: c("hook"), native: true, el: (t) => <Hook04 t={t} bForget={hk.forget} bGreat={hk.great} bAlive={hk.alive} /> },
  ];
} };
