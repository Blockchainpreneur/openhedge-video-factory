// 01_cold — the impossible question (dur 26.6 s). An event every ~0.7–1 s on spoken words, ≥ 4 live elements per beat. Zero loss/failure hints.
// Spec boundaries sit 0.05–0.25 s BEFORE hard cues so every hit lands inside a fully faded-in scene (o1 boundary at −0.05 keeps the q8 roll's 1 s hold; o1→o4 is ONE spec so the o2 roll holds).
// SFX → visual: q1 slam (grid slams + shake) + ROLL 1.4 s "765" (impact_soft: GOLD halo) · q2 whoosh+data (grid glides left, 10 market rings pop, TEAL streams) · q2b pill_up "1-min candles"
// · q3 whoosh_fast (grid glides to the top) · q3b pill_down (TEAL "1" + code frame) · q4 riser (charge into the centre) · q4b big_reveal (huge "?" + rays) · q5 tension_pulse (dial pulse, needle UP)
// · q5b zap_link (machine zaps into the dial, 60-min arc) · q6 transition (complexity halo) · q6b pop_bubble_multi (4 specialists pop) · q7 impact_metal+click (lock snaps, fingerprint freezes)
// · q8 ROLL 1.0 s "20" months (ding: halo) · q8b whoosh_reverse (dashed blind frame draws back) · o1 transition (promises rise) · o1b coin+pop (Coin drops in) · o2 ROLL 0.9 s "10,000"
// · o3 riser (charge into promise 3) · o3b reveal (mint rings + rays) · o4 switch_click+blip (plug clicks) · loop2 impact_soft+ding (lands on promise 3).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { C1Machine, C2Versus, C3Gauge, C4Brain, C5Lock, C6Prom, C7Plug, C8Loop } from "../figs/01";

const ID = "01_cold";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A01: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (S: number, xs: number[]) => xs.map((x) => x - S);
  const S2 = c("q3") - 0.2, S3 = c("q5") - 0.2, S4 = c("q6") - 0.2, S5 = c("q7") - 0.2, S6 = c("o1") - 0.05, S7 = c("o4") - 0.25, S8 = c("loop") - 0.25;
  const b1 = [wt("hundred", 0), wt("sixty", 0), wt("inputs", 0), c("q2"), wt("million", c("q2")), c("q2b"), wt("candles", c("q2b"))];
  const b2 = rel(S2, [c("q3"), c("q3b"), wt("line", c("q3b")), c("q3c"), wt("code", c("q3c")), c("q4"), wt("see", c("q4")), c("q4b"), wt("wins", c("q4b"))]);
  const b3 = rel(S3, [c("q5"), wt("or", c("q5")), wt("down", c("q5")), c("q5b"), wt("hour", c("q5b"))]);
  const b4 = rel(S4, [c("q6"), wt("complicated", c("q6")), c("q6b"), wt("ai", c("q6b")), wt("build", c("q6b"))]);
  const b5 = rel(S5, [c("q7"), c("q8"), wt("months", c("q8")), c("q8b"), wt("never", c("q8b")), wt("seen", c("q8b"))]);
  const b6 = rel(S6, [c("o1"), wt("fight", c("o1")), c("o1b"), wt("coin", c("o1b")), c("o2"), wt("thousand", c("o2")), c("o2b"), wt("flips", c("o2b")),
    c("o3"), wt("skill", c("o3")), c("o3b"), wt("taught", c("o3b"))]);
  const pp = rel(S7, [wt("plug-and-play", c("o4")), wt("option", c("o4"))]);
  const b8 = rel(S8, [c("loop"), wt("of", c("loop")), wt("these", c("loop")), c("loop2"), wt("me", c("loop2"))]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <C1Machine t={t} b={b1} /> },
    { at: S2, native: true, el: (t) => <C2Versus t={t} b={b2} /> },
    { at: S3, native: true, el: (t) => <C3Gauge t={t} b={b3} /> },
    { at: S4, native: true, el: (t) => <C4Brain t={t} b={b4} /> },
    { at: S5, native: true, el: (t) => <C5Lock t={t} b={b5} /> },
    { at: S6, native: true, el: (t) => <C6Prom t={t} b={b6} /> },
    { at: S7, native: true, el: (t) => <C7Plug t={t} pp={pp} /> },
    { at: S8, native: true, el: (t) => <C8Loop t={t} b={b8} /> },
  ]);
} };
