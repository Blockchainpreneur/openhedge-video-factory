import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder } from "../story";
import { HF04, Five04, Corr04, Same04, Rank04, Grid04, Real04, Twice04, Plan04, Sheet04 } from "../figs/04";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["04_persist"].words;
// 04_persist — cues: r2 hf five corr noise same rank then top n65 n47 p72 p45 real lasts rare twice plan find copy ret sheet right.
// SFX hit: p72 (cash → the 72% mint arc sweeps ON the cue). Ends on "?" (right).
const ID = "04_persist";
export const P04: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const hf = c("hf"), five = c("five"), corr = c("corr"), noise = c("noise"), same = c("same"), rank = c("rank"), then = c("then"), top = c("top"), n65 = c("n65"),
    n47 = c("n47"), p72 = c("p72"), p45 = c("p45"), real = c("real"), lasts = c("lasts"), rare = c("rare"), twice = c("twice"), plan = c("plan"), find = c("find"),
    copy = c("copy"), ret = c("ret"), sheet = c("sheet"), right = c("right");
  const L = (w: string, after: number, base: number) => wt(w, after) - base;
  return [
    // r2 · TEST 2 OF 5
    { at: 0, native: true, el: (t) => <Ladder t={t} step={2} /> },
    // hf · hedge funds: "no"
    { at: hf, native: true, el: (t) => <HF04 t={t} b={[L("no", hf, hf)]} /> },
    // five · period 1 → period 2: the best land average or worse
    { at: five, native: true, el: (t) => <Five04 t={t} b={[L("five-year", five, five), L("average", five, five), L("next", five, five)]} /> },
    // corr / noise · −0.07 on "seven" (held through noise), noise band + management fee
    { at: corr, native: true, el: (t) => <Corr04 t={t} b={[L("minus", corr, corr), L("seven", corr, corr), noise - corr, L("fee", noise, corr)]} /> },
    // same · the same test, here (Polymarket)
    { at: same, native: true, el: (t) => <Same04 t={t} b={[L("here", same, same)]} /> },
    // rank / then · ranked before 2026 | watched in 2026
    { at: rank, native: true, el: (t) => <Rank04 t={t} b={[L("ranked", rank, rank), L("before", rank, rank), then - rank, L("watched", then, rank), L("twenty", then + 0.5, rank)]} /> },
    // top / n65 / n47 / p72 (cash) / p45 · 100 → 65 → 47 → 72% vs 45%
    { at: top, native: true, el: (t) => <Grid04 t={t} b={[L("hundred", top, top), L("twenty-four", top, top), n65 - top, L("sixty-five", n65, top) + 0.45, n47 - top, L("forty-seven", n47, top) + 0.5,
      p72 - top, L("percent", p72, top), p45 - top, L("forty-five", p45, top)]} /> },
    // real / lasts · skill: real, and it lasts
    { at: real, native: true, el: (t) => <Real04 t={t} b={[L("polymarket", real, real), L("unlike", real, real), L("real", real + 1, real), lasts - real]} /> },
    // rare / twice · rare + checked ×2
    { at: rare, native: true, el: (t) => <Twice04 t={t} b={[L("never", rare, rare), twice - rare, L("twice", twice, rare)]} /> },
    // plan / find / copy / ret · find → copy → retire
    { at: plan, native: true, el: (t) => <Plan04 t={t} b={[L("writes", plan, plan), find - plan, copy - plan, ret - plan]} /> },
    // sheet / right · spreadsheet → "?"
    { at: sheet, native: true, el: (t) => <Sheet04 t={t} b={[L("spreadsheet", sheet, sheet), right - sheet]} /> },
  ];
} };
