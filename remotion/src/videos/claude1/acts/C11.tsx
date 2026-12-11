import React from "react";
import type { Act } from "./index";
import { mkWt } from "./wt";
import { Fork2, LabBuild, XyzPlug, XyzNoCode, TwoPaths } from "../../carry2/figs/13";
import { Part2Close } from "../../orb/figs/12";
import { LikeFollow } from "../../gpt2/figs/A13";
import { RealHL, OnChain, PastCone } from "../../orb2/figs/10";
import { NotMuseum, ThirdBacktest, ForwardLoop, Stamped, SmallReal, TenX, ProveDie, ByeClock } from "../figs/11";
// 11_close — cues: two lab xyz real chain promise desc founder part2 loopx stamp cap ten dies like bye (hits: xyz, like)
export const C11: Act = { id: "11_close", build: (c) => {
  const wt = mkWt("11_close");
  const R = (w: string, cue: string, from = cue) => wt(w, c(cue)) - c(from);
  const noth = wt("nothing", c("xyz")), but = wt("but", c("promise"));
  return [
    { at: 0, native: true, el: (t) => <Fork2 t={t} /> },
    { at: c("lab"), native: true, el: (t) => <LabBuild t={t} b={[R("program", "lab"), R("yourself", "lab"), R("openhedge", "lab")]} /> },
    // strong hit on {xyz}: the plug clicks right away
    { at: c("xyz"), native: true, el: (t) => <XyzPlug t={t} b={[0.4, R("set", "xyz")]} /> },
    { at: noth, native: true, el: (t) => <XyzNoCode t={t} b={wt("openhedge", noth) - noth} /> },
    { at: c("real"), native: true, el: (t) => <RealHL t={t} b={[R("openhedge", "real"), R("public", "real"), R("hyperliquid", "real"), R("sixteen", "real")]} /> },
    { at: c("chain"), native: true, el: (t) => <OnChain t={t} b={[R("linked", "chain"), R("on-chain", "chain")]} /> },
    { at: c("promise"), native: true, el: (t) => <PastCone t={t} b={[99]} /> },
    { at: but, native: true, el: (t) => <NotMuseum t={t} b={wt("museum", but) - but} /> },
    { at: c("desc"), native: true, el: (t) => <TwoPaths t={t} /> },
    { at: c("founder"), native: true, el: (t) => <Part2Close t={t} b={[0, R("not", "founder"), 99]} /> },
    { at: c("part2"), native: true, el: (t) => <ThirdBacktest t={t} b={[R("part", "part2"), R("third", "part2")]} /> },
    { at: c("loopx"), native: true, el: (t) => <ForwardLoop t={t} b={[R("same", "loopx"), R("claude", "loopx"), R("score", "loopx"), R("refines", "loopx"), R("pointed", "loopx"), R("exist", "loopx")]} /> },
    { at: c("stamp"), native: true, el: (t) => <Stamped t={t} b={[R("timestamped", "stamp"), R("logged", "stamp"), R("known", "stamp")]} /> },
    { at: c("cap"), native: true, el: (t) => <SmallReal t={t} b={[R("small", "cap"), R("long", "cap")]} /> },
    { at: c("ten"), native: true, el: (t) => <TenX t={t} b={[R("ten", "ten"), R("nothing", "ten")]} /> },
    { at: c("dies"), native: true, el: (t) => <ProveDie t={t} b={[R("proves", "dies"), R("dies", "dies")]} /> },
    // strong hit on {like}
    { at: c("like"), native: true, el: (t) => <LikeFollow t={t} bL={0.55} bF={R("follow", "like") + 0.3} /> },
    { at: c("bye"), native: true, el: (t) => <ByeClock t={t} b={[R("future", "bye"), R("claude", "bye")]} /> },
  ];
} };
