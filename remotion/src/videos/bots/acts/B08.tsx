import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder08, Freeze08, Trade08, Ndq08, Avg08, Months08, Tiers08, Rand08, Broker08, Glass08, Runs08, Repeat08, Works08, Champ08 } from "../figs/08";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["08_vault"].words;
// 08_vault — Round 4, the vault (dur 81.0 s). SFX: r (lock), avg (cash), every (ding), right (riser).
const ID = "08_vault";
export const B08: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: number) => wt(w, after ?? c(from)) - c(from);
  const lv = R("vault", "r");
  const fz = { date: R("twenty-five", "freeze"), freeze: R("freeze", "freeze"), champ: R("champion", "freeze") };
  const tr = { jan: R("january", "trade"), sep: R("september", "trade"), year: R("twenty-six", "trade") };
  const N = "ndq";
  const nd = { p22: R("twenty-two", N), guess: c("guess") - c(N), ride: R("ride", N, c("guess")), beat: R("beat", N, c("guess")) };
  const A = "avg";
  const av = { bot: [R("five", A), R("twenty-six", A)] as [number, number], mkt: R("market", A, c("twin")), hrs: R("hours", A, c("twin")), tw: [R("made", A, c("twin")), R("ninety-three", A, c("twin"))] as [number, number] };
  const mo = { fill: R("population", "months"), eight: R("eight", "months"), nine: R("nine", "months") };
  const K = "k1";
  const ti = { k1b: R("top", K), k1: [R("nine", K), R("thirty-five", K)] as [number, number], k1t: [R("one", K, c("k1t")), R("fifty-three", K, c("k1t"))] as [number, number],
    h1b: R("top", K, c("h1")), h1: [R("thirteen", K, c("h1")), R("two", K, wt("three", c("h1")))] as [number, number], h1t: [R("one", K, c("h1t")), R("seventy-three", K, c("h1t"))] as [number, number] };
  const rd = { rand: R("random", "rand"), minus: c("m27") - c("rand"), land: R("fourteen", "rand", c("m27")), each: R("each", "rand", c("m27")) };
  const bk = R("broker", "brk");
  const fr = { nine: R("nine", "fair"), small: R("small", "fair") };
  const U = "r1";
  const ru = { no: R("no-skill", U), b1: [R("beat", U), R("hundred", U)] as [number, number], t: c("r2") - c(U), b2: [R("by", U, c("r2")), R("six", U, c("r2"))] as [number, number] };
  const P = "rep";
  const rp_ = { four: R("four", P), ten: c("k10") - c(P), diff: R("different", P, c("k10")), every: [c("every") - c(P), R("every", P, c("every")), R("single", P, c("every")), R("time", P, c("every"))], big: c("bigger") - c(P) };
  const wk = R("works", "hook");
  const H = "champ";
  const ch = { champ: R("champion", H), monster: R("monster", H), q: c("right") - c(H) };
  return [
    // r · LOCK: Ladder round 4 with a padlock that snaps in at the cue; shackle opens on "vault"
    { at: 0, native: true, el: (t) => <Ladder08 t={t} bVault={lv} /> },
    // freeze · "Dec 2025" on "twenty-five"; swarm stops + hex ice on "freeze"; gold crown on "champion"
    { at: c("freeze"), native: true, el: (t) => <Freeze08 t={t} bDate={fz.date} bFreeze={fz.freeze} bChamp={fz.champ} /> },
    // trade · 2026 month ring Jan → Sep from "January" to "September"; "2026" on "twenty-six"
    { at: c("trade"), native: true, el: (t) => <Trade08 t={t} bJan={tr.jan} bSep={tr.sep} bYear={tr.year} /> },
    // ndq/guess · Nasdaq logo + index line 25,435 → 30,929; +22% on "twenty-two"; "?"; dot rides on "ride"; dashed mint path on "beat"
    { at: c(N), native: true, el: (t) => <Ndq08 t={t} b22={nd.p22} bGuess={nd.guess} bRide={nd.ride} bBeat={nd.beat} /> },
    // avg/twin · CASH burst at the cue; $5,726 lands on "twenty-six"; same market / same hours; twin $93 on "ninety-three"
    { at: c(A), native: true, el: (t) => <Avg08 t={t} bBot={av.bot} bMkt={av.mkt} bHrs={av.hrs} bTw={av.tw} /> },
    // months · 9 rings fill mint; "8 of 9" on "eight"; the coral one on "nine"
    { at: c("months"), native: true, el: (t) => <Months08 t={t} bFill={mo.fill} bEight={mo.eight} bNine={mo.nine} /> },
    // k1 → h1t · tiers: top 1,000 $9,435 / $1,853; top 100 $13,302 (biggest hit) / $1,573 — each lands on its spoken number
    { at: c(K), native: true, el: (t) => <Tiers08 t={t} bK1={ti.k1b} k1={ti.k1} k1t={ti.k1t} bH1={ti.h1b} h1={ti.h1} h1t={ti.h1t} /> },
    // rand/m27 · random-DNA noise swarm; −$27,714 lands on "fourteen"; "each"
    { at: c("rand"), native: true, el: (t) => <Rand08 t={t} bRand={rd.rand} bMinus={rd.minus} bLand={rd.land} bEach={rd.each} /> },
    // brk · fee dots into the broker's gold ring
    { at: c("brk"), native: true, el: (t) => <Broker08 t={t} bBroker={bk} /> },
    // fair · hourglass; "9 months" on "nine"; "small sample"
    { at: c("fair"), native: true, el: (t) => <Glass08 t={t} bNine={fr.nine} bSmall={fr.small} /> },
    // r1/r2 · no-skill run ≈ $3,100 on "hundred"; timing run ≈ $5,600 on "hundred"
    { at: c(U), native: true, el: (t) => <Runs08 t={t} bNo={ru.no} b1={ru.b1} bT={ru.t} b2={ru.b2} /> },
    // rep/k10/every/bigger · 4 swarms on "four"; 10,000 each; different spins; DING: 4 checks; unlabelled bar pairs run 2 > run 1
    { at: c(P), native: true, el: (t) => <Repeat08 t={t} bFour={rp_.four} bTen={rp_.ten} bDiff={rp_.diff} bEvery={rp_.every} bBig={rp_.big} /> },
    // hook · swarm turns mint; check on "works"
    { at: c("hook"), native: true, el: (t) => <Works08 t={t} bWorks={wk} /> },
    // champ/right · crown grows gold on "monster"; RISER: "?" on "right"
    { at: c(H), native: true, el: (t) => <Champ08 t={t} bChamp={ch.champ} bMonster={ch.monster} bQ={ch.q} /> },
  ];
} };
