import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { QMark, Promises4 } from "../story";
import { TICKS, wordOf } from "../data";
import { Quantizer, Phyllo } from "../../gpt2/hooks";
import { Genius } from "../../gpt2/figs/A04";
import { LogoAt } from "../../gpt2/media";
import { PlugNow } from "../../orb2/figs/01";
import { Grow190, ErrorDuel, LossGap, Paradox, DirVol, TenSec, Flash, PromiseHit } from "../figs/01";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["01_cold"].words;
const hp = { ticks: TICKS, wordOf };
// 01_cold — cues q1 q2 q3 q4 q5 o1 o2 o3 o4 loop. A full-screen change every ~1 s; hard hits on q1 q2 q3 q4 o4 loop.
export const P01: Act = { id: "01_cold", build: (c) => {
  const wt = mkWt(WORDS, "01_cold");
  const on = wt("on", 0.8), hund = wt("hundred", c("q2")), times = wt("times", c("q2")), bigger = wt("bigger", c("q2"));
  const pred = wt("predicted", c("q3")), worse = wt("worse", c("q3")), little = wt("little", c("q3"));
  const fift = wt("fifteen", c("q4")), less = wt("less", c("q4")), smaller = wt("smaller", c("q5")), loss = wt("loss", smaller);
  const how = wt("how", c("o1")), gpt = wt("gpt", c("o1")), reads = wt("reads", c("o1"));
  const and2 = wt("and", c("o2")), cant = wt("cant", c("o2")), test = wt("test", c("o3")), bt = wt("backtest", c("o3"));
  const plug = wt("plug", c("o4")), code = wt("code", c("o4")), forW = wt("for", c("loop") + 2);
  const P4 = (f: number) => (t: number) => <Promises4 t={t + 2} on={[0, 0, 0, 0]} focus={f} />;
  return [
    // q1 · candles → words (hit at 0), then the 6,432,660 sunflower (counter lands ≈ "million", holds ≥ 1.4 s)
    { at: 0, dy: 16, el: (t) => <Quantizer t={t * 1.8 + 0.2} {...hp} /> },
    { at: on, el: (t) => <Phyllo t={t * 1.9} {...hp} /> },
    // q2 · THE GIANT grows ×190
    { at: c("q2"), native: true, el: (t) => <Grow190 t={t} bGrow={hund - c("q2")} bX={times - c("q2")} bBig={bigger - c("q2")} /> },
    // q3 · giant vs little brother: error bars, glitch on "worse"
    { at: c("q3"), native: true, el: (t) => <ErrorDuel t={t} bBars={pred - c("q3")} bWorse={worse - c("q3")} bBro={little - c("q3")} /> },
    // q4 · −$53,122 vs −$37,791, "$15,331 less"
    { at: c("q4"), native: true, el: (t) => <LossGap t={t} bGap={fift - c("q4")} bLess={less - c("q4")} /> },
    // q5 · worse brain ↑ / smaller loss ↓ → the "?"
    { at: c("q5"), native: true, el: (t) => <Paradox t={t} bLoss={smaller - c("q5")} bQ={loss - c("q5") + 0.15} /> },
    // o1 · the 4 promises land, focus on #1 at "how" (+ openai on "GPT"), then the ticks→words insert
    { at: c("o1"), native: true, el: (t) => <><Promises4 t={t} on={[0.05, 0.3, 0.55, 0.8]} focus={t > how - c("o1") ? 0 : undefined} /><LogoAt slug="openai" t={t} at={gpt - c("o1")} x={330} y={190} h={52} /></> },
    { at: reads, dy: 16, el: (t) => <Quantizer t={t * 1.7 + 0.4} {...hp} /> },
    // o2 · promise #2 → can (σ band) / can't (↑↓ ✕)
    { at: c("o2"), native: true, el: P4(1) },
    { at: and2, native: true, el: (t) => <DirVol t={t} bCant={cant - and2} /> },
    // o3 · promise #3 → the 10-second dial + locked 2026
    { at: c("o3"), native: true, el: P4(2) },
    { at: test - 0.1, native: true, el: (t) => <TenSec t={t} bLock={bt - test + 0.1} /> },
    // o4 · HIT: promise #4 rings, then the plug snaps in on "plug-and-play"; </> struck on "code"
    { at: c("o4"), native: true, el: (t) => <><Promises4 t={t + 2} on={[0, 0, 0, 0]} focus={3} /><PromiseHit t={t} i={3} at={0} /></> },
    { at: plug, native: true, el: (t) => <PlugNow t={t} click={0.3} bCode={code - plug} /> },
    // loop · the fake genius flashes in (hit), then the "?"
    { at: c("loop"), native: true, el: (t) => { const q = forW - c("loop") - 0.3; const d = Math.min(1, Math.max(0, (t - q) / 0.5));
      return <><div style={{ position: "absolute", inset: 0, opacity: 1 - 0.7 * d }}><Flash t={t}><Genius t={t * 1.15} /></Flash></div><QMark t={t} at={q} /></>; } },
  ];
} };
