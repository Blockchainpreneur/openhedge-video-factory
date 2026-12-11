import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Fork2, XyzPlug } from "../../carry2/figs/13";
import { LikeFollow } from "../../gpt2/figs/A13";
import { LabBuild11, XyzNoCode11, TwoPaths11, Founder11 } from "../../exits1/figs/11";
import { Pill, Svg, rp } from "../motifs";
import { ordered } from "../../bots/figs/10";
import { RealHL10, Chain10, NoPromise10, Part2Ten, Sub90, ThankLater, Candles24, SkillOrGeo } from "../figs/10";
// 10_close — cues: two lab xyz real chain promise desc founder | part2 sub thank test q like bye (dur 48.1 s).  SFX hits: xyz (plug), like (pop).
// Order fixed by the narration (as ../bots/acts/B11.tsx): Lab vs .xyz → Hyperliquid +1,600% (small, own public account) → every trade on-chain →
// past results aren't a promise → link in the description (NO code) → founder + not financial advice → part 2 (10×, the subscriber's 90%,
// 2.4 million candles, skill or geometry?) → like and follow LAST (through "see you in part two").
// Reused CTA figures are filter-free and print NO code (Fork2, XyzPlug, LabBuild11, XyzNoCode11, TwoPaths11, Founder11, LikeFollow);
// the Hyperliquid logo only inside RealHL10; neutral ledger / chain / cone (no invented data).
const ID = "10_close";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const O10: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = c(from)) => wt(w, after) - c(from);
  const noth = wt("nothing", c("xyz"));
  const L = c("like");
  return ordered(ID, [
    // the fork lives ~1.3 s: run it ×1.8 so both branches are drawn
    { at: 0, native: true, el: (t) => <Fork2 t={t * 1.8} /> },
    { at: c("lab"), native: true, el: (t) => <LabBuild11 t={t} b={[R("program", "lab"), R("yourself", "lab"), R("openhedge", "lab")]} /> },
    // plug SFX on {xyz}: the plug clicks right away
    { at: c("xyz"), native: true, el: (t) => <XyzPlug t={t} b={[0.45, R("set", "xyz")]} /> },
    { at: noth, native: true, el: (t) => <XyzNoCode11 t={t} b={wt("openhedge", noth) - noth} /> },
    { at: c("real"), native: true, el: (t) => <RealHL10 t={t} b={[0, R("public", "real"), R("hyperliquid", "real"), R("sixteen", "real")]} /> },
    { at: c("chain"), native: true, el: (t) => <Chain10 t={t} b={[R("on-chain", "chain"), R("trust", "chain")]} /> },
    { at: c("promise"), native: true, el: (t) => <NoPromise10 t={t} /> },
    // "the code and the link are in the description": the LINK pill only — never a code on screen
    { at: c("desc"), native: true, el: (t) => <TwoPaths11 t={t} /> },
    { at: c("founder"), native: true, el: (t) => <Founder11 t={t} b={[R("not", "founder")]} /> },
    { at: c("part2"), native: true, el: (t) => <Part2Ten t={t} b={[R("ten", "part2"), R("further", "part2")]} /> },
    { at: c("sub"), native: true, el: (t) => <Sub90 t={t} b={[R("subscriber", "sub"), R("ninety", "sub"), R("time", "sub")]} /> },
    { at: c("thank"), native: true, el: (t) => <ThankLater t={t} b={[R("thank", "thank")]} /> },
    { at: c("test"), native: true, el: (t) => <Candles24 t={t} b={[R("two", "test"), R("million", "test"), R("candles", "test")]} /> },
    { at: c("q"), native: true, el: (t) => <SkillOrGeo t={t} b={[R("ninety", "q"), R("skill", "q"), R("geometry", "q")]} /> },
    // pop SFX on {like}: LikeFollow is LAST and stays to the end of the act ("see you in part two" = its Part 2 pill)
    { at: L, native: true, el: (t) => <><LikeFollow t={t} bL={0.5} bF={wt("follow", L) - L} />
      <Svg><Pill x={640} y={130} s="quant finance" size={30} o={rp(t, wt("quant", L) - L)} /><Pill x={1180} y={130} s="model training" size={30} o={rp(t, wt("model", L) - L)} /></Svg></> },
  ]);
} };
