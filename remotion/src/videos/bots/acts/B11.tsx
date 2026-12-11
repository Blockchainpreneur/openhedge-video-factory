import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Fork2, XyzPlug } from "../../carry2/figs/13";
import { PastCone } from "../../orb2/figs/10";
import { LikeFollow } from "../../gpt2/figs/A13";
import { LabBuild11, XyzNoCode11, RealHL11, OnChain11, TwoPaths11, Founder11, Ten10 } from "../../exits1/figs/11";
import { Pill, Svg, rp } from "../motifs";
import { ordered } from "../figs/10";
import { One11, Part2_11, Humans11, Q11 } from "../figs/11";
// 11_close — cues: two lab xyz real one chain promise desc founder | part2 bots humans names ten q like bye.  SFX hits: xyz (plug), like (pop).
// Order fixed by the narration: Lab vs .xyz → Hyperliquid +1,600% (small, own public account, on-chain ledger) → one account = treat it like a champion,
// check it → every trade on-chain → past results aren't a promise → link in the description (NO code) → founder + not financial advice → part 2
// (bots have no names → 25 anonymous investor rings × 40 filing ticks, one crowned → 10× → crowd vs champion "?") → like and follow LAST (through "see you in part two").
// Reused CTA figures are filter-free and print NO code: Fork2, XyzPlug (carry2/13, no OHIcon), exits1/11 copies, PastCone (its "≠" pill covered), LikeFollow.
// Hyperliquid logo only inside RealHL11 (the own-account line). OpenHedge mark never next to a fund logo.
const ID = "11_close";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const B11: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = from) => wt(w, c(after)) - c(from);
  const noth = wt("nothing", c("xyz"));
  const ev = wt("every", c("chain"));
  const L = c("like");
  return ordered(ID, [
    // the fork lives ~1 s: run it ×1.8 so both branches are drawn
    { at: 0, native: true, el: (t) => <Fork2 t={t * 1.8} /> },
    { at: c("lab"), native: true, el: (t) => <LabBuild11 t={t} b={[R("program", "lab"), R("yourself", "lab"), R("openhedge", "lab")]} /> },
    // plug SFX on {xyz}: the plug clicks right away
    { at: c("xyz"), native: true, el: (t) => <XyzPlug t={t} b={[0.45, R("set", "xyz")]} /> },
    { at: noth, native: true, el: (t) => <XyzNoCode11 t={t} b={wt("openhedge", noth) - noth} /> },
    { at: c("real"), native: true, el: (t) => <RealHL11 t={t} b={[R("openhedge", "real"), R("public", "real"), R("hyperliquid", "real"), R("sixteen", "real")]} /> },
    { at: c("one"), native: true, el: (t) => <One11 t={t} b={[R("one", "one"), R("champion", "one"), c("chain") - c("one")]} /> },
    { at: ev, native: true, el: (t) => <OnChain11 t={t} b={[0.1, wt("on-chain", ev) - ev]} /> },
    { at: c("promise"), native: true, // PastCone's own pill prints "≠" which Geist lacks: cover it with the spelled-out pill
      el: (t) => <><PastCone t={t} b={[99]} /><Svg><Pill x={1400} y={170} s="past results aren't a promise" size={30} o={rp(t, 0.2)} /></Svg></> },
    { at: c("desc"), native: true, el: (t) => <TwoPaths11 t={t} /> },
    { at: c("founder"), native: true, el: (t) => <Founder11 t={t} b={[R("not", "founder")]} /> },
    { at: c("part2"), native: true, el: (t) => <Part2_11 t={t} b={[R("part", "part2"), R("bugs", "part2"), c("bots") - c("part2"), R("names", "part2", "bots")]} /> },
    { at: c("humans"), native: true, el: (t) => <Humans11 t={t} b={[R("twenty-five", "humans"), R("famous", "humans"), R("filing", "humans"), R("ten", "humans"), c("names") - c("humans")]} /> },
    { at: c("ten"), native: true, el: (t) => <Ten10 t={t} b={[R("further", "ten")]} /> },
    { at: c("q"), native: true, el: (t) => <Q11 t={t} /> },
    // pop SFX on {like}: LikeFollow is LAST and stays to the end of the act ("see you in part two" = its Part 2 pill)
    { at: L, native: true, el: (t) => <><LikeFollow t={t} bL={0.5} bF={wt("follow", L) - L} />
      <Svg><Pill x={640} y={130} s="quant finance" size={30} o={rp(t, wt("quant", L) - L)} /><Pill x={1180} y={130} s="model training" size={30} o={rp(t, wt("model", L) - L)} /></Svg></> },
  ]);
} };
