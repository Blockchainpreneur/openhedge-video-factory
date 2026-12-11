import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Roadmap5 } from "../story";
import { PriceYield, Fan, Prints, Saw, Tree, FlatMid, RollLattice, Rule, Scores, LightCone, Aurora } from "../../gpt2/figs/A10";
import { RoundTripV6 } from "../../gpt2/figs/V6_A10";
import { PersonHero, LogoAt } from "../../gpt2/media";
import { ZNHit, ZBFast, YachtAgain, BounceHit, Rediscover7, GroupChat, NoPay, SlipToll, InfraHit, BondsOut } from "../figs/09";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["09_bounce"].words;
// 09_bounce — cues: q4 bonds zn zb huge yacht2 recog bounce last sellers apart after nothing seller roll liner s235 micro libor chat pay half slip hft aurora infra out left anyway.
// Hard hits: zn, bounce, infra. The villain (TollGate) is seeded on `slip`.
export const P09: Act = { id: "09_bounce", build: (c) => {
  const wt = mkWt(WORDS, "09_bounce");
  const R = (w: string, cue: string) => wt(w, c(cue)) - c(cue);
  const rc = c("recog"), nineteen = wt("nineteen", c("roll")), pay = c("pay"), half = c("half"), out = c("out");
  return [
    { at: 0, native: true, el: (t) => <Roadmap5 t={t} step={4} /> },
    { at: c("bonds"), native: true, el: (t) => <PriceYield t={t} /> },
    { at: c("zn"), native: true, el: (t) => <ZNHit t={t} /> },
    { at: c("zb"), native: true, el: (t) => <ZBFast t={t} /> },
    { at: c("huge"), native: true, el: (t) => <Fan t={t * 1.2} /> },
    { at: c("yacht2"), native: true, el: (t) => <YachtAgain t={t} /> },
    { at: rc, native: true, el: (t) => <BounceHit t={t} b={[c("bounce") - rc]} /> },
    { at: c("last"), native: true, el: (t) => <Prints t={t} beats={[c("sellers") - c("last")]} /> },
    { at: c("apart"), native: true, el: (t) => <Saw t={t * 1.4} beats={[0.25]} /> },
    { at: c("after"), native: true, el: (t) => <Tree t={t} /> },
    { at: c("nothing"), native: true, el: (t) => <FlatMid t={t} beats={[R("seller.", "nothing") - 0.3]} /> },
    { at: c("roll"), native: true, el: (t) => <PersonHero slug="richard-roll" name="Richard Roll" role="bid-ask bounce" year="1984" t={t} /> },
    { at: nineteen - 0.2, native: true, el: (t) => <RollLattice t={t} /> },
    { at: c("liner"), native: true, el: (t) => <Rule t={t} /> },
    { at: c("s235"), native: true, el: (t) => <Scores t={t} /> },
    { at: c("micro"), native: true, el: (t) => <Rediscover7 t={t} b={[R("nineteen-eighties", "micro")]} /> },
    { at: c("libor"), native: true, el: (t) => <GroupChat t={t} b={[R("agreed", "chat"), R("number", "chat")].map((x) => x + c("chat") - c("libor")) as [number, number]} /> },
    { at: pay, native: true, el: (t) => <NoPay t={t} b={[wt("pay", pay + 0.2) - pay]} /> },
    { at: half, native: true, el: (t) => <RoundTripV6 t={t} beats={[0.6, wt("half", half) - half, wt("before", half) - half]} /> },
    { at: c("slip"), native: true, el: (t) => <SlipToll t={t} b={[R("two", "slip")]} /> },
    { at: c("hft"), native: true, el: (t) => <LightCone t={t} /> },
    { at: c("aurora"), native: true, el: (t) => <><Aurora t={t} /><LogoAt slug="cme-group" t={t} at={R("cme", "aurora")} x={1480} y={150} h={64} /></> },
    { at: c("infra"), native: true, el: (t) => <InfraHit t={t} b={[R("infrastructure", "infra")]} /> },
    { at: out, native: true, el: (t) => <BondsOut t={t} b={[R("eight", "left") + c("left") - out, R("zero", "left") + c("left") - out, c("anyway") - out]} /> },
  ];
} };
