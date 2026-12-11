import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Offer } from "../story";
import { SRC } from "../data";
import { Pie27, NineLose } from "../../orb/figs/08";
import { StopFan, RiskWheel, TwoWheels, CentStack, Spread, Millions, ACTraj, ACFrontier, Slicing, AssumeAway } from "../../orb/figs/10";
import { RulesRecap, CoinRecap, QuarterRecap, CarloBadges, FirstKnows, Unbroken } from "../../orb/figs/12";
import { QBang, SameTwo, Discovery, Recipe, RuleStamp, Scratch, Ticket } from "../figs/09";
import { mkWt } from "./P07";
const wt = mkWt((CUES as unknown as Record<string, { words: [number, string][] }>)["09_finale"].words, "09_finale");
// 09_finale — cues: answer stopsize tight nine wide sametwo target headline recipe remove salary makers almgren funds retail rulestamp lottery nod knows annoy recap d1 d2 d3 d4
export const P09: Act = { id: "09_finale", build: (c) => {
  const R = (w: string, after: string, from = after) => wt(w, c(after)) - c(from);
  const every = wt("every", c("tight")), mil = wt("millions", c("makers")), field = wt("into", c("almgren")), lot2 = wt("it's", c("lottery") + 3);
  const CHECK = ["d1", "d2", "d3", "d4"].map((k) => c(k) + 0.35); const rc = c("recap");
  const offer = (at: number, focus?: number, on = [rc, rc + 0.15, rc + 0.3, rc + 0.45]) => ({ at, native: true, el: (t: number) => <Offer t={t + at} on={on} check={CHECK} focus={focus} /> });
  const one = wt("one", c("d1")), two = wt("two", c("d2")), iff = wt("if", c("d3"));
  return [
    { at: 0, native: true, el: (t) => <QBang t={t} b={[R("strategy", "answer"), R("never", "answer"), R("edge", "answer")]} /> },
    { at: c("stopsize"), native: true, el: (t) => <StopFan t={t} b={R("stop", "stopsize")} /> },
    { at: c("tight"), native: true, el: (t) => <RiskWheel t={t} n={SRC.stopCents} tick="TQQQ" pct={SRC.riskShareTQQQ} b={[R("two", "tight"), R("out", "tight"), R("twenty-seven", "tight")]} /> },
    { at: every, native: true, el: (t) => <Pie27 t={t} b={[0.25]} /> },
    { at: c("nine"), native: true, el: (t) => <NineLose t={t} b={[R("nine", "nine")]} /> },
    { at: c("wide"), native: true, el: (t) => <TwoWheels t={t} b={R("seven", "wide")} /> },
    { at: c("sametwo"), native: true, el: (t) => <SameTwo t={t} b={[c("target") - c("sametwo")]} /> },
    { at: c("headline"), native: true, el: (t) => <Discovery t={t} b={[R("discovery", "headline")]} /> },
    { at: c("recipe"), native: true, el: (t) => <Recipe t={t} b={[R("tiny", "recipe"), R("perfect", "recipe"), R("three-times", "recipe")]} /> },
    { at: c("remove"), native: true, el: (t) => <Recipe t={t} b={[0, 0, 0]} crater={[R("ingredient", "remove"), R("crater", "remove")]} /> },
    { at: c("salary"), native: true, el: (t) => <CentStack t={t} b={R("salary", "salary")} /> },
    { at: c("makers"), native: true, el: (t) => <Spread t={t} b={[R("jane", "makers"), R("citadel", "makers"), R("spread", "makers")]} /> },
    { at: mil, native: true, el: (t) => <Millions t={t} /> },
    { at: c("almgren"), native: true, el: (t) => <ACTraj t={t} b={[R("neil", "almgren"), R("cost", "almgren")]} /> },
    { at: field, native: true, el: (t) => <ACFrontier t={t} b={wt("two", field) - field} /> },
    { at: c("funds"), native: true, el: (t) => <Slicing t={t} b={[R("how", "funds"), R("what", "funds")]} /> },
    { at: c("retail"), native: true, el: (t) => <AssumeAway t={t} /> },
    { at: c("rulestamp"), native: true, el: (t) => <RuleStamp t={t} /> },
    { at: c("lottery"), native: true, el: (t) => <Scratch t={t} b={[R("tiny", "lottery"), R("perfect", "lottery"), R("strategy", "lottery")]} /> },
    { at: lot2, native: true, el: (t) => <Ticket t={t} b={[wt("lottery", lot2) - lot2, wt("spreadsheet", lot2) - lot2, wt("attached", lot2) - lot2]} /> },
    { at: c("nod"), native: true, el: (t) => <CarloBadges t={t} /> },
    { at: c("knows"), native: true, el: (t) => <FirstKnows t={t} /> },
    { at: c("annoy"), native: true, el: (t) => <Unbroken t={t} b={R("kill", "annoy")} /> },
    offer(c("recap")),
    offer(c("d1"), 0),
    { at: one, native: true, el: (t) => <RulesRecap t={t} b={[wt("stop", one) - one, wt("one", one + 0.5) - one]} /> },
    offer(c("d2"), 1),
    { at: two, native: true, el: (t) => <CoinRecap t={t} b={wt("none", two) - two} /> },
    offer(c("d3"), 2),
    { at: iff, native: true, el: (t) => <QuarterRecap t={t} b={wt("headline", iff) - iff} /> },
    offer(c("d4"), 3, [rc, rc, rc, c("d4")]),
  ];
} };
