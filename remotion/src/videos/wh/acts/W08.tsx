import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { CapBars, Five0, TopUp, CopyCant, Same2, ExcuseQ } from "../figs/08";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["08_leverage"].words;
// 08_leverage — capped leverage: −$607k (10×) / −$518k (3×) vs −$496k; less leverage, bigger loss (SFX `more` crash); 5 wiped at 3×; whales top up, your copy can't; the excuse "?".
const ID = "08_leverage";
export const W08: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const L = (w: string, from: string, base: string) => wt(w, c(from)) - c(base);
  return [
    // cap → more · leverage rings clamp on "capped"; 10× bar grows from "minus" and lands on "seven"; 3× from "minus" lands on "eighteen"; mint ↓ on "less"; coral pulse on "bigger" (cue more)
    { at: 0, native: true, el: (t) => <CapBars t={t} b={[L("capped", "cap", "cap"), c("x10"), L("minus", "x10", "cap"), L("seven", "x10", "cap") + 0.2, c("x3"), L("minus", "x3", "cap"), L("eighteen", "x3", "cap") + 0.3, c("less"), c("more")]} /> },
    // five · 5 cliffs land on "zero"; "at 3×" on "three"
    { at: c("five"), native: true, el: (t) => <Five0 t={t} b={[L("zero", "five", "five"), L("three", "five", "five")]} /> },
    // how / dep / kept / top · "?" → whale line draws on "some", dives below $0 on "lost", several × on "several", deposits on "depositing", side wallets on "other", arrows on "wallets"
    { at: c("how"), native: true, el: (t) => <TopUp t={t} b={[L("some", "dep", "how"), L("lost", "dep", "how"), L("several", "dep", "how"), L("depositing", "kept", "how"), L("other", "top", "how"), L("wallets", "top", "how")]} /> },
    // you / din · the copy dives on "can't"; $100,000 on "hundred"; $0 on "zero"; "copy over" on "over"
    { at: c("you"), native: true, el: (t) => <CopyCant t={t} b={[L("cant", "you", "you"), L("hundred", "din", "you"), L("zero", "din", "you"), L("over", "din", "you")]} /> },
    // look / not · his account on "his", yours on "yours", "=" on "same"; split + "≠" on "not"; "2 accounts" on "account"
    { at: c("look"), native: true, el: (t) => <Same2 t={t} b={[L("his", "look", "look"), L("yours", "look", "look"), L("same", "look", "look"), L("not", "not", "look"), L("account", "not", "look")]} /> },
    // exc · the excuse: clock "?"
    { at: c("exc"), native: true, el: (t) => <ExcuseQ t={t} b={[L("excuse", "exc", "exc")]} /> },
  ];
} };
