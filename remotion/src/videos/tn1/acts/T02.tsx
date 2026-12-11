// 02_setup — first-minute context compilation (44.8 s). One continuous scene keyed to words (see figs/02.tsx). No coral.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Setup } from "../figs/02";
const ID = "02_setup";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const T02: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const w = (word: string, cue: string) => wt(word, c(cue));
  const e83 = w("eighty-three", "two"), pubC = c("public");
  const B: Record<string, number> = {
    eck: c("eck"), two: c("two"), weeks: c("weeks"), faith: c("faith"), why: c("why"), road: c("road"), honest: c("honest"), nottrade: c("nottrade"), ask: c("ask"),
    dennis: w("dennis", "who"), chi: w("chicago", "who"), comm: w("commodities", "who"), trader: w("trader", "who"),
    nick: c("prince"), the: wt("the", c("prince")), prin: w("prince", "prince"), pit: w("pit", "prince"),
    fut: c("hall"), hallW: w("hall", "hall"), fame: w("fame", "hall"), two2: w("two", "hall"), nine: w("nine", "hall"),
    fellow: w("fellow", "eck"), william: w("william", "eck"), said: w("said", "eck"), cant: w("cant", "eck"), taught: w("taught", "eck"),
    innate: c("innate"), born: w("born", "innate"), with: w("with", "innate"), or: w("or", "innate"), not: w("not", "innate"),
    den: c("den"), said2: w("said", "den"), anyone: w("anyone", "den"), can: w("can", "den"), learn: w("learn", "den"),
    classes: w("classes", "two"), dec: w("december", "two"), e83, n84: wt("nineteen", e83), e84: w("eighty-four", "two"), and: w("and", "two"),
    weeksW: w("weeks", "weeks"), train: w("training", "weeks"),
    curtis: w("curtis", "faith"), faithN: wt("faith", c("faith") + 0.8), publ: w("published", "faith"), rules: w("rules", "faith"), two3: w("two", "faith"), three: w("three", "faith"),
    pub: pubC, rule: w("rule", "public"), pubW: w("public", "public"),
    quest: w("question", "why"), whyW: w("why", "why"), hard: w("hard", "why"), follow: w("follow", "why"),
    q: w("questions", "road"), then: w("then", "road"), fortune: w("fortune", "road"),
    chart: w("chart", "honest"), numbers: w("numbers", "honest"), source: w("source", "honest"), video: w("video", "honest"), example: w("example", "honest"), notW: w("not", "honest"), mine: w("mine", "honest"),
    turtle: w("turtle", "nottrade"), ran: w("ran", "nottrade"), no: wt("no", w("ran", "nottrade")), trades: w("trades", "nottrade"),
    oneW: w("one", "ask"), canW: w("can", "ask"), you: w("you", "ask"), really: w("really", "ask"), teach: w("teach", "ask"), thisW: w("this", "ask"),
  };
  return [{ at: 0, native: true, el: (t) => <Setup t={t} B={B} /> }];
} };
