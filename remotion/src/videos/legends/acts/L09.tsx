import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder } from "../story";
import { LogoAt } from "../../gpt2/media";
import { Plug } from "../../exits1/figs/01";
import { Rings } from "../../orb2/figs/01";
import { Svg, POS, Receipt } from "../motifs";
import { Bet09, OldBet09, Agent09, Hund09, Filter09, NotAff09, Delay09, Gain09, Stamp09, Gme09, Hook09 } from "../figs/09";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["09_bridge"].words;
// 09_bridge — mid CTA (OpenHedge logo ALONE, 100 abstract dots, filter, convex payoff, plug, not affiliated) + copy 4 (faster).
// SFX: bridge, oh switch, hund data_stream, filt, asym, plug, pub, r ladder, sus clock, cheat, p09 pill_up, old, gme, hook.
const ID = "09_bridge";
export const L09: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: string) => wt(w, c(after ?? from)) - c(from);
  const bt: [number, number, number] = [R("legend", "bridge"), R("bet", "bridge"), R("person", "bridge")];
  const mm: [number, number, number] = [R("without", "memo"), R("old", "memo"), R("receipt", "memo")];
  const ohAt = R("openhedge", "oh");
  const ag: [number, number, number] = [R("founded", "oh"), R("follow", "oh"), wt("legend", wt("follow", c("oh"))) - c("oh")];
  const hu: [number, number] = [R("hundred", "hund"), R("receives", "hund")];
  const F = c("filt"); const fa: [number, number] = [wt("asymmetric", c("asym")) - F, wt("rules", c("asym")) - F];
  const pl = { code: R("code", "plug"), run: R("anything", "plug"), plug: wt("plug", c("plug") + 1) - c("plug") };
  const pb: [number] = [R("anything", "pub")];
  const S = c("sus"); const sb = (w: string, cue: string) => wt(w, c(cue)) - S;
  const dl: Record<string, number> = { ff: sb("forty-five-day", "sus"), kill: sb("kill", "exp"), cheat: sb("cheated", "cheat"), end: sb("end", "cheat"), held: sb("held", "cheat"), imp: c("imp") - S };
  const P = c("p09"); const gn: [number, number, number, number] = [wt("zero", P) - P, wt("nine", P) - P, c("real") - P, c("not") - P];
  const od: [number, number, number] = [R("late", "old"), R("average", "old"), R("timestamp", "old")];
  const gm: [number, number] = [R("late", "gme"), R("profit", "gme")];
  const hk: [number, number, number] = [R("forget", "hook"), R("all", "hook"), R("agree", "hook")];
  const OH = (t: number, at = -1) => <LogoAt slug="openhedge" t={t} at={at} x={1640} y={110} h={50} />;
  return [
    // bridge · 1 legend (abstract node) → a coin = a bet; "on a person"
    { at: 0, native: true, el: (t) => <Bet09 t={t} b={bt} /> },
    // memo · rules lattice struck on "without"; receipt ages on its 45-day clock; "an old receipt"
    { at: c("memo"), native: true, el: (t) => <OldBet09 t={t} b={mm} /> },
    // oh · SWITCH: OpenHedge logo ALONE (on "OpenHedge") inside the agent orbit; "the company I founded"; one legend node struck on "legend"
    { at: c("oh"), native: true, el: (t) => <><Agent09 t={t} b={ag} /><LogoAt slug="openhedge" t={t} at={ohAt} x={960} y={400} h={96} /></> },
    // hund · DATA STREAM: 100 dots, "100" lands on "hundred"; trades stream into the agent from "receives"
    { at: c("hund"), native: true, el: (t) => <><Hund09 t={t} b={hu} />{OH(t)}</> },
    // filt / asym · sieve → 6 kept; convex payoff + "asymmetric"; "hard rules"
    { at: F, native: true, el: (t) => <><Filter09 t={t} b={fa} />{OH(t)}</> },
    // plug · PLUG clicks on the cue; "</>" struck on "code"; line runs on "anything"; pulse on "plug"
    { at: c("plug"), native: true, el: (t) => <><Plug t={t} click={0.18} bRun={pl.run} bCode={pl.code} /><Svg><Rings x={1060} y={440} t={t} at={pl.plug} c={POS} R={380} n={3} /></Svg>{OH(t)}</> },
    // pub · 100 dots | ≠ | OpenHedge; "not affiliated"
    { at: c("pub"), native: true, el: (t) => <><NotAff09 t={t} b={pb} /><LogoAt slug="openhedge" t={t} at={0.1} x={1450} y={470} h={84} /></> },
    // r · Ladder step 4 (copy faster) + a 13F receipt with its 45-day clock under the "?"
    { at: c("r"), native: true, el: (t) => <Ladder t={t} step={4}><Receipt t={t} x={560} y={880} s={0.3} e={1} clock={(t * 0.5) % 1} o={0.6} /></Ladder> },
    // sus / exp / cheat / imp · CLOCK: 45 days fill to "forty-five-day"; "kill everything?"; buy dot jumps back to quarter end on "end"; padlock "impossible"
    { at: S, native: true, el: (t) => <Delay09 t={t} b={dl} /> },
    // p09 / real / not · PILL UP: +0.9% counts "zero" → "nine"; "real money"; "not the problem"
    { at: P, native: true, el: (t) => <Gain09 t={t} b={gn} /> },
    // old · "late copy" + "average idea" → receipt stamped "timestamp"
    { at: c("old"), native: true, el: (t) => <Stamp09 t={t} b={od} /> },
    // gme · callback: Q4 2020 sale → Feb 2021 filing ("late") → 9.9× on "profit"
    { at: c("gme"), native: true, el: (t) => <><Gme09 t={t} b={gm} /><LogoAt slug="gamestop" t={t} at={0.1} x={300} y={140} h={56} /></> },
    // hook · people / timing struck; the field converges to one point on "all"; "?" on "agree"
    { at: c("hook"), native: true, el: (t) => <Hook09 t={t} b={hk} /> },
  ];
} };
