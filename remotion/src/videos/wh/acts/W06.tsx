import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { PersonHero, LogoAt } from "../../gpt2/media";
import { Top100, Asym } from "../../exits1/figs/09";
import { PlugItIn } from "../../ta/figs/09";
import { Quarters8, Pair, IllusionRun, Cost763, Skew, FewLosers, SameNumber, OHAgent, Rules, TwoAccounts } from "../figs/06";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["06_quarters"].words;
// 06_quarters — cues: chk take look eight more p44 p29 some kahn cost avg m763 big bridge all tell oh top filt asym plug own his.
// SFX hit: plug (the plug clicks in ON the cue). Mid CTA oh…plug: OpenHedge logo ALONE (no fund / Hyperliquid logos), no code anywhere;
// the logo never shares a frame with the "+$" profits (tell) nor the whale/copier accounts (own). Ends on "?" (He / his own).
const ID = "06_quarters";
const OH = (t: number) => <LogoAt slug="openhedge" t={t} at={-1} x={1680} y={100} h={50} />;
export const W06: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const more = c("more"), kahn = c("kahn"), cost = c("cost"), big = c("big"), bridge = c("bridge"), tell = c("tell"), oh = c("oh"), top = c("top"), filt = c("filt"), plug = c("plug"), own = c("own");
  const L = (w: string, from: number, base = from) => wt(w, from) - base;
  return [
    // chk / take / look / eight · 8 quarter sectors, the top-100 cluster hops to the next quarter, "8×"
    { at: 0, native: true, el: (t) => <Quarters8 t={t} b={[L("every", 0), L("mid", 0), L("top", c("take"), 0), L("next", c("look"), 0), c("eight")]} /> },
    // more / p44 / p29 / some · 44% vs ≈ 29% gauges, mint gap on "little"
    { at: more, native: true, el: (t) => <Pair t={t} b={[L("likely", more), L("profitable", more), L("forty-four", more), L("twenty-nine", more), L("average", more), L("little", more)]} /> },
    // kahn · Daniel Kahneman (PersonHero), a good run → "illusion of skill"
    { at: kahn, native: true, el: (t) => <><PersonHero slug="daniel-kahneman" name="Daniel Kahneman" role="Nobel winner" t={t} />
      <IllusionRun t={t} b={[L("good", kahn), L("illusion", kahn), L("skill", kahn)]} /></> },
    // cost / avg / m763 · next quarter: dots spread, mean sinks, −$763k per wallet
    { at: cost, native: true, el: (t) => <Cost763 t={t} b={[L("costs", cost), c("avg") - cost, L("top", c("avg"), cost), L("lost", cost), c("m763") - cost, L("sixty-three", cost) + 0.4, L("per", c("m763"), cost)]} /> },
    // big · many small wins, few huge losses
    { at: big, native: true, el: (t) => <Skew t={t} b={[L("ones", big), L("lose", big), L("big", big)]} /> },
    // bridge / all · winners repeat (dims on "problem"); the Cliff falls on "everything"
    { at: bridge, native: true, el: (t) => <FewLosers t={t} b={[L("repeating", bridge), L("problem", bridge), L("few", bridge), L("everything", bridge)]} /> },
    // tell · two identical "+$" profits, "=", calm line vs Cliff, "?"
    { at: tell, native: true, el: (t) => <SameNumber t={t} b={[L("profit", tell), L("number", tell), L("which", tell), L("looking", tell)]} /> },
    // oh · OpenHedge logo alone on "OpenHedge"; agent orbit; founder; one wallet's profit struck on "copy"
    { at: oh, native: true, el: (t) => <><OHAgent t={t} b={[L("agent", oh), L("founded", oh), L("doesnt", oh), L("copy", oh)]} />
      <LogoAt slug="openhedge" t={t} at={L("openhedge", oh)} x={960} y={300} h={80} /></> },
    // top · 100 dots = top 100 hedge funds (no fund logos)
    { at: top, native: true, el: (t) => <><Top100 t={t} b={[L("hundred", top)]} />{OH(t)}</> },
    // filt / asym · sieve → convex payoff on "asymmetric"; "algorithmic rules" on "algorithmic"
    { at: filt, native: true, el: (t) => <><Asym t={t} b={[L("asymmetric", filt)]} /><Rules t={t} b={[L("algorithmic", filt)]} />{OH(t)}</> },
    // plug · clicks in ON the cue, </> struck on "code", second pulse on "plug"
    { at: plug, native: true, el: (t) => <><PlugItIn t={t} b={[L("code", plug), L("plug", plug + 1, plug)]} />{OH(t)}</> },
    // own / his · whale's account vs the copier's own; "?" on "He"
    { at: own, native: true, el: (t) => <TwoAccounts t={t} b={[L("copy", own), L("whales", own), L("he", own + 3, own), L("his", own + 3.5, own)]} /> },
  ];
} };
