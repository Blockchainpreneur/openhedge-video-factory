import React from "react";
import type { Act } from "./index";
import { mkWt } from "./wt";
import { Riddle } from "../story";
import { NeedleFan, NeedlePile, PastSearch, AgentCore, FundsPhyllo, VaultQ } from "../figs/08";
import { ConvexRails, PlugAgent } from "../../carry2/figs/09";
import { Hero, Strike, Svg } from "../../carry2/figs/05";

const wt = mkWt("08_needle");
// 08_needle — cues: needle t055 chosen lb31 pile bridge oh funds plug q.  Strong hits: lb31 (needle collapses on the cue), plug (click ≈ cue + 0.3).
export const C08: Act = { id: "08_needle", build: (c) => {
  const fan = { family: wt("same", 0), nudge: wt("nudged", 0), t055: c("t055"), t055n: wt("zero", c("t055")), chosen: c("chosen"), chosenN: wt("zero", c("chosen")),
    lb31: c("lb31"), lb31N: wt("zero", c("lb31")), first: wt("first", c("pile")), last: wt("last", c("pile")) };
  const P = wt("it's", c("pile")); const pile = { pile: wt("pile", P) - P, needles: wt("needles", P + 1) - P };
  const B = c("bridge"); const past = { past: wt("past", B) - B, you: wt("needle", B) - B };
  const O = c("oh"); const oh = { oh: wt("openhedge", O) - O, hunt: wt("hunt", O) - O };
  const F = c("funds"); const funds = { hundred: wt("top", F) - F, filter: wt("filters", F) - F, keep: wt("takes", F) - F };
  const M = wt("most", F); const rails = [wt("asymmetric", M) - M, wt("hard", M) - M];
  const PL = c("plug") - 0.25; const code = wt("code", c("plug")) - PL;
  const Q = c("q"); const vq = { code: wt("code", Q) - Q, none: wt("none", Q) - Q, question: wt("question", Q) - Q, mem: wt("kept", Q) - Q };
  const riddle = wt("did", Q);
  return [
    { at: 0, native: true, el: (t) => <NeedleFan t={t} b={fan} /> },
    { at: P, native: true, el: (t) => <NeedlePile t={t} b={pile} /> },
    // MID CTA — the past always has a needle → the OpenHedge agent
    { at: B, native: true, el: (t) => <PastSearch t={t} b={past} /> },
    { at: O, native: true, el: (t) => <AgentCore t={t} b={oh} /> },
    { at: F, native: true, el: (t) => <FundsPhyllo t={t} b={funds} /> },
    { at: M, native: true, el: (t) => <ConvexRails t={t} b={rails} /> },
    { at: PL, native: true, el: (t) => <><PlugAgent t={t} at={0} /><Svg><g opacity={1 - Math.max(0, Math.min(1, (t - 1.8) / 0.4))}><Hero x={300} y={300} s="</>" size={120} c="#fff" /><Strike t={t} at={code} x={300} y={258} s={90} /></g></Svg></> },
    // the question that kept me up: did Claude already know?
    { at: Q, native: true, el: (t) => <VaultQ t={t} b={vq} /> },
    { at: riddle, native: true, el: (t) => <Riddle t={t} /> },
  ];
} };
