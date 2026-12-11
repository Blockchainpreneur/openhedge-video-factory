import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { LogoAt } from "../../gpt2/media";
import { Top100, Asym } from "../../exits1/figs/09";
import { PlugItIn } from "../../ta/figs/09";
import { Rules } from "../../wh/figs/06";
import { RandomK, NotWinners, BotsVibes, P15, Nothing, Trip, Bridge, ClickByClick, OHAgent6, WhereEdge, TwoSuspects } from "../figs/06";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["06_random"].words;
// 06_random — cues: rand k1000 notw rpeople most bots vibe p15 same nodiff sum but stranger exists trip bridge click oh top filt asym plug where two info fast.
// SFX hits: k1000 (data → the 1,000 count starts ON the cue), p15 (ding → the random bar grows ON the cue, +1.5% lands on "five"), plug (plug clicks in ON the cue).
// Mid CTA oh…plug: OpenHedge logo ALONE (no fund logos, 100 abstract dots), no code, no DelayClock / "+$" / returns in those frames. Ends on "?" (two suspects).
// All word times are resolved at build time (never inside `el`).
const ID = "06_random";
const OH = (t: number) => <LogoAt slug="openhedge" t={t} at={-1} x={960} y={92} h={56} />;
export const P06: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const notw = c("notw"), bots = c("bots"), p15 = c("p15"), sum = c("sum"), exists = c("exists"), bridge = c("bridge"), click = c("click"), oh = c("oh"), top = c("top"), filt = c("filt"), plug = c("plug"), where = c("where"), two = c("two");
  const L = (w: string, from: number, base = from) => wt(w, from) - base;
  const bRand = [c("k1000"), wt("thousand", 0), wt("random", 0)];
  const bNot = [L("winners", notw), L("random", notw), L("lose", notw)];
  const bBots = [L("bots", bots), L("least", bots), L("vibes", bots)];
  const b15 = [L("minute", p15), L("five", p15), L("same", p15), L("winners", p15), L("no", c("nodiff"), p15), L("difference", p15)];
  const bSum = [L("real", sum), L("copying", sum), L("nothing", sum), L("stranger", sum), L("too", sum)];
  const bTrip = [L("exists", exists), L("trip", exists), L("account", exists)];
  const bBridge = [L("good", bridge), L("isnt", bridge), L("problem", bridge)];
  const bClick = [L("wallet", click), L("click", click), L("minute", click), L("is", click + 3.5, click)];
  const bOh = [L("agent", oh), L("founded", oh), L("mirror", oh)]; const ohLogo = L("openhedge", oh);
  const bTop: [number] = [L("hundred", top)];
  const bAsym: [number] = [L("asymmetric", filt)]; const bRules = [L("algorithmic", filt)];
  const bPlug: [number, number] = [L("code", plug), L("plug", plug)];
  const bWhere = [L("edge", where), L("go", where), L("minute", where)];
  const bTwo = [L("know", two), L("faster", two)];
  return [
    // rand / k1000 (data) · same test (+1 min) → 1,000 random wallets, count from the cue, lands on "thousand"
    { at: 0, native: true, el: (t) => <RandomK t={t} b={bRand} /> },
    // notw / rpeople / most · winners struck, random people, most lose (coral)
    { at: notw, native: true, el: (t) => <NotWinners t={t} b={bNot} /> },
    // bots / vibe · a gear (bots), a sine squiggle (vibes)
    { at: bots, native: true, el: (t) => <BotsVibes t={t} b={bBots} /> },
    // p15 (ding) / same / nodiff · +1.5% (random) vs +1.2% (winners) to scale, ≈, no difference
    { at: p15, native: true, el: (t) => <P15 t={t} b={b15} /> },
    // sum / but / stranger · winners ✓ real and a random stranger both hand "you" the same small edge
    { at: sum, native: true, el: (t) => <Nothing t={t} b={bSum} /> },
    // exists / trip · the edge travels to your account and dies at the +1 min gate
    { at: exists, native: true, el: (t) => <Trip t={t} b={bTrip} /> },
    // bridge · following good traders ✓, "the problem" struck
    { at: bridge, native: true, el: (t) => <Bridge t={t} b={bBridge} /> },
    // click · DelayClock (owns `click`), click by click, a minute late
    { at: click, native: true, el: (t) => <ClickByClick t={t} b={bClick} /> },
    // oh · OpenHedge logo ALONE + agent orbit + founder; one wallet ⇢ mirror struck
    { at: oh, native: true, el: (t) => <><OHAgent6 t={t} b={bOh} /><LogoAt slug="openhedge" t={t} at={ohLogo} x={960} y={300} h={96} /></> },
    // top · 100 abstract dots = top 100 hedge funds (no fund logos), count lands on "hundred"
    { at: top, native: true, el: (t) => <><Top100 t={t} b={bTop} />{OH(t)}</> },
    // filt / asym · sieve → a few mint survivors → convex payoff on "asymmetric"; "algorithmic rules"
    { at: filt, native: true, el: (t) => <><Asym t={t} b={bAsym} /><Rules t={t} b={bRules} />{OH(t)}</> },
    // plug (plug) · clicks in ON the cue, </> struck on "code", pulse on "plug"
    { at: plug, native: true, el: (t) => <><PlugItIn t={t} b={bPlug} />{OH(t)}</> },
    // where · the edge flows into the +1 min clock and vanishes, "?"
    { at: where, native: true, el: (t) => <WhereEdge t={t} b={bWhere} /> },
    // two / info / fast · two suspects orbit the "?"
    { at: two, native: true, el: (t) => <TwoSuspects t={t} b={bTwo} /> },
  ];
} };
