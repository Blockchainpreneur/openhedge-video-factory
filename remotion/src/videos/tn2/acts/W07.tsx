// 07_title — Rung 5 "The title" (52.6 s). Checked the video's "twelve" against the organiser's tables: 12 top-five (11 if merged), 2 wins, 4 annual-forex 2nds,
// 2026 interim 352.7% (not audited) vs 318%. Numbers: data.ts SRC + narration only. SFX cues: r, claim slam, tables, tw, two, sec, fx, both, now, gap, noshare, hook riser.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder5 } from "../story";
import { ordered } from "../../bots/figs/10";
import { Claim07, Tables07, Tw07, Two07, Sec07, Fx07, Both07, Now07, Noshare07, Hook07 } from "../figs/07";

const ID = "07_title";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W07: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, cue: string, after?: number) => wt(w, after ?? c(cue)) - c(cue);
  const cl = { says: R("says", "claim"), twelve: R("twelve.", "claim"), video: R("twelve.", "claim") + 0.3 };
  const tb = { opened: R("opened", "tables"), tables: R("organisers", "tables") };
  const tw = { twelve: R("twelve", "tw"), top: R("top-five", "tw"), eleven: R("eleven,", "tw"), twice: R("twice.", "tw") };
  const two = { two: 0, wins: R("wins", "two"), global: R("global", "two"), y1: R("twenty", "two"), p1: R("twenty-two,", "two"), y2: R("twenty", "two", wt("and", c("two") + 4.5)), p2: R("twenty-three.", "two") };
  const four = R("four", "sec");
  const sc = { four, annual: R("annual", "sec"), m: [four + 0.15, four + 0.5, four + 0.85, four + 1.2] };
  const F = c("fx");
  const fx = { y: [wt("twenty", F) - F, wt("twenty", F + 2.6) - F, wt("twenty", F + 5.8) - F, wt("twenty", F + 8.0) - F], land: [R("twenty-nine", "fx"), R("forty-six.", "fx"), R("eighty-one", "fx"), wt("two.", F + 9.5) - F], annual: 0 };
  const bo = { twelve: R("twelve", "both"), podiums: R("podiums,", "both"), two: R("two", "both"), wins: R("wins.", "both"), numbers: R("numbers", "both"), real: R("real.", "both") };
  const nw = { y26: R("twenty", "now"), dec: R("december", "now"), place: R("place,", "now"), num: R("three", "now"), land: R("seven", "now"), interim: R("interim,", "now"), notaud: R("not", "now"), second: R("second", "now"), land2: R("eighteen.", "now") };
  const ns = { doesnt: R("doesnt", "noshare"), share: R("share", "noshare"), draws: R("draws", "noshare"), boxes: R("boxes.", "noshare") };
  const hk = { what: R("what", "hook"), edge: R("edge", "hook") };
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Ladder5 t={t} step={5} /> },
    { at: c("claim"), native: true, el: (t) => <Claim07 t={t} b={cl} /> },
    { at: c("tables"), native: true, el: (t) => <Tables07 t={t} b={tb} /> },
    { at: c("tw"), native: true, el: (t) => <Tw07 t={t} b={tw} /> },
    { at: c("two"), native: true, el: (t) => <Two07 t={t} b={two} /> },
    { at: c("sec"), native: true, el: (t) => <Sec07 t={t} b={sc} /> },
    { at: c("fx"), native: true, el: (t) => <Fx07 t={t} b={fx} /> },
    { at: c("both"), native: true, el: (t) => <Both07 t={t} b={bo} /> },
    // now + gap (the "gap" cue is inside this figure: second place lands on "eighteen")
    { at: c("now"), native: true, el: (t) => <Now07 t={t} b={nw} /> },
    { at: c("noshare"), native: true, el: (t) => <Noshare07 t={t} b={ns} /> },
    { at: c("hook"), native: true, el: (t) => <Hook07 t={t} b={hk} /> },
  ]);
} };
