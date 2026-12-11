import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Tests5 } from "../story";
import { ordered } from "../../bots/figs/10";
import { S5Bits, Firms09, Mix09, Coins09, Bars09, List09, Customer09, WhyTs09, OneRule09, Attempts09, Price09, Ads09, Fair09, Hook09 } from "../figs/09";
// 09_firms — Test 5: more firms (dur 114.1 s). SFX: s5 big_reveal · apex/mff/tpt shutter · mixworse stamp · ts cash · ap/mf/tp pill_down
// · k66 riser→crash · customer pop · onerule scan · k59/k173 soft · k1235 drop_bass · price verdict · reset whoosh_reverse.
const ID = "09_firms";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const P09: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  // every word time resolved here (never inside el); arrays are local s after their spec's start
  const rel = (t0: number, xs: number[]) => xs.map((x) => x - t0);
  const T3 = c("three");
  const fi = rel(T3, [wt("three", T3), c("apex"), c("mff"), c("tpt"), c("rules"), wt("fifty", c("rules")), c("onetime"), wt("attempt", c("onetime")),
    wt("monthly", c("onetime")), c("k170"), wt("hundred", c("k170")), c("same"), wt("same", c("same") + 0.3), wt("same", wt("same", c("same") + 0.3) + 0.3), wt("same", c("same") + 2.5)]);
  const MW = c("mixworse"); const mw = rel(MW, [wt("worse", MW), wt("all", MW), wt("four", MW)]);
  const C5 = c("coin5"); const c5 = rel(C5, [wt("five", C5), wt("median", C5)]);
  const TS = c("ts");
  const land = [
    [c("ts"), wt("eight", c("ts")), wt("eighty-seven", c("ts")) + 0.15],
    [c("ap"), wt("minus", c("ap")), wt("seventy-two", c("ap")) + 0.15],
    [c("mf"), wt("minus", c("mf")), wt("sixty-four", c("mf")) + 0.15],
    [c("tp"), wt("minus", c("tp")), wt("ninety-five", c("tp")) + 0.15],
  ].map((l) => rel(TS, l));
  const disc = wt("discount", c("ap")) - TS, three = wt("three", c("mf")) - TS;
  const LI = c("list"); const li = rel(LI, [wt("four", LI), c("k66"), wt("sixty-seven", c("k66")) + 0.15, wt("year", c("k66")), wt("buying", c("attempts"))]);
  const CU = c("customer"); const cu = rel(CU, [wt("trader", CU), wt("customer", CU), wt("chart", CU)]);
  const WY = c("whyts"); const wy = rel(WY, [wt("top", wt("come", WY))]);
  const OR = c("onerule");
  const orb = rel(OR, [c("asis"), c("k59"), wt("dollars", c("k59")), wt("break", c("k59")), c("buffer"), c("k173"), wt("seventy-three", c("k173")) + 0.1, c("barely"),
    c("fee119"), wt("for", c("fee119")), wt("hundred", c("fee119")), c("k1235"), wt("thirty-five", c("k1235"))]);
  const FA = c("fail"); const fa = rel(FA, [wt("fail", FA), wt("few", FA), c("buy"), wt("lot", c("buy"))]);
  const PR = c("price"); const pr = rel(PR, [wt("matters", PR), wt("payout", PR)]);
  const AD = c("ads"); const ad = rel(AD, [wt("shows", AD), c("reset"), wt("shown", c("reset")), wt("reset", c("reset") + 0.2)]);
  const FR = c("fair"); const fr = rel(FR, [wt("judgment", FR), wt("recommendation", FR), wt("public", c("public")), wt("written", c("public")), wt("change", c("change"))]);
  const HK = c("hook"); const hk = rel(HK, [wt("strategy", HK), wt("hold", HK)]);
  return ordered(ID, [
    // s5 · BIG REVEAL: TEST 5 OF 5 lit; coin ↔ reset motifs
    { at: 0, native: true, el: (t) => <><Tests5 t={t} step={5} /><S5Bits t={t} /></> },
    // three…same · SHUTTER on each firm pill (apex/mff/tpt); ruled cards on "rules"; "$50K" on "fifty"; one-time fee / $49 / mo / $170 / mo resets; 4 links → "same …"
    { at: c("three"), native: true, el: (t) => <Firms09 t={t} b={fi} /> },
    // mixworse · STAMP: narrow coral bell + seal "WORSE"; ↓ on each firm on "all four"
    { at: MW, native: true, el: (t) => <Mix09 t={t} b={mw} /> },
    // coin5 · five coins + tiny prop paths → links into "median / yr"
    { at: C5, native: true, el: (t) => <Coins09 t={t} b={c5} /> },
    // ts/ap/mf/tp · CASH / PILL_DOWN: each bar drops on its cue, counter runs from "minus" and lands on the last word
    { at: TS, native: true, el: (t) => <Bars09 t={t} land={land} disc={disc} three={three} /> },
    // list/k66/attempts · "$490 / attempt" reset on "four"; CRASH: the huge bar plunges + shake on k66, −$66,267 lands on "sixty-seven"; resets fill the bar
    { at: LI, native: true, el: (t) => <List09 t={t} b={li} /> },
    // customer · POP: you → prop firm money link; "trader" struck; "customer" on "customer"; "with a chart"
    { at: CU, native: true, el: (t) => <Customer09 t={t} b={cu} /> },
    // whyts · Topstep +$887 · $49 / mo · "?"
    { at: WY, native: true, el: (t) => <WhyTs09 t={t} b={wy} /> },
    // onerule…k1235 · SCAN; −$59 (soft hit) · $2,100 buffer → −$173 (soft hit) · $49 / mo struck → $119 one-time → −$1,235 (DROP_BASS + shake)
    { at: OR, native: true, el: (t) => <OneRule09 t={t} b={orb} /> },
    // fail/buy · wild trailing path with resets; resets multiply on "buy"
    { at: FA, native: true, el: (t) => <Attempts09 t={t} b={fa} /> },
    // price · VERDICT: beam tips to the huge reset; ">" on "matters"
    { at: PR, native: true, el: (t) => <Price09 t={t} b={pr} /> },
    // ads/reset · ad shows PAYOUT; WHOOSH_REVERSE: dashed ad with reverse-spinning reset, "never shown"
    { at: AD, native: true, el: (t) => <Ads09 t={t} b={ad} /> },
    // fair/public/change · neutral checklist; prices flicker on "change"
    { at: FR, native: true, el: (t) => <Fair09 t={t} b={fr} /> },
    // hook · one mint path holds up → "?"
    { at: HK, native: true, el: (t) => <Hook09 t={t} b={hk} /> },
  ]);
} };
