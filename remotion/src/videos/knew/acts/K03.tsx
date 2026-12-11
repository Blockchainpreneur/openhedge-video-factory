// 03_fed — ROUND 1: the Fed (dur 119.6 s). SFX: s1 big_reveal (ladder lights round 1), n20 ROLL 1.20 s ("20 / 20" + 20 checks), d87 pill_up ("day before" pill + rings,
// 87.5 % flies into the Thermo on its word), m659 cash ("$659M" slam + gold rays + packets into the meeting), none stamp ("NO CHANGE"), joke record_scratch ($659M jitter + scratch),
// miss glass_crack (meeting ring cracks coral, "1 miss"), p56 pill_down (Thermo 56 % + "5 min before"), easy transition (race scene), n86 ROLL 1.40 s ("86,400"),
// same zap_link (lead-lag bars TO SCALE + links + WhoFirst "same 10 min"), after drop_tapestop (packets slow to a stop, "after 0"), lost pill_down ("lost in every version" drops, bars TO SCALE),
// verdict verdict (seal slam → "bonds already know"). Ends on "?" + moon.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Round1, Grid20, Sep26, Jan659, NoChange, Joke659, Miss, Flip, Easy, Windows, Same, Jobs, Trade, Lost, Hobby, Verdict, Hook03 } from "../figs/03";
const ID = "03_fed";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const K03: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  // rel(from, [cue | [word, afterCue]]) → local seconds from the spec start
  const rel = (from: string, xs: (string | [string, string])[]) => xs.map((x) => (typeof x === "string" ? c(x) : wt(x[0], c(x[1]))) - c(from));
  const b0 = rel("s1", ["good", ["fed", "good"]]);
  const b20 = rel("n20", [["before", "n20"], ["twenty", "n20"], ["favorite", "n20"], ["right", "n20"]]);
  const b26 = rel("sep26", [["raised", "sep26"], "w53", ["coin", "w53"], ["fifty-three", "w53"], "d87", ["eighty-seven", "d87"], ["twenty", "sep26"], ["fed", "sep26"], ["half", "d87"]]);
  const bj = rel("jan", ["m659", ["one", "m659"], ["twenty", "jan"], ["million", "m659"]]);
  const bn = rel("none", ["p995", ["ninety-nine", "p995"], ["change", "none"]]);
  const bk = c("joke"); const bjk = [wt("nothing", bk), wt("nothing", wt("did", bk)), wt("flawlessly", bk), wt("predict", bk), wt("committee", bk)].map((x) => x - bk);
  const bm = rel("miss", ["sep24", ["half", "sep24"], ["one", "miss"], ["fed", "sep24"]]);
  const bf = rel("fav", [["favored", "fav"], "flip", ["mind", "flip"], "p56", ["fifty-six", "p56"], "buzz", ["wrong", "buzz"], ["quarter", "p56"]]);
  const be = rel("easy", [["too", "easy"], "fast", ["faster", "fast"], ["easy", "easy"], ["bond", "easy"]]);
  const bw = rel("win", [["ten-minute", "win"], ["thirty", "win"], "n86", "cmp", ["who", "guess"], ["meeting", "win"], ["treasury", "cmp"], "guess"]);
  const bs = rel("same", [["ten", "same"]]);
  const bjo = rel("jobs", [["report", "jobs"], ["react", "jobs"], "after", ["nothing", "after"]]);
  const bt = rel("trade", ["rule", ["one", "rule"], ["later", "rule"], ["commissions", "rule"], ["slippage", "rule"], ["ten", "hold"], ["thirty", "hold"], ["hour", "hold"], ["trade", "trade"], ["jump", "rule"], ["buy", "rule"], ["treasury", "rule"]]);
  const bl = rel("lost", ["p48", ["forty-eight", "p48"], ["trades", "p48"]]);
  const bh = rel("hobby", [["half", "hobby"], ["costs", "hobby"], ["hobby", "hobby"], ["sounds", "hobby"]]);
  const bv = rel("verdict", [["expensive", "verdict"], ["bonds", "verdict"], ["know", "verdict"]]);
  const bo = rel("hook", [["economics", "hook"], ["every", "hook"], ["economist", "hook"], "next", ["model", "next"], ["wall", "hook"]]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Round1 t={t} b={b0} /> },
    { at: c("n20"), native: true, el: (t) => <Grid20 t={t} b={b20} /> },
    { at: c("sep26"), native: true, el: (t) => <Sep26 t={t} b={b26} /> },
    { at: c("jan"), native: true, el: (t) => <Jan659 t={t} b={bj} /> },
    { at: c("none"), native: true, el: (t) => <NoChange t={t} b={bn} /> },
    { at: c("joke"), native: true, el: (t) => <Joke659 t={t} b={bjk} /> },
    { at: c("miss"), native: true, el: (t) => <Miss t={t} b={bm} /> },
    { at: c("fav"), native: true, el: (t) => <Flip t={t} b={bf} /> },
    { at: c("easy"), native: true, el: (t) => <Easy t={t} b={be} /> },
    { at: c("win"), native: true, el: (t) => <Windows t={t} b={bw} /> },
    { at: c("same"), native: true, el: (t) => <Same t={t} b={bs} /> },
    { at: c("jobs"), native: true, el: (t) => <Jobs t={t} b={bjo} /> },
    { at: c("trade"), native: true, el: (t) => <Trade t={t} b={bt} /> },
    { at: c("lost"), native: true, el: (t) => <Lost t={t} b={bl} /> },
    { at: c("hobby"), native: true, el: (t) => <Hobby t={t} b={bh} /> },
    { at: c("verdict"), native: true, el: (t) => <Verdict t={t} b={bv} /> },
    { at: c("hook"), native: true, el: (t) => <Hook03 t={t} b={bo} /> },
  ]);
} };
