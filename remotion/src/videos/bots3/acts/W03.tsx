// 03_unseen — Rung 1: the nine months (79.1 s). Every figure keyed to word times; ONLY data.ts numbers; one common $ scale for all bars.
// SFX: r transition, avg cash, twin chips tick, eight checks, guess heartbeat, bars land, rand glitch, nas gauge, hook riser.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder5 } from "../story";
import { Avg, TwinExplain, AvgTwin, Tiles, Guess, Groups, Pattern, Rank, Rand, RandN, Gauge, Designs, Repeats, Small, Hook } from "../figs/03";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["03_unseen"].words;
const ID = "03_unseen";
export const W03: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: number) => wt(w, after ?? c(from)) - c(from);
  const avg = { avg: 0, bot: R("bot", "avg"), nopick: R("picking", "avg"), five: R("five", "avg"), land: R("dollars", "avg") };
  const tw = { twin: R("twin", "tw"), market: R("market", "tw"), dir: R("direction", "tw"), hours: R("hours", "tw"), rand: R("times", "tw"), fees: R("fees", "tw") };
  const twn = { twn: 0.05, land: R("dollars", "twn") };
  const gap = { twn: -99, land: -98, market: R("market", "gap"), hours: R("hours", "gap"), timing: R("timing", "gap") - 0.9 };
  const eight = { ahead: R("ahead", "eight"), months: R("months", "eight") };
  const e8 = Array.from({ length: 9 }, (_, i) => i === 4 ? 99 : R("ahead", "eight") + (i < 4 ? i : i - 1) * 0.1);
  const gs = { guess: 0, smaller: R("smaller", "guess"), better: R("better", "guess"), worse: R("worse", "guess") };
  const t1k = { nine: R("nine", "t1k"), land: R("thirty-five", "t1k") + 0.45, eigh: 0 };
  const t1kt = { nine: 0, eigh: R("eighteen", "t1kt"), land: R("fifty-three", "t1kt") + 0.5 };
  const t100 = { nine: R("thirteen", "t100"), land: R("two", "t100", c("t100") + 2.5) + 0.2, eigh: 0 };
  const t100t = { nine: 0, eigh: R("fifteen", "t100t"), land: R("seventy-three", "t100t") + 0.5 };
  const pat = { small: R("group", "pat"), group: R("bigger", "pat"), number: R("number", "pat") };
  const rk = { rankk: R("catch", "rank"), source: R("source", "rank"), how: R("ranked", "rank") };
  const rd = { evolved: R("evolved", "rand") - 0.3 };
  const rn = { minus: 0.05, land: R("dollars", "randn") + 0.15, each: R("each", "randn") };
  const nas = { at: R("rose", "nas"), land: R("percent", "nas") + 0.25, word: R("nasdaq", "nas") };
  const ds = { design: R("designs", "two"), experiment: R("experiment", "two") };
  const d1 = { design: -9, experiment: -9, three: R("three", "d1"), land1: R("dollars", "d1") + 0.1, beat: R("beat", "d1"), five: 0, land2: 0 };
  const d2 = { design: -9, experiment: -9, three: -99, land1: -99, beat: -99, five: R("five", "d2"), land2: R("hundred", "d2") + 0.25 };
  const rp = { rep: R("four", "rep") - 0.2, ten: R("ten", "rep"), four: 0.1 };
  const ev = { rep: -9, ten: -9, four: 0.1 };
  const cks = [R("beat", "every"), R("its", "every") + 0.25, R("every", "every"), R("time", "every")];
  const sm = { small: R("small", "small") - 0.1, sample: R("sample", "small") };
  const hk = { hund: R("hundred", "hook"), beats1: R("beats", "hook"), thou: R("thousand", "hook", c("hook") + 1.2), beats2: R("beats", "hook", c("hook") + 2.6), why: R("why", "hook") - 0.3, one: R("follow", "hook"), oneq: R("one", "hook", c("hook") + 4.6), best: R("best", "hook") };
  return [
    // r · TRANSITION: Ladder, rung 1 lit
    { at: 0, native: true, el: (t) => <Ladder5 t={t} step={1} /> },
    // avg · swarm all mint on "bot"; "no picking" strike; bar + counter climb from "five", land on "dollars"; flow dots swarm → bar
    { at: c("avg"), native: true, el: (t) => <Avg t={t} b={avg} /> },
    // tw · bot curve + twin dashed shadow on "twin"; five chips tick: market · direction · hours · random times · no fees
    { at: c("tw"), native: true, el: (t) => <TwinExplain t={t} b={tw} /> },
    // twn · twin bar $93 counts beside the avg bar, lands on "dollars"
    { at: c("twn"), native: true, el: (t) => <AvgTwin t={t} b={twn} /> },
    // gap · chips ✓ same market / same hours; bracket + "timing" pill + scattered clock ticks on "timing"
    { at: c("gap"), native: true, el: (t) => <AvgTwin t={t} b={gap} gap /> },
    // eight · nine tiles fill mint from "ahead": counter 8 of 9
    { at: c("eight"), native: true, el: (t) => <Tiles t={t} b={eight} at={Array.from({ length: 9 }, (_, i) => 0.05 + i * 0.07)} cnt={e8} /> },
    // guess · smaller group ring shrinks, "?" beats, better / worse pills
    { at: c("guess"), native: true, el: (t) => <Guess t={t} b={gs} /> },
    // t1k · top 1,000 bar counts to $9,435 on the common axis
    { at: c("t1k"), native: true, el: (t) => <Groups t={t} b={t1k} stage="t1k" /> },
    // t1kt · their twins: $1,853
    { at: c("t1kt"), native: true, el: (t) => <Groups t={t} b={t1kt} stage="t1kt" /> },
    // t100 · top 100 bar counts to $13,302
    { at: c("t100"), native: true, el: (t) => <Groups t={t} b={t100} stage="t100" /> },
    // t100t · their twins: $1,573
    { at: c("t100t"), native: true, el: (t) => <Groups t={t} b={t100t} stage="t100t" /> },
    // pat · nested rings all ⊃ top 1,000 ⊃ top 100 and the bars rise; arrow on "number"
    { at: c("pat"), native: true, el: (t) => <Pattern t={t} b={pat} /> },
    // rank · 100 dots → EMPTY dashed slot "ranking rule: not spelled out"
    { at: c("rank"), native: true, el: (t) => <Rank t={t} b={rk} /> },
    // rand · grey unevolved swarm, jittering
    { at: c("rand"), native: true, el: (t) => <Rand t={t} b={rd} /> },
    // randn · same axis: coral bar down to −$27,714, counter lands on "dollars"
    { at: c("randn"), native: true, el: (t) => <RandN t={t} b={rn} /> },
    // nas · ring gauge sweeps 22%; "+22%" lands on "percent"
    { at: c("nas"), native: true, el: (t) => <Gauge t={t} at={nas.at} land={nas.land} word={nas.word} /> },
    // two · two design cards
    { at: c("two"), native: true, el: (t) => <Designs t={t} b={ds} stage={0} /> },
    // d1 · design 1 bar ≈ $3,100 over the twin baseline
    { at: c("d1"), native: true, el: (t) => <Designs t={t} b={d1} stage={1} /> },
    // d2 · design 2 bar ≈ $5,600 joins
    { at: c("d2"), native: true, el: (t) => <Designs t={t} b={d2} stage={2} /> },
    // rep · four clusters of 10,000 bots
    { at: c("rep"), native: true, el: (t) => <Repeats t={t} b={rp} /> },
    // every · each cluster gets a check
    { at: c("every"), native: true, el: (t) => <Repeats t={t} b={ev} checks={cks} /> },
    // small · 9-tick ruler vs a long dashed one
    { at: c("small"), native: true, el: (t) => <Small t={t} b={sm} /> },
    // hook · 100 > 1,000 > ALL, bars shrink to ONE dashed lone bar + ?, neutral gold crown on "best"
    { at: c("hook"), native: true, el: (t) => <Hook t={t} b={hk} /> },
  ];
} };
