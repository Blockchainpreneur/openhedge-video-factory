import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Roadmap5 } from "../story";
import { Free } from "../figs/01";
import { Who, Site, NoThree, JustRules, Chef, Balance, OneWay, CodeMatch, RunAll, RoadIn } from "../figs/02";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["02_free"].words;
// 02_free — cues: who online site free no disc lambo rules chef open either or one code run road r1..r5. SFX: rules ding, road whoosh.
const ID = "02_free";
export const Q02: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string) => wt(w, c(from)) - c(from);
  const no = c("no"), chef = c("chef"), either = c("either"), road = c("road");
  return [
    // who + online · monogram; "Kristjan Kullamägi" on "Kristjan"; network ring on the online cue; "Qullamaggie" on "Kullamaggie"
    { at: 0, native: true, el: (t) => <Who t={t} bName={R("kristjan", "who")} bOnline={c("online")} bHandle={wt("kullamaggie", c("online"))} /> },
    // site · website frame on "website"; 3 setups on "three"→"setups"; tens of millions on "tens"; "a few years" on "few"
    { at: c("site"), native: true, el: (t) => <Site t={t} bSite={R("website", "site")} bThree={R("three", "site")} bSetups={R("setups", "site")} bTens={R("tens", "site")} bYears={R("few", "site")} /> },
    // free · publishes all three: setups fly out on "publishes", padlock opens on "all", "free" on "three"
    { at: c("free"), native: true, el: (t) => <Free t={t} bGo={R("publishes", "free")} bOpen={R("all", "free")} bFree={R("three", "free")} /> },
    // no / disc / lambo · each glyph on its cue, struck on its word; thumbnail frame on "thumbnail"
    { at: no, native: true, el: (t) => <NoThree t={t} on={[0, c("disc") - no, c("lambo") - no]} hit={[R("course", "no"), wt("discord", c("disc")) - no, wt("lamborghini", c("lambo")) - no]} bThumb={wt("thumbnail", c("lambo")) - no} /> },
    // rules · DING: five ruled lines; gold rings on "rules"
    { at: c("rules"), native: true, el: (t) => <JustRules t={t} bRules={R("rules", "rules")} /> },
    // chef + open · plate + recipe card; prints on "printing"; gold on "secret"; slides to the menu on "menu"; the door swings on "open"
    { at: chef, native: true, el: (t) => <Chef t={t} bChef={R("chef", "chef")} bPrint={R("printing", "chef")} bSecret={R("secret", "chef")} bMenu={R("menu", "chef")} bOpenCue={c("open") - chef} bOpen={wt("open", c("open")) - chef} /> },
    // either + or · balance: "generous" dips; "recipe ≠ secret"; level + "?" on "secret"
    { at: either, native: true, el: (t) => <Balance t={t} bGen={R("generous", "either")} bOr={c("or") - either} bRec={wt("recipe", c("or")) - either} bQ={wt("secret", c("or")) - either} /> },
    // one · one way to find out: path locks on the target on "find"
    { at: c("one"), native: true, el: (t) => <OneWay t={t} bOne={R("one", "one")} bFind={R("find", "one")} /> },
    // code · his rules on "rules", my code on "exactly", checks on "writes"
    { at: c("code"), native: true, el: (t) => <CodeMatch t={t} bRules={R("rules", "code")} bExact={R("exactly", "code")} bWrites={R("writes", "code")} /> },
    // run · radar over every stock; 17,816 lands on "every"
    { at: c("run"), native: true, el: (t) => <RunAll t={t} bLand={R("every", "run")} /> },
    // road · WHOOSH: the 5 questions, one per r-cue; "5" on "Five"; "?" on "picky"
    { at: road, native: true, el: (t) => <><Roadmap5 t={t} step={1} beats={["r1", "r2", "r3", "r4", "r5"].map((k) => c(k) - road)} /><RoadIn t={t} bFive={R("five", "road")} bR1={c("r1") - road} bQ={wt("picky", c("r5")) - road} /></> },
  ];
} };
