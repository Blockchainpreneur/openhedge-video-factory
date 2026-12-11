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
import { StillBugs, OneVsOne, Bots13, Champion } from "../figs/13";
// 13_close — cues: two lab xyz real chain promise desc founder | part2 one million ten die fight x10 champ like bye.  SFX hits: xyz (plug), like (pop).
// Order fixed by the narration: Lab vs .xyz → Hyperliquid +1,600% (small) → past results ≠ promise → link in the description (NO code) → founder + NFA
// → part 2 (one strategy vs one twin → a million bots on ten futures, the worst half dies monthly, every survivor vs the random twin, 10×, the champion "?")
// → like and follow LAST → bye.  Reused CTA figures are filter-free and print NO code (checked: Fork2, XyzPlug, *11 copies, PastCone, LikeFollow, Part2, Ten10 with its pill hidden).
const ID = "13_close";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const B13: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = from) => wt(w, c(after)) - c(from);
  const noth = wt("nothing", c("xyz"));
  const L = c("like");
  const M = c("million");
  const m = (w: string, after: string) => wt(w, c(after)) - M;
  const bb = { part: m("part", "million"), million: m("million", "million"), bots: m("bots", "million"), ten: m("ten", "ten"), month: m("month", "die"), half: m("half", "die"), dies: m("dies", "die"),
    survivor: m("survivor", "fight"), random: m("random", "fight") };
  return ordered(ID, [
    // the fork lives ~1 s: run it ×1.8 so both branches are drawn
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
    { at: c("part2"), native: true, el: (t) => <StillBugs t={t} b={[R("bugs", "part2")]} /> },
    { at: c("one"), native: true, el: (t) => <OneVsOne t={t} b={[R("one", "one"), R("strategy", "one"), R("against", "one"), R("random", "one")]} /> },
    // 1,000,000 lands just before "million" and holds until the ten markets appear
    { at: M, native: true, el: (t) => <Bots13 t={t} b={bb} /> },
    { at: c("x10"), native: true, el: (t) => <Ten10 t={t} b={[99]} /> },
    { at: c("champ"), native: true, el: (t) => <Champion t={t} b={[R("champion", "champ"), R("nobody", "champ")]} /> },
    { at: L, native: true, el: (t) => <><LikeFollow t={t} bL={0.5} bF={wt("follow", L) - L} />
      <Svg><Pill x={640} y={130} s="quant finance" size={30} o={rp(t, wt("quant", L) - L)} /><Pill x={1180} y={130} s="model training" size={30} o={rp(t, wt("model", L) - L)} /></Svg></> },
    { at: c("bye"), native: true, el: (t) => <><Part2 t={t} /><QMark t={t} at={0.3} x={1290} y={330} size={170} /></> },
  ]);
} };
