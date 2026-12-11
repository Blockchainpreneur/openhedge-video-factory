import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Paradox } from "../motifs";
import { ordered } from "../../exits1/figs/10";
import { Answers4, Handful, EyePick, RuleList, SizeRing, YearRing, FewHuge, EarningsGap, Crowd, OneDot, FreeRules, Secret, Edge, Seer11, Seal } from "../figs/11";
// 11_finale — cues: honest lying a1 hand eye list a2 pct y2020 few a3 gap a4 name famous | answer why secret edge pub line seer | rule stamp.
// Hard hits: answer (boom → Paradox "?" becomes "!" at once), stamp (the seal presses on the cue).
// Hedged as narrated: "the data says" pill on "data", "my read" pill on "read"; judgment / sizing are ring labels only.
const ID = "11_finale";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const Q11: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = from) => wt(w, c(after)) - c(from);
  const four = wt("four", 0);
  const traders = wt("traders", c("a4"));
  const Rt = (w: string) => wt(w, traders) - traders;
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Answers4 t={t} step={0} b={[four, four + 0.2, four + 0.4, four + 0.6]} honest={wt("honest", 0)} ok={wt("lying", c("lying"))} /> },
    { at: c("a1"), native: true, el: (t) => <Answers4 t={t} step={1} /> },
    { at: c("hand"), native: true, el: (t) => <Handful t={t} b={[R("hundreds", "hand"), R("pass", "hand"), R("handful", "hand")]} /> },
    { at: c("eye"), native: true, el: (t) => <EyePick t={t} b={[R("eye", "eye"), R("theme", "eye"), R("story", "eye")]} /> },
    { at: c("list"), native: true, el: (t) => <RuleList t={t} b={[R("fit", "list")]} /> },
    { at: c("a2"), native: true, el: (t) => <Answers4 t={t} step={2} /> },
    { at: c("pct"), native: true, el: (t) => <SizeRing t={t} b={[R("ten", "pct"), R("twenty", "pct"), R("thirty", "pct"), R("one", "pct")]} /> },
    { at: c("y2020"), native: true, el: (t) => <YearRing t={t} b={[R("twenty", "y2020"), R("best", "y2020")]} /> },
    { at: c("few"), native: true, el: (t) => <FewHuge t={t} b={[R("huge", "few"), R("career", "few")]} /> },
    { at: c("a3"), native: true, el: (t) => <Answers4 t={t} step={3} sub={{ s: `${3} setups`, at: R("only", "a3") }} /> },
    { at: c("gap"), native: true, el: (t) => <EarningsGap t={t} b={[R("earnings", "gap"), R("ten", "gap"), R("news", "gap"), R("didn", "gap")]} /> },
    { at: c("a4"), native: true, el: (t) => <Answers4 t={t} step={4} /> },
    { at: traders, native: true, el: (t) => <Crowd t={t} b={[Rt("exact"), wt("name", c("name")) - traders, wt("worked", c("name")) - traders]} /> },
    { at: c("famous"), native: true, el: (t) => <OneDot t={t} b={[R("prove", "famous"), R("you", "famous")]} /> },
    // boom on {answer}: both numbers already there, the "?" turns into "!" right away
    { at: c("answer"), native: true, el: (t) => <Paradox t={t + 0.7} on={0} bang={0.8} /> },
    { at: c("why"), native: true, el: (t) => <FreeRules t={t} b={[R("give", "why"), R("free", "why")]} /> },
    { at: c("secret"), native: true, el: (t) => <Secret t={t} b={[R("data", "secret"), R("rules", "secret"), R("never", "secret"), R("money", "secret")]} /> },
    { at: c("edge"), native: true, el: (t) => <Edge t={t} b={[R("read", "edge"), R("judgment", "edge"), R("sizing", "edge"), R("publish", "edge")]} /> },
    { at: c("line"), native: true, el: (t) => <Seer11 t={t} b={[R("three", "line"), c("seer") - c("line"), R("knew", "line", "seer"), R("future", "line", "seer")]} /> },
    // the seal presses exactly on {stamp}
    { at: c("rule"), native: true, el: (t) => <Seal t={t} b={[c("stamp") - c("rule"), R("stop", "rule", "stamp"), R("never", "rule", "stamp"), R("hit", "rule", "stamp"), R("strategy", "rule", "stamp"), R("spoiler", "rule", "stamp")]} /> },
  ]);
} };
