import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Fork2, LabBuild, XyzPlug, XyzNoCode, TwoPaths } from "../../carry2/figs/13";
import { KnifeEdge, Fill935, BarZoom, TickTape, YearsRaster, Price, Replay, ThreeX10, Part2, LikeFollow } from "../../orb/figs/11";
import { Part2Close } from "../../orb/figs/12";
import { RealHL, OnChain, PastCone, Cheaper } from "../figs/10";
import { mkWt } from "./P07";
const wt = mkWt((CUES as unknown as Record<string, { words: [number, string][] }>)["10_close"].words, "10_close");
// 10_close — cues: two lab xyz real chain promise desc founder part2 fill bars buy price cheap replay like bye
export const P10: Act = { id: "10_close", build: (c) => {
  const R = (w: string, after: string, from = after) => wt(w, c(after)) - c(from);
  const noth = wt("nothing", c("xyz")), yrs = wt("twenty", c("buy")), ten = wt("ten", c("replay"));
  return [
    { at: 0, native: true, el: (t) => <Fork2 t={t} /> },
    { at: c("lab"), native: true, el: (t) => <LabBuild t={t} b={[R("program", "lab"), R("yourself", "lab"), R("openhedge", "lab")]} /> },
    // the plug SFX fires on {xyz}: the plug clicks right away
    { at: c("xyz"), native: true, el: (t) => <XyzPlug t={t} b={[0.45, R("set", "xyz")]} /> },
    { at: noth, native: true, el: (t) => <XyzNoCode t={t} b={wt("openhedge", noth) - noth} /> },
    { at: c("real"), native: true, el: (t) => <RealHL t={t} b={[R("openhedge", "real"), R("public", "real"), R("hyperliquid", "real"), R("sixteen", "real")]} /> },
    { at: c("chain"), native: true, el: (t) => <OnChain t={t} b={[R("linked", "chain"), R("on-chain", "chain")]} /> },
    { at: c("promise"), native: true, el: (t) => <PastCone t={t} b={[R("real", "promise")]} /> },
    { at: c("desc"), native: true, el: (t) => <TwoPaths t={t} /> },
    { at: c("founder"), native: true, el: (t) => <Part2Close t={t} b={[0, R("not", "founder"), 99]} /> },
    { at: c("part2"), native: true, el: (t) => <KnifeEdge t={t} b={R("question", "part2")} /> },
    { at: c("fill"), native: true, el: (t) => <Fill935 t={t} b={R("nine", "fill")} /> },
    { at: c("bars"), native: true, el: (t) => <BarZoom t={t} b={0.7} /> },
    { at: c("buy"), native: true, el: (t) => <TickTape t={t} b={[R("bid", "buy"), R("tqqq", "buy")]} /> },
    { at: yrs, native: true, el: (t) => <YearsRaster t={t} /> },
    { at: c("price"), native: true, el: (t) => <Price t={t} /> },
    { at: c("cheap"), native: true, el: (t) => <Cheaper t={t} /> },
    { at: c("replay"), native: true, el: (t) => <Replay t={t} b={R("spread", "replay")} /> },
    { at: ten, native: true, el: (t) => <ThreeX10 t={t} b={0.2} /> },
    { at: c("like"), native: true, el: (t) => <LikeFollow t={t} bL={0.7} bF={R("follow", "like")} /> },
    { at: c("bye"), native: true, el: (t) => <Part2 t={t} /> },
  ];
} };
