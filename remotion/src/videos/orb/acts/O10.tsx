import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { SRC } from "../data";
import { StopFan, RiskWheel, TwoWheels, Headline, CostHyper, CentStack, Spread, Millions, ACTraj, ACFrontier, Slicing, AssumeAway } from "../figs/10";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["10_lesson"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 10_lesson — cues: lesson tqqq27 qqq7 headline wider salary makers millions almgren funds retail
export const O10: Act = { id: "10_lesson", build: (c) => {
  const R = (w: string, after: string, from = after) => wt(w, c(after)) - c(from);
  const field = wt("into", c("almgren"));
  return [
    { at: 0, native: true, el: (t) => <StopFan t={t} b={R("stop", "lesson")} /> },
    { at: c("tqqq27"), native: true, el: (t) => <RiskWheel t={t} n={SRC.stopCents} tick="TQQQ" pct={SRC.riskShareTQQQ} b={[R("two", "tqqq27"), R("out", "tqqq27"), R("twenty-seven", "tqqq27")]} /> },
    { at: c("qqq7"), native: true, el: (t) => <TwoWheels t={t} b={R("seven", "qqq7")} /> },
    { at: c("headline"), native: true, el: (t) => <Headline t={t} b={[R("perfect", "headline"), R("headline", "headline")]} /> },
    { at: c("wider"), native: true, el: (t) => <CostHyper t={t} b={[R("less", "wider"), R("edge", "wider")]} /> },
    { at: c("salary"), native: true, el: (t) => <CentStack t={t} b={R("salary", "salary")} /> },
    { at: c("makers"), native: true, el: (t) => <Spread t={t} b={[R("jane", "makers"), R("citadel", "makers"), R("spread", "makers")]} /> },
    { at: c("millions"), native: true, el: (t) => <Millions t={t} /> },
    { at: c("almgren"), native: true, el: (t) => <ACTraj t={t} b={[R("neil", "almgren"), R("cost", "almgren")]} /> },
    { at: field, native: true, el: (t) => <ACFrontier t={t} b={wt("two", field) - field} /> },
    { at: c("funds"), native: true, el: (t) => <Slicing t={t} b={[R("how", "funds"), R("what", "funds")]} /> },
    { at: c("retail"), native: true, el: (t) => <AssumeAway t={t} /> },
  ];
} };
