import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder } from "../story";
import { GOLD } from "../motifs";
import { LadderDots } from "../figs/04";
import { WB, BuffBars, Apple35, Phones, Luck, P495, GoodHalf } from "../figs/05";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["05_buffett"].words;
// 05_buffett — Copy 2: the greatest (dur 52.9 s). SFX: r, wb camera, y112, y127, less slam, apple, phone, luck, x200 data, p495 verdict, coin flip.
const ID = "05_buffett";
export const L05: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string) => wt(w, c(from)) - c(from);
  const A = (w: string, cue: string, base: string) => wt(w, c(cue)) - c(base);
  const r = { great: R("greatest", "r") };
  const wb = { copy: A("copy", "copy", "wb"), q: A("every", "copy", "wb"), y16: A("sixteen", "copy", "wb") };
  const bb = { y112: R("eleven", "y112"), spx: A("thirteen", "spx", "y112"), y127: A("twelve", "y127", "y112"), less: A("copying", "less", "y112"), lost: A("lost", "less", "y112"), own: A("buy", "own", "y112") };
  const ap = { f40: R("forty", "apple"), big: R("biggest", "apple"), apple: R("apple", "apple") };
  const ph = { dec: R("decade", "phone"), best: R("best", "phone"), iph: R("iphone", "phone"), flip: A("flip", "flip", "phone"), y20: A("twenty", "flip", "phone") };
  const lk = { test: R("test", "luck"), sizes: A("sizes", "keep", "luck"), dates: A("dates", "keep", "luck"), swap: A("swapped", "swap", "luck"), rand: A("random", "swap", "luck"),
    two: A("two", "x200", "luck"), times: A("times", "x200", "luck"), how: A("how", "guessb", "luck") };
  const p = { land: R("percent", "p495"), skill: A("skill", "coin", "p495"), coin: A("coin", "coin", "p495"), cola: A("coca", "coin", "p495") };
  const gd = { good: R("good", "good"), list: R("list", "good") };
  return [
    // r · LADDER copy 2 of 5; a gold dot orbits ring 2 and pulses on "greatest"
    { at: 0, native: true, el: (t) => <Ladder t={t} step={2}><LadderDots t={t} r={136} n={1} c={GOLD} pulse={r.great} /></Ladder> },
    // wb · CAMERA: Buffett badge + Berkshire; 13F receipt on "copy"; 40-quarter ring on "every quarter"; "since 2016"
    { at: c("wb"), native: true, el: (t) => <WB t={t} bCopy={wb.copy} bQ={wb.q} b16={wb.y16} /> },
    // y112 · Copy 13F 11.2% · spx 13.7% · y127 Berkshire stock 12.7% · less SLAM "copy < own"
    { at: c("y112"), native: true, el: (t) => <BuffBars t={t} b112={bb.y112} bSpx={bb.spx} b127={bb.y127} bLess={bb.less} bLost={bb.lost} bOwn={bb.own} /> },
    // apple · 35 of 40 quarters gauge; "biggest holding"; Apple
    { at: c("apple"), native: true, el: (t) => <Apple35 t={t} b40={ap.f40} bBig={ap.big} bApple={ap.apple} /> },
    // phone · decade timeline; iPhone "best idea"; flip · coral flip phone + "2020"
    { at: c("phone"), native: true, el: (t) => <Phones t={t} bDec={ph.dec} bBest={ph.best} bIph={ph.iph} bFlip={ph.flip} b2020={ph.y20} /> },
    // luck · coin + "luck test"; keep ✓✓; swap reshuffle "random stocks"; x200 DATA "200"; guessb real-copy line + "?"
    { at: c("luck"), native: true, el: (t) => <Luck t={t} bTest={lk.test} bSizes={lk.sizes} bDates={lk.dates} bSwap={lk.swap} bRand={lk.rand} b200={lk.two} bTimes={lk.times} bHow={lk.how} /> },
    // p495 · VERDICT 49.5% = 99 of 200 coral; coin · FLIP + bottle
    { at: c("p495"), native: true, el: (t) => <P495 t={t} bLand={p.land} bSkill={p.skill} bCoin={p.coin} bCola={p.cola} /> },
    // good · Buffett node gold, "good half" bracket, "?"
    { at: c("good"), native: true, el: (t) => <GoodHalf t={t} bGood={gd.good} bList={gd.list} /> },
  ];
} };
