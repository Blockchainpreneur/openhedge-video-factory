import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Held, Ring94, Overlap, NotSig, Momentum, Costume, Sine, BTease } from "../figs/07";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["07_golden"].words;
// 07_golden — golden cross held to cross-back. SFX: beat (cash → mint ring burst, +2.5% on "two"), exc (scratch → shake + coral "*").
// Years are labels only (per-year values approximate in the source).
const ID = "07_golden";
export const T07: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const L = (w: string, from: string) => wt(w, c(from)) - c(from);
  const R = (w: string, from: string, base: string) => wt(w, c(from)) - c(base);
  const n94 = c("n94"), overlap = c("overlap"), ns = c("ns"), mom = c("mom"), name = c("name"), comes = c("comes"), btier = c("btier");
  const heldB: [number, number, number, number, number, number, number, number] = [L("held", "sep"), L("golden", "sep"), L("crossed", "sep"), L("five", "five"), c("beat"), R("two", "beat", "sep"), c("fin"), c("exc")];
  const r94B: [number, number, number, number, number, number, number] = [L("percent", "n94"), L("two", "n94"), R("twenty", "y20", "n94"), R("twenty-five", "y25", "n94"), R("twenty-one", "worse", "n94"), R("twenty-four", "worse", "n94"), R("worse", "worse", "n94")];
  const ovB: [number, number, number] = [L("trades", "overlap"), L("overlapping", "overlap"), L("months", "overlap")];
  const momB: [number, number, number, number] = [L("momentum", "mom"), L("jegadeesh", "mom"), L("titman", "mom"), L("ninety-three", "mom")];
  return [
    // sep … exc · MAs cross up (golden), held arc, cross back down; "~5 months"; CASH: mint burst; +2.5% on "two"; check on "Finally"; SCRATCH: shake + "*"
    { at: 0, native: true, el: (t) => <Held t={t} b={heldB} /> },
    // n94 … worse · 94 of 100 dots → one cluster; 2020 / 2025 point into it; 2021 / 2024 coral
    { at: n94, native: true, el: (t) => <Ring94 t={t} b={r94B} /> },
    // overlap · overlapping 5-month arcs → a few independent ones
    { at: overlap, native: true, el: (t) => <Overlap t={t} b={ovB} /> },
    // ns · whisker widens across the random line; "not significant"
    { at: ns, native: true, el: (t) => <NotSig t={t} b={[L("not", "ns"), L("significant", "ns")]} /> },
    // mom · momentum fan + Jegadeesh & Titman 1993 paper
    { at: mom, native: true, el: (t) => <Momentum t={t} b={momB} /> },
    // name · the momentum fan wearing the golden-cross ring ("famous")
    { at: name, native: true, el: (t) => <Costume t={t} b={[L("famous", "name")]} /> },
    // comes · comes and goes: a sine, mint above / coral below
    { at: comes, native: true, el: (t) => <Sine t={t} b={[L("goes", "comes")]} /> },
    // btier / look · TierStack B lit → "?" on "look"
    { at: btier, native: true, el: (t) => <BTease t={t} b={[R("look", "look", "btier")]} /> },
  ];
} };
