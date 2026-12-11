// 07_filter — Rung 5 "The filter" (50.5 s). Figures take ACT-local time T (el: t => <Fig T={t + at} />). OpenHedge logo ALONE; no performance claim; $350M always with THE LEGEND SAYS.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder5 } from "../story";
import { LogoAt } from "../../gpt2/media";
import { Plug } from "../../exits1/figs/01";
import { Svg, Pill, Lb, W, rp, C } from "../../bots/motifs";
import { Rings } from "../../orb2/figs/01";
import { Amb } from "../figs/06";
import { Avg07, Trend07, Band07, Simple07, Bridge07, OH07, NoSay07, Hook07 } from "../figs/07";

const ID = "07_filter";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const T07: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const w = (word: string, cue: string) => wt(word, c(cue));
  const A0 = c("avg") + 1.2;
  const avg = { t0: A0, above: c("above"), only: w("only", "above"), up: w("breakouts", "above") };
  const trend = { t0: c("trend"), tells: w("tells", "trend"), runs: w("runs", "trend"), arg: w("argue", "trend") };
  const band = { src: c("fifty"), daily: w("daily", "fifty"), weekly: w("weekly", "fifty"), stretch: w("stretched", "fifty"), f55: w("fifty-five", "fifty"), orig: c("orig"), pub: w("published", "orig"), t20: w("twenty", "orig"), t55: w("fifty-five", "orig") };
  const simple = { t0: c("simple"), simpler: w("simpler", "simple"), orig: w("original", "simple"), exits: w("exits", "simple"), tenday: w("ten-day", "simple"), add: w("add", "simple"), four: w("four", "simple") };
  const inn = w("youre", "bridge");
  const bridge = { t0: c("bridge"), inn, out: wt("youre", inn + 0.05) };
  const oh = { oh: c("oh"), logo: w("openhedge", "oh"), founded: w("founded", "oh"), sp: wt("s", w("with", "oh") + 0.05), lev: w("leverage", "oh"), gov: w("governed", "oh"), nin: w("ninety-day", "oh"),
    exits: w("exits", "oh"), re: w("re-entries", "oh"), vol: w("volume", "oh"), vola: w("volatility", "oh") };
  const click = w("plug", "plug") - c("plug");
  const ns = { t0: c("nosay"), nothing: w("nothing", "nosay"), product: w("product", "nosay") };
  const hk = { last: c("hook"), three: w("three", "hook"), mil: w("million", "hook"), q: w("even", "hook") };
  return [
    // r · TRANSITION: Rung 5 of 5
    { at: 0, native: true, el: (t) => <Ladder5 t={t} step={5} /> },
    // avg/above · "200" slams, the 200-period average draws over a SCHEMATIC, price above lights mint, only breakouts UP get arrows
    { at: A0, native: true, el: (t) => <Avg07 T={t + A0} b={avg} /> },
    // trend · a compass needle locks on the trend; the counter-trend arrow is turned away
    { at: trend.t0, native: true, el: (t) => <Trend07 T={t + trend.t0} b={trend} /> },
    // fifty/orig · 20 → 55 stretches (SOURCE tag), then the published rules chips 20 and 55 days
    { at: band.src, native: true, el: (t) => <Band07 T={t + band.src} b={band} /> },
    // simple · source's version vs published rules: 10-day low exit, up to 4 units
    { at: simple.t0, native: true, el: (t) => <Simple07 T={t + simple.t0} b={simple} /> },
    // bridge · in/out switch + scanning cursor over a SCHEMATIC
    { at: bridge.t0, native: true, el: (t) => <Bridge07 T={t + bridge.t0} b={bridge} /> },
    // oh · OpenHedge logo ALONE + S&P 500 glyph + leverage + 90-day average rule + exits/re-entries + volume/volatility dials (shape only)
    { at: oh.oh, native: true, el: (t) => <><OH07 T={t + oh.oh} b={oh} /><LogoAt slug="openhedge" t={t} at={oh.logo - oh.oh} x={770} y={190} h={110} /></> },
    // plug · you don't code, you plug it in
    { at: c("plug"), native: true, el: (t) => <><Plug t={t} click={Math.max(0.6, click)} bRun={Math.max(0.6, click) + 0.3} bCode={0.75} /><Svg><Amb T={t} /></Svg></> },
    // nosay · two circles that never touch, "no link"
    { at: ns.t0, native: true, el: (t) => <NoSay07 T={t + ns.t0} b={ns} /> },
    // hook · "$350,000,000?" + THE LEGEND SAYS + "?"
    { at: hk.last, native: true, el: (t) => <Hook07 T={t + hk.last} b={hk} /> },
  ];
} };
