import React from "react";
import type { Act } from "./index";
import { mkWt } from "./wt";
import { Roadmap } from "../story";
import { HillClimb, Overfit, LostHold, Iris, Swap, NoiseTwins, OpusApi, TokenRing, ZeroCode, FiveRise, KnowArc, MoneyWrong } from "../figs/02";
// 02_setup — cues who over bet opus real zero road r1…r5 joke. A change every ~1.5–2 s; hard hit on road.
export const C02: Act = { id: "02_setup", build: (c) => {
  const wt = mkWt("02_setup");
  const last = wt("last", 0), dumb = wt("dumb", 0), hunt = wt("hunt", 0), btc = wt("bitcoin", hunt);
  const over = c("over"), of = wt("overfit", over), hard = wt("hard", over), lost = wt("lost", over), hold = wt("holding", lost);
  const bet = c("bet"), myb = wt("bet", bet), cam = wt("camera", bet), swap = wt("swap", bet), real = wt("real", swap), lang = wt("language", swap);
  const nothing = wt("nothing", swap), noise = wt("noise", nothing);
  const opus = c("opus"), search = wt("searcher", opus), claude = wt("claude", opus), op = wt("opus", claude), api = wt("api", opus);
  const rl = c("real"), calls = wt("calls", rl), bills = wt("bills", rl);
  const zero = c("zero"), z = wt("zero", zero), allowed = wt("allowed", zero);
  const road = c("road"), nasty = wt("nastier", road);
  const r1 = c("r1"), already = wt("already", c("r5"));
  const joke = c("joke"), dying = wt("dying", joke), two = wt("two", dying), long = wt("long", two), wrong = wt("wrong", long), inter = wt("interesting", wrong);
  const beats = ["r1", "r2", "r3", "r4", "r5"].map((n) => c(n) - r1);
  return [
    { at: 0, native: true, el: (t) => <HillClimb t={t} bLast={last} bDumb={dumb} bHunt={hunt} bBtc={btc} /> },
    { at: over, native: true, el: (t) => <Overfit t={t} bOver={of - over} bHard={hard - over} /> },
    { at: lost, native: true, el: (t) => <LostHold t={t} bHold={hold - lost} /> },
    { at: bet, native: true, el: (t) => <Iris t={t} bBet={myb - bet} bCam={cam - bet} /> },
    { at: swap, native: true, el: (t) => <Swap t={t} bReal={real - swap} bLang={lang - swap} /> },
    { at: nothing, native: true, el: (t) => <NoiseTwins t={t} bNoise={noise - nothing} /> },
    { at: opus, native: true, el: (t) => <OpusApi t={t} bSearch={search - opus} bClaude={claude - opus} bOpus={op - opus} bApi={api - opus} /> },
    { at: rl, native: true, el: (t) => <TokenRing t={t} bCalls={calls - rl} bBills={bills - rl} /> },
    { at: zero, native: true, el: (t) => <ZeroCode t={t} bZero={z - zero} bAllowed={allowed - zero} /> },
    { at: road, native: true, el: (t) => <FiveRise t={t} bNasty={nasty - road} /> },
    { at: r1, native: true, el: (t) => <><Roadmap t={t} step={5} beats={beats} /><KnowArc t={t} bKnow={already - r1} /></> },
    { at: joke, native: true, el: (t) => <MoneyWrong t={t} bDying={dying - joke} bTwo={two - joke} bLong={long - joke} bWrong={wrong - joke} bInter={inter - joke} /> },
  ];
} };
