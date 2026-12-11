import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { XyzPlug } from "../../carry2/figs/13";
import { LikeFollow } from "../../gpt2/figs/A13";
import { LabBuild11, XyzNoCode11, TwoPaths11, Founder11 } from "../../exits1/figs/11";
import { Chain10, NoPromise10, Part2Ten } from "../../opt/figs/10";
import { Pill, Svg, rp, NEG } from "../motifs";
import { ordered } from "../../bots/figs/10";
import { Fork12, RealHL12, HitRings, Settings1000, Trades358, Survivor12, Unseen2, RealLucky } from "../figs/12";
// 12_close — cues two lab xyz real chain promise desc founder | part2 k1000 trades survivor unseen q like bye (dur 52.0 s).
// SFX hits: lab (type burst: the terminal types), xyz (plug clicks), real (ledger streams from the cue), founder (ring burst on the mark),
// part2 (rings expand), trades (ROLL 1.40 s → "3.58 million" lands and holds), like (heart + ring burst).
// Order (video-pipeline closing order, as ../opt/acts/O10.tsx): Lab vs .xyz (plug and play) → Hyperliquid +1,600% (small, own public account) →
// every trade on-chain → past results aren't a promise → link in the description (NO code) → founder + not financial advice → part 2 (10×) →
// like and follow LAST (through "see you in part two"). Reused CTA figures checked: no code, no opt numbers (Chain10/NoPromise10/Part2Ten print
// only "every trade", "on-chain", "no trust needed", "now", "past results aren't a promise", "Part 2", "10×", "further").
const ID = "12_close";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
const ROLL = 1.4;
export const P12: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = c(from)) => wt(w, after) - c(from);
  const noth = wt("nothing", c("xyz"));
  const L = c("like");
  return ordered(ID, [
    // the fork lives ~1 s: run it ×1.8 so both branches are drawn
    { at: 0, native: true, el: (t) => <Fork12 t={t * 1.8} /> },
    { at: c("lab"), native: true, el: (t) => <LabBuild11 t={t} b={[R("program", "lab"), R("yourself", "lab"), R("openhedge", "lab")]} /> },
    { at: c("xyz"), native: true, el: (t) => <XyzPlug t={t} b={[0.45, R("set", "xyz")]} /> },
    { at: noth, native: true, el: (t) => <XyzNoCode11 t={t} b={wt("openhedge", noth) - noth} /> },
    { at: c("real"), native: true, el: (t) => <RealHL12 t={t} b={[R("public", "real"), R("hyperliquid", "real"), R("sixteen", "real")]} /> },
    { at: c("chain"), native: true, el: (t) => <Chain10 t={t} b={[R("on-chain", "chain"), R("trust", "chain")]} /> },
    { at: c("promise"), native: true, el: (t) => <NoPromise10 t={t} /> },
    // "the code and the link are in the description": the LINK pill only — never a code on screen
    { at: c("desc"), native: true, el: (t) => <TwoPaths11 t={t} /> },
    { at: c("founder"), native: true, el: (t) => <><Founder11 t={t} b={[R("not", "founder")]} /><HitRings t={t} x={960} y={400} /></> },
    { at: c("part2"), native: true, el: (t) => <Part2Ten t={t} b={[R("ten", "part2"), R("further", "part2")]} /> },
    { at: c("k1000"), native: true, el: (t) => <Settings1000 t={t} b={[R("thousand", "k1000"), R("settings", "k1000"), R("day", "k1000")]} /> },
    { at: c("trades"), native: true, el: (t) => <Trades358 t={t} roll={ROLL} b={[R("trades", "trades")]} /> },
    { at: c("survivor"), native: true, el: (t) => <Survivor12 t={t} b={[R("survivor", "survivor"), R("opening", "survivor")]} /> },
    { at: c("unseen"), native: true, el: (t) => <Unseen2 t={t} b={[R("two", "unseen"), R("years", "unseen"), R("never", "unseen")]} /> },
    { at: c("q"), native: true, el: (t) => <RealLucky t={t} b={[R("real", "q"), R("luckiest", "q"), R("thousand", "q")]} /> },
    // pop SFX on {like}: ring burst + heart; LikeFollow is LAST and stays to the end ("see you in part two" = its Part 2 pill)
    { at: L, native: true, el: (t) => <><LikeFollow t={t} bL={0.4} bF={wt("follow", L) - L} /><HitRings t={t} x={760} y={470} c={NEG} R={280} />
      <Svg><Pill x={640} y={130} s="quant finance" size={30} o={rp(t, wt("quant", L) - L)} /><Pill x={1180} y={130} s="model training" size={30} o={rp(t, wt("model", L) - L)} /></Svg></> },
  ]);
} };
