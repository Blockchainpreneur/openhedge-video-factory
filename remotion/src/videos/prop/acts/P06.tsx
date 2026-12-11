// 06_mix — Test 3: mixing (dur 87.6 s). SFX hits: s3 ladder · c015 ROLL 0.015 · pods shutter · down drop · k966/k2017 bars · k2688 crash ·
// zero2 verdict "0 / 1,000" · sub scratch · reason pulse · loss drop · p14 pop · p0 blip · only ding.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Ladder06, Corr06, Pods06, Smooth06, Mix06, Sub06, Held06, Bells06, Up06, Streak06, Hook06 } from "../figs/06";
const ID = "06_mix";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const P06: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: string) => wt(w, c(after ?? from)) - c(from);
  const C = (n: string, from: string) => c(n) - c(from);
  const ld = [R("mixing", "s3"), R("smooth", "s3"), R("curve", "s3")]; // 1.61 2.02 2.73
  const co = [R("strategies", "corr"), R("barely", "corr"), C("c015", "corr"), R("five", "corr", "c015"), C("zero", "corr")]; // .22 .97 2.54 6.88 7.81
  const po = [R("millennium", "pods"), R("citadel", "pods"), R("built", "pods"), C("books", "pods"), R("roof", "pods", "books")]; // 1.50 2.32 3.14 4.71 6.50
  const sm = [R("mixing", "paper"), R("smoother", "paper"), C("smooth", "paper"), C("down", "paper")]; // .82 2.10 3.33 5.12
  const mx = [0, C("k966", "one"), R("sixty-six", "one", "k966"), C("p27", "one"), C("three", "one"), C("k2017", "one"), R("seventeen", "one", "k2017"),
    C("p5", "one"), C("nine", "one"), C("k2688", "one"), R("eighty-eight", "one", "k2688"), C("zero2", "one"), R("zero", "one", "zero2")];
  const sb = [R("portfolio", "sub"), R("subscription", "sub")]; // .83 1.62
  const he = [R("every", "every"), R("risk", "every"), R("with", "every"), R("slippage", "every"), C("firms4", "every"), R("four", "every", "firms4"), R("tested", "every", "firms4")];
  const be = [C("predict", "reason"), R("predictable", "reason", "predict"), C("win", "reason"), R("reliable", "reason", "win"), C("lose", "reason"), C("loss", "reason")];
  const up = [R("rules", "norules"), C("p14", "norules"), R("fourteen", "norules", "p14"), C("p2", "norules"), R("two", "norules", "p2"), C("p0", "norules"), R("practically", "norules", "p0"), R("never", "norules", "p0")];
  const sk = [R("removed", "streaks"), R("streaks", "streaks"), C("only", "streaks"), R("paid", "streaks", "only")];
  const hk = [R("why", "hook"), R("luck", "hook")];
  return ordered(ID, [
    // s3 · BIG REVEAL: TEST 3 OF 5 lit; nine lines merge on "mixing"; smooth line on "smooth"; "?" on "curve"
    { at: 0, native: true, el: (t) => <Ladder06 t={t} b={ld} /> },
    // corr · nine independent lines + scan; ROLL on c015 (0.015 lands in 1.4 s, holds); 63×63 lattice; "basically zero"
    { at: c("corr"), native: true, el: (t) => <Corr06 t={t} b={co} /> },
    // pods · SHUTTER; Millennium / Citadel white pills linked to one roof; many separate books
    { at: c("pods"), native: true, el: (t) => <Pods06 t={t} b={po} /> },
    // paper · on-paper sheet, smooth mint line; smooth: it does; DOWN: tilts coral (drop)
    { at: c("paper"), native: true, el: (t) => <Smooth06 t={t} b={sm} /> },
    // one…zero2 · −$966 → −$2,017 → −$2,688 (CRASH) bars + 1,000-life field 27% → 5% → 0 / 1,000 (VERDICT)
    { at: c("one"), native: true, el: (t) => <Mix06 t={t} b={mx} /> },
    // sub · SCRATCH: portfolio ring glitches + struck; Reset "$49 / mo" subscription
    { at: c("sub"), native: true, el: (t) => <Sub06 t={t} b={sb} /> },
    // every / firms4 · risk dial, slippage toggle, four firm pills → same result
    { at: c("every"), native: true, el: (t) => <Held06 t={t} b={he} /> },
    // reason · PULSE; bells: predictable → reliable profit → reliable loss (DROP on loss)
    { at: c("reason"), native: true, el: (t) => <Bells06 t={t} b={be} /> },
    // norules · walls dissolve; p14 POP 14%; p2 2%; p0 BLIP ~0%
    { at: c("norules"), native: true, el: (t) => <Up06 t={t} b={up} /> },
    // streaks · lucky runs erased by the mix; DING on only: the payout slots → "the only payouts"
    { at: c("streaks"), native: true, el: (t) => <Streak06 t={t} b={sk} /> },
    // hook · coin + wild account → "?" · "pay for luck?"
    { at: c("hook"), native: true, el: (t) => <Hook06 t={t} b={hk} /> },
  ]);
} };
