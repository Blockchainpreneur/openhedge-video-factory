import React from "react";
import type { Act } from "./index";
import { mkWt } from "./wt";
import { Roadmap, Riddle } from "../story";
import { CutoffLine, Weights, AskClaude, PriceGauge, KnownPath, ThirdVault, ArcQuote, Bluff, Steer, NotEqual, VaultCode } from "../figs/09";

const wt = mkWt("09_memory");
// 09_memory — cues: step cutoff inside weights ask est real bybit high conf third stop quote bluff matter wrong whyq.
// Strong hits: real (the needle lands on the cue), third (arc + burst), quote (burst + typing), whyq (Riddle lands on the cue).
export const C09: Act = { id: "09_memory", build: (c) => {
  const rel = (x: number, from: string) => x - c(from);
  const cut = { text: rel(wt("internet", c("cutoff")), "cutoff"), cut: rel(wt("cutoff", c("cutoff")), "cutoff"), inside: rel(wt("inside", c("inside")), "cutoff"), locked: rel(wt("locked", c("inside")), "cutoff"), remember: rel(wt("remember", c("inside")), "cutoff") };
  const wg = { scan: 0.15, pass: rel(wt("code", c("weights")), "weights"), weights: rel(wt("weights", c("weights")), "weights") };
  const ask = { locked: rel(wt("locked", c("ask")), "ask"), asked: rel(wt("asked", c("ask")), "ask"), q: rel(wt("what", c("ask")), "ask"), dates: rel(wt("two", c("ask")), "ask") };
  const est = { band: rel(wt("fifty-nine", c("est")), "est"), bandN: rel(wt("thousand", c("est")), "est"), real: rel(c("real"), "est"), realFrom: rel(wt("sixty-one", c("real")), "est"), realLand: rel(wt("one", c("real")), "est") };
  const kn = { bybit: rel(wt("bybit", c("bybit")), "bybit"), date: rel(wt("february", c("bybit")), "bybit"), high: rel(c("high"), "bybit"), highN: rel(wt("eight", c("high")), "bybit"),
    conf: [rel(c("conf"), "bybit"), rel(wt("labeled", c("conf")) + 0.15, "bybit"), rel(wt("high", c("conf")), "bybit")] };
  const thirty = wt("thirty-two", c("third")); const third = { from: rel(thirty, "third") - 1.0, land: rel(thirty, "third") };
  const aq = { ends: rel(wt("ends", c("stop")), "stop"), early: rel(wt("early-to-mid", c("stop")), "stop"), quote: rel(c("quote"), "stop"), typeFrom: rel(wt("i", c("quote") + 0.5), "stop"), typeTo: rel(wt("one", c("quote")) + 0.3, "stop") };
  const bl = { bluff: rel(wt("bluff", c("bluff")), "bluff"), deck: rel(wt("pitch", c("bluff")), "bluff"), learn: rel(wt("learn", c("bluff")), "bluff") };
  const st = { steer: rel(wt("steer", c("matter")), "matter"), dunno: rel(wt("genuinely", c("matter")), "matter") };
  const RM = wt("remembering", c("matter")); const r = (w: string) => wt(w, RM) - RM;
  const ne = { rally: r("rally"), neq: r("isn't"), reason: r("reasoning"), therefore: r("therefore"), mom: r("momentum") };
  const vc = { code: rel(wt("code", c("wrong")), "wrong"), settle: rel(wt("settle", c("wrong")), "wrong") };
  return [
    { at: 0, native: true, el: (t) => <Roadmap t={t} step={5} /> },
    { at: c("cutoff"), native: true, el: (t) => <CutoffLine t={t} b={cut} /> },
    { at: c("weights"), native: true, el: (t) => <Weights t={t} b={wg} /> },
    { at: c("ask"), native: true, el: (t) => <AskClaude t={t} b={ask} /> },
    { at: c("est"), native: true, el: (t) => <PriceGauge t={t} b={est} /> },
    { at: c("bybit"), native: true, el: (t) => <KnownPath t={t} b={kn} /> },
    { at: c("third"), native: true, el: (t) => <ThirdVault t={t} b={third} /> },
    { at: c("stop"), native: true, el: (t) => <ArcQuote t={t} b={aq} /> },
    { at: c("bluff"), native: true, el: (t) => <Bluff t={t} b={bl} /> },
    { at: c("matter"), native: true, el: (t) => <Steer t={t} b={st} /> },
    { at: RM, native: true, el: (t) => <NotEqual t={t} b={ne} /> },
    { at: c("wrong"), native: true, el: (t) => <VaultCode t={t} b={vc} /> },
    { at: c("whyq"), native: true, el: (t) => <Riddle t={t} /> },
  ];
} };
