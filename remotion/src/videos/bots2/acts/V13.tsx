// 13_close — CTA + part 2 + like/follow LAST (dur 45.0 s). Wiring copied from ../../bots/acts/B11.tsx.
// SFX cues: two transition (fork), lab, xyz plug (plug clicks on the cue), real shutter (public account + Hyperliquid), chain laser (on-chain blocks),
// promise, desc (link pill, NO code), part2 riser ("Part 2"), frz ice (v2 freezes), q riser ("?"), like pop (LikeFollow), bye.
// Reused CTA figures are filter-free and print NO code. Hyperliquid logo only inside RealHL11. OpenHedge never next to a fund logo.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Fork2, XyzPlug } from "../../carry2/figs/13";
import { PastCone } from "../../orb2/figs/10";
import { LikeFollow } from "../../gpt2/figs/A13";
import { LabBuild11, XyzNoCode11, RealHL11, OnChain11, TwoPaths11, Founder11, Ten10 } from "../../exits1/figs/11";
import { ordered } from "../../bots/figs/10";
import { Pill, Svg, rp } from "../../bots/motifs";
import { Part2_13, Frz13, Q13 } from "../figs/13";

const ID = "13_close";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const V13: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = from) => wt(w, c(after)) - c(from);
  const noth = wt("nothing", c("xyz"));
  const ten = wt("ten", c("part2"));
  const L = c("like");
  const F = "frz";
  return ordered(ID, [
    // two · the fork lives ~1 s: run it ×1.8 so both branches are drawn
    { at: 0, native: true, el: (t) => <Fork2 t={t * 1.8} /> },
    { at: c("lab"), native: true, el: (t) => <LabBuild11 t={t} b={[R("program", "lab"), R("yourself", "lab"), R("openhedge", "lab")]} /> },
    // plug SFX on {xyz}: the plug clicks right away; "set and forget" on "set"
    { at: c("xyz"), native: true, el: (t) => <XyzPlug t={t} b={[0.45, R("set", "xyz")]} /> },
    { at: noth, native: true, el: (t) => <XyzNoCode11 t={t} b={wt("openhedge", noth) - noth} /> },
    // shutter on {real}: own public account, Hyperliquid logo, "+1,600%" small on "sixteen"
    { at: c("real"), native: true, el: (t) => <RealHL11 t={t} b={[R("openhedge", "real"), R("public", "real"), R("hyperliquid", "real"), R("sixteen", "real")]} /> },
    // laser on {chain}: every trade on-chain
    { at: c("chain"), native: true, el: (t) => <OnChain11 t={t} b={[0.1, R("on-chain", "chain")]} /> },
    { at: c("promise"), native: true, // PastCone's own pill prints "≠" which Geist lacks: cover it with the spelled-out pill
      el: (t) => <><PastCone t={t} b={[99]} /><Svg><Pill x={1400} y={170} s="past results aren't a promise" size={30} o={rp(t, 0.2)} /></Svg></> },
    // desc · link in the description (NO code)
    { at: c("desc"), native: true, el: (t) => <TwoPaths11 t={t} /> },
    { at: c("founder"), native: true, el: (t) => <Founder11 t={t} b={[R("not", "founder")]} /> },
    // part2 · RISER: "Part 2" + blueprint rings; "10×" on "ten"
    { at: c("part2"), native: true, el: (t) => <Part2_13 t={t} b={[R("part", "part2")]} /> },
    { at: ten, native: true, el: (t) => <Ten10 t={t} b={[wt("further", ten) - ten]} /> },
    // frz/fwd/fails · ICE: v2 frozen; empty months roll in on fwd; "logged", "month by month"; "failures included"
    { at: c(F), native: true, el: (t) => <Frz13 t={t} b={[R("frozen", F), c("fwd") - c(F), R("logged", F, "fwd"), R("month", F, "fwd"), c("fails") - c(F), R("failure", F, "fails")]} /> },
    // q · RISER: team vs LockBox with the "?"
    { at: c("q"), native: true, el: (t) => <Q13 t={t} b={[R("team", "q"), R("win", "q"), R("cheat", "q")]} /> },
    // pop SFX on {like}: LikeFollow is LAST and stays to the end of the act (bye)
    { at: L, native: true, el: (t) => <><LikeFollow t={t} bL={0.5} bF={wt("follow", L) - L} />
      <Svg><Pill x={640} y={130} s="quant finance" size={30} o={rp(t, wt("quant", L) - L)} /><Pill x={1180} y={130} s="model training" size={30} o={rp(t, wt("model", L) - L)} /></Svg></> },
  ]);
} };
