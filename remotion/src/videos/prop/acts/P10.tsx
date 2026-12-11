import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { LogoAt } from "../../gpt2/media";
import { ordered } from "../../bots/figs/10";
import { Orb10, Lives10, Ranges10, Signup10, Years10, Assume10, Checks10, Limits10, Hook10 } from "../figs/10";
// 10_survivor — the one survivor: Nasdaq opening range breakout (dur 71.4 s). SFX: orb swell · p86 reveal · ranges bubbles · y20 pill_down
// · y21 coins_pour · k6369 crash · memo scratch · cent/hand/realorder blip_confirm · how riser (end-aligned).
const ID = "10_survivor";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const P10: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (t0: number, xs: number[]) => xs.map((x) => x - t0);
  const ob = [wt("opening", 0), wt("nasdaq", 0), wt("high", c("box")), wt("low", c("box")), wt("first", c("box")), wt("open", c("box") + 0.5), wt("trade", c("break")), wt("breaks", c("break"))];
  const LV = c("lives"); const lv = rel(LV, [wt("prop", LV), c("p86"), wt("eighty-six", c("p86")) + 0.5, wt("hundred", c("p86")), wt("percent", c("p86")), wt("fourteen", c("p86"))]);
  const RG = c("ranges"); const rg = rel(RG, [wt("held", RG), wt("five", c("r5")), wt("sixty", c("r60"))]);
  const SU = c("signup"); const su = rel(SU, [wt("five", SU), wt("tomorrow", SU)]);
  const YR = c("years"); const yr = rel(YR, [wt("year", YR), c("y20"), wt("minus", c("y20")), wt("fifteen", c("y20")), c("y21"), wt("every", c("y21")),
    wt("twenty-five", c("y25")), c("y26"), wt("so", c("y26")), c("k6369"), wt("sixty-nine", c("k6369"))]);
  const AS = c("assume"); const as = rel(AS, [wt("fourteen", AS), wt("assumes", AS), wt("good", AS), c("memo"), wt("signed", c("memo"))]);
  const CK = c("checks"); const ck = rel(CK, [c("twice"), wt("separately", c("twice")), c("cent"), wt("cent", c("cent")), c("hand"), wt("hand", c("hand") + 0.5),
    c("realorder"), wt("same", c("realorder"))]);
  const LM = c("limits"); const lm = rel(LM, [c("live"), wt("modelled", c("live")), c("costs"), wt("commission", c("costs"))]);
  const HK = c("hook"); const hk = rel(HK, [wt("coin", HK), c("how"), wt("diversification", c("how"))]);
  return ordered(ID, [
    // orb/box/break · SWELL: the intraday line draws; nasdaq logo on "Nasdaq"; first-minutes box, high/low; breakout arrow + "trade the break"
    { at: 0, native: true, el: (t) => <><Orb10 t={t} b={ob} /><LogoAt slug="nasdaq" t={t} at={ob[1]} x={960} y={130} h={56} /></> },
    // lives/p86 · REVEAL: 86% field (count lands on "eighty-six") → 100% field on "hundred"; "of lives in profit"
    { at: LV, native: true, el: (t) => <Lives10 t={t} b={lv} /> },
    // ranges · BUBBLES: six range boxes pop with checks; "5" on "five", "60" on "sixty"
    { at: RG, native: true, el: (t) => <Ranges10 t={t} b={rg} /> },
    // signup · five account paths; coral pause
    { at: SU, native: true, el: (t) => <Signup10 t={t} b={su} /> },
    // years…k6369 · PILL_DOWN 2020 −$6,115; COINS_POUR 2021–25; CRASH 2026 −$6,369 "so far"
    { at: YR, native: true, el: (t) => <Years10 t={t} b={yr} /> },
    // assume/memo · 14-year ring re-using the good years; SCRATCH: 2026 flashes, loop crossed, "2026: not signed off"
    { at: AS, native: true, el: (t) => <Assume10 t={t} b={as} /> },
    // checks · simulator linked to checklist; BLIP checks on cent / hand / realorder
    { at: CK, native: true, el: (t) => <Checks10 t={t} b={ck} /> },
    // limits · evaluation → funded → live (dashed, not modelled); four firms → one commission
    { at: LM, native: true, el: (t) => <Limits10 t={t} b={lm} /> },
    // hook/how · RISER: back to the coin; coin vs the mix bell + "?"
    { at: HK, native: true, el: (t) => <Hook10 t={t} b={hk} /> },
  ]);
} };
