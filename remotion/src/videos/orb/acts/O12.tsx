import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Offer } from "../story";
import { RulesRecap, CoinRecap, QuarterRecap, CarloBadges, FirstKnows, Unbroken, Part2Close } from "../figs/12";
import { BuiltBroken, FollowNet, Fork2, LabBuild, XyzPlug, XyzNoCode, TwoPaths } from "../../carry2/figs/13";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["12_close"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 12_close — cues: recap d1 d2 d3 d4 carlo follow two lab xyz desc bye
export const O12: Act = { id: "12_close", build: (c) => {
  const r = (from: string, w: string) => wt(w, c(from)) - c(from);
  const CHECK = ["d1", "d2", "d3", "d4"].map((k) => c(k) + 0.35);
  const offer = (at: number, focus?: number, on = [0, 0, 0, 0]) => ({ at, native: true, el: (t: number) => <Offer t={t + at} on={on} check={CHECK} focus={focus} /> });
  const fst = wt("first", c("d1")), two = wt("two", c("d2")), iff = wt("if", c("d3")), fol = wt("follow", c("follow") + 1), noth = wt("nothing", c("xyz"));
  return [
    offer(0),
    offer(c("d1"), 0),
    { at: fst, native: true, el: (t) => <RulesRecap t={t} b={[wt("stop", fst) - fst, wt("one", fst) - fst]} /> },
    offer(c("d2"), 1),
    { at: two, native: true, el: (t) => <CoinRecap t={t} b={wt("none", two) - two} /> },
    offer(c("d3"), 2),
    { at: iff, native: true, el: (t) => <QuarterRecap t={t} b={wt("headline", iff) - iff} /> },
    offer(c("d4"), 3, [0, 0, 0, c("d4")]),
    { at: c("carlo"), native: true, el: (t) => <CarloBadges t={t} /> },
    { at: wt("first", c("carlo")), native: true, el: (t) => <FirstKnows t={t} /> },
    { at: wt("annoys", c("carlo")), native: true, el: (t) => <Unbroken t={t} b={wt("break", c("carlo")) - wt("annoys", c("carlo"))} /> },
    { at: c("follow"), native: true, el: (t) => <BuiltBroken t={t} b={[r("follow", "built"), r("follow", "broken"), r("follow", "measured")]} /> },
    { at: fol, native: true, el: (t) => <FollowNet t={t} b={[wt("quant", fol) - fol, wt("model", fol) - fol]} /> },
    { at: c("two"), native: true, el: (t) => <Fork2 t={t} /> },
    { at: c("lab"), native: true, el: (t) => <LabBuild t={t} b={[r("lab", "program"), r("lab", "yourself"), r("lab", "openhedge")]} /> },
    { at: c("xyz"), native: true, el: (t) => <XyzPlug t={t} b={[r("xyz", "plug"), r("xyz", "set")]} /> },
    { at: noth, native: true, el: (t) => <XyzNoCode t={t} b={wt("openhedge", noth) - noth} /> },
    { at: c("desc"), native: true, el: (t) => <TwoPaths t={t} /> },
    { at: c("bye"), native: true, el: (t) => <Part2Close t={t} b={[r("bye", "founder"), r("bye", "not"), r("bye", "see")]} /> },
  ];
} };
