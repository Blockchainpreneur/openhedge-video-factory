import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { QMark } from "../story";
import { Fork2, LabBuild, XyzPlug, XyzNoCode, TwoPaths } from "../../carry2/figs/13";
import { RealHL, OnChain, PastCone } from "../../orb2/figs/10";
import { Part2Close } from "../../orb/figs/12";
import { LikeFollow, Part2 } from "../../orb/figs/11";
import { Part2Reveal } from "../../gpt2/figs/A13";
import { SocialOI, LiqMap } from "../../gpt2/figs/A09";
import { GiantQ, HalfBlind, GiantAsks } from "../figs/12";
import { ordered, mkWt7d as mkWt } from "../figs/10";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["12_close"].words;
const wt = mkWt(WORDS, "12_close");
// 12_close — cues: two lab xyz real up chain promise desc founder | part2 blind only p2 social oi liq tenx verdict exp | like bye.  Hard hits: xyz, like.
// No referral/invite code anywhere: the reused CTA figures draw only "Lab", ".xyz", "OpenHedge Lab", "OpenHedge.xyz", "link in the description".
export const P12: Act = { id: "12_close", build: (c) => {
  const R = (w: string, after: string, from = after) => wt(w, c(after)) - c(from);
  const noth = wt("nothing", c("xyz"));
  return ordered("12_close", [
    // the fork lives < 1 s: run it ×1.8 so both branches are drawn
    { at: 0, native: true, el: (t) => <Fork2 t={t * 1.8} /> },
    { at: c("lab"), native: true, el: (t) => <LabBuild t={t} b={[R("program", "lab"), R("yourself", "lab"), R("openhedge", "lab")]} /> },
    // the plug SFX fires on {xyz}: the plug clicks right away
    { at: c("xyz"), native: true, el: (t) => <XyzPlug t={t} b={[0.45, R("set", "xyz")]} /> },
    { at: noth, native: true, el: (t) => <XyzNoCode t={t} b={wt("openhedge", noth) - noth} /> },
    { at: c("real"), native: true, el: (t) => <RealHL t={t} b={[R("openhedge", "real"), R("public", "real"), R("hyperliquid", "real"), c("up") - c("real") + R("sixteen", "up")]} /> },
    { at: c("chain"), native: true, el: (t) => <OnChain t={t} b={[R("linked", "chain"), R("on-chain", "chain")]} /> },
    { at: c("promise"), native: true, el: (t) => <PastCone t={t} b={[R("real", "promise")]} /> },
    { at: c("desc"), native: true, el: (t) => <TwoPaths t={t} /> },
    { at: c("founder"), native: true, el: (t) => <Part2Close t={t} b={[0, R("not", "founder"), 99]} /> },
    { at: c("part2"), native: true, el: (t) => <GiantQ t={t} b={[R("question", "part2")]} /> },
    { at: c("blind"), native: true, el: (t) => <HalfBlind t={t} b={[R("half", "blind"), c("only") - c("blind"), R("volume", "only", "blind"), R("positioning", "only", "blind"), R("crowd", "only", "blind")]} /> },
    { at: c("p2"), native: true, el: (t) => <Part2Reveal t={t} bN={0.2} b10={99} /> },
    { at: c("social"), native: true, el: (t) => <SocialOI t={t} beats={[c("oi") - c("social")]} /> },
    { at: c("liq"), native: true, el: (t) => <LiqMap t={t * 1.2} beats={[99]} /> },
    { at: c("tenx"), native: true, el: (t) => <Part2Reveal t={t + 0.8} bN={-1} b10={0.85} /> },
    { at: c("verdict"), native: true, el: (t) => <GiantAsks t={t} b={[R("which", "verdict"), R("more", "exp", "verdict")]} /> },
    { at: c("like"), native: true, el: (t) => <LikeFollow t={t} bL={0.95} bF={1.35} /> },
    { at: c("bye"), native: true, el: (t) => <><Part2 t={t} /><QMark t={t} at={0.3} x={1290} y={330} size={170} /></> },
  ]);
} };
