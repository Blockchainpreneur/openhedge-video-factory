import React from "react";
import type { Act } from "./index";
import { mkWt } from "./wt";
import { Fork2, LabBuild, XyzPlug, XyzNoCode, TwoPaths } from "../../carry2/figs/13";
import { GapLevels, HubNet, RiskPriced, TenX } from "../../carry2/figs/12";
import { Part2 } from "../../orb/figs/11";
import { Part2Close } from "../../orb/figs/12";
import { LikeFollow } from "../../gpt2/figs/A13";
import { RealHL, OnChain, PastCone } from "../../orb2/figs/10";
import { NotScreenshot, SameCoin, LessMore, GreedyRebuilt } from "../figs/10";
// 10_close — cues: two lab xyz real chain promise desc founder part2 gap less more test risk twin ten like bye
export const K10: Act = { id: "10_close", build: (c) => {
  const wt = mkWt("10_close");
  const R = (w: string, cue: string, from = cue) => wt(w, c(cue)) - c(from);
  const noth = wt("nothing", c("xyz")), but = wt("but", c("promise"));
  return [
    { at: 0, native: true, el: (t) => <Fork2 t={t} /> },
    { at: c("lab"), native: true, el: (t) => <LabBuild t={t} b={[R("program", "lab"), R("yourself", "lab"), R("openhedge", "lab")]} /> },
    // strong hit on {xyz}: the plug clicks right away
    { at: c("xyz"), native: true, el: (t) => <XyzPlug t={t} b={[0.4, R("set", "xyz")]} /> },
    { at: noth, native: true, el: (t) => <XyzNoCode t={t} b={wt("openhedge", noth) - noth} /> },
    { at: c("real"), native: true, el: (t) => <RealHL t={t} b={[0.25, R("public", "real"), R("hyperliquid", "real"), R("sixteen", "real")]} /> },
    { at: c("chain"), native: true, el: (t) => <OnChain t={t} b={[R("linked", "chain"), R("on-chain", "chain")]} /> },
    { at: c("promise"), native: true, el: (t) => <PastCone t={t} b={[99]} /> },
    { at: but, native: true, el: (t) => <NotScreenshot t={t} b={wt("screenshot", but) - but} /> },
    { at: c("desc"), native: true, el: (t) => <TwoPaths t={t} /> },
    { at: c("founder"), native: true, el: (t) => <Part2Close t={t} b={[0, R("not", "founder"), 99]} /> },
    { at: c("part2"), native: true, el: (t) => <GapLevels t={t} /> },
    { at: c("gap"), native: true, el: (t) => <SameCoin t={t} b={[0.6, R("thirty", "gap")]} /> },
    { at: c("less"), native: true, el: (t) => <LessMore t={t} b={[R("less", "less"), R("hyperliquid", "more", "less"), R("double", "more", "less")]} /> },
    { at: c("test"), native: true, el: (t) => <HubNet t={t} b={R("every", "test")} /> },
    { at: c("risk"), native: true, el: (t) => <RiskPriced t={t} /> },
    { at: c("twin"), native: true, el: (t) => <GreedyRebuilt t={t} b={R("survives", "twin")} /> },
    { at: c("ten"), native: true, el: (t) => <TenX t={t} /> },
    // strong hit on {like}
    { at: c("like"), native: true, el: (t) => <LikeFollow t={t} bL={0.55} bF={R("follow", "like") + 0.3} /> },
    { at: c("bye"), native: true, el: (t) => <Part2 t={t} /> },
  ];
} };
