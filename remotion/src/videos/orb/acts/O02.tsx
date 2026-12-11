import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Roadmap } from "../story";
import { Graveyard, CrimeScene, Paper, Attack, RoadOverlay } from "../figs/02";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["02_road"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 02_road — cues: why genre paper attack road s1..s5. Crime-scene humour, the paper, the attack, then the 5-attack roadmap.
export const O02: Act = { id: "02_road", build: (c) => {
  const beats = ["s1", "s2", "s3", "s4", "s5"].map((s) => c(s) - c("road"));
  return [
    { at: 0, native: true, el: (t) => <Graveyard t={t} bDie={wt("die", 0)} /> },
    { at: c("genre"), native: true, el: (t) => <CrimeScene t={t} bCrime={wt("crime", c("genre")) - c("genre")} /> },
    { at: c("paper"), native: true, el: (t) => <Paper t={t} bWorks={wt("works", c("paper")) - c("paper")} /> },
    { at: c("attack"), native: true, el: (t) => <Attack t={t} bAtt={wt("attacked", c("attack")) - c("attack")} /> },
    { at: c("road"), native: true, el: (t) => { const step = Math.max(1, beats.filter((b) => t >= b).length); return <><Roadmap t={t} step={step} beats={beats} /><RoadOverlay t={t} beats={beats} /></>; } },
  ];
} };
