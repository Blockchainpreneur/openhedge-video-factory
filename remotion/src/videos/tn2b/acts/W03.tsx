// 03_oil (52.0 s) — the story he tells: April 2020, buys at $12, $10, $8, $5, closed the same day, the plunge to −$37.63, the one rule. Ends on "?".
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Story, Oil, Rules, Stop, Closed, Plunge, RuleNever } from "../figs/03";

const ID = "03_oil";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W03: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, cue: string, after?: number) => wt(w, after ?? c(cue)) - c(cue);
  const RC = (w: string, base: string, after: string) => wt(w, c(after)) - c(base); // word after another cue, relative to `base`
  const story = { story: R("story", "first"), tells: R("tells", "first"), day: R("day", "first"), changed: R("changed", "first"), rules: R("rules", "first") };
  const oil = {
    april: R("april", "covid"), twenty: R("twenty", "covid", wt("twenty", c("covid")) + 0.1), oil: R("oil", "covid"),
    twelve: RC("twelve", "covid", "twelve"), dollars: RC("dollars", "covid", "twelve"), years: RC("years", "covid", "twelve"), many: RC("many", "covid", "twelve"),
    cheap: RC("insanely", "covid", "cheap"), insanely: RC("insanely", "covid", "cheap"), patrick: RC("patrick", "covid", "cheap"), team: RC("team", "covid", "cheap"),
    bounce: RC("bounce", "covid", "cheap"), buy: RC("buy", "covid", "cheap"),
    ten: RC("ten", "covid", "ten"), more: RC("buy", "covid", "ten"), eight: RC("eight", "covid", "eight"), more2: RC("more", "covid", "eight"),
    five: RC("five", "covid", "five"), again: RC("buy", "covid", "five"),
  };
  const rules = { breaking: R("breaking", "rules"), every: R("every", "rules"), rule: R("rule", "rules"), had: R("had", "rules"), deal: R("deal", "rules"), lifetime: R("lifetime", "rules"), right: R("right", "rules") };
  const stop = { stopped: R("stopped", "stop"), asked: R("asked", "stop"), worst: R("worst", "stop"), happen: R("happen", "stop") };
  const closed = { closed: R("closed", "closed"), everything: R("everything", "closed"), same: R("same", "closed"), day: R("day", "closed") };
  const plunge = { oil: R("oil", "night"), below: R("below", "night"), zero: R("zero", "night"), minus: RC("minus", "night", "neg"), dollars: RC("dollars", "night", "neg"), nobody: RC("nobody", "night", "nobody"), possible: RC("possible", "night", "nobody") };
  const never = { patrick: R("patrick", "since"), one: R("one", "since"), rule: R("rule", "since"), never: RC("never", "since", "never"), move: RC("move", "since", "never"), room: RC("room", "since", "never"), ever: RC("never", "since", "ever") };
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Story t={t} b={story} /> },
    { at: c("covid"), native: true, el: (t) => <Oil t={t} b={oil} /> },
    { at: c("rules"), native: true, el: (t) => <Rules t={t} b={rules} /> },
    { at: c("stop"), native: true, el: (t) => <Stop t={t} b={stop} /> },
    { at: c("closed"), native: true, el: (t) => <Closed t={t} b={closed} /> },
    { at: c("night"), native: true, el: (t) => <Plunge t={t} b={plunge} /> },
    { at: c("since"), native: true, el: (t) => <RuleNever t={t} b={never} /> },
  ]);
} };
