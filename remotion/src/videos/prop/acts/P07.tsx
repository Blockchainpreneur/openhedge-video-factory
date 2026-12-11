// 07_why — why the firm pays for luck + mid CTA (dur 57.7 s). SFX hits: capfee metal floor · payruns cash payout · k49 ticking coins →
// Reset "$49 / mo" · m50 metal slots · runout blip "out of contracts" · agent big reveal (OpenHedge logo ALONE) · filter scan · plug layers · hook riser split.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Shape07, Swing07, Slow07, Wall07, Bridge07, ShapeOpt07, Agent07, Funds07, Filter07, Plug07, Back07, Hook07 } from "../figs/07";
const ID = "07_why";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const P07: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: string) => wt(w, c(after ?? from)) - c(from);
  const C = (n: string, from: string) => c(n) - c(from);
  const sh = [R("shape", "struct"), C("capfee", "struct"), R("fee", "struct", "capfee"), C("payruns", "struct"), R("runs", "struct", "payruns")]; // .75 1.79 3.44 4.04 5.23
  const sw = [R("rewards", "swings"), R("swings", "swings")]; // .44 1.12
  const sl = [R("smooth", "slow"), R("slowly", "slow"), C("never", "slow"), R("target", "slow", "never"), C("k49", "slow"), R("forty-nine", "slow", "k49"), R("month", "slow", "k49"), C("giveup", "slow"), R("up", "slow", "giveup")];
  const wa = [R("hard", "wall"), R("wall", "wall"), C("m50", "wall"), R("fifty-thousand", "wall", "m50"), wt("fifty", wt("allows", c("m50"))) - c("wall"), R("micro", "wall", "m50"),
    C("thirty", "wall"), R("thirty", "wall", "thirty"), R("high", "wall", "thirty"), C("runout", "wall"), R("contracts", "wall", "runout"), R("strategies", "wall", "runout")];
  const br = [R("edge", "bridge")]; // 1.50
  const so = [R("capped", "shape"), R("open", "shape"), wt("shape", wt("open", c("shape"))) - c("shape"), R("right", "shape"), C("inside", "shape"), R("edge", "shape", "inside"), R("coin", "shape", "inside")];
  const ag = [R("openhedge", "agent"), R("founded", "agent")]; // 1.04 2.39
  const fu = [R("hundred", "funds")]; // 1.51
  const fi = [R("asymmetric", "filter", "asym"), R("hard", "filter", "asym")]; // 2.31 4.11
  const pl = [R("code", "plug"), R("anything", "plug"), wt("plug", c("plug") + 1) - c("plug")]; // .33 .93 1.52
  const bk = [R("viewer", "back"), R("wanted", "back", "timing"), R("regular", "back", "timing"), R("payouts", "back", "timing")];
  const hk = [R("each", "hook"), R("own", "hook")]; // .45 1.80
  return ordered(ID, [
    // struct · the account walk; capfee IMPACT: hard floor + "max loss = the fee"; payruns CASH: payout dot → "payout"
    { at: 0, native: true, el: (t) => <Shape07 t={t} b={sh} /> },
    // swings · small vs big swings; payouts glow on "swings"
    { at: c("swings"), native: true, el: (t) => <Swing07 t={t} b={sw} /> },
    // slow · smooth decline never hits target; k49 TICKING coins into Reset "$49 / mo"; give up
    { at: c("slow"), native: true, el: (t) => <Slow07 t={t} b={sl} /> },
    // wall · m50 IMPACT: 50 slots slam in; "50" on "fifty"; 30 strategies fill them; runout BLIP: full, "out of contracts"
    { at: c("wall"), native: true, el: (t) => <Wall07 t={t} b={wa} /> },
    // bridge · nine lines merge; the edge slot stays empty, struck
    { at: c("bridge"), native: true, el: (t) => <Bridge07 t={t} b={br} /> },
    // shape / inside · option shape: capped loss, open upside, right shape; coin struck; outcome bell slides right on "edge"
    { at: c("shape"), native: true, el: (t) => <ShapeOpt07 t={t} b={so} /> },
    // agent · BIG REVEAL: OpenHedge logo ALONE + rings; "founder"
    { at: c("agent"), native: true, el: (t) => <Agent07 t={t} b={ag} /> },
    // funds · 100 abstract dots, "100" lands on "hundred" (logo small, alone)
    { at: c("funds"), native: true, el: (t) => <Funds07 t={t} b={fu} /> },
    // filter · SCAN sweep; sieve keeps the asymmetric few; "hard rules"
    { at: c("filter"), native: true, el: (t) => <Filter07 t={t} b={fi} /> },
    // plug · LAYERS: plug clicks; "</>" struck on "code"; pulse on "plug"
    { at: c("plug"), native: true, el: (t) => <Plug07 t={t} b={pl} /> },
    // back / timing · the viewer → 12 dashed month slots; "regular payouts"
    { at: c("back"), native: true, el: (t) => <Back07 t={t} b={bk} /> },
    // hook · RISER: one account splits into five; "?"
    { at: c("hook"), native: true, el: (t) => <Hook07 t={t} b={hk} /> },
  ]);
} };
