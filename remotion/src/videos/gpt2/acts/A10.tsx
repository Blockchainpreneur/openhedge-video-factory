import React from "react";
import { Act } from "./index";
import CUES from "../cues.json";
import { Discover, PriceYield, ZNCloud, ZBCloud, Fan, OrderBook, Prints, Saw, Tree, FlatMid, ACov, SpreadSquare, Rule, Scores, Slip, LightCone, Aurora, Infra } from "../figs/A10";
import { RoundTripV6 } from "../figs/V6_A10";
import { PersonHero, LogoAt } from "../media";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["10_bounce"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 10_bounce (v6) — cues: disc bonds ten thirty huge know bounce last sell gap after nothing seller roll cov spread rule score trade half slip hft aurora infra infra2
export const A10: Act = { id: "10_bounce", build: (c) => {
  const b = (from: string, ...to: string[]) => to.map((x) => c(x) - c(from));
  const tr = c("trade");
  return [
    { at: 0, native: true, el: (t) => <Discover t={t} /> },
    { at: c("bonds"), native: true, el: (t) => <PriceYield t={t} /> },
    { at: c("ten"), native: true, el: (t) => <ZNCloud t={t} /> },
    { at: c("thirty"), native: true, el: (t) => <ZBCloud t={t} /> },
    { at: c("huge"), native: true, el: (t) => <Fan t={t * 1.2} /> },
    { at: c("know"), native: true, el: (t) => <OrderBook t={t} beats={b("know", "bounce")} /> },
    { at: c("last"), native: true, el: (t) => <Prints t={t} beats={b("last", "sell")} /> },
    { at: c("gap"), native: true, el: (t) => <Saw t={t * 1.4} beats={[0.25]} /> },
    { at: c("after"), native: true, el: (t) => <Tree t={t} /> },
    { at: c("nothing"), native: true, el: (t) => <FlatMid t={t} beats={b("nothing", "seller")} /> },
    { at: c("roll"), native: true, el: (t) => <PersonHero slug="richard-roll" name="Richard Roll" role="bid-ask spread" year="1984" t={t} /> },
    { at: c("cov"), native: true, el: (t) => <ACov t={t * 1.2} /> },
    { at: c("spread"), native: true, el: (t) => <SpreadSquare t={t} /> },
    { at: c("rule"), native: true, el: (t) => <Rule t={t} /> },
    { at: c("score"), native: true, el: (t) => <Scores t={t} /> },
    { at: tr, native: true, el: (t) => <RoundTripV6 t={t} beats={[0.9, wt("half", c("half")) - tr, wt("before", c("half")) - tr]} /> },
    { at: c("slip"), native: true, el: (t) => <Slip t={t} /> },
    { at: c("hft"), native: true, el: (t) => <LightCone t={t} /> },
    { at: c("aurora"), native: true, el: (t) => <><Aurora t={t} /><LogoAt slug="cme-group" t={t} at={wt("cme", c("aurora")) - c("aurora")} x={1480} y={150} h={64} /></> },
    { at: c("infra"), native: true, el: (t) => <Infra t={t} beats={b("infra", "infra2")} /> },
  ];
} };
