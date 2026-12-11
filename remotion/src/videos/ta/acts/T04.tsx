import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { TierF, Feed, GapGo, Gaps3, Thousands, Periods, Scanner, SellTo, Drop2x, Family6, Flip } from "../figs/04";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["04_ftier"].words;
// 04_ftier — F tier: the crowd chasing the gap. SFX hits: res (crash → the give-back falls, shake), back (whoosh → the curve flips 180°).
const ID = "04_ftier";
export const T04: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const L = (w: string, from: string) => wt(w, c(from)) - c(from);
  const tik = c("tik"), gap = c("gap"), g4 = c("g4"), k = c("k"), both = c("both"), why = c("why"), you = c("you"), drop = c("drop"), fam = c("fam"), flip = c("flip");
  const gapB: [number, number, number, number, number] = [L("eight", "gap"), L("buy", "buy") + c("buy") - gap, c("res") - gap, wt("nine", c("res")) - gap, wt("gap", c("name")) - gap];
  const g4B: [number, number, number, number, number, number] = [L("four", "g4"), L("seven", "g4"), wt("five", c("vol")) - g4, wt("volume", c("vol")) - g4, wt("higher", c("vol")) - g4, wt("six", c("vol")) - g4];
  const kB: [number, number, number] = [L("samples", "k"), L("thousands", "k"), L("trades", "k")];
  const bothB: [number, number, number, number, number, number] = [L("lost", "both"), L("eighteen", "both"), L("twenty-two", "both"), wt("again", c("again")) - both, wt("twenty-three", c("again")) - both, wt("twenty-six", c("again")) - both];
  const whyB: [number, number, number, number] = [c("scan") - why, wt("every", c("scan")) - why, wt("everyone", c("already")) - why, wt("already", c("already") + 0.5) - why];
  const youB: [number, number, number] = [L("early", "you"), L("person", "you"), L("sell", "you")];
  const dropB: [number, number, number, number, number] = [L("buying", "drop"), L("drops", "drop"), L("twice", "drop"), L("range", "drop"), wt("four", c("d04")) - drop];
  const famB: [number, number, number, number, number] = [L("whole", "fam"), L("moved", "fam"), wt("six", c("six")) - fam, wt("not", c("none")) - fam, wt("one", c("none")) - fam];
  const flipB: [number, number, number] = [c("back") - flip, wt("upside", c("back")) - flip, wt("down", c("back")) - flip];
  return [
    // ft · TierStack step 1 (F lit); the F row cracks coral on "hurts"
    { at: 0, native: true, el: (t) => <TierF t={t} b={[L("hurts", "ft")]} /> },
    // tik · phone frame scrolling gap charts; "½" half-ring on "half"; coral crowd orbits on "built"
    { at: tik, native: true, el: (t) => <Feed t={t} b={[L("half", "tik"), L("built", "tik")]} /> },
    // gap · ≥ 8% step (eight), buy (buy), CRASH res: give-back + shake, −1.9% (nine), "gap and go" (name)
    { at: gap, native: true, el: (t) => <GapGo t={t} b={gapB} /> },
    // g4 / vol · 4% gap → −0.7% (seven); 5× volume spike + higher close → −1.6% (six)
    { at: g4, native: true, el: (t) => <Gaps3 t={t} b={g4B} /> },
    // k · thousands of trades each (three sunflowers bloom)
    { at: k, native: true, el: (t) => <Thousands t={t} b={kB} /> },
    // both / again · 2018–2022 and 2023–2026 bands, both coral
    { at: both, native: true, el: (t) => <Periods t={t} b={bothB} /> },
    // why / scan / already · "?", radar sweep, every scanner beams at it, the crowd piles in
    { at: why, native: true, el: (t) => <Scanner t={t} b={whyB} /> },
    // you · you at the top, "early" far below, the crowd sells to you, the give-back
    { at: you, native: true, el: (t) => <SellTo t={t} b={youB} /> },
    // drop · drop > 2× daily range → buy → −0.4% (four)
    { at: drop, native: true, el: (t) => <Drop2x t={t} b={dropB} /> },
    // fam / six / none · 6 nodes → "6" → struck one by one → "0 / 6"
    { at: fam, native: true, el: (t) => <Family6 t={t} b={famB} /> },
    // flip / back · WHOOSH: the crowd curve rotates 180° → mint ring on "upside" → "?" on "down"
    { at: flip, native: true, el: (t) => <Flip t={t} b={flipB} /> },
  ];
} };
