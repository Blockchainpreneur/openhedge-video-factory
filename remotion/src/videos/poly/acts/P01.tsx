import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Promises4 } from "../story";
import { PromiseHit } from "../../gpt7/figs/01";
import { Plug } from "../../exits1/figs/01";
import { Wallet01, Ledger01, Replay01, Same01, Tease01, Loop01, PromLinks } from "../figs/01";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["01_cold"].words;
// 01_cold — cues q1 q2 q3 q4 q5 q6 q7 o1 o2 o3 o4 loop (dur 29.9 s). A change every ~1 s.
// SFX: q1 slam + tick roll (counter 0.4 → "million"), q3 whoosh + tick roll (fills counter), q5 cash (real bar grows ON the cue), q6 crash (1-min bar + shake),
// q7 clock ticking (DelayClock sweeps), o1 pop, o4 click (Plug), loop riser → impact at +1.9 s (the "?" slams).
const ID = "01_cold";
export const P01: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string) => wt(w, c(from)) - c(from);
  const q1 = [R("polymarket", "q1"), R("fifteen", "q1"), R("million", "q1"), R("year", "q1")]; // .67 1.72 3.29 4.34
  const q2 = [R("trade", "q2"), R("public", "q2")]; // .30 1.05
  const q3 = [R("replayed", "q3"), R("million", "q3")]; // .52 2.24
  const q4 = [R("side", "q4"), R("size", "q4")]; // .30 1.27
  const q5 = c("q5");
  const tz = [R("million", "q5"), c("q6") - q5, wt("one", c("q6")) - q5, c("q7") - q5, wt("minute", c("q7")) - q5]; // .97 1.80 2.24 2.99 3.66
  const wins = R("wins", "o1"); // 1.23
  const o4 = { run: R("option", "o4"), code: R("code", "o4") }; // .90 2.24
  const lp = [R("how", "loop"), R("minute", "loop"), R("erase", "loop"), 1.9]; // .45 1.39 1.80 | impact
  const P4 = (f: number) => (t: number) => <><Promises4 t={t + 2} on={[0, 0, 0, 0]} focus={f} /><PromLinks t={t + 2} focus={f} /></>;
  return [
    // q1 · SLAM: gold wallet out of the crowd; "Polymarket"; $15.4M counts from 0.4 s and lands on "million"; 2026 ring on "year"
    { at: 0, native: true, el: (t) => <Wallet01 t={t} b={q1} /> },
    // q2 · ledger floods with fills from the wallet (Link packets); "every trade"; "public" + scan
    { at: c("q2"), native: true, el: (t) => <Ledger01 t={t} b={q2} /> },
    // q3 · WHOOSH + ticks: gold stream mirrored by a mint copy on "replayed"; 1.62M fills lands on "million"
    { at: c("q3"), native: true, el: (t) => <Replay01 t={t} b={q3} /> },
    // q4 · same side (arrows) · same size (radii match, "=")
    { at: c("q4"), native: true, el: (t) => <Same01 t={t} b={q4} /> },
    // q5 CASH $15.35M bar · q6 CRASH $1.03M bar + shake · q7 TICK DelayClock +1 min → coral Link squeezes the bar; "1 min late" on "minute"
    { at: q5, native: true, el: (t) => <Tease01 t={t} b={tz} /> },
    // o1 · POP: the four promises land, chained by Links; focus #1 on "wins"
    { at: c("o1"), native: true, el: (t) => <><Promises4 t={t} on={[0, 0.15, 0.3, 0.45]} focus={t > wins ? 0 : undefined} /><PromLinks t={t} focus={t > wins ? 0 : undefined} /><PromiseHit t={t} i={0} at={wins} /></> },
    // o2 · promise #2 (the copy test)
    { at: c("o2"), native: true, el: (t) => <>{P4(1)(t)}<PromiseHit t={t} i={1} at={0} /></> },
    // o3 · promise #3 (the war bets)
    { at: c("o3"), native: true, el: (t) => <>{P4(2)(t)}<PromiseHit t={t} i={2} at={0} /></> },
    // o4 · CLICK: the plug clicks in at 0.22; a mint line runs on "option"; </> struck on "code"
    { at: c("o4"), native: true, el: (t) => <Plug t={t} click={0.22} bRun={o4.run} bCode={o4.code} /> },
    // loop · riser: coral Link $15.35M → $1.03M on "how", clock pulses on "minute", "?" slams on the impact
    { at: c("loop"), native: true, el: (t) => <Loop01 t={t} b={lp} /> },
  ];
} };
