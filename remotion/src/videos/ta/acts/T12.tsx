import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { QMark } from "../story";
import { Fork2, XyzPlug } from "../../carry2/figs/13";
import { PastCone } from "../../orb2/figs/10";
import { LikeFollow, Part2 } from "../../orb/figs/11";
import { LabBuild11, XyzNoCode11, RealHL11, OnChain11, TwoPaths11, Founder11, Ten10 } from "../../exits1/figs/11";
import { Pill, Svg, rp } from "../motifs";
import { ordered } from "../figs/11";
import { HoldFixed, FlipExits, ExitFan, CrossLoses } from "../figs/12";
// 12_close — cues: two lab xyz real chain promise desc founder | part2 held flip rnd exits ways ten dc like bye.  SFX hits: xyz (plug), like (pop).
// Order fixed by the narration: Lab vs .xyz → Hyperliquid +1,600% (small) → past results ≠ promise → link in the description (NO code) → founder + NFA
// → part 2 (fixed 2-week hold → random entries · real exits, every textbook exit, 10×, the death cross loses to a random date) → like and follow LAST → bye.
// Every reused CTA figure is filter-free and prints NO code (checked: Fork2, XyzPlug, *11 copies, PastCone, LikeFollow, Part2). OpenHedge logo never next to a fund logo.
const ID = "12_close";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const T12: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = from) => wt(w, c(after)) - c(from);
  const noth = wt("nothing", c("xyz"));
  const L = c("like");
  return ordered(ID, [
    // the fork lives ~1.4 s: run it ×1.8 so both branches are drawn
    { at: 0, native: true, el: (t) => <Fork2 t={t * 1.8} /> },
    { at: c("lab"), native: true, el: (t) => <LabBuild11 t={t} b={[R("program", "lab"), R("yourself", "lab"), R("openhedge", "lab")]} /> },
    // plug SFX on {xyz}: the plug clicks right away
    { at: c("xyz"), native: true, el: (t) => <XyzPlug t={t} b={[0.45, R("set", "xyz")]} /> },
    { at: noth, native: true, el: (t) => <XyzNoCode11 t={t} b={wt("openhedge", noth) - noth} /> },
    { at: c("real"), native: true, el: (t) => <RealHL11 t={t} b={[R("openhedge", "real"), R("public", "real"), R("hyperliquid", "real"), R("sixteen", "real")]} /> },
    { at: c("chain"), native: true, el: (t) => <OnChain11 t={t} b={[R("linked", "chain"), R("on-chain", "chain")]} /> },
    { at: c("promise"), native: true, el: (t) => <PastCone t={t} b={[99]} /> },
    { at: c("desc"), native: true, el: (t) => <TwoPaths11 t={t} /> },
    { at: c("founder"), native: true, el: (t) => <Founder11 t={t} b={[R("not", "founder")]} /> },
    { at: c("part2"), native: true, el: (t) => <HoldFixed t={t} b={[R("bugs", "part2"), c("held") - c("part2"), R("fixed", "part2", "held"), R("two", "part2", "held"), R("no", "part2", "held")]} /> },
    { at: c("flip"), native: true, el: (t) => <FlipExits t={t} b={[R("flip", "flip"), c("rnd") - c("flip"), c("exits") - c("flip")]} /> },
    { at: c("ways"), native: true, el: (t) => <ExitFan t={t} b={[R("sold", "ways"), R("textbooks", "ways")]} /> },
    { at: c("ten"), native: true, el: (t) => <Ten10 t={t} b={[R("further", "ten")]} /> },
    { at: c("dc"), native: true, el: (t) => <CrossLoses t={t} b={[R("sell", "dc"), R("loses", "dc"), R("random", "dc")]} /> },
    { at: L, native: true, el: (t) => <><LikeFollow t={t} bL={0.5} bF={wt("follow", L) - L} />
      <Svg><Pill x={640} y={130} s="quant finance" size={30} o={rp(t, wt("quant", L) - L)} /><Pill x={1180} y={130} s="model training" size={30} o={rp(t, wt("model", L) - L)} /></Svg></> },
    { at: c("bye"), native: true, el: (t) => <><Part2 t={t} /><QMark t={t} at={0.3} x={1290} y={330} size={170} /></> },
  ]);
} };
