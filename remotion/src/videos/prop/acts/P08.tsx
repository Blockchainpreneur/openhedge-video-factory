// 08_accounts — Test 4: more accounts (dur 55.7 s). SFX hits: s4 ladder · chances bubbles pop · p8 gauge 8% · dry45 ticking 0 → 45 months ·
// p32 gauge 32% · dry13 whoosh-tick shrink to 13 · less scratch + balance · k4257 crash counter · badmonth glitch band · other riser "?".
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Ladder08, Five08, Timing08, Grid08, Less08, Loss08, Copy08, Hook08 } from "../figs/08";
const ID = "08_accounts";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const P08: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: string) => wt(w, c(after ?? from)) - c(from);
  const C = (n: string, from: string) => c(n) - c(from);
  const live = wt("live", c("own"));
  const L = (w: string, after: string) => wt(w, c(after)) - live;
  const lv = [L("die", "own"), c("stay") - live, L("swings", "stay"), c("chances") - live, L("five", "chances"), L("lucky", "chances"), L("one", "chances")];
  const tm = [R("exactly", "timing"), R("wanted", "timing")];
  const gr = [C("p8", "acc1"), R("eight", "acc1", "p8"), C("dry45", "acc1"), R("forty-five", "acc1", "dry45"), C("years4", "acc1"), R("four", "acc1", "years4"),
    C("runway", "acc1"), R("startup", "acc1", "runway"), R("runway", "acc1", "runway"), R("know", "acc1", "runway"), C("acc5", "acc1"), wt("five", wt("accounts", c("acc5"))) - c("acc1"),
    C("p32", "acc1"), R("thirty-two", "acc1", "p32"), C("dry13", "acc1"), R("thirteen", "acc1", "dry13"), C("regular", "acc1"), R("regular", "acc1", "regular")];
  const ls = [R("regularly", "less"), R("less", "less"), R("spend", "less")];
  const lo = [R("four", "k4257"), R("fifty-seven", "k4257"), C("p16", "k4257"), R("sixteen", "k4257", "p16")];
  const cp = [R("same", "copy"), C("worse", "copy"), R("regular", "copy", "worse"), C("badmonth", "copy"), R("all", "copy", "badmonth"), R("five", "copy", "badmonth"), R("once", "copy", "badmonth")];
  const hk = [R("one", "hook"), R("firm", "hook"), C("other", "hook"), R("topstep", "hook", "other")];
  return ordered(ID, [
    // s4 · BIG REVEAL: TEST 4 OF 5 lit; five tiny separate accounts on "separate"
    { at: 0, native: true, el: (t) => <Ladder08 t={t} b={[R("separate", "s4")]} /> },
    // live / stay / chances · five accounts; "swings stay"; POP five chances; "5" vs "instead of 1"; lucky payouts flash
    { at: live, native: true, el: (t) => <Five08 t={t} b={lv} /> },
    // timing · the 48-month clock (first 4 years) + the viewer; "what he wanted"
    { at: c("timing"), native: true, el: (t) => <Timing08 t={t} b={tm} /> },
    // acc1 … regular · gauge 8% (p8) → 32% (p32 pop) + 48-month row: dry spell ticks to 45 (dry45), ≈ 4 years, runway joke, shrinks to 13 (dry13)
    { at: c("acc1"), native: true, el: (t) => <Grid08 t={t} b={gr} /> },
    // less · SCRATCH: "more regular" glitches; the balance tilts: regularly less than you spend
    { at: c("less"), native: true, el: (t) => <Less08 t={t} b={ls} /> },
    // k4257 · CRASH: five accounts → "−$4,257" / yr median; p16 field 16% in profit
    { at: c("k4257"), native: true, el: (t) => <Loss08 t={t} b={lo} /> },
    // copy · same strategy ×5; "8% of months"; GLITCH: one bad month hits all five at once
    { at: c("copy"), native: true, el: (t) => <Copy08 t={t} b={cp} /> },
    // hook · "Topstep" alone; RISER on other: three empty firm slots + "?"
    { at: c("hook"), native: true, el: (t) => <Hook08 t={t} b={hk} /> },
  ]);
} };
